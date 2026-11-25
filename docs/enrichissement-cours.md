# Enrichissement des cours — compte rendu (24/11/2026)

Session lancée depuis la session principale. Ce fichier remplace, pour ce travail, l’entrée de `docs/JOURNAL.md` (que cette session ne devait pas modifier) : **à reporter dans le journal et dans `REPRISE.md` §6 par la session principale.**

## Demande

Enrichir en profondeur les 37 leçons rédigées (photo 17, retouche 11, étalonnage 9) et étoffer les quiz : explications du « pourquoi », cas concrets, erreurs fréquentes, réglages de départ, exercices et ateliers, liens vers les outils existants ; vouvoiement ; contexte Côte d’Ivoire, Windows, logiciels gratuits ; ne rien inventer, corriger ce qui est faux.

## Changements

Fichiers touchés : **uniquement** les 37 `.md` de `src/courses/{photo,retouche,etalonnage}/` et les trois `quizzes.ts`. Aucun commit, aucun déploiement, aucun changement de branche.

**Correction (25/11, d’après la session principale) :** le commit `a5270af` ne contient **pas** un état intermédiaire de ces leçons. Pour les 40 fichiers de leçons et de quiz, la session principale y a placé la version d’origine (identique à la version en ligne `6c3907e5`), vérifiée fichier par fichier. Toutes les versions enrichies sont restées hors du commit, dans le dossier de travail.

- Chaque `.md` a été réécrit **d’un seul tenant** (fichier complet). Quelques retouches ponctuelles ont suivi (remplacement d’une phrase entière par script Python, écriture complète du fichier).
- Volume des leçons : **121 Ko → 248 Ko** (toutes les leçons environ doublées).
- Quiz : **+80 questions** (photo 43 → 78, retouche 33 → 57, étalonnage 25 → 46 ; chaque module a désormais 7 à 9 questions), une question existante remplacée (retouche, calque gris), une explication corrigée (photo, durée de l’éclair).

### Par leçon (ajouts principaux)

