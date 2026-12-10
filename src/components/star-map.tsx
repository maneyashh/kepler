"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Concept, MasteryState, Misconception } from "@/lib/types";
import { cn } from "@/lib/utils";

const SUBJECT_COLOR: Record<string, [number, number, number]> = {
  Math: [232, 91, 79],
  Science: [33, 191, 169],
  Reading: [77, 171, 247],
};

const STAR_COLORS: [number, number, number][] = [
  [232, 91, 79],
  [255, 201, 60],
  [77, 171, 247],
  [155, 140, 255],
  [255, 158, 205],
  [33, 191, 169],
];

function hash(input: string) {
  let value = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    value ^= input.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mix(
  color: [number, number, number],
  target: [number, number, number],
  amount: number,
): [number, number, number] {
  return [
    Math.round(color[0] + (target[0] - color[0]) * amount),
    Math.round(color[1] + (target[1] - color[1]) * amount),
    Math.round(color[2] + (target[2] - color[2]) * amount),
  ];
}

function rgba(color: [number, number, number], alpha: number) {
  return `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha})`;
}

type HoverState = { id: string; x: number; y: number } | null;

export function StarMap({
  concepts,
  mastery,
  misconceptions,
  selectedId,
  onSelect,
  showLabels = true,
  showClusters = true,
  compact = false,
  reducedMotion = false,
  lowBandwidth = false,
  highContrast = false,
  className,
}: {
  concepts: Concept[];
  mastery: Record<string, MasteryState>;
  misconceptions: Misconception[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  showLabels?: boolean;
  showClusters?: boolean;
  compact?: boolean;
  reducedMotion?: boolean;
  lowBandwidth?: boolean;
  highContrast?: boolean;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoverRef = useRef<HoverState>(null);
  const [hover, setHover] = useState<HoverState>(null);
  const [keyboardId, setKeyboardId] = useState<string | null>(null);
  const [size, setSize] = useState({ width: 800, height: 520 });
  const pointsRef = useRef<{ id: string; x: number; y: number; radius: number }[]>([]);

  const activeMisconceptions = useMemo(
    () =>
      Object.fromEntries(
        misconceptions
          .filter((item) => item.status !== "repaired")
          .map((item) => [item.conceptId, item]),
      ),
    [misconceptions],
  );

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new ResizeObserver((entries) => {
      const rect = entries[0].contentRect;
      setSize({ width: Math.max(280, rect.width), height: Math.max(220, rect.height) });
    });
    observer.observe(element);
    const rect = element.getBoundingClientRect();
    setSize({ width: Math.max(280, rect.width), height: Math.max(220, rect.height) });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = size.width * dpr;
    canvas.height = size.height * dpr;
    canvas.style.width = `${size.width}px`;
    canvas.style.height = `${size.height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const padX = compact ? 34 : 58;
    const padY = compact ? 30 : 44;
    const innerW = size.width - padX * 2;
    const innerH = size.height - padY * 2;

    const points = concepts.map((concept) => {
      const state = mastery[concept.id];
      const score = state?.score ?? 0;
      const base = compact ? 2.1 : 2.6;
      const radius = base * concept.size * (0.72 + (score / 100) * 0.62);
      return {
        concept,
        id: concept.id,
        x: padX + (concept.position.x / 100) * innerW,
        y: padY + (concept.position.y / 100) * innerH,
        radius,
        score,
      };
    });
    pointsRef.current = points.map((point) => ({
      id: point.id,
      x: point.x,
      y: point.y,
      radius: point.radius,
    }));

    const backgroundRandom = rng(1337);
    const backgroundStars = Array.from({ length: lowBandwidth ? 0 : compact ? 40 : 84 }).map(() => ({
      x: backgroundRandom() * size.width,
      y: backgroundRandom() * size.height,
      r: backgroundRandom() * 1.2 + 0.35,
      a: backgroundRandom() * 0.4 + 0.12,
      phase: backgroundRandom() * Math.PI * 2,
      color: STAR_COLORS[Math.floor(backgroundRandom() * STAR_COLORS.length)],
    }));

    const clusters = [
      { label: "F R A C T I O N S", x: 34, y: 68 },
      { label: "L I V I N G   S Y S T E M S", x: 75, y: 57 },
      { label: "R E A D I N G", x: 54, y: 92 },
    ];

    let frame = 0;
    let raf = 0;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, size.width, size.height);

      for (const star of backgroundStars) {
        const twinkle = reducedMotion ? 1 : 0.72 + Math.sin(time / 1800 + star.phase) * 0.28;
        ctx.beginPath();
        ctx.fillStyle = rgba(star.color, star.a * 0.6 * twinkle);
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (showLabels && showClusters && size.width > 520) {
        ctx.save();
        ctx.font = "800 9px 'Nunito Variable', Nunito, sans-serif";
        ctx.fillStyle = highContrast ? "rgba(255,255,255,0.85)" : "rgba(244,241,255,0.6)";
        ctx.textAlign = "center";
        for (const cluster of clusters) {
          const x = padX + (cluster.x / 100) * innerW;
          const y = padY + (cluster.y / 100) * innerH;
          ctx.fillText(cluster.label, x, y);
        }
        ctx.restore();
      }

      for (const point of points) {
        for (const prereqId of point.concept.prerequisites) {
          const source = points.find((item) => item.id === prereqId);
          if (!source) continue;
          const avg = (source.score + point.score) / 2;
          const midX = (source.x + point.x) / 2 + (source.y - point.y) * 0.06;
          const midY = (source.y + point.y) / 2 + (point.x - source.x) * 0.06;
          ctx.beginPath();
          ctx.moveTo(source.x, source.y);
          ctx.quadraticCurveTo(midX, midY, point.x, point.y);
          const active = activeMisconceptions[point.concept.id] || activeMisconceptions[source.concept.id];
          ctx.strokeStyle = active
            ? highContrast
              ? "rgba(255,179,193,0.55)"
              : "rgba(255,143,127,0.26)"
            : highContrast
              ? `rgba(255,255,255,${0.22 + (avg / 100) * 0.14})`
              : `rgba(244,241,255,${0.06 + (avg / 100) * 0.1})`;
          ctx.lineWidth = active ? 1.1 : 0.9;
          if (active) ctx.setLineDash([2, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      for (const point of points) {
        const subject = SUBJECT_COLOR[point.concept.subject] ?? SUBJECT_COLOR.Math;
        const brightness = point.score / 100;
        const color = mix([208, 202, 230], subject, 0.32 + brightness * 0.68);
        const glowRadius = point.radius * (compact ? 5.4 : 6.6) * (0.65 + brightness * 0.65);
        if (!lowBandwidth) {
          const glow = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, glowRadius);
          glow.addColorStop(0, rgba(color, 0.22 + brightness * 0.24));
          glow.addColorStop(0.35, rgba(color, 0.08 + brightness * 0.1));
          glow.addColorStop(1, rgba(color, 0));
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(point.x, point.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.fillStyle = rgba(color, 0.78 + brightness * 0.22);
        ctx.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        ctx.fill();

        if (brightness > 0.45) {
          ctx.beginPath();
          ctx.fillStyle = "rgba(255,255,255,0.72)";
          ctx.arc(
            point.x - point.radius * 0.22,
            point.y - point.radius * 0.22,
            Math.max(0.45, point.radius * 0.24),
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }

        const misconception = activeMisconceptions[point.concept.id];
        if (misconception) {
          const pulse = reducedMotion ? 1 : 0.82 + Math.sin(time / 900 + point.x) * 0.18;
          ctx.beginPath();
          ctx.strokeStyle = highContrast
            ? `rgba(255,179,193,${0.85 * pulse})`
            : `rgba(255,143,127,${0.62 * pulse})`;
          ctx.lineWidth = 1.4;
          ctx.setLineDash([3, 4]);
          ctx.arc(point.x, point.y, point.radius + (compact ? 5 : 7), 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.fillStyle = highContrast
            ? `rgba(255,179,193,${pulse})`
            : `rgba(255,143,127,${0.9 * pulse})`;
          ctx.arc(
            point.x + (point.radius + (compact ? 5 : 7)) * 0.72,
            point.y - (point.radius + (compact ? 5 : 7)) * 0.72,
            1.6,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }

        const isSelected = selectedId === point.id;
        const isHovered = hoverRef.current?.id === point.id;
        if (isSelected || isHovered) {
          ctx.beginPath();
          ctx.strokeStyle = isSelected
            ? highContrast
              ? "rgba(255,255,255,0.95)"
              : "rgba(244,241,255,0.85)"
            : highContrast
              ? "rgba(255,255,255,0.55)"
              : "rgba(244,241,255,0.36)";
          ctx.lineWidth = isSelected ? 2 : 1.4;
          ctx.arc(point.x, point.y, point.radius + (compact ? 8 : 11), 0, Math.PI * 2);
          ctx.stroke();
          if (isSelected) {
            ctx.beginPath();
            ctx.strokeStyle = "rgba(255,201,60,0.75)";
            ctx.setLineDash([2, 5]);
            ctx.arc(point.x, point.y, point.radius + (compact ? 15 : 20), 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }

        const shouldLabel =
          showLabels &&
          !compact &&
          (isSelected ||
            isHovered ||
            (size.width > 520 &&
              ((point.score > 28 && point.concept.size >= 1.0) ||
                point.concept.size >= 1.25)));
        if (shouldLabel) {
          ctx.save();
          ctx.font = `${isSelected ? "800" : "700"} ${isSelected ? 11.5 : 10.5}px 'Nunito Variable', Nunito, sans-serif`;
          ctx.fillStyle = isSelected
            ? highContrast
              ? "rgba(255,255,255,1)"
              : "rgba(244,241,255,0.96)"
            : isHovered
              ? highContrast
                ? "rgba(255,255,255,0.92)"
                : "rgba(244,241,255,0.82)"
              : highContrast
                ? "rgba(255,255,255,0.82)"
                : "rgba(244,241,255,0.76)";
          ctx.textAlign = "center";
          const label = point.concept.name;
          ctx.fillText(label, point.x, point.y + point.radius + (compact ? 12 : 17));
          ctx.restore();
        }
      }

      if (!reducedMotion && !lowBandwidth) {
        frame += 1;
        raf = requestAnimationFrame(draw);
      }
    };

    draw(0);
    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  }, [concepts, mastery, selectedId, showLabels, showClusters, compact, reducedMotion, lowBandwidth, highContrast, size, activeMisconceptions]);

  function hitTest(clientX: number, clientY: number) {
    const container = containerRef.current;
    if (!container) return null;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    let best: { id: string; distance: number; x: number; y: number } | null = null;
    for (const point of pointsRef.current) {
      const distance = Math.hypot(point.x - x, point.y - y);
      if (distance < Math.max(16, point.radius + 12) && (!best || distance < best.distance)) {
        best = { id: point.id, distance, x: point.x, y: point.y };
      }
    }
    return best;
  }

  function handleMove(event: React.MouseEvent) {
    const hit = hitTest(event.clientX, event.clientY);
    if (hit) {
      const next = { id: hit.id, x: hit.x, y: hit.y };
      hoverRef.current = next;
      setHover(next);
      if (containerRef.current) containerRef.current.style.cursor = "pointer";
    } else {
      hoverRef.current = null;
      setHover(null);
      if (containerRef.current) containerRef.current.style.cursor = "default";
    }
  }

  function handleClick(event: React.MouseEvent) {
    const hit = hitTest(event.clientX, event.clientY);
    if (hit) onSelect?.(hit.id);
  }

  useEffect(() => {
    if (selectedId) setKeyboardId(selectedId);
  }, [selectedId]);

  function showKeyboardStar(id: string) {
    setKeyboardId(id);
    const point = pointsRef.current.find((item) => item.id === id);
    if (point) {
      const next = { id, x: point.x, y: point.y };
      hoverRef.current = next;
      setHover(next);
    }
  }

  function handleFocus() {
    if (!onSelect || !concepts.length) return;
    showKeyboardStar(keyboardId ?? selectedId ?? concepts[0].id);
  }

  function handleBlur() {
    if (!onSelect) return;
    hoverRef.current = null;
    setHover(null);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!onSelect || !concepts.length) return;
    const currentIndex = Math.max(
      0,
      concepts.findIndex((concept) => concept.id === (keyboardId ?? selectedId)),
    );
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % concepts.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + concepts.length) % concepts.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = concepts.length - 1;
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const target = concepts[currentIndex];
      if (target) onSelect(target.id);
      return;
    } else {
      return;
    }

    event.preventDefault();
    if (nextIndex === null) return;
    const target = concepts[nextIndex];
    if (target) showKeyboardStar(target.id);
  }

  const keyboardConcept =
    concepts.find((concept) => concept.id === (keyboardId ?? selectedId)) ?? concepts[0] ?? null;
  const keyboardState = keyboardConcept ? mastery[keyboardConcept.id] : null;
  const keyboardTricky = keyboardConcept ? activeMisconceptions[keyboardConcept.id] : null;

  const hovered = hover ? concepts.find((concept) => concept.id === hover.id) : null;
  const hoveredState = hover ? mastery[hover.id] : null;
  const hoveredMisconception = hover ? activeMisconceptions[hover.id] : null;

  return (
    <div
      ref={containerRef}
      className={cn("relative h-full w-full overflow-hidden", className)}
      tabIndex={onSelect ? 0 : undefined}
      role={onSelect ? "group" : undefined}
      aria-label={
        onSelect
          ? "Star map. Use the arrow keys to move between stars, then Enter to open one."
          : undefined
      }
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        hoverRef.current = null;
        setHover(null);
      }}
      onClick={handleClick}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      <div className="sr-only" aria-live="polite">
        {keyboardConcept
          ? `${keyboardConcept.name}. ${keyboardState?.score ?? 0} percent lit.${
              keyboardTricky ? ` Tricky star: ${keyboardTricky.label}.` : ""
            }`
          : ""}
      </div>
      {hovered && hover && (
        <div
          className="pointer-events-none absolute z-10 w-[220px] -translate-x-1/2 rounded-2xl border-2 border-ink/10 bg-panel px-4 py-3 shadow-panel"
          style={{
            left: Math.min(Math.max(hover.x, 112), size.width - 112),
            top: hover.y + 20,
          }}
        >
          <div className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-faint">{hovered.subject}</div>
          <div className="mt-1 text-[14px] font-extrabold text-ink">{hovered.name}</div>
          <div className="mt-1.5 flex items-center gap-2 text-[11.5px] font-semibold text-muted">
            <span className="mono">{hoveredState?.score ?? 0}% lit</span>
            {hoveredMisconception && (
              <>
                <span className="text-ink/20">·</span>
                <span className="text-rose">tricky</span>
              </>
            )}
          </div>
          {hoveredMisconception && (
            <div className="mt-1.5 text-[11px] font-semibold leading-relaxed text-rose/80">
              {hoveredMisconception.label}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function StarLegend({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-bold text-muted", className)}>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-gold" />
        mastered
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-ink/20" />
        forming
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full border-2 border-rose" />
        tricky star
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-teal" />
        living systems
      </span>
    </div>
  );
}
