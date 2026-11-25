import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const RESEAUX_QUIZZES: Record<string, QuizQuestion[]> = {
  format: [
    q('Quel format pour une vidéo verticale de réseau social ?', ['16:9, 1920 × 1080', '9:16, 1080 × 1920', '4:3, 1440 × 1080', '1:1, 1080 × 1080'], 1, 'C’est le format commun aux Reels, à TikTok et aux Shorts.'),
    q('Où placer le texte important dans une vidéo verticale ?', ['Tout en bas', 'Dans la zone centrale, loin du bas, du bord droit et du haut', 'Sur le bord droit', 'Peu importe'], 1, 'L’interface des applications recouvre le bas, la droite et une bande en haut.'),
    q('Comment cadrer une vidéo verticale ?', ['Comme une vidéo horizontale large', 'Un sujet par plan, plans plus serrés, profondeur, mouvements verticaux', 'Toujours en plan d’ensemble', 'Avec trois personnes côte à côte'], 1, 'La largeur est étroite : on pense en hauteur et en profondeur.'),
    q('Pourquoi verrouiller exposition et mise au point au téléphone ?', ['Pour économiser la batterie', 'Pour éviter que l’image « respire » quand le sujet bouge', 'Pour activer le RAW', 'Ce n’est pas utile'], 1, 'L’automatisme change d’avis en permanence et l’image varie pendant le plan.'),
    q('Où regarder pour un face caméra au téléphone ?', ['L’écran', 'La petite lentille de l’objectif', 'Le micro', 'Le bas de l’image'], 1, 'Regarder l’écran donne l’impression de fuir le regard du spectateur.'),
    q('Comment parler naturellement à un objectif ?', ['Réciter un texte mot à mot', 'Imaginer une personne précise derrière et parler par idées', 'Parler très doucement', 'Ne jamais sourire'], 1, 'Le ton devient naturel ; on prépare les idées, pas un texte récité.'),
    q('Pourquoi tourner un face caméra par prises courtes ?', ['Pour remplir la carte', 'Pour refaire facilement une phrase ratée et couper au montage', 'Parce que les plateformes l’imposent', 'Pour le son'], 1, 'Les coupes (jump cuts) sont acceptées sur les réseaux.'),
  ],
  accroche: [
    q('Que contiennent les deux ou trois premières secondes d’une vidéo courte efficace ?', ['Un logo et une présentation', 'Une accroche : promesse, question, résultat, image forte', 'Un écran noir', 'Les remerciements'], 1, 'Une vidéo quittée tôt est moins montrée par les plateformes.'),
    q('Quelle est la structure d’une vidéo courte ?', ['Introduction, logo, fin', 'Accroche, développement rythmé, récompense, appel à l’action', 'Musique seule', 'Une seule prise sans coupe'], 1, 'Chaque partie a un rôle ; l’appel à l’action transforme l’intérêt en contact.'),
    q('Pourquoi tenir la promesse de l’accroche ?', ['Pour respecter la loi', 'Une accroche trompeuse fait fuir le public et abîme votre crédibilité', 'Pour la musique', 'Ce n’est pas important'], 1, 'La confiance se construit vidéo après vidéo.'),
    q('À quoi sert un mini-script avant de filmer 15 secondes ?', ['À rien', 'À structurer l’accroche, le développement, la récompense et l’appel à l’action, et gagner du temps', 'À choisir la musique uniquement', 'À remplacer le montage'], 1, 'Deux minutes d’écriture font gagner beaucoup de temps au tournage et au montage.'),
  ],
  son: [
    q('Pourquoi ajouter des sous-titres ?', ['Pour décorer', 'Beaucoup regardent sans le son ; les sous-titres aident aussi l’accessibilité et la compréhension', 'Parce que la loi l’impose', 'Pour remplacer la voix'], 1, 'Une vidéo doit fonctionner avec et sans son.'),
    q('Que faire des sous-titres automatiques ?', ['Les publier tels quels', 'Les relire et corriger entièrement', 'Les supprimer', 'Les traduire automatiquement sans relire'], 1, 'Noms propres, expressions locales et termes techniques produisent des erreurs.'),
    q('Où placer la musique quand quelqu’un parle ?', ['Plus fort que la voix', 'Nettement sous la voix', 'Coupée totalement toujours', 'Au même niveau'], 1, 'La parole doit rester intelligible sur un petit haut-parleur.'),
    q('Une musique populaire de la bibliothèque d’une plateforme peut-elle servir dans une publicité ?', ['Toujours', 'Pas forcément : les comptes professionnels et les publicités ont des règles plus strictes à vérifier', 'Jamais aucune musique', 'Oui si on cite l’artiste'], 1, 'Lisez les conditions de chaque plateforme selon votre type de compte et l’usage.'),
  ],
  strategie: [
    q('Par quoi commencer le montage d’une vidéo courte ?', ['Les transitions', 'Trier, puis poser la voix ou la musique qui donne le rythme', 'Les sous-titres', 'L’export'], 1, 'Le rythme vient du son ; les images se placent ensuite.'),
    q('Quelle statistique regarder en priorité ?', ['Le nombre de couleurs', 'La durée moyenne de visionnage et la courbe de rétention', 'La taille du fichier', 'L’heure du montage'], 1, 'Elle montre où le public décroche.'),
    q('Comment tenir un rythme de publication régulier ?', ['Filmer chaque vidéo le jour de la publication', 'Planifier un calendrier tenable et tourner plusieurs vidéos en une séance', 'Publier dix fois puis s’arrêter', 'Copier d’autres comptes'], 1, 'Le tournage en série évite l’épuisement.'),
    q('Que préciser dans un contrat de pack vidéo mensuel ?', ['Rien', 'Le nombre de vidéos, les délais, les modifications incluses et les droits', 'Le modèle du téléphone', 'Uniquement le prix'], 1, 'Les révisions illimitées et les droits flous font perdre de l’argent.'),
  ],
  marques: [
    q('Qu’est-ce que l’UGC ?', ['Un format de fichier', 'Un contenu tourné de façon naturelle, comme par un utilisateur, pour une marque', 'Un type de micro', 'Une plateforme'], 1, 'La marque l’utilise souvent en publicité : les droits doivent être écrits.'),
    q('Pourquoi livrer plusieurs accroches pour une même vidéo publicitaire ?', ['Pour décorer', 'La marque les teste et garde celle qui retient le mieux', 'Parce que la loi l’impose', 'Pour allonger la vidéo'], 1, 'Même corps, même fin, débuts différents.'),
    q('Une personne accepte d’apparaître sur le compte d’une marque. Peut-on utiliser la vidéo en publicité pendant deux ans ?', ['Oui, automatiquement', 'Seulement si l’autorisation écrite prévoit cet usage et cette durée', 'Oui si on floute la musique', 'Toujours'], 1, 'L’usage publicitaire, la durée et la contrepartie se précisent par écrit.'),
    q('Que faire quand vous publiez sur votre compte un contenu payé par une marque ?', ['Ne rien dire', 'Signaler clairement le partenariat, selon les règles de la plateforme', 'Supprimer les commentaires', 'Le publier la nuit'], 1, 'C’est une règle d’honnêteté envers votre public et une exigence courante des plateformes.'),
    q('Comment chiffrer une production vidéo pour une marque ?', ['Un prix unique au hasard', 'Production, licence (usage, durée, territoire) et options séparées', 'Le prix du téléphone', 'Gratuitement pour la visibilité'], 1, 'L’usage publicitaire a plus de valeur et se chiffre à part.'),
  ],
}
