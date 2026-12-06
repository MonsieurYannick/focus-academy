Un mariage ivoirien bien couvert, c'est facilement deux ou trois caméras, un drone, un enregistreur pour les discours, la dot la veille, la mairie, l'église ou la mosquée, la réception jusqu'au bout de la nuit : des **heures** de rushes. Un film d'entreprise, ce sont des interviews, des plans des ateliers, des logos, une musique sous licence, des retours du client en trois versions. Sans méthode, on se noie.

L'organisation n'est pas une corvée de comptable. C'est la condition de la créativité : un monteur qui retrouve en dix secondes « le regard de la mère pendant les vœux » peut essayer dix idées en une heure ; celui qui cherche ce plan pendant vingt minutes n'en essaie qu'une. Cette leçon vous apprend la méthode des salles de montage professionnelles, adaptée au vidéaste indépendant sur un PC Windows.

## Les mots de l'organisation

:::definition{terme="Dérushage"}
Visionnage méthodique de **tous** les rushes pour repérer, noter et classer ce qui est utilisable : bons moments, phrases fortes, plans ratés, sons inutilisables. C'est l'étape la plus longue d'un montage d'événement, et celle qui fait sa qualité.
:::

:::definition{terme="Timecode"}
Adresse temporelle de chaque image d'un fichier, sous la forme heures:minutes:secondes:images (par exemple `01:12:45:08`). Il permet de retrouver une image précise, de noter une phrase au dérushage, et de synchroniser des appareils réglés sur la même horloge.
:::

:::definition{terme="Synchronisation"}
Alignement, au photogramme près, d'images et de sons enregistrés par des appareils différents (caméra et enregistreur, plusieurs caméras). On synchronise grâce au **clap**, au **timecode** commun, ou par comparaison de la **forme d'onde** du son enregistré par chaque appareil.
:::

:::definition{terme="Proxy"}
Copie légère (résolution et débit réduits, codec facile à lire) d'un rush lourd, utilisée pendant le montage pour que la lecture soit fluide. À l'export, le logiciel revient aux fichiers d'origine en pleine qualité.
:::

:::definition{terme="Multicaméra"}
Méthode de montage où plusieurs caméras qui ont filmé le même moment sont synchronisées et affichées ensemble ; le monteur « réalise » en direct en choisissant l'angle à chaque instant, puis affine.
:::

:::definition{terme="Sélection (ou « stringout », « selects »)"}
Timeline intermédiaire qui rassemble tous les bons moments issus du dérushage, avant le montage proprement dit. On monte ensuite à partir de cette sélection, beaucoup plus courte que les rushes.
:::

:::histoire{titre="Des chutiers en tissu aux bases de données"}
Dans les salles de montage argentiques, chaque bout de pellicule était **numéroté** (des numéros imprimés en bordure de la pellicule permettaient de retrouver chaque image) et suspendu dans un chutier. Des assistants tenaient des registres : quelle prise, quelle scène, quels défauts. Ce travail de documentaliste n'a pas disparu avec le numérique : il est devenu métadonnées, chutiers virtuels, marqueurs et mots-clés. Sur les longs métrages, les **assistants monteurs** passent encore une grande partie de leur temps à organiser, synchroniser et préparer les médias pour que le monteur puisse se concentrer sur le film.
:::

## Pourquoi la méthode est la même partout

Votre cerveau ne peut pas garder en mémoire dix heures d'images. Le montage professionnel repose donc sur trois principes :

1. **Externaliser la mémoire** : tout ce que vous remarquez au dérushage doit être écrit quelque part (marqueur, note, couleur, nom de plan) au moment où vous le voyez.
2. **Réduire progressivement** : des rushes (10 heures), on passe à une sélection (1 heure), puis à un premier montage (20 minutes), puis au film (8 minutes). Chaque étape est sauvegardée et datée.
3. **Ne jamais dépendre d'un seul support** : une carte mémoire, un disque, un ordinateur peuvent mourir. Le projet doit pouvoir être reconstruit.

## Avant d'ouvrir le logiciel : le dossier du projet

Une arborescence identique pour tous les projets vous fait gagner du temps et rassure vos clients ou collaborateurs :

```
2026-03-14_Mariage_Awa-Yao/
  01_RUSHES/
     2026-03-13_DOT/
        CAM-A/   CAM-B/   SON/
     2026-03-14_MAIRIE-EGLISE/
        CAM-A/   CAM-B/   DRONE/   SON/
     2026-03-14_RECEPTION/
        CAM-A/   CAM-B/   SON/
  02_MUSIQUE/          (fichiers + licences)
  03_GRAPHISMES/       (logos, titres, polices + licences)
  04_PROJET/           (projets, sauvegardes datées)
  05_EXPORTS/
     V1_2026-03-20/   V2_2026-03-24/   FINAL/
  06_DOCUMENTS/        (contrat, déroulé de la journée, noms des proches, retours du client)
```

