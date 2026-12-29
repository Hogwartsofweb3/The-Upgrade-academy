"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Lock,
  Radio,
  Unlock,
  Video,
  X,
} from "lucide-react";
import { CurriculumArt } from "@/components/CurriculumArt";
import {
  CURRICULUM_MONTHS,
  type CurriculumMonth,
  getMonthAccessState,
} from "@/data/curriculum";
import { EDITORIAL_EASE, VIEWPORT_ONCE, fadeUpVariants } from "@/lib/motion";

const OVERVIEW_ITEMS = [
  {
    icon: Calendar,
    label: "Duration",
    value: "Jan–Dec / Rolling 12-Month Cohort",
  },
  {
    icon: Radio,
    label: "Monthly Rhythm",
    value: "2 Sessions/Mo (1 Live Zoom Q&A + 1 Podcast)",
  },
  {
    icon: Video,
    label: "Recorded Library",
    value: "Uploaded within 24–48 hrs post-live",
  },
  {
    icon: Clock,
    label: "Progressive Unlock",
    value: "Next month opens 3 days before month-end",
  },
] as const;

const CURRICULUM_DELIVERABLES = [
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

export function CurriculumCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState<CurriculumMonth | null>(null);
  const [lockedFeedback, setLockedFeedback] = useState<{
    monthNumber: number;
    message: string;
  } | null>(null);

  // Evaluate time-gated unlock states once on mount/render
  const monthStates = useMemo(() => {
    const now = new Date();
    return CURRICULUM_MONTHS.map((m) => ({
      month: m,
      access: getMonthAccessState(m.monthNumber, now),
    }));
  }, []);

  // Lock body scroll when detail modal is open
  useEffect(() => {
    if (!selectedMonth) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedMonth(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedMonth]);

  // Clear locked nudge automatically
  useEffect(() => {
    if (!lockedFeedback) return;
    const t = setTimeout(() => setLockedFeedback(null), 4200);
    return () => clearTimeout(t);
  }, [lockedFeedback]);

  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(CURRICULUM_MONTHS.length - 1, index));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (!card) return;
    track.scrollTo({
      left: card.offsetLeft,
      behavior: "smooth",
    });
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const scrollLeft = track.scrollLeft;
    let nearest = 0;
    let minDiff = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const diff = Math.abs(el.offsetLeft - scrollLeft);
      if (diff < minDiff) {
        minDiff = diff;
        nearest = idx;
      }
    });
    setActiveIndex(nearest);
  };

  const handleCardClick = (
    month: CurriculumMonth,
    isUnlocked: boolean,
    unlockLabel: string
  ) => {
    if (isUnlocked) {
      setLockedFeedback(null);
      setSelectedMonth(month);
    } else {
      setLockedFeedback({
        monthNumber: month.monthNumber,
        message: `${month.monthName} opens on ${unlockLabel} (3 days before ${month.monthName} begins). Enroll in Full-Year Access to lock in all 12 months upfront.`,
      });
    }
  };

  const handleApplyFromModal = () => {
    setSelectedMonth(null);
    const target = document.getElementById("apply");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="curriculum"
      className="relative scroll-mt-[72px] bg-warm-white-pure py-12 sm:py-20 lg:py-24 border-y border-charcoal/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Manual Carousel Controls */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-vermilion">
              <span className="h-[2px] w-5 bg-vermilion" />
              12-Month Curriculum Explorer
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl lg:text-[2.65rem]">
              12 Months of Intentional Progress
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70 sm:text-base">
              Slide left to right through the Ordered Life roadmap.{" "}
              <strong className="font-bold text-charcoal">
                January is open now.
              </strong>{" "}
              Each subsequent month unlocks automatically 3 days before the
              previous month ends.
            </p>
          </div>

          {/* Manual Prev / Next Controls */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <span className="mr-1 text-xs font-extrabold uppercase tracking-[0.14em] text-charcoal/55">
              {String(activeIndex + 1).padStart(2, "0")} / 12
            </span>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous month"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-charcoal/20 bg-warm-white text-charcoal transition-all hover:border-charcoal hover:bg-charcoal hover:text-warm-white disabled:opacity-35 disabled:pointer-events-none"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              disabled={activeIndex >= CURRICULUM_MONTHS.length - 1}
              aria-label="Next month"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-charcoal/20 bg-warm-white text-charcoal transition-all hover:border-vermilion hover:bg-vermilion hover:text-warm-white disabled:opacity-35 disabled:pointer-events-none"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* Overview Cadence Bar (Compact 2x2 on mobile so January card sits in view) */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-charcoal p-4 text-warm-white lg:grid-cols-4 sm:gap-4 sm:p-6"
        >
          {OVERVIEW_ITEMS.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-warm-white/10 text-peach">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-peach">
                  {label}
                </p>
                <p className="mt-0.5 text-xs font-medium leading-snug text-warm-white/90 sm:text-[13px]">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Core Curriculum Deliverables Strip */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {CURRICULUM_DELIVERABLES.map(({ icon: Icon, title, detail }) => (
            <div
              key={title}
              className="flex items-start gap-3 rounded-xl border border-charcoal/10 bg-white p-3.5 shadow-2xs"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-vermilion/10 text-vermilion">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-charcoal sm:text-sm">
                  {title}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-charcoal/65 sm:text-xs">
                  {detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Locked-Month Interactive Notice Banner */}
        <AnimatePresence>
          {lockedFeedback && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xl border border-peach bg-peach/25 px-4 py-3 text-sm text-charcoal sm:flex-row sm:items-center"
              role="status"
            >
              <div className="flex items-center gap-2.5">
                <Lock className="h-4 w-4 shrink-0 text-vermilion" />
                <span className="font-medium">{lockedFeedback.message}</span>
              </div>
              <a
                href="#pricing"
                className="shrink-0 text-xs font-extrabold uppercase tracking-wider text-vermilion underline underline-offset-4 hover:text-charcoal"
              >
                View Full-Year Plan →
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Manual Horizontal Sliding Carousel (Anchored at January 01) */}
        <div className="relative mt-8">
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2 sm:gap-6"
            aria-label="12-Month Curriculum Carousel"
          >
            {monthStates.map(({ month, access }) => {
              const isLocked = !access.isUnlocked;
              return (
                <article
                  key={month.code}
                  className={`group relative flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col justify-between rounded-2xl border p-5 transition-all duration-300 sm:w-[340px] lg:w-[365px] ${
                    isLocked
                      ? "border-charcoal/10 bg-warm-white/80"
                      : "border-charcoal/12 bg-white shadow-[0_8px_28px_rgba(25,25,25,0.05)] hover:-translate-y-1 hover:border-vermilion hover:shadow-[0_16px_40px_rgba(25,25,25,0.1)]"
                  }`}
                >
                  <div>
                    {/* Top Row: Month Code + Open/Locked Badge */}
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-extrabold uppercase tracking-[0.16em] ${
                          isLocked ? "text-charcoal/45" : "text-vermilion"
                        }`}
                      >
                        {month.code} / {month.monthName}
                      </span>

                      {isLocked ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-charcoal/8 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.1em] text-charcoal/65">
                          <Lock className="h-3 w-3 text-charcoal/60" />
                          Unlocks {access.unlockLabel}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-vermilion/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.1em] text-vermilion">
                          <Unlock className="h-3 w-3" />
                          Open Now
                        </span>
                      )}
                    </div>

                    {/* Bespoke Editorial Month Graphic + Lock Overlay if locked */}
                    <div className="relative">
                      <CurriculumArt
                        monthNumber={month.monthNumber}
                        locked={isLocked}
                      />
                      {isLocked && (
                        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-charcoal/12 backdrop-blur-[1.5px]">
                          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal text-warm-white shadow-lg ring-4 ring-warm-white/80">
                            <Lock className="h-4 w-4 text-peach" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Theme Title & Teaser */}
                    <h3
                      className={`mt-5 text-xl font-extrabold leading-snug tracking-tight ${
                        isLocked ? "text-charcoal/65" : "text-charcoal"
                      }`}
                    >
                      {month.title}
                    </h3>

                    {isLocked ? (
                      <p className="mt-2.5 text-sm leading-relaxed text-charcoal/50">
                        Curriculum breakdown and session access open 3 days
                        before {month.monthName} begins.
                      </p>
                    ) : (
                      <p className="mt-2.5 text-sm leading-relaxed text-charcoal/70">
                        {month.teaser}
                      </p>
                    )}
                  </div>

                  {/* Card Footer Action */}
                  <div className="mt-6 border-t border-charcoal/10 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        handleCardClick(month, access.isUnlocked, access.unlockLabel)
                      }
                      aria-disabled={isLocked}
                      className={`flex w-full min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-bold transition-all ${
                        isLocked
                          ? "cursor-not-allowed bg-charcoal/5 text-charcoal/50 hover:bg-charcoal/8"
                          : "bg-warm-white text-charcoal hover:bg-vermilion hover:text-warm-white"
                      }`}
                    >
                      <span>
                        {isLocked ? "Locked Until Pre-Month" : "Inspect Month Details"}
                      </span>
                      {isLocked ? (
                        <Lock className="h-4 w-4 shrink-0" />
                      ) : (
                        <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive 01–12 Month Scrub Rail + Full Syllabus Link */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
              {monthStates.map(({ month, access }, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={month.code}
                    type="button"
                    onClick={() => scrollToCard(idx)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition-all ${
                      isCurrent
                        ? "bg-charcoal text-warm-white"
                        : access.isUnlocked
                        ? "bg-vermilion/10 text-vermilion hover:bg-vermilion/20"
                        : "bg-charcoal/6 text-charcoal/55 hover:bg-charcoal/12"
                    }`}
                  >
                    <span>{month.shortName}</span>
                    {!access.isUnlocked && <Lock className="h-2.5 w-2.5 opacity-70" />}
                  </button>
                );
              })}
            </div>
            <Link
              href="/curriculum"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-extrabold text-vermilion underline underline-offset-4 hover:text-charcoal"
            >
              <span>View Full 12-Month Syllabus</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Focused Detail Modal (Unlocked Months Only) */}
      <AnimatePresence>
        {selectedMonth && (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="curriculum-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedMonth(null)}
              className="absolute inset-0 bg-charcoal/70 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-charcoal/15 bg-warm-white-pure p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-vermilion">
                    Month {selectedMonth.code} • {selectedMonth.monthName}
                  </span>
                  <h3
                    id="curriculum-modal-title"
                    className="mt-1.5 text-2xl font-extrabold text-charcoal sm:text-3xl"
                  >
                    {selectedMonth.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedMonth(null)}
                  aria-label="Close month details"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-charcoal/15 text-charcoal transition-colors hover:bg-charcoal hover:text-warm-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5">
                <CurriculumArt monthNumber={selectedMonth.monthNumber} />
              </div>

              {/* Format & Status Badge */}
              <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-lg bg-peach/35 px-3 py-1.5 text-xs font-bold text-charcoal">
                <span className="h-2 w-2 rounded-full bg-vermilion" />
                Online via Zoom • Dates Announced Upon Enrollment
              </div>

              <p className="mt-4 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                {selectedMonth.summary}
              </p>

              {/* Core Outcomes */}
              <div className="mt-6">
                <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-charcoal/60">
                  Core Outcomes
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedMonth.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm text-charcoal/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vermilion" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Monthly Inclusions */}
              <div className="mt-6 rounded-xl border border-charcoal/10 bg-warm-white p-4">
                <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-charcoal/60">
                  Monthly Inclusions
                </h4>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedMonth.inclusions.map((inc) => (
                    <div
                      key={inc}
                      className="flex items-center gap-2 text-xs font-semibold text-charcoal/80"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-vermilion" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary Modal CTA */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedMonth(null)}
                  className="h-12 rounded-xl border border-charcoal/20 px-5 text-sm font-bold text-charcoal transition-colors hover:bg-charcoal/5"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleApplyFromModal}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-vermilion px-6 text-sm font-bold text-warm-white transition-all hover:bg-vermilion-dark active:scale-[0.98]"
                >
                  <span>Apply for This Cohort</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
