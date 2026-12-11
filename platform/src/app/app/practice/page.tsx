import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Layers,
  Timer,
  Zap,
} from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { chaptersForGrade, type Grade } from "@/content";
import { getChapterMastery } from "@/lib/engine";
import {
  chapterPracticeStats,
  chapterWeightage,
  recommendedPracticeCount,
} from "@/lib/study";
import { Meter } from "@/components/meter";
import { cn } from "@/lib/utils";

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
          Pick a chapter. The questions are random.
        </h1>
        <p className="mt-3 text-mute">
          High-pick board-style questions first, then verified bank questions to fill the set. No
          topic picking, no repeated pattern — just the chapter the way an exam mixes it.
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
              15 minutes of reading time, then 3 hours of writing. The timer is real: at the end,
              the paper is collected and no longer shown.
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

      <section className="grid gap-3 sm:grid-cols-3">
        {[
          {
            icon: Zap,
            title: "Board-style first",
            body: "Curated CBSE-pattern questions are prioritised, then the verified bank fills the rest.",
          },
          {
            icon: BookOpen,
            title: "Reveal after a real attempt",
            body: "Solve on paper. Claim it, or reveal the worked solution — there is no fake score.",
          },
          {
            icon: CheckCircle2,
            title: "Auto-marked checks",
            body: "The concept check in each chapter is marked by the maths engine and updates mastery.",
          },
        ].map((item) => (
          <div key={item.title} className="panel p-4">
            <item.icon size={19} className="text-accent" />
            <p className="mt-2 font-display font-bold">{item.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-mute">{item.body}</p>
          </div>
        ))}
      </section>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold">Chapters · Class {grade}</h2>
            <p className="mt-1 text-sm text-mute">
              Session size grows with board weightage. Every set is drawn fresh.
            </p>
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
            const recommended = Math.min(recommendedPracticeCount(chapter.id), stats.total);
            const boardOnly = stats.board;
            return (
              <article
                key={chapter.id}
                className="panel p-5 transition hover:border-accent/40"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-faint">
                      <span>Chapter {chapter.no}</span>
                      <span aria-hidden>·</span>
                      <span>{chapterWeightage(chapter.id)} marks in boards</span>
                      <span aria-hidden>·</span>
                      <span>{stats.total} questions</span>
                      <span aria-hidden>·</span>
                      <span>{stats.curated} board-style</span>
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
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Link
                      href={`/app/practice/run?chapter=${chapter.id}`}
                      className="btn-primary text-sm"
                    >
                      Practice {recommended} <ArrowRight size={14} />
                    </Link>
                    {boardOnly > 0 && (
                      <Link
                        href={`/app/practice/run?chapter=${chapter.id}&pyq=1`}
                        className="btn-ghost text-sm"
                      >
                        Board-style only
                      </Link>
                    )}
                    <Link
                      href={`/app/chapters/${chapter.id}/notes`}
                      className={cn("btn-quiet text-sm")}
                    >
                      Notes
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
