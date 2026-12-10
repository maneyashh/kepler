import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { finishRun } from "@/lib/engine";

const schemaBody = z.object({ runId: z.string().min(1) });

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  try {
    const body = schemaBody.parse(await request.json());
    await finishRun(user.id, body.runId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("finish failed", error);
    return NextResponse.json({ error: "Could not close the session." }, { status: 400 });
  }
}