| Parcours | Leçon | Ajouts |
|---|---|---|
| photo | methode | pourquoi l’ordre des piliers, routine de lecture en 2 min (catchlight), pourquoi la contrainte, carnet type, mission `meter-basics`, atelier de lecture |
| photo | materiel | lecture d’une fiche technique, facteur de recadrage, achat d’occasion, climat (humidité sourcée, plage de fonctionnement sourcée, 230 V/50 Hz), organisation 3-2-1 |
| photo | triangle | pourquoi √2, perception logarithmique, piqué, bruit chromatique/luminance, règle du « f/16 », modes A/S/M, diffraction nuancée |
| photo | posemetre | 18 % corrigé (12–16 %), modes de mesure, calotte, carte grise/paume étalonnée, pièges de l’histogramme (JPEG, RVB), atelier d’étalonnage |
| photo | flash-continu | t0,5/t0,1, deux expositions, figer au flash, HSS, IGBT (nuancé), mélange flash/tungstène, gélatine CTO, atelier « traîner l’obturateur » |
| photo | qualite | pénombre, trois façons de faire une grande source, texture rasante, lumière parasite, débouchage négatif, mission `rembrandt` |
| photo | distance | formule en IL, limite de la loi près des grandes sources, groupe chiffré, feathering, soleil, atelier de mesure |
| photo | materiel-lumiere | pourquoi une boîte perd de la lumière, grilles/parapluies/drapeaux, catchlights, nombre guide, calcul pas à pas, choix en Côte d’Ivoire |
| photo | schemas | azimut/hauteur/orientation, visages servis, broad/short, grille d’intention, peaux foncées |
| photo | ratio | deux conventions (2:1 vs 3:1), calcul du +0,3 IL, position du débouchage, ratio et carnations, atelier réflecteurs |
| photo | fond | types de fonds (humidité), fond gris, rim/kicker/hair light, pourquoi le blanc sort gris, halo et gélatine, atelier |
| photo | peaux | Shirley cards (sourcé), exposition et bruit, placement du reflet, contamination colorée, peaux claires/métissées, vitiligo, mariage |
| photo | fenetre | ce que voit la fenêtre, place du photographe, réflecteur noir, balance, soleil à 5° N, crépuscule 20–25 min (sourcé), harmattan |
| photo | packshot | réflexion diffuse/spéculaire, étiquette, reflets du photographe, food locale, focus stacking, décor `packshot` |
| photo | profondeur | géométrie du nez, compression, cercle de confusion (sourcé), 1/3–2/3, formule de l’hyperfocale, bokeh |
| photo | video | origine des 180°, angles, 50 Hz expliqué, ISO natif, tableau ND, calcul ND, zébra, schéma d’interview |
| photo | projet | formats Instagram (3:4), planche d’inspiration, palette, liste de plans, autorisation d’image, livraison, temps (estimation) |
| retouche | niveaux | pourquoi l’œil repère une retouche, pourquoi l’ordre, pile de calques non destructive, devis, matériel |
| retouche | developpement | pourquoi le RAW (bits), comparer les profils, pourquoi balance avant exposition, corrections d’objectif, série |
| retouche | nettoyage | fonctionnement du correcteur, carte des textures, barbe/cernes/rides/acné, poussières capteur |
| retouche | frequences | sens de « fréquence », pourquoi échelle 2/décalage 128/Lumière linéaire, perte en 8 bits, rayon selon la tâche, Wavelet Decompose signalé |
| retouche | frequences-pratique | pourquoi zone par zone, tampon sûr en haute fréquence, calque écrêté, reflets, atelier 3 méthodes |
| retouche | dodge-burn | origine des mots, creux d’acné, flux vs opacité, calque gris 50 %, carte du macro D&B |
| retouche | yeux-dents | anatomie (sclérotique, iris, cornée), yeux sur peau foncée, gencives, coiffures naturelles |
| retouche | maquillage | tableau des modes de fusion, sourcils, couleur prélevée, réglage de la fluidité, questions éthiques |
| retouche | carnations | mélanine/hémoglobine, pourquoi teinte-valeur-saturation, **calque gris corrigé**, plusieurs carnations, dépigmentation |
| retouche | export | pourquoi accentuer après réduction, gain/rayon/seuil, WhatsApp, calcul des pixels, profils couleur, réglage d’écran |
| retouche | projet-retouche | lecture du brief, budget temps, points de contrôle, signaux d’alarme |
| etalonnage | theorie-couleur | synthèse additive, complémentaires, poids de luminance Rec.709, paradoxe des kelvins, **angles TSL ≠ vectorscope**, harmonies, contraste simultané |
| etalonnage | scopes | lecture pas à pas de la forme d’onde, IRE/10 bits, parade par zone tonale, jamais sur la peau, isoler la peau, défi `peau` |
| etalonnage | workflow-couleur | pourquoi l’ordre, arbre de nœuds Resolve, version gratuite/Studio (sourcé), « 80 % » retiré |
| etalonnage | primaire | absence de neutre, pivot, chevauchement des roues, dominante localisée, plan qui change |
| etalonnage | secondaire | débordement des familles, courbes de Resolve, bien qualifier, peaux foncées |
| etalonnage | log-lut | pourquoi le Log, 8/10 bits (256/1024), exposer le Log, limite d’une LUT, deux approches Resolve, plages 16–235 |
| etalonnage | looks | deux décisions expliquées, clean luxe décortiqué, noir et blanc, nœuds partagés, événements ivoiriens |
| etalonnage | diagnostic | 3 pannes ajoutées (bandes, plage, masque), méthode d’enquête, pannes de prise de vue |
| etalonnage | projet-etalonnage | image mère, comparaison point par point |

Liens vers les outils ajoutés (tous validés par `content.test.ts`) : missions `meter-basics` (methode), `rembrandt` (qualite), `ratio` (peaux) ; décors `cyclo` (fond, projet), `packshot` (packshot, projet), `living` (projet) ; labo `comparer` (developpement, projet-retouche) ; labo couleur `defi="peau"` (scopes), `panneau="secondaire"` (secondaire), `panneau="looks" image="lifestyle"` (projet-etalonnage) ; widget `balance-blancs` (theorie-couleur).

## Affirmations existantes corrigées

