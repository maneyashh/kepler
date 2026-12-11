import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getChapter, getItem, type Grade } from "@/content";
import { getEvents, logEvent } from "@/lib/engine";

const bodySchema = z.object({
  type: z.enum([
    "notes_view",
    "formula_view",
    "practice_solved",
    "practice_revealed",
    "quiz_submitted",
    "paper_submitted",
  ]),
  chapterId: z.string().min(1),
  itemId: z.string().optional(),
  topic: z.string().max(160).optional(),
  title: z.string().max(160).optional(),
  score: z.coerce.number().int().min(0).optional(),
  total: z.coerce.number().int().min(0).optional(),
  seconds: z.coerce.number().int().min(0).max(7200).optional(),
});

const TWELVE_HOURS = 12 * 60 * 60 * 1000;

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  try {
    const body = bodySchema.parse(await request.json());
    const grade = (user.grade === 10 ? 10 : 9) as Grade;
    const chapter = getChapter(body.chapterId);
    if (!chapter || chapter.grade !== grade) {
      return NextResponse.json({ error: "Chapter not found." }, { status: 404 });
    }

    let topic = body.topic ?? null;
    if (body.itemId) {
      const found = getItem(body.itemId);
      if (!found || found.concept.chapterId !== chapter.id) {
        return NextResponse.json({ error: "Question not found in this chapter." }, { status: 404 });
      }
      topic = topic ?? found.concept.title;
    }

    // A chapter counts as "read" once per study window, not once per render.
    if (body.type === "notes_view") {
      const recent = await getEvents(user.id, 120);
      const already = recent.some((event) => {
        if (event.type !== "notes_view") return false;
        const meta = (event.meta ?? {}) as Record<string, unknown>;
        return (
          meta.chapterId === chapter.id &&
          Date.now() - new Date(event.createdAt).getTime() < TWELVE_HOURS
        );
      });
      if (already) return NextResponse.json({ ok: true, deduped: true });
    }

    await logEvent(user.id, body.type, {
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      itemId: body.itemId ?? null,
      topic,
      title: body.title ?? null,
      score: body.score ?? null,
      total: body.total ?? null,
      seconds: body.seconds ?? null,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("study event failed", error);
    return NextResponse.json({ error: "Could not save that." }, { status: 400 });
  }
}
