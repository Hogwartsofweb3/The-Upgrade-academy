"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Clock,
  FileText,
} from "lucide-react";
import { TuaPatternBand } from "@/components/BrandMark";
import {
  EDITORIAL_EASE,
  heroLineVariants,
  heroStaggerContainer,
} from "@/lib/motion";

/**
 * Tangible Value Stack extracted directly from The Ordered Life 12-month curriculum
 * (January: Write the Vision, February: Currency of Time, April: Business of Order)
 */
const HERO_VALUE_STACK = [
  {
    icon: FileText,
    title: "12-Month Vision Charter",
    detail: "Documented personal blueprint & quarterly milestones",
  },
  {
    icon: Clock,
    title: "Weekly Time-Audit System",
    detail: "Practical operating rhythm to eliminate focus leaks",
  },
  {
    icon: CheckSquare,
    title: "Order & Stewardship Toolkit",
    detail: "Repeatable checklists, accountability prompts & replays",
  },
] as const;

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-warm-white bg-editorial-grid pt-5 pb-12 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      {/* Subtle warm radial depth behind hero copy */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-peach/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Editorial Column */}
          <motion.div
            variants={heroStaggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Eyebrow Pills (Compact single-line on mobile) */}
            <motion.div
              variants={heroLineVariants}
              className="mb-4 flex flex-wrap items-center gap-2 sm:mb-6"
            >
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-charcoal px-3 py-1 text-[10px] font-bold uppercase tracking-[0.11em] text-warm-white sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.14em]">
                <span className="h-1.5 w-1.5 rounded-full bg-vermilion" />
                The Upgrade Academy • 12-Month Mentorship
              </span>
              <span className="hidden sm:inline-flex items-center rounded-full bg-peach/70 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-charcoal">
                Become More.
              </span>
            </motion.div>

            {/* Monumental Editorial Headline */}
            <motion.h1
              variants={heroLineVariants}
              className="text-[clamp(2.5rem,7vw,5.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-charcoal"
            >
              The Ordered
              <br />
              Life
              <span
                className="ml-1 inline-block h-[0.18em] w-[0.18em] bg-vermilion align-baseline"
                aria-hidden="true"
              />
            </motion.h1>

            {/* Upgraded Voice-of-Customer Tagline */}
            <motion.p
              variants={heroLineVariants}
              className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal/75 sm:mt-6 sm:text-lg lg:text-[1.15rem]"
            >
              A 12-month mentorship journey that brings you into the{" "}
              <strong className="font-bold text-charcoal">
                upgraded life you envision
              </strong>{" "}
              with{" "}
              <strong className="font-bold text-charcoal">
                relationships and results
              </strong>{" "}
              built on tested structure, reliable accountability, and timeless
              wisdom.
            </motion.p>

            {/* Primary & Secondary CTAs (Immediate opacity for instant Time-to-Interactive) */}
            <div className="mt-6 flex w-full flex-col gap-2.5 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#apply"
                className="group inline-flex h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-vermilion px-5 text-sm font-bold text-warm-white shadow-[0_8px_24px_rgba(244,67,54,0.28)] transition-all duration-200 hover:bg-vermilion-dark hover:shadow-[0_10px_28px_rgba(244,67,54,0.36)] active:scale-[0.98] sm:h-[52px] xl:px-7 xl:text-base"
              >
                <span>Apply for the Next Cohort</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#curriculum"
                className="group inline-flex h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-charcoal/20 bg-warm-white-pure px-5 text-sm font-bold text-charcoal transition-all duration-200 hover:border-charcoal hover:bg-charcoal hover:text-warm-white active:scale-[0.98] sm:h-[52px] xl:px-6 xl:text-base"
              >
                <BookOpen className="h-4 w-4 text-vermilion transition-colors group-hover:text-peach" />
                <span>Explore 12-Month Curriculum</span>
              </a>
            </div>

            {/* Tangible Curriculum Value Stack */}
            <motion.div
              variants={heroLineVariants}
              className="mt-6 grid w-full max-w-2xl grid-cols-1 gap-2.5 border-t border-charcoal/12 pt-5 sm:mt-8 sm:grid-cols-3 sm:gap-4 sm:pt-6"
            >
              {HERO_VALUE_STACK.map(({ icon: Icon, title, detail }) => (
                <div
                  key={title}
                  className="flex items-start gap-2.5 rounded-xl border border-charcoal/8 bg-warm-white-pure/90 p-3 sm:flex-col sm:gap-1.5"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-vermilion/10 text-vermilion">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold leading-snug text-charcoal sm:text-[13px]">
                      {title}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-charcoal/65">
                      {detail}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Portrait of Dr. Joshua Agunbiade + Credibility Note */}
          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
              <div className="relative overflow-hidden rounded-2xl bg-charcoal shadow-[0_24px_60px_rgba(25,25,25,0.18)] ring-1 ring-charcoal/15">
                <div className="flex">
                  <div className="relative aspect-[4/5] w-full flex-1 overflow-hidden bg-charcoal-soft">
                    <Image
                      src="/images/dr-joshua-hero.jpg"
                      alt="Dr. Joshua Agunbiade, Founder & Lead Coach, The Upgrade Academy"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 44vw"
                      className="object-cover object-[center_10%]"
                    />

                    <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-charcoal/80 px-3 py-1.5 backdrop-blur-md border border-warm-white/15">
                      <span className="h-2 w-2 rounded-full bg-vermilion" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-warm-white">
                        Lead Coach
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal via-charcoal/88 to-transparent px-5 pt-20 pb-5 sm:px-6 sm:pb-6">
                      <p className="font-editorial italic text-xs text-peach sm:text-sm">
                        &ldquo;You will not remain where you started.&rdquo;
                      </p>
                      <div className="mt-2 flex items-end justify-between gap-3 border-t border-warm-white/15 pt-3">
                        <div>
                          <p className="text-base font-extrabold tracking-tight text-warm-white sm:text-lg">
                            Dr. Joshua Agunbiade
                          </p>
                          <p className="text-xs font-medium text-warm-white/75">
                            Lead Pastor, The Publishers House (Jos &amp; Abuja)
                          </p>
                        </div>
                        <span className="shrink-0 rounded-md bg-vermilion/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-warm-white">
                          Founder
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Authentic Geometric TUA Brand Pattern Edge Accent */}
                  <TuaPatternBand
                    orientation="vertical"
                    className="w-6 shrink-0 sm:w-8 border-l border-charcoal/20"
                  />
                </div>
              </div>

              {/* Centered Credibility Note Directly Beneath Portrait (Mobile & Desktop) */}
              <div className="mt-4 rounded-xl border border-charcoal/12 bg-warm-white-pure px-4 py-3 text-center shadow-xs">
                <p className="text-xs font-bold leading-relaxed text-charcoal/85 sm:text-[13px]">
                  Mentored directly by{" "}
                  <strong className="font-extrabold text-charcoal">
                    Dr. Joshua Agunbiade
                  </strong>{" "}
                  (Medical Doctor &amp; Lead Pastor of{" "}
                  <strong className="font-extrabold text-vermilion">
                    The Publishers House
                  </strong>
                  , Jos &amp; Abuja).
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle architectural bottom divider */}
      <div className="mt-12 sm:mt-16">
        <TuaPatternBand orientation="horizontal" className="h-3 opacity-95" />
      </div>
    </section>
  );
}
