export default function BrandMark({ variant = "light", showSubtext = true }) {
  const isDark = variant === "dark";
  const primary = isDark ? "#FFFFFF" : "#0F172A";
  const accent = isDark ? "#60A5FA" : "#1E40AF";
  const glassTint = isDark ? "rgba(96, 165, 250, 0.22)" : "rgba(30, 64, 175, 0.12)";
  const titleColor = isDark ? "text-white" : "text-slate-ink";
  const subColor = isDark ? "text-slate-400" : "text-slate-600";

  return (
    <span className="group inline-flex min-w-0 items-center gap-2 sm:gap-3.5 select-none">
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-8 w-8 shrink-0 sm:h-10 sm:w-10 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
      >
        {/* Outer Architectural Roofline (Heritage Silhouette) */}
        <path
          d="M4 17.5L20 5.5L36 17.5"
          stroke={primary}
          strokeWidth="2.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Secondary Fascia / Eave Profile */}
        <path
          d="M8.5 18.2L20 9.6L31.5 18.2"
          stroke={accent}
          strokeWidth="1.25"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Structural Envelope / Aluminium Frame */}
        <rect
          x="9.5"
          y="18.2"
          width="21"
          height="14.3"
          stroke={primary}
          strokeWidth="1.85"
        />
        {/* Subtle Glass Reflection Tint (Upper-Right Glazing Pane) */}
        <polygon
          points="20,25.2 29.6,19.1 29.6,25.2"
          fill={glassTint}
        />
        {/* Integrated 'Y' Structural Mullion */}
        <path
          d="M14.2 18.2L20 25.2L25.8 18.2M20 25.2V32.5"
          stroke={accent}
          strokeWidth="1.65"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Grounded Sill Datum */}
        <line
          x1="5.5"
          y1="32.5"
          x2="34.5"
          y2="32.5"
          stroke={primary}
          strokeWidth="2.1"
        />
      </svg>
      {showSubtext && (
        <span className="flex min-w-0 flex-col leading-tight">
          <span
            className={`text-[13px] sm:text-base font-bold tracking-tight uppercase leading-tight whitespace-nowrap ${titleColor}`}
          >
            Yusfaith Aluminium
          </span>
          <span
            className={`text-[9px] sm:text-[11px] tracking-wide sm:tracking-wider uppercase tabular-nums leading-tight ${subColor}`}
          >
            RC: 890749 • Ilupeju, Lagos
          </span>
        </span>
      )}
    </span>
  );
}
