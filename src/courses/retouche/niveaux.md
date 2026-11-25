Une retouche réussie **ne se voit pas**. On voit une belle image, une peau saine, un regard vivant — jamais un filtre, jamais un visage de cire. Cette leçon pose la règle d’or du métier, l’ordre de travail, les trois niveaux de retouche qu’un client peut commander, et l’organisation des calques qui permet de revenir en arrière à tout moment.

## La règle d’or

> Une retouche premium doit être visible dans le rendu général, pas dans les défauts ou les excès.

Concrètement :

- On **conserve la texture de la peau** : les pores, le grain, les petits reliefs. Une peau sans pores n’est pas une belle peau, c’est un masque.
- On **corrige le temporaire, on respecte le permanent** : un bouton, une rougeur passagère, une trace d’oreiller s’effacent ; une cicatrice, un grain de beauté, des taches de rousseur, des rides d’expression font partie de la personne. On les adoucit éventuellement, avec son accord, on ne les supprime pas.
- On travaille **à 100 % pour le détail et à 25 % pour l’ensemble** : la plupart des retouches ratées sont parfaites en gros plan et fausses de loin.

### Pourquoi l’œil repère la retouche

Le cerveau connaît les visages mieux que n’importe quel objet. Il ne repère pas une retouche parce qu’il voit un outil, mais parce qu’il voit une **incohérence** : une peau lisse sur un visage aux cils très nets, une joue sans grain à côté d’un front texturé, un blanc d’œil plus lumineux que le reflet de la source. La règle pratique en découle : **tout ce que vous modifiez doit rester cohérent avec le reste de l’image** — même grain, même lumière, même netteté.

## L’ordre de travail

Toujours dans cet ordre — chaque étape s’appuie sur la précédente :

1. **Corriger** : développement du RAW, balance des blancs, exposition (leçon suivante).
2. **Nettoyer** : boutons, poussières, poils isolés, petites taches.
3. **Uniformiser** : séparation de fréquences pour les tons et les rougeurs.
4. **Sculpter** : dodge & burn, micro puis macro.
5. **Finir** : yeux, dents, cheveux, maquillage.
6. **Styliser** : couleur, ambiance (parcours Étalonnage).
7. **Exporter** : netteté, format, cohérence de la série.

Pourquoi cet ordre ? Parce que chaque étape **modifie la base** de la suivante. Nettoyer après avoir sculpté obligerait à refaire le dodge & burn sur les zones corrigées ; styliser avant d’avoir corrigé la couleur multiplierait les dominantes.

:::retenir
**Ne commencez jamais par un preset ou un filtre d’ambiance.** Une couleur stylisée sur une peau mal corrigée multiplie les défauts au lieu de les cacher.
:::

## Organiser ses calques : la retouche non destructive

Un fichier de retouche professionnelle se lit comme une recette. De bas en haut :

| Calque ou groupe | Contenu | Pourquoi séparé |
|---|---|---|
| **Fond** (verrouillé) | l’image développée, jamais touchée | revenir à l’original à tout moment |
| **Nettoyage** | calque vide, correcteur et tampon | doser ou effacer un geste raté |
| **Séparation de fréquences** (groupe) | basse et haute fréquence | tons et texture indépendants |
| **Dodge & burn** (groupe) | courbes avec masques | sculpter sans toucher aux pixels |
| **Finitions** | yeux, dents, maquillage | chaque zone réglable |
| **Couleur** | calques de réglage | changer d’ambiance sans tout refaire |
| **Vue d’aide** (groupe, masqué à l’export) | noir et blanc + courbe contrastée | voir les irrégularités |

Nommez chaque calque. Un client qui revient six mois plus tard pour « un peu moins de lissage » doit pouvoir être servi en cinq minutes, pas en refaisant tout. Enregistrez en **PSD** (Photopea l’ouvre et l’enregistre) et gardez ce fichier avec les originaux.

## Les trois niveaux de retouche

