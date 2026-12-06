Le dodge & burn, c’est **peindre avec la lumière** : éclaircir (dodge) et assombrir (burn) localement. Les deux mots viennent de la chambre noire, où le tireur cachait une partie du papier sous l’agrandisseur (*dodge*) ou prolongeait l’exposition d’une autre (*burn*). C’est la technique la plus lente de la retouche beauté — et celle qui donne le plus beau résultat, parce qu’elle ne touche **jamais** à la texture.

## Pourquoi ça marche

Un bouton, un pore dilaté, une petite cicatrice en creux, une cerne : vus de près, ce sont surtout des **différences de luminosité**. Une petite tache sombre sur une zone claire. Si on éclaircit exactement la tache, elle disparaît… et la texture reste intacte, puisqu’on n’a changé que la luminosité.

Un creux d’acné, par exemple, est un petit relief : sa partie basse reçoit moins de lumière (zone sombre), son bord éclairé en reçoit plus (zone claire). Éclaircir la partie sombre et assombrir légèrement le bord clair **efface l’illusion du relief** — sans aucun pixel copié.

## Micro et macro

- **Micro D&B** : à 100–200 % de zoom, pinceau de la taille du défaut. On égalise les petites irrégularités, pore par pore, tache par tache. C’est le travail du high-end, parfois plusieurs heures.
- **Macro D&B** : à 25–50 % de zoom, grand pinceau. On **sculpte** le visage : renforcer les pommettes, creuser légèrement sous la mâchoire, éclaircir l’arête du nez et le centre du front. C’est le maquillage de la lumière.

::labo{outil="dodge-burn" portrait="peau-foncee-lumiere-chaude" consigne="Activez la vue d’aide, puis peignez à très faible flux : éclaircir les creux, assombrir les bosses."}

## Mise en place (Photopea / Photoshop)

1. Deux **calques de réglage Courbes** :
   - « Dodge » : remontez le centre de la courbe (de l’ordre de +1 IL), puis **inversez son masque** (noir).
   - « Burn » : descendez le centre de la courbe, masque noir.
2. **Pinceau blanc**, dureté 0 %, **flux 1 à 5 %** (pas l’opacité : le flux permet de construire progressivement en repassant).
3. Peignez sur le masque « Dodge » pour éclaircir, sur le masque « Burn » pour assombrir.
4. Créez un **groupe d’aide** au-dessus de tout, que vous affichez et masquez :
   - un calque **Noir et blanc** (désature) ;
   - un calque **Courbes** très contrasté (S marqué).
   Les irrégularités ressortent violemment : c’est ce que vous égalisez. C’est la « vue d’aide » du labo.

### Flux ou opacité ?

L’**opacité** plafonne l’effet d’un coup de pinceau : à 10 %, repasser cent fois sans relâcher le bouton ne dépasse jamais 10 %. Le **flux** fixe ce que chaque passage ajoute : à 3 %, chaque nouveau coup de pinceau ajoute un peu plus. Le flux permet donc de **construire** la lumière progressivement, comme un maquilleur qui superpose des couches fines. Avec une tablette, réglez la pression sur le flux ou la taille.

### La méthode alternative : le calque gris

Une autre méthode répandue : un calque rempli de **gris à 50 %** en mode **Lumière douce** (ou Incrustation). Il est invisible ; peindre en blanc dessus éclaircit, peindre en noir assombrit. Plus simple (un seul calque), mais un peu moins propre en couleur que les courbes. Les deux méthodes donnent de bons résultats : choisissez-en une et maîtrisez-la.

:::retenir
- **Flux très faible**, beaucoup de passages : on construit la lumière, on ne la pose pas.
- On éclaircit les **petites zones sombres** et on assombrit les **petites zones claires**, jusqu’à ce que la vue d’aide soit régulière.
- Le macro D&B suit **la lumière de la prise de vue** : on renforce les volumes existants, on n’en invente pas d’autres.
:::

## La carte du macro D&B

Avant de peindre, repérez sur le visage d’où vient la lumière, puis :

| Zone | Geste habituel | Pourquoi |
|---|---|---|
| Arête du nez, centre du front, haut des pommettes, menton | dodge léger | ce sont les reliefs qui reçoivent naturellement la lumière |
| Sous la pommette, sous la mâchoire, côtés du nez, tempes | burn léger | ce sont les creux naturels |
| Cernes, sillons nasogéniens | dodge très léger | atténuer, pas effacer |
| Côté d’ombre du visage | burn uniquement si la lumière d’origine le justifie | ne pas inventer une seconde source |

Le résultat doit rester **plausible** : un spectateur ne doit jamais pouvoir dire où était votre pinceau.

:::terrain
**Peaux foncées** : le D&B est souvent plus efficace que la séparation de fréquences, parce qu’il préserve parfaitement la richesse des sous-tons. Surveillez la **couleur** : éclaircir avec une courbe peut désaturer légèrement et griser, assombrir peut sursaturer. Si c’est le cas, passez vos calques Courbes en mode de fusion **Luminosité** et compensez au besoin par une légère saturation locale.
:::

:::erreurs
- **Flux à 30 %** : taches de lumière visibles, peau marbrée.
- **Travailler sans vue d’aide** : on ne voit pas les irrégularités fines.
- **Macro D&B qui contredit la lumière** : un visage éclairé de gauche avec des pommettes éclaircies à droite.
- **Travailler des heures à 200 % sans recul** : chaque pore est parfait, le visage est faux.
:::

:::atelier{duree="90 min"}
**Égaliser une zone, puis sculpter.**

1. Sur « Peau foncée, lumière chaude », choisissez une zone de 3 × 3 cm du front.
2. Avec la vue d’aide, éclaircissez toutes les petites taches sombres, flux 3 %, pendant 20 minutes.
3. Masquez la vue d’aide et comparez avant/après à 100 % puis à 25 %.
4. Passez au macro : renforcez la pommette côté lumière et l’ombre sous la mâchoire, flux 2 %, grand pinceau, en suivant la carte ci-dessus.
5. Refaites le même travail dans le labo pour comparer les deux méthodes.
:::

:::exercice
**Courbes ou gris neutre.**

- [ ] Sur un même portrait, faites le macro D&B une fois avec la méthode des courbes, une fois avec le calque gris en Lumière douce.
- [ ] Comparez la couleur de la peau aux endroits éclaircis : laquelle grise le moins ?
- [ ] Chronométrez-vous : quelle méthode vous paraît la plus rapide ?
- [ ] Notez votre choix et la raison dans votre carnet.
:::
