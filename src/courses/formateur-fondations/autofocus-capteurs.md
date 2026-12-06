Quatre organes travaillent sans que vous les voyiez : l’**autofocus**, qui trouve la netteté ; le **capteur**, qui transforme la lumière en signal ; le **processeur**, qui fabrique l’image ; la **stabilisation**, qui lutte contre le bougé. Les comprendre, c’est savoir pourquoi un réglage marche… ou échoue.

## L’autofocus : comment l’appareil trouve la netteté

- **Détection de phase.** Deux images issues de demi-lentilles sont comparées : l’appareil sait **dans quel sens** et **de combien** corriger. Rapide, adaptée au mouvement, un peu moins fiable en très basse lumière.
- **Détection de contraste.** L’appareil cherche le maximum de contraste en balayant. Précise mais lente, sujette au « pompage » (va-et-vient). Aujourd’hui utilisée en complément.
- **Hybride avec détection de sujet.** La phase sur le capteur, plus une analyse par apprentissage automatique qui reconnaît visages, yeux, animaux, véhicules, oiseaux. C’est pourquoi un boîtier récent, même entre les mains d’un débutant, réussit beaucoup plus de portraits nets en suivi de l’œil qu’en mode automatique large mal placé.

Les réglages qui comptent : nombre et couverture des collimateurs (utile pour les sujets excentrés), **sensibilité du suivi**, **détection de l’œil** (gauche, droit, le plus proche), et délai avant d’abandonner une cible.

:::astuce{titre="Le trio qui fonctionne sur le terrain"}
**AF continu + détection de l’œil + bouton arrière (AF-ON).** Le module 4 détaille ce réglage.
:::

:::erreurs
Les cinq pièges de l’autofocus :

- **Faire le point puis recadrer** (*focus and recompose*) à grande ouverture : le plan net se décale. Déplacez plutôt le collimateur.
- **La bague « focus by wire » en vidéo** : elle n’est pas linéaire, les changements de point sont imprécis.
- **L’AF qui s’accroche au fond** derrière un sujet fin ou peu contrasté.
- **Vitres, grillages, vitrines** : l’AF se verrouille sur la surface.
- **Les filtres ND denses** : la lumière ne suffit plus à l’AF. Faites le point **avant** de visser le filtre.
:::

## Le capteur : taille, mosaïque, génération

Le capteur est une grille de **photosites** qui convertissent la lumière en électricité. Trois éléments le définissent : sa **taille**, sa **mosaïque de couleurs**, et sa **génération technologique**.

### Les tailles et leurs facteurs de recadrage

Du plus petit au plus grand : smartphone (1/2,5" à 1") → compact 1" → Micro 4/3 (17,3 × 13 mm) → APS-C (23,6 × 15,7 mm ; 22,3 × 14,8 chez Canon) → plein format (36 × 24 mm) → moyen format (43,8 × 32,9 mm et plus).

Les facteurs de recadrage correspondants, environ **6 / 2,7 / 2 / 1,5–1,6 / 1 / 0,79**, servent à comparer les focales et à prévoir la profondeur de champ.

### La mosaïque de couleurs

Un photosite compte la lumière, pas les couleurs. On place donc devant chacun un filtre coloré, selon une mosaïque :

| Mosaïque | Principe | Conséquence |
|---|---|---|
| **Bayer (RVVB)** | 50 % de verts, 25 % de rouges, 25 % de bleus : la référence universelle | Le **dématriçage** reconstitue trois couleurs par pixel par interpolation : il décide de la finesse, des contours colorés et du bruit |
| **X-Trans** (Fujifilm) | Motif 6 × 6 pseudo-aléatoire | Moins d’artefacts de couleur sur les motifs fins (tissus, plumes) |
| **Foveon** (Sigma) | Trois couches empilées : chaque pixel reçoit les trois couleurs | Détail remarquable ; sensibilité limitée en basse lumière, traitement lourd |

