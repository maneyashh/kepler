import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { answerRun } from "@/lib/engine";
import { coachLine } from "@/lib/math/verify";

const schemaBody = z.object({
  runId: z.string().min(1),
  itemId: z.string().min(1),
  answer: z.string().max(500),
  hints: z.coerce.number().int().min(0).max(3),
  ms: z.coerce.number().int().min(0).max(600_000),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  try {
    const body = schemaBody.parse(await request.json());
    const result = await answerRun({
      userId: user.id,
      runId: body.runId,
      itemId: body.itemId,
      answer: body.answer,
      hints: body.hints,
      ms: body.ms,
    });
    return NextResponse.json({
      correct: result.correct,
      expected: result.expected,
      solution: result.solution,
      misconception: result.misconception,
      coach: coachLine(result.correct, body.hints, result.misconception ?? undefined),
      estimateBefore: result.estimateBefore,
      estimateAfter: result.estimateAfter,
      nextReview: result.nextReview.toISOString(),
    });
  } catch (error) {
    console.error("answer failed", error);
    return NextResponse.json({ error: "Could not check that answer." }, { status: 400 });
  }
}
