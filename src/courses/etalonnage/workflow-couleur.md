La plupart des étalonnages ratés ne sont pas dus à un manque d’outils, mais à un **mauvais ordre**. Cette leçon vous donne l’ordre qui évite 80 % des images boueuses, trop vertes ou trop orangées.

## Les sept outils et leur rôle

| Outil | Ce qu’il modifie | Quand l’utiliser | L’erreur fréquente |
|---|---|---|---|
| **Profil / ICC / Film Curve** | le rendu de départ du RAW | en premier | changer de profil à la fin et tout refaire |
| **Température / Teinte** | l’équilibre global bleu-jaune et vert-magenta | avant tout look | faire un teal & orange avec la température seule |
| **Réglages de base** | exposition, dynamique, contraste | après la balance | colorer une image sous-exposée au lieu de l’exposer |
| **TSL / Color Mixer / Color Editor** | une famille de couleur déjà présente | peau, ciel, végétation, vêtements | trop déplacer les oranges et abîmer les peaux |
| **Color Grading / Color Balance** | une couleur selon la luminosité (ombres, médiums, hautes lumières) | pour installer l’ambiance | trop de saturation sur les trois roues |
| **Courbe** | le contraste fin et l’équilibre RVB | après les réglages de base | courbe forte + contraste fort + noirs très bas |
| **Calibration / Profil caméra** | la relation globale des couleurs du RAW | en finition | empiler de gros réglages sans surveiller les peaux |

## Le workflow universel en 8 étapes

1. **Dupliquer** la photo (copie virtuelle, variante, ou nœud supplémentaire) : l’original reste intact.
2. **Choisir le point de départ RAW** : profil (Lightroom), ICC + Film Curve (Capture One), ou gestion des couleurs du projet (DaVinci Resolve).
3. **Corriger l’exposition et une balance des blancs neutre** : sur la peau, le blanc d’une chemise ou un gris réel.
4. **Placer les tonalités** : hautes lumières, ombres, blancs, noirs, puis contraste — en s’aidant de la forme d’onde.
5. **Nettoyer les couleurs existantes** (TSL) : peau, verts, bleus, rouges parasites.
6. **Installer l’ambiance** (Color Grading / roues) : ombres froides, hautes lumières chaudes…
7. **Ajouter la signature** : courbe, calibration, grain.
8. **Protéger le sujet** : masque du visage, puis netteté, bruit et vignette.

:::retenir
**Corriger, puis styliser.** Les étapes 2 à 5 sont de la correction : l’image doit y devenir neutre et saine. Les étapes 6 à 8 sont du style.
:::

## La table de décision : « je veux… donc je touche à… »

| Je veux… | Outil principal | Première action |
|---|---|---|
| Un fond bleu plus teal | TSL bleu / aqua | teinte bleue négative, teinte aqua négative, puis ombres à 200° |
| Des hautes lumières dorées | Color Grading | hautes lumières vers 42–50°, saturation 8–22 |
| Des verts olive | TSL vert / jaune | teinte verte négative, saturation verte négative |
| Une peau plus lumineuse | TSL orange | luminance orange +5 à +10, sans augmenter la saturation |
| Des noirs bleu nuit | Color Grading ombres | ombres 215–230°, saturation 15–30, noirs baissés avec modération |
| Un effet mat pastel | Courbe + saturation | remonter les noirs, contraste modéré, saturation plus faible |
| Une lumière chaude sans peau orange | Roue des hautes lumières | hautes lumières à 45°, saturation modérée — pas la balance des blancs |

## Lightroom ↔ Capture One

| Intention | Lightroom Classic | Capture One |
|---|---|---|
| Point de départ RAW | Profil | Base Characteristics : ICC + Film Curve |
| TSL simple | Color Mixer | Color Editor › Basic |
| Couleur ciblée | Point Color | Color Editor › Advanced |
| Peau | Orange/rouge + masques | Color Editor › **Skin Tone** (très fort pour uniformiser) |
| Ombres / hautes lumières colorées | Color Grading | Color Balance 3 voies |
| Contraste sans saturation | Courbe légère | **Luma Curve** |

Ne copiez pas des valeurs d’un logiciel à l’autre : même intention, rendu différent.

::labocouleur{panneau="primaire" image="peau-claire-yeux-bleus"}

:::exercice
**Une photo, trois intentions.**

- [ ] Prenez un seul portrait et faites trois versions : **naturel propre**, **clean luxe**, **golden luxe**, dans le labo (onglet Looks) ou dans votre logiciel.
- [ ] Pour chacune, écrivez en une phrase : pourquoi les ombres ont changé, pourquoi les peaux sont restées crédibles ou non, quelle décision fait l’ambiance.
- [ ] Comparez chacune à l’original à 100 % : la peau est-elle toujours vivante ?
:::
