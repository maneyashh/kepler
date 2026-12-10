import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSession, getStudent } from "@/lib/db";
import { SessionView } from "@/components/session-view";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const session = await getSession(id);
  return {
    title: session ? `${session.mission.title} — Kepler` : "Mission — Kepler",
  };
}

export default async function SessionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession(id);
  if (!session) notFound();
  const student = await getStudent(session.studentId);
  if (!student) notFound();
  return <SessionView student={student} session={session} />;
}
