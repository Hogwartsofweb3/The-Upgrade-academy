"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, MessageCircle, X } from "lucide-react";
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
        body: "Your profile is used solely by Dr. Joshua Agunbiade and The Upgrade Academy operations team for coaching context, Zoom invitations, and WhatsApp community onboarding. We never sell or rent participant data.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "Effective 2026–2027",
    sections: [
      {
        heading: "1. Cohort Participation",
        body: "Enrollment grants a personal, non-transferable seat in The Ordered Life mentorship program for the paid duration (monthly or full-year). Sharing private Zoom links or recorded library credentials outside enrolled members is prohibited.",
      },
      {
        heading: "2. Schedule & Delivery",
        body: "The Academy delivers two core monthly touchpoints (one live Zoom Q&A and one podcast session), with replays uploaded within 24–48 hours. Exact live dates are communicated in advance by the Lead Coach.",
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
        heading: "7-Day Conditional Guarantee",
        body: "Participants are eligible for a full refund within 7 calendar days of payment if and only if no live sessions have been attended and no recorded library materials have been accessed.",
      },
      {
        heading: "How to Request a Refund",
        body: "Email contact@theupgradeacademy.com or message our official WhatsApp support line within 7 days of your Squad receipt, quoting your full name and Squad transaction reference.",
      },
      {
        heading: "Plan Upgrades",
        body: "Participants on the Monthly Plan may upgrade to Full-Year Access at any time by settling the balance through our support team.",
      },
    ],
  },
};

const QUICK_LINKS = [
  { label: "Curriculum", href: "#curriculum" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "About Dr. Joshua", href: "#about" },
  { label: "FAQs", href: "#faqs" },
  { label: "Apply Now", href: "#apply" },
] as const;

const SOCIALS = [
  { label: "YouTube", href: "https://youtube.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "X", href: "https://x.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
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
              Joshua Agunbiade—equipping growth-minded individuals with
              structure, practical wisdom, and accountability to become more.
            </p>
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

          {/* Support & Socials */}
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
                  href="mailto:contact@theupgradeacademy.com"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-peach"
                >
                  <Mail className="h-4 w-4 shrink-0 text-vermilion" />
                  <span>contact@theupgradeacademy.com</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-warm-white/65">
                <MapPin className="h-4 w-4 shrink-0 text-peach" />
                <span>Jos, Plateau State, Nigeria • Global Online</span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-warm-white/15 px-3 py-1.5 text-xs font-bold text-warm-white/80 transition-colors hover:border-vermilion hover:bg-vermilion hover:text-warm-white"
                >
                  {social.label}
                </a>
              ))}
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
