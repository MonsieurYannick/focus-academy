-- Emplacements médias des leçons (::media{id="…"}) : liens collés par l'école dans l'administration.
-- Une ligne absente = emplacement vide, qui n'affiche rien dans la leçon.
CREATE TABLE media (
  slot TEXT PRIMARY KEY,
  url TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
