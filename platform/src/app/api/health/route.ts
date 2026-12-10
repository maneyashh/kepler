import { NextResponse } from "next/server";
import { auditContent } from "@/lib/content-audit";

export async function GET() {
  const audit = auditContent();
  return NextResponse.json(
    {
      app: "kepler-platform",
      status: audit.ok ? "ok" : "content-issues",
      audit,
    },
    { status: audit.ok ? 200 : 500 },
  );
}
