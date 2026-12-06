Un logiciel de montage n'est qu'une salle de montage virtuelle : des **chutiers** où l'on range les rushes, des **moniteurs** pour les regarder, une **timeline** où l'on construit le film. Les mots changent d'un logiciel à l'autre, mais l'organisation est la même depuis les tables de montage. Cette leçon vous fait comprendre cette architecture commune, puis vous guide dans **trois logiciels** — DaVinci Resolve, Premiere Pro et CapCut — jusqu'à votre premier montage complet.

Choisissez l'onglet de votre logiciel dans chaque encadré : le site s'en souviendra pour toutes les leçons suivantes. Vous pourrez changer à tout moment.

## Comprendre avant de cliquer

:::definition{terme="Chutier (bin)"}
Dossier virtuel dans lequel on range les médias importés (vidéos, sons, images). Le nom vient des bacs où l'on suspendait les bouts de pellicule. Ranger ses chutiers, c'est ranger sa salle de montage.
:::

:::definition{terme="Moniteur source et moniteur programme"}
Le **moniteur source** affiche un rush seul, pour le regarder et y choisir un passage. Le **moniteur programme** (ou « timeline viewer ») affiche le film en construction, tel qu'il est dans la timeline. Deux écrans, deux rôles : choisir, puis assembler.
:::

:::definition{terme="Point d'entrée et point de sortie"}
Repères posés sur un rush (touches **I** et **O** dans la plupart des logiciels) pour délimiter le passage à utiliser. On dit aussi « marquer un in et un out ».
:::

:::definition{terme="Piste"}
Couche horizontale de la timeline. Les pistes vidéo s'empilent (la plus haute recouvre celles du dessous, comme des calques) ; les pistes audio s'additionnent (on les entend toutes en même temps).
:::

:::definition{terme="Montage non destructif"}
Le logiciel ne modifie jamais vos fichiers d'origine. Couper un plan dans la timeline, c'est seulement dire « utilise ce fichier de telle image à telle image ». C'est pourquoi il ne faut **jamais déplacer ni renommer** les fichiers sur le disque après les avoir importés : le logiciel perdrait leur trace.
:::

### Les trois gestes universels

Quel que soit le logiciel, vous passerez votre vie à faire trois choses :

