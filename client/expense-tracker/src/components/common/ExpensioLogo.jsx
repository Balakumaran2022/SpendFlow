import { cn } from "@/lib/utils";

export function ExpensioLogo({ size = "md", showText = true, stacked = false, className }) {
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-14 h-14",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg sm:text-xl",
    lg: "text-2xl sm:text-3xl",
  };

  const uid = `exp-${size}`;

  return (
    <div
      className={cn(
        "inline-flex items-center select-none shrink-0",
        stacked ? "flex-col gap-2.5 text-center" : "gap-2.5",
        className
      )}
    >
      {/* Ultra-HD 128x128 Precision Vector Mark */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 128 128"
        fill="none"
        shapeRendering="geometricPrecision"
        className={cn(iconSizes[size], "drop-shadow-sm shrink-0")}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-bg`} x1="8" y1="8" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id={`${uid}-sheen`} x1="64" y1="4" x2="64" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-pulse`} x1="48" y1="64" x2="96" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
        </defs>

        <rect x="4" y="4" width="120" height="120" rx="32" fill={`url(#${uid}-bg)`} />
        <rect x="5.5" y="5.5" width="117" height="117" rx="30.5" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
        <path d="M36 5 H92 C108 5 123 20 123 36 V48 C94 38 34 38 5 48 V36 C5 20 20 5 36 5 Z" fill={`url(#${uid}-sheen)`} />

        <path
          d="M38 38C38 34.6863 40.6863 32 44 32H84C87.3137 32 90 34.6863 90 38C90 41.3137 87.3137 44 84 44H50V84H84C87.3137 84 90 86.6863 90 90C90 93.3137 87.3137 96 84 96H44C40.6863 96 38 93.3137 38 90V38Z"
          fill="#FFFFFF"
        />
        <path
          d="M56 64H74L85 52"
          stroke={`url(#${uid}-pulse)`}
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="89" cy="48" r="5.5" fill="#38BDF8" />
      </svg>

      {showText && (
        <span className={cn(textSizes[size], "font-extrabold tracking-tight leading-none text-[#0F172A] dark:text-[#F8FAFC]")}>
          Expens<span className="text-[#2563EB] dark:text-[#3B82F6]">io</span>
        </span>
      )}
    </div>
  );
}
