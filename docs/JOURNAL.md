# Journal

Entrées les plus récentes en haut. Modèle : **Demande · Changements · Décisions · Vérifié · Non vérifié · Commit/déploiement · Reste**. Ne pas réécrire une ancienne entrée ; ajouter une correction. Heures UTC.

## 06/12/2026 — Push autorisé en permanence ; branches poussées sur GitHub

- **Demande :** « fais-le toi-même, je te donne cette autorisation désormais ».
- **Changements :** `CLAUDE.md` (deux dossiers) : règle « Pousser aussi » après chaque commit ; le push sort de la liste « Demander avant ».
- **Vérifié :** `git push -u origin rebuild-studio-3d production` réussi (nouvelles branches sur `github.com/MonsieurYannick/focus-academy`, suivi configuré). Correction de l’entrée précédente : le push n’est plus en attente.

## 06/12/2026 — Nouvelle règle : toujours commiter ; premier commit des deux dossiers

- **Demande :** « il faut toujours le faire absolument, je ne veux plus revenir sur ça » (après le constat que rien n’était commité).
- **Changements :** `CLAUDE.md` (dossier de travail et copie de production) : règle « Commiter toujours » ; le commit sort de la liste « Demander avant » (le push y reste). Mémoire de l’agent mise à jour.
- **Commits :** copie de production, branche `production` : tout le travail en ligne depuis le 06/12 (Cours du formateur, lecteur vidéo, Montage, Montage par genre), sans le lien `node_modules`. Dossier de travail, branche `rebuild-studio-3d` : refonte Montage/VFX en cours, docs. Aucun push.
- **Vérifié :** fichiers secrets (`.env.local`, `.dev.vars`, `opencode.jsonc`) ignorés par git (`git check-ignore`) et absents des commits.
- **Push (accordé par la personne propriétaire) :** refusé par le garde-fou de sécurité de l’agent (« Sensitive Information Leakage »). Non fait ; à lancer à la main : `git push -u origin rebuild-studio-3d production` depuis le dossier de travail.
- **Reste :** décider comment réunir les branches `production` et `rebuild-studio-3d` (le dossier de travail est en retard sur la production) ; push.

## 06/12/2026 — Cours « Montage par genre : les projets » complet, en ligne `fbe775dc`

- **Demande :** suite du plan accepté (« Oui, lance ») : rédiger les cours de montage par genre et VFX avec emplacements vidéo, puis tester, déployer, documenter.
- **Où :** copie de production `../Focus Academy - production`, rien n’est commité.
- **Changements :** `src/courses/montage-genres/` : 13 leçons nouvelles (`clip-projet`, `pub-methode`, `pub-projet`, `aftermovie-methode`, `aftermovie-projet`, `documentaire-methode`, `documentaire-projet`, `fiction-methode`, `fiction-projet`, `reseaux-methode`, `reseaux-projet`, `experimental-methode`, `experimental-projet`), environ 2 300 à 4 000 mots chacune, au format du guide (`docs/guide-redaction-cours.md`) ; `quizzes.ts` : 9 modules, 6 ou 7 questions chacun (61 questions) ; `catalog.ts` : `montage-genres` passé en `available`. Nouveaux emplacements `::media` (préfixe `montage-genres-<leçon>-`) : 18 à remplir dans /admin › Médias des cours.
- **Vidéos YouTube ajoutées** (identifiants trouvés et vérifiés par oEmbed avec `scripts/youtube.sh`) : `0S43IwBF0uM` (Star Guitar, chaîne ChemicalBrothersVEVO), `2zfqw8nhUwA` (Apple 1984, chaîne d’un particulier — pas de chaîne officielle trouvée), `owGykVbfgUE` (Old Spice, officielle), `w9ogzVyTtcw` (Guinness Surfer, chaîne The Hall of Advertising), `UWb5Qc-fBvk` (Tomorrowland 2012, officielle), `-rjMwSTeVeo` (Stop Making Sense, A24), `ZQX1f1mKWA4` (Nanouk, chaîne FILMCUBE, film du domaine public), `BtTlgxtoqhg` (L’Homme à la caméra, BFI), `WNYpzpNA_AE` (Psychose, CineFix), `bkoEALTHQwc` (Le Parrain, JoBlo Movie Clips), `3FOzD4Sfgag` (Edgar Wright, Every Frame a Painting), `bjtLgNpv5AQ` (Meshes of the Afternoon, chaîne Babel Classics), `e_aSowDUUaY` et `0r2COvWPO4Y` (McLaren, ONF officiel), `oz49vQwSoTE` (Satoshi Kon, Every Frame a Painting).
- **Décisions :** la leçon « réseaux » n’a pas d’œuvre YouTube (les formats courts changent de compte ou disparaissent) : elle donne une grille d’analyse à remplir sur des vidéos actuelles. Faits datés et chiffres limités à ce qui est connu et sourcé en fin de leçon ; pas de statistique d’audience inventée (« beaucoup regardent sans le son », sans pourcentage). Raccourcis logiciels incertains retirés (mode d’ajustement de Premiere, nom français de *Posterize Time* corrigé en « Postérisation temporelle »).
- **Vérifié :** `vitest` 509/509 (dont `render.test.ts` sur toutes les leçons, `content.test.ts`) ; `tsc -b` OK ; en local (compte de test admin) : API des leçons en 200, `experimental-methode` en deux colonnes avec 4 vidéos (capture), `reseaux-methode` en pleine largeur sans vidéo, onglets logiciels présents, quiz `reseaux` servi (7 questions, affiché sur la dernière leçon du module). `npm run deploy` code 0, version `fbe775dc-7910-46cc-86f4-ba74837f5f49` ; en ligne : `/`, `/parcours`, `/parcours/montage-genres`, une leçon en 200 ; `GET /api/lessons/montage-genres/pub-methode` → 401 sans compte ; texte des leçons absent de `dist/client`.
- **Non vérifié :** lecture en ligne avec un compte élève ; les 15 vidéos n’ont pas été regardées en entier (titre et chaîne vérifiés seulement) ; *Voisins* contient des scènes de violence stylisée (signalé dans la leçon) ; disponibilité future des vidéos de chaînes non officielles (`2zfqw8nhUwA`, `w9ogzVyTtcw`, `bjtLgNpv5AQ`, `ZQX1f1mKWA4`).
- **Reste :** `vfx-1` (7 leçons), `vfx-2` (9), `vfx-3` (8) et leurs quiz ; relecture par le formateur ; commit (à demander).

## 06/12/2026 — Lecteur vidéo FOCUS + cours « Montage : langage et narration » complet, en ligne `deb63bc3`

