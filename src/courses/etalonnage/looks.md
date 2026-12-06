Un **look** est une intention visuelle : une ambiance, une cohérence entre plusieurs images. Il ne s’invente pas sur une image : il se construit sur une image **corrigée**, se vérifie sur plusieurs, et se décline.

## Construire un look en cinq décisions

1. **Le contraste** : fort et dramatique, ou doux et pastel ?
2. **La température générale** : chaude, neutre, froide ?
3. **Les ombres** : neutres, bleutées, relevées (mates) ?
4. **Les hautes lumières** : blanches, dorées, crème ?
5. **La saturation** : pleine, retenue, sélective ?

Une image réussie n’a pas cinq idées à la fois. Choisissez **deux décisions fortes** et gardez les autres discrètes.

### Pourquoi deux décisions, pas cinq

Chaque décision forte attire l’œil. Deux décisions se renforcent (ombres teal + peaux chaudes : elles s’opposent et se mettent en valeur). Cinq décisions se disputent : contraste dur, ombres violettes, hautes lumières vertes, saturation poussée et grain lourd, et le spectateur ne voit plus le sujet. Un look se décrit en **une phrase** : « chaud et doux », « froid et contrasté ». Si votre phrase en compte quatre, enlevez-en.

## Les recettes à connaître

| Look | Usage | Direction |
|---|---|---|
| **Clean Luxe** | mariage, portrait élégant, robe blanche | propre, lumineux, peau naturelle, blancs légèrement crème mais jamais jaunes |
| **Golden Luxe** | heure dorée, anniversaire, décoration chaude | chaud, doré, profond, pas orange artificiel |
| **Teal & Orange propre** | clip, pub, portrait urbain | ombres bleu-vert, peaux chaudes, saturation maîtrisée |
| **Violet royal & or** | concert, soirée | ombres violettes, hautes lumières dorées |
| **Bleu nuit & ambre** | extérieur nuit, ville | noirs bleus, éclairages chauds |
| **Pastel pêche & bleu doux** | beauté, lifestyle | noirs relevés, faible contraste, couleurs tendres |
| **Olive, crème & terre** | mode, documentaire | verts sourds, bruns, blancs crème |

Les préréglages de l’onglet **Looks** du labo couleur (Clean luxe, Golden luxe, Teal & orange, Pastel doux, Froid éditorial, Noir & blanc) reprennent plusieurs de ces recettes : ce sont des points de départ, pas des résultats.

### Une recette décortiquée : le clean luxe

1. **Correction** parfaite d’abord : blancs neutres, peau dans la zone.
2. **Hautes lumières** très légèrement réchauffées (gain vers le jaune-orange, quelques pour cent) : les blancs deviennent crème.
3. **Ombres** neutres ou à peine froides, **noirs** pas tout à fait bouchés : douceur.
4. **Contraste** modéré, **saturation** légèrement réduite sauf sur la peau (TSL orange à peine remonté en luminance).
5. **Contrôle** : la robe blanche est-elle crème, ou jaune ? Si elle est jaune, réduisez le gain.

Deux décisions fortes ici : **blancs crème** et **douceur**. Le reste est discret.

## Le noir et blanc est aussi un look

Passer en noir et blanc n’est pas « retirer la couleur » : c’est **choisir comment chaque couleur devient un gris**. Un mélangeur noir et blanc (ou le TSL en luminance avant désaturation) permet d’éclaircir les orangés pour rendre la peau lumineuse, ou d’assombrir les bleus pour un ciel dramatique. Sur une peau foncée, assombrir les orangés rend vite le visage trop sombre : vérifiez la forme d’onde.

## Décliner sans repartir de zéro

Sur une série, un look ne se copie pas tel quel : chaque plan a sa lumière.

- **Synchronisez** le look (roues, TSL, courbe, calibration), puis **corrigez** image par image : exposition, balance, visage.
- **Ne synchronisez jamais la température et l’exposition** sans vérifier : deux plans sous des LED différentes n’ont pas les mêmes besoins.
- Gardez **une version naturelle de secours** pour chaque image : le client change souvent d’avis.

Dans Resolve, c’est la raison de la séparation en nœuds : les nœuds de **correction** se règlent plan par plan, le nœud de **look** se partage entre tous les plans (en le copiant, ou avec des groupes de plans).

:::retenir
- **Deux décisions fortes**, le reste discret, une phrase pour décrire le look.
- La peau reste crédible dans **tous** les looks : si elle vire, le look est trop fort.
- Un preset est un point de départ ; l’exposition et la peau se règlent toujours à la main.
:::

::labocouleur{panneau="looks" image="homme-peau-mate-sourire" consigne="Essayez chaque préréglage, puis ajustez-le dans Primaire et TSL : la peau doit rester crédible."}

:::terrain
**Selon l’événement** :
- **Mariage** : peaux et blancs avant tout. Les tenues traditionnelles (kita, bazin brodé, wax) ont des couleurs fortes que les mariés ont choisies : un look ne doit pas les dénaturer.
- **Shooting mode** : l’intention, le décor et les vêtements doivent raconter la même palette.
- **Anniversaire** : gardez l’énergie et les couleurs de la décoration, sans rendre les visages fluorescents.
- **Concert** : respectez l’ambiance LED (souvent très saturée, violette, bleue ou rouge), mais **isolez et protégez les visages**. Sous une LED rouge pure, une peau ne peut pas redevenir neutre : visez une peau lisible, pas « normale ».
:::

:::erreurs
- **Appliquer un preset et livrer** sans regarder les peaux.
- **Saturer pour « faire pro »** : c’est souvent l’inverse.
- **Changer de look d’une image à l’autre** dans la même série.
- **Teinter les blancs d’une robe de mariée** au point qu’elle paraisse sale.
:::

:::atelier{duree="60 min"}
**Un look en une phrase.**

1. Choisissez une image corrigée du labo (« Lifestyle » ou un portrait).
2. Écrivez votre look en une phrase de deux mots-clés maximum (« doré et doux »).
3. Construisez-le avec les roues et le TSL, sans preset.
4. Comparez avec le préréglage le plus proche du labo : qu’est-ce qui diffère ?
5. Appliquez votre look à une deuxième image et corrigez ce qui doit l’être : notez les réglages modifiés.
:::

:::exercice
**Construire son preset de concert.**

- [ ] Sur trois images du même événement, étalonnez la première avec un look de votre choix.
- [ ] Synchronisez le look, puis corrigez chaque image : exposition, balance, hautes lumières, visage.
- [ ] Écrivez les valeurs que vous avez dû changer d’une image à l’autre : que vous apprend cette liste ?
- [ ] Sauvegardez le look comme point de départ, avec une note expliquant pour quelle lumière il a été fait.
:::
