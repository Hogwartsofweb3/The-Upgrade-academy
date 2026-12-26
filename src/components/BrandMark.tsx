import React from "react";

interface SymbolProps {
  variant?: "default" | "dark" | "mono-dark" | "mono-light";
  className?: string;
}

/**
 * Official TUA Monogram Symbol (Brand Identity Guidelines pp. 19–27)
 * Combines T (Foundation, upper-left), U (The Person, rounded base), and A (The Upgrade, ascending diagonal).
 * Aspect ratio is locked (100x100) to guarantee zero stretching or distortion.
 */
export function TuaSymbol({ variant = "default", className = "h-9 w-9" }: SymbolProps) {
  const tColor =
    variant === "dark"
      ? "#F4F1E8"
      : variant === "mono-light"
      ? "#F4F1E8"
      : "#191919";

  const uaColor =
    variant === "mono-dark"
      ? "#191919"
      : variant === "mono-light"
      ? "#F4F1E8"
      : "#F44336";

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* T — The Foundation: upper-left geometric structure with 45-degree chamfer */}
      <path d="M8 10 H58 L43 27 H26 V45 H8 Z" fill={tColor} />
      {/* U + A — The Person & The Upgrade: rounded base rising into the ascending diagonal */}
      <path
        d="M8 52 H26 V57 C26 70.25 36.75 81 50 81 C63.25 81 74 70.25 74 57 V34 L55 53 H35 L77 10 H92 V57 C92 80.2 73.2 99 50 99 C26.8 99 8 80.2 8 57 Z"
        fill={uaColor}
      />
    </svg>
  );
}

interface HorizontalLogoProps {
  theme?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

/**
 * Official Horizontal Logo Lockup (min 120px wide per Brand Guide p. 27)
 */
export function TuaHorizontalLogo({
  theme = "light",
  showTagline = false,
  className = "",
}: HorizontalLogoProps) {
  const textColor = theme === "dark" ? "text-warm-white" : "text-charcoal";

  return (
    <div
      className={`inline-flex items-center gap-3 min-w-[132px] select-none ${className}`}
    >
      <TuaSymbol
        variant={theme === "dark" ? "dark" : "default"}
        className="h-9 w-9 sm:h-10 sm:w-10"
      />
      <div className="flex flex-col leading-[1.02] tracking-[-0.02em]">
        <span className={`text-[11px] sm:text-[12px] font-semibold uppercase ${textColor}`}>
          THE
        </span>
        <span className={`text-[13px] sm:text-[14px] font-extrabold uppercase ${textColor}`}>
          UPGRADE
        </span>
        <span className={`text-[11px] sm:text-[12px] font-semibold uppercase ${textColor}`}>
          ACADEMY
        </span>
        {showTagline && (
          <span className="mt-1 font-editorial italic text-[10px] text-peach">
            Become More.
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Circular Institutional Brand Seal (Brand Guide p. 25)
 */
export function TuaBrandSeal({
  theme = "dark",
  className = "h-24 w-24",
}: {
  theme?: "light" | "dark";
  className?: string;
}) {
  const stroke = theme === "dark" ? "#F4F1E8" : "#191919";
  const textFill = theme === "dark" ? "#F4F1E8" : "#191919";

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      aria-label="The Upgrade Academy Brand Seal"
    >
      <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
        <circle cx="60" cy="60" r="56" stroke={stroke} strokeWidth="2" opacity="0.85" />
        <defs>
          <path
            id="tuaSealArc"
            d="M 18,60 A 42,42 0 1,0 102,60"
          />
        </defs>
        <text
          fill={textFill}
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="1.6"
          className="uppercase"
        >
          <textPath href="#tuaSealArc" startOffset="50%" textAnchor="middle">
            The Upgrade Academy
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center pb-2">
        <TuaSymbol variant={theme === "dark" ? "dark" : "default"} className="h-10 w-10" />
      </div>
    </div>
  );
}

/**
 * Authentic Geometric T-U-A Brand Pattern Band (Brand Guide p. 31)
 * Used sparingly as architectural dividers or vertical edge framing.
 */
export function TuaPatternBand({
  orientation = "horizontal",
  className = "",
}: {
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  if (orientation === "vertical") {
    return (
      <div
        className={`overflow-hidden pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 40 320"
          className="h-full w-full"
          preserveAspectRatio="xMidYMin slice"
          fill="none"
        >
          {[0, 160].map((y) => (
            <g key={y} transform={`translate(0 ${y})`}>
              {/* Peach T block */}
              <rect x="0" y="0" width="40" height="36" fill="#FFBE98" />
              <path d="M18 0 H40 V22 H28 L18 12 Z" fill="#F44336" />
              {/* Charcoal U arch */}
              <rect x="0" y="36" width="40" height="44" fill="#191919" />
              <path d="M40 44 H18 C11 44 6 50 6 58 C6 66 11 72 18 72 H40 V64 H19 C15.5 64 13 61.5 13 58 C13 54.5 15.5 52 19 52 H40 Z" fill="#F44336" />
              {/* Vermilion A ascending slice */}
              <rect x="0" y="80" width="40" height="40" fill="#F44336" />
              <path d="M0 120 L28 88 H40 V120 H24 V104 L10 120 Z" fill="#FFBE98" />
              {/* Warm White & Charcoal counter block */}
              <rect x="0" y="120" width="40" height="40" fill="#F4F1E8" />
              <path d="M0 120 H26 L16 134 H8 V152 H0 Z" fill="#191919" />
              <path d="M18 160 L40 134 V160 Z" fill="#F44336" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`w-full overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 24"
        className="w-full h-full"
        preserveAspectRatio="none"
        fill="none"
      >
        {[0, 160, 320, 480].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <rect x="0" y="0" width="44" height="24" fill="#FFBE98" />
            <path d="M26 0 H44 V14 H34 L26 6 Z" fill="#F44336" />
            <rect x="44" y="0" width="36" height="24" fill="#191919" />
            <path d="M48 24 V12 C48 6 53 2 60 2 C67 2 72 6 72 12 V24 H65 V12 C65 9.5 63 8 60 8 C57 8 55 9.5 55 12 V24 Z" fill="#F44336" />
            <rect x="80" y="0" width="48" height="24" fill="#F44336" />
            <path d="M88 24 L108 4 H120 V24 H110 V14 L100 24 Z" fill="#FFBE98" />
            <rect x="128" y="0" width="32" height="24" fill="#191919" />
            <path d="M128 0 H150 L142 10 H136 V24 H128 Z" fill="#F4F1E8" />
          </g>
        ))}
      </svg>
    </div>
  );
}
