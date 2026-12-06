**Objectifs du module 12.** Comprendre les niveaux et les unités (dBFS, LUFS) ; choisir un micro selon la situation ; placer un micro correctement (perche, cravate, micro sur caméra) ; enregistrer proprement sur le terrain (gain, limiteur, ambiance) ; réparer le son au montage ; connaître les règles de diffusion et de musique.

## Pourquoi le son décide de la perception

Le spectateur **pardonne** une image imparfaite (un peu floue, un peu bruitée, un peu tremblante). Il **ne pardonne pas** un son inaudible, saturé, bourdonnant ou désynchronisé.

- **La parole se comprend par réflexe** : un mot incompréhensible casse immédiatement l’attention.
- **Le son ne se « regarde » pas à moitié** : une image moyenne reste regardable ; une voix saturée est inutilisable.
- **Le son porte l’information** : dans une interview, l’essentiel du message passe par les mots.

Une image moyenne avec un son propre reste regardable. Une très belle image avec un mauvais son fatigue immédiatement.

:::astuce{titre="Le test des yeux fermés"}
Faites écouter votre montage à quelqu’un **les yeux fermés**. S’il comprend tout, votre son est bon. S’il demande « qu’est-ce qu’il dit ? », aucune correction d’image ne sauvera le film. Faites ce test **avant** de peaufiner l’étalonnage.
:::

## Les unités : dB, dBFS, LUFS

| Unité | Ce qu’elle mesure | Repère |
|---|---|---|
| **dBFS** (*decibels Full Scale*) | Le niveau d’un signal numérique par rapport au maximum (0 dBFS) | −12 dBFS en crête pour la voix ; jamais 0 |
| **dB SPL** | Le niveau acoustique réel (pression sonore) | Conversation ≈ 60 dB ; rue animée ≈ 80 dB ; concert 100 à 110 dB |
| **LUFS** (*Loudness Units Full Scale*) | Le volume **perçu** d’un programme entier (norme de diffusion) | YouTube −14 LUFS ; Apple Podcasts −16 ; télévision européenne −23 (EBU R128) |
| **dB(A)** | Un niveau pondéré pour ressembler à l’oreille humaine | Mesure d’ambiance, réglementation |
| **Rapport signal/bruit** | L’écart entre la voix et le bruit de fond | Viser plus de 40 dB : en dessous, le débruitage abîme la voix |

**Trois niveaux à retenir :**

- **Voix parlée** : **−12 dBFS en crête**, environ **−18 à −20 dBFS** en moyenne. Pas plus haut : un cri, un rire, un éclat imprévu doivent pouvoir passer sans saturer.
- **Musique sous la voix** : **18 à 25 dB sous la voix**, selon l’intensité voulue.
- **Format d’enregistrement** : **24 bits, 48 kHz**. Le 24 bits donne une énorme marge : même enregistré à −18 dBFS de moyenne, aucun bruit audible après normalisation.

:::astuce{titre="Pourquoi 48 kHz plutôt que 44,1 kHz ?"}
Le 44,1 kHz est l’héritage du CD audio ; le **48 kHz** est la norme de la vidéo. Le 96 kHz ne sert que pour ralentir un son ou pour des enregistrements très soignés. Restez en 48 kHz partout : mélanger les fréquences dans un projet oblige le logiciel à convertir, et un fichier mal interprété peut se décaler peu à peu de l’image.
:::

## Choisir un micro

| Type | Principe | Où l’utiliser | Pas pour |
|---|---|---|---|
| **Dynamique** | Robuste, peu sensible, supporte les forts niveaux | Voix chantée, batterie, ambiance forte, interview en milieu bruyant | Une voix captée à distance |
| **À condensateur** | Sensible et détaillé, demande souvent une alimentation fantôme | Voix off en studio, instrument, ambiance fine, perche | Les lieux très bruyants ou venteux |
| **Canon** (*shotgun*) | Très directif vers l’avant | Perche, tournage, extérieur, interview | Un sujet très mobile à grande distance |
| **Cravate** (*lavalier*) | Tout près de la bouche | Interview, mobilité, plateau | La prise d’ambiance |
| **Stéréo** | Deux capsules | Ambiances, musique, bruitages | Une voix isolée |
| **Micro de la caméra** | Sur l’appareil | Son de secours, tournage très léger | Tout travail sérieux |

Sans matériel, un **second téléphone** posé près de la personne qui parle donne souvent un meilleur son que la caméra placée loin.

### Les directivités

| Directivité | Capte | Rejette | Usage |
|---|---|---|---|
| Omnidirectionnelle | Tout autour, à égalité | Rien | Ambiance ; cravate en lieu calme |
| Cardioïde | L’avant, largement | Surtout l’arrière | Usage général, voix, perche en intérieur |
| Hypercardioïde | Un lobe avant plus serré | Les côtés | Perche, intérieurs réverbérants |
| Canon | Un cône frontal étroit | Franchement les côtés | Extérieurs, tournage à distance |

:::erreurs
**Trois pièges de directivité :**

1. **Le micro canon dans une pièce qui résonne** : il capte mal le son direct et beaucoup de réflexions ; la qualité se dégrade. En intérieur, préférez une perche avec un micro cardioïde ou hypercardioïde, ou un micro cravate.
2. **L’effet de proximité** : un micro **directionnel** très près de la bouche gonfle les basses. Exploité avec mesure, il donne une voix chaude et présente ; trop près, la voix devient sourde.
3. **Le hors-axe** : un micro canon mal orienté perd vite présence et intelligibilité. Surveillez l’orientation **au casque**, pas à l’œil.
:::

:::retenir
Le son passe **avant** l’image. Repères : voix à **−12 dBFS en crête**, **24 bits / 48 kHz**, musique 18 à 25 dB sous la voix, diffusion à **−14 LUFS** (YouTube), −16 (Apple Podcasts), −23 (télévision européenne). Micro cravate ou perche cardioïde en intérieur, canon en extérieur, jamais le micro de la caméra comme son principal.
:::
