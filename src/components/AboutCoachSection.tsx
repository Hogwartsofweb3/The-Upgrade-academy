"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { TuaPatternBand } from "@/components/BrandMark";
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeUpVariants } from "@/lib/motion";

const CREDENTIALS = [
  "Lead Pastor, The Publishers House (Jos & Abuja)",
  "Medical Doctor & Seasoned Leadership Mentor",
  "Founder & Lead Coach, The Upgrade Academy",
] as const;

export function AboutCoachSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-[72px] overflow-hidden bg-charcoal bg-editorial-grid-dark py-12 text-warm-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[440px] lg:max-w-none overflow-hidden rounded-2xl border border-warm-white/12 bg-charcoal-soft shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/images/dr-joshua-about.jpg"
                  alt="Dr. Joshua Agunbiade speaking, Founder & Lead Coach of The Upgrade Academy"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[66%_16%] scale-[1.14] origin-top"
                />
                <TuaPatternBand
                  orientation="vertical"
                  className="absolute inset-y-0 left-0 z-10 w-5 sm:w-7"
                />
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-charcoal from-35% via-charcoal/90 via-70% to-transparent pl-9 pr-5 pt-24 pb-6 sm:pl-12 sm:pr-6">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-peach">
                    Jos &amp; Abuja, Nigeria • Global Online
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-warm-white">
                    Dr. Joshua Agunbiade
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative (Core Values now glide cleanly in the Marquee bar!) */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-peach">
              <span className="h-[2px] w-5 bg-vermilion" />
              About the Lead Coach
            </span>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-warm-white sm:text-4xl lg:text-[2.65rem]">
              Dr. Joshua Agunbiade
            </h2>
            <p className="mt-1 text-sm font-semibold text-peach/90 sm:text-base">
              Medical Doctor • Lead Pastor, The Publishers House (Jos &amp; Abuja)
            </p>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-warm-white/80 sm:text-base">
              <p>
                The Upgrade Academy was born out of a deep pastoral conviction
                that young people deserve far more than temporary inspiration
                and theoretical knowledge. They need clear direction, dependable
                structure, practical wisdom, and intentional environments that
                sustain long-term growth.
              </p>
              <p>
                As a medical doctor and the Lead Pastor of{" "}
                <strong className="text-warm-white">The Publishers House</strong>{" "}
                in Jos and Abuja, Dr. Joshua Agunbiade translates that
                conviction through{" "}
                <strong className="text-warm-white">The Ordered Life</strong>{" "}
                into a disciplined 12-month mentorship ecosystem, grounded in
                faith and timeless principles while welcoming growth-minded
                leaders from every background.
              </p>
            </div>

            <ul className="mt-6 space-y-2.5">
              {CREDENTIALS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-semibold text-warm-white/90"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-vermilion" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#apply"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-vermilion px-6 text-sm font-extrabold text-warm-white transition-all hover:bg-vermilion-dark active:scale-[0.98]"
              >
                <span>Enroll Under Dr. Joshua</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
