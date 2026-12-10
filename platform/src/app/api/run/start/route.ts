import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { startRun } from "@/lib/engine";
import { getConcept, getItem, publicConcept, stripItem, type Grade } from "@/content";

const schemaBody = z.object({
  kind: z.enum(["learn", "review", "diagnose", "worksheet"]),
  conceptId: z.string().optional(),
  chapterId: z.string().optional(),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  try {
    const body = schemaBody.parse(await request.json());
    const grade = (user.grade === 10 ? 10 : 9) as Grade;
    const { run, items } = await startRun(
      user.id,
      grade,
      body.kind,
      body.conceptId,
      body.chapterId,
    );
    const concept = body.conceptId ? getConcept(body.conceptId) : undefined;
    return NextResponse.json({
      runId: run.id,
      kind: body.kind,
      concept: concept ? publicConcept(concept) : null,
      items: items.map((item) => {
        const found = getItem(item.id);
        return {
          ...stripItem(item),
          conceptId: found?.concept.id ?? run.conceptId,
          conceptTitle: found?.concept.title ?? "Review",
        };
      }),
    });
  } catch (error) {
    console.error("start run failed", error);
    return NextResponse.json({ error: "Could not start this session." }, { status: 400 });
  }
}
