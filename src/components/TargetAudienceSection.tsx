"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Compass,
  HeartHandshake,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeUpVariants } from "@/lib/motion";

const AUDIENCE_PROFILES = [
  {
    num: "01",
    icon: Briefcase,
    title: "Young Professionals & Emerging Leaders (25–40)",
    detail:
      "Career builders and rising leaders ready to replace scattered effort with structured personal mastery and executive clarity.",
  },
  {
    num: "02",
    icon: Compass,
    title: "Entrepreneurs & Ministry Workers",
    detail:
      "Founders, builders, and ministry servants seeking practical wisdom, disciplined execution, and sustainable stewardship.",
  },
  {
    num: "03",
    icon: TrendingUp,
    title: "Disciplined, Long-Term Thinkers",
    detail:
      "Individuals who reject overnight hype and value the quiet, compounding power of consistent monthly growth.",
  },
  {
    num: "04",
    icon: ShieldCheck,
    title: "Action-Takers Ready to Invest",
    detail:
      "People willing to invest their time, attention, and resources into measurable transformation rather than passive consumption.",
  },
  {
    num: "05",
    icon: HeartHandshake,
    title: "Seekers of Spiritual & Practical Mentorship",
    detail:
      "Growth-minded individuals who appreciate faith-informed principles delivered with real-world intelligence under a pastor and coach.",
  },
] as const;

export function TargetAudienceSection() {
  return (
    <section className="bg-warm-white py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Intro */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-vermilion">
              <span className="h-[2px] w-5 bg-vermilion" />
              Who This Is For
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-charcoal sm:text-4xl lg:text-[2.6rem]">
              Built for Intentional Growth, Not Temporary Motivation.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-charcoal/75 sm:text-base">
              Unlike platforms built around fleeting hype, The Ordered Life is
              engineered for people who want systems, honest feedback, and a
              full calendar year of intentional progress.
            </p>

            {/* Inclusivity Callout Card */}
            <div className="mt-6 rounded-2xl border border-peach bg-peach/30 p-6">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-charcoal">
                <CheckCircle2 className="h-4 w-4 text-vermilion shrink-0" />
                <span>Open Academy Welcome • Ages 16–60</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                While this cohort&apos;s pace is tailored around young
                professionals and emerging leaders (25–40), The Upgrade Academy
                warmly welcomes growth-minded individuals aged{" "}
                <strong className="font-bold text-charcoal">16 to 60</strong>{" "}
                across all backgrounds who share a hunger to become more.
              </p>
            </div>

            {/* Desktop CTA (Mobile CTA sits below the 5th category) */}
            <div className="mt-6 hidden lg:block">
              <a
                href="#apply"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-vermilion px-6 text-sm font-extrabold text-warm-white shadow-[0_8px_22px_rgba(244,67,54,0.28)] transition-all hover:bg-vermilion-dark active:scale-[0.98]"
              >
                <span>This Sounds Like Me • Apply Now</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          {/* Right 5-Point Editorial Checklist */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {AUDIENCE_PROFILES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group relative flex items-start gap-4 rounded-2xl border border-charcoal/10 bg-warm-white-pure p-5 transition-all duration-200 hover:border-vermilion/40 hover:shadow-[0_10px_28px_rgba(25,25,25,0.06)] sm:gap-5 sm:p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-charcoal text-warm-white transition-colors duration-200 group-hover:bg-vermilion">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-extrabold text-charcoal sm:text-lg">
                        {item.title}
                      </h3>
                      <span className="shrink-0 text-xs font-extrabold tracking-widest text-charcoal/30 group-hover:text-vermilion">
                        {item.num}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            {/* Mobile CTA positioned directly underneath the 5th category */}
            <div className="mt-2 lg:hidden">
              <a
                href="#apply"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-vermilion px-6 text-sm font-extrabold text-warm-white shadow-[0_8px_22px_rgba(244,67,54,0.28)] transition-all hover:bg-vermilion-dark active:scale-[0.98]"
              >
                <span>This Sounds Like Me • Apply Now</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
