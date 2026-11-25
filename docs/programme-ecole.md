# Programme de l’école — plan d’extension (24/11/2026)

Demande de la personne propriétaire (24/11) : former des photographes et vidéastes professionnels, chacun avec son style ; couvrir tous les domaines (mariage, événement, concert, publicité, branding, mode, produit, smartphone, réseaux sociaux, drone, montage, FX, étalonnage, matériel, composition) ; contrats et droit à l’image ; tarifs (pas de prix sous 400 000 FCFA pour certains travaux, autonomie de chacun pour fixer son prix, national et international) ; certificat de fin de formation au nom de l’élève ; « comme une école d’ingénieurs », en profondeur, avec cas pratiques.

Décisions (réponses du 24/11) :
- **Certificat** : toutes les leçons lues + tous les quiz réussis (80 %) + projet final validé par la personne propriétaire dans `/admin` ; code de vérification public.
- **Images** : uniquement libres de droits (Unsplash, Pexels…), licence vérifiée, accord demandé avant chaque lot de téléchargement.
- **Tarifs** : fourchettes trouvées et sourcées, méthode de positionnement ; ne pas pousser vers des prix bas (rien sous 400 000 FCFA pour certains travaux) ; le prix dépend du rendu ; national et international.

## Parcours prévus (état)

| # | Parcours (id) | Modules / leçons prévus | État |
|---|---|---|---|
| 1 | `fondamentaux` Fondamentaux de l’image | 6 leçons, 4 quiz (20 questions) | ✅ rédigé 24/11 |
| 2 | `metier` Vivre de l’image | 12 leçons, 5 quiz (32 questions) | ✅ rédigé 24/11 |
| 3 | `evenementiel` Mariage & événements | 9 leçons, 5 quiz (24 questions) | ✅ rédigé 24/11 |
| 4 | `smartphone` Photo au smartphone | 4 leçons, 3 quiz (14 questions) | ✅ rédigé 24/11 |
| 5 | `mode` Mode & lookbook | 4 leçons, 3 quiz (15 questions) | ✅ rédigé 24/11 |
| 6 | `produit` Produit, e-commerce, pub & branding | 4 leçons, 3 quiz (14 questions) | ✅ rédigé 24/11 |
| 7 | `video` Vidéo : caméra, lumière, son, réalisation | 8 leçons, 4 quiz (23 questions) | ✅ rédigé 24/11 |
| 8 | `reseaux` Vidéo pour les réseaux | 4 leçons, 4 quiz (16 questions) | ✅ rédigé 24/11 |
| 9 | `montage` Montage & effets | 7 leçons, 7 quiz (28 questions), statut passé à `available` | ✅ rédigé 24/11 |
| 10 | `drone` Drone | 2 leçons, 2 quiz (9 questions) ; réglementation non vérifiée sur texte officiel | ✅ rédigé 24/11 |
| — | Certificat | `migrations/0003_certificats.sql`, `worker/certificates.ts` (+ tests), 5 routes dans `worker/index.ts`, `src/account/certificates.tsx` (/certificats, /certificat/:code imprimable), onglet admin `src/admin/Certificates.tsx`, lien dans Ma progression | ✅ testé en local 24/11 (API 11 cas, rendu navigateur) ; migration **non appliquée en ligne** |
| — | Images libres de droits | par lots, avec accord | après les textes |

Ce fichier est tenu à jour à chaque parcours terminé.

## Vérifications (24/11, fin de session)

- `npx tsc -b` : OK. `npm test` : 221 tests sur 221 (10 fichiers). 97 leçons, 608 Ko, analyse Markdown sans directive inconnue.
- Certificat testé sur le serveur local avec deux comptes `cert-*-2205@test.local` (D1 locale) : refus avant fin du parcours, lien non https refusé, demande, admin invisible pour l’élève (404), vérification publique 404 avant délivrance, refus sans note bloqué, délivrance, vérification publique OK, autre origine refusée. Page certificat et pages de leçons regardées dans le navigateur.
- `worker/worker.test.ts` modifié : le test supposait le montage « bientôt » ; il vérifie désormais un parcours inconnu.
- Catalogue réordonné : fondamentaux, smartphone, photo, mariage, mode, produit, retouche, étalonnage, vidéo, réseaux, montage, drone, métier.

## Reste à faire

