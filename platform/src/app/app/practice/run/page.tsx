import { notFound } from "next/navigation";
import { requireOnboarded } from "@/lib/auth";
import { getChapter, type Grade } from "@/content";
import { PracticeRunner } from "@/components/practice-runner";

export const metadata = { title: "Practice session — Kepler" };

export default async function PracticeRunPage({
  searchParams,
}: {
  searchParams: Promise<{ chapter?: string; count?: string; pyq?: string }>;
}) {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const sp = await searchParams;
  const chapter = sp.chapter ? getChapter(sp.chapter) : undefined;
  if (!chapter || chapter.grade !== grade) notFound();

  const requested = Number(sp.count);
  const count =
    Number.isFinite(requested) && requested > 0 ? Math.min(30, Math.round(requested)) : undefined;

  return (
    <PracticeRunner
      chapterId={chapter.id}
      chapterTitle={chapter.title}
      count={count}
      pyqOnly={sp.pyq === "1"}
    />
  );
}
