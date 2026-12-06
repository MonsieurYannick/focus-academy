**Objectifs du module 11.** Choisir une combinaison cohérente de définition, cadence, codec et profil couleur ; exposer en vidéo avec le waveform et les zébras ; appliquer la règle des 180° de l’obturateur ; choisir les supports et réussir les mouvements ; tourner des ralentis propres ; préparer une journée de tournage et gérer les fichiers sur place.

## Les réglages qui décident tout (et qu’on ne change plus)

| Réglage | Options courantes | Choix recommandé | Pourquoi |
|---|---|---|---|
| Définition | 1080p / 4K UHD / 6K-8K | 4K pour le montage ; 1080p si le disque et l’ordinateur sont limités | Le 4K permet de recadrer en 1080p sans perte et donne une livraison Full HD plus fine |
| Cadence | 24 / 25 / 30 / 50 / 60 / 120 i/s | **25 i/s** en Europe et en Afrique francophone (réseau 50 Hz) ; 24 i/s pour la fiction « cinéma » ; 50 à 120 i/s pour les ralentis | Voir plus bas : cadences et scintillement |
| Codec | ALL-I / IPB / ProRes / H.265 | Le débit le plus élevé disponible pour la matière importante ; ProRes ou RAW si l’ordinateur suit | Un codec trop compressé ne se rattrape pas à l’étalonnage |
| Débit | 50 à 400 Mb/s | 100 Mb/s ou plus en 4K pour un travail sérieux | Les dégradés (ciel, peau) se cassent vite à bas débit |
| Sous-échantillonnage | 4:2:0 / 4:2:2 | 4:2:2 si disponible (ou enregistreur externe) | Indispensable pour l’incrustation et les contours colorés |
| Profondeur | 8 / 10 bits | 10 bits dès que possible | C’est la différence entre pouvoir étalonner et casser l’image |
| Profil | Standard / HLG / Log | Log (ou HLG) pour le travail ; Standard / Rec.709 pour une livraison rapide sans étalonnage | Voir la leçon suivante |
| Espace couleur | Rec.709 / Rec.2020 / Rec.2100 HLG | Rec.709 pour la diffusion classique ; Rec.2020 + HLG pour le HDR | Un tournage HDR mal maîtrisé donne des images grises et décevantes |
| Obturateur | Angle ou vitesse | 1/50 s à 25 i/s (règle des 180°) | Rendu naturel du mouvement |
| ISO | — | L’ISO natif du boîtier (souvent deux valeurs, par exemple 800 et 2 500 selon les modèles) | C’est là que la plage dynamique est maximale |
| Balance des blancs | Auto / préréglage / Kelvin | Kelvin manuel, fixe pour toute la scène | Une balance automatique change en cours de plan : impossible à raccorder |
| Mise au point | AF / manuel | Manuel en fiction et dès qu’un mouvement compte ; AF continu pour le vlog et un sujet qui bouge | Éviter le « pompage » de l’AF |
| Stabilisation | Off / optique / capteur / électronique | Active en mobilité, coupée sur trépied | Une stabilisation sur trépied peut créer de lentes dérives |

:::astuce{titre="Le « réglage figé »"}
Pour un tournage cohérent, décidez **une fois pour toutes** une combinaison (définition, cadence, codec, profil, balance des blancs) et notez-la sur un papier collé dans le sac. Ne la changez que pour une raison explicite. Les formats incohérents sont la première cause de problèmes de montage et de raccord dans les projets amateurs.
:::

## Comprendre les cadences : 24, 25, 30, 50, 60, 120

Les **FPS** (*frames per second*) ou **i/s** sont le nombre d’images enregistrées par seconde.

- **24 i/s** : la cadence du cinéma. Sensation « film », léger flou de mouvement. Fiction, contenus « premium ».
- **25 i/s** : la norme des pays à **courant 50 Hz** (Europe, Afrique francophone). À préférer pour éviter le **scintillement** des lampes et des LED en intérieur. Entreprise, télévision, documentaire, mariage.
- **30 i/s** : la norme des pays à 60 Hz (Amérique du Nord, Japon) ; parfois demandée par certaines plateformes. Mélanger du 30 i/s dans un projet en 25 i/s crée des saccades.
- **50 / 60 i/s** : sensation « vidéo, direct », mouvement fluide. Sport, captation, contenus dynamiques ; ou ralenti ×2 au montage.
- **100 / 120 i/s et plus** : ralentis. Tournées à 120 i/s et lues à 25 i/s, les images donnent un ralenti **×4,8**.

:::astuce{titre="Attention : le piège du scintillement"}
Dans un pays en 50 Hz, tourner à 30 i/s sous des tubes ou des LED produit des **bandes qui défilent** et des variations de luminosité. Remèdes : tourner à 25 i/s (ou 50, 100), régler la vitesse sur un multiple de la fréquence du réseau (1/50, 1/100 s), ou activer le mode anti-scintillement si le boîtier le propose.
:::

:::retenir
On décide **une fois** la définition, la cadence, le codec, le profil et la balance des blancs, et on n’y touche plus. **25 i/s** en pays 50 Hz, 24 i/s pour un rendu cinéma, 50 à 120 i/s pour les ralentis. 10 bits et 4:2:2 dès que possible si l’image doit être étalonnée ou incrustée.
:::
