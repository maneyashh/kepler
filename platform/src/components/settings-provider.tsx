"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type Settings = {
  dyslexia: boolean;
  readAloud: boolean;
  highContrast: boolean;
  reduceMotion: boolean;
  lowBandwidth: boolean;
  largeText: boolean;
  language: "en" | "hi";
};

const DEFAULTS: Settings = {
  dyslexia: false,
  readAloud: false,
  highContrast: false,
  reduceMotion: false,
  lowBandwidth: false,
  largeText: false,
  language: "en",
};

const STORAGE_KEY = "kepler.settings.v1";

type Ctx = {
  settings: Settings;
  update: (patch: Partial<Settings>) => void;
  speak: (text: string) => void;
  stop: () => void;
  speaking: boolean;
  ready: boolean;
};

const SettingsContext = createContext<Ctx | null>(null);

function applyToDocument(settings: Settings) {
  const root = document.documentElement;
  root.dataset.font = settings.dyslexia ? "dyslexic" : "default";
  root.dataset.contrast = settings.highContrast ? "high" : "normal";
  root.dataset.motion = settings.reduceMotion ? "reduce" : "full";
  root.dataset.bandwidth = settings.lowBandwidth ? "low" : "full";
  root.dataset.text = settings.largeText ? "large" : "normal";
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [ready, setReady] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const saveTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    let stored: Partial<Settings> = {};
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) stored = JSON.parse(raw) as Partial<Settings>;
    } catch {
      stored = {};
    }
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const initial = { ...DEFAULTS, reduceMotion: prefersReduced, ...stored };
    setSettings(initial);
    applyToDocument(initial);
    setReady(true);

    fetch("/api/settings", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data?.settings) return;
        const merged = { ...initial, ...data.settings };
        setSettings(merged);
        applyToDocument(merged);
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        } catch {
          // ignore
        }
      })
      .catch(() => undefined);

    return () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
      window.speechSynthesis?.cancel();
    };
  }, []);

  const persist = useCallback((next: Settings) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      }).catch(() => undefined);
    }, 350);
  }, []);

  const update = useCallback(
    (patch: Partial<Settings>) => {
      setSettings((current) => {
        const next = { ...current, ...patch };
        applyToDocument(next);
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }, []);

  const speak = useCallback((text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 0.94;
    utterance.pitch = 1;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, []);

  const value = useMemo(
    () => ({ settings, update, speak, stop, speaking, ready }),
    [settings, update, speak, stop, speaking, ready],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error("useSettings must be used inside SettingsProvider");
  return context;
}
