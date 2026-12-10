"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAccessibility } from "./accessibility-provider";
import { Pip, type PipMood } from "./mascot";

const TIPS: Record<string, { mood: PipMood; lines: string[] }> = {
  session: {
    mood: "listen",
    lines: [
      "Wrong answers are useful here. They show me the idea hiding underneath.",
      "You can tap read on any reply and I will say it out loud.",
      "If a question feels too big, tell me. We can make it smaller.",
      "You do not have to finish fast. One honest sentence is a real step.",
    ],
  },
  map: {
    mood: "curious",
    lines: [
      "Bright stars are ideas you know well. Red rings are tricky bits, not failures.",
      "Arrow keys move between stars. Press Enter to open one.",
      "Tap the biggest star first. It holds up the ideas around it.",
    ],
  },
  insights: {
    mood: "happy",
    lines: [
      "This is growth, not a report card. Look for the direction, not a grade.",
      "If you feel less sure than your work shows, that is a useful clue too.",
      "Your reflection words are yours. Only the patterns are shared with a teacher.",
    ],
  },
  teacher: {
    mood: "idle",
    lines: [
      "Ground Control shows shared patterns, never private conversations.",
      "Start with the class pattern at the top. One lesson can unblock several students.",
      "The student row opens a private summary for you, not a transcript.",
    ],
  },
  student: {
    mood: "wave",
    lines: [
      "Start with a check-in. Your plan changes when your day changes.",
      "Tricky stars are clues, not failures. Tap one when you are ready.",
      "Low energy days get shorter missions. That is the plan working.",
      "The Access button can make reading easier, bigger, or read aloud.",
    ],
  },
  default: {
    mood: "idle",
    lines: [
      "Every mind has its own orbit. Yours is allowed to look different.",
      "Small steps still move a star.",
      "I am here if you want a hint. No pressure.",
    ],
  },
};

export function PipCompanion() {
  const pathname = usePathname();
  const { settings } = useAccessibility();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const key = pathname.includes("/session/")
    ? "session"
    : pathname.startsWith("/teacher")
      ? "teacher"
      : pathname.startsWith("/student/map")
        ? "map"
        : pathname.startsWith("/student/insights")
          ? "insights"
          : pathname.startsWith("/student")
            ? "student"
            : "default";

  const tip = TIPS[key] ?? TIPS.default;
  const line = useMemo(() => tip.lines[index % tip.lines.length], [tip, index]);
  const still = settings.reduceMotion || settings.lowBandwidth;

  useEffect(() => {
    setOpen(false);
    setIndex(0);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setOpen(false), 14_000);
    return () => window.clearTimeout(timer);
  }, [open, index]);

  const bottom = key === "session" ? "bottom-[96px]" : "bottom-[86px] md:bottom-6";

  return (
    <div
      className={cn(
        "pointer-events-none fixed right-3 z-40 flex flex-col items-end gap-2 sm:right-5",
        bottom,
      )}
    >
      {open && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-auto max-w-[260px] animate-pip-pop rounded-3xl rounded-br-md border-2 border-ink/15 bg-panel-strong/95 px-4 py-3 shadow-panel backdrop-blur"
        >
          <div className="flex items-start gap-2">
            <span className="mt-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-teal">
              Pip&apos;s tip
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Pip's tip"
              className="ml-auto text-faint transition-colors hover:text-ink"
            >
              <X size={12} />
            </button>
          </div>
          <p className="mt-1.5 text-[12px] font-semibold leading-[1.6] text-ink/90">{line}</p>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setIndex((value) => value + 1);
          setOpen((value) => !value || true);
        }}
        aria-label="Pip, your learning buddy. Ask for a helpful tip."
        title="Ask Pip for a tip"
        className={cn(
          "pointer-events-auto relative rounded-full transition-transform hover:-translate-y-1 focus-visible:outline-offset-4",
          !still && "animate-bob",
        )}
      >
        <span className="absolute inset-x-3 bottom-1.5 h-3 rounded-full bg-[#04050c]/50 blur-md" aria-hidden="true" />
        <Pip size={78} mood={open ? tip.mood : "idle"} animated={!still} className="relative drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]" />
      </button>
    </div>
  );
}
