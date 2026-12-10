import { NextResponse } from "next/server";
import { resetDB } from "@/lib/db";

export async function POST() {
  try {
    const db = await resetDB();
    return NextResponse.json({ ok: true, students: db.students.length });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Could not reset demo." },
      { status: 500 },
    );
  }
}
