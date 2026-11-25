Une caméra vidéo enregistre des dizaines d’images par seconde, puis les compresse pour qu’elles tiennent sur une carte. Chaque réglage — résolution, cadence, codec, débit, profondeur de couleur — a des conséquences sur la qualité, la latitude en étalonnage, le poids des fichiers et la fluidité du montage sur votre ordinateur. Cette leçon vous apprend à choisir ces réglages en ingénieur, pas au hasard.

## La résolution

| Nom | Pixels | Usage |
|---|---|---|
| **HD (Full HD)** | 1920 × 1080 | web, télévision HD, montage léger |
| **UHD (souvent appelé « 4K »)** | 3840 × 2160 | web, télévision 4K, recadrage en montage HD |
| **DCI 4K** | 4096 × 2160 | cinéma numérique |
| **Vertical HD** | 1080 × 1920 | réseaux sociaux (9:16) |

Filmer en UHD pour livrer en HD permet de **recadrer** (un plan large devient un plan plus serré) et de **stabiliser** sans perdre en définition. En contrepartie : fichiers plus lourds, montage plus exigeant pour l’ordinateur, échauffement plus rapide de certains boîtiers.

## La cadence (images par seconde)

- **24 i/s** (en réalité souvent 23,976) : la cadence du cinéma.
- **25 i/s** : la norme des pays à secteur 50 Hz (Côte d’Ivoire, Europe) pour la télévision ; idéale pour éviter le scintillement des éclairages (parcours Photo, leçon « Lumière continue et règle des 180° »).
- **30 i/s** (29,97) : norme des pays à 60 Hz ; courante sur le web.
- **50 et 60 i/s** : mouvements plus fluides ; ralenti ×2 sur une timeline à 25 ou 30 i/s.
- **100, 120 i/s et plus** : ralentis marqués (×4 à 25 i/s pour du 100 i/s).

**Choisissez la cadence du projet avant de tourner**, et gardez-la pour tous les plans (sauf ralentis voulus). Mélanger 25 et 30 i/s sur une même timeline crée des saccades.

## Le codec et la compression

Une minute de vidéo non compressée occuperait une place énorme : la caméra **compresse**. Deux grandes familles :

- **Compression inter-images (long-GOP)** — par exemple H.264 (AVC) et H.265 (HEVC) : la caméra n’enregistre complètement qu’une image de temps en temps et, entre deux, seulement les différences. Fichiers légers, mais **lourds à décoder** au montage, surtout le H.265 sur un PC modeste.
- **Compression intra-image** — par exemple les variantes « All-I » ou « Intra », ProRes, DNxHR : chaque image est compressée séparément. Fichiers plus lourds, mais **plus fluides au montage** et souvent plus robustes à l’étalonnage.

Si votre ordinateur peine à lire vos fichiers, créez des **fichiers de proxy** (copies légères pour le montage, remplacées par les originaux à l’export) : DaVinci Resolve le permet.

## Le débit (bitrate)

Le débit, en mégabits par seconde (Mb/s), est la quantité d’information enregistrée chaque seconde. À codec égal, un débit plus élevé = plus de détails préservés dans les scènes complexes (feuillages, eau, foule, confettis, bruit en basse lumière). Un débit trop faible donne des **artefacts** : blocs, détails qui « bavent ».

Pour calculer la place nécessaire : **débit (Mb/s) ÷ 8 = mégaoctets par seconde**. Par exemple, 100 Mb/s = 12,5 Mo/s, soit 750 Mo par minute et environ 45 Go par heure. Comptez vos cartes et vos disques en conséquence, surtout pour un mariage.

## La profondeur de couleur et l’échantillonnage

