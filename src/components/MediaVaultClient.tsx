"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Lock,
  LogOut,
  Play,
  ShieldCheck,
} from "lucide-react";
import { TuaHorizontalLogo, TuaPatternBand, TuaSymbol } from "@/components/BrandMark";
import { FooterSection } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";
import { CURRICULUM_MONTHS, getMonthAccessState } from "@/data/curriculum";
import type { PortalMember } from "@/lib/portalAuth";

interface MediaVaultClientProps {
  initialMember: PortalMember | null;
}

export function MediaVaultClient({ initialMember }: MediaVaultClientProps) {
  const [member, setMember] = useState<PortalMember | null>(initialMember);
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [activeMonthNum, setActiveMonthNum] = useState(1);
  const [notes, setNotes] = useState("");

  const monthStates = useMemo(() => {
    const now = new Date();
    return CURRICULUM_MONTHS.map((m) => ({
      month: m,
      access: getMonthAccessState(m.monthNumber, now),
    }));
  }, []);

  const activeMonth =
    CURRICULUM_MONTHS.find((m) => m.monthNumber === activeMonthNum) ??
    CURRICULUM_MONTHS[0];

  // Load saved personal notes for the selected month
  useEffect(() => {
    if (!member) return;
    const key = `tua_notes_${member.email}_m${activeMonthNum}`;
    const saved = window.localStorage.getItem(key) || "";
    setNotes(saved);
  }, [member, activeMonthNum]);

  const handleNotesChange = (val: string) => {
    setNotes(val);
    if (!member) return;
    const key = `tua_notes_${member.email}_m${activeMonthNum}`;
    window.localStorage.setItem(key, val);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !token.trim()) {
      setError("Please enter both your registered email and personal vault token.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/portal/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), token: token.trim() }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        member?: PortalMember;
        error?: string;
      };
      if (!res.ok || !data.authenticated || !data.member) {
        setError(
          data.error ||
            "Access denied. Only registered cohort members and scholarship recipients can sign in."
        );
        return;
      }
      setMember(data.member);
    } catch {
      setError("Unable to verify credentials right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/portal/logout", { method: "POST" });
    setMember(null);
    setEmail("");
    setToken("");
  };

  if (!member) {
    /* Fully Branded Vermilion & Warm White Token Login Wall */
    return (
      <div className="min-h-screen bg-warm-white text-charcoal flex flex-col">
        <Navbar />
        <main className="flex-1 py-10 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-charcoal/65 transition-colors hover:text-vermilion"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>

            <div className="mt-5 overflow-hidden rounded-3xl border border-charcoal/12 shadow-[0_24px_60px_rgba(25,25,25,0.12)]">
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left Branded Vermilion Editorial Panel */}
                <div className="relative flex flex-col justify-between gap-8 bg-vermilion p-7 text-warm-white sm:p-10 md:col-span-5">
                  <div>
                    <div className="inline-flex items-center gap-3">
                      <TuaSymbol variant="mono-light" className="h-10 w-10" />
                      <div className="leading-[1.04] tracking-tight">
                        <div className="text-[11px] font-bold uppercase">THE</div>
                        <div className="text-[13px] font-extrabold uppercase">UPGRADE</div>
                        <div className="text-[11px] font-bold uppercase">ACADEMY</div>
                      </div>
                    </div>

                    <div className="mt-8 space-y-3">
                      <span className="inline-block rounded-full bg-charcoal px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-peach">
                        The Ordered Life • Media Vault
                      </span>
                      <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl">
                        Exclusive Cohort Library.
                      </h1>
                      <p className="text-xs leading-relaxed text-warm-white/90 sm:text-sm">
                        Every recorded live teaching and deep-dive session is
                        protected exclusively for verified cohort members and
                        awarded scholars.
                      </p>
                    </div>
                  </div>

                  <p className="font-editorial italic text-xs text-peach-soft sm:text-sm">
                    &ldquo;You will not remain where you started.&rdquo;
                  </p>
                </div>

                {/* Right Warm White Architectural Login Form */}
                <div className="flex items-center justify-center bg-warm-white-pure p-6 sm:p-10 md:col-span-7">
                  <div className="w-full max-w-md space-y-5">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-vermilion">
                        Member Verification
                      </p>
                      <h2 className="mt-1 text-2xl font-extrabold text-charcoal">
                        Sign In With Your Token
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-charcoal/70 sm:text-sm">
                        Enter the registered email and personal access token
                        sent to your inbox after payment or scholarship award.
                      </p>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-vermilion/35 bg-vermilion/10 p-3.5 text-xs font-semibold text-charcoal sm:text-sm"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-vermilion" />
                        <span>{error}</span>
                      </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-4">
                      <div>
                        <label
                          htmlFor="portal-email"
                          className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                        >
                          Registered Email
                        </label>
                        <input
                          id="portal-email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-charcoal/18 bg-white px-4 py-3 text-base text-charcoal focus:border-vermilion focus:outline-none focus:ring-2 focus:ring-vermilion/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="portal-token"
                          className="block text-xs font-extrabold uppercase tracking-[0.12em] text-charcoal/80"
                        >
                          Personal Vault Token
                        </label>
                        <input
                          id="portal-token"
                          type="password"
                          required
                          placeholder="TUA-M-XXXXXXXXXXXX"
                          value={token}
                          onChange={(e) => setToken(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-charcoal/18 bg-white px-4 py-3 font-mono text-base font-bold tracking-wider text-charcoal focus:border-vermilion focus:outline-none focus:ring-2 focus:ring-vermilion/20"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-vermilion px-5 text-sm font-extrabold text-warm-white shadow-[0_10px_24px_rgba(244,67,54,0.28)] transition-all hover:bg-vermilion-dark disabled:opacity-60"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Verifying Token...</span>
                          </>
                        ) : (
                          <>
                            <Lock className="h-4 w-4" />
                            <span>Verify Token &amp; Enter Vault</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </>
                        )}
                      </button>
                    </form>

                    <div className="rounded-xl bg-peach/35 p-3.5 text-xs leading-relaxed text-charcoal/85">
                      <strong>Single-Device Protection:</strong> Your token is
                      strictly personal and tied to your email. Not yet
                      enrolled?{" "}
                      <Link
                        href="/#apply"
                        className="font-extrabold text-vermilion underline underline-offset-2"
                      >
                        Apply here
                      </Link>{" "}
                      or{" "}
                      <Link
                        href="/scholarship"
                        className="font-extrabold text-charcoal underline underline-offset-2"
                      >
                        apply for a scholarship
                      </Link>
                      .
                    </div>
                  </div>
                </div>
              </div>
              <TuaPatternBand orientation="horizontal" className="h-2.5" />
            </div>
          </div>
        </main>
        <FooterSection />
      </div>
    );
  }

  /* Authenticated Private Media Vault (VdoCipher-Ready DRM Player + Private Notes) */
  return (
    <div className="min-h-screen bg-warm-white text-charcoal flex flex-col">
      <header className="sticky top-0 z-50 border-b-2 border-vermilion bg-warm-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <TuaHorizontalLogo theme="light" />
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-peach">
              <ShieldCheck className="h-3.5 w-3.5 text-vermilion" />
              Private Media Vault
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-extrabold text-charcoal">
                {member.fullName}
              </p>
              <p className="text-[11px] font-medium text-charcoal/60">
                {member.email}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-charcoal/20 bg-white px-3.5 text-xs font-bold text-charcoal transition-colors hover:bg-charcoal hover:text-warm-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: VdoCipher-Ready Protected Video Stage (Zero Share / Zero Copy UI) */}
            <div className="lg:col-span-8 space-y-4">
              <div
                onContextMenu={(e) => e.preventDefault()}
                className="relative aspect-video w-full overflow-hidden rounded-2xl border border-charcoal/15 bg-charcoal shadow-xl select-none"
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-warm-white">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-vermilion shadow-lg">
                    <Play className="ml-1 h-7 w-7 fill-warm-white text-warm-white" />
                  </div>
                  <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.18em] text-peach">
                    Month {activeMonth.code} • {activeMonth.monthName} Replay
                  </p>
                  <h1 className="mt-1.5 text-xl font-extrabold sm:text-2xl">
                    {activeMonth.title}
                  </h1>
                  <p className="mt-2 max-w-md text-xs text-warm-white/70">
                    VdoCipher DRM Player Ready (Widevine L1 / FairPlay). Add{" "}
                    <code className="font-mono text-peach">VDOCIPHER_API_SECRET</code>{" "}
                    in Vercel to stream your uploaded encrypted cohort video here.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-charcoal/10 bg-warm-white-pure p-3.5">
                  <p className="text-xs font-extrabold text-vermilion">Zero Share UI</p>
                  <p className="mt-0.5 text-[11px] text-charcoal/70">
                    No share links, embeds, or download controls
                  </p>
                </div>
                <div className="rounded-xl border border-charcoal/10 bg-warm-white-pure p-3.5">
                  <p className="text-xs font-extrabold text-vermilion">
                    Hardware DRM Ready
                  </p>
                  <p className="mt-0.5 text-[11px] text-charcoal/70">
                    Widevine L1 + FairPlay black-screen capture protection
                  </p>
                </div>
                <div className="rounded-xl border border-charcoal/10 bg-warm-white-pure p-3.5">
                  <p className="text-xs font-extrabold text-vermilion">
                    Single-Device Session
                  </p>
                  <p className="mt-0.5 text-[11px] text-charcoal/70">
                    HTTP-only signed cookie bound to your account
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Private Personal Notes + 12-Month Cohort Library */}
            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-2xl border border-charcoal/12 bg-warm-white-pure p-5">
                <label
                  htmlFor="vault-notes"
                  className="block text-xs font-extrabold uppercase tracking-[0.14em] text-vermilion"
                >
                  Your Private Notes (Month {activeMonth.code})
                </label>
                <textarea
                  id="vault-notes"
                  rows={5}
                  value={notes}
                  onChange={(e) => handleNotesChange(e.target.value)}
                  placeholder="Write your personal takeaways and action steps while watching..."
                  className="mt-2.5 w-full rounded-xl border border-charcoal/15 bg-white p-3 text-sm text-charcoal focus:border-vermilion focus:outline-none"
                />
                <p className="mt-1.5 text-[11px] text-charcoal/55">
                  Saved automatically on this device for your private review.
                </p>
              </div>

              <div className="rounded-2xl border border-charcoal/12 bg-warm-white-pure p-5">
                <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-charcoal">
                  Cohort Recorded Library
                </h2>
                <div className="mt-3 max-h-[300px] space-y-2 overflow-y-auto pr-1">
                  {monthStates.map(({ month, access }) => {
                    const isCurrent = month.monthNumber === activeMonthNum;
                    const locked = !access.isUnlocked;
                    return (
                      <button
                        key={month.code}
                        type="button"
                        disabled={locked}
                        onClick={() => setActiveMonthNum(month.monthNumber)}
                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition-all ${
                          isCurrent
                            ? "bg-vermilion text-warm-white"
                            : locked
                            ? "cursor-not-allowed bg-charcoal/5 text-charcoal/45"
                            : "bg-white text-charcoal border border-charcoal/10 hover:border-vermilion"
                        }`}
                      >
                        <span className="truncate pr-2">
                          {month.code} {month.shortName}: {month.title}
                        </span>
                        {locked ? (
                          <Lock className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <span className="shrink-0 text-[10px] uppercase">
                            {isCurrent ? "Playing" : "Open"}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
