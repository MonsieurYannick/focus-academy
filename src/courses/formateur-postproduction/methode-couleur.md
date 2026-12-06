**Objectifs du module 9 bis.** Comprendre la couleur dans un logiciel de développement ; corriger une image RAW avant de la styliser ; créer un rendu cohérent ; retoucher la peau sans effet plastique ; traiter une série sans perdre de temps. Le module est écrit pour **Lightroom Classic** et donne les équivalents **Capture One**. Lightroom Mobile suit la même logique : Lumière, Couleur, Effets, Mélangeur, Étalonnage.

:::astuce{titre="La règle d’or"}
Une retouche haut de gamme se voit dans le **rendu général**, pas dans les défauts ou les excès. Et toutes les valeurs de ce module sont des **points de départ** sur un RAW correctement exposé et d’abord équilibré : partez toujours d’une balance des blancs neutre, puis appliquez une direction créative.
:::

## Corriger avant de styliser

Une couleur haut de gamme ne commence pas par la saturation. Elle commence par **un blanc crédible, une exposition saine, des hautes lumières protégées et des ombres qui gardent du détail.**

La méthode en cinq temps :

| Temps | Ce qu’on fait |
|---|---|
| 1. **Corriger** | Balance des blancs, exposition |
| 2. **Harmoniser** | Tons, courbe, TSL |
| 3. **Styliser** | Color grading, calibration |
| 4. **Retoucher** | Peau, défauts, recadrage |
| 5. **Exporter** | Qualité, format, livraison |

Ne commencez **jamais** par un preset ou par le color grading : corrigez d’abord l’image.

> « Une belle retouche ne consiste pas à mettre beaucoup de saturation. Elle consiste à contrôler où vont la lumière, la couleur et le regard. »

### Correction couleur ou color grading ?

| Étape | But |
|---|---|
| **Correction couleur** | Rendre la photo crédible : bonne exposition, peau naturelle, blancs propres, dominante retirée |
| **Color grading** | Donner une ambiance volontaire : cinématographique, dorée, violette, froide, pastel, vintage… |

Le color grading vient **après** la correction. Si l’image est sous-exposée, trop verte ou si la peau est très orange, corrigez cela avant de créer un look.

## Les outils de couleur et leur rôle

| Outil | Ce qu’il modifie | Quand l’utiliser | Erreur fréquente |
|---|---|---|---|
| Profil (Capture One : ICC + Film Curve) | Le rendu de départ du RAW | En premier | Changer de profil à la fin et devoir tout refaire |
| Température / Teinte | L’équilibre global bleu-jaune et vert-magenta | Avant tout look créatif | Vouloir faire un teal & orange avec la seule température |
| Réglages de base | Exposition, dynamique, contraste | Après la balance des blancs | Colorer une image sous-exposée au lieu de l’exposer correctement |
| TSL / Mélangeur de couleurs (C1 : Color Editor) | Une famille de couleurs **déjà présente** | Peau, ciel, végétation, vêtements | Trop déplacer les oranges et abîmer les peaux |
| Étalonnage des couleurs / Color Grading (C1 : Color Balance) | Une couleur **ajoutée selon la luminosité** : ombres, tons moyens, hautes lumières | Pour installer l’ambiance | Trop de saturation sur les trois roues |
| Courbe des tonalités | Le contraste fin et, par canal, l’équilibre RVB | Après les réglages de base | Courbe forte + contraste fort + noirs très bas |
| Étalonnage de l’appareil / Calibration (C1 : pas d’équivalent direct) | L’interprétation globale des primaires du RAW | En finition ou dans un preset | Empiler de gros réglages sans surveiller les peaux |

## L’ordre de travail dans Lightroom

1. Profil
2. Température et Teinte
3. Lumière (exposition, contraste, hautes lumières, ombres, blancs, noirs)
4. Présence (texture, clarté, correction du voile, vibrance, saturation)
5. Courbe paramétrique
6. Mélangeur de couleurs / TSL
7. Color grading
8. Calibration
9. Détail (netteté, bruit)
10. Retouches locales ou masques, si nécessaire
11. Export

### Le flux universel en 8 étapes (Lightroom et Capture One)

1. **Dupliquez** la photo : copie virtuelle dans Lightroom, nouvelle variante dans Capture One.
2. **Choisissez le point de départ RAW** : un profil Adobe dans Lightroom ; ICC + Film Curve dans Capture One.
3. **Corrigez l’exposition et une balance des blancs neutre** : regardez les peaux, le blanc d’une chemise ou une zone grise réelle.
4. **Placez les tonalités** : hautes lumières, ombres, blancs, noirs, puis contraste.
5. **Nettoyez les couleurs existantes** avec le TSL ou le Color Editor : peau, verts, bleus, rouges parasites.
6. **Installez l’ambiance** avec le color grading ou le Color Balance : ombres froides, hautes lumières chaudes, etc.
7. **Ajoutez la signature** : courbe, calibration dans Lightroom, profil et courbes dans Capture One.
8. **Protégez le sujet** : masque du sujet ou du visage (calque dans Capture One). Finissez par netteté, bruit, grain et vignette.

