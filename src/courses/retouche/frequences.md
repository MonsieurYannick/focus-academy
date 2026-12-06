La séparation de fréquences est la technique qui distingue un retoucheur d’un utilisateur de filtres. Elle part d’une idée simple : une image de peau contient deux informations superposées, qu’on peut **séparer, traiter chacune à part, puis réunir**.

## Deux couches d’information

- **La basse fréquence** : les **tons et les couleurs** — rougeurs, taches de pigmentation, ombres, transitions de lumière. C’est l’image floutée.
- **La haute fréquence** : la **texture** — pores, grain, petits poils, rides fines. C’est ce que le flou a retiré.

**Basse + haute = l’image d’origine.** On peut donc lisser les tons (basse) sans toucher aux pores (haute), ou corriger un défaut de texture sans changer la couleur. Un simple flou, lui, efface les deux en même temps : c’est la peau « plastique ».

### Le mot « fréquence »

Le vocabulaire vient du traitement du signal. Le long d’une ligne de l’image, une ombre de joue varie lentement (sur des dizaines ou des centaines de pixels) : c’est une variation de **basse fréquence**. Un pore varie très vite (sur quelques pixels) : c’est une variation de **haute fréquence**. Le flou gaussien agit comme un filtre qui ne laisse passer que les variations lentes. Le **rayon** du flou fixe la frontière entre les deux : tout ce qui est plus petit que lui part dans la haute fréquence.

::labo{outil="frequences" portrait="peau-claire-texture" consigne="Faites varier le lissage des tons, puis vérifiez que les pores restent visibles en ouvrant la photo en grand."}

Dans le labo, réglez « Lisser les tons » à 70 %, puis comparez les vues **Résultat** et **Plastique** : le flou a la même étendue et le même dosage, mais dans la vue Plastique il s’applique à toute l’image et emporte les pores. Zoomez sur une joue pour juger de la texture conservée.

## Mise en place dans Photopea ou Photoshop

1. **Dupliquez le calque de l’image deux fois.** Nommez le calque du bas « Basse fréquence » et celui du haut « Haute fréquence ».
2. **Masquez « Haute fréquence »** et sélectionnez « Basse fréquence » : **Filtre › Flou › Flou gaussien**. Augmentez le rayon **jusqu’à ce que les pores disparaissent** et pas plus (souvent 3 à 8 px pour un visage qui occupe l’image ; davantage sur un fichier de très haute définition).
3. **Réaffichez et sélectionnez « Haute fréquence »** : **Image › Appliquer une image**.
   - Image 8 bits : Calque *Basse fréquence*, Fusion *Soustraction*, Échelle **2**, Décalage **128**.
   - Image 16 bits : Calque *Basse fréquence*, Fusion *Addition*, cochez **Inverser**, Échelle **2**, Décalage **0**.
   - **Dans Photopea**, le champ s’appelle *Mode de fusion* et les modes **Soustraire** (8 bits) et **Additionner** (16 bits). Échelle et Décalage ne deviennent réglables qu’une fois ce mode choisi.
4. Passez le mode de fusion de « Haute fréquence » en **Lumière linéaire**. L’image doit redevenir identique à l’original : c’est votre contrôle.
5. Groupez les deux calques (« Séparation de fréquences »).

### Pourquoi ces chiffres

- **Soustraction** : on calcule original − flou, ce qui ne laisse que le détail. Ce détail est positif ou négatif autour de zéro ; comme une image ne peut pas contenir de valeurs négatives, on le **divise par 2 (Échelle)** et on le **décale de 128** (le gris moyen en 8 bits). Le gris uniforme représente donc « aucun détail ».
- **Lumière linéaire** : ce mode éclaircit ou assombrit le calque du dessous de **deux fois** l’écart au gris moyen. Il annule exactement la division par 2 : basse + 2 × (détail ÷ 2) = original.
- En 16 bits, la recette change parce que les calculs se font autrement ; la recette « Addition, Inverser » donne le même résultat sans perte d’arrondi.

En 8 bits, la division par 2 fait perdre un peu de précision : la recomposition peut différer de l’original d’un niveau sur certains pixels. C’est invisible à l’œil, mais c’est une raison de préférer travailler en 16 bits quand c’est possible.

:::astuce
Photopea propose aussi, dans le menu Image, une commande **« Wavelet Decompose »** qui découpe l’image en plusieurs niveaux de détail. Elle repose sur la même idée (séparer les tailles de détail), mais elle n’est pas étudiée dans ce cours : apprenez d’abord la méthode à deux calques, qui est la même partout.
:::

:::retenir
- Le **rayon** se règle à l’œil : le plus petit qui fait disparaître les pores dans la basse fréquence.
- Vérifiez toujours qu’avec les deux calques visibles, l’image est **identique à l’original** avant de commencer à retoucher.
- On ne floute jamais le calque « Haute fréquence » : on le corrige au correcteur ou au tampon, en mode **Calque actif**.
:::

## Choisir le rayon selon la tâche

| Tâche | Rayon | Pourquoi |
|---|---|---|
| Uniformiser les tons d’une peau, garder les pores | petit : les pores disparaissent juste dans la basse | toute la texture fine reste en haute fréquence |
| Retirer des marques plus larges (cicatrice d’acné, ridule) au tampon en haute fréquence | plus grand | ces marques passent dans la haute fréquence et se traitent comme de la texture |

Certains retoucheurs montent **deux séparations** successives (un petit et un grand rayon) pour des peaux très marquées. Commencez par une seule.

:::erreurs
- **Mauvais réglages d’« Appliquer une image »** (8 et 16 bits inversés) : l’image recomposée est voilée ou contrastée.
- **Rayon trop grand** : la basse fréquence contient des formes du visage, et la lisser déforme le volume.
- **Oublier le mode Lumière linéaire** : la texture paraît grise et la recomposition est fausse.
- **Travailler sur un calque fusionné** sans garder l’original : impossible de revenir en arrière.
:::

:::atelier{duree="45 min"}
**Construire et vérifier sa séparation.**

1. Ouvrez « Peau claire, texture naturelle » dans Photopea (ouvrez-la dans le labo retouche sans rien régler, cliquez sur **Exporter** pour l’enregistrer, puis dans Photopea **Fichier › Ouvrir**).
2. Vérifiez sa profondeur (Image › Mode) : 8 bits pour un JPEG.
3. Montez la séparation de fréquences en suivant les étapes ci-dessus.
4. Masquez/affichez le groupe : l’image ne doit pas changer à l’œil, même à 200 %.
5. Affichez la haute fréquence seule (en mode Normal) : vous devez voir un gris uniforme avec la texture, comme dans la vue « Haute » du labo.
6. Recommencez avec trois rayons (2, 5, 10 px) et notez celui qui sépare le mieux les pores.
:::

:::exercice
**Comprendre en observant.**

- [ ] Avec la séparation montée, prenez la pipette sur une zone de peau sans défaut de la haute fréquence : quelle valeur lisez-vous ? Pourquoi ?
- [ ] Peignez une tache rouge vif sur la basse fréquence : la texture reste-t-elle par-dessus ?
- [ ] Dans le labo, comparez les vues Basse et Haute pour deux portraits de carnations différentes : où se trouvent les rougeurs, où se trouvent les pores ?
:::
