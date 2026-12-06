# FOCUS Academy — consignes pour l'agent

École de photo et vidéo en ligne : cours, quiz, exercices, labos (retouche, couleur) et simulateur de studio 3D. Interface et échanges **en français** (tutoiement avec la personne propriétaire du projet, qui enseigne).

**À lire avant de toucher au code :** `docs/REPRISE.md` (état, décisions, pièges, affirmations non vérifiées), puis les dernières entrées de `docs/JOURNAL.md`.

## Règle permanente : tout documenter

Demande explicite du 23/11/2026 : *absolument tout* ce qui est fait doit être documenté pour orienter l'agent suivant. Une tâche n'est pas finie tant que ce n'est pas fait :

1. Ajouter une entrée en tête de `docs/JOURNAL.md` : demande, changements (fichiers), décisions et raisons, vérifications réellement faites **et résultats**, ce qui n'a pas été vérifié, reste à faire, déploiement ou commit éventuel.
2. Mettre à jour `docs/REPRISE.md` si l'état, l'architecture, une limite ou la suite prévue change.
3. Mettre à jour `README.md` si une fonction, une commande ou une ressource change.
4. Séparer **vérifié** (avec la preuve), **déduit** et **supposé**. Corriger par écrit toute affirmation antérieure qui se révèle fausse ; ne pas réécrire les anciennes entrées du journal.

## Règles de travail

- **Windows d'abord :** les élèves ont des PC Windows, souvent à puce graphique intégrée. Viser Chrome et Edge.
- **Backend minimal** (demande du 24/11/2026) : Worker Cloudflare (`worker/`) + base D1 (`migrations/`) pour les comptes, la progression, les codes d'invitation et le paiement. Le texte des leçons et les quiz ne doivent jamais revenir dans le code client.
- **Pas de Netlify.** Hébergement : Cloudflare Workers (assets statiques).
- **Ne pas reproduire** un logiciel existant (nom, interface, visuels), même si set.a.light 3D a servi d'inspiration.
- **Déployer toujours** (demande du 25/11/2026 : « il faut toujours déployer ») : tout changement terminé, testé et construit sans erreur est mis en ligne sans redemander (migrations D1 `--remote` comprises), puis vérifié en ligne et noté au journal.
- **Commiter toujours** (demande du 06/12/2026 : « il faut toujours le faire absolument ») : chaque changement terminé et testé est commité sans redemander, dans le dossier où il a été fait (copie de production ou dossier de travail), journal compris. Jamais de fichier secret.
- **Pousser aussi** (autorisation du 06/12/2026 : « je te donne cette autorisation désormais ») : après chaque commit, `git push` de la branche vers GitHub (`origin`).
- **Demander avant :** téléchargement d'une ressource, suppression, et tout ce qui couperait l'accès des élèves actuels.
- **Secrets :** `opencode.jsonc`, `.env.local` et `.dev.vars` contiennent de vrais identifiants ou des secrets locaux. Ils sont ignorés par git ; ne jamais les afficher, copier ou commiter.
- **Contenu pédagogique :** ne pas inventer de chiffres, de mesures ou de caractéristiques. Citer une source ou présenter la valeur comme une estimation.

## Commandes

```sh
npm run db:local # base D1 locale (une fois, puis après chaque migration)
npm run dev      # serveur local ; dans l'app Claude : preview_start « focus-dev », port 5173
npm test         # vitest
npm run build    # tsc -b + vite build
npm run deploy   # build + wrangler deploy (après chaque changement terminé)
```

Ne jamais écrire `npm run build | grep … && wrangler deploy` : le code de sortie est celui de `grep`, donc un build raté serait quand même déployé (c'est arrivé une fois).

## Carte du code

| Dossier | Rôle |
|---|---|
| `src/site/` | pages : accueil, catalogue, parcours, leçon, progression |
| `src/courses/` | `catalog.ts`, leçons `.md`, quiz, rendu `LessonBody.tsx`, simulateurs `widgets.tsx` |
| `src/labs/` | labo retouche et labo couleur (Canvas 2D, calcul CPU) |
| `src/studio/` | studio 3D : modèle, missions, schémas, décors, scène, interface |
| `src/lib/` | photométrie et catalogue de matériel |
| `src/account/`, `src/admin/` | comptes, accès, paiement ; espace d'administration |
| `worker/`, `migrations/` | API `/api/*` (auth, contenu protégé, progression, admin, Paystack), schéma D1 |
| `public/assets/` | personnages, objets, portraits, visuels + licences |

Ajouter une leçon : créer `src/courses/<parcours>/<id>.md`, la déclarer dans `catalog.ts`, son quiz dans `quizzes.ts` ; `content.test.ts` contrôle la cohérence. Les `.md` et `quizzes.ts` ne sont importés que par `worker/content.ts`, jamais par le client. Les directives disponibles sont listées dans `docs/REPRISE.md`.

Sous zsh : ne pas nommer une variable `path` (écrase `PATH`) et mettre `--include='*.md'` entre guillemets.
