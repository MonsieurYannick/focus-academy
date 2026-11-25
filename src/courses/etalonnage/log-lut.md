Une caméra pro (et beaucoup d’hybrides récents) peut filmer en **Log** : l’image est plate, grisée, presque sans contraste. Ce n’est pas un défaut, c’est une **conservation** : toute l’information des ombres et des hautes lumières est gardée pour l’étalonnage. Encore faut-il savoir la **déplier**.

## Pourquoi filmer en Log

Un capteur enregistre souvent une plage de lumières bien plus large que ce qu’un écran standard peut afficher. Un profil d’image « normal » (Rec.709) choisit pour vous : il garde les tons moyens et sacrifie une partie des ombres et des hautes lumières. Un profil **Log** (S-Log, C-Log, V-Log, F-Log, N-Log… selon les marques) répartit au contraire **toute** la plage du capteur dans le fichier, en comprimant les extrémités. Résultat :

- on garde du détail dans les ombres **et** dans les hautes lumières (un ciel, une fenêtre, une robe blanche) ;
- on peut décider **après coup** où placer le contraste.

En contrepartie, l’image n’est pas regardable telle quelle, et **elle demande 10 bits** pour ne pas montrer de bandes dans les dégradés.

### Pourquoi 10 bits

Un fichier 8 bits a **256 niveaux** par canal ; un fichier 10 bits en a **1 024**. Le Log comprime une grande plage de lumières dans peu de niveaux ; au moment de le déplier, on **étire** ces niveaux pour retrouver du contraste. Avec 256 niveaux seulement, l’étirement laisse des trous entre les valeurs : un ciel ou un mur dégradé se découpe en **bandes** (postérisation). Avec 1 024 niveaux, il en reste assez. Filmer du Log en 8 bits est rarement une bonne idée ; si votre appareil ne propose que du 8 bits, un profil « plat » modéré ou un profil standard bien exposé donne souvent un meilleur résultat.

## Exposer le Log

Le Log ne pardonne pas la sous-exposition : les ombres d’un Log sont comprimées, et les éclaircir fait vite ressortir le bruit. Les fabricants recommandent souvent d’exposer un peu plus clair qu’en profil standard, ou de régler l’ISO sur la valeur conseillée pour leur Log ; consultez la notice de votre appareil. Le **zébra** et la **forme d’onde** (si votre appareil les propose) remplacent l’œil, qui est trompé par l’image grise.

## Déplier : la LUT

Une **LUT** (*Look-Up Table*) est une table de conversion : « telle valeur en entrée devient telle valeur en sortie ». Une LUT 3D (fichier `.cube`) décrit ce passage pour un échantillonnage de couleurs (par exemple 33 × 33 × 33 points) ; le logiciel calcule les couleurs intermédiaires par interpolation.

- **LUT technique** (Log → Rec.709) : elle déplie l’image vers l’affichage standard. Elle dépend de la caméra et du Log choisi : utilisez **celle du fabricant**, pas une LUT « ciné » trouvée sur internet.
- **LUT créative** : elle ajoute une ambiance, à appliquer **après** la correction, et **modérée**.

### La limite d’une LUT

Une LUT est **figée** : elle a été conçue pour une entrée précise (un Log donné, une exposition « normale », une balance donnée). Elle ne sait pas que votre plan est surexposé de 1 IL. Si l’entrée ne correspond pas, la sortie est fausse — et une LUT **coupe** souvent ce qui dépasse : des hautes lumières que le Log avait gardées peuvent être écrêtées par la LUT. C’est pour cela qu’on corrige **avant**.

Le bon ordre : **balance et exposition d’abord, LUT technique ensuite, style à la fin**.

## Comment régler

