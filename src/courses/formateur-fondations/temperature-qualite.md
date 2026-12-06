**Objectifs du module 6.** Mesurer et corriger la température de couleur ; comprendre la gestion de la couleur de bout en bout (capteur → logiciel → diffusion) ; fabriquer une lumière (naturelle, continue, flash, mixte) ; comprendre les espaces colorimétriques et la profondeur de bits ; maîtriser la psychologie et la grammaire des couleurs.

## La température de couleur, en kelvins

La couleur d’une source s’exprime en **kelvins (K)**. Repères de terrain :

| Source | Valeur indicative | Effet sur l’image |
|---|---|---|
| Bougie, feu de bois | 1 500 – 1 900 K | Orange profond |
| Ampoule à incandescence | 2 700 – 3 000 K | Chaud, jaune |
| Halogène | 3 000 – 3 200 K | Chaud |
| LED blanc chaud | 2 700 – 3 200 K | Variable selon l’IRC |
| Lever et coucher du soleil (heure dorée) | 2 000 – 3 500 K | Or, contrastes doux |
| Soleil franc, milieu de journée | 5 200 – 5 600 K | Neutre |
| Flash | environ 5 500 K | Neutre |
| Ciel couvert | 6 000 – 7 000 K | Froid, diffus |
| Ombre d’un bâtiment | 7 000 – 9 000 K | Bleuté |
| Ciel bleu en fin de jour | 8 000 – 10 000 K | Bleu profond |

:::astuce{titre="Attention : la confusion à éviter"}
Plus la température d’une source est **élevée**, plus sa lumière est **bleue** (contre-intuitif, mais c’est la convention physique). Dans l’appareil, le réglage agit **en sens inverse** : si vous réglez 2 700 K, l’appareil compense une lumière orange en **ajoutant du bleu**.

Retenez : **réglez la valeur de la source pour obtenir du neutre**, ou décalez-la volontairement pour créer une ambiance. Exemple : régler 3 200 K sous un soleil à 5 500 K donne une image **bleue**.
:::

## Quatre façons de régler la balance des blancs

- **Automatique (AWB)** : souvent excellente, mais elle **change d’une image à l’autre** dans une rafale ou une séquence. Une incohérence impossible à corriger proprement : à éviter en série (mariage, catalogue, vidéo multicaméra).
- **Préréglages** (lumière du jour, ombre, nuageux, tungstène, flash) : utiles et constants. À connaître : « ombre » ≈ 7 000 K, « tungstène » ≈ 3 200 K.
- **Kelvin manuel** : le plus professionnel. Vous fixez la valeur selon la source dominante, ou selon l’intention.
- **Balance personnalisée**, mesurée sur une charte grise ou une carte blanche : indispensable en studio, en produit et en vidéo multicaméra. À refaire à chaque changement de lumière.

**La teinte** (*Tint*). Après la température, un second curseur va du **vert au magenta**. Il corrige les tubes fluorescents (souvent verdâtres) et les LED bon marché. Une peau qui tire vers le vert est le défaut le plus courant des intérieurs : corrigez de **5 à 15 points vers le magenta**.

| Vous voulez… | Action de départ |
|---|---|
| Une image naturelle | Ajustez jusqu’à ce que la peau et les blancs paraissent crédibles |
| Une image plus chaude | Montez un peu la température, ou choisissez Nuageux / Ombre |
| Une image plus froide | Baissez un peu la température, ou utilisez une lumière bleue avec intention |
| Enlever du vert | Poussez la teinte vers le magenta |
| Enlever du magenta | Poussez la teinte vers le vert |

::widget{id="balance-blancs"}

:::astuce{titre="Réflexe pro : le blanc de référence"}
En début de séance, photographiez une **feuille blanche** ou une **charte grise** sous la lumière de la scène. Au développement, un clic de pipette dessus neutralise la dominante de toute la série. En vidéo, **filmez 5 secondes de charte** : le monteur et l’étalonneur retrouvent l’équilibre exact, et peuvent raccorder plusieurs caméras.
:::

