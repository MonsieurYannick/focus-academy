La séparation de fréquences est la technique qui distingue un retoucheur d’un utilisateur de filtres. Elle part d’une idée simple : une image de peau contient deux informations superposées, qu’on peut **séparer, traiter chacune à part, puis réunir**.

## Deux couches d’information

- **La basse fréquence** : les **tons et les couleurs** — rougeurs, taches de pigmentation, ombres, transitions de lumière. C’est l’image floutée.
- **La haute fréquence** : la **texture** — pores, grain, petits poils, rides fines. C’est ce que le flou a retiré.

**Basse + haute = l’image d’origine, au pixel près.** On peut donc lisser les tons (basse) sans toucher aux pores (haute), ou corriger un défaut de texture sans changer la couleur. Un simple flou, lui, efface les deux en même temps : c’est la peau « plastique ».

::labo{outil="frequences" portrait="peau-claire-texture"}

Dans le labo, réglez « Lisser les tons » à 70 %, puis comparez les vues **Résultat** et **Plastique** : le flou a la même étendue et le même dosage, mais dans la vue Plastique il s’applique à toute l’image et emporte les pores. Zoomez sur une joue pour juger de la texture conservée.

## Mise en place dans Photopea ou Photoshop

1. **Dupliquez le calque de l’image deux fois.** Nommez le calque du bas « Basse fréquence » et celui du haut « Haute fréquence ».
2. **Masquez « Haute fréquence »** et sélectionnez « Basse fréquence » : **Filtre › Flou › Flou gaussien**. Augmentez le rayon **jusqu’à ce que les pores disparaissent** et pas plus (souvent 3 à 8 px pour un visage qui occupe l’image).
3. **Réaffichez et sélectionnez « Haute fréquence »** : **Image › Appliquer une image**.
   - Image 8 bits : Calque *Basse fréquence*, Fusion *Soustraction*, Échelle **2**, Décalage **128**.
   - Image 16 bits : Calque *Basse fréquence*, Fusion *Addition*, cochez **Inverser**, Échelle **2**, Décalage **0**.
4. Passez le mode de fusion de « Haute fréquence » en **Lumière linéaire**. L’image doit redevenir identique à l’original : c’est votre contrôle.
5. Groupez les deux calques (« Séparation de fréquences »).

:::retenir
- Le **rayon** se règle à l’œil : le plus petit qui fait disparaître les pores dans la basse fréquence.
- Vérifiez toujours qu’avec les deux calques visibles, l’image est **identique à l’original** avant de commencer à retoucher.
- On ne floute jamais le calque « Haute fréquence » : on le corrige au correcteur ou au tampon, en mode **Calque actif**.
:::

:::erreurs
- **Mauvais réglages d’« Appliquer une image »** (8 et 16 bits inversés) : l’image recomposée est voilée ou contrastée.
- **Rayon trop grand** : la basse fréquence contient des formes du visage, et la lisser déforme le volume.
- **Oublier le mode Lumière linéaire** : la texture paraît grise et la recomposition est fausse.
:::

:::atelier{duree="45 min"}
**Construire et vérifier sa séparation.**

1. Ouvrez « Peau claire, texture naturelle » dans Photopea (téléchargez-la depuis le labo, bouton Exporter sans retouche).
2. Montez la séparation de fréquences en 8 bits, en suivant les étapes ci-dessus.
3. Masquez/affichez le groupe : l’image ne doit pas changer d’un pixel.
4. Affichez la haute fréquence seule (en mode Normal) : vous devez voir un gris uniforme avec la texture, comme dans la vue « Haute » du labo.
5. Recommencez avec trois rayons (2, 5, 10 px) et notez celui qui sépare le mieux les pores.
:::
