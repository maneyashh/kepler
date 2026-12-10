import { promises as fs } from "fs";
import path from "path";
import type { DB, DailyPlan, Session, Student } from "./types";
import { createSeedDB } from "./seed";

const DATA_DIR = process.env.KEPLER_DATA_DIR
  ? path.resolve(process.env.KEPLER_DATA_DIR)
  : path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

type GlobalCache = {
  keplerDb?: DB;
  keplerQueue?: Promise<unknown>;
};

const globalCache = globalThis as unknown as GlobalCache;

async function load(): Promise<DB> {
  if (globalCache.keplerDb) return globalCache.keplerDb;
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as DB;
    globalCache.keplerDb = parsed;
    return parsed;
  } catch {
    const seeded = createSeedDB();
    await persist(seeded);
    globalCache.keplerDb = seeded;
    return seeded;
  }
}

async function persist(db: DB) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf8");
}

export async function getDB(): Promise<DB> {
  const db = await load();
  return structuredClone(db);
}

export async function mutateDB<T>(mutator: (db: DB) => T | Promise<T>): Promise<T> {
  const run = async () => {
    const db = await load();
    const result = await mutator(db);
    await persist(db);
    return result;
  };
  const previous = globalCache.keplerQueue ?? Promise.resolve();
  const next = previous.then(run, run);
  globalCache.keplerQueue = next.catch(() => undefined);
  return next;
}

export async function resetDB(): Promise<DB> {
  const seeded = createSeedDB();
  globalCache.keplerDb = seeded;
  await persist(seeded);
  return seeded;
}

export async function getStudent(id = "maya-chen"): Promise<Student | undefined> {
  const db = await getDB();
  return db.students.find((student) => student.id === id);
}

export async function getClassStudents(): Promise<Student[]> {
  const db = await getDB();
  return db.students.filter((student) => db.class.studentIds.includes(student.id));
}

export async function getPlan(studentId: string): Promise<DailyPlan | undefined> {
  const db = await getDB();
  return db.plans[studentId];
}

export async function getSession(id: string): Promise<Session | undefined> {
  const db = await getDB();
  return db.sessions.find((session) => session.id === id);
}

export async function saveSession(session: Session): Promise<void> {
  await mutateDB((db) => {
    const index = db.sessions.findIndex((item) => item.id === session.id);
    if (index >= 0) db.sessions[index] = session;
    else db.sessions.push(session);
  });
}

export async function updateStudent(student: Student): Promise<void> {
  await mutateDB((db) => {
    const index = db.students.findIndex((item) => item.id === student.id);
    if (index >= 0) db.students[index] = student;
  });
}
