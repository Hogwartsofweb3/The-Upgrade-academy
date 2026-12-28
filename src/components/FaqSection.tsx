"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeUpVariants } from "@/lib/motion";

export const FAQS = [
  {
    q: "Will I get access to recordings?",
    a: "Yes. All live Zoom sessions are recorded and uploaded to our token-gated Private Media Vault within 24–48 hours so you can revisit key lessons or catch up across timezones.",
  },
  {
    q: "What is the refund policy?",
    a: "Monthly Plan members receive a full refund if they are unable to access the live class or recorded materials. Annual Plan members who decide after any number of months (for example, after 2 or 3 months) that they do not wish to continue are refunded the remaining unused balance (after deducting accessed months at ₦7,500/month). To apply, email thevineglobal1@gmail.com with your full name and Squad reference; approved refunds are processed within 5–7 business days.",
  },
  {
    q: "Is there a certificate?",
    a: "Yes. A digital Certificate of Completion is issued at the end of the 12-month journey to participants who attend all 12 monthly sessions.",
  },
  {
    q: "Are there prerequisites?",
    a: "An open heart, willingness to do the work, and commitment to the monthly rhythm. No formal academic background or prior leadership title is required.",
  },
  {
    q: "Can I join mid-year?",
    a: "Yes. You can join at any point during the calendar year and receive access to previous months' recordings once you pay for them (Annual Plan includes priority archive access).",
  },
  {
    q: "How do live sessions work?",
    a: "Zoom links and calendar reminders are sent via email ahead of time. Sessions are interactive with live teaching, Q&A, and practical assignments.",
  },
  {
    q: "How much time do I need to commit each month?",
    a: "Expect roughly 3–4 hours per month across one live Zoom Q&A session, one deep-dive podcast session, and practical accountability reflection.",
  },
  {
    q: "What payment methods are accepted?",
    a: "Local Nigerian debit cards, instant bank transfers, and USSD via Squad by GTCO, as well as international debit/credit cards for diaspora participants.",
  },
  {
    q: "Can I upgrade from the Monthly Plan to Full-Year Access later?",
    a: "Yes. Message our support team anytime to pay the balance and switch to the Annual Plan.",
  },
] as const;

interface FaqSectionProps {
  previewOnly?: boolean;
}

export function FaqSection({ previewOnly = false }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = previewOnly ? FAQS.slice(0, 3) : FAQS;

  return (
    <section
      id="faqs"
      className="scroll-mt-[72px] bg-warm-white py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-vermilion">
            <span className="h-[2px] w-5 bg-vermilion" />
            Questions &amp; Clarity
            <span className="h-[2px] w-5 bg-vermilion" />
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl lg:text-[2.65rem]">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-charcoal/70 sm:text-base">
            {previewOnly
              ? "Quick answers to the top questions before securing your seat."
              : "Everything you need to know about the cadence, recordings, certificates, payments, and expectations."}
          </p>
        </motion.div>

        <div className="mt-10 divide-y divide-charcoal/10 overflow-hidden rounded-2xl border border-charcoal/12 bg-warm-white-pure shadow-[0_10px_30px_rgba(25,25,25,0.04)]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-warm-white/60 sm:px-7 sm:py-5"
                >
                  <span className="text-sm font-extrabold text-charcoal sm:text-base">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? "bg-vermilion text-warm-white"
                        : "bg-charcoal/6 text-charcoal"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-0.5 text-sm leading-relaxed text-charcoal/75 sm:px-7 sm:pb-6 sm:text-[0.95rem]">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {previewOnly && (
          <div className="mt-7 text-center">
            <Link
              href="/faqs"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-charcoal/20 bg-warm-white-pure px-5 text-sm font-extrabold text-charcoal transition-all hover:border-charcoal hover:bg-charcoal hover:text-warm-white"
            >
              <span>View All {FAQS.length} Frequently Asked Questions</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
