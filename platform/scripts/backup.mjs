// Encrypted off-platform backup of the Kepler database.
//
// Create:  npm run db:backup
// Verify:  node scripts/backup.mjs --verify backups/<file>.enc
//
// The passphrase comes from KEPLER_BACKUP_KEY (at least 16 characters) and is
// never written to disk. Files are written to backups/ which is gitignored.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";
import { neon } from "@neondatabase/serverless";
import { decryptEnvelope, encryptJson } from "./backup-crypto.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BACKUP_DIR = path.join(ROOT, "backups");

const TABLES = [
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

function countRows(tables) {
  return Object.fromEntries(TABLES.map((table) => [table, tables[table]?.length ?? 0]));
}

async function readNeon(url) {
  const sql = neon(url);
  const tables = {};
  for (const table of TABLES) {
    tables[table] = await sql.query(`SELECT * FROM ${table}`);
  }
  return { source: "neon", tables };
}

async function readLocal() {
  const dir = process.env.KEPLER_PG_DIR ?? path.join(ROOT, "data/pg");
  const client = new PGlite(dir);
  try {
    const tables = {};
    for (const table of TABLES) {
      const result = await client.query(`SELECT * FROM ${table}`);
      tables[table] = result.rows;
    }
    return { source: "pglite", tables };
  } finally {
    await client.close();
  }
}

function timestamp() {
  return new Date().toISOString().replace(/[-:]/g, "").replace(/\..+$/, "").replace("T", "-");
}

async function verify(file) {
  const envelope = JSON.parse(readFileSync(file, "utf8"));
  const payload = decryptEnvelope(envelope, process.env.KEPLER_BACKUP_KEY);
  if (payload.format !== "kepler-backup-data" || payload.version !== 1) {
    throw new Error("The backup payload has an unexpected format.");
  }
  const counts = countRows(payload.tables ?? {});
  console.log(`Backup OK: ${path.relative(ROOT, file)}`);
  console.log(`Created: ${payload.createdAt} · source: ${payload.source}`);
  console.log(
    `Rows: ${Object.entries(counts)
      .map(([table, count]) => `${table} ${count}`)
      .join(" · ")}`,
  );
}

async function create() {
  const passphrase = process.env.KEPLER_BACKUP_KEY?.trim();
  if (!passphrase || passphrase.length < 16) {
    console.error("Set KEPLER_BACKUP_KEY to at least 16 characters before running a backup.");
    process.exit(1);
  }

  const url = (process.env.BACKUP_DATABASE_URL ?? process.env.DATABASE_URL)?.trim();
  const dump = url ? await readNeon(url) : await readLocal();
  const counts = countRows(dump.tables);
  const payload = {
    format: "kepler-backup-data",
    version: 1,
    createdAt: new Date().toISOString(),
    source: dump.source,
    tables: dump.tables,
    counts,
  };
  const envelope = encryptJson(payload, passphrase);

  mkdirSync(BACKUP_DIR, { recursive: true });
  const file = path.join(BACKUP_DIR, `kepler-${timestamp()}.json.enc`);
  writeFileSync(file, JSON.stringify(envelope), { mode: 0o600 });
  const size = (statSync(file).size / 1024).toFixed(1);
  console.log(`Encrypted backup written to ${path.relative(ROOT, file)} (${size} kB)`);
  console.log(
    `Rows: ${Object.entries(counts)
      .map(([table, count]) => `${table} ${count}`)
      .join(" · ")}`,
  );
  console.log("Keep KEPLER_BACKUP_KEY somewhere safe and separate from the backup file.");
}

const args = process.argv.slice(2);
try {
  if (args[0] === "--verify") {
    const file = args[1];
    if (!file) {
      console.error("Usage: node scripts/backup.mjs --verify backups/<file>.json.enc");
      process.exit(1);
    }
    await verify(path.resolve(file));
  } else {
    await create();
  }
} catch (error) {
  console.error(`Backup failed: ${error.message}`);
  process.exit(1);
}
