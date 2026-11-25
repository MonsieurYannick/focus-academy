import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const RESEAUX_QUIZZES: Record<string, QuizQuestion[]> = {
  format: [
    q('Quel format pour une vidéo verticale de réseau social ?', ['16:9, 1920 × 1080', '9:16, 1080 × 1920', '4:3, 1440 × 1080', '1:1, 1080 × 1080'], 1, 'C’est le format commun aux Reels, à TikTok et aux Shorts.'),
    q('Où placer le texte important dans une vidéo verticale ?', ['Tout en bas', 'Dans la zone centrale, loin du bas, du bord droit et du haut', 'Sur le bord droit', 'Peu importe'], 1, 'L’interface des applications recouvre le bas, la droite et une bande en haut.'),
    q('Comment cadrer une vidéo verticale ?', ['Comme une vidéo horizontale large', 'Un sujet par plan, plans plus serrés, profondeur, mouvements verticaux', 'Toujours en plan d’ensemble', 'Avec trois personnes côte à côte'], 1, 'La largeur est étroite : on pense en hauteur et en profondeur.'),
    q('Pourquoi verrouiller exposition et mise au point au téléphone ?', ['Pour économiser la batterie', 'Pour éviter que l’image « respire » quand le sujet bouge', 'Pour activer le RAW', 'Ce n’est pas utile'], 1, 'L’automatisme change d’avis en permanence et l’image varie pendant le plan.'),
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
}
