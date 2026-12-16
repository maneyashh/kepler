import {
  boolean,
  doublePrecision,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  grade: integer("grade").notNull().default(9),
  examDate: text("exam_date"),
  onboarded: boolean("onboarded").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const authSessions = pgTable("auth_sessions", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull().unique(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const settings = pgTable("settings", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  dyslexia: boolean("dyslexia").notNull().default(false),
  readAloud: boolean("read_aloud").notNull().default(false),
  highContrast: boolean("high_contrast").notNull().default(false),
  reduceMotion: boolean("reduce_motion").notNull().default(false),
  lowBandwidth: boolean("low_bandwidth").notNull().default(false),
  largeText: boolean("large_text").notNull().default(false),
  language: text("language").notNull().default("en"),
});

export const consents = pgTable("consents", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  guardianName: text("guardian_name").notNull(),
  guardianEmail: text("guardian_email").notNull(),
  version: text("version").notNull(),
  grantedAt: timestamp("granted_at", { withTimezone: true }).notNull().defaultNow(),
});

export const mastery = pgTable(
  "mastery",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    conceptId: text("concept_id").notNull(),
    estimate: doublePrecision("estimate").notNull().default(0.15),
    confidence: doublePrecision("confidence").notNull().default(0),
    evidence: integer("evidence").notNull().default(0),
    hints: integer("hints").notNull().default(0),
    correct: integer("correct").notNull().default(0),
    streak: integer("streak").notNull().default(0),
    lastSeen: timestamp("last_seen", { withTimezone: true }),
    nextReview: timestamp("next_review", { withTimezone: true }),
  },
  (table) => [primaryKey({ columns: [table.userId, table.conceptId] })],
);

export const runs = pgTable("runs", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  conceptId: text("concept_id").notNull(),
  kind: text("kind").notNull(),
  itemIds: jsonb("item_ids").$type<string[]>().notNull(),
  cursor: integer("cursor").notNull().default(0),
  correctCount: integer("correct_count").notNull().default(0),
  hintsTotal: integer("hints_total").notNull().default(0),
  state: text("state").notNull().default("active"),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
});

export const attempts = pgTable("attempts", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  runId: text("run_id"),
  conceptId: text("concept_id").notNull(),
  itemId: text("item_id").notNull(),
  answer: text("answer").notNull(),
  correct: boolean("correct").notNull(),
  hints: integer("hints").notNull().default(0),
  ms: integer("ms").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const paperAttempts = pgTable("paper_attempts", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  paperId: text("paper_id").notNull(),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
  readingEndsAt: timestamp("reading_ends_at", { withTimezone: true }).notNull(),
  writingEndsAt: timestamp("writing_ends_at", { withTimezone: true }).notNull(),
  submittedAt: timestamp("submitted_at", { withTimezone: true }),
  state: text("state").notNull().default("active"),
  answers: jsonb("answers").$type<Record<string, string>>(),
});

export const events = pgTable("events", {
  id: text("id").primaryKey(),
  userId: text("user_id").references(() => users.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  meta: jsonb("meta").$type<Record<string, unknown>>(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
