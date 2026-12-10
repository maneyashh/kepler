import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#070814",
        deep: "#0b0d1d",
        panel: "#12142a",
        "panel-strong": "#191c38",
        line: "rgba(243,241,255,0.12)",
        ink: "#f4f1ff",
        muted: "#c3bee2",
        faint: "#9d97c4",
        night: "#171226",
        gold: "#ff8f7f",
        "gold-bright": "#ffb3a7",
        sun: "#ffd166",
        sky: "#68c9ff",
        teal: "#45e3c7",
        mint: "#74f2d9",
        blue: "#8cc9ff",
        lavender: "#bcaeff",
        lav: "#bcaeff",
        pink: "#ffa8d6",
        rose: "#ff92ac",
        sage: "#7ee6a9",
        cream: "#0c0e20",
      },
      fontFamily: {
        sans: ["Nunito Variable", "Nunito", "system-ui", "sans-serif"],
        serif: ["Fredoka Variable", "Fredoka", "system-ui", "sans-serif"],
        display: ["Fredoka Variable", "Fredoka", "system-ui", "sans-serif"],
        accessible: ["Atkinson Hyperlegible", "Nunito Variable", "sans-serif"],
      },
      letterSpacing: {
        label: "0.04em",
      },
      borderRadius: {
        blob: "34px",
      },
      boxShadow: {
        glow: "0 0 60px rgba(255,201,60,0.28)",
        panel: "0 10px 0 rgba(43,35,80,0.05), 0 22px 50px rgba(43,35,80,0.08)",
        pop: "0 5px 0 rgba(43,35,80,0.16)",
        candy: "0 8px 0 rgba(43,35,80,0.06)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fadeIn 0.8s ease both",
        drift: "drift 22s ease-in-out infinite",
        "pulse-soft": "pulseSoft 4s ease-in-out infinite",
        orbit: "orbit 14s linear infinite",
        wiggle: "wiggle 3.5s ease-in-out infinite",
        bob: "bob 4s ease-in-out infinite",
        "pip-breathe": "pipBreathe 4.2s ease-in-out infinite",
        "pip-blink": "pipBlink 5.6s ease-in-out infinite",
        "pip-tail": "pipTail 3.2s ease-in-out infinite",
        "pip-ear": "pipEar 4.6s ease-in-out infinite",
        "pip-wag": "pipWag 1.1s ease-in-out infinite",
        "pip-pop": "pipPop 0.7s cubic-bezier(0.34,1.56,0.64,1) both",
        "pip-twinkle": "pipTwinkle 2.4s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-10px,0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-7px)" },
        },
        pipBreathe: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.025, 0.985)" },
        },
        pipBlink: {
          "0%, 44%, 48%, 100%": { transform: "scaleY(1)" },
          "46%": { transform: "scaleY(0.08)" },
        },
        pipTail: {
          "0%, 100%": { transform: "rotate(-6deg)" },
          "50%": { transform: "rotate(10deg)" },
        },
        pipEar: {
          "0%, 90%, 100%": { transform: "rotate(0deg)" },
          "94%": { transform: "rotate(-7deg)" },
        },
        pipWag: {
          "0%, 100%": { transform: "rotate(-8deg)" },
          "50%": { transform: "rotate(22deg)" },
        },
        pipPop: {
          "0%": { opacity: "0", transform: "scale(0.7) translateY(10px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        pipTwinkle: {
          "0%, 100%": { opacity: "0.25", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.15)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
