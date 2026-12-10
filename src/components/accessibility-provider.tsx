"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Accessibility, Check, Headphones, Languages, Minus, Sparkles, X, Zap } from "lucide-react";
import type { AccessibilitySettings, Language } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { Pip } from "./mascot";

const DEFAULT_SETTINGS: AccessibilitySettings = {
  dyslexiaFont: false,
  readAloud: false,
  highContrast: false,
  reduceMotion: false,
  lowBandwidth: false,
  largeText: false,
  language: "en",
};

type AccessibilityContextValue = {
  settings: AccessibilitySettings;
  update: <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  speak: (text: string, id?: string) => void;
  stop: () => void;
  speakingId: string | null;
  supported: boolean;
};

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({
  initialSettings,
  studentId,
  children,
}: {
  initialSettings?: Partial<AccessibilitySettings>;
  studentId?: string;
  children: React.ReactNode;
}) {
  const [settings, setSettings] = useState<AccessibilitySettings>({
    ...DEFAULT_SETTINGS,
    ...initialSettings,
  });
  const [open, setOpen] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [supported, setSupported] = useState(false);
  const persistTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.dyslexia = String(settings.dyslexiaFont);
    root.dataset.contrast = settings.highContrast ? "high" : "normal";
    root.dataset.reduceMotion = String(settings.reduceMotion);
    root.dataset.lowBandwidth = String(settings.lowBandwidth);
    root.dataset.largeText = String(settings.largeText);
    return () => {
      delete root.dataset.dyslexia;
      delete root.dataset.contrast;
      delete root.dataset.reduceMotion;
      delete root.dataset.lowBandwidth;
      delete root.dataset.largeText;
    };
  }, [settings]);

  const update = useCallback(
    <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
      setSettings((current) => {
        const next = { ...current, [key]: value };
        if (studentId) {
          if (persistTimer.current) clearTimeout(persistTimer.current);
          persistTimer.current = setTimeout(() => {
            fetch("/api/settings", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ studentId, settings: next }),
            }).catch(() => undefined);
          }, 350);
        }
        return next;
      });
    },
    [studentId],
  );

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  const speak = useCallback(
    (text: string, id = "message") => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = settings.language === "es" ? "es-ES" : "en-US";
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    },
    [settings.language],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(
    () => ({ settings, update, open, setOpen, speak, stop, speakingId, supported }),
    [settings, update, open, speak, stop, speakingId, supported],
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
      <AccessibilityPanel />
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    return {
      settings: DEFAULT_SETTINGS,
      update: () => undefined,
      open: false,
      setOpen: () => undefined,
      speak: () => undefined,
      stop: () => undefined,
      speakingId: null,
      supported: false,
    } satisfies AccessibilityContextValue;
  }
  return context;
}

function Switch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-start justify-between gap-4 rounded-2xl px-2 py-3 text-left transition-colors hover:bg-cream"
    >
      <span>
        <span className="block text-[13.5px] font-extrabold text-ink">{label}</span>
        <span className="mt-0.5 block text-[11.5px] font-semibold leading-relaxed text-muted">
          {description}
        </span>
      </span>
      <span
        className={cn(
          "relative mt-0.5 flex h-[26px] w-[46px] shrink-0 items-center rounded-full border-2 transition-colors",
          checked ? "border-ink bg-sun" : "border-ink/15 bg-cream",
        )}
      >
        <span
          className={cn(
            "absolute h-[16px] w-[16px] rounded-full border-2 transition-all",
            checked ? "left-[23px] border-ink bg-panel" : "left-[3px] border-ink/20 bg-panel",
          )}
        />
      </span>
    </button>
  );
}

