Tout ce que vous avez appris sur la lumière reste vrai en vidéo. Trois choses changent : **l’obturateur ne sert plus à exposer**, **le flash disparaît**, et **la lumière doit tenir dans la durée** (et dans le mouvement).

## La règle des 180°

En vidéo, la vitesse d’obturation règle le **flou de mouvement** de chaque image. Le rendu « naturel », celui du cinéma, s’obtient avec une vitesse égale à **1 / (2 × cadence)** :

| Cadence | Vitesse « 180° » | Usage |
|---|---|---|
| 24 i/s | 1/48 (≈ 1/50) | cinéma |
| 25 i/s | 1/50 | télévision, web (Afrique, Europe) |
| 30 i/s | 1/60 | web, Amériques |
| 50 i/s | 1/100 | ralenti ×2 sur une timeline à 25 i/s |

Plus rapide : mouvements saccadés, « effet stroboscope ». Plus lent : traînées floues. On **fixe** donc la vitesse — et on règle l’exposition autrement.

### D’où vient le nom « 180° »

Les caméras de cinéma argentiques avaient un **obturateur rotatif** : un disque tournant, ouvert sur une portion de tour. Ouvert sur un demi-tour (180°), il exposait chaque image pendant la moitié du temps disponible : à 24 i/s, 1/48 s. Notre œil s’est habitué à ce flou-là au cinéma. Certaines caméras affichent encore la vitesse en **angle** : 180° = moitié du temps, 90° = un quart (mouvements plus secs, utilisés dans les scènes d’action), 360° = tout le temps (flou maximal).

:::terrain
En pays à secteur **50 Hz** (Côte d’Ivoire, Europe), les lampes fluorescentes et certaines LED varient en intensité 100 fois par seconde. Filmez à 25 ou 50 i/s avec une vitesse de 1/50 ou 1/100 : chaque image reçoit un nombre entier d’oscillations et les lumières du décor ne scintillent pas. À 30 i/s et 1/60 sous ces lumières, attendez-vous à un clignotement ou à des bandes qui défilent.
:::

## Régler l’exposition sans toucher à la vitesse

Il reste trois outils :

1. **L’ouverture** — mais elle change la profondeur de champ (souvent voulue courte en interview).
2. **L’ISO** — avec un œil sur le bruit. Beaucoup de caméras ont un **ISO natif** (parfois deux, on parle de « double ISO natif ») où l’image est la plus propre : consultez la fiche de la vôtre.
3. **Le filtre ND** (densité neutre) — des « lunettes de soleil » pour l’objectif : il retire de la lumière **sans rien changer d’autre**. Indispensable en extérieur à grande ouverture.

### Lire un filtre ND

Deux notations coexistent :

| Notation « densité » | Notation « facteur » | IL retirés |
|---|---|---|
| ND 0,3 | ND2 | 1 |
| ND 0,6 | ND4 | 2 |
| ND 0,9 | ND8 | 3 |
| ND 1,2 | ND16 | 4 |
| ND 1,8 | ND64 | 6 |

Chaque 0,3 de densité retire 1 IL ; le facteur indique par combien la lumière est divisée. Les **ND variables** (deux polariseurs qui tournent) sont pratiques mais, poussés au maximum, ils produisent souvent une **croix sombre** dans l’image et une dominante de couleur. Les ND fixes de qualité restent plus propres.

**Exemple de calcul.** Plein soleil, règle du « f/16 » : f/16 · 1/100 · ISO 100. Vous voulez f/2,8 et 1/50. De f/16 à f/2,8 : +5 IL. De 1/100 à 1/50 : +1 IL. Il faut retirer **6 IL** : un ND 1,8 (ND64). C’est un ordre de grandeur, à affiner avec vos scopes ou le zébra.

## Mesurer l’exposition en vidéo

L’histogramme reste utile, mais les vidéastes utilisent surtout :