1. **Regarder et marquer** : lire un rush (touches **J**, **K**, **L** pour reculer, arrêter, avancer — plusieurs appuis sur J ou L accélèrent), poser un point d'entrée et de sortie.
2. **Placer** : envoyer le passage choisi dans la timeline (par glisser-déposer ou par une commande d'insertion).
3. **Ajuster** : raccourcir, allonger, couper, déplacer, jusqu'à ce que chaque coupe tombe juste.

:::histoire{titre="J, K, L : un héritage des machines"}
Le trio J-K-L vient des systèmes de montage professionnels des années 1990 et a été adopté par presque tous les logiciels, dont Resolve et Premiere : il permet de piloter la lecture d'une seule main, comme on le faisait avec la manivelle d'une table de montage, pendant que l'autre main pose les points et coupe.
:::

## Quel logiciel pour quel vidéaste ?

| | DaVinci Resolve | Premiere Pro | CapCut |
|---|---|---|---|
| **Éditeur** | Blackmagic Design (Australie) | Adobe (États-Unis) | ByteDance (Chine) |
| **Modèle** | Version gratuite très complète ; version Studio payante en licence unique | Abonnement Adobe Creative Cloud | Gratuit, fonctions « Pro » payantes |
| **Points forts** | Tout en un : montage, étalonnage (sa spécialité d'origine), effets (Fusion), son (Fairlight) | Standard des agences et de la pub, lien direct avec After Effects et Photoshop | Rapidité, modèles, sous-titres automatiques, formats verticaux, téléphone et ordinateur |
| **Limites** | Demande une machine assez puissante | Coût de l'abonnement ; machine puissante aussi | Moins précis pour les longs projets, moins de contrôle fin sur l'image et le son |
| **Pour qui** | Mariage, documentaire, film d'entreprise, étalonnage exigeant | Agences, publicité, motion design avec After Effects | Réseaux sociaux, contenus rapides, débuts sur téléphone |

:::terrain
**Sur un PC Windows modeste**, la question n'est pas « quel est le meilleur logiciel », mais « lequel tourne correctement sur ma machine ». Blackmagic indique dans les notes de version de Resolve 19 un minimum de **16 Go de mémoire vive** (32 Go si l'on utilise Fusion) et une carte graphique compatible. Si votre ordinateur est plus faible, travaillez avec des **proxies** (copies légères des rushes, voir la leçon suivante), réduisez la résolution d'affichage de la timeline, ou commencez sur CapCut le temps d'économiser pour une meilleure machine. Un bon monteur sur un outil simple bat un mauvais monteur sur un outil puissant.
:::

## Découvrir l'interface

:::logiciel{nom="resolve"}
**DaVinci Resolve est organisé en « pages »**, accessibles par les onglets tout en bas de l'écran, de gauche à droite : **Media** (importer et ranger), **Cut** (montage rapide), **Edit** (montage complet), **Fusion** (effets visuels), **Color** (étalonnage), **Fairlight** (son) et **Deliver** (export). Chaque page est un atelier : on passe de l'une à l'autre au fil du travail, sur le même projet.

Pour ce parcours, travaillez surtout dans la page **Edit**, la plus proche des logiciels classiques :

- en haut à gauche, le **Media Pool** (vos chutiers) ;
- au centre, deux visionneuses : **source** à gauche, **timeline** à droite (si vous n'en voyez qu'une, le mode à une seule visionneuse est activé ; il se change dans le menu d'affichage) ;
- en bas, la **timeline** ;
- à droite, l'**Inspector** (réglages du plan sélectionné : position, échelle, vitesse, volume).

Les projets sont gérés par le **Project Manager**, qui s'ouvre au démarrage : Resolve range les projets dans une base de données, pas dans des fichiers que vous déplacez vous-même. Pour sauvegarder ou transmettre un projet, utilisez l'export de projet (fichier `.drp`) depuis ce gestionnaire.
:::

:::logiciel{nom="premiere"}
**Premiere Pro est organisé en « panneaux »** disposés dans des **espaces de travail** (menu Fenêtre > Espaces de travail). Dans l'espace de montage, vous trouvez :

- le panneau **Projet** (vos chutiers, appelés *bins*) ;
- le **moniteur Source** (le rush ouvert) et le **moniteur Programme** (le film) ;
- le panneau **Montage** (la timeline, appelée *séquence*) ;
- la **barre d'outils** verticale (sélection, outil de coupe, etc.) ;
- le panneau **Options d'effet** (*Effect Controls*) pour régler le plan sélectionné.

Les versions récentes de Premiere Pro affichent en haut de l'écran des modes **Importation**, **Montage** et **Exportation**, qui suivent les étapes du travail. Le projet est un fichier `.prproj` que vous rangez dans le dossier de votre projet.
:::

:::logiciel{nom="capcut"}
**CapCut (version ordinateur)** présente un seul écran :

- en haut à gauche, la bibliothèque de **médias** et des onglets de ressources (audio, texte, autocollants, effets, transitions, filtres) ;
- au centre, le **lecteur** (le film) ;
- à droite, le panneau de **réglages** du plan sélectionné ;
- en bas, la **timeline**, avec une piste principale sur laquelle les plans se collent automatiquement les uns aux autres.

Ce collage automatique (la piste principale « aimantée ») rend CapCut très rapide pour débuter : supprimer un plan referme le trou tout seul. En contrepartie, pour superposer un plan (un plan de coupe au-dessus d'une interview), il faut le placer sur une piste au-dessus.

Sur téléphone, la logique est la même en version verticale : bibliothèque, lecteur, timeline et barre d'outils en bas.
:::

## Votre premier montage, pas à pas

Le but : monter un petit film d'**une minute** à partir d'une dizaine de rushes que vous tournez vous-même (le marché, votre quartier, un ami au travail, une préparation culinaire). Pas d'effets, pas de transitions : seulement des coupes.

### Étape 1 — Préparer le dossier du projet

Avant d'ouvrir le logiciel, créez sur votre disque un dossier par projet, par exemple `2026-11_premier-montage`, avec des sous-dossiers `01_rushes`, `02_audio`, `03_graphismes`, `04_projet`, `05_exports`. Copiez vos rushes dans `01_rushes`. La leçon suivante détaille cette organisation, que tous les professionnels pratiquent sous une forme ou une autre.

### Étape 2 — Créer le projet et importer

:::logiciel{nom="resolve"}
1. Dans le Project Manager, créez un nouveau projet.
2. Avant d'importer, vérifiez les **réglages du projet** (roue dentée en bas à droite) : résolution et cadence de la timeline. Pour des rushes tournés en 25 images par seconde, choisissez 25 ; la cadence d'un projet se change difficilement une fois des médias importés.
3. Page **Media** ou **Edit** : glissez vos fichiers depuis l'explorateur Windows dans le Media Pool. Créez un chutier (clic droit > nouveau chutier) nommé « Rushes ».
:::

:::logiciel{nom="premiere"}
1. Créez un nouveau projet et enregistrez-le dans `04_projet`.
2. Importez vos rushes (mode Importation, ou glisser-déposer dans le panneau Projet).
3. Créez un chutier « Rushes » (icône de dossier en bas du panneau Projet).
4. Pour créer une séquence aux bons réglages, la méthode la plus sûre est de **glisser un rush sur l'icône « Nouvel élément » du panneau Projet** ou de faire un clic droit sur le rush > nouvelle séquence à partir de l'élément : la séquence prend la résolution et la cadence du rush.
:::

:::logiciel{nom="capcut"}
1. Créez un nouveau projet.
2. Cliquez sur **Importer** et choisissez vos rushes, ou glissez-les dans la zone des médias.
3. Le format du projet (horizontal 16:9, vertical 9:16…) se règle dans le lecteur ; par défaut, il s'adapte au premier plan placé dans la timeline. Choisissez-le **avant** de monter si vous visez un format précis.
:::

### Étape 3 — Regarder et choisir

Regardez **tous** vos rushes en entier une première fois, sans rien faire. Puis, pour chacun, marquez le meilleur passage (point d'entrée **I**, point de sortie **O**) et envoyez-le dans la timeline. N'essayez pas encore d'être précis : vous construisez un bout-à-bout.

:::logiciel{nom="resolve"}
Double-cliquez sur un rush du Media Pool pour l'ouvrir dans la visionneuse source. Lisez avec **J/K/L**, marquez **I** et **O**, puis faites glisser l'image de la visionneuse source vers la timeline. Vous pouvez aussi utiliser les boutons d'insertion qui apparaissent au-dessus de la visionneuse de timeline quand on y fait glisser un plan.
:::

:::logiciel{nom="premiere"}
Double-cliquez sur un rush du panneau Projet pour l'ouvrir dans le moniteur Source. Lisez avec **J/K/L**, marquez **I** et **O**, puis glissez l'image du moniteur Source vers la séquence (ou utilisez les boutons Insérer et Recouvrir sous le moniteur Source).
:::

:::logiciel{nom="capcut"}
Cliquez sur un rush pour le prévisualiser, puis glissez-le dans la timeline : il se colle à la suite des autres. Pour n'en garder qu'une partie, placez la tête de lecture et utilisez **Diviser** (le raccourci documenté sur ordinateur est **Ctrl+B** sous Windows), puis supprimez le morceau inutile.
:::

### Étape 4 — Couper et ajuster

Maintenant, travaillez chaque coupe. Pour chaque transition entre deux plans, demandez-vous :

- le premier plan dure-t-il **le temps qu'il faut** pour être compris et ressenti, pas plus ?
- le second commence-t-il **au bon moment** de son action (souvent juste avant que le geste démarre, ou en plein mouvement) ?

:::logiciel{nom="resolve"}
- **A** active l'outil de sélection, **B** l'outil de coupe (*Blade*) : cliquez sur un plan pour le couper à cet endroit, puis revenez avec **A**.
- Pour raccourcir un plan, glissez son bord gauche ou droit. Le mode de **trim** (touche **T**) permet de raccourcir un plan en décalant automatiquement la suite du film.
- Pour supprimer un morceau **et** refermer le vide, sélectionnez-le et utilisez la suppression avec décalage (*ripple delete*) ; vérifiez son raccourci dans le menu de personnalisation du clavier (Resolve > Keyboard Customization), car il varie selon les versions et les claviers.
:::

:::logiciel{nom="premiere"}
- **V** active l'outil de sélection, **C** l'outil *Cutter* (rasoir) : cliquez sur un plan pour le couper.
- **Ctrl+K** ajoute une coupe à l'endroit de la tête de lecture, sans changer d'outil.
- **Q** et **W** raccourcissent le plan jusqu'à la tête de lecture (par le début ou par la fin) en refermant le vide : c'est le geste le plus rapide pour « nettoyer » une coupe.
- Les raccourcis se consultent et se modifient dans Édition > Raccourcis clavier.
:::

:::logiciel{nom="capcut"}
- Glissez le bord d'un plan pour le raccourcir : sur la piste principale, la suite se décale toute seule.
- **Ctrl+B** coupe le plan sélectionné à la tête de lecture.
- La liste complète des raccourcis est accessible depuis l'icône clavier de la fenêtre de montage ; ils sont personnalisables.
:::

### Étape 5 — Le son

Même sans musique, écoutez votre montage : le son direct de chaque plan change brutalement à chaque coupe ? Baissez légèrement les plans trop forts, et posez éventuellement une ambiance continue (le bruit du marché, la rue) sous l'ensemble pour lier les plans. Le son a son propre module dans ce parcours ; pour l'instant, visez simplement l'absence de saut gênant.

### Étape 6 — Exporter

Exportez une version en **H.264** (MP4), à la résolution de la timeline, pour la regarder sur votre téléphone. La leçon « Exporter et livrer » détaille les formats ; pour l'instant :

:::logiciel{nom="resolve"}
Page **Deliver** : choisissez un préréglage (par exemple *H.264 Master* ou un préréglage YouTube), le dossier `05_exports`, puis **Add to Render Queue** et **Render All**.
:::

:::logiciel{nom="premiere"}
Mode **Exportation** : choisissez le préréglage H.264 adapté (par exemple « Correspondance avec la source – Débit élevé »), le dossier `05_exports`, puis **Exporter**.
:::

:::logiciel{nom="capcut"}
Bouton **Exporter** en haut à droite : choisissez la résolution, la cadence, le format MP4 et le dossier `05_exports`.
:::

## Regarder son premier montage comme un professionnel

Regardez votre film **trois fois** :

1. **Une fois en entier, sans vous arrêter**, comme un spectateur. Notez seulement les moments où votre attention a décroché.
2. **Une fois avec un carnet** : pour chaque coupe, notez si elle vous a gêné.
3. **Une fois le lendemain**, sur votre téléphone, avec un ami qui ne connaît pas les rushes. Ne commentez pas : regardez son visage.

Les moments où l'attention décroche sont presque toujours des plans **trop longs**. Les coupes qui gênent sont presque toujours des **raccords** mal choisis : c'est le sujet du module suivant.

:::creativite
Remontez votre minute **dans un deuxième logiciel** (par exemple CapCut si vous avez commencé sur Resolve). Notez ce qui est plus rapide, ce qui est plus précis, ce qui vous manque. Beaucoup de professionnels utilisent plusieurs logiciels selon le projet : un montage long dans Resolve ou Premiere, des déclinaisons verticales rapides dans CapCut.
:::

:::erreurs
- **Importer avant de régler la cadence du projet** : un projet en 30 images par seconde avec des rushes en 25 produit des saccades.
- **Déplacer ou renommer les rushes** après l'import : médias « hors ligne », plans rouges ou noirs.
- **Commencer par les transitions et la musique** au lieu de construire le récit par des coupes.
- **Apprendre cinquante raccourcis d'un coup** : apprenez-en cinq (J, K, L, I, O), puis ajoutez-en un par semaine.
- **Monter sur un écran de téléphone pour un film destiné à un grand écran**, ou l'inverse, sans jamais vérifier le résultat dans les conditions réelles de diffusion.
:::

:::exercice
- [ ] Installez le logiciel de votre choix et repérez ses zones : chutiers, moniteurs, timeline, réglages.
- [ ] Créez l'arborescence de dossiers du projet.
- [ ] Tournez une dizaine de plans d'une minute de vie réelle.
- [ ] Montez votre film d'une minute, sans effet ni transition.
- [ ] Exportez-le en H.264 et regardez-le trois fois selon la méthode ci-dessus.
- [ ] Notez les trois coupes qui vous gênent le plus : vous les corrigerez après le module « Langage ».
:::

::media{id="montage-logiciels-demo-ecole" legende="Démonstration : premier montage dans le logiciel de l'école"}

:::projet{duree="3 h"}
**Projet du module « Outils » : une minute de vie.** Remettez votre film d'une minute (MP4) et une capture d'écran de votre timeline.

Grille d'évaluation (sur 20) :
- Organisation du projet et des fichiers (dossiers, noms, chutiers) : 4 points
- Choix des plans (chaque plan a une raison d'être, aucun plan en double) : 5 points
- Durées (aucun plan trop long, aucun plan illisible) : 5 points
- Son sans saut gênant : 3 points
- Export conforme (H.264, bonne résolution, bonne cadence) : 3 points
:::

## Sources et pour aller plus loin

- Blackmagic Design, notes de version de DaVinci Resolve 19 (configuration minimale sous Windows : 16 Go de mémoire, 32 Go avec Fusion) et manuel de référence de DaVinci Resolve (pages Media, Cut, Edit, Fusion, Color, Fairlight, Deliver).
- Adobe, aide de Premiere Pro : « Raccourcis clavier par défaut » (outil Sélection V, outil Cutter C, J/K/L) et documentation sur les modes Importation, Montage et Exportation.
- CapCut, pages d'aide sur la division des plans (Ctrl+B sur ordinateur) et les raccourcis personnalisables.
- Les raccourcis peuvent changer selon les versions et la langue du clavier (AZERTY) : vérifiez toujours dans le menu des raccourcis de votre logiciel.
