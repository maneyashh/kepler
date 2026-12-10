"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Accessibility,
  ArrowUpRight,
  BatteryMedium,
  LayoutDashboard,
  Rocket,
  Sprout,
  Star,
  Users,
} from "lucide-react";
import type { Student, TeacherClass } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAccessibility } from "./accessibility-provider";
import { Avatar, Logo } from "./ui";
import { PipCompanion } from "./pip-companion";
import { PipTour } from "./pip-tour";

const STUDENT_NAV = [
  { href: "/student", label: "Home", shortLabel: "Home", icon: Rocket },
  { href: "/student/map", label: "My Sky", shortLabel: "Sky", icon: Star },
  { href: "/student/insights", label: "My Growth", shortLabel: "Growth", icon: Sprout },
];

const TEACHER_NAV = [{ href: "/teacher", label: "Ground Control", icon: LayoutDashboard }];

export function SkipLink({ href = "#main-content" }: { href?: string }) {
  return (
    <a
      href={href}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:border-2 focus:border-night focus:bg-sun focus:px-4 focus:py-2 focus:text-[13px] focus:font-extrabold focus:text-night focus:shadow-pop"
    >
      Skip to content
    </a>
  );
}

function NavLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: typeof Rocket;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group inline-flex h-10 items-center gap-2 rounded-full border-2 px-4 text-[13px] font-bold transition-all",
        active
          ? "border-ink bg-sun text-ink shadow-pop"
          : "border-transparent text-muted hover:bg-panel hover:text-ink",
      )}
    >
      <Icon size={16} className={active ? "text-ink" : "text-faint group-hover:text-muted"} />
      {label}
    </Link>
  );
}

function EnergyChip({ energy }: { energy: number }) {
  return (
    <Link
      href="/student?checkin=1"
      aria-label={`${energy}/5 energy. Check in and replan today's orbit`}
      className="hidden h-10 items-center gap-2 rounded-full border-2 border-ink/10 bg-panel px-3.5 text-[12px] font-bold text-ink transition-all hover:-translate-y-0.5 hover:border-ink/25 sm:inline-flex"
      title="Check in and replan today's orbit"
    >
      <BatteryMedium size={15} className="text-teal" />
      <span className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <span
            key={index}
            className={cn("h-2 w-2 rounded-full", index < energy ? "bg-teal" : "bg-ink/10")}
          />
        ))}
      </span>
      <span className="mono">
        {energy}/5
      </span>
    </Link>
  );
}

