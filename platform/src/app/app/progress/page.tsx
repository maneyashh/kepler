import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Dumbbell,
  Flame,
  Lightbulb,
  ListChecks,
  Target,
  TrendingUp,
} from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import type { Grade } from "@/content";
import { getActivitySummary, readinessLabel, chapterStatus, activityTone } from "@/lib/activity";
import { chapterWeightage, recommendedPracticeCount } from "@/lib/study";
import { Ring, Meter } from "@/components/meter";
import { Pip } from "@/components/pip";
import { cn } from "@/lib/utils";

export const metadata = { title: "Progress — Kepler" };

function when(date: Date) {
  const diff = Date.now() - date.getTime();
  const hours = Math.floor(diff / 3_600_000);
  if (hours < 1) return "just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "yesterday";
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function pace(seconds: number | null) {
  if (!seconds) return "—";
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return minutes ? `${minutes}m ${rest}s` : `${rest}s`;
}

export default async function ProgressPage() {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const summary = await getActivitySummary(user.id, grade);
  const { readiness } = summary;

  const touched = summary.chapterActivity.filter(
    (entry) => entry.notesRead > 0 || entry.practiced > 0 || entry.quizAttempts > 0,
  );
  const strengths = [...touched].sort((a, b) => b.mastery - a.mastery).slice(0, 3);
  const focus = [...touched].sort((a, b) => a.mastery - b.mastery).slice(0, 3);
  const untouched = summary.chapterActivity
    .filter((entry) => entry.notesRead + entry.practiced + entry.quizAttempts === 0)
    .sort((a, b) => chapterWeightage(b.chapterId) - chapterWeightage(a.chapterId))
    .slice(0, 2);
  const focusList = focus.length ? focus : untouched;
  const focusIsTouched = focus.length > 0;
  const accuracy = readiness.accuracy;

  return (
    <div className="space-y-6">
      <header className="max-w-2xl">
        <p className="eyebrow">Progress · Class {grade}</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
          What your work actually says.
        </h1>
        <p className="mt-2 text-mute">
          Coverage, auto-marked accuracy, practice volume and consistency. No streaks for opening
          the app, and no mastery set by hand.
        </p>
      </header>

      <section className="panel p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-center">
          <div className="flex items-center gap-4">
            <Ring value={readiness.score / 100} size={96} stroke={8} label={`${readiness.score}`} />
            <div>
              <p className="font-display text-2xl font-bold text-mint">
                {readinessLabel(readiness.score)}
              </p>
              <p className="text-sm text-mute">Weighted board readiness</p>
              <p className="mt-1 text-xs text-faint">
                {summary.activeDays} active days · {summary.streak}-day streak
              </p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              {
                label: "Coverage",
                value: readiness.coverage,
                detail: "Chapters touched",
                tone: "accent" as const,
              },
              {
                label: "Accuracy",
                value: readiness.accuracy,
                detail: "Auto-marked answers",
                tone: "mint" as const,
              },
              {
                label: "Practice",
                value: readiness.practice,
                detail: "Solved + checked",
                tone: "sun" as const,
              },
              {
                label: "Consistency",
                value: readiness.consistency,
                detail: "Last 14 days",
                tone: "amber" as const,
              },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-line/60 bg-deep/40 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-ink">{item.label}</span>
                  <span className="font-display font-bold text-mute">
                    {Math.round(item.value * 100)}%
                  </span>
                </div>
                <Meter value={item.value} tone={item.tone} className="mt-2" />
                <p className="mt-1 text-[11px] text-faint">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-2xl font-bold text-ink">{summary.totalSolved}</p>
            <Dumbbell size={18} className="text-accent" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Practice solved</p>
          <p className="mt-1 text-xs text-mute">
            {summary.totalRevealed} solutions revealed
          </p>
        </div>
        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-2xl font-bold text-mint">{summary.totalCorrect}</p>
            <CheckCircle2 size={18} className="text-mint" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Auto-marked correct</p>
          <p className="mt-1 text-xs text-mute">
            {summary.totalAttempts} checked · {Math.round(accuracy * 100)}% accuracy
          </p>
        </div>
        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-2xl font-bold text-sun">
              {summary.chapterActivity.reduce((sum, entry) => sum + entry.notesRead, 0)}
            </p>
            <BookOpen size={18} className="text-sun" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Chapter reads</p>
          <p className="mt-1 text-xs text-mute">
            {touched.length} of {summary.chapterActivity.length} chapters touched
          </p>
        </div>
        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-2xl font-bold text-amber">{summary.streak}</p>
            <Flame size={18} className="text-amber" />
          </div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Day streak</p>
          <p className="mt-1 text-xs text-mute">{summary.activeDays} active days total</p>
        </div>
      </section>

      <section className="panel p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Clock size={17} className="text-accent" /> Pace per chapter
            </h2>
            <p className="mt-1 text-sm text-mute">
              Average time you spent on one written practice question.
            </p>
          </div>
          <span className="chip">
            {summary.averageSeconds
              ? `Overall ${pace(summary.averageSeconds)}`
              : "No timings yet"}
          </span>
        </div>
        {summary.timedQuestions === 0 ? (
          <p className="mt-4 rounded-xl border border-line/60 bg-deep/30 p-4 text-sm text-mute">
            Start a practice set. The per-question timer will build an honest pace baseline here.
          </p>
        ) : (
          <>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              <div className="rounded-xl border border-line/60 bg-deep/30 p-3">
                <p className="font-display text-xl font-bold text-ink">{summary.timedQuestions}</p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Timed questions</p>
              </div>
              <div className="rounded-xl border border-line/60 bg-deep/30 p-3">
                <p className="font-display text-xl font-bold text-ink">
                  {Math.round(summary.practiceSeconds / 60)}m
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Total practice time</p>
              </div>
              <div className="rounded-xl border border-line/60 bg-deep/30 p-3">
                <p className="font-display text-xl font-bold text-ink">
                  {pace(summary.averageSeconds)}
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-faint">Average per question</p>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {summary.chapterActivity
                .filter((entry) => entry.averageSeconds !== null)
                .sort((a, b) => (b.averageSeconds ?? 0) - (a.averageSeconds ?? 0))
                .map((entry) => (
                  <div
                    key={entry.chapterId}
                    className="flex items-center justify-between gap-3 rounded-lg border border-line/60 bg-deep/30 px-3 py-2"
                  >
                    <span className="min-w-0 truncate text-sm text-ink">
                      {entry.no}. {entry.title}
                    </span>
                    <span className="shrink-0 text-xs text-faint">
                      {entry.timedQuestions} timed ·{" "}
                      <span className="font-semibold text-ink">{pace(entry.averageSeconds)}</span>
                    </span>
                  </div>
                ))}
            </div>
          </>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="panel min-w-0 p-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Target size={18} className="text-accent" /> Chapter by chapter
            </h2>
            <Link href="/app/chapters" className="text-xs font-semibold text-accent-soft">
              Open chapters
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {summary.chapterActivity.map((entry) => {
              const status = chapterStatus(entry);
              const quizAccuracy = entry.quizAttempts
                ? Math.round((entry.quizCorrect / entry.quizAttempts) * 100)
                : null;
              return (
                <div
                  key={entry.chapterId}
                  className="rounded-xl border border-line/60 bg-deep/30 p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {entry.no}. {entry.title}
                      </p>
                      <p className="text-[11px] text-faint">
                        ~{entry.weightage} marks · {entry.solved} solved · {entry.revealed} revealed ·{" "}
                        {quizAccuracy === null ? "no checks yet" : `${quizAccuracy}% checks`} ·{" "}
                        avg {pace(entry.averageSeconds)}
                      </p>
                    </div>
                    <span className={cn("text-[11px] font-semibold", status.tone)}>
                      {status.label}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <Meter
                      value={entry.mastery}
                      tone={
                        entry.mastery >= 0.8 ? "mint" : entry.mastery < 0.3 ? "amber" : "accent"
                      }
                    />
                    <span className="w-9 shrink-0 text-right text-[11px] font-semibold text-faint">
                      {Math.round(entry.mastery * 100)}%
                    </span>
                    <div className="flex shrink-0 gap-1">
                      <Link
                        href={`/app/chapters/${entry.chapterId}/notes`}
                        className="btn-quiet px-2 py-1 text-[11px]"
                      >
                        Notes
                      </Link>
                      <Link
                        href={`/app/practice/run?chapter=${entry.chapterId}`}
                        className="btn-quiet px-2 py-1 text-[11px]"
                      >
                        Practise
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="space-y-4">
          <section className="panel p-5">
            <div className="flex items-center gap-3">
              <Pip size={56} mood={focusList.length ? "think" : "happy"} />
              <div>
                <p className="eyebrow">Next best move</p>
                <p className="mt-1 text-sm text-mute">
                  {focusList.length
                    ? focusIsTouched
                      ? `Strengthen ${focusList[0].title} with a fresh practice set.`
                      : `Start ${focusList[0].title}, a high-weight chapter you have not touched.`
                    : "Start your highest-weight untouched chapter."}
                </p>
              </div>
            </div>
            {focusList.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {focusList.map((entry) => (
                  <li key={entry.chapterId}>
                    <Link
                      href={`/app/practice/run?chapter=${entry.chapterId}`}
                      className="flex items-center justify-between gap-2 rounded-lg border border-line/70 bg-deep/40 px-3 py-2 text-sm transition hover:border-accent/40"
                    >
                      <span className="truncate text-ink">{entry.title}</span>
                      <span className="shrink-0 text-xs font-semibold text-amber">
                        {Math.round(entry.mastery * 100)}%
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <Link href="/app/chapters" className="btn-ghost mt-4 w-full text-sm">
                Pick a chapter <ArrowRight size={14} />
              </Link>
            )}
          </section>

          <section className="panel p-5">
            <h2 className="flex items-center gap-2 font-display text-base font-bold">
              <TrendingUp size={17} className="text-mint" /> Holding up
            </h2>
            {strengths.length === 0 ? (
              <p className="mt-2 text-sm text-mute">
                Nothing measured yet. The first chapter check will populate this.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {strengths.map((entry) => (
                  <li key={entry.chapterId} className="flex items-center justify-between gap-2 text-sm">
                    <span className="truncate text-mute">{entry.title}</span>
                    <span className="shrink-0 font-semibold text-mint">
                      {Math.round(entry.mastery * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel-soft p-5">
            <h2 className="flex items-center gap-2 font-display text-sm font-bold">
              <Lightbulb size={15} className="text-sun" /> How this is scored
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-mute">
              Readiness = 34% coverage + 26% auto-marked accuracy + 24% practice volume + 16%
              consistency. Coverage counts chapters you have read, practised or checked. Accuracy
              comes only from auto-marked answers. Revealing a solution never raises mastery.
            </p>
            <p className="mt-2 text-xs text-faint">
              A handful of lucky answers cannot make a chapter secure. The estimate needs repeated,
              clean evidence.
            </p>
          </section>
        </div>
      </div>

      <section className="panel p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <ListChecks size={17} className="text-accent" /> Last 28 days
            </h2>
            <p className="mt-1 text-sm text-mute">Any practice, notes or check counts as activity.</p>
          </div>
          <span className="chip">{summary.activeDays} active days</span>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1.5 sm:grid-cols-[repeat(14,minmax(0,1fr))]">
          {summary.heatmap.map((day) => (
            <div
              key={day.date}
              role="img"
              title={`${day.label}: ${day.count} action${day.count === 1 ? "" : "s"}`}
              className={cn(
                "h-5 rounded-md border border-white/5",
                activityTone(day.count),
              )}
              aria-label={`${day.label}: ${day.count} actions`}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-faint">
          <span>Less</span>
          <span className="h-3 w-3 rounded-sm bg-white/5" />
          <span className="h-3 w-3 rounded-sm bg-accent/20" />
          <span className="h-3 w-3 rounded-sm bg-accent/40" />
          <span className="h-3 w-3 rounded-sm bg-accent/60" />
          <span className="h-3 w-3 rounded-sm bg-accent" />
          <span>More</span>
        </div>
      </section>

      <section className="panel p-5">
        <h2 className="font-display text-lg font-bold">Recent answers and activity</h2>
        {summary.recent.length === 0 ? (
          <p className="mt-2 text-sm text-mute">No activity yet. Your first chapter starts the trail.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {summary.recent.map((item) => (
              <li key={item.id} className="flex items-start gap-2.5">
                <span
                  className={cn(
                    "mt-1 h-2 w-2 shrink-0 rounded-full",
                    item.kind === "solved"
                      ? "bg-mint"
                      : item.kind === "revealed"
                        ? "bg-amber"
                        : item.kind === "quiz"
                          ? item.correct
                            ? "bg-mint"
                            : "bg-rose"
                          : "bg-accent",
                  )}
                />
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-1 text-sm text-ink">{item.label}</span>
                  <span className="flex items-center gap-1.5 text-[11px] text-faint">
                    <span className="truncate">{item.chapterTitle}</span>
                    <span aria-hidden>·</span>
                    <span>{when(item.at)}</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {focusList.length > 0 && (
        <section className="flex flex-col items-start justify-between gap-3 rounded-xl2 border border-accent/30 bg-accent/8 p-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-lg font-bold">{focusList[0].title}</p>
            <p className="text-sm text-mute">
              {recommendedPracticeCount(focusList[0].chapterId)} random questions is a useful next
              session.
            </p>
          </div>
          <Link
            href={`/app/practice/run?chapter=${focusList[0].chapterId}`}
            className="btn-primary text-sm"
          >
            Practise now <ArrowRight size={14} />
          </Link>
        </section>
      )}
    </div>
  );
}
