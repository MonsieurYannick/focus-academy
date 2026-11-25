import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const SMARTPHONE_QUIZZES: Record<string, QuizQuestion[]> = {
  bases: [
    q('Comment un smartphone compense-t-il son petit capteur ?', ['Avec un flash plus puissant', 'En combinant plusieurs images par logiciel (photographie computationnelle)', 'Avec un objectif plus long', 'Il ne compense pas'], 1, 'HDR, mode nuit et mode portrait reposent sur l’assemblage et l’analyse de plusieurs images.'),
    q('Pourquoi éviter le zoom numérique au-delà du téléobjectif réel ?', ['Il consomme la batterie', 'Il recadre et agrandit l’image : la qualité chute vite', 'Il change la couleur', 'Il n’existe pas'], 1, 'Mieux vaut s’approcher ou utiliser le module adapté.'),
    q('Quel module utiliser en priorité ?', ['L’ultra grand-angle', 'Le module principal, souvent le meilleur capteur', 'Le zoom numérique maximal', 'La caméra frontale'], 1, 'Le module principal a généralement le plus grand capteur et l’objectif le plus lumineux.'),
    q('Quel geste simple améliore immédiatement la netteté et le contraste ?', ['Monter la saturation', 'Nettoyer l’objectif avant la séance', 'Activer le flash', 'Passer en noir et blanc'], 1, 'Les traces de doigts voilent l’image et créent des halos.'),
    q('Pour un produit sur fond blanc à la maison, quelle installation ?', ['Soleil direct, fond plié à angle droit', 'Fenêtre douce, fond blanc courbé, réflecteur côté opposé, même cadrage pour tout le catalogue', 'Flash du téléphone en direct', 'Plafonnier seul'], 1, 'Un fond courbé efface la ligne entre table et mur ; la fenêtre et le réflecteur donnent une lumière douce.'),
    q('Quand utiliser le mode nuit ?', ['Sur une piste de danse', 'Pour des scènes immobiles', 'Pour du sport', 'Jamais'], 1, 'Il assemble plusieurs images : tout ce qui bouge devient flou ou fantôme.'),
    q('Pourquoi le mode nuit ne convient-il pas à des personnes qui bougent ?', ['Il est trop lumineux', 'Il assemble plusieurs images : ce qui bouge devient flou ou fantôme', 'Il désactive l’autofocus', 'Il est en noir et blanc'], 1, 'On le réserve aux scènes immobiles, téléphone posé.'),
    q('Un client veut une réception de mariage au téléphone dans une salle sombre. Que faire ?', ['Accepter sans rien dire', 'Expliquer la limite de l’outil et proposer une autre solution', 'Utiliser le flash direct toute la soirée', 'Monter le zoom numérique'], 1, 'Savoir dire non protège votre réputation.'),
  ],
  retouche: [
    q('Dans quel ordre retoucher au téléphone ?', ['Filtre, puis recadrage', 'Recadrer, balance, exposition, couleurs ciblées, retouche locale, netteté, style', 'Netteté d’abord', 'Peu importe'], 1, 'Corriger avant de styliser, comme sur ordinateur.'),
    q('Pourquoi ajouter peu ou pas de netteté à une photo de téléphone ?', ['Parce que c’est interdit', 'Parce que le téléphone accentue déjà beaucoup l’image', 'Parce que la netteté change la couleur', 'Parce qu’elle floute'], 1, 'Une netteté supplémentaire crée des halos et une peau granuleuse.'),
    q('Comment garder une série de produits cohérente ?', ['Retoucher chaque image différemment', 'Retoucher une image de référence et copier ses réglages sur les autres de la même lumière', 'Appliquer un filtre au hasard', 'Ne pas retoucher'], 1, 'Puis on ajuste image par image l’exposition et la balance.'),
    q('Comment envoyer les fichiers finaux à un client par WhatsApp ?', ['En photo normale', 'En document, ou par lien', 'En vocal', 'En capture d’écran'], 1, 'Envoyées comme photos, les images sont recompressées.'),
  ],
  vendre: [
    q('Quelle offre au smartphone donne des revenus réguliers ?', ['Un mariage complet en salle sombre', 'Un pack de contenus mensuel pour un petit commerce', 'Une affiche géante', 'Une couverture de concert depuis la fosse'], 1, 'L’abonnement fidélise le client et lisse vos revenus.'),
    q('Pourquoi être honnête sur les limites du téléphone ?', ['Pour perdre des clients', 'Pour ne vendre que ce que vous réussirez à coup sûr et garder votre réputation', 'Parce que la loi l’impose', 'Ce n’est pas utile'], 1, 'Une promesse impossible (mariage en salle sombre) se paie en réputation.'),
    q('Comment fixer son prix au téléphone ?', ['Le plus bas du marché', 'Avec la même méthode : temps total, charges, valeur pour le client, positionnement', 'Au hasard', 'Selon le prix du téléphone'], 1, 'Le client paie un résultat qui fait vendre, pas un appareil ; brader enferme dans une image « pas cher ».'),
    q('Quel est votre meilleur argument face à un commerce ?', ['La marque de votre téléphone', 'Un avant / après sur un de ses propres produits', 'Un prix très bas', 'Une longue liste de réglages'], 1, 'Le commerçant voit immédiatement la différence sur ce qu’il vend.'),
    q('Que livre le pack de lancement du projet final ?', ['Une seule photo', 'Dix photos, trois vidéos verticales et une proposition de pack mensuel', 'Un film de mariage', 'Un logo'], 1, 'Un ensemble utile au commerce, livré avec sérieux.'),
  ],
  video: [
    q('Pourquoi verrouiller exposition et mise au point en vidéo au téléphone ?', ['Pour économiser la batterie', 'Pour que l’image ne varie pas quand quelqu’un passe dans le champ', 'Pour activer la 4K', 'Ce n’est pas utile'], 1, 'L’automatisme réagit en permanence et l’image « respire ».'),
    q('Quel est l’achat le plus rentable pour filmer quelqu’un qui parle au téléphone ?', ['Un objectif additionnel', 'Un micro-cravate', 'Un filtre de couleur', 'Une coque épaisse'], 1, 'Le micro du téléphone capte surtout la pièce.'),
    q('Quelle cadence choisir sous un secteur à 50 Hz ?', ['30 i/s', '25 i/s, constante dans le projet', '60 i/s', 'Variable'], 1, 'Elle limite le scintillement des lampes ; on ne mélange pas les cadences.'),
    q('Que faire si le téléphone surchauffe en 4K en plein soleil ?', ['Continuer', 'Le mettre à l’ombre, retirer la coque, prévoir une batterie, passer en 1080p si besoin', 'Le mettre au réfrigérateur', 'Couper le son'], 1, 'La chaleur peut couper l’enregistrement ou baisser l’écran.'),
  ],
}