| Leçon | Avant | Après | Preuve |
|---|---|---|---|
| photo/posemetre | cellule étalonnée sur « environ 18 % » | 18 % est l’usage courant ; l’étalonnage (ISO 2720, constante K) correspond plutôt à 12–16 % selon les sources | sources 1 |
| photo/materiel | « le lithium perd en capacité au-delà de 40 °C » | plage de fonctionnement du fabricant, ex. Canon R6 Mark II 2–40 °C, 85 % d’humidité max | source 4 |
| photo/materiel | gel de silice « à régénérer au four une fois par mois » | quand l’indicateur change de couleur, selon le fabricant (fréquence non sourcée retirée) | — |
| photo/flash-continu (+ quiz vidéo) | éclair « entre 1/1000 et 1/20 000 s », « 1/10 000 s » | ordre de grandeur + t0,5/t0,1 à lire sur la fiche | valeurs précises non sourcées retirées |
| photo/distance | 4 m → « 6 % » | 6,25 % | calcul |
| photo/materiel-lumiere | « plage de réglage (7 à 12 IL) » | retiré (non vérifié) | — |
| photo/packshot | « bright field inversé » pour le fond noir, « dark field » pour le fond blanc | fond noir = *dark field*, fond clair = *bright field* | terminologie usuelle (non sourcée par recherche) |
| photo/profondeur | distances minimales présentées comme des faits (85/45/30 cm) | ordres de grandeur, fiche de l’objectif qui fait foi | — |
| photo/fenetre, etalonnage/theorie-couleur | ciel couvert « ≈ 6500 K », ombre « 6500 K » | ordres de grandeur, sans chiffre unique | — |
| retouche/carnations (+ quiz) | « calque gris en mode Couleur → ne voir que les teintes » | **faux** : en mode Couleur on ne voit que les valeurs ; c’est le mode **Luminosité** qui isole les teintes | définition des modes de fusion (déduit, non sourcé par recherche) |
| retouche/maquillage | renvoi à la leçon « Niveaux de retouche » | titre réel : « La méthode des retoucheurs beauté » | `catalog.ts` |
| retouche/export | Passe-haut : « Filtre › Autre » | Photopea : **Filtre › Filtres divers › Passe-haut** ; Photoshop : Filtre › Autre | vu dans Photopea |
| retouche/export | « un fichier Adobe RVB paraît terne sur un téléphone » | quand l’application ignore le profil (nuance) | — |
| retouche/developpement | « les noms des curseurs sont les mêmes » | proches ; effets un peu différents | — |
| etalonnage/workflow-couleur | « évite 80 % des images boueuses » | chiffre inventé retiré | — |

## Sources consultées (recherches web du 24/11/2026)

