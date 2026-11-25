# FOCUS Academy

École de photo et vidéo en ligne : parcours de cours, quiz, exercices, deux labos interactifs et un simulateur de studio en 3D temps réel. Les cours sont réservés aux élèves inscrits (compte obligatoire, code d’invitation ou paiement unique) ; le studio 3D est ouvert à tous en version limitée.

En ligne : https://focus-academy.homilia.workers.dev · Reprise du projet : [CLAUDE.md](CLAUDE.md), [docs/REPRISE.md](docs/REPRISE.md), [docs/JOURNAL.md](docs/JOURNAL.md).

## Comptes, accès et administration

- **Compte obligatoire** (e-mail + mot de passe) pour les leçons, quiz, labos et la progression. Le catalogue (titres, programme) reste visible pour donner envie.
- **Ouvrir l’accès** : code d’invitation (élèves de l’école, gratuit, un code par élève) ou paiement unique : par lien Wave ou virement (l’élève déclare son paiement, l’administration le valide), ou en ligne par Paystack quand la clé est posée. L’administration peut aussi ouvrir ou retirer un accès à la main.
- **Contenu protégé** : le texte des leçons et les quiz ne sont plus dans le code envoyé au navigateur. Le Worker (`worker/`) les sert aux seuls comptes autorisés ; les quiz sont corrigés par le serveur.
- **Progression** : enregistrée sur le compte (base Cloudflare D1), donc visible sur tous les appareils et par l’école. L’ancienne progression du navigateur est reprise une fois, à la première connexion.
- **Administration** (`/admin`) : absente des menus, le serveur répond « introuvable » à tout autre compte. Élèves et progression détaillée, codes d’invitation, paiements (déclarations Wave/virement à valider), prix, lien Wave, RIB, contact, mot de passe provisoire.
- **Studio gratuit** (sans compte ou sans accès) : 2 missions sur 11, 1 décor sur 5, matériel entrée de gamme et intermédiaire, filigrane sur les photos, pas de sauvegarde de scène. Ces verrous sont dans le navigateur : ils freinent, sans protéger comme le serveur protège les cours.

## Cours et labos

- **Parcours** (13, en ligne depuis le 25/11) : Photo studio & lumière, Retouche beauté, Étalonnage, Fondamentaux de l’image, Vivre de l’image (métier, contrats, tarifs), Mariage & événements, Photo au smartphone, Mode & lookbook, Produit/e-commerce/branding, Vidéo, Vidéo pour les réseaux, Montage & effets, Drone. Plan et état : `docs/programme-ecole.md`.
- **Certificat de fin de parcours** : toutes les leçons lues, tous les quiz réussis (80 %) et projet final validé par l’administration ; page publique de vérification `/certificat/<code>` (nom, parcours, heures, date).
- **Labo retouche** (`/labo/retouche`) : séparation de fréquences, correcteur, dodge & burn.
- **Labo couleur** (`/labo/couleur`) : scopes, correction primaire et secondaire, Log et LUT, looks, 4 défis.
- **Progression** : enregistrée sur le compte de l’élève.
- Les photos chargées dans les labos restent sur l’ordinateur.

## Studio 3D

- **Personnages réalistes** : 12 modèles humains (femmes et hommes d’âges et d’origines variés, dont une cheffe) avec 18 poses issues de captures de mouvement : debout, assis, au téléphone, avec un casque, en train de parler.
- **5 décors** : studio cyclorama, table de packshot, salon lifestyle avec fenêtre, cuisine pour la photo culinaire, plateau d’interview vidéo. Chaque décor charge une scène complète, déjà exposée correctement.
- **Matériel inspiré de modèles réels, de l’entrée de gamme au haut de gamme** :
  - **Boîtiers (12)** : du Canon EOS 2000D au Hasselblad X2D et à l’ARRI ALEXA Mini LF. Capteur, plage ISO, vitesse de synchro flash, cadences vidéo et bruit sont propres à chaque modèle.
  - **Objectifs (9)** : du zoom 18–55 d’initiation au 85 mm f/1,4, au macro 100 mm et à une optique cinéma. Ouverture maximale et distance minimale de mise au point sont respectées.
  - **Lumières (17)** : flash cobra Godox TT600, Godox AD200/AD600, Profoto B10X Plus, D2 et Pro-11, Broncolor Siros ; LED Neewer, Godox, Aputure ; ARRI SkyPanel, Fresnel tungstène, HMI M18 ; lumière d’une fenêtre. La puissance se règle comme sur l’appareil (1/1, 1/2…, ou %).
- **Objets pour la publicité** : 41 objets.
  - **Studio** : V-flat, réflecteurs, socles, bloc acrylique, table de packshot.
  - **Produits** : parfum en verre, canette, cosmétiques, smartphone, casque, basket, montre, bouteilles de vin, appareil argentique.
  - **Food** : gâteau, croissant, fruits, service à thé.
  - **Mobilier et déco** : canapé, fauteuil, tables, plantes, lampes.
