import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const EVENEMENTIEL_QUIZZES: Record<string, QuizQuestion[]> = {
  mariage: [
    q('Avant un mariage coutumier, quelle est la première chose à faire ?', ['Supposer que toutes les dots se déroulent pareil', 'Demander à la famille le déroulé dans leur tradition et ce qu’on ne photographie pas', 'Préparer des poses pour les aînés', 'Arriver à la réception'], 1, 'Les rites varient beaucoup selon les peuples et les familles : on ne suppose jamais le déroulé.'),
    q('Pourquoi demander un référent dans chaque famille ?', ['Pour porter le matériel', 'Pour désigner et appeler les personnes des groupes le jour J', 'Pour payer le solde', 'Pour faire les photos à votre place'], 1, 'Le référent connaît tout le monde : les photos de groupe deviennent rapides et complètes.'),
    q('Pourquoi un boîtier à double fente carte en écriture simultanée ?', ['Pour stocker plus de vidéos', 'Pour qu’une carte corrompue ne fasse pas perdre la journée', 'Pour aller plus vite', 'Pour séparer RAW et JPEG uniquement'], 1, 'Au mariage, aucun élément ne doit être un point unique de panne.'),
    q('À quel moment faire le repérage d’une salle ?', ['N’importe quand', 'Idéalement à l’heure où se tiendra la cérémonie', 'Le jour J seulement', 'Jamais'], 1, 'La lumière change avec l’heure ; le repérage révèle aussi le plafond (rebond possible ou non) et les places.'),
    q('Que doit prévoir le contrat pour une réception qui se prolonge ?', ['Rien, on reste gratuitement', 'Les heures supplémentaires et leur prix', 'Le départ automatique à minuit sans prévenir', 'Une pénalité pour les mariés'], 1, 'Les programmes réels débordent souvent : l’écrire évite le conflit.'),
  ],
  lumiere: [
    q('En salle, au flash, que règle la vitesse d’obturation ?', ['La puissance de l’éclair', 'L’ambiance (la lumière des lampes et du décor)', 'La netteté des visages', 'La couleur du flash'], 1, 'Sous la synchro, l’éclair entre toujours entièrement ; la vitesse dose la lumière continue de la salle.'),
    q('Pourquoi éviter de faire rebondir le flash sur un mur vert ?', ['Il absorbe tout', 'La lumière prend la couleur du mur et colore les peaux', 'Il crée des yeux rouges', 'Il n’y a pas de raison'], 1, 'Une surface colorée renvoie sa couleur : on rebondit sur une surface claire et neutre.'),
    q('À quoi sert une gélatine orange (CTO) sur le flash en salle ?', ['À adoucir la lumière', 'À accorder la couleur du flash à celle des lampes chaudes', 'À augmenter la puissance', 'À éviter les yeux rouges'], 1, 'Flash et ampoules ont alors la même couleur ; une balance tungstène les rend tous deux neutres.'),
    q('Robe blanche et peau foncée en plein soleil : quelle priorité ?', ['Exposer pour le fond', 'Exposer pour les visages en protégeant les hautes lumières de la robe, avec un débouchage si possible', 'Surexposer franchement', 'Passer en noir et blanc'], 1, 'Des blancs brûlés ne se récupèrent pas ; un débouchage réduit l’écart entre visage et robe.'),
    q('Qu’est-ce que traîner l’obturateur ?', ['Utiliser une vitesse lente avec le flash pour garder l’ambiance du lieu', 'Retarder le déclenchement', 'Mettre l’appareil sur trépied', 'Couper le flash'], 0, 'Le flash fige les visages ; la vitesse lente laisse entrer la lumière de la salle.'),
  ],
  'jour-j': [
    q('Quand changer de position pendant une cérémonie ?', ['Pendant l’échange des alliances', 'Pendant les moments calmes, jamais pendant un moment clé', 'Toutes les deux minutes', 'Jamais'], 1, 'On se place avant les moments clés et on bouge pendant les lectures ou discours longs.'),
    q('Quelles images manquent souvent aux débutants pendant les cérémonies ?', ['Les mariés', 'Les réactions des proches (parents, témoins)', 'Le lieu', 'L’officier'], 1, 'Les grandes images de cérémonie sont souvent des réactions : regardez qui écoute.'),
    q('Quelle consigne produit les expressions les plus naturelles en séance couple ?', ['« Souriez ! »', 'Une action : marcher en se racontant un souvenir', '« Ne bougez plus »', '« Regardez l’objectif sans cligner »'], 1, 'Des actions occupent l’esprit et provoquent de vraies émotions ; un ordre de sourire crispe.'),
    q('Dans quel ordre faire les photos de groupe ?', ['Du plus petit au plus grand groupe', 'Du plus grand au plus petit, en retirant progressivement des personnes', 'Au hasard', 'Par ordre alphabétique'], 1, 'Tout le monde est déjà réuni au début ; on libère les personnes au fur et à mesure.'),
    q('Quelle ouverture pour un groupe sur trois rangs ?', ['f/1,4', 'Plutôt f/5,6 à f/8, voire plus fermé si les rangs sont profonds', 'f/2', 'Peu importe'], 1, 'À grande ouverture, un seul rang est net.'),
  ],
  evenements: [
    q('Quelle est la règle courante dans la fosse d’un concert ?', ['Tout le concert au flash', 'Les trois premières chansons, sans flash, sauf autre consigne', 'Une chanson avec flash', 'Aucune règle'], 1, 'Cette convention est très répandue, mais on demande toujours les règles du jour à l’organisateur.'),
    q('Pourquoi la mesure matricielle se trompe-t-elle souvent en concert ?', ['Elle ne marche pas la nuit', 'Le fond noir de la scène la pousse à surexposer le visage éclairé', 'Elle mesure le son', 'Elle est trop lente'], 1, 'On mesure en spot sur le visage ou on règle en manuel en surveillant l’histogramme.'),
    q('Qu’attend surtout un client d’entreprise ?', ['Des images artistiques sans rapport avec l’événement', 'De la fiabilité : brief respecté, personnalités photographiées, délais tenus, discrétion', 'Des milliers d’images non triées', 'Des retouches beauté poussées sur tout le monde'], 1, 'Il achète un prestataire sûr, qui sert sa communication.'),
    q('Comment éviter les photos d’orateurs ratées ?', ['Une seule photo au hasard', 'Téléobjectif, angle dégagé et rafale courte au moment d’un geste ou d’une expression', 'Flash direct de face', 'Photographier uniquement de dos'], 1, 'Beaucoup d’images sont gâchées par une bouche déformée ou des yeux mi-clos.'),
    q('Qu’emporter obligatoirement à un concert, pour vous ?', ['Un flash de studio', 'Des bouchons d’oreilles', 'Un trépied', 'Un réflecteur'], 1, 'Les niveaux sonores près des enceintes peuvent abîmer l’audition.'),
  ],
  livraison: [
    q('Que faire le soir même d’un mariage ?', ['Formater les cartes', 'Copier les cartes sur deux supports et vérifier les copies', 'Tout retoucher', 'Rien, on verra demain'], 1, 'Une panne ou un vol pendant la nuit ne doit pas faire perdre le mariage.'),
    q('Comment trier efficacement des milliers d’images ?', ['Une seule passe très lente', 'Une passe rapide pour éliminer les ratés, puis une passe pour garder la meilleure de chaque moment', 'Livrer tout', 'Garder une image sur deux'], 1, 'Le tri en deux passes est rapide et garantit que toute l’histoire est présente.'),
    q('Pourquoi envoyer un aperçu rapide après le mariage ?', ['Pour remplacer la livraison', 'La famille patiente, les mariés partagent et votre nom circule pendant que l’émotion est là', 'Parce que le contrat l’interdit', 'Pour tester l’ordinateur'], 1, 'Une petite sélection rapide crée une excellente expérience client.'),
    q('Comment garder une série cohérente au développement ?', ['Régler chaque image au hasard', 'Développer une image de référence par lumière, puis synchroniser les réglages', 'Appliquer le même filtre fort partout', 'Changer de style à chaque scène'], 1, 'Chaque lumière a ses besoins ; la synchronisation par lumière garde le style constant.'),
  ],
}
