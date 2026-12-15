"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Clock,
  FileText,
  Loader2,
  Lock,
  Send,
  Sparkles,
} from "lucide-react";
import { Pip } from "./pip";
import { useSettings } from "./settings-provider";
import { cn } from "@/lib/utils";
import { DataTableView, MathDiagram } from "./math-diagram";
import { ScienceFigure } from "./science-figure";
import type { DataTable, DiagramName, ScienceDiagramName } from "@/content";

type PaperItem = {
  id: string;
  prompt: string;
  options: string[] | null;
  marks: number;
  chapterTitle: string;
  diagram: DiagramName | null;
  scienceDiagram?: ScienceDiagramName | null;
  table: DataTable | null;
};

type PaperSection = {
  name: string;
  detail: string;
  marksEach: number;
  items: PaperItem[];
};

type Paper = {
  id: string;
  grade: number;
  subject: "maths" | "science";
  title: string;
  subtitle: string;
  totalMarks: number;
  readingMinutes: number;
  writingMinutes: number;
  instructions: string[];
  duration: string;
  disclaimer: string;
  sections: PaperSection[];
};

type Attempt = {
  id: string;
  paperId: string;
  state: string;
  startedAt: string;
  readingEndsAt: string;
  writingEndsAt: string;
  submittedAt: string | null;
  answers: Record<string, string>;
};

type Objective = { correct: number; total: number; marks: number; totalMarks: number };

type MarkingRow = {
  id: string;
  prompt: string;
  marks: number;
  answer: string;
  solution: string;
  chapterTitle: string;
  diagram: DiagramName | null;
  scienceDiagram?: ScienceDiagramName | null;
  table: DataTable | null;
};

type StartPayload = {
  attempt: Attempt;
  paper: Paper | null;
  serverNow: number;
  locked?: boolean;
  submitted?: boolean;
  objective?: Objective;
  markingScheme?: MarkingRow[] | null;
};

type Phase = "loading" | "error" | "reading" | "writing" | "submitted" | "expired";

