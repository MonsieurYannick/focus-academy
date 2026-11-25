-- Certificats de fin de parcours (24/11/2026).
-- Conditions : toutes les leçons du parcours lues, tous les quiz réussis (QUIZ_PASS), puis projet final validé par l'administration.
-- Le nom imprimé et le titre du parcours sont figés au moment de la demande / de la délivrance.
CREATE TABLE certificates (
  -- Code de vérification public, ex. FA-1A2B3C-4D5E6F
  code TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id TEXT NOT NULL,
  course_title TEXT NOT NULL,
  hours INTEGER NOT NULL,
  -- Nom à imprimer, confirmé par l'élève (il peut différer du nom du compte : nom complet officiel).
  student_name TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('requested', 'issued', 'refused', 'revoked')),
  project_url TEXT NOT NULL DEFAULT '',
  project_note TEXT NOT NULL DEFAULT '',
  admin_note TEXT NOT NULL DEFAULT '',
  requested_at INTEGER NOT NULL,
  decided_at INTEGER,
  UNIQUE (user_id, course_id)
);
CREATE INDEX certificates_status ON certificates(status);
