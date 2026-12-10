"use client";

import Link from "next/link";
import { ArrowLeft, Home, RotateCcw, Sparkles } from "lucide-react";
import { Logo } from "@/components/ui";
import { Mascot } from "@/components/mascot";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 starfield opacity-60 decorative" />
      <header className="relative mx-auto flex h-[76px] w-full max-w-[1200px] items-center px-5 sm:px-8">
        <Logo />
      </header>

      <section className="relative mx-auto flex w-full max-w-[640px] flex-1 flex-col items-center justify-center px-5 pb-20 text-center">
        <Mascot size={130} mood="think" className="animate-float" />
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-rose/30 bg-rose/10 px-3.5 py-1.5 text-[11.5px] font-extrabold text-ink">
          <Sparkles size={13} className="text-gold" />
          A little wobble
        </div>
        <h1 className="display mt-5 text-[46px] leading-[0.98] sm:text-[58px]">
          That orbit didn&apos;t <span className="text-lav">land.</span>
        </h1>
        <p className="mt-4 max-w-[440px] text-[15px] font-semibold leading-[1.7] text-muted">
          Something went quiet for a moment. Your work is still safe — let&apos;s try that step
          again.
        </p>
        {error.digest && (
          <p className="mono mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
            reference {error.digest}
          </p>
        )}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-primary h-11 px-5">
            <RotateCcw size={14} />
            Try again
          </button>
          <Link href="/student" className="btn btn-ghost h-11 px-5">
            <ArrowLeft size={14} />
            Back to my sky
          </Link>
          <Link href="/" className="btn btn-ghost h-11 px-5">
            <Home size={14} />
            Home
          </Link>
        </div>
      </section>
    </main>
  );
}
