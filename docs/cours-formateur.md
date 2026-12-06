# Cours du formateur — suivi de rédaction et points à valider

Demande du 06/12/2026 : rédiger « parfaitement » le contenu des 4 PDF de formation de Yannick Eliysha
(XTUDIOO), les mettre en forme et les améliorer, fusionner ceux qui se complètent, et les publier dans une
rubrique séparée **« Cours du formateur »**. Les parcours existants restent en ligne sous le nom
**« Ateliers pratiques »** (menu : « Ateliers »).

## Sources (non copiées dans le projet)

Dossier : `/Volumes/XTUDIOO/COURS PHOTO/Cours_Complet_Photographie_Video_Retouche_Montage/`

| PDF | Pages | Utilisé pour |
|---|---|---|
| `Formation_Photographie_Video_Debutant_a_Expert.pdf` | 190 | Colonne vertébrale : 16 modules + annexes A–J |
| `Cours_Complet_Photographie_Video_Retouche_Montage.pdf` | 27 | Fusionné dans les modules correspondants (définitions, « Pratiques 1–11 », fiches mémo, glossaire) |
| `Color retouche.pdf` | 10 | Module 9 bis (couleur Lightroom) |
| `Formation_pratique_Color_Grading_Lightroom_Capture_One.pdf` | 18 | Module 9 bis (couleur, Capture One) |

Texte extrait avec pypdf dans le bloc-notes de la session (non conservé) ; pour réextraire :
`python -c "import pypdf…"` page par page.

## Règles de rédaction appliquées

- Vouvoiement (le site vouvoie ; le PDF « Cours complet » tutoyait).
- Forme : titres, tableaux, encadrés du site (`:::retenir`, `:::erreurs`, `:::astuce`, `:::atelier`,
  `:::exercice`, `:::terrain`, `:::correction`). Les sept encadrés du PDF sont convertis ainsi :
  Astuce → `astuce` ; Attention / Erreur à éviter → `erreurs` ou `astuce{titre="Attention"}` ;
  Technique / Réflexe pro → `astuce{titre=…}` ; Exercice → `exercice` ; À retenir → `retenir`.
- Les auto-évaluations du PDF restent des questions ouvertes ; leurs corrigés (annexe J) sont dans des blocs
  `:::correction` repliés. Chaque module a en plus un quiz à choix multiples (serveur uniquement).
- **Fond** : rien n’est changé en silence. Une erreur **vérifiable** (calcul, valeur physique) est corrigée
  et listée ; une affirmation **douteuse** (chiffre sans source) est retirée ou adoucie et listée. Le
  formateur décide ensuite de garder la version publiée ou de revenir au texte d’origine.

## Avancement

| Cours (id) | Modules | État |
|---|---|---|
| formateur-fondations | 1–7 | **en ligne** (06/12, version 563713b1) |
| formateur-postproduction | 8, 9, 9 bis | **en ligne** (06/12, version 118b935a) |
| formateur-video | 10–13 | **en ligne** (06/12, version b30aa7e3) |
| formateur-expert | 14–16 | **en ligne** (06/12, version b321c2c6) |
| formateur-outils | annexes A–I + Cours complet ch. 18 | **en ligne** (06/12, version 28ce19d0) |

## Points de fond à valider par le formateur

Format : page du PDF — texte d’origine — problème — ce qui est publié — proposition.

1. **p. 19, tableau des capteurs** — « Micro 4/3 : 1 cran de bruit en moins que l’APS-C en basse lumière ».
   Un capteur Micro 4/3 est plus petit qu’un APS-C : à technologie égale, il a un peu **plus** de bruit,
   pas moins. Publié : la mention du bruit est retirée de la ligne. Proposition : « environ ½ à ⅔ IL de bruit
   en plus que l’APS-C » (ordre de grandeur déduit du rapport de surface, à confirmer).
2. **p. 16 et annexe J.0** — question « Quelle vitesse permet à la fois de figer une personne qui marche et
   de garder un flou de mouvement naturel en vidéo à 25 i/s ? », réponse « 1/50 s ». En photo, 1/50 s ne fige
   pas toujours une personne qui marche (1/125 s est plus sûr). Publié : question reformulée pour ne parler
   que de vidéo (« quelle vitesse donne, en vidéo à 25 i/s, un flou de mouvement naturel… »).