- **Demande :** section montage vidéo dans les Ateliers avec des vidéos YouTube collées par l’école, lues dans le site sans titre ni chaîne visibles, plusieurs vidéos par leçon, texte et vidéo côte à côte ; certaines leçons pourront rester sans vidéo. Choix (boîte de questions) : vidéos mixtes (école + autres créateurs), lecteur FOCUS sur YouTube, rubrique Ateliers, « je rédige, tu colles après ».
- **Où :** copie de production `../Focus Academy - production`. La refonte Montage/VFX du dossier de travail y a été **reportée** (fichiers du dossier de travail copiés, puis les changements « Cours du formateur » réappliqués ; sauvegarde avant fusion : `scratchpad/prod-backup-before-merge.tgz`). Rien n’est commité.
- **Changements :**
  - `src/courses/LessonVideo.tsx` (nouveau) : lecteur sur l’API IFrame YouTube (`youtube-nocookie`, `controls=0`, `rel=0`) ; couverture FOCUS (vignette floutée + titre de l’école) avant la lecture, à la pause et à la fin (cache les suggestions YouTube) ; calque qui capte la souris (pas de barre YouTube) ; commandes maison (lecture, ±10 s, barre de progression, vitesse, son, plein écran, clavier). Liste des vidéos de la leçon (œuvres `::oeuvre` + emplacements `::media` remplis avec un lien YouTube), dans l’ordre du texte ; dans le texte, chaque vidéo devient un bouton « Vidéo n » qui la lance.
  - `src/site/LessonPage.tsx` : leçon avec vidéos → deux colonnes (vidéo collante à gauche, texte à droite ; sur téléphone, vidéo en haut). Sans vidéo → mise en page habituelle.
  - Emplacements : colonne `credit` ajoutée à `migrations/0004_medias.sql` (jamais appliquée avant) ; `worker/index.ts` renvoie `{url, credit}` ; `src/admin/Media.tsx` : champ « Créateur (si la vidéo n’est pas à vous) », texte d’aide réécrit.
  - **Bogue corrigé** : `groupSoftwareTabs` (`LessonBody.tsx`) bouclait sans fin sur les onglets `:::logiciel` → plantage de toute leçon à onglets (refonte jamais affichée en ligne). Nouveau test permanent `src/courses/render.test.ts` : rend les 205 leçons.
  - `src/site/Layout.tsx` : le menu ne déborde plus de l’écran sur téléphone (connecté : 499 px pour un écran de 375 px avant).
  - Cours `montage` : 5 leçons écrites ou réécrites (`structure-recit`, `rythme-emotion`, `rythme-musique`, `son-montage`, `export`), quiz des 7 modules réécrits (les anciens portaient les identifiants de l’ancien programme), statut `available`.
  - Vidéos YouTube ajoutées, toutes vérifiées par oEmbed (titre et chaîne) : `bKrCKg9ggVI` (Khan Academy Labs, Pixar in a Box), `s49Al2CMfTI` (Web of Stories, Murch), `CR7ejkmf8Y4` (Vashi Nedomansky), `doaQC-S8de8` et `NUrTRjEXjSM` et `7vfqkvwW2fs` (Every Frame a Painting), `6XMuUVw7TOM` (ColumbiaPicturesPH, Baby Driver), `TJQ3_tipGEY` (Star Wars, Ben Burtt).
- **Vérifié :** `vitest` 478/478 ; `tsc -b` OK ; en local (compte de test local, admin) : couverture, lecture (0:07 atteint), aucun titre ni logo YouTube visible pendant la lecture (capture), changement de vidéo par la liste et par le bouton du texte, crédit sous le lecteur, pause → couverture, téléphone 375 px (couverture corrigée pour ne plus chevaucher les commandes), onglets logiciels, quiz, page admin (1 emplacement rempli sur 22). Migration `0004` appliquée `--remote` ; `npm run deploy` code 0, version `deb63bc3-9dbe-4048-88c7-1843a9c208ac` ; en ligne : `/`, `/cours`, `/parcours`, `/parcours/montage` (cours ouvert, quiz), une leçon en 200 ; `GET /api/lessons/montage/structure-recit` → 401 ; `/api/admin/media` → 404 sans admin ; texte des leçons absent de `dist/client` ; table `media` vide, 5 comptes intacts.
- **Non vérifié :** lecture en ligne avec un vrai compte élève ; plein écran sur iPhone (bouton masqué si non pris en charge) ; comportement de YouTube au lancement sur d’autres navigateurs (titre affiché quelques secondes ?) ; les conditions d’utilisation de YouTube interdisent de masquer le lecteur : choix assumé par la personne propriétaire, risque signalé.
- **Reste :** cours `montage-genres` (13 leçons à écrire sur 18) et `vfx-1`, `vfx-2`, `vfx-3` (24 leçons), leurs quiz, puis mise en ligne ; commit (à demander).

## 06/12/2026 — « Cours du formateur » : boîte à outils rédigée et mise en ligne `28ce19d0` (rédaction des PDF terminée)

- **Où :** copie de production `../Focus Academy - production`, rien n’est commité.
- **Changements :** `src/courses/formateur-outils/*.md` (nouveau, 9 leçons : glossaire, tables, fiches-memo, checklists, fiches-choix, depannage, plan-12-semaines, modeles, ressources) ; sources : Formation annexes A à I (E et F fusionnées dans `plan-12-semaines`, avec les 64 exercices à cocher), Cours complet ch. 18 (glossaire essentiel, fiches mémo, projet final, phrase finale), PDF « Color retouche » p. 7 et 10 (fiches couleur et peau). `formateur.ts` : `formateur-outils` passé en `available`, résumé de la leçon « Modèles » corrigé. `formateur-expert/droits-gestion.md` et `pratique-metier.md` : ne promettent plus de modèle de contrat ni de facture (l’annexe D n’en a pas) ; la boîte à outils donne à la place les mentions d’une facture et la liste des clauses d’un contrat. `docs/cours-formateur.md` : points 60 à 74.
- **Décisions :** pas de contrat type publié (risque juridique, absent du PDF) → liste de clauses + renvoi à un juriste. Erreurs factuelles des annexes corrigées et listées (B.1 lumière relative, H.1 « diminuer la vitesse » pour des hautes lumières brûlées, causes inversées en H.1, coquille « nu »). « Les Bérets verts » et deux titres de livres non identifiés retirés en attendant l’avis du formateur (points 73).
- **Vérifié :** rendu temporaire des 9 leçons par `LessonBody` (aucune directive brute, test supprimé ensuite) ; `vitest` 270/270 ; `tsc -b` OK ; `npm run deploy` code 0, version `28ce19d0-e716-4be9-9f7d-8a7d55634c4d` ; en ligne : `/`, `/cours`, `/cours/formateur-outils`, `/cours/formateur-outils/glossaire` en 200 ; `GET /api/lessons/formateur-outils/{glossaire,modeles,depannage}` → 401 sans compte ; texte des leçons absent de `dist/client` ; page du cours vue dans le navigateur (3 modules, 9 leçons).
- **Non vérifié :** lecture avec un compte élève ; cases à cocher des checklists dans un vrai compte ; rendu des longs tableaux et des blocs de modèles sur téléphone.
- **Reste :** validation des 74 points par le formateur ; commit (à demander) ; report de tout le travail « Cours du formateur » dans la branche principale.

## 06/12/2026 — « Cours du formateur » : partie 4 (modules 14 à 16) rédigée et mise en ligne `b321c2c6`

- **Où :** copie de production `../Focus Academy - production`, rien n’est commité.
- **Changements :** `src/courses/formateur-expert/*.md` (nouveau, 13 leçons : montage/étalonnage/export, motion design/VFX, métier) ; sources : Formation modules 14–16 + annexe J.14–J.16 + conclusion, Cours complet ch. 16–17 ; `formateur-quizzes.ts` : 15 questions (montage, motion, metier) ; `formateur.ts` : partie 4 `available` ; `docs/cours-formateur.md` : points 48 à 59.
- **Vérifié :** `vitest` 281/281 (dont rendu temporaire des 13 leçons, supprimé) ; `tsc -b` OK ; `npm run deploy` code 0, version `b321c2c6-aa30-417e-9c52-c7d90baa47f8` ; en ligne : `/`, `/cours`, `/cours/formateur-expert`, `/parcours` en 200 ; `GET /api/lessons/formateur-expert/client-prix` → 401 sans compte ; texte des leçons absent de `dist/client`.
- **Non vérifié :** lecture avec un compte élève ; la référence de la loi ivoirienne 2016-555 (reprise du PDF).
- **Reste :** boîte à outils (annexes A–I + fiches mémo et glossaire du Cours complet) ; validation des points de fond ; commit (à demander) ; report dans la branche principale.

## 06/12/2026 — « Cours du formateur » : partie 3 (modules 10 à 13, vidéo) rédigée et mise en ligne `b30aa7e3`

