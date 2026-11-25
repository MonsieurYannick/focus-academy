La correction primaire rend une image **neutre, saine et lisible**. Elle touche à toute l’image, et elle ne cherche pas à « faire joli ». Tout le reste s’appuiera dessus.

## Étape 1 — La balance

1. Cherchez une zone qui doit être neutre : une chemise blanche, un mur gris, le blanc de l’œil, une carte grise filmée en début de plan.
2. Regardez la **parade RVB** sur cette zone : les trois canaux doivent être à la même hauteur.
3. Corrigez avec **Température** (bleu-jaune) d’abord, puis **Teinte** (vert-magenta).
4. Vérifiez sur la peau : elle doit être vivante, ni grise ni verte.

### Et s’il n’y a rien de neutre dans l’image ?

C’est fréquent : un portrait sur fond coloré, une scène de nuit. Alors :

- cherchez un **neutre approximatif** : le blanc de l’œil (sans le reflet), les dents, une couture blanche, un reflet spéculaire (il prend la couleur de la source) ;
- appuyez-vous sur le **vectorscope** : la peau doit pointer vers la zone des tons chair ;
- demandez-vous **quelle était la lumière** : une scène éclairée à la bougie doit rester chaude. Neutraliser ce n’est pas tout ramener au gris, c’est retirer la dominante **non voulue**.

## Étape 2 — L’exposition et l’étendue

Sur la **forme d’onde** :

- Placez les **noirs** vers 2 à 8 % : du noir, avec du détail.
- Placez les **blancs** vers 90 à 98 % : lumineux, sans écrêter.
- Placez la **peau** à sa luminance naturelle, sans la forcer vers le haut.
- **Contraste** : étirez l’image entre ces deux bornes. Il agit autour d’un **pivot** : ce niveau ne bouge pas, tout le reste s’écarte.

Ces repères (noirs vers 2–8 %, blancs vers 90–98 %) sont des habitudes de travail pour une image « standard » diffusée sur le web, pas une norme : un low-key aura des noirs plus francs, un pastel des noirs relevés.

### Pourquoi le pivot compte

Monter le contraste éloigne chaque valeur du pivot : ce qui est au-dessus monte, ce qui est en dessous descend. Si le pivot est au milieu (50 %) et que la peau est à 40 %, monter le contraste **assombrit la peau**. Placez le pivot **à la hauteur du sujet** : le contraste agit alors autour de lui, sans le déplacer. Le labo l’indique sous le curseur.

## Étape 3 — Les trois roues

| Roue | Zone d’action | Ce qu’on lui demande |
|---|---|---|
| **Lift** | ombres | noirs neutres ou légèrement teintés |
| **Gamma** | tons moyens | la peau, la matière |
| **Gain** | hautes lumières | blancs justes, éclat |

Déplacer une roue colorie la zone ; son curseur de luminosité l’éclaircit ou l’assombrit. La couleur ajoutée est **complémentaire** de la couleur retirée : pousser le lift vers le bleu retire du jaune dans les ombres.

### Les zones se chevauchent

Lift, gamma et gain ne sont pas trois tiroirs séparés : chacun agit **le plus fort** dans sa zone et **de moins en moins** dans les autres. Le lift touche un peu les tons moyens ; le gain aussi. C’est ce qui donne des transitions douces — et c’est pourquoi un réglage de gain très coloré finit par teinter la peau. Après chaque roue, revérifiez la peau.

### Corriger une dominante qui n’est que dans une zone

La parade vous le montre : si seul le **bas** de la parade a trop de bleu, ce sont les ombres (lumière du ciel dans les ombres, typique en extérieur) → **lift** vers le jaune. Si seul le **haut** est trop chaud (une fenêtre ensoleillée, des lampes) → **gain** vers le bleu. Une dominante sur toute la hauteur → **balance** (température/teinte). Utiliser la bonne roue évite de déplacer ce qui était juste.

:::retenir
- **Balance, puis exposition, puis contraste, puis roues.** Dans cet ordre.
- Une petite déviation suffit : quelques pour cent de saturation sur une roue, rarement plus.
- Le **pivot** du contraste se place à la hauteur du sujet.
- Une dominante **localisée** se corrige avec la roue de sa zone, pas avec la balance globale.
:::

::labocouleur{defi="log-noirs-blancs"}

## Corriger un plan qui change

En vidéo, la lumière change parfois au cours d’un plan (un nuage passe, une porte s’ouvre). La primaire doit rester juste du début à la fin : vérifiez **plusieurs images du plan** (début, milieu, fin) avant de valider. Si l’écart est fort, Resolve permet d’**animer** les réglages avec des images clés ; commencez par trouver un réglage moyen qui tient sur tout le plan.

:::erreurs
- **Colorer les ombres sans avoir posé la balance** : les deux se contredisent.
- **Pousser le contraste pour compenser une exposition faible** : les noirs se bouchent.
- **Trois roues à fond** : les couleurs deviennent boueuses.
- **Neutraliser une lumière de bougie ou de coucher de soleil** : on tue l’ambiance réelle de la scène.
- **Laisser le pivot au milieu** sur une peau foncée : le contraste l’assombrit.
:::

:::atelier{duree="60 min"}
**Neutraliser en s’aidant des scopes.**

1. Dans le labo, défi « Neutraliser une dominante » : aidez-vous de la parade, pas de l’image.
2. Défi « Poser les noirs et les blancs » : étendez la forme d’onde entre 2–8 % et 90–98 %.
3. Recommencez les deux sur « Mon image » avec une photo de votre téléphone prise sous une ampoule.
4. Sur la même image, montez le contraste avec le pivot au milieu, puis avec le pivot à la hauteur du visage : comparez la peau.
5. Notez le réglage qui a eu l’effet le plus fort, et pourquoi.
:::

:::exercice
**La dominante localisée.**

- [ ] Photographiez une personne à l’ombre d’un bâtiment, par ciel bleu : les ombres sont souvent bleutées.
- [ ] Dans le labo (« Mon image »), repérez sur la parade dans quelle zone tonale est le bleu.
- [ ] Corrigez avec la roue lift seulement, puis avec la température seulement : laquelle respecte le mieux les hautes lumières ?
:::
