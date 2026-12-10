"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Sparkles, X } from "lucide-react";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { useAccessibility } from "./accessibility-provider";
import { Pip, type PipMood } from "./mascot";
import { cn } from "@/lib/utils";

const TOUR_KEY = "kepler.pip.tour.v2";

type TourStep = {
  target: string | null;
  mood: PipMood;
  eyebrow: string;
  title: string;
  body: string;
};

const STEPS: TourStep[] = [
  {
    target: null,
    mood: "wave",
    eyebrow: "Meet Pip",
    title: "Hi Maya, I'm Pip.",
    body: "I'm your sky fox. I'll show you how Kepler works, then we'll find one small thing to light up together. You can skip me any time.",
  },
  {
    target: "tour-checkin",
    mood: "listen",
    eyebrow: "Step 1 · Check in",
    title: "Start with your real day.",
    body: "Tell me your energy, how heavy today feels, and how many minutes you actually have. A low-energy day simply gets a shorter plan. No guilt, no streaks to break.",
  },
  {
    target: "tour-missions",
    mood: "happy",
    eyebrow: "Step 2 · Your missions",
    title: "Small steps, chosen for you.",
    body: "Kepler picks the ideas that will help most today. A repair mission fixes a tricky bit. A strengthen mission keeps something warm. Start anywhere — the first card is just a suggestion.",
  },
  {
    target: "tour-sky",
    mood: "curious",
    eyebrow: "Step 3 · Your sky",
    title: "Every star is an idea.",
    body: "Brighter stars are things you know well. This is your private map, not a scoreboard. Tap a star to visit it, or use the arrow keys and press Enter.",
  },
  {
    target: "tour-tricky",
    mood: "oops",
    eyebrow: "Step 4 · Tricky stars",
    title: "A tricky bit is a clue.",
    body: "Red stars show an idea that is pulling on the others. It does not mean you failed. It tells us exactly where one small repair will make the whole sky brighter.",
  },
  {
    target: "tour-rhythm",
    mood: "celebrate",
    eyebrow: "Step 5 · Your growth",
    title: "Look at the direction, not a grade.",
    body: "This shows your rhythm across the week and what changed. Your teacher sees class patterns, never your private words. Ready to try one mission?",
  },
];

