En photographie de produit, la retouche n’embellit pas un visage : elle **nettoie, isole, uniformise et assemble**. Elle doit rester **fidèle** au produit : le client doit recevoir exactement ce qu’il a vu. Cette leçon vous apprend le flux de retouche d’un catalogue et d’un packshot publicitaire dans **Photopea** (gratuit) ou Photoshop.

## Le flux de travail

1. **Développement** (Camera Raw dans Photopea : Filtre › Camera Raw) : balance des blancs sur la carte grise de la séance, exposition, hautes lumières ; **mêmes réglages pour toute la série** prise dans la même lumière.
2. **Nettoyage** : poussières, traces de doigts, rayures, fils, étiquettes de prix, défauts d’emballage.
3. **Détourage** si le produit doit être isolé.
4. **Fond** : blanc pur, couleur unie ou transparence (PNG).
5. **Ombre** : ombre de contact réelle conservée ou ombre recréée.
6. **Corrections locales** : reflets, contraste d’une étiquette, netteté du logo.
7. **Couleur** : vérification par rapport au produit réel et aux références de la marque.
8. **Export** aux formats demandés, nommés par référence.

## Nettoyer

- Travaillez **sur un calque vide**, à 100 %, de haut en bas (comme pour la peau, parcours Retouche, leçon « Nettoyer sans effacer »).
- **Correcteur** pour les poussières sur les surfaces unies ; **tampon** près des bords et des lettres (le correcteur bave sur les contours nets).
- Les **lignes droites** (bords d’une boîte, d’une étiquette) se réparent au tampon, en suivant la ligne.
- Ne supprimez jamais une caractéristique réelle du produit (une texture, un défaut de conception) : c’est tromper le client.

## Détourer

Le détourage isole le produit de son fond :

- **Outil plume** (tracé vectoriel) : la méthode la plus précise pour les bords nets (boîtes, flacons, bouteilles). Lente au début, rapide avec l’entraînement.
- **Baguette magique** (ou autre outil de sélection automatique proposé par votre logiciel) sur un fond uni bien éclairé : rapide, à vérifier et corriger au masque.
- **Masque de calque** plutôt que suppression des pixels : on peut corriger le contour à tout moment.
- **Les bords** : ni trop durs (découpe artificielle), ni flous ; un contour légèrement progressif d’un ou deux pixels paraît naturel.
- **Cheveux, fourrures, franges** : plus difficiles ; un fond très contrasté à la prise de vue facilite tout.

**Le meilleur détourage est celui qu’on n’a pas à faire** : un fond blanc bien éclairé à la prise de vue (leçon « Photo de produits pour l’e-commerce ») donne souvent un fond déjà presque pur, qu’un simple réglage de courbe ou de niveaux termine.

## Le fond blanc pur

1. Vérifiez à la **pipette** : le fond doit être à 255, 255, 255.
2. Si le fond est gris clair : **calque de réglage Niveaux ou Courbes** masqué sur le fond, ou remplissage blanc sous le produit détouré.
3. **Gardez l’ombre de contact** (ou recréez-la : un pinceau noir très doux à faible opacité sous le produit, en mode Produit) : un produit sans ombre flotte.
4. Vérifiez la **régularité** sur toute la série : tous les fonds au même blanc, tous les produits à la même taille dans le cadre et à la même position.

## Les assemblages publicitaires

En publicité, une image finale assemble souvent plusieurs prises (parcours Photo, leçon « Le packshot publicitaire ») :

- une prise pour le **corps** du flacon, une pour l’**étiquette** sans reflet, une pour le **bouchon** ;
- des prises à des **mises au point** différentes (empilement) ;
- un **fond** photographié séparément.

Méthode : calques superposés, **masques** pour ne garder que la meilleure partie de chaque prise, raccords vérifiés à 200 %. L’appareil sur trépied et l’objet immobile entre les prises sont indispensables.

## La fidélité des couleurs

- Comparez l’écran au **produit réel**, à la lumière du jour, avant de livrer.
- Pour une marque, demandez ses **références de couleur** et comparez.
- **Ne saturez pas** « pour faire joli » : les retours clients coûtent plus cher que l’effet.
- Exportez en **sRVB** pour le web (parcours Retouche, leçon « Accentuer, exporter, livrer »).

## Gagner du temps sur un catalogue

- **Actions** (Photoshop permet d’enregistrer une suite d’opérations) : recadrage au bon format, fond blanc, export. Photopea n’a pas de panneau Actions : notez votre suite d’étapes dans une fiche et partez toujours du même modèle PSD.
- **Modèle** de document au format de la boutique, avec repères de marges.
- **Nommage** : référence produit + vue (`REF1234_face.jpg`, `REF1234_dos.jpg`).

:::retenir
- Flux : **développement commun → nettoyage → détourage → fond → ombre → corrections locales → couleur → export**.
- **Plume et masques** pour détourer ; le meilleur détourage est **un fond bien éclairé à la prise de vue**.
- **Fond à 255**, **ombre de contact** conservée, série **régulière**.
- **Assemblages** par calques et masques pour les packshots publicitaires.
- **Fidélité** : comparer au produit réel, jamais de couleur « améliorée ».
:::

:::erreurs
- **Effacer le fond à la gomme** : impossible de corriger le contour ensuite.
- **Produit qui flotte** sans aucune ombre.
- **Fonds de blancs différents** d’un produit à l’autre.
- **Supprimer un défaut réel du produit** : retours et mauvais avis.
:::

:::atelier{duree="3 h"}
**Un catalogue de cinq produits, retouché.**

1. Reprenez cinq produits photographiés sur fond blanc.
2. Développez-les avec les mêmes réglages.
3. Nettoyez, détourez à la plume l’un d’eux, blanchissez les fonds, gardez ou recréez les ombres.
4. Enregistrez une action pour le recadrage et l’export, appliquez-la aux cinq.
5. Comparez chaque image au produit réel.
:::

:::exercice
**L’assemblage.**

- [ ] Photographiez un flacon en deux prises : une pour le corps, une pour l’étiquette sans reflet.
- [ ] Assemblez-les par masque dans Photopea.
- [ ] Vérifiez les raccords à 200 %.
:::