- **8 bits** : 256 niveaux par canal. Suffisant pour une image bien exposée en profil standard, livrée telle quelle.
- **10 bits** : 1 024 niveaux par canal. Indispensable pour le **Log** et pour un étalonnage poussé, sinon des bandes apparaissent dans les dégradés (parcours Étalonnage, leçon « Log et LUT »).
- **Échantillonnage de la chrominance** : en **4:2:0**, la couleur est enregistrée avec moins de détail que la luminance (l’œil y est moins sensible) ; en **4:2:2**, avec plus de détail. Le 4:2:2 aide pour l’incrustation sur fond vert et l’étalonnage fin.

## Les profils d’image

- **Profil standard** (Rec.709) : image prête, contrastée, peu de latitude. Idéal quand on livre vite et qu’on expose parfaitement.
- **Profil plat** : contraste réduit, un peu plus de latitude, en 8 ou 10 bits.
- **Log** : latitude maximale, image grise à déplier avec une LUT ; exige 10 bits et une exposition soignée.

Choisir le Log n’est pas un gage de qualité : c’est un engagement à étalonner chaque plan.

## Exposer en vidéo

Rappel du parcours Photo : vitesse fixée par la **règle des 180°** (1/50 s à 25 i/s), exposition réglée par **ouverture, ISO et filtre ND**. Utilisez le **zébra** (réglé pour signaler les hautes lumières qui écrêtent) et, si votre caméra le propose, la **forme d’onde** ou les **fausses couleurs**. Fixez la **balance des blancs** (jamais automatique pendant un plan).

## La mise au point

- **Autofocus continu** avec détection des visages et des yeux : très efficace sur beaucoup d’hybrides récents pour une interview ou un vlog. Réglez sa **vitesse** et sa **sensibilité** pour éviter les sauts de mise au point.
- **Mise au point manuelle** avec **aide à la mise au point** (*focus peaking* : les contours nets se colorent) et loupe : indispensable pour les plans contrôlés et les bascules de point (*rack focus*) d’un sujet à un autre.

:::retenir
- **Résolution** : UHD pour recadrer, HD pour alléger. **Cadence** choisie avant de tourner (25 i/s sous secteur 50 Hz).
- **Long-GOP** (léger, lourd à monter) ou **intra** (lourd, fluide) ; **proxies** pour les PC modestes.
- **Débit ÷ 8 = Mo/s** : calculez vos cartes et disques.
- **10 bits** pour le Log et l’étalonnage poussé ; **4:2:2** pour l’incrustation.
- Exposition : **180°, ND, zébra** ; balance **fixe**.
:::

:::terrain
**Chaleur et enregistrement long.** Beaucoup d’hybrides limitent la durée d’enregistrement ou s’arrêtent en surchauffe, surtout en UHD à haute cadence et en plein soleil. Pour un discours de mariage ou une conférence, testez votre boîtier dans des conditions réelles, gardez-le à l’ombre, écran déplié, et prévoyez une seconde caméra pour les longues prises.
:::

:::erreurs
- **Mélanger 25 et 30 i/s** dans le même projet.
- **Filmer en Log 8 bits** puis étalonner fortement : bandes et couleurs cassées.
- **H.265 en UHD sur un PC modeste** sans proxies : montage impossible.
- **Balance automatique** : la couleur change pendant le plan.
:::

:::atelier{duree="2 h"}
**Le banc d’essai de ma caméra.**

1. Filmez la même scène (feuillage en mouvement, visage, ciel) dans tous les codecs et débits proposés par votre caméra ou votre téléphone.
2. Notez le poids de chaque fichier pour une minute.
3. Importez-les dans DaVinci Resolve : lesquels se lisent sans saccade sur votre ordinateur ?
4. Comparez les détails à 200 % dans le feuillage.
5. Choisissez votre réglage par défaut pour un mariage et pour une interview, et justifiez-le.
:::

:::exercice
**Calculer son stockage.**

- [ ] Pour un mariage filmé 8 heures à 100 Mb/s, combien de gigaoctets faut-il ? Et avec deux caméras ?
- [ ] Combien de cartes de 128 Go faut-il, en gardant une marge ?
- [ ] Quelle capacité de disque pour garder trois copies du projet ?
:::
