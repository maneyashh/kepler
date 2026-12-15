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

/** A soft four-point sparkle used for the star buddy and celebratory confetti. */
function sparkle(cx: number, cy: number, r: number) {
  const k = r * 0.26;
  return `M${cx} ${cy - r} L${cx + k} ${cy - k} L${cx + r} ${cy} L${cx + k} ${cy + k} L${cx} ${cy + r} L${cx - k} ${cy + k} L${cx - r} ${cy} L${cx - k} ${cy - k} Z`;
}

/** A rounded five-point star for the little gold collar tag. */
function star(cx: number, cy: number, outer: number, inner: number) {
  const points: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    points.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${points.join(" ")} Z`;
}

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
    head: `pip-head-${uid}`,
    body: `pip-body-${uid}`,
    ear: `pip-ear-${uid}`,
    tail: `pip-tail-${uid}`,
    planet: `pip-planet-${uid}`,
  };
  const happy = mood === "happy" || mood === "celebrate";
  const celebrating = mood === "celebrate";
  const thinking = mood === "think";
  const curious = mood === "curious";
  const waving = mood === "wave";
  const listening = mood === "listen";
  const oops = mood === "oops";
  const tilted = curious || listening;
  const tilt = curious ? -3 : 2.6;
  const lookX = thinking ? 1.8 : 0;
  const lookY = thinking ? -1.6 : 0;
  const eyeR = curious ? 7.8 : 7.3;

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
          <radialGradient id={ids.glow} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD27A" stopOpacity="0.34" />
            <stop offset="64%" stopColor="#FFD27A" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#FFD27A" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={ids.planet} cx="34%" cy="28%" r="78%">
            <stop offset="0%" stopColor="#F2FFFC" />
            <stop offset="38%" stopColor="#8DF0E4" />
            <stop offset="76%" stopColor="#45A9D8" />
            <stop offset="100%" stopColor="#1D4E7C" />
          </radialGradient>
        </defs>

        <circle cx="80" cy="84" r="72" fill={`url(#${ids.glow})`} />
        <ellipse
          cx="80"
          cy="86"
          rx="62"
          ry="19"
          fill="none"
          stroke="#F2C66D"
          strokeWidth="2.6"
          opacity="0.85"
          transform="rotate(-16 80 86)"
        />
        <circle cx="80" cy="83" r="38" fill={`url(#${ids.planet})`} />
        <ellipse
          cx="63"
          cy="62"
          rx="14"
          ry="8.5"
          fill="#FFFFFF"
          opacity="0.3"
          transform="rotate(-28 63 62)"
        />
        <circle cx="97" cy="72" r="5" fill="#FFFFFF" opacity="0.14" />

        <ellipse cx="55" cy="92" rx="6.2" ry="3.5" fill="#FF9A86" opacity="0.36" />
        <ellipse cx="105" cy="92" rx="6.2" ry="3.5" fill="#FF9A86" opacity="0.36" />

        {happy ? (
          <g fill="none" stroke="#13324E" strokeWidth="3.6" strokeLinecap="round">
            <path d="M62 82 Q69 73 76 82" />
            <path d="M84 82 Q91 73 98 82" />
          </g>
        ) : (
          <g
            className={cn(animated && !happy && "animate-blink")}
            style={{ transformOrigin: "80px 82px" }}
          >
            <circle cx="67" cy="81" r="4.8" fill="#13324E" />
            <circle cx="93" cy="81" r="4.8" fill="#13324E" />
            <circle cx="65.3" cy="79.2" r="1.7" fill="#FFFFFF" />
            <circle cx="91.3" cy="79.2" r="1.7" fill="#FFFFFF" />
          </g>
        )}

        {happy ? (
          <>
            <path d="M69 90 Q80 102 91 90 Z" fill="#13324E" />
            <path d="M74 95 Q80 99 86 95 Q80 97 74 95 Z" fill="#FF9A9A" />
          </>
        ) : (
          <path
            d="M72 91 Q80 97 88 91"
            fill="none"
            stroke="#13324E"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        )}

        <path
          className={cn(animated && "animate-twinkle")}
          d={sparkle(140, 67, 6.5)}
          fill="#FFD166"
        />
        <circle
          className={cn(animated && "animate-twinkle")}
          style={{ animationDelay: "0.8s" }}
          cx="24"
          cy="68"
          r="2.4"
          fill="#FFD166"
        />
        <circle
          className={cn(animated && "animate-twinkle")}
          style={{ animationDelay: "1.4s" }}
          cx="122"
          cy="128"
          r="2"
          fill="#A9BEFF"
        />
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
        <radialGradient id={ids.glow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD27A" stopOpacity="0.34" />
          <stop offset="64%" stopColor="#FFD27A" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#FFD27A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={ids.head} cx="36%" cy="26%" r="80%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="55%" stopColor="#FFEBCB" />
          <stop offset="100%" stopColor="#FFD7A2" />
        </radialGradient>
        <linearGradient id={ids.body} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#FFF8EC" />
          <stop offset="100%" stopColor="#FFD99E" />
        </linearGradient>
        <linearGradient id={ids.ear} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#FFC978" />
          <stop offset="100%" stopColor="#F59A2E" />
        </linearGradient>
        <linearGradient id={ids.tail} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD27A" />
          <stop offset="100%" stopColor="#F49B32" />
        </linearGradient>
      </defs>

      {/* warm, soft halo */}
      <circle cx="80" cy="84" r="72" fill={`url(#${ids.glow})`} />

      {/* tail with a fluffy cream tip */}
      <g className={cn(animated && "animate-tail")} style={{ transformOrigin: "108px 124px" }}>
        <path
          d="M108 122 C134 128 150 114 142 96"
          fill="none"
          stroke={`url(#${ids.tail})`}
          strokeWidth="11"
          strokeLinecap="round"
        />
        <circle cx="142" cy="96" r="7.8" fill="#FFF6E4" stroke="#E8A45F" strokeWidth="1.4" />
      </g>

      {/* body + little paws */}
      <ellipse
        cx="80"
        cy="121"
        rx="30"
        ry="22"
        fill={`url(#${ids.body})`}
        stroke="#E8A45F"
        strokeWidth="1.6"
      />
      <ellipse cx="80" cy="124" rx="17" ry="11" fill="#FFFDF8" opacity="0.78" />
      <ellipse cx="64" cy="139" rx="8.5" ry="5.6" fill="#FFF8EC" stroke="#E8A45F" strokeWidth="1.4" />
      <ellipse cx="96" cy="139" rx="8.5" ry="5.6" fill="#FFF8EC" stroke="#E8A45F" strokeWidth="1.4" />
      <path
        d="M61 138.5 v3 M67 138.5 v3 M93 138.5 v3 M99 138.5 v3"
        stroke="#E8A45F"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* head, ears and face */}
      <g transform={tilted ? `rotate(${tilt} 80 102)` : undefined}>
        <g className={cn(animated && "animate-ear")} style={{ transformOrigin: "52px 46px" }}>
          <path
            d="M45 50 C39 35 39 20 47 14 C55 11 68 22 76 36 Z"
            fill={`url(#${ids.ear})`}
            stroke="#E08E39"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M51 42 C47 32 47 23 51 20 C57 21 64 28 68 35 Z"
            fill="#FFB49E"
            opacity="0.85"
          />
        </g>
        <g
          className={cn(animated && "animate-ear")}
          style={{ transformOrigin: "108px 46px", animationDelay: "0.4s" }}
        >
          <path
            d="M115 50 C121 35 121 20 113 14 C105 11 92 22 84 36 Z"
            fill={`url(#${ids.ear})`}
            stroke="#E08E39"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M109 42 C113 32 113 23 109 20 C103 21 96 28 92 35 Z"
            fill="#FFB49E"
            opacity="0.85"
          />
        </g>

        <circle
          cx="80"
          cy="68"
          r="41"
          fill={`url(#${ids.head})`}
          stroke="#E8A45F"
          strokeWidth="1.6"
        />
        <ellipse cx="80" cy="88" rx="24" ry="15" fill="#FFFFFF" opacity="0.38" />

        {/* soft whiskers */}
        <g stroke="#D99352" strokeWidth="1.4" strokeLinecap="round" opacity="0.68">
          <path d="M43 77 L31 75" />
          <path d="M43 84 L31 85" />
          <path d="M117 77 L129 75" />
          <path d="M117 84 L129 85" />
        </g>

        {/* rosy cheeks */}
        <ellipse cx="49" cy="82" rx="7.5" ry="4.2" fill="#FF8E78" opacity="0.36" />
        <ellipse cx="111" cy="82" rx="7.5" ry="4.2" fill="#FF8E78" opacity="0.36" />

        {/* eyes */}
        {happy ? (
          <g fill="none" stroke="#22304C" strokeWidth="3.8" strokeLinecap="round">
            <path d="M56 67 Q63 57 70 67" />
            <path d="M90 67 Q97 57 104 67" />
          </g>
        ) : oops ? (
          <g>
            <circle cx="63" cy="67" r={eyeR} fill="#22304C" />
            <circle cx="60.4" cy="64" r="2.6" fill="#FFFFFF" />
            <circle cx="66.4" cy="70" r="1.2" fill="#FFFFFF" opacity="0.9" />
            <path
              d="M89 68 Q96 59 103 68"
              fill="none"
              stroke="#22304C"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
          </g>
        ) : (
          <g
            className={cn(animated && "animate-blink")}
            style={{ transformOrigin: "80px 68px" }}
          >
            <circle cx={63 + lookX} cy={67 + lookY} r={eyeR} fill="#22304C" />
            <circle cx={97 + lookX} cy={67 + lookY} r={eyeR} fill="#22304C" />
            <circle cx={60.4 + lookX} cy={64 + lookY} r="2.7" fill="#FFFFFF" />
            <circle cx={94.4 + lookX} cy={64 + lookY} r="2.7" fill="#FFFFFF" />
            <circle cx={66.4 + lookX} cy={70 + lookY} r="1.2" fill="#FFFFFF" opacity="0.9" />
            <circle cx={100.4 + lookX} cy={70 + lookY} r="1.2" fill="#FFFFFF" opacity="0.9" />
          </g>
        )}

        {/* nose */}
        <path
          d="M76.2 77.4 Q80 74.8 83.8 77.4 Q81.4 80.8 80 81.4 Q78.6 80.8 76.2 77.4 Z"
          fill="#EE7F5B"
        />

        {/* mouth */}
        {celebrating ? (
          <>
            <path d="M80 81.4 V83" stroke="#5B3424" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M67 83 Q80 100 93 83 Z" fill="#5B3424" />
            <path d="M73 92 Q80 98 87 92 Q80 95 73 92 Z" fill="#FF9A9A" />
          </>
        ) : mood === "happy" ? (
          <>
            <path d="M80 81.4 V83.5" stroke="#5B3424" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M69 83.5 Q80 97 91 83.5 Z" fill="#5B3424" />
            <path d="M74.5 91 Q80 95.5 85.5 91 Q80 93 74.5 91 Z" fill="#FF9A9A" />
          </>
        ) : curious ? (
          <>
            <path d="M80 81.4 V84" stroke="#5B3424" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="80" cy="87" r="3.9" fill="#5B3424" />
          </>
        ) : thinking ? (
          <>
            <path d="M80 81.4 V84" stroke="#5B3424" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="80" cy="86.5" r="2.9" fill="#5B3424" />
          </>
        ) : (
          <>
            <path d="M80 81.4 V84.4" stroke="#5B3424" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M72 84.4 Q76 89.2 80 85.2 Q84 89.2 88 84.4"
              fill="none"
              stroke="#5B3424"
              strokeWidth="2.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
      </g>

      {/* teal collar with a gold star tag */}
      <path
        d="M52 100 Q80 114 108 100"
        fill="none"
        stroke="#0F766E"
        strokeWidth="8.2"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M52 100 Q80 113 108 100"
        fill="none"
        stroke="#5EEAD4"
        strokeWidth="5.6"
        strokeLinecap="round"
      />
      <path
        d={star(80, 113.5, 7.2, 3.2)}
        fill="#FFD166"
        stroke="#D99A22"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* raised paw when waving */}
      {waving && (
        <g className={cn(animated && "animate-floaty")} style={{ transformOrigin: "46px 108px" }}>
          <ellipse
            cx="46"
            cy="110"
            rx="11"
            ry="6.2"
            transform="rotate(-42 46 110)"
            fill="#FFF8EC"
            stroke="#E8A45F"
            strokeWidth="1.5"
          />
          <ellipse
            cx="36"
            cy="100"
            rx="7.2"
            ry="6.4"
            fill="#FFF8EC"
            stroke="#E8A45F"
            strokeWidth="1.5"
          />
          <circle cx="36" cy="100.5" r="2.6" fill="#FFA98E" opacity="0.75" />
          <path
            d="M32.2 96.8 l1.2 2 M36 95.6 v2.2 M39.4 96.8 l-1 2"
            stroke="#E8A45F"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.7"
          />
          <g
            stroke="#5EEAD4"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.85"
            fill="none"
          >
            <path d="M22 89 Q17 95 18 102" />
            <path d="M20 108 Q20 113 23 117" />
          </g>
        </g>
      )}

      {/* both paws up when celebrating */}
      {celebrating && (
        <>
          <g
            className={cn(animated && "animate-floaty")}
            style={{ transformOrigin: "46px 108px" }}
          >
            <ellipse
              cx="46"
              cy="110"
              rx="11"
              ry="6.2"
              transform="rotate(-42 46 110)"
              fill="#FFF8EC"
              stroke="#E8A45F"
              strokeWidth="1.5"
            />
            <ellipse
              cx="36"
              cy="100"
              rx="7.2"
              ry="6.4"
              fill="#FFF8EC"
              stroke="#E8A45F"
              strokeWidth="1.5"
            />
            <circle cx="36" cy="100.5" r="2.6" fill="#FFA98E" opacity="0.75" />
          </g>
          <g
            className={cn(animated && "animate-floaty")}
            style={{ transformOrigin: "116px 108px", animationDelay: "0.3s" }}
          >
            <ellipse
              cx="114"
              cy="110"
              rx="11"
              ry="6.2"
              transform="rotate(42 114 110)"
              fill="#FFF8EC"
              stroke="#E8A45F"
              strokeWidth="1.5"
            />
            <ellipse
              cx="124"
              cy="100"
              rx="7.2"
              ry="6.4"
              fill="#FFF8EC"
              stroke="#E8A45F"
              strokeWidth="1.5"
            />
            <circle cx="124" cy="100.5" r="2.6" fill="#FFA98E" opacity="0.75" />
          </g>
        </>
      )}

      {/* a little gold star friend, always nearby */}
      <path
        className={cn(animated && "animate-twinkle")}
        style={{ animationDuration: "4.6s" }}
        d={sparkle(26, 34, 8.4)}
        fill="#FFD166"
      />

      {/* extra sparkle for joyful moods */}
      {(mood === "happy" || waving || oops) && (
        <path
          className={cn(animated && "animate-twinkle")}
          style={{ animationDelay: "0.4s" }}
          d={sparkle(134, 32, 5.2)}
          fill="#5EEAD4"
        />
      )}

      {/* celebratory confetti */}
      {celebrating && (
        <g>
          <path
            className={cn(animated && "animate-twinkle")}
            style={{ animationDelay: "0.25s" }}
            d={sparkle(132, 32, 5.5)}
            fill="#5EEAD4"
          />
          <path
            className={cn(animated && "animate-twinkle")}
            style={{ animationDelay: "0.7s" }}
            d={sparkle(128, 136, 4.6)}
            fill="#FFD166"
          />
          <circle
            className={cn(animated && "animate-twinkle")}
            style={{ animationDelay: "0.5s" }}
            cx="20"
            cy="112"
            r="2.4"
            fill="#5EEAD4"
            opacity="0.9"
          />
          <circle
            className={cn(animated && "animate-twinkle")}
            style={{ animationDelay: "1s" }}
            cx="148"
            cy="126"
            r="2.1"
            fill="#FFD166"
            opacity="0.9"
          />
        </g>
      )}

      {/* thinking dots */}
      {thinking && (
        <g fill="#5EEAD4">
          <circle cx="124" cy="47" r="3.2" opacity="0.95" />
          <circle cx="135" cy="38" r="2.5" opacity="0.72" />
          <circle cx="144" cy="31" r="1.9" opacity="0.52" />
        </g>
      )}
    </svg>
  );
}
