interface BrandMarkProps {
  variant?: "dark" | "light";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandMark({
  variant = "dark",
  showWordmark = true,
  size = "md",
  className = "",
}: BrandMarkProps) {
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
  };

  const isLightSurface = variant === "light";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <rect
          width="32"
          height="32"
          rx="7.5"
          fill={isLightSurface ? "#121418" : "#141821"}
          stroke={isLightSurface ? "none" : "rgba(255,255,255,0.14)"}
          strokeWidth="1"
        />
        <path
          d="M6 25.5V16.5L14.5 8H18.5V11.5L11.5 18.5V25.5H6Z"
          fill="#FAFAF7"
        />
        <path
          d="M26 6.5V15.5L17.5 24H13.5V20.5L20.5 13.5V6.5H26Z"
          fill="#94A3B8"
        />
        <circle cx="16" cy="16" r="1.65" fill="#3B82F6" />
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-semibold tracking-tight ${textSizes[size]} ${
            isLightSurface ? "text-[#121418]" : "text-[#FAFAF7]"
          }`}
        >
          OneSash
        </span>
      )}
    </span>
  );
}
