import { cn } from "@/lib/utils";

export type PipMood =
  | "happy"
  | "wave"
  | "think"
  | "sleepy"
  | "idle"
  | "curious"
  | "celebrate"
  | "listen"
  | "oops";

const HAPPY = new Set<PipMood>(["happy", "wave", "celebrate"]);
const CLOSED_EYES = new Set<PipMood>(["happy", "celebrate", "sleepy"]);

function Sparkle({
  x,
  y,
  size = 1,
  color = "#ffd166",
  delay = "0s",
  className,
}: {
  x: number;
  y: number;
  size?: number;
  color?: string;
  delay?: string;
  className?: string;
}) {
  return (
    <path
      d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z"
      transform={`translate(${x} ${y}) scale(${size})`}
      fill={color}
      className={cn("animate-pip-twinkle", className)}
      style={{ animationDelay: delay }}
    />
  );
}

/**
 * Pip is Kepler's living companion: a palm-sized cloud fox with oversized ears,
 * a fluffy spiral tail, and a small teal scarf. Every mood is drawn, not emoji,
 * so the face can stay soft and readable at 40px or 220px.
 */
export function Pip({
  size = 110,
  mood = "idle",
  className,
  title,
  animated = true,
}: {
  size?: number;
  mood?: PipMood;
  className?: string;
  title?: string;
  animated?: boolean;
}) {
  const happy = HAPPY.has(mood);
  const closed = CLOSED_EYES.has(mood);
  const thinking = mood === "think";
  const sleepy = mood === "sleepy";
  const curious = mood === "curious";
  const listen = mood === "listen";
  const oops = mood === "oops";
  const celebrating = mood === "celebrate";

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("overflow-visible", animated && "animate-pip-breathe", className)}
    >
      <defs>
        <radialGradient id="pip-fur" cx="36%" cy="26%" r="82%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="46%" stopColor="#fbf9ff" />
          <stop offset="100%" stopColor="#ded8fb" />
        </radialGradient>
        <radialGradient id="pip-head" cx="38%" cy="26%" r="80%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#fdfbff" />
          <stop offset="100%" stopColor="#e7e1ff" />
        </radialGradient>
        <radialGradient id="pip-ear" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="#ffe3ee" />
          <stop offset="100%" stopColor="#ffb7cf" />
        </radialGradient>
        <linearGradient id="pip-scarf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#45e3c7" />
          <stop offset="100%" stopColor="#1fb8c9" />
        </linearGradient>
        <linearGradient id="pip-tail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f7f4ff" />
          <stop offset="62%" stopColor="#eee9ff" />
          <stop offset="100%" stopColor="#c9bdfb" />
        </linearGradient>
        <radialGradient id="pip-blush" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffa9c2" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#ffa9c2" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ambient sparkles */}
      {(happy || celebrating) && (
        <g>
          <Sparkle x={30} y={52} size={0.9} delay="0s" />
          <Sparkle x={170} y={44} size={1.05} color="#68c9ff" delay="0.5s" />
          <Sparkle x={24} y={116} size={0.7} color="#ffa8d6" delay="0.9s" />
          <Sparkle x={178} y={118} size={0.8} delay="1.2s" />
          {celebrating && (
            <>
              <Sparkle x={48} y={20} size={0.75} color="#bcaeff" delay="0.3s" />
              <Sparkle x={154} y={16} size={0.85} color="#45e3c7" delay="0.7s" />
              <Sparkle x={20} y={84} size={0.55} color="#68c9ff" delay="1.5s" />
            </>
          )}
        </g>
      )}

      {/* tail, behind the body */}
      <g
        className={cn(animated && !sleepy && "animate-pip-tail")}
        style={{ transformOrigin: "150px 126px", transformBox: "view-box" }}
      >
        <path
          d="M143 128 C168 142 184 128 181 108 C178 88 158 84 150 98 C144 108 152 118 162 114 C170 110 170 100 164 99"
          fill="none"
          stroke="url(#pip-tail)"
          strokeWidth="19"
          strokeLinecap="round"
        />
        <path
          d="M143 128 C168 142 184 128 181 108 C178 88 158 84 150 98"
          fill="none"
          stroke="url(#pip-tail)"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <circle cx="170" cy="103" r="3.1" fill="#bcaeff" opacity="0.7" />
        <circle cx="162" cy="116" r="2.3" fill="#ffa8d6" opacity="0.75" />
        <circle cx="174" cy="115" r="1.8" fill="#68c9ff" opacity="0.7" />
      </g>

      {/* body */}
      <ellipse cx="100" cy="128" rx="46" ry="40" fill="url(#pip-fur)" />
      <ellipse cx="100" cy="139" rx="31" ry="24" fill="#ffffff" opacity="0.75" />

      {/* chest fluff */}
      <path
        d="M78 132 q4 9 9 3 q4 9 9 2 q4 9 9 1 q5 8 9 -1"
        fill="none"
        stroke="#e6e0ff"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* ears */}
      <g
        className={cn(animated && "animate-pip-ear")}
        style={{ transformOrigin: "64px 52px", transformBox: "view-box" }}
      >
        <path
          d="M67 58 C58 42 52 26 55 17 C56 13 61 12 65 16 C72 25 79 38 82 46 Z"
          fill="url(#pip-fur)"
          stroke="#e2dcff"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M65 48 C60 37 58 28 60 23 C65 31 70 40 73 45 Z" fill="url(#pip-ear)" />
      </g>
      <g
        className={cn(animated && "animate-pip-ear")}
        style={{ transformOrigin: "136px 52px", transformBox: "view-box", animationDelay: "0.35s" }}
      >
        <path
          d="M133 58 C142 42 148 26 145 17 C144 13 139 12 135 16 C128 25 121 38 118 46 Z"
          fill="url(#pip-fur)"
          stroke="#e2dcff"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M135 48 C140 37 142 28 140 23 C135 31 130 40 127 45 Z" fill="url(#pip-ear)" />
      </g>

      {/* head with cheek tufts */}
      <path
        d="M100 38 C126 38 145 58 145 84 C145 96 140 106 132 112 C124 118 112 121 100 121 C88 121 76 118 68 112 C60 106 55 96 55 84 C55 58 74 38 100 38 Z"
        fill="url(#pip-head)"
        stroke="#e4defe"
        strokeWidth="2"
      />
      <path d="M56 84 q-8 5 -7 12 q6 3 12 -4" fill="#f7f4ff" stroke="#e4defe" strokeWidth="2" strokeLinejoin="round" />
      <path d="M144 84 q8 5 7 12 q-6 3 -12 -4" fill="#f7f4ff" stroke="#e4defe" strokeWidth="2" strokeLinejoin="round" />

      {/* forehead tuft */}
      <path
        d="M96 40 q-3 -9 4 -12 q-1 7 5 9 q6 -5 9 0 q-7 1 -8 9"
        fill="#ffffff"
        stroke="#e4defe"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* blush */}
      <ellipse cx="72" cy="97" rx="10" ry="6.5" fill="url(#pip-blush)" />
      <ellipse cx="128" cy="97" rx="10" ry="6.5" fill="url(#pip-blush)" />

      {/* eyes */}
      {closed ? (
        happy ? (
          <g fill="none" stroke="#2c2350" strokeWidth="4" strokeLinecap="round">
            <path d="M72 86 q9 -10 18 0" />
            <path d="M110 86 q9 -10 18 0" />
          </g>
        ) : (
          <g fill="none" stroke="#2c2350" strokeWidth="3.6" strokeLinecap="round">
            <path d="M72 84 q9 6 18 0" />
            <path d="M110 84 q9 6 18 0" />
            <path d="M74 74 q8 -3 14 0" opacity="0.55" />
            <path d="M112 74 q8 -3 14 0" opacity="0.55" />
          </g>
        )
      ) : (
        <g
          className={cn(animated && "animate-pip-blink")}
          style={{ transformOrigin: "100px 84px", transformBox: "view-box" }}
        >
          <ellipse
            cx="81"
            cy={thinking ? 80 : 84}
            rx={curious ? 8.8 : 8.2}
            ry={thinking ? 9.4 : 9.8}
            fill="#2c2350"
          />
          <ellipse
            cx="119"
            cy={thinking ? 80 : 84}
            rx={curious ? 6.8 : 8.2}
            ry={thinking ? 8.4 : 9.8}
            fill="#2c2350"
          />
          <circle cx="84" cy={thinking ? 76 : 80.5} r="3.1" fill="#ffffff" />
          <circle cx="122" cy={thinking ? 76 : 80.5} r="3.1" fill="#ffffff" />
          <circle cx="78.5" cy={thinking ? 84 : 88} r="1.4" fill="#ffffff" opacity="0.85" />
          <circle cx="116.5" cy={thinking ? 84 : 88} r="1.4" fill="#ffffff" opacity="0.85" />
        </g>
      )}

      {/* brows */}
      {thinking && (
        <g fill="none" stroke="#7d74a8" strokeWidth="2.2" strokeLinecap="round">
          <path d="M72 67 q8 -4 16 -1" />
          <path d="M112 66 q8 -4 16 0" />
        </g>
      )}
      {curious && (
        <path d="M108 68 q10 -6 19 -1" fill="none" stroke="#7d74a8" strokeWidth="2.2" strokeLinecap="round" />
      )}
      {oops && (
        <g fill="none" stroke="#7d74a8" strokeWidth="2.2" strokeLinecap="round">
          <path d="M71 69 q8 -6 16 -1" />
          <path d="M111 68 q8 -6 17 -1" />
        </g>
      )}

      {/* nose + mouth */}
      <path d="M96 100 q4 -3 8 0 q-4 4 -8 0 Z" fill="#ff9ec2" />
      {celebrating || happy ? (
        <>
          <path
            d="M88 106 q12 15 24 0 q-12 6 -24 0 Z"
            fill="#3a2c5e"
            stroke="#3a2c5e"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M96 112 q4 5 8 0" fill="#ff9ec2" />
        </>
      ) : thinking ? (
        <ellipse cx="100" cy="109" rx="4.2" ry="3.4" fill="#3a2c5e" opacity="0.85" />
      ) : sleepy ? (
        <ellipse cx="100" cy="110" rx="5" ry="4.4" fill="#3a2c5e" opacity="0.8" />
      ) : curious ? (
        <path d="M93 108 q7 5 14 0" fill="none" stroke="#3a2c5e" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <path
          d="M95 106 q5 6 10 0"
          fill="none"
          stroke="#3a2c5e"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      )}

      {/* scarf */}
      <path
        d="M62 118 q38 14 76 0 q1 10 -4 14 q-34 12 -68 0 q-5 -4 -4 -14 Z"
        fill="url(#pip-scarf)"
        stroke="#0e6f79"
        strokeWidth="1.6"
      />
      <path d="M122 130 q10 3 12 14 q-9 2 -14 -6 Z" fill="url(#pip-scarf)" stroke="#0e6f79" strokeWidth="1.4" />
      <circle cx="100" cy="126" r="5.4" fill="#ffd166" stroke="#171226" strokeWidth="1.4" />
      <path d="M100 122.5 l1 2.4 2.6 0.2 -2 1.7 0.6 2.6 -2.2 -1.4 -2.2 1.4 0.6 -2.6 -2 -1.7 2.6 -0.2 Z" fill="#fff6d6" />

      {/* paws */}
      <ellipse cx="78" cy="158" rx="12" ry="8" fill="#fdfbff" stroke="#e2dcff" strokeWidth="1.8" />
      <ellipse cx="122" cy="158" rx="12" ry="8" fill="#fdfbff" stroke="#e2dcff" strokeWidth="1.8" />
      <path d="M73 158 q5 4 10 0" fill="none" stroke="#e0d9fb" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M117 158 q5 4 10 0" fill="none" stroke="#e0d9fb" strokeWidth="1.6" strokeLinecap="round" />

      {/* wave paw */}
      {(mood === "wave" || celebrating) && (
        <g
          className={cn(animated && "animate-pip-wag")}
          style={{ transformOrigin: "145px 120px", transformBox: "view-box" }}
        >
          <ellipse cx="148" cy="112" rx="9" ry="13" fill="#fdfbff" stroke="#e2dcff" strokeWidth="1.8" transform="rotate(-24 148 112)" />
          <path d="M142 108 q7 2 12 6" fill="none" stroke="#e0d9fb" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M156 100 q8 -6 12 -14" fill="none" stroke="#ffd166" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </g>
      )}

      {/* thinking orbit */}
      {thinking && animated && (
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 100 32"
            to="360 100 32"
            dur="6s"
            repeatCount="indefinite"
          />
          <ellipse cx="100" cy="32" rx="24" ry="8" fill="none" stroke="#bcaeff" strokeWidth="1.6" opacity="0.55" />
          <circle cx="76" cy="32" r="2.8" fill="#ffd166" />
          <circle cx="124" cy="32" r="2.2" fill="#68c9ff" />
          <circle cx="100" cy="24" r="1.8" fill="#ffa8d6" />
        </g>
      )}

      {/* little spark near a curious Pip */}
      {curious && <Sparkle x={156} y={58} size={0.8} color="#68c9ff" delay="0s" />}
      {listen && (
        <g fill="none" stroke="#45e3c7" strokeWidth="2.2" strokeLinecap="round" opacity="0.75">
          <path d="M156 74 q6 6 0 12" />
          <path d="M164 68 q10 12 0 24" />
        </g>
      )}
      {sleepy && (
        <g fill="#bcaeff" opacity="0.85">
          <text x="146" y="52" fontSize="16" fontWeight="800" fontFamily="Fredoka, sans-serif">
            z
          </text>
          <text x="158" y="38" fontSize="12" fontWeight="800" fontFamily="Fredoka, sans-serif">
            z
          </text>
        </g>
      )}
    </svg>
  );
}

/** Backwards-compatible wrapper so existing surfaces keep working. */
export function Mascot({
  size = 110,
  mood = "happy",
  className,
}: {
  size?: number;
  mood?: PipMood;
  className?: string;
}) {
  return <Pip size={size} mood={mood} className={className} />;
}
