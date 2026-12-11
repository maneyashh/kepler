import { cn } from "@/lib/utils";

export function Ring({
  value,
  size = 64,
  stroke = 6,
  className,
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  className?: string;
  label?: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(1, Math.max(0, value)));

  return (
    <span className={cn("relative inline-flex items-center justify-center", className)}>
      <svg width={size} height={size} aria-hidden="true" className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ring-gradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-700"
        />
        <defs>
          <linearGradient id="ring-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7c9cff" />
            <stop offset="100%" stopColor="#5eead4" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute font-display text-sm font-bold text-ink">
        {label ?? `${Math.round(value * 100)}%`}
      </span>
    </span>
  );
}

export function Meter({
  value,
  className,
  tone = "accent",
}: {
  value: number;
  className?: string;
  tone?: "accent" | "mint" | "amber" | "rose" | "sun";
}) {
  const colors = {
    accent: "bg-accent",
    mint: "bg-mint",
    amber: "bg-amber",
    rose: "bg-rose",
    sun: "bg-sun",
  };
  return (
    <span className={cn("block h-1.5 w-full overflow-hidden rounded-full bg-white/10", className)}>
      <span
        className={cn("block h-full rounded-full transition-[width] duration-700", colors[tone])}
        style={{ width: `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%` }}
      />
    </span>
  );
}
