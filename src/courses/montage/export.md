Le film est terminé quand il est **livré dans le bon format, au bon endroit, et qu’il se lit sans problème** chez le client : téléphone, réseau social, télévision, écran géant d’une salle de réception. Cette leçon vous apprend à choisir les réglages d’export et à organiser la livraison.

## Les notions à maîtriser

- **Conteneur** : le « paquet » du fichier (`.mp4`, `.mov`, `.mxf`). Il contient la vidéo, le son et des métadonnées.
- **Codec** : la façon dont l’image est compressée (H.264, H.265, ProRes, DNxHR…). Le conteneur ne dit pas tout : un `.mov` peut contenir du H.264 ou du ProRes.
- **Résolution et cadence** : celles du projet (ne convertissez pas sans raison).
- **Débit** : plus il est élevé, meilleure est l’image… et plus le fichier est lourd.
- **Son** : en général AAC pour la diffusion en ligne, en 48 kHz.

## Les livrables courants

| Destination | Format conseillé (point de départ) | Remarques |
|---|---|---|
| **Réseaux sociaux (vertical)** | MP4 · H.264 · 1080 × 1920 · cadence du projet | les plateformes recompressent : partez d’un fichier de bonne qualité |
| **YouTube, Vimeo** | MP4 · H.264 ou H.265 · résolution du projet (HD ou UHD) | débit confortable ; Resolve propose des préréglages |
| **Client (mariage)** | MP4 · H.264 · HD ou UHD | lisible partout, sur téléviseur, ordinateur, téléphone |
| **Projection en salle, écran LED** | selon le prestataire technique | demandez **avant** : résolution de l’écran, format, support (clé USB, ordinateur) |
| **Master d’archive** | codec de haute qualité (ProRes ou DNxHR selon la compatibilité) | fichier lourd, pour réexporter plus tard sans perte |
| **Télévision** | selon la fiche technique de la chaîne | normes de sonie et de formats imposées |

Le **H.264** reste le format le plus universellement lisible ; le **H.265** donne des fichiers plus petits à qualité égale mais n’est pas lu partout (vieux téléviseurs, certains ordinateurs). En cas de doute pour un client, **H.264**.

### Les préréglages de Resolve
La page **Exportation** propose des préréglages (YouTube, Vimeo, H.264…). Partez d’un préréglage, vérifiez résolution, cadence, débit et son, puis **enregistrez vos propres préréglages** pour chaque type de livrable.

## La vérification avant livraison

Avant d’envoyer quoi que ce soit, **regardez le fichier exporté** en entier (pas le projet dans le logiciel) :

- [ ] Image : pas d’image noire, de plan oublié, de titre avec une faute, de flash blanc entre deux plans.
- [ ] Son : présent sur toute la durée, pas de saturation, voix intelligibles, musique à la bonne place.
- [ ] Sonie mesurée selon la destination.
- [ ] Format, résolution, cadence, durée conformes à la commande.
- [ ] Lecture testée sur **un téléphone** et, si possible, sur un **téléviseur** (clé USB).
- [ ] Nom de fichier propre : `Client_Projet_Version_Format.mp4` (par exemple `Awa-Yao_Film-mariage_V2_1080p.mp4`).

## Livrer au client

- **Lien de téléchargement** (service de transfert ou stockage en ligne) : rapide, garde la qualité. Indiquez la **date d’expiration** du lien.
- **Clé USB** ou disque, dans un bel emballage, pour les mariages : un objet que la famille garde, lisible sur le téléviseur du salon (testez le format de la clé et la lecture).
- **Pas d’envoi en vidéo par messagerie** pour le fichier final : il est recompressé (envoyez en document ou par lien).
- **Versions** : numérotez (V1, V2…) et tenez une liste des modifications demandées. Précisez dans le contrat le **nombre de séries de modifications** incluses.

## Archiver

À la fin du projet, gardez : le master d’archive, les livrables, le projet, la musique et sa licence, les graphismes, et les rushes utiles (ou tous, selon votre contrat et votre stockage). Règle **3-2-1** ; notez dans votre suivi où se trouve chaque archive.

:::retenir
- **Conteneur ≠ codec** ; **H.264** en cas de doute pour un client.
- Un **préréglage** par type de livrable ; un **master d’archive** de haute qualité.
- **Regarder le fichier exporté en entier** et le tester sur téléphone et téléviseur.
- **Lien ou clé**, jamais la vidéo finale envoyée compressée par messagerie ; **versions numérotées**.
:::

:::terrain
**Les écrans des salles de réception.** De plus en plus de mariages et d’événements diffusent des films sur des écrans géants ou des téléviseurs pendant la réception. Demandez à l’avance au technicien : la résolution de l’écran, le format accepté, le support (clé USB, ordinateur, câble) — et apportez **deux supports** avec deux formats (H.264 HD et le format demandé). Testez sur place avant l’arrivée des invités.
:::

:::erreurs
- **Exporter en H.265** pour un client dont le téléviseur ne le lit pas.
- **Livrer sans avoir regardé le fichier exporté**.
- **Noms de fichiers** du type `final_final_vraimentfinal.mp4`.
- **Modifications illimitées** non prévues au contrat.
:::

:::exercice
**Mes préréglages de livraison.**

- [ ] Créez dans Resolve vos préréglages : réseaux verticaux, YouTube HD, client HD H.264, master d’archive.
- [ ] Exportez une même séquence avec chacun ; notez poids et qualité.
- [ ] Testez la lecture de la version client sur un téléphone et un téléviseur.
:::
