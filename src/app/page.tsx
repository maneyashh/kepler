import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Check,
  Clock3,
  Compass,
  Heart,
  Radio,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { getStudent } from "@/lib/db";
import { CONCEPTS } from "@/lib/curriculum";
import { LandingHero } from "@/components/landing-hero";
import { SkipLink } from "@/components/app-shell";
import { Footer } from "@/components/app-shell";
import { Mascot } from "@/components/mascot";

export const dynamic = "force-dynamic";

const STEPS = [
  {
    step: "1",
    title: "Check in",
    body: "Tell Kepler how much energy and time you have. It plans around your real day.",
    icon: Heart,
    tint: "bg-rose/10 text-rose",
  },
  {
    step: "2",
    title: "Find the tricky bit",
    body: "A short friendly question shows the idea hiding under a wrong answer.",
    icon: Compass,
    tint: "bg-lav/15 text-lav",
  },
  {
    step: "3",
    title: "Learn together",
    body: "A buddy explains it one small step at a time, with pictures and read-aloud.",
    icon: BookOpen,
    tint: "bg-sky/15 text-blue",
  },
  {
    step: "4",
    title: "Watch your sky grow",
    body: "Every idea you light up makes your own star map a little brighter.",
    icon: Star,
    tint: "bg-sun/25 text-gold",
  },
];

const FOR_EVERYONE = [
  {
    icon: BookOpen,
    title: "Reading your way",
    body: "Dyslexia-friendly type, read-aloud, plain words, Spanish, bigger text, and a text-first low-bandwidth mode.",
    tint: "bg-sky/10",
    ring: "border-sky/30",
  },
  {
    icon: Heart,
    title: "Energy first",
    body: "A low-energy day gets a shorter plan, not a guilt trip. There are no streaks to break and no public rankings.",
    tint: "bg-rose/10",
    ring: "border-rose/25",
  },
  {
    icon: Users,
    title: "Grown-ups see patterns",
    body: "Teachers see which ideas are blocking the class — not private conversations or reflections.",
    tint: "bg-teal/10",
    ring: "border-teal/25",
  },
];

