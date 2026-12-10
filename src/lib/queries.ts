import { mutateDB } from "./db";
import { planDay } from "./twin-engine";
import { todayKey } from "./utils";
import type { DailyPlan, Student } from "./types";

export async function getStudentWithPlan(
  id = "maya-chen",
): Promise<{ student: Student; plan: DailyPlan }> {
  return mutateDB((db) => {
    const student = db.students.find((item) => item.id === id);
    if (!student) throw new Error("Student not found.");
    let plan = db.plans[student.id];
    if (!plan || plan.date !== todayKey()) {
      plan = planDay(student);
      db.plans[student.id] = plan;
    }
    return { student, plan };
  });
}
