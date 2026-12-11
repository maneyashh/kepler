"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Sparkles, Volume2, X } from "lucide-react";
import { Pip } from "./pip";
import { useSettings } from "./settings-provider";
import { cn } from "@/lib/utils";

type Tip = {
  mood: "calm" | "happy" | "think" | "curious" | "celebrate" | "wave" | "listen";
  title: string;
  body: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
};

function tipFor(pathname: string): Tip {
  const chapterMatch = pathname.match(/\/app\/chapters\/([^/]+)/);
  const chapterId = chapterMatch?.[1];
  if (pathname.includes("/practice/paper/")) {
    return {
      mood: "think",
      title: "Reading time is not writing time",
      body: "Use the 15 minutes to read every question and plan your sections. The writing fields unlock automatically. At the 3-hour mark the paper is collected.",
      primary: { href: "/app/practice/paper", label: "Paper guide" },
      secondary: { href: "/app/progress", label: "Check readiness" },
    };
  }
  if (pathname.includes("/practice/run")) {
    return {
      mood: "curious",
      title: "Try first. Reveal second.",
      body: "Write your attempt on paper, then either claim it or reveal the worked solution. The solution is a teacher, not a score. The auto-marked concept check is what changes mastery.",
      primary: { href: "/app/chapters", label: "Pick a concept check" },
      secondary: { href: "/app/progress", label: "See what changed" },
    };
  }
  if (pathname.includes("/practice/paper")) {
    return {
      mood: "listen",
      title: "Sit it like the real thing",
      body: "One paper, one sitting. Keep rough work on paper, watch the section marks, and leave the last ten minutes for checking. Section A is auto-marked afterwards.",
      primary: { href: "/app/practice/paper", label: "Choose a paper" },
      secondary: { href: "/app/practice", label: "Chapter practice" },
    };
  }
  if (pathname.includes("/practice")) {
    return {
      mood: "happy",
      title: "One chapter. Fresh questions.",
      body: "Practice sets are drawn fresh each time: curated board-style questions first, then the verified bank. Heavy chapters get longer sets.",
      primary: { href: "/app/practice", label: "Start a set" },
      secondary: { href: "/app/progress", label: "Find a weak chapter" },
    };
  }
  if (pathname.includes("/notes")) {
    return {
      mood: "calm",
      title: "Formula sheet → concept check",
      body: "Read the explanation, copy the formula sheet into your own words, then take the auto-marked check at the bottom. Reading alone does not move mastery.",
      primary: { href: "#formulas", label: "Jump to formulas" },
      secondary: { href: "#concept-check", label: "Take the check" },
    };
  }
  if (pathname.includes("/map")) {
    return {
      mood: "curious",
      title: "Walk the branches",
      body: "Cover a branch, say its leaves aloud, then uncover it. When every branch feels obvious, take the concept check and a fresh practice set.",
      primary: {
        href: chapterId ? `/app/chapters/${chapterId}/notes#concept-check` : "/app/chapters",
        label: "Take the concept check",
      },
      secondary: { href: "/app/chapters", label: "All chapters" },
    };
  }
  if (pathname.includes("/chapters")) {
    return {
      mood: "happy",
      title: "The chapter loop",
      body: "Notes → mind map → formula sheet → concept check. Then practice the chapter. That loop is more useful than re-reading the same page five times.",
      primary: { href: "/app/chapters", label: "Choose a chapter" },
      secondary: { href: "/app/practice", label: "Go to practice" },
    };
  }
  if (pathname.includes("/progress")) {
    return {
      mood: "think",
      title: "Accuracy is the honest signal",
      body: "Readiness mixes coverage, auto-marked accuracy, practice volume and consistency. Revealing a solution never raises it. Look for the chapter where accuracy is low but practice is high.",
      primary: { href: "/app/practice", label: "Repair a weak chapter" },
      secondary: { href: "/app/chapters", label: "Read the notes" },
    };
  }
  return {
    mood: "wave",
    title: "Pick one useful thing",
    body: "You do not need a perfect plan. Read one idea, practise its chapter, then let the concept check tell you the truth. That is a complete study session.",
    primary: { href: "/app/chapters", label: "Choose a chapter" },
    secondary: { href: "/app/practice", label: "Jump into practice" },
  };
}

export function PipDock() {
  const pathname = usePathname() || "/app";
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { settings, speak, stop, speaking } = useSettings();
  const tip = tipFor(pathname);

  useEffect(() => {
    try {
      setHidden(window.localStorage.getItem("kepler.pip.hidden") === new Date().toDateString());
    } catch {
      setHidden(false);
    }
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function dismiss() {
    setOpen(false);
    setHidden(true);
    try {
      window.localStorage.setItem("kepler.pip.hidden", new Date().toDateString());
    } catch {
      // ignore
    }
  }

  if (hidden) return null;

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-2 md:bottom-6">
      {open && (
        <section
          className="w-[min(340px,calc(100vw-2rem))] animate-pop panel p-4 shadow-glow"
          aria-label="Pip study companion"
        >
          <div className="flex items-start gap-3">
            <Pip size={54} mood={tip.mood} animated={!settings.reduceMotion} />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="eyebrow">Pip · study companion</p>
                  <h2 className="mt-1 font-display text-base font-bold leading-snug">
                    {tip.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn-quiet h-8 w-8 shrink-0 rounded-full p-0"
                  aria-label="Close Pip"
                >
                  <X size={15} />
                </button>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-mute">{tip.body}</p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {tip.primary.href.startsWith("#") ? (
              <a href={tip.primary.href} onClick={() => setOpen(false)} className="btn-primary flex-1 text-sm">
                {tip.primary.label} <ArrowRight size={14} />
              </a>
            ) : (
              <Link href={tip.primary.href} className="btn-primary flex-1 text-sm">
                {tip.primary.label} <ArrowRight size={14} />
              </Link>
            )}
            {tip.secondary && (
              <Link href={tip.secondary.href} className="btn-ghost text-sm">
                {tip.secondary.label}
              </Link>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-line/60 pt-3">
            <button
              type="button"
              onClick={() => {
                if (speaking) {
                  stop();
                  return;
                }
                speak(`${tip.title}. ${tip.body}`);
              }}
              className={cn(
                "btn-quiet px-0 py-0 text-xs",
                speaking ? "text-mint" : "text-faint",
              )}
            >
              <Volume2 size={14} /> {speaking ? "Stop" : "Read this aloud"}
            </button>
            <div className="flex items-center gap-2">
              <Link href="/app/chapters" className="text-[11px] font-semibold text-accent-soft">
                <BookOpen size={12} className="mr-1 inline" /> Chapters
              </Link>
              <button
                type="button"
                onClick={dismiss}
                className="text-[11px] font-semibold text-faint hover:text-mute"
              >
                Hide for today
              </button>
            </div>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Close Pip study companion" : "Open Pip study companion"}
        className="group flex h-14 w-14 items-center justify-center rounded-full border border-accent/35 bg-panel/95 shadow-glow backdrop-blur transition hover:scale-105 hover:border-accent/70"
      >
        <span className="relative">
          <Pip size={42} mood={open ? "happy" : "wave"} animated={!settings.reduceMotion} />
          <span className="absolute -right-1 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-sun text-[8px] font-bold text-black">
            <Sparkles size={8} />
          </span>
        </span>
      </button>
    </div>
  );
}
