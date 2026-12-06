**Objectifs du module 15.** Concevoir et animer des titres et des habillages graphiques ; appliquer les principes d’animation (images clés, accélérations) ; comprendre le compositing (calques, masques, modes de fusion) ; réussir une incrustation sur fond vert ; stabiliser, suivre et nettoyer une image ; livrer des animations conformes à la charte d’un client.

## Typographie et habillage : les règles du métier

- **Hiérarchie** : un titre, un sous-titre, une mention. Jamais trois polices : **deux suffisent** (une pour les titres, une pour les textes).
- **Lisibilité** : un titre fait au moins **5 % de la hauteur de l’image**, un sous-titre au moins **2,5 %** ; contraste suffisant (texte clair sur fond sombre, ou l’inverse).
- **Zone de sécurité** : gardez **10 % de marge** autour du texte. Les bords de certains écrans et les interfaces des applications (boutons, descriptions) mangent les bords.
- **Durée d’affichage** : **2 secondes** minimum pour un mot seul, **3 à 4 s** pour un titre, **4 à 6 s** pour un bandeau.
- **Position fixe** : dans une série de vidéos, chaque élément d’habillage est placé **exactement au même endroit**. Un écart de 10 pixels se voit tout de suite.
- **Charte du client** : couleurs (codes hexadécimaux), polices, logo en **fichier vectoriel**, jamais un JPEG récupéré sur le site.

:::astuce{titre="Typographie : le minimum technique"}
Pour les titres vidéo, préférez des polices sans empattement, robustes et ouvertes, qui tiennent à petite taille (Montserrat, Inter, Lato, Poppins, Roboto). Évitez les polices très fines et les manuscrites pour les sous-titres. Resserrez légèrement l’espacement des lettres sur les gros titres, augmentez-le sur les petites capitales. Et n’oubliez jamais les **accents** ni la ponctuation française (espace insécable avant « : ; ! ? ») : c’est un signe de sérieux.
:::

## Les principes d’animation

Les **12 principes de l’animation** issus du dessin animé s’appliquent au motion design. Les six plus utiles :

1. **Anticipation** : un léger mouvement inverse avant l’action (l’élan).
2. **Accélération et ralentissement** (*ease in / ease out*) : rien ne bouge à vitesse constante dans la nature. Toute animation professionnelle a un départ et une arrivée progressifs.
3. **Étirement et compression** (*squash & stretch*) : donner du ressort à un objet qui se déplace.
4. **Mouvements qui suivent** (*overlapping action*) : le cheveu, le vêtement, l’élastique suivent le mouvement principal.
5. **Exagération** : le mouvement juste est souvent « trop » avant d’être ramené.
6. **Rythme** : les **pauses** font partie de l’animation. Un texte qui apparaît, se pose, puis reste 2 secondes est lisible ; un texte qui ne cesse de bouger est illisible.

**Deux réglages techniques décisifs :**

- **La courbe d’interpolation** (éditeur de courbes, *graph editor*) : linéaire (mécanique), *ease in/out* (naturelle), rebond, maintien (figé). Une grande part de la qualité d’un motion design se joue là.
- **Le flou de mouvement** : une animation rapide **sans** flou paraît « numérique » et dure à l’œil. Activez-le dès que la vitesse est importante.

## Les éléments d’habillage à savoir produire

| Élément | Durée | Contenu | Points clés |
|---|---|---|---|
| Générique d’ouverture | 3 à 5 s | Titre + logo, éventuellement une accroche | Rappel de la marque, ambiance |
| Bandeau (*lower third*) | 4 à 6 s | Nom + fonction | Lisibilité, position constante |
| Carton de chapitre | 2 à 4 s | Partie, thème | Rythme, respiration |
| Infographie, données | 4 à 8 s | Chiffres, schémas, pourcentages | Un chiffre à la fois, qui apparaît |
| Soulignement | 1 à 2 s | Un trait sous un mot | Ponctuation visuelle |
| Appel à l’action | 3 à 5 s | Site, contact, réseau | Lisible, répété, avec un visuel |
| Générique de fin | 6 à 15 s | Crédits, remerciements, logos | Assez long pour être lu |
| Sous-titres automatiques | En continu | Parole transcrite | **Toujours relire et corriger** |

:::astuce{titre="L’animation minimale à connaître par cœur"}
**Fondu + déplacement de 20 à 40 pixels + léger changement d’échelle**, en **0,5 à 0,8 s** avec un *ease out*. Cette combinaison donne un résultat sobre et professionnel ; c’est tout ce dont la plupart des vidéos d’entreprise ont besoin.
:::

:::retenir
Deux polices, des tailles minimales (5 % et 2,5 % de la hauteur), 10 % de marge, des durées qui laissent lire, des positions fixes, la charte du client. Une animation se juge à ses **courbes** (*ease*) et à ses **pauses**.
:::