Règles :

- **Copiez les cartes entières**, dossiers compris, sans renommer les fichiers à la main : les caméras écrivent des métadonnées et des structures de dossiers que les logiciels savent lire.
- **Vérifiez la copie** (nombre de fichiers, taille totale, lecture de quelques fichiers au début, au milieu et à la fin) **avant** de formater une carte.
- **Deux copies au minimum** sur deux disques différents avant de formater. La règle professionnelle est la règle **3-2-1** : trois copies, sur deux supports différents, dont une dans un autre lieu.
- Travaillez sur un **disque rapide** (SSD) pour les rushes en cours de montage.

:::terrain
**Électricité et chaleur.** Une coupure de courant pendant une copie ou un rendu peut corrompre des fichiers. Branchez l'ordinateur et les disques sur un **onduleur**, copiez les cartes quand l'alimentation est stable, et ne laissez pas les disques durs chauffer au soleil ou dans une voiture. Gardez aussi de l'espace libre sur le disque système : un disque plein ralentit tout et provoque des plantages.
:::

## Ranger dans le logiciel

Reprenez dans les chutiers la même logique que dans les dossiers : par **jour** ou **moment**, puis par **caméra**. Ajoutez des chutiers transversaux : *Musique*, *Graphismes*, *Sélections*, *Versions*.

Puis donnez du sens aux plans :

- **Couleurs de plans** : un code fixe, toujours le même. Par exemple : vert = très bon, jaune = plan de coupe ou d'ambiance, rouge = inutilisable, bleu = son important (discours, vœux).
- **Noms et notes** : renommez dans le logiciel (pas sur le disque !) les plans clés : « Vœux – mariée – plan serré », « Discours du père ».
- **Marqueurs** (touche **M** dans Resolve comme dans Premiere) : posés pendant la lecture sur les moments forts, avec une note.
- **Mots-clés** : « larmes », « rire », « danse », « enfants », « détail tenue ». Ils permettront de retrouver en quelques secondes tous les plans d'un même type.

:::logiciel{nom="resolve"}
- **Chutiers** : clic droit dans le Media Pool > nouveau chutier. Les **Smart Bins** (chutiers intelligents) se remplissent automatiquement selon des critères (mots-clés, caméra, date…).
- **Couleurs** : clic droit sur un plan > couleur du plan.
- **Marqueurs** : touche **M** pendant la lecture ; double-cliquez sur le marqueur pour ajouter une note.
- **Métadonnées** : le panneau Metadata (page Media) permet de saisir scène, prise, mots-clés, commentaires.
:::

:::logiciel{nom="premiere"}
- **Chutiers** : icône de dossier en bas du panneau Projet. Les **chutiers de recherche** (*search bins*) se remplissent selon une recherche enregistrée.
- **Couleurs** : clic droit sur un élément > Étiquette.
- **Marqueurs** : touche **M** ; double-cliquez sur le marqueur pour lui donner un nom et un commentaire. Le panneau **Marqueurs** les liste tous.
- **Métadonnées** : le panneau Métadonnées et les colonnes du panneau Projet (Description, Commentaire, Bonne prise…).
:::

:::logiciel{nom="capcut"}
CapCut est pensé pour des projets plus courts et propose moins d'outils d'organisation. Compensez :

- **Rangez avant d'importer** : un dossier par moment, des noms de fichiers clairs (sur le disque, avant l'import).
- Importez **moment par moment** plutôt que tout d'un coup.
- Faites le dérushage dans le **lecteur Windows** ou un autre logiciel, et notez les minutages dans un document. Pour un projet long (mariage complet), préférez Resolve ou Premiere.
:::

## Synchroniser le son et les caméras

Pour un discours, des vœux ou une interview, le son d'un enregistreur externe ou d'un micro-cravate est bien meilleur que celui de la caméra. Il faut donc l'aligner sur l'image. Les logiciels savent comparer automatiquement la forme d'onde du son de la caméra (même médiocre) et celle de l'enregistreur.

:::logiciel{nom="resolve"}
Sélectionnez dans le Media Pool le plan vidéo et le fichier son correspondant, clic droit > **Auto Sync Audio** > synchronisation **par forme d'onde** (*waveform*). Pour un tournage avec timecode commun, choisissez la synchronisation par timecode, plus rapide.

