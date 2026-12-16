// Applies SQL migrations in drizzle/ to the configured database.
// With DATABASE_URL set (Neon in production), uses Neon's HTTP driver.
// Without it, applies them to the local PGlite store in KEPLER_PG_DIR.
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";
import { neon } from "@neondatabase/serverless";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MIGRATIONS_DIR = path.join(ROOT, "drizzle");
const STATEMENT_BREAKPOINT = "--> statement-breakpoint";

function loadEnv(filename) {
  const file = path.join(ROOT, filename);
  if (!existsSync(file)) return;
  for (const raw of readFileSync(file, "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const separator = line.indexOf("=");
    if (separator <= 0) continue;
    const key = line.slice(0, separator).trim();
    if (process.env[key] !== undefined) continue;
    let value = line.slice(separator + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}

loadEnv(".env.local");
loadEnv(".env");

const migrations = readdirSync(MIGRATIONS_DIR)
  .filter((file) => file.endsWith(".sql"))
  .sort()
  .map((file) => ({
    file,
    statements: readFileSync(path.join(MIGRATIONS_DIR, file), "utf8")
      .split(STATEMENT_BREAKPOINT)
      .map((statement) => statement.trim())
      .filter(Boolean),
  }));

// Migrations need DDL rights. Prefer the admin URL when the runtime URL points
// at a scoped read/write role.
const databaseUrl = (
  process.env.DATABASE_URL_ADMIN ??
  process.env.DATABASE_URL_UNPOOLED ??
  process.env.DATABASE_URL
)?.trim();

async function migrateNeon(url) {
  const sql = neon(url);
  await sql.query(
    "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())",
  );
  const rows = await sql.query("SELECT name FROM schema_migrations");
  const applied = new Set(rows.map((row) => row.name));
  let count = 0;
  for (const migration of migrations) {
    if (applied.has(migration.file)) continue;
    for (const statement of migration.statements) {
      await sql.query(statement);
    }
    await sql.query(
      "INSERT INTO schema_migrations (name) VALUES ($1) ON CONFLICT (name) DO NOTHING",
      [migration.file],
    );
    console.log(`applied ${migration.file}`);
    count += 1;
  }
  console.log(
    count
      ? `Neon Postgres is up to date (${count} migration applied).`
      : "Neon Postgres is already up to date.",
  );
}

async function migrateLocal() {
  const dir = process.env.KEPLER_PG_DIR ?? path.join(ROOT, "data/pg");
  mkdirSync(dir, { recursive: true });
  const client = new PGlite(dir);
  try {
    await client.exec(
      "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());",
    );
    const result = await client.query("SELECT name FROM schema_migrations");
    const applied = new Set(result.rows.map((row) => row.name));
    let count = 0;
    for (const migration of migrations) {
      if (applied.has(migration.file)) continue;
      for (const statement of migration.statements) {
        await client.exec(statement);
      }
      await client.query(
        "INSERT INTO schema_migrations (name) VALUES ($1) ON CONFLICT (name) DO NOTHING",
        [migration.file],
      );
      console.log(`applied ${migration.file}`);
      count += 1;
    }
    console.log(
      count
        ? `Local PGlite is up to date (${count} migration applied) at ${dir}.`
        : `Local PGlite is already up to date at ${dir}.`,
    );
  } finally {
    await client.close();
  }
}

if (process.argv.includes("--local")) {
  await migrateLocal();
} else if (!databaseUrl) {
  await migrateLocal();
} else if (!/^postgres(ql)?:\/\//i.test(databaseUrl)) {
  console.error("DATABASE_URL must start with postgres:// or postgresql://");
  process.exit(1);
} else {
  await migrateNeon(databaseUrl);
}
