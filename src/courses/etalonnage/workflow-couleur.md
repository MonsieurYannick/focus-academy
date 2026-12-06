La plupart des étalonnages ratés ne sont pas dus à un manque d’outils, mais à un **mauvais ordre**. Cette leçon vous donne l’ordre qui évite la majorité des images boueuses, trop vertes ou trop orangées, et la façon de l’organiser dans un logiciel.

## Pourquoi l’ordre compte

Chaque réglage travaille sur **le résultat du précédent**. Si vous colorez les ombres en bleu avant d’avoir corrigé une dominante jaune, la roue bleue sert d’abord à annuler le jaune : vous croyez styliser, vous corrigez. Puis, quand vous corrigez enfin la balance, votre « style » se transforme en dominante bleue. Chaque retour en arrière défait le travail d’après. L’ordre « corriger, puis styliser » n’est pas une convention : c’est ce qui permet que chaque réglage ait **un seul rôle**.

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

## Le workflow dans DaVinci Resolve : les nœuds

Dans la page **Color** de Resolve, chaque réglage vit dans un **nœud** ; les nœuds s’enchaînent de gauche à droite et chacun reçoit l’image du précédent. C’est la traduction visuelle de l’ordre ci-dessus. Une structure simple et lisible pour débuter :

| Nœud | Rôle | Outils |
|---|---|---|
| 1 · Balance | neutraliser la dominante | roues, température/teinte, scopes |
| 2 · Exposition | noirs, blancs, contraste | roues lift/gamma/gain, courbe |
| 3 · Couleurs | nettoyer verts, bleus, peau | courbes teinte/saturation, qualificateur |
| 4 · Peau | protéger ou ajuster le visage | qualificateur + fenêtre, suivi |
| 5 · Look | l’ambiance | roues, courbe, éventuelle LUT créative |
| 6 · Finition | vignette, grain | fenêtre, effets |

**Nommez chaque nœud** (clic droit › étiquette). Un nœud = une intention : si un réglage pose problème, vous le désactivez seul (raccourci de désactivation du nœud) et vous voyez immédiatement son effet. Les outils cités ici sont disponibles dans la version gratuite de Resolve ; quelques outils avancés (par exemple le masque automatique « Magic Mask » et la réduction de bruit intégrée) sont réservés à la version Studio payante, d’après les comparatifs consultés.

## La table de décision : « je veux… donc je touche à… »

Les valeurs ci-dessous sont des **points de départ** issus de la pratique, à ajuster à chaque image et à chaque logiciel :

| Je veux… | Outil principal | Première action |
|---|---|---|
| Un fond bleu plus teal | TSL bleu / aqua | teinte bleue négative, teinte aqua négative, puis ombres vers 200° |
| Des hautes lumières dorées | Color Grading | hautes lumières vers 42–50°, saturation 8–22 |
| Des verts olive | TSL vert / jaune | teinte verte négative, saturation verte négative |
| Une peau plus lumineuse | TSL orange | luminance orange +5 à +10, sans augmenter la saturation |
| Des noirs bleu nuit | Color Grading ombres | ombres 215–230°, saturation 15–30, noirs baissés avec modération |
| Un effet mat pastel | Courbe + saturation | remonter les noirs, contraste modéré, saturation plus faible |
| Une lumière chaude sans peau orange | Roue des hautes lumières | hautes lumières vers 45°, saturation modérée — pas la balance des blancs |

Les angles de cette table sont ceux des roues de **Color Grading** de Lightroom (même repère que la roue TSL). Dans Resolve, les roues se poussent à la main, en regardant les scopes : visez la même direction de couleur, pas le même chiffre.

## Lightroom ↔ Capture One

| Intention | Lightroom Classic | Capture One |
|---|---|---|
| Point de départ RAW | Profil | Base Characteristics : ICC + Film Curve |
| TSL simple | Color Mixer | Color Editor › Basic |
| Couleur ciblée | Point Color | Color Editor › Advanced |
| Peau | Orange/rouge + masques | Color Editor › **Skin Tone** (très fort pour uniformiser) |
| Ombres / hautes lumières colorées | Color Grading | Color Balance 3 voies |
| Contraste sans saturation | Courbe légère | **Luma Curve** |

Ne copiez pas des valeurs d’un logiciel à l’autre : même intention, rendu différent. Sans logiciel payant : **DaVinci Resolve** gratuit couvre tout ce workflow pour la vidéo. Pour la photo, **Photopea** le couvre en partie : son Filtre › Camera Raw n’a ni profil ni TSL ; la TSL se fait avec **Calque › Nouveau calque de réglage › Teinte/saturation** (gammes Rouge, Jaune… sans Orange) et les corrections locales avec un calque de réglage et un masque.

::labocouleur{panneau="primaire" image="peau-claire-yeux-bleus" consigne="Suivez l’ordre du workflow sur ce portrait : balance, exposition, contraste, puis TSL."}

:::erreurs
- **Commencer par un preset** : il colore une image non corrigée, et chaque correction ultérieure le déforme.
- **Tout faire dans un seul nœud** (Resolve) : impossible de savoir quel réglage a abîmé la peau.
- **Corriger la balance à la fin** : tout le look bascule.
- **Juger sans pause** : l’œil s’habitue à une dominante en quelques minutes.
:::

:::atelier{duree="60 min"}
**Monter son arbre de nœuds.**

1. Installez DaVinci Resolve (gratuit, sous Windows) si ce n’est pas fait, et importez un plan ou une photo.
2. Dans la page Color, créez les six nœuds en série du tableau, et nommez-les.
3. Faites chaque étape dans son nœud, scopes ouverts (forme d’onde, parade, vectorscope).
4. Désactivez les nœuds un par un : décrivez ce que chacun apporte.
5. Enregistrez cet arbre comme point de départ réutilisable.
:::

:::exercice
**Une photo, trois intentions.**

- [ ] Prenez un seul portrait et faites trois versions : **naturel propre**, **clean luxe**, **golden luxe**, dans le labo (onglet Looks : *Clean luxe* et *Golden luxe* y sont des préréglages, à ajuster ensuite) ou dans votre logiciel. Les looks sont étudiés en détail au module 6.
- [ ] Pour chacune, écrivez en une phrase : pourquoi les ombres ont changé, pourquoi les peaux sont restées crédibles ou non, quelle décision fait l’ambiance.
- [ ] Comparez chacune à l’original à 100 % : la peau est-elle toujours vivante ?
:::
