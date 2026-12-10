import { notFound } from "next/navigation";
import { requireOnboarded } from "@/lib/auth";
import { getChapter, type Grade } from "@/content";
import { LessonRunner } from "@/components/lesson-runner";

export const metadata = { title: "Diagnose — Kepler" };

export default async function DiagnosePage({
  params,
}: {
  params: Promise<{ chapterId: string }>;
}) {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const { chapterId } = await params;
  const chapter = chapterId === "all" ? null : getChapter(chapterId);

  if (chapterId !== "all" && (!chapter || chapter.grade !== grade)) notFound();

  return (
    <LessonRunner
      kind="diagnose"
      concept={null}
      chapterId={chapter?.id}
      variant={grade === 10 ? "orbit" : "guide"}
    />
  );
}
