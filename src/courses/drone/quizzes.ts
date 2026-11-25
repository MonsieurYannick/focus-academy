import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const DRONE_QUIZZES: Record<string, QuizQuestion[]> = {
  reglementation: [
    q('Selon les sources consultées, quelle autorité délivre les autorisations de vol de drone en Côte d’Ivoire ?', ['La mairie', 'L’ANAC (Autorité nationale de l’aviation civile)', 'La police uniquement', 'Aucune'], 1, 'Les sources décrivent un régime d’autorisation de l’ANAC ; on vérifie toujours les règles en vigueur directement auprès d’elle.'),
    q('Peut-on survoler les invités d’un mariage pour une belle image ?', ['Oui, s’ils sont d’accord', 'Non : on ne survole jamais une foule', 'Oui, à basse altitude', 'Oui, de nuit'], 1, 'Une chute au-dessus d’une foule peut blesser gravement ; c’est un principe commun aux réglementations.'),
    q('Que doit prévoir le contrat pour les prises de vue aériennes ?', ['Qu’elles sont garanties quoi qu’il arrive', 'Qu’elles dépendent des autorisations et de la météo et peuvent être annulées pour sécurité', 'Rien', 'Un supplément obligatoire'], 1, 'Annuler pour sécurité ne doit pas être un manquement au contrat.'),
    q('Un site étranger dit que les drones sont interdits, des sources ivoiriennes décrivent un régime d’autorisation. Que faire ?', ['Croire le site étranger', 'Vérifier directement auprès de l’ANAC avant d’importer ou de voler', 'Voler sans rien demander', 'Ignorer les deux'], 1, 'Face à des sources contradictoires, on remonte à l’autorité officielle.'),
  ],
  pilotage: [
    q('Que faire d’une batterie de drone gonflée ?', ['La recharger lentement', 'Ne plus l’utiliser', 'La garder pour les vols courts', 'La mettre au soleil'], 1, 'Une batterie lithium gonflée est dangereuse.'),
    q('Pourquoi des filtres ND sur un drone en plein jour ?', ['Pour la couleur', 'Pour garder une vitesse proche de 1/50 s (180°) à 25 i/s sans surexposer', 'Pour voler plus loin', 'Pour la batterie'], 1, 'Sans ND, la vitesse monte et les mouvements paraissent saccadés.'),
    q('Quand faire les mises à jour du drone ?', ['Sur le lieu de tournage', 'La veille', 'Jamais', 'Pendant le vol'], 1, 'Une mise à jour sur place peut faire perdre du temps ou empêcher de voler.'),
    q('Comment utiliser les plans aériens au montage ?', ['Le plus possible', 'Avec parcimonie : ouverture, fin, respirations, étalonnés comme les images au sol', 'Uniquement en accéléré', 'Sans étalonnage'], 1, 'Quelques plans forts valent mieux qu’un long survol.'),
    q('Pourquoi le vent peut-il surprendre au retour ?', ['Il est toujours nul en altitude', 'Il est souvent plus fort en altitude et peut être de face au retour', 'Il n’a aucun effet', 'Il recharge la batterie'], 1, 'On garde une marge de batterie confortable, surtout sur la côte.'),
  ],
}