3. **Annexe J.2** — le corrigé parle de « neuf familles » d’appareils alors que le module 2.1 en annonce
   « six ». Publié : « neuf familles » partout (le tableau du 2.1 en liste bien neuf).
4. **p. 19, tableau des capteurs** — APS-C « 22,3 × 14,9 mm ». C’est la taille Canon ; les autres marques
   sont à 23,5–23,6 × 15,6–15,7 mm (le PDF le dit lui-même p. 30). Publié corrigé.
5. **p. 29 (2.6)** — « 84 à 95 % de réussite en eye-AF, contre 50-60 % ». Chiffres sans source. Publié : la
   comparaison sans pourcentage.
6. **p. 35 et 3.2** — « la profondeur de champ double à chaque cran fermé » et « f/2.8 a une bande nette
   environ 4 fois plus courte que f/5.6 ». La PdC est à peu près proportionnelle au nombre f : un cran
   (×1,4) l’augmente d’environ 1,4, deux crans la doublent. Publié : « augmente à chaque cran » et
   « environ deux fois plus courte ».
7. **p. 39 (2.14)** — « jamais de suppression pendant le tournage (vous effacez des fichiers voisins si la
   carte est fragmentée) ». La raison donnée n’est pas exacte. Publié : la règle sans cette raison.
8. **p. 51 (3.6)** — ETTR : « la moitié des niveaux d’un fichier 8 bits est consacrée aux hautes lumières ».
   C’est vrai d’un **RAW linéaire**, pas d’un fichier 8 bits (gamma). Publié : explication par le RAW linéaire.
9. **p. 50 (3.5) et J.3** — « l’appareil rend gris ce qui est blanc, et blanc ce qui est noir » ; « sujet noir
   sur fond clair : l’appareil surexpose » ; corrigé J.3 « trop claire… il sous-expose » (contradictoire).
   Un noir est rendu **gris** (plus clair), pas blanc ; un petit sujet noir sur grand fond clair donne une image
   **trop sombre**. Publié : « rend gris ce qui est blanc, et gris ce qui est noir » ; distinction sujet noir
   qui remplit le cadre (surexposition, −1 à −2 IL) / petit sujet noir sur grand fond clair (sous-exposition) ;
   corrigé : « trop sombre, +1 IL ou spot sur le sujet ».
10. **p. 52 (3.7)** — ND 0.9 « Vidéo : 1/50 s à f/2.8 en plein soleil ». 3 IL ne suffisent pas (le PDF dit
    lui-même « environ 7 IL de trop »). Publié : « vidéo en extérieur (souvent insuffisant seul en plein soleil) ».
11. **p. 58 (4.3)** — exemples chiffrés de PdC (50 mm, 3 m) : f/2.8 ≈ 0,45 m, f/8 ≈ 1,30 m, f/16 ≈ 2,60 m,
    0,5 m ≈ 1 cm. Recalculés avec le cercle de 0,029 mm que le PDF utilise : ≈ 0,6 m, ≈ 1,7 m, ≈ 4,8 m,
    ≈ 1,5 cm. Publié : valeurs recalculées (déduit, calcul fait le 06/12). Les valeurs 35/85 mm et le tableau
    d’hyperfocale du PDF sont justes.
12. **p. 65 (5.4)** — « 3:2 (réflex) » : faute de frappe corrigée (reflex).
13. **p. 70 (6.3)** — prix des chartes et sondes en euros : gardés comme ordres de grandeur, non vérifiés.
14. **p. 78 (7)** — objectifs du module : « six genres… et nuit », alors que le module traite aussi le sport.
    Publié : portrait, rue, paysage et nuit, produit, événement, sport. « Les 8 règles du portrait » n’en
    contient que 7 : publié « sept règles ».
15. **p. 78 (7.1)** — schémas d’éclairage : « Papillon : peaux jeunes, univers féminin » ; « Rembrandt :
    hommes ». Publié sans genre : « beauté, cosmétique, mode » ; « visages de caractère, artistes ».
16. **p. 84 (7.3)** — traînées d’étoiles « pose unique de 20 à 60 minutes (avec ND pour éviter
    l’écrasement) » : le ND la nuit paraît inutile. Publié sans la mention du ND. Ajout : la règle des 500
    est une approximation (raccourcir avec un capteur très défini).
