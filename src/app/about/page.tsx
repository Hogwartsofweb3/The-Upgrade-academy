import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, Layers } from "lucide-react";
import { TuaPatternBand } from "@/components/BrandMark";
import { CoreValuesMarquee } from "@/components/CoreValuesMarquee";
import { FooterSection } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "About The Upgrade Academy | Become More.",
  description:
    "Discover the mission, vision, values, and leadership of The Upgrade Academy, founded by Dr. Joshua Agunbiade.",
};

const CORE_VALUES = [
  {
    name: "Growth",
    detail: "We believe personal improvement is a lifelong responsibility.",
  },
  {
    name: "Excellence",
    detail: "We pursue high standards and quality in everything we build.",
  },
  {
    name: "Integrity",
    detail: "We uphold character, honesty, and personal responsibility.",
  },
  {
    name: "Purpose",
    detail: "We encourage intentional, clarity-driven, and meaningful living.",
  },
  {
    name: "Discipline",
    detail: "We believe lasting transformation requires consistent daily action.",
  },
  {
    name: "Impact",
    detail: "We measure real growth by the difference it creates in others.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-warm-white text-charcoal flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Institution Hero */}
        <section className="bg-warm-white bg-editorial-grid py-12 sm:py-18">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-charcoal/65 transition-colors hover:text-vermilion"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>

            <div className="mt-5 max-w-3xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-vermilion">
                <span className="h-[2px] w-5 bg-vermilion" />
                About The Institution
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
                The Upgrade Academy
              </h1>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80 sm:text-lg">
                The Upgrade Academy is a personal development and structured
                coaching institution committed to equipping growth-minded
                individuals with the knowledge, mindset, skills, and values
                required to become better versions of themselves.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70 sm:text-base">
                Born out of a conviction that people deserve far more than
                temporary motivation or theoretical ideas, the Academy provides
                structured learning experiences, practical coaching, and
                high-trust accountability environments that bridge the gap
                between raw potential and measurable personal transformation.
              </p>
            </div>

            {/* Vision & Mission */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-charcoal/10 bg-warm-white-pure p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-vermilion">
                    Our Vision
                  </span>
                  <Compass className="h-5 w-5 text-vermilion" />
                </div>
                <h2 className="mt-3 text-xl font-extrabold text-charcoal">
                  A Globally Recognised Institution for Transformation
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                  To become a globally recognised institution for personal
                  transformation, equipping generations of young professionals
                  and emerging leaders to live purposefully, lead effectively,
                  and create meaningful impact.
                </p>
              </div>

              <div className="rounded-2xl border border-charcoal/10 bg-warm-white-pure p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-charcoal/70">
                    Our Mission
                  </span>
                  <Layers className="h-5 w-5 text-charcoal" />
                </div>
                <h2 className="mt-3 text-xl font-extrabold text-charcoal">
                  Accessible, Structured &amp; Practical Coaching
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                  To provide accessible, structured, and transformative coaching
                  experiences anchored in timeless values, equipping individuals
                  aged 16 to 60 for personal, professional, and societal
                  advancement.
                </p>
              </div>
            </div>

            {/* Six Core Values */}
            <div className="mt-12">
              <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-vermilion">
                Our Six Core Values
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {CORE_VALUES.map((val, idx) => (
                  <div
                    key={val.name}
                    className="rounded-2xl border border-charcoal/10 bg-white p-5 shadow-2xs"
                  >
                    <span className="text-[11px] font-extrabold text-vermilion">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 text-base font-extrabold text-charcoal">
                      {val.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal/70 sm:text-sm">
                      {val.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CoreValuesMarquee />

        {/* Leadership Spotlight: Dr. Joshua Agunbiade */}
        <section className="bg-charcoal bg-editorial-grid-dark py-14 text-warm-white sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-[380px] lg:max-w-none overflow-hidden rounded-2xl border border-warm-white/12 bg-charcoal-soft shadow-2xl">
                  <div className="relative aspect-[4/5] w-full overflow-hidden">
                    <Image
                      src="/images/dr-joshua-about.jpg"
                      alt="Dr. Joshua Agunbiade, Founder & Lead Coach of The Upgrade Academy"
                      fill
                      sizes="(max-width: 1024px) 100vw, 38vw"
                      className="object-cover object-[66%_16%] scale-[1.14] origin-top"
                    />
                    <TuaPatternBand
                      orientation="vertical"
                      className="absolute inset-y-0 left-0 z-10 w-5 sm:w-6"
                    />
                    <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-charcoal from-35% via-charcoal/90 via-70% to-transparent pl-9 pr-5 pt-20 pb-5">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-peach">
                        Founder &amp; Lead Coach
                      </p>
                      <p className="mt-0.5 text-base font-extrabold text-warm-white">
                        Dr. Joshua Agunbiade
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-peach">
                  <span className="h-[2px] w-5 bg-vermilion" />
                  Academy Leadership
                </span>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-warm-white sm:text-3xl">
                  Led by Dr. Joshua Agunbiade
                </h2>
                <p className="mt-1 text-sm font-semibold text-peach/90">
                  Medical Doctor • Lead Pastor, The Publishers House (Jos &amp; Abuja)
                </p>
                <p className="mt-4 text-sm leading-relaxed text-warm-white/80 sm:text-base">
                  The Upgrade Academy is led by Dr. Joshua Agunbiade, a medical
                  doctor and the Lead Pastor of The Publishers House across Jos
                  and Abuja. Inspired by his pastoral commitment to developing
                  whole, disciplined leaders, he directs the Academy&apos;s
                  flagship 12-month mentorship cohort,{" "}
                  <strong className="text-warm-white">The Ordered Life</strong>,
                  combining faith-informed principles with practical, real-world
                  execution.
                </p>

                <ul className="mt-5 space-y-2 text-sm text-warm-white/85">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-vermilion" />
                    <span>Founder &amp; Lead Coach, The Upgrade Academy</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-vermilion" />
                    <span>Lead Pastor, The Publishers House (Jos &amp; Abuja)</span>
                  </li>
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/#apply"
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-vermilion px-6 text-sm font-extrabold text-warm-white hover:bg-vermilion-dark"
                  >
                    <span>Apply for The Ordered Life</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/curriculum"
                    className="inline-flex h-12 items-center justify-center rounded-xl border border-warm-white/25 px-5 text-sm font-bold text-warm-white hover:bg-warm-white/10"
                  >
                    View 12-Month Syllabus
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
}
