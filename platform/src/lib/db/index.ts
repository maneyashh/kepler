import { mkdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "./schema";

type Store = {
  client: PGlite;
  db: ReturnType<typeof drizzle<typeof schema>>;
  ready: Promise<void>;
};

const globalStore = globalThis as unknown as { __kepler?: Store };

function createStore(): Store {
  const dir = process.env.KEPLER_PG_DIR ?? "./data/pg";
  mkdirSync(dir, { recursive: true });
  const client = new PGlite(dir);
  const db = drizzle(client, { schema });
  return { client, db, ready: migrate(client) };
}

async function migrate(client: PGlite) {
  await client.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id text PRIMARY KEY,
      email text NOT NULL UNIQUE,
      password_hash text NOT NULL,
      name text NOT NULL,
      grade integer NOT NULL DEFAULT 9,
      exam_date text,
      onboarded boolean NOT NULL DEFAULT false,
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS auth_sessions (
      id text PRIMARY KEY,
      user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash text NOT NULL UNIQUE,
      expires_at timestamptz NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS settings (
      user_id text PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      dyslexia boolean NOT NULL DEFAULT false,
      read_aloud boolean NOT NULL DEFAULT false,
      high_contrast boolean NOT NULL DEFAULT false,
      reduce_motion boolean NOT NULL DEFAULT false,
      low_bandwidth boolean NOT NULL DEFAULT false,
      large_text boolean NOT NULL DEFAULT false,
      language text NOT NULL DEFAULT 'en'
    );

    CREATE TABLE IF NOT EXISTS consents (
      id text PRIMARY KEY,
      user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      guardian_name text NOT NULL,
      guardian_email text NOT NULL,
      version text NOT NULL,
      granted_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS mastery (
      user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      concept_id text NOT NULL,
      estimate double precision NOT NULL DEFAULT 0.15,
      confidence double precision NOT NULL DEFAULT 0,
      evidence integer NOT NULL DEFAULT 0,
      hints integer NOT NULL DEFAULT 0,
      correct integer NOT NULL DEFAULT 0,
      streak integer NOT NULL DEFAULT 0,
      last_seen timestamptz,
      next_review timestamptz,
      PRIMARY KEY (user_id, concept_id)
    );

    CREATE TABLE IF NOT EXISTS runs (
      id text PRIMARY KEY,
      user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      concept_id text NOT NULL,
      kind text NOT NULL,
      item_ids jsonb NOT NULL,
      cursor integer NOT NULL DEFAULT 0,
      correct_count integer NOT NULL DEFAULT 0,
      hints_total integer NOT NULL DEFAULT 0,
      state text NOT NULL DEFAULT 'active',
      started_at timestamptz NOT NULL DEFAULT now(),
      completed_at timestamptz
    );

    CREATE TABLE IF NOT EXISTS attempts (
      id text PRIMARY KEY,
      user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      run_id text,
      concept_id text NOT NULL,
      item_id text NOT NULL,
      answer text NOT NULL,
      correct boolean NOT NULL,
      hints integer NOT NULL DEFAULT 0,
      ms integer NOT NULL DEFAULT 0,
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS events (
      id text PRIMARY KEY,
      user_id text,
      type text NOT NULL,
      meta jsonb,
      created_at timestamptz NOT NULL DEFAULT now()
    );

    CREATE TABLE IF NOT EXISTS paper_attempts (
      id text PRIMARY KEY,
      user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      paper_id text NOT NULL,
      started_at timestamptz NOT NULL DEFAULT now(),
      reading_ends_at timestamptz NOT NULL,
      writing_ends_at timestamptz NOT NULL,
      submitted_at timestamptz,
      state text NOT NULL DEFAULT 'active',
      answers jsonb
    );

    CREATE INDEX IF NOT EXISTS attempts_user_idx ON attempts (user_id, created_at);
    CREATE INDEX IF NOT EXISTS mastery_review_idx ON mastery (user_id, next_review);
    CREATE INDEX IF NOT EXISTS auth_sessions_user_idx ON auth_sessions (user_id);
    CREATE INDEX IF NOT EXISTS events_user_idx ON events (user_id, created_at);
    CREATE INDEX IF NOT EXISTS paper_attempts_user_idx ON paper_attempts (user_id, paper_id, started_at);
  `);
}

function getStore(): Store {
  if (!globalStore.__kepler) globalStore.__kepler = createStore();
  return globalStore.__kepler;
}

// Lazy proxy: importing this module (for example while Next collects page
// data at build time) must not open the embedded database. The store is only
// created on the first real query, inside the server runtime.
export const db = new Proxy({} as Store["db"], {
  get(_target, property, receiver) {
    const store = getStore().db as unknown as Record<PropertyKey, unknown>;
    const value = Reflect.get(store, property, receiver);
    return typeof value === "function" ? value.bind(store) : value;
  },
});

export async function ready() {
  await getStore().ready;
}

export { schema };
