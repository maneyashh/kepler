import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Dumbbell,
  FileText,
  Flame,
  ListChecks,
  Sigma,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { chaptersForGrade, type Grade } from "@/content";
import { getActivitySummary, readinessLabel, chapterStatus } from "@/lib/activity";
import {
  chapterPracticeStats,
  chapterWeightage,
  gradeFormulaOfTheDay,
  recommendedPracticeCount,
} from "@/lib/study";
import { Ring, Meter } from "@/components/meter";
import { Pip } from "@/components/pip";
import { cn, daysUntil, greeting } from "@/lib/utils";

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

export default async function TodayPage() {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const summary = await getActivitySummary(user.id, grade);
  const chapters = chaptersForGrade(grade);
  const chapterById = new Map(chapters.map((chapter) => [chapter.id, chapter]));
  const formulaOfDay = gradeFormulaOfTheDay(grade);
  const examIn = daysUntil(user.examDate);

  const touched = summary.chapterActivity.filter(
    (entry) => entry.notesRead > 0 || entry.practiced > 0 || entry.quizAttempts > 0,
  );
  const lastActive = [...touched]
    .filter((entry) => entry.lastActive)
    .sort((a, b) => (b.lastActive?.getTime() ?? 0) - (a.lastActive?.getTime() ?? 0))[0];

  const weakest = [...touched].sort((a, b) => a.mastery - b.mastery)[0];
  const untouched = chapters
    .map((chapter) => ({
      chapter,
      activity: summary.chapterActivity.find((entry) => entry.chapterId === chapter.id)!,
    }))
    .filter(({ activity }) => !activity || activity.notesRead + activity.practiced + activity.quizAttempts === 0)
    .sort((a, b) => chapterWeightage(b.chapter.id) - chapterWeightage(a.chapter.id));

  const continueChapter =
    (lastActive && lastActive.mastery < 0.9
      ? chapterById.get(lastActive.chapterId)
      : undefined) ?? untouched[0]?.chapter ?? chapters[0];
  const focusEntry: (typeof summary.chapterActivity)[number] | undefined =
    [...touched]
      .filter((entry) => entry.chapterId !== continueChapter.id)
      .sort((a, b) => a.mastery - b.mastery)[0] ??
    weakest ??
    summary.chapterActivity
      .slice()
      .sort((a, b) => chapterWeightage(b.chapterId) - chapterWeightage(a.chapterId))[0];
  const focusChapter =
    (focusEntry ? chapterById.get(focusEntry.chapterId) : undefined) ?? chapters[0];
  const todayTotal = summary.todaySolved + summary.todayQuiz;
  const dailyTarget = 10;
  const readiness = summary.readiness;
  const focusSessionSize = Math.min(
    recommendedPracticeCount(focusChapter.id),
    chapterPracticeStats(focusChapter.id).total,
  );

  return (
    <div className="space-y-6">
      <section className="panel relative overflow-hidden p-6 sm:p-8">
        <svg
          className="decor pointer-events-none absolute right-[-30px] top-[-30px] opacity-60"
          width="300"
          height="200"
          viewBox="0 0 300 200"
          aria-hidden="true"
        >
          <ellipse cx="170" cy="100" rx="125" ry="44" fill="none" stroke="#3B4A6B" transform="rotate(-18 170 100)" />
          <ellipse cx="170" cy="100" rx="85" ry="30" fill="none" stroke="#23304A" transform="rotate(-18 170 100)" />
          <circle cx="170" cy="100" r="3.5" fill="#F2C66D" />
          <circle cx="50" cy="50" r="1.5" fill="#fff" />
          <circle cx="250" cy="60" r="1.3" fill="#64D2FF" />
        </svg>
        <div className="relative grid gap-6 lg:grid-cols-[1.5fr_auto] lg:items-center">
          <div>
            <p className="eyebrow">
              {greeting()} · Class {grade}
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {user.name.split(" ")[0]}, here is the next honest step.
            </h1>
            <p className="mt-3 max-w-xl text-mute">
              No queue, no busywork. Read one idea, practise the chapter it belongs to, and
              let the auto-marked checks tell you what actually stuck.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="chip">CBSE Maths · Standard 041</span>
              {examIn !== null && (
                <span className="chip">
                  <CalendarDays size={13} /> Exam in {examIn} days
                </span>
              )}
              <span className="chip">
                <Flame size={13} /> {summary.streak}-day streak
              </span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href={`/app/chapters/${continueChapter.id}/notes`}
                className="btn-primary"
              >
                Continue {continueChapter.title} <ArrowRight size={15} />
              </Link>
              <Link
                href={`/app/practice/run?chapter=${focusChapter.id}`}
                className="btn-ghost"
              >
                Practice {focusChapter.title}
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-5 rounded-2xl border border-line/70 bg-deep/40 p-4">
            <div className="text-center">
              <Ring value={readiness.score / 100} size={82} stroke={7} label={`${readiness.score}`} />
              <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-faint">Readiness</p>
            </div>
            <div className="space-y-2 text-sm">
              <p className="font-display text-lg font-bold text-mint">
                {readinessLabel(readiness.score)}
              </p>
              <p className="text-xs text-mute">
                Coverage {Math.round(readiness.coverage * 100)}% · Accuracy{" "}
                {Math.round(readiness.accuracy * 100)}%
              </p>
              <p className="text-xs text-faint">
                {summary.activeDays} active day{summary.activeDays === 1 ? "" : "s"} ·{" "}
                {summary.totalSolved} solved
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold">Your next 20 minutes</h2>
            <p className="text-sm text-mute">Three useful moves, chosen from your actual activity.</p>
          </div>
          <span className="chip">
            <CheckCircle2 size={13} /> {todayTotal} answered today
          </span>
        </div>
        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          <article className="panel flex flex-col p-5">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/12 text-accent">
                <BookOpen size={19} />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
                01 · Learn
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold">{continueChapter.title}</h3>
            <p className="mt-1 flex-1 text-sm text-mute">
              Read the notes, keep the formula sheet open, and work through one example. ~
              {Math.max(8, continueChapter.concepts[0]?.minutes ?? 12)} minutes.
            </p>
            <div className="mt-4 flex gap-2">
              <Link
                href={`/app/chapters/${continueChapter.id}/notes`}
                className="btn-primary flex-1 text-sm"
              >
                Open notes
              </Link>
              <Link
                href={`/app/chapters/${continueChapter.id}/map`}
                className="btn-ghost text-sm"
              >
                Map
              </Link>
            </div>
          </article>

          <article className="panel flex flex-col p-5">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-mint/12 text-mint">
                <Dumbbell size={19} />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
                02 · Practise
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold">{focusChapter.title}</h3>
            <p className="mt-1 flex-1 text-sm text-mute">
              {weakest
                ? `Your weakest touched chapter right now. A fresh set of ${focusSessionSize} questions will expose what is still shaky.`
                : `A high-weight chapter you have not started. Begin with ${focusSessionSize} random questions.`}
            </p>
            <div className="mt-4 flex gap-2">
              <Link
                href={`/app/practice/run?chapter=${focusChapter.id}`}
                className="btn-primary flex-1 text-sm"
              >
                Start practice
              </Link>
              <Link
                href={`/app/chapters/${focusChapter.id}/notes#formulas`}
                className="btn-ghost text-sm"
              >
                Formulas
              </Link>
            </div>
          </article>

          <article className="panel flex flex-col p-5">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sun/12 text-sun">
                <Sigma size={19} />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
                03 · Recall
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-bold">
              {formulaOfDay.formula?.name ?? "Formula of the day"}
            </h3>
            <p className="mt-1 font-display text-xl font-bold text-ink">
              {formulaOfDay.formula?.formula ?? "Open a chapter formula sheet"}
            </p>
            <p className="mt-1 flex-1 text-sm text-mute">
              {formulaOfDay.chapter.title}
              {formulaOfDay.formula?.note ? ` · ${formulaOfDay.formula.note}` : ""}
            </p>
            <div className="mt-4 flex gap-2">
              <Link
                href={`/app/chapters/${formulaOfDay.chapter.id}/notes#formulas`}
                className="btn-ghost flex-1 text-sm"
              >
                Formula sheet
              </Link>
              <Link
                href={`/app/chapters/${formulaOfDay.chapter.id}/notes#concept-check`}
                className="btn-primary text-sm"
              >
                Check it
              </Link>
            </div>
          </article>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <section className="panel p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <TrendingUp size={18} className="text-accent" /> Chapter momentum
            </h2>
            <Link href="/app/progress" className="text-xs font-semibold text-accent-soft">
              Full progress
            </Link>
          </div>
          <div className="mt-4 space-y-4">
            {[...summary.chapterActivity]
              .sort((a, b) => {
                const aTime = a.lastActive?.getTime() ?? 0;
                const bTime = b.lastActive?.getTime() ?? 0;
                if (aTime && bTime) return bTime - aTime;
                if (aTime) return -1;
                if (bTime) return 1;
                return b.weightage - a.weightage;
              })
              .slice(0, 6)
              .map((entry) => {
                const status = chapterStatus(entry);
                return (
                  <div key={entry.chapterId}>
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-ink">
                        {entry.no}. {entry.title}
                      </p>
                      <span className={cn("shrink-0 text-[11px] font-semibold", status.tone)}>
                        {status.label}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-3">
                      <Meter
                        value={entry.mastery}
                        tone={entry.mastery >= 0.8 ? "mint" : entry.mastery < 0.3 ? "amber" : "accent"}
                      />
                      <span className="w-8 shrink-0 text-right text-[11px] text-faint">
                        {Math.round(entry.mastery * 100)}%
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        </section>

        <div className="space-y-4">
          <section className="panel p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Clock size={17} className="text-mute" /> Recent activity
            </h2>
            {summary.recent.length === 0 ? (
              <div className="mt-3 flex items-center gap-3">
                <Pip size={54} mood="wave" />
                <p className="text-sm text-mute">
                  Nothing yet. Open a chapter and the first activity appears here.
                </p>
              </div>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {summary.recent.slice(0, 6).map((item) => (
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

          <section className="panel p-5">
            <h2 className="flex items-center gap-2 font-display text-base font-bold">
              <Target size={17} className="text-sun" /> Today&apos;s target
            </h2>
            <div className="mt-3 flex items-center gap-3">
              <Ring
                value={Math.min(1, todayTotal / dailyTarget)}
                size={56}
                stroke={5}
                label={todayTotal >= dailyTarget ? "✓" : `${todayTotal}`}
              />
              <div>
                <p className="font-display text-lg font-bold">
                  {todayTotal >= dailyTarget ? "Target met" : `${todayTotal} of ${dailyTarget}`}
                </p>
                <p className="text-xs text-mute">
                  {todayTotal >= dailyTarget
                    ? `${todayTotal} answered today. Keep going or rest — both are fine.`
                    : "Practice questions claimed + auto-marked checks answered."}
                </p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link href="/app/practice" className="btn-ghost text-xs">
                <Dumbbell size={14} /> Practice
              </Link>
              <Link href="/app/practice/paper" className="btn-ghost text-xs">
                <FileText size={14} /> Paper
              </Link>
              <Link href="/app/chapters" className="btn-ghost text-xs">
                <BookOpen size={14} /> Chapters
              </Link>
              <Link href="/app/progress" className="btn-ghost text-xs">
                <ListChecks size={14} /> Progress
              </Link>
            </div>
          </section>
        </div>
      </div>

      <p className="flex items-center justify-center gap-2 pb-2 text-center text-xs text-faint">
        <Sparkles size={13} /> Mastery is computed from auto-marked answers, never hand-set.
      </p>
    </div>
  );
}
