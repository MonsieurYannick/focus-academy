Au montage, on peut réparer beaucoup, mais pas tout. Cette leçon dit ce qui se répare, dans quel ordre traiter une voix, comment mixer, et où trouver une musique **légale**.

## Ce qu’on peut réparer (et à quel prix)

| Problème | Outil | Réparable ? |
|---|---|---|
| Bruit de fond constant (climatisation, souffle) | Débruitage (*denoise*, isolation de dialogue) | Bien à très bien : les outils récents, souvent à base d’IA, sont très efficaces |
| Écho de la pièce | Réduction de réverbération (*dereverb*) | En partie : la voix devient plus sourde |
| Claquements, « pops », clics | Réparation de forme d’onde (iZotope RX, Audacity…) | Très bien |
| Ronflement à 50 Hz | Filtre coupe-bande à 50 Hz et ses harmoniques | Très bien |
| Vent, saturation numérique | — | **Irrécupérable** : à refaire ou à couvrir (voix off, musique, doublage) |
| Décalage son-image | Recalage, timecode | Très bien si le décalage est constant |

## La chaîne de traitement de la voix, dans l’ordre

1. **Coupe-bas** (80 à 120 Hz).
2. **Nettoyage** : débruitage léger, jamais extrême (sinon voix métallique).
3. **Égalisation** : retirer une résonance, ajouter un peu de présence vers 3 à 5 kHz.
4. **Compression douce** : rapport de 2:1 à 4:1, attaque rapide.
5. **Dé-esseur** : calme les « s » sifflants.
6. **Limiteur** à −1 dBFS en sortie.
7. **Normalisation** selon la cible de diffusion (LUFS).

## Le mixage : la hiérarchie des plans sonores

Trois couches :

- la **parole** : premier plan, toujours dominante ;
- la **musique** : soutien émotionnel, sous la parole ;
- les **ambiances et effets** : le réel, qui donne la crédibilité.

Règle : **si l’on doit choisir, la parole gagne toujours.**

:::astuce{titre="Le ducking"}
Baissez automatiquement la musique quand la voix parle, de **6 à 12 dB**. C’est le procédé le plus courant et le plus sûr, à condition que le mouvement ne s’entende pas : utilisez des fondus doux de **200 à 400 ms**.
:::

## La musique : où la prendre, comment l’utiliser légalement

- **Bibliothèques sous licence** (Epidemic Sound, Artlist, Musicbed, AudioJungle…) : abonnement ou achat, usage commercial clairement défini. La solution par défaut pour tout travail client.
- **Creative Commons** (CC0, CC BY) : gratuit, mais vérifiez la version de la licence et les conditions d’attribution (et l’usage commercial).
- **Musiques « gratuites » trouvées en ligne** : méfiance. Beaucoup sont des œuvres protégées, détectées automatiquement par les plateformes (Content ID). Un client dont la vidéo est bloquée ne vous paiera pas deux fois.
- **Composer** : la solution la plus sûre si vous avez des notions de MAO.

**Bonnes pratiques :**

- Coupez sur les **temps forts** : le montage doit sembler écrit sur la musique.
- Raisonnez par **phrases de 4 ou 8 mesures** : la structure musicale structure le récit.
- Ne masquez **jamais** la parole : musique 18 à 25 dB sous la voix.
- Baissez la musique sous les respirations et les silences importants : le silence est un outil émotionnel.
- Réglez le volume final selon la cible : **−14 LUFS** (YouTube, Spotify), **−16 LUFS** (Apple Podcasts), **−23 LUFS** (télévision européenne, EBU R128). Un mixage à −8 LUFS sera simplement baissé par la plateforme, et paraîtra écrasé.

Les règles et cibles des plateformes évoluent : vérifiez-les avant une livraison importante.

:::erreurs
- Débruiter à fond : la voix devient métallique, « sous l’eau ».
- Une musique au même niveau que la voix.
- Un ducking brutal qu’on entend « respirer ».
- Une musique trouvée sur une vidéo en ligne, utilisée pour un client.
- Livrer sans avoir mesuré le volume final en LUFS.
:::

:::retenir
On répare le **bruit**, pas le **vent** ni la **saturation**. Chaîne de la voix : coupe-bas → nettoyage → égalisation → compression → dé-esseur → limiteur → normalisation. La parole domine toujours, la musique se range dessous (ducking doux). La musique se choisit **légalement** : un client bloqué coûte toujours plus cher que la licence.
:::
