import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Lightbulb,
  ListChecks,
  Sigma,
  Sparkles,
  Target,
  TriangleAlert,
} from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { chapterSubject, getChapter, SUBJECT_LABELS, type Grade } from "@/content";
import {
  chapterPracticeStats,
  chapterStudy,
  chapterWeightage,
  getChapterQuiz,
  recommendedPracticeCount,
} from "@/lib/study";
import { ConceptQuiz } from "@/components/concept-quiz";
import { StudyTracker } from "@/components/study-tracker";
import { ScienceFigure } from "@/components/science-figure";

export const metadata = { title: "Chapter notes — Kepler" };

export default async function NotesPage({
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
  const quiz = getChapterQuiz(chapter.id, 6);
  const stats = chapterPracticeStats(chapter.id);
  const recommended = Math.min(recommendedPracticeCount(), stats.total);
  const subject = chapterSubject(chapter);
  const subjectLabel = SUBJECT_LABELS[subject];

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <StudyTracker chapterId={chapter.id} type="notes_view" title={chapter.title} />

      <header className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow">
              {subjectLabel} notes · Chapter {chapter.no}
            </p>
            <h1 className="mt-1 font-display text-4xl font-bold tracking-tight">
              {chapter.title}
            </h1>
            <p className="mt-2 max-w-2xl text-mute">{chapter.blurb}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href={`/app/chapters/${chapter.id}/map`} className="btn-ghost text-sm">
              <Brain size={15} /> Mind map
            </Link>
            <Link
              href={`/app/chapters/${chapter.id}/notes#concept-check`}
              className="btn-primary text-sm"
            >
              <ListChecks size={15} /> Concept check
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="chip">
            <Target size={13} /> ~{chapterWeightage(chapter.id)} marks in boards
          </span>
          <span className="chip">
            <BookOpen size={13} /> {chapter.concepts.length} ideas
          </span>
          <span className="chip">
            <Sparkles size={13} /> {stats.total} practice questions
          </span>
          <span className="chip">
            <Sigma size={13} /> {study.formulas.length} formulas
          </span>
        </div>
      </header>

      <section className="panel p-6 sm:p-8">
        <p className="eyebrow">The big picture</p>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-mute">
          {study.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {(study.shortNotes?.length ?? 0) > 0 && (
        <section className="panel p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 font-display text-xl font-bold">
                <Sparkles size={19} className="text-violet" /> Last-minute revision
              </h2>
              <p className="mt-1 text-sm text-mute">
                The whole chapter compressed into the lines worth reading the night before.
              </p>
            </div>
            <span className="chip">Short notes</span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {study.shortNotes!.map((note) => (
              <div key={note.heading} className="rounded-xl border border-line/70 bg-deep/40 p-4">
                <h3 className="font-display text-sm font-bold text-ink">{note.heading}</h3>
                <ul className="mt-2 space-y-2">
                  {note.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs leading-relaxed text-mute">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {(study.diagrams?.length ?? 0) > 0 && (
        <section>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
                <Target size={20} className="text-rose" /> Diagrams you must be able to draw
              </h2>
              <p className="mt-1 text-sm text-mute">
                Trace each one once with the labels covered, then check what you missed.
              </p>
            </div>
            <span className="chip">{study.diagrams!.length} labelled figures</span>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {study.diagrams!.map((diagram) => (
              <ScienceFigure
                key={diagram.name}
                name={diagram.name}
                caption={diagram.caption}
                note={diagram.note}
              />
            ))}
          </div>
        </section>
      )}

      {study.keyIdeas.length > 0 && (
        <section className="panel p-6 sm:p-8">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <CheckCircle2 size={19} className="text-mint" /> What you must know
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {study.keyIdeas.map((idea, index) => (
              <li key={idea} className="flex items-start gap-3 rounded-xl border border-line/60 bg-deep/40 p-3 text-sm leading-relaxed text-mute">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint/10 font-display text-[11px] font-bold text-mint">
                  {index + 1}
                </span>
                {idea}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="formulas" className="scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
              <Sigma size={20} className="text-sun" /> {subject === "maths" ? "Formula sheet" : "Formulas and key relations"}
            </h2>
            <p className="mt-1 text-sm text-mute">
              Keep this open while you practise. Each line has a note on when it applies.
            </p>
          </div>
          <Link href={`/app/practice/run?chapter=${chapter.id}`} className="btn-ghost text-sm">
            Practise {recommended} <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {study.formulas.map((formula) => (
            <div key={`${formula.name}-${formula.formula}`} className="panel p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                {formula.name}
              </p>
              <p className="mt-2 font-display text-lg font-bold text-ink">{formula.formula}</p>
              {formula.note && <p className="mt-1 text-xs leading-relaxed text-mute">{formula.note}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
            <BookOpen size={20} className="text-accent" /> Concept walkthroughs
          </h2>
          <p className="mt-1 text-sm text-mute">
            The explanation, one worked example, and the trap that catches most students.
          </p>
        </div>
        {chapter.concepts.map((concept, index) => (
          <article
            key={concept.id}
            id={concept.id}
            className="panel scroll-mt-24 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                  Idea {index + 1} of {chapter.concepts.length} · {concept.code}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold">{concept.title}</h3>
              </div>
              <span className="chip">{concept.minutes} min</span>
            </div>

            <div className="mt-3 rounded-xl border border-accent/25 bg-accent/8 p-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-soft">
                You can
              </p>
              <p className="mt-1 text-sm text-ink">{concept.outcome}</p>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-mute">{concept.why}</p>

            <div className="mt-4 rounded-xl border border-line/70 bg-deep/40 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                Worked example
              </p>
              <p className="mt-1 font-display text-base text-ink">{concept.worked.problem}</p>
              <ol className="mt-3 space-y-2 text-sm leading-relaxed text-mute">
                {concept.worked.steps.map((step, stepIndex) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-[10px] font-bold text-accent-soft">
                      {stepIndex + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <p className="mt-3 rounded-lg border border-mint/30 bg-mint/8 px-3 py-2 text-sm font-semibold text-mint">
                Answer: {concept.worked.answer}
              </p>
            </div>

            {concept.misconceptions.length > 0 && (
              <div className="mt-4 space-y-2">
                {concept.misconceptions.map((trap) => (
                  <div
                    key={trap.code}
                    className="rounded-lg border border-amber/25 bg-amber/8 p-3 text-sm leading-relaxed text-mute"
                  >
                    <p className="flex items-start gap-2">
                      <TriangleAlert size={15} className="mt-0.5 shrink-0 text-amber" />
                      <span>
                        <b className="text-amber">Trap:</b> {trap.desc}
                      </span>
                    </p>
                    <p className="mt-1 pl-6">
                      <b className="text-mint">Fix:</b> {trap.repair}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}
      </section>

      {study.examTips.length > 0 && (
        <section className="panel p-6 sm:p-8">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <Lightbulb size={19} className="text-sun" /> Exam-room tips
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-mute">
            {study.examTips.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />
                {tip}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="concept-check" className="scroll-mt-24">
        <div className="mb-3">
          <h2 className="flex items-center gap-2 font-display text-2xl font-bold">
            <ListChecks size={20} className="text-mint" /> Concept check
          </h2>
          <p className="mt-1 text-sm text-mute">
            {quiz.length} quick MCQs. Marked automatically, not self-reported.
          </p>
        </div>
        <ConceptQuiz
          chapterId={chapter.id}
          chapterTitle={chapter.title}
          questions={quiz}
          heading={`${chapter.title} concept check`}
          intro="Answer each question. Wrong answers show the idea to repair, and every response updates your mastery."
        />
      </section>

      <section className="no-print panel flex flex-col items-start justify-between gap-3 p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-bold">Ready to make it stick?</p>
          <p className="text-sm text-mute">
            Practise {recommended} random questions, then try a full timed paper.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/app/practice/run?chapter=${chapter.id}`} className="btn-primary">
            Practise this chapter <ArrowRight size={15} />
          </Link>
          <Link href={`/app/chapters/${chapter.id}/map`} className="btn-ghost">
            See the mind map
          </Link>
        </div>
      </section>
    </div>
  );
}