:::astuce{titre="Le style ne vient pas que de la température"}
Ne cherchez pas à créer un style seulement avec la balance des blancs. Le style vient aussi du décor, des vêtements, de la lumière, du contraste et de la retouche. Commencez toujours par savoir à quoi ressemble une balance **neutre**.
:::

## La qualité invisible des sources : IRC et TLCI

Deux sources à 5 500 K peuvent rendre les couleurs très différemment.

- **IRC** (ou CRI, indice de rendu des couleurs, de 0 à 100) : la capacité d’une source à restituer les couleurs par rapport à une source de référence. **Plus de 95** : l’exigence pour tout travail sur les peaux et les produits.
- **TLCI** : un indice conçu pour la télévision, mieux adapté à la vidéo. Visez **plus de 90**.

:::erreurs
**Le piège des LED bas de gamme** : un IRC annoncé de 85-90, mais un pic dans le vert ou le bleu qui donne des peaux grisâtres ou verdâtres, impossibles à corriger sans casser le reste. Le « rendu cinéma » vient beaucoup de la **qualité spectrale** de la lumière, pas seulement de sa quantité.
:::

## Espaces colorimétriques et profondeur de bits

| Espace | Étendue des couleurs | Usage principal |
|---|---|---|
| sRVB (sRGB) | Réduite | Web, réseaux sociaux, écrans non calibrés, export client standard |
| Adobe RVB | Plus large (surtout verts et cyans) | Impression professionnelle, retouche, archivage |
| ProPhoto RVB | Très large | Travail interne de Lightroom et Photoshop (en 16 bits) |
| Display P3 | Large | Écrans Apple, smartphones récents, HDR grand public |
| Rec.709 | Standard HD | Vidéo Full HD, diffusion TV et web classique |
| Rec.2020 | Très large | Vidéo UHD et HDR |
| DCI-P3 | Large | Cinéma numérique, masters HDR |

Conséquence visible : une image en Adobe RVB mal exportée vers le web paraît **désaturée**. Pour le web, exportez en sRVB.

**Profondeur de bits** : 8 bits = **256 niveaux** par canal (16,7 millions de couleurs) ; 10 bits = **1 024 niveaux** (1,07 milliard) ; 12 à 16 bits pour le RAW photo. Une vidéo 8 bits **casse vite** à l’étalonnage (bandes, postérisation dans les ciels) ; une vidéo 10 bits tolère des corrections fortes. C’est pourquoi les vidéastes professionnels privilégient les boîtiers 10 bits.

:::astuce{titre="Technique : le sous-échantillonnage de la couleur"}
En vidéo, la couleur peut être enregistrée avec moins de résolution que la luminance.

- **4:4:4** : couleur en pleine résolution (production, incrustation sur fond vert).
- **4:2:2** : couleur divisée par deux horizontalement (standard professionnel, très bon compromis).
- **4:2:0** : couleur au quart (appareils grand public, drones, la plupart des hybrides en interne). Les contours colorés et les incrustations deviennent difficiles. Solutions : enregistrer en 4:2:2 via la sortie HDMI vers un enregistreur externe, ou adapter le projet (éviter les liserés fins et les logos fins sur fond saturé).
:::

### Corriger sans référence, c’est peindre les yeux bandés

Trois équipements, par ordre de priorité :

1. **Une charte grise ou blanche** (quelques dizaines d’euros au plus) : indispensable, immédiate.
2. **Une charte couleur** format passeport (de l’ordre de 100 à 300 €) : un profil par boîtier et par source.
3. **Une sonde de calibration d’écran** (de l’ordre de 150 à 300 €) : à repasser tous les 2 à 3 mois, indispensable dès qu’on livre un client.

Avec les trois, vous obtenez la **reproductibilité** : la même couleur sur toute votre chaîne, et chez le client.

:::retenir
Une source **chaude** a des kelvins **bas**, une source **froide** des kelvins **élevés** ; l’appareil compense en sens inverse. Fixez la balance en **kelvins** ou sur une **charte** dès que vous travaillez en série. Exigez un **IRC supérieur à 95** pour les peaux. Travaillez en 10 bits quand vous devez étalonner, et exportez en **sRVB** pour le web.
:::
