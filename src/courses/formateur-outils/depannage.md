Symptôme → causes probables (la plus fréquente d’abord) → solution immédiate. Sur le terrain, changez **une seule chose à la fois** et refaites un essai.

## H.1 Photographie

| Symptôme | Causes probables | Solution immédiate |
|---|---|---|
| Images floues | Vitesse trop lente ; collimateur AF mal placé ; sujet en mouvement | Monter la vitesse ; replacer le point ; rafale |
| Images trop sombres | Réglages sous-évalués ; scène très claire qui trompe la mesure | Ouvrir d’un cran, ralentir ou monter les ISO ; corriger l’exposition |
| Images trop claires | Mesure trompée par un sujet ou un fond sombre | Correction d’exposition −1 IL ; mesure spot sur le sujet |
| Hautes lumières brûlées | Surexposition, histogramme collé à droite | **Raccourcir le temps de pose** (vitesse plus rapide), fermer d’un cran ou baisser les ISO ; vérifier l’histogramme |
| Bruit excessif | ISO trop haut ; image sous-exposée puis éclaircie | Ouvrir, ralentir, utiliser un trépied ; mieux exposer à la prise de vue |
| Dominante jaune ou bleue | Balance des blancs mal réglée | Régler selon la source ; corriger en RAW |
| Peaux vertes | Éclairage fluorescent ou LED de mauvaise qualité | Changer de source ; corriger la teinte vers le magenta |
| Piqué mou partout | f/22 (diffraction) ; filtre ou objectif sale ; buée ; mise au point ratée | Revenir vers f/8 – f/11 ; nettoyer ; vérifier la mise au point |
| Vignettes noires à l’import | Carte endommagée ou mal lue | **Ne pas formater** ; utiliser un logiciel de récupération |
| Rafale qui ralentit | Mémoire tampon pleine | Carte plus rapide (UHS-II, CFexpress) ; rafales plus courtes |

## H.2 Vidéo

| Symptôme | Causes probables | Solution |
|---|---|---|
| Mouvement saccadé, « cranté » | Vitesse d’obturation trop rapide | 1/50 s à 25 i/s (règle des 180°), ND si trop de lumière |
| Mouvements mous, trop flous | Vitesse trop lente | Remonter à 1/50 s |
| Bandes qui défilent dans l’image | Cadence ou vitesse mal accordée à l’éclairage (50 Hz) | 25, 50 ou 100 i/s ; vitesse 1/50 ou 1/100 s ; mode anti-scintillement |
| Image « délavée, grise » | Profil Log pas encore étalonné | Appliquer la LUT de conversion Log → Rec.709 |
| Ciel brûlé en plein jour | Pas de filtre ND, ouverture fermée pour compenser | Ajouter un ND ; garder 1/50 s et f/2.8 – f/4 |
| Autofocus qui « pompe » | AF continu sur un sujet peu contrasté | Mise au point manuelle en fiction ; sinon AF avec suivi et détection des yeux |
| Verticales qui penchent pendant un panoramique | Rolling shutter | Mouvements plus lents ; éviter les panoramiques rapides |
| Boîtier qui surchauffe | 4K en longue durée, soleil direct | Baisser la résolution ou la cadence ; écran ouvert ; ombre |
| Son qui se décale peu à peu | Horloges des appareils qui dérivent ; fréquences d’échantillonnage mélangées | Tout enregistrer en 48 kHz ; resynchroniser par segments ou utiliser un timecode commun |
| Son étouffé, sans aigus | Micro hors axe ou sous un vêtement | Replacer le micro, refaire un essai |
| Son saturé | Gain d’entrée trop haut | Baisser le gain ; refaire la prise |
| Souffle de vent | Pas de bonnette | Bonnette, abri ; refaire |
| Ronflement grave | Climatisation, groupe électrogène, ventilateur | Couper la source ; filtre passe-haut vers 80 – 100 Hz |
| Écho | Pièce vide, micro trop loin | Ajouter des surfaces molles ; micro-cravate ; rapprocher le micro |
| Lecture saccadée sur la timeline | Fichiers 4K lourds, disque lent | Créer des proxys ; travailler sur SSD |
| Export très lent | Codec lourd, effets complexes | Exporter un master ProRes ou DNxHR, puis convertir |

## H.3 Post-production et livraison

| Symptôme | Cause | Solution |
|---|---|---|
| Sauts de luminosité entre les plans | Étalonnage pas raccordé | Comparer côte à côte, corriger plan par plan |
| Couleurs différentes d’une caméra à l’autre | Balance des blancs ou profils différents | Charte de blanc au tournage + étalonnage par caméra |
| Bandes dans le ciel | Dégradé trop étiré en 8 bits | Travailler en 10 bits, ajouter un léger grain, adoucir la courbe |
| Peaux fausses | Sélection trop large dans le qualifier | Affiner la sélection ; vérifier au vectorscope |
| Vidéo bloquée à cause de la musique | Musique protégée | La remplacer par une musique sous licence commerciale |
| Fichier refusé par la plateforme | Format, résolution ou niveau sonore non conforme | Réexporter selon les spécifications (voir les tables B.6 et B.7) |
| Client mécontent du résultat final | Pas de validation intermédiaire | Faire valider la version 1 avant les finitions |

:::retenir
- Hautes lumières brûlées = **trop de lumière** : vitesse plus rapide, diaphragme plus fermé ou ISO plus bas.
- Carte qui pose problème : on n’y touche plus, on ne la formate pas.
- Vidéo : la plupart des problèmes d’image se règlent avec 25 i/s, 1/50 s et un filtre ND.
:::
