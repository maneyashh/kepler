import { cn } from "@/lib/utils";

export function Logo({
  className,
  size = 30,
  withWord = true,
}: {
  className?: string;
  size?: number;
  withWord?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="logo-planet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a9beff" />
            <stop offset="100%" stopColor="#5eead4" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="8.5" fill="url(#logo-planet)" />
        <ellipse
          cx="20"
          cy="20"
          rx="17"
          ry="6.4"
          fill="none"
          stroke="#7c9cff"
          strokeWidth="1.6"
          transform="rotate(-22 20 20)"
          opacity="0.9"
        />
        <circle cx="33.5" cy="12.5" r="2" fill="#fbbf24" />
      </svg>
      {withWord && (
        <span className="font-display text-lg font-bold tracking-tight text-ink">Kepler</span>
      )}
    </span>
  );
}
