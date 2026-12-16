"use client";

import { useState } from "react";
import { CheckCircle2, KeyRound, Loader2 } from "lucide-react";

export function PasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setDone(false);
    if (newPassword !== confirmPassword) {
      setError("The new passwords do not match.");
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/account/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? "Could not change the password.");
        setPending(false);
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setDone(true);
      setPending(false);
    } catch {
      setError("Could not reach the server. Try again.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-4 max-w-md space-y-4">
      <div>
        <label className="field-label" htmlFor="current-password">
          Current password
        </label>
        <input
          id="current-password"
          type="password"
          className="field"
          autoComplete="current-password"
          required
          value={currentPassword}
          onChange={(event) => setCurrentPassword(event.target.value)}
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="new-password">
            New password
          </label>
          <input
            id="new-password"
            type="password"
            className="field"
            autoComplete="new-password"
            minLength={8}
            maxLength={120}
            required
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            placeholder="At least 8 characters"
          />
        </div>
        <div>
          <label className="field-label" htmlFor="confirm-password">
            Repeat new password
          </label>
          <input
            id="confirm-password"
            type="password"
            className="field"
            autoComplete="new-password"
            minLength={8}
            maxLength={120}
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-rose/40 bg-rose/10 px-3 py-2 text-sm text-rose">
          {error}
        </p>
      )}
      {done && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-lg border border-mint/40 bg-mint/10 px-3 py-2 text-sm text-mint"
        >
          <CheckCircle2 size={15} /> Password changed. Other devices have been signed out.
        </p>
      )}

      <button type="submit" className="btn-ghost text-sm" disabled={pending}>
        {pending ? <Loader2 size={16} className="animate-spin" /> : <KeyRound size={16} />}
        Change password
      </button>
    </form>
  );
}
