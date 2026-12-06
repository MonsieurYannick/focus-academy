Le film est terminé quand il est **livré dans le bon format, au bon endroit, et qu'il se lit sans problème** chez le client : téléphone, réseau social, télévision, écran géant d'une salle de réception. Un très bon montage livré dans un fichier illisible, trop lourd, mal nommé ou avec un son saturé laisse au client le souvenir d'un travail d'amateur.

Cette leçon vous apprend ce que contient vraiment un fichier vidéo, comment choisir les réglages d'export selon la destination, comment vérifier avant d'envoyer, et comment livrer et archiver comme un professionnel.

## Ce que contient un fichier vidéo

:::definition{terme="Conteneur"}
Le « paquet » du fichier, reconnaissable à son extension : `.mp4`, `.mov`, `.mxf`. Il contient une ou plusieurs pistes vidéo, des pistes son, parfois des sous-titres, et des métadonnées (date, cadence, timecode).
:::

:::definition{terme="Codec"}
La méthode de compression de l'image ou du son : **H.264** (aussi appelé AVC), **H.265** (HEVC), **ProRes**, **DNxHR**, **AAC** pour le son… Le conteneur ne dit pas tout : un `.mov` peut contenir du H.264 ou du ProRes.
:::

:::definition{terme="Débit (bitrate)"}
La quantité de données par seconde, en mégabits par seconde (Mb/s). À codec égal, plus le débit est élevé, meilleure est l'image, et plus le fichier est lourd. Ordre de grandeur utile : un fichier de 10 Mb/s pèse environ 75 Mo par minute (10 mégabits = 1,25 mégaoctet par seconde).
:::

:::definition{terme="Codec de diffusion et codec intermédiaire"}
Un codec de **diffusion** (H.264, H.265) compresse fortement en s'appuyant sur les images voisines : fichiers légers, parfaits pour regarder, moins confortables pour retravailler. Un codec **intermédiaire** (ProRes, DNxHR) compresse chaque image séparément : fichiers lourds, qualité élevée, idéal pour un master ou un échange entre logiciels.
:::

:::histoire{titre="Du négatif coupé au fichier envoyé par lien"}
Pendant près d'un siècle, livrer un film voulait dire tirer des copies sur pellicule et les transporter jusqu'aux salles. La télévision a ajouté les cassettes vidéo, avec des formats professionnels différents selon les époques et les pays. Les années 1990 voient naître le montage numérique et la compression vidéo moderne. La norme H.264 est publiée en 2003 et devient, avec l'essor des sites de vidéo en ligne et des téléphones, le format le plus lu au monde ; H.265 lui succède en 2013, plus efficace mais moins universellement lu. Aujourd'hui, la « copie » d'un film est un fichier, et la livraison un lien ou une clé USB.
:::

## Les réglages qui comptent

| Réglage | Règle de base |
|---|---|
| **Résolution** | Celle du projet ou celle demandée (1920 × 1080, 3840 × 2160, 1080 × 1920 en vertical). Ne pas agrandir une image : on ne crée pas de détail. |
| **Cadence** | Celle du projet (25 i/s chez nous, en 50 Hz). Ne jamais convertir sans raison : les conversions créent des saccades. |
| **Codec** | H.264 pour la diffusion et les clients ; H.265 si la destination le lit ; ProRes ou DNxHR pour le master. |
| **Débit** | Suffisant pour la destination (voir le tableau suivant). En cas de doute, plus haut plutôt que plus bas pour les fichiers qui seront recompressés par une plateforme. |
| **Son** | AAC, 48 kHz, stéréo, à un débit confortable (souvent 320 kb/s) pour la diffusion ; non compressé (PCM) pour un master. |
| **Sonie** | Selon la destination (leçon « Sound design et mixage »). |

## Les livrables courants

