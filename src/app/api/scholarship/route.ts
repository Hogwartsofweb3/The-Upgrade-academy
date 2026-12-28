import { NextResponse } from "next/server";
import { Resend } from "resend";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let body: {
    fullName?: string;
    email?: string;
    whatsapp?: string;
    tier?: string;
    intent?: string;
    statement?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const fullName = String(body.fullName ?? "").trim();
  const email = String(body.email ?? "").trim();
  const whatsapp = String(body.whatsapp ?? "").trim();
  const tier = body.tier === "full-year" ? "Annual Scholarship (12 Months)" : "Monthly Scholarship";
  const intent = String(body.intent ?? "").trim();
  const statement = String(body.statement ?? "").trim();

  if (!fullName || !email || !whatsapp || !intent || !statement) {
    return NextResponse.json(
      { error: "All scholarship application fields are required." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const resend = new Resend(resendApiKey);
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "The Upgrade Academy <onboarding@theupgradeacademy.com>";
    const adminEmail =
      process.env.ADMIN_NOTIFICATION_EMAIL || "thevineglobal1@gmail.com";

    await resend.emails.send({
      from: fromEmail,
      replyTo: email,
      to: [adminEmail],
      subject: `[Scholarship Application] ${fullName} | ${tier}`,
      html: `
<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background-color:#F4F1E8;font-family:Arial,Helvetica,sans-serif;color:#191919;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D5;">
      <tr>
        <td style="background:#191919;padding:24px 28px;border-bottom:4px solid #F44336;">
          <p style="margin:0;color:#FFBE98;font-size:11px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;">The Upgrade Academy &bull; Scholarship Desk</p>
          <h1 style="margin:8px 0 0;color:#F4F1E8;font-size:21px;font-weight:800;">New Scholarship Application</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:26px 28px;font-size:14px;line-height:1.6;">
          <p style="margin:0 0 8px;"><strong>Applicant:</strong> ${escapeHtml(fullName)}</p>
          <p style="margin:0 0 8px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin:0 0 8px;"><strong>WhatsApp:</strong> ${escapeHtml(whatsapp)}</p>
          <p style="margin:0 0 18px;"><strong>Tier Requested:</strong> <span style="color:#F44336;font-weight:700;">${escapeHtml(tier)}</span></p>
          <div style="background:#F4F1E8;padding:14px 16px;border-radius:10px;margin-bottom:14px;">
            <p style="margin:0 0 6px;font-size:11px;font-weight:800;text-transform:uppercase;color:#666;">Intent for Joining</p>
            <p style="margin:0;">${escapeHtml(intent)}</p>
          </div>
          <div style="background:#FFF4EC;border:1px solid #FFBE98;padding:14px 16px;border-radius:10px;">
            <p style="margin:0 0 6px;font-size:11px;font-weight:800;text-transform:uppercase;color:#666;">Personal Statement</p>
            <p style="margin:0;">${escapeHtml(statement)}</p>
          </div>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    });
  }

  return NextResponse.json({ received: true });
}
