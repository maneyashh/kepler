import Link from "next/link";
import type { Metadata } from "next";
import {
  Accessibility,
  ArrowRight,
  Brain,
  Check,
  Compass,
  Fingerprint,
  Gauge,
  HeartPulse,
  Layers,
  Radio,
  Sparkles,
  X,
} from "lucide-react";
import { Footer } from "@/components/app-shell";
import { Logo } from "@/components/ui";
import { Mascot } from "@/components/mascot";

const LOOP = [
  {
    step: "01",
    title: "Check in",
    body: "Energy, stress, available minutes. The plan starts from the day the student actually has.",
  },
  {
    step: "02",
    title: "Diagnose",
    body: "A short Socratic exchange. The tutor listens for the model underneath the answer, not the answer itself.",
  },
  {
    step: "03",
    title: "Plan",
    body: "Missions are ranked by expected learning gain per unit of effort, then filtered by energy and access needs.",
  },
  {
    step: "04",
    title: "Learn",
    body: "One concept, one visual, one question at a time. The explanation changes before the difficulty does.",
  },
  {
    step: "05",
    title: "Reflect",
    body: "Confidence plus one sentence. The twin compares prediction to evidence and recalibrates.",
  },
  {
    step: "06",
    title: "Evolve",
    body: "Mastery, misconception severity, and the next plan update. Tomorrow starts from a better model.",
  },
];

const LAYERS = [
  {
    icon: Brain,
    label: "Knowledge",
    body: "A concept graph with mastery, confidence, evidence, prerequisites, and active misconceptions.",
    tint: "bg-sun/25 text-sun",
  },
  {
    icon: Fingerprint,
    label: "Mind",
    body: "Preferred representations, pace, language, attention, and access needs that change rendering.",
    tint: "bg-lav/15 text-lav",
  },
  {
    icon: HeartPulse,
    label: "Life",
    body: "Energy, stress, available minutes, exams, and context. The constraint that makes planning real.",
    tint: "bg-rose/10 text-rose",
  },
  {
    icon: Compass,
    label: "Direction",
    body: "Goals and interests. The reason to choose one path over another, and the reason to keep going.",
    tint: "bg-teal/15 text-teal",
  },
];

export const metadata: Metadata = { title: "Method — Kepler" };

