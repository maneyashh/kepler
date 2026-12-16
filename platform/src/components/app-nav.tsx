"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  Home,
  LogOut,
  Dumbbell,
  Settings2,
  TrendingUp,
  UserRound,
} from "lucide-react";
import { AccessPanel } from "./access-panel";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/app", label: "Today", icon: Home },
  { href: "/app/chapters", label: "Chapters", icon: BookOpen },
  { href: "/app/practice", label: "Practice", icon: Dumbbell },
  { href: "/app/progress", label: "Progress", icon: TrendingUp },
];

export function AppNav({
  user,
  children,
}: {
  user: { name: string; email: string; grade: number };
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [accessOpen, setAccessOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/app" ? pathname === "/app" : pathname.startsWith(href);

  async function signOut() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-line/60 bg-void/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-shell items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link href="/app" aria-label="Kepler home">
              <Logo />
            </Link>
            <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
                    isActive(link.href)
                      ? "bg-accent/12 text-accent-soft"
                      : "text-mute hover:bg-raise hover:text-ink",
                  )}
                >
                  <link.icon size={16} />
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <span className="chip hidden sm:inline-flex">Class {user.grade}</span>
            <button
              type="button"
              onClick={() => setAccessOpen(true)}
              className="btn-ghost h-10 w-10 rounded-full p-0"
              aria-label="Reading and access options"
            >
              <Settings2 size={17} />
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-raise font-display text-sm font-bold text-ink transition hover:border-accent/50"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label={`Account menu for ${user.name}`}
              >
                {user.name.slice(0, 1).toUpperCase()}
              </button>
              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 animate-pop overflow-hidden rounded-xl2 border border-line bg-panel p-2 shadow-panel"
                >
                  <div className="px-3 py-2">
                    <p className="truncate text-sm font-bold text-ink">{user.name}</p>
                    <p className="truncate text-xs text-faint">{user.email}</p>
                  </div>
                  <Link
                    href="/app/account"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-mute transition hover:bg-raise hover:text-ink"
                  >
                    <UserRound size={15} /> Account &amp; data
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={signOut}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-mute transition hover:bg-raise hover:text-ink"
                  >
                    <LogOut size={15} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-shell px-4 pb-28 pt-6 sm:px-6 md:pb-16">
        {children}
      </main>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line/70 bg-void/95 backdrop-blur-md md:hidden"
        aria-label="Mobile"
      >
        <div className="mx-auto grid max-w-lg grid-cols-4">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-1 py-3 text-[11px] font-semibold transition",
                isActive(link.href) ? "text-accent-soft" : "text-faint",
              )}
            >
              <link.icon size={19} />
              {link.label}
            </Link>
          ))}
        </div>
      </nav>

      <AccessPanel open={accessOpen} onOpenChange={setAccessOpen} />
    </div>
  );
}
