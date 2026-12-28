import type { Metadata } from "next";
import { cookies } from "next/headers";
import { MediaVaultClient } from "@/components/MediaVaultClient";
import { PORTAL_COOKIE_NAME, verifyPortalSession } from "@/lib/portalAuth";

export const metadata: Metadata = {
  title: "Private Media Vault | The Upgrade Academy",
  description:
    "Members-only token-gated recorded library for The Ordered Life at The Upgrade Academy.",
};

export default async function PortalPage() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(PORTAL_COOKIE_NAME)?.value;
  const initialMember = verifyPortalSession(raw);

  return <MediaVaultClient initialMember={initialMember} />;
}
