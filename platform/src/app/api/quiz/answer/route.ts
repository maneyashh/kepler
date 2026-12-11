import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getItem, type Grade } from "@/content";
import { recordAttempt } from "@/lib/engine";
import { coachLine } from "@/lib/math/verify";

const bodySchema = z.object({
  itemId: z.string().min(1),
  answerIndex: z.coerce.number().int().min(0).max(12),
  ms: z.coerce.number().int().min(0).max(600_000).optional(),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  try {
    const body = bodySchema.parse(await request.json());
    const found = getItem(body.itemId);
    if (!found) return NextResponse.json({ error: "Question not found." }, { status: 404 });
    const grade = (user.grade === 10 ? 10 : 9) as Grade;
    if (found.concept.grade !== grade) {
      return NextResponse.json({ error: "Question not found." }, { status: 404 });
    }
    if (found.item.type !== "mcq") {
      return NextResponse.json({ error: "Concept checks are multiple choice." }, { status: 400 });
    }

    const result = await recordAttempt({
      userId: user.id,
      runId: null,
      item: found.item,
      concept: found.concept,
      answer: String(body.answerIndex),
      hints: 0,
      ms: body.ms ?? 0,
    });

    return NextResponse.json({
      correct: result.correct,
      expected: result.expected,
      solution: result.solution,
      coach: coachLine(result.correct, 0, result.misconception ?? undefined),
      estimateAfter: result.estimateAfter,
      answerIndex: found.item.answer.index ?? null,
    });
  } catch (error) {
    console.error("quiz answer failed", error);
    return NextResponse.json({ error: "Could not check that answer." }, { status: 400 });
  }
}
