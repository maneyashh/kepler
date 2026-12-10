"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Clock3, Sparkles, Star } from "lucide-react";
import type { Concept, Student } from "@/lib/types";
import { StarMap } from "./star-map";
import { Ring } from "./ui";
import { Logo } from "./ui";
import { Pip } from "./mascot";

export function LandingHero({ student, concepts }: { student: Student; concepts: Concept[] }) {
  const router = useRouter();
  const activeMisconceptions = student.twin.misconceptions.filter(
    (item) => item.status !== "repaired",
  );

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 starfield opacity-70 decorative" />
      <div className="relative mx-auto max-w-[1320px] px-5 pb-16 pt-6 sm:px-8 lg:pb-24">
        <header className="flex items-center justify-between">
          <Logo href="/" />
          <nav className="hidden items-center gap-3 md:flex">
            <Link
              href="/method"
              className="rounded-full px-4 py-2 text-[13px] font-bold text-muted transition-colors hover:bg-panel hover:text-ink"
            >
              How it works
            </Link>
            <Link
              href="/teacher"
              className="rounded-full px-4 py-2 text-[13px] font-bold text-muted transition-colors hover:bg-panel hover:text-ink"
            >
              For grown-ups
            </Link>
            <Link href="/student" className="btn btn-primary h-10 px-5 text-[13px]">
              Enter the demo
              <ArrowRight size={14} />
            </Link>
          </nav>
          <Link href="/student" className="btn btn-primary h-10 px-4 text-[12px] md:hidden">
            Enter
            <ArrowRight size={13} />
          </Link>
        </header>

        <div className="grid items-center gap-12 pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:pt-20">
          <div className="animate-fade-up">
            <div className="flex items-center gap-3">
              <Pip size={86} mood="wave" className="shrink-0 animate-float" />
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border-2 border-sun/60 bg-sun/20 px-3.5 py-1.5 text-[11.5px] font-extrabold text-ink">
                  <Sparkles size={13} className="text-gold" />
                  A friendly learning buddy
                </div>
                <p className="mt-2 text-[12px] font-bold text-muted">
                  Hi, I&apos;m Pip. I&apos;ll show you around.
                </p>
              </div>
            </div>
            <h1 className="display mt-6 max-w-[620px] text-[52px] leading-[0.98] text-ink sm:text-[66px] lg:text-[76px]">
              Every mind has
              <br />
              its own <span className="text-gold">orbit.</span>
            </h1>
            <p className="mt-6 max-w-[520px] text-[16px] font-semibold leading-[1.75] text-muted">
              Kepler notices how you learn, finds the tricky bits, and plans a day that fits your
              energy. No pressure. No leaderboard. Just your own pace.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/student" className="btn btn-primary h-12 px-6 text-[15px]">
                Meet Maya
                <ArrowRight size={16} />
              </Link>
              <Link href="/teacher" className="btn btn-ghost h-12 px-6 text-[15px]">
                For grown-ups
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] font-bold text-muted">
              <span className="inline-flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal/15 text-teal">
                  <Star size={12} fill="currentColor" />
                </span>
                Finds tricky bits
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sun/25 text-gold">
                  <Sparkles size={12} />
                </span>
                Fits your energy
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lav/20 text-lav">
                  <Star size={12} />
                </span>
                Made for every mind
              </span>
            </div>
          </div>

          <div className="relative animate-fade-in [animation-delay:180ms]">
            <div className="panel relative h-[450px] overflow-hidden sm:h-[510px] lg:h-[550px]">
              <div className="absolute inset-0 bg-gradient-to-b from-[#101736] via-[#0c0f23] to-[#171029]" />
              <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 pt-5">
                <div>
                  <div className="label">Maya&apos;s sky</div>
                  <div className="mt-1 text-[13px] font-bold text-ink">
                    A map of what she knows
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-teal/20 bg-panel px-2.5 py-1 text-[10.5px] font-extrabold text-teal">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
                  live buddy
                </span>
              </div>
              <div className="absolute inset-0 pt-16">
                <StarMap
                  concepts={concepts}
                  mastery={student.twin.mastery}
                  misconceptions={student.twin.misconceptions}
                  onSelect={() => router.push("/student")}
                  showLabels
                  className="opacity-95"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-panel via-panel/90 to-transparent px-5 pb-5 pt-16">
                <div className="flex items-end justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Ring value={student.twin.illumination} size={58} stroke={5}>
                      <span className="mono text-[13px] font-extrabold text-ink">
                        {student.twin.illumination}%
                      </span>
                    </Ring>
                    <div>
                      <div className="text-[13px] font-extrabold text-ink">Maya&apos;s buddy</div>
                      <div className="mt-0.5 text-[11px] font-semibold text-muted">
                        {activeMisconceptions.length} tricky{" "}
                        {activeMisconceptions.length === 1 ? "star" : "stars"} ·{" "}
                        {student.wellbeing.availableMinutes} min today
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/student"
                    className="hidden items-center gap-1.5 text-[12px] font-extrabold text-gold transition-opacity hover:opacity-75 sm:inline-flex"
                  >
                    Open map <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="absolute -left-5 top-24 hidden animate-float items-center gap-2.5 rounded-2xl border-2 border-rose/20 bg-panel px-3.5 py-2.5 shadow-candy sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose/10">
                <Star size={15} className="text-rose" fill="currentColor" />
              </span>
              <div>
                <div className="text-[10px] font-bold text-faint">one tricky star</div>
                <div className="text-[12px] font-extrabold text-ink">big denominator trap</div>
              </div>
            </div>

            <div className="absolute -right-4 bottom-28 hidden animate-float items-center gap-2.5 rounded-2xl border-2 border-sun/40 bg-panel px-3.5 py-2.5 shadow-candy [animation-delay:1.5s] sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun/20 text-gold">
                <Clock3 size={15} />
              </span>
              <div>
                <div className="text-[10px] font-bold text-faint">just enough</div>
                <div className="text-[12px] font-extrabold text-ink">17 min plan</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
