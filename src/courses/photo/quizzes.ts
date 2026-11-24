import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const PHOTO_QUIZZES: Record<string, QuizQuestion[]> = {
  demarrer: [
    q('Une photo est parfaitement nette et bien exposée, mais le visage du sujet est inexpressif. Quel pilier fait défaut ?', ['La lumière', 'L’exposition et la netteté', 'La composition et le message', 'La post-production'], 2, 'Le contenu et le message relèvent de la composition / mise en scène. Sur le terrain, le contenu passe avant la netteté.'),
    q('Que signifie travailler à « vitesse lente » ?', ['Utiliser une vitesse d’obturation lente', 'Faire varier un seul paramètre à la fois en notant tout', 'Photographier sans trépied', 'Retoucher lentement ses images'], 1, 'La vitesse lente est la phase de compréhension : un paramètre à la fois, on documente le mécanisme.'),
    q('Sous un climat chaud et humide, comment éviter la buée en sortant d’une pièce climatisée ?', ['Essuyer la lentille avec un tissu sec', 'Laisser le matériel s’acclimater 20 à 30 minutes dans son sac fermé', 'Changer d’objectif immédiatement', 'Allumer l’appareil pour le réchauffer'], 1, 'Le matériel doit se réchauffer progressivement dans son sac fermé pour que la condensation ne se forme pas sur les lentilles ni dans le boîtier.'),
    q('Quel est le meilleur premier investissement selon le cours ?', ['Un objectif f/1,4', 'Un second boîtier', 'Un trépied solide et des cartes mémoire fiables', 'Un logiciel de retouche payant'], 2, 'Trépied, cartes fiables, sauvegarde, puis une focale fixe et une source de lumière : la base avant les achats « prestigieux ».'),
  ],
  exposition: [
    q('Vous passez de f/5,6 à f/8. Pour garder la même exposition à ISO constant, la vitesse doit…', ['Passer de 1/125 à 1/250', 'Passer de 1/125 à 1/60', 'Rester à 1/125', 'Passer de 1/125 à 1/30'], 1, 'f/8 laisse passer deux fois moins de lumière (−1 IL) ; il faut doubler la durée : 1/125 → 1/60.'),
    q('Pourquoi la mesure réfléchie de l’appareil surexpose-t-elle souvent une peau très foncée sur fond sombre ?', ['Parce que l’appareil mesure mal la couleur', 'Parce qu’elle suppose que la scène est gris moyen et veut l’éclaircir', 'Parce que les peaux foncées réfléchissent plus de lumière', 'Parce que l’ISO est trop bas'], 1, 'La cellule ramène tout vers le gris moyen. Une scène sombre est « éclaircie » à tort. La mesure incidente évite ce piège.'),
    q('Au flash, sous la vitesse de synchro, que change le passage de 1/60 à 1/200 s ?', ['Le sujet éclairé au flash devient plus sombre', 'Rien du tout', 'La lumière ambiante (décor) devient plus sombre', 'Le flash devient plus puissant'], 2, 'L’éclair est plus court que la vitesse : il entre entièrement dans les deux cas. Seule la lumière ambiante, continue, est réduite.'),
    q('Où placer la calotte du posemètre pour une mesure incidente ?', ['Contre la source principale', 'Au niveau du visage, tournée vers l’appareil', 'À côté de l’appareil, tournée vers le sujet', 'Sur le fond'], 1, 'On mesure la lumière qui arrive au sujet, telle que l’appareil la verra : au visage, calotte vers l’objectif.'),
    q('Un pic collé au bord droit de l’histogramme indique…', ['Une image sous-exposée', 'Des hautes lumières brûlées, sans détail', 'Une balance des blancs trop chaude', 'Du bruit dans les ombres'], 1, 'Les pixels sont saturés au blanc : le détail est perdu et ne se récupère pas en retouche.'),
  ],
  lumiere: [
    q('Qu’est-ce qui rend une lumière douce ?', ['Sa faible puissance', 'Sa grande taille apparente vue du sujet', 'Sa couleur chaude', 'Le fait qu’elle soit continue'], 1, 'La douceur dépend de l’angle sous lequel le sujet voit la source : grande et proche = douce.'),
    q('Une octabox de 1,3 m placée à 4 m du sujet donne une lumière…', ['Très douce', 'Plutôt dure, presque comme un réflecteur', 'Identique à la même octabox à 80 cm', 'Plus douce qu’à 80 cm'], 1, 'Vue de loin, elle paraît petite : sa taille apparente chute et la lumière se durcit.'),
    q('Vous reculez une source de 1 m à 2 m. Combien perdez-vous ?', ['1 IL', '2 IL', '0,5 IL', '4 IL'], 1, 'Deux fois plus loin = quatre fois moins de lumière = −2 IL (loi du carré inverse).'),
    q('Pour assombrir le fond sans toucher aux lumières, il faut…', ['Monter l’ISO', 'Éloigner le sujet du fond et rapprocher la source du sujet', 'Utiliser un objectif plus lumineux', 'Ralentir la vitesse au flash'], 1, 'La loi du carré inverse fait chuter la lumière sur le fond lointain.'),
    q('Pourquoi un flash cobra ne suffit-il pas dans une octabox à 2 m pour travailler à f/11 ?', ['Sa couleur est trop froide', 'L’octabox lui fait perdre environ 3 IL et il manque de puissance', 'Il ne se synchronise pas', 'Il est trop rapide'], 1, 'Un grand modificateur absorbe beaucoup de lumière : il faut un flash de plusieurs centaines de joules.'),
  ],
  portrait: [
    q('Une petite ombre en forme de papillon sous le nez caractérise le schéma…', ['Rembrandt', 'Loop', 'Butterfly / Paramount', 'Split'], 2, 'Source face au visage, haute : l’ombre du nez tombe juste dessous, en papillon.'),
    q('Le triangle de lumière sous l’œil côté ombre est la signature du…', ['Rembrandt', 'Clamshell', 'Split', 'Butterfly'], 0, 'Source à ~45° et au-dessus des yeux : l’ombre du nez rejoint celle de la joue et isole un triangle.'),
    q('Un débouchage 2 IL sous la principale donne un ratio de…', ['2:1', '4:1', '8:1', '1:1'], 1, '2 IL = 4 fois moins de lumière : ratio 4:1, rendu sculpté.'),
    q('Pour mesurer un ratio, on mesure…', ['Les deux sources allumées ensemble', 'Chaque source séparément, l’autre éteinte', 'Uniquement la principale', 'Le fond'], 1, 'Mesurées ensemble, les contributions s’additionnent et le ratio devient illisible.'),
    q('Quel schéma utilise deux sources face au sujet, l’une au-dessus, l’autre en dessous ?', ['Split', 'Loop', 'Clamshell', 'Rembrandt'], 2, 'Le clamshell enferme le visage « dans une coquille » de lumière : ombres minimales, idéal en beauté.'),
  ],
  fond: [
    q('Pour qu’un fond blanc devienne blanc pur (high-key), on l’éclaire…', ['Comme le visage', 'Séparément, environ +1 à +1,5 IL au-dessus du visage', 'À +4 IL pour être sûr', 'Uniquement avec la principale'], 1, 'Éclairé comme le visage, il reste gris clair ; trop éclairé, il voile l’image et ronge les contours.'),
    q('Où placer une source de contre-jour ?', ['Devant le sujet, à hauteur des yeux', 'Derrière le sujet, plus haute que la tête', 'Sous le sujet', 'À côté de l’appareil'], 1, 'Derrière (plus de 120° de l’axe) et au-dessus de la tête : elle dessine un liseré sur les cheveux et les épaules.'),
    q('Le fond reste gris alors que vous voulez un low-key. Quelle est la première chose à faire ?', ['Monter l’ISO', 'Éloigner le sujet du fond', 'Ajouter une source sur le fond', 'Ouvrir le diaphragme'], 1, 'La distance fait chuter la lumière sur le fond : c’est le levier principal du low-key.'),
    q('Votre contre-jour rend l’image laiteuse et sans contraste. Pourquoi ?', ['Il est trop faible', 'La source « voit » l’objectif et crée du flare', 'La balance des blancs est fausse', 'L’ISO est trop bas'], 1, 'Masquez la source avec un drapeau noir ou un pare-soleil pour supprimer le flare.'),
  ],
  carnations: [
    q('Quelle mesure donne une exposition juste quelle que soit la carnation ?', ['La mesure matricielle', 'La mesure spot sur la peau', 'La mesure incidente au visage', 'L’exposition automatique'], 2, 'La mesure incidente mesure la lumière reçue, pas la peau : toutes les carnations sont restituées justement.'),
    q('Pourquoi une grande source douce convient-elle bien aux peaux foncées ?', ['Elle est plus puissante', 'Elle crée des reflets larges et doux, une peau lumineuse et satinée', 'Elle éclaircit la peau', 'Elle supprime tous les reflets'], 1, 'Les peaux foncées réfléchissent de façon plus spéculaire ; une grande source donne un éclat doux plutôt que des points brillants.'),
    q('Sur une photo de groupe avec plusieurs carnations, on expose…', ['Pour la peau la plus claire uniquement', 'Pour la peau la plus foncée, en surveillant les hautes lumières des plus claires', 'Au hasard, puis on corrige en retouche', 'Pour le fond'], 1, 'On préserve le détail de la peau la plus foncée, sans brûler les plus claires ; une source large réduit l’écart.'),
    q('Des ombres cyan-grises sur une peau foncée viennent souvent…', ['D’un débouchage trop froid (LED froide, ombre bleutée du ciel)', 'D’un réflecteur doré', 'D’un ISO trop bas', 'D’une ouverture trop grande'], 0, 'Un débouchage froid colore les ombres en bleu-gris : préférez un débouchage neutre ou légèrement chaud.'),
  ],
  naturelle: [
    q('Où placer le sujet pour un portrait classique à la fenêtre ?', ['Au centre de la pièce', 'À 45° de la fenêtre, proche d’elle', 'Dos au mur opposé', 'Collé au plafonnier'], 1, 'Proche de la fenêtre pour la douceur, à 45° pour le modelé.'),
    q('Où placer le réflecteur pour déboucher un portrait à la fenêtre ?', ['À côté du photographe', 'En face de la fenêtre, du côté de l’ombre', 'Derrière la fenêtre', 'Au sol sous la fenêtre'], 1, 'Il renvoie la lumière de la fenêtre dans les ombres du côté opposé.'),
    q('À midi sous les tropiques, la meilleure solution pour un portrait extérieur est…', ['Photographier en plein soleil', 'Chercher l’ombre ouverte ou diffuser le soleil', 'Monter l’ISO', 'Fermer à f/22'], 1, 'Le soleil vertical creuse les orbites : l’ombre ouverte ou un grand diffuseur rendent la lumière douce.'),
    q('Un voilage blanc devant une fenêtre ensoleillée transforme la lumière en…', ['Lumière plus dure', 'Une immense source douce, comme une softbox géante', 'Lumière colorée', 'Contre-jour'], 1, 'Le voilage agrandit la source apparente et diffuse le soleil.'),
  ],
  produit: [
    q('Comment éclairer un flacon de parfum en verre sur fond sombre ?', ['Une softbox de face', 'Deux stripbox derrière, de chaque côté, pour dessiner les bords', 'Le flash intégré', 'Un snoot au-dessus'], 1, 'Le verre se dessine par ses bords : deux liserés lumineux révèlent la silhouette.'),
    q('Une surface métallique polie montre surtout…', ['Sa propre couleur', 'Ce qui l’entoure : on éclaire son environnement', 'Les ombres portées', 'La lumière ambiante uniquement'], 1, 'Le métal est un miroir : on construit des surfaces blanches et noires qu’il reflète.'),
    q('Pourquoi ferme-t-on souvent à f/11–f/16 en packshot ?', ['Pour réduire le bruit', 'Pour que le produit soit net de l’avant à l’arrière, la profondeur de champ étant minuscule de près', 'Pour éviter la synchro', 'Pour adoucir la lumière'], 1, 'De près, la zone nette fait quelques millimètres à grande ouverture ; il faut fermer et compenser par la puissance.'),
    q('En photo culinaire, la principale est souvent placée…', ['Derrière le plat (contre-jour) pour faire briller sauces et textures', 'Exactement au-dessus de l’appareil', 'Sous la table', 'Le plus loin possible'], 0, 'Le contre-jour révèle brillance, vapeur et transparence ; un réflecteur devant débouche.'),
  ],
  optique: [
    q('Qu’est-ce qui détermine la perspective (forme du visage) ?', ['La focale seule', 'La distance appareil-sujet', 'L’ouverture', 'La taille du capteur'], 1, 'La perspective ne dépend que de la distance ; la focale ne fait que cadrer.'),
    q('Laquelle de ces actions RÉDUIT la profondeur de champ ?', ['Fermer à f/11', 'Reculer', 'Passer d’un 35 mm à un 85 mm à distance égale', 'Passer d’un plein format à un Micro 4/3 à cadrage égal'], 2, 'Une focale plus longue à distance égale réduit la zone nette ; les autres actions l’augmentent.'),
    q('En portrait serré à f/1,4, où faire la mise au point ?', ['Sur le bout du nez', 'Sur l’œil le plus proche', 'Sur l’oreille', 'Sur le fond'], 1, 'La zone nette fait quelques centimètres : l’œil le plus proche doit être parfaitement net.'),
    q('Pourquoi un 85 mm f/1,4 ne convient-il pas à un packshot de flacon à 40 cm ?', ['Il est trop lumineux', 'Sa distance minimale de mise au point est d’environ 85 cm', 'Il déforme les objets', 'Il est trop lourd'], 1, 'En dessous de sa distance minimale, il ne fait plus le point : il faut un objectif macro.'),
  ],
  video: [
    q('Selon la règle des 180°, à 25 i/s la vitesse doit être…', ['1/25', '1/50', '1/100', '1/500'], 1, 'Vitesse = 1/(2 × cadence) = 1/50 : flou de mouvement naturel.'),
    q('En extérieur, pour garder f/2,8 et 1/50 s sans surexposer, on utilise…', ['Un ISO plus élevé', 'Un filtre ND', 'Une vitesse plus rapide', 'Un flash'], 1, 'Le ND retire de la lumière sans toucher au flou de mouvement ni à la profondeur de champ.'),
    q('Pourquoi un flash est-il inutile en vidéo ?', ['Il est trop puissant', 'Il n’éclaire qu’un instant, la caméra enregistre une lumière continue', 'Il est trop froid', 'Il fait du bruit'], 1, 'Un éclair de 1/10 000 s n’éclaire qu’une image au mieux : il faut des sources continues.'),
    q('Sous un secteur électrique à 50 Hz, quelle cadence limite le scintillement des lumières du décor ?', ['30 i/s à 1/60', '25 i/s à 1/50', '24 i/s à 1/48', '60 i/s à 1/120'], 1, 'Une vitesse multiple de la période du secteur (1/50, 1/100) évite le clignotement.'),
  ],
}
