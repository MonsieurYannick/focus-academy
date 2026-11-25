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
    q('Pourquoi le RAW et le bracketing sont-ils importants en photo aérienne ?', ['Pour réduire la taille des fichiers', 'Les petits capteurs ont une dynamique limitée : ciel et sol contrastés sont durs à garder', 'Pour voler plus loin', 'Pour le son'], 1, 'On protège le ciel et on assemble un HDR naturel si nécessaire.'),
    q('Qu’apporte la vue verticale (top-down) ?', ['La profondeur', 'Des formes graphiques : motifs, contrastes, ombres portées', 'Un horizon droit', 'Un flou d’arrière-plan'], 1, 'Vue de haut, le sol devient un plan graphique.'),
  ],
  missions: [
    q('En mariage, quelle règle de sécurité ne se négocie pas ?', ['Voler au coucher du soleil', 'Ne jamais survoler les invités', 'Toujours voler le plus haut possible', 'Filmer en 4K'], 1, 'Une chute au-dessus d’une foule peut blesser gravement.'),
    q('Pourquoi garder les mêmes points de vue à chaque visite d’un chantier ?', ['Pour gagner du temps', 'Pour pouvoir comparer l’avancement d’une visite à l’autre', 'Parce que le drone l’impose', 'Ce n’est pas utile'], 1, 'Même position, altitude, orientation et heure : des images comparables.'),
    q('Peut-on effacer un pylône gênant sur les photos d’un bien immobilier à vendre ?', ['Oui, toujours', 'Non : l’acheteur le découvrira, l’image doit rester honnête', 'Oui si le client paie plus', 'Oui en vidéo seulement'], 1, 'L’immobilier exige une représentation fidèle du bien.'),
    q('Que doit inclure le prix d’une mission drone ?', ['Uniquement le temps de vol', 'L’usure du matériel et des batteries, l’assurance, les démarches, la préparation et le montage', 'Le prix du carburant seulement', 'Rien de plus qu’une séance photo'], 1, 'Sans ces coûts réels, le pilote travaille à perte ou hors la loi.'),
  ],
}
