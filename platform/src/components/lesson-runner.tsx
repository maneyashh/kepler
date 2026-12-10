"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Lightbulb,
  Loader2,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { Pip } from "./pip";
import { Meter } from "./meter";
import { useSettings } from "./settings-provider";
import { cn, formatDate } from "@/lib/utils";

type RunItem = {
  id: string;
  type: "mcq" | "numeric" | "expression" | "multi" | "text";
  difficulty: number;
  label: string | null;
  prompt: string;
  options: string[] | null;
  hints: string[];
  conceptId: string;
  conceptTitle: string;
};

type PublicConcept = {
  id: string;
  title: string;
  outcome: string;
  why: string;
  code: string;
  chapterTitle: string;
  chapterNo: number;
  minutes: number;
  worked: { problem: string; steps: string[]; answer: string };
  misconceptions: { code: string; desc: string; repair: string }[];
  itemCount: number;
};

type StartResponse = {
  runId: string;
  kind: string;
  concept: PublicConcept | null;
  items: RunItem[];
};

type Feedback = {
  correct: boolean;
  expected: string;
  solution: string;
  misconception: string | null;
  coach: string;
  estimateAfter: number;
  nextReview: string;
};

type Phase = "intro" | "loading" | "question" | "feedback" | "done" | "error";

