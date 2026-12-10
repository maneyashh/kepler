"use client";

import { useId } from "react";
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

export function Pip({
  variant = "guide",
  mood = "calm",
  size = 120,
  animated = true,
  className,
  title,
}: Props) {
  const uid = useId().replace(/[:]/g, "");
  const bodyId = `pip-body-${uid}`;
  const headId = `pip-head-${uid}`;
  const orbitId = `pip-orbit-${uid}`;
  const happy = mood === "happy" || mood === "celebrate";
  const thinking = mood === "think";
  const curious = mood === "curious";
  const waving = mood === "wave";
  const sleepy = mood === "oops";

  if (variant === "orbit") {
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
          <radialGradient id={orbitId} cx="35%" cy="28%" r="75%">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="45%" stopColor="#7c9cff" />
            <stop offset="100%" stopColor="#131a2c" />
          </radialGradient>
        </defs>
        <circle cx="80" cy="84" r="46" fill="#7c9cff" opacity="0.12" />
        <ellipse
          cx="80"
          cy="84"
          rx="62"
          ry="20"
          fill="none"
          stroke="#5eead4"
          strokeWidth="2.5"
          opacity="0.75"
          transform="rotate(-16 80 84)"
        />
        <circle cx="80" cy="82" r="36" fill={`url(#${orbitId})`} />
        <circle cx="68" cy="70" r="9" fill="#ffffff" opacity="0.18" />
        <g className={cn(animated && !happy && "animate-blink")} style={{ transformOrigin: "80px 82px" }}>
          <circle cx="69" cy="80" r="3.6" fill="#0a0e17" />
          <circle cx="91" cy="80" r="3.6" fill="#0a0e17" />
        </g>
        {happy ? (
          <path d="M72 92 q8 8 16 0" fill="none" stroke="#0a0e17" strokeWidth="3" strokeLinecap="round" />
        ) : (
          <path d="M74 92 q6 4 12 0" fill="none" stroke="#0a0e17" strokeWidth="2.6" strokeLinecap="round" />
        )}
        {mood === "celebrate" && (
          <g>
            <circle className={cn(animated && "animate-twinkle")} cx="34" cy="42" r="2.6" fill="#fbbf24" />
            <circle className={cn(animated && "animate-twinkle")} cx="128" cy="52" r="2.2" fill="#5eead4" />
            <circle className={cn(animated && "animate-twinkle")} cx="120" cy="120" r="2" fill="#a9beff" />
          </g>
        )}
      </svg>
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
        <linearGradient id={headId} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dbe3f0" />
        </linearGradient>
        <linearGradient id={bodyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>

      {/* tail */}
      <path
        className={cn(animated && "animate-tail")}
        style={{ transformOrigin: "116px 118px" }}
        d="M112 116 C142 110 152 132 134 146 C144 132 134 124 112 126 Z"
        fill={`url(#${bodyId})`}
        stroke="#b9c5d6"
        strokeWidth="1.2"
      />

      {/* body */}
      <ellipse cx="80" cy="118" rx="33" ry="24" fill={`url(#${bodyId})`} stroke="#b9c5d6" strokeWidth="1.2" />
      <ellipse cx="80" cy="124" rx="20" ry="12" fill="#ffffff" opacity="0.7" />

      {/* ears */}
      <g className={cn(animated && "animate-ear")} style={{ transformOrigin: "58px 44px" }}>
        <path d="M50 52 L44 14 L76 38 Z" fill="#ffffff" stroke="#b9c5d6" strokeWidth="1.4" />
        <path d="M53 46 L50 25 L68 38 Z" fill="#f9a8d4" opacity="0.75" />
      </g>
      <g className={cn(animated && "animate-ear")} style={{ transformOrigin: "102px 44px" }}>
        <path d="M110 52 L116 14 L84 38 Z" fill="#ffffff" stroke="#b9c5d6" strokeWidth="1.4" />
        <path d="M107 46 L110 25 L92 38 Z" fill="#f9a8d4" opacity="0.75" />
      </g>

      {/* head */}
      <circle cx="80" cy="72" r="40" fill={`url(#${headId})`} stroke="#b9c5d6" strokeWidth="1.4" />
      <ellipse cx="80" cy="92" rx="22" ry="15" fill="#ffffff" opacity="0.85" />

      {/* blush */}
      <ellipse cx="56" cy="84" rx="7" ry="4" fill="#fb7185" opacity="0.28" />
      <ellipse cx="104" cy="84" rx="7" ry="4" fill="#fb7185" opacity="0.28" />

      {/* eyes */}
      <g className={cn(animated && !happy && "animate-blink")} style={{ transformOrigin: "80px 70px" }}>
        {happy ? (
          <>
            <path d="M60 72 q7 -9 14 0" fill="none" stroke="#0b1220" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M86 72 q7 -9 14 0" fill="none" stroke="#0b1220" strokeWidth="3.4" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx={thinking ? 70 : 67} cy="70" r={curious ? 4.6 : 5.2} fill="#0b1220" />
            <circle cx={thinking ? 95 : 93} cy="70" r={curious ? 5.2 : 5.2} fill="#0b1220" />
            <circle cx={thinking ? 71.6 : 68.6} cy="68.2" r="1.7" fill="#ffffff" />
            <circle cx={thinking ? 96.6 : 94.6} cy="68.2" r="1.7" fill="#ffffff" />
          </>
        )}
      </g>

      {/* mouth */}
      {mood === "celebrate" ? (
        <path d="M70 84 q10 12 20 0 q-10 6 -20 0" fill="#0b1220" />
      ) : curious ? (
        <circle cx="80" cy="87" r="4.2" fill="#0b1220" />
      ) : sleepy ? (
        <path d="M72 87 q8 -3 16 0" fill="none" stroke="#0b1220" strokeWidth="2.6" strokeLinecap="round" />
      ) : happy ? (
        <path d="M70 84 q10 9 20 0" fill="none" stroke="#0b1220" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <path d="M73 85 q7 5 14 0" fill="none" stroke="#0b1220" strokeWidth="2.8" strokeLinecap="round" />
      )}

      {/* waving paw */}
      {waving && (
        <g className={cn(animated && "animate-floaty")} style={{ transformOrigin: "120px 108px" }}>
          <ellipse cx="124" cy="104" rx="9" ry="7.5" fill="#ffffff" stroke="#b9c5d6" strokeWidth="1.3" transform="rotate(-24 124 104)" />
          <path d="M118 100 l4 2 M122 98 l3 3" stroke="#b9c5d6" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      )}

      {/* thinking dots */}
      {thinking && (
        <g fill="#7c9cff">
          <circle cx="126" cy="48" r="3" opacity="0.9" />
          <circle cx="136" cy="40" r="2.4" opacity="0.65" />
          <circle cx="144" cy="33" r="1.8" opacity="0.4" />
        </g>
      )}

      {/* sparkles */}
      {(mood === "celebrate" || mood === "happy") && (
        <g>
          <path
            className={cn(animated && "animate-twinkle")}
            d="M34 46 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 Z"
            fill="#fbbf24"
          />
          <path
            className={cn(animated && "animate-twinkle")}
            style={{ animationDelay: "0.6s" }}
            d="M130 30 l1.8 4.6 4.6 1.8 -4.6 1.8 -1.8 4.6 -1.8 -4.6 -4.6 -1.8 4.6 -1.8 Z"
            fill="#5eead4"
          />
        </g>
      )}
    </svg>
  );
}