| Niveau | Ce qui est fait | Temps par image (ordre de grandeur) | Usages |
|---|---|---|---|
| **Légère** | développement, nettoyage des défauts temporaires, yeux légèrement éclaircis | 5 à 15 min | événement, mariage, portrait d’entreprise |
| **Éditoriale** | + uniformisation des tons, dodge & burn macro léger, dents, cheveux rebelles | 30 à 60 min | magazine, portrait d’artiste, site web |
| **High-end / beauté** | + dodge & burn micro complet, séparation de fréquences, maquillage digital, retouche par zone | plusieurs heures | campagne cosmétique, couverture, publicité |

Les temps sont des ordres de grandeur pour un retoucheur entraîné : au début, comptez largement plus, et chronométrez-vous pour connaître **vos** temps. Le niveau se **décide avec le client avant** la séance et il fixe le prix. Livrer du high-end pour un tarif « léger » vous ruine ; livrer du léger pour une campagne cosmétique vous fait perdre le client.

### Le devis en une phrase

Écrivez toujours le niveau dans le devis, avec des exemples : « retouche éditoriale : nettoyage des imperfections passagères, uniformisation légère du teint, yeux et dents ; pas de modification des traits ni de la silhouette ». Cela évite le client qui attend un visage transformé — et celui qui découvre, choqué, un visage qu’il ne reconnaît pas.

## L’éthique

:::retenir
- **Ne jamais éclaircir une carnation** pour « embellir ». Uniformiser une peau foncée, oui ; la blanchir, jamais. C’est une faute professionnelle et un message destructeur.
- **Ne pas modifier la morphologie** (taille, poitrine, nez, mâchoire) sans demande explicite. En France, depuis le 1er octobre 2017, une photographie publicitaire dont la silhouette d’un mannequin a été affinée ou épaissie doit porter la mention « photographie retouchée » ([décret n° 2017-738](https://cms.law/fr/fra/legal-updates/la-mention-photographie-retouchee-obligatoire-a-partir-du-1er-octobre-2017)). Ailleurs, renseignez-vous sur les règles du pays de diffusion.
- **Garder les originaux** et pouvoir montrer l’avant/après au client.
- **Respecter ce que la personne veut garder** : demandez-lui avant la retouche ce qu’elle aime et ce qu’elle souhaite atténuer.
:::

::labo{outil="comparer" portrait="peau-foncee-beaute"}

## Le matériel

- **Photopea** (gratuit, dans le navigateur, sur n’importe quel PC Windows) : calques, masques, courbes, Camera Raw, « Appliquer une image », correcteur, fluidité — tout ce parcours peut se faire avec lui. Ses menus reprennent ceux de Photoshop, en français si vous choisissez cette langue.
- **Photoshop** si vous l’avez : mêmes manipulations.
- **Une souris** au minimum ; une **tablette graphique** d’entrée de gamme change tout pour le dodge & burn, grâce à la sensibilité à la pression.
- **Un écran réglé** : luminosité modérée, pas de mode « éclatant » ni de filtre de lumière bleue pendant la retouche. Une peau jugée sur un écran trop lumineux sort toujours trop sombre à l’impression.
- **Un ordinateur modeste suffit** pour une image à la fois, à condition de fermer les autres onglets : Photopea travaille avec la mémoire du navigateur.

:::erreurs
- **Travailler sur le calque d’origine** : aucun retour possible.
- **Retoucher sans avoir demandé le niveau** au client.
- **Zoomer à 200 % pendant une heure sans jamais reculer** : chaque zone est parfaite, le visage est faux.
- **Supprimer un grain de beauté « parce que c’est plus joli »** sans accord.
:::

:::exercice
**Lire une retouche.**

- [ ] Dans le labo, ouvrez le portrait « Référence high-end » : repérez trois signes qui montrent qu’il est déjà retouché.
- [ ] Ouvrez « Peau claire, texture naturelle » à 100 % : listez ce qui est temporaire (à corriger) et ce qui est permanent (à respecter).
- [ ] Trouvez dans un magazine ou sur Instagram une image retouchée à l’excès et notez les indices (peau sans pores, yeux trop blancs, contours lissés, grain incohérent).
- [ ] Ouvrez Photopea, créez la structure de calques du tableau ci-dessus (vides) et enregistrez-la comme modèle PSD.
:::
