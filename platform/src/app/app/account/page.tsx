import Link from "next/link";
import { Database, Download, KeyRound, ShieldCheck, UserRound } from "lucide-react";
import { eq } from "drizzle-orm";
import { requireOnboarded } from "@/lib/auth";
import { db, ready, schema } from "@/lib/db";
import { DeleteAccountPanel } from "@/components/account-controls";
import { PasswordForm } from "@/components/password-form";

export const metadata = { title: "Account & data — Kepler" };

export default async function AccountPage() {
  const user = await requireOnboarded();
  await ready();
  const consentRows = await db
    .select()
    .from(schema.consents)
    .where(eq(schema.consents.userId, user.id))
    .limit(1);
  const consent = consentRows[0];

  return (
    <div className="space-y-6">
      <header className="max-w-2xl">
        <p className="eyebrow">Account · Class {user.grade}</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
          Your account, your data.
        </h1>
        <p className="mt-2 text-mute">
          Download a copy of everything Kepler knows about your learning, or remove the account and
          its history. No hidden profile, no advertising data.
        </p>
      </header>

      <section className="panel p-6 sm:p-8">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold">
          <UserRound size={18} className="text-accent" /> Profile
        </h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="eyebrow">Name</dt>
            <dd className="mt-1 truncate text-sm font-semibold text-ink">{user.name}</dd>
          </div>
          <div>
            <dt className="eyebrow">Email</dt>
            <dd className="mt-1 truncate text-sm font-semibold text-ink">{user.email}</dd>
          </div>
          <div>
            <dt className="eyebrow">Class</dt>
            <dd className="mt-1 text-sm font-semibold text-ink">Class {user.grade}</dd>
          </div>
          <div>
            <dt className="eyebrow">Guardian consent</dt>
            <dd className="mt-1 flex items-start gap-2 text-sm text-mute">
              <ShieldCheck size={16} className="mt-0.5 shrink-0 text-mint" />
              {consent
                ? `On file for ${consent.guardianName} (version ${consent.version}).`
                : "No consent record found. Ask a guardian before continuing."}
            </dd>
          </div>
        </dl>
        {user.examDate && (
          <p className="mt-4 text-xs text-faint">
            Target exam date: <span className="font-semibold text-mute">{user.examDate}</span>
          </p>
        )}
      </section>

      <section className="panel p-6 sm:p-8">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold">
          <KeyRound size={18} className="text-accent" /> Change password
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-mute">
          Confirm your current password to choose a new one. Every other session is signed out, so
          a lost laptop or shared browser cannot keep using your account.
        </p>
        <PasswordForm />
      </section>

      <section className="panel p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold">
              <Database size={18} className="text-accent" /> Export my data
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-mute">
              A fresh JSON file with your profile, settings, guardian consent record, mastery
              estimates, practice answers, paper attempts and activity trail. It is generated for
              this request and never cached.
            </p>
          </div>
          <a href="/api/account/export" className="btn-ghost text-sm" download>
            <Download size={16} /> Download JSON
          </a>
        </div>
      </section>

      <section className="rounded-xl2 border border-rose/30 bg-rose/5 p-6 sm:p-8">
        <div className="max-w-xl">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-rose">
            <ShieldCheck size={18} /> Remove my account
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-mute">
            Deleting removes your profile, guardian consent, sessions, mastery, practice runs,
            answers, paper attempts and activity. It cannot be undone. Export a copy first if you
            may want it later.
          </p>
          <p className="mt-2 text-xs text-faint">
            Need a break instead?{" "}
            <Link href="/app" className="link">
              Just sign out
            </Link>{" "}
            from the account menu.
          </p>
        </div>
        <div className="mt-5">
          <DeleteAccountPanel />
        </div>
      </section>
    </div>
  );
}