1. Calibrage des cellules (ISO 2720, K = 12,5, gris 12–16 %) : [Wikipédia, Light meter](https://en.wikipedia.org/wiki/Light_meter), [Yedlin, Exposure equations](https://www.yedlin.net/NerdyFilmTechStuff/ExposureEquationsAndMeterCalibration), [ProVideo Coalition](https://www.provideocoalition.com/reflected_light_meters_what_are_they_really_saying/). Sources secondaires ; la norme elle-même n’a pas été lue.
2. Humidité de rangement 40–50 % : [Sony (article d’assistance)](https://www.sony.co.in/electronics/support/cameras-camcorders/articles/00160168).
3. Champignons au-delà d’environ 70 % : [Wikipédia, Lens fungus](https://en.wikipedia.org/wiki/Lens_fungus).
4. Canon EOS R6 Mark II, 2–40 °C, 85 % : [Canon Europe, caractéristiques](https://www.canon-europe.com/cameras/eos-r6-mark-ii/specifications/) (d’autres sites disent 0 °C ; la page Canon a été retenue).
5. Secteur 230 V / 50 Hz : [WorldStandards](https://www.worldstandards.eu/electricity/plug-voltage-by-country/ivory-coast/) (certaines sources disent 220 V).
6. Climat d’Abidjan (grande saison des pluies d’avril à mi-juillet, humidité élevée) : [mémoire universitaire, Memoire Online](https://www.memoireonline.com/07/22/13084/m_Contribution-a-la-gestion-des-eaux-usees-dans-la-ville-dAbidjan--cas-du-quartier-Sagbe-7.html), [Tutiempo](https://fr.tutiempo.net/climat/1986/ws-655780.html). Aucun chiffre d’humidité n’a été mis dans les leçons.
7. Harmattan (air sec et poussiéreux, centre et nord, saison sèche) : [Fraternité Matin](https://www.fratmat.info/article/218265/focus/sante-lharmattan-sinstalle-les-maladies-et-les-feux-de-brousse-aussi), [Abidjan.net](https://news.abidjan.net/articles/360285/temps-brumeux-poussiere-a-abidjan-la-meteo-explique). Dates exactes non données dans les leçons (les sources divergent).
8. Crépuscule civil d’environ 20–25 min à Abidjan, lever/coucher : [time.now](https://time.now/abidjan/sun/), [Alpenglow (localités voisines)](https://alpenglowapp.com/times/abobo-93-ci).
9. Grille Instagram en 3:4, 1080 × 1350 toujours accepté : [Buffer](https://buffer.com/resources/instagram-grid/), [Postfast](https://postfa.st/sizes/instagram/feed). Guides tiers, pas l’aide d’Instagram.
10. DaVinci Resolve gratuit / Studio (Magic Mask et réduction de bruit Studio) : [MakeUseOf](https://www.makeuseof.com/davinci-resolve-free-vs-studio-differences/), [CineD](https://www.cined.com/davinci-resolve-18-6-free-vs-paid-studio-version/).
11. Cercle de confusion 0,03 / 0,019–0,02 mm, formule de l’hyperfocale : [Canon, hyperfocale](https://www.canon-europe.com/canon-club/hyperfocal-focusing/), [Wikipédia, Hyperfocal distance](https://en.wikipedia.org/wiki/Hyperfocal_distance).
12. Shirley cards (Kodak, années 1950, modèle blanc jusqu’aux années 1970, cartes multiethniques ensuite) : [NPR](https://www.npr.org/transcripts/363517842), [National Gallery of Art](https://www.nga.gov/stories/the-shirley-card-legacy.html).
13. Recette de séparation de fréquences (8 bits : Soustraction, 2, 128 ; 16 bits : Addition, Inverser, 2, 0) : [Adobe](https://www.adobe.com/products/photoshop/frequency-separation.html), [SLR Lounge](https://www.slrlounge.com/frequency-separation-photoshop/) (recette Photoshop, déjà présente dans la leçon).
14. **Menus Photopea vus directement** dans l’éditeur (photopea.com, interface française, 24/11) : Image › « Appliquer une image… », Image › « Wavelet Decompose », Image › Mode ; Filtre › « Camera Raw… », « Fluidité… », Filtres divers › « Passe-haut… », Netteté › « Netteté optimisée… » et « Accentuation… ». Les outils correcteur, correcteur localisé, pièce, tampon et densité sont cités dans la documentation Photopea (`/learn/bt-smart`, `/learn/bt-advanced`). Actions : `/learn/actions`.

## Valeurs présentées comme estimations ou points de départ

Pertes des modificateurs (déjà estimations) ; débouchage des réflecteurs blanc/argent ; correction d’exposition ±0,7–1 IL selon la peau ; paume ≈ +1 IL ; vitesses pour figer un mouvement ; seuil de diffraction « environ f/11 » ; règle du « f/16 » (empirique) ; 1/3–2/3 de profondeur de champ ; distances minimales de mise au point ; exemple géométrique du nez (47/60 cm) ; calcul du flash cobra NG 36 (exemple) ; CRI/TLCI ≥ 95 (repère) ; plage bicolore 2700–6500 K (exemple) ; 5000–7500 K du ciel ; temps de retouche par niveau ; organisation du temps du projet photo ; toutes les valeurs TSL, roues, dodge & burn, accentuation, qualité JPEG ; repères de forme d’onde (peau, noirs 2–8 %, blancs 90–98 %) ; table de diagnostic ; zone 115–140° du vectorscope (choix pédagogique du labo, déjà signalé).

## Calculs (vérifiables, faits à la main)

ND : 0,3 de densité = 1 IL ; exemple f/16 · 1/100 → f/2,8 · 1/50 = 6 IL = ND 1,8 (ND64). Carré inverse : 4 m vs 5 m ≈ 0,64 IL ; fond à 4 m vs sujet à 1 m = 4 IL. Ratio : débouchage −1 IL dans l’axe = 3:1 en convention « côtés » ; +0,32 IL à 4:1, +0,58 IL à 2:1. Hyperfocale 24 mm f/11 c = 0,03 → 1 745 mm. Pixels d’impression : 20 × 30 cm à 300 ppp ≈ 2 362 × 3 543 px ; 6 000 × 4 000 px ≈ 50,8 × 33,9 cm. Calcul NG 36 : f/18 à 2 m, −3 IL → f/6,3, soit ≈ 1,5 IL de moins que f/11. Bits : 8 bits = 256 niveaux, 10 bits = 1 024.

## Non vérifié (à ne pas reprendre comme des faits)

- **Rendu dans le navigateur** des leçons : non regardé (il faut un compte avec accès et le serveur local, qu’une autre session utilise). Seuls le test de contenu et un analyseur Markdown (remark + remark-directive, script hors dépôt) ont été passés : 0 directive inconnue, 37 tableaux ; les « :1 », « :5 »… des ratios (2:1) sont lus comme directives de texte, ce que `LessonBody` gère déjà (c’était le cas avant).
- Photopea : sous-menu Image › Réglages (Teinte/Saturation, Correction sélective, Noir et blanc, Courbes) **non ouvert** (l’ouverture par script a échoué) ; modes de fusion « Lumière linéaire », « Luminosité » non contrôlés dans Photopea ; fonctionnement de « Wavelet Decompose » non étudié ; enregistrement PSD supposé (connu, non revérifié).
- Resolve : présence dans la version gratuite du qualificateur, des fenêtres, du suivi, des courbes « Luminance contre Saturation », de la gestion des couleurs du projet, du mélange de nœud — **de mémoire**. Color Space Transform volontairement non cité (statut gratuit non confirmé).
- Lightroom (angles des roues Color Grading dans le même repère que la roue TSL), Capture One (tableau existant), raccourcis : de mémoire.
- HSS, flashs IGBT (durée qui raccourcit à faible puissance), lampe pilote non proportionnelle, t0,1/t0,5 : connaissances générales, non sourcées.
- WhatsApp recompresse les photos (envoi « document » conseillé) : connu, non sourcé.
- Poids de luminance Rec.709 (≈ 21/72/7 %), plages 16–235 / 64–940, axe I à 123°, cibles à 75 % : normes connues, non relues.
- Abidjan « environ 5° N » : connu, non sourcé. « Kita » (pagne tissé) : connu, non sourcé.
- Monture Bowens « utilisée par de nombreuses marques » : non sourcé.
- Pénombre, perception logarithmique, mélanine/hémoglobine, anatomie de l’œil : explications générales, non sourcées.
- Le droit à l’image en Côte d’Ivoire n’a pas été recherché : la leçon recommande une autorisation écrite et renvoie au droit local.

## Vérifications faites (résultats)

- Après chaque modification de quiz : `npx tsc -b` → code 0 (5 fois).
- Après photo et après retouche : `npx vitest run src/courses/content.test.ts` → 49/49.
- À la fin : `npm test` → **9 fichiers, 135 tests sur 135**.
- Pas de `npm run build` (non demandé ; la session principale déploie depuis ce dossier).

## Reste à faire (pour la session principale ou la personne propriétaire)

1. Reporter ce compte rendu dans `docs/JOURNAL.md` et mettre à jour `REPRISE.md` §6 ligne 9 (« le reste des cours est écrit de mémoire ») : une partie est maintenant sourcée, le reste listé ci-dessus.
2. Relire une leçon de chaque parcours dans le navigateur (tableaux larges sur téléphone, longueur).
3. Le déploiement publiera ces textes : à faire avec accord.
4. Ajuster `minutes` dans `catalog.ts` si l’on veut refléter des leçons deux fois plus longues (non touché : hors périmètre).
