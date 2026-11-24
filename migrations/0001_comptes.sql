-- Comptes, sessions, progression, codes d'invitation, paiements, réglages.
-- Appliquer en local : npx wrangler d1 migrations apply focus-academy --local
-- En ligne (avec accord) : npx wrangler d1 migrations apply focus-academy --remote

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  password_iterations INTEGER NOT NULL,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  -- none : compte créé, rien payé ; invited : code d'invitation ; paid : paiement reçu ; manual : accordé par l'admin
  access TEXT NOT NULL DEFAULT 'none' CHECK (access IN ('none', 'invited', 'paid', 'manual')),
  must_change_password INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  last_seen_at INTEGER
);

CREATE TABLE sessions (
  -- SHA-256 du jeton du cookie : le jeton lui-même n'est jamais stocké.
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX sessions_user ON sessions(user_id);

CREATE TABLE progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('lesson', 'quiz', 'check', 'mission', 'last')),
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, kind, key)
);

CREATE TABLE invites (
  code TEXT PRIMARY KEY,
  note TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  used_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  used_at INTEGER
);

CREATE TABLE payments (
  reference TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  -- Montant en unités de la monnaie (FCFA), pas en sous-unités du prestataire.
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending', 'success', 'failed')),
  created_at INTEGER NOT NULL,
  paid_at INTEGER,
  channel TEXT
);
CREATE INDEX payments_user ON payments(user_id);

CREATE TABLE attempts (
  key TEXT NOT NULL,
  at INTEGER NOT NULL
);
CREATE INDEX attempts_key ON attempts(key, at);

CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
INSERT INTO settings (key, value) VALUES ('currency', 'XOF');
