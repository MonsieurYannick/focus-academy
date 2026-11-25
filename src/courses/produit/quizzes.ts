import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const PRODUIT_QUIZZES: Record<string, QuizQuestion[]> = {
  ecommerce: [
    q('Qu’attend d’abord un vendeur en ligne de ses photos ?', ['Des effets spectaculaires', 'Des images lisibles, fidèles et homogènes, en plusieurs vues', 'Une seule photo par produit', 'Des couleurs plus vives que le produit'], 1, 'Le client ne peut pas toucher le produit : les photos doivent répondre à ses questions et correspondre à ce qu’il recevra.'),
    q('Pourquoi garder une ombre de contact sous un produit sur fond blanc ?', ['Pour salir le fond', 'Sans aucune ombre, le produit paraît découpé et flottant', 'Parce que les plateformes l’interdisent', 'Pour la netteté'], 1, 'Une ombre douce ancre le produit sur sa surface.'),
    q('Comment produire un catalogue de 100 articles homogène ?', ['Improviser pour chaque produit', 'Tout fixer (appareil, lumière, repères), photographier par familles, retoucher par lot', 'Changer de fond à chaque produit', 'Utiliser le mode automatique'], 1, 'La régularité vient des repères et des réglages fixes.'),
    q('Pourquoi montrer le produit porté ou tenu en main ?', ['Pour remplir la page', 'Pour donner l’échelle et éviter les mauvaises surprises', 'Pour cacher les défauts', 'Ce n’est pas utile'], 1, 'Sans repère d’échelle, le client imagine une taille fausse et retourne le produit.'),
    q('À quoi sert la carte grise en début de série ?', ['À la mise au point', 'À régler une balance des blancs juste pour des couleurs fidèles', 'À mesurer la distance', 'À décorer'], 1, 'On compare ensuite l’écran au produit réel avant de livrer.'),
  ],
  'mise-en-scene': [
    q('Que faut-il définir avant de choisir les accessoires d’une mise en scène ?', ['La marque de l’objectif', 'Qui utilise le produit, où, quand, et ce qu’il lui apporte', 'Le prix des accessoires', 'Rien'], 1, 'Les accessoires, la surface, la lumière et la palette découlent de cette histoire.'),
    q('Un accessoire rouge vif à côté d’un produit beige…', ['Met le produit en valeur', 'Risque de voler le regard au produit', 'N’a aucun effet', 'Rend l’image plus nette'], 1, 'Les accessoires doivent rester plus discrets que le produit.'),
    q('Pour une vue de dessus (flat lay), comment placer l’appareil ?', ['Légèrement penché', 'Parfaitement parallèle à la surface, avec niveau ou grille', 'À hauteur des yeux', 'Peu importe'], 1, 'Le moindre angle se voit sur les lignes et les bords.'),
    q('Pourquoi préparer la lumière avec une assiette doublure ?', ['Pour économiser la nourriture', 'Pour apporter le vrai plat au dernier moment, encore frais et brillant', 'Pour la balance des blancs', 'Parce que le plat est trop chaud'], 1, 'Sous la chaleur et la lumière, un plat se fige en quelques minutes.'),
  ],
  marque: [
    q('Qu’est-ce que le branding photographique ?', ['Mettre le logo sur chaque photo', 'Des décisions visuelles constantes qui rendent la marque reconnaissable sans logo', 'Utiliser un filtre à la mode', 'Photographier le dirigeant uniquement'], 1, 'Lumière, palette, cadrage, étalonnage, attitude et interdits forment une identité.'),
    q('Que livrer pour que les productions futures restent cohérentes ?', ['Rien', 'Une charte photo et un préréglage d’étalonnage (preset ou LUT)', 'Les RAW seulement', 'Un logo'], 1, 'La charte écrit les règles ; le préréglage les applique.'),
    q('Pourquoi poser toutes ses questions avant de chiffrer un brief d’agence ?', ['Pour gagner du temps à la réunion', 'Une déclinaison oubliée peut doubler le travail', 'Parce que l’agence l’exige', 'Ce n’est pas utile'], 1, 'Formats, versions et supports changent profondément la charge de travail.'),
    q('Comment photographier pour une mise en page publicitaire ?', ['Cadrer le plus serré possible', 'Respecter la maquette, laisser des marges et des zones calmes pour le texte, produire plusieurs versions', 'Ignorer la maquette', 'Mettre le produit sous le logo'], 1, 'L’image sera recouverte de texte et déclinée en plusieurs formats.'),
    q('Que doit respecter la retouche publicitaire d’un produit ?', ['Rien', 'Elle embellit la présentation sans tromper sur le produit', 'Elle doit changer la couleur de la marque', 'Elle doit agrandir le produit'], 1, 'Contenance, résultat, ingrédients : l’image ne doit pas mentir.'),
  ],
}
