import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, Unlock } from "lucide-react";
import { CurriculumArt } from "@/components/CurriculumArt";
import { FooterSection } from "@/components/FooterSection";
import { Navbar } from "@/components/Navbar";
import { CURRICULUM_MONTHS, getMonthAccessState } from "@/data/curriculum";

export const metadata: Metadata = {
  title: "12-Month Curriculum Syllabus | The Upgrade Academy",
  description:
    "Explore the full 12-Month Ordered Life roadmap, monthly themes, and progressive unlock schedule.",
};

export default function CurriculumPage() {
  const now = new Date();

  return (
    <div className="min-h-screen bg-warm-white text-charcoal flex flex-col">
      <Navbar />
      <main className="flex-1 py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-charcoal/65 transition-colors hover:text-vermilion"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-vermilion">
                <span className="h-[2px] w-5 bg-vermilion" />
                Full Program Syllabus
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
                12 Months of Intentional Progress
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
                January is open now for full inspection. Each upcoming month
                automatically unlocks 3 days before the previous month ends.
              </p>
            </div>
            <Link
              href="/#apply"
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-vermilion px-6 text-sm font-extrabold text-warm-white hover:bg-vermilion-dark"
            >
              <span>Apply for This Cohort</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CURRICULUM_MONTHS.map((month) => {
              const access = getMonthAccessState(month.monthNumber, now);
              const locked = !access.isUnlocked;

              return (
                <article
                  key={month.code}
                  className={`flex flex-col justify-between rounded-2xl border p-5 ${
                    locked
                      ? "border-charcoal/10 bg-warm-white-pure/70"
                      : "border-vermilion/40 bg-white shadow-md"
                  }`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-extrabold uppercase tracking-[0.16em] ${
                          locked ? "text-charcoal/45" : "text-vermilion"
                        }`}
                      >
                        {month.code} / {month.monthName}
                      </span>
                      {locked ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-charcoal/8 px-2.5 py-1 text-[10px] font-extrabold uppercase text-charcoal/65">
                          <Lock className="h-3 w-3" />
                          Unlocks {access.unlockLabel}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-vermilion/10 px-2.5 py-1 text-[10px] font-extrabold uppercase text-vermilion">
                          <Unlock className="h-3 w-3" />
                          Open Now
                        </span>
                      )}
                    </div>

                    <CurriculumArt monthNumber={month.monthNumber} locked={locked} />

                    <h2
                      className={`mt-4 text-lg font-extrabold ${
                        locked ? "text-charcoal/65" : "text-charcoal"
                      }`}
                    >
                      {month.title}
                    </h2>

                    {locked ? (
                      <p className="mt-2 text-xs leading-relaxed text-charcoal/55">
                        Full curriculum breakdown and session access open 3 days
                        before {month.monthName} begins.
                      </p>
                    ) : (
                      <div className="mt-2.5 space-y-3">
                        <p className="text-xs leading-relaxed text-charcoal/75">
                          {month.summary}
                        </p>
                        <ul className="space-y-1.5">
                          {month.outcomes.map((out) => (
                            <li
                              key={out}
                              className="flex items-start gap-2 text-xs text-charcoal/85"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-vermilion" />
                              <span>{out}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
