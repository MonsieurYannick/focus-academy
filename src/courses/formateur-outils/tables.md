Ces tables sont des **points de départ**. Sur le terrain, c’est toujours l’histogramme, le waveform ou le casque qui a le dernier mot.

## B.1 Ouvertures : lumière et usages

Chaque cran de la suite des diaphragmes divise la lumière par deux. La colonne « lumière reçue » compare chaque ouverture à f/1.4.

| Ouverture | Lumière reçue (par rapport à f/1.4) | Usage typique |
|---|---|---|
| f/1.2 – f/1.8 | ≈ référence | Portrait en basse lumière, flou maximal |
| f/2 | ½ | Portrait, mariage, intérieur sombre, vidéo |
| f/2.8 | ¼ | Portrait, mariage, vidéo |
| f/4 | ⅛ | Portrait d’environnement, événement au flash |
| f/5.6 | 1/16 | Reportage, groupe |
| f/8 | 1/32 | Paysage, reportage, netteté maximale de la plupart des objectifs |
| f/11 | 1/64 | Paysage profond, pose longue |
| f/16 | 1/128 | Paysage profond ; la diffraction commence à se voir, surtout sur les petits capteurs |
| f/22 et plus | 1/256 et moins | À éviter sauf nécessité (macro, pose longue) |

## B.2 Vitesses et usages

| Vitesse | Ce qui est figé | Ce qui devient flou | Usage |
|---|---|---|---|
| 1/4000 – 1/8000 s | Tout | — | Gouttes, sport extrême |
| 1/1000 – 1/2000 s | Course, vélo | — | Sport, enfants, animaux |
| 1/500 s | Marche rapide | — | Événement, reportage |
| 1/250 s | Sujet posé | Léger | Portrait, mariage au flash |
| 1/125 s | Sujet immobile | Début de flou | Portrait naturel, rue |
| 1/60 s | — | Marche | Rue, ambiance, filé |
| 1/30 – 1/15 s | — | Foule, danse | Filé, mouvement d’intention |
| 1/8 – 1 s | — | Eau soyeuse | Cascade, architecture, nuit (sur trépied) |
| 2 – 30 s | — | Traînées, nuages | Nuit, phares, paysage |
| Plus de 30 s | — | Étoiles filées | Astrophoto, pose très longue |

:::astuce{titre="La règle de sécurité à main levée"}
Sans stabilisation, gardez une vitesse au moins égale à **1 ÷ focale équivalente** (1/50 s à 50 mm, 1/200 s à 200 mm). La stabilisation fait gagner quelques crans, mais elle ne fige pas un sujet qui bouge.
:::

## B.3 Filtres ND : durée de pose

Point de départ : ISO 100, f/11, lumière du jour, 1/250 s sans filtre.

| Filtre | Atténuation | Pose indicative |
|---|---|---|
| Sans filtre | 0 | 1/250 s |
| ND8 (0.9) | 3 IL | 1/30 s |
| ND64 (1.8) | 6 IL | 1/4 s |
| ND400 (2.7) | environ 9 IL | 2 s |
| ND1000 (3.0) | 10 IL | 4 s |
| ND1000 + ND8 | 13 IL | 30 s |

Calcul : chaque IL d’atténuation **double** le temps de pose.

## B.4 Règle des 500 (astrophoto)

Temps de pose maximal avant que les étoiles ne filent ≈ **500 ÷ focale équivalente plein format**. C’est une règle ancienne et généreuse : sur les capteurs très définis actuels, prenez plutôt la moitié pour des étoiles bien rondes.

| Focale équivalente | Temps maximal |
|---|---|
| 14 mm | 35 s |
| 20 mm | 25 s |
| 24 mm | 20 s |
| 35 mm | 14 s |
| 50 mm | 10 s |

## B.5 Cadences vidéo et vitesses d’obturation

| Cadence | Vitesse (règle des 180°) | Usage |
|---|---|---|
| 24 i/s | 1/48 – 1/50 s | Fiction, cinéma |
| 25 i/s | 1/50 s | Standard dans les pays en 50 Hz (dont la Côte d’Ivoire) |
| 30 i/s | 1/60 s | Standard dans les pays en 60 Hz |
| 50 i/s | 1/100 s | Sport, mouvement fluide, ralenti ×2 sur une timeline 25 i/s |
| 60 i/s | 1/120 s | Sport (pays en 60 Hz) |
| 100 i/s | 1/200 s | Ralenti ×4 sur une timeline 25 i/s |
| 120 i/s | 1/240 – 1/250 s | Ralenti ×4,8 sur une timeline 25 i/s |

## B.6 Niveaux audio de référence

| Source | Cible |
|---|---|
| Voix parlée (crêtes) | −12 dBFS |
| Voix parlée (moyenne) | −18 à −20 dBFS |
| Musique sous la voix | 18 à 25 dB sous la voix |
| Ambiance | −30 dBFS ou moins |
| Sortie de mixage (limiteur) | −1 dBFS |
| YouTube, Spotify | −14 LUFS |
| Apple Podcasts | −16 LUFS |
| Télévision européenne (EBU R128) | −23 LUFS |

Les plateformes changent parfois leurs cibles : vérifiez leur documentation avant une livraison importante.

## B.7 Formats d’image et de diffusion

| Usage | Format | Résolution | Profil couleur |
|---|---|---|---|
| Web, réseaux | 4:5, 1:1, 9:16, 16:9 | 1080 à 2048 px | sRGB |
| Impression | 3:2, 4:3 | 300 ppp à la taille finale | Adobe RGB, ou CMJN selon l’imprimeur |
| Vidéo HD | 16:9 | 1920 × 1080 | Rec.709 |
| Vidéo UHD | 16:9 | 3840 × 2160 | Rec.709, ou HLG pour le HDR |
| Vertical réseaux | 9:16 | 1080 × 1920 | sRGB / Rec.709 |
| Cinéma (DCP 2K) | 1.85 ou 2.39 | Conteneur 2048 × 1080 (1998 × 1080 en 1.85, 2048 × 858 en 2.39) | DCI-P3 (encodé en XYZ) |

## B.8 Facteurs de recadrage et équivalences de focales

| Capteur | Facteur | Un 24 mm cadre comme | Un 50 mm cadre comme |
|---|---|---|---|
| Moyen format (44 × 33 mm) | 0,79 | 19 mm | 39 mm |
| Plein format (24 × 36 mm) | 1,0 | 24 mm | 50 mm |
| APS-C (environ 24 × 16 mm) | 1,5 | 36 mm | 75 mm |
| APS-C Canon | 1,6 | 38 mm | 80 mm |
| Micro 4/3 | 2,0 | 48 mm | 100 mm |
| 1 pouce | 2,7 | 65 mm | 135 mm |

L’équivalence concerne le **cadrage** (l’angle de champ). La focale réelle de l’objectif ne change pas.

:::retenir
- 1 cran de diaphragme, 1 cran de vitesse ou 1 cran d’ISO = 1 IL = lumière × 2 ou ÷ 2.
- Vidéo : vitesse ≈ 1 ÷ (2 × cadence), et 25 i/s chez nous (50 Hz).
- Voix à −12 dBFS en crête, export web à −14 LUFS.
:::