**Multicaméra** : sélectionnez les plans des différentes caméras qui couvrent le même moment, clic droit > créer un plan multicaméra (*multicam clip*) à partir de la sélection, en choisissant la synchronisation par son. Le plan multicaméra se monte ensuite dans la timeline et s'ouvre dans la visionneuse en mode multicaméra pour choisir les angles.
:::

:::logiciel{nom="premiere"}
**Fusionner son et image** : sélectionnez le plan vidéo et le son, clic droit > **Fusionner les éléments** (*Merge Clips*), avec synchronisation par l'audio.

**Multicaméra** : sélectionnez les plans dans le panneau Projet, puis menu Élément > **Créer une séquence source multicaméra**, en choisissant la synchronisation **audio**. Placez la séquence obtenue dans une séquence de montage, activez la vue multicaméra du moniteur Programme, et coupez entre les angles en lecture.
:::

:::logiciel{nom="capcut"}
CapCut n'offre pas de multicaméra comparable à celui de Resolve ou Premiere. Pour aligner un son externe, placez le son sous la vidéo et faites coïncider à l'œil les deux formes d'onde, en zoomant fortement sur la timeline, puis vérifiez sur une syllabe nette ou un claquement de mains. D'où l'intérêt, au tournage, d'un **clap** ou d'un claquement de mains bien visible au début de chaque enregistrement.
:::

:::astuce
**Au tournage, pensez au monteur.** Un claquement de mains devant toutes les caméras en début de cérémonie, l'horloge de toutes les caméras réglée à la même heure, un nom de fichier ou une carte par caméra : ces gestes de trente secondes économisent des heures au montage.
:::

## Les proxies : monter fluide sur un PC modeste

Les rushes modernes (4K, codecs compressés comme le H.264 et le H.265, 10 bits) sont lourds à décoder. Si la lecture saccade, vous prendrez de mauvaises décisions : on ne juge pas un rythme sur une image qui hoquette. La solution est de monter sur des **proxies**.

