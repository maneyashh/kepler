"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  HeartPulse,
  Printer,
  Radio,
  RefreshCw,
  Sparkles,
  Users,
  X,
  Zap,
} from "lucide-react";
import type { GeneratedLesson, Session, Student, TeacherClass } from "@/lib/types";
import type { MisconceptionCluster } from "@/lib/twin-engine";
import { CONCEPTS, getConcept } from "@/lib/curriculum";
import { subjectStrength } from "@/lib/twin-engine";
import { cn, relativeTime } from "@/lib/utils";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { Avatar, Meter, Ring } from "./ui";
import { StarMap } from "./star-map";

function EnergyDots({ energy }: { energy: number }) {
  return (
    <span className="inline-flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <span
          key={index}
          className={cn("h-2 w-2 rounded-full", index < energy ? "bg-teal" : "bg-ink/10")}
        />
      ))}
    </span>
  );
}

function StudentDrawer({
  student,
  sessions,
  onClose,
}: {
  student: Student;
  sessions: Session[];
  onClose: () => void;
}) {
  const active = student.twin.misconceptions
    .filter((item) => item.status !== "repaired")
    .sort((a, b) => b.severity - a.severity);
  const top = active[0];
  const subjects = subjectStrength(student);
  const reflection = sessions
    .filter((session) => session.studentId === student.id && session.reflection)
    .sort((a, b) => (b.completedAt ?? "").localeCompare(a.completedAt ?? ""))[0];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const drawerRef = useFocusTrap<HTMLDivElement>(true);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-[#04050c]/75 backdrop-blur-[2px]" onClick={onClose} />
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${student.name} learning detail`}
        tabIndex={-1}
        className="relative flex h-full w-full max-w-[520px] flex-col border-l-2 border-ink/10 bg-panel shadow-panel outline-none"
      >
        <div className="flex items-start justify-between border-b-2 border-ink/[0.07] bg-gradient-to-br from-sky/[0.1] to-panel px-6 py-5">
          <div className="flex items-center gap-3">
            <Avatar name={student.name} hue={student.avatarHue} size={44} />
            <div>
              <div className="text-[17px] font-extrabold text-ink">{student.name}</div>
              <div className="mt-0.5 text-[11px] font-bold text-faint">
                {student.pronouns} · {student.grade} · {student.streak}-day rhythm
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink/10 bg-panel text-muted transition-colors hover:text-ink"
            aria-label="Close student detail"
          >
            <X size={16} />
          </button>
        </div>

        <div
          tabIndex={0}
          className="min-h-0 flex-1 overflow-y-auto px-6 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-sky/70"
        >
          <div className="flex items-center gap-5 rounded-3xl border-2 border-sun/30 bg-sun/[0.1] p-4">
            <Ring value={student.twin.illumination} size={64} stroke={6}>
              <span className="mono text-[12px] font-extrabold text-ink">
                {student.twin.illumination}%
              </span>
            </Ring>
            <div className="grid flex-1 grid-cols-2 gap-3">
              <div>
                <div className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-faint">
                  Tricky bits
                </div>
                <div className="mono mt-1 text-[17px] font-extrabold text-ink">{active.length}</div>
              </div>
              <div>
                <div className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-faint">
                  Energy
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <EnergyDots energy={student.wellbeing.energy} />
                  <span className="mono text-[10px] font-bold text-muted">
                    {student.wellbeing.energy}/5
                  </span>
                </div>
              </div>
              <div>
                <div className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-faint">
                  Stress
                </div>
                <div className="mono mt-1 text-[14px] font-extrabold text-ink">
                  {student.wellbeing.stress}/5
                </div>
              </div>
              <div>
                <div className="text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-faint">
                  Time
                </div>
                <div className="mono mt-1 text-[14px] font-extrabold text-ink">
                  {student.wellbeing.availableMinutes} min
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 overflow-hidden rounded-3xl border-2 border-ink/[0.07] bg-panel">
            <div className="flex items-center justify-between border-b-2 border-ink/[0.06] bg-cream/60 px-4 py-3">
              <span className="label">Their sky</span>
              <span className="text-[10px] font-bold text-faint">brighter = stronger</span>
            </div>
            <div className="h-[210px]">
              <StarMap
                concepts={CONCEPTS}
                mastery={student.twin.mastery}
                misconceptions={student.twin.misconceptions}
                showLabels={false}
                compact
              />
            </div>
          </div>

          {top && (
            <div className="mt-4 rounded-3xl border-2 border-rose/20 bg-rose/[0.05] p-4">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-extrabold uppercase tracking-[0.08em] text-rose">
                  Biggest tricky bit
                </div>
                <span className="mono text-[10px] font-extrabold text-rose">{top.severity}</span>
              </div>
              <div className="mt-1.5 text-[13px] font-extrabold text-ink">{top.label}</div>
              <p className="mt-1 text-[11px] font-semibold leading-relaxed text-muted">
                {top.description}
              </p>
              <div className="mt-3">
                <Meter value={top.severity} color="#e85b4f" height={6} />
              </div>
            </div>
          )}

          <div className="mt-4 rounded-3xl border-2 border-ink/[0.07] bg-cream/50 p-4">
            <div className="label">Subject strength</div>
            <div className="mt-3 space-y-3">
              {subjects.map((subject) => (
                <div key={subject.subject} className="flex items-center gap-3">
                  <span className="w-14 text-[10.5px] font-bold text-faint">{subject.subject}</span>
                  <div className="flex-1">
                    <Meter
                      value={subject.score}
                      color={
                        subject.subject === "Science"
                          ? "#21bfa9"
                          : subject.subject === "Reading"
                            ? "#4dabf7"
                            : "#e85b4f"
                      }
                      height={6}
                    />
                  </div>
                  <span className="mono w-7 text-right text-[10.5px] font-bold text-muted">
                    {subject.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {reflection?.reflection && (
            <div className="mt-4 rounded-3xl border-2 border-lav/20 bg-lav/[0.06] p-4">
              <div className="flex items-center justify-between">
                <div className="label">Latest reflection</div>
                <span className="text-[10px] font-bold text-faint">
                  {relativeTime(reflection.completedAt)}
                </span>
              </div>
              <p className="mt-2 text-[15px] font-bold leading-snug text-ink/90">
                &ldquo;{reflection.reflection.takeaway}&rdquo;
              </p>
              <div className="mt-2 text-[10px] font-bold text-faint">
                {getConcept(reflection.conceptId).name} · confidence{" "}
                {reflection.reflection.confidence}/5
              </div>
            </div>
          )}

          <div className="mt-4 rounded-3xl border-2 border-teal/20 bg-teal/[0.06] p-4">
            <div className="flex items-center gap-2 text-teal">
              <HeartPulse size={13} />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.08em]">
                A note on privacy
              </span>
            </div>
            <p className="mt-1.5 text-[11px] font-semibold leading-[1.7] text-muted">
              Ground Control sees patterns, not transcripts. The full conversation and reflection
              belong to the student.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TeacherDashboard({
  teacherClass,
  students,
  clusters,
  illumination,
  initialLessons,
  sessions,
}: {
  teacherClass: TeacherClass;
  students: Student[];
  clusters: MisconceptionCluster[];
  illumination: number;
  initialLessons: GeneratedLesson[];
  sessions: Session[];
}) {
  const [selectedClusterId, setSelectedClusterId] = useState(clusters[0]?.id ?? "");
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [lessons, setLessons] = useState(initialLessons);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [resetArmed, setResetArmed] = useState(false);
  const [resetting, setResetting] = useState(false);

  const selectedCluster =
    clusters.find((cluster) => cluster.id === selectedClusterId) ?? clusters[0];
  const lesson = lessons.find((item) => item.misconceptionId === selectedCluster?.id);
  const selectedStudent = students.find((student) => student.id === selectedStudentId);
  const needsCheckIn = students.filter(
    (student) => student.wellbeing.energy <= 2 || student.wellbeing.stress >= 4,
  ).length;
  const completed = sessions.filter((session) => session.completedAt).length;

  async function generateLesson() {
    if (!selectedCluster) return;
    setGenerating(true);
    setError("");
    try {
      const response = await fetch("/api/teacher/lesson", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ misconceptionId: selectedCluster.id }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        error?: string;
        lesson?: GeneratedLesson;
      };
      if (!data.ok || !data.lesson) throw new Error(data.error ?? "Could not generate lesson.");
      setLessons((current) => [
        data.lesson as GeneratedLesson,
        ...current.filter((item) => item.misconceptionId !== selectedCluster.id),
      ]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not generate lesson.");
    } finally {
      setGenerating(false);
    }
  }

  async function resetDemo() {
    if (!resetArmed) {
      setResetArmed(true);
      return;
    }
    setResetting(true);
    try {
      const response = await fetch("/api/demo/reset", { method: "POST" });
      if (!response.ok) throw new Error("Could not reset demo.");
      window.location.reload();
    } catch {
      setResetting(false);
      setResetArmed(false);
    }
  }

  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-7 sm:px-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="label">Ground Control</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-teal/20 bg-teal/[0.07] px-2.5 py-1 text-[10px] font-extrabold text-teal">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
              live
            </span>
          </div>
          <h1 className="display mt-2 text-[42px] leading-[1] sm:text-[50px]">
            See the pattern,
            <br />
            not the <span className="text-lav">transcript.</span>
          </h1>
          <p className="mt-3 max-w-[600px] text-[14px] font-semibold leading-[1.75] text-muted">
            {teacherClass.name} · {teacherClass.teacher}. Kepler shows the tricky ideas spreading
            through the class and the one lesson that could help — without turning students into a
            dashboard.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip bg-panel">
            <Users size={12} /> {students.length} students
          </span>
          <span className="chip bg-panel">
            <Check size={12} /> {completed} missions this week
          </span>
        </div>
      </div>

      <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="panel flex items-center gap-4 border-sun/30 bg-gradient-to-br from-sun/[0.12] to-panel p-4">
          <Ring value={illumination} size={58} stroke={6}>
            <span className="mono text-[12px] font-extrabold text-ink">{illumination}%</span>
          </Ring>
          <div>
            <div className="label">Class light</div>
            <div className="mono mt-1 text-[22px] font-extrabold leading-none text-ink">
              {illumination}%
            </div>
            <div className="mt-1 text-[10.5px] font-bold text-faint">weighted mastery</div>
          </div>
        </div>
        <div className="panel flex items-center gap-4 border-rose/20 bg-gradient-to-br from-rose/[0.08] to-panel p-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose/10 text-rose">
            <AlertCircle size={19} />
          </span>
          <div>
            <div className="label">Shared tricky bits</div>
            <div className="mono mt-1 text-[22px] font-extrabold leading-none text-ink">
              {clusters.length}
            </div>
            <div className="mt-1 text-[10.5px] font-bold text-faint">
              {clusters[0] ? `${clusters[0].count} share the top one` : "none active"}
            </div>
          </div>
        </div>
        <div className="panel flex items-center gap-4 border-lav/20 bg-gradient-to-br from-lav/[0.09] to-panel p-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lav/15 text-lav">
            <Zap size={19} />
          </span>
          <div>
            <div className="label">Need a check-in</div>
            <div className="mono mt-1 text-[22px] font-extrabold leading-none text-ink">
              {needsCheckIn}
            </div>
            <div className="mt-1 text-[10.5px] font-bold text-faint">low energy or high stress</div>
          </div>
        </div>
        <div className="panel flex items-center gap-4 border-teal/20 bg-gradient-to-br from-teal/[0.08] to-panel p-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal/15 text-teal">
            <Sparkles size={19} />
          </span>
          <div>
            <div className="label">One next lesson</div>
            <div className="mt-1 text-[13px] font-extrabold leading-tight text-ink">
              {clusters[0] ? clusters[0].label : "The sky is clear"}
            </div>
            <div className="mt-1 text-[10.5px] font-bold text-faint">
              generated from the class pattern
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <section className="panel flex min-w-0 flex-col p-5 lg:col-span-7">
          <div className="flex items-end justify-between gap-3">
            <div>
              <div className="label">Shared tricky bits</div>
              <h2 className="display mt-1 text-[21px] text-ink">
                Signals moving through {teacherClass.name}
              </h2>
            </div>
            <span className="text-[10.5px] font-bold text-faint">by urgency</span>
          </div>

          <div className="mt-4 space-y-2.5">
            {clusters.map((cluster, index) => {
              const concept = getConcept(cluster.conceptId);
              const selected = cluster.id === selectedCluster?.id;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  onClick={() => setSelectedClusterId(cluster.id)}
                  className={cn(
                    "w-full rounded-2xl border-2 p-4 text-left transition-all",
                    selected
                      ? "border-gold/40 bg-sun/[0.14] shadow-pop"
                      : "border-ink/[0.07] bg-panel hover:-translate-y-0.5 hover:border-ink/20",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span className="mono mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink/[0.06] text-[10px] font-extrabold text-faint">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-[13px] font-extrabold text-ink">{cluster.label}</div>
                          <div className="mt-1 text-[10.5px] font-bold text-faint">
                            {concept.name} · avg severity {cluster.severity}
                          </div>
                        </div>
                        <span className="mono shrink-0 rounded-full bg-ink/[0.06] px-2 py-0.5 text-[10.5px] font-extrabold text-muted">
                          {cluster.count}/{students.length}
                        </span>
                      </div>
                      <div className="mt-2.5">
                        <Meter
                          value={(cluster.count / students.length) * 100}
                          color="#e85b4f"
                          height={6}
                        />
                      </div>
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        {cluster.students.slice(0, 6).map((student) => (
                          <Avatar
                            key={student.id}
                            name={student.name}
                            hue={student.avatarHue}
                            size={22}
                          />
                        ))}
                        {cluster.students.length > 6 && (
                          <span className="text-[9.5px] font-bold text-faint">
                            +{cluster.students.length - 6}
                          </span>
                        )}
                        <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-bold text-faint">
                          {selected ? "selected" : "open"}
                          <ChevronRight size={11} />
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-auto pt-5">
            <div className="rounded-2xl border-2 border-teal/20 bg-teal/[0.06] p-4">
              <div className="flex items-center gap-2 text-teal">
                <Radio size={13} />
                <span className="text-[10.5px] font-extrabold uppercase tracking-[0.08em]">
                  The class pattern
                </span>
              </div>
              <p className="mt-1.5 text-[11.5px] font-semibold leading-[1.65] text-muted">
                {clusters[0]
                  ? `${clusters[0].count} of ${students.length} students share the same tricky bit. Fixing it once helps the whole group, which is why it is ranked first.`
                  : "No shared tricky bit is active. This is a good week to widen the class with a stretch task."}
              </p>
            </div>
          </div>
        </section>

        <section className="panel flex min-w-0 flex-col p-5 lg:col-span-5">
          <div className="flex items-start justify-between">
            <div>
              <div className="label">Suggested next step</div>
              <h2 className="display mt-1 text-[21px] text-ink">
                The one lesson this class needs
              </h2>
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun/25 text-gold">
              <Sparkles size={15} />
            </span>
          </div>

          {selectedCluster && (
            <div className="mt-4 rounded-2xl border-2 border-sun/30 bg-sun/[0.12] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] font-extrabold text-gold">
                  {selectedCluster.count} students share this
                </span>
                <span className="mono text-[10.5px] font-extrabold text-gold">
                  {selectedCluster.severity}/100
                </span>
              </div>
              <div className="mt-1.5 text-[13.5px] font-extrabold text-ink">
                {selectedCluster.label}
              </div>
              <p className="mt-1 text-[11px] font-semibold leading-relaxed text-muted">
                {getConcept(selectedCluster.conceptId).bigIdea}
              </p>
            </div>
          )}

          {lesson ? (
            <div className="mt-4 flex-1">
              <div className="flex items-center justify-between gap-3">
                <h3 className="display text-[23px] leading-none text-ink">{lesson.title}</h3>
                <span className="chip bg-panel">
                  <Clock3 size={11} /> {lesson.duration} min
                </span>
              </div>
              <p className="mt-2 text-[11px] font-semibold leading-relaxed text-muted">
                {lesson.objective}
              </p>

              <div className="mt-4 space-y-2.5">
                {lesson.steps.map((step, index) => (
                  <div key={step.title} className="flex gap-3">
                    <span className="mono mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-ink/10 bg-cream text-[10px] font-extrabold text-muted">
                      {index + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] font-extrabold text-ink">{step.title}</span>
                        <span className="text-[9.5px] font-bold text-faint">{step.minutes} min</span>
                      </div>
                      <p className="mt-0.5 text-[10.5px] font-semibold leading-[1.6] text-muted">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border-2 border-lav/20 bg-lav/[0.06] p-3.5">
                <div className="label">Exit check</div>
                <p className="mt-1.5 text-[11px] font-semibold leading-relaxed text-muted">
                  {lesson.check}
                </p>
              </div>

              <p className="mt-3 text-[10.5px] font-semibold leading-relaxed text-faint">
                {lesson.rationale}
              </p>

              {error && <p className="mt-2 text-[11px] font-bold text-rose">{error}</p>}

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={generateLesson}
                  disabled={generating}
                  className="btn btn-ghost h-9 px-3 text-[11px] disabled:opacity-50"
                >
                  <RefreshCw size={12} className={generating ? "animate-spin" : ""} />
                  {generating ? "Regenerating…" : "Regenerate with AI"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn btn-quiet h-9 px-2 text-[11px]"
                >
                  <Printer size={12} />
                  Print
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-4 flex-1">
              <p className="text-[11.5px] font-semibold leading-relaxed text-muted">
                No lesson has been generated for this group yet. Kepler can turn the pattern into a
                ten-minute, misconception-first lesson.
              </p>
              {error && <p className="mt-2 text-[11px] font-bold text-rose">{error}</p>}
              <button
                type="button"
                onClick={generateLesson}
                disabled={generating || !selectedCluster}
                className="btn btn-primary mt-4 h-11 w-full text-[13px] disabled:opacity-50"
              >
                {generating ? (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink/20 border-t-ink" />
                ) : (
                  <Sparkles size={14} />
                )}
                {generating ? "Designing the lesson…" : "Generate a 10-minute mini-lesson"}
              </button>
            </div>
          )}

          <p className="mt-4 border-t-2 border-ink/[0.06] pt-3 text-[10px] font-semibold leading-relaxed text-faint">
            Generated from the class pattern, not individual transcripts. The teacher sees the
            pattern; the student keeps the conversation.
          </p>
        </section>
      </div>

      <section className="panel mt-4 overflow-hidden">
        <div className="flex flex-col gap-2 border-b-2 border-ink/[0.06] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="label">Students</div>
            <h2 className="display mt-1 text-[21px] text-ink">The people behind the pattern</h2>
          </div>
          <span className="text-[10.5px] font-bold text-faint">
            Tap a row to open the twin summary
          </span>
        </div>

        <div className="hidden grid-cols-[1.6fr_1fr_1.4fr_0.8fr_0.7fr_24px] gap-4 border-b-2 border-ink/[0.05] bg-cream/60 px-5 py-2.5 text-[9.5px] font-extrabold uppercase tracking-[0.08em] text-faint lg:grid">
          <span>Student</span>
          <span>Light</span>
          <span>Top tricky bit</span>
          <span>Energy</span>
          <span>Last active</span>
          <span />
        </div>

        <div className="divide-y-2 divide-ink/[0.04]">
          {students.map((student) => {
            const top = student.twin.misconceptions
              .filter((item) => item.status !== "repaired")
              .sort((a, b) => b.severity - a.severity)[0];
            const checkIn = student.wellbeing.energy <= 2 || student.wellbeing.stress >= 4;
            return (
              <button
                key={student.id}
                type="button"
                onClick={() => setSelectedStudentId(student.id)}
                className="grid w-full grid-cols-1 gap-3 px-5 py-3.5 text-left transition-colors hover:bg-cream/70 lg:grid-cols-[1.6fr_1fr_1.4fr_0.8fr_0.7fr_24px] lg:items-center lg:gap-4"
              >
                <div className="flex items-center gap-3">
                  <Avatar name={student.name} hue={student.avatarHue} size={34} />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[12.5px] font-extrabold text-ink">{student.name}</span>
                      {checkIn && (
                        <span className="rounded-full border-2 border-rose/20 bg-rose/[0.06] px-1.5 py-0.5 text-[9px] font-extrabold text-rose">
                          check in
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-[10px] font-bold text-faint">
                      {student.pronouns} · {student.streak}-day rhythm
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="w-full max-w-[90px]">
                    <Meter value={student.twin.illumination} color="#ffc93c" height={6} />
                  </div>
                  <span className="mono text-[10.5px] font-bold text-muted">
                    {student.twin.illumination}%
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="truncate text-[11px] font-bold text-muted">
                    {top ? top.label : "No tricky bit"}
                  </div>
                  {top && (
                    <div className="mt-1 text-[9.5px] font-bold text-faint">
                      {getConcept(top.conceptId).name}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <EnergyDots energy={student.wellbeing.energy} />
                  <span className="mono text-[10px] font-bold text-faint">
                    {student.wellbeing.energy}/5
                  </span>
                </div>

                <span className="text-[10px] font-bold text-faint">
                  {relativeTime(student.lastActive)}
                </span>

                <ChevronRight size={14} className="hidden text-ink/20 lg:block" />
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="max-w-[560px] text-[10.5px] font-semibold leading-relaxed text-faint">
          Kepler does not rank students. It surfaces the pattern, the tricky bit, and the next move.
          The full conversation stays with the learner.
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={resetDemo}
            disabled={resetting}
            className={cn(
              "text-[10.5px] font-bold transition-colors",
              resetArmed ? "text-rose" : "text-faint hover:text-muted",
            )}
          >
            {resetting ? "Resetting…" : resetArmed ? "Confirm reset demo" : "Reset demo data"}
          </button>
          <Link href="/student" className="btn btn-ghost h-9 px-3 text-[11.5px]">
            Open student view
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {selectedStudent && (
        <StudentDrawer
          student={selectedStudent}
          sessions={sessions}
          onClose={() => setSelectedStudentId(null)}
        />
      )}
    </div>
  );
}
