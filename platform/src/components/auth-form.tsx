"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";

type Mode = "signup" | "login";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    grade: "9",
    guardianName: "",
    guardianEmail: "",
    consent: false,
  });

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const payload =
        mode === "signup"
          ? {
              name: form.name,
              email: form.email,
              password: form.password,
              grade: Number(form.grade),
              guardianName: form.guardianName,
              guardianEmail: form.guardianEmail,
              consent: form.consent,
            }
          : { email: form.email, password: form.password };

      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? "Something went wrong.");
        setPending(false);
        return;
      }
      router.push(mode === "signup" ? "/onboarding" : data.onboarded ? "/app" : "/onboarding");
      router.refresh();
    } catch {
      setError("Could not reach the server. Try again.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {mode === "signup" && (
        <div>
          <label className="field-label" htmlFor="name">
            Your name
          </label>
          <input
            id="name"
            className="field"
            autoComplete="name"
            required
            value={form.name}
            onChange={(event) => set("name", event.target.value)}
            placeholder="Aarav Sharma"
          />
        </div>
      )}

      <div>
        <label className="field-label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="field"
          autoComplete="email"
          required
          value={form.email}
          onChange={(event) => set("email", event.target.value)}
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className="field-label" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="password"
          className="field"
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          required
          minLength={mode === "signup" ? 8 : undefined}
          value={form.password}
          onChange={(event) => set("password", event.target.value)}
          placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
        />
      </div>

      {mode === "signup" && (
        <>
          <div>
            <span className="field-label">Class</span>
            <div className="grid grid-cols-2 gap-3">
              {["9", "10"].map((grade) => (
                <button
                  key={grade}
                  type="button"
                  onClick={() => set("grade", grade)}
                  aria-pressed={form.grade === grade}
                  className={`rounded-xl border px-4 py-3 text-left transition ${
                    form.grade === grade
                      ? "border-accent bg-accent/10"
                      : "border-line bg-deep/50 hover:bg-raise"
                  }`}
                >
                  <span className="block text-sm font-bold">Class {grade}</span>
                  <span className="block text-xs text-mute">
                    {grade === "9" ? "Foundations" : "Board year"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-line/70 bg-deep/40 p-4">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-faint">
              <ShieldCheck size={14} /> Guardian consent
            </p>
            <p className="mt-1 text-xs leading-relaxed text-mute">
              Because you are under 18, a parent or guardian confirms this account.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="guardianName">
                  Guardian name
                </label>
                <input
                  id="guardianName"
                  className="field"
                  required
                  value={form.guardianName}
                  onChange={(event) => set("guardianName", event.target.value)}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="guardianEmail">
                  Guardian email
                </label>
                <input
                  id="guardianEmail"
                  type="email"
                  className="field"
                  required
                  value={form.guardianEmail}
                  onChange={(event) => set("guardianEmail", event.target.value)}
                />
              </div>
            </div>
            <label className="mt-3 flex items-start gap-2 text-xs text-mute">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-line bg-deep accent-[#7c9cff]"
                checked={form.consent}
                onChange={(event) => set("consent", event.target.checked)}
                required
              />
              <span>
                My parent or guardian agrees to Kepler storing my learning data so it can teach me.
              </span>
            </label>
          </div>
        </>
      )}

      {error && (
        <p role="alert" className="rounded-lg border border-rose/40 bg-rose/10 px-3 py-2 text-sm text-rose">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary w-full" disabled={pending}>
        {pending ? <Loader2 size={16} className="animate-spin" /> : null}
        {mode === "signup" ? "Create my account" : "Sign in"}
        {!pending && <ArrowRight size={16} />}
      </button>

      <p className="text-center text-sm text-mute">
        {mode === "signup" ? (
          <>
            Already have an account?{" "}
            <Link href="/login" className="link">
              Sign in
            </Link>
          </>
        ) : (
          <>
            New to Kepler?{" "}
            <Link href="/signup" className="link">
              Create an account
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