Cet ordre évite la plupart des grades boueux, trop verts ou trop orangés.

## Température et teinte

- **Température** : axe **bleu ↔ jaune**. Baisser refroidit, augmenter réchauffe. Question à se poser : *le blanc est-il bleu ou jaune ?*
- **Teinte** : axe **vert ↔ magenta**. Baisser rend plus vert, augmenter plus magenta. Question : *la peau ou le fond tire-t-il vers le vert ou le rose ?*

La température décide surtout de la **sensation de lumière** ; la teinte enlève ou ajoute une dominante. Les deux se règlent **avant** le color grading.

### Quelle direction pour quelle ambiance ?

Valeurs à partir d’une image **déjà neutre**. Ne copiez jamais un nombre de kelvins sans regarder la peau et les blancs.

| Ambiance | Température | Teinte | Résultat | Attention |
|---|---|---|---|---|
| Naturel propre | 0 à +200 K | 0 à +4 | Peau réaliste, blanc propre | Ne cherchez pas le style ici |
| Mariage lumineux, crème | +150 à +450 K | +2 à +7 | Blanc légèrement chaud, peau douce | Trop chaud = robe jaune |
| Golden hour, luxe doré | +350 à +900 K | +3 à +10 | Or, ambre, coucher de soleil | Contrôlez les oranges de la peau |
| Teal & orange | −250 à −700 K | 0 à +6 | Base plus froide, peau préservée | Le teal vient surtout des ombres et du TSL |
| Violet royal | −200 à −600 K | +8 à +18 | Bleu-violet élégant | Trop de magenta = peau rose |
| Bleu nuit, concert | −400 à −1 000 K | +2 à +10 | Nuit froide, projecteurs ambrés visibles | Ne détruisez pas les blancs de scène |
| Vintage vert, olive | −100 à −450 K | −4 à −14 | Vert-jaune, rendu film terreux | Dangereux pour les visages |
| Pastel pêche, rose | +150 à +550 K | +5 à +14 | Doux, romantique, lumineux | Baissez la saturation si cela devient sucré |

### Corrections express par symptôme

| Ce que vous voyez | Correction la plus logique |
|---|---|
| Visage trop orange | Température −150 à −300 K, puis vérifiez l’Orange dans le TSL |
| Visage vert, « malade » | Teinte +4 à +12, puis baissez verts et jaunes dans le TSL |
| Visage trop rose ou magenta | Teinte −3 à −8 |
| Blancs bleus | Température +200 à +500 K, ou baissez la saturation des ombres bleues |
| Blancs jaunes | Température −150 à −400 K, ou baissez la saturation des hautes lumières dorées |
| Image froide mais sans élégance | Température modérée, et du cyan ou du teal **seulement dans les ombres** |

:::astuce{titre="Règle peau"}
Pour un arrière-plan très froid, n’abaissez pas forcément toute la température. Utilisez un **masque d’arrière-plan** ou colorez les **ombres** avec le color grading : la peau restera beaucoup plus belle.
:::

## Démonstration : une base naturelle haut de gamme

Ces chiffres sont une **base d’apprentissage** pour un portrait RAW. Température, teinte et exposition s’adaptent toujours à chaque image.

| Panneau | Réglage | Valeur de démonstration |
|---|---|---|
| Profil | Profil | Adobe Portrait |
| Balance des blancs | Température / Teinte | 5 400 K / +5 |
| Lumière | Exposition | +0,20 |
| Lumière | Contraste | +5 |
| Lumière | Hautes lumières | −35 |
| Lumière | Ombres | +20 |
| Lumière | Blancs / Noirs | +12 / −10 |
| Présence | Texture / Clarté | −3 / −5 |
| Présence | Vibrance / Saturation | +10 / −3 |
| Courbe paramétrique | Hautes lumières / Tons clairs / Tons foncés / Ombres | −8 / +10 / −7 / +6 |

**À contrôler** : la peau est lumineuse sans devenir orange ; les blancs sont propres sans devenir bleus ou gris ; les vêtements noirs gardent de la profondeur et du détail.

:::retenir
**Corriger avant de styliser.** Profil, puis température et teinte, puis lumière, puis couleur ciblée, puis ambiance. La température donne la sensation de lumière, la teinte retire les dominantes. Une ambiance froide se met dans les ombres ou le fond, pas sur la peau.
:::
