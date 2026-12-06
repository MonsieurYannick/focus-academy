# Guide de rédaction des cours

Rédigé le 25/11/2026 pour la refonte en profondeur (montage, effets visuels, puis photo). À suivre par toute personne ou tout agent qui écrit une leçon.

## La mission, en clair

Former des photographes et des vidéastes **professionnels**, chacun avec son style : ils se découvrent, prennent confiance, explorent les styles, trouvent leur niche. Le niveau visé est celui d'une école d'images (comme celles du Maroc ou de Turquie, selon la demande de la personne propriétaire) : on enseigne vraiment le domaine, **jamais un survol**.

Ce que la personne propriétaire a refusé (25/11) : des leçons de 800 mots qui reprennent quelques mots-clés de sa demande et « font semblant » d'enseigner.

## Format d'une leçon

- **Longueur :** 2 500 à 4 500 mots. Plus si le sujet l'exige, jamais moins de 2 000.
- **Vouvoiement**, phrases claires, vocabulaire technique toujours défini.
- **Ordre conseillé :**
  1. Accroche : à quoi sert ce savoir sur un vrai tournage ou une vraie commande.
  2. `:::definition{terme="…"}` pour chaque notion clé.
  3. `:::histoire{titre="…"}` : d'où vient la notion, quand, qui, quelles œuvres (dates vérifiées).
  4. Le principe : **pourquoi** ça marche (perception, physique, psychologie, économie).
  5. La technique pas à pas, avec des onglets par logiciel (`:::logiciel{nom="…"}`) quand on manipule.
  6. Analyses d'œuvres réelles (`:::analyse`, `::oeuvre{…}`) : ce qu'on voit, pourquoi c'est fait ainsi, ce qu'on peut en retenir.
  7. `:::creativite` : variations à essayer, pour pousser chaque élève vers son propre style.
  8. `:::erreurs` : les erreurs de débutant.
  9. `:::exercice` (cases à cocher) et, en fin de module, `:::projet{duree="…"}` avec une **grille d'évaluation**.
  10. `## Sources et pour aller plus loin` : livres, documentation officielle, articles consultés.
- **Contexte :** Côte d'Ivoire et Afrique de l'Ouest quand c'est pertinent (mariages, clients, climat, connexion internet, PC Windows modestes), sans caricature.

## Directives disponibles

En plus de celles de `docs/REPRISE.md` (`:::retenir`, `:::erreurs`, `:::atelier`, `:::exercice`, `:::terrain`, `:::astuce`, `::mission`, `::decor`, `::widget`, `::labo`, `::labocouleur`) :

| Directive | Rendu |
|---|---|
| `:::definition{terme="Raccord"}` … `:::` | encadré « Définition · Raccord » |
| `:::histoire{titre="1895 : la première projection"}` … `:::` | encadré « Un peu d'histoire » |
| `:::analyse{titre="…"}` … `:::` | analyse d'œuvre |
| `:::creativite` … `:::` | piste créative |
| `:::projet{duree="3 h"}` … `:::` | projet noté |
| `:::logiciel{nom="resolve"}` … `:::` | onglet ; les blocs qui se suivent forment un jeu d'onglets. Noms : `resolve`, `fusion`, `premiere`, `aftereffects`, `capcut`, `blender`, `photoshop`, `lightroom`, `captureone` |
| `::oeuvre{youtube="ID11CARACT" titre="…" auteur="…" annee="…"}` | vidéo YouTube intégrée (sans cookies) avec légende |
| `::media{id="montage-grammaire-raccord-regard" legende="…"}` | emplacement que la personne propriétaire remplit dans `/admin › Médias des cours` ; **vide, il n'affiche rien** |

Règles pour `::media` : identifiant unique dans toute l'école, en minuscules et tirets, préfixé par le parcours et la leçon. La légende dit ce que la personne propriétaire peut y mettre (« Un de vos films de mariage : l'entrée de la mariée »). **Ne jamais écrire dans le texte qu'un média manque, est à venir ou a été retiré.**

## Ne rien inventer

- Dates, noms, œuvres, chiffres, fonctions des logiciels : **vérifiés** sur une source fiable (documentation officielle, ouvrage de référence, encyclopédie sérieuse), puis cités en fin de leçon. Ce qui n'est pas vérifié est présenté comme une estimation ou retiré.
- Menus et noms d'outils des logiciels : d'après la documentation officielle de l'éditeur (Blackmagic Design, Adobe, CapCut, Blender). Les noms changent selon les versions : préférer décrire la fonction, et nommer le menu seulement s'il est vérifié.
- **Vidéos YouTube :** n'utiliser que des identifiants vérifiés. Vérification :
  `curl -s "https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json"` doit renvoyer un JSON avec le bon titre et la bonne chaîne (de préférence la chaîne officielle de l'artiste, du studio ou de la marque). Noter titre et chaîne dans le compte rendu. Outil : `scripts/youtube.sh chercher "requête"` puis `scripts/youtube.sh verifier ID…`. Préférer les chaînes officielles (studios, artistes, marques, archives comme la Library of Congress) ; pour une œuvre sous droits, préférer une analyse publiée par une chaîne d'analyse plutôt qu'une copie du film.
- Images libres de droits : Unsplash ou Pexels, licence lue sur la page, auteur relevé, fichier dans `public/assets/cours/` et crédit dans `public/assets/cours/CREDITS.txt`, avec l'accord de la personne propriétaire avant chaque lot de téléchargement.

## Quiz

Dans `src/courses/<parcours>/quizzes.ts`, une entrée par module, de **6 à 10 questions** qui vérifient la compréhension et pas seulement la mémoire, avec une explication de plus de 20 caractères chacune.

## Vérifier avant de dire « fini »

`npm test` (dont `src/courses/content.test.ts`, qui contrôle directives, identifiants et quiz) et `npx tsc -b`. Un parcours n'est passé en `status: 'available'` dans `catalog.ts` que lorsque toutes ses leçons sont écrites.
