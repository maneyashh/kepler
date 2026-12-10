import Link from "next/link";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Compass,
  Repeat2,
  Route,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Pip } from "@/components/pip";
import { DemoProbe } from "@/components/demo-probe";
import { chapters, concepts, totalItems } from "@/content";

const LOOP = [
  {
    icon: Compass,
    title: "Diagnose",
    body: "A short adaptive check finds the broken step underneath the wrong answer — not the whole chapter.",
  },
  {
    icon: Route,
    title: "Learn by solving",
    body: "One worked example, then a guided problem, then the same idea with the support removed.",
  },
  {
    icon: Target,
    title: "Prove it",
    body: "Clear the full worksheet: direct, word, assertion-reason and case-based questions, unaided.",
  },
  {
    icon: Repeat2,
    title: "Keep it",
    body: "The concept returns at the right interval, so it is still there in the exam, not just tonight.",
  },
];

const REASONS = [
  {
    icon: Brain,
    title: "It names the misconception",
    body: "“Larger denominator means larger fraction” is treated as a wrong model to repair, not a careless slip.",
  },
  {
    icon: ShieldCheck,
    title: "Answers are checked, not guessed",
    body: "A symbolic maths engine verifies equivalence, so 2(x+1) and 2x+2 both count — and a wrong key never ships.",
  },
  {
    icon: Sparkles,
    title: "No streaks. No leaderboards.",
    body: "Progress is evidence, not guilt. You see what you can do now and what is due next.",
  },
];

export default function LandingPage() {
  const count = concepts.length;
  const items = totalItems();
  const byGrade = (grade: 9 | 10) => chapters.filter((chapter) => chapter.grade === grade);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-line/60 bg-void/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-shell items-center justify-between px-5">
          <Link href="/" aria-label="Kepler home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-mute md:flex">
            <a href="#how" className="transition hover:text-ink">
              How it works
            </a>
            <a href="#chapters" className="transition hover:text-ink">
              Chapters
            </a>
            <a href="#why" className="transition hover:text-ink">
              Why it works
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className="btn-quiet hidden sm:inline-flex">
              Sign in
            </Link>
            <Link href="/signup" className="btn-primary">
              Start free <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="relative overflow-hidden">
          <div className="bg-grid decor pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-shell items-center gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-24">
            <div className="animate-fade-up">
              <p className="eyebrow">CBSE Mathematics · Class 9 &amp; 10 · Standard</p>
              <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.4rem)] font-bold leading-[1.02] tracking-tight">
                Stop guessing
                <br />
                what you don&apos;t know.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
                Kepler finds the exact concept behind your wrong answer, teaches it by solving with
                you, and does not call it done until you can clear every question type on your own.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/signup" className="btn-primary px-6 py-3 text-base">
                  Start free <ArrowRight size={18} />
                </Link>
                <a href="#how" className="btn-ghost px-6 py-3 text-base">
                  See how it works
                </a>
              </div>
              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
                {[
                  [`${chapters.length}`, "chapters authored"],
                  [`${count}`, "concepts mapped"],
                  [`${items}+`, "questions with hints"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="font-display text-2xl font-bold text-ink">{value}</dt>
                    <dd className="text-xs uppercase tracking-[0.16em] text-faint">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative animate-fade-up" style={{ animationDelay: "120ms" }}>
              <div className="pointer-events-none absolute -right-4 -top-10 hidden lg:block">
                <Pip size={112} mood="wave" />
              </div>
              <DemoProbe />
              <div className="panel-soft mt-4 flex items-start gap-3 p-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint">
                  <CheckCircle2 size={16} />
                </span>
                <p className="text-sm leading-relaxed text-mute">
                  <span className="font-bold text-ink">After this:</span> the concept enters your
                  review queue and comes back in a few days — short, timed, and only what you need.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="border-t border-line/60 bg-deep/40">
          <div className="mx-auto max-w-shell px-5 py-20">
            <div className="max-w-2xl">
              <p className="eyebrow">The loop</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Four steps. No filler.
              </h2>
              <p className="mt-3 text-mute">
                Every session follows the same structure, because predictable practice is easier to
                start and easier to trust.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {LOOP.map((step, index) => (
                <div key={step.title} className="panel group p-5 transition hover:border-accent/40">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/12 text-accent-soft">
                      <step.icon size={19} />
                    </span>
                    <span className="font-display text-xs font-bold text-faint">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mute">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="mx-auto max-w-shell px-5 py-20">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="eyebrow">Why it works</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Built on how learning actually sticks.
              </h2>
              <p className="mt-4 text-mute">
                Retrieval practice, spaced review, worked examples and error analysis — not
                highlighters, streaks or “learning styles”.
              </p>
              <div className="mt-6 flex items-center gap-3 rounded-xl2 border border-line/70 bg-deep/50 p-4">
                <Pip size={72} mood="happy" />
                <p className="text-sm leading-relaxed text-mute">
                  <span className="font-bold text-ink">Pip</span> is your study partner. Class 9 gets
                  Pip Guide; Class 10 gets Orbit, a quieter presence for board year.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              {REASONS.map((reason) => (
                <div key={reason.title} className="panel flex gap-4 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint/12 text-mint">
                    <reason.icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold">{reason.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-mute">{reason.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="chapters" className="border-t border-line/60 bg-deep/40">
          <div className="mx-auto max-w-shell px-5 py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Coverage</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Authored chapter by chapter.
                </h2>
                <p className="mt-3 max-w-xl text-mute">
                  Every question is written, reviewed and verified. We add chapters in depth, not in
                  bulk.
                </p>
              </div>
              <Link href="/signup" className="btn-ghost">
                Start with Class 9 <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {[9, 10].map((grade) => (
                <div key={grade} className="panel p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold">Class {grade}</h3>
                    <span className="chip">{byGrade(grade as 9 | 10).length} chapters live</span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {byGrade(grade as 9 | 10).map((chapter) => (
                      <li key={chapter.id} className="flex items-start gap-3 rounded-lg px-1 py-1.5">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-raise text-[11px] font-bold text-mute">
                          {chapter.no}
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-ink">
                            {chapter.title}
                          </span>
                          <span className="block text-xs text-faint">{chapter.blurb}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-shell px-5 py-20">
          <div className="panel relative overflow-hidden p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <p className="eyebrow">Start tonight</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  One concept. Fifteen minutes. Proof it stuck.
                </h2>
                <p className="mt-3 text-mute">
                  Free to start. No streaks, no public scores, no pressure.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Pip size={92} mood="celebrate" />
                <Link href="/signup" className="btn-primary px-6 py-3 text-base">
                  Create my account <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line/60">
        <div className="mx-auto flex max-w-shell flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-faint sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Logo size={24} />
            <span>CBSE Maths · Class 9 &amp; 10</span>
          </div>
          <p>CBSE-aligned. Not affiliated with or endorsed by CBSE.</p>
        </div>
      </footer>
    </div>
  );
}
