import Link from "next/link";
import { ArrowRight, FileText, Layers, Timer } from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { chaptersForGrade, type Grade } from "@/content";
import { getChapterMastery } from "@/lib/engine";
import { chapterPracticeStats, chapterWeightage } from "@/lib/study";
import { Meter } from "@/components/meter";

export const metadata = { title: "Practice — Kepler" };

export default async function PracticePage() {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const chapters = chaptersForGrade(grade);
  const { chaptersMap } = await getChapterMastery(user.id, grade);

  return (
    <div className="space-y-8">
      <header className="max-w-2xl">
        <p className="eyebrow">Practice · Class {grade}</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
          Pick a chapter. Every question is board-level.
        </h1>
        <p className="mt-3 text-mute">
          Every chapter now has 100 hard written-answer questions. Each session deals 10 at random
          from 3, 4 and 5-mark board work, and new sets keep serving questions you have not seen yet.
          Solve on paper, then claim it or read the worked solution.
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
              real, and the paper is collected at the end.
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

      <section>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold">Chapters · Class {grade}</h2>
            <p className="mt-1 text-sm text-mute">100 hard questions per chapter, 10 per session.</p>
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
            return (
              <article key={chapter.id} className="panel p-5 transition hover:border-accent/40">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-faint">
                      <span>Chapter {chapter.no}</span>
                      <span aria-hidden>·</span>
                      <span>{chapterWeightage(chapter.id)} marks in boards</span>
                      <span aria-hidden>·</span>
                      <span>{stats.total} hard questions</span>
                      <span aria-hidden>·</span>
                      <span>
                        {stats.three}×3 · {stats.four}×4 · {stats.five}×5
                      </span>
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
      </section>
    </div>
  );
}
