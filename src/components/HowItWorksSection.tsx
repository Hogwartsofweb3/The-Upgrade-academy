"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck2,
  ClipboardList,
  CreditCard,
  MessageSquareHeart,
} from "lucide-react";
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeUpVariants } from "@/lib/motion";

const STEPS = [
  {
    num: "01",
    icon: ClipboardList,
    title: "Complete Your Application",
    description:
      "Share your profile, primary growth goals, and preferred payment plan in under two minutes.",
    badgeClass: "bg-charcoal text-warm-white",
  },
  {
    num: "02",
    icon: CreditCard,
    title: "Select Plan & Confirm Seat",
    description:
      "Complete secure payment via Squad using Nigerian debit cards, instant bank transfer, USSD, or international cards.",
    badgeClass: "bg-vermilion text-warm-white",
  },
  {
    num: "03",
    icon: MessageSquareHeart,
    title: "Instant Onboarding",
    description:
      "Receive your verified confirmation receipt, cohort calendar updates, and WhatsApp community onboarding.",
    badgeClass: "bg-peach text-charcoal",
  },
  {
    num: "04",
    icon: CalendarCheck2,
    title: "Commit to the Monthly Rhythm",
    description:
      "Attend live Zoom Q&A sessions, listen to monthly podcasts, and execute practical accountability prompts.",
    badgeClass: "bg-charcoal text-warm-white",
  },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-[72px] bg-warm-white py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mx-auto mb-3 h-[3px] w-10 rounded-full bg-vermilion" />
          <h2 className="text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl lg:text-[2.85rem]">
            How It Works
          </h2>
          <h3 className="mt-2 text-lg font-bold tracking-tight text-charcoal/80 sm:text-xl">
            Four Steps to an Ordered Year
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal/65 sm:text-base">
            A streamlined, transparent enrollment path from application to your
            first live mentorship session.
          </p>
        </motion.div>

        {/* Horizontal 4-Step Numbered Rail */}
        <div className="relative mt-14">
          {/* Desktop connecting rail line tucked cleanly behind cards */}
          <div
            className="pointer-events-none absolute top-11 right-12 left-12 z-0 hidden h-[2px] bg-gradient-to-r from-charcoal/15 via-vermilion/40 to-charcoal/15 lg:block"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group relative flex flex-col rounded-2xl border border-charcoal/10 bg-warm-white-pure p-6 shadow-[0_6px_22px_rgba(25,25,25,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-vermilion/40"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-sm font-extrabold tracking-wider shadow-xs ${step.badgeClass}`}
                    >
                      {step.num}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/5 text-charcoal/60 transition-colors group-hover:bg-vermilion/10 group-hover:text-vermilion">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/70">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
          {/* Section CTA */}
          <div className="mt-10 text-center">
            <a
              href="#apply"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-charcoal px-7 text-sm font-extrabold text-warm-white transition-all hover:bg-vermilion active:scale-[0.98]"
            >
              <span>Start Step 01: Complete Your Application</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