export function StudentHeader({
  student,
  active,
}: {
  student: Student;
  active: "orbit" | "map" | "insights";
}) {
  const { setOpen } = useAccessibility();
  const router = useRouter();

  return (
    <>
      <header className="sticky top-0 z-30 border-b-2 border-ink/[0.07] bg-cream/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center gap-5 px-5 sm:px-8">
          <Logo href="/student" />
          <nav className="hidden items-center gap-1 md:flex">
            {STUDENT_NAV.map((item) => (
              <NavLink
                key={item.href}
                {...item}
                active={
                  (active === "orbit" && item.href === "/student") ||
                  (active === "map" && item.href === "/student/map") ||
                  (active === "insights" && item.href === "/student/insights")
                }
              />
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <EnergyChip energy={student.wellbeing.energy} />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Access: accessibility and learning preferences"
              className="flex h-10 items-center gap-2 rounded-full border-2 border-ink/10 bg-panel px-3.5 text-[12px] font-bold text-muted transition-all hover:-translate-y-0.5 hover:border-ink/25 hover:text-ink"
              title="Accessibility and learning preferences"
            >
              <Accessibility size={15} />
              <span className="hidden lg:inline">Access</span>
            </button>
            <Link
              href="/teacher"
              aria-label="Ground Control (teacher view)"
              className="hidden h-10 w-10 items-center justify-center rounded-full border-2 border-ink/10 bg-panel text-muted transition-all hover:-translate-y-0.5 hover:border-ink/25 hover:text-ink sm:flex"
              title="Ground Control (teacher view)"
            >
              <Users size={16} />
            </Link>
            <button
              type="button"
              onClick={() => router.push("/student?checkin=1")}
              className="flex items-center gap-2 rounded-full border-2 border-ink/10 bg-panel py-1 pl-1 pr-3 transition-all hover:-translate-y-0.5 hover:border-ink/25"
              title="Open today's check-in"
            >
              <Avatar name={student.name} hue={student.avatarHue} size={30} />
              <span className="sr-only">{student.firstName}: open today&apos;s check-in</span>
              <span aria-hidden="true" className="hidden text-[12px] font-bold text-ink sm:inline">
                {student.firstName}
              </span>
            </button>
          </div>
        </div>
      </header>
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-ink/[0.07] bg-panel/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
        <div className="mx-auto flex h-[68px] max-w-md items-center justify-around px-3">
          {STUDENT_NAV.map((item) => {
            const Icon = item.icon;
            const isActive =
              (active === "orbit" && item.href === "/student") ||
              (active === "map" && item.href === "/student/map") ||
              (active === "insights" && item.href === "/student/insights");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                aria-label={item.label}
                className={cn(
                  "flex min-w-0 flex-col items-center gap-1 rounded-2xl px-2 py-1.5 text-[10px] font-bold transition-colors sm:px-3",
                  isActive ? "bg-sun text-ink" : "text-faint",
                )}
              >
                <Icon size={19} />
                <span className="whitespace-nowrap">{item.shortLabel}</span>
              </Link>
            );
          })}
          <Link
            href="/teacher"
            aria-label="Grown-ups: teacher view"
            className="flex min-w-0 flex-col items-center gap-1 rounded-2xl px-2 py-1.5 text-[10px] font-bold text-faint sm:px-3"
          >
            <Users size={19} />
            <span className="whitespace-nowrap">Grown-ups</span>
          </Link>
        </div>
      </nav>
    </>
  );
}

export function StudentChrome({
  student,
  children,
}: {
  student: Student;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isSession = pathname.includes("/session/");
  if (isSession) return <>{children}</>;
  const active = pathname.startsWith("/student/map")
    ? "map"
    : pathname.startsWith("/student/insights")
      ? "insights"
      : "orbit";
  return (
    <>
      <SkipLink />
      <StudentHeader student={student} active={active} />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <Footer />
      <PipCompanion />
      <PipTour />
    </>
  );
}

export function TeacherHeader({
  teacherClass,
  active = "teacher",
}: {
  teacherClass: TeacherClass;
  active?: "teacher";
}) {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink/[0.07] bg-cream/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center gap-5 px-5 sm:px-8">
        <Logo href="/teacher" />
        <nav className="hidden items-center gap-1 md:flex">
          {TEACHER_NAV.map((item) => (
            <NavLink key={item.href} {...item} active={active === "teacher"} />
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden h-10 items-center gap-2 rounded-full border-2 border-teal/20 bg-mint/10 px-3.5 text-[12px] font-bold text-teal sm:inline-flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-teal" />
            Live classroom
          </span>
          <Link
            href="/student"
            className="flex h-10 items-center gap-2 rounded-full border-2 border-ink/10 bg-panel px-3.5 text-[12px] font-bold text-muted transition-all hover:-translate-y-0.5 hover:border-ink/25 hover:text-ink"
          >
            Student view
            <ArrowUpRight size={13} />
          </Link>
          <span className="flex items-center gap-2 rounded-full border-2 border-ink/10 bg-panel py-1 pl-1 pr-3">
            <Avatar name={teacherClass.teacher} hue={205} size={30} />
            <span className="hidden text-[12px] font-bold text-ink sm:inline">
              {teacherClass.teacher}
            </span>
          </span>
        </div>
      </div>
    </header>
  );
}

export function Footer({ className }: { className?: string }) {
  return (
    <footer className={cn("mx-auto w-full max-w-[1320px] px-5 pb-24 pt-10 sm:px-8 md:pb-10", className)}>
      <div className="hairline" />
      <div className="flex flex-col gap-3 pt-5 text-[11px] font-semibold text-faint sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-sun" />
          Kepler · a cozy space to learn
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/method" className="transition-colors hover:text-ink">
            How it works
          </Link>
          <Link href="/teacher" className="transition-colors hover:text-ink">
            For grown-ups
          </Link>
          <span>Made for curious minds.</span>
        </div>
      </div>
    </footer>
  );
}
