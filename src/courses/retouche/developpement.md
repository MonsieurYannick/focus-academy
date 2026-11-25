La moitié d’une bonne retouche se joue **avant** le premier coup de pinceau. Un RAW bien développé donne une peau saine, des couleurs justes et des hautes lumières préservées ; un RAW mal développé oblige à « réparer » ensuite, et ça se voit toujours.

Outils : **Lightroom / Camera Raw**, ou dans Photopea **Filtre › Camera Raw**. Les noms des curseurs sont proches d’un logiciel à l’autre ; leurs effets exacts diffèrent un peu.

## Pourquoi le RAW

Un JPEG est une image déjà **décidée** par l’appareil : balance des blancs, contraste, netteté et réduction de bruit appliqués, puis compression sur 8 bits par canal (256 niveaux). Un RAW est la **mesure du capteur**, avec bien plus de niveaux par canal (souvent 12 ou 14 bits selon les boîtiers). Conséquences pratiques :

- la **balance des blancs** se change sans perte, comme si on la réglait à la prise de vue ;
- les **hautes lumières** gardent souvent un peu de détail récupérable ;
- les **dégradés de peau** supportent mieux les corrections sans faire de bandes.

Si vous n’avez qu’un JPEG, tout ce qui suit s’applique, avec moins de marge : allez-y plus doucement.

## L’ordre des réglages

1. **Profil** : *Adobe Portrait* ou *Adobe Color* (Lightroom), ou le profil neutre du boîtier. C’est la base de toutes les couleurs de peau. Comparez deux profils avant de commencer : l’écart sur la peau est souvent plus grand que celui de n’importe quel curseur.
2. **Balance des blancs** : pipette sur une **zone neutre** (carte grise, blanc d’une chemise, gris d’un mur), puis ajustez à l’œil sur la peau. Une peau doit avoir l’air *vivante*, ni grise ni orange.
3. **Exposition** : réglez sur le visage, pas sur le fond.
4. **Hautes lumières et ombres** : récupérez le détail du front et des pommettes (hautes lumières −20 à −50 comme point de départ), ouvrez légèrement les ombres.
5. **Blancs et noirs** : fixez les extrémités de l’histogramme sans les écraser. Maintenez Alt (Lightroom) en glissant pour voir les zones qui écrêtent.
6. **TSL (teinte, saturation, luminance)** : c’est là que se travaille la peau.
7. **Netteté et bruit** : légers, la finition se fait à l’export.
8. **Corrections de l’objectif** : profil de l’objectif (vignetage, distorsion), et suppression des franges colorées sur les contours à contre-jour.

### Pourquoi la balance avant l’exposition

La balance change la luminosité relative des canaux : réchauffer une image fait monter le rouge, qui peut écrêter sur une peau sous lumière chaude. Fixez d’abord la couleur, puis l’exposition, puis vérifiez à nouveau les hautes lumières.

## La peau dans le panneau TSL

Les carnations se situent presque toutes dans les **orangés**, avec un peu de rouge et de jaune. Les valeurs ci-dessous sont des **points de départ**, à adapter image par image :

| Problème | Curseur | Réglage de départ |
|---|---|---|
| Peau trop saturée, « orange » | Saturation orange | −5 à −10 |
| Peau terne | Luminance orange | +5 à +10 |
| Rougeurs (joues, nez) | Teinte rouge vers l’orange, saturation rouge | +5 / −5 à −15 |
| Peau verdâtre (lumière LED bon marché) | Teinte jaune vers l’orange, saturation jaune | −5 à −10 / −5 à −10 |

**Pourquoi la luminance orange éclaire la peau sans tout éclaircir** : elle ne touche que les pixels de la famille orange. Le fond, les vêtements et les yeux ne bougent pas. C’est un éclairage ciblé, beaucoup plus propre qu’une exposition globale.

:::terrain
**Peaux foncées** : ne baissez pas trop la saturation orange, la peau devient **grise et cendrée** ; augmentez prudemment la luminance orange pour faire briller la peau plutôt que d’augmenter l’exposition globale. Si votre logiciel propose des masques automatiques « Personne › Peau du visage », utilisez-les pour un ajustement local, jamais pour éclaircir la carnation.

**Sous les tubes et LED des salles de réception** : la dominante verte est fréquente. Corrigez-la d’abord avec la **teinte** de la balance (vers le magenta), puis seulement en TSL.
:::

## Les curseurs dangereux

- **Clarté négative** : lisse la peau… et la transforme en plastique. Évitez au-delà de −10.
- **Texture** : −5 à −15 au maximum pour adoucir légèrement ; la vraie retouche de peau se fait ensuite.
- **Vibrance et saturation globales** : elles touchent la peau en premier. Préférez les réglages par couleur.
- **Réduction du bruit poussée** : elle lisse la peau autant que le bruit. Dosez-la à 100 %, sur la joue.

## Développer une série

Une séance, c’est souvent cent images sous la même lumière. Développez **une** image représentative avec soin, puis **synchronisez** (Lightroom) ou copiez les réglages vers les autres, et ajustez seulement l’exposition et la balance image par image. Vous gagnez du temps et, surtout, vous obtenez une série cohérente.

:::retenir
**Corriger avant de styliser.** Après le développement, vous devez avoir une image neutre, saine et réaliste. L’ambiance (chaude, froide, cinéma) viendra à la fin, sur une base propre.
:::

::labo{outil="comparer" portrait="peau-mate-boucles"}

:::erreurs
- **Régler la balance des blancs sur le fond coloré** au lieu d’une zone neutre.
- **Pousser l’exposition pour éclaircir une peau foncée** : la peau devient grise et le fond brûle.
- **Lisser la peau dès le RAW** avec texture et clarté à −50 : il n’y a plus rien à retoucher, et rien de crédible.
- **Changer de profil à la fin** : toutes les couleurs bougent, il faut tout reprendre.
:::

:::atelier{duree="45 min"}
**Le même RAW, trois profils.**

1. Ouvrez un de vos portraits RAW (ou, à défaut, un JPEG) dans Camera Raw (Photopea : Filtre › Camera Raw).
2. Faites trois copies et appliquez trois profils différents, sans toucher à rien d’autre.
3. Notez sur chacun la couleur de la peau, le contraste et la saturation des vêtements.
4. Choisissez le profil le plus juste et développez l’image jusqu’au bout dans l’ordre de la leçon.
:::

:::exercice
**Développer deux carnations.**

- [ ] Développez un portrait à peau claire et un portrait à peau foncée avec le même ordre de réglages.
- [ ] Pour chacun, notez les valeurs de TSL orange finales : pourquoi sont-elles différentes ?
- [ ] Faites une version « peau orange » volontairement ratée, puis corrigez-la avec le tableau ci-dessus.
- [ ] Exportez les deux versions côte à côte et comparez-les sur votre téléphone : la peau reste-t-elle crédible ?
:::
