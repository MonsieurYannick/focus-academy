import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const RETOUCHE_QUIZZES: Record<string, QuizQuestion[]> = {
  workflow: [
    q('Selon la règle d’or, une retouche premium doit être visible…', ['Dans chaque détail de la peau', 'Dans le rendu général, pas dans les défauts ou les excès', 'Uniquement à 100 % de zoom', 'Grâce à un filtre reconnaissable'], 1, 'Le spectateur doit voir une belle image, jamais la retouche elle-même.'),
    q('Lequel de ces éléments fait partie du « permanent » à respecter ?', ['Un bouton', 'Une trace d’oreiller', 'Un grain de beauté', 'Une poussière'], 2, 'Grains de beauté, cicatrices, taches de rousseur font partie de la personne ; on ne les retire qu’à sa demande.'),
    q('Quelle étape vient en premier ?', ['Le dodge & burn', 'Le développement du RAW', 'Le maquillage digital', 'L’ambiance colorée'], 1, 'Corriger avant de styliser : tout part d’un développement propre.'),
    q('Un client commande une retouche « légère ». Que livre-t-on ?', ['Un dodge & burn micro complet', 'Développement, nettoyage des défauts temporaires, yeux légèrement éclaircis', 'Une fluidification du visage', 'Une séparation de fréquences sur tout le corps'], 1, 'Le niveau se décide avant la séance et fixe le contenu comme le prix.'),
  ],
  raw: [
    q('Où prendre la balance des blancs d’un portrait ?', ['Sur le fond coloré', 'Sur une zone neutre (carte grise, chemise blanche)', 'Sur les lèvres', 'Sur les cheveux'], 1, 'Une référence neutre donne une base juste, qu’on affine ensuite à l’œil sur la peau.'),
    q('La peau paraît trop orange. Quel réglage essayer en premier ?', ['Saturation orange −5 à −10', 'Clarté −50', 'Exposition +1', 'Vibrance +30'], 0, 'Les carnations sont dans les orangés : on corrige leur saturation par couleur plutôt que globalement.'),
    q('Pourquoi éviter une clarté très négative sur un portrait ?', ['Elle assombrit le fond', 'Elle lisse la peau et la rend plastique', 'Elle change la balance des blancs', 'Elle augmente le bruit'], 1, 'La clarté négative efface le micro-contraste : la peau perd sa texture.'),
    q('Sur une peau foncée, baisser fortement la saturation orange rend la peau…', ['Plus lumineuse', 'Grise et cendrée', 'Plus chaude', 'Plus contrastée'], 1, 'On préfère jouer sur la luminance orange pour faire briller la peau sans la ternir.'),
  ],
  nettoyage: [
    q('Quel outil copie la texture d’une source tout en gardant la couleur et la luminosité d’arrivée ?', ['Le tampon', 'Le correcteur (Healing Brush)', 'La gomme', 'Le pinceau mélangeur'], 1, 'C’est pour cela qu’il passe inaperçu sur la peau. Le tampon, lui, copie tout.'),
    q('Où vaut-il mieux utiliser le tampon plutôt que le correcteur ?', ['Au milieu d’une joue', 'Près des contours (lèvres, yeux, cheveux)', 'Sur le front', 'Partout'], 1, 'Près d’un contour, le correcteur mélange les couleurs voisines et bave.'),
    q('Pourquoi nettoyer sur un calque vide ?', ['Pour aller plus vite', 'Pour pouvoir revenir en arrière et doser', 'Parce que c’est obligatoire dans Photopea', 'Pour réduire la taille du fichier'], 1, 'Un calque séparé garde l’original intact et permet de corriger ou d’atténuer.'),
    q('Les reflets de sueur très brillants sur le front se traitent plutôt…', ['Au correcteur localisé', 'Au dodge & burn et en séparation de fréquences — et surtout avec de la poudre à la prise de vue', 'En supprimant tout le reflet', 'Avec un flou gaussien global'], 1, 'Effacer les reflets au correcteur aplatit la peau ; on les réduit en douceur.'),
  ],
  frequences: [
    q('Que contient la basse fréquence ?', ['La texture et les pores', 'Les tons et les couleurs', 'Uniquement les ombres', 'Le bruit'], 1, 'L’image floutée garde les tons et couleurs ; la texture est dans la haute fréquence.'),
    q('Réglages d’« Appliquer une image » pour une image 8 bits ?', ['Addition, Inverser, Échelle 2, Décalage 0', 'Soustraction, Échelle 2, Décalage 128', 'Soustraction, Échelle 1, Décalage 0', 'Produit, Échelle 2, Décalage 128'], 1, 'En 16 bits, on utilise Addition avec Inverser, Échelle 2, Décalage 0.'),
    q('Quel mode de fusion pour le calque haute fréquence ?', ['Normal', 'Incrustation', 'Lumière linéaire', 'Produit'], 2, 'Avec ce mode, basse + haute redonnent exactement l’original.'),
    q('Pourquoi ne jamais flouter la haute fréquence ?', ['Parce qu’elle est en noir et blanc', 'Parce qu’on effacerait la texture : c’est la peau plastique', 'Parce que ça change les couleurs', 'Parce que c’est trop lent'], 1, 'La haute fréquence se corrige au tampon ou au correcteur, jamais au flou.'),
    q('Comment uniformiser les tons d’une joue en basse fréquence ?', ['Flouter tout le visage d’un coup', 'Sélection progressive zone par zone, flou léger ou pinceau à faible opacité', 'Supprimer le calque', 'Augmenter la saturation'], 1, 'Zone par zone, petite dose : on garde le volume du visage.'),
  ],
  'dodge-burn': [
    q('Pourquoi le dodge & burn préserve-t-il la texture ?', ['Il floute très légèrement', 'Il ne change que la luminosité, pas les détails', 'Il utilise la haute fréquence', 'Il recopie la peau voisine'], 1, 'Un défaut est surtout une différence de luminosité : on l’égalise sans toucher aux pores.'),
    q('Quel réglage de pinceau utiliser ?', ['Opacité 100 %, dureté 100 %', 'Flux 1 à 5 %, dureté 0 %, nombreux passages', 'Flux 50 %', 'Mode Dissolution'], 1, 'Un flux très faible permet de construire progressivement la lumière.'),
    q('À quoi sert le groupe d’aide (noir et blanc + courbe contrastée) ?', ['À exporter en noir et blanc', 'À faire ressortir les irrégularités de luminosité à égaliser', 'À éclaircir la peau', 'À corriger la balance des blancs'], 1, 'Sans couleur et avec un fort contraste, les taches et creux sautent aux yeux.'),
    q('Le macro D&B consiste à…', ['Égaliser chaque pore à 200 %', 'Sculpter les volumes du visage à faible zoom, en suivant la lumière existante', 'Changer la forme du nez', 'Éclaircir la carnation'], 1, 'On renforce pommettes, arête du nez, ombre sous la mâchoire, sans inventer une autre lumière.'),
  ],
  details: [
    q('Comment traiter le blanc de l’œil ?', ['Le passer en blanc pur', 'L’éclaircir légèrement en gardant les ombres du globe', 'Le désaturer à 100 %', 'Le recolorer'], 1, 'Le globe est une sphère : il garde des ombres. Blanc pur = regard de poupée.'),
    q('Pour blanchir des dents jaunes, on commence par…', ['Augmenter la luminosité au maximum', 'Désaturer le jaune, puis éclaircir légèrement', 'Peindre en blanc', 'Augmenter le contraste'], 1, 'Retirer d’abord la dominante jaune évite des dents fluorescentes.'),
    q('Lequel est un usage professionnel accepté de la fluidification ?', ['Affiner la taille d’un modèle sans demande', 'Remettre en place un pli de tissu ou une mèche', 'Agrandir les yeux', 'Affiner le nez'], 1, 'Modifier la morphologie sans demande explicite change l’identité de la personne.'),
    q('Pourquoi surveiller les lignes du décor pendant une fluidification ?', ['Elles peuvent se courber et trahir la retouche', 'Elles changent de couleur', 'Elles disparaissent', 'Elles deviennent floues'], 0, 'Un mur ou un carrelage courbé est le signe le plus visible d’une fluidification.'),
  ],
  carnations: [
    q('Harmoniser une carnation, c’est…', ['La rendre plus claire', 'Réduire les écarts excessifs de teinte et de valeur, fidèlement', 'Lui donner une teinte standard', 'Augmenter sa saturation'], 1, 'On réduit les écarts (rougeurs, taches), on ne change jamais la carnation.'),
    q('Dans quel ordre corriger ?', ['Saturation, valeur, teinte', 'Teinte, puis valeur, puis saturation', 'Valeur seulement', 'Peu importe'], 1, 'Trois couches séparées et réversibles, dans cet ordre.'),
    q('À quoi sert un calque gris moyen en mode Couleur ?', ['À éclaircir', 'À supprimer la luminosité pour ne voir que les écarts de teinte', 'À passer l’image en noir et blanc pour l’export', 'À accentuer'], 1, 'Sans la luminosité, les différences de couleur ressortent immédiatement.'),
    q('Des ombres cyan-grises sur une peau foncée se corrigent en…', ['Désaturant toute la peau', 'Corrigeant la teinte des ombres ou la balance plutôt qu’en désaturant', 'Éclaircissant la peau', 'Augmentant le contraste'], 1, 'On corrige la cause (dominante froide) plutôt que de ternir toute la carnation.'),
  ],
  export: [
    q('Quel espace colorimétrique pour une image destinée à Instagram ?', ['Adobe RVB', 'sRVB', 'ProPhoto RVB', 'CMJN'], 1, 'Une image en Adobe RVB paraît terne sur la plupart des écrans et téléphones.'),
    q('Quand faut-il accentuer ?', ['Avant toute retouche', 'À la fin, après redimensionnement, selon la destination', 'Jamais', 'Pendant le développement uniquement'], 1, 'L’accentuation dépend de la taille finale et du support.'),
    q('La méthode passe-haut s’applique…', ['Sur toute l’image, peau comprise', 'Masquée sur yeux, cils, lèvres, cheveux — pas sur la peau', 'Uniquement sur le fond', 'Sur la basse fréquence'], 1, 'Accentuer la peau ferait ressortir chaque défaut retouché.'),
    q('Qu’est-ce qui rend une série cohérente ?', ['Des retouches différentes pour chaque image', 'Même niveau de retouche et même rendu de peau, vérifiés côte à côte', 'Un filtre différent par image', 'Des formats variés'], 1, 'Le client juge une série : elle doit sembler venir de la même séance.'),
  ],
}