export function LessonRunner({
  kind,
  concept,
  chapterId,
  initialEstimate,
  autoStart = false,
  variant = "guide",
}: {
  kind: "learn" | "review" | "diagnose";
  concept?: PublicConcept | null;
  chapterId?: string;
  initialEstimate?: number;
  autoStart?: boolean;
  variant?: "guide" | "orbit";
}) {
  const { settings, speak, stop, speaking } = useSettings();
  const [phase, setPhase] = useState<Phase>(
    autoStart || !concept ? "loading" : "intro",
  );
  const [data, setData] = useState<StartResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [hintsShown, setHintsShown] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [unaided, setUnaided] = useState(0);
  const [seen, setSeen] = useState<{ id: string; title: string; correct: boolean }[]>([]);
  const [revealedSteps, setRevealedSteps] = useState(1);
  const [finalEstimate, setFinalEstimate] = useState<number | null>(null);
  const [nextReview, setNextReview] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const startedRef = useRef(false);
  const baselineRef = useRef<number | null>(initialEstimate ?? null);
  const questionStart = useRef<number>(Date.now());
  const spokenRef = useRef<string | null>(null);

  const begin = useCallback(async () => {
    setPhase("loading");
    setError(null);
    try {
      const response = await fetch("/api/run/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, conceptId: concept?.id, chapterId }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Could not start.");
      setData(payload);
      setIndex(0);
      setAnswer("");
      setHintsShown(0);
      setFeedback(null);
      setResults([]);
      setUnaided(0);
      setSeen([]);
      questionStart.current = Date.now();
      setPhase("question");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not start.");
      setPhase("error");
    }
  }, [kind, concept?.id, chapterId]);

  useEffect(() => {
    if (!autoStart && concept) return;
    if (startedRef.current) return;
    startedRef.current = true;
    void begin();
  }, [autoStart, concept, begin]);

  const current = data?.items[index] ?? null;

  useEffect(() => {
    if (phase !== "question" || !current) return;
    if (!settings.readAloud) return;
    const key = `${data?.runId}-${current.id}`;
    if (spokenRef.current === key) return;
    spokenRef.current = key;
    const options = current.options?.length
      ? `. Options: ${current.options.join(", ")}.`
      : "";
    speak(`${current.prompt}${options}`);
  }, [phase, current, settings.readAloud, speak, data?.runId]);

  async function submitAnswer(value?: string) {
    const finalAnswer = (value ?? answer).trim();
    if (!finalAnswer || !data || !current || submitting) return;
    setSubmitting(true);
    setError(null);
    stop();
    try {
      const response = await fetch("/api/run/answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          runId: data.runId,
          itemId: current.id,
          answer: finalAnswer,
          hints: hintsShown,
          ms: Date.now() - questionStart.current,
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Could not check that.");
      if (baselineRef.current === null) baselineRef.current = payload.estimateBefore;
      setFeedback(payload);
      setResults((currentResults) => [...currentResults, payload.correct]);
      setSeen((rows) => [
        ...rows,
        { id: current.conceptId, title: current.conceptTitle, correct: payload.correct },
      ]);
      if (payload.correct && hintsShown === 0) setUnaided((value) => value + 1);
      setFinalEstimate(payload.estimateAfter);
      setNextReview(payload.nextReview);
      setPhase("feedback");
      if (settings.readAloud) {
        speak(payload.correct ? "Correct. " + payload.coach : "Not yet. " + payload.solution);
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not check that.");
    } finally {
      setSubmitting(false);
    }
  }

  async function next() {
    if (!data) return;
    if (index + 1 < data.items.length) {
      setIndex((value) => value + 1);
      setAnswer("");
      setHintsShown(0);
      setFeedback(null);
      questionStart.current = Date.now();
      setPhase("question");
      return;
    }
    setPhase("done");
    void fetch("/api/run/finish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ runId: data.runId }),
    }).catch(() => undefined);
  }

  const total = data?.items.length ?? 0;
  const answered = results.length;
  const correctCount = results.filter(Boolean).length;

  if (phase === "loading") {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center py-24 text-center">
        <Pip size={110} mood="think" variant={variant} />
        <p className="mt-4 flex items-center gap-2 text-sm text-mute">
          <Loader2 size={15} className="animate-spin" /> Building this session from your evidence…
        </p>
      </div>
    );
  }

  if (phase === "error") {
    return (
      <div className="panel mx-auto max-w-lg p-8 text-center">
        <Pip size={84} mood="oops" variant={variant} />
        <h1 className="mt-3 font-display text-xl font-bold">That did not load.</h1>
        <p className="mt-1 text-sm text-mute">{error}</p>
        <div className="mt-5 flex justify-center gap-2">
          <button type="button" onClick={() => void begin()} className="btn-primary">
            <RotateCcw size={15} /> Try again
          </button>
          <Link href="/app" className="btn-ghost">
            Back to today
          </Link>
        </div>
      </div>
    );
  }

  if (phase === "intro" && concept) {
    const allSteps = concept.worked.steps;
    return (
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 flex items-center justify-between">
          <Link href="/app" className="btn-quiet text-sm">
            <ArrowLeft size={15} /> Today
          </Link>
          <span className="chip">{concept.chapterTitle}</span>
        </div>

        <div className="panel p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Concept {concept.code}</p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {concept.title}
              </h1>
            </div>
            <Pip size={76} mood="listen" variant={variant} animated={!settings.reduceMotion} />
          </div>

          <div className="mt-5 rounded-xl border border-accent/25 bg-accent/8 p-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-soft">
              By the end you can
            </p>
            <p className="mt-1 text-base text-ink">{concept.outcome}</p>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-mute">{concept.why}</p>

          <div className="mt-7">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">I&apos;ll solve one first</h2>
              <span className="chip">
                {revealedSteps} / {allSteps.length} steps
              </span>
            </div>
            <div className="panel-soft mt-3 p-5">
              <p className="font-display text-base text-ink">{concept.worked.problem}</p>
              <ol className="mt-4 space-y-3">
                {allSteps.slice(0, revealedSteps).map((step, stepIndex) => (
                  <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-mute">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[10px] font-bold text-accent-soft">
                      {stepIndex + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              {revealedSteps < allSteps.length ? (
                <button
                  type="button"
                  onClick={() => setRevealedSteps((value) => Math.min(allSteps.length, value + 1))}
                  className="btn-ghost mt-4 text-xs"
                >
                  Show next step <ArrowRight size={14} />
                </button>
              ) : (
                <p className="mt-4 rounded-lg border border-mint/30 bg-mint/8 px-3 py-2 text-sm text-mint">
                  Answer: {concept.worked.answer}
                </p>
              )}
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-faint">
              {concept.itemCount} questions · hints available · no timer
            </p>
            <button type="button" onClick={() => void begin()} className="btn-primary px-6 py-3">
              Start practice <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "done") {
    const score = total ? Math.round((correctCount / total) * 100) : 0;
    const baseline = baselineRef.current;
    const delta =
      finalEstimate !== null && baseline !== null ? Math.round((finalEstimate - baseline) * 100) : null;
    const isDiagnostic = kind === "diagnose";
    const weakConcepts = [
      ...new Map(
        seen.filter((row) => !row.correct).map((row) => [row.id, row]),
      ).values(),
    ];
    return (
      <div className="mx-auto max-w-2xl">
        <div className="panel p-7 text-center sm:p-10">
          <div className="flex justify-center">
            <Pip size={110} mood="celebrate" variant={variant} animated={!settings.reduceMotion} />
          </div>
          <p className="mt-2 eyebrow">{isDiagnostic ? "Gap check complete" : "Session complete"}</p>
          <h1 className="mt-2 font-display text-3xl font-bold">
            {correctCount} of {total} correct
          </h1>
          <p className="mt-2 text-sm text-mute">
            {isDiagnostic
              ? "One question per concept, chosen to expose gaps fast. Weak spots are now ranked in your plan."
              : concept
                ? "Hints reduce the credit, because independence is the point."
                : "Retrieval done. That is how the idea stays available."}
          </p>

          <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3">
            <div className="panel-soft p-4">
              <p className="font-display text-2xl font-bold text-mint">{score}%</p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Accuracy</p>
            </div>
            <div className="panel-soft p-4">
              <p className="font-display text-2xl font-bold text-ink">{total}</p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Questions</p>
            </div>
            <div className="panel-soft p-4">
              <p
                className={cn(
                  "font-display text-2xl font-bold",
                  delta === null ? "text-ink" : delta >= 0 ? "text-mint" : "text-amber",
                )}
              >
                {delta === null ? "—" : `${delta >= 0 ? "+" : ""}${delta}`}
              </p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Mastery pts</p>
            </div>
          </div>

          <p className="mt-4 text-xs text-faint">
            {unaided} answered with no hints · {answered - unaided} used a hint or missed
          </p>

          {isDiagnostic && (
            <div className="mt-5 rounded-xl border border-amber/30 bg-amber/8 p-4 text-left">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber">
                {weakConcepts.length ? "Repair these first" : "No clear gaps in this sample"}
              </p>
              {weakConcepts.length ? (
                <ul className="mt-2 space-y-1.5">
                  {weakConcepts.slice(0, 5).map((row) => (
                    <li key={row.id}>
                      <Link
                        href={`/app/learn/${row.id}`}
                        className="group flex items-center justify-between gap-3 text-sm text-ink"
                      >
                        <span className="truncate group-hover:text-accent-soft">{row.title}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-amber">
                          Rebuild <ArrowRight size={13} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-sm text-mute">
                  Every sampled concept held up. Learn a new one, or run a different chapter check.
                </p>
              )}
            </div>
          )}

          {nextReview && (
            <p className="mt-5 text-sm text-mute">
              Next re-check: <span className="font-semibold text-ink">{formatDate(nextReview)}</span>{" "}
              — sooner if it was shaky, later if it was clean.
            </p>
          )}

          <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
            <Link href="/app" className="btn-primary">
              Back to today <ArrowRight size={15} />
            </Link>
            <Link href="/app/progress" className="btn-ghost">
              See what changed
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!current || !data) return null;

  const progress = total ? answered / total : 0;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-5 flex items-center justify-between gap-4">
        <Link href="/app" className="btn-quiet text-sm">
          <ArrowLeft size={15} /> Exit
        </Link>
        <div className="flex flex-1 items-center gap-3">
          <Meter value={progress} />
          <span className="shrink-0 text-xs font-semibold text-faint">
            {answered} / {total}
          </span>
        </div>
      </div>

      <div className="panel p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="chip">{current.conceptTitle}</span>
            {current.label && <span className="chip-accent">{current.label}</span>}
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
                const options = current.options?.length
                  ? `. Options: ${current.options.join(", ")}.`
                  : "";
                speak(`${current.prompt}${options}`);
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

        {phase === "question" && (
          <>
            {current.type === "mcq" && current.options ? (
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {current.options.map((option, optionIndex) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setAnswer(String(optionIndex));
                      void submitAnswer(String(optionIndex));
                    }}
                    disabled={submitting}
                    className="group flex items-center gap-3 rounded-xl border border-line bg-deep/60 px-4 py-3.5 text-left font-display text-base transition hover:border-accent/50 hover:bg-raise disabled:opacity-60"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-panel text-xs font-bold text-mute group-hover:border-accent/50 group-hover:text-accent-soft">
                      {String.fromCharCode(65 + optionIndex)}
                    </span>
                    {option}
                  </button>
                ))}
              </div>
            ) : (
              <div className="mt-6">
                <label htmlFor="answer" className="field-label">
                  Your answer
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="answer"
                    className="field font-display text-lg"
                    value={answer}
                    autoFocus
                    autoComplete="off"
                    inputMode={current.type === "numeric" ? "decimal" : "text"}
                    placeholder={
                      current.type === "multi"
                        ? "e.g. 12, 8"
                        : current.type === "expression"
                          ? "e.g. 3x+2 or (x-2)(x-3)"
                          : "Type your answer"
                    }
                    onChange={(event) => setAnswer(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        void submitAnswer();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => void submitAnswer()}
                    disabled={!answer.trim() || submitting}
                    className="btn-primary shrink-0 px-6"
                  >
                    {submitting ? <Loader2 size={16} className="animate-spin" /> : null}
                    Check <ArrowRight size={15} />
                  </button>
                </div>
                <p className="mt-2 text-xs text-faint">
                  Type maths normally: <span className="text-mute">3/4</span>,{" "}
                  <span className="text-mute">x^2</span>, <span className="text-mute">sqrt(2)</span>,{" "}
                  <span className="text-mute">(x-2)(x-3)</span>. Equivalent forms both count.
                </p>
              </div>
            )}

            <div className="mt-6 rounded-xl border border-line/70 bg-deep/40 p-4">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setHintsShown((value) => Math.min(current.hints.length, value + 1))}
                  disabled={hintsShown >= current.hints.length}
                  className="btn-quiet px-0 py-0 text-sm text-amber disabled:opacity-50"
                >
                  <Lightbulb size={15} /> Need a hint ({hintsShown}/{current.hints.length})
                </button>
                <span className="text-[11px] uppercase tracking-[0.12em] text-faint">
                  Hints lower the credit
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

            {error && (
              <p role="alert" className="mt-3 text-sm text-rose">
                {error}
              </p>
            )}
          </>
        )}

        {phase === "feedback" && feedback && (
          <div className="mt-6 animate-fade-up">
            <div
              className={cn(
                "flex items-start gap-3 rounded-xl border p-4",
                feedback.correct
                  ? "border-mint/40 bg-mint/8"
                  : "border-amber/40 bg-amber/8",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                  feedback.correct ? "bg-mint/15 text-mint" : "bg-amber/15 text-amber",
                )}
              >
                {feedback.correct ? <Check size={17} /> : <X size={17} />}
              </span>
              <div>
                <p className={cn("font-display font-bold", feedback.correct ? "text-mint" : "text-amber")}>
                  {feedback.correct ? "Correct" : "Not yet"}
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-mute">{feedback.coach}</p>
              </div>
            </div>

            <div className="panel-soft mt-3 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-faint">Answer</p>
              <p className="mt-1 font-display text-lg text-ink">{feedback.expected}</p>
              <p className="mt-3 text-sm leading-relaxed text-mute">{feedback.solution}</p>
              {feedback.misconception && (
                <p className="mt-3 rounded-lg border border-amber/25 bg-amber/8 px-3 py-2 text-xs leading-relaxed text-amber">
                  The idea to repair: {feedback.misconception}
                </p>
              )}
            </div>

            <button type="button" onClick={() => void next()} className="btn-primary mt-4 w-full py-3">
              {index + 1 < total ? "Next question" : "Finish session"} <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-faint">
        <Sparkles size={13} /> Checked by a symbolic maths engine, not a language model.
      </p>
    </div>
  );
}