- **Le zébra** : des rayures sur les zones qui dépassent un seuil réglable. On le règle pour signaler les blancs qui écrêtent.
- **La forme d’onde** et les **fausses couleurs** (sur certaines caméras et moniteurs) : elles indiquent la luminance de chaque zone. Vous les retrouverez dans le parcours Étalonnage.
- **La balance des blancs fixe** : en vidéo, jamais de balance automatique, qui changerait au milieu d’un plan. Réglez-la en kelvins ou sur une carte grise, et ne la touchez plus pendant la prise.

## Les sources continues

Le flash éclaire pendant une fraction de milliseconde : en vidéo, il n’éclairerait au mieux qu’une image. On utilise des **LED**, du **tungstène** ou des **HMI**. Les critères de choix :

- **La puissance réelle** (lux à une distance donnée), pas les watts annoncés.
- **La fidélité des couleurs** : IRC (CRI) et surtout **TLCI**, pensé pour les caméras. Un repère courant chez les professionnels est de viser 95 ou plus ; une LED bon marché donne souvent des peaux verdâtres.
- **La température** : bicolore (par exemple 2700–6500 K selon les modèles) pour s’adapter aux ambiances, ou lumière du jour fixe (5600 K).
- **Le bruit des ventilateurs** : il s’entend dans le micro. Beaucoup de projecteurs ont un mode silencieux, au prix d’une puissance réduite.
- **L’alimentation** : batterie ou secteur stable (onduleur). Une coupure au milieu d’une interview, c’est une prise perdue.

### Le schéma d’interview classique

1. **Principale** douce de trois quarts, du côté où regarde la personne (éclairage court).
2. **Contre-jour** léger pour détacher les cheveux et les épaules.
3. **Touche de fond** : une petite source sur le décor pour lui donner de la profondeur.
4. **Débouchage** ou réflecteur selon le contraste voulu.

C’est exactement le décor « Plateau interview » du studio 3D : ouvrez-le et identifiez chaque source.

::decor{id="interview"}

:::retenir
- Vitesse **fixée à 1/(2 × cadence)** ; exposition réglée par **ouverture, ISO et ND**.
- **25 i/s – 1/50** sous secteur 50 Hz.
- Chaque **0,3 de densité ND = 1 IL**.
- Balance des blancs **fixe** pendant un plan.
- Le flash ne sert à rien : lumières **continues**, fidèles en couleur, silencieuses.
:::

::mission{id="video-180"}

:::erreurs
- **Régler l’exposition à la vitesse** (1/2000 en plein soleil) : mouvements saccadés.
- **Oublier le ND** en extérieur : on ferme à f/11 et l’interview perd son fond flou.
- **Mélanger des LED de températures différentes** sans les accorder.
- **Laisser la balance et l’exposition en automatique** : l’image « respire » au milieu du plan quand quelqu’un passe.
- **Pousser un ND variable au maximum** : croix sombre et dominante.
:::

:::atelier{duree="60 min"}
**Une interview de 30 secondes.**

1. Installez une personne près d’une fenêtre, de trois quarts (lumière principale).
2. Caméra ou téléphone en mode manuel : 25 i/s, 1/50, balance fixée sur une carte grise.
3. Réglez l’exposition à l’ouverture et à l’ISO, en vérifiant le zébra ou l’histogramme.
4. Ajoutez un réflecteur, puis une petite lampe sur le fond.
5. Filmez 30 secondes, puis la même chose avec tout en automatique : comparez les deux versions sur un grand écran.
:::

:::exercice
**Interview en lumière continue.**

- [ ] Filmez 30 secondes d’une personne qui parle à 25 i/s, 1/50 s, puis à 1/1000 s : observez les mains.
- [ ] En extérieur, gardez f/2,8 et 1/50 s : combien de crans de ND faut-il ? Comparez avec le calcul de la leçon.
- [ ] Filmez un tube fluorescent à 25 i/s · 1/50, puis à 30 i/s · 1/60 : voyez-vous un scintillement ?
- [ ] Dans le studio 3D, décor « Plateau interview » puis mission « Exposer en vidéo avec la règle des 180° ».
:::
