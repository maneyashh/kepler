import type { Fraction, VisualSpec } from "@/lib/types";
import { cn } from "@/lib/utils";

function SegmentBar({
  fraction,
  label,
  tone,
}: {
  fraction: Fraction;
  label: string;
  tone: "coral" | "teal";
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <span className="text-[15px] font-extrabold text-ink">{label}</span>
        <span className="text-[10.5px] font-bold text-muted">
          {fraction.num} of {fraction.den} equal pieces
        </span>
      </div>
      <div className="flex h-[56px] w-full gap-1 rounded-2xl border-2 border-ink/10 bg-panel p-1.5">
        {Array.from({ length: fraction.den }).map((_, index) => {
          const filled = index < fraction.num;
          return (
            <div
              key={index}
              className={cn(
                "flex-1 rounded-lg border-2 transition-colors",
                filled
                  ? tone === "coral"
                    ? "border-gold bg-gold"
                    : "border-teal bg-teal"
                  : "border-ink/[0.06] bg-cream",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}

function Circle({
  fraction,
  color,
  label,
}: {
  fraction: Fraction;
  color: string;
  label: string;
}) {
  const degrees = (fraction.num / fraction.den) * 360;
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative h-[120px] w-[120px] rounded-full border-2 border-ink/10"
        style={{
          background: `conic-gradient(${color} 0deg ${degrees}deg, rgba(244,241,255,0.08) ${degrees}deg 360deg)`,
        }}
      >
        <div className="absolute inset-[31px] flex items-center justify-center rounded-full border-2 border-ink/10 bg-panel">
          <span className="mono text-[18px] font-extrabold text-ink">{label}</span>
        </div>
      </div>
      <span className="text-[11px] font-extrabold text-muted">
        {fraction.num} of {fraction.den}
      </span>
    </div>
  );
}

export function FractionVisual({ visual }: { visual: VisualSpec }) {
  if (!visual || visual.type === "none") return null;

  if (visual.type === "fraction-circles") {
    return (
      <div className="rounded-3xl border-2 border-ink/10 bg-gradient-to-br from-sun/[0.12] to-pink/[0.1] p-5">
        <div className="flex items-center justify-around gap-6">
          <Circle
            fraction={visual.a}
            color="#e85b4f"
            label={visual.labelA ?? `${visual.a.num}/${visual.a.den}`}
          />
          <span className="rounded-full bg-panel px-3 py-1 text-[12px] font-extrabold text-muted">
            vs
          </span>
          <Circle
            fraction={visual.b}
            color="#21bfa9"
            label={visual.labelB ?? `${visual.b.num}/${visual.b.den}`}
          />
        </div>
        <p className="mt-4 text-center text-[11px] font-bold text-muted">
          Same whole. The colored part is the fraction.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border-2 border-ink/10 bg-gradient-to-br from-sun/[0.1] to-sky/[0.08] p-5">
      <div className="space-y-4">
        <SegmentBar
          fraction={visual.a}
          label={visual.labelA ?? `${visual.a.num}/${visual.a.den}`}
          tone="coral"
        />
        <SegmentBar
          fraction={visual.b}
          label={visual.labelB ?? `${visual.b.num}/${visual.b.den}`}
          tone="teal"
        />
      </div>
      <p className="mt-4 text-center text-[11px] font-bold text-muted">
        The whole is the same width. Only the number of equal pieces changes.
      </p>
    </div>
  );
}
