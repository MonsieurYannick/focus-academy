**Objectifs du module 3.** À la fin, vous saurez : expliquer ce que chaque réglage change, et rien d’autre ; exposer en mode manuel de façon reproductible ; lire un histogramme et un posemètre ; compenser avec un filtre ; trouver en cinq secondes vos réglages de départ ; et surtout **choisir consciemment lequel des trois paramètres vous sacrifiez**, et pourquoi.

## Une seule quantité de lumière

L’**exposition** est la quantité totale de lumière reçue par le capteur pendant une prise. Une image peut être **sous-exposée** (trop sombre), **correctement exposée** (le sujet est lisible, avec du détail) ou **surexposée** (trop claire : les hautes lumières perdent leur détail).

Trois réglages la contrôlent. Chacun a un effet secondaire, et c’est cet effet secondaire qui guide votre choix.

| Réglage | Ce qu’il contrôle vraiment | Effet visible |
|---|---|---|
| **Ouverture** f/N | La surface du trou qui laisse passer la lumière | Profondeur de champ, netteté optique, rendu du flou |
| **Vitesse d’obturation** | La durée d’exposition | Mouvement figé ou flou ; flou de bougé |
| **ISO** | Le gain appliqué au signal (amplification et traitement) | Bruit, plage dynamique utile |

Ils obéissent à la **loi de réciprocité** : +1 IL d’un côté = −1 IL de l’autre, et l’exposition ne change pas.

::widget{id="equivalences"}

:::astuce{titre="L’analogie du seau, et sa limite"}
On compare souvent l’exposition à un seau à remplir : l’ouverture est le diamètre du robinet, la vitesse la durée d’ouverture, l’ISO la « sensibilité » du seau. Utile pour la quantité, mais trompeur sur un point : **en numérique, l’ISO n’est pas une sensibilité du capteur**. C’est un **gain appliqué après la capture**. Le capteur reçoit toujours la même lumière ; monter les ISO amplifie un signal faible, donc bruité. Le rapport signal/bruit, déjà mauvais, est conservé, pas amélioré.
:::

## L’ouverture

Les ouvertures normalisées avancent par un facteur **√2 (environ 1,4)** : doubler la surface du trou, donc la lumière, revient à diviser le nombre f par 1,4.

**Crans entiers (1 IL)** : f/1.4 · f/2 · f/2.8 · f/4 · f/5.6 · f/8 · f/11 · f/16 · f/22 · f/32

**Demi-crans**, fréquents sur les boîtiers : f/1.4 · 1.7 · 2 · 2.4 · 2.8 · 3.4 · 4 · 4.8 · 5.6 · 6.7 · 8 · 9.5 · 11 · 13 · 16

- Passer de **f/4 à f/5.6** retire la moitié de la lumière (−1 IL). Pour compenser : doubler la durée (1/125 → 1/60) ou doubler l’ISO (400 → 800).
- Le **diamètre** du trou double quand on gagne 2 IL : de f/4 à f/2, le diamètre est multiplié par 2, donc la surface par 4. C’est pourquoi l’échelle ne « double » pas comme on l’attendrait.

L’ouverture a **quatre effets**, pas un :

1. **La lumière** (le seul effet « exposition »).
2. **La profondeur de champ** : à distance et focale égales, la zone nette à f/2.8 est environ **deux fois plus courte** qu’à f/5.6.
3. **Le rendu du flou** (*bokeh*) : la forme et la qualité des taches lumineuses, pas leur quantité. Un 50 mm f/1.2 et un 50 mm f/2 réglés tous deux à f/2 ne donnent pas le même rendu.
4. **La netteté optique** : la plupart des objectifs atteignent leur optimum **2 à 3 crans sous leur ouverture maximale** (un 24-70 mm f/2.8 est souvent excellent de f/5.6 à f/8), jusqu’au seuil de diffraction.

:::astuce{titre="T-stop et f-stop"}
En vidéo professionnelle, les optiques sont graduées en **T-stops** (transmission), qui mesurent la lumière réellement transmise. Deux objectifs f/2.8 de marques différentes peuvent avoir un demi-IL d’écart. C’est pourquoi un jeu d’optiques cinéma vient d’une même famille : couleur et transmission constantes d’un plan à l’autre, condition d’un raccord invisible.
:::

## La vitesse d’obturation

**Crans entiers** : 1/1000 · 1/500 · 1/250 · 1/125 · 1/60 · 1/30 · 1/15 · 1/8 · 1/4 · 1/2 · 1 s · 2 s · 4 s · 8 s · 15 s · 30 s

