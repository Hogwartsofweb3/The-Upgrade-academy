import { NextResponse } from "next/server";
import {
  PORTAL_COOKIE_NAME,
  signPortalSession,
  verifyMemberCredentials,
} from "@/lib/portalAuth";

export async function POST(request: Request) {
  let body: { email?: string; token?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = String(body.email ?? "");
  const token = String(body.token ?? "");

  const member = verifyMemberCredentials(email, token);
  if (!member) {
    return NextResponse.json(
      {
        error:
          "Access denied. This email and personal token are not registered for The Ordered Life Media Vault.",
      },
      { status: 401 }
    );
  }

  const signed = signPortalSession(member);
  const res = NextResponse.json({ authenticated: true, member });
  res.cookies.set(PORTAL_COOKIE_NAME, signed, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return res;
}
