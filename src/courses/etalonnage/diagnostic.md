Une couleur ratée a presque toujours **une cause précise**. Plutôt que d’ajouter des corrections, remontez à la cause : c’est plus rapide et plus propre. Cette leçon rassemble les pannes les plus courantes et la première chose à essayer.

## La table de diagnostic

Les « premières corrections » sont des **points de départ** issus de la pratique, exprimés pour des curseurs de type Lightroom ; adaptez l’ampleur à votre logiciel et à l’image.

| Problème | Cause probable | Première correction |
|---|---|---|
| **La peau est orange** | température trop chaude, saturation orange trop forte | température vers le froid, saturation orange −5, luminance orange +5 |
| **La peau est magenta** | teinte trop haute, roue des médiums violette | teinte vers le vert, saturation des médiums −3 à −8 |
| **La peau est verte ou grise** | teinte trop basse, dominante verte | teinte +5, saturation verte −15, saturation jaune −10 |
| **Les blancs sont bleus** | balance trop froide | température vers le chaud, saturation des ombres −5 |
| **Les blancs sont jaunes** | balance trop chaude, hautes lumières trop dorées | température vers le froid, saturation des hautes lumières −5 à −10 |
| **Le teal envahit le visage** | TSL bleu/aqua trop large | réduire la saturation des ombres, masquer le visage |
| **Les couleurs sont boueuses** | trop de corrections contradictoires | remettre à zéro, reprendre étape par étape |
| **Les noirs sont bouchés** | noirs, courbe et contraste trop forts en même temps | remonter les noirs de +10, adoucir la courbe |
| **L’image ressemble à un filtre** | saturation trop forte ou roues à fond | diviser les saturations par deux, remettre la peau |
| **Bandes dans un ciel ou un mur dégradé** | fichier 8 bits trop étiré, compression forte | réduire le contraste local sur la zone, ajouter un léger grain ; à la prise de vue : 10 bits, exposition juste |
| **Noirs gris sur un lecteur, justes sur un autre** | plage vidéo/données mal lue | vérifier les réglages de plage à l’export et dans le lecteur avant de toucher à l’étalonnage |
| **La peau « grésille » en vidéo** | masque ou qualificateur troué | adoucir et nettoyer le masque, l’élargir |

## La règle des trois questions

Avant de corriger :

1. **Que disent les scopes ?** (parade sur une zone neutre, vectorscope sur la peau, forme d’onde pour les noirs et blancs)
2. **Quelle est la cause la plus simple ?** (balance, exposition, une seule saturation)
3. **Le dernier réglage touché est-il le coupable ?** Désactivez-le, puis réactivez-le.

### Une enquête, pas une série d’essais

La tentation est d’essayer des curseurs au hasard jusqu’à ce que ce soit mieux. Chaque essai ajoute une correction qui en contredit une autre. Une méthode d’enquête :

1. **Observer** : décrivez le problème avec des mots précis (« les ombres du visage sont vertes », pas « c’est moche »).
2. **Localiser** : quelle zone tonale (ombres, médiums, hautes lumières) ? Quelle zone de l’image ? La parade et la forme d’onde répondent.
3. **Remonter** : quel réglage agit sur cette zone ? Désactivez-les un à un (dans Resolve, nœud par nœud).
4. **Corriger une seule chose**, puis revérifier les scopes.

## Une dominante n’est pas un look

Une dominante **voulue** est cohérente, présente sur toute la série, et laisse la peau crédible. Une dominante **ratée** est un accident : elle disparaît quand vous la neutralisez sur la parade. Avant de la garder « parce que c’est cinéma », vérifiez que vous pourriez la supprimer d’un geste.

## Quand la cause est à la prise de vue

Certaines pannes ne se corrigent pas, elles s’atténuent :

- **Deux lumières de couleurs différentes** sur un même visage (fenêtre d’un côté, ampoule de l’autre) : aucune balance ne rend les deux côtés neutres. Il faut un masque par zone, et la prochaine fois, une gélatine ou une source accordée.
- **Hautes lumières écrêtées** : le détail perdu ne revient pas. On peut adoucir la transition vers le blanc, pas recréer une texture.
- **LED à spectre pauvre** : certaines couleurs (souvent les rouges et les peaux) sont mal enregistrées dès la prise de vue. L’étalonnage les rapproche, sans les rendre parfaitement justes.

Notez ces pannes dans votre carnet : elles sont la meilleure raison d’améliorer votre éclairage.

:::retenir
- **Cause avant symptôme** : on corrige la balance plutôt que de désaturer toutes les couleurs.
- **Une seule chose à la fois**, scopes ouverts.
- Désactivez / réactivez chaque réglage : celui qui change quelque chose d’imprévu est le suspect.
- Ce qui est perdu à la prise de vue s’atténue, ne se répare pas.
:::

::labocouleur{defi="dominante"}

:::erreurs
- **Corriger le symptôme** (désaturer une peau orange) sans corriger la cause (balance).
- **Ajouter un masque pour cacher une erreur** : l’erreur reste.
- **Juger après 20 minutes sans pause** : l’œil s’est habitué.
- **Retoucher l’étalonnage parce qu’un lecteur affiche mal** sans vérifier la plage vidéo.
:::

:::atelier{duree="45 min"}
**Le jeu des pannes.**

1. Par deux, chacun prend une image du labo et y crée en secret **une** panne de la table (sur une copie, ou en notant ses réglages).
2. Échangez les images. L’autre applique la règle des trois questions par écrit, scopes ouverts.
3. Il propose une cause, puis corrige une seule chose.
4. Comparez avec la panne réelle : la cause était-elle la bonne ? Changez les rôles.
:::

:::exercice
**Le patient bleu-vert.**

- [ ] Choisissez une photo ratée de votre téléphone (ampoule, néon, ombre verte).
- [ ] Ouvrez-la dans le labo, « Mon image », et appliquez la règle des trois questions en écrivant vos réponses.
- [ ] Corrigez **une** cause à la fois, avec capture d’écran des scopes avant/après chaque étape.
- [ ] Exportez et comparez : laquelle de vos corrections a fait le plus d’effet ?
:::
