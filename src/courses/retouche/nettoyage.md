Le nettoyage est le premier geste de retouche, et souvent le seul qu’un client remarque vraiment. Il se fait **à 100 %**, défaut par défaut, sur un **calque vide** pour pouvoir revenir en arrière.

## Le bon outil pour chaque défaut

| Outil (Photopea / Photoshop) | Ce qu’il fait | Pour |
|---|---|---|
| **Correcteur localisé** (*Spot Healing* ; dans Photopea : *Correcteur de tons directs*) | remplace la zone par une texture devinée automatiquement | petits boutons isolés sur peau uniforme |
| **Correcteur** (*Healing Brush*, Alt + clic pour la source) | copie la **texture** d’une zone choisie et garde la couleur et la luminosité d’arrivée | la plupart des défauts de peau |
| **Tampon** (*Clone Stamp* ; dans Photopea : outil *Duplication*) | copie **tout** (texture, couleur, luminosité) | près des contours (lèvres, yeux, cheveux), où le correcteur bave |
| **Pièce** (*Patch*) | remplace une zone sélectionnée | grandes zones (cernes légers, taches plus larges) |

### Pourquoi le correcteur passe inaperçu

Le correcteur ne colle pas les pixels de la source : il prend leur **texture** (les petites variations, ce qu’on appellera la haute fréquence) et la fond dans la **couleur et la luminosité** de la zone d’arrivée, en se calant sur les pixels du bord. C’est exactement ce que fait le **correcteur du labo** : il ne remplace que la haute fréquence et conserve la couleur et le volume.

Revers de la médaille : le correcteur « devine » sa couleur à partir du **bord** du pinceau. Si ce bord touche une lèvre, un sourcil ou une mèche, il aspire cette couleur dans la peau : c’est la bavure typique. D’où la règle : **tampon près des contours**.

::labo{outil="correcteur" portrait="homme-peau-mate-sourire" consigne="Cliquez sur les petits défauts temporaires (boutons, taches) un par un ; laissez grains de beauté et rides."}

## La méthode

1. **Créez un calque vide** au-dessus de l’image, nommé « Nettoyage ». Réglez l’outil sur **Échantillonner : calque actif et inférieurs** (ou « Tous les calques »).
2. **Zoom à 100 %**, puis parcourez l’image méthodiquement, de haut en bas, comme on lit une page. Sans méthode, on oublie des zones et on en refait d’autres.
3. **Pinceau à peine plus grand que le défaut**, dureté 50 à 80 %.
4. **Source proche et semblable** : même zone du visage, même grain, même éclairage, même orientation des pores. Changez de source souvent pour éviter les motifs répétés.
5. **Recul à 25 %** toutes les cinq minutes : un nettoyage réussi ne se remarque pas.

### Où prendre la source : la carte des textures

La peau n’a pas la même texture partout :

- **Front** : pores fins, peau tendue, souvent brillante.
- **Nez et ailes du nez** : pores larges, très visibles.
- **Joues** : pores moyens, orientés vers le bas et l’extérieur.
- **Menton et contour de la bouche** : pores marqués, parfois poils.
- **Sous les yeux** : peau fine, presque sans pores visibles, fines ridules.

Réparer une joue avec du front donne une tache trop lisse ; réparer le dessous de l’œil avec de la joue donne une tache trop granuleuse. **Prenez toujours la source dans la même zone.**

## Cas particuliers

- **Poils isolés et duvet** : sur un visage, le duvet fait partie de la peau. On retire les poils isolés qui accrochent la lumière (un poil de sourcil égaré, un cheveu collé), pas le duvet qui donne la texture.
- **Barbe** : on nettoie le **contour** (poils isolés qui dépassent sur la joue), au tampon, en suivant la direction des poils ; on ne touche pas à la densité de la barbe.
- **Cernes** : on les **atténue** (pièce ou correcteur sur un calque à 30–60 % d’opacité), on ne les efface pas : sans aucune ombre sous l’œil, le regard paraît plat et l’œil sort de son orbite.
- **Rides d’expression** : même logique, adoucies à opacité réduite si le client le demande, jamais supprimées.
- **Peaux à pores dilatés ou acné** : on retire les boutons actifs (temporaires), on peut adoucir les marques en creux au dodge & burn, mais on garde la texture générale.

:::retenir
- On nettoie **le temporaire** : boutons, rougeurs ponctuelles, poussières, poils isolés, petites peaux sèches, traces de maquillage.
- On respecte **le permanent** : grains de beauté, cicatrices, taches de rousseur, rides d’expression — sauf demande explicite du client.
- Le correcteur garde la texture ; le tampon copie tout. **Correcteur sur la peau, tampon près des contours.**
- Source **dans la même zone** du visage.
:::

:::terrain
Sous la chaleur, la sueur et la brillance du sébum créent des **reflets très blancs** sur le front et le nez. Ne les effacez pas au correcteur (la peau devient mate et plate) : ils se réduisent au dodge & burn et à la séparation de fréquences. Le meilleur nettoyage reste la **poudre matifiante à la prise de vue**.

Les **poussières sur le capteur** (taches sombres floues, toujours au même endroit sur toutes les images, surtout visibles dans le ciel ou sur un fond uni à petite ouverture) sont fréquentes avec un climat poussiéreux : nettoyez-les sur une image, puis copiez la correction aux autres si votre logiciel le permet — et faites nettoyer le capteur.
:::

:::erreurs
- **Nettoyer directement sur le calque de l’image** : impossible de revenir en arrière.
- **Prendre la source trop loin** (front pour réparer la joue) : la texture ne correspond pas.
- **Gros pinceau sur une large zone** : traînées et motifs répétés, peau « tamponnée ».
- **Correcteur contre une lèvre ou un sourcil** : la couleur du contour bave dans la peau.
- **Effacer complètement les cernes** : regard vide.
:::

:::atelier{duree="45 min"}
**La carte des textures.**

1. Ouvrez « Peau claire, texture naturelle » à 200 %.
2. Faites cinq captures (front, nez, joue, menton, dessous de l’œil) et placez-les côte à côte.
3. Décrivez la taille et l’orientation des pores de chaque zone.
4. Réparez un petit défaut de joue avec une source prise sur le front, puis avec une source prise sur la joue : comparez à 100 %.
:::

:::exercice
**Nettoyage chronométré.**

- [ ] Sur le portrait « Barbe courte, anneau au nez », nettoyez tous les défauts temporaires en 15 minutes maximum, sur calque vide.
- [ ] Laissez intacts la barbe, les grains de beauté et les rides du sourire ; nettoyez seulement le contour de la barbe.
- [ ] Montrez l’avant/après à 25 % à quelqu’un : voit-il la retouche ? (S’il la voit, c’est trop.)
- [ ] Dans le labo, utilisez le correcteur sur le même portrait et comparez la vue « Haute » avant et après.
:::