1. Réglez la **balance des blancs** et l’**exposition** de l’image Log (dans un nœud **avant** la LUT).
2. Appliquez la **LUT technique** (dans Resolve : clic droit sur un nœud › LUT, ou gestion des couleurs du projet qui fait la conversion pour vous).
3. **Regardez l’histogramme et la forme d’onde** : si les blancs dépassent 98 %, réduisez l’exposition **avant** la LUT, pas après.
4. Étalonnez normalement, puis ajoutez éventuellement une LUT créative à 30–60 % d’intensité (dans Resolve, en réglant le mélange du nœud).

### Dans Resolve : deux approches

- **Nœuds + LUT** : un nœud de correction, puis un nœud qui porte la LUT technique, puis vos nœuds de style. Simple et visible.
- **Gestion des couleurs du projet** (réglages du projet) : on indique au logiciel l’espace couleur de la caméra et celui de sortie ; il fait la conversion lui-même, et les outils réagissent de façon plus homogène d’un plan à l’autre. Plus propre pour un projet mêlant plusieurs caméras, un peu plus abstrait pour débuter.

Commencez par la première ; passez à la seconde quand vous mélangez des sources.

## Plages vidéo et plages données

Un piège technique fréquent : en vidéo Rec.709, le noir et le blanc ne sont pas toujours codés à 0 et 255. En **plage « vidéo » (ou légale)**, le noir est à **16** et le blanc à **235** en 8 bits (64 et 940 en 10 bits). En **plage « données » (ou complète)**, ils sont à 0 et 255. Si un logiciel lit un fichier avec la mauvaise plage, l’image paraît **délavée** (noirs gris) ou **trop contrastée** (noirs et blancs écrasés). Si un export paraît délavé sur un lecteur et juste sur un autre, pensez-y avant de retoucher l’étalonnage.

:::retenir
- Log = **conservation de la lumière**, pas un style. Il demande 10 bits et une exposition soignée.
- **Correction → LUT technique → étalonnage → style.**
- Une LUT ne corrige pas une mauvaise exposition : elle l’amplifie, et peut couper les hautes lumières.
- LUT technique = **celle du fabricant**, pour **votre** Log.
:::

::labocouleur{defi="lut"}

:::erreurs
- **Appliquer une LUT créative comme LUT technique** : contraste et couleurs détruits.
- **Monter l’exposition après la LUT** au lieu de l’image source.
- **Filmer en Log 8 bits** en pensant gagner de la latitude.
- **Sous-exposer le Log** « pour protéger le ciel » sans vérifier les ombres : bruit au dépliage.
- **Utiliser la LUT d’un autre Log** (S-Log3 sur du V-Log) : couleurs et contraste faux.
:::

:::atelier{duree="60 min"}
**Avant ou après la LUT.**

1. Dans le labo, type d’image « Log », image « Food » : observez la forme d’onde plate.
2. Activez la LUT : l’image dépliée est-elle trop sombre, trop claire ? Lisez la forme d’onde.
3. Réglez l’exposition jusqu’à ce que les blancs montent le plus haut possible en restant sous 98 %, sans noirs bouchés : notez la valeur.
4. Ajoutez encore 1 IL : où l’écrêtage apparaît-il en premier ? Revenez à votre valeur.
5. Défi « Du Log au Rec.709 » : réussissez-le.
6. Écrivez en deux phrases pourquoi le réglage d’exposition et la LUT ne sont pas interchangeables.
:::

:::exercice
**Du Log au Rec.709.**

- [ ] Dans le labo, choisissez « Log » comme type d’image : observez la forme d’onde plate (noirs relevés, blancs bas).
- [ ] Défi « Du Log au Rec.709 » : activez la LUT puis réglez l’exposition sans écrêter.
- [ ] Quittez le défi et refaites-le **sans** LUT (type d’image « Log »), uniquement avec contraste et roues : quelle méthode préserve le mieux les peaux ?
- [ ] Si votre appareil filme en Log, cherchez dans sa notice l’ISO recommandé pour ce profil et téléchargez la LUT technique officielle du fabricant.
:::