export default function MethodPage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="flex items-center gap-2 text-[12px] font-bold text-muted">
          <Link
            href="/student"
            className="rounded-full px-3 py-2 transition-colors hover:bg-panel hover:text-ink"
          >
            Student demo
          </Link>
          <Link
            href="/teacher"
            className="hidden rounded-full px-3 py-2 transition-colors hover:bg-panel hover:text-ink sm:inline"
          >
            Ground Control
          </Link>
          <Link
            href="/"
            className="rounded-full px-3 py-2 transition-colors hover:bg-panel hover:text-ink"
          >
            Home
          </Link>
        </nav>
      </header>

      <section className="mx-auto max-w-[1200px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16">
        <div className="label">The system</div>
        <div className="mt-4 grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <h1 className="display max-w-[880px] text-[48px] leading-[0.98] sm:text-[68px]">
              A learning system is a model,
              <br />
              not a <span className="text-gold">feature list.</span>
            </h1>
            <p className="mt-6 max-w-[620px] text-[14px] font-semibold leading-[1.8] text-muted">
              Kepler is built around one persistent object: a living twin of the learner. Every
              surface reads from it, and every interaction writes back to it. The product is not a
              chat window with a curriculum attached. It is a closed loop.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/student" className="btn btn-primary h-11 px-5">
                Enter the live demo
                <ArrowRight size={14} />
              </Link>
              <Link href="/teacher" className="btn btn-ghost h-11 px-5">
                Open Ground Control
              </Link>
            </div>
          </div>
          <div className="hidden justify-center lg:flex">
            <Mascot size={220} mood="think" />
          </div>
        </div>
      </section>

      <section className="border-y-2 border-ink/[0.06] bg-panel/50">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="label">The loop</div>
              <h2 className="display mt-2 text-[36px] leading-none sm:text-[44px]">
                Six steps. One <span className="text-gold">model.</span>
              </h2>
            </div>
            <p className="max-w-[380px] text-[12px] font-semibold leading-relaxed text-muted">
              The loop is deliberately short. A student should feel the system move in one sitting,
              not after a week of onboarding.
            </p>
          </div>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LOOP.map((item) => (
              <div key={item.step} className="panel-soft p-5 transition-all hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun/25 text-[11px] font-extrabold text-sun">
                    {item.step}
                  </span>
                  <ArrowRight size={14} className="text-ink/15" />
                </div>
                <h3 className="mt-4 text-[16px] font-extrabold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[12px] font-semibold leading-[1.7] text-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <div className="label">The twin</div>
            <h2 className="display mt-2 text-[38px] leading-[1]">
              Four layers,
              <br />
              one <span className="text-lav">person.</span>
            </h2>
            <p className="mt-4 max-w-[420px] text-[13px] font-semibold leading-[1.75] text-muted">
              Most systems model the content. Kepler models the learner. The twin is the single
              source of truth for planning, tutoring, accessibility, and the teacher view.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {LAYERS.map((layer) => {
              const Icon = layer.icon;
              return (
                <div key={layer.label} className="panel-soft border-ink/[0.09] p-5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl ${layer.tint}`}
                    >
                      <Icon size={17} />
                    </span>
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-faint">
                      {layer.label}
                    </span>
                  </div>
                  <p className="mt-3.5 text-[12px] font-semibold leading-[1.7] text-muted">
                    {layer.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y-2 border-ink/[0.06] bg-panel/50">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="label">The planning objective</div>
              <h2 className="display mt-2 text-[36px] leading-[1.02]">
                The shortest path that respects the <span className="text-teal">day.</span>
              </h2>
              <p className="mt-4 text-[13px] font-semibold leading-[1.78] text-muted">
                The planner is not trying to maximise content coverage. It maximises expected
                learning gain per unit of available effort, subject to the student&apos;s real
                constraints. A low-energy evening gets a shorter orbit — by design.
              </p>
              <div className="mt-5 space-y-2.5">
                {[
                  "Repair the highest-leverage misconception first.",
                  "Shore up the prerequisite underneath it.",
                  "Keep one strength warm with retrieval.",
                  "Leave buffer. Never spend the whole tank.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-[12px] font-semibold text-muted"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal">
                      <Check size={10} />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border-2 border-ink/10 bg-panel p-5 shadow-candy">
              <div className="mb-3 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose" />
                <span className="h-2.5 w-2.5 rounded-full bg-sun" />
                <span className="h-2.5 w-2.5 rounded-full bg-teal" />
                <span className="ml-2 text-[9.5px] font-extrabold uppercase tracking-[0.1em] text-faint">
                  planner.ts
                </span>
              </div>
              <div className="rounded-2xl bg-cream/80 p-4 font-mono text-[11.5px] font-semibold leading-[2] text-muted">
                <div>
                  <span className="text-teal">maximise</span>{" "}
                  <span className="text-ink">Σ</span>{" "}
                  <span className="text-gold">(gain × urgency)</span> / minutes
                </div>
                <div>
                  <span className="text-teal">subject to</span>{" "}
                  <span className="text-ink">Σ minutes</span> ≤ available_minutes
                </div>
                <div>
                  <span className="pl-[74px] text-ink">minutes</span> ≤ energy_budget
                </div>
                <div>
                  <span className="pl-[74px] text-ink">rendering</span> ∈ access_profile
                </div>
                <div>
                  <span className="pl-[74px] text-ink">load</span> ≤ wellbeing_ceiling
                </div>
                <div className="mt-2 text-faint">// the constraint is the point</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="panel p-6">
            <div className="flex items-center gap-2 text-rose">
              <Radio size={15} />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.1em]">
                Misconception archaeology
              </span>
            </div>
            <h2 className="display mt-3 text-[28px] leading-[1.05] text-ink">
              A wrong answer is evidence of a model.
            </h2>
            <p className="mt-3 text-[12px] font-semibold leading-[1.75] text-muted">
              Kepler does not just mark an answer wrong. It names the idea that produced it, traces
              that idea to a prerequisite, and repairs the foundation. The misconception is a
              first-class object in the twin — with severity, evidence, and a repair history.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-[10.5px]">
              {["wrong answer", "underlying model", "root concept", "repair", "transfer"].map(
                (item, index) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span className="rounded-full border-2 border-ink/10 bg-cream px-2.5 py-1 font-bold text-muted">
                      {item}
                    </span>
                    {index < 4 && <ArrowRight size={11} className="text-ink/20" />}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="panel p-6">
            <div className="flex items-center gap-2 text-teal">
              <Accessibility size={15} />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.1em]">
                Accessibility as a renderer
              </span>
            </div>
            <h2 className="display mt-3 text-[28px] leading-[1.05] text-ink">
              The lesson changes, not the student.
            </h2>
            <p className="mt-3 text-[12px] font-semibold leading-[1.75] text-muted">
              Accessibility is a layer of the system, not a settings tab. The same concept can be
              rendered as text, speech, a visual, a simplified explanation, or a translated lesson.
              The twin picks the rendering that fits the person and the bandwidth.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "dyslexia-friendly",
                "read aloud",
                "plain language",
                "translation",
                "high contrast",
                "low bandwidth",
                "reduced motion",
              ].map((item) => (
                <span key={item} className="chip bg-panel">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-ink/[0.06] bg-panel/50">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <div className="label">What we did not build</div>
              <h2 className="display mt-2 text-[36px] leading-[1.02]">
                No leaderboard.
                <br />
                No <span className="text-rose">surveillance.</span>
              </h2>
              <p className="mt-4 max-w-[420px] text-[13px] font-semibold leading-[1.78] text-muted">
                The default grammar of education software is ranking, nudging, and watching. Kepler
                deliberately refuses it. The teacher sees the pattern; the student keeps the
                conversation.
              </p>
            </div>
            <div className="space-y-3">
              {[
                {
                  icon: X,
                  title: "No public rankings",
                  body: "Illumination is a private map, not a scoreboard. There is no class leaderboard to optimize for.",
                },
                {
                  icon: X,
                  title: "No transcript surveillance",
                  body: "Ground Control sees misconception clusters and wellbeing signals, not the student's private words.",
                },
                {
                  icon: X,
                  title: "No streak guilt",
                  body: "A missed day is data, not a moral failure. The plan adapts; it does not punish.",
                },
                {
                  icon: X,
                  title: "No fake certainty",
                  body: "The tutor says when it does not know. The twin shows confidence separately from mastery.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-4 rounded-2xl border-2 border-ink/[0.07] bg-panel p-4"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-rose/20 bg-rose/[0.06] text-rose">
                      <Icon size={14} />
                    </span>
                    <div>
                      <div className="text-[13px] font-extrabold text-ink">{item.title}</div>
                      <p className="mt-1 text-[11px] font-semibold leading-[1.65] text-muted">
                        {item.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Layers,
              title: "One source of truth",
              body: "The twin is a single object. Plan, tutor, map, insights, and teacher view all read from it.",
              tint: "bg-lav/15 text-lav",
            },
            {
              icon: Gauge,
              title: "Deterministic core",
              body: "Planning, mastery updates, and misconception clusters are explainable code, not prompt magic.",
              tint: "bg-teal/15 text-teal",
            },
            {
              icon: Sparkles,
              title: "AI where it matters",
              body: "The LLM diagnoses language and adapts explanations. The system decides what is worth learning.",
              tint: "bg-sun/25 text-sun",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="panel-soft p-5">
                <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${item.tint}`}>
                  <Icon size={17} />
                </span>
                <h3 className="mt-3.5 text-[14px] font-extrabold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[11.5px] font-semibold leading-[1.65] text-muted">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pb-20 sm:px-8">
        <div className="panel relative overflow-hidden bg-gradient-to-br from-sun/[0.18] via-pink/[0.1] to-sky/[0.12] px-6 py-12 text-center sm:px-10">
          <div className="pointer-events-none absolute inset-0 starfield opacity-70 decorative" />
          <Mascot size={92} mood="wave" className="relative mx-auto" />
          <h2 className="display relative mt-4 text-[36px] leading-[1.02] sm:text-[46px]">
            The system is the <span className="text-gold">twin.</span>
          </h2>
          <p className="relative mx-auto mt-3 max-w-[440px] text-[13px] font-semibold leading-relaxed text-muted">
            Everything else is a surface. Step into the demo and watch one idea move.
          </p>
          <div className="relative mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/student" className="btn btn-primary h-11 px-5">
              Enter Maya&apos;s orbit
              <ArrowRight size={14} />
            </Link>
            <Link href="/teacher" className="btn btn-ghost h-11 px-5">
              Ground Control
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
