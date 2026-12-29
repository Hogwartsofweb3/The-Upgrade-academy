"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Check,
  CreditCard,
  GraduationCap,
  Minus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  PRICING_PLANS,
  type PlanId,
  formatNaira,
} from "@/data/plans";
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeUpVariants } from "@/lib/motion";

interface PricingSectionProps {
  selectedPlan: PlanId;
  onSelectPlan: (planId: PlanId) => void;
}

const COMPARISON_ROWS = [
  {
    feature: "Live Monthly Zoom Q&A + Deep-Dive Podcast",
    monthly: "Paid month only",
    annual: "All 12 months",
  },
  {
    feature: "Private Token Access to Recorded Media Vault",
    monthly: "Paid month only",
    annual: "Full 12-month archive",
  },
  {
    feature: "Priority Access to Prior Recordings (Mid-Year Join)",
    monthly: false,
    annual: true,
  },
  {
    feature: "Exclusive WhatsApp Accountability Community",
    monthly: false,
    annual: true,
  },
  {
    feature: "Digital Certificate of Completion (12/12 Attendance)",
    monthly: false,
    annual: true,
  },
  {
    feature: "Annual Cost Savings (11.11% Off Monthly Rate)",
    monthly: "₦90,000 / year",
    annual: "₦80,000 (Save ₦10,000)",
  },
] as const;

