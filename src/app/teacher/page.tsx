import { getDB } from "@/lib/db";
import { classIllumination, clusterMisconceptions } from "@/lib/twin-engine";
import { SkipLink, TeacherHeader, Footer } from "@/components/app-shell";
import { TeacherDashboard } from "@/components/teacher-dashboard";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ground Control — Kepler" };

export default async function TeacherPage() {
  const db = await getDB();
  const students = db.students.filter((student) => db.class.studentIds.includes(student.id));
  const clusters = clusterMisconceptions(students);
  const illumination = classIllumination(students);

  return (
    <>
      <SkipLink />
      <TeacherHeader teacherClass={db.class} />
      <main id="main-content" tabIndex={-1}>
        <TeacherDashboard
          teacherClass={db.class}
          students={students}
          clusters={clusters}
          illumination={illumination}
          initialLessons={db.lessons}
          sessions={db.sessions}
        />
      </main>
      <Footer />
    </>
  );
}
