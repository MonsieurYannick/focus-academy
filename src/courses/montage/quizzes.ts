import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const MONTAGE_QUIZZES: Record<string, QuizQuestion[]> = {
  grammaire: [
    q('Que montre l’effet Koulechov ?', ['Que le son est plus important que l’image', 'Que le sens naît de l’association des plans', 'Que les plans longs ennuient', 'Que les transitions sont indispensables'], 1, 'Le même visage neutre paraît exprimer la faim, la tendresse ou le chagrin selon le plan qui suit.'),
    q('Comment rendre une coupe invisible ?', ['Ajouter une transition en volet', 'Couper dans le mouvement, respecter raccords et axe, couper sur un son', 'Couper deux plans presque identiques', 'Couper au hasard'], 1, 'L’œil suit le geste ou le regard et ne remarque pas la coupe.'),
    q('Quelle est la transition de base des professionnels ?', ['Le volet', 'La coupe franche', 'La rotation', 'Le fondu enchaîné partout'], 1, 'Les autres transitions ont un sens ou un style : on les réserve à ces usages.'),
    q('Le montage alterné sert à…', ['Montrer deux actions simultanées ou en des lieux différents pour créer tension ou comparaison', 'Supprimer le temps inutile', 'Montrer un détail', 'Finir un film'], 0, 'Par exemple la mariée qui se prépare et le marié qui attend.'),
  ],
  organisation: [
    q('Dans quelle page de DaVinci Resolve mixe-t-on le son ?', ['Fusion', 'Fairlight', 'Média', 'Cut'], 1, 'Média, Cut, Montage, Fusion, Étalonnage, Fairlight, Exportation : chaque page a son rôle.'),
    q('Pourquoi générer des proxies ?', ['Pour livrer plus vite', 'Pour monter fluidement sur un PC modeste avec des copies légères remplacées par les originaux à l’export', 'Pour améliorer la qualité', 'Pour changer la cadence'], 1, 'C’est la solution pour l’UHD, le H.265 ou le 10 bits sur une machine modeste.'),
    q('Pourquoi ne pas renommer ou déplacer les fichiers après l’import ?', ['Ce n’est pas autorisé par la loi', 'Le logiciel perd leur trace : médias « hors ligne »', 'Cela change leur couleur', 'Cela supprime le son'], 1, 'On range avant d’importer, avec une structure de dossiers fixe.'),
    q('À quoi sert une timeline de sélection après le dérushage ?', ['À exporter', 'À rassembler tous les bons moments dans l’ordre pour monter à partir d’une matière plus courte', 'À remplacer la musique', 'À rien'], 1, 'On ne remonte pas dix heures de rushes à chaque fois.'),
  ],
  interview: [
    q('Qu’est-ce qu’une coupe L ?', ['On entend le son du plan suivant avant de voir son image', 'L’image change mais le son du plan précédent continue', 'Une coupe en forme de lettre', 'Une coupe sans son'], 1, 'La coupe J est l’inverse : le son du plan suivant arrive avant l’image.'),
    q('Pourquoi monter la « radio edit » d’abord ?', ['Pour la radio', 'Si le récit tient à l’oreille, le film tiendra ; les images viennent ensuite', 'Pour gagner de la place', 'Parce que l’image est moins importante'], 1, 'La parole porte la structure d’un film d’interview.'),
    q('Comment cacher une coupe dans une réponse ?', ['Un fondu au noir', 'Un plan de coupe, un changement de caméra, ou un jump cut assumé', 'Monter le son', 'Ralentir l’image'], 1, 'Le plan de coupe qui illustre la parole est la solution la plus naturelle.'),
    q('Qu’est-il interdit de faire en montant une interview ?', ['Supprimer les hésitations', 'Faire dire à quelqu’un le contraire de ce qu’il a dit', 'Réordonner pour la clarté', 'Garder des respirations'], 1, 'Raccourcir et clarifier, oui ; trahir la parole, jamais.'),
  ],
  rythme: [
    q('Quand choisir la musique d’un film court ?', ['À la fin', 'Avant le montage, car elle donne la structure et la durée', 'Au hasard', 'Après l’export'], 1, 'Changer de musique à la fin oblige souvent à tout remonter.'),
    q('Couper sur chaque temps du début à la fin…', ['Est la règle', 'Devient mécanique et fatigant ; on varie selon les parties de la musique', 'Est interdit', 'Améliore toujours le rythme'], 1, 'On réserve les coupes rapides aux montées et au climax.'),
    q('Comment obtenir un ralenti fluide ?', ['Ralentir un plan tourné à 25 i/s', 'Tourner à haute cadence (50, 100 i/s) et le placer sur une timeline à 25 i/s', 'Ajouter une transition', 'Augmenter le débit'], 1, 'Un ralenti fabriqué à partir de 25 i/s saccade ou crée des artefacts d’interpolation.'),
    q('Comment raccourcir une musique sans que cela s’entende ?', ['Couper au milieu d’une phrase musicale', 'Couper sur une mesure, entre deux passages identiques, avec un fondu très court', 'Couper la fin net', 'Accélérer la musique'], 1, 'On ajuste plutôt le début ou le milieu ; une fin coupée s’entend toujours.'),
  ],
  son: [
    q('Dans quel ordre ranger les pistes audio ?', ['Musique, voix, bruitages', 'Voix, ambiances, bruitages, musique', 'Au hasard', 'Par durée'], 1, 'Un rangement constant fait gagner du temps sur chaque projet.'),
    q('Qu’est-ce que le ducking ?', ['Un effet d’écho', 'La musique baisse quand quelqu’un parle et remonte ensuite', 'Une réduction de bruit', 'Une compression de la voix'], 1, 'On le fait à la main par automation ou avec un compresseur en side-chain.'),
    q('Pourquoi écouter le mixage sur un téléphone ?', ['Parce que c’est plus fort', 'C’est là que le film sera souvent écouté ; une voix claire au casque peut y disparaître', 'Pour tester la batterie', 'Ce n’est pas utile'], 1, 'On vérifie l’intelligibilité sur le haut-parleur le plus courant.'),
    q('Une réduction de bruit poussée à fond…', ['Est toujours meilleure', 'Rend la voix métallique', 'Augmente la sonie', 'Supprime la musique'], 1, 'On la dose avec modération.'),
  ],
  formats: [
    q('Quel codec choisir en cas de doute pour un client ?', ['H.265', 'H.264, le plus universellement lisible', 'ProRes', 'Un codec sans perte'], 1, 'Le H.265 est plus compact mais n’est pas lu par tous les appareils.'),
    q('Quelle différence entre conteneur et codec ?', ['Aucune', 'Le conteneur est le « paquet » (.mp4, .mov), le codec la compression de l’image (H.264, ProRes…)', 'Le codec est le nom du fichier', 'Le conteneur est le son'], 1, 'Un .mov peut contenir du H.264 comme du ProRes.'),
    q('Que vérifier avant de livrer ?', ['Seulement le titre du fichier', 'Le fichier exporté en entier : image, son, sonie, format, lecture sur téléphone et téléviseur', 'Rien, le logiciel est fiable', 'La taille du projet'], 1, 'On regarde le fichier exporté, pas le projet dans le logiciel.'),
    q('Pourquoi ne pas envoyer le film final en vidéo par messagerie ?', ['Parce que c’est interdit', 'La messagerie recompresse la vidéo ; on envoie un lien ou un document', 'Parce que c’est trop rapide', 'Ça ne change rien'], 1, 'Le client recevrait une version dégradée.'),
  ],
  fx: [
    q('Quelle est la première qualité d’un titre ?', ['Son animation spectaculaire', 'Sa lisibilité : police simple, taille, contraste, durée suffisante', 'Sa couleur fluo', 'Sa longueur'], 1, 'Un titre qu’on n’a pas le temps de lire est inutile.'),
    q('Où se joue surtout une incrustation sur fond vert réussie ?', ['Uniquement en postproduction', 'Au tournage : fond uniforme, sujet éloigné et éclairé séparément', 'Dans le choix de la police', 'Dans l’export'], 1, 'Un fond froissé et mal éclairé ne se rattrape pas.'),
    q('À quoi sert le suivi de mouvement (tracking) ?', ['À changer la cadence', 'À faire suivre un objet en mouvement par un flou, un texte ou une correction', 'À synchroniser le son', 'À stabiliser l’audio'], 1, 'Par exemple flouter un visage qui ne doit pas apparaître pendant tout le plan.'),
    q('Pourquoi vérifier la licence d’une police ?', ['Elle peut être payante', 'Une police peut ne pas être autorisée pour un usage commercial', 'Elle change la couleur', 'Ce n’est pas nécessaire'], 1, 'Les polices sont des œuvres protégées avec leurs propres conditions d’usage.'),
  ],
}
