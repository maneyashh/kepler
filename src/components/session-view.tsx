"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Accessibility,
  ArrowLeft,
  ArrowUp,
  Check,
  Headphones,
  Sparkles,
  Square,
  Volume2,
} from "lucide-react";
import type { ChatMessage, Session, Student } from "@/lib/types";
import { getConcept } from "@/lib/curriculum";
import { cn, nowISO, uid } from "@/lib/utils";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { useAccessibility } from "./accessibility-provider";
import { SkipLink } from "./app-shell";
import { FractionVisual } from "./fraction-visual";
import { Meter, Ring, ScaleDots } from "./ui";
import { Mascot, Pip, type PipMood } from "./mascot";

const PHASE_STEPS = [
  { key: "elicit", label: "Notice" },
  { key: "conflict", label: "Wonder" },
  { key: "explain", label: "Learn" },
  { key: "check", label: "Try" },
  { key: "reflect", label: "Reflect" },
] as const;

function phaseIndex(phase: Session["phase"]) {
  const index = PHASE_STEPS.findIndex((step) => step.key === phase);
  if (phase === "done") return PHASE_STEPS.length;
  return index < 0 ? 0 : index;
}

function TutorMark() {
  return (
    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-sun/40 bg-sun/20">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="12" r="5.5" fill="#ffc93c" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.6"
          fill="none"
          stroke="#9b8cff"
          strokeWidth="1.4"
          opacity="0.8"
          transform="rotate(-22 12 12)"
        />
        <circle cx="17.6" cy="7.4" r="1.2" fill="#e85b4f" />
      </svg>
    </span>
  );
}

function TutorMessage({
  message,
  isLast,
  onQuickReply,
  disabled,
  onSpeak,
  speaking,
}: {
  message: ChatMessage;
  isLast: boolean;
  onQuickReply: (text: string) => void;
  disabled: boolean;
  onSpeak: (message: ChatMessage) => void;
  speaking: boolean;
}) {
  return (
    <div className="animate-fade-up">
      <div className="flex gap-3">
        <TutorMark />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-extrabold text-ink">Kepler</span>
            <span className="rounded-full bg-teal/10 px-2 py-0.5 text-[9.5px] font-extrabold text-teal">
              buddy
            </span>
            <button
              type="button"
              onClick={() => onSpeak(message)}
              className="ml-auto inline-flex items-center gap-1 rounded-full border-2 border-ink/10 bg-panel px-2 py-1 text-[10px] font-bold text-muted transition-colors hover:border-ink/25 hover:text-ink"
              aria-label={speaking ? "Stop reading aloud" : "Read this reply aloud"}
            >
              {speaking ? <Square size={10} /> : <Volume2 size={11} />}
              {speaking ? "stop" : "read"}
            </button>
          </div>
          <div className="mt-2 rounded-3xl rounded-tl-lg border-2 border-ink/[0.07] bg-panel px-4 py-3 shadow-candy">
            <p className="whitespace-pre-wrap text-[14px] font-semibold leading-[1.72] text-ink/90">
              {message.text}
            </p>
            {message.visual && message.visual.type !== "none" && (
              <div className="mt-4 max-w-[520px]">
                <FractionVisual visual={message.visual} />
              </div>
            )}
          </div>
          {isLast && message.quickReplies && message.quickReplies.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {message.quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => onQuickReply(reply)}
                  disabled={disabled}
                  className="rounded-full border-2 border-lav/30 bg-lav/[0.08] px-3.5 py-2 text-[12px] font-extrabold text-ink transition-all hover:-translate-y-0.5 hover:border-lav hover:bg-lav/15 disabled:opacity-40"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StudentMessage({ message }: { message: ChatMessage }) {
  return (
    <div className="flex animate-fade-up justify-end">
      <div className="max-w-[82%] rounded-3xl rounded-br-lg border-2 border-gold/20 bg-sun/[0.18] px-4 py-2.5">
        <p className="whitespace-pre-wrap text-[14px] font-semibold leading-[1.65] text-ink">
          {message.text}
        </p>
      </div>
    </div>
  );
}

function PhaseRail({ phase }: { phase: Session["phase"] }) {
  const current = phaseIndex(phase);
  return (
    <div className="hidden items-center gap-1.5 md:flex">
      {PHASE_STEPS.map((step, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <div key={step.key} className="flex items-center gap-1.5">
            <span
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full border-2 text-[9px] font-extrabold transition-colors",
                done
                  ? "border-teal/40 bg-teal/15 text-teal"
                  : active
                    ? "border-ink bg-sun text-ink"
                    : "border-ink/10 bg-panel text-faint",
              )}
            >
              {done ? <Check size={9} /> : index + 1}
            </span>
            <span
              className={cn(
                "text-[10px] font-extrabold transition-colors",
                active ? "text-ink" : done ? "text-teal" : "text-faint",
              )}
            >
              {step.label}
            </span>
            {index < PHASE_STEPS.length - 1 && <span className="mx-0.5 h-0.5 w-2.5 rounded-full bg-ink/10" />}
          </div>
        );
      })}
    </div>
  );
}

