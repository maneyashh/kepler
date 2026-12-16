"use client";

import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type PipMood =
  | "calm"
  | "happy"
  | "think"
  | "curious"
  | "celebrate"
  | "wave"
  | "listen"
  | "oops";

type Props = {
  variant?: "guide" | "orbit";
  mood?: PipMood;
  size?: number;
  animated?: boolean;
  className?: string;
  title?: string;
};

const INK = "#1A2540";
const SPARK = "#8FE7FF";
const RING = "#E4B45C";

/** A four-point sparkle with pinched arms, used for quiet accents. */
function sparkle(cx: number, cy: number, r: number) {
  const k = r * 0.2;
  return [
    `M${cx} ${cy - r}`,
    `Q${cx + k} ${cy - k} ${cx + r} ${cy}`,
    `Q${cx + k} ${cy + k} ${cx} ${cy + r}`,
    `Q${cx - k} ${cy + k} ${cx - r} ${cy}`,
    `Q${cx - k} ${cy - k} ${cx} ${cy - r}`,
    "Z",
  ].join(" ");
}

// A tall compass star with softly concave arms. The broad centre holds the
// face; the long vertical points keep the silhouette calm rather than cute.
const STAR =
  "M80 22 Q82 52 91 71 Q106 80 120 82 Q106 84 91 93 Q82 112 80 142 Q78 112 69 93 Q54 84 40 82 Q54 80 69 71 Q78 52 80 22 Z";

