import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Feather,
  FlaskConical,
  ListChecks,
  Sigma,
  Sparkles,
  Target,
  Wind,
} from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import {
  chapterSubject,
  chaptersForGrade,
  SUBJECT_LABELS,
  type Chapter,
  type Grade,
} from "@/content";
import { getActivitySummary } from "@/lib/activity";
import { getChapterMastery } from "@/lib/engine";
import { chapterPracticeStats, chapterStudy, chapterWeightage } from "@/lib/study";
import { ScienceFigure } from "@/components/science-figure";
import { Pip } from "@/components/pip";
import { daysUntil, greeting } from "@/lib/utils";

export const metadata = { title: "Today — Kepler" };

const QUOTES = [
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    by: "Confucius",
  },
  {
    text: "The expert in anything was once a beginner.",
    by: "Helen Hayes",
  },
  {
    text: "A problem is a chance for you to do your best.",
    by: "Duke Ellington",
  },
  {
    text: "Mathematics is not about numbers, equations, computations or algorithms: it is about understanding.",
    by: "William Paul Thurston",
  },
  {
    text: "Quiet progress is still progress.",
    by: "Kepler",
  },
  {
    text: "You do not have to see the whole staircase. Just take the first step.",
    by: "Martin Luther King Jr.",
  },
  {
    text: "One worked example, read slowly, is worth ten rushed ones.",
    by: "Kepler",
  },
  {
    text: "Science is a way of thinking much more than it is a body of knowledge.",
    by: "Carl Sagan",
  },
];

const REMINDERS = [
  {
    title: "Go slower than feels natural",
    body: "Read one line, then look away and say it in your own words. That pause is where learning happens.",
  },
  {
    title: "Leave a clean gap",
    body: "If a step is unclear, mark the gap and move on. You can return with a calmer mind.",
  },
  {
    title: "Mistakes are information",
    body: "A wrong line tells you exactly where to look next. It is not a verdict on you.",
  },
];

function pickNextChapter(
  chapters: Chapter[],
  mastery: Map<string, { mastery: number; touched: boolean }>,
) {
  const touched = chapters
    .filter((chapter) => mastery.get(chapter.id)?.touched)
    .sort((a, b) => (mastery.get(a.id)?.mastery ?? 0) - (mastery.get(b.id)?.mastery ?? 0));
  if (touched.length) return { chapter: touched[0], reason: "needs another pass" as const };
  const untouched = [...chapters].sort(
    (a, b) => chapterWeightage(b.id) - chapterWeightage(a.id),
  );
  return { chapter: untouched[0], reason: "is untouched and high-weight" as const };
}

