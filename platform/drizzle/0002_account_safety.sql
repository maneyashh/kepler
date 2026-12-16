-- Account safety: database-backed rate limiting and a real cascade for events.
CREATE TABLE IF NOT EXISTS rate_limits (
  key text PRIMARY KEY,
  count integer NOT NULL DEFAULT 0,
  reset_at timestamptz NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS rate_limits_reset_idx ON rate_limits (reset_at);
--> statement-breakpoint
-- Remove orphaned analytics rows before enforcing the foreign key.
DELETE FROM events WHERE user_id IS NOT NULL AND user_id NOT IN (SELECT id FROM users);
--> statement-breakpoint
DO $$
BEGIN
  ALTER TABLE events
    ADD CONSTRAINT events_user_id_fkey
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;