17. **p. 87 (7.6)** — « ne baissez pas l’AF d’un côté pour cadrer plus large » : phrase incompréhensible,
    retirée.
18. **Ajouts de forme** (pas de nouveau chiffre) : encadré « Une harmonie se prépare avant la prise de vue »
    (module 6) ; phrase « les noms exacts des modes AF varient selon les modèles » (module 4).

### Partie 2 (modules 8, 9, 9 bis)

19. **p. 91 (8.3)** — catalogue : « sauvegardes automatiques (toutes les heures, 7 versions conservées) ».
    Lightroom Classic ne propose pas de sauvegarde horaire du catalogue (au plus à chaque fermeture) ; les
    réglages varient selon le logiciel. Publié : « activez les sauvegardes automatiques du logiciel, en gardant
    plusieurs versions ».
20. **Annexe J.8** — « ±2 à 5 IL… avec une meilleure tolérance dans les hautes lumières ». C’est l’inverse :
    un RAW récupère mieux les ombres que les hautes lumières écrêtées (le PDF le dit lui-même en 8.1). Publié :
    « on récupère plus facilement des ombres que des hautes lumières écrêtées ».
21. **p. 93 (exercice 8.3)** — simulation de panne : précision ajoutée « sur un catalogue de test, jamais sur un
    vrai travail client ».
22. **p. 96 (9.3)** — « 80 % de la qualité perçue… tient aux retouches locales » : chiffre sans source. Publié :
    « une grande part ».
23. **p. 96 (9.3)** — la méthode peau est appelée « fréquence séparée simplifiée », mais elle n’utilise pas de
    séparation de fréquences. Publié : « méthode professionnelle » en 5 temps, avec un renvoi vers l’atelier
    « Retouche » du site pour la vraie séparation de fréquences.
24. **p. 95 (9.2)** — tableau : le recadrage est en dernière étape alors que le flux en 7 étapes du Cours complet
    le place en 2ᵉ. Publié : les deux, avec une phrase qui explique que les deux habitudes se défendent.
25. **Color Grading LR/C1, p. 3** — « Il évite 80 % des grades boueux » : chiffre sans source, retiré.
26. **Color Grading LR/C1, p. 6** — « Balance : valeur négative = l’influence des ombres va davantage vers les
    médiums ». Formulation confuse. Publié : « vers le négatif, les ombres colorées s’étendent davantage ;
    vers le positif, ce sont les hautes lumières ».
27. **Color Grading LR/C1, recette 6** — « portrait féminin » : publié « portrait doux » (même logique que le
    point 15).
28. **Fusion des sources couleur** : les recettes Clean Luxe, Teal & Orange et Violet Royal du Cours complet
    (ch. 15) sont identiques aux recettes 1, 3 et 4 du PDF Color Grading : une seule version publiée (la plus
    complète). Les trois rendus du PDF « Color retouche » (Naturel, Champagne, Teal & Bronze) sont gardés à part.
    Les « Paramètres de démonstration » (5 400 K, etc.) sont présentés comme une base d’apprentissage, comme
    dans le PDF.
29. **Ajouts de forme** (sans nouveau chiffre) : encadré « Ce que montre l’écran arrière » (aperçu JPEG intégré,
    module 8) ; conseil « boîtier à double carte » ; phrase « les réseaux sociaux recompressent… vérifiez les
    recommandations actuelles » ; dans l’encadré « Retouche autorisée ou falsification ? », la phrase sur la
    publicité (« le modèle doit rester reconnaissable et d’accord ») ; variantes et calques dans Capture One.

### Partie 3 (modules 10 à 13)

30. **p. 100 (10.2)** — échelle des plans : « Plan moyen : personnage à mi-cuisse », comme le plan américain.
    Le plan moyen cadre habituellement le personnage **en pied**. Publié : « le personnage en pied ».
31. **p. 102 (10.4)** — « L-cut (le son du plan suivant commence avant l’image) et J-cut (le son du plan
    précédent se prolonge) » : définitions inversées (le corrigé J.10 donne les bonnes). Publié : L-cut = le son
    du plan précédent continue ; J-cut = le son du plan suivant arrive avant son image.