### Les générations de capteurs CMOS

- **FSI** (éclairé par l’avant) : les circuits sont devant le photosite, une partie de la lumière est perdue.
- **BSI** (rétro-éclairé) : le photosite reçoit la lumière en premier. Gain de l’ordre de 0,5 à 1 IL, et une vidéo en basse lumière nettement meilleure.
- **Empilé** (*stacked*) : une couche de mémoire intégrée au capteur rend la lecture très rapide : rafales énormes, *rolling shutter* réduit, 4K à 120 i/s possible.

### *Rolling shutter* et *global shutter*

Les capteurs CMOS ordinaires lisent l’image **ligne par ligne**. Résultat : un panoramique rapide penche les verticales, les pales d’hélice se courbent, un flash non synchronisé produit des bandes. Les capteurs à **obturateur global** lisent tout d’un coup : aucune déformation, synchro flash à toutes les vitesses, au prix aujourd’hui d’un peu de sensibilité et de latitude.

### L’ISO de base et le double gain

Chaque capteur a une ou deux valeurs d’ISO où le rapport signal/bruit est optimal : souvent 100 ou 200 en photo, et deux valeurs en vidéo sur les boîtiers à double gain (par exemple 800 et 2 500). **Descendre sous l’ISO de base ne fait pas gagner en qualité** : cela réduit la marge dans les hautes lumières.

:::astuce{titre="Technique : la densité de pixels"}
À taille de capteur égale, 50 Mpx donnent des photosites environ **deux fois plus petits** que 25 Mpx. Conséquences : plus de détail fin si l’objectif suit, mais moins de lumière par photosite (un peu plus de bruit, une dynamique légèrement inférieure), des fichiers plus lourds, et une exigence accrue sur la vitesse (le bougé se voit davantage). Pour un usage courant (client, mariage, entreprise, réseaux), **24 à 33 Mpx en plein format** sont le point d’équilibre le plus confortable.
:::

## Le processeur d’images

Entre le capteur et votre fichier, le processeur enchaîne : **dématriçage → balance des blancs → courbe de tons** (le « rendu » de la marque) **→ réduction du bruit → accentuation → compression JPEG**. En RAW, la plupart de ces étapes sont différées dans votre logiciel (module 8). En vidéo, il gère aussi la compression, la stabilisation électronique, l’autofocus continu et la chauffe : c’est souvent lui qui limite la durée d’enregistrement en 4K.

Conséquences pratiques : deux boîtiers avec le même capteur mais des processeurs différents ne donnent pas la même image ; les rendus par défaut varient d’une marque à l’autre (certains « cuits » et colorés, d’autres neutres) ; un processeur ancien peut brider le suivi de l’œil ou le 10 bits.

## La stabilisation

| Type | Où elle agit | Gain annoncé | Remarques |
|---|---|---|---|
| **OIS** (optique) | Un groupe de lentilles dans l’objectif | 3 à 5 IL | Fonctionne aussi en visée optique ; liée à l’objectif |
| **IBIS** (capteur) | Le capteur bouge sur 3 à 5 axes | 4 à 8 IL | Marche avec toutes les optiques, même anciennes |
| **EIS** (électronique) | Recadrage et recalcul logiciel | Très efficace en vidéo | Perd 10 à 20 % du champ ; effet « flottant » si trop forte |

:::astuce{titre="Attention"}
Aucune stabilisation ne compense **le mouvement du sujet**. À 1/15 s stabilisé, le fond sera net et le visage flou si la personne parle. La vitesse reste votre premier rempart ; la stabilisation est un confort.
:::

:::retenir
L’autofocus moderne combine détection de phase et reconnaissance de sujet : réglez-le en **continu, œil, bouton arrière**. Un capteur se définit par sa **taille**, sa **mosaïque** et sa **génération** (FSI, BSI, empilé). Le processeur donne à chaque marque son rendu. La stabilisation corrige **votre** bougé, jamais celui du sujet.
:::
