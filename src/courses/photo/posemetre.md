Exposer juste, ce n’est pas « tâtonner jusqu’à ce que l’écran soit joli ». L’écran de l’appareil ment : sa luminosité est réglable, le soleil s’y reflète, et l’aperçu JPEG est plus contrasté que le RAW. On **mesure**, et on vérifie avec l’histogramme.

## Mesure réfléchie : ce que fait l’appareil

La cellule de l’appareil mesure la lumière **renvoyée** par la scène et suppose qu’elle est **gris moyen**. On dit souvent « 18 % de réflexion » ; en réalité, l’étalonnage des cellules (norme ISO 2720, constante de calibrage) correspond plutôt à un gris de **12 à 16 %** selon les sources et les fabricants. Retenez l’idée, pas le chiffre : **la cellule ramène tout vers un gris moyen**. C’est très bien… tant que la scène est moyenne.

- Une mariée en robe blanche sur fond blanc : l’appareil croit qu’il y a trop de lumière et **sous-expose** → la robe sort grise.
- Une personne à la peau très foncée sur fond noir : l’appareil croit qu’il manque de la lumière et **surexpose** → les noirs deviennent gris, la peau délavée.

Dans les deux cas, l’appareil ne se trompe pas de calcul : il se trompe de **sujet**. Il ne peut pas savoir si une surface est sombre parce qu’elle est peu éclairée, ou parce qu’elle est foncée.

### Les modes de mesure

| Mode | Ce qu’il regarde | Quand l’utiliser |
|---|---|---|
| **Matricielle / évaluative** | toute l’image, découpée en zones, avec des algorithmes du fabricant | scènes moyennes, reportage rapide |
| **Pondérée centrale** | surtout le centre | portraits simples, habitude ancienne |
| **Spot** (1 à quelques % du cadre) | une toute petite zone | mesurer un détail précis (une carte grise, une joue, un ciel) |

Aucun de ces modes ne résout le problème de fond : ils mesurent tous de la lumière **réfléchie**, donc ils dépendent de la clarté du sujet.

## Mesure incidente : ce que fait le posemètre

Le posemètre à calotte se place **au niveau du visage, calotte tournée vers l’appareil**, et mesure la lumière qui **arrive** sur le sujet. Il ignore la couleur du sujet : une peau claire, foncée, une robe blanche ou un costume noir seront tous restitués à leur juste valeur.

C’est pourquoi la mesure incidente est la référence en studio — et pourquoi elle est indispensable pour photographier **toutes les carnations** avec justesse.

### Pourquoi la calotte est une demi-sphère

La calotte blanche intègre la lumière venant de toute une demi-sphère, comme le ferait un visage en relief. Tournée vers l’appareil, elle « voit » la principale, le débouchage et les rebonds dans les mêmes proportions que le visage vu par l’objectif. Pour mesurer **une seule source** (le ratio), on éteint les autres ; certains posemètres permettent aussi de rentrer la calotte pour une mesure plus directionnelle.

:::retenir
- **Mesure réfléchie** (appareil) : rapide, mais trompée par les sujets très clairs ou très sombres.
- **Mesure incidente** (posemètre) : mesure la lumière, pas le sujet. Fiable pour toutes les peaux et tous les fonds.
- Au flash, seul un posemètre flash (ou un essai + histogramme) permet de mesurer : la cellule de l’appareil ne voit pas l’éclair avant la photo.
:::

## Sans posemètre : les solutions de remplacement

- **La carte grise** : posez-la au niveau du visage, face à l’appareil, et mesurez-la en spot (ou remplissez le cadre). Réglez en manuel, puis recadrez sans toucher aux réglages.
- **La paume de la main** : mesurez-la au même endroit, puis appliquez une correction **que vous aurez étalonnée vous-même** (comparez une fois votre paume à une carte grise ; l’écart dépend de votre peau). Repère souvent cité pour une paume claire : environ +1 IL — à vérifier, pas à appliquer les yeux fermés.
- **L’essai au flash** : déclenchez, regardez l’histogramme et les zones clignotantes (alerte de surexposition), corrigez à l’ouverture ou à la puissance, recommencez. C’est lent mais fiable.

## Lire l’histogramme

L’histogramme est le **décompte des pixels** du plus sombre (à gauche) au plus clair (à droite). Il n’y a pas de « bon » histogramme : un portrait low-key se tasse à gauche, un high-key à droite. Ce qui compte :

- **Un pic collé au bord droit** = hautes lumières brûlées, détail perdu définitivement (le studio 3D l’affiche en rouge : « HL »).
- **Un pic collé au bord gauche** = ombres bouchées.
- **La zone du sujet** doit être là où vous la voulez : une peau claire vers les 2/3 droits, une peau foncée vers le milieu.

### Pièges de l’histogramme de l’appareil

- Il est calculé sur l’**aperçu JPEG**, pas sur le RAW : un RAW garde en général un peu plus de marge dans les hautes lumières que ce que l’appareil affiche. Ne comptez pas sur cette marge, mais ne paniquez pas devant un léger clignotement.
- Il est **global** : une petite fenêtre brûlée au fond ne pèse presque rien, alors qu’un front brûlé est grave. Regardez **où** clignote l’alerte.
- Affichez l’**histogramme RVB** si votre boîtier le permet : un canal (souvent le rouge sur une peau sous lumière chaude) peut saturer alors que l’histogramme global semble sain.

:::astuce
Dans le studio 3D, la barre du bas affiche à la fois le **posemètre** (« Mesuré f/8 · réglé f/8 · 0 IL ») et l’**histogramme réel** calculé sur l’image. Faites varier l’ouverture : vous verrez l’histogramme glisser d’un IL à chaque cran.
:::

::mission{id="meter-basics"}

:::erreurs
- **Juger l’exposition sur l’écran** en plein soleil ou dans un studio sombre.
- **Mesurer avec la calotte tournée vers la source** au lieu de l’appareil : on mesure la principale seule et on surexpose dès qu’il y a un débouchage.
- **Mesurer à l’ombre de son propre corps** : vous mesurez votre ombre, pas la lumière du sujet.
- **Corriger une sous-exposition au flash avec la vitesse** : sous la synchro, ça ne change rien à l’éclair (leçon suivante).
- **Oublier de régler l’ISO sur le posemètre** : il calcule l’ouverture pour la sensibilité qu’on lui donne.
:::

:::atelier{duree="60 min"}
**Étalonner ses repères.**

1. Placez une carte grise (ou à défaut une feuille gris moyen imprimée) dans une lumière stable, près d’une fenêtre.
2. Mesurez-la en spot : notez le réglage. C’est votre référence.
3. Mesurez au même endroit votre paume, un tissu blanc, un tissu noir. Notez l’écart en IL de chacun avec la référence.
4. Photographiez les trois tissus avec la **référence** : ils doivent sortir respectivement clair, blanc détaillé et noir détaillé.
5. Gardez la note « paume = référence + x IL » dans votre carnet : c’est votre posemètre de poche.
:::

:::exercice
**La robe blanche et le costume noir.**

- [ ] Photographiez un objet blanc sur fond blanc en mode automatique, puis un objet noir sur fond noir. Observez l’erreur d’exposition.
- [ ] Refaites les deux en manuel, en mesurant sur une **carte grise** (ou votre paume corrigée) placée devant le sujet.
- [ ] Comparez les histogrammes des quatre images.
- [ ] Dans le studio 3D, mission « Lire le posemètre » : réussissez-la au tiers de diaph près.
:::