32. **p. 105 (10.8)** et **p. 113 (11.8)** — marges de tournage : « 10 secondes de plus » dans un atelier,
    « 3 secondes » dans l’autre. Publié : « quelques secondes (3 à 10 s) » dans l’atelier 10.8, « 3 s » en 11.8.
33. **p. 101 (10.2)** — angles : « Plongée : s’écraser » et « caméra au sol : monstruosité, bestialité »
    reformulés (« vulnérabilité », « étrangeté »).
34. **p. 108 (11.1)** — renvois internes faux (« voir 11.7 » pour les cadences = 11.2 ; « voir 11.5 » pour le profil
    = 11.4). Publié : renvois vers les bonnes leçons.
35. **p. 112 (11.7)** — « un ralenti de 2 secondes à l’écran consomme 10 secondes de tournage à 120 i/s ». Faux :
    2 s à l’écran (50 images) correspondent à environ 0,4 s d’action réelle. Publié : « 10 secondes d’action
    tournées à 120 i/s donnent 48 secondes de ralenti à 25 i/s » (calcul : 10 × 120 ÷ 25 = 48).
36. **p. 112 (11.7)** — « vitesse d’obturation au moins 1/2 × nouvelle cadence » : formulation corrigée en
    « au moins 1 / (2 × nouvelle cadence), par exemple 1/200 s à 100 i/s ».
37. **p. 109 (11.3)** — « le micro intégré refuse ce qui est à plus de 50 cm » : chiffre sans source, adouci en
    « entend mal ce qui est loin ».
38. **p. 115 (exercice 11.3)** — « un professionnel réussit 9 panos sur 10 ; au début vous en réussirez 3 » :
    chiffres sans source, retirés.
39. **p. 109 (11.4)** — ajout : « une peau très foncée peut se placer plus bas, l’important est qu’elle garde du
    détail » (les repères IRE du PDF ne parlent que de peaux claires et mates).
40. **p. 116 (12.1)** — « le son est traité comme un signal de survie » et « 90 % du message passe par les mots » :
    affirmation et chiffre sans source, adoucis.
41. **p. 117 (12.2)** — « mélanger les fréquences d’échantillonnage = désynchronisation classique après quelques
    minutes » : le logiciel convertit en général ; publié « oblige à convertir, et un fichier mal interprété peut
    se décaler peu à peu ».
42. **p. 117 (12.3) et J.12** — effet de proximité : « un cravate à 5 cm donne une voix chaude, à 25 cm mince » et
    « cravate à 15-20 cm ». L’effet de proximité concerne surtout les micros **directionnels** ; la plupart des
    cravates sont omnidirectionnels. Publié : explication avec un micro directionnel, sans les distances.
    « Micro canon à 10° d’écart perd énormément » adouci en « mal orienté perd vite ».
43. **p. 118 (12.4)** — « chaque doublement de distance divise le son direct par 4 » : vrai en intensité, publié
    en décibels (« environ 6 dB »), plus utile sur un enregistreur.
44. **p. 119 (12.4)** — « utilisez un anti-pops ou un ruban adhésif médical pour fixer le câble » : l’anti-pop ne
    sert pas à cela ; publié « adhésif médical ou petite boucle ». « Test de rustlement » → « test de frottement ».
45. **p. 121 (12.7)** — « un mixage à −8 LUFS sera écrasé par la plateforme » : précisé (« baissé par la
    plateforme, et paraîtra écrasé ») ; ajout « les cibles des plateformes évoluent : vérifiez-les ».
46. **p. 124 (13.2)** — « Parapluie argent et doré : plus directionnels et colorés » : l’argent ne colore pas.
    Publié : « blanc = doux ; argent = plus contrasté ; doré = réchauffe ». « Le meilleur modificateur coûte
    10 € » → « ne coûte presque rien ».
47. **Ajouts de forme** : « Structure d’une vidéo courte » en 4 temps (le Cours complet n’en donnait qu’un schéma
    image, illisible dans le texte extrait : **contenu déduit**, à vérifier) ; tableau « deux règles des 180° »
    (Cours complet) ; conseil « second téléphone près de la personne » (Cours complet) ; nom complet de
    Koulechov ; dans l’exercice Koulechov, garder « une arme ».

### Partie 4 (modules 14 à 16)

