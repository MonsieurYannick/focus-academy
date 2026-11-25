Un montage commence bien avant la première coupe : par l’**organisation**. Un projet mal rangé, c’est des heures perdues à chercher un plan, des fichiers « hors ligne », et parfois un projet perdu. Cette leçon vous apprend à préparer, ranger et dérusher un projet dans **DaVinci Resolve** (gratuit, sous Windows), avec des méthodes valables dans tous les logiciels.

## DaVinci Resolve en bref

Resolve est organisé en **pages**, accessibles en bas de l’écran, qui suivent le flux de travail :

| Page | Rôle |
|---|---|
| **Média** | importer, organiser, vérifier les fichiers |
| **Cut** | montage rapide, pensé pour aller vite |
| **Montage** (Edit) | montage complet et précis sur la timeline |
| **Fusion** | effets visuels, titres animés, compositing |
| **Étalonnage** (Color) | correction et style de l’image (parcours Étalonnage) |
| **Fairlight** | son : mixage, niveaux, effets |
| **Exportation** (Deliver) | rendus et livrables |

La version gratuite couvre l’essentiel du montage, de l’étalonnage, du son et des effets pour la plupart des projets ; certaines fonctions (dont la réduction de bruit vidéo et plusieurs outils à base d’intelligence artificielle) sont réservées à la version Studio payante, d’après les comparatifs consultés. Vérifiez la configuration minimale conseillée par l’éditeur pour votre ordinateur : Resolve est exigeant pour la carte graphique.

## Ranger avant d’importer

Une structure de dossiers simple, la même pour tous les projets :

```
2026-03-14_Mariage_Awa-Yao/
  01_RUSHES/
     CAM-A/   CAM-B/   DRONE/   SON/
  02_MUSIQUE/
  03_GRAPHISMES/
  04_PROJET/
  05_EXPORTS/
  06_DOCUMENTS/   (contrat, planning, liste des moments clés)
```

- **Copiez les cartes entières** dans le bon dossier, sans renommer les fichiers à la main (le logiciel s’y retrouverait moins bien).
- **Deux copies** au minimum avant de formater les cartes (règle 3-2-1).
- Travaillez de préférence sur un **disque rapide** (SSD) pour les rushes en cours de montage.

## Organiser dans le logiciel

- **Chutiers** (*bins*) : reprenez la même logique que les dossiers (par caméra, par moment de la journée, son, musique, graphismes).
- **Métadonnées et mots-clés** : nommez les plans importants, ajoutez des notes (« vœux », « larmes de la mère »).
- **Couleurs de clips** : un code couleur par type (vert = utilisable, rouge = raté, jaune = plan de coupe).
- **Synchronisation** : synchronisez le son externe et l’image (par la forme d’onde audio ou le clap) dès l’import.

## Les proxies : monter sur un PC modeste

Si votre ordinateur saccade à la lecture (UHD, H.265, 10 bits), générez des **médias proxy** : des copies légères utilisées pendant le montage, puis remplacées automatiquement par les originaux à l’export. C’est la solution qui rend le montage possible sur une machine modeste.

## Le dérushage : regarder tout, une fois

Dérusher, c’est **regarder tous les rushes** pour en extraire la matière. Méthode :

1. **Regardez en vitesse accélérée** les longues séquences sans parole.
2. **Écoutez en entier** les moments de parole importants (vœux, discours, interviews) et notez les phrases fortes avec leur minutage.
3. **Marquez** les bons moments (points d’entrée et de sortie, marqueurs, sous-clips).
4. **Créez un « best of »** : une timeline de sélection qui contient tous les bons moments, dans l’ordre chronologique. Vous monterez ensuite à partir de cette sélection, beaucoup plus courte que les rushes.

Pour un mariage de dix heures de rushes, le dérushage est l’étape la plus longue — et celle qui fait la qualité du film.

## Sauvegarder le projet

- Activez les **sauvegardes automatiques** du projet dans les préférences.
- **Exportez le projet** (fichier de projet) régulièrement dans le dossier `04_PROJET`.
- Sauvegardez rushes, projet et exports selon la règle **3-2-1**.
- À la fin du projet, **archivez** proprement (rushes utiles, projet, musique sous licence et sa licence, exports, documents).

:::retenir
- **Pages de Resolve** : Média, Cut, Montage, Fusion, Étalonnage, Fairlight, Exportation.
- **Même structure de dossiers** pour tous les projets, cartes copiées en entier, **deux copies** avant formatage.
- **Chutiers, mots-clés, couleurs, synchronisation** dès l’import.
- **Proxies** pour les PC modestes ; **dérushage** complet avec timeline de sélection.
:::

:::terrain
**Coupures et projets lourds.** Une coupure de courant pendant un rendu ou un enregistrement de projet peut corrompre des fichiers. Onduleur sur l’ordinateur, sauvegardes automatiques fréquentes, et rendus longs lancés quand l’alimentation est stable. Gardez de l’espace libre sur le disque système : un disque plein ralentit tout et provoque des plantages.
:::

:::erreurs
- **Monter directement depuis la carte mémoire**.
- **Renommer ou déplacer des fichiers** après l’import : médias « hors ligne ».
- **Pas de proxies** sur un PC qui saccade : montage pénible et décisions faussées.
- **Sauter le dérushage** : on oublie les meilleures phrases.
:::

:::atelier{duree="3 h"}
**Préparer un projet complet.**

1. Installez DaVinci Resolve et créez votre structure de dossiers modèle.
2. Importez les rushes d’un événement (ou d’une journée de tournage), créez les chutiers, synchronisez le son.
3. Générez des proxies et vérifiez la fluidité de lecture.
4. Dérushez en notant les phrases fortes et créez une timeline de sélection.
5. Sauvegardez le projet et vérifiez vos copies.
:::

:::exercice
**Ma procédure de projet.**

- [ ] Écrivez votre structure de dossiers et votre code couleur de clips.
- [ ] Écrivez votre procédure d’import en cinq étapes et affichez-la près de votre poste.
:::
