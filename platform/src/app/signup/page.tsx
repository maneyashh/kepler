import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";
import { AuthForm } from "@/components/auth-form";
import { getCurrentUser } from "@/lib/auth";

export const metadata = { title: "Create your account — Kepler" };

export default async function SignupPage() {
  const user = await getCurrentUser();
  if (user) redirect(user.onboarded ? "/app" : "/onboarding");
  return (
    <AuthShell
      title="Start with one concept"
      subtitle="Class 9 or 10, CBSE Maths and Science. A guardian confirms the account because you are under 18."
    >
      <AuthForm mode="signup" />
    </AuthShell>
  );
}