export function Pip({
  variant = "guide",
  mood = "calm",
  size = 120,
  animated = true,
  className,
  title,
}: Props) {
  const uid = useId().replace(/[:]/g, "");
  const ids = {
    glow: `pip-glow-${uid}`,
    body: `pip-body-${uid}`,
  };

  const happy = mood === "happy" || mood === "celebrate";
  const celebrating = mood === "celebrate";
  const thinking = mood === "think";
  const curious = mood === "curious";
  const waving = mood === "wave";
  const listening = mood === "listen";
  const oops = mood === "oops";

  const tilt = curious ? -2.4 : listening ? 1.6 : waving ? 2 : 0;
  const glanceX = thinking ? 1.1 : curious ? 1.5 : 0;
  const glanceY = thinking ? -1.4 : curious ? -0.4 : 0;

  let brows: ReactNode = (
    <g fill="none" stroke={INK} strokeLinecap="round" opacity="0.45">
      <path d="M66.8 75.1 Q70.8 74.5 74.8 75.1" strokeWidth="1.3" />
      <path d="M85.2 75.1 Q89.2 74.5 93.2 75.1" strokeWidth="1.3" />
    </g>
  );
  if (thinking) {
    brows = (
      <g fill="none" stroke={INK} strokeLinecap="round" opacity="0.5">
        <path d="M66.8 75.5 Q70.8 74.9 74.8 75.5" strokeWidth="1.3" />
        <path d="M85.2 74.3 Q89.2 72.9 93.2 74.3" strokeWidth="1.3" />
      </g>
    );
  } else if (curious) {
    brows = (
      <g fill="none" stroke={INK} strokeLinecap="round" opacity="0.5">
        <path d="M66.8 75.1 Q70.8 74.5 74.8 75.1" strokeWidth="1.3" />
        <path d="M85.2 73.9 Q89.2 72 93.2 73.9" strokeWidth="1.3" />
      </g>
    );
  } else if (happy) {
    brows = (
      <g fill="none" stroke={INK} strokeLinecap="round" opacity="0.45">
        <path d="M66.8 74.5 Q70.8 73.2 74.8 74.5" strokeWidth="1.4" />
        <path d="M85.2 74.5 Q89.2 73.2 93.2 74.5" strokeWidth="1.4" />
      </g>
    );
  }

  let eyes: ReactNode;
  if (happy) {
    eyes = (
      <g fill="none" stroke={INK} strokeWidth="2.7" strokeLinecap="round">
        <path d="M66.2 82.4 Q71.2 76.3 76.2 82.4" />
        <path d="M83.8 82.4 Q88.8 76.3 93.8 82.4" />
      </g>
    );
  } else if (oops) {
    eyes = (
      <g>
        <ellipse cx="70.8" cy="82.1" rx="3" ry="3.4" fill={INK} />
        <path d="M85.2 80.4 L92 83.6" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <path
          d="M84.6 75.6 Q88.6 74 92.6 76.1"
          fill="none"
          stroke={INK}
          strokeWidth="1.7"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>
    );
  } else {
    eyes = (
      <g
        className={cn(animated && "animate-blink")}
        style={{ transformOrigin: "80px 81px" }}
      >
        <path
          d={`M${66.8 + glanceX} ${80.6 + glanceY} Q${70.8 + glanceX} ${77.8 + glanceY} ${74.8 + glanceX} ${80.6 + glanceY} Q${74.3 + glanceX} ${84.6 + glanceY} ${70.8 + glanceX} ${84.6 + glanceY} Q${67.3 + glanceX} ${84.6 + glanceY} ${66.8 + glanceX} ${80.6 + glanceY} Z`}
          fill={INK}
        />
        <path
          d={`M${85.2 + glanceX} ${80.6 + glanceY} Q${89.2 + glanceX} ${77.8 + glanceY} ${93.2 + glanceX} ${80.6 + glanceY} Q${92.7 + glanceX} ${84.6 + glanceY} ${89.2 + glanceX} ${84.6 + glanceY} Q${85.7 + glanceX} ${84.6 + glanceY} ${85.2 + glanceX} ${80.6 + glanceY} Z`}
          fill={INK}
        />
        <ellipse
          cx={69.9 + glanceX}
          cy={80.1 + glanceY}
          rx="0.9"
          ry="0.7"
          fill="#FFF9EC"
          opacity="0.7"
        />
        <ellipse
          cx={88.3 + glanceX}
          cy={80.1 + glanceY}
          rx="0.9"
          ry="0.7"
          fill="#FFF9EC"
          opacity="0.7"
        />
      </g>
    );
  }

  let mouth: ReactNode;
  if (celebrating) {
    mouth = <path d="M72.5 90 Q80 99.8 87.5 90 Z" fill={INK} />;
  } else if (happy) {
    mouth = (
      <path
        d="M73.8 90.4 Q80 96.4 86.2 90.4"
        fill="none"
        stroke={INK}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    );
  } else if (oops) {
    mouth = (
      <path
        d="M75.8 92.6 Q80 90.6 84.2 92.6"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    );
  } else if (thinking) {
    mouth = (
      <path
        d="M76.2 92.2 Q80 93 83.8 92.2"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    );
  } else if (curious) {
    mouth = (
      <path
        d="M76.4 91.6 Q80 94.2 83.6 91.6"
        fill="none"
        stroke={INK}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    );
  } else {
    mouth = (
      <path
        d="M74.6 91.4 Q80 94.8 85.4 91.4"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      className={cn("overflow-visible", animated && "animate-breathe", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <radialGradient id={ids.glow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F4C972" stopOpacity="0.2" />
          <stop offset="58%" stopColor="#F4C972" stopOpacity="0.055" />
          <stop offset="100%" stopColor="#F4C972" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ids.body} x1="0.2" y1="0" x2="0.78" y2="1">
          <stop offset="0%" stopColor="#FFF9E9" />
          <stop offset="46%" stopColor="#FBE3AC" />
          <stop offset="100%" stopColor="#EAB25A" />
        </linearGradient>
      </defs>

      <circle cx="80" cy="84" r="74" fill={`url(#${ids.glow})`} />

      {/* A thin armillary ring, mostly behind the star. */}
      <g opacity={celebrating ? 0.95 : 0.7} transform="rotate(-16 80 86)">
        <ellipse cx="80" cy="86" rx="62" ry="16" fill="none" stroke={RING} strokeWidth="1.2" />
        <ellipse
          cx="80"
          cy="86"
          rx="57"
          ry="13"
          fill="none"
          stroke="#F4D08A"
          strokeWidth="0.6"
          opacity="0.55"
        />
      </g>

      {variant === "orbit" && (
        <g opacity="0.35">
          <path d="M22 47 L32 36 L43 41" fill="none" stroke="#F4D08A" strokeWidth="0.8" />
          <circle cx="22" cy="47" r="1.6" fill="#F4D08A" />
          <circle cx="32" cy="36" r="1.2" fill={SPARK} />
          <circle cx="43" cy="41" r="1.4" fill="#F4D08A" />
        </g>
      )}

      <g transform={tilt ? `rotate(${tilt} 80 84)` : undefined}>
        <path d={STAR} fill={`url(#${ids.body})`} stroke="#C78B36" strokeWidth="1.4" strokeLinejoin="round" />

        {/* Paper-cut facet: one quiet highlight on the upper-left edge. */}
        <path
          d="M82 32 Q76 58 70 72 Q58 78 44 83"
          fill="none"
          stroke="#FFFDF4"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          d="M81 133 Q89 109 100 92"
          fill="none"
          stroke="#B97A28"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.16"
        />

        {brows}
        {eyes}
        {mouth}
      </g>

      {/* A small companion light riding the ring. */}
      <g
        className={cn(animated && "animate-floaty")}
        style={{ animationDuration: "7s" }}
      >
        <circle cx="139" cy="69" r="7" fill={SPARK} opacity="0.12" />
        <circle cx="139" cy="69" r="2.8" fill={SPARK} />
        <circle cx="138.1" cy="68.1" r="1" fill="#FFFFFF" opacity="0.9" />
      </g>

      {thinking && (
        <g fill={SPARK}>
          <circle cx="123" cy="48" r="3.2" opacity="0.9" />
          <circle cx="132" cy="39" r="2.4" opacity="0.62" />
          <circle cx="140" cy="31" r="1.7" opacity="0.4" />
        </g>
      )}

      {listening && (
        <g fill="none" stroke={SPARK} strokeLinecap="round">
          <path d="M34 76 Q27.5 86 34 96" strokeWidth="1.4" opacity="0.55" />
          <path d="M27 71 Q18.5 86 27 101" strokeWidth="1.2" opacity="0.32" />
        </g>
      )}

      {waving && (
        <g className={cn(animated && "animate-twinkle")} style={{ animationDuration: "4.4s" }}>
          <path d={sparkle(31, 45, 6)} fill={SPARK} />
          <path d={sparkle(21, 57, 3.4)} fill="#F4D08A" opacity="0.8" />
        </g>
      )}

      {celebrating && (
        <g>
          <path
            className={cn(animated && "animate-twinkle")}
            style={{ animationDelay: "0.2s" }}
            d={sparkle(131, 36, 5.6)}
            fill="#F4D08A"
          />
          <path
            className={cn(animated && "animate-twinkle")}
            style={{ animationDelay: "0.7s" }}
            d={sparkle(26, 62, 4)}
            fill={SPARK}
          />
          <path
            className={cn(animated && "animate-twinkle")}
            style={{ animationDelay: "1.1s" }}
            d={sparkle(136, 117, 3.4)}
            fill={SPARK}
            opacity="0.85"
          />
        </g>
      )}
    </svg>
  );
}