export default async function TodayPage() {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const examIn = daysUntil(user.examDate);
  const day = Math.floor(Date.now() / 86_400_000);
  const quote = QUOTES[day % QUOTES.length];
  const reminder = REMINDERS[day % REMINDERS.length];
  const firstName = user.name.split(" ")[0];

  const chapters = chaptersForGrade(grade);
  const [{ chaptersMap }, summary] = await Promise.all([
    getChapterMastery(user.id, grade),
    getActivitySummary(user.id, grade),
  ]);

  const masteryByChapter = new Map<string, { mastery: number; touched: boolean }>();
  for (const chapter of chapters) {
    const rows = chaptersMap.get(chapter.id) ?? [];
    const mastery = rows.length
      ? rows.reduce((sum, row) => sum + (row.evidence > 0 ? row.estimate : 0), 0) / rows.length
      : 0;
    const touched = rows.some((row) => row.evidence > 0);
    masteryByChapter.set(chapter.id, { mastery, touched });
  }

  const next = pickNextChapter(chapters, masteryByChapter);
  const nextStudy = chapterStudy(next.chapter.id);
  const nextFormula = nextStudy.formulas[0];
  const nextDiagram = nextStudy.diagrams?.[0];
  const nextStats = chapterPracticeStats(next.chapter.id);

  const lastTouched = summary.chapterActivity
    .filter((entry) => entry.lastActive)
    .sort((a, b) => (b.lastActive?.getTime() ?? 0) - (a.lastActive?.getTime() ?? 0))[0];
  const continueChapter = lastTouched
    ? chapters.find((chapter) => chapter.id === lastTouched.chapterId)
    : undefined;

  const revisionChapter = chapters[day % Math.max(1, chapters.length)];
  const revisionStudy = chapterStudy(revisionChapter.id);
  const dayFormula = revisionStudy.formulas[day % Math.max(1, revisionStudy.formulas.length)];
  const dayDiagram =
    revisionStudy.diagrams?.length
      ? revisionStudy.diagrams[day % revisionStudy.diagrams.length]
      : undefined;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">
            {greeting()} · Class {grade}
          </p>
          <p className="mt-1 text-sm text-mute">
            {firstName}, this page is deliberately quiet. Three useful things, no queue.
          </p>
        </div>
        {examIn !== null && (
          <span className="chip">
            <CalendarDays size={13} /> Exam in {examIn} days
          </span>
        )}
      </header>

      <section className="panel relative overflow-hidden p-7 sm:p-10">
        <div className="relative flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="min-w-0 max-w-xl flex-1">
            <Feather size={22} className="text-sun" />
            <blockquote className="mt-4">
              <p className="font-display text-3xl font-bold leading-snug tracking-tight sm:text-4xl">
                “{quote.text}”
              </p>
              <footer className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-faint">
                {quote.by}
              </footer>
            </blockquote>
          </div>
          <div className="-mb-4 -mr-2 flex shrink-0 justify-end sm:m-0 sm:justify-center">
            <Pip
              size={190}
              mood="calm"
              className="h-[112px] w-[112px] sm:h-[150px] sm:w-[150px] lg:h-[190px] lg:w-[190px]"
            />
          </div>
        </div>
      </section>

      <section className="panel p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Your next twenty minutes</p>
            <h2 className="mt-1 font-display text-2xl font-bold">
              {continueChapter ? "Pick up where you left off" : "Start with one honest step"}
            </h2>
          </div>
          <span className="chip">
            <Clock size={13} /> 20 minutes
          </span>
        </div>

        <div className="mt-5 grid gap-3 lg:grid-cols-3">
          <Link
            href={`/app/chapters/${next.chapter.id}/notes`}
            className="group rounded-xl2 border border-accent/35 bg-accent/8 p-4 transition hover:border-accent"
          >
            <div className="flex items-center justify-between">
              <BookOpen size={18} className="text-accent" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-soft">
                10 min
              </span>
            </div>
            <p className="mt-2 font-display font-bold">{next.chapter.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-mute">
              {SUBJECT_LABELS[chapterSubject(next.chapter)]} · {next.reason}. Read one idea and say it
              back in your own words.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-accent-soft">
              Open notes <ArrowRight size={12} />
            </span>
          </Link>

          <Link
            href={continueChapter ? `/app/practice/run?chapter=${continueChapter.id}` : `/app/practice/run?chapter=${next.chapter.id}`}
            className="group rounded-xl2 border border-line bg-deep/50 p-4 transition hover:border-mint/50"
          >
            <div className="flex items-center justify-between">
              <Sparkles size={18} className="text-mint" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
                8 min
              </span>
            </div>
            <p className="mt-2 font-display font-bold">
              {continueChapter ? `Practise ${continueChapter.title}` : `Practise ${next.chapter.title}`}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-mute">
              {nextStats.total} board-level questions in the bank; a session deals ten. Solve on paper,
              then check.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-mint">
              Start set <ArrowRight size={12} />
            </span>
          </Link>

          <Link
            href={`/app/chapters/${revisionChapter.id}/notes#formulas`}
            className="group rounded-xl2 border border-line bg-deep/50 p-4 transition hover:border-sun/50"
          >
            <div className="flex items-center justify-between">
              <Sigma size={18} className="text-sun" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
                2 min
              </span>
            </div>
            <p className="mt-2 font-display font-bold">Revise one line</p>
            <p className="mt-1 text-xs leading-relaxed text-mute">
              {dayFormula ? (
                <>
                  <span className="text-ink">{dayFormula.formula}</span> — {dayFormula.name}.
                </>
              ) : (
                "Open the formula sheet for a quick revision pass."
              )}
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-sun">
              Formula sheet <ArrowRight size={12} />
            </span>
          </Link>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="panel p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Wind size={18} />
            </span>
            <div>
              <p className="eyebrow">One calm thing</p>
              <h2 className="mt-0.5 font-display text-xl font-bold">{reminder.title}</h2>
            </div>
          </div>
          <p className="mt-4 text-base leading-relaxed text-mute">{reminder.body}</p>

          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            {[
              {
                href: `/app/chapters/${continueChapter?.id ?? next.chapter.id}/notes#concept-check`,
                icon: ListChecks,
                label: "Concept check",
                detail: "6 MCQs",
              },
              {
                href: "/app/practice/paper",
                icon: Target,
                label: "Full paper",
                detail: "80 marks",
              },
              {
                href: "/app/progress",
                icon: CheckCircle2,
                label: "Progress",
                detail: "Honest evidence",
              },
            ].map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex items-center gap-2 rounded-xl border border-line/70 bg-deep/40 px-3 py-2.5 text-sm transition hover:border-accent/40"
              >
                <action.icon size={15} className="shrink-0 text-accent" />
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-[13px] font-semibold leading-tight text-ink">
                    {action.label}
                  </span>
                  <span className="block truncate text-[11px] leading-tight text-faint">{action.detail}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {dayDiagram ? (
          <section className="panel p-4">
            <div className="flex items-center justify-between gap-2 px-2 pt-1">
              <p className="eyebrow flex items-center gap-1.5">
                <FlaskConical size={12} /> Diagram of the day
              </p>
              <Link
                href={`/app/chapters/${revisionChapter.id}/notes`}
                className="text-[11px] font-semibold text-accent-soft"
              >
                Open
              </Link>
            </div>
            <ScienceFigure
              name={dayDiagram.name}
              caption={dayDiagram.caption}
              note={dayDiagram.note}
              className="mt-2 border-0 bg-transparent p-0"
            />
          </section>
        ) : (
          <section className="panel p-6">
            <p className="eyebrow">Today’s focus</p>
            <h2 className="mt-1 font-display text-xl font-bold">{revisionChapter.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-mute">{revisionStudy.overview[0]}</p>
            <Link
              href={`/app/chapters/${revisionChapter.id}/notes`}
              className="btn-ghost mt-4 text-sm"
            >
              Read the chapter <ArrowRight size={14} />
            </Link>
          </section>
        )}
      </div>

      <section className="grid gap-3 sm:grid-cols-3">
        {REMINDERS.map((item) => (
          <article key={item.title} className="panel-soft p-5">
            <h3 className="font-display text-base font-bold">{item.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-mute">{item.body}</p>
          </article>
        ))}
      </section>

      <p className="flex items-center justify-center gap-2 pb-2 text-center text-xs text-faint">
        <Feather size={13} /> No score for opening the app. Only the work moves the needle.
      </p>
    </div>
  );
}
