import { notFound } from "next/navigation";
import { requireOnboarded } from "@/lib/auth";
import { getConcept, publicConcept, type Grade } from "@/content";
import { getMasteryMap } from "@/lib/engine";
import { LessonRunner } from "@/components/lesson-runner";

export default async function LearnPage({
  params,
  searchParams,
}: {
  params: Promise<{ conceptId: string }>;
  searchParams: Promise<{ mode?: string }>;
}) {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const { conceptId } = await params;
  const { mode } = await searchParams;

  const concept = getConcept(conceptId);
  if (!concept || concept.grade !== grade) notFound();

  const mastery = await getMasteryMap(user.id);
  const row = mastery.get(concept.id);

  const requested = mode === "review" || mode === "diagnose" ? mode : "learn";

  return (
    <LessonRunner
      kind={requested}
      concept={publicConcept(concept)}
      initialEstimate={row?.estimate ?? 0.15}
      autoStart={requested === "review" || requested === "diagnose"}
      variant={grade === 10 ? "orbit" : "guide"}
    />
  );
}
