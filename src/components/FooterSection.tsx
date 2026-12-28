"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, Mail, MapPin, MessageCircle, X } from "lucide-react";
import {
  TuaBrandSeal,
  TuaHorizontalLogo,
  TuaPatternBand,
} from "@/components/BrandMark";
import { EDITORIAL_EASE } from "@/lib/motion";

type LegalDocKey = "privacy" | "terms" | "refund";

const LEGAL_DOCS: Record<
  LegalDocKey,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: "Privacy Policy",
    updated: "Effective 2026–2027",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you apply for The Ordered Life, we collect your name, email address, WhatsApp number, age range, city/country, occupation, growth goals, and Squad transaction reference strictly to process enrollment and deliver cohort onboarding.",
      },
      {
        heading: "2. Payment Security",
        body: "All card, bank transfer, and USSD payments are processed directly by Squad (by GTCO). The Upgrade Academy never stores your raw card details on its servers.",
      },
      {
        heading: "3. Data Usage & Confidentiality",
        body: "Your profile is used solely by Dr. Joshua Agunbiade and The Upgrade Academy operations team for coaching context, Zoom invitations, private media portal access tokens, and WhatsApp community onboarding. We never sell or rent participant data.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "Effective 2026–2027",
    sections: [
      {
        heading: "1. Exclusive Cohort Participation",
        body: "Enrollment grants a personal, non-transferable seat and private access token for The Ordered Life mentorship program for the paid duration (monthly or annual). Sharing login tokens, Zoom links, or attempting to record/redistribute recorded library content is strictly prohibited and may result in immediate revocation of access.",
      },
      {
        heading: "2. Schedule & Delivery",
        body: "The Academy delivers two core monthly touchpoints (one live Zoom Q&A and one podcast session), with replays uploaded to the private member portal within 24–48 hours. Exact live dates are communicated in advance by the Lead Coach.",
      },
      {
        heading: "3. Commitment Statement",
        body: "The Academy is committed to creating structured, high-excellence learning experiences. Individual results depend on each participant's consistent discipline and application.",
      },
    ],
  },
  refund: {
    title: "Refund Policy",
    updated: "Effective 2026–2027",
    sections: [
      {
        heading: "1. Monthly Plan Access Refund",
        body: "If you pay for a Monthly Plan class and are unable to access the live session or recorded vault materials due to a platform or access issue, you are eligible for a full refund.",
      },
      {
        heading: "2. Annual Plan Pro-Rata Continuation Refund",
        body: "If you pay for the Annual Plan (₦80,000) and decide after any number of months (for example, after 2 or 3 months) that you do not wish to continue, we deduct only the months already accessed (calculated at the ₦7,500/month rate) and refund your remaining unused balance.",
      },
      {
        heading: "3. How to Apply & Processing Timeline",
        body: "Email thevineglobal1@gmail.com with your full name, registered email address, and Squad transaction reference. Once verified, your Media Vault access is closed and your refund is processed within 5–7 business days back to your original payment method.",
      },
    ],
  },
};

const QUICK_LINKS = [
  { label: "About The Academy", href: "/about" },
  { label: "12-Month Syllabus", href: "/curriculum" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Scholarship", href: "/scholarship" },
  { label: "Member Vault Login", href: "/portal" },
  { label: "FAQs", href: "/faqs" },
  { label: "Apply Now", href: "/#apply" },
] as const;

function YouTubeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function TikTokIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const ACTIVE_SOCIALS = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCqV0Z_Ru9WdWXmU9v29hV6A",
    Icon: YouTubeIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/_theupgradeacademy?jplx=Zjd0YmduaGlocDNz",
    Icon: InstagramIcon,
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@_theupgradeacademy",
    Icon: TikTokIcon,
  },
] as const;