1. ✅ Images, premier lot (25/11, avec accord) : 13 photos Unsplash dans `public/assets/cours/` (4,3 Mo, crédits dans `CREDITS.txt`), insérées dans 12 leçons avec légende et crédit ; rendu d’image ajouté dans `LessonBody.tsx` ; `content.test.ts` vérifie que chaque image existe et porte un crédit. Aucune photo ivoirienne : prévoir les photos de l’école et des élèves (avec accord). Autres lots à proposer si besoin.
2. Reporter ce travail dans `docs/JOURNAL.md` et `docs/REPRISE.md` (session principale), et `README.md`.
3. En ligne : appliquer la migration 0003 (`wrangler d1 migrations apply --remote`) avant de déployer, avec accord.
4. Faire relire les leçons juridiques (droit, contrats) par un juriste ivoirien ; vérifier la réglementation drone auprès de l’ANAC.
5. Sources : `docs/sources-programme.md`. Points non vérifiés : réglementation drone (pas de texte officiel lu), droit à l’image (pas de loi spécifique lue), statut entreprenant, fonctions exactes de Resolve gratuit, limites des plateformes.

## Mise en ligne (25/11/2026, à la demande de la personne propriétaire)

- **Consigne permanente** (25/11) : toujours commiter et déployer le travail terminé, sans redemander.
- **Commit** `d1f5ba2` sur `rebuild-studio-3d` (141 fichiers : cours, parcours, certificat, photos, docs de cette session). Hors commit : `README.md`, `docs/JOURNAL.md`, `docs/REPRISE.md`, modifiés par la session principale.
- **Base en ligne** : migration `0003_certificats.sql` déjà appliquée en `--remote` avant ce déploiement (table `certificates` vérifiée).
- **Déployé** : version `e23e4007-6e8c-4142-a7cf-2fd2e23adbcf` (`npm run deploy`, code 0, après 221 tests sur 221).
- **Vérifié en ligne** : accueil 200 ; `/api/certificates/verify/FA-000000-000000` → 404 JSON ; `/api/lessons/metier/tarifs` sans compte → 401 ; photo `/assets/cours/concert-lumiere-rouge.jpg` → 200 ; `/certificat/…` → 200 ; titres des nouveaux parcours présents dans le script client, texte d’une leçon absent ; page `/parcours` en ligne : 13 parcours affichés.
- **Non vérifié en ligne** : connexion d’un vrai élève, demande et délivrance d’un certificat en production (aucun compte de test créé en ligne).

## Approfondissement des parcours courts (25/11/2026)

Demande : « Oui, approfondis-les » (parcours jugés trop courts : mode, produit, smartphone, réseaux, drone).

| Parcours | Avant | Après | Leçons ajoutées |
|---|---|---|---|
| `mode` | 4 leçons, 3 modules | 9 leçons, 5 modules, 20 h | stylisme, lumiere-mode, beaute, defile, projet-mode |
| `produit` | 4 leçons, 3 modules | 9 leçons, 4 modules, 20 h | matieres, retouche-produit, video-produit, restaurant, projet-produit |
| `smartphone` | 4 leçons, 3 modules | 7 leçons, 4 modules, 10 h | situations-difficiles, video-smartphone, projet-smartphone |
| `reseaux` | 4 leçons, 4 modules | 7 leçons, 5 modules, 12 h | face-camera, marques-ugc, projet-reseaux |
| `drone` | 2 leçons, 2 modules | 4 leçons, 3 modules, 8 h | photo-aerienne, missions-drone |

- Quiz : 6 nouveaux modules (mode/preparation, mode/lumiere, produit/video, smartphone/video, reseaux/marques, drone/missions) et questions ajoutées dans 9 modules existants (+57 questions au total).
- Total école : 115 leçons, 702 Ko de texte. Vérifié : 233 tests sur 233, `tsc -b`, build code 0, analyse Markdown sans directive inconnue.
- Présentés comme estimations dans le texte : 10 à 20 minutes par plat en séance restaurant, 20 à 30 min par tenue (déjà présent), écart de lumière d’un tiers d’IL en plein pied. Astuces présentées comme « pratiques répandues » sans source : mélange eau-glycérine pour la condensation, réglage des aiguilles des montres en publicité, glaçons factices.
- Non vérifié : fonctions exactes des drones grand public (renvoi à la fiche du fabricant), règles de signalement des partenariats selon les plateformes (renvoi aux règles de chaque plateforme), exigences des plateformes de livraison de repas.
- **Mise en ligne** : commit `320093f`, déployé version `ed8d53ff-d2a1-446c-9007-b7c19d08522a`. Vérifié en ligne : accueil 200, `/api/lessons/mode/beaute` sans compte → 401, titres des 6 nouvelles leçons testées présents dans le script client, texte de leçon absent.
