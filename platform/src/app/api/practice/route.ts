import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { chapterSubject, getChapter, type Grade } from "@/content";
import { getPracticeSeen, logEvent } from "@/lib/engine";
import {
  getChapterPracticeItems,
  recommendedPracticeCount,
  chapterPracticeStats,
} from "@/lib/study";

const bodySchema = z.object({
  chapterId: z.string().min(1),
  count: z.coerce.number().int().min(1).max(100).optional(),
});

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
    const stats = chapterPracticeStats(chapter.id);
    const recommended = Math.min(recommendedPracticeCount(), stats.total);
    const count = body.count ? Math.min(stats.total, body.count) : recommended;
    const seen = await getPracticeSeen(user.id);
    const items = getChapterPracticeItems(chapter.id, count, seen);
    if (items.length) {
      await logEvent(user.id, "practice_dealt", {
        chapterId: chapter.id,
        itemIds: items.map((item) => item.id),
      }).catch(() => undefined);
    }
    return NextResponse.json({
      chapter: { id: chapter.id, title: chapter.title, no: chapter.no, blurb: chapter.blurb },
      subject: chapterSubject(chapter),
      recommended,
      available: stats.total,
      hard: stats.total,
      items,
    });
  } catch (error) {
    console.error("practice start failed", error);
    return NextResponse.json({ error: "Could not build this practice set." }, { status: 400 });
  }
}
