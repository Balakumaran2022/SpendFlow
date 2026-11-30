import { cn } from "@/lib/utils";

export function ExpensioLogo({ size = "md", showText = true, stacked = false, className }) {
  // Full HD banner artwork for Login / Register / Hero views
  if (size === "lg") {
    return (
      <div className={cn("inline-flex flex-col items-center select-none", className)}>
        <div className="w-full max-w-[260px] sm:max-w-[290px] rounded-2xl overflow-hidden shadow-xl border border-[var(--border-subtle)] bg-[#030B2C]">
          <img
            src="/expensio-logo.jpg"
            alt="EXPENSIO — Smart Money. Smarter Life."
            className="w-full h-auto object-cover block"
          />
        </div>
      </div>
    );
  }

  const iconSizes = {
    sm: "w-7 h-7 rounded-lg",
    md: "w-9 h-9 rounded-xl",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg sm:text-xl",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center select-none shrink-0",
        stacked ? "flex-col gap-2 text-center" : "gap-2.5",
        className
      )}
    >
      {/* Cropped Ultra-HD Wallet + Rupee + Arrow Badge from Original Artwork */}
      <div
        className={cn(
          iconSizes[size],
          "overflow-hidden shrink-0 shadow-md border border-blue-500/30 bg-[#030B2C] relative"
        )}
      >
        <img
          src="/expensio-logo.jpg"
          alt="EXPENSIO"
          className="w-full h-full object-cover scale-[1.85] object-[50%_22%]"
        />
      </div>

      {showText && (
        <span className={cn(textSizes[size], "font-black tracking-wide leading-none text-[#0F172A] dark:text-[#F8FAFC]")}>
          EXPENS<span className="text-[#2563EB] dark:text-[#3B82F6]">IO</span>
        </span>
      )}
    </div>
  );
}
