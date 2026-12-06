Votre appareil mesure la lumière, mais il ne sait pas ce que vous photographiez. Cette leçon vous apprend à comprendre ce que fait le posemètre, à le corriger quand il se trompe, à lire l’histogramme, et à retirer de la lumière avec des filtres quand il y en a trop.

## Les modes de prise de vue

| Mode | Nom | Quand l’utiliser |
|---|---|---|
| Auto | Automatique | Pour commencer, ou capturer très vite ; il limite votre contrôle |
| P | Programme | L’appareil choisit ouverture et vitesse ; vous pouvez modifier certains paramètres |
| A / Av | Priorité à l’ouverture | Portrait, profondeur de champ, groupe, lumière stable |
| S / Tv | Priorité à la vitesse | Sport, danse, mouvement, filé créatif |
| M | Manuel | Lumière stable, studio, vidéo, événement maîtrisé |

## Le posemètre et le « gris à 18 % »

Le posemètre ne mesure pas une quantité de lumière absolue. Il calcule les réglages pour que la zone mesurée devienne un **gris moyen** (environ 18 % de réflectance). Toute la difficulté vient de là : une scène n’est pas un gris moyen.

| Mode de mesure | Comment il calcule | Quand l’utiliser | Piège |
|---|---|---|---|
| Matricielle / évaluative | Analyse de nombreuses zones | Usage général, lumière changeante | Trompée par un sujet très blanc ou très noir |
| Pondérée centrale | Moyenne qui privilégie le centre | Sujet centré, portrait classique | Mariages et spectacles très contrastés |
| Spot (2 à 5 % du cadre) | Une petite zone | Sujets critiques : visage, neige, noir, scène | Il faut viser la bonne zone |
| Spot sur collimateur | Spot lié au point d’AF | Portrait, sport | Savoir où l’appareil mesure |

### Les pièges universels

- **Neige, sable clair, mur blanc** : l’appareil veut les rendre gris, il **sous-expose**. Corrigez de **+1 à +2 IL**.
- **Sujet noir qui remplit le cadre** (costume, chat noir, mur sombre) : l’appareil veut le rendre gris, il **surexpose**. Corrigez de **−1 à −2 IL**. Attention : si ce sujet noir est petit sur un **grand fond clair**, c’est le fond qui domine la mesure, et l’image sort au contraire trop sombre.
- **Contre-jour** : le fond lumineux domine la mesure, le sujet devient une silhouette. Solutions : mesurer en spot sur le visage ; exposer pour le visage et laisser le fond « brûler » ; éclairer le sujet (flash de débouchage, réflecteur) ; ou déplacer le sujet.
- **Changer de cadrage change la mesure** : passer d’un plan large avec du ciel à un gros plan sur le visage modifie tout. La mesure spot ou le mode manuel stabilisent ce comportement.

:::astuce{titre="La règle à retenir"}
**L’appareil rend gris ce qui est blanc, et gris ce qui est noir.** Une neige qui sort grise et un costume noir qui sort gris ont la même cause : le posemètre a visé le gris moyen.
:::

## Lire l’histogramme

L’histogramme montre la répartition des niveaux de luminosité, du noir (0) à gauche au blanc (255 en 8 bits) à droite.

- **Les extrémités.** Un amas collé à droite = **hautes lumières écrêtées**, irrécupérables. Un amas collé à gauche = **ombres bouchées**, partiellement récupérables.
- **L’étendue.** Un histogramme qui n’occupe que la moitié gauche révèle une sous-exposition globale : vous perdez des niveaux et du rapport signal/bruit.
- **La forme n’a aucune importance en soi.** Une scène de nuit est légitimement à gauche, une scène enneigée à droite. Il n’y a pas de « bel » histogramme : seulement un histogramme **adapté à l’intention**.

### Exposer à droite (ETTR)

