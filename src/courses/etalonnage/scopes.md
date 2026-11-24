Vos yeux s’habituent. Après dix minutes devant une image trop chaude, elle paraît neutre. Les **scopes** ne s’habituent jamais : ils mesurent. Apprendre à les lire, c’est passer de « ça me plaît » à « je sais pourquoi ».

Les quatre scopes sont dans le labo couleur ; ce sont les mêmes que dans DaVinci Resolve, Premiere et Lightroom (histogramme).

## L’histogramme

Il compte combien de pixels se trouvent à chaque niveau, du noir (gauche) au blanc (droite). Il ne dit **rien** de la position dans l’image : une plage claire peut être le ciel ou un visage brûlé. Utile pour vérifier l’écrêtage.

## La forme d’onde (waveform)

L’axe horizontal est celui de l’image, de gauche à droite. L’axe vertical est la luminance, de **0 % (noir)** à **100 % (blanc)**. Chaque colonne de points montre la répartition des luminances de la colonne correspondante de l’image.

- **Noirs profonds** : autour de 0–5 %.
- **Peau claire exposée** : souvent 60–75 % ; **peau foncée** : souvent 30–50 %. Ce sont des ordres de grandeur : exposez pour la personne, pas pour un chiffre.
- **Blanc diffus** (feuille, chemise) : 90–95 %.
- Une **ligne collée à 100 %** : hautes lumières écrêtées, détail perdu.

## La parade RVB

Trois formes d’onde côte à côte, une par canal : rouge, vert, bleu. **Sur une zone censée être neutre (blanc, gris), les trois doivent avoir la même hauteur.** Si le bleu est plus haut dans les hautes lumières : dominante bleue. Si le vert dépasse : dominante verte.

C’est l’outil numéro 1 pour **neutraliser une dominante**.

## Le vectorscope

Un cercle : l’**angle** est la teinte, la **distance au centre** est la saturation. Une image neutre forme un petit nuage au centre ; une image très saturée s’étale vers le bord.

- **Les cibles** R, J, V, C, B, M (rouge, jaune, vert, cyan, bleu, magenta) indiquent les couleurs pures à 75 %.
- **La ligne des tons chair** (axe I, vers 123°) : les peaux s’y alignent, quelle que soit la carnation. Ce qui change entre une peau claire et une peau foncée, c’est surtout la **distance au centre** (la saturation) et la **luminance**, pas la direction.

### Un repère, pas une loi

Un relevé **indicatif** sur les portraits du labo donne des peaux entre **129° et 135°** sur sept images, et **109°** sur le portrait de référence (fond violacé, image déjà retouchée ; la cause de l’écart n’est pas établie). Huit images ne suffisent pas pour une règle, et la couleur de la lumière, le maquillage ou l’étalonnage déjà appliqué peuvent tous décaler la peau. La zone dorée du labo (115° à 140°) est un choix pédagogique, pas une norme. La ligne est donc un **repère**, à comparer à la lumière de la prise de vue — pas une loi qu’on force.

:::retenir
- **Forme d’onde** : où sont les noirs, la peau, les blancs.
- **Parade** : les trois canaux alignés sur une zone neutre = pas de dominante.
- **Vectorscope** : angle = teinte, rayon = saturation ; la peau vit près de la ligne, toutes carnations confondues.
:::

::labocouleur{defi="dominante"}

:::erreurs
- **Se fier à l’écran seul** : l’œil s’adapte en quelques minutes.
- **Exposer une peau foncée à 70 % « comme la peau claire »** : elle devient grise ; on expose pour **sa** luminance.
- **Forcer les tons chair exactement sur 123°** dans une scène volontairement chaude ou colorée.
:::

:::exercice
**Faire parler les scopes.**

- [ ] Ouvrez les portraits « Peau claire », « Peau mate » et « Peau foncée » : notez la hauteur de la peau sur la forme d’onde pour chacun.
- [ ] Sur le vectorscope, comparez la direction de la peau des trois : est-elle proche de la ligne ?
- [ ] Défi « Neutraliser une dominante » : réussissez-le **sans regarder l’image**, uniquement avec la parade.
- [ ] Défi « Ramener la peau à sa place » : réussissez-le avec le vectorscope seul.
:::
