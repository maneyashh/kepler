"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2, X } from "lucide-react";

export function DeleteAccountPanel() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function remove(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      const response = await fetch("/api/account/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, confirmation }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? "Could not remove the account.");
        setPending(false);
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Could not reach the server. Try again.");
      setPending(false);
    }
  }

  if (!open) {
    return (
      <button type="button" className="btn-danger text-sm" onClick={() => setOpen(true)}>
        <Trash2 size={16} /> Remove my account
      </button>
    );
  }

  return (
    <form onSubmit={remove} className="max-w-md space-y-4" aria-describedby="delete-help">
      <p id="delete-help" className="text-xs leading-relaxed text-mute">
        Enter your password and type <span className="font-bold text-ink">DELETE</span> to confirm.
      </p>
      <div>
        <label className="field-label" htmlFor="delete-password">
          Password
        </label>
        <input
          id="delete-password"
          type="password"
          className="field"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </div>
      <div>
        <label className="field-label" htmlFor="delete-confirmation">
          Type DELETE
        </label>
        <input
          id="delete-confirmation"
          className="field"
          autoComplete="off"
          spellCheck={false}
          required
          value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)}
          placeholder="DELETE"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-rose/40 bg-rose/10 px-3 py-2 text-sm text-rose">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          className="btn-danger text-sm"
          disabled={pending || confirmation !== "DELETE" || password.length === 0}
        >
          {pending ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
          Delete permanently
        </button>
        <button
          type="button"
          className="btn-ghost text-sm"
          disabled={pending}
          onClick={() => {
            setOpen(false);
            setPassword("");
            setConfirmation("");
            setError(null);
          }}
        >
          <X size={15} /> Cancel
        </button>
      </div>
    </form>
  );
}
