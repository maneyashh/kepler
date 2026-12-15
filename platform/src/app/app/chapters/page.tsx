import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  FlaskConical,
  ListChecks,
  Sigma,
  Sparkles,
} from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import {
  chaptersForGrade,
  chapterSubject,
  SUBJECT_BLURBS,
  SUBJECT_LABELS,
  SUBJECT_ORDER,
  subjectCountsForGrade,
  type Grade,
  type Subject,
} from "@/content";
import { getChapterMastery } from "@/lib/engine";
import { chapterPracticeStats, chapterWeightage, getChapterQuiz } from "@/lib/study";
import { Meter } from "@/components/meter";
import { cn } from "@/lib/utils";

export const metadata = { title: "Chapters — Kepler" };

function parseSubject(value?: string): Subject | "all" {
  if (value === "all") return "all";
  if (value && (SUBJECT_ORDER as string[]).includes(value)) return value as Subject;
  return "maths";
}

export default async function ChaptersPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const counts = subjectCountsForGrade(grade);
  const sp = await searchParams;
  const active = parseSubject(sp.subject);
  const all = chaptersForGrade(grade);
  const chapters = active === "all" ? all : all.filter((chapter) => chapterSubject(chapter) === active);
  const { chaptersMap } = await getChapterMastery(user.id, grade);
  const subjectTotal = all.length;

  const tabs: Array<{ key: Subject | "all"; label: string; count: number }> = [
    { key: "all", label: "All subjects", count: subjectTotal },
    ...SUBJECT_ORDER.filter((subject) => counts[subject] > 0).map((subject) => ({
      key: subject,
      label: SUBJECT_LABELS[subject],
      count: counts[subject],
    })),
  ];

  return (
    <div className="space-y-8">
      <header className="max-w-2xl">
        <p className="eyebrow">Chapters · Class {grade}</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
          Learn the chapter, not just the questions.
        </h1>
        <p className="mt-3 text-mute">
          Maths and Science share one calm loop: read the notes, see the whole chapter as a mind map,
          keep the formula sheet open, then prove it with an auto-marked check. Science chapters also
          carry short notes and the diagrams you must be able to label.
        </p>
      </header>

      <nav aria-label="Subject filter" className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Link
            key={tab.key}
            href={tab.key === "all" ? "/app/chapters?subject=all" : `/app/chapters?subject=${tab.key}`}
            className={cn(
              "chip transition",
              active === tab.key
                ? "border-accent/60 bg-accent/12 text-ink"
                : "hover:border-accent/40 hover:text-ink",
            )}
          >
            {tab.label}
            <span className="ml-1.5 text-[10px] font-bold text-faint">{tab.count}</span>
          </Link>
        ))}
      </nav>

      {active !== "all" && (
        <p className="max-w-2xl text-sm text-mute">{SUBJECT_BLURBS[active]}</p>
      )}

      <section className="grid gap-3 sm:grid-cols-4">
        {[
          { icon: BookOpen, title: "Notes", body: "Plain-language explanation and worked examples." },
          { icon: Brain, title: "Mind map", body: "The whole chapter on one screen." },
          { icon: Sigma, title: "Formula sheet", body: "Every formula, with a note on when to use it." },
          { icon: ListChecks, title: "Concept check", body: "Auto-marked MCQs at the end." },
        ].map((step, index) => (
          <div key={step.title} className="panel p-4">
            <div className="flex items-center justify-between">
              <step.icon size={19} className="text-accent" />
              <span className="font-display text-xs font-bold text-faint">0{index + 1}</span>
            </div>
            <p className="mt-2 font-display font-bold">{step.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-mute">{step.body}</p>
          </div>
        ))}
      </section>

      <div className="space-y-4">
        {chapters.map((chapter) => {
          const rows = chaptersMap.get(chapter.id) ?? [];
          const mastery = rows.length
            ? rows.reduce((sum, row) => sum + (row.evidence > 0 ? row.estimate : 0), 0) /
              rows.length
            : 0;
          const stats = chapterPracticeStats(chapter.id);
          const quizCount = getChapterQuiz(chapter.id, 6).length;
          const subject = chapterSubject(chapter);
          return (
            <article key={chapter.id} className="panel p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-faint">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold",
                        subject === "maths"
                          ? "bg-accent/12 text-accent-soft"
                          : subject === "physics"
                            ? "bg-sky/12 text-sky"
                            : subject === "chemistry"
                              ? "bg-sun/12 text-sun"
                              : "bg-mint/12 text-mint",
                      )}
                    >
                      <FlaskConical size={11} /> {SUBJECT_LABELS[subject]}
                    </span>
                    <span>Chapter {chapter.no}</span>
                    <span aria-hidden>·</span>
                    <span>~{chapterWeightage(chapter.id)} marks</span>
                    <span aria-hidden>·</span>
                    <span>
                      {stats.total} practice question{stats.total === 1 ? "" : "s"}
                    </span>
                    <span aria-hidden>·</span>
                    <span>{quizCount} concept-check MCQs</span>
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-bold">{chapter.title}</h2>
                  <p className="mt-1 text-sm text-mute">{chapter.blurb}</p>
                </div>
                <div className="w-full max-w-[180px]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-faint">Mastery</span>
                    <span className="font-display font-bold text-ink">
                      {Math.round(mastery * 100)}%
                    </span>
                  </div>
                  <Meter
                    value={mastery}
                    className="mt-2"
                    tone={mastery >= 0.8 ? "mint" : mastery < 0.3 ? "amber" : "accent"}
                  />
                  <p className="mt-1 text-[11px] text-faint">
                    {rows.filter((row) => row.evidence > 0 && row.estimate >= 0.8).length} of{" "}
                    {rows.length} ideas secure
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Link
                  href={`/app/chapters/${chapter.id}/notes`}
                  className="group rounded-xl2 border border-line bg-deep/60 p-4 transition hover:border-accent/50"
                >
                  <BookOpen size={17} className="text-accent" />
                  <p className="mt-2 font-display font-bold">Read the notes</p>
                  <p className="mt-1 text-xs text-mute">
                    {subject === "maths" ? "Explanation, examples, traps" : "Explanation, examples, diagrams"}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-accent-soft">
                    Open <ArrowRight size={12} />
                  </span>
                </Link>
                <Link
                  href={`/app/chapters/${chapter.id}/map`}
                  className="group rounded-xl2 border border-line bg-deep/60 p-4 transition hover:border-accent/50"
                >
                  <Brain size={17} className="text-violet" />
                  <p className="mt-2 font-display font-bold">Mind map</p>
                  <p className="mt-1 text-xs text-mute">See how the chapter fits together</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-accent-soft">
                    Explore <ArrowRight size={12} />
                  </span>
                </Link>
                <Link
                  href={`/app/chapters/${chapter.id}/notes#formulas`}
                  className="group rounded-xl2 border border-line bg-deep/60 p-4 transition hover:border-accent/50"
                >
                  <Sigma size={17} className="text-sun" />
                  <p className="mt-2 font-display font-bold">Formula sheet</p>
                  <p className="mt-1 text-xs text-mute">Quick revision before practice</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-accent-soft">
                    Revise <ArrowRight size={12} />
                  </span>
                </Link>
                <Link
                  href={`/app/chapters/${chapter.id}/notes#concept-check`}
                  className="group rounded-xl2 border border-accent/40 bg-accent/8 p-4 transition hover:border-accent"
                >
                  <CheckCircle2 size={17} className="text-mint" />
                  <p className="mt-2 font-display font-bold">Concept check</p>
                  <p className="mt-1 text-xs text-mute">
                    {quizCount} auto-marked question{quizCount === 1 ? "" : "s"}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-mint">
                    Prove it <ArrowRight size={12} />
                  </span>
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={`/app/chapters/${chapter.id}/notes`} className="btn-primary text-sm">
                  Start chapter <ArrowRight size={14} />
                </Link>
                <Link
                  href={`/app/practice/run?chapter=${chapter.id}`}
                  className="btn-ghost text-sm"
                >
                  <Sparkles size={14} /> Practice this chapter
                </Link>
                <span className="chip">
                  {subject === "biology"
                    ? `${stats.mcq} MCQs in the practice bank`
                    : subject === "physics"
                      ? `${stats.written} numericals in the practice bank`
                      : subject === "chemistry"
                        ? `${stats.mcq} MCQs · ${stats.written} written`
                        : `${stats.total} hard written questions`}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {chapters.length === 0 && (
        <p className="panel p-6 text-sm text-mute">No chapters in this subject yet.</p>
      )}
    </div>
  );
}
