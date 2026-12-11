import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  GitBranch,
  ListChecks,
  Network,
  Sparkles,
  Target,
} from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { getChapter, type Grade } from "@/content";
import { chapterStudy, chapterWeightage, recommendedPracticeCount } from "@/lib/study";

export const metadata = { title: "Mind map — Kepler" };

const TONES = ["border-accent/40", "border-mint/40", "border-sun/40", "border-violet/40"];

export default async function MapPage({
  params,
}: {
  params: Promise<{ chapterId: string }>;
}) {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const { chapterId } = await params;
  const chapter = getChapter(chapterId);
  if (!chapter || chapter.grade !== grade) notFound();
  const study = chapterStudy(chapter.id);

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Mind map · Chapter {chapter.no}</p>
          <h1 className="mt-1 font-display text-4xl font-bold tracking-tight">
            {chapter.title}
          </h1>
          <p className="mt-2 max-w-2xl text-mute">
            One screen for the whole chapter. Start at the centre, then revise each branch.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/app/chapters/${chapter.id}/notes`} className="btn-ghost text-sm">
            <BookOpen size={15} /> Notes
          </Link>
          <Link
            href={`/app/chapters/${chapter.id}/notes#concept-check`}
            className="btn-primary text-sm"
          >
            <ListChecks size={15} /> Concept check
          </Link>
        </div>
      </header>

      <section className="panel relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20" />
          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/10" />
        </div>
        <div className="relative mx-auto max-w-lg text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/12 text-accent">
            <Network size={24} />
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold">{chapter.title}</h2>
          <p className="mt-1 text-sm text-mute">{chapter.blurb}</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <span className="chip">
              <Target size={13} /> ~{chapterWeightage(chapter.id)} marks
            </span>
            <span className="chip">
              <GitBranch size={13} /> {study.branches.length} branches
            </span>
            <span className="chip">
              <Sparkles size={13} /> {chapter.concepts.length} ideas
            </span>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {study.branches.map((branch, index) => (
          <article
            key={branch.title}
            className={`panel border-l-4 p-5 ${TONES[index % TONES.length]}`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold">{branch.title}</h3>
              <span className="font-display text-xs font-bold text-faint">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <ul className="mt-3 space-y-1.5">
              {branch.leaves.map((leaf) => (
                <li key={leaf} className="flex items-start gap-2 text-sm text-mute">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                  {leaf}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {study.examTips.length > 0 && (
        <section className="panel p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold">Use the map like a revision checklist</h2>
          <ol className="mt-3 space-y-2 text-sm leading-relaxed text-mute">
            {study.examTips.map((tip, index) => (
              <li key={tip} className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sun/12 text-[10px] font-bold text-sun">
                  {index + 1}
                </span>
                {tip}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="panel p-5 sm:p-6">
        <h2 className="font-display text-lg font-bold">Jump into a concept</h2>
        <p className="mt-1 text-sm text-mute">
          Each idea opens the full explanation and worked example in the notes.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {chapter.concepts.map((concept) => (
            <Link
              key={concept.id}
              href={`/app/chapters/${chapter.id}/notes#${concept.id}`}
              className="chip transition hover:border-accent/50 hover:text-ink"
            >
              {concept.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-3 rounded-xl2 border border-accent/30 bg-accent/8 p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-bold">Now test the connections.</p>
          <p className="text-sm text-mute">
            A short auto-marked check, then {recommendedPracticeCount(chapter.id)} random questions.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/app/chapters/${chapter.id}/notes#concept-check`}
            className="btn-primary text-sm"
          >
            Concept check <ArrowRight size={14} />
          </Link>
          <Link href={`/app/practice/run?chapter=${chapter.id}`} className="btn-ghost text-sm">
            Practice
          </Link>
        </div>
      </section>
    </div>
  );
}
