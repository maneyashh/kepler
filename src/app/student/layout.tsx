import { notFound } from "next/navigation";
import { getStudent } from "@/lib/db";
import { AccessibilityProvider } from "@/components/accessibility-provider";
import { StudentChrome } from "@/components/app-shell";

export const dynamic = "force-dynamic";

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const student = await getStudent("maya-chen");
  if (!student) notFound();
  return (
    <AccessibilityProvider initialSettings={student.accessibility} studentId={student.id}>
      <StudentChrome student={student}>{children}</StudentChrome>
    </AccessibilityProvider>
  );
}
