"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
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

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  difficulty: number;
  topic: string;
  solution: string;
  source: string | null;
};

type Feedback = {
  correct: boolean;
  expected: string;
  solution: string;
  coach: string;
  answerIndex: number | null;
};

export function ConceptQuiz({
  chapterId,
  chapterTitle,
  questions,
  heading = "Quick concept check",
  intro = "Five quick multiple-choice questions. Answers are marked by the maths engine and feed your mastery — no self-reporting here.",
}: {
  chapterId: string;
  chapterTitle: string;
  questions: QuizQuestion[];
  heading?: string;
  intro?: string;
}) {
  const { settings, speak, stop, speaking } = useSettings();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [checking, setChecking] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const startedAt = useRef(Date.now());

  const current = questions[index] ?? null;

  useEffect(() => {
    if (!current || !settings.readAloud) return;
    speak(`${current.prompt}. Options: ${current.options.join(", ")}.`);
    return () => stop();
  }, [current?.id, round]); // eslint-disable-line react-hooks/exhaustive-deps

  async function choose(optionIndex: number) {
    if (!current || selected !== null || checking) return;
    setSelected(optionIndex);
    setChecking(true);
    setError(null);
    try {
      const response = await fetch("/api/quiz/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId: current.id,
          answerIndex: optionIndex,
          ms: Date.now() - startedAt.current,
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Could not check that.");
      setFeedback(payload);
      if (payload.correct) setCorrectCount((value) => value + 1);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not check that.");
      setSelected(null);
    } finally {
      setChecking(false);
    }
  }

  function next() {
    stop();
    if (index + 1 >= questions.length) {
      setDone(true);
      const score = correctCount;
      void fetch("/api/study/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "quiz_submitted",
          chapterId,
          title: `${chapterTitle} concept check`,
          score,
          total: questions.length,
        }),
      }).catch(() => undefined);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
    setFeedback(null);
    setError(null);
    startedAt.current = Date.now();
  }

  function retake() {
    setRound((value) => value + 1);
    setIndex(0);
    setSelected(null);
    setFeedback(null);
    setError(null);
    setCorrectCount(0);
    setDone(false);
    startedAt.current = Date.now();
  }

  if (!questions.length) {
    return (
      <div className="panel p-6 text-sm text-mute">
        The concept check for this chapter is being written. Use chapter practice for now.
      </div>
    );
  }

  if (done) {
    const score = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="panel p-6 text-center sm:p-8">
        <div className="flex justify-center">
          <Pip size={86} mood={score >= 70 ? "celebrate" : "listen"} animated={!settings.reduceMotion} />
        </div>
        <p className="mt-2 eyebrow">Concept check complete</p>
        <h3 className="mt-2 font-display text-2xl font-bold">
          {correctCount} of {questions.length} correct
        </h3>
        <p className="mt-2 text-sm text-mute">
          {score >= 80
            ? "Strong. Move on to chapter practice and a full paper."
            : score >= 50
              ? "Solid start. Re-read the formula sheet, then run the check again."
              : "The ideas are not secure yet. Read the notes and worked examples, then retry."}
        </p>
        <div className="mx-auto mt-5 grid max-w-xs grid-cols-2 gap-3">
          <div className="panel-soft p-4">
            <p className="font-display text-2xl font-bold text-mint">{score}%</p>
            <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Score</p>
          </div>
          <div className="panel-soft p-4">
            <p className="font-display text-2xl font-bold text-ink">{questions.length}</p>
            <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Questions</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <button type="button" onClick={retake} className="btn-ghost">
            <RefreshCw size={15} /> Try again
          </button>
          <Link href={`/app/practice/run?chapter=${chapterId}`} className="btn-primary">
            Practise this chapter <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    );
  }

  if (!current) return null;
  const progress = questions.length ? index / questions.length : 0;

  return (
    <div className="panel overflow-hidden">
      <div className="border-b border-line/70 bg-deep/40 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="eyebrow">Auto-marked</p>
            <h3 className="mt-1 font-display text-lg font-bold">{heading}</h3>
          </div>
          <span className="chip">
            {index + 1} / {questions.length}
          </span>
        </div>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-mute">{intro}</p>
        <Meter value={progress} className="mt-3" />
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="chip">{current.topic}</span>
            <span className="chip">Level {current.difficulty}/5</span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (speaking) {
                stop();
                return;
              }
              speak(`${current.prompt}. Options: ${current.options.join(", ")}.`);
            }}
            className="btn-quiet h-9 w-9 rounded-full p-0"
            aria-label={speaking ? "Stop reading" : "Read the question aloud"}
          >
            <Volume2 size={16} className={cn(speaking && "text-mint")} />
          </button>
        </div>

        <h4 className="mt-4 font-display text-xl font-bold leading-snug">{current.prompt}</h4>

        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {current.options.map((option, optionIndex) => {
            const isSelected = selected === optionIndex;
            const isCorrect = feedback ? feedback.answerIndex === optionIndex : false;
            const isWrong = Boolean(feedback && isSelected && !feedback.correct);
            return (
              <button
                key={`${option}-${optionIndex}`}
                type="button"
                onClick={() => void choose(optionIndex)}
                disabled={selected !== null || checking}
                className={cn(
                  "group flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left font-display text-base transition",
                  isCorrect
                    ? "border-mint/60 bg-mint/10 text-ink"
                    : isWrong
                      ? "border-rose/60 bg-rose/10 text-ink"
                      : "border-line bg-deep/60 text-mute hover:border-accent/50 hover:bg-raise",
                  selected !== null && !isSelected && !isCorrect && "opacity-70",
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                    isCorrect
                      ? "border-mint/60 bg-mint/15 text-mint"
                      : isWrong
                        ? "border-rose/60 bg-rose/15 text-rose"
                        : "border-line bg-panel text-mute",
                  )}
                >
                  {isCorrect ? (
                    <Check size={14} />
                  ) : isWrong ? (
                    <X size={14} />
                  ) : (
                    String.fromCharCode(65 + optionIndex)
                  )}
                </span>
                {option}
              </button>
            );
          })}
        </div>

        {checking && (
          <p className="mt-4 flex items-center gap-2 text-sm text-mute">
            <Loader2 size={15} className="animate-spin" /> Checking your answer…
          </p>
        )}

        {error && (
          <p role="alert" className="mt-3 text-sm text-rose">
            {error}
          </p>
        )}

        {feedback && (
          <div
            className={cn(
              "mt-5 animate-fade-up rounded-xl border p-4",
              feedback.correct ? "border-mint/40 bg-mint/8" : "border-amber/40 bg-amber/8",
            )}
          >
            <p
              className={cn(
                "flex items-center gap-2 font-display font-bold",
                feedback.correct ? "text-mint" : "text-amber",
              )}
            >
              {feedback.correct ? <Check size={17} /> : <Lightbulb size={17} />}
              {feedback.correct ? "Correct" : "Not quite"}
            </p>
            <p className="mt-1 text-sm text-mute">{feedback.coach}</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-faint">
              Answer
            </p>
            <p className="mt-1 font-display text-lg text-ink">{feedback.expected}</p>
            <p className="mt-2 text-sm leading-relaxed text-mute">{feedback.solution}</p>
            <button type="button" onClick={next} className="btn-primary mt-4 w-full py-3">
              {index + 1 < questions.length ? "Next question" : "See result"}{" "}
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