| Destination | Point de départ conseillé | Remarques |
|---|---|---|
| **Réseaux (vertical)** | MP4 · H.264 · 1080 × 1920 · cadence du projet | les plateformes recompressent : partez d'un fichier de bonne qualité |
| **YouTube, Vimeo** | MP4 · H.264 (ou H.265) · résolution du projet | YouTube publie des réglages recommandés (débits par résolution et cadence) dans son aide : consultez la page à jour avant un export important |
| **Client (mariage, entreprise)** | MP4 · H.264 · HD ou UHD | lisible partout : téléviseur, ordinateur, téléphone |
| **Projection en salle, écran LED** | selon le prestataire technique | demandez **avant** : résolution de l'écran, format, support (clé USB, ordinateur) |
| **Master d'archive** | ProRes 422 HQ ou DNxHR HQ (selon vos logiciels) | fichier lourd, pour réexporter plus tard sans perte |
| **Télévision** | selon la fiche technique de la chaîne | normes de sonie, de formats et de marges imposées |

Le **H.264** reste le format le plus universellement lisible. Le **H.265** donne des fichiers plus petits à qualité égale, mais n'est pas lu partout (vieux téléviseurs, certains ordinateurs). En cas de doute pour un client : **H.264**.

:::logiciel{nom="resolve"}
Allez sur la page **Deliver** (la dernière, en bas de l'écran). Choisissez un préréglage (YouTube, Vimeo, H.264, ProRes…), réglez la plage à exporter (toute la timeline ou entre les points d'entrée et de sortie), vérifiez résolution, cadence, codec, débit et son, choisissez le dossier et le nom, puis cliquez sur **Add to Render Queue** et lancez le rendu. Enregistrez vos réglages comme préréglage personnalisé pour chaque type de livrable.
:::

:::logiciel{nom="premiere"}
Ouvrez l'onglet **Exporter** en haut de l'écran (ou utilisez le raccourci Ctrl+M sous Windows). Choisissez un préréglage ou un format (H.264, HEVC, Apple ProRes…), vérifiez la vidéo, le son et la plage exportée, puis exportez directement ou envoyez la file vers Media Encoder pour exporter plusieurs versions à la suite. Enregistrez vos préréglages.
:::

:::logiciel{nom="capcut"}
Cliquez sur **Exporter**, en haut à droite. Réglez la résolution, la cadence, le débit (ou la qualité) et le format. Vérifiez que la cadence correspond à celle de vos images, et que le titre du fichier est propre. Les options avancées (codec, débit précis) varient selon les versions.
:::

:::astuce{titre="Un master, puis des déclinaisons"}
Exportez d'abord un **master** de haute qualité. Faites ensuite toutes les versions (réseaux, client, extraits) à partir de la timeline ou du master. Si le client demande une nouvelle version dans six mois, vous repartirez du master, pas d'un MP4 déjà compressé.
:::

## La vérification avant livraison

Avant d'envoyer quoi que ce soit, **regardez le fichier exporté** en entier, et non le projet dans le logiciel. Les erreurs d'export (image noire, plan oublié hors de la plage, son décalé) n'apparaissent que dans le fichier.

:::exercice
- [ ] Image : pas d'image noire, de plan oublié, de flash entre deux plans, de titre avec une faute.
- [ ] Son : présent sur toute la durée, pas de saturation, voix intelligibles, musique à la bonne place.
- [ ] Sonie mesurée selon la destination.
- [ ] Format, résolution, cadence et durée conformes à la commande.
- [ ] Lecture testée sur **un téléphone** et, si possible, sur un **téléviseur** (clé USB).
- [ ] Nom de fichier propre : `Client_Projet_Version_Format.mp4` (par exemple `Awa-Yao_Film-mariage_V2_1080p.mp4`).
:::

## Livrer au client

- **Lien de téléchargement** (service de transfert ou stockage en ligne) : rapide, la qualité est conservée. Indiquez la **date d'expiration** du lien.
- **Clé USB** ou disque, dans un bel emballage, pour les mariages : un objet que la famille garde et peut lire sur le téléviseur du salon. Testez le format de la clé et la lecture sur un téléviseur.
- **Pas d'envoi de la vidéo finale par messagerie** comme une vidéo ordinaire : elle est fortement recompressée. Envoyez-la en document ou par lien.
- **Versions** : numérotez (V1, V2…) et tenez la liste des modifications demandées. Le contrat précise le **nombre de séries de corrections** incluses.
- **Livraison accompagnée** : un court message qui liste les fichiers, leur usage (« version pour Instagram », « version pour la télévision ») et les droits accordés.

