import Link from "next/link";
import { ArrowRight, FileText, FlaskConical, Layers, Timer } from "lucide-react";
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
import { chapterPracticeStats, chapterWeightage } from "@/lib/study";
import { Meter } from "@/components/meter";
import { cn } from "@/lib/utils";

export const metadata = { title: "Practice — Kepler" };

function parseSubject(value?: string): Subject | "all" {
  if (value === "all") return "all";
  if (value && (SUBJECT_ORDER as string[]).includes(value)) return value as Subject;
  return "maths";
}

function practiceLine(subject: Subject, stats: ReturnType<typeof chapterPracticeStats>) {
  if (subject === "biology") return `${stats.mcq} auto-marked MCQs`;
  if (subject === "physics") return `${stats.written} numericals and quantitative questions`;
  if (subject === "chemistry") return `${stats.mcq} MCQs · ${stats.written} written`;
  return `${stats.total} hard written-answer questions`;
}

export default async function PracticePage({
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

  const tabs: Array<{ key: Subject | "all"; label: string; count: number }> = [
    { key: "all", label: "All subjects", count: all.length },
    ...SUBJECT_ORDER.filter((subject) => counts[subject] > 0).map((subject) => ({
      key: subject,
      label: SUBJECT_LABELS[subject],
      count: counts[subject],
    })),
  ];

  return (
    <div className="space-y-8">
      <header className="max-w-2xl">
        <p className="eyebrow">Practice · Class {grade}</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
          Pick a chapter. Every question is board-level.
        </h1>
        <p className="mt-3 text-mute">
          Sessions deal ten questions at a time. Maths is hard written-answer work, Biology is
          auto-marked MCQ practice, Chemistry mixes objective and written questions, and Physics is
          numerical throughout. New sets keep serving questions you have not seen yet.
        </p>
      </header>

      <section
        className="panel flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
        style={{ borderColor: "rgba(242,198,109,.35)" }}
      >
        <div className="flex items-start gap-4">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
            style={{ background: "rgba(242,198,109,.12)", color: "#F2C66D" }}
          >
            <FileText size={22} />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold">Full sample paper</h2>
            <p className="mt-1 max-w-xl text-sm text-mute">
              A harder board-pattern paper: 15 minutes reading, then 3 hours writing. Timer is
              real, and the paper is collected at the end. Maths and Science papers are separate.
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="chip">
                <Timer size={13} /> 15 + 180 minutes
              </span>
              <span className="chip">
                <Layers size={13} /> 80 marks · 5 sections
              </span>
            </div>
          </div>
        </div>
        <Link href="/app/practice/paper" className="btn-primary shrink-0">
          Open a paper <ArrowRight size={15} />
        </Link>
      </section>

      <nav aria-label="Subject filter" className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Link
            key={tab.key}
            href={tab.key === "all" ? "/app/practice?subject=all" : `/app/practice?subject=${tab.key}`}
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

      {active !== "all" && <p className="max-w-2xl text-sm text-mute">{SUBJECT_BLURBS[active]}</p>}

      <section>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold">
              {active === "all" ? "All chapters" : `${SUBJECT_LABELS[active]} chapters`} · Class{" "}
              {grade}
            </h2>
            <p className="mt-1 text-sm text-mute">Ten questions per session, no repeats until the bank cycles.</p>
          </div>
          <span className="chip">{chapters.length} chapters</span>
        </div>

        <div className="mt-4 space-y-3">
          {chapters.map((chapter) => {
            const stats = chapterPracticeStats(chapter.id);
            const rows = chaptersMap.get(chapter.id) ?? [];
            const mastery = rows.length
              ? rows.reduce((sum, row) => sum + (row.evidence > 0 ? row.estimate : 0), 0) /
                rows.length
              : 0;
            const subject = chapterSubject(chapter);
            return (
              <article key={chapter.id} className="panel p-5 transition hover:border-accent/40">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 flex-1">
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
                      <span>{chapterWeightage(chapter.id)} marks in boards</span>
                      <span aria-hidden>·</span>
                      <span>{practiceLine(subject, stats)}</span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold">{chapter.title}</h3>
                    <p className="mt-1 text-sm text-mute">{chapter.blurb}</p>
                    <div className="mt-3 flex max-w-sm items-center gap-3">
                      <Meter
                        value={mastery}
                        tone={mastery >= 0.8 ? "mint" : mastery < 0.3 ? "amber" : "accent"}
                      />
                      <span className="w-10 shrink-0 text-right text-xs font-semibold text-faint">
                        {Math.round(mastery * 100)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex shrink-0">
                    <Link
                      href={`/app/practice/run?chapter=${chapter.id}`}
                      className="btn-primary text-sm"
                    >
                      Practice <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {chapters.length === 0 && (
          <p className="panel mt-4 p-6 text-sm text-mute">No chapters in this subject yet.</p>
        )}
      </section>
    </div>
  );
}
