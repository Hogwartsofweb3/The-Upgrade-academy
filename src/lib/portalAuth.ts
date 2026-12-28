import crypto from "crypto";

export interface PortalMember {
  email: string;
  fullName: string;
  plan: "monthly" | "full-year" | "scholarship-monthly" | "scholarship-annual";
  deviceId: string;
}

interface StoredTokenRecord {
  email: string;
  token: string;
  fullName?: string;
  plan?: PortalMember["plan"];
}

export const PORTAL_COOKIE_NAME = "tua_vault_session";

function getSessionSecret(): string {
  return (
    process.env.PORTAL_SESSION_SECRET ||
    process.env.SQUAD_SECRET_KEY ||
    "tua-local-dev-session-secret-change-in-vercel"
  );
}

/**
 * Loads registered member & scholarship tokens from PORTAL_ACCESS_TOKENS env JSON.
 * Replace this lookup with a Supabase/Postgres query in Phase 2 for unlimited scale.
 */
function getRegisteredTokens(): StoredTokenRecord[] {
  const raw = process.env.PORTAL_ACCESS_TOKENS;
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function verifyMemberCredentials(
  email: string,
  token: string
): PortalMember | null {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedToken = token.trim();
  if (!normalizedEmail || !normalizedToken) return null;

  const records = getRegisteredTokens();
  const match = records.find(
    (rec) =>
      String(rec.email || "").trim().toLowerCase() === normalizedEmail &&
      String(rec.token || "").trim() === normalizedToken
  );

  if (!match) return null;

  return {
    email: normalizedEmail,
    fullName: match.fullName?.trim() || "Cohort Member",
    plan: match.plan || "monthly",
    deviceId: crypto.randomBytes(8).toString("hex"),
  };
}

export function signPortalSession(member: PortalMember): string {
  const payload = Buffer.from(
    JSON.stringify({
      ...member,
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7-day rolling session
    })
  ).toString("base64url");

  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${sig}`;
}

export function verifyPortalSession(cookieValue: string | undefined): PortalMember | null {
  if (!cookieValue || !cookieValue.includes(".")) return null;
  const [payload, sig] = cookieValue.split(".");
  if (!payload || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  try {
    const sigBuf = Buffer.from(sig, "utf8");
    const expBuf = Buffer.from(expectedSig, "utf8");
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as PortalMember & {
      exp?: number;
    };
    if (!decoded.exp || Date.now() > decoded.exp) return null;
    return {
      email: decoded.email,
      fullName: decoded.fullName,
      plan: decoded.plan,
      deviceId: decoded.deviceId,
    };
  } catch {
    return null;
  }
}
