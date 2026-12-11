import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getChapter, type Grade } from "@/content";
import {
  getChapterPracticeItems,
  recommendedPracticeCount,
  chapterPracticeStats,
} from "@/lib/study";

const bodySchema = z.object({
  chapterId: z.string().min(1),
  count: z.coerce.number().int().min(1).max(30).optional(),
  pyqOnly: z.boolean().optional(),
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
    const available = body.pyqOnly ? stats.board : stats.total;
    const requested = body.count ?? recommendedPracticeCount(chapter.id);
    const count = Math.max(1, Math.min(available, requested));
    const items = getChapterPracticeItems(chapter.id, count, body.pyqOnly);
    return NextResponse.json({
      chapter: { id: chapter.id, title: chapter.title, no: chapter.no, blurb: chapter.blurb },
      recommended: recommendedPracticeCount(chapter.id),
      available,
      pyqOnly: Boolean(body.pyqOnly),
      items,
    });
  } catch (error) {
    console.error("practice start failed", error);
    return NextResponse.json({ error: "Could not build this practice set." }, { status: 400 });
  }
}
