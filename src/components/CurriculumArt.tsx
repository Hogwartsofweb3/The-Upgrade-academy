import React from "react";

interface CurriculumArtProps {
  monthNumber: number;
  locked?: boolean;
}

/**
 * Bespoke Minimalist Editorial Illustrations for each of the 12 Months.
 * Strictly adheres to the TUA Brand Palette (#F44336, #191919, #FFBE98, #F4F1E8).
 */
export function CurriculumArt({ monthNumber, locked = false }: CurriculumArtProps) {
  const opacityClass = locked ? "opacity-35 grayscale-[40%]" : "opacity-100";

  return (
    <div
      className={`relative flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-charcoal/8 bg-warm-white transition-all duration-300 ${opacityClass}`}
      aria-hidden="true"
    >
      {/* Subtle architectural corner grid */}
      <svg
        viewBox="0 0 280 128"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${monthNumber}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#191919"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="280" height="128" fill={`url(#grid-${monthNumber})`} />

        {/* 01 — Write the Vision: Fountain Pen Nib & Blueprint Lines */}
        {monthNumber === 1 && (
          <g>
            <line x1="36" y1="98" x2="244" y2="98" stroke="#191919" strokeWidth="1.5" strokeOpacity="0.2" />
            <line x1="36" y1="78" x2="178" y2="78" stroke="#191919" strokeWidth="1.5" strokeOpacity="0.18" />
            <line x1="36" y1="58" x2="145" y2="58" stroke="#F44336" strokeWidth="2.5" />
            <rect x="36" y="34" width="64" height="10" rx="2" fill="#FFBE98" />
            {/* Fountain pen nib tilted writing */}
            <g transform="translate(184 22) rotate(32)">
              <path d="M18 0 L34 38 L18 64 L2 38 Z" fill="#191919" />
              <path d="M18 0 L34 38 L18 64 Z" fill="#2A2A2A" />
              <line x1="18" y1="34" x2="18" y2="64" stroke="#F4F1E8" strokeWidth="2" />
              <circle cx="18" cy="34" r="4" fill="#F44336" />
              <rect x="8" y="-12" width="20" height="12" rx="2" fill="#F44336" />
            </g>
            {/* Ink trail */}
            <path d="M150 94 Q175 88 205 94 T244 86" stroke="#F44336" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {/* 02 — The Currency of Time: Geometric Hourglass */}
        {monthNumber === 2 && (
          <g>
            <circle cx="140" cy="64" r="46" fill="#FFBE98" fillOpacity="0.32" />
            {/* Top & bottom architectural caps */}
            <rect x="104" y="18" width="72" height="7" rx="3" fill="#191919" />
            <rect x="104" y="103" width="72" height="7" rx="3" fill="#191919" />
            {/* Glass frame */}
            <path
              d="M112 25 H168 L146 64 L168 103 H112 L134 64 Z"
              stroke="#191919"
              strokeWidth="2.5"
              fill="#FAF8F3"
            />
            {/* Top sand */}
            <path d="M122 36 H158 L140 60 Z" fill="#FFBE98" />
            {/* Falling Vermilion stream */}
            <line x1="140" y1="60" x2="140" y2="95" stroke="#F44336" strokeWidth="2.5" strokeDasharray="3 3" />
            {/* Bottom sand mound */}
            <path d="M119 101 L140 80 L161 101 Z" fill="#F44336" />
            {/* Side tick marks */}
            <line x1="72" y1="64" x2="90" y2="64" stroke="#191919" strokeWidth="1.5" strokeOpacity="0.3" />
            <line x1="190" y1="64" x2="208" y2="64" stroke="#191919" strokeWidth="1.5" strokeOpacity="0.3" />
          </g>
        )}

        {/* 03 — The Leverage of Men: Interlocking Pillars & Network Bridge */}
        {monthNumber === 3 && (
          <g>
            <path d="M68 84 Q140 24 212 84" stroke="#F44336" strokeWidth="2.5" strokeDasharray="5 4" />
            <line x1="68" y1="84" x2="140" y2="52" stroke="#191919" strokeWidth="2" />
            <line x1="140" y1="52" x2="212" y2="84" stroke="#191919" strokeWidth="2" />
            <line x1="68" y1="84" x2="212" y2="84" stroke="#191919" strokeWidth="1.5" strokeOpacity="0.25" />
            {/* Three human-pillar nodes */}
            <rect x="56" y="72" width="24" height="36" rx="12" fill="#191919" />
            <circle cx="68" cy="54" r="9" fill="#FFBE98" stroke="#191919" strokeWidth="2" />
            <rect x="128" y="54" width="24" height="54" rx="12" fill="#F44336" />
            <circle cx="140" cy="36" r="10" fill="#191919" />
            <rect x="200" y="72" width="24" height="36" rx="12" fill="#191919" />
            <circle cx="212" cy="54" r="9" fill="#FFBE98" stroke="#191919" strokeWidth="2" />
          </g>
        )}

        {/* 04 — The Business of Order: Precision Architectural Grid */}
        {monthNumber === 4 && (
          <g>
            <rect x="76" y="22" width="38" height="38" rx="6" fill="#191919" />
            <rect x="122" y="22" width="82" height="16" rx="4" fill="#F44336" />
            <rect x="122" y="44" width="54" height="16" rx="4" fill="#FFBE98" />
            <rect x="76" y="68" width="82" height="38" rx="6" fill="#FAF8F3" stroke="#191919" strokeWidth="2.5" />
            <line x1="90" y1="82" x2="144" y2="82" stroke="#191919" strokeWidth="2" />
            <line x1="90" y1="93" x2="128" y2="93" stroke="#F44336" strokeWidth="2" />
            <rect x="166" y="68" width="38" height="38" rx="6" fill="#191919" />
            <circle cx="185" cy="87" r="7" fill="#FFBE98" />
          </g>
        )}

        {/* 05 — The Burden of Friendships: Balanced Scales & Twin Circles */}
        {monthNumber === 5 && (
          <g>
            <line x1="140" y1="24" x2="140" y2="104" stroke="#191919" strokeWidth="3" />
            <rect x="116" y="102" width="48" height="6" rx="3" fill="#191919" />
            <line x1="76" y1="42" x2="204" y2="42" stroke="#191919" strokeWidth="3" strokeLinecap="round" />
            <circle cx="140" cy="42" r="6" fill="#F44336" />
            {/* Left pan */}
            <line x1="84" y1="42" x2="72" y2="74" stroke="#191919" strokeWidth="1.5" />
            <line x1="84" y1="42" x2="96" y2="74" stroke="#191919" strokeWidth="1.5" />
            <path d="M64 74 H104 A20 20 0 0 1 64 74 Z" fill="#FFBE98" stroke="#191919" strokeWidth="2" />
            {/* Right pan */}
            <line x1="196" y1="42" x2="184" y2="74" stroke="#191919" strokeWidth="1.5" />
            <line x1="196" y1="42" x2="208" y2="74" stroke="#191919" strokeWidth="1.5" />
            <path d="M176 74 H216 A20 20 0 0 1 176 74 Z" fill="#F44336" stroke="#191919" strokeWidth="2" />
          </g>
        )}

        {/* 06 — Process & Compounding: Ascending Stepped Blocks */}
        {monthNumber === 6 && (
          <g>
            <rect x="58" y="88" width="28" height="20" rx="3" fill="#191919" />
            <rect x="94" y="72" width="28" height="36" rx="3" fill="#FFBE98" />
            <rect x="130" y="54" width="28" height="54" rx="3" fill="#191919" />
            <rect x="166" y="34" width="28" height="74" rx="3" fill="#F44336" />
            <rect x="202" y="18" width="28" height="90" rx="3" fill="#191919" />
            <path
              d="M64 78 Q138 56 216 14"
              stroke="#F44336"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="216" cy="14" r="4.5" fill="#F44336" />
          </g>
        )}

        {/* 07 — Relationships & Distractions of Love: Overlapping Rings + Focus Center */}
        {monthNumber === 7 && (
          <g>
            <circle cx="116" cy="64" r="36" stroke="#191919" strokeWidth="2.5" fill="#FFBE98" fillOpacity="0.35" />
            <circle cx="164" cy="64" r="36" stroke="#F44336" strokeWidth="2.5" fill="#F44336" fillOpacity="0.14" />
            <circle cx="140" cy="64" r="10" fill="#191919" />
            <circle cx="140" cy="64" r="4" fill="#F4F1E8" />
          </g>
        )}

        {/* 08 — Mentors: Looking Up the Ladder */}
        {monthNumber === 8 && (
          <g>
            <line x1="94" y1="108" x2="146" y2="20" stroke="#191919" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="138" y1="108" x2="190" y2="20" stroke="#191919" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="104" y1="90" x2="148" y2="90" stroke="#F44336" strokeWidth="3" />
            <line x1="115" y1="70" x2="159" y2="70" stroke="#FFBE98" strokeWidth="3" />
            <line x1="127" y1="50" x2="171" y2="50" stroke="#F44336" strokeWidth="3" />
            <line x1="138" y1="30" x2="182" y2="30" stroke="#191919" strokeWidth="3" />
            {/* Ascending arrow accent */}
            <path d="M204 72 L224 38 L224 56" stroke="#F44336" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {/* 09 — Rewards: Celebrating Wins and Losses */}
        {monthNumber === 9 && (
          <g>
            <circle cx="140" cy="64" r="38" fill="#191919" />
            <path d="M140 26 A38 38 0 0 1 140 102 Z" fill="#F44336" />
            <circle cx="140" cy="64" r="16" fill="#F4F1E8" />
            <path d="M132 64 L138 70 L150 57" stroke="#191919" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M84 44 C74 58 74 74 88 88" stroke="#FFBE98" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M196 44 C206 58 206 74 192 88" stroke="#FFBE98" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {/* 10 — Learning How to Learn: Open Book & Radiating Rays */}
        {monthNumber === 10 && (
          <g>
            <path d="M140 96 C118 88 92 88 74 96 V40 C92 32 118 32 140 42 Z" fill="#FAF8F3" stroke="#191919" strokeWidth="2.5" />
            <path d="M140 96 C162 88 188 88 206 96 V40 C188 32 162 32 140 42 Z" fill="#FFBE98" stroke="#191919" strokeWidth="2.5" />
            <line x1="140" y1="16" x2="140" y2="30" stroke="#F44336" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="118" y1="22" x2="126" y2="32" stroke="#F44336" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="162" y1="22" x2="154" y2="32" stroke="#F44336" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="88" y1="56" x2="124" y2="56" stroke="#191919" strokeWidth="1.8" strokeOpacity="0.4" />
            <line x1="88" y1="68" x2="124" y2="68" stroke="#191919" strokeWidth="1.8" strokeOpacity="0.4" />
          </g>
        )}

        {/* 11 — Retreats. Rest. Recreation.: Still Horizon & Calm Ripples */}
        {monthNumber === 11 && (
          <g>
            <path d="M104 72 A36 36 0 0 1 176 72 Z" fill="#FFBE98" />
            <path d="M120 72 A20 20 0 0 1 160 72 Z" fill="#F44336" />
            <line x1="56" y1="72" x2="224" y2="72" stroke="#191919" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="78" y1="84" x2="202" y2="84" stroke="#191919" strokeWidth="2" strokeOpacity="0.55" strokeLinecap="round" />
            <line x1="102" y1="96" x2="178" y2="96" stroke="#F44336" strokeWidth="2" strokeOpacity="0.7" strokeLinecap="round" />
          </g>
        )}

        {/* 12 — Reflections: Insight, Hindsight & Foresight Prism */}
        {monthNumber === 12 && (
          <g>
            <polygon points="140,20 184,96 96,96" fill="#191919" />
            <polygon points="140,36 168,88 112,88" fill="#FAF8F3" />
            <circle cx="140" cy="68" r="10" fill="#F44336" />
            <line x1="56" y1="68" x2="108" y2="68" stroke="#FFBE98" strokeWidth="3" strokeLinecap="round" />
            <line x1="172" y1="68" x2="224" y2="54" stroke="#F44336" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="172" y1="68" x2="224" y2="68" stroke="#191919" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="172" y1="68" x2="224" y2="82" stroke="#FFBE98" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}