function AccessibilityPanel() {
  const { settings, update, open, setOpen, speak, stop, speakingId, supported } = useAccessibility();
  const panelRef = useFocusTrap<HTMLDivElement>(open);
  const sample =
    settings.language === "es"
      ? "Una fracción es una relación entre una parte y un todo."
      : "A fraction is a relationship between a part and a whole.";

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#04050c]/75 backdrop-blur-[2px] transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        inert={!open}
        aria-label="Accessibility and learning preferences"
        tabIndex={-1}
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-full max-w-[430px] flex-col border-l-2 border-ink/10 bg-panel shadow-panel outline-none transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b-2 border-ink/[0.07] bg-gradient-to-br from-sun/[0.14] to-panel px-6 py-5">
          <div>
            <div className="label">Your settings</div>
            <h2 className="display mt-1 text-[23px] text-ink">Make Kepler yours</h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink/10 bg-panel text-muted transition-colors hover:border-ink/25 hover:text-ink"
            aria-label="Close accessibility panel"
          >
            <X size={17} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          <div className="flex items-center gap-3">
            <Pip size={52} mood="listen" className="shrink-0" />
            <p className="text-[12.5px] font-semibold leading-relaxed text-muted">
              These change how every lesson, star map, and tutor message looks and sounds. Kepler
              also plans around them.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              window.setTimeout(() => window.dispatchEvent(new Event("kepler:tour")), 140);
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border-2 border-teal/30 bg-teal/[0.08] px-3 py-1.5 text-[11.5px] font-extrabold text-teal transition-colors hover:bg-teal/15"
          >
            <Sparkles size={12} />
            Show me around with Pip
          </button>

          <div className="mt-6">
            <div className="mb-1 flex items-center gap-2 text-gold">
              <Accessibility size={14} />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.1em]">Reading</span>
            </div>
            <div className="divide-y-2 divide-ink/[0.05]">
              <Switch
                checked={settings.dyslexiaFont}
                onChange={(value) => update("dyslexiaFont", value)}
                label="Dyslexia-friendly type"
                description="Atkinson Hyperlegible, wider spacing, taller lines."
              />
              <Switch
                checked={settings.largeText}
                onChange={(value) => update("largeText", value)}
                label="Larger text"
                description="A bigger base size across the app."
              />
              <Switch
                checked={settings.readAloud}
                onChange={(value) => update("readAloud", value)}
                label="Read replies out loud"
                description="Kepler speaks each new reply automatically."
              />
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-1 flex items-center gap-2 text-blue">
              <Zap size={14} />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.1em]">
                Senses &amp; bandwidth
              </span>
            </div>
            <div className="divide-y-2 divide-ink/[0.05]">
              <Switch
                checked={settings.highContrast}
                onChange={(value) => update("highContrast", value)}
                label="High contrast"
                description="Stronger borders and darker text, no soft effects."
              />
              <Switch
                checked={settings.reduceMotion}
                onChange={(value) => update("reduceMotion", value)}
                label="Reduce motion"
                description="Stops the star map drift and all extra animation."
              />
              <Switch
                checked={settings.lowBandwidth}
                onChange={(value) => update("lowBandwidth", value)}
                label="Low bandwidth"
                description="Text-first. Removes decorations and heavy effects."
              />
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-1 flex items-center gap-2 text-lav">
              <Languages size={14} />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.1em]">
                Tutor language
              </span>
            </div>
            <div className="mt-1 grid grid-cols-2 gap-2">
              {(
                [
                  { value: "en", label: "English" },
                  { value: "es", label: "Español" },
                ] as { value: Language; label: string }[]
              ).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => update("language", option.value)}
                  className={cn(
                    "flex items-center justify-between rounded-2xl border-2 px-4 py-3 text-left text-[13.5px] font-extrabold transition-all",
                    settings.language === option.value
                      ? "border-ink bg-sun/30 text-ink shadow-pop"
                      : "border-ink/10 bg-panel text-muted hover:border-ink/25",
                  )}
                >
                  {option.label}
                  {settings.language === option.value && <Check size={15} className="text-gold" />}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[11px] font-semibold leading-relaxed text-faint">
              Kepler replies in this language. Math symbols stay the same.
            </p>
          </div>

          <div className="mt-6 rounded-3xl border-2 border-lav/20 bg-lav/[0.06] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-lav">
                Live preview
              </span>
              <button
                type="button"
                onClick={() => (speakingId === "preview" ? stop() : speak(sample, "preview"))}
                disabled={!supported}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-lav/30 bg-panel px-2.5 py-1 text-[11px] font-extrabold text-lav transition-opacity hover:opacity-75 disabled:opacity-40"
              >
                {speakingId === "preview" ? <Minus size={12} /> : <Headphones size={12} />}
                {speakingId === "preview" ? "Stop" : "Read aloud"}
              </button>
            </div>
            <p className="mt-3 text-[14px] font-semibold leading-relaxed text-ink/90">{sample}</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="chip bg-panel">1/4</span>
              <span className="text-[11px] font-bold text-faint">vs</span>
              <span className="chip bg-panel">1/3</span>
              <span className="ml-auto text-[10px] font-bold text-faint">your settings</span>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-ink/[0.07] px-6 py-4">
          <button type="button" className="btn btn-primary w-full" onClick={() => setOpen(false)}>
            Done
          </button>
        </div>
      </div>
    </>
  );
}