export function PricingSection({
  selectedPlan,
  onSelectPlan,
}: PricingSectionProps) {
  const handleChoose = (planId: PlanId) => {
    onSelectPlan(planId);
    const el = document.getElementById("apply");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="pricing"
      className="relative scroll-mt-[72px] overflow-hidden bg-warm-white-pure py-12 sm:py-20 lg:py-24 border-t border-charcoal/8"
    >
      {/* Subtle architectural warm glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-peach/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-vermilion">
            <span className="h-[2px] w-5 bg-vermilion" />
            Tuition &amp; Enrollment Plans
            <span className="h-[2px] w-5 bg-vermilion" />
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl lg:text-[2.75rem]">
            Invest in a Year of Structure
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-charcoal/70 sm:text-base">
            Transparent Naira pricing processed securely via Squad by GTCO
            (Nigerian cards, instant bank transfer, USSD &amp; international
            cards accepted).
          </p>

          {/* Open Capacity Banner */}
          <div className="mx-auto mt-7 inline-flex w-full max-w-2xl flex-col gap-3 rounded-2xl border border-peach bg-charcoal px-5 py-4 text-left text-warm-white shadow-lg sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-vermilion text-warm-white">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-peach">
                  Open Cohort Enrollment • First Come, First Served
                </p>
                <p className="text-xs text-warm-white/80 sm:text-sm">
                  Registration closes 7 days before each cohort/month begins.
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-warm-white/10 px-3 py-1 text-[11px] font-bold text-peach sm:self-center">
              <span className="h-2 w-2 animate-pulse rounded-full bg-vermilion" />
              Enrollment Open
            </span>
          </div>
        </motion.div>

        {/* Elevated 2-Card Centered Pricing Comparison (Monthly vs Annual) */}
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-8">
          {PRICING_PLANS.map((plan, idx) => {
            const isSelected = selectedPlan === plan.id;
            const isFlagship = plan.highlighted;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl transition-all duration-300 ${
                  isFlagship
                    ? "order-first md:order-none bg-charcoal text-warm-white ring-2 ring-vermilion shadow-[0_28px_70px_rgba(25,25,25,0.24)]"
                    : "bg-white text-charcoal border border-charcoal/14 shadow-[0_12px_34px_rgba(25,25,25,0.06)] hover:border-charcoal/35 hover:shadow-[0_18px_42px_rgba(25,25,25,0.1)]"
                }`}
              >
                {isFlagship ? (
                  <>
                    <div className="h-1.5 w-full bg-vermilion" />
                    <div
                      className="pointer-events-none absolute -top-24 -right-24 h-60 w-60 rounded-full bg-vermilion/20 blur-3xl"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <div className="h-1.5 w-full bg-peach" />
                )}

                <div className="relative flex flex-1 flex-col p-6 sm:p-8 lg:p-9">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] ${
                        isFlagship
                          ? "bg-vermilion text-warm-white"
                          : "bg-peach/65 text-charcoal"
                      }`}
                    >
                      {isFlagship && <Sparkles className="h-3 w-3" />}
                      {plan.badge}
                    </span>

                    {isSelected && (
                      <span
                        className={`text-[10px] font-extrabold uppercase tracking-[0.14em] ${
                          isFlagship ? "text-peach" : "text-vermilion"
                        }`}
                      >
                        Selected
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-5 text-2xl font-extrabold ${
                      isFlagship ? "text-warm-white" : "text-charcoal"
                    }`}
                  >
                    {plan.name}
                  </h3>

                  <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span
                      className={`text-4xl font-extrabold tracking-tight sm:text-[2.85rem] ${
                        isFlagship ? "text-warm-white" : "text-charcoal"
                      }`}
                    >
                      {formatNaira(plan.priceNaira)}
                    </span>

                    {plan.originalPriceNaira && (
                      <span
                        className={`text-base font-bold sm:text-lg ${
                          isFlagship ? "text-warm-white/45" : "text-charcoal/45"
                        }`}
                        aria-label={`Standard price ${formatNaira(plan.originalPriceNaira)}`}
                      >
                        (
                        <span className="line-through decoration-vermilion decoration-2">
                          {formatNaira(plan.originalPriceNaira)}
                        </span>
                        )
                      </span>
                    )}

                    <span
                      className={`text-sm font-semibold ${
                        isFlagship ? "text-warm-white/65" : "text-charcoal/60"
                      }`}
                    >
                      {plan.cadence}
                    </span>
                  </div>

                  <p
                    className={`mt-2 text-xs font-bold ${
                      isFlagship ? "text-peach" : "text-vermilion"
                    }`}
                  >
                    {plan.subLabel}
                  </p>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isFlagship ? "text-warm-white/75" : "text-charcoal/70"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div
                    className={`my-6 h-px w-full ${
                      isFlagship ? "bg-warm-white/12" : "bg-charcoal/10"
                    }`}
                  />

                  <ul className="space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isFlagship
                              ? "bg-vermilion/20 text-peach"
                              : "bg-vermilion/10 text-vermilion"
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span
                          className={
                            isFlagship ? "text-warm-white/90" : "text-charcoal/80"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative px-6 pb-6 sm:px-8 sm:pb-8 lg:px-9 lg:pb-9">
                  <button
                    type="button"
                    onClick={() => handleChoose(plan.id)}
                    className={`group flex h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-all active:scale-[0.98] ${
                      isFlagship
                        ? "bg-vermilion text-warm-white shadow-[0_10px_28px_rgba(244,67,54,0.35)] hover:bg-vermilion-dark"
                        : "bg-charcoal text-warm-white hover:bg-vermilion"
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <p
                    className={`mt-3 text-center text-[11px] leading-snug ${
                      isFlagship ? "text-warm-white/55" : "text-charcoal/55"
                    }`}
                  >
                    {plan.footnote}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clear Side-by-Side Value Comparison Table (Why Annual Wins) */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-charcoal/12 bg-white shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-charcoal/10 bg-warm-white px-5 py-3.5 sm:px-6">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-vermilion" />
              <h3 className="text-xs font-extrabold uppercase tracking-[0.14em] text-charcoal">
                Plan Benefit Comparison
              </h3>
            </div>
            <span className="text-[11px] font-bold text-vermilion">
              Annual Saves 11.11%
            </span>
          </div>
          <div>
            <table className="w-full table-fixed text-left text-[11px] leading-snug sm:text-sm">
              <thead>
                <tr className="border-b border-charcoal/10 bg-warm-white-pure text-[10px] font-extrabold uppercase tracking-wider text-charcoal/65 sm:text-[11px]">
                  <th className="w-[46%] px-3 py-2.5 sm:w-[50%] sm:px-5 sm:py-3">
                    What You Gain
                  </th>
                  <th className="w-[26%] px-1.5 py-2.5 text-center sm:w-[25%] sm:px-4 sm:py-3">
                    Monthly
                    <span className="block font-bold text-charcoal/50 sm:inline sm:ml-1">
                      (₦7.5k)
                    </span>
                  </th>
                  <th className="w-[28%] bg-charcoal px-1.5 py-2.5 text-center text-peach sm:w-[25%] sm:px-4 sm:py-3">
                    Annual
                    <span className="block font-bold text-peach/80 sm:inline sm:ml-1">
                      (₦80k)
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/8">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-3 py-2.5 font-semibold text-charcoal/85 sm:px-5 sm:py-3">
                      {row.feature}
                    </td>
                    <td className="px-1.5 py-2.5 text-center text-charcoal/65 sm:px-4 sm:py-3">
                      {typeof row.monthly === "boolean" ? (
                        row.monthly ? (
                          <Check className="mx-auto h-4 w-4 text-vermilion" />
                        ) : (
                          <Minus className="mx-auto h-4 w-4 text-charcoal/30" />
                        )
                      ) : (
                        <span>{row.monthly}</span>
                      )}
                    </td>
                    <td className="bg-charcoal/[0.04] px-1.5 py-2.5 text-center font-bold text-charcoal sm:px-4 sm:py-3">
                      {typeof row.annual === "boolean" ? (
                        <Check className="mx-auto h-4 w-4 stroke-[3] text-vermilion" />
                      ) : (
                        <span className="text-vermilion">{row.annual}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Visible Strict Access-Only Refund Policy Card */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mx-auto mt-8 max-w-4xl rounded-2xl border border-peach bg-peach/20 p-5 sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-charcoal text-peach">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div className="flex-1 space-y-3 text-sm">
              <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-charcoal">
                Clear Access-Only Refund Policy
              </h3>
              <ol className="space-y-2.5 text-xs leading-relaxed text-charcoal/85 sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-charcoal text-[10px] font-extrabold text-peach">
                    1
                  </span>
                  <span>
                    <strong className="text-charcoal">Non-Refundable Tuition:</strong>{" "}
                    All Monthly and Annual tuition payments are non-refundable
                    once access to the program has been granted.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-charcoal text-[10px] font-extrabold text-peach">
                    2
                  </span>
                  <span>
                    <strong className="text-charcoal">Access Failure Exception:</strong>{" "}
                    A refund is issued <strong>only</strong> if you have paid
                    and are unable to access the live Q&amp;A sessions, classes,
                    or recorded Media Vault materials due to a verified issue on
                    our end.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-charcoal text-[10px] font-extrabold text-peach">
                    3
                  </span>
                  <span>
                    <strong className="text-charcoal">
                      How to Apply &amp; Timeline:
                    </strong>{" "}
                    Email{" "}
                    <a
                      href="mailto:thevineglobal1@gmail.com"
                      className="font-bold text-vermilion underline underline-offset-2"
                    >
                      thevineglobal1@gmail.com
                    </a>{" "}
                    with your full name and Squad reference. Verified
                    access-failure refunds are processed within{" "}
                    <strong>5–7 business days</strong>.
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </motion.div>

        {/* Clean Pill Security Badges (Fixes Mobile Dangling Bullet Alignment) */}
        <div className="mx-auto mt-7 flex max-w-3xl flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/12 bg-white px-3.5 py-1.5 text-xs font-semibold text-charcoal/80">
            <ShieldCheck className="h-3.5 w-3.5 text-vermilion shrink-0" />
            Secured by Squad (GTCO)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/12 bg-white px-3.5 py-1.5 text-xs font-semibold text-charcoal/80">
            <CreditCard className="h-3.5 w-3.5 text-vermilion shrink-0" />
            Card, Bank Transfer, USSD &amp; International Cards
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/12 bg-white px-3.5 py-1.5 text-xs font-semibold text-charcoal/80">
            <RotateCcw className="h-3.5 w-3.5 text-vermilion shrink-0" />
            Access-Guaranteed Refund Policy
          </span>
        </div>

        {/* Dedicated Scholarship Subpage Link */}
        <div className="mt-6 text-center">
          <Link
            href="/scholarship"
            className="inline-flex items-center gap-2 text-xs font-extrabold text-charcoal/80 underline decoration-vermilion/60 underline-offset-4 transition-colors hover:text-vermilion sm:text-sm"
          >
            <GraduationCap className="h-4 w-4 text-vermilion" />
            <span>
              Unable to afford tuition right now? Apply for a Scholarship →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
