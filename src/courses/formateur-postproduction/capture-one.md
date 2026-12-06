Capture One fait le même travail que Lightroom avec d’autres outils et une autre logique. Cette leçon donne les **correspondances** et la méthode propre à Capture One. Les chiffres ne se transfèrent pas pixel pour pixel d’un logiciel à l’autre : visez la **même intention** (même teinte, même intensité visuelle, même sens de luminance), puis ajustez à l’œil.

## La correspondance Lightroom Classic ↔ Capture One

| Intention | Lightroom Classic | Capture One | Note |
|---|---|---|---|
| Point de départ RAW | Profil (réglages de base) | Base Characteristics : profil ICC + Film Curve | Ne copiez pas les valeurs d’un logiciel à l’autre |
| Balance des blancs | Température / Teinte | White Balance : Kelvin / Tint | Même intention, rendu différent selon le profil |
| TSL simple | Mélangeur de couleurs | Color Editor → Basic | Les plages de couleur ne sont pas identiques |
| Couleur ciblée | Point Color | Color Editor → Advanced | Pipette et visualisation de la plage dans les deux cas |
| Peau | Orange/rouge + masques | Color Editor → Skin Tone | Capture One est particulièrement fort pour uniformiser la peau |
| Ombres et hautes lumières colorées | Étalonnage des couleurs (color grading) | Color Balance (3-Way) | Même principe créatif |
| Contraste sans saturation | Courbe paramétrique légère | Luma Curve | Avantage Capture One en portrait |
| Courbes colorées | Courbe à points R/V/B | Curves Red/Green/Blue | Même logique |
| Calibration des primaires | Étalonnage de l’appareil | Pas d’équivalent direct | Passez par l’ICC, le Color Editor, le Color Balance et les courbes |
| Grade local | Masques (IA, plage de couleur) | Calques + masques | Préserve mieux le sujet |

## Le point de départ : Base Characteristics

Le rendu de départ dans Capture One est fixé par le **profil ICC** et la **Film Curve**.

| Situation | Film Curve conseillée |
|---|---|
| Point de départ polyvalent | Auto ou Film Standard |
| Mariage, détail dans les costumes noirs | Film Extra Shadow |
| Contraste très marqué voulu dès le départ | Film High Contrast, avec prudence |
| Flux très contrôlé (vous ferez niveaux et courbes vous-même) | Linear Response |

**Linear Response** donne une image plus plate : utile pour contrôler toute la tonalité, pas indispensable au quotidien. Pour la majorité des prestations, Film Standard ou Film Extra Shadow est plus rapide et plus fiable.

## Le Color Editor

L’équivalent du Mélangeur de couleurs.

- **Basic** : huit familles prêtes à l’emploi ; rapide pour une galerie.
- **Advanced** : pipette, plage de couleur personnalisée et douceur de transition ; idéal pour une couleur de décor, une LED ou un vêtement.
- **Skin Tone** : sélection de la peau avec des outils d’**uniformité** ; excellent pour harmoniser une peau sans la dénaturer.

**Méthode Color Editor Advanced :**

1. Onglet **Couleur → Color Editor → Advanced**.
2. Prenez la pipette et cliquez la couleur à modifier.
3. Cochez **View Selected Color Range** pour voir exactement ce que vous touchez.
4. Ajustez la largeur de la plage et le **Smoothness** : une transition large est souvent plus naturelle.
5. Modifiez Hue, Saturation et Lightness **par petites valeurs**.

Une sélection Advanced peut devenir un **masque sur un calque** : très utile pour ne colorer qu’un fond ou un élément précis.

## Le Color Balance

L’équivalent du color grading, en vue **3-Way** ou en roues séparées Shadow / Midtone / Highlight.

1. Choisissez la teinte sur la roue.
2. Éloignez doucement le point du centre pour ajouter de la saturation.
3. Ajustez **Lightness** pour éclaircir ou densifier la zone.
4. Commencez par les **ombres**, puis les **hautes lumières**, et seulement ensuite les **tons moyens**.

## Les courbes

Capture One propose des courbes **RGB**, **Luma**, rouge, verte et bleue.

- **Luma Curve** : ajoute du contraste **sans augmenter beaucoup la saturation**. Idéale pour les portraits et les mariages.
- **RGB Curve** : quand vous voulez que le contraste renforce aussi les couleurs.
- **Courbes rouge, verte, bleue** : travail colorimétrique avancé, selon la même logique que dans Lightroom.

Luma Curve polyvalente (entrée → sortie) : **0 → 0, 22 → 15, 50 → 50, 76 → 83, 100 → 100**. Placez d’abord les points noir et blanc avec **Levels** si nécessaire, puis affinez le contraste avec la Luma Curve.

:::astuce{titre="Variantes et calques"}
Dans Capture One, dupliquez une image en **nouvelle variante** avant d’essayer un look : vous comparez sans rien perdre. Pour protéger un visage pendant un grade fort, créez un **calque** avec un masque du sujet et réchauffez-le légèrement.
:::

:::retenir
Même méthode, autres outils : **Base Characteristics** (ICC + Film Curve) pour le départ, **White Balance**, **Color Editor** (Basic, Advanced, Skin Tone) pour les couleurs, **Color Balance** pour l’ambiance, **Luma Curve** pour le contraste sans saturation, **calques** pour le local. Transférez l’intention, pas les chiffres.
:::