- **Où :** copie de production `../Focus Academy - production`, rien n’est commité.
- **Changements :** `src/courses/formateur-video/*.md` (nouveau, 16 leçons : langage, tournage, son, éclairage vidéo) ; sources fusionnées : Formation modules 10–13 + annexe J.10–J.13, Cours complet ch. 12–13 (photo/vidéo, formats 16:9/9:16/1:1, FPS, deux règles des 180°, plans indispensables, mouvements, règles son, « Pratique 9 ») ; `formateur-quizzes.ts` : 20 questions (langage, tournage, son, eclairage-video) ; `formateur.ts` : partie 3 `available` ; `docs/cours-formateur.md` : points 30 à 47.
- **Vérifié :** `vitest` 278/278 (dont un rendu temporaire des 16 leçons par `LessonBody`, supprimé ensuite : aucune directive brute) ; `tsc -b` sans erreur ; `npm run deploy` code 0, version `b30aa7e3-b528-440f-867d-68d6ee698fcd` ; en ligne : `/`, `/cours`, `/cours/formateur-video`, `/cours/formateur-postproduction`, `/parcours` en 200 ; `GET /api/lessons/formateur-video/plans-mouvements` → 401 sans compte ; texte des leçons absent de `dist/client`.
- **Non vérifié :** lecture avec un vrai compte élève ; rendu des grands tableaux sur téléphone.
- **Reste :** partie 4 (modules 14–16) et boîte à outils ; validation des points de fond par le formateur ; commit (à demander) ; report dans la branche principale.

## 06/12/2026 — « Cours du formateur » : partie 2 (modules 8, 9, 9 bis) rédigée et mise en ligne `118b935a`

- **Demande :** suite de la rédaction des PDF du formateur (même demande que l’entrée suivante).
- **Où :** copie de production `../Focus Academy - production`, rien n’est commité.
- **Changements :**
  - `src/courses/formateur-postproduction/*.md` (nouveau, 12 leçons) : module 8 (formats-organisation, sauvegarde-import, pratique-flux), module 9 (corrections-base, retouches-locales, serie, pratique-developpement), module 9 bis (methode-couleur, tsl-grading, peau-serie-couleur, capture-one, pratique-couleur-pro).
  - Sources fusionnées : Formation modules 8–9 et annexe J.8–J.9 ; Cours complet ch. 4 (formats), ch. 11 (sauvegarde), ch. 14 (retouche, flux en 7 étapes, export), ch. 15 (color grading) ; PDF « Color retouche » en entier ; PDF « Color Grading Lightroom + Capture One » en entier (7 outils, flux en 8 étapes, tableaux, 7 recettes, variantes, diagnostic, exercices).
  - `src/courses/formateur.ts` : partie 2 passée en `available` ; deux titres de leçon du module 9 bis changés pour coller au contenu (« TSL, color grading, courbes et calibration » ; « Rendus, recettes, exercices et fiche mémo »).
  - `src/courses/formateur-quizzes.ts` : 16 questions (modules flux-raw, developpement, couleur-pro).
  - `docs/cours-formateur.md` : avancement + points de fond 19 à 29.
- **Décisions :** les recettes du Cours complet ch. 15 étant identiques aux recettes 1, 3 et 4 du PDF Color Grading, une seule version publiée ; valeurs Capture One données comme « intention à reproduire » (le PDF dit lui-même qu’elles ne se transfèrent pas).
- **Vérifié :** `vitest` 253/253 ; `tsc -b` sans erreur ; rendu des 12 leçons par `LessonBody` (test temporaire, supprimé) : aucune directive brute ; aperçu local `/cours/formateur-postproduction` (3 modules, 12 leçons, 3 quiz) ; `npm run deploy` code 0, version `118b935a-8cfb-47fa-aece-58380605d10b` ; en ligne : `/`, `/cours`, `/cours/formateur-postproduction`, `/parcours` en 200, API leçon 401 sans compte ; texte des leçons absent de `dist/client`.
- **Non vérifié :** leçons et quiz avec un vrai compte élève ; affichage des longs tableaux de recettes sur téléphone.
- **Reste :** parties 3 (vidéo), 4 (expert) et boîte à outils ; relecture des points de fond 1–29 par le formateur ; commit (à demander) ; reporter ce travail dans la branche principale.

## 06/12/2026 — « Cours du formateur » : rubrique créée, partie 1 rédigée et mise en ligne `563713b1`

- **Demande :** rédiger « parfaitement » les 4 PDF de formation de Yannick Eliysha (XTUDIOO), les mettre en forme et les améliorer, fusionner ceux qui se complètent, et les publier **séparément** des parcours, dans une rubrique « Cours du formateur ». Les parcours restent, sous un autre nom à trouver (choisi : **« Ateliers pratiques »**, menu « Ateliers »). Les changements de fond doivent être montrés au formateur avant publication.
- **Où :** tout est dans la copie de production `../Focus Academy - production` (branche `production`, partie de `81e26a0`), **rien n’est commité**. Le dossier de travail (branche `rebuild-studio-3d`, refonte montage/VFX non finie) ne contient pas ce travail.
- **Changements (copie de production) :**
  - `src/courses/types.ts` : `Course.section?: 'formateur'` et `Course.reference?: boolean` (ressource sans quiz ni certificat).
  - `src/courses/formateur.ts` (nouveau) : programme des 5 cours du formateur (parties 1 à 4 + boîte à outils) ; seule la partie 1 est `available`, les autres sont « En préparation » avec leur programme.
  - `src/courses/catalog.ts` : `ATELIERS` (ancienne liste), `COURSES = [...TEACHER_COURSES, ...ATELIERS]`, `coursePath()` (`/cours/…` pour le formateur, `/parcours/…` pour les ateliers), `hasQuiz` ignore les ressources.
  - `src/courses/formateur-fondations/*.md` (nouveau, 28 leçons, modules 1 à 7) ; `src/courses/formateur-quizzes.ts` (nouveau, 35 questions) branché dans `worker/content.ts`.
  - Pages : `/cours` (`TeacherCoursesPage`), routes `cours/:courseId(/:lessonId)` ; « Les parcours » → « Ateliers pratiques » ; accueil : section « Cours du formateur » puis « Ateliers pratiques » ; liens leçon/cours/progression via `coursePath` ; menu : « Cours » (infobulle « Cours du formateur ») puis « Ateliers » ; libellés du menu visibles à partir de 1024 px (6 entrées pour un élève).
  - `worker/certificates.ts` : les ressources n’ont pas de certificat. `content.test.ts` : pas de quiz exigé pour une ressource.
  - `docs/cours-formateur.md` (copie de production) : sources, règles de rédaction, avancement et **liste des points de fond à valider par le formateur**.
- **Décisions :** vouvoiement (le site vouvoie, le PDF « Cours complet » tutoyait) ; les auto-évaluations du PDF restent des questions ouvertes avec corrigé (annexe J) en bloc `correction` ; un quiz QCM par module en plus ; les erreurs vérifiables sont corrigées et listées, les affirmations douteuses retirées ou adoucies et listées.
- **Vérifié :** `vitest` 247/247 ; `tsc -b` sans erreur ; rendu des 28 leçons par `LessonBody` (test temporaire, supprimé) sans directive non interprétée ; aperçu local `/cours` et `/cours/formateur-fondations` ; en ligne : `/`, `/cours`, `/cours/formateur-fondations`, `/parcours` en 200, API leçon 401 sans compte, « Cours du formateur » présent dans le script client et le texte des leçons absent.
- **Non vérifié :** affichage d’une leçon et du quiz avec un vrai compte élève ; menu d’un élève connecté entre 1024 et 1280 px.
- **Reste :** parties 2, 3, 4 et boîte à outils ; relecture des points de fond par le formateur ; commit (à demander).