48. **p. 131 (14.1)** — Final Cut Pro « Monodiscipliné Apple » : publié « Utilisateurs Mac ».
49. **p. 134 (14.3)** — « Coupe franche : 90 % des cas » → « la grande majorité des cas ». **p. 136 (14.5)** — « l’immense
    majorité des vues se fait sans le son » → « beaucoup de vidéos sont regardées sans le son » (chiffre sans source).
50. **p. 137 (14.7)** — tableau d’export : débits gardés, présentés comme ordres de grandeur, avec « vérifiez les
    recommandations actuelles des plateformes ». Ajout de la ligne WhatsApp (Cours complet ch. 16).
51. **p. 135 (14.4)** — ligne des peaux : ajout « quelle que soit la couleur de la peau (c’est la teinte qui compte) ».
52. **p. 140–143 (15)** — chiffres sans source adoucis : « 80 % de la qualité d’un motion design » (courbes),
    « 90 % des vidéos corporate », « la solution à 90 % des mauvais keyings », « le tournage détermine 80 % du résultat ».
53. **p. 141 (15.4)** — alpha : « les fichiers prémultipliés s’additionnent correctement, les non prémultipliés se
    multiplient » : explication inexacte. Publié : alpha prémultiplié ou droit, à faire interpréter correctement
    par le logiciel sous peine de franges.
54. **p. 140 (15.1)** — « polices à grande hauteur d’x et contrepoids » : terme obscur, reformulé (« sans empattement,
    robustes et ouvertes »).
55. **p. 142 (15.6)** — renvoi « falsification (module 7) » : c’est le module 9. Corrigé.
56. **p. 145 (16.1)** — « 10 000 FR/h (ou votre tarif) d’après-midi supplémentaires » : phrase cassée. Publié :
    « chaque heure est facturée 10 000 F CFA (ou votre tarif) ». « FR » écrit « F CFA » partout (à confirmer).
    « Projet + médias conservés 2 au minimum » → « 2 ans au minimum ». « Évitent 90 % des conflits » → « la plupart ».
57. **p. 148 (16.5)** — « Préproduction (70 % du succès) » → « l’essentiel du succès ». « En dessous, une seconde personne
    est souvent indispensable au son » → « seul, faites-vous aider au moins pour le son ».
58. **p. 147 (16.3)** — loi ivoirienne n° 2016-555 du 26 juillet 2016 : citée telle quelle (**non vérifiée** par moi).
    Provision « 20 à 40 % du chiffre d’affaires » : gardée avec « à vérifier selon votre situation ». « RGPD » remplacé
    par « la loi de votre pays sur la protection des données ».
59. **Fusion Cours complet ch. 16–17** : définition du montage, 10 étapes, B-roll, exports Reels/YouTube/WhatsApp,
    « Pratique 11 », ce que remarque un client, tableau du brief, exemple de première offre, conseils portfolio, éthique.

### Boîte à outils (annexes A à I)

60. **Annexe A.3 (glossaire son)** — « Rustlement / fronfrous » : mots qui n’existent pas. Publié « Frottements de
    vêtements ». « Blump / bump » → « Bruitage d’impact ». « Phantom » → « Fantôme (+48 V) ».
61. **Annexe A (glossaire)** — définition « Diaphragme / ouverture » : gardée. « Histogramme de 0 à 255 » précisé
    « en 8 bits ». « Zone System en 10 zones » → « de la zone 0 au blanc pur » (Adams en compte 11, de 0 à X).
    « Exclusivité : interdiction faite à l’auteur de vendre à un concurrent » élargi à « à d’autres ». Glossaire du Cours
    complet (14 mots) ajouté en tête. J-cut / L-cut : définition précisée (cohérente avec le point sur l’inversion).
62. **Annexe B.1** — colonne « lumière relative » fausse (f/2–2.8 donné « ×1/2 à ×1/3 », f/5.6–8 « ×1/8 à ×1/16 »…).
    Recalculée par rapport à f/1.4, un cran = ÷2 : f/2 ½, f/2.8 ¼, f/4 ⅛, f/5.6 1/16, f/8 1/32, f/11 1/64, f/16 1/128,
    f/22 1/256. « Début de diffraction sur APS-C à f/11–16 » → « à f/16, surtout sur les petits capteurs ».
