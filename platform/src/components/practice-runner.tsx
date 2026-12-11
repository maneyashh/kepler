"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  Lightbulb,
  Loader2,
  RefreshCw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { Pip } from "./pip";
import { Meter } from "./meter";
import { useSettings } from "./settings-provider";
import { cn } from "@/lib/utils";

type PracticeItem = {
  id: string;
  type: string;
  difficulty: number;
  prompt: string;
  options: string[] | null;
  answer: string;
  answerIndex: number | null;
  solution: string;
  hints: string[];
  source: string | null;
  marks: number;
  topic: string;
  chapterTitle: string;
  boardStyle: boolean;
};

type StartResponse = {
  chapter: { id: string; title: string; no: number; blurb: string };
  recommended: number;
  available: number;
  pyqOnly: boolean;
  items: PracticeItem[];
};

type Logged = { solved: Set<string>; revealed: Set<string> };

export function PracticeRunner({
  chapterId,
  chapterTitle,
  count,
  pyqOnly = false,
}: {
  chapterId: string;
  chapterTitle: string;
  count?: number;
  pyqOnly?: boolean;
}) {
  const { settings, speak, stop, speaking } = useSettings();
  const [data, setData] = useState<StartResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  const [solved, setSolved] = useState(0);
  const [revealedCount, setRevealedCount] = useState(0);
  const [done, setDone] = useState(false);
  const logged = useRef<Logged>({ solved: new Set(), revealed: new Set() });

  const log = useCallback(
    (type: "practice_solved" | "practice_revealed", item: PracticeItem) => {
      if (type === "practice_solved") {
        if (logged.current.solved.has(item.id)) return;
        logged.current.solved.add(item.id);
      } else {
        if (logged.current.revealed.has(item.id)) return;
        logged.current.revealed.add(item.id);
      }
      void fetch("/api/study/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          chapterId,
          itemId: item.id,
          topic: item.topic,
        }),
      }).catch(() => undefined);
    },
    [chapterId],
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    setDone(false);
    setIndex(0);
    setRevealed(false);
    setHintsShown(0);
    setSolved(0);
    setRevealedCount(0);
    logged.current = { solved: new Set(), revealed: new Set() };
    try {
      const response = await fetch("/api/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chapterId, count, pyqOnly }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Could not build this set.");
      setData(payload);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not build this set.");
    } finally {
      setLoading(false);
    }
  }, [chapterId, count, pyqOnly]);

  useEffect(() => {
    void load();
  }, [load]);

  const current = data?.items[index] ?? null;

  useEffect(() => {
    if (!current || !settings.readAloud) return;
    speak(
      `${current.prompt}${current.options?.length ? `. Options: ${current.options.join(", ")}.` : ""}`,
    );
    return () => stop();
  }, [current?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  function next() {
    if (!data) return;
    stop();
    if (index + 1 >= data.items.length) {
      setDone(true);
      return;
    }
    setIndex((value) => value + 1);
    setRevealed(false);
    setHintsShown(0);
  }

  function reveal() {
    if (!current || revealed) return;
    setRevealed(true);
    setRevealedCount((value) => value + 1);
    log("practice_revealed", current);
  }

  function claimSolved() {
    if (!current) return;
    setSolved((value) => value + 1);
    log("practice_solved", current);
    next();
  }

  if (loading) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center py-24 text-center">
        <Pip size={104} mood="think" />
        <p className="mt-4 flex items-center gap-2 text-sm text-mute">
          <Loader2 size={15} className="animate-spin" /> Choosing questions across{" "}
          {chapterTitle}…
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="panel mx-auto max-w-lg p-8 text-center">
        <Pip size={80} mood="oops" />
        <h1 className="mt-3 font-display text-xl font-bold">That set did not load.</h1>
        <p className="mt-1 text-sm text-mute">{error}</p>
        <div className="mt-5 flex justify-center gap-2">
          <button type="button" onClick={() => void load()} className="btn-primary">
            <RefreshCw size={15} /> Try again
          </button>
          <Link href="/app/practice" className="btn-ghost">
            Back to practice
          </Link>
        </div>
      </div>
    );
  }

  if (done) {
    const total = data?.items.length ?? 0;
    return (
      <div className="mx-auto max-w-2xl">
        <div className="panel p-7 text-center sm:p-10">
          <div className="flex justify-center">
            <Pip size={110} mood="celebrate" animated={!settings.reduceMotion} />
          </div>
          <p className="mt-2 eyebrow">Practice set complete</p>
          <h1 className="mt-2 font-display text-3xl font-bold">{chapterTitle}</h1>
          <p className="mt-2 text-sm text-mute">
            You worked through {total} questions. Solved on your own: {solved}. Solutions
            revealed: {revealedCount}.
          </p>
          <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3">
            <div className="panel-soft p-4">
              <p className="font-display text-2xl font-bold text-ink">{total}</p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Questions</p>
            </div>
            <div className="panel-soft p-4">
              <p className="font-display text-2xl font-bold text-mint">{solved}</p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Solved</p>
            </div>
            <div className="panel-soft p-4">
              <p className="font-display text-2xl font-bold text-amber">{revealedCount}</p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Revealed</p>
            </div>
          </div>
          <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-faint">
            Practice is self-paced, so these numbers are what you reported. The concept check in
            the notes is auto-marked, and that is what feeds your mastery.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
            <button type="button" onClick={() => void load()} className="btn-primary">
              <RefreshCw size={15} /> Practise another set
            </button>
            <Link href={`/app/chapters/${chapterId}/notes`} className="btn-ghost">
              <BookOpen size={15} /> Read the notes
            </Link>
            <Link href="/app/progress" className="btn-quiet">
              See progress
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!data || !current) return null;
  const progress = data.items.length ? index / data.items.length : 0;
  const label = current.boardStyle ? "Board-style" : "Verified bank";

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex items-center justify-between gap-4">
        <Link href="/app/practice" className="btn-quiet text-sm">
          <ArrowLeft size={15} /> Exit
        </Link>
        <div className="flex flex-1 items-center gap-3">
          <Meter value={progress} />
          <span className="shrink-0 text-xs font-semibold text-faint">
            {index + 1} / {data.items.length}
          </span>
        </div>
      </div>

      <div className="panel p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip">{current.topic}</span>
            <span className={cn(current.boardStyle ? "chip-accent" : "chip")}>{label}</span>
            <span className="chip">{current.marks} mark{current.marks === 1 ? "" : "s"}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.14em] text-faint">
              Level {current.difficulty}/5
            </span>
            <button
              type="button"
              onClick={() => {
                if (speaking) {
                  stop();
                  return;
                }
                speak(
                  `${current.prompt}${current.options?.length ? `. Options: ${current.options.join(", ")}.` : ""}`,
                );
              }}
              className="btn-quiet h-9 w-9 rounded-full p-0"
              aria-label={speaking ? "Stop reading" : "Read the question aloud"}
            >
              <Volume2 size={16} className={cn(speaking && "text-mint")} />
            </button>
          </div>
        </div>

        <h1 className="mt-5 font-display text-2xl font-bold leading-snug sm:text-[1.7rem]">
          {current.prompt}
        </h1>

        {current.options && current.options.length > 0 && (
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {current.options.map((option, optionIndex) => {
              const isCorrect = revealed && current.answerIndex === optionIndex;
              return (
                <div
                  key={`${option}-${optionIndex}`}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border px-4 py-3.5 font-display text-base",
                    isCorrect
                      ? "border-mint/60 bg-mint/10 text-ink"
                      : "border-line bg-deep/60 text-mute",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                      isCorrect
                        ? "border-mint/60 bg-mint/15 text-mint"
                        : "border-line bg-panel text-mute",
                    )}
                  >
                    {isCorrect ? <Check size={14} /> : String.fromCharCode(65 + optionIndex)}
                  </span>
                  {option}
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-6 rounded-xl border border-line/70 bg-deep/40 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setHintsShown((value) => Math.min(current.hints.length, value + 1))}
              disabled={hintsShown >= current.hints.length}
              className="btn-quiet px-0 py-0 text-sm text-amber disabled:opacity-50"
            >
              <Lightbulb size={15} /> Hint ({hintsShown}/{current.hints.length})
            </button>
            <span className="text-[11px] uppercase tracking-[0.12em] text-faint">
              Reveal only after a real attempt
            </span>
          </div>
          {hintsShown > 0 && (
            <ul className="mt-3 space-y-2">
              {current.hints.slice(0, hintsShown).map((hint, hintIndex) => (
                <li key={hint} className="animate-fade-up text-sm leading-relaxed text-mute">
                  <span className="mr-2 text-amber">{hintIndex + 1}.</span>
                  {hint}
                </li>
              ))}
            </ul>
          )}
        </div>

        {revealed && (
          <div className="mt-5 animate-fade-up rounded-xl border border-mint/30 bg-mint/6 p-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-mint">Answer</p>
            <p className="mt-1 font-display text-xl text-ink">{current.answer || "See solution"}</p>
            <p className="mt-3 text-sm leading-relaxed text-mute">{current.solution}</p>
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          {!revealed ? (
            <>
              <button type="button" onClick={claimSolved} className="btn-primary flex-1 py-3">
                <Check size={16} /> I solved it — next
              </button>
              <button type="button" onClick={reveal} className="btn-ghost flex-1 py-3">
                <Eye size={16} /> Show solution
              </button>
            </>
          ) : (
            <button type="button" onClick={next} className="btn-primary flex-1 py-3">
              {index + 1 < data.items.length ? "Next question" : "Finish set"}{" "}
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-faint">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles size={13} /> {data.available} verified questions in this chapter
        </span>
        <span className="inline-flex items-center gap-1.5">
          <X size={13} /> No timer, no penalty — understanding is the point
        </span>
      </div>
    </div>
  );
}
