Avant de pousser un curseur de couleur, il faut savoir **ce qu’est une couleur** pour un logiciel, et **ce qu’elle raconte** à un spectateur. Cette leçon donne le vocabulaire commun à Lightroom, Capture One, Photopea et DaVinci Resolve.

## La synthèse additive : rouge, vert, bleu

Un écran fabrique toutes ses couleurs en mélangeant trois lumières : **rouge, vert, bleu** (RVB). Rouge + vert = jaune ; vert + bleu = cyan ; bleu + rouge = magenta ; les trois à fond = blanc. C’est la **synthèse additive** : on ajoute de la lumière.

Chaque couleur primaire a une **complémentaire**, celle qu’on obtient avec les deux autres :

| Primaire | Complémentaire |
|---|---|
| Rouge | Cyan |
| Vert | Magenta |
| Bleu | Jaune |

Retenez ces trois paires : **retirer une couleur revient à ajouter sa complémentaire**. Une image trop jaune se corrige en ajoutant du bleu ; trop verte, en ajoutant du magenta. Tous les outils de correction reposent sur cette règle.

## Trois dimensions : teinte, saturation, luminance

Toute couleur se décrit aussi avec trois valeurs indépendantes, plus proches de notre façon de parler :

- **La teinte** : la famille (rouge, orange, jaune, vert, cyan, bleu, magenta), un angle sur la roue de 0 à 360°.
- **La saturation** : son intensité, du gris (0 %) à la couleur pure.
- **La luminance** : sa clarté, du noir au blanc.

On peut changer l’une sans toucher aux autres. C’est la base du panneau **TSL** et de toute correction ciblée.

### Toutes les couleurs ne pèsent pas pareil

À saturation égale, un jaune pur paraît beaucoup plus clair qu’un bleu pur : notre œil est plus sensible au vert et au jaune qu’au bleu. C’est pour cela que la luminance d’une image se calcule avec des poids inégaux (en vidéo HD, la norme Rec.709 donne environ 21 % au rouge, 72 % au vert et 7 % au bleu). Conséquence pratique : **pousser la saturation d’un jaune change fortement la luminosité perçue** ; celle d’un bleu, beaucoup moins. Une couleur qui « saute » n’est pas toujours la plus saturée.

## La température et la teinte (balance)

- **Température** : l’axe **bleu ↔ jaune**. Une lumière basse en kelvins (environ 3200 K pour une lampe tungstène de studio) est chaude ; une lumière élevée (l’ombre par ciel bleu, souvent bien au-delà de 6500 K) est froide.
- **Teinte** : l’axe **vert ↔ magenta**. Les tubes fluorescents et les LED bon marché tirent souvent vers le vert.

Le paradoxe des kelvins : plus le chiffre est **élevé**, plus la lumière est **bleue**. Le nom vient de la physique — la couleur d’un corps chauffé à cette température — alors que, pour l’œil, le bleu paraît « froid ». Et dans le logiciel, le curseur indique la lumière que vous **compensez** : régler 3200 K dit « la lumière était orange, rends-la neutre », donc l’image devient plus bleue.

La balance des blancs ne « corrige » pas la lumière : elle choisit quelle couleur devient blanche.

::widget{id="balance-blancs"}

## La roue et les harmonies

| Couleur | Teinte approximative (roue TSL) | Association élégante |
|---|---|---|
| Rouge / corail | 0–20° | cyan, teal |
| Orange (peau) | 20–35° | bleu pétrole |
| Or / ambre | 40–55° | indigo, violet |
| Jaune | 55–70° | bleu profond |
| Vert olive | 80–110° | crème, cuivre |
| Bleu / teal | 180–230° | orange peau, or |
| Violet | 265–290° | or, jaune |

**Attention aux angles** : ceux de ce tableau sont ceux de la roue TSL (0° = rouge, 120° = vert, 240° = bleu). Le **vectorscope** utilise une autre orientation, héritée de la vidéo : la peau y apparaît vers 123°, alors qu’elle est vers 20–35° sur la roue TSL. Ne mélangez pas les deux repères.

Les harmonies classiques :

- **Complémentaires** : deux couleurs opposées (orange et bleu). Fort contraste, énergie.
- **Analogues** : trois couleurs voisines (jaune, orange, rouge). Douceur, unité.
- **Triadiques** : trois couleurs à 120° les unes des autres. Vivant, difficile à doser.

Le **teal & orange** du cinéma n’est rien d’autre qu’une harmonie complémentaire : les peaux (orangées) ressortent sur des ombres bleutées. Cette opposition crée la profondeur — mais mal dosée, elle abîme la peau.

## Le contraste simultané

Une même couleur paraît différente selon ce qui l’entoure : un gris paraît bleuté à côté d’un orange, une peau paraît plus chaude devant un fond bleu. C’est pour cela qu’on **juge une couleur dans son contexte**, et qu’on vérifie aux scopes : ils mesurent la couleur elle-même, sans se laisser influencer par ses voisines.

## Ce que les couleurs racontent

La couleur porte une émotion, mais **sa signification dépend de la culture et du contexte**. Le blanc évoque le mariage ou la pureté dans certaines régions, le deuil dans d’autres. Demandez toujours au client ce que la marque ou l’événement veut dire, et ne copiez pas une palette parce qu’elle est à la mode.

:::retenir
- Une couleur = **teinte + saturation + luminance**, réglables séparément.
- **Retirer une couleur = ajouter sa complémentaire** (rouge-cyan, vert-magenta, bleu-jaune).
- La **température** équilibre le bleu et le jaune, la **teinte** équilibre le vert et le magenta.
- Les angles de la roue TSL et du vectorscope **ne sont pas les mêmes**.
:::

::labocouleur{panneau="primaire" image="lifestyle" consigne="Pour les exercices de cette leçon : onglet Primaire (Température, Teinte, Saturation), puis onglet TSL. Les scopes viendront au module 2."}

:::erreurs
- **Parler de « plus chaud » pour dire « plus saturé »** : ce sont deux réglages différents.
- **Choisir une palette sans regarder les peaux** : elles doivent rester crédibles.
- **Calibrer ses couleurs sur un écran trop lumineux** ou en mode « éclatant ».
- **Comparer un angle du vectorscope à un angle de la roue TSL** : ce ne sont pas les mêmes repères.
:::

:::atelier{duree="45 min"}
**Les paires complémentaires à l’œuvre.**

1. Dans le labo couleur, image « Lifestyle », poussez la température vers le chaud jusqu’à une dominante orange nette.
2. Sans toucher à la température, essayez de la neutraliser avec les roues (gain vers le bleu) : quelle quantité faut-il ?
3. Remettez à zéro. Poussez la teinte vers le vert, puis compensez avec le magenta.
4. Notez quelle méthode (curseur de balance ou roue) vous a semblé la plus naturelle, et pourquoi.
:::

:::exercice
**Lire les trois dimensions.**

- [ ] Dans le labo couleur, image « Lifestyle », ne touchez qu’à la **température** : décrivez l’effet sur les murs, la peau, la plante.
- [ ] Remettez à zéro, puis ne touchez qu’à la **saturation** à 0 %, puis 200 % : où les couleurs deviennent-elles artificielles en premier ?
- [ ] Dans l’onglet TSL, isolez le **vert** : changez seulement sa teinte, puis seulement sa saturation, puis seulement sa luminance.
- [ ] Notez quelle dimension de la plante vous gênait dans l’image d’origine.
:::
