Le mixage transforme des sons enregistrés séparément — voix, ambiances, musique, bruitages — en une bande sonore claire et agréable. Dans DaVinci Resolve, la page **Fairlight** est un véritable studio de mixage, utilisable dans la version gratuite. Cette leçon vous apprend l’ordre de travail et les outils essentiels.

## L’organisation des pistes

Rangez toujours les sons de la même façon, de haut en bas :

1. **Voix** (une piste par personne ou par micro).
2. **Ambiances** (son direct de la scène, room tone).
3. **Bruitages** (effets sonores).
4. **Musique**.

Nommez et colorez les pistes. Pour un projet complexe, regroupez-les dans des **bus** (un bus « voix », un bus « musique ») pour régler chaque famille d’un seul geste.

## L’ordre de travail du mixage

1. **Nettoyer** : supprimer les bruits parasites (clics, chocs de micro), couper les sons inutiles.
2. **Égaliser les niveaux** des voix entre elles et dans le temps (clip gain ou automation).
3. **Égaliseur (EQ)** : clarifier les voix (souvent, couper les très basses fréquences qui ne contiennent que du grondement, réduire une zone qui rend la voix « boueuse », éviter les excès d’aigus).
4. **Compression** : réduire l’écart entre les passages forts et faibles d’une voix pour qu’elle reste intelligible ; légère, pour ne pas écraser la dynamique.
5. **Réduction du bruit** (souffle, climatisation) : avec modération, sinon la voix devient métallique. Les outils disponibles varient selon la version de Resolve.
6. **Musique et ambiances** : placées **sous** la voix.
7. **Sonie finale** : mesurer et ajuster pour la destination.

## La musique sous la voix (ducking)

Quand quelqu’un parle, la musique **baisse** ; quand il se tait, elle **remonte**. On peut le faire :

- **à la main**, avec des points d’automation sur le volume de la musique ;
- **automatiquement**, avec un compresseur « side-chain » qui baisse la musique quand la voix est présente (fonction disponible dans Fairlight).

L’écart doit être assez net pour que chaque mot soit compris sur un téléphone.

## Les ambiances et le room tone

- **Les ambiances** (oiseaux, ville, foule, vagues) donnent la sensation du lieu. Sans elles, un film paraît vide et artificiel.
- **Le room tone** (silence de la pièce enregistré au tournage) comble les trous entre deux morceaux de parole : sans lui, chaque coupe s’entend comme un « trou ».
- Des **fondus très courts** (quelques images) au début et à la fin de chaque clip audio évitent les clics.

## Les niveaux et la sonie

- Les **crêtes** ne doivent jamais toucher **0 dBFS** (saturation numérique).
- La **sonie** (LUFS) se mesure sur l’ensemble du film avec l’indicateur de Fairlight. Repères : **−23 LUFS** selon la recommandation européenne de diffusion EBU R128 pour la télévision ; les plateformes en ligne normalisent souvent autour de **−14 LUFS** selon les sources courantes. Visez la norme de la destination, et vérifiez la sonie de chaque livrable.
- **Écoutez sur plusieurs appareils** : casque, enceintes, **haut-parleur de téléphone** (là où votre film sera le plus souvent écouté). Une voix claire au casque peut disparaître sur un téléphone si la musique est trop présente.

:::retenir
- Pistes rangées : **voix, ambiances, bruitages, musique** ; bus par famille.
- Ordre : **nettoyer, égaliser les niveaux, EQ, compression, réduction de bruit, musique sous la voix, sonie**.
- **Ducking** : la musique baisse quand on parle.
- **Room tone** et fondus courts contre les trous et les clics.
- **Jamais 0 dBFS** ; sonie selon la destination ; écoute **sur téléphone**.
:::

:::erreurs
- **Musique au même niveau que la voix**.
- **Réduction de bruit à fond** : voix métallique.
- **Mixer seulement au casque** : surprise sur les téléphones.
- **Oublier les ambiances** : film sans vie.
:::

:::atelier{duree="2 h"}
**Mixer une interview.**

1. Reprenez votre portrait de deux minutes (leçon « Monter une interview »).
2. Rangez les pistes, nettoyez, égalisez les niveaux de voix.
3. Appliquez EQ, compression légère, réduction de bruit modérée.
4. Ajoutez une ambiance et une musique en ducking.
5. Mesurez la sonie, ajustez pour le web, écoutez sur un téléphone.
:::

:::exercice
**Avant / après sonore.**

- [ ] Exportez la version non mixée et la version mixée de la même séquence.
- [ ] Faites écouter les deux sur un téléphone à une personne : quelle différence remarque-t-elle ?
:::
