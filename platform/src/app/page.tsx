import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { chapters, concepts, totalItems } from "@/content";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-line/60 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-shell items-center justify-between px-5">
          <Link href="/">
            <Logo />
          </Link>
          <div className="flex gap-2">
            <Link href="/login" className="btn-quiet">
              Sign in
            </Link>
            <Link href="/signup" className="btn-primary">
              Create account <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </header>
      <main className="relative overflow-hidden">
        <svg
          className="decor pointer-events-none absolute right-[-60px] top-[-20px] opacity-70"
          width="520"
          height="340"
          viewBox="0 0 520 340"
          aria-hidden="true"
        >
          <ellipse
            cx="270"
            cy="160"
            rx="220"
            ry="80"
            fill="none"
            stroke="#3B4A6B"
            transform="rotate(-18 270 160)"
          />
          <ellipse
            cx="270"
            cy="160"
            rx="150"
            ry="54"
            fill="none"
            stroke="#23304A"
            transform="rotate(-18 270 160)"
          />
          <circle cx="270" cy="160" r="5" fill="#F2C66D" />
          <circle cx="90" cy="80" r="2" fill="#fff" />
          <circle cx="420" cy="90" r="2" fill="#64D2FF" />
          <circle cx="150" cy="260" r="1.6" fill="#fff" />
        </svg>
        <section className="relative mx-auto max-w-shell px-5 pb-16 pt-20">
          <p className="eyebrow" style={{ color: "#64D2FF" }}>
            CBSE Maths &amp; Science · Class 9 &amp; 10 · 041 + 086
          </p>
          <h1
            className="mt-4 font-display text-[clamp(2.8rem,7vw,5rem)] font-bold leading-[1.02]"
            style={{ letterSpacing: "-0.03em" }}
          >
            Every mind has
            <br />
            <span style={{ color: "#F2C66D" }}>its own orbit.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mute">
            Plain-language notes, a mind map and formula sheet for every chapter, labelled Science
            diagrams, then an auto-marked concept check. Practise with fresh board-style questions
            or sit a full timed paper. One class, locked to your account.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className="btn-primary px-6 py-3 text-base">
              Create account
            </Link>
            <Link href="/login" className="btn-ghost px-6 py-3 text-base">
              Sign in
            </Link>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {[
              [`${chapters.length}`, "chapters"],
              [`${concepts.length}`, "topics"],
              [`${totalItems()}`, "verified questions"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl font-bold">{value}</dt>
                <dd className="text-xs uppercase tracking-[.16em] text-faint">{label}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="mx-auto max-w-shell px-5 pb-20">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [
                "Chapters",
                "Notes → mind map → concept check",
                "Plain-language notes, a formula sheet, one visual mind map and labelled Science diagrams per chapter, then an auto-marked check at the end.",
              ],
              [
                "Practice",
                "Fresh every time",
                "Chapter-wise sets drawn randomly: curated board-style questions first, then the verified bank. Hints and full solutions.",
              ],
              [
                "Sample papers",
                "Solve like the real exam",
                "15 minutes of reading time, then 3 hours of writing. Maths 38-question papers, Science 39-question papers. Answers autosave; the paper is collected at the deadline.",
              ],
            ].map(([tag, title, body]) => (
              <div key={tag} className="panel p-6">
                <p className="eyebrow">{tag}</p>
                <h2 className="mt-2 font-display text-xl font-bold">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-mute">{body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-line/60 py-8 text-center text-xs text-faint">
        Aligned to the CBSE syllabus. Not affiliated with or endorsed by CBSE.
      </footer>
    </div>
  );
}