function ReflectionCard({
  confidence,
  setConfidence,
  takeaway,
  setTakeaway,
  submitting,
  onSubmit,
  error,
}: {
  confidence: number;
  setConfidence: (value: number) => void;
  takeaway: string;
  setTakeaway: (value: string) => void;
  submitting: boolean;
  onSubmit: () => void;
  error: string;
}) {
  return (
    <div className="panel-soft animate-fade-up border-lav/30 bg-gradient-to-br from-lav/[0.08] to-pink/[0.08] p-5">
      <div className="flex items-center gap-2 text-lav">
        <Sparkles size={14} />
        <span className="text-[11px] font-extrabold uppercase tracking-[0.1em]">Last step</span>
      </div>
      <div className="mt-2 flex items-start justify-between gap-3">
        <div>
          <h3 className="display text-[26px] leading-none">How do you feel now?</h3>
          <p className="mt-1.5 text-[12px] font-semibold leading-relaxed text-muted">
            There is no wrong answer. This helps Kepler know you better.
          </p>
        </div>
        <Pip size={64} mood="happy" className="hidden shrink-0 sm:block" />
      </div>
      <div className="mt-4">
        <ScaleDots
          value={confidence}
          max={5}
          name="Confidence"
          color="#9b8cff"
          onChange={setConfidence}
          lowLabel="still foggy"
          highLabel="I could teach it"
        />
      </div>
      <textarea
        value={takeaway}
        onChange={(event) => setTakeaway(event.target.value)}
        rows={3}
        maxLength={280}
        placeholder="What feels different now? One sentence is plenty."
        className="field mt-4 resize-none text-[13px]"
      />
      {error && <p className="mt-2 text-[12px] font-bold text-rose">{error}</p>}
      <button
        type="button"
        onClick={onSubmit}
        disabled={submitting || takeaway.trim().length < 2}
        className="btn btn-primary mt-4 h-11 w-full text-[14px] disabled:opacity-40"
      >
        {submitting ? "Saving your win…" : "Finish this mission"}
        {!submitting && <Check size={16} />}
      </button>
    </div>
  );
}

