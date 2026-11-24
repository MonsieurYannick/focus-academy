La primaire règle toute l’image ; la secondaire règle **une partie** : une couleur précise, une zone, un sujet. C’est elle qui sépare le bleu du ciel du bleu de la veste, et la peau du reste.

## Isoler une couleur : le TSL

Trois réglages par famille : **teinte**, **saturation**, **luminance**.

- **Teinte** : décaler le vert d’une plante vers l’olive ou le jaune.
- **Saturation** : réduire un rouge trop violent, sans toucher au reste.
- **Luminance** : éclaircir un bleu de ciel ou assombrir une végétation qui prend trop de place.

Les carnations sont surtout dans l’**orange** (avec un peu de rouge et de jaune). Un réglage TSL qui touche aussi une couleur voisine se voit sur la peau : vérifiez le vectorscope à chaque déplacement.

## Masques et sélections

Un masque limite l’effet à une partie de l’image : le visage, une chemise, le fond. La règle : **contour progressif, sélection généreuse, effet modéré**.

- **Lightroom** : masque *Sujet* ou *Personne › Peau*.
- **DaVinci Resolve** : qualificateur (sélection par couleur) + *power window* (forme) + suivi de mouvement.
- **Photopea / Photoshop** : calque de réglage + masque.

## Les tons chair, la ligne et la zone

Sur le vectorscope, la peau s’aligne autour de l’axe I (≈ 123°), dans une zone d’environ 115 à 140° selon la lumière de prise de vue, **toutes carnations confondues**. C’est un repère pour détecter une dérive, pas un objectif absolu : une scène volontairement chaude ou colorée la déplace, et c’est normal.

:::terrain
**Peaux foncées** : la luminance est plus basse et la saturation souvent plus forte que pour une peau claire. Ne ramenez pas tout le monde à la même luminance « idéale » : c’est la direction sur le vectorscope (la teinte) qui doit rester saine, pas la valeur. Si vous désaturez l’orange pour « calmer » une peau foncée, elle devient grise et cendrée.
:::

:::retenir
- **TSL** pour une famille de couleur, **masque** pour une zone.
- **Vérifiez la peau après chaque correction** : elle doit rester dans la zone.
- Sélection **progressive** et effet **modéré** : la correction doit rester invisible.
:::

::labocouleur{defi="peau"}

:::erreurs
- **Décaler la teinte orange de plusieurs dizaines de degrés** : la peau vire au rose ou au jaune.
- **Masque à bord dur** : le contour de la correction se voit.
- **Laisser un masque actif** d’une image à l’autre : un visage corrigé trop clair sur la suivante.
:::

:::exercice
**Le défi bleu → violet → teal.**

Sur une photo contenant du bleu (une veste, un ciel, la mer) :

- [ ] Version A : teinte du **bleu** vers le teal (aqua), saturation modérée.
- [ ] Version B : teinte du **bleu** vers le violet.
- [ ] Version C : ne touchez pas au TSL ; colorez seulement les **ombres** avec la roue lift.
- [ ] Comparez A, B et C : quelle différence entre *modifier une couleur existante* et *teinter une zone tonale* ?
- [ ] Vérifiez que la peau est restée dans la zone dans les trois versions.
:::
