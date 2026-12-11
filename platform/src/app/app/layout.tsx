import { requireOnboarded } from "@/lib/auth";
import { AppNav } from "@/components/app-nav";
import { PipDock } from "@/components/pip-dock";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireOnboarded();
  return (
    <AppNav user={{ name: user.name, email: user.email, grade: user.grade }}>
      {children}
      <PipDock />
    </AppNav>
  );
}