function CompletionCard({
  session,
  student,
  onClose,
  overlay,
}: {
  session: Session;
  student: Student;
  onClose?: () => void;
  overlay?: boolean;
}) {
  const concept = getConcept(session.conceptId);
  const before = session.masteryBefore;
  const after = session.masteryAfter ?? student.twin.mastery[concept.id]?.score ?? before;
  const delta = after - before;
  const misconception = student.twin.misconceptions.find(
    (item) => item.id === session.misconceptionId,
  );
  const reflection = session.reflection;

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        overlay
          ? "w-full max-w-[580px] rounded-[34px] border-2 border-ink/10 bg-panel p-7 shadow-panel sm:p-9"
          : "panel-soft p-5",
      )}
    >
      {overlay && (
        <div className="pointer-events-none absolute inset-0 starfield opacity-80 decorative" />
      )}
      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-teal/25 bg-teal/10 px-3.5 py-1.5 text-[11px] font-extrabold text-teal">
            <Check size={13} />
            Mission complete
          </div>
          {overlay && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border-2 border-ink/10 bg-panel px-3 py-1.5 text-[11px] font-extrabold text-muted transition-colors hover:text-ink"
            >
              Close
            </button>
          )}
        </div>
        <div className="mt-4 flex items-start gap-4">
          <Mascot size={92} mood="celebrate" className="hidden shrink-0 sm:block" />
          <div>
            <h2 className="display text-[38px] leading-[0.98] sm:text-[44px]">
              You lit up
              <br />
              <span className="text-gold">a new star.</span>
            </h2>
            <p className="mt-2 max-w-[380px] text-[12.5px] font-semibold leading-relaxed text-muted">
              {concept.name} · {session.mission.minutes} minutes. Kepler already picked what comes
              next.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5">
          <div className="rounded-2xl border-2 border-sun/30 bg-sun/[0.1] p-3">
            <div className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-muted">Light</div>
            <div className="mono mt-1 text-[19px] font-extrabold text-ink">
              {before}
              <span className="mx-0.5 text-[11px] text-faint">→</span>
              {after}
            </div>
            <div className={cn("text-[10px] font-bold", delta >= 0 ? "text-teal" : "text-rose")}>
              {delta >= 0 ? "+" : ""}
              {delta} points
            </div>
          </div>
          <div className="rounded-2xl border-2 border-lav/25 bg-lav/[0.08] p-3">
            <div className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-muted">Feeling</div>
            <div className="mono mt-1 text-[19px] font-extrabold text-ink">
              {reflection?.confidence ?? 3}
              <span className="text-[11px] text-faint">/5</span>
            </div>
            <div className="text-[10px] font-bold text-muted">
              {(reflection?.confidence ?? 3) >= 4 ? "super sure" : "honest"}
            </div>
          </div>
          <div className="rounded-2xl border-2 border-rose/20 bg-rose/[0.06] p-3">
            <div className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-muted">Tricky bit</div>
            <div className="mono mt-1 text-[19px] font-extrabold text-ink">
              {misconception ? misconception.severity : "—"}
            </div>
            <div
              className={cn(
                "text-[10px] font-bold",
                misconception?.status === "repaired"
                  ? "text-teal"
                  : misconception?.status === "repairing"
                    ? "text-gold"
                    : "text-rose",
              )}
            >
              {misconception?.status === "repaired"
                ? "all better"
                : misconception?.status === "repairing"
                  ? "weaker now"
                  : "still tricky"}
            </div>
          </div>
        </div>

        {reflection?.takeaway && (
          <div className="mt-4 rounded-2xl border-2 border-ink/[0.07] bg-cream/70 p-4">
            <div className="label">You said</div>
            <p className="mt-1.5 text-[15px] font-bold leading-snug text-ink/90">
              &ldquo;{reflection.takeaway}&rdquo;
            </p>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <Link href="/student" className="btn btn-primary h-11 px-5 text-[14px]">
            Back to my sky
            <ArrowUp size={15} className="rotate-45" />
          </Link>
          <Link href="/student/insights" className="btn btn-ghost h-11 px-4 text-[14px]">
            See what changed
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SessionView({
  student: initialStudent,
  session: initialSession,
}: {
  student: Student;
  session: Session;
}) {
  const { settings, setOpen, speak, stop, speakingId, supported } = useAccessibility();
  const [session, setSession] = useState(initialSession);
  const [student, setStudent] = useState(initialStudent);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [confidence, setConfidence] = useState(3);
  const [takeaway, setTakeaway] = useState("");
  const [completing, setCompleting] = useState(false);
  const [completionError, setCompletionError] = useState("");
  const [showCompletion, setShowCompletion] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const lastSpoken = useRef<string | null>(null);
  const completionRef = useFocusTrap<HTMLDivElement>(showCompletion);

  const concept = getConcept(session.conceptId);
  const activeMisconception = student.twin.misconceptions.find(
    (item) => item.id === session.misconceptionId,
  );
  const mastery = student.twin.mastery[concept.id]?.score ?? session.masteryBefore;
  const completed = Boolean(session.completedAt);
  const showReflection = !completed && (session.phase === "reflect" || session.phase === "done");
  const pipMood: PipMood = completed
    ? "celebrate"
    : sending
      ? "think"
      : showReflection
        ? "happy"
        : session.phase === "conflict"
          ? "curious"
          : session.phase === "check"
            ? "listen"
            : session.lastSignal !== null && session.lastSignal >= 0.7
              ? "celebrate"
              : "idle";

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: settings.reduceMotion ? "auto" : "smooth",
      block: "end",
    });
  }, [session.messages.length, sending, showReflection, settings.reduceMotion]);

  useEffect(() => {
    if (!settings.readAloud || !supported) return;
    const last = session.messages[session.messages.length - 1];
    if (last?.role === "tutor" && last.id !== lastSpoken.current) {
      lastSpoken.current = last.id;
      speak(last.text, last.id);
    }
  }, [session.messages, settings.readAloud, supported, speak]);

  useEffect(() => {
    if (!settings.readAloud) stop();
  }, [settings.readAloud, stop]);

  useEffect(() => () => stop(), [stop]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
      inputRef.current.style.height = `${Math.min(120, inputRef.current.scrollHeight)}px`;
    }
  }, [input]);

  useEffect(() => {
    if (!showCompletion) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowCompletion(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showCompletion]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || sending || completed) return;
    const previous = session;
    const optimistic: ChatMessage = {
      id: uid("temp"),
      role: "student",
      text: trimmed,
      at: nowISO(),
    };
    setSession({ ...session, messages: [...session.messages, optimistic] });
    setInput("");
    setSending(true);
    setError("");
    try {
      const response = await fetch(`/api/session/${session.id}/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: trimmed }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        session?: Session;
      };
      if (!data.ok || !data.session) throw new Error(data.error ?? "Kepler did not reply.");
      setSession(data.session);
    } catch (caught) {
      setSession(previous);
      setInput(trimmed);
      setError(caught instanceof Error ? caught.message : "Kepler did not reply.");
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  }

  async function complete() {
    if (takeaway.trim().length < 2) return;
    setCompleting(true);
    setCompletionError("");
    try {
      const response = await fetch(`/api/session/${session.id}/complete`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confidence, takeaway: takeaway.trim() }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        session?: Session;
        student?: Student;
      };
      if (!data.ok || !data.session) throw new Error(data.error ?? "Could not finish mission.");
      setSession(data.session);
      if (data.student) setStudent(data.student);
      setShowCompletion(true);
    } catch (caught) {
      setCompletionError(caught instanceof Error ? caught.message : "Could not finish mission.");
    } finally {
      setCompleting(false);
    }
  }

  function handleSpeak(message: ChatMessage) {
    if (speakingId === message.id) stop();
    else speak(message.text, message.id);
  }

  return (
    <div className="flex h-[100dvh] flex-col bg-cream">
      <SkipLink href="#mission-main" />
      <header className="flex h-[64px] shrink-0 items-center gap-3 border-b-2 border-ink/[0.07] bg-panel/85 px-4 backdrop-blur-xl sm:gap-4 sm:px-6">
        <Link
          href="/student"
          aria-label="Back to my sky"
          className="flex h-10 items-center gap-1.5 rounded-full border-2 border-ink/10 bg-panel px-3 text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} />
          <span className="hidden text-[12px] font-extrabold sm:inline">Back</span>
        </Link>
        <div className="min-w-0">
          <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-faint">
            {session.mission.type} mission
          </div>
          <h1 className="mt-0.5 truncate text-[13px] font-extrabold text-ink">
            {session.mission.title}
          </h1>
        </div>
        <div className="ml-auto flex items-center gap-2.5">
          <div className="hidden items-center gap-1.5 sm:flex" title="Pip is riding along on your mission">
            <Pip size={38} mood={pipMood} animated={!settings.reduceMotion} />
            <span className="hidden text-[10px] font-extrabold uppercase tracking-[0.08em] text-faint lg:inline">
              {pipMood === "think"
                ? "Pip is thinking"
                : pipMood === "celebrate"
                  ? "Pip is cheering"
                  : pipMood === "curious"
                    ? "Pip is curious"
                    : "Pip is with you"}
            </span>
          </div>
          <PhaseRail phase={session.phase} />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink/10 bg-panel text-muted transition-colors hover:border-ink/25 hover:text-ink"
            aria-label="Accessibility settings"
          >
            <Accessibility size={16} />
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <main id="mission-main" tabIndex={-1} className="flex min-h-0 flex-1 flex-col">
          <div className="border-b-2 border-ink/[0.06] px-4 py-3 lg:hidden">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="label">Idea</div>
                <div className="mt-0.5 text-[13px] font-extrabold text-ink">{concept.name}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="mono text-[11px] font-extrabold text-muted">{mastery}% lit</span>
                <Meter value={mastery} color="#ffc93c" className="w-20" />
              </div>
            </div>
          </div>

          <div
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label="Tutor conversation"
            className="flex-1 overflow-y-auto px-4 py-6 sm:px-8"
          >
            <div className="mx-auto max-w-[700px] space-y-6">
              {error && (
                <div className="rounded-2xl border-2 border-rose/25 bg-rose/[0.07] px-4 py-3 text-[12px] font-bold text-rose">
                  {error}
                </div>
              )}
              {session.messages.map((message, index) =>
                message.role === "student" ? (
                  <StudentMessage key={message.id} message={message} />
                ) : (
                  <TutorMessage
                    key={message.id}
                    message={message}
                    isLast={index === session.messages.length - 1}
                    onQuickReply={send}
                    disabled={sending || completed}
                    onSpeak={handleSpeak}
                    speaking={speakingId === message.id}
                  />
                ),
              )}

              {sending && (
                <div className="flex animate-fade-up items-end gap-3">
                  <Pip size={58} mood="think" animated={!settings.reduceMotion} className="shrink-0" />
                  <div className="mb-1 flex items-center gap-2 rounded-3xl rounded-bl-lg border-2 border-lav/25 bg-panel px-4 py-3">
                    <span className="text-[12px] font-extrabold text-lav">Kepler is thinking</span>
                    <span className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-1.5 w-1.5 animate-pip-twinkle rounded-full bg-lav" />
                      <span
                        className="h-1.5 w-1.5 animate-pip-twinkle rounded-full bg-sky"
                        style={{ animationDelay: "0.2s" }}
                      />
                      <span
                        className="h-1.5 w-1.5 animate-pip-twinkle rounded-full bg-sun"
                        style={{ animationDelay: "0.4s" }}
                      />
                    </span>
                  </div>
                </div>
              )}

              {showReflection && (
                <ReflectionCard
                  confidence={confidence}
                  setConfidence={setConfidence}
                  takeaway={takeaway}
                  setTakeaway={setTakeaway}
                  submitting={completing}
                  onSubmit={complete}
                  error={completionError}
                />
              )}

              {completed && <CompletionCard session={session} student={student} />}

              <div ref={endRef} />
            </div>
          </div>

          {!completed ? (
            <div className="shrink-0 border-t-2 border-ink/[0.07] bg-panel/85 px-4 py-3 backdrop-blur-xl sm:px-8">
              <div className="mx-auto max-w-[700px]">
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    send(input);
                  }}
                  className="flex items-end gap-2 rounded-3xl border-2 border-ink/10 bg-panel p-1.5 transition-colors focus-within:border-sky/60"
                >
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        send(input);
                      }
                    }}
                    rows={1}
                    maxLength={800}
                    aria-label="Message to Kepler"
                    placeholder={
                      session.phase === "reflect"
                        ? "Add a note, or finish above…"
                        : "Type what you notice…"
                    }
                    className="max-h-[120px] min-h-[40px] flex-1 resize-none bg-transparent px-3 py-2 text-[14px] font-semibold text-ink placeholder:text-faint focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={sending || input.trim().length === 0}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-sun text-ink shadow-pop transition-all hover:-translate-y-0.5 disabled:opacity-30"
                    aria-label="Send message"
                  >
                    <ArrowUp size={17} />
                  </button>
                </form>
                <div className="mt-2 flex items-center justify-between text-[10px] font-bold text-faint">
                  <span className="hidden sm:inline">Enter to send · Shift + Enter for a new line</span>
                  <span className="sm:hidden">Tap send when you&apos;re ready</span>
                  <span className="inline-flex items-center gap-1">
                    <Headphones size={10} />
                    {settings.language === "es" ? "Español" : "English"}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="shrink-0 border-t-2 border-ink/[0.07] px-4 py-4 text-center text-[12px] font-bold text-faint sm:px-8">
              This mission is complete. Your sky just got brighter.
            </div>
          )}
        </main>

        <aside className="hidden w-[350px] shrink-0 overflow-y-auto border-l-2 border-ink/[0.07] bg-panel/50 p-6 lg:block xl:w-[390px]">
          <div className="label">You are learning</div>
          <h2 className="display mt-1.5 text-[22px] text-ink">{concept.name}</h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[10.5px] font-bold text-faint">
            <span>{concept.subject}</span>
            <span>·</span>
            <span>{concept.cluster}</span>
            <span>·</span>
            <span>level {concept.difficulty}/5</span>
          </div>

          <div className="mt-4 rounded-3xl border-2 border-sun/30 bg-sun/[0.1] p-4">
            <div className="label">The big idea</div>
            <p className="mt-2 text-[17px] font-extrabold leading-[1.35] text-ink">
              {concept.bigIdea}
            </p>
          </div>

          <div className="mt-3 flex items-center gap-4 rounded-3xl border-2 border-ink/[0.07] bg-panel p-4">
            <Ring value={mastery} size={54} stroke={5}>
              <span className="mono text-[11px] font-extrabold text-ink">{mastery}%</span>
            </Ring>
            <div className="min-w-0">
              <div className="text-[12px] font-extrabold text-ink">
                {completed ? "Your light now" : "Your light so far"}
              </div>
              <div className="mt-0.5 text-[10.5px] font-semibold leading-relaxed text-faint">
                {completed && session.masteryAfter !== null
                  ? `${session.masteryBefore}% before, ${session.masteryAfter}% now`
                  : `${session.masteryBefore}% before this mission`}
              </div>
            </div>
          </div>

          {activeMisconception && (
            <div className="mt-3 rounded-3xl border-2 border-rose/20 bg-rose/[0.05] p-4">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-rose">
                  Tricky bit
                </div>
                <span className="mono text-[10px] font-extrabold text-rose">
                  {activeMisconception.severity}
                </span>
              </div>
              <div className="mt-1.5 text-[12.5px] font-extrabold text-ink">
                {activeMisconception.label}
              </div>
              <p className="mt-1 text-[11px] font-semibold leading-relaxed text-muted">
                {activeMisconception.description}
              </p>
              <div className="mt-2.5">
                <Meter value={activeMisconception.severity} color="#e85b4f" height={5} />
              </div>
            </div>
          )}

          <div className="mt-3 rounded-3xl border-2 border-lav/20 bg-lav/[0.05] p-4">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-lav">
              Why this one
            </div>
            <p className="mt-1.5 text-[11px] font-semibold leading-[1.65] text-muted">
              {session.mission.rationale}
            </p>
          </div>

          <div className="mt-3 rounded-3xl border-2 border-teal/20 bg-teal/[0.05] p-4">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
              </span>
              <span className="text-[10.5px] font-extrabold text-teal">Kepler is listening</span>
            </div>
            <p className="mt-2 text-[11px] font-semibold leading-[1.65] text-muted">
              Every reply helps Kepler understand you better. Nothing here is a grade.
            </p>
          </div>
        </aside>
      </div>

      {showCompletion && (
        <div
          ref={completionRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mission complete"
          tabIndex={-1}
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-[#04050c]/75 px-4 py-8 outline-none backdrop-blur-[3px]"
        >
          <CompletionCard
            session={session}
            student={student}
            overlay
            onClose={() => setShowCompletion(false)}
          />
        </div>
      )}
    </div>
  );
}
