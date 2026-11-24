La séparation est prête. Il reste à s’en servir **avec retenue** : c’est là que se fait la différence entre une peau soignée et une peau cireuse.

## Sur la basse fréquence : uniformiser les tons

Objectif : réduire les rougeurs, les taches de pigmentation et les transitions brutales de couleur, **sans aplatir le volume** du visage.

1. **Sélection au lasso**, contour progressif de 20 à 40 px, sur **une seule zone** à la fois (une joue, le front) — jamais tout le visage d’un coup.
2. **Flou gaussien** léger sur cette sélection (rayon 1,5 à 3 fois celui de la séparation), ou **pinceau mélangeur** à faible intensité pour fondre les taches.
3. Pour une tache de couleur isolée : **pinceau normal à 5–10 % d’opacité**, couleur prélevée (Alt + clic) juste à côté, et quelques passages.
4. **Vérifiez en masquant le groupe** : le visage doit garder ses ombres et ses lumières.

## Sur la haute fréquence : corriger la texture

- **Tampon** en mode **Calque actif** pour remplacer la texture d’un bouton, d’une ride fine ou d’un pore dilaté par une texture saine voisine. La couleur ne bouge pas, puisqu’elle est dans l’autre calque.
- On ne floute **jamais** la haute fréquence et on ne la supprime jamais.

## Doser le résultat

Un retoucheur professionnel garde une **marge** : il réduit l’opacité du groupe ou de ses corrections pour que l’effet reste crédible.

- Opacité des corrections de basse fréquence : **50 à 80 %**.
- Si la peau paraît trop lisse : dupliquez la haute fréquence pour renforcer légèrement la texture (60 à 100 % de la copie), comme le curseur « Intensité de la texture » du labo.

:::retenir
Zone par zone, sélection progressive, petite dose, vérification constante avant/après. **La basse fréquence corrige la couleur, la haute fréquence corrige la texture.** Si vous floutez la texture, vous êtes revenu au filtre « plastique ».
:::

::labo{outil="frequences" portrait="peau-mate-boucles"}

:::terrain
**Peaux foncées et métissées** : les zones de pigmentation (autour de la bouche, front, contour des yeux) sont souvent plus sombres que le reste du visage. Elles s’uniformisent très bien en basse fréquence, **zone par zone**. Mais ne cherchez pas un teint parfaitement uniforme : les variations naturelles de teinte donnent la profondeur et la vie d’une peau foncée.
:::

:::erreurs
- **Flouter tout le visage d’un coup** : le nez et les pommettes s’aplatissent.
- **Sélections sans contour progressif** : marques de transition visibles.
- **Corriger les ombres du visage** au lieu des taches : on retire le volume, pas les défauts.
:::

:::exercice
**Uniformiser sans plastifier.**

- [ ] Sur « Peau mate, cheveux bouclés », uniformisez la joue et le front, zone par zone.
- [ ] Corrigez trois défauts de texture à la haute fréquence au tampon.
- [ ] Comparez votre résultat avec la vue « Plastique » du labo au même niveau de lissage.
- [ ] Exportez un avant/après et notez l’opacité finale de vos corrections.
:::