function formatClock(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function PaperRunner({ paperId, paperTitle }: { paperId: string; paperTitle: string }) {
  const { settings } = useSettings();
  const [phase, setPhase] = useState<Phase>("loading");
  const [error, setError] = useState<string | null>(null);
  const [payload, setPayload] = useState<StartPayload | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<StartPayload | null>(null);
  const [offset, setOffset] = useState(0);
  const [now, setNow] = useState(Date.now());
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const answersRef = useRef<Record<string, string>>({});
  const autoSubmitted = useRef(false);
  const saveTimer = useRef<number | undefined>(undefined);

  const load = useCallback(async () => {
    setPhase("loading");
    setError(null);
    autoSubmitted.current = false;
    try {
      const response = await fetch("/api/paper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start", paperId }),
      });
      const body = (await response.json()) as StartPayload & { error?: string };
      if (!response.ok) throw new Error(body.error ?? "Could not open this paper.");
      setPayload(body);
      setOffset(body.serverNow - Date.now());
      setAnswers(body.attempt.answers ?? {});
      answersRef.current = body.attempt.answers ?? {};
      if (body.locked || body.attempt.state === "expired") {
        setPhase("expired");
        setResult(body);
      } else {
        const serverNow = body.serverNow;
        const readingEnds = new Date(body.attempt.readingEndsAt).getTime();
        setPhase(serverNow < readingEnds ? "reading" : "writing");
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not open this paper.");
      setPhase("error");
    }
  }, [paperId]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (phase !== "reading" && phase !== "writing") return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const attempt = payload?.attempt ?? null;
  const paper = payload?.paper ?? null;
  const serverNow = now + offset;
  const readingEnds = attempt ? new Date(attempt.readingEndsAt).getTime() : 0;
  const writingEnds = attempt ? new Date(attempt.writingEndsAt).getTime() : 0;

  useEffect(() => {
    if (phase !== "reading" && phase !== "writing") return;
    if (serverNow >= readingEnds && phase === "reading") setPhase("writing");
  }, [phase, readingEnds, serverNow]);

  const submit = useCallback(
    async (auto = false) => {
      if (!attempt || submitting) return;
      setSubmitting(true);
      try {
        const response = await fetch("/api/paper", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "submit",
            attemptId: attempt.id,
            answers: answersRef.current,
            auto,
          }),
        });
        const body = (await response.json()) as StartPayload & { error?: string };
        if (!response.ok) throw new Error(body.error ?? "Could not submit the paper.");
        setResult(body);
        if (body.locked || phase === "expired") {
          setPhase("expired");
          setPayload((current) => (current ? { ...current, paper: null } : current));
        } else {
          setPhase("submitted");
          setPayload((current) => (current ? { ...current, paper: null } : current));
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (caught) {
        if (auto) {
          // The paper is still collected locally at the deadline even if the
          // network drops. The next state check will finalise it server-side.
          setPhase("expired");
          setPayload((current) => (current ? { ...current, paper: null } : current));
        } else {
          setError(caught instanceof Error ? caught.message : "Could not submit the paper.");
        }
      } finally {
        setSubmitting(false);
      }
    },
    [attempt, phase, submitting],
  );

  useEffect(() => {
    if (phase !== "writing") return;
    if (serverNow < writingEnds) return;
    if (autoSubmitted.current) return;
    autoSubmitted.current = true;
    setPhase("expired");
    setPayload((current) => (current ? { ...current, paper: null } : current));
    void submit(true);
  }, [phase, serverNow, writingEnds, submit]);

  useEffect(() => {
    if (phase !== "reading" && phase !== "writing") return;
    function beforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", beforeUnload);
    return () => window.removeEventListener("beforeunload", beforeUnload);
  }, [phase]);

  function scheduleSave(nextAnswers: Record<string, string>) {
    if (!attempt) return;
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(async () => {
      setSaving(true);
      try {
        const response = await fetch("/api/paper", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "save",
            attemptId: attempt.id,
            answers: nextAnswers,
          }),
        });
        const body = await response.json();
        if (body.locked) {
          setPhase("expired");
          setPayload((current) => (current ? { ...current, paper: null } : current));
        }
      } catch {
        // Autosave is best-effort; submit always sends the full answer set.
      } finally {
        setSaving(false);
      }
    }, 900);
  }

  function updateAnswer(itemId: string, value: string) {
    const next = { ...answersRef.current, [itemId]: value };
    answersRef.current = next;
    setAnswers(next);
    scheduleSave(next);
  }

  if (phase === "loading") {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center py-24 text-center">
        <Pip size={104} mood="think" />
        <p className="mt-4 flex items-center gap-2 text-sm text-mute">
          <Loader2 size={15} className="animate-spin" /> Preparing your paper and timer…
        </p>
      </div>
    );
  }

  if (phase === "error") {
    return (
      <div className="panel mx-auto max-w-lg p-8 text-center">
        <Pip size={80} mood="oops" />
        <h1 className="mt-3 font-display text-xl font-bold">That paper did not load.</h1>
        <p className="mt-1 text-sm text-mute">{error}</p>
        <div className="mt-5 flex justify-center gap-2">
          <button type="button" onClick={() => void load()} className="btn-primary">
            Try again
          </button>
          <Link href="/app/practice/paper" className="btn-ghost">
            Back to papers
          </Link>
        </div>
      </div>
    );
  }

  if (phase === "expired") {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="panel p-7 text-center sm:p-10">
          <div className="flex justify-center">
            <Pip size={100} mood="listen" animated={!settings.reduceMotion} />
          </div>
          <p className="mt-2 eyebrow">Time is up</p>
          <h1 className="mt-2 font-display text-3xl font-bold">The paper has been collected.</h1>
          <p className="mt-2 text-sm text-mute">
            The 15-minute reading window and the 3-hour writing window are over. The question
            paper is no longer shown, exactly like a board exam.
          </p>
          {result?.objective && (
            <div className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-3">
              <div className="panel-soft p-4">
                <p className="font-display text-2xl font-bold text-mint">
                  {result.objective.correct}/{result.objective.total}
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-faint">
                  Objective correct
                </p>
              </div>
              <div className="panel-soft p-4">
                <p className="font-display text-2xl font-bold text-ink">
                  {result.objective.marks}/{result.objective.totalMarks}
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-faint">
                  Objective marks
                </p>
              </div>
            </div>
          )}
          <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
            <button type="button" onClick={() => void load()} className="btn-primary">
              Start the paper again
            </button>
            <Link href="/app/practice/paper" className="btn-ghost">
              Choose another paper
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (phase === "submitted") {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="panel p-6 text-center sm:p-8">
          <div className="flex justify-center">
            <Pip size={92} mood="celebrate" animated={!settings.reduceMotion} />
          </div>
          <p className="mt-2 eyebrow">Paper submitted</p>
          <h1 className="mt-2 font-display text-3xl font-bold">{paperTitle}</h1>
          <p className="mt-2 text-sm text-mute">
            Section A is auto-marked. Use the marking scheme below to check your written work the
            way an examiner would.
          </p>
          {result?.objective && (
            <div className="mx-auto mt-5 grid max-w-sm grid-cols-2 gap-3">
              <div className="panel-soft p-4">
                <p className="font-display text-2xl font-bold text-mint">
                  {result.objective.correct}/{result.objective.total}
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-faint">
                  Objective correct
                </p>
              </div>
              <div className="panel-soft p-4">
                <p className="font-display text-2xl font-bold text-ink">
                  {result.objective.marks}/{result.objective.totalMarks}
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-faint">
                  Objective marks
                </p>
              </div>
            </div>
          )}
          <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
            <Link href="/app/practice/paper" className="btn-primary">
              Another paper
            </Link>
            <Link href="/app/progress" className="btn-ghost">
              See progress
            </Link>
          </div>
        </div>

        {result?.markingScheme && (
          <section className="space-y-3">
            <h2 className="font-display text-xl font-bold">Marking scheme</h2>
            {result.markingScheme.map((row, index) => (
              <article key={row.id} className="panel p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="font-display text-base font-bold">
                    {index + 1}. {row.prompt}
                  </p>
                  <span className="chip">
                    {row.marks} mark{row.marks === 1 ? "" : "s"}
                  </span>
                </div>
                <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-faint">
                  {row.chapterTitle}
                </p>
                {row.diagram && <MathDiagram name={row.diagram} className="mt-3 max-w-[300px] text-mute" />}
                {row.scienceDiagram && <ScienceFigure name={row.scienceDiagram} className="mt-3" />}
                {row.table && <DataTableView table={row.table} />}
                <div className="mt-3 rounded-lg border border-mint/25 bg-mint/6 p-3">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-mint">Answer</p>
                  <p className="mt-1 font-display text-lg text-ink">{row.answer || "See method"}</p>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{row.solution}</p>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    );
  }

  if (!paper || !attempt) return null;

  const reading = phase === "reading";
  const remaining = reading ? readingEnds - serverNow : writingEnds - serverNow;
  const urgent = remaining < 5 * 60_000;
  const warning = remaining < 15 * 60_000;
  let questionNo = 0;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link href="/app/practice/paper" className="btn-quiet text-sm">
          <ArrowLeft size={15} /> Leave paper
        </Link>
        <div className="flex items-center gap-2">
          {saving && (
            <span className="text-xs text-faint" aria-live="polite">
              Saving…
            </span>
          )}
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-2 font-display text-sm font-bold tabular-nums",
              urgent
                ? "border-rose/50 bg-rose/10 text-rose"
                : warning
                  ? "border-amber/50 bg-amber/10 text-amber"
                  : "border-line bg-raise/60 text-ink",
            )}
            aria-live="polite"
          >
            <Clock size={15} /> {formatClock(remaining)}
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-faint">
              {reading ? "reading" : "writing"}
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Submit the paper now? The timer will stop.")) void submit(false);
            }}
            disabled={submitting || reading}
            className="btn-primary"
          >
            {submitting ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
            Submit
          </button>
        </div>
      </div>

      {reading ? (
        <div className="rounded-xl border border-sun/40 bg-sun/8 p-4" role="status">
          <p className="flex items-center gap-2 font-display font-bold text-sun">
            <Clock size={16} /> Reading time — 15 minutes
          </p>
          <p className="mt-1 text-sm text-mute">
            Read the whole paper. Writing is disabled until the reading window ends. The timer
            starts automatically.
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-line bg-deep/50 p-4" role="status">
          <p className="flex items-center gap-2 font-display font-bold text-ink">
            <FileText size={16} /> Writing time — 3 hours
          </p>
          <p className="mt-1 text-sm text-mute">
            Answers save automatically. At the end of 3 hours the paper is collected and no longer
            shown.
          </p>
        </div>
      )}

      {error && (
        <p role="alert" className="rounded-lg border border-rose/40 bg-rose/10 p-3 text-sm text-rose">
          {error}
        </p>
      )}

      <article className="rounded-none border border-line bg-white p-5 font-serif text-black sm:p-8">
        <header className="border-b-2 border-black pb-4">
          <div className="flex items-start justify-between text-[11px]">
            <p className="tracking-[0.12em]">Series: KEPLER/1</p>
            <p className="tracking-[0.12em]">
              Code No. {paper.subject === "science" ? "086" : "041"}
            </p>
          </div>
          <div className="mt-3 flex items-end justify-between gap-4 text-[11px]">
            <div className="space-y-3">
              <p>Roll No. ______________________________</p>
              <p>Candidate&apos;s Name ______________________________</p>
            </div>
            <p className="border border-black px-2 py-1 text-sm font-bold">
              SET {["A", "B", "C"][paper.id.length % 3]}
            </p>
          </div>
          <div className="mt-5 text-center">
            <p className="text-[10px] tracking-[0.25em]">KEPLER · CBSE-PATTERN PRACTICE PAPER</p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-wide">
              {paper.subject === "science" ? "SCIENCE" : "MATHEMATICS"}
            </h1>
            <p className="mt-1 text-sm">
              Class {paper.grade} —{" "}
              {paper.subject === "science" ? "Science (086)" : "Standard (041)"}
            </p>
            <p className="mt-1 text-sm">
              Time allowed: 3 hours + 15 minutes reading · Maximum Marks: {paper.totalMarks}
            </p>
          </div>
        </header>

        <div className="mt-4 text-sm">
          <p className="text-center font-bold uppercase tracking-[0.12em]">General Instructions</p>
          <p className="mt-1 text-xs italic">Read the following instructions carefully and follow them strictly.</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            {paper.instructions.map((instruction) => (
              <li key={instruction}>{instruction}</li>
            ))}
          </ol>
          <p className="mt-3 rounded border border-black/20 bg-black/5 p-2 text-xs">
            {paper.disclaimer}
          </p>
        </div>

        {paper.sections.map((section, sectionIndex) => {
          const startNo =
            paper.sections
              .slice(0, sectionIndex)
              .reduce((sum, candidate) => sum + candidate.items.length, 0) + 1;
          const endNo = startNo + section.items.length - 1;
          return (
            <section key={section.name} className="mt-8">
              <div className="border-y-2 border-black py-1 text-center">
                <h2 className="text-sm font-bold uppercase tracking-[0.18em]">
                  {section.name}
                </h2>
                <p className="text-xs italic">
                  {section.detail} · Questions {startNo} to {endNo} · {section.marksEach} mark
                  {section.marksEach === 1 ? "" : "s"} each
                </p>
              </div>
              <ol className="mt-4 space-y-6">
                {section.items.map((item) => {
                  questionNo += 1;
                  const value = answers[item.id] ?? "";
                  return (
                    <li key={item.id} className="text-[15px] leading-relaxed">
                      <div className="flex items-start gap-2">
                        <span className="w-7 shrink-0 font-bold">{questionNo}.</span>
                        <div className="min-w-0 flex-1">
                          <p className="whitespace-pre-line font-medium">
                            {item.prompt}
                          </p>
                          {item.diagram && (
                            <MathDiagram
                              name={item.diagram}
                              className="mt-2 max-w-[320px] text-black"
                            />
                          )}
                          {item.scienceDiagram && (
                            <ScienceFigure name={item.scienceDiagram} className="mt-2 text-black" />
                          )}
                          {item.table && <DataTableView table={item.table} variant="paper" />}
                          {section.name === "Section A" && item.options ? (
                            <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                              {item.options.map((option, optionIndex) => (
                                <label
                                  key={`${item.id}-${optionIndex}`}
                                  className={cn(
                                    "flex cursor-pointer items-start gap-2 rounded border px-2 py-1.5 text-sm",
                                    value === option
                                      ? "border-black bg-black/10"
                                      : "border-black/25 hover:bg-black/5",
                                  )}
                                >
                                  <input
                                    type="radio"
                                    name={item.id}
                                    value={option}
                                    checked={value === option}
                                    disabled={reading}
                                    onChange={() => updateAnswer(item.id, option)}
                                    className="mt-0.5"
                                  />
                                  <span>
                                    ({String.fromCharCode(97 + optionIndex)}) {option}
                                  </span>
                                </label>
                              ))}
                            </div>
                          ) : (
                            <textarea
                              value={value}
                              disabled={reading}
                              onChange={(event) => updateAnswer(item.id, event.target.value)}
                              rows={Math.min(12, Math.max(4, item.marks * 2))}
                              placeholder={reading ? "Writing opens after reading time." : "Write your working and answer here."}
                              className="mt-2 w-full rounded border border-black/30 bg-white px-3 py-2 font-sans text-sm text-black placeholder:text-black/40 focus:border-black focus:outline-none"
                            />
                          )}
                        </div>
                        <span className="w-8 shrink-0 text-right font-bold tabular-nums">
                          {item.marks}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}

        <p className="mt-8 text-center text-sm font-bold">— End of paper —</p>
      </article>

      <div className="no-print flex items-center justify-center gap-2 pb-6 text-xs text-faint">
        <Sparkles size={13} /> Built from the verified chapter bank · not an official CBSE paper
      </div>
    </div>
  );
}
