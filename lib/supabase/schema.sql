-- Run this in your Supabase SQL editor to set up the database schema

-- Companions table: each row is one AI companion
CREATE TABLE IF NOT EXISTS companions (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vapi_assistant_id    TEXT NOT NULL UNIQUE,
  vapi_phone_number_id TEXT,
  phone_number         TEXT,
  name                 TEXT NOT NULL,
  recipient_name       TEXT,
  recipient_phone      TEXT,
  voice_id             TEXT,
  status               TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at           TIMESTAMPTZ DEFAULT NOW(),
  updated_at           TIMESTAMPTZ DEFAULT NOW()
);

-- Schedules table: recurring call config for each companion
CREATE TABLE IF NOT EXISTS schedules (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  companion_id   UUID REFERENCES companions(id) ON DELETE CASCADE,
  days_of_week   INTEGER[] NOT NULL DEFAULT '{}',  -- 0=Sun 1=Mon ... 6=Sat
  call_time      TIME NOT NULL,                     -- local time of call
  timezone       TEXT NOT NULL DEFAULT 'America/New_York',
  is_active      BOOLEAN DEFAULT TRUE,
  next_call_at   TIMESTAMPTZ,
  dispatching    BOOLEAN DEFAULT FALSE,             -- prevents double dispatch
  created_at     TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (companion_id)
);

-- Call logs table: written by Vapi webhook handler
CREATE TABLE IF NOT EXISTS call_logs (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  companion_id     UUID REFERENCES companions(id),
  vapi_call_id     TEXT UNIQUE,
  direction        TEXT CHECK (direction IN ('inbound', 'outbound')),
  status           TEXT DEFAULT 'queued',
  duration_seconds INTEGER,
  recording_url    TEXT,
  transcript       TEXT,
  started_at       TIMESTAMPTZ,
  ended_at         TIMESTAMPTZ,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_schedules_next_call ON schedules (next_call_at) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_call_logs_companion ON call_logs (companion_id);
CREATE INDEX IF NOT EXISTS idx_call_logs_vapi_id ON call_logs (vapi_call_id);

-- Auto-update updated_at on companions
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER companions_updated_at
  BEFORE UPDATE ON companions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
