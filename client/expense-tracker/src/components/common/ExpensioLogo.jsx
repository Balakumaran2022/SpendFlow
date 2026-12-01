import { cn } from "@/lib/utils";

export function ExpensioLogo({ size = "md", showText = true, stacked = false, showTagline = false, className }) {
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-16 h-16 sm:w-20 sm:h-20",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg sm:text-xl",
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
      {/* Ultra-HD Vector Wallet + Rupee Coins + Growth Arrow + Sparks */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 128 128"
        fill="none"
        shapeRendering="geometricPrecision"
        className={cn(iconSizes[size], "drop-shadow-sm shrink-0")}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-wallet`} x1="22" y1="30" x2="108" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="45%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
          <linearGradient id={`${uid}-flap`} x1="30" y1="12" x2="94" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id={`${uid}-arrow`} x1="24" y1="106" x2="92" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="45%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
          <linearGradient id={`${uid}-coin`} x1="12" y1="68" x2="36" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Back Card Flaps */}
        <path d="M32 34L84 14C88.5 12.2 93.5 14.8 95 19.4L99 32H32Z" fill={`url(#${uid}-flap)`} opacity="0.92" />
        <path d="M36 34L94 22C98.2 21.1 102.3 24 103 28.2L104 34H36Z" fill="#0EA5E9" opacity="0.85" />

        {/* Main Wallet Body */}
        <rect x="26" y="32" width="84" height="68" rx="18" fill={`url(#${uid}-wallet)`} />
        <rect x="27" y="33" width="82" height="66" rx="17" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />

        {/* Subtle Inner 'E' Cutout */}
        <path
          d="M48 48H82C84.2 48 86 49.8 86 52C86 54.2 84.2 56 82 56H56V62H76C78.2 62 80 63.8 80 66C80 68.2 78.2 70 76 70H56V76H82C84.2 76 86 77.8 86 80C86 82.2 84.2 84 82 84H48C45.8 84 44 82.2 44 80V52C44 49.8 45.8 48 48 48Z"
          fill="rgba(15,23,42,0.22)"
        />

        {/* Wallet Clasp */}
        <rect x="92" y="54" width="24" height="22" rx="11" fill="#1D4ED8" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
        <circle cx="101" cy="65" r="4.5" fill="#F8FAFC" />

        {/* Stacked Rupee Coins */}
        <ellipse cx="24" cy="100" rx="13" ry="6" fill="#B45309" />
        <ellipse cx="24" cy="96" rx="13" ry="6" fill="#D97706" />
        <ellipse cx="24" cy="92" rx="13" ry="6" fill="#F59E0B" />
        <ellipse cx="24" cy="88" rx="13" ry="6" fill="#D97706" />
        <ellipse cx="24" cy="83" rx="13" ry="6.5" fill={`url(#${uid}-coin)`} stroke="#FEF08A" strokeWidth="1" />
        <text x="24" y="86.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="10" fill="#92400E">₹</text>

        {/* Upward Growth Arrow */}
        <path d="M28 106C52 103 73 91 88 67" stroke={`url(#${uid}-arrow)`} strokeWidth="8" strokeLinecap="round" />
        <path d="M77 67L91 61L92 76" fill="#34D399" />

        {/* 3 Emerald Sparks */}
        <path d="M104 26L107 14" stroke="#34D399" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M111 31L120 22" stroke="#34D399" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M114 38L124 36" stroke="#34D399" strokeWidth="4.5" strokeLinecap="round" />
      </svg>

      {showText && (
        <div className={cn("flex flex-col", stacked ? "items-center" : "items-start")}>
          <span className={cn(textSizes[size], "font-black tracking-wide leading-none text-[#0F172A] dark:text-[#F8FAFC]")}>
            E
            <span
              style={{
                background: "linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              X
            </span>
            PENS<span className="text-[#2563EB] dark:text-[#3B82F6]">IO</span>
          </span>

          {(showTagline || size === "lg") && (
            <div className="flex items-center gap-2 mt-1.5">
              <span className="h-px w-4 bg-blue-500/40" />
              <span className="text-[11px] font-semibold italic tracking-wide text-[#64748B] dark:text-[#94A3B8]">
                Smart Money. <span className="text-emerald-500 dark:text-emerald-400">Smarter Life.</span>
              </span>
              <span className="h-px w-4 bg-blue-500/40" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
