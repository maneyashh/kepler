"use client";

import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { Pip } from "./pip";
import { useSettings } from "./settings-provider";
import { cn } from "@/lib/utils";

const OPTIONS = ["√16", "0.75", "√5", "22/7"];
const CORRECT = 2;

export function DemoProbe() {
  const [picked, setPicked] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const { settings } = useSettings();

  const correct = picked === CORRECT;

  return (
    <div className="panel relative overflow-hidden p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />
      <div className="flex items-center justify-between">
        <span className="chip-accent">Class 9 · Number Systems</span>
        <Pip
          size={64}
          mood={revealed ? (correct ? "celebrate" : "curious") : "think"}
          animated={!settings.reduceMotion}
        />
      </div>

      <p className="mt-3 font-display text-lg font-bold leading-snug">
        Which of these is irrational?
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {OPTIONS.map((option, index) => {
          const isPicked = picked === index;
          const isAnswer = index === CORRECT;
          return (
            <button
              key={option}
              type="button"
              disabled={revealed}
              onClick={() => setPicked(index)}
              className={cn(
                "rounded-xl border px-4 py-3 text-left font-display text-base transition",
                !revealed && isPicked && "border-accent bg-accent/10",
                !revealed && !isPicked && "border-line bg-deep/60 hover:border-accent/40",
                revealed && isAnswer && "border-mint/60 bg-mint/10 text-mint",
                revealed && isPicked && !isAnswer && "border-rose/50 bg-rose/10 text-rose",
                revealed && !isPicked && !isAnswer && "border-line/60 opacity-60",
              )}
              aria-pressed={isPicked}
            >
              {option}
            </button>
          );
        })}
      </div>

      {!revealed ? (
        <button
          type="button"
          className="btn-primary mt-4 w-full"
          disabled={picked === null}
          onClick={() => setRevealed(true)}
        >
          Check my answer
        </button>
      ) : (
        <div className="mt-4 animate-fade-up rounded-xl border border-line bg-deep/70 p-4 text-sm leading-relaxed">
          <p className={correct ? "font-bold text-mint" : "font-bold text-amber"}>
            {correct ? "Clean. That is the one." : "Close — but look at the root."}
          </p>
          <p className="mt-1 text-mute">
            √16 = 4 and 22/7 and 0.75 are rational. 5 is not a perfect square, so √5 never
            terminates or repeats. That is the exact idea Kepler would teach next.
          </p>
          <button
            type="button"
            onClick={() => {
              setPicked(null);
              setRevealed(false);
            }}
            className="btn-quiet mt-3 px-0 py-0 text-accent-soft"
          >
            <RotateCcw size={14} /> Try again
          </button>
        </div>
      )}

      <div className="mt-4 flex items-center gap-2 text-xs text-faint">
        <Check size={14} className="text-mint" /> Checked on the server, not by the language model.
      </div>
    </div>
  );
}
