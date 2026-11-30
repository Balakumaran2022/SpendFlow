import { cn } from "@/lib/utils";

export function ExpensioLogo({ size = "md", showText = true, stacked = false, className }) {
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-8 h-8 sm:w-9 sm:h-9",
    lg: "w-12 h-12 sm:w-14 sm:h-14",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-base sm:text-xl",
    lg: "text-2xl sm:text-3xl",
  };

  const uid = `expensio-${size}`;

  return (
    <div
      className={cn(
        "inline-flex items-center select-none shrink-0",
        stacked ? "flex-col gap-2 text-center" : "gap-2 sm:gap-2.5",
        className
      )}
    >
      {/* Ultra-Original HD Vector Mark */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className={cn(iconSizes[size], "drop-shadow-md shrink-0")}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-bg`} x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="52%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id={`${uid}-accent`} x1="22" y1="32" x2="50" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
          <linearGradient id={`${uid}-gloss`} x1="32" y1="2" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${uid}-bg)`} />
        <rect x="2.75" y="2.75" width="58.5" height="58.5" rx="15.25" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
        <path d="M18 3 H46 C54 3 60 9 60 17 V24 C45 19 19 19 4 24 V17 C4 9 10 3 18 3 Z" fill={`url(#${uid}-gloss)`} />

        {/* Custom Geometric 'E' + Dynamic Flow Spark */}
        <path
          d="M19 19.5C19 18.1193 20.1193 17 21.5 17H42.5C43.8807 17 45 18.1193 45 19.5C45 20.8807 43.8807 22 42.5 22H24V42H42.5C43.8807 42 45 43.1193 45 44.5C45 45.8807 43.8807 47 42.5 47H21.5C20.1193 47 19 45.8807 19 44.5V19.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M27 32H36.5L41.5 26.5"
          stroke={`url(#${uid}-accent)`}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="43.5" cy="25" r="2.7" fill="#38BDF8" />
      </svg>

      {showText && (
        <span
          className={cn(textSizes[size], "font-extrabold tracking-tight leading-none")}
          style={{
            background: "linear-gradient(135deg, #2563EB 0%, #4F46E5 55%, #7C3AED 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Expensio
        </span>
      )}
    </div>
  );
}