:::logiciel{nom="resolve"}
1. Dans les réglages du projet, choisissez la résolution et le format des proxies (par exemple un quart de la résolution, dans un codec intermédiaire léger).
2. Sélectionnez les plans dans le Media Pool, clic droit > **Generate Proxy Media**.
3. Dans le menu de lecture, vérifiez que l'usage des proxies est activé pendant le montage.
4. À l'export, Resolve utilise automatiquement les fichiers d'origine (vérifiez l'option correspondante dans la page Deliver).
:::

:::logiciel{nom="premiere"}
1. Sélectionnez les éléments dans le panneau Projet, clic droit > **Proxy > Créer des proxies**, et choisissez un préréglage léger.
2. Les proxies sont générés en arrière-plan (par Adobe Media Encoder) puis rattachés automatiquement.
3. Ajoutez au moniteur le bouton **Activer/désactiver les proxies** pour basculer entre proxies et originaux.
4. Les réglages d'**ingestion** (Fichier > Paramètres du projet > Ingestion) permettent de créer les proxies automatiquement dès l'import.
:::

:::logiciel{nom="capcut"}
Sur ordinateur, l'aide officielle de CapCut indique un réglage **Proxy** dans Menu > Paramètres > Performances. Activé, il rend la lecture plus fluide, mais l'aperçu peut paraître de moins bonne qualité que l'export final : jugez la netteté sur un export test, pas sur l'aperçu.
:::

## Le dérushage, en méthode

1. **Premier passage, en accéléré**, pour les longues séquences sans parole (préparatifs, réception) : repérez les moments, posez des marqueurs.
2. **Écoute intégrale** des moments de parole (vœux, discours, interviews) : notez les phrases fortes avec leur timecode. Pour une interview, une transcription (même partielle) est un outil précieux ; plusieurs logiciels proposent aujourd'hui une transcription automatique, à relire.
3. **Classez** avec couleurs, marqueurs et mots-clés.
4. **Construisez la sélection** : une timeline par moment (préparatifs, cérémonie, réception…) contenant tous les bons passages, dans l'ordre chronologique.
5. **Écrivez le plan du film** à partir de la sélection : quelles parties, dans quel ordre, quelle durée approximative, quelle musique.

:::analyse{titre="Étude de cas : le dérushage d'un mariage"}
Imaginez neuf heures de rushes, deux caméras, un drone et un enregistreur pour les discours.

- **Préparatifs (1 h 30 de rushes)** → 6 minutes de sélection : détails de la tenue, maquillage, émotion de la mère, rires des demoiselles d'honneur, plans du lieu.
- **Cérémonie (2 h)** → 15 minutes : entrée, échange des consentements, alliances, premier baiser ou geste symbolique, sortie. Le son de l'enregistreur est synchronisé ; les phrases clés sont marquées.
- **Réception (5 h 30)** → 20 minutes : entrée des mariés, discours (les phrases fortes seulement), première danse, ambiance, gâteau, moments spontanés.

Vous passez de neuf heures à une quarantaine de minutes de matière riche, rangée et annotée. Le film de 10 minutes et le teaser de 60 secondes sortiront de cette sélection, pas des rushes. Le module « Film de mariage » du parcours *Montage par genre* reprend ce cas en détail.
:::

## Sauvegarder, versionner, archiver

- Activez les **sauvegardes automatiques** du projet (préférences du logiciel), à intervalle court.
- **Versionnez** : avant chaque grande modification, dupliquez la timeline (« Film_V2_2026-03-22 »). Un client qui dit « finalement, la version d'avant était mieux » ne doit pas vous faire paniquer.
- **Nommez les exports** de façon explicite : `Mariage-Awa-Yao_Film_V2_2026-03-24.mp4`.
- **Archivez** à la fin : rushes utiles, projet, musiques et polices avec leurs licences, exports finaux, documents. Indiquez dans un fichier texte la version du logiciel utilisée.

::media{id="montage-organisation-projet-ecole" legende="Visite commentée d'un projet réel de l'école : dossiers, chutiers, sélections"}

:::creativite
L'organisation peut nourrir votre style. Créez un **chutier d'inspiration** permanent, que vous importez dans chaque projet : vos plus beaux plans d'ambiance, les détails qui vous ressemblent, des sons que vous aimez (pluie sur un toit de tôle, marché, mer). Avec le temps, ce chutier devient votre signature visuelle et sonore.
:::

:::erreurs
- **Monter directement depuis la carte mémoire** : lente, fragile, et un faux mouvement efface tout.
- **Formater une carte avant d'avoir vérifié deux copies**.
- **Renommer ou déplacer des fichiers après l'import** : médias « hors ligne ».
- **Pas de proxies sur un PC qui saccade** : montage pénible et décisions faussées.
- **Sauter le dérushage** : on oublie la meilleure phrase du discours, qu'on découvre… après la livraison.
- **Une seule timeline modifiée pendant des semaines** : impossible de revenir en arrière.
:::

:::atelier{duree="3 h"}
**Préparer un projet complet, comme un assistant monteur.**

1. Créez votre structure de dossiers modèle et copiez-la pour un nouveau projet.
2. Importez les rushes d'un événement ou d'une journée de tournage (au moins deux caméras ou une caméra et un enregistreur).
3. Créez les chutiers, appliquez votre code couleur, posez des marqueurs sur les moments forts.
4. Synchronisez le son externe (ou créez un plan multicaméra).
5. Générez des proxies et vérifiez la fluidité de lecture.
6. Construisez la timeline de sélection et écrivez le plan du film.
7. Sauvegardez le projet et vérifiez vos deux copies.
:::

:::exercice
- [ ] Écrivez votre structure de dossiers modèle et enregistrez-la comme gabarit.
- [ ] Définissez votre code couleur de plans (quatre couleurs au moins) et affichez-le près de votre poste.
- [ ] Écrivez votre procédure d'import en sept étapes, de la carte mémoire à la vérification des copies.
- [ ] Synchronisez un son externe par la forme d'onde dans votre logiciel.
- [ ] Dérushez une heure de rushes et produisez une sélection de dix minutes au maximum.
:::

:::projet{duree="4 h"}
**Projet du module « Outils et méthode » : la sélection d'un événement.** Remettez :

1. une capture de votre arborescence de dossiers ;
2. une capture de vos chutiers et de votre code couleur ;
3. votre timeline de sélection exportée en basse résolution ;
4. le plan écrit du futur film (parties, durées, musique envisagée).

Grille (sur 20) : organisation et nommage (5), qualité du dérushage — rien d'important n'est oublié (6), synchronisation correcte (4), pertinence du plan du film (5).
:::

## Sources et pour aller plus loin

- Blackmagic Design, *DaVinci Resolve Editor's Guide* et manuel de référence : Media Pool, Smart Bins, marqueurs, Auto Sync Audio, multicam, proxies.
- Adobe, aide de Premiere Pro : « Créer des proxies », « Paramètres d'ingestion », « Créer une séquence source multicaméra ».
- CapCut, aide officielle : réglage Proxy dans les paramètres de performance de la version ordinateur, et ses effets sur la qualité de l'aperçu.
- Frame.io, *Workflow Guide* (proxies et organisation dans Resolve) ; guides de synchronisation des universités (CalArts, UT Austin) consultés le 25/11/2026.
