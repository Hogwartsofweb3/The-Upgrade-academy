import { NextResponse } from "next/server";
import { PORTAL_COOKIE_NAME } from "@/lib/portalAuth";

export async function POST() {
  const res = NextResponse.json({ authenticated: false });
  res.cookies.set(PORTAL_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