63. **Annexe B.2** — « Cascade, architecture, nu » : coquille pour « nuit ». Corrigé.
64. **Annexe B.4 (règle des 500)** — valeurs justes ; ajout : « règle ancienne et généreuse, prenez plutôt la moitié
    sur les capteurs très définis » (pratique courante, à valider).
65. **Annexe B.7** — « Cinéma 2048 × 1080 (DCP) XYZ / DCI-P3 » précisé : conteneur 2K, 1998 × 1080 en 1.85,
    2048 × 858 en 2.39 (norme DCI). Ajouts : B.2 règle « 1 ÷ focale » à main levée ; B.5 ralenti ×2 pour 50 i/s.
66. **Annexe H.1** — « Hautes lumières écrasées → Diminuer la vitesse » : **faux** (diminuer la vitesse ajoute de la
    lumière). Publié « raccourcir le temps de pose (vitesse plus rapide), fermer d’un cran ou baisser les ISO ».
67. **Annexe H.1** — causes inversées : « images trop claires : mesure trompée par un fond lumineux » (un fond
    lumineux donne au contraire des images **sombres**) et « trop sombres : sujet sombre » (idem, inverse). Publié :
    trop sombres ← scène très claire ; trop claires ← sujet ou fond sombre. « Logiciel du fabricant » → « logiciel de
    récupération ». « Saccades en rafale » → « Rafale qui ralentit », ajout CFexpress.
68. **Annexe H.2** — « Décalage son/image progressif : tout convertir en 48 kHz » adouci : cause principale = dérive
    des horloges ; enregistrer en 48 kHz, resynchroniser par segments ou timecode commun (cohérent avec le point 41).
69. **Annexe G.2** — « bague linéaire (focus by wire = imprécis) ; souffle (parfocal) » : confus (le souffle n’est pas
    le parfocal). Publié : bague précise et régulière (le *focus by wire* est moins prévisible), faible
    « respiration », AF silencieux.
70. **Annexe D** — modèles repris (autorisation, devis, feuille de service, suivi de commande). Ligne des totaux du
    devis cassée (« Total HT — Prix HT — Montant ») remise en ordre HT / TVA / TTC. **Ajouts** : D.5 mentions d’une
    facture (reprises du module 16) et D.6 liste des clauses à prévoir dans un contrat (module 16 + portfolio,
    annulation, conservation, désaccord). Pas de contrat type : le PDF n’en contient pas. En conséquence, les leçons
    `droits-gestion` et `pratique-metier` (partie 4) et le résumé de la leçon « Modèles » ont été corrigés : ils
    annonçaient des modèles de contrat et de facture qui n’existent pas.
71. **Annexe C** — checklists reprises à l’identique (sauf « rustlement » → frottements ; « nommer » → « appeler par
    leur nom »). C.3 : « test à f/16 sur mur uniforme » → « mur uni ou ciel ». Mises en cases à cocher.
72. **Annexe E + F** — la feuille de suivi utilise les titres des exercices **publiés** (quelques titres de l’annexe E
    différaient légèrement : « Fiche technique renversée », « Koulechov inversé », « Panos propres »…). Les 64
    exercices de E existent bien dans les leçons. Journal de progression E.4 repris.
73. **Annexe I.1** — Final Cut Pro marqué « (Mac) » ; « Fairlight » situé dans DaVinci Resolve ; X-Rite → Calibrite
    (nom actuel de la marque, ex-X-Rite) ; ajout « vérifiez versions et prix ». **I.3** : « Couleur lumière » et
    « La Pratique de l’exposition » retirés (titres que je n’ai pas pu identifier : à préciser) ; Adams : ajout de
    *The Print* (troisième tome de la trilogie). **Films** : « Les Bérets verts » **retiré** (film de 1968 peu cité
    pour sa lumière ; je soupçonne une confusion — à remettre si c’est voulu) ; « Amélie Poulain » → titre complet ;
    réalisateurs ajoutés.
74. **Cours complet ch. 18** — fiche mémo photo et vidéo, projet final, phrase finale : repris. Ajouts dans la fiche
    photo (paysage net, produit sans reflet, ordre de réglage) et vidéo (ND en plein soleil, son propre) ; fiche
    couleur et fiche peau reprises du PDF « Color retouche » (p. 7 et 10).
