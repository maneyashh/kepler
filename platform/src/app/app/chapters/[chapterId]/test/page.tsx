import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ListChecks } from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { getChapter, type Grade } from "@/content";
import { getChapterQuiz } from "@/lib/study";
import { ConceptQuiz } from "@/components/concept-quiz";

export const metadata = { title: "Chapter check — Kepler" };

export default async function ChapterTestPage({
  params,
}: {
  params: Promise<{ chapterId: string }>;
}) {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const { chapterId } = await params;
  const chapter = getChapter(chapterId);
  if (!chapter || chapter.grade !== grade) notFound();
  const questions = getChapterQuiz(chapter.id, 10);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <Link href={`/app/chapters/${chapter.id}/notes`} className="btn-quiet text-sm">
          <ArrowLeft size={15} /> Back to notes
        </Link>
        <p className="mt-4 eyebrow">Chapter check · Chapter {chapter.no}</p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight">
          {chapter.title}
        </h1>
        <p className="mt-2 text-mute">
          {questions.length} auto-marked multiple-choice questions drawn across the chapter. Every
          answer updates your mastery.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="chip">
            <ListChecks size={13} /> {questions.length} questions
          </span>
          <span className="chip">No timer</span>
          <span className="chip">Instant feedback</span>
        </div>
      </header>

      <ConceptQuiz
        chapterId={chapter.id}
        chapterTitle={chapter.title}
        questions={questions}
        heading={`${chapter.title} full check`}
        intro="Work through every question. The engine checks the mathematics, and the explanation appears after each answer."
      />
    </div>
  );
}
