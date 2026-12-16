import "server-only";
import { mkdirSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import type { PgDatabase } from "drizzle-orm/pg-core";
import * as schema from "./schema";

type Database = PgDatabase<any, typeof schema>;

type Store = {
  db: Database;
  ready: Promise<void>;
};

const MIGRATIONS_DIR = path.join(process.cwd(), "drizzle");
const STATEMENT_BREAKPOINT = "--> statement-breakpoint";

const globalStore = globalThis as unknown as { __kepler?: Store };

function readMigrations() {
  return readdirSync(MIGRATIONS_DIR)
    .filter((file) => file.endsWith(".sql"))
    .sort()
    .map((file) => ({
      file,
      statements: readFileSync(path.join(MIGRATIONS_DIR, file), "utf8")
        .split(STATEMENT_BREAKPOINT)
        .map((statement) => statement.trim())
        .filter(Boolean),
    }));
}

async function migrateLocal(client: PGlite) {
  await client.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name text PRIMARY KEY,
      applied_at timestamptz NOT NULL DEFAULT now()
    );
  `);
  const appliedResult = await client.query<{ name: string }>("SELECT name FROM schema_migrations");
  const applied = new Set(appliedResult.rows.map((row) => row.name));
  for (const migration of readMigrations()) {
    if (applied.has(migration.file)) continue;
    for (const statement of migration.statements) await client.exec(statement);
    await client.query(
      "INSERT INTO schema_migrations (name) VALUES ($1) ON CONFLICT (name) DO NOTHING",
      [migration.file],
    );
  }
}

function createLocalStore(): Store {
  const dir = process.env.KEPLER_PG_DIR ?? "./data/pg";
  mkdirSync(dir, { recursive: true });
  const client = new PGlite(dir);
  const db = drizzlePglite(client, { schema }) as unknown as Database;
  return { db, ready: migrateLocal(client) };
}

function createNeonStore(url: string): Store {
  // Neon's HTTP driver is serverless-friendly and needs no connection pool.
  // Schema changes are applied explicitly with `npm run db:migrate`.
  const sql = neon(url);
  const db = drizzleNeon(sql, { schema }) as unknown as Database;
  return { db, ready: Promise.resolve() };
}

function createStore(): Store {
  const url = process.env.DATABASE_URL?.trim();
  return url ? createNeonStore(url) : createLocalStore();
}

function getStore(): Store {
  if (!globalStore.__kepler) globalStore.__kepler = createStore();
  return globalStore.__kepler;
}

// Lazy proxy: importing this module (for example while Next collects page
// data at build time) must not open the embedded database. The store is only
// created on the first real query, inside the server runtime.
export const db = new Proxy({} as Database, {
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
