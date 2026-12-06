L’étalonnage **corrige** d’abord, puis **crée**. Le son, lui, se termine selon la chaîne vue au module 12. Les deux se jugent avec des instruments, pas à l’œil ni à l’oreille seuls.

## Les trois niveaux d’étalonnage

1. **Primaire (correction)** : luminosité, contraste, balance des blancs, exposition de chaque plan. Objectif : une **continuité** cohérente entre tous les plans.
2. **Secondaire (sélectif)** : correction par zone (visage, ciel, vêtement), par sélection de couleur (« sélectionne toutes les peaux ») ou par masque. Objectif : améliorer localement, gommer les défauts.
3. **Look (création)** : la direction esthétique (chaud ou froid, contrasté ou doux, saturé ou désaturé, grain, halation, vignettage). C’est l’identité visuelle du film.

## Les scopes : les seuls juges fiables

Un écran mal étalonné ment. Les outils de mesure, non.

| Scope | Ce qu’il montre | Usage |
|---|---|---|
| Waveform / parade | La luminance (et chaque canal RVB) par colonne | Exposition, contraste, dominantes |
| Vectorscope | Teinte et saturation | Vérifier les peaux et la saturation |
| Histogramme | La répartition des niveaux | Contrôle global, écrêtage |
| Alerte de gamut | Les couleurs hors de l’espace de diffusion | Éviter les couleurs « illégales » en télévision |
| Qualificateur (peaux) | La zone sélectionnée | Vérifier que les visages tombent sur la ligne des peaux |

:::astuce{titre="La ligne des peaux"}
Sur le vectorscope, les carnations correctes se placent sur une **ligne oblique, entre le rouge et le jaune**, quelle que soit la couleur de la peau (c’est la teinte qui compte, la luminosité change). Si un visage s’en écarte, il tire vers le vert, le magenta, le bleu ou l’orange : **corrigez cela en premier**, avant toute retouche esthétique.
:::

### Une méthode de travail en étapes (nœuds ou calques)

Dans DaVinci Resolve, on travaille en **nœuds** ; ailleurs, en calques ou en effets empilés :

1. **Correction primaire** : balance, exposition, contraste.
2. **Correction de couleur** : peaux, couleurs.
3. **Look** : LUT, courbe, saturation.
4. **Finitions locales** : masques, vignettage, grain.
5. Un nœud **parallèle** pour les zones très particulières (un ciel, un vêtement).

### Raccorder les plans

C’est le travail le plus important de l’étalonnage : deux plans qui se suivent doivent sembler pris **au même moment**.

1. Corrigez chaque plan séparément.
2. Comparez-les côte à côte (mode comparaison, écran partagé).
3. Ajustez pour que la luminance des peaux, la teinte du blanc et le niveau du noir coïncident.
4. Arrêtez-vous sur les transitions : c’est là que les écarts se voient.

### Les LUT

Une **LUT** (*Look-Up Table*) transforme une valeur d’entrée en valeur de sortie. Trois usages :

1. **LUT technique** (par exemple « Log → Rec.709 ») : indispensable quand on tourne en Log.
2. **LUT créative** : un look tout fait, à utiliser avec parcimonie, en baissant son intensité.
3. **LUT d’étalonnage** d’une caméra ou d’un écran.

Une LUT n’est pas un traitement : c’est un **point de départ**.

**Le rendu « film »** : grain fin (appliqué en dernier), *halation* (halo rougeâtre autour des hautes lumières), léger tremblement de l’image, hautes lumières un peu chaudes et ombres un peu froides, transition douce vers les blancs. Un bon rendu filmique se sent, il ne se voit pas.

:::erreurs
**L’étalonnage excessif.** Saturation poussée, contraste énorme, « teal & orange » partout : cela peut sembler « pro » sur un téléphone et devenir catastrophique sur un grand écran. Trois garde-fous :

1. Vérifiez sur **plusieurs écrans** (téléphone, ordinateur, télévision).
2. Faites valider par un **œil extérieur**.
3. **Revenez le lendemain** : ce que vous adoriez la veille paraît souvent excessif à froid.
:::

## Finaliser le son

Sur la timeline : pistes **voix**, **musique**, **ambiance et effets**, **sons à l’image**. Vérifications finales :

- **Voix** : crête à −12 dBFS, moyenne vers −18 dBFS, aucune saturation.
- **Musique** : 18 à 25 dB sous la voix, ducking, fondus de 200 à 400 ms à chaque entrée et sortie.
- **Ambiance** : présente en continu mais discrète (vers −30 dBFS et en dessous) ; c’est elle qui « colle » les plans entre eux.
- **Effets** : synchronisés sur l’action (un pas, une porte, un objet).
- **Volume global** : −14 LUFS (YouTube), −16 (Apple Podcasts), −23 (télévision européenne). Vérifiez avec un analyseur.
- **Test final** : au casque, sur le haut-parleur d’un téléphone, et sur des enceintes. Si c’est bon sur les trois, c’est bon.
- **Sous-titres** : livrés en `.srt`, et incrustés si la plateforme le demande ; beaucoup de vidéos sont regardées sans le son.

:::retenir
**Primaire, secondaire, look**, dans cet ordre. Les scopes jugent, pas l’écran ; la **ligne des peaux** d’abord. Raccordez les plans entre eux, utilisez les LUT comme point de départ, et vérifiez sur trois écrans. Le son se finit aux niveaux cibles et s’écoute sur trois systèmes.
:::
