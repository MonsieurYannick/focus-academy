Un habillage se juge sur un téléphone tenu à 40 cm, pas sur un grand écran de montage. L’atelier vous fait produire un ensemble graphique cohérent pour une vidéo d’une minute.

:::atelier{duree="3 h"}
**Habillage complet d’une vidéo.** Habiller une vidéo de 60 secondes (issue du module 14) avec un ensemble graphique cohérent.

1. **Définition graphique (30 min)** : récupérez la charte du « client » (couleurs hexadécimales, logo vectoriel, polices) ; définissez les positions (titre, bandeau, sous-titres) et notez-les au pixel.
2. **Générique d’ouverture (30 min)** : une animation de 4 s (nom + logo), avec *ease out*, un contraste lisible, et un son.
3. **Bandeaux (30 min)** : trois bandeaux (nom, fonction) ; animation de 0,6 s ; position constante ; relecture sur téléphone.
4. **Infographie (30 min)** : un chiffre clé animé (compteur), une barre ou un schéma simple, avec apparition progressive et 2 s d’arrêt.
5. **Sous-titres (30 min)** : génération automatique, **relecture complète**, correction de l’orthographe, position et taille vérifiées sur téléphone.
6. **Contrôle final (30 min)** : visionnage complet sur trois écrans, lisibilité à petite taille, corrections de placement, export final.

**Réussi si** tous les éléments sont alignés au pixel près, chaque texte reste assez longtemps pour être lu, rien ne « clignote », la charte est respectée, et un spectateur lit chaque texte sans effort sur un téléphone tenu à 40 cm.
:::

## Exercices du module 15

:::exercice
**Exercice 15.1 — Trois animations du même titre (45 min).**

- [ ] Animez le même texte trois fois : apparition linéaire ; *ease out* ; anticipation + rebond.
- [ ] Laquelle « respire » ? Notez les réglages exacts (durées, courbes).
:::

:::exercice
**Exercice 15.2 — Une incrustation propre (1 h 30).**

- [ ] Tournez 30 secondes sur fond vert (ou bleu).
- [ ] Faites l’incrustation complète : masque, nettoyage, débordement, intégration sur un fond filmé ailleurs (direction de la lumière, grain).
- [ ] Critiquez le résultat : qu’est-ce qui trahit l’incrustation ?
:::

:::exercice
**Exercice 15.3 — Nettoyer un plan (1 h).**

- [ ] Prenez un plan avec un élément gênant (câble, panneau, personne au fond).
- [ ] Retirez-le par plan vide, clonage ou suivi.
- [ ] Mesurez votre temps : c’est exactement le type de prestation qui se facture à l’heure (module 16).
:::

:::exercice
**Exercice 15.4 — Habillage d’une série (1 h).**

- [ ] Concevez un modèle d’habillage (titre, bandeau, fin) réutilisable pour **cinq vidéos** d’une même série.
- [ ] Contrainte : on ne change que les textes et les images, jamais les positions.
:::

## Auto-évaluation du module 15

1. Quelles sont les deux règles de lisibilité d’un texte vidéo (taille et durée) ?
2. Pourquoi l’*ease in / ease out* est-il indispensable, et où le règle-t-on ?
3. Citez les conditions d’un tournage sur fond vert réussi.
4. Qu’est-ce que le débordement (*spill*) et comment le traite-t-on ?
5. Pourquoi un suivi planaire est-il utile pour remplacer un écran de téléphone ?
6. Pourquoi faut-il travailler en espace linéaire en compositing ?

:::correction{titre="Voir les réponses"}
1. **Taille** : environ 5 % de la hauteur de l’image pour un titre (2,5 % pour un sous-titre). **Durée** : 2 s minimum pour un mot, 3 à 4 s pour un titre, 4 à 6 s pour un bandeau.
2. Parce que rien ne bouge à vitesse constante dans la nature : sans *ease*, l’animation paraît mécanique et attire l’attention sur la technique. On le règle dans l’**éditeur de courbes**.
3. Fond tendu et éclairé uniformément ; sujet à distance du fond (1,5 à 2 m) ; éclairages séparés ; pas de vert sur la personne ; contours nets (pas de flou de mouvement, cheveux détachés).
4. Le débordement de la couleur du fond (le vert) sur les contours du sujet. On le traite avec un **suppresseur de débordement**, une légère désaturation des contours, un resserrement du masque et une correction de couleur locale.
5. Parce qu’un écran de téléphone est une **surface** : le suivi planaire permet d’y incruster une image fixe ou animée qui épouse ses mouvements et sa perspective.
6. Parce que les calculs de lumière (flous, fusions, effets) doivent se faire en linéaire ; sinon les dégradés deviennent grisâtres et les halos faux, « numériques ».
:::

:::retenir
L’habillage se juge à la **lisibilité** (taille, contraste, durée) et à la **régularité** (positions, polices, couleurs). L’animation se juge à ses **courbes** et à ses **pauses**. Le compositing se juge à l’**accord** de la lumière, du grain et des contours, pas à la propreté du masque. Et en effets visuels comme ailleurs, le tournage décide de l’essentiel : un fond vert bien éclairé vaut mieux que dix heures de post-production.
:::

**Test de sortie** : votre vidéo habillée est lisible sur un téléphone à 40 cm, avec des positions fixes et une charte respectée, et votre incrustation tient sans franges visibles.
