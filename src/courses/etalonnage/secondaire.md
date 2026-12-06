La primaire règle toute l’image ; la secondaire règle **une partie** : une couleur précise, une zone, un sujet. C’est elle qui sépare le bleu du ciel du bleu de la veste, et la peau du reste.

## Isoler une couleur : le TSL

Trois réglages par famille : **teinte**, **saturation**, **luminance**.

- **Teinte** : décaler le vert d’une plante vers l’olive ou le jaune.
- **Saturation** : réduire un rouge trop violent, sans toucher au reste.
- **Luminance** : éclaircir un bleu de ciel ou assombrir une végétation qui prend trop de place.

Les carnations sont surtout dans l’**orange** (avec un peu de rouge et de jaune). Un réglage TSL qui touche aussi une couleur voisine se voit sur la peau : vérifiez le vectorscope à chaque déplacement.

### Pourquoi les familles débordent

Une « famille » de couleur n’a pas de frontière nette : le curseur orange agit le plus fort sur l’orange pur, et un peu sur le rouge et le jaune voisins. Une peau contient justement des orangés, des rouges et des jaunes. Déplacer fortement le jaune (pour un mur, une végétation) déplace donc aussi un peu la peau. Règle : **après chaque curseur, regardez la peau**.

## Les courbes de teinte (Resolve)

Dans DaVinci Resolve, le TSL prend la forme de **courbes** : *Teinte contre Teinte*, *Teinte contre Saturation*, *Teinte contre Luminance*, et aussi *Luminance contre Saturation*. On place des points sur la couleur visée et on tire. Cette dernière courbe est précieuse : elle permet de **désaturer les ombres très sombres et les hautes lumières** (où les couleurs paraissent vite sales) sans toucher aux tons moyens.

## Masques et sélections

Un masque limite l’effet à une partie de l’image : le visage, une chemise, le fond. La règle : **contour progressif, sélection généreuse, effet modéré**.

- **Lightroom** : masque *Sujet* ou *Personne › Peau*.
- **DaVinci Resolve** : **qualificateur** (sélection par couleur : teinte, saturation, luminance) + **fenêtre** (*power window*, une forme) + **suivi** (*tracker*) pour que la fenêtre suive le visage pendant le plan.
- **Photopea / Photoshop** : calque de réglage + masque.

### Bien qualifier

1. Prélevez la couleur sur la zone voulue (la joue éclairée, pas son reflet ni son ombre la plus noire).
2. Affichez le **masque en noir et blanc** (ou en surbrillance) : c’est lui qu’on juge, pas l’image.
3. Élargissez doucement les plages de teinte, saturation et luminance jusqu’à couvrir la zone, sans attraper le fond.
4. **Adoucissez** le masque (flou, nettoyage des petits trous) : un masque troué crée des taches qui scintillent en vidéo.
5. Limitez avec une **fenêtre** autour du visage si la même couleur existe ailleurs (un mur beige, un bois clair).

## Les tons chair, la ligne et la zone

Sur le vectorscope, la peau s’aligne autour de l’axe I (≈ 123°), dans une zone d’environ 115 à 140° selon la lumière de prise de vue — zone choisie pour le labo, à titre de repère —, **toutes carnations confondues**. C’est un repère pour détecter une dérive, pas un objectif absolu : une scène volontairement chaude ou colorée la déplace, et c’est normal.

:::terrain
**Peaux foncées** : la luminance est plus basse et la saturation souvent plus forte que pour une peau claire. Ne ramenez pas tout le monde à la même luminance « idéale » : c’est la direction sur le vectorscope (la teinte) qui doit rester saine, pas la valeur. Si vous désaturez l’orange pour « calmer » une peau foncée, elle devient grise et cendrée.

**Qualifier une peau foncée** : ses ombres peuvent être très sombres et peu saturées, proches d’un fond sombre. Ne poussez pas la plage de luminance trop bas, sinon le masque attrape les cheveux et le fond ; complétez plutôt avec une fenêtre.
:::

:::retenir
- **TSL** pour une famille de couleur, **masque** pour une zone.
- **Vérifiez la peau après chaque correction** : elle doit rester dans la zone.
- Sélection **progressive** et effet **modéré** : la correction doit rester invisible.
- On juge un masque **en noir et blanc**, pas sur l’image.
:::

::labocouleur{defi="peau"}

::labocouleur{panneau="secondaire" image="peau-foncee-lumiere-chaude" consigne="Onglet TSL : corrigez une couleur à la fois, en surveillant la peau à chaque réglage."}

:::erreurs
- **Décaler la teinte orange de plusieurs dizaines de degrés** : la peau vire au rose ou au jaune.
- **Masque à bord dur** : le contour de la correction se voit.
- **Laisser un masque actif** d’une image à l’autre : un visage corrigé trop clair sur la suivante.
- **Masque troué** en vidéo : la correction « grésille » sur la peau.
:::

:::atelier{duree="60 min"}
**Protéger la peau pendant un look fort.**

1. Sur un portrait, appliquez un teal & orange appuyé : dans le labo, onglet **Looks**, préréglage *Teal & orange* ; dans Resolve, ombres poussées vers le bleu-vert.
2. Observez la peau : ses ombres ont viré vers le vert-bleu.
3. Dans Resolve, qualifiez la peau (ou masquez le visage) et, dans ce masque, ramenez la teinte vers la zone des tons chair. Le labo n’a pas de masque : utilisez l’onglet **TSL** (bandes orange et rouge) pour le même but.
4. Comparez le look avec et sans protection de la peau.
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
