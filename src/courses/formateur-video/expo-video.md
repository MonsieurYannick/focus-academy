En vidéo, quand on tourne en Rec.709, il n’y a **pas de RAW de secours** : ce qui est écrêté ou bouché est perdu. On expose donc avec des outils de mesure, on respecte une règle de vitesse, et on n’oublie pas le son.

## Le son à l’image : synchroniser, et ne pas l’oublier

Le son enregistré par la caméra est le plus souvent un **son de secours** : le micro intégré capte l’appareil, la ventilation, le vent, et entend mal ce qui est loin. La solution professionnelle est le **double système** : la caméra pour l’image, un enregistreur (ou des micros sans fil) pour le son, puis synchronisation au montage.

Trois méthodes de synchronisation :

1. **Le clap** (visible et audible au début de chaque prise) : la méthode historique, fiable, gratuite.
2. **Le timecode** (enregistreur et caméra reliés) : la méthode des équipes professionnelles.
3. **La synchronisation automatique** : le logiciel aligne les formes d’onde, à condition que la caméra ait enregistré un son de référence.

**Règle de tournage** : gardez **toujours une piste audio sur la caméra**, même médiocre, même si vous enregistrez à part. Elle sert à synchroniser, et sauve le montage si l’enregistreur tombe en panne. La prise de son est détaillée au module 12.

## Exposer en vidéo : waveform, zébras, IRE

- **Waveform (forme d’onde)** : la luminance de chaque colonne de l’image, graduée de 0 à 100 IRE. Repères : **peaux claires 60 à 70 IRE**, **peaux mates 45 à 55 IRE** (une peau très foncée peut se placer plus bas, l’important est qu’elle garde du détail), **hautes lumières sous 95 à 100 IRE**, ombres **décollées de 0**.
- **Zébras** : des hachures au-delà d’un seuil réglable (par exemple 95 % pour les blancs, 70 % pour les peaux). Pratiques pour un tournage rapide.
- **Fausses couleurs** : la luminance transformée en code de couleurs. Très efficaces en multicaméra pour aligner plusieurs boîtiers.
- **Histogramme** : utile, mais moins précis que le waveform pour repérer une petite zone écrêtée.

### Exposer un profil Log

Un profil **Log** étale la courbe de tons pour préserver les hautes lumières : l’image paraît grise et délavée à l’écran, c’est normal. Chaque courbe Log place le gris moyen à un niveau précis, souvent **entre 40 et 45 IRE** pour les courbes de type S-Log3, V-Log ou C-Log3 ; consultez le manuel du fabricant pour la vôtre. Méthode : exposez le visage à la valeur indiquée par le constructeur, ou un peu au-dessus (environ +1 IL) si vous savez que votre capteur protège bien les hautes lumières.

:::erreurs
**Le Log mal exposé.** Un Log sous-exposé donne un bruit énorme après étalonnage ; un Log surexposé perd ses hautes lumières comme du Rec.709. Le Log n’élargit pas la plage dynamique, il la **répartit** : il exige **plus** de rigueur. Si vous débutez en vidéo, tournez en Rec.709 (ou un profil standard à courbe douce), et passez au Log quand la mesure est devenue un réflexe.
:::

## La règle des 180° de l’obturateur

**Formule : vitesse d’obturation = 1 / (2 × cadence).**

| Cadence | Vitesse (règle des 180°) | Plus rapide | Plus lente |
|---|---|---|---|
| 24 i/s | 1/48 → 1/50 s | Mouvement saccadé, haché | Flou excessif, aspect « mou » |
| 25 i/s | 1/50 s | Idem | Idem |
| 30 i/s | 1/60 s | Idem | Idem |
| 50 i/s | 1/100 s | Idem | Idem |
| 60 i/s | 1/120 s | Idem | Idem |
| 120 i/s (ralenti) | 1/250 s | Moins de flou dans le ralenti, souvent voulu | Ralenti plus flou |

Cette règle n’est pas une prison, mais un excellent point de départ. Trois cas où l’on s’en écarte volontairement :

- **Les ralentis** : vitesse plus rapide (1/250 à 1/1000 s) pour garder chaque image nette.
- **Les scènes d’action violente** (bagarre, course, exploit sportif) : une vitesse rapide « durcit » l’action, à la manière d’*Il faut sauver le soldat Ryan*.
- **Les ambiances oniriques**, cauchemars, vertiges : vitesse lente (1/25 s) pour un flou marqué.

:::astuce{titre="Tenir 1/50 s à f/2.8 en plein soleil"}
Avec un **filtre ND** : en général un **ND 1.8** (6 IL) ou un **ND variable** (voir le module 3). Sans filtre, il faudrait fermer vers f/16 et perdre le flou d’arrière-plan, ou monter la vitesse et perdre le rendu naturel du mouvement.
:::

:::retenir
Gardez toujours un son témoin sur la caméra. Exposez **à la mesure** (waveform, zébras, fausses couleurs), jamais à l’œil sur l’écran. **Vitesse = 1 / (2 × cadence)** : 1/50 s à 25 i/s, avec un ND en plein jour. Le Log demande plus de rigueur, pas moins.
:::