La technique de référence en RAW : **exposer le plus à droite possible sans écrêter les hautes lumières**, puis ramener le niveau au développement. Pourquoi ? Un RAW enregistre la lumière de façon linéaire : le diaph le plus clair occupe à lui seul la moitié des niveaux disponibles, le suivant un quart, et ainsi de suite. En exposant à droite, vous décrivez les tons moyens et sombres avec beaucoup plus de niveaux : **moins de bruit après correction**.

Ne l’appliquez pas quand les hautes lumières menacent d’écrêter (ciel, blancs texturés), ni quand vous voulez volontairement un rendu sombre.

### La correction d’exposition

En mode semi-automatique, la **correction d’exposition** (± EV) décale la consigne du posemètre, généralement sur ±3 IL, par tiers d’IL. Placez-la sur une molette pour l’utiliser d’un coup d’œil en reportage.

### Les outils d’exposition vidéo

| Outil | Ce qu’il montre | Réglage utile |
|---|---|---|
| **Waveform** | La luminance de chaque colonne de l’image, en IRE (0 à 100) | Peaux claires 60-70 IRE ; peaux mates 45-55 IRE ; jamais collé à 0 ou 100 |
| **Zébras** | Des hachures sur les zones au-dessus d’un seuil | 95 % pour les hautes lumières, 70 % pour les peaux |
| **Fausses couleurs** | Un code couleur par plage de luminance | Très visuel en multicaméra |
| **Vectorscope** | La teinte et la saturation | Contrôle des peaux et des couleurs hors gamme |

Les modules 11 et 13 détaillent leur usage.

:::erreurs
- **Se fier à l’écran arrière au soleil** : il est souvent réglé très lumineux, l’image paraît exposée alors qu’elle est sombre. Regardez l’histogramme ou le waveform.
- **Juger l’histogramme comme un objectif** : il décrit un fichier, pas une intention.
- **Laisser l’ISO automatique sur trépied** : il monte les ISO inutilement alors que la vitesse pourrait descendre.
:::

## Les filtres qui changent l’exposition

| Filtre | Effet | Perte de lumière | Usage |
|---|---|---|---|
| UV / neutre | Aucun effet optique notable | 0 IL | Protection de la lentille |
| ND 0.3 (ND2) | Atténuation uniforme | 1 IL | Vidéo en extérieur, appoint |
| ND 0.6 (ND4) | Atténuation | 2 IL | Portrait au flash en plein jour |
| ND 0.9 (ND8) | Atténuation | 3 IL | Vidéo en extérieur (souvent insuffisant seul en plein soleil) |
| ND 1.2 (ND16) | Atténuation | 4 IL | Expositions longues en journée |
| ND 1.8 (ND64) | Atténuation | 6 IL | Eau filée en journée ; vidéo en plein soleil |
| ND 3.0 (ND1000) | Atténuation | 10 IL | Pose de 30 s en plein jour |
| ND variable | Réglable (2-5 IL ou 5-9 IL selon les modèles) | Variable | Vidéo : indispensable au tournage |
| Polarisant (CPL) | Supprime les reflets, assombrit le ciel bleu | 1 à 1,5 IL | Paysage, vitrines, eau |
| ND dégradé (GND) | Assombrit une partie du cadre | 1 à 4 IL sur la zone | Ciel trop lumineux, lever et coucher de soleil |

:::astuce{titre="La règle de la vidéo en extérieur"}
Pour garder le rendu « cinéma » (flou de mouvement naturel, faible profondeur de champ), on veut **1/50 s à f/2.8** en plein jour. C’est impossible sans filtre : il y a de l’ordre de **6 à 7 IL de trop**. D’où le **ND 1.8** ou un **ND variable** réglé finement. Un ND variable de qualité (avec butée, pour éviter la croix sombre aux réglages extrêmes) est le premier accessoire à acheter pour tourner dehors.
:::

:::retenir
Le posemètre vise un **gris à 18 %** : corrigez dès que la scène est très claire (+) ou très sombre (−). L’**histogramme** est votre juge, l’écran arrière votre menteur. En RAW, exposez **à droite** sans écrêter. Quand il y a trop de lumière, un **filtre ND** vous rend le choix de l’ouverture et de la vitesse.
:::
