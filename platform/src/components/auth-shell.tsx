import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Logo } from "./logo";
import { Pip } from "./pip";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[1fr_0.9fr]">
      <div className="flex min-h-screen flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Kepler home">
            <Logo />
          </Link>
          <Link href="/" className="btn-quiet text-sm">
            <ArrowLeft size={15} /> Home
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="font-display text-3xl font-bold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-mute">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>

        <p className="text-xs text-faint">
          CBSE-aligned. Not affiliated with or endorsed by CBSE.
        </p>
      </div>

      <aside className="relative hidden overflow-hidden border-l border-line/60 bg-deep/50 lg:flex lg:flex-col lg:justify-center lg:px-14">
        <div className="bg-grid decor pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-16 top-16 h-64 w-64 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <div className="relative">
          <Pip size={150} mood="wave" />
          <h2 className="mt-8 font-display text-2xl font-bold leading-tight">
            The gap is never the whole chapter.
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-mute">
            It is one idea that did not connect. Kepler shows you the idea, then gives you an honest
            check and practice that mixes the chapter the way an exam does.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Notes and a formula sheet for every chapter",
              "A mind map that shows how the ideas connect",
              "A fresh, chapter-wise practice set every time",
              "Full 80-mark papers with a real 3-hour clock",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-mute">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint">
                  <Check size={12} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