## 06/12/2026 — Corrections « Développer un portrait », audit de tous les cours, mise en ligne `3c50e205`

- **Demande :** « oui corrige et mets en ligne, fais les deux [vérifier Photopea + corriger] et vérifie partout où un problème de ce genre peut arriver ». La personne propriétaire était absente pendant le travail.
- **Photopea, vérifié dans le navigateur intégré (photopea.com, document vierge, 06/12)** : voir la liste dans `docs/REPRISE.md` §1. Points décisifs : Camera Raw **sans profil ni TSL** ; Teinte/saturation **sans gamme Orange** ; Appliquer une image dit *Soustraire*/*Additionner* ; pas de panneau Actions. **Non vérifié :** la boîte qui s'ouvre quand on ouvre directement un fichier RAW (essai avec un `.dng` de `~/Downloads` servi en local : le navigateur intégré a refusé la requête vers 127.0.0.1) — supposé identique au filtre.
- **Changements dans le dossier de travail (et la copie déployée) :**
  - `src/courses/LessonBody.tsx` : attribut `consigne` sur `::labo` et `::labocouleur`, affiché à la place du sous-titre générique.
  - `retouche/developpement.md` : encadré « Si vous travaillez dans Photopea » ; partie « Le profil, c'est quoi ? » (où le choisir, Adobe Color / Portrait / Neutral) ; équivalents Photopea à chaque étape (balance à l'œil, Teinte/saturation Rouge + Jaune, Correction de l'objectif) ; atelier réécrit en deux versions (Lightroom : trois profils via copies virtuelles, « aucun curseur » ; Photopea : trois calques, seule la Temperature change) ; carte labo retouche « Avant / après » remplacée par le labo couleur (onglet TSL) avec consigne.
  - Cartes de labo : `smartphone/retouche-mobile` (comparer → labo couleur), `mode/beaute` et `retouche/niveaux` (photo de référence : « rien à régler »), `retouche/projet-retouche` (retoucher d'abord), consignes sur nettoyage, fréquences ×2, dodge & burn, yeux-dents, carnations, concert, et 4 cartes d'étalonnage.
  - Missions : `fondamentaux/composition` (mission « Faible profondeur de champ au flash », niveau Avancé, remplacée par un atelier de cadrage + décor Salon) ; `mode/direction-modele` (mission Rembrandt sans rapport, retirée) ; `photo/methode` et `photo/qualite` (phrase qui situe la mission par rapport au module qui l'explique).
  - Noms Photopea : `frequences` (Soustraire/Additionner ; comment récupérer le portrait du labo), `carnations` (idem), `nettoyage` (Correcteur de tons directs, Duplication), `maquillage` (Étaler, Réduire, Augmenter), `projet-retouche` et `produit/retouche-produit` (pas d'Actions dans Photopea), `etalonnage/workflow-couleur` (Photopea ne couvre pas tout le workflow photo).
  - Exercices utilisant une notion d'un module suivant : `etalonnage/workflow-couleur` (looks du labo nommés), `etalonnage/secondaire` (Teal & orange du labo ; pas de masque dans le labo → TSL), `photo/materiel` (synchro « expliquée au module 2 »).
- **Méthode d'audit (reproductible, scripts dans le scratchpad de la session, effaçables) :** liste de toutes les cartes `::labo/::labocouleur/::mission/::decor/::widget` avec parcours et module, relues une à une ; recherche des termes enseignés plus loin dans les blocs `:::atelier` et `:::exercice` de retouche, étalonnage et photo (règles écrites à la main, donc incomplètes) ; relevé de toutes les mentions de Photopea ; recherche de demandes d'envoi sur la plateforme (aucune).
- **Déploiement :** même méthode que le 26/11 : copie de `81e26a0` (`git archive`) + `RetouchLab.tsx` et `niveaux.md` du 26/11 + `LessonBody.tsx` du commit avec le correctif du 26/11 réappliqué (`:::correction`, note sous `:::exercice`) et `consigne`. **Déduit :** le 26/11 avait aussi déployé le `LessonBody` du commit corrigé à la main, car le script en ligne avant ce déploiement contenait « Voir la correction » mais aucune directive de la refonte (`focus-tabs`). Version `3c50e205-061c-4808-a3bb-326fbdc1fc3a`.
- **Vérifié :** copie : 233/233 tests, build OK ; rendu serveur (`renderToStaticMarkup`) de 8 leçons modifiées : aucune directive brute, chaque consigne présente, la carte de « Développer un portrait » mène à `/labo/couleur?panneau=secondaire&image=peau-foncee-lumiere-chaude`. En ligne : accueil 200, `data-consigne` et « Voir la correction » dans le script, aucune trace de la refonte du montage, texte des leçons absent du client, leçon sans compte 401, admin 404. Dossier de travail : 219/219 tests.
- **Non vérifié :** affichage réel des leçons en ligne avec un compte élève (aucun compte de test en ligne) ; rendu visuel des cartes (pas de capture) ; le reste des cours non couvert par les règles de recherche (vidéo, réseaux, drone, métier, événementiel, mode, produit : seulement les cartes et Photopea).
- **Restes notés, non corrigés :** consignes des missions du studio au tutoiement (« Lis la valeur… ») alors que le site vouvoie ; mission « Lire le posemètre » (studio) en fin de leçon flash d'événement, lien faible ; les valeurs du tableau TSL (−5 à −10) ne correspondent pas à l'échelle du labo couleur (saturation en %, teinte ±45).
- **Commit :** aucun. Les corrections sont dans le dossier de travail, mêlées à la refonte du montage.

## 06/12/2026 — Plaintes d'une élève sur « Développer un portrait » (retouche) : constat, rien de modifié

- **Demande :** captures WhatsApp d'une élève transmises par la personne propriétaire : « vérifie, fais-moi le compte rendu, nous allons voir ce que nous pouvons faire ». Leçon `src/courses/retouche/developpement.md`.
- **Constaté dans le code (vérifié en lisant le fichier) :**
  1. L'atelier « Le même RAW, trois profils » (lignes 73-80) demande d'appliquer trois profils, mais la leçon (ligne 17) n'en nomme que deux, *Adobe Portrait* et *Adobe Color*, plus « le profil neutre du boîtier » dans la même phrase. Rien n'explique ce qu'est un profil, ni où le choisir, ni comment « faire trois copies » dans Camera Raw. La consigne vise Photopea alors que les noms de profils viennent de Lightroom.
  2. Si l'élève n'a qu'un JPEG (cas prévu à l'étape 1 de l'atelier), il n'y a pas de choix de profil RAW : l'atelier perd son objet.
  3. Carte « Pratique dans le labo retouche — Avant / après » (ligne 64, `::labo{outil="comparer"}`) : le labo retouche ne propose que fréquences, correcteur, dodge & burn et avant/après. Il n'a **aucun** réglage de développement (balance, exposition, TSL). La carte n'a donc pas de rapport avec la leçon ; l'élève arrive sur un avant/après sans rien à comparer (le message ajouté le 26/11 lui dit de retoucher d'abord, d'où sa remarque).
  4. Le labo couleur, lui, a température, teinte, exposition, contraste, saturation et TSL par couleur, ainsi qu'un défi « Ramener la peau à sa place » : il couvre les étapes 2, 3 et 6 de la leçon.
  5. La même carte « comparer » est aussi dans `smartphone/retouche-mobile.md`, `mode/beaute.md`, `retouche/projet-retouche.md`, `retouche/niveaux.md` : non relues pour ce problème.
- **Non vérifié :** la liste des profils proposés par Camera Raw **dans Photopea** (et même s'il y a un choix de profil). Pas ouvert : le navigateur intégré est un outil MCP et la règle du 03/12 demande l'accord avant. Tant que ce n'est pas vu, ne pas écrire de noms de profils Photopea dans la leçon.
- **Changements :** aucun. Compte rendu remis ; corrections à décider avec la personne propriétaire.
- **Complément, 3 messages vocaux de l'élève (01/12, 72 s, 50 s, 71 s) :** transcrits sur le Mac avec faster-whisper, modèle `small`, dans un environnement temporaire du scratchpad (`uv venv` Python 3.12 ; PyAV 19 refusait l'argument `metadata_errors`, contourné en décodant l'audio soi-même). Transcription relue : quelques mots mal reconnus (« photopayage » = Photopea), sens clair. Contenu : (a) confirme la question des profils : « vous avez parlé d'un seul profil », comment en appliquer trois dans Photopea « puisqu'on ne doit rien toucher » ; (b) **nouveau** : dans le labo, elle ne sait pas quoi faire ni quoi apprendre, et dit « on n'est pas encore arrivé sur les fréquences et le dodge & burn ». Vérifié dans `catalog.ts` : `developpement` est le module 2 de retouche ; fréquences (module 4) et dodge & burn (module 5) viennent après. La carte envoie donc vers des outils pas encore enseignés — même défaut que l'exercice corrigé le 26/11.

## 06/12/2026 — Fichiers de reprise demandés par la règle générale

- **Demande :** « lis claude », puis « lis reprise ». La règle générale de la personne propriétaire (`~/.claude/CLAUDE.md`) veut un `REPRISE.md` à la racine de chaque projet et un index dans le dossier parent.
- **Changements :** création de `REPRISE.md` à la racine (renvoi vers `docs/REPRISE.md`, `docs/JOURNAL.md`, `CLAUDE.md`) ; ajout de la ligne Focus Academy dans `../REPRISE.md` (index de « Default Project », où le projet manquait).
- **Décision :** un fichier de renvoi plutôt que déplacer `docs/REPRISE.md`, pour ne casser aucun lien des docs et de `CLAUDE.md`.
- **Vérifié :** le site en ligne répondait (HTTP 200, titre « FOCUS Academy — Photo, vidéo, retouche ») plus tôt dans cette conversation (23/11) ; pas revérifié aujourd'hui.
- **Non vérifié :** `docs/REPRISE.md` n'a pas été modifié depuis le 26/11 ; rien n'indique dans le journal un travail après cette date, mais d'autres sessions ont pu toucher le dossier (32 fichiers modifiés non commités).
- **Commit/déploiement :** aucun (docs seulement, rien à mettre en ligne).

## 26/11/2026 — Correctif urgent : exercice du module 1 de retouche (retour d'une étudiante)

- **Demande :** une étudiante ne savait pas (1) où répondre à l'exercice « repérez trois signes que la photo high-end est retouchée », (2) pourquoi l'avant/après du labo ne montre aucune différence sur la photo « Référence high-end », (3) comment reconnaître un dodge & burn qui n'est enseigné qu'au module 5. « Trouve des solutions très rapidement. »
- **Causes constatées :** les exercices sont des cases à cocher sans indication de l'endroit où noter les réponses ; l'outil « Avant / après » compare l'original avec la retouche **faite par l'élève dans le labo** — sans retouche, les deux côtés sont identiques, et la référence n'a pas d'« avant » ; l'exercice demandait d'identifier des techniques pas encore enseignées ; la consigne « à 100 % » supposait un zoom que le labo n'a pas.
- **Changements :**
  - `src/labs/RetouchLab.tsx` : message dans « Avant / après » tant qu'aucune retouche n'a été faite ; note sous la photo de référence (« déjà retouchée, pas d'avant, à observer ») ; bouton « Ouvrir en grand pour zoomer » sous les portraits.
  - `src/courses/LessonBody.tsx` : sous chaque `:::exercice`, une consigne (« se fait de votre côté, notez dans votre carnet, cochez ; rien à envoyer ; montrez vos notes au formateur en cas de doute ») ; nouvelle directive `:::correction{titre="…"}`, repliable (« Voir la correction »).
  - `src/courses/retouche/niveaux.md` : section « Apprendre à voir une retouche haut de gamme » (où regarder, en termes de débutant, avec renvoi au module « Dodge & burn »), encadré « Maquillage ou retouche ? », exercice réécrit, correction rédigée après observation de la photo (formulée en **indices**, puisque l'original n'est pas connu).
- **Déploiement :** depuis une copie du dernier commit (`81e26a0`) + ces trois fichiers seulement, pour ne pas mettre en ligne la refonte du montage en cours dans le dossier de travail (sinon le parcours montage, encore « soon », aurait disparu du site). 233/233 tests et build OK dans la copie ; `wrangler deploy` → version `12e7d957-26fb-4a4a-b2bf-9ea1dc5c7564`.
- **Vérifié en ligne :** la consigne des exercices et « Voir la correction » sont dans le script client, le message « Les deux côtés sont identiques » et « Ouvrir en grand pour zoomer » dans le script du labo ; le texte de la correction n'est **pas** dans le code client (il est servi avec la leçon) ; leçon sans compte → 401 ; le parcours montage reste servi (401 et non 404).
- **Non vérifié :** rendu visuel de la correction repliable et du message du labo dans le navigateur (pas de compte élève en ligne ; serveur local occupé par une autre session) ; autres exercices du site qui pourraient poser le même problème (exercice qui demande une notion pas encore vue) : non passés en revue.
- **Commit :** aucun. Ces trois fichiers sont modifiés dans le dossier de travail, mêlés à la refonte du montage non terminée.

## 25/11 → 26/11/2026 — Refonte Montage et VFX : en cours (non déployée)

- **État :** infrastructure prête dans le dossier de travail (directives `:::definition`, `:::histoire`, `:::analyse`, `:::creativite`, `:::projet`, onglets `:::logiciel`, `::oeuvre`, `::media` ; emplacements médias remplis dans `/admin › Médias des cours`, migration `0004_medias.sql` **non appliquée** ; `scripts/youtube.sh` ; `docs/guide-redaction-cours.md`). Catalogue : `montage` réécrit (14 leçons prévues, statut provisoire `soon`), `montage-genres`, `vfx-1`, `vfx-2`, `vfx-3` (statut `soon`). Leçons de montage rédigées : 9 sur 14 (définitions-histoire, théories, logiciels, organisation, plans-valeurs, grammaire, temps-ellipses, figures-style, transitions-creatives). Anciennes leçons `effets.md` et `interview.md` retirées du dossier (dans l'historique git et dans le scratchpad).
- **Sessions :** « Montage par genre » lancée par la personne propriétaire, arrêtée par la limite d'usage (« 5-hour limit ») ; les cartes VFX 1, 2, 3 restent proposées.
- **Ne pas déployer le dossier de travail en l'état** : le parcours montage passerait en « bientôt ». Reste : 5 leçons, les quiz des 7 modules, statut `available`, migration 0004, tests, déploiement.

## 25/11/2026 — 18 leçons de plus (session d'enrichissement)

- **Fait par la session d'enrichissement**, à la demande de la personne propriétaire (« approfondis-les ») : commit `320093f`, 18 leçons ajoutées dans les parcours mode, produit, smartphone, réseaux et drone, avec leurs quiz et `catalog.ts` (115 leçons en tout). Aucune migration. Son rapport : 233 tests sur 233, build OK, `npm run deploy` → version `ed8d53ff-d2a1-446c-9007-b7c19d08522a` ; en ligne : accueil 200, leçon sans compte 401, nouveaux titres présents, aucun texte de leçon dans le script client. Détails : `docs/programme-ecole.md`.
- **Vérifié par moi :** arbre de travail propre, commit présent dans l'historique ; dans ce cas, une seule session a déployé (je n'ai pas déployé en parallèle).
- **Non vérifié par moi :** le contenu des 18 leçons.

## 25/11/2026 — Second déploiement (session d'enrichissement) et correction

- **Fait par la session d'enrichissement**, à la demande de la personne propriétaire : `npm run deploy` (221/221, code 0) → version `e23e4007-6e8c-4142-a7cf-2fd2e23adbcf`, quelques minutes après mon déploiement `9109043b…` et sur le même commit de travail `d1f5ba2` : même contenu, version plus récente. Migration 0003 trouvée déjà appliquée en ligne, non réappliquée. Elle a aussi commité `docs/programme-ecole.md` (vérifications en ligne, § « Mise en ligne »).
- **Correction :** l'entrée « Report du travail de la session d'enrichissement » (25/11) indique « Commit/déploiement : aucun » ; c'était vrai au moment de l'écrire, plus maintenant : le travail est commité (`d1f5ba2`) et en ligne (`9109043b…` puis `e23e4007…`).
- **Leçon :** deux sessions ont déployé presque en même temps. À l'avenir, une seule session déploie ; l'autre la prévient.

## 25/11/2026 — Mise en ligne des cours enrichis, des nouveaux parcours et des certificats

- **Demande :** « oui mets toujours en ligne, il faut toujours déployer ». Réponse à ma question (certificats dans la base en ligne, déploiement, commit), et consigne durable : déployer chaque changement terminé sans redemander.
- **Fait :** `wrangler d1 migrations apply focus-academy --remote` → `0003_certificats.sql` appliquée ; `npm test` → 221/221 ; `npm run build` → code 0 ; `wrangler deploy` → version `9109043b-fa9f-4e83-8021-43fc6d026283`. Consigne reportée dans `CLAUDE.md` (« Déployer toujours ») et dans la mémoire de l'agent ; `README.md` et `REPRISE.md` mis à jour.
- **Vérifié en ligne :** `/api/me` 200 ; leçon du parcours montage sans compte → 401 ; `/api/admin/students` → 404 ; vérification d'un code de certificat inconnu → 404 avec message ; le script client en ligne contient le catalogue (« Drone ») mais aucune des 13 phrases témoins (une par parcours).
- **Non vérifié :** inscription, quiz et certificat de bout en bout sur le site en ligne (aucun compte créé) ; contenu des cours non relu.
- **Commit :** la session d'enrichissement avait déjà commité son travail (`d1f5ba2`, 25/11 04:25 UTC), y compris 13 photos Unsplash (licence vérifiée par elle, crédits) dans 12 leçons ; le build déployé (04:26) les contient : `/assets/cours/concert-lumiere-rouge.jpg` répond 200 en ligne. Mon commit ne contient que cette documentation (`CLAUDE.md`, `README.md`, `JOURNAL.md`, `REPRISE.md`). Pas de push.

## 25/11/2026 — Report du travail de la session d'enrichissement (cours, nouveaux parcours, certificat)

- **Origine :** session « Enrichir en profondeur les 37 leçons des cours », lancée le 24/11 à la demande de la personne propriétaire ; celle-ci lui a ensuite demandé directement de nouveaux parcours et un certificat de fin de formation. Cette session n'écrivait pas dans le journal ; ses comptes rendus détaillés sont dans `docs/enrichissement-cours.md` (37 leçons enrichies, sources, affirmations corrigées, non vérifié), `docs/programme-ecole.md` (plan, état, reste) et `docs/sources-programme.md`.
- **Changements (selon ces comptes rendus, et constatés dans `git status`) :** 37 leçons et 3 fichiers de quiz réécrits ; 10 nouveaux parcours ou parcours complétés (`fondamentaux`, `metier`, `evenementiel`, `smartphone`, `mode`, `produit`, `video`, `reseaux`, `montage` passé de « soon » à « available », `drone`) : 60 leçons, quiz déclarés dans `worker/content.ts` ; `catalog.ts` complété et réordonné ; certificat : `migrations/0003_certificats.sql`, `worker/certificates.ts` (+ tests), routes dans `worker/index.ts`, `src/account/certificates.tsx` (`/certificats`, `/certificat/:code` public et imprimable), `src/admin/Certificates.tsx` (onglet), lien dans `ProgressPage`, routes dans `App.tsx` ; test `worker.test.ts` adapté (montage désormais disponible).
- **Vérifié par moi le 25/11 :** `npm test` → 221 sur 221 (10 fichiers) ; `npm run build` → code 0 ; aucun import de `.md`, de `import.meta.glob` ou de `quizzes` dans le code client (hors tests) ; pour chacun des 13 parcours, une phrase témoin d'une leçon est absente de `dist/client` et présente dans le Worker.
- **Non vérifié par moi :** le contenu pédagogique lui-même (non relu) ; le parcours certificat en local (testé par l'autre session : 11 cas d'API, rendu navigateur, d'après sa note). Points signalés non vérifiés par l'autre session : réglementation drone, droit à l'image (aucune loi spécifique lue), statut d'entreprenant, fonctions exactes de DaVinci Resolve gratuit, limites des plateformes. Une relecture juridique est conseillée pour les leçons sur les contrats et le droit.
- **Correction :** l'autre session avait d'abord écrit que le commit `a5270af` contenait un état intermédiaire de ses leçons ; c'est faux (il contient les leçons d'origine) et elle l'a corrigé dans `docs/enrichissement-cours.md`.
- **Comptes de test locaux** (D1 locale) : `cert-eleve-2205@test.local`, `cert-admin-2205@test.local`.
- **Commit/déploiement :** aucun. Migration 0003 appliquée en local seulement. En ligne : toujours la version `6c3907e5…` (leçons d'origine, 4 parcours, pas de certificat).
- **Reste :** relecture par la personne propriétaire ; accord pour appliquer 0003 en ligne puis déployer ; commit ; images libres de droits (choix en attente).

## 24/11/2026 — Premier commit de la refonte

- **Demande :** « Validez les modifications de l'arbre de travail avec un message pertinent. »
- **Fait :** un commit sur `rebuild-studio-3d` avec tout le dossier de travail (refonte, studio 3D, cours, labos, comptes, paiement manuel, Worker, migrations, docs) et les 35 suppressions de l'ancien code. **Exception volontaire :** pour les 30 fichiers de leçons et de quiz déjà réécrits par la session d'enrichissement (encore en cours), c'est la version d'origine — celle qui est en ligne — qui a été mise dans le commit (`git update-index --cacheinfo` depuis la sauvegarde `cours-avant-enrichissement/`). Les versions enrichies restent dans le dossier de travail, non commitées. Raison : ne pas figer un travail inachevé et garder le commit identique à la version déployée.
- **Vérifié avant le commit :** les 40 fichiers de leçons et quiz de l'index sont identiques à la sauvegarde ; aucun fichier de secrets indexé (`.dev.vars`, `opencode.jsonc`, `.env.local`, `worker-configuration.d.ts` ignorés) ; aucun fichier de plus de 20 Mo.
- **Non fait :** aucun push.

## 24/11/2026 — Paiement par Wave et virement, mise en ligne des comptes

- **Demande :** mettre en ligne ; prévoir un lien Wave et un RIB Djamo pour le paiement ; proposer des idées de cours et pour le site ; enrichir tous les cours (« riches et profonds »). Puis : « continue, mets le site à jour en ligne, après tu vas ajouter les cours enrichis ».
- **Enrichissement des cours :** confié à une autre session (« Enrichir en profondeur les 37 leçons des cours »), qui écrit son compte rendu dans `docs/enrichissement-cours.md` et ne touche ni au journal ni à la reprise. Pas encore en ligne.
- **Changements :** `worker/manual.ts` (réglages Wave/RIB/contact, déclaration, validation), routes `POST /api/pay/declare` et `POST /api/admin/payments/:ref`, `/api/me` et `/api/admin/settings` renvoient les réglages manuels ; `migrations/0002_paiement_manuel.sql` (colonne `payments.note`) ; `worker/secrets.ts` (lecture des secrets indépendante des types générés) ; `src/account/store.ts`, `src/account/pages.tsx` (bloc « Payer avec Wave », virement avec copie, « J'ai payé », attente de vérification) ; `src/admin/AdminPage.tsx` (« À vérifier » avec Valider/Refuser, réglages Wave/RIB/contact) ; `wrangler.jsonc` (vrai identifiant D1) ; `README.md`, `docs/REPRISE.md`.
- **Décisions :** paiement manuel validé par l'admin (pas d'API Wave publique connue ici pour confirmer automatiquement un paiement — non vérifié) ; une seule déclaration en attente par élève, 5 par jour au plus ; le texte des promesses de délai (« dans la journée ») a été retiré, faute d'engagement de la personne propriétaire. Le RIB n'est pas saisi par l'agent : la personne propriétaire le saisit dans `/admin`.
- **Mise en ligne (avec accord, « met le site à jour en ligne ») :** `wrangler d1 create focus-academy` → `88f168cc-ae5d-4226-8496-766b1b99cc17` (WEUR) ; migrations 0001 et 0002 appliquées en ligne ; secret `ADMIN_SETUP_CODE` généré et posé (code communiqué dans la conversation, pas écrit dans le dépôt) ; build depuis une copie avec les leçons d'origine (l'autre session avait déjà modifié `photo/materiel.md` et `photo/methode.md`) ; `wrangler deploy` → version `6c3907e5-edd6-4b57-97a1-528fa68c3eba`.
- **Incident :** premier build de la copie en échec (`ADMIN_SETUP_CODE` absent du type `Env` sans `.dev.vars`) → `worker/secrets.ts`. Rien n'a été déployé avant la correction.
- **Vérifié :** 135 tests sur 135 et build (code 0) dans la copie ; parcours manuel en local (détails dans `REPRISE.md` §5 bis) ; en ligne : `/api/me`, 401 sur une leçon, 404 sur l'admin, refus d'une autre origine, absence du texte des leçons dans le script client, redirection vers la connexion.
- **Non vérifié :** inscription et paiement sur le site en ligne (aucun compte créé : la place d'admin revient à la personne propriétaire) ; Paystack.
- **Commit :** aucun.
- **Reste :** `REPRISE.md` §8, points 0 à 0 quater.

## 24/11/2026 — Comptes obligatoires, accès payant, administration, studio gratuit limité

- **Demande :** compte obligatoire avec e-mail pour chaque élève afin de suivre sa progression ; une partie invisible réservée à la personne propriétaire pour tout l'administratif et toutes les progressions ; cacher les cours et le reste sauf le studio 3D, gratuit mais limité pour pousser à payer ; toute nouvelle personne doit payer. Réponses aux questions : paiement unique, prix fixé plus tard ; élèves actuels par codes d'invitation ; connexion e-mail + mot de passe ; Côte d'Ivoire, pas d'entreprise, mobile money voulu ; studio : missions, décors, matériel limités et filigrane.
- **Recherches (paiement) :** Stripe indisponible en Côte d'Ivoire (connu, non revérifié). CinetPay : compte marchand avec documents légaux selon [Togo First](https://www.togofirst.com/fr/tic/2910-8826-zoom-sur-cinetpay-la-fintech-qui-veut-devenir-leader-de-solutions-d-e-paiement-en-afrique-francophone). Lemon Squeezy : deux sites tiers disent qu'il ferme aux nouveaux vendeurs (non vérifié chez eux), écarté. Paystack : [page de conformité Côte d'Ivoire](https://support.paystack.com/fr/articles/2994754) lue — catégorie « Starter » sans RCCM (pièce d'identité, justificatif de domicile < 6 mois, compte mobile money ou bancaire au même nom) ; elle ne dit rien des moyens de paiement acceptés. Mobile money et frais (~1,95 % MoMo, 3,2 % carte locale) : seulement d'après [un comparatif](https://sinedev.com/comparatif-solutions-paiement-en-ligne-cote-divoire/). XOF ×100 : [documentation Paystack](https://paystack.com/docs/v2/api/supported-currencies) vue via une recherche, non ouverte directement.
- **Changements :**
  - Serveur : `worker/index.ts` (routes), `auth.ts` (sessions, rôles, limites d'essais), `crypto.ts` (PBKDF2, HMAC, codes), `content.ts` (leçons et quiz protégés, correction), `payments.ts` (Paystack), `http.ts` ; `migrations/0001_comptes.sql` ; `wrangler.jsonc` (`main`, `run_worker_first`, D1 à identifiant provisoire) ; `tsconfig.worker.json` ; `package.json` (`build` lance `wrangler types`, nouveau `db:local`) ; `.dev.vars` local (ignoré) avec un `ADMIN_SETUP_CODE` aléatoire et une clé Paystack vide.
  - Client : `src/account/` (API, store du compte, pages connexion, inscription, accès, retour de paiement, compte, confidentialité, gardes de routes) ; `src/admin/AdminPage.tsx` ; `App.tsx` (routes, chargement de session) ; `courses/progress.ts` réécrit (serveur, reprise unique de l'ancienne progression) ; `catalog.ts` sans quiz ni textes (`hasQuiz`) ; `types.ts` (`QUIZ_PASS`, types de quiz publics) ; `LessonPage` (contenu et correction par l'API) ; `CoursePage` (cadenas, appel à s'inscrire) ; `ProgressPage`, `CatalogPage`, `HomePage`, `Layout` (liens selon le compte, lien admin pour l'admin seulement, confidentialité).
  - Studio : `studio/freeTier.ts` (règles et filigrane) ; `store.ts` (pas de sauvegarde ni de mission verrouillée en gratuit, missions envoyées au compte) ; `Sidebar.tsx`, `Inspector.tsx` (cadenas) ; `StudioPage.tsx` (filigrane, bandeau, liens profonds après chargement du compte, missions du compte fusionnées).
  - Tests : `worker/worker.test.ts` (9 tests), `content.test.ts` lit les quiz côté Worker ; `vitest.config.ts`.
  - Docs : `README.md`, `CLAUDE.md` (règle « pas de backend » remplacée, carte du code), `docs/REPRISE.md`.
- **Décisions et raisons :** voir le tableau de `REPRISE.md` §2. Points de conception : premier admin par code secret plutôt que par adresse e-mail (sans vérification d'adresse, n'importe qui aurait pu s'inscrire avant la personne propriétaire avec son adresse) ; l'admin répond 404 pour ne pas révéler son existence ; quiz corrigés par le serveur pour que les scores vus par l'école soient fiables ; un accès déjà ouvert n'est jamais remplacé par un paiement ; studio gratuit : missions `meter-basics` et `inverse-square`, décor `cyclo`, gammes `entry` et `mid`. La scène par défaut garde son matériel professionnel (changer de boîtier ou d'objectif changerait le cadrage) : un visiteur peut donc l'utiliser tel quel, sans pouvoir en choisir d'autre.
- **Vérifié :** `npm run build` (code de sortie 0), 135 tests sur 135, scénarios API et navigateur détaillés dans `REPRISE.md` §5 bis, absence du texte des leçons dans `dist/client`.
- **Non vérifié :** voir `REPRISE.md` §5 bis (paiement réel, D1 en ligne, Windows, filigrane sur une vraie photo, certains écrans).
- **Données de test locales :** comptes `*@test.local` dans la D1 locale (`.wrangler/`, ignorée par git).
- **Commit/déploiement :** aucun. Le site en ligne n'a pas changé : il reste entièrement ouvert, sans comptes.
- **Reste :** `REPRISE.md` §8, points 0 à 0 ter.

## 23/11/2026 — Correction des affirmations inexactes et du défi LUT

- **Demande :** « Oui, corrige et déploie ».
- **Changements :** défis LUT et Log (`src/labs/challenges.ts`, `ColorLab.tsx`), nouveau `challenges.test.ts` ; vue Plastique au même rayon de flou que Résultat (`RetouchLab.tsx`) ; `isSoftware` extrait et réellement testé (`WebGLGuard.tsx`, `graphics.test.ts`) ; textes : `flash-continu.md`, `materiel-lumiere.md`, `scopes.md`, `log-lut.md`, `frequences.md`, `maquillage.md`, `niveaux.md`, `nettoyage.md`, `projet-retouche.md`, `catalog.ts`, `HomePage.tsx`, pied de page, commentaires de `color.ts` et `gear.ts`, légende de portrait.
- **Décisions :** vérifier sur source ce qui pouvait l'être ; retirer du tableau les boîtiers non confirmés ; présenter le reste comme estimation.
- **Sources :** [synchro α6700 (Sony)](https://sony.co.th/en/electronics/interchangeable-lens-cameras/ilce-6700/specifications), [R6 Mark II](https://www.teds.com.au/media/wysiwyg/Tech-Sheets/EOS_R6_Mark_II_Tech_Sheet.pdf), [X-T5 (Fujifilm)](https://fujifilm-dsc.com/en/manual/x-t5//technical_notes/spec/), [Z8 (Nikon)](https://onlinemanual.nikonimglib.com/z8/en/specifications_364.html), [X2D](https://lens-db.com/wp-content/uploads/2024/07/x2d_100c_datasheet_en.pdf), [décret 2017-738 (analyse CMS)](https://cms.law/fr/fra/legal-updates/la-mention-photographie-retouchee-obligatoire-a-partir-du-1er-octobre-2017). Lues via les résultats de recherche ; Légifrance non consulté.
- **Vérifié :** 126 tests sur 126, typage, build. Dans l'interface locale : défi LUT à +2 IL « En cours » sans LUT, « réussi » avec LUT. Labo retouche, portrait « peau-claire-texture », lissage 70 % : texture (contraste local moyen, zone centrale) 2,26 original, 2,29 Résultat, 0,84 Plastique — une image, un réglage, à ne pas généraliser. Après déploiement : 7 scripts en ligne sur 7 identiques au build local (au premier essai `StudioPage` différait ; identique sur 3 nouveaux téléchargements, cause du premier écart non établie, téléchargement incomplet possible), anciennes phrases absentes, leçon « flash ou continu » et crédit relus en ligne.
- **Non vérifié :** Windows réel, studio 3D (non rouvert : seuls des textes, une fonction extraite à l'identique et une note y changent), reste du matériel et des cours.
- **Commit/déploiement :** aucun commit. Déployé à 02:35 UTC, version `01d6e008-7ba7-4b9a-ad74-53943bfec595`, avec accord.
- **Reste :** voir `REPRISE.md` §6 à §8.

## 23/11/2026 — Dossier de reprise et audit

- **Demande :** fichier de reprise pour Claude ; désormais, documenter absolument tout.
- **Changements :** création de `CLAUDE.md`, `docs/REPRISE.md`, `docs/JOURNAL.md` ; `README.md` mis à jour (cours, labos, provenance du matériel) ; commentaire de `src/lib/gear.ts` ; crédit « Gideon » → « Gideon Hezekiah » dans `src/labs/portraits.ts` et `public/assets/retouche/CREDITS.txt` ; règle enregistrée dans la mémoire de l'agent, note de déploiement restreinte.
- **Décisions :** les textes de cours et le défi « LUT » sont listés mais pas modifiés : cela change ce que voient les élèves, donc accord demandé.
- **Vérifié :** état git ; pages des 8 photos Unsplash (auteur, licence) ; 4 défis couleur rejoués à 900 px (résultats : `REPRISE.md` §7) ; après modification : `tsc -b` sans erreur, 123 tests sur 123, `vite build` réussi.
- **Découvert :** le défi « LUT » se valide sans LUT. Plusieurs affirmations antérieures étaient trop fermes : `REPRISE.md` §6.
- **Non vérifié :** caractéristiques du matériel, sources pédagogiques, Windows réel, autorisations de modèles.
- **Divers :** fermeture d'un Chrome de test oublié (port 9333). Le lanceur ouvert par la personne propriétaire n'a pas été touché.
- **Commit/déploiement :** aucun. Le site en ligne est antérieur à ces modifications.

## 23/11/2026 — Phase 3 : étalonnage

- **Changements :** parcours `etalonnage` (9 leçons, 6 quiz), labo couleur (`src/labs/color.ts`, `scopes.ts`, `ColorLab.tsx`, `challenges.ts`).
- **Décisions :** courbe Log et deux défis refaits (noirs écrêtés, défi déjà résolu au départ, solution par mauvais réglage).
- **Vérifié :** 123 tests ; réponses des pages en ligne et affichage d'une leçon.
- **Déployé :** 02:15. Corrections ultérieures : `REPRISE.md` §6 (3, 5, 10).

## 22/11/2026 — Phase 2 : retouche beauté

- **Changements :** parcours `retouche` (11 leçons, 8 quiz), labo retouche, 8 portraits Unsplash (choix approuvé).
- **Vérifié :** 102 tests ; parcours et labo ouverts en ligne.
- **Déployé :** 23:34. Corrections ultérieures : §6 (4, 11, 12).

## 22/11/2026 — Phase 1 : plateforme et parcours photo

- **Demande :** cours, exercices, retouche, montage, color grading ; n'utiliser que certaines parties des PDF fournis et suivre le plan proposé.
- **Changements :** `src/site/`, `src/courses/`, parcours `photo` (17 leçons, 10 quiz), 6 simulateurs, progression locale.
- **Vérifié :** 82 tests ; accueil, parcours, leçon et quiz en ligne.
- **Déployé :** 23:16, 23:18 et 23:20.

## 22/11/2026 — Lenteur sur le MacBook

- **Changements :** niveau `lite` (rendu à la demande, une ombre, sans effets) ; histogramme recalculé au changement ; faux « 3D perdue » corrigé.
- **Vérifié :** processus graphique passé de 40–55 % à 0 % au repos, mesuré sur ce Mac.
- **Déployé :** 21:47 et 21:50. Réserve : §6 (7).

## 22/11/2026 — Élèves sous Windows

- **Changements :** classement des cartes graphiques, qualité de départ, baisse automatique, aide Windows.
- **Vérifié :** simulation seulement. **Non vérifié :** vrai PC Windows.
- **Déployé :** 21:32. Réserve : §6 (6).

## 22/11/2026 — WebGL indisponible

- **Changements :** lanceur `FOCUS Studio 3D.app` hors dépôt ; `WebGLGuard` avec aide et bouton « Réessayer ».
- **Vérifié :** studio ouvert avec le lanceur. **Déployé :** 21:26.

## 22/11/2026 — Première mise en ligne

- **Demande :** autorisation de déployer sur le compte Cloudflare. **Déployé :** 21:16, 237 fichiers.

## 22/11/2026 — Personnages, objets, matériel, décors

- **Changements :** 12 personnages, 41 objets, 12 boîtiers, 9 objectifs, 17 lumières, 5 décors.
- **Vérifié :** 50 tests, build. Réserve : §6 (1).

## 22/11/2026 — Refonte complète

- **Demande :** supprimer tout ce qu'OpenCode avait construit et repartir de zéro ; Cloudflare, vraie 3D, sans backend.
- **Changements :** branche `rebuild-studio-3d`, ancien code supprimé, nouveau studio. **Vérifié :** 32 tests, build, déploiement à blanc.

## 22/11/2026 — Audit initial

- **Constat :** application Vite/React/Supabase/Netlify ; jetons réels dans `opencode.jsonc`, ajouté ensuite au `.gitignore`.
