La séparation est prête. Il reste à s’en servir **avec retenue** : c’est là que se fait la différence entre une peau soignée et une peau cireuse.

## Sur la basse fréquence : uniformiser les tons

Objectif : réduire les rougeurs, les taches de pigmentation et les transitions brutales de couleur, **sans aplatir le volume** du visage.

1. **Sélection au lasso**, contour progressif de 20 à 40 px (à adapter à la taille de l’image), sur **une seule zone** à la fois (une joue, le front) — jamais tout le visage d’un coup.
2. **Flou gaussien** léger sur cette sélection (rayon 1,5 à 3 fois celui de la séparation), ou **pinceau mélangeur** à faible intensité pour fondre les taches.
3. Pour une tache de couleur isolée : **pinceau normal à 5–10 % d’opacité**, couleur prélevée (Alt + clic) juste à côté, et quelques passages.
4. **Vérifiez en masquant le groupe** : le visage doit garder ses ombres et ses lumières.

### Pourquoi « zone par zone »

Le volume d’un visage est lui-même une information de basse fréquence : l’ombre sous la pommette, la lumière sur l’arête du nez, la rondeur du front. Une sélection qui traverse ces limites — de la joue éclairée jusqu’à l’ombre de la mâchoire — mélange l’ombre et la lumière : le flou fait disparaître le relief. En restant **à l’intérieur d’une zone de même éclairage**, on n’égalise que les taches, pas la lumière.

## Sur la haute fréquence : corriger la texture

- **Tampon** en mode **Calque actif** pour remplacer la texture d’un bouton, d’une ride fine ou d’un pore dilaté par une texture saine voisine. La couleur ne bouge pas, puisqu’elle est dans l’autre calque.
- **Correcteur** en mode **Calque actif** : possible, mais il peut produire des taches grises plus claires ou plus sombres que le gris moyen. Vérifiez à 100 %.
- On ne floute **jamais** la haute fréquence et on ne la supprime jamais.

### Pourquoi le tampon devient sûr en haute fréquence

Sur une image normale, le tampon copie aussi la couleur et la luminosité : il laisse des taches si la source est éclairée autrement. Sur le calque de haute fréquence, il n’y a **plus** ni couleur ni lumière, seulement du détail autour du gris moyen. Le tampon n’y copie que de la texture, et la couleur reste celle de la basse fréquence. C’est le meilleur des deux outils.

## Doser le résultat

Un retoucheur professionnel garde une **marge** : il réduit l’opacité du groupe ou de ses corrections pour que l’effet reste crédible.

- Opacité des corrections de basse fréquence : **50 à 80 %** comme point de départ.
- Si la peau paraît trop lisse : dupliquez la haute fréquence pour renforcer légèrement la texture (60 à 100 % de la copie), comme le curseur « Intensité de la texture » du labo.

### Travailler sur un calque à part

Plutôt que de peindre directement sur la basse fréquence, créez un **calque vide écrêté** (masque d’écrêtage) au-dessus d’elle et peignez dessus. Vous pourrez doser son opacité, effacer un geste, ou supprimer toute la correction sans toucher à la séparation.

:::retenir
Zone par zone, sélection progressive, petite dose, vérification constante avant/après. **La basse fréquence corrige la couleur, la haute fréquence corrige la texture.** Si vous floutez la texture, vous êtes revenu au filtre « plastique ».
:::

::labo{outil="frequences" portrait="peau-mate-boucles" consigne="Uniformisez les tons sans perdre la texture, puis comparez dans Avant / après."}

Dans le labo, essayez le même portrait avec trois réglages de « Rayon de séparation » et d’« Étendue du lissage » : notez à partir de quand le volume des pommettes commence à s’aplatir.

:::terrain
**Peaux foncées et métissées** : les zones de pigmentation (autour de la bouche, front, contour des yeux) sont souvent plus sombres que le reste du visage. Elles s’uniformisent très bien en basse fréquence, **zone par zone**. Mais ne cherchez pas un teint parfaitement uniforme : les variations naturelles de teinte donnent la profondeur et la vie d’une peau foncée.

**Peaux brillantes** (chaleur, sueur) : un reflet est à la fois une tache de lumière (basse fréquence) et un détail fin (haute fréquence). Atténuez sa basse fréquence à faible opacité pour le rendre moins dur, mais gardez son cœur : c’est lui qui donne le relief.
:::

:::erreurs
- **Flouter tout le visage d’un coup** : le nez et les pommettes s’aplatissent.
- **Sélections sans contour progressif** : marques de transition visibles.
- **Corriger les ombres du visage** au lieu des taches : on retire le volume, pas les défauts.
- **Peindre la basse fréquence avec une couleur prélevée loin de la zone** : tache de couleur fausse.
:::

:::atelier{duree="60 min"}
**Une joue, trois méthodes.**

1. Sur la basse fréquence de « Peau mate, cheveux bouclés », choisissez une joue.
2. Méthode A : sélection progressive + flou gaussien. Méthode B : pinceau mélangeur. Méthode C : pinceau à 7 % avec couleur prélevée. Chaque méthode sur un calque écrêté différent.
3. Comparez-les une à une à 100 % et à 25 %.
4. Gardez la meilleure, ajustez son opacité, et notez pourquoi elle l’a emporté.
:::

:::exercice
**Uniformiser sans plastifier.**

- [ ] Sur « Peau mate, cheveux bouclés », uniformisez la joue et le front, zone par zone.
- [ ] Corrigez trois défauts de texture à la haute fréquence au tampon.
- [ ] Comparez votre résultat avec la vue « Plastique » du labo au même niveau de lissage.
- [ ] Exportez un avant/après et notez l’opacité finale de vos corrections.
:::