- **Sujet personne ou produit** : un produit peut devenir le sujet d’un packshot, posé sur une table ou un socle.
- **Photométrie réaliste** :
  - **Distance** : loi du carré inverse.
  - **Modificateurs** : pertes estimées (une softbox coûte ≈ 2,7 IL par rapport au réflecteur).
  - **Flash ou continu** : le flash ignore la vitesse sous la synchro, et le rideau devient visible au-delà ; la lumière continue dépend de la vitesse.
  - **Réflecteurs** : ils renvoient réellement la lumière.
  - **Verre et métal** : ils reflètent les boîtes à lumière.
- **Vue photo** : exposition, balance des blancs, profondeur de champ calculée à partir du capteur et de l’objectif, bruit selon l’ISO et le boîtier, noir et blanc.
- **Mesure et formation** :
  - **Mesure** : posemètre incident (lecture et ratio par source) et histogramme réel.
  - **Missions guidées (11)** : exposition, carré inverse, choix de la puissance, Rembrandt, ratio, contre-jour, high-key, fenêtre et réflecteur, packshot de parfum, faible profondeur de champ, vidéo à 180°.
  - **Schémas d’éclairage (10)**, dont un dédié au verre.
- **Confort** : planche contact avec téléchargement PNG, annuler/rétablir, sauvegarde automatique dans le navigateur.

Raccourcis clavier : `Espace` déclenche, `1`/`2`/`3` changent de vue, `R` tourne le modèle, `Suppr` retire l’objet sélectionné, `Ctrl+Z`/`Ctrl+Maj+Z` annulent et rétablissent.

Les caractéristiques du matériel sont indicatives : elles n’ont pas encore été contrôlées sur les fiches des constructeurs. Les pertes des modificateurs, le bruit et le rendement des lumières continues sont des estimations, qui servent à comparer les gammes.

## Technique

- Vite + React 19 + TypeScript, Tailwind CSS 4.
- Three.js via React Three Fiber, drei et @react-three/postprocessing.
- zustand pour l’état (historique, scène du studio sauvegardée dans le navigateur pour les élèves inscrits).
- Hébergement : Cloudflare Workers. Les fichiers statiques sont servis directement ; `/api/*` passe par le Worker (`worker/index.ts`), avec une base D1 (`migrations/`).
- Mots de passe : PBKDF2-SHA256 (100 000 itérations, limite des Workers). Sessions : cookie HttpOnly, seule l’empreinte du jeton est stockée.

Le même modèle photométrique (`src/lib/photometry.ts`, `src/studio/model.ts`) pilote à la fois le posemètre, les missions et l’exposition du rendu. Les tests (`npm test`) vérifient la physique, la calibration de chaque schéma et le fait qu’aucune mission n’est déjà résolue au départ.

Le studio a besoin de WebGL. Si le navigateur ne le fournit pas, l’interface reste utilisable et un message l’explique à la place de la 3D.

## Développement

Prérequis : Node.js 20.19+ (ou 22.12+).

```sh
npm install
npm run db:local   # crée la base D1 locale (une fois, puis à chaque nouvelle migration)
npm run dev        # serveur local (runtime Cloudflare et D1 locale inclus)
npm test           # tests
npm run build      # types Cloudflare + typecheck + build de production dans dist/
```

Secrets locaux dans `.dev.vars` (ignoré par git) : `ADMIN_SETUP_CODE` (code qui crée le premier compte administrateur à l’inscription, une seule fois) et `PAYSTACK_SECRET_KEY` (vide = paiement fermé).

## Déploiement sur Cloudflare

```sh
npx wrangler login   # une seule fois, ouvre le navigateur
npm run deploy       # build + wrangler deploy
```

Première mise en ligne des comptes (une seule fois) :

```sh
npx wrangler d1 create focus-academy                           # puis recopier l’identifiant dans wrangler.jsonc
npx wrangler d1 migrations apply focus-academy --remote
npx wrangler secret put ADMIN_SETUP_CODE                       # code secret du premier compte admin
npx wrangler secret put PAYSTACK_SECRET_KEY                    # clé secrète Paystack (sk_test_… puis sk_live_…)
```

Dans le tableau de bord Paystack, l’URL du webhook est `https://<adresse du site>/api/pay/webhook`.

L’application est publiée comme Worker « focus-academy » (voir `wrangler.jsonc`), à une adresse `*.workers.dev`. On peut ensuite lui associer un domaine personnalisé depuis le tableau de bord Cloudflare.

## Ressources 3D et licences

- **Personnages** : [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), licence MIT, © 2020 Microsoft. Le texte de la licence est dans `public/assets/people/LICENSE-Rocketbox.txt`. Les textures ont été converties en JPG/PNG 1024 px. Les poses ont été extraites des animations Rocketbox par `scripts/bake-poses.mjs`.
- **Objets** : [Poly Haven](https://polyhaven.com), licence CC0 (domaine public), voir `public/assets/props/CREDITS.txt`. Leurs dimensions viennent de `scripts/measure-props.mjs`.
- **Portraits des labos** : [Unsplash](https://unsplash.com/license), auteurs dans `public/assets/retouche/CREDITS.txt`.
- Les produits (parfum, canette, cosmétiques, smartphone, casque, basket), les accessoires de studio et les décors sont modélisés dans le code.

## Suite prévue

Mise en ligne des comptes (base D1, secrets, Paystack), puis parcours Montage vidéo. Défauts connus et points à vérifier : [docs/REPRISE.md](docs/REPRISE.md).
