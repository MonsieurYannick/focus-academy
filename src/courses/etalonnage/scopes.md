Vos yeux s’habituent. Après dix minutes devant une image trop chaude, elle paraît neutre. Les **scopes** ne s’habituent jamais : ils mesurent. Apprendre à les lire, c’est passer de « ça me plaît » à « je sais pourquoi ».

Les quatre scopes sont dans le labo couleur ; on retrouve les mêmes dans DaVinci Resolve (page Color, y compris dans la version gratuite) et Premiere, et l’histogramme dans Lightroom et Photopea.

## L’histogramme

Il compte combien de pixels se trouvent à chaque niveau, du noir (gauche) au blanc (droite). Il ne dit **rien** de la position dans l’image : une plage claire peut être le ciel ou un visage brûlé. Utile pour vérifier l’écrêtage, et pour voir d’un coup d’œil si une image occupe toute l’étendue disponible.

## La forme d’onde (waveform)

L’axe horizontal est celui de l’image, de gauche à droite. L’axe vertical est la luminance, de **0 % (noir)** à **100 % (blanc)**. Chaque colonne de points montre la répartition des luminances de la colonne correspondante de l’image.

C’est le scope le plus utile au quotidien, parce qu’il garde la **position horizontale** : un visage à gauche de l’image apparaît à gauche de la forme d’onde. On sait donc **où** est chaque valeur.

Repères (ordres de grandeur, pas des cibles) :

- **Noirs profonds** : autour de 0–5 %.
- **Peau claire exposée** : souvent 60–75 % ; **peau foncée** : souvent 30–50 %. Exposez pour la personne, pas pour un chiffre.
- **Blanc diffus** (feuille, chemise) : 90–95 %.
- Une **ligne collée à 100 %** : hautes lumières écrêtées, détail perdu. Une ligne plate collée à 0 % : noirs bouchés.

### Comment lire une forme d’onde, pas à pas

1. **Le haut** : y a-t-il une ligne plate en haut ? → écrêtage. Où (gauche, droite) ?
2. **Le bas** : les noirs touchent-ils le fond ? Sont-ils au contraire flottants vers 15–20 % (image voilée, ou Log non déplié) ?
3. **Le sujet** : repérez sa position horizontale, et lisez sa hauteur.
4. **L’épaisseur** : une forme d’onde très étirée de bas en haut = image contrastée ; une forme ramassée au milieu = image plate.

### Les échelles : %, IRE, valeurs 10 bits

Selon les logiciels, l’axe vertical est gradué en pourcentage, en **IRE** (unité héritée de la télévision analogique, où 0 à 100 IRE correspondent au noir et au blanc) ou en **valeurs numériques** (0 à 1023 en 10 bits). Ce sont trois façons d’écrire la même chose : 50 % ≈ 50 IRE ≈ valeur 512 en échelle complète.

## La parade RVB

Trois formes d’onde côte à côte, une par canal : rouge, vert, bleu. **Sur une zone censée être neutre (blanc, gris), les trois doivent avoir la même hauteur.** Si le bleu est plus haut dans les hautes lumières : dominante bleue. Si le vert dépasse : dominante verte.

C’est l’outil numéro 1 pour **neutraliser une dominante**. Il permet aussi de voir qu’une dominante n’est présente **que dans une zone tonale** : un bleu plus haut seulement en bas de la parade = ombres bleutées, hautes lumières neutres. Cela vous dit quelle roue toucher (lift plutôt que gain).

Une peau n’est **pas** neutre : sur une peau saine, le rouge est au-dessus du vert, lui-même au-dessus du bleu. Ne cherchez jamais à aligner les trois canaux sur un visage.

## Le vectorscope

Un cercle : l’**angle** est la teinte, la **distance au centre** est la saturation. Une image neutre forme un petit nuage au centre ; une image très saturée s’étale vers le bord. Le vectorscope **ignore la luminance** : un gris clair et un gris foncé tombent tous deux au centre.

- **Les cibles** R, J, V, C, B, M (rouge, jaune, vert, cyan, bleu, magenta) indiquent l’emplacement des couleurs des mires de test (couleurs à 75 %).
- **La ligne des tons chair** (axe I, vers 123°) : les peaux s’en approchent, quelle que soit la carnation. Ce qui change entre une peau claire et une peau foncée, c’est surtout la **distance au centre** (la saturation) et la **luminance**, pas la direction.
- **Un nuage qui penche** d’un côté sans que l’image ait de couleur dominante voulue : dominante générale. Le centre du nuage devrait rester au centre du cercle si l’image contient des neutres.

### Un repère, pas une loi

Un relevé **indicatif** sur les portraits du labo donne des peaux entre **129° et 135°** sur sept images, et **109°** sur le portrait de référence (fond violacé, image déjà retouchée ; la cause de l’écart n’est pas établie). Huit images ne suffisent pas pour une règle, et la couleur de la lumière, le maquillage ou l’étalonnage déjà appliqué peuvent tous décaler la peau. La zone dorée du labo (115° à 140°) est un choix pédagogique, pas une norme. La ligne est donc un **repère**, à comparer à la lumière de la prise de vue — pas une loi qu’on force.

### Isoler la peau

Un vectorscope montre toute l’image : le fond, les vêtements, la peau mélangés. Pour lire **la peau seule**, la méthode la plus simple partout est de **recadrer temporairement** sur le visage (ou de zoomer l’aperçu, si le logiciel calcule ses scopes sur l’aperçu), de lire le vectorscope, puis d’annuler le recadrage. Dans le labo, choisissez des images où le visage occupe une grande part du cadre.

:::retenir
- **Forme d’onde** : où sont les noirs, la peau, les blancs — et **à quel endroit** de l’image.
- **Parade** : les trois canaux alignés sur une zone neutre = pas de dominante. Jamais sur la peau.
- **Vectorscope** : angle = teinte, rayon = saturation ; la peau vit près de la ligne, toutes carnations confondues.
- **Histogramme** : la répartition globale, sans position.
:::

::labocouleur{defi="dominante"}

:::erreurs
- **Se fier à l’écran seul** : l’œil s’adapte en quelques minutes.
- **Exposer une peau foncée à 70 % « comme la peau claire »** : elle devient grise ; on expose pour **sa** luminance.
- **Forcer les tons chair exactement sur 123°** dans une scène volontairement chaude ou colorée.
- **Aligner les trois canaux de la parade sur un visage** : la peau devient grise.
:::

:::atelier{duree="45 min"}
**Lire sans regarder l’image.**

1. Demandez à quelqu’un de choisir une image du labo et de régler une dominante au hasard, sans vous montrer l’image (ou faites-le vous-même, puis cachez l’image avec une feuille).
2. Avec la parade seule, dites quelle dominante est présente et dans quelle zone tonale.
3. Corrigez en ne regardant que les scopes.
4. Retirez la feuille : l’image est-elle neutre ?
:::

:::exercice
**Faire parler les scopes.**

- [ ] Ouvrez les portraits « Peau claire », « Peau mate » et « Peau foncée » : notez la hauteur de la peau sur la forme d’onde pour chacun.
- [ ] Sur le vectorscope, comparez la direction de la peau des trois : est-elle proche de la ligne ?
- [ ] Défi « Neutraliser une dominante » : réussissez-le **sans regarder l’image**, uniquement avec la parade.
- [ ] Défi « Ramener la peau à sa place » : réussissez-le avec le vectorscope seul.
:::

::labocouleur{defi="peau"}
