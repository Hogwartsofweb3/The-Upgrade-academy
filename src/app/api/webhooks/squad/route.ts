import crypto from "crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { PRICING_PLANS } from "@/data/plans";
import {
  type ApplicantDossier,
  buildAdminDossierEmail,
  buildApplicantWelcomeEmail,
} from "@/lib/emailTemplates";

// In-memory idempotency guard for warm serverless invocations.
// For multi-region/high-scale production, back this with Redis or a database unique constraint.
const processedReferences = new Set<string>();

function verifySquadSignature(rawBody: string, signature: string | null, secret: string): boolean {
  if (!signature) return false;
  const expected = crypto
    .createHmac("sha512", secret)
    .update(rawBody)
    .digest("hex");

  try {
    const sigBuf = Buffer.from(signature.toLowerCase(), "utf8");
    const expBuf = Buffer.from(expected.toLowerCase(), "utf8");
    if (sigBuf.length !== expBuf.length) return false;
    return crypto.timingSafeEqual(sigBuf, expBuf);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const secretKey = process.env.SQUAD_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json(
      { error: "Server payment secret not configured." },
      { status: 500 }
    );
  }

  const rawBody = await request.text();
  const signature = request.headers.get("x-squad-signature");

  // 1. Strict HMAC-SHA512 signature verification
  if (!verifySquadSignature(rawBody, signature, secretKey)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Malformed JSON payload" }, { status: 400 });
  }

  const eventName = String(payload.Event ?? payload.event ?? "").toLowerCase();
  if (eventName !== "charge_successful") {
    return NextResponse.json({ received: true, ignored: true });
  }

  const bodyObj = (payload.Body ?? payload.body ?? {}) as Record<string, unknown>;
  const transactionRef = String(
    bodyObj.transaction_ref ?? bodyObj.merchant_ref ?? ""
  ).trim();

  if (!transactionRef) {
    return NextResponse.json(
      { error: "Missing transaction_ref" },
      { status: 400 }
    );
  }

  // 2. Idempotency check
  if (processedReferences.has(transactionRef)) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  // 3. Re-query Squad Verify Transaction API to guarantee Zero Unverified Leads
  const squadBaseUrl = (
    process.env.SQUAD_API_BASE_URL || "https://sandbox-api-d.squadco.com"
  ).replace(/\/$/, "");

  const verifyRes = await fetch(
    `${squadBaseUrl}/transaction/verify/${encodeURIComponent(transactionRef)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    }
  );

  if (!verifyRes.ok) {
    return NextResponse.json(
      { error: "Failed to verify transaction with Squad" },
      { status: 502 }
    );
  }

  const verifyJson = (await verifyRes.json()) as {
    status?: number;
    success?: boolean;
    data?: {
      transaction_status?: string;
      transaction_amount?: number;
      email?: string;
      meta?: Record<string, unknown>;
    };
  };

  const verifiedStatus = String(
    verifyJson.data?.transaction_status ?? ""
  ).toLowerCase();

  if (verifiedStatus !== "success") {
    return NextResponse.json(
      { error: "Transaction not confirmed as successful" },
      { status: 400 }
    );
  }

  const meta =
    (verifyJson.data?.meta as Record<string, unknown> | undefined) ??
    (bodyObj.meta as Record<string, unknown> | undefined) ??
    (bodyObj.metadata as Record<string, unknown> | undefined) ??
    {};

  const planId = String(meta.planId ?? "full-year") === "monthly" ? "monthly" : "full-year";
  const matchedPlan = PRICING_PLANS.find((p) => p.id === planId);

  // Squad verify endpoint may return transaction_amount in kobo or naira depending on API version
  const rawAmount = Number(verifyJson.data?.transaction_amount ?? 0);
  const amountMatches =
    !matchedPlan ||
    rawAmount === matchedPlan.amountKobo ||
    rawAmount === matchedPlan.priceNaira;

  if (!amountMatches) {
    return NextResponse.json(
      { error: "Verified payment amount does not match selected plan" },
      { status: 400 }
    );
  }

  // Generate a cryptographically random personal vault token (TUA-M-... or TUA-Y-...)
  const tokenPrefix = planId === "monthly" ? "TUA-M" : "TUA-Y";
  const accessToken = `${tokenPrefix}-${crypto.randomBytes(6).toString("hex").toUpperCase()}`;

  const dossier: ApplicantDossier = {
    fullName: String(meta.fullName ?? "Applicant"),
    email: String(meta.email ?? verifyJson.data?.email ?? ""),
    whatsapp: String(meta.whatsapp ?? ""),
    ageRange: String(meta.ageRange ?? ""),
    location: String(meta.location ?? ""),
    occupation: String(meta.occupation ?? ""),
    upgradeAreas: String(meta.upgradeAreas ?? ""),
    whyJoin: String(meta.whyJoin ?? ""),
    hearAbout: String(meta.hearAbout ?? ""),
    planId,
    planName: matchedPlan?.name ?? String(meta.planName ?? "The Ordered Life"),
    amountNaira: matchedPlan?.priceNaira ?? Math.round(rawAmount / 100),
    transactionRef,
    accessToken,
    specialNeeds: String(meta.specialNeeds ?? ""),
  };

  // Mark reference processed before dispatching emails
  processedReferences.add(transactionRef);

  // 4. Send Automated Notifications via Resend
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const resend = new Resend(resendApiKey);
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "The Upgrade Academy <onboarding@theupgradeacademy.com>";
    const replyToEmail =
      process.env.RESEND_REPLY_TO_EMAIL || "thevineglobal1@gmail.com";
    const adminEmail =
      process.env.ADMIN_NOTIFICATION_EMAIL || "thevineglobal1@gmail.com";
    const whatsappCommunityUrl =
      process.env.NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL ||
      "https://wa.me/2349072453234";
    const portalUrl =
      process.env.NEXT_PUBLIC_MEDIA_PORTAL_URL ||
      "https://theupgradeacademy.com/portal";

    const adminMsg = buildAdminDossierEmail(dossier);
    const applicantMsg = buildApplicantWelcomeEmail(
      dossier,
      whatsappCommunityUrl,
      portalUrl
    );

    const emailTasks: Promise<unknown>[] = [
      resend.emails.send({
        from: fromEmail,
        replyTo: replyToEmail,
        to: [adminEmail],
        subject: adminMsg.subject,
        html: adminMsg.html,
      }),
    ];

    if (dossier.email) {
      emailTasks.push(
        resend.emails.send({
          from: fromEmail,
          replyTo: replyToEmail,
          to: [dossier.email],
          subject: applicantMsg.subject,
          html: applicantMsg.html,
        })
      );
    }

    await Promise.allSettled(emailTasks);
  }

  return NextResponse.json({
    received: true,
    verified: true,
    transaction_ref: transactionRef,
  });
}
