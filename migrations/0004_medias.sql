-- Emplacements médias des leçons (::media{id="…"}) : liens collés par l'école dans l'administration.
-- credit : nom du créateur, affiché discrètement sous le lecteur (vide = vidéo de l'école).
-- Une ligne absente = emplacement vide, qui n'affiche rien dans la leçon.
CREATE TABLE media (
  slot TEXT PRIMARY KEY,
  url TEXT NOT NULL,
  credit TEXT NOT NULL DEFAULT '', -- créateur de la vidéo quand elle n'appartient pas à l'école
  updated_at INTEGER NOT NULL
);