export default async function HomePage() {
  const student = await getStudent("maya-chen");
  if (!student) return null;

  return (
    <>
      <SkipLink />
      <main id="main-content" tabIndex={-1} className="min-h-screen">
        <LandingHero student={student} concepts={CONCEPTS} />

      <section className="mx-auto max-w-[1320px] px-5 pb-20 sm:px-8">
        <div className="hairline" />
        <div className="flex flex-col gap-3 pt-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="label">A day with Kepler</div>
            <h2 className="display mt-3 text-[38px] leading-none sm:text-[48px]">
              Small steps. <span className="text-teal">Big light.</span>
            </h2>
          </div>
          <p className="max-w-[380px] text-[13px] font-semibold leading-relaxed text-muted">
            Four friendly steps. No quizzes to fear, no scores to chase.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="panel-soft group p-5 transition-all hover:-translate-y-1 hover:border-ink/20"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.tint}`}
                  >
                    <Icon size={20} />
                  </span>
                  <span className="mono text-[22px] font-extrabold text-ink/15">{item.step}</span>
                </div>
                <h3 className="mt-5 text-[17px] font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 text-[12.5px] font-semibold leading-[1.7] text-muted">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y-2 border-ink/[0.06] bg-panel/45">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="relative order-2 min-w-0 lg:order-1">
              <div className="panel relative overflow-hidden p-7 sm:p-9">
                <div className="pointer-events-none absolute inset-0 starfield opacity-60 decorative" />
                <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
                  <Mascot size={100} mood="happy" className="shrink-0" />
                  <div>
                    <div className="label">Maya, grade 7</div>
                    <p className="serif mt-2 text-[25px] leading-[1.15] text-ink">
                      “Fractions felt like a wall. Now I can see the pieces.”
                    </p>
                  </div>
                </div>
                <div className="relative mt-7 grid grid-cols-1 gap-3 min-[400px]:grid-cols-3">
                  {[
                    { label: "Energy", value: "2/5", tint: "bg-rose/10 text-rose" },
                    { label: "Time", value: "25m", tint: "bg-sky/10 text-blue" },
                    { label: "Plan", value: "17m", tint: "bg-sun/20 text-gold" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl border-2 border-ink/[0.07] p-3">
                      <div className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-extrabold ${item.tint}`}>
                        {item.label}
                      </div>
                      <div className="mono mt-2 text-[20px] font-extrabold text-ink">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="relative mt-5 flex items-center gap-2 rounded-2xl border-2 border-teal/20 bg-teal/[0.06] px-4 py-3 text-[12px] font-bold text-teal">
                  <Check size={15} />
                  One idea moved. The block got weaker.
                </div>
              </div>
              <Star
                size={34}
                className="absolute -right-1 -top-4 animate-float text-sun drop-shadow sm:-right-3"
                fill="currentColor"
              />
            </div>

            <div className="order-1 lg:order-2">
              <div className="label">Why it feels different</div>
              <h2 className="display mt-3 max-w-[520px] text-[40px] leading-[1.02] sm:text-[50px]">
                Built for the students the system{" "}
                <span className="text-gold">forgot.</span>
              </h2>
              <p className="mt-5 max-w-[460px] text-[14px] font-semibold leading-[1.8] text-muted">
                Kepler starts from the person, not the content. What you know, how you learn, what
                your day can hold — all of it changes the plan.
              </p>
              <div className="mt-7 space-y-3">
                {FOR_EVERYONE.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className={`flex gap-4 rounded-2xl border-2 bg-panel p-4 ${item.ring}`}
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${item.tint}`}
                      >
                        <Icon size={19} />
                      </span>
                      <div>
                        <h3 className="text-[14px] font-extrabold text-ink">{item.title}</h3>
                        <p className="mt-1 text-[12px] font-semibold leading-[1.65] text-muted">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="label">Under the hood</div>
            <h2 className="display mt-3 text-[38px] leading-none sm:text-[46px]">
              A buddy that <span className="text-lav">remembers.</span>
            </h2>
          </div>
          <Link href="/method" className="btn btn-ghost h-10 px-4 text-[13px]">
            See how it works
            <ArrowRight size={13} />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Brain,
              title: "It learns your mind",
              body: "Mastery, confidence, misconceptions, and the way you like to read all live in one friendly model.",
            },
            {
              icon: Clock3,
              title: "It respects your day",
              body: "Energy, stress, and real minutes are part of the plan — not an afterthought.",
            },
            {
              icon: Radio,
              title: "It talks to your teacher",
              body: "Ground Control shows the class pattern and the one lesson that could help. Never your private words.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="panel p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lav/15 text-lav">
                  <Icon size={19} />
                </span>
                <h3 className="mt-5 text-[16px] font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 text-[12.5px] font-semibold leading-[1.7] text-muted">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 pb-24 sm:px-8">
        <div className="panel relative overflow-hidden bg-gradient-to-br from-[#241a36] via-[#1b1530] to-[#101c33] px-6 py-14 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0 starfield opacity-90 decorative" />
          <Mascot
            size={98}
            mood="wave"
            className="relative mx-auto drop-shadow-[0_8px_0_rgba(43,35,80,0.08)]"
          />
          <h2 className="display relative mx-auto mt-5 max-w-[640px] text-[38px] leading-[1.02] text-ink sm:text-[52px]">
            Step into an orbit built for one person.
          </h2>
          <p className="relative mx-auto mt-4 max-w-[480px] text-[14px] font-semibold leading-[1.8] text-muted">
            Maya has low energy, a fractions check-in in six days, and one very stubborn tricky
            star. Come see what Kepler does with that.
          </p>
          <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/student" className="btn btn-primary h-12 px-6 text-[15px]">
              Meet Maya
              <ArrowRight size={16} />
            </Link>
            <Link href="/teacher" className="btn btn-ghost h-12 px-6 text-[15px]">
              For grown-ups
            </Link>
          </div>
          <div className="relative mt-6 inline-flex items-center gap-2 text-[11px] font-bold text-muted">
            <Sparkles size={12} className="text-gold" />
            No grades. No leaderboard. No streak guilt.
          </div>
        </div>
      </section>

      <Footer />
      </main>
    </>
  );
}