export function PipTour() {
  const { settings } = useAccessibility();
  const pathname = usePathname();
  const isHome = pathname === "/student";
  const [open, setOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const cardRef = useFocusTrap<HTMLDivElement>(open);

  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;

  const finish = useCallback(() => {
    try {
      window.localStorage.setItem(TOUR_KEY, "done");
    } catch {
      // private mode: the tour simply shows again next time
    }
    setOpen(false);
    setStepIndex(0);
    setRect(null);
  }, []);

  const start = useCallback(() => {
    if (!isHome) {
      window.location.assign("/student?tour=1");
      return;
    }
    setStepIndex(0);
    setRect(null);
    setOpen(true);
  }, [isHome]);

  useEffect(() => {
    const onRequest = () => start();
    window.addEventListener("kepler:tour", onRequest);

    let timer: number | undefined;
    if (!isHome) {
      // The tour's spotlight targets live on the student home page.
      if (new URLSearchParams(window.location.search).get("tour") === "1") {
        window.location.replace("/student?tour=1");
      }
      return () => window.removeEventListener("kepler:tour", onRequest);
    }

    try {
      const params = new URLSearchParams(window.location.search);
      const done = window.localStorage.getItem(TOUR_KEY);
      const automated = Boolean(navigator.webdriver);
      const disabled = params.get("tour") === "0";
      const forced = params.get("tour") === "1";
      if (forced || (!done && !automated && !disabled)) {
        timer = window.setTimeout(start, forced ? 240 : 1100);
      }
    } catch {
      // ignore storage access issues
    }
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("kepler:tour", onRequest);
    };
  }, [isHome, start]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, finish]);

  useEffect(() => {
    if (!open) return;
    const target = step.target ? document.getElementById(step.target) : null;
    if (target) {
      target.scrollIntoView({
        behavior: settings.reduceMotion ? "auto" : "smooth",
        block: "center",
      });
    }
    let cancelled = false;
    const measure = () => {
      if (cancelled) return;
      const node = step.target ? document.getElementById(step.target) : null;
      setRect(node ? node.getBoundingClientRect() : null);
    };
    const first = window.setTimeout(measure, target ? 420 : 0);
    const second = window.setTimeout(measure, target ? 780 : 80);
    window.addEventListener("resize", measure);
    return () => {
      cancelled = true;
      window.clearTimeout(first);
      window.clearTimeout(second);
      window.removeEventListener("resize", measure);
    };
  }, [open, step, settings.reduceMotion]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90]" role="presentation">
      <div
        className={cn(
          "absolute inset-0",
          rect ? "bg-transparent" : "bg-[#04050c]/70 backdrop-blur-[2px]",
        )}
        aria-hidden="true"
      />

      {rect ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed rounded-[26px] border-2 border-sun/90 transition-all duration-500"
          style={{
            top: Math.max(8, rect.top - 10),
            left: Math.max(8, rect.left - 10),
            width: rect.width + 20,
            height: rect.height + 20,
            boxShadow:
              "0 0 0 9999px rgba(4,5,12,0.55), 0 0 34px rgba(255,209,102,0.35)",
          }}
        />
      ) : null}

      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-label="How Kepler works"
        tabIndex={-1}
        className="fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-[96] mx-auto max-h-[80vh] w-auto max-w-[520px] overflow-y-auto rounded-[30px] border-2 border-ink/15 bg-panel-strong/95 p-5 shadow-panel outline-none backdrop-blur-xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:mx-0 sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-sun/35 bg-sun/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-gold">
            <Sparkles size={11} />
            {step.eyebrow}
          </span>
          <button
            type="button"
            onClick={finish}
            aria-label="Close the tour"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink/10 bg-panel text-muted transition-colors hover:text-ink"
          >
            <X size={14} />
          </button>
        </div>

        <div className="mt-3 flex items-start gap-3.5">
          <div className="relative shrink-0">
            <span className="absolute inset-x-1 bottom-0 h-2.5 rounded-full bg-[#04050c]/50 blur-md" aria-hidden="true" />
            <Pip
              key={`${stepIndex}-${step.mood}`}
              size={82}
              mood={step.mood}
              animated={!settings.reduceMotion}
              className="relative animate-pip-pop"
            />
          </div>
          <div className="min-w-0">
            <h2 className="display text-[26px] leading-[1.02] text-ink sm:text-[30px]">{step.title}</h2>
            <p className="mt-2 text-[12.5px] font-semibold leading-[1.7] text-muted">{step.body}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 border-ink/[0.08] pt-4">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {STEPS.map((item, index) => (
              <span
                key={item.title}
                className={cn(
                  "h-2 rounded-full transition-all",
                  index === stepIndex ? "w-5 bg-sun" : "w-2 bg-ink/20",
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={() => setStepIndex((value) => Math.max(0, value - 1))}
                className="btn btn-quiet h-9 px-2 text-[12px]"
              >
                <ArrowLeft size={13} />
                Back
              </button>
            )}
            <button type="button" onClick={finish} className="btn btn-quiet h-9 px-2 text-[12px]">
              Skip
            </button>
            <button
              type="button"
              onClick={() => (isLast ? finish() : setStepIndex((value) => value + 1))}
              className="btn btn-primary h-10 px-4 text-[12.5px]"
            >
              {isLast ? (
                <>
                  Let&apos;s orbit
                  <Check size={14} />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          Step {stepIndex + 1} of {STEPS.length}: {step.title}
        </p>
      </div>
    </div>
  );
}
