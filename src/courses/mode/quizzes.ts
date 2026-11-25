import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const MODE_QUIZZES: Record<string, QuizQuestion[]> = {
  direction: [
    q('Pourquoi éviter le silence derrière l’appareil ?', ['Il fait du bruit', 'Le modèle croit que rien ne va et se fige', 'Il gêne l’autofocus', 'Ce n’est pas un problème'], 1, 'Commentez, encouragez et donnez une direction régulièrement.'),
    q('Comment éviter la confusion « tourne à gauche » ?', ['Crier plus fort', 'Utiliser des repères (vers la fenêtre) ou montrer la pose en miroir', 'Ne jamais donner de direction', 'Toucher le modèle sans demander'], 1, 'La gauche du photographe est la droite du modèle : les repères et la démonstration évitent l’erreur.'),
    q('Quelle consigne donne une expression plus vraie ?', ['« Souris »', '« Imagine que tu viens d’apprendre une excellente nouvelle »', '« Ne bouge plus »', '« Plus fort »'], 1, 'Les images mentales produisent des émotions réelles ; les ordres produisent des expressions figées.'),
    q('Pourquoi laisser un espace entre les bras et le corps ?', ['Pour la ventilation', 'Un bras collé au corps s’élargit et élargit la silhouette', 'Pour la lumière seulement', 'Aucune raison'], 1, 'L’espace affine la silhouette et dessine la taille.'),
    q('Pourquoi le corps de trois quarts paraît-il plus élancé ?', ['Il est plus près', 'Tourner les épaules ou les hanches réduit la largeur visible', 'L’objectif zoome', 'Ce n’est pas le cas'], 1, 'C’est la base de presque toutes les poses debout.'),
    q('Avant d’arranger un vêtement sur un modèle, que faire ?', ['Le faire directement', 'Demander la permission, ou laisser la styliste intervenir', 'Rien', 'Demander au créateur'], 1, 'Jamais de contact sans permission : le respect du modèle est absolu.'),
  ],
  collection: [
    q('Quelle commande montre chaque article pour la vente, sur fond neutre et lumière constante ?', ['La campagne', 'Le catalogue / e-commerce', 'L’éditorial', 'Le défilé'], 1, 'Le lookbook présente l’esprit de la collection ; la campagne crée le désir autour de la marque.'),
    q('Quel est le critère numéro un d’un lookbook ?', ['Le nombre d’images', 'La cohérence : même lumière, cadrage, fond, étalonnage', 'La variété des lumières', 'La saturation'], 1, 'Toutes les images doivent sembler appartenir à la même collection.'),
    q('Pourquoi photographier une charte de couleurs ou une carte grise au début ?', ['Pour décorer', 'Pour garantir des couleurs fidèles au tissu réel', 'Pour la mise au point', 'Pour la balance du flash uniquement'], 1, 'Une couleur fausse provoque des retours de clients.'),
    q('Quel risque avec un wax très saturé ?', ['Aucun', 'Un canal peut saturer et faire perdre le détail des motifs', 'Il devient gris', 'Il crée du moiré à coup sûr'], 1, 'Exposez prudemment et surveillez l’histogramme RVB.'),
    q('Deux jeunes professionnels échangent leur travail contre des images. Que faut-il ?', ['Rien, c’est entre amis', 'Un accord écrit sur l’usage des images par chacun, et les crédits', 'Un contrat de travail', 'L’accord du BURIDA'], 1, 'L’échange d’images est un contrat comme un autre : il évite les conflits d’usage.'),
    q('Où se placer pour photographier un défilé ?', ['N’importe où au dernier moment', 'En bout de podium, arrivé tôt, avec un téléobjectif', 'Dans les coulisses uniquement', 'Derrière le public'], 1, 'C’est la position classique pour les plans en pied de face, et les places partent vite.'),
    q('Pourquoi fixer la balance des blancs pendant un défilé ?', ['Pour aller plus vite à l’export', 'Pour que tous les looks aient la même couleur et accélérer la livraison', 'Parce que l’automatique est interdit', 'Pour le flash'], 1, 'La lumière du podium est souvent constante ; une balance fixe donne une série homogène.'),
    q('Que ne photographie-t-on jamais en coulisses ?', ['Le maquillage', 'Les mannequins en train de se changer', 'Le créateur', 'Les accessoires'], 1, 'Les coulisses sont un espace de travail et d’intimité : discrétion absolue.'),
  ],
  editorial: [
    q('Par quoi commence une série éditoriale ?', ['Le choix de l’objectif', 'Un concept en une phrase', 'La retouche', 'La location du studio'], 1, 'Concept, puis moodboard, palette, lumière, lieu et liste d’images.'),
    q('Comment faire « sortir » un modèle d’un ciel lumineux en extérieur ?', ['Surexposer le ciel', 'Sous-exposer le ciel d’1 à 2 IL et éclairer le modèle au flash', 'Monter l’ISO', 'Fermer à f/22 sans flash'], 1, 'Le ciel devient dense et le modèle se détache ; il faut assez de puissance et respecter la synchro.'),
    q('Qu’est-ce qu’une lumière motivée ?', ['Une lumière très forte', 'Une lumière qui semble venir d’une source réelle de la scène', 'Une lumière colorée', 'Une lumière de flash direct'], 1, 'Même si un flash l’imite, elle paraît venir d’une fenêtre, d’une lampe ou d’un néon visible.'),
    q('À quoi sert un moodboard ?', ['À copier des images', 'À aligner toute l’équipe sur une ambiance', 'À remplacer le concept', 'À choisir le prix'], 1, 'Il montre ambiance, couleurs, poses et lieux ; il ne se copie pas.'),
    q('Que doivent accomplir les images d’un projet avec un créateur ?', ['Seulement montrer votre style', 'Vendre ses vêtements et montrer votre regard', 'Remplacer son défilé', 'Être uniquement en noir et blanc'], 1, 'Un bon projet rend service au créateur et construit votre portfolio.'),
  ],
  preparation: [
    q('Pourquoi faire des essayages avant la séance ?', ['Pour remplir le planning', 'Une tenue qui ne va pas au modèle se découvre sinon trop tard, le jour J', 'Parce que le créateur l’exige toujours', 'Ce n’est pas utile'], 1, 'Les essayages évitent de perdre une tenue ou une heure de séance.'),
    q('À quoi servent pinces et épingles placées derrière le modèle ?', ['À décorer', 'À ajuster un échantillon trop grand, hors champ', 'À tenir le fond', 'À accrocher le micro'], 1, 'Les échantillons de créateurs n’existent souvent qu’en une taille : on ajuste discrètement.'),
    q('Un fond de teint trop clair sur une peau foncée donne au flash…', ['Une peau lumineuse', 'Un visage gris', 'Une peau plus chaude', 'Aucun effet'], 1, 'Le maquillage doit être à la bonne nuance ; un brief commun avec le maquilleur évite ce problème.'),
    q('Deux motifs forts côte à côte (tenue et fond)…', ['Fonctionnent toujours', 'Se battent souvent, sauf intention graphique assumée', 'Sont interdits', 'Améliorent la netteté'], 1, 'Le wax et les motifs forts se marient bien avec des fonds unis ; un mélange de motifs doit être un choix.'),
    q('Que vérifier après chaque tenue, à 100 % ?', ['Seulement l’exposition', 'Plis, étiquettes, fils, épingles visibles, maquillage et coiffure', 'Le nombre d’images', 'La batterie'], 1, 'Un fil qui dépasse coûte des minutes de retouche sur chaque image.'),
  ],
  lumiere: [
    q('Pourquoi une source verticale (stripbox haute) pour un plan en pied ?', ['Pour faire briller les cheveux', 'Pour éclairer la silhouette de la tête aux pieds sans chute de lumière', 'Pour le contre-jour', 'Pour économiser l’énergie'], 1, 'Une petite source proche brûle la tête et laisse les pieds dans l’ombre.'),
    q('Quelle source fait scintiller des paillettes ?', ['Une très grande source douce', 'Une petite source plutôt dure', 'Aucune source', 'Le flash intégré seulement'], 1, 'Une grande source douce éteint le scintillement ; une petite source dure le fait ressortir.'),
    q('Quel schéma est classique en photo beauté pour une peau lumineuse et des ombres minimales ?', ['Split', 'Clamshell', 'Contre-jour seul', 'Lumière rasante'], 1, 'Principale haute face au visage et débouchage bas : peau lumineuse, double reflet dans les yeux.'),
    q('Pourquoi fermer à f/8–f/11 en gros plan beauté ?', ['Pour réduire le bruit', 'Parce qu’à très courte distance la zone nette est minuscule', 'Pour la balance des blancs', 'Pour le flash'], 1, 'On vérifie à 100 % que les yeux et les lèvres sont nets.'),
    q('Comment montrer une coiffure tressée ?', ['Seulement de face', 'Sous tous les angles : profil, dos, trois quarts, dessus, avec une lumière qui révèle le volume', 'En gros plan sur le visage', 'Au flash direct'], 1, 'La coiffure est un savoir-faire à part entière : on la montre en entier.'),
  ],
}
