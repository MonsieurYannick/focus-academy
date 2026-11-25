import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const VIDEO_QUIZZES: Record<string, QuizQuestion[]> = {
  technique: [
    q('Pourquoi filmer en UHD pour livrer en HD ?', ['Pour des fichiers plus légers', 'Pour pouvoir recadrer et stabiliser sans perdre en définition', 'Parce que la HD est interdite', 'Pour changer la cadence'], 1, 'Le surplus de pixels donne de la marge au montage, au prix de fichiers plus lourds.'),
    q('Quelle cadence choisir sous un secteur à 50 Hz pour éviter le scintillement ?', ['30 i/s', '25 i/s (ou 50 i/s)', '24 i/s obligatoirement', '60 i/s'], 1, 'Avec 1/50 ou 1/100 s, chaque image reçoit un nombre entier d’oscillations des lampes.'),
    q('Votre PC n’arrive pas à lire vos fichiers H.265 en UHD. Que faire ?', ['Abandonner le projet', 'Créer des proxies (copies légères) pour le montage', 'Convertir en 8 bits', 'Filmer en 30 i/s'], 1, 'Les proxies remplacent les originaux pendant le montage ; l’export utilise les originaux.'),
    q('À 100 Mb/s, combien d’espace occupe une heure de vidéo ?', ['Environ 4,5 Go', 'Environ 45 Go', 'Environ 450 Go', 'Environ 100 Go'], 1, '100 Mb/s ÷ 8 = 12,5 Mo/s, soit 750 Mo par minute et 45 Go par heure.'),
    q('Pourquoi le 10 bits est-il recommandé pour le Log ?', ['Il est plus léger', 'Avec 1 024 niveaux par canal, on peut déplier le Log sans créer de bandes', 'Il améliore le son', 'Il augmente la cadence'], 1, 'En 8 bits, 256 niveaux ne suffisent pas pour étirer un signal comprimé.'),
    q('Quel est l’outil essentiel pour stabiliser des panoramiques doux ?', ['Un trépied photo à rotule', 'Un trépied à tête fluide', 'Un flash', 'Un filtre ND'], 1, 'La tête fluide amortit les mouvements ; une rotule photo donne des à-coups.'),
  ],
  image: [
    q('Quelle différence entre un zoom et un travelling avant ?', ['Aucune', 'Le travelling déplace la caméra et crée une parallaxe ; le zoom agrandit l’image sans changer la perspective', 'Le zoom est plus cinématique', 'Le travelling change la cadence'], 1, 'C’est pourquoi le travelling donne la sensation d’entrer dans l’espace.'),
    q('Que dit la règle des 180° de l’axe ?', ['Régler l’obturation à 180°', 'Garder toutes les caméras du même côté de la ligne qui relie deux personnes qui se parlent', 'Tourner autour du sujet', 'Filmer à 180 i/s'], 1, 'Sinon, les personnages semblent changer de place à l’écran.'),
    q('Pourquoi commencer et finir un mouvement sur un cadre tenu ?', ['Pour économiser la batterie', 'Pour que le monteur puisse couper proprement', 'Parce que le stabilisateur l’exige', 'Ce n’est pas utile'], 1, 'Un mouvement sans début ni fin composés est difficile à utiliser au montage.'),
    q('En interview, où placer la principale pour un éclairage « court » ?', ['Dans l’axe de la caméra', 'Du côté où la personne regarde', 'Derrière la caméra, en hauteur', 'Sous le visage'], 1, 'Le côté du visage tourné vers la caméra reste plus sombre : le visage est sculpté.'),
    q('Qu’est-ce qu’une lumière motivée ?', ['Une lumière très puissante', 'Une lumière qui semble venir d’une source réelle de la scène', 'Une lumière colorée', 'Une lumière automatique'], 1, 'On place la vraie source dans la direction et la couleur d’une lampe ou fenêtre visible.'),
    q('Comment éclairer régulièrement une personne qui se déplace ?', ['Petite source très proche', 'Grande source plus éloignée, en éclairant toute la zone', 'Flash', 'Aucune lumière'], 1, 'Plus la source est loin, plus la variation relative de distance (et donc d’exposition) est faible.'),
  ],
  son: [
    q('Quelle est la meilleure façon d’améliorer un son de voix ?', ['Monter le gain', 'Rapprocher le micro de la bouche', 'Ajouter de la musique', 'Filmer en UHD'], 1, 'Doubler la distance coûte environ 6 dB et laisse entrer bruit et écho.'),
    q('Quelle fréquence d’échantillonnage utiliser en vidéo ?', ['22 kHz', '44,1 kHz uniquement', '48 kHz', '8 kHz'], 2, '48 kHz est la norme de la vidéo.'),
    q('Pourquoi désactiver le gain automatique pour la parole ?', ['Il coupe le son', 'Il fait monter le bruit de fond pendant les silences', 'Il change la cadence', 'Il est trop lent'], 1, 'Ce « pompage » rend le son désagréable et difficile à corriger.'),
    q('À quoi sert le room tone ?', ['À tester les enceintes', 'À combler les coupes au montage sans trou sonore', 'À synchroniser l’image', 'À mesurer la sonie'], 1, 'Trente secondes de silence de la pièce permettent de lisser les coupes.'),
    q('Quelle cible de sonie la recommandation européenne EBU R128 fixe-t-elle pour la télévision ?', ['−14 LUFS', '−23 LUFS', '0 dBFS', '−6 LUFS'], 1, 'Les plateformes en ligne normalisent souvent plus fort, autour de −14 LUFS selon les sources courantes.'),
    q('Utiliser une chanson célèbre sans licence dans un film de mariage publié…', ['Est toujours permis', 'Expose à un blocage par la plateforme et à des poursuites', 'Est permis si on cite l’artiste', 'Est permis pour les mariages'], 1, 'La représentation d’une œuvre demande l’autorisation de l’auteur ; on utilise de la musique sous licence.'),
  ],
  realisation: [
    q('Par quoi commence la réalisation d’un film ?', ['L’achat du matériel', 'L’intention en une phrase et la structure', 'Le montage', 'L’étalonnage'], 1, 'Ce que le spectateur doit ressentir ou retenir guide tout le reste.'),
    q('Comment organiser un plan de tournage ?', ['Dans l’ordre du scénario', 'Regrouper par lieu, puis par direction de caméra et lumière, puis par disponibilité', 'Au hasard', 'Par ordre alphabétique'], 1, 'On évite les déplacements et les réinstallations de lumière.'),
    q('Pourquoi deux caméras en cérémonie de mariage ?', ['Pour impressionner', 'Une fixe enregistre tout sans interruption, une mobile capte les plans serrés et les réactions', 'Pour doubler le prix', 'Pour le son seulement'], 1, 'Une seule caméra qui bouge laisse des trous dans l’enregistrement.'),
    q('Autour de quoi construire un film de mariage émouvant ?', ['Uniquement la musique', 'Les voix des mariés et des proches (vœux, discours, paroles spontanées)', 'Les effets visuels', 'Les plans de drone'], 1, 'La voix porte l’émotion mieux que la musique seule.'),
    q('Quels paramètres décrivent un style vidéo ?', ['Seulement la marque de caméra', 'Format, cadence, mouvement, profondeur de champ, lumière, étalonnage, montage, son', 'Le prix du film', 'Le nombre de plans'], 1, 'Votre style naît de deux ou trois constantes répétées sur tous vos films.'),
  ],
}
