Une caméra pro peut filmer en **Log** : l’image est plate, grisée, presque sans contraste. Ce n’est pas un défaut, c’est une **conservation** : toute l’information des ombres et des hautes lumières est gardée pour l’étalonnage. Encore faut-il savoir la **déplier**.

## Pourquoi filmer en Log

- La plage dynamique du capteur est compressée dans le fichier : on garde du détail dans les ombres **et** dans les hautes lumières.
- En contrepartie, l’image n’est pas regardable telle quelle, et **elle exige 10 bits** pour ne pas montrer de bandes dans les dégradés. Filmer du Log en 8 bits est rarement une bonne idée.

## Déplier : la LUT

Une **LUT** (*Look-Up Table*) est une table de conversion : « telle valeur en entrée devient telle valeur en sortie ».

- **LUT technique** (Log → Rec.709) : elle déplie l’image vers l’affichage standard. Elle dépend de la caméra : utilisez **celle du fabricant**, pas une LUT « ciné » trouvée sur internet.
- **LUT créative** : elle ajoute une ambiance, à appliquer **après** la correction, et **modérée**.

Le bon ordre : **balance et exposition d’abord, LUT technique ensuite, style à la fin**. Appliquer la LUT puis corriger une mauvaise exposition dégrade l’image.

## Comment régler

1. Réglez la **balance des blancs** et l’**exposition** de l’image Log.
2. Appliquez la **LUT technique** (dans Resolve : *clic droit sur le nœud › LUT*, ou gestion des couleurs du projet).
3. **Regardez l’histogramme et la forme d’onde** : si les blancs dépassent 98 %, réduisez l’exposition **avant** la LUT, pas après.
4. Étalonnez normalement, puis ajoutez éventuellement une LUT créative à 30–60 % d’opacité.

:::retenir
- Log = **conservation de la lumière**, pas un style. Il exige 10 bits.
- **Correction → LUT technique → étalonnage → style.**
- Une LUT ne corrige pas une mauvaise exposition : elle l’amplifie.
:::

::labocouleur{defi="lut"}

:::erreurs
- **Appliquer une LUT créative comme LUT technique** : contraste et couleurs détruits.
- **Monter l’exposition dans la LUT** au lieu de l’image source.
- **Filmer en Log 8 bits** en pensant gagner de la latitude.
:::

:::exercice
**Du Log au Rec.709.**

- [ ] Dans le labo, choisissez « Log » comme type d’image : observez la forme d’onde plate (noirs vers 9 %, blancs vers 60 %).
- [ ] Défi « Du Log au Rec.709 » : activez la LUT puis réglez l’exposition sans écrêter.
- [ ] Quittez le défi et refaites-le **sans** LUT (type d’image « Log »), uniquement avec contraste et roues : quelle méthode préserve le mieux les peaux ?
- [ ] Expliquez en deux phrases pourquoi la LUT vient après la balance.
:::
