import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getStudent, mutateDB } from "@/lib/db";
import { planDay } from "@/lib/twin-engine";
import { todayKey } from "@/lib/utils";
import { StudentHome } from "@/components/student-home";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "My orbit — Kepler" };

export default async function StudentPage({
  searchParams,
}: {
  searchParams: Promise<{ checkin?: string }>;
}) {
  const params = await searchParams;
  const student = await getStudent("maya-chen");
  if (!student) notFound();

  const plan = await mutateDB((db) => {
    const stored = db.students.find((item) => item.id === student.id);
    if (!stored) throw new Error("Student not found.");
    let current = db.plans[stored.id];
    if (!current || current.date !== todayKey()) {
      current = planDay(stored);
      db.plans[stored.id] = current;
    }
    return current;
  });

  return (
    <StudentHome
      student={student}
      plan={plan}
      initialCheckIn={params.checkin === "1"}
    />
  );
}
