import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { PORTAL_COOKIE_NAME, verifyPortalSession } from "@/lib/portalAuth";

export async function GET() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(PORTAL_COOKIE_NAME)?.value;
  const member = verifyPortalSession(raw);

  if (!member) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({ authenticated: true, member });
}
