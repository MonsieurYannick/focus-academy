# Journal

Entrées les plus récentes en haut. Modèle : **Demande · Changements · Décisions · Vérifié · Non vérifié · Commit/déploiement · Reste**. Ne pas réécrire une ancienne entrée ; ajouter une correction. Heures UTC.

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
