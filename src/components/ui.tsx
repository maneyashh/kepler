import Link from "next/link";
import type { ReactNode } from "react";
import { cn, initials } from "@/lib/utils";

export function Logo({
  href = "/",
  compact = false,
  className,
}: {
  href?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2.5", className)}>
      <span className="relative flex h-9 w-9 items-center justify-center">
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <circle cx="20" cy="20" r="9.5" fill="#ffc93c" />
          <circle cx="17" cy="17" r="2" fill="#fff6d6" opacity="0.8" />
          <ellipse
            cx="20"
            cy="22"
            rx="16"
            ry="6"
            fill="none"
            stroke="#9b8cff"
            strokeWidth="2.4"
            opacity="0.75"
            transform="rotate(-18 20 22)"
          />
          <circle cx="32" cy="13" r="2.2" fill="#e85b4f" />
          <circle cx="9" cy="27" r="1.6" fill="#21bfa9" />
        </svg>
      </span>
      {!compact && (
        <span className="serif text-[24px] leading-none tracking-[-0.01em] text-ink">Kepler</span>
      )}
    </Link>
  );
}

export function Avatar({
  name,
  hue = 38,
  size = 36,
  className,
}: {
  name: string;
  hue?: number;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border-2 font-extrabold",
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(10, size * 0.31),
        color: `hsl(${hue} 45% 28%)`,
        borderColor: `hsl(${hue} 55% 55% / 0.35)`,
        background: `linear-gradient(160deg, hsl(${hue} 80% 82%), hsl(${hue} 55% 68%))`,
      }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}

export function Ring({
  value,
  size = 132,
  stroke = 7,
  color = "#ffc93c",
  track = "rgba(244,241,255,0.14)",
  children,
  className,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  children?: ReactNode;
  className?: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.max(0, Math.min(100, value)) / 100) * circumference;
  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={track}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 900ms cubic-bezier(0.22,1,0.36,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

export function Sparkline({
  values,
  width = 180,
  height = 48,
  color = "#e85b4f",
  fill = true,
  className,
}: {
  values: number[];
  width?: number;
  height?: number;
  color?: string;
  fill?: boolean;
  className?: string;
}) {
  if (!values.length) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const pad = 3;
  const points = values.map((value, index) => {
    const x = pad + (index / Math.max(1, values.length - 1)) * (width - pad * 2);
    const y = pad + (1 - (value - min) / range) * (height - pad * 2);
    return [x, y] as const;
  });
  const path = points
    .map(([x, y], index) => {
      if (index === 0) return `M ${x} ${y}`;
      const [prevX, prevY] = points[index - 1];
      const midX = (prevX + x) / 2;
      return `C ${midX} ${prevY}, ${midX} ${y}, ${x} ${y}`;
    })
    .join(" ");
  const area = `${path} L ${width - pad} ${height} L ${pad} ${height} Z`;
  const id = `spark-${color.replace(/[^a-z0-9]/gi, "")}-${width}-${height}`;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={cn("overflow-visible", className)}
      role="img"
      aria-label="Trend line"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {fill && <path d={area} fill={`url(#${id})`} />}
      <path d={path} fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      {points.length > 0 && (
        <circle cx={points[points.length - 1][0]} cy={points[points.length - 1][1]} r="2.2" fill={color} />
      )}
    </svg>
  );
}

export function Meter({
  value,
  color = "#ffc93c",
  height = 7,
  className,
  label = "Progress",
}: {
  value: number;
  color?: string;
  height?: number;
  className?: string;
  label?: string;
}) {
  return (
    <span
      className={cn("block w-full overflow-hidden rounded-full bg-ink/[0.08]", className)}
      style={{ height }}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuetext={`${Math.round(value)} percent`}
    >
      <span
        className="block h-full rounded-full transition-[width] duration-700 ease-out"
        style={{
          width: `${Math.max(2, Math.min(100, value))}%`,
          background: color,
        }}
      />
    </span>
  );
}

export function ScaleDots({
  value,
  max = 5,
  color = "#ffc93c",
  onChange,
  label,
  name,
  lowLabel,
  highLabel,
}: {
  value: number;
  max?: number;
  color?: string;
  onChange?: (value: number) => void;
  label?: string;
  name?: string;
  lowLabel?: string;
  highLabel?: string;
}) {
  return (
    <div>
      {label && <div className="mb-2 text-[12px] text-muted">{label}</div>}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={name ?? label ?? "Rating"}>
        {Array.from({ length: max }).map((_, index) => {
          const active = index < value;
          return (
            <button
              key={index}
              type="button"
              onClick={() => onChange?.(index + 1)}
              disabled={!onChange}
              aria-pressed={active}
              aria-label={`${name ?? label ?? "Value"} ${index + 1} of ${max}`}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border-2 text-[13px] font-extrabold transition-all",
                onChange && "hover:-translate-y-0.5",
                active
                  ? "border-ink/70 text-[#171226] shadow-pop"
                  : "border-ink/15 bg-panel text-faint hover:border-ink/30",
              )}
              style={active ? { background: color } : undefined}
            >
              {index + 1}
            </button>
          );
        })}
        {lowLabel && highLabel && (
          <span className="ml-1 text-[11px] font-semibold text-faint">
            {lowLabel} <span className="px-1 text-ink/20">·</span> {highLabel}
          </span>
        )}
      </div>
    </div>
  );
}

export function OrbitalLoader({ label = "Thinking" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[12px] font-semibold text-muted">
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="absolute inset-0 rounded-full border-2 border-ink/10" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-gold [animation-duration:1.4s]" />
        <span className="h-1.5 w-1.5 rounded-full bg-sun" />
      </span>
      {label}
    </span>
  );
}

export function IconButton({
  children,
  label,
  onClick,
  className,
  active,
}: {
  children: ReactNode;
  label: string;
  onClick?: () => void;
  className?: string;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink/10 bg-panel text-muted transition-colors hover:-translate-y-0.5 hover:border-ink/30 hover:text-ink",
        active && "border-gold/40 bg-gold/10 text-gold",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-lg border-2 border-ink/10 bg-panel px-1.5 py-0.5 text-[10px] font-bold text-faint">
      {children}
    </kbd>
  );
}