export function FooterSection() {
  const [activeDoc, setActiveDoc] = useState<LegalDocKey | null>(null);

  const whatsappSupportUrl =
    process.env.NEXT_PUBLIC_WHATSAPP_SUPPORT_URL ||
    "https://wa.me/2349072453234";

  useEffect(() => {
    if (!activeDoc) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDoc(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeDoc]);

  return (
    <footer className="bg-charcoal text-warm-white">
      {/* Authentic Geometric TUA Pattern Divider along Top Edge */}
      <TuaPatternBand orientation="horizontal" className="h-3" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-5">
              <TuaHorizontalLogo theme="dark" showTagline />
              <TuaBrandSeal theme="dark" className="hidden h-20 w-20 sm:inline-flex" />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-warm-white/70">
              A personal development and coaching institution founded by Dr.
              Joshua Agunbiade, equipping growth-minded individuals with
              structure, practical wisdom, and accountability to become more.
            </p>
            <a
              href="https://theupgradeacademy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-peach transition-colors hover:text-warm-white"
            >
              <Globe className="h-3.5 w-3.5 text-vermilion" />
              <span>theupgradeacademy.com</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-peach">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-warm-white/75 transition-colors hover:text-peach"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Socials (SVG Icons Only) */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-peach">
              Support &amp; Community
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-warm-white/80">
              <li>
                <a
                  href={whatsappSupportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-peach"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-vermilion" />
                  <span>WhatsApp Support (+234 907 245 3234)</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:thevineglobal1@gmail.com"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-peach break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-vermilion" />
                  <span>thevineglobal1@gmail.com</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-warm-white/65">
                <MapPin className="h-4 w-4 shrink-0 text-peach" />
                <span>Jos, Plateau State, Nigeria • Global Online</span>
              </li>
            </ul>

            {/* Official SVG Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              {ACTIVE_SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`The Upgrade Academy on ${label}`}
                  title={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-warm-white/15 bg-warm-white/[0.04] text-warm-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-vermilion hover:bg-vermilion hover:text-warm-white"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}

              {/* LinkedIn — Coming Soon (not yet live) */}
              <span
                role="img"
                aria-label="LinkedIn (Coming soon)"
                title="LinkedIn (Coming Soon)"
                className="inline-flex h-11 w-11 cursor-not-allowed items-center justify-center rounded-xl border border-warm-white/10 bg-warm-white/[0.02] text-warm-white/35"
              >
                <LinkedInIcon className="h-[18px] w-[18px]" />
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-warm-white/10 pt-6 pb-[env(safe-area-inset-bottom)] text-xs text-warm-white/55 sm:flex-row sm:items-center">
          <p>© 2026–2027 The Upgrade Academy. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveDoc("privacy")}
              className="font-semibold transition-colors hover:text-peach"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc("terms")}
              className="font-semibold transition-colors hover:text-peach"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc("refund")}
              className="font-semibold transition-colors hover:text-peach"
            >
              Refund Policy
            </button>
          </div>
        </div>
      </div>

      {/* Slide-Over Legal Policy Drawer (Preserves User Scroll Position) */}
      <AnimatePresence>
        {activeDoc && (
          <div
            className="fixed inset-0 z-[90] flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setActiveDoc(null)}
              className="absolute inset-0 bg-charcoal/70 backdrop-blur-xs"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="relative z-10 flex h-full w-full max-w-lg flex-col bg-warm-white-pure text-charcoal shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-vermilion">
                    {LEGAL_DOCS[activeDoc].updated}
                  </span>
                  <h3
                    id="legal-drawer-title"
                    className="mt-0.5 text-xl font-extrabold text-charcoal"
                  >
                    {LEGAL_DOCS[activeDoc].title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  aria-label="Close legal policy drawer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-charcoal/15 text-charcoal hover:bg-charcoal hover:text-warm-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
                {LEGAL_DOCS[activeDoc].sections.map((sec) => (
                  <div key={sec.heading}>
                    <h4 className="text-sm font-extrabold text-charcoal">
                      {sec.heading}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-charcoal/10 px-6 py-4">
                <button
                  type="button"
                  onClick={() => setActiveDoc(null)}
                  className="h-11 w-full rounded-xl bg-charcoal text-sm font-bold text-warm-white transition-colors hover:bg-vermilion"
                >
                  Done Reading
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
