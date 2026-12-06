**Objectifs du module 8.** À la fin, vous saurez : expliquer ce que contient un RAW ; choisir entre RAW, JPEG et HEIF selon l’usage ; construire une arborescence et une convention de nommage professionnelles ; choisir entre catalogue et fichiers annexes ; comprendre les métadonnées et les mots-clés dès l’import.

## RAW, JPEG, HEIF : ce qui se joue vraiment

Trois définitions simples pour commencer :

- **JPEG** : un fichier **déjà traité et compressé** par l’appareil. Léger et rapide à partager, mais il laisse peu de liberté en retouche.
- **RAW** : le fichier **brut issu du capteur**. Il offre une grande latitude sur la balance des blancs et l’exposition, mais il est lourd et doit être « développé ».
- **HEIF/HEIC** : un format moderne utilisé par de nombreux téléphones. Bonne qualité pour une taille réduite, compatibilité parfois moins simple.

Le tableau technique :

| Critère | RAW | JPEG | HEIF/HEIC |
|---|---|---|---|
| Nature du fichier | Données brutes du capteur + métadonnées (« cuisson » différée) | Image cuite : traitée et compressée par le boîtier | Image cuite, compression plus efficace |
| Profondeur | 12 à 16 bits par canal | 8 bits | 8 ou 10 bits |
| Latitude d’exposition | ± 2 à 5 IL selon le capteur | ± 0,5 à 1 IL | ± 1 IL |
| Balance des blancs | Modifiable sans perte | Définitive | Modifiable en partie |
| Taille de fichier | 20 à 100 Mo et plus | 5 à 20 Mo | 3 à 8 Mo |
| Compatibilité | Logiciels dédiés | Universelle | Bonne sur les appareils récents |
| Usage | Tout travail sérieux, client, tirage | Diffusion rapide, envoi presse, longue rafale | Smartphone, amateur nomade |

Les valeurs de latitude et de taille sont des **ordres de grandeur** : elles varient selon le capteur, la définition et la compression choisie.

**Quel format utiliser ?**

- Pour apprendre, livrer vite ou partager depuis un téléphone : le **JPEG** peut suffire.
- Pour une séance, une lumière difficile, un événement ou une retouche poussée : **RAW**, éventuellement **RAW + JPEG**.
- Pour une prestation importante : conservez les RAW, les exports finaux **et** le projet de retouche (catalogue ou session).

:::erreurs
- **Surexposer en RAW « parce qu’on corrigera »** : au-delà d’environ +2 à +3 IL selon le capteur, les hautes lumières écrêtées sont perdues pour de bon.
- **Sous-exposer de 3 IL** : la correction fera apparaître du bruit, des dominantes et une perte de contraste dans les ombres.
- **Ignorer le logiciel qui lit vos RAW** : deux dématriceurs ne rendent pas le même RAW de la même façon. Comparez avant de vous engager dans un flux de travail.
:::

### Sous le capot d’un RAW

Un fichier RAW contient :

- les **données linéaires du capteur** : une seule valeur par photosite, sous une mosaïque de filtres colorés. D’où l’étape de **dématriçage**, qui reconstitue trois canaux (rouge, vert, bleu) par pixel ;
- les **métadonnées EXIF** de la prise de vue (réglages, date, objectif) ;
- un **aperçu JPEG intégré**, celui que montrent l’écran arrière et votre système ;
- le ou les **profils de couleur** du boîtier ;
- parfois des informations de **correction optique**.

Un RAW n’est donc pas une image : c’est une **partition** qu’un logiciel interprète. Le même RAW ouvert dans deux logiciels peut donner deux images différentes sans qu’aucun réglage n’ait été touché (voir le module 9).

:::astuce{titre="Ce que montre l’écran arrière"}
L’histogramme et l’aperçu de l’appareil sont calculés sur ce **JPEG intégré**, avec le style d’image choisi. Ils sont donc un peu plus pessimistes ou optimistes que le RAW réel. Un style d’image neutre et peu contrasté rend l’histogramme plus proche du fichier brut.
:::

## Arborescence et nommage : la discipline qui sauve des heures

Arborescence de référence (exemple) :

```
/PHOTOS
  /2026
    /2026-03-14_NDouci_Client-Mairie_Portraits-Institutionnels
      /01-IMPORT-RAW
      /02-SELECTION
      /03-DEVELOPPES
      /04-EXPORTS-WEB-2048
      /05-EXPORTS-TIRAGE-TIFF
      /99-ARCHIVES
    /2026-03-22_Abidjan_Mariage_A-et-K
      ...
/FACTURES-CLIENTS
/CHARTES-ET-MODELES
/CATALOGUES-LIGHTROOM
```

**Convention de nommage** : `AAAA-MM-JJ_Lieu_Client_Type_Numero.extension`
Exemple : `2026-03-14_Plateau_ClientMairie_Portrait_0007.NEF`

Pour un petit événement, la forme courte suffit : `2026-09-22_Anniversaire_NomClient`.

**Pourquoi ?** Un fichier nommé `DSC_0483` est introuvable dans six mois. Un fichier daté et décrit se retrouve par recherche en quelques secondes. Le client qui demande « la photo du maire devant le drapeau, en avril » doit obtenir une réponse immédiate.

:::astuce{titre="Les mots-clés sont votre moteur de recherche"}
Attribuez **5 à 10 mots-clés** par séance sélectionnée : lieu, personnes, type, ambiance, usage autorisé. Un catalogue de 100 000 images sans mots-clés est un cimetière ; un catalogue de 5 000 images bien indexées est un outil de travail immédiatement exploitable.
:::

## Le catalogue et les logiciels : les deux écoles

| École | Principe | Exemples | Avantages | Contraintes |
|---|---|---|---|---|
| **Catalogue** (base de données) | Vos réglages sont stockés dans un catalogue ; les fichiers restent sur le disque | Lightroom Classic, Capture One, ON1 | Recherche, collections, synchronisation, copies virtuelles d’un même fichier | Dépendance au catalogue : le sauvegarder est vital |
| **Fichier annexe** (*sidecar*) | Les réglages sont écrits dans un fichier `.xmp` à côté du RAW | Camera Raw, DxO, darktable | Portable, indépendant, lisible par d’autres outils | Pas de recherche globale, gestion manuelle |

Côté logiciels, selon le besoin :

| Besoin | Smartphone | Ordinateur |
|---|---|---|
| Développement et retouche simple | Lightroom Mobile, Snapseed | Lightroom Classic, Lightroom, Capture One |
| Retouche locale avancée | Lightroom Mobile, Photoshop Express | Photoshop, Affinity Photo, Capture One |
| Visuels avec texte | Canva | Canva, Photoshop, Affinity Photo |

:::astuce{titre="Attention : le risque numéro un du catalogue"}
Si votre catalogue Lightroom ou Capture One est perdu, vos fichiers survivent, mais **votre travail disparaît** : tri, réglages, collections, mots-clés. Sauvegardez le catalogue après chaque session et activez les **sauvegardes automatiques** du logiciel, en gardant plusieurs versions. Pour plus de sûreté, activez aussi l’écriture des métadonnées dans les fichiers `.xmp` : c’est une double sécurité.
:::

:::retenir
Le RAW est un **négatif numérique** : une partition, pas une image. Il pardonne des erreurs d’exposition, mais pas un écrêtage sévère. Rangez par date et par séance, nommez pour pouvoir chercher, indexez avec des mots-clés. Le catalogue est le cerveau du système : il se sauvegarde comme les fichiers.
:::
