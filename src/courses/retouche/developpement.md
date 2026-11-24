La moitié d’une bonne retouche se joue **avant** le premier coup de pinceau. Un RAW bien développé donne une peau saine, des couleurs justes et des hautes lumières préservées ; un RAW mal développé oblige à « réparer » ensuite, et ça se voit toujours.

Outils : **Lightroom / Camera Raw**, ou dans Photopea **Filtre › Camera Raw**. Les noms des curseurs sont les mêmes.

## L’ordre des réglages

1. **Profil** : *Adobe Portrait* ou *Adobe Color* (Lightroom), ou le profil neutre du boîtier. C’est la base de toutes les couleurs de peau.
2. **Balance des blancs** : pipette sur une **zone neutre** (carte grise, blanc d’une chemise, gris d’un mur), puis ajustez à l’œil sur la peau. Une peau doit avoir l’air *vivante*, ni grise ni orange.
3. **Exposition** : réglez sur le visage, pas sur le fond.
4. **Hautes lumières et ombres** : récupérez le détail du front et des pommettes (hautes lumières −20 à −50), ouvrez légèrement les ombres.
5. **Blancs et noirs** : fixez les extrémités de l’histogramme sans les écraser.
6. **TSL (teinte, saturation, luminance)** : c’est là que se travaille la peau.
7. **Netteté et bruit** : légers, la finition se fait à l’export.

## La peau dans le panneau TSL

Les carnations se situent presque toutes dans les **orangés**, avec un peu de rouge et de jaune.

| Problème | Curseur | Réglage typique |
|---|---|---|
| Peau trop saturée, « orange » | Saturation orange | −5 à −10 |
| Peau terne | Luminance orange | +5 à +10 |
| Rougeurs (joues, nez) | Teinte rouge vers l’orange, saturation rouge | +5 / −5 à −15 |
| Peau verdâtre (lumière LED bon marché) | Teinte jaune vers l’orange, saturation jaune | −5 à −10 / −5 à −10 |

:::terrain
**Peaux foncées** : ne baissez pas trop la saturation orange, la peau devient **grise et cendrée** ; augmentez prudemment la luminance orange pour faire briller la peau plutôt que d’augmenter l’exposition globale. Si votre logiciel propose des masques automatiques « Personne › Peau du visage », utilisez-les pour un ajustement local, jamais pour éclaircir la carnation.
:::

## Les curseurs dangereux

- **Clarté négative** : lisse la peau… et la transforme en plastique. Évitez au-delà de −10.
- **Texture** : −5 à −15 au maximum pour adoucir légèrement ; la vraie retouche de peau se fait ensuite.
- **Vibrance et saturation globales** : elles touchent la peau en premier. Préférez les réglages par couleur.

:::retenir
**Corriger avant de styliser.** Après le développement, vous devez avoir une image neutre, saine et réaliste. L’ambiance (chaude, froide, cinéma) viendra à la fin, sur une base propre.
:::

:::erreurs
- **Régler la balance des blancs sur le fond coloré** au lieu d’une zone neutre.
- **Pousser l’exposition pour éclaircir une peau foncée** : la peau devient grise et le fond brûle.
- **Lisser la peau dès le RAW** avec texture et clarté à −50 : il n’y a plus rien à retoucher, et rien de crédible.
:::

:::exercice
**Développer deux carnations.**

- [ ] Développez un portrait à peau claire et un portrait à peau foncée avec le même ordre de réglages.
- [ ] Pour chacun, notez les valeurs de TSL orange finales : pourquoi sont-elles différentes ?
- [ ] Faites une version « peau orange » volontairement ratée, puis corrigez-la avec le tableau ci-dessus.
- [ ] Exportez les deux versions côte à côte et comparez-les sur votre téléphone : la peau reste-t-elle crédible ?
:::