:::terrain
**Les écrans des salles de réception.** De plus en plus de mariages et d'événements diffusent des films sur des écrans géants ou des téléviseurs pendant la réception. Demandez à l'avance au technicien la résolution de l'écran, le format accepté et le support (clé USB, ordinateur, câble), et apportez **deux supports** avec deux formats (H.264 HD et le format demandé). Testez sur place avant l'arrivée des invités.
:::

:::terrain
**Les connexions lentes.** Un fichier de plusieurs gigaoctets peut prendre des heures à envoyer. Lancez l'envoi la nuit, utilisez un service qui reprend un transfert interrompu, et prévoyez en plus une version légère pour la validation rapide (720p, débit modéré). Pour la livraison finale, la clé USB reste parfois la solution la plus sûre.
:::

## Archiver

À la fin du projet, gardez : le master d'archive, les livrables, le projet, la musique et sa licence, les graphismes, et les rushes utiles (ou tous, selon votre contrat et votre stockage). Appliquez la règle **3-2-1** : trois copies, sur deux supports différents, dont une hors de votre bureau. Notez dans votre tableau de suivi où se trouve chaque archive.

:::creativite
- **Le kit de livraison** : un dossier soigné avec le film, une affiche ou une vignette, trois extraits pour les réseaux et les photos du tournage. Le client le partage, et votre nom circule.
- **La vignette** (image de couverture) choisie et travaillée : sur les plateformes, elle décide souvent si l'on clique.
- **Les sous-titres** livrés en fichier séparé (.srt) en plus d'une version incrustée : le client pourra les utiliser partout.
:::

:::erreurs
- **Exporter en H.265** pour un client dont le téléviseur ne le lit pas.
- **Convertir la cadence** sans raison : saccades.
- **Livrer sans avoir regardé le fichier exporté**.
- **Noms de fichiers** du type `final_final_vraimentfinal.mp4`.
- **Envoyer la vidéo finale comme une vidéo de messagerie** : recompression.
- **Ne garder aucun master** : impossible de refaire une version propre plus tard.
- **Modifications illimitées** non prévues au contrat.
:::

:::exercice
- [ ] Créez vos préréglages : réseaux verticaux, YouTube HD, client HD H.264, master d'archive.
- [ ] Exportez une même séquence d'une minute avec chacun ; notez le poids et comparez la qualité.
- [ ] Calculez le poids attendu d'un film de 10 minutes à 12 Mb/s, puis vérifiez avec un vrai export.
- [ ] Testez la lecture de la version client sur un téléphone et sur un téléviseur.
- [ ] Rédigez votre message type de livraison (fichiers, usages, droits, durée du lien).
:::

::media{id="montage-export-ecole" legende="Démonstration de l'école : exporter un master et ses déclinaisons, puis vérifier avant d'envoyer"}

:::projet{duree="3 h"}
**Projet du module « Finir et livrer » : le dossier de livraison complet.** Reprenez le film de 2 minutes du module « Raconter » et livrez-le comme à un vrai client :

- un master d'archive ;
- une version client H.264 HD ;
- une version verticale 9:16 pour les réseaux ;
- un extrait de 15 secondes ;
- un fichier de sous-titres .srt ;
- un message de livraison et une fiche qui indique, pour chaque fichier : codec, résolution, cadence, débit, sonie mesurée, poids ;
- la preuve que chaque fichier a été regardé en entier (une ligne de vérification par fichier).

Grille (sur 20) : conformité technique des fichiers (8), vérification et absence d'erreurs (5), clarté du message et de la fiche (4), organisation et nommage (3).
:::

## Sources et pour aller plus loin

- Union internationale des télécommunications, recommandation H.264 (2003) et H.265 (2013).
- Aide YouTube, page « Paramètres d'encodage recommandés pour la mise en ligne ».
- Documentation officielle : Blackmagic Design (page Deliver de DaVinci Resolve), Adobe (exportation dans Premiere Pro et Media Encoder), CapCut.
- Apple, livre blanc sur les codecs ProRes ; Avid, documentation sur DNxHR.
