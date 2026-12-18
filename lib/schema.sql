CREATE TABLE IF NOT EXISTS members (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  trade TEXT NOT NULL DEFAULT 'general',
  phone TEXT,
  daily_rate NUMERIC(10,2) DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS riads (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  neighborhood TEXT,
  address TEXT,
  contact_name TEXT,
  phone TEXT,
  email TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS jobs (
  id SERIAL PRIMARY KEY,
  riad_id INT REFERENCES riads(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  trade TEXT NOT NULL DEFAULT 'general',
  description TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  priority TEXT NOT NULL DEFAULT 'normal',
  scheduled_date DATE,
  member_ids INT[] NOT NULL DEFAULT '{}',
  price NUMERIC(12,2) DEFAULT 0,
  is_public BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS invoices (
  id SERIAL PRIMARY KEY,
  number TEXT NOT NULL UNIQUE,
  riad_id INT REFERENCES riads(id) ON DELETE SET NULL,
  job_id INT REFERENCES jobs(id) ON DELETE SET NULL,
  issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
  due_date DATE,
  items JSONB NOT NULL DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'draft',
  paid_amount NUMERIC(12,2) NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS attendance (
  member_id INT NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  day DATE NOT NULL,
  present BOOLEAN NOT NULL,
  PRIMARY KEY (member_id, day)
);
CREATE TABLE IF NOT EXISTS requests (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  riad TEXT,
  phone TEXT,
  email TEXT,
  message TEXT NOT NULL,
  category TEXT,
  neighborhood TEXT,
  address TEXT,
  service TEXT,
  urgency TEXT,
  preferred_date DATE,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS photos (
  id SERIAL PRIMARY KEY,
  job_id INT REFERENCES jobs(id) ON DELETE CASCADE,
  kind TEXT NOT NULL DEFAULT 'gallery',
  mime TEXT NOT NULL DEFAULT 'image/jpeg',
  data BYTEA NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS photos_job_idx ON photos(job_id);

ALTER TABLE requests ADD COLUMN IF NOT EXISTS category TEXT;
ALTER TABLE requests ADD COLUMN IF NOT EXISTS neighborhood TEXT;
ALTER TABLE requests ADD COLUMN IF NOT EXISTS address TEXT;
ALTER TABLE requests ADD COLUMN IF NOT EXISTS service TEXT;
ALTER TABLE requests ADD COLUMN IF NOT EXISTS urgency TEXT;
ALTER TABLE requests ADD COLUMN IF NOT EXISTS preferred_date DATE;
