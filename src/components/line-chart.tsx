import { cn } from "@/lib/utils";

export function LineChart({
  values,
  labels,
  color = "#e85b4f",
  height = 220,
  min,
  max,
  suffix = "%",
  className,
}: {
  values: number[];
  labels: string[];
  color?: string;
  height?: number;
  min?: number;
  max?: number;
  suffix?: string;
  className?: string;
}) {
  if (!values.length) return null;
  const width = 640;
  const pad = { left: 38, right: 12, top: 14, bottom: 26 };
  const low = min ?? Math.max(0, Math.min(...values) - 6);
  const high = max ?? Math.min(100, Math.max(...values) + 6);
  const range = high - low || 1;
  const points = values.map((value, index) => {
    const x = pad.left + (index / Math.max(1, values.length - 1)) * (width - pad.left - pad.right);
    const y = pad.top + (1 - (value - low) / range) * (height - pad.top - pad.bottom);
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
  const area = `${path} L ${points[points.length - 1][0]} ${height - pad.bottom} L ${points[0][0]} ${height - pad.bottom} Z`;
  const ticks = 4;
  const labelIndices = [0, Math.floor(values.length / 3), Math.floor((values.length * 2) / 3), values.length - 1];
  const gradientId = `line-${color.replace(/[^a-z0-9]/gi, "")}-${values.length}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("h-auto w-full overflow-visible", className)}
      role="img"
      aria-label="Trend chart"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: ticks + 1 }).map((_, index) => {
        const y = pad.top + (index / ticks) * (height - pad.top - pad.bottom);
        const value = high - (index / ticks) * range;
        return (
          <g key={index}>
            <line
              x1={pad.left}
              x2={width - pad.right}
              y1={y}
              y2={y}
              stroke="rgba(244,241,255,0.1)"
              strokeWidth="1"
            />
            <text
              x={pad.left - 8}
              y={y + 3}
              textAnchor="end"
              fill="rgba(195,190,226,0.8)"
              fontSize="9"
              fontWeight="700"
              fontFamily="Nunito Variable, Nunito, sans-serif"
            >
              {Math.round(value)}
              {suffix}
            </text>
          </g>
        );
      })}
      <path d={area} fill={`url(#${gradientId})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      {points.map(([x, y], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r={index === points.length - 1 ? 3.4 : 2}
          fill={index === points.length - 1 ? color : "#ffffff"}
          stroke={color}
          strokeWidth="1.6"
        />
      ))}
      {labelIndices.map((index) => (
        <text
          key={index}
          x={points[index][0]}
          y={height - 6}
          textAnchor={index === 0 ? "start" : index === values.length - 1 ? "end" : "middle"}
          fill="rgba(195,190,226,0.72)"
          fontSize="9"
          fontWeight="700"
          fontFamily="Nunito Variable, Nunito, sans-serif"
        >
          {labels[index]}
        </text>
      ))}
    </svg>
  );
}
