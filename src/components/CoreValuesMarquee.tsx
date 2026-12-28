"use client";

const MARQUEE_ITEMS = [
  "Growth",
  "Excellence",
  "Integrity",
  "Purpose",
  "Discipline",
  "Impact",
] as const;

export function CoreValuesMarquee() {
  return (
    <div
      className="relative w-full overflow-hidden border-y border-warm-white/10 bg-charcoal py-3.5 text-warm-white select-none"
      aria-label="Our core values are Growth, Excellence, Integrity, Purpose, Discipline, and Impact"
    >
      <div className="tua-marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {[0, 1, 2, 3].map((copyIdx) => (
          <div key={copyIdx} className="flex items-center gap-6 pr-6">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-peach">
              Our Core Values Are
            </span>
            {MARQUEE_ITEMS.map((value) => (
              <span key={`${copyIdx}-${value}`} className="inline-flex items-center gap-6">
                <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-warm-white sm:text-base">
                  {value}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-vermilion" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
