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
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS auth_sessions (
  id text PRIMARY KEY,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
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
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS consents (
  id text PRIMARY KEY,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  guardian_name text NOT NULL,
  guardian_email text NOT NULL,
  version text NOT NULL,
  granted_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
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
--> statement-breakpoint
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
--> statement-breakpoint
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
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS events (
  id text PRIMARY KEY,
  user_id text,
  type text NOT NULL,
  meta jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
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
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS attempts_user_idx ON attempts (user_id, created_at);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS mastery_review_idx ON mastery (user_id, next_review);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS auth_sessions_user_idx ON auth_sessions (user_id);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS events_user_idx ON events (user_id, created_at);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS paper_attempts_user_idx ON paper_attempts (user_id, paper_id, started_at);
