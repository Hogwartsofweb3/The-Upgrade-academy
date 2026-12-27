"use client";

import { motion } from "framer-motion";
import { Compass, Flame, Layers, Sparkles } from "lucide-react";
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeUpVariants } from "@/lib/motion";

const COMMITMENTS = [
  {
    index: "01",
    title: "EQUIP",
    description:
      "Provide practical knowledge, mental frameworks, and relevant skills that translate directly into daily execution.",
    surface: "bg-vermilion",
    tabFill: "#F44336",
    titleColor: "text-warm-white",
    bodyColor: "text-warm-white/90",
    numColor: "text-warm-white/60",
    icon: Layers,
  },
  {
    index: "02",
    title: "DEVELOP",
    description:
      "Build enduring character, leadership capacity, and quiet confidence anchored in timeless principles.",
    surface: "bg-peach",
    tabFill: "#FFBE98",
    titleColor: "text-charcoal",
    bodyColor: "text-charcoal/85",
    numColor: "text-charcoal/55",
    icon: Flame,
  },
  {
    index: "03",
    title: "EMPOWER",
    description:
      "Enable individuals to move beyond potential and create measurable, meaningful impact in their spheres.",
    surface: "bg-warm-white",
    tabFill: "#F4F1E8",
    titleColor: "text-vermilion",
    bodyColor: "text-charcoal/80",
    numColor: "text-charcoal/45",
    icon: Sparkles,
  },
] as const;

export function VisionPillarsSection() {
  return (
    <section className="relative">
      {/* Editorial Promise + Vision & Mission Split */}
      <div className="bg-warm-white py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Baskerville Pull-Quote */}
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mx-auto max-w-4xl text-center"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-vermilion">
              <span className="h-[2px] w-6 bg-vermilion" />
              The Academy Promise
              <span className="h-[2px] w-6 bg-vermilion" />
            </span>

            <blockquote className="mt-5 font-editorial italic text-[clamp(1.85rem,4.5vw,3.5rem)] leading-[1.2] tracking-[-0.015em] text-charcoal">
              &ldquo;You will not remain where you started.&rdquo;
            </blockquote>

            <p className="mx-auto mt-4 max-w-2xl text-sm text-charcoal/65 sm:text-base">
              A commitment to structured, transformative coaching experiences that
              challenge limitations, expand perspective, and deliver practical
              tools for lifelong advancement.
            </p>
          </motion.div>

          {/* Vision & Mission Editorial Split */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
            <motion.article
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="group relative overflow-hidden rounded-2xl border border-charcoal/10 bg-warm-white-pure p-7 shadow-[0_6px_24px_rgba(25,25,25,0.04)] transition-all duration-300 hover:border-vermilion/40 sm:p-9"
            >
              <div className="absolute top-0 left-0 h-full w-1 bg-vermilion" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-vermilion">
                  01 / Our Vision
                </span>
                <Compass className="h-5 w-5 text-charcoal/35 transition-colors group-hover:text-vermilion" />
              </div>
              <h2 className="mt-4 text-2xl font-extrabold text-charcoal sm:text-[1.75rem]">
                Intentional, Ordered &amp; Fruitful Lives
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                To raise a generation of disciplined, purpose-driven individuals
                who navigate life, work, and relationships with clarity, living
                ordered lives that lead effectively and produce lasting fruit.
              </p>
            </motion.article>

            <motion.article
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              transition={{ delay: 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-charcoal/10 bg-warm-white-pure p-7 shadow-[0_6px_24px_rgba(25,25,25,0.04)] transition-all duration-300 hover:border-charcoal/40 sm:p-9"
            >
              <div className="absolute top-0 left-0 h-full w-1 bg-charcoal" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-charcoal/65">
                  02 / Our Mission
                </span>
                <Layers className="h-5 w-5 text-charcoal/35 transition-colors group-hover:text-charcoal" />
              </div>
              <h2 className="mt-4 text-2xl font-extrabold text-charcoal sm:text-[1.75rem]">
                12 Months of Structured Mentorship
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                To deliver an accessible, structured 12-month coaching journey
                combining practical tools, honest accountability, and timeless
                wisdom, bridging the gap between raw potential and measurable
                personal transformation.
              </p>
            </motion.article>
          </div>
        </div>
      </div>

      {/* Three Commitment Pillars on Deep Charcoal (Brand Guide p. 8 U-Tab Silhouette) */}
      <div className="relative overflow-hidden bg-charcoal bg-editorial-grid-dark py-14 text-warm-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-peach">
              Our Three Commitments
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-warm-white sm:text-4xl lg:text-[2.65rem]">
              How We Deliver Transformation
            </h2>
            <p className="mt-3 text-sm text-warm-white/70 sm:text-base">
              Every live session, podcast, and accountability prompt is built
              around three non-negotiable pillars.
            </p>
          </motion.div>

          {/* 3 Signature U-Bottomed Stepped-Tab Cards */}
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            {COMMITMENTS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.1,
                    ease: EDITORIAL_EASE,
                  }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col"
                >
                  {/* Signature Stepped Top-Right Folder Tab (Brand Guide p. 8) */}
                  <div className="flex justify-end pr-0">
                    <svg
                      viewBox="0 0 110 22"
                      className="h-[20px] w-[104px] -mb-[1px]"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 22 L18 4 C20 1.5 23 0 26 0 H104 C107.3 0 110 2.7 110 6 V22 Z"
                        fill={pillar.tabFill}
                      />
                    </svg>
                  </div>

                  {/* U-Bottomed Body Card */}
                  <div
                    className={`flex flex-1 flex-col items-center justify-between rounded-tl-md rounded-b-[140px] px-7 pt-9 pb-14 text-center shadow-[0_20px_48px_rgba(0,0,0,0.35)] sm:px-8 sm:pt-10 sm:pb-16 ${pillar.surface}`}
                  >
                    <div className="flex flex-col items-center">
                      <span
                        className={`text-xs font-extrabold uppercase tracking-[0.22em] ${pillar.numColor}`}
                      >
                        {pillar.index}
                      </span>
                      <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-full bg-charcoal/10">
                        <Icon className={`h-5 w-5 ${pillar.titleColor}`} />
                      </div>
                      <h3
                        className={`mt-5 text-2xl font-extrabold tracking-tight sm:text-[1.75rem] ${pillar.titleColor}`}
                      >
                        {pillar.title}
                      </h3>
                      <p
                        className={`mt-3 max-w-[260px] text-sm leading-relaxed sm:text-[0.95rem] ${pillar.bodyColor}`}
                      >
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
