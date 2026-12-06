La **profondeur de champ** (PdC) est la zone qui paraît nette devant et derrière le point de mise au point. Ce n’est pas un hasard : elle se décide, et elle se calcule.

## Les quatre facteurs

Quatre facteurs, et quatre seulement :

| Facteur | Sens de l’effet | Ordre de grandeur (plein format, 50 mm, sujet à 3 m) |
|---|---|---|
| **Ouverture** | Plus le nombre f est petit, plus la PdC est courte | f/2.8 : ≈ 0,6 m · f/8 : ≈ 1,7 m · f/16 : ≈ 4,8 m |
| **Distance du sujet** | Plus le sujet est près, plus la PdC est courte | à 0,5 m et f/2.8 : ≈ 1,5 cm ; à 10 m : plusieurs mètres |
| **Focale** | À distance égale, plus la focale est longue, plus la PdC est courte | à f/2.8 et 3 m : 35 mm ≈ 1,2 m · 85 mm ≈ 0,2 m |
| **Taille du capteur** | À cadrage égal, plus le capteur est petit, plus la PdC est grande | En Micro 4/3, environ deux fois celle du plein format |

Ces valeurs sont calculées avec le cercle de confusion habituel du plein format (0,029 mm) ; elles servent d’ordre de grandeur.

::widget{id="profondeur"}

En résumé, pour **plus de flou de fond** : ouvrez, rapprochez-vous raisonnablement du sujet, éloignez le sujet du fond, allongez la focale.

:::astuce{titre="Technique : le cercle de confusion"}
Un point du sujet ne se projette jamais comme un point parfait : il forme un petit disque. Tant que ce disque reste sous le seuil que l’œil distingue, environ **1/1500 de la diagonale du capteur** (0,029 mm en plein format, 0,019 mm en APS-C, 0,015 mm en Micro 4/3), on le juge net. Toutes les applications de calcul utilisent ce seuil.

Conséquence : une même image peut être **nette en 10 × 15 et floue agrandie à 1 m**. La profondeur de champ n’est pas une frontière, c’est une **convention** qui dépend du tirage final.
:::

### Ce qu’il faut encore savoir

- La PdC s’étend environ **1/3 devant et 2/3 derrière** le point de mise au point (sauf en macro, où elle est presque symétrique). En paysage, faites donc le point un peu au-delà du premier plan.
- Un arrière-plan légèrement flou est plus acceptable qu’un **premier plan flou**, sauf en portrait serré.
- En vidéo, la PdC paraît plus courte qu’en photo : la netteté se juge sur une image qui bouge, et l’accentuation est moindre. Beaucoup de chefs opérateurs ferment d’un demi à un cran de plus qu’en photo.

## L’hyperfocale : net jusqu’à l’infini

**Définition** : la distance de mise au point qui rend tout net **de la moitié de cette distance jusqu’à l’infini**. C’est l’outil fondamental du paysage et de l’architecture.

Formule approchée : **H ≈ f² / (N × c)**, avec f la focale en mm, N l’ouverture, c le cercle de confusion.

| Focale (plein format) | f/2.8 | f/4 | f/5.6 | f/8 | f/11 | f/16 |
|---|---|---|---|---|---|---|
| 24 mm | ≈ 7 m | ≈ 5 m | ≈ 3,5 m | ≈ 2,5 m | ≈ 1,8 m | ≈ 1,2 m |
| 35 mm | ≈ 15 m | ≈ 10 m | ≈ 7,5 m | ≈ 5 m | ≈ 3,7 m | ≈ 2,6 m |
| 50 mm | ≈ 31 m | ≈ 22 m | ≈ 15 m | ≈ 11 m | ≈ 8 m | ≈ 5,6 m |

**Lecture** : avec un 24 mm à f/8, en faisant le point à 2,5 m, tout est net d’environ 1,25 m jusqu’à l’infini.

1. Passez en **mise au point manuelle** et utilisez l’échelle des distances (de l’objectif, électronique, ou une application).
2. Réglez la distance sur l’hyperfocale.
3. **Vérifiez le premier plan à 100 %** : c’est la zone la plus fragile.
4. Si le premier plan doit être net plus près, acceptez un fond un peu mou, ou passez à l’empilement de mise au point (module 9).

:::astuce{titre="Sans calculatrice"}
Réglez **f/11**, visez un objet situé à environ **1/3 du cadre depuis le bas**, faites le point dessus : c’est une approximation correcte de l’hyperfocale en grand-angle de rue. En vidéo, n’y touchez plus : votre plan reste stable du début à la fin.
:::

## La mise au point en vidéo : un geste de caméra

En vidéo, changer la netteté **raconte quelque chose**.

- **Matériel** : une bague linéaire (le *focus by wire* est imprécis), une commande de point (*follow focus*), et un assistant au point sur les tournages à grande ouverture.
- **Le changement de point** (*point-pull*) : décidez le point de départ, le point d’arrivée et la vitesse. Trop rapide, il est brutal ; trop lent, il est mou. **Répétez au moins trois fois** avant de tourner.
- **Le *focus peaking*** colore les zones nettes : très utile, mais trompeur avec une PdC très courte (tout paraît net). Complétez avec l’agrandissement 2× ou 4×.
- **La discipline de la faible PdC** : marques au sol pour l’acteur, distance mesurée, respirations contrôlées. Sur les tournages légers, fermez d’un demi-cran : vous gagnerez beaucoup en fiabilité.
- **Pourquoi l’AF « pompe »** : il réévalue en continu et décroche quand le contraste manque ou que le sujet sort de sa zone. En fiction, on tourne donc en manuel, avec un changement de point préparé et répété.

:::astuce{titre="La règle « plan net, sujet net »"}
Sur un visage, **l’œil** est le juge. Sur un objet, c’est le **point de lecture** (l’étiquette, la couture, l’inscription). Sur un groupe, choisissez un visage prioritaire (celui du centre, ou celui qui parle) : une image où tout le monde est « un peu mou » est toujours pire qu’une image où une personne est parfaitement nette.
:::

:::exercice
**Pratique — Le même portrait à trois ouvertures.**

- [ ] Trois portraits du même sujet, au même endroit : f/1.8 (ou votre ouverture maximale), f/4 et f/8.
- [ ] Comparez : la zone nette, le fond, la difficulté de la mise au point, l’émotion de chaque image.
:::

:::retenir
La netteté se décide avec **quatre facteurs** (ouverture, distance, focale, format) et un seuil, le **cercle de confusion**. L’**hyperfocale** rend net de la moitié de la distance jusqu’à l’infini. En vidéo, la mise au point est un **geste** : manuel, préparé, répété.
:::
