"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, ShieldCheck, Sparkles, Users } from "lucide-react";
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

          {/* Open Capacity Banner — First Come, First Served */}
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
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-8">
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
                {/* Top Vermilion accent stripe on Annual flagship */}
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
                  {/* Top Badge */}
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

                  {/* Plan Title & Price with Bracketed Strikethrough Anchor */}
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

                  {/* Divider */}
                  <div
                    className={`my-6 h-px w-full ${
                      isFlagship ? "bg-warm-white/12" : "bg-charcoal/10"
                    }`}
                  />

                  {/* Features List */}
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

                {/* Card Footer CTA */}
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

        {/* Payment Security & Guarantee Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-charcoal/65">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-vermilion" />
            Secured by Squad (GTCO)
          </span>
          <span>•</span>
          <span>Card, Bank Transfer, USSD &amp; International Cards</span>
          <span>•</span>
          <span>7-Day Conditional Refund Policy</span>
        </div>
      </div>
    </section>
  );
}
