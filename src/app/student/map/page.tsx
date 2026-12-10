import { getStudentWithPlan } from "@/lib/queries";
import { SkyView } from "@/components/sky-view";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "My sky — Kepler" };

export default async function MapPage({
  searchParams,
}: {
  searchParams: Promise<{ concept?: string }>;
}) {
  const params = await searchParams;
  const { student, plan } = await getStudentWithPlan("maya-chen");
  return <SkyView student={student} plan={plan} initialConcept={params.concept} />;
}
