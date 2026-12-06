Le **compositing** consiste à assembler plusieurs images pour en fabriquer une seule. L’incrustation sur fond vert (le *keying*) en est l’exemple le plus courant, et elle se gagne d’abord **au tournage**.

## Compositing : les fondations

- **Calques** : un empilement d’images ; l’ordre décide de ce qui est devant.
- **Masques** : découpent une zone (formes), avec des bords progressifs (contour adouci, *feather*) ou nets.
- **Modes de fusion** : « incrustation », « superposition », « écran », « produit »… pour mélanger lumières et textures (halos, reflets, grain).
- **Canal alpha** : la transparence. L’alpha peut être **prémultiplié** (les couleurs sont déjà mélangées à la transparence) ou **droit**. Il faut que le logiciel l’interprète correctement, sinon des franges sombres ou claires apparaissent autour des objets.
- **Espace linéaire** : les calculs de lumière (flous, fusions, halos) doivent se faire en **linéaire**, sinon les dégradés deviennent grisâtres et les halos paraissent faux. Réglage dans les paramètres du projet.
- **Précompositions** : regrouper des éléments pour les traiter comme un seul.
- **Expressions, scripts** : automatiser (mouvement aléatoire, valeurs liées). Utile, mais secondaire au début.

## Incrustation sur fond vert : la méthode complète

### Au tournage (tout se joue là)

- Un fond **tendu, sans pli**, à **1,5 à 2 m** du sujet au minimum.
- **Deux éclairages séparés** : le fond (uniforme, environ ½ IL au-dessus de la lumière du sujet) et le sujet (trois points classiques).
- N’éclairez pas le fond depuis la place du sujet : pas d’ombres portées.
- **Pas de vert** sur la personne (vêtements, reflets), pas de matières transparentes, cheveux bien détachés.
- Que le sujet ne bouge pas plus vite que nécessaire : le flou de mouvement complique l’incrustation.
- Vérifiez le fond à l’écran : cherchez la **régularité** avant la belle image.

### Au montage

1. **Prélevez la couleur du fond** en plusieurs points, du plus clair au plus sombre.
2. **Réglez le masque** (*matte*) : vous devez obtenir un fond **noir net** et un sujet **blanc plein**.
3. **Nettoyez le masque** : bouchez les trous, adoucissez les contours, et réduisez le **débordement** (*spill*, le vert qui déborde sur les contours) avec un suppresseur.
4. **Resserrez légèrement** le masque (*matte choker*) ou floutez un peu les bords pour intégrer les contours.
5. **Intégrez** : accordez la lumière (direction, couleur, intensité) et le grain entre le sujet et le fond. C’est cet accord qui rend l’image crédible, plus que la propreté du masque.

:::erreurs
**Les cinq causes d’une incrustation ratée**, des plus fréquentes aux plus rares :

1. Un fond mal éclairé, irrégulier.
2. Un sujet trop près du fond (débordement vert massif).
3. Du flou de bougé ou de mouvement sur les contours.
4. Des vêtements d’une couleur proche du fond.
5. Un enregistrement en 4:2:0 : les contours colorés sont dégradés, le détourage devient imprécis.

La plupart des incrustations ratées se règlent par un **meilleur tournage**, pas par un meilleur logiciel.
:::

:::retenir
Calques, masques, modes de fusion, alpha bien interprété, calculs en espace linéaire. Fond vert : fond tendu et uniforme, sujet à distance, deux éclairages séparés, pas de vert sur la personne, contours nets. Au montage : masque net, débordement supprimé, contours intégrés, **lumière et grain accordés**.
:::
