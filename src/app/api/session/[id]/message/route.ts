import { NextResponse } from "next/server";
import { z } from "zod";
import { mutateDB } from "@/lib/db";
import { tutorTurn } from "@/lib/tutor";

const schema = z.object({ text: z.string().min(1).max(800) });

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const body = schema.parse(await request.json());
    const session = await mutateDB(async (db) => {
      const stored = db.sessions.find((item) => item.id === id);
      if (!stored) throw new Error("Session not found.");
      if (stored.completedAt) throw new Error("This orbit is already complete.");
      const student = db.students.find((item) => item.id === stored.studentId);
      if (!student) throw new Error("Student not found.");

      const turn = await tutorTurn(student, stored, stored.mission, body.text);
      stored.messages.push(turn.studentMessage, turn.tutorMessage);
      stored.phase = turn.tutorMessage.phase ?? stored.phase;
      stored.lastSignal = turn.signal;
      if (turn.note) stored.notes.push(turn.note);
      return stored;
    });
    return NextResponse.json({ ok: true, session });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Tutor unavailable." },
      { status: 400 },
    );
  }
}
