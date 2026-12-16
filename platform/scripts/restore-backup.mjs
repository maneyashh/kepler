// Restore an encrypted Kepler backup into a database that already has the
// schema (run `npm run db:migrate` first). Existing rows are never overwritten:
// every insert uses ON CONFLICT DO NOTHING.
//
// Usage: node scripts/restore-backup.mjs backups/<file>.json.enc --confirm
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";
import { neon } from "@neondatabase/serverless";
import { decryptEnvelope } from "./backup-crypto.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RESTORE_ORDER = [
  "users",
  "settings",
  "consents",
  "auth_sessions",
  "mastery",
  "runs",
  "attempts",
  "paper_attempts",
  "events",
  "rate_limits",
  "schema_migrations",
];
const BATCH_SIZE = 100;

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

function normalize(value) {
  if (value === undefined || value === null) return null;
  if (typeof value === "object") return JSON.stringify(value);
  return value;
}

async function restoreTable(query, table, rows) {
  if (!rows?.length) return 0;
  const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  const quotedColumns = columns.map((column) => `"${column.replace(/"/g, '""')}"`).join(", ");
  let restored = 0;
  for (let offset = 0; offset < rows.length; offset += BATCH_SIZE) {
    const batch = rows.slice(offset, offset + BATCH_SIZE);
    const params = [];
    const tuples = batch.map((row) => {
      const placeholders = columns.map((column) => {
        params.push(normalize(row[column]));
        return `$${params.length}`;
      });
      return `(${placeholders.join(", ")})`;
    });
    await query(
      `INSERT INTO "${table}" (${quotedColumns}) VALUES ${tuples.join(", ")} ON CONFLICT DO NOTHING`,
      params,
    );
    restored += batch.length;
  }
  return restored;
}

const file = process.argv[2];
const confirmed = process.argv.includes("--confirm") || process.env.KEPLER_RESTORE_CONFIRM === "1";
const localOnly = process.argv.includes("--local");

if (!file || !confirmed) {
  console.error("Usage: node scripts/restore-backup.mjs backups/<file>.json.enc --confirm [--local]");
  console.error("This inserts missing rows only and never overwrites existing data.");
  process.exit(1);
}

try {
  const envelope = JSON.parse(readFileSync(path.resolve(file), "utf8"));
  const payload = decryptEnvelope(envelope, process.env.KEPLER_BACKUP_KEY);
  if (payload.format !== "kepler-backup-data" || payload.version !== 1) {
    throw new Error("The backup payload has an unexpected format.");
  }
  const tables = payload.tables ?? {};
  for (const table of Object.keys(tables)) {
    if (!RESTORE_ORDER.includes(table)) {
      throw new Error(`Refusing unknown table in backup: ${table}`);
    }
  }

  const url = localOnly
    ? undefined
    : (process.env.DATABASE_URL_ADMIN ?? process.env.DATABASE_URL)?.trim();
  let query;
  let close = async () => {};
  if (url) {
    const sql = neon(url);
    query = (text, params) => sql.query(text, params);
  } else {
    const dir = process.env.KEPLER_PG_DIR ?? path.join(ROOT, "data/pg");
    const client = new PGlite(dir);
    query = (text, params) => client.query(text, params);
    close = () => client.close();
  }

  console.log(`Restoring ${path.basename(file)} (created ${payload.createdAt}, source ${payload.source})`);
  let total = 0;
  try {
    for (const table of RESTORE_ORDER) {
      const count = await restoreTable(query, table, tables[table]);
      total += count;
      if (count) console.log(`  ${table}: ${count} rows offered`);
    }
  } finally {
    await close();
  }
  console.log(`Restore complete. ${total} rows offered; conflicts were left untouched.`);
} catch (error) {
  console.error(`Restore failed: ${error.message}`);
  process.exit(1);
}
