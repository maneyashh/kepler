import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        void: "#000000",
        deep: "#050507",
        panel: "#0B0B0F",
        raise: "#131318",
        line: "#233046",
        ink: "#e9edf7",
        mute: "#9aa6bd",
        faint: "#6b7791",
        accent: "#64D2FF",
        "accent-soft": "#9BE8FF",
        mint: "#64D2FF",
        amber: "#fbbf24",
        rose: "#fb7185",
        violet: "#A99CFF",
        sky: "#64D2FF",
        sun: "#F2C66D",
        gold: "#F2C66D",
      },
      fontFamily: {
        display: ["'Space Grotesk Variable'", "system-ui", "sans-serif"],
        sans: ["'Manrope Variable'", "system-ui", "sans-serif"],
        dyslexic: ["'Atkinson Hyperlegible'", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem",
      },
      boxShadow: {
        panel: "0 24px 60px -32px rgba(0, 0, 0, 0.9)",
        glow: "0 0 0 1px rgba(124, 156, 255, 0.22), 0 18px 50px -24px rgba(124, 156, 255, 0.45)",
      },
      maxWidth: {
        shell: "1160px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-7px)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.025)" },
        },
        blink: {
          "0%, 92%, 100%": { transform: "scaleY(1)" },
          "95%": { transform: "scaleY(0.08)" },
        },
        tail: {
          "0%, 100%": { transform: "rotate(-7deg)" },
          "50%": { transform: "rotate(13deg)" },
        },
        ear: {
          "0%, 88%, 100%": { transform: "rotate(0deg)" },
          "92%": { transform: "rotate(-6deg)" },
          "96%": { transform: "rotate(3deg)" },
        },
        pop: {
          "0%": { opacity: "0", transform: "scale(0.92) translateY(8px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.25", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        barGrow: {
          "0%": { width: "0%" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.55s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fadeIn 0.5s ease both",
        floaty: "floaty 6s ease-in-out infinite",
        breathe: "breathe 5s ease-in-out infinite",
        blink: "blink 6.2s ease-in-out infinite",
        tail: "tail 4s ease-in-out infinite",
        ear: "ear 5.4s ease-in-out infinite",
        pop: "pop 0.45s cubic-bezier(0.34,1.56,0.64,1) both",
        twinkle: "twinkle 3s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
        "bar-grow": "barGrow 1s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