| Plage | Effet | Usages |
|---|---|---|
| 1/2000 – 1/8000 s | Fige tout, même un colibri | Sport, danse, gouttes d’eau, saut |
| 1/500 – 1/1000 s | Fige une personne qui court, un chien, un vélo | Sport amateur, enfants, gestes d’un mariage |
| 1/250 – 1/500 s | Fige une marche rapide ; limite du bougé au téléobjectif | Reportage, événement |
| 1/125 – 1/250 s | Personne immobile ou qui pose | Portrait, rue, événement |
| 1/60 – 1/125 s | Léger flou de mouvement, eau « animée » | Rue avec passants, rivière, concert |
| 1/15 – 1/60 s | Filé, flou doux : le début de la créativité | Panoramique filé, foule, danse |
| 1/4 – 1/15 s | Flou d’intention, mouvement soyeux | Eau, foule, paysage urbain |
| 1 s – 30 s | Traînées, lumière accumulée, poses longues | Nuit, phares, architecture |

### La règle du 1/focale

Pour limiter le flou de bougé à main levée : **vitesse ≥ 1 / focale équivalente plein format**. Un 50 mm sur APS-C cadre comme un 75 mm : vitesse minimale d’environ 1/80 s (arrondissez à 1/100 ou 1/125). Au 300 mm : 1/320 s minimum, sauf stabilisation.

La stabilisation (optique ou capteur) apporte typiquement 3 à 5 IL de confort, soit 1/15 s ou moins au 50 mm. Mais elle compense **votre** bougé, pas le mouvement du sujet.

### La vitesse de synchronisation du flash

Un obturateur mécanique à rideaux ne synchronise pas le flash au-delà d’une certaine vitesse, typiquement **1/200 ou 1/250 s** (jusqu’à 1/500 s avec certains obturateurs centraux). Au-delà, une bande noire masque une partie de l’image. Deux exceptions : le mode **HSS / FP** (le flash émet une rafale de micro-éclairs, en perdant beaucoup de puissance) et l’**obturateur électronique** (pas de limite, mais risque de *rolling shutter*).

## L’ISO

Valeurs normalisées : 100 · 200 · 400 · 800 · 1600 · 3200 · 6400 · 12800 · 25600 · 51200 · 102400. Chaque pas = **+1 IL**.

- **L’ISO de base.** Chaque capteur a une ou deux valeurs où le rapport signal/bruit est optimal (souvent 100 ou 200 en photo ; deux valeurs en vidéo sur les boîtiers à double gain). Descendre en dessous (« ISO 50 étendu ») ne gagne rien : cela réduit la marge dans les hautes lumières.
- **Deux bruits distincts.** Le **bruit de photons** (lié à la nature de la lumière, visible même à ISO 100 dans les ombres) est irréductible ; le **bruit de lecture** (électronique, amplifié par les hauts ISO) dépend du capteur et du traitement.
- **ISO et plage dynamique.** Monter l’ISO ne crée pas de lumière : cela réduit la latitude utile. Chaque doublement coûte de l’ordre de 0,3 à 1 IL de marge dans les hautes lumières.

| ISO | Usage courant |
|---|---|
| 100 – 400 | Extérieur lumineux, studio, trépied |
| 800 – 1600 | Intérieur éclairé, soirée, événement |
| 3200 – 6400 | Faible lumière, concert, événement sombre |
| Très haut | Quand le moment compte plus que la perfection technique |

:::astuce{titre="Réflexe pro : l’ordre de sacrifice en basse lumière"}
1. **La vitesse est-elle tenable ?** Non : il faut de la lumière (flash, LED, réflecteur), ou accepter le flou comme une intention.
2. **Puis-je ouvrir davantage ?** Oui : vérifiez que la profondeur de champ réduite convient au sujet.
3. **Combien d’ISO ma cible accepte-t-elle ?** À titre de repère : un portrait tiré en 20 × 30 supporte souvent ISO 6 400 après réduction du bruit ; une image de catalogue plein écran, rarement plus de 1 600 sans traitement lourd.

Jamais l’inverse : monter l’ISO d’abord, puis découvrir que la vitesse ne suffisait pas. **Vitesse → ouverture → ISO.**
:::

:::erreurs
- **Photographier une scène sombre à ISO 100 par peur du bruit.** Une photo un peu bruitée mais nette et bien exposée vaut mieux qu’une photo sombre, floue ou inexploitable.
- **Monter les ISO avant d’ouvrir ou de ralentir** : vous payez du bruit pour rien.
- **Confondre la priorité à l’ouverture et le manuel** : en intérieur, la vitesse choisie par l’appareil peut descendre très bas. Flou de bougé garanti.
:::

:::retenir
Trois paramètres, une seule quantité : **f/N** (surface et profondeur de champ), **vitesse** (durée et mouvement), **ISO** (gain et bruit). +1 d’un côté = −1 de l’autre. Choisissez d’abord le réglage dont l’**effet secondaire** compte le plus pour votre image, puis ajustez les deux autres.
:::
