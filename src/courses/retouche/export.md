La retouche n’est pas terminée quand l’image est belle sur votre écran. Elle l’est quand elle est **belle là où le client la regardera** : un téléphone, une impression, une affiche, un statut WhatsApp. Et quand toute la série est **cohérente**.

## L’accentuation de sortie

La netteté se règle **à la fin**, selon la destination, sur une copie aplatie :

- **Web et réseaux sociaux** : redimensionnez d’abord à la taille finale, puis accentuation légère (*Netteté optimisée* ou *Accentuation*, rayon de l’ordre de 0,3 à 0,8 px).
- **Impression** : accentuation plus forte qu’à l’écran (l’encre s’étale légèrement dans le papier et adoucit les détails), à vérifier sur une épreuve.
- **Méthode « passe-haut »** : un calque dupliqué, **Filtre › Filtres divers › Passe-haut** dans Photopea (**Filtre › Autre › Passe-haut** dans Photoshop), rayon de 1 à 2 px, en mode **Incrustation**, masqué sur les yeux, les cils, les lèvres et les cheveux — jamais sur la peau.

### Pourquoi accentuer après le redimensionnement

Réduire une image moyenne les pixels voisins : elle perd un peu de netteté. Si vous accentuez **avant**, l’accentuation crée de fins halos clairs et sombres le long des contours ; la réduction les déforme, et le réseau social recompresse ensuite le tout. Résultat : halos et grain sur la peau. Accentuez **la version à sa taille finale**, et seulement elle.

### Les réglages d’« Accentuation » (masque flou)

- **Gain** (quantité) : la force de l’effet.
- **Rayon** : la largeur du halo autour des contours. Petit rayon = détails fins (cils) ; grand rayon = effet de contraste local.
- **Seuil** : en dessous de cet écart de luminosité, rien n’est accentué. Monter un peu le seuil **protège la peau** (variations faibles) tout en accentuant les contours (variations fortes).

## Les formats

| Destination | Format | Couleurs | Taille |
|---|---|---|---|
| Instagram, Facebook | JPEG qualité 80–90 | sRVB | 1080 px de large ; 1080 × 1350 (4:5) pour un portrait |
| WhatsApp (envoi au client) | JPEG | sRVB | l’application recompresse les photos : envoyez les fichiers définitifs en **document** ou par lien |
| Site web | JPEG ou WebP | sRVB | 2000 px max sur le grand côté |
| Impression labo | JPEG qualité 95–100 ou TIFF | sRVB ou Adobe RVB selon le labo | 300 ppp à la taille d’impression |
| Archive / client exigeant | TIFF 16 bits ou PSD avec calques | Adobe RVB | taille native |

Les formats des réseaux sociaux changent régulièrement : Instagram affiche par exemple les vignettes du profil en 3:4 depuis 2025, d’après plusieurs guides spécialisés. Gardez visage et texte **loin des bords**, et vérifiez les recommandations au moment de livrer.

### Le calcul des pixels pour l’impression

Taille en pixels = taille en centimètres ÷ 2,54 × résolution. Pour un tirage 20 × 30 cm à 300 ppp : 20 ÷ 2,54 × 300 ≈ 2 362 px et 30 ÷ 2,54 × 300 ≈ 3 543 px. Un fichier de 24 Mpx (6 000 × 4 000 px) donne donc un tirage d’environ 50 × 34 cm à 300 ppp. Pour une affiche regardée de loin, une résolution plus faible suffit souvent : demandez au labo ce qu’il recommande.

:::retenir
**sRVB pour tout ce qui sera vu sur un écran.** Un fichier en Adobe RVB affiché par une application qui ignore le profil couleur (c’est fréquent sur les téléphones et les messageries) paraît terne et désaturé — c’est l’une des réclamations clients les plus fréquentes.
:::

### Pourquoi le profil couleur compte

Un fichier contient des nombres (par exemple R = 200). Le **profil** dit quelle couleur réelle correspond à ces nombres. Adobe RVB couvre des verts et des cyans plus saturés que sRVB : le même nombre y désigne une couleur plus intense. Si une application lit un fichier Adobe RVB comme s’il était en sRVB, elle affiche des couleurs **moins saturées** que prévu. En convertissant en sRVB à l’export (**Convertir en profil**, pas « Attribuer un profil »), vous garantissez que la majorité des écrans affiche ce que vous avez vu.

## La cohérence d’une série

Un client reçoit rarement une image : il reçoit **une série**. Elle doit sembler venir de la même séance :

- **Même niveau de retouche** sur toutes les images (pas une peau parfaite et la suivante négligée).
- **Même rendu de peau** : comparez les images côte à côte, en planche contact, avant l’export.
- **Synchronisez** les réglages de développement (Lightroom : *Synchroniser* ; Camera Raw : copier/coller les réglages), puis ajustez image par image.
- **Même accentuation** pour une même destination : enregistrez vos réglages d’export.

## L’écran : votre instrument de mesure

Vous retouchez des couleurs : votre écran doit les montrer justement. Sans sonde de calibrage, faites au moins ceci :

- désactivez les modes « éclatant », « jeu », « vivid » et les filtres de lumière bleue pendant la retouche ;
- baissez la luminosité à un niveau confortable dans une pièce normalement éclairée (un écran au maximum fait paraître les images plus claires qu’elles ne le sont) ;
- comparez vos exports sur **deux ou trois téléphones différents** : si la peau est juste sur tous, elle est juste.

Une **sonde de calibrage** est le premier achat sérieux d’un retoucheur professionnel : elle mesure l’écran et crée un profil qui corrige ses dérives.

## Le contrôle qualité avant livraison

- [ ] Les peaux restent-elles crédibles **à 100 %** de zoom ?
- [ ] Un blanc (chemise, robe, yeux) est-il **blanc** sans dominante ?
- [ ] Les noirs ont-ils **du détail**, sans devenir gris ?
- [ ] Les couleurs d’une même séance sont-elles **cohérentes** d’une image à l’autre ?
- [ ] L’image est-elle **agréable comparée à l’original** — et pas seulement différente ?
- [ ] Le fichier est-il en **sRVB**, au bon format, nommé proprement (`client_seance_001.jpg`) ?
- [ ] Les calques d’aide (vue d’aide, noir et blanc) sont-ils **masqués** avant l’export ?

:::erreurs
- **Accentuer avant de redimensionner** : halos et peau granuleuse.
- **Livrer en Adobe RVB** pour le web.
- **Livrer une série incohérente** : une image chaude, une froide, une sur-retouchée.
- **Envoyer les fichiers finaux en photo WhatsApp** : ils arrivent recompressés.
- **Exporter avec la vue d’aide visible** : image en noir et blanc contrasté livrée au client.
:::

:::exercice
**Un fichier, trois destinations.**

- [ ] Partez d’un portrait retouché. Exportez une version Instagram (1080 × 1350, sRVB), une version web (2000 px) et une version impression 20 × 30 cm à 300 ppp.
- [ ] Accentuez chaque version séparément, après redimensionnement.
- [ ] Envoyez-vous la version Instagram par WhatsApp en photo, puis en document : comparez à 100 %.
- [ ] Ouvrez les trois versions sur deux téléphones différents : la peau reste-t-elle la même ?
:::
