import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, ready, schema } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { OnboardingForm } from "@/components/onboarding-form";
import { Logo } from "@/components/logo";

export const metadata = { title: "Set up your orbit — Kepler" };

export default async function OnboardingPage() {
  const user = await requireUser();
  if (user.onboarded) redirect("/app");
  await ready();
  const rows = await db
    .select()
    .from(schema.settings)
    .where(eq(schema.settings.userId, user.id))
    .limit(1);
  const settings = rows[0];

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
        <Logo />
        <span className="text-xs uppercase tracking-[0.18em] text-faint">Setup</span>
      </header>
      <main id="main-content" className="mx-auto max-w-3xl px-5 pb-20 pt-6">
        <h1 className="font-display text-4xl font-bold tracking-tight">Let&apos;s calibrate your orbit.</h1>
        <p className="mt-3 max-w-xl text-mute">
          Three quick choices. Then Kepler builds your first plan from what you actually need.
        </p>
        <div className="mt-10">
          <OnboardingForm
            name={user.name}
            initialGrade={user.grade}
            initialExamDate={user.examDate}
            key={`${user.id}-${settings?.dyslexia ?? false}`}
          />
        </div>
      </main>
    </div>
  );
}
