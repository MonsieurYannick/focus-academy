Le nettoyage est le premier geste de retouche, et souvent le seul qu’un client remarque vraiment. Il se fait **à 100 %**, défaut par défaut, sur un **calque vide** pour pouvoir revenir en arrière.

## Le bon outil pour chaque défaut

| Outil (Photopea / Photoshop) | Ce qu’il fait | Pour |
|---|---|---|
| **Correcteur localisé** (*Spot Healing*) | remplace la zone par une texture devinée automatiquement | petits boutons isolés sur peau uniforme |
| **Correcteur** (*Healing Brush*, Alt + clic pour la source) | copie la **texture** d’une zone choisie et garde la couleur et la luminosité d’arrivée | la plupart des défauts de peau |
| **Tampon** (*Clone Stamp*) | copie **tout** (texture, couleur, luminosité) | près des contours (lèvres, yeux, cheveux), où le correcteur bave |
| **Pièce** (*Patch*) | remplace une zone sélectionnée | grandes zones (cernes légers, taches plus larges) |

Le correcteur fonctionne exactement comme le **correcteur du labo** : il ne remplace que la texture (la haute fréquence) et conserve la couleur et le volume. C’est pour cela qu’il passe inaperçu.

::labo{outil="correcteur" portrait="homme-peau-mate-sourire"}

## La méthode

1. **Créez un calque vide** au-dessus de l’image, nommé « Nettoyage ». Réglez l’outil sur **Échantillonner : calque actif et inférieurs**.
2. **Zoom à 100 %**, puis parcourez l’image méthodiquement, de haut en bas, comme on lit une page.
3. **Pinceau à peine plus grand que le défaut**, dureté 50 à 80 %.
4. **Source proche et semblable** : même zone du visage, même grain, même éclairage. Changez de source souvent pour éviter les motifs répétés.
5. **Recul à 25 %** toutes les cinq minutes : un nettoyage réussi ne se remarque pas.

:::retenir
- On nettoie **le temporaire** : boutons, rougeurs ponctuelles, poussières, poils isolés, petites peaux sèches, traces de maquillage.
- On respecte **le permanent** : grains de beauté, cicatrices, taches de rousseur, rides d’expression — sauf demande explicite du client.
- Le correcteur garde la texture ; le tampon copie tout. **Correcteur sur la peau, tampon près des contours.**
:::

:::terrain
Sous la chaleur, la sueur et la brillance du sébum créent des **reflets très blancs** sur le front et le nez. Ne les effacez pas au correcteur (la peau devient mate et plate) : ils se réduisent au dodge & burn et à la séparation de fréquences. Le meilleur nettoyage reste la **poudre matifiante à la prise de vue**.
:::

:::erreurs
- **Nettoyer directement sur le calque de l’image** : impossible de revenir en arrière.
- **Prendre la source trop loin** (front pour réparer la joue) : la texture ne correspond pas.
- **Gros pinceau sur une large zone** : traînées et motifs répétés, peau « tamponnée ».
:::

:::exercice
**Nettoyage chronométré.**

- [ ] Sur le portrait « Barbe courte, anneau au nez », nettoyez tous les défauts temporaires en 15 minutes maximum, sur calque vide.
- [ ] Laissez intacts la barbe, les grains de beauté et les rides du sourire.
- [ ] Montrez l’avant/après à 25 % à quelqu’un : voit-il la retouche ? (S’il la voit, c’est trop.)
- [ ] Dans le labo, utilisez le correcteur sur le même portrait et comparez la vue « Haute » avant et après.
:::
