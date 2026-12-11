import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { AuthForm } from "@/components/auth-form";
import { getCurrentUser } from "@/lib/auth";

export const metadata = { title: "Sign in — Kepler" };

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) redirect(user.onboarded ? "/app" : "/onboarding");
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Pick up where you left off: notes, a fresh practice set or a timed paper."
    >
      <AuthForm mode="login" />
    </AuthShell>
  );
}
