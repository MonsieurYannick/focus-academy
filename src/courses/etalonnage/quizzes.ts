import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const ETALONNAGE_QUIZZES: Record<string, QuizQuestion[]> = {
  couleur: [
    q('Quelles sont les trois dimensions d’une couleur ?', ['Rouge, vert, bleu', 'Teinte, saturation, luminance', 'Chaud, froid, neutre', 'Ombres, médiums, hautes lumières'], 1, 'Elles sont réglables séparément : c’est la base du panneau TSL.'),
    q('La balance « Teinte » agit sur l’axe…', ['Bleu ↔ jaune', 'Vert ↔ magenta', 'Noir ↔ blanc', 'Rouge ↔ cyan'], 1, 'La température gère bleu-jaune, la teinte gère vert-magenta (tubes fluo, LED).'),
    q('Pourquoi le teal & orange crée-t-il de la profondeur ?', ['Parce qu’il est très saturé', 'Les peaux orangées s’opposent à des ombres bleutées, leur complémentaire', 'Il augmente la netteté', 'Il élimine les ombres'], 1, 'L’opposition des complémentaires sépare le sujet du décor, à condition de protéger la peau.'),
    q('La signification d’une couleur est…', ['Universelle', 'Dépendante de la culture et du contexte', 'Définie par le logiciel', 'Toujours joyeuse'], 1, 'On demande au client ce que veut dire sa marque ou l’événement.'),
  ],
  scopes: [
    q('Sur la parade RVB d’un mur gris neutre, les trois canaux doivent être…', ['Différents', 'À la même hauteur', 'À 100 %', 'Invisibles'], 1, 'Un écart révèle une dominante : c’est l’outil pour neutraliser.'),
    q('La forme d’onde montre…', ['Les teintes', 'La luminance, colonne par colonne', 'La saturation', 'La netteté'], 1, 'L’axe horizontal suit l’image, l’axe vertical va du noir (0 %) au blanc (100 %).'),
    q('Sur le vectorscope, que représente la distance au centre ?', ['La teinte', 'La saturation', 'L’exposition', 'Le contraste'], 1, 'L’angle est la teinte, la distance au centre est la saturation.'),
    q('La ligne des tons chair (axe I, vers 123°) s’applique…', ['Uniquement aux peaux claires', 'À toutes les carnations, comme un repère', 'Uniquement aux peaux foncées', 'À tous les objets'], 1, 'Les carnations diffèrent surtout par la saturation et la luminance ; nos mesures tombent près de cette ligne, avec un décalage selon la lumière.'),
    q('Un portrait éclairé en violet donne une peau décalée sur le vectorscope. C’est…', ['Une erreur du vectorscope', 'Normal : la lumière colorée déplace vraiment la peau', 'Un problème de saturation', 'Impossible'], 1, 'La ligne est un repère pour une lumière neutre, pas une loi à forcer.'),
  ],
  primaire: [
    q('Dans quel ordre faire la correction primaire ?', ['Roues, contraste, balance', 'Balance, exposition, contraste, roues', 'Contraste, roues, balance', 'Peu importe'], 1, 'Chaque étape s’appuie sur la précédente.'),
    q('Le pivot du contraste est…', ['Le niveau qui ne bouge pas quand on change le contraste', 'La valeur maximale', 'La balance', 'Le point noir'], 0, 'Tout ce qui est au-dessus s’éclaircit, tout ce qui est en dessous s’assombrit.'),
    q('Quelle roue agit sur les ombres ?', ['Gain', 'Gamma', 'Lift', 'Saturation'], 2, 'Lift = ombres, gamma = tons moyens, gain = hautes lumières.'),
    q('Où placer les blancs pour une image lumineuse sans écrêter ?', ['Vers 50 %', 'Vers 90–98 %', 'Exactement 100 %', 'Vers 70 %'], 1, 'On garde du détail tout en étant lumineux.'),
  ],
  secondaire: [
    q('À quoi sert le TSL ?', ['À régler l’exposition globale', 'À modifier une famille de couleur (teinte, saturation, luminance)', 'À appliquer une LUT', 'À supprimer le bruit'], 1, 'Il agit sur une couleur déjà présente, sans toucher au reste.'),
    q('Dans quelle famille se trouvent surtout les carnations ?', ['Le bleu', 'L’orange (avec un peu de rouge et jaune)', 'Le vert', 'Le magenta'], 1, 'On vérifie le vectorscope à chaque déplacement des oranges.'),
    q('Désaturer fortement l’orange d’une peau foncée la rend…', ['Plus lumineuse', 'Grise et cendrée', 'Plus dorée', 'Plus nette'], 1, 'On corrige la cause (balance, teinte) plutôt que de désaturer.'),
    q('Comment doit être le masque d’un visage ?', ['À bord dur, effet fort', 'Progressif, sélection généreuse, effet modéré', 'Invisible : on ne masque jamais', 'Sur toute l’image'], 1, 'La correction doit rester invisible.'),
  ],
  log: [
    q('Pourquoi filmer en Log ?', ['Pour un look cinéma', 'Pour conserver le maximum d’information (plage dynamique)', 'Pour réduire la taille du fichier', 'Pour éviter l’étalonnage'], 1, 'Le Log est une conservation, pas un style ; il demande 10 bits.'),
    q('Quel est le bon ordre ?', ['LUT créative, puis correction', 'Correction, LUT technique, étalonnage, style', 'LUT technique, puis exposition', 'Style, puis LUT technique'], 1, 'On corrige l’image source avant la LUT.'),
    q('Les blancs dépassent 98 % après la LUT. On réduit l’exposition…', ['Dans la LUT', 'Avant la LUT, sur l’image source', 'Après la LUT', 'Avec la saturation'], 1, 'Corriger après la LUT n’enlève pas l’écrêtage.'),
    q('Filmer en Log 8 bits expose surtout à…', ['Un fichier plus lourd', 'Des bandes (posterisation) dans les dégradés', 'Plus de netteté', 'Moins de bruit'], 1, 'Trop peu de niveaux pour étirer un signal comprimé.'),
  ],
  looks: [
    q('Un look se construit sur…', ['Une image non corrigée', 'Une image corrigée, puis vérifiée sur plusieurs', 'Une seule image, jamais les autres', 'Un filtre Instagram'], 1, 'L’intention vient après la correction.'),
    q('Combien de décisions fortes privilégier ?', ['Cinq à la fois', 'Deux, le reste discret', 'Aucune', 'Autant que de roues'], 1, 'Une image cohérente n’a pas cinq idées.'),
    q('Pourquoi ne pas synchroniser température et exposition entre deux plans ?', ['Elles ne se copient pas', 'Deux plans sous des lumières différentes n’ont pas les mêmes besoins', 'Cela change la LUT', 'Ça n’a aucun effet'], 1, 'On synchronise le look, puis on corrige image par image.'),
    q('Une peau est verte et la photo a été prise sous des tubes. Que faire en premier ?', ['Désaturer toute l’image', 'Corriger la teinte vers le magenta, puis la balance', 'Augmenter le contraste', 'Ajouter une LUT'], 1, 'On cherche la cause (dominante verte) avant le symptôme.'),
  ],
}
