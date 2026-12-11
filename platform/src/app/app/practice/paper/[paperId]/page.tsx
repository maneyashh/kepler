import { notFound } from "next/navigation";
import { requireOnboarded } from "@/lib/auth";
import type { Grade } from "@/content";
import { getPaperMeta } from "@/lib/papers";
import { PaperRunner } from "@/components/paper-runner";

export const metadata = { title: "Timed paper — Kepler" };

export default async function PaperPage({
  params,
}: {
  params: Promise<{ paperId: string }>;
}) {
  const user = await requireOnboarded();
  const grade = (user.grade === 10 ? 10 : 9) as Grade;
  const { paperId } = await params;
  const paper = getPaperMeta(paperId);
  if (!paper || paper.grade !== grade) notFound();

  return <PaperRunner paperId={paper.id} paperTitle={paper.title} />;
}
