Les effets visuels (VFX, souvent abrégés « FX ») vont du simple titre animé à l’incrustation d’une personne dans un décor. Bien utilisés, ils sont **invisibles** ou servent le style ; mal utilisés, ils datent un film en quelques mois. Cette leçon couvre les effets les plus utiles au vidéaste — titres, stabilisation, suivi, incrustation, retouche d’image — avec DaVinci Resolve et sa page **Fusion**.

## Les titres et le graphisme

- **Lisibilité d’abord** : police simple, taille suffisante, contraste fort, durée suffisante pour être lu (un texte court reste à l’écran assez longtemps pour être lu deux fois).
- **Cohérence** : mêmes polices, couleurs et animations dans tout le film (et pour tous les films d’un client : charte graphique).
- **Le tiers inférieur** (*lower third*) : nom et fonction d’un interviewé, en bas du cadre, dans la zone de sécurité.
- **Animations sobres** : apparition en fondu ou glissement court ; évitez les effets « tape-à-l’œil » des modèles gratuits.
- Les **polices ont des licences** : vérifiez qu’une police est utilisable commercialement avant de l’employer pour un client.

Resolve propose des titres simples dans la page Montage et des titres animés dans la page **Fusion**, où l’on construit l’effet avec des **nœuds** (comme en étalonnage) : un nœud de texte, un nœud de transformation, un nœud de fusion avec l’image.

## La stabilisation

Un plan tourné à la main qui tremble peut souvent être stabilisé en postproduction (outil de stabilisation dans l’inspecteur ou la page Étalonnage de Resolve). Le logiciel recadre légèrement l’image pour compenser le mouvement : **filmer en UHD pour livrer en HD** laisse de la marge. Limites : le flou de mouvement des images tremblées reste visible, et une stabilisation excessive produit des déformations (« effet gelée ») avec les capteurs qui lisent l’image ligne par ligne.

## Le suivi de mouvement (tracking)

Le **suivi** permet à un élément (un titre, un flou, une correction de couleur) de **suivre** un objet ou un visage qui bouge dans l’image :

- **Flouter un visage** ou une plaque d’immatriculation qui ne doit pas apparaître (droit à l’image).
- **Accrocher un texte** à un bâtiment ou à un produit.
- **Suivre une fenêtre d’étalonnage** sur un visage pour l’éclaircir pendant tout le plan (parcours Étalonnage, leçon « Isoler une couleur »).

Pour un bon suivi : choisissez une zone **contrastée** et bien définie, vérifiez le résultat image par image sur les passages difficiles, corrigez à la main si nécessaire.

## L’incrustation sur fond vert ou bleu (chroma key)

On filme une personne devant un fond uni vert ou bleu, puis on remplace ce fond par une autre image.

### Au tournage, tout se joue
- **Fond tendu, sans plis**, éclairé **uniformément** (sources dédiées au fond).
- **Sujet éloigné du fond** (au moins un ou deux mètres) pour éviter que la couleur du fond ne déborde sur ses épaules et ses cheveux.
- **Sujet éclairé séparément**, avec une lumière cohérente avec le futur décor (direction, couleur).
- **Pas de vêtement de la couleur du fond** (pas de vert devant un fond vert).
- **Vitesse un peu plus rapide** si le sujet bouge (moins de flou de mouvement sur les contours), en gardant un rendu naturel.
- Enregistrement de la meilleure qualité possible (**4:2:2** et débit élevé si disponibles) : les contours en dépendent.

### En postproduction
Resolve propose des outils d’incrustation (« keyers ») dans les pages Fusion et Étalonnage. Méthode générale : sélection de la couleur du fond, réglage du masque (noir = transparent, blanc = opaque), nettoyage des bords, **suppression du débordement** de couleur (*spill*) sur les contours, puis **intégration** : même lumière, même couleur, même grain, même flou que le nouveau décor. Une incrustation réussie se joue d’abord au tournage : un fond mal tendu ou mal éclairé ne se rattrape pas en postproduction.

## Retouches d’image en vidéo

- **Effacer un objet** (un câble, une marque) : possible avec des outils de peinture et de suivi, mais long ; mieux vaut l’éviter au tournage.
- **Retouche de peau en vidéo** : des outils d’adoucissement existent ; mêmes règles qu’en photo (parcours Retouche) : texture conservée, effet modéré, carnation respectée.
- **Changement de ciel**, **ajout d’éléments** : effets avancés qui demandent du temps et de la rigueur.

## Les transitions et effets « tendance »

Effets de glitch, zooms rapides, transitions de rotation : ils ont leur place dans les clips et les contenus pour les réseaux, à condition d’être **motivés** (sur un temps de la musique, dans un mouvement) et **cohérents** dans le film. Dans un film de mariage ou d’entreprise, la sobriété vieillit mieux.

:::retenir
- **Titres** : lisibles, cohérents, sobres, polices **sous licence**.
- **Stabilisation** et **recadrage** : filmer en UHD donne de la marge.
- **Suivi** : flouter, accrocher un texte, suivre une correction de couleur.
- **Incrustation** : fond uniforme, sujet éloigné et éclairé séparément ; **tout se joue au tournage**.
- Les effets **servent** le film ; la sobriété vieillit mieux.
:::

:::erreurs
- **Titre trop court** pour être lu.
- **Police téléchargée sans licence** commerciale.
- **Fond vert froissé et mal éclairé** : contours impossibles.
- **Effets à la mode** dans un film d’entreprise : daté dans six mois.
:::

:::atelier{duree="1 jour"}
**Projet final : un film de 90 secondes complet.**

1. Choisissez un sujet (portrait d’artisan, présentation d’une boutique, teaser d’événement).
2. Organisez le projet, dérushez, montez la radio edit si le film est parlé.
3. Montez sur une musique sous licence en respectant tension et respiration.
4. Ajoutez un titre d’ouverture, un tiers inférieur, une stabilisation et un suivi (flou ou texte).
5. Mixez, étalonnez (parcours Étalonnage), exportez en 16:9 et en 9:16, vérifiez, livrez.
:::

:::exercice
**Une petite incrustation.**

- [ ] Avec un tissu vert ou bleu uni et deux lampes, filmez une personne à deux mètres du fond.
- [ ] Incrustez-la dans une photo de décor que vous avez prise vous-même.
- [ ] Ajustez lumière, couleur et grain pour l’intégrer : l’incrustation est-elle crédible ?
:::
