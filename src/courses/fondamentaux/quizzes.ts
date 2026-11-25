import type { QuizQuestion } from '../types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

export const FONDAMENTAUX_QUIZZES: Record<string, QuizQuestion[]> = {
  composition: [
    q('Qu’est-ce qui attire presque toujours le regard en premier dans une image ?', ['Le ciel', 'Les visages et les yeux', 'Les coins du cadre', 'Les zones floues'], 1, 'Même petit, un visage capte l’attention ; viennent ensuite le contraste, la netteté, la saturation, l’isolement et le texte.'),
    q('Une fenêtre brûlée et nette au bord du cadre…', ['Aide le sujet', 'Risque de voler le regard au sujet', 'N’a aucun effet', 'Rend l’image plus douce'], 1, 'La zone la plus claire et la plus nette attire l’œil : vérifiez que c’est votre sujet.'),
    q('À quoi sert le test du clignement ?', ['À vérifier la netteté', 'À voir les masses claires et sombres et vérifier que la plus forte est le sujet', 'À régler la balance des blancs', 'À compter les personnes'], 1, 'En plissant les yeux, les détails disparaissent et il ne reste que la hiérarchie des masses.'),
    q('Pourquoi un sujet placé sur un point fort des tiers paraît-il plus dynamique ?', ['Parce qu’il est plus net', 'L’espace laissé d’un côté crée une direction et fait circuler l’œil', 'Parce que l’appareil le préfère', 'Ce n’est pas le cas'], 1, 'Un sujet centré immobilise le regard ; décentré, il crée une respiration et un mouvement.'),
    q('Un personnage regarde vers la droite. Où le placer en général ?', ['Contre le bord droit', 'À gauche du cadre, avec de l’espace devant son regard', 'Au centre exact, toujours', 'Hors du cadre'], 1, 'L’espace de regard évite l’effet « butée » ; le supprimer volontairement crée un malaise.'),
    q('Que dire du nombre d’or en composition ?', ['C’est une loi absolue', 'C’est une variante de grille dont l’usage historique et la supériorité sont discutés', 'Il ne s’applique qu’à la vidéo', 'Il remplace l’exposition'], 1, 'On le retient comme un outil parmi d’autres, pas comme une règle supérieure aux tiers.'),
  ],
  cadrage: [
    q('Quel plan montre la personne de la tête à la poitrine ?', ['Plan d’ensemble', 'Plan poitrine (rapproché)', 'Plan américain', 'Insert'], 1, 'C’est le cadrage d’interview le plus courant : l’expression avec un peu d’attitude.'),
    q('Où éviter de couper le corps dans un cadrage ?', ['À mi-cuisse', 'Aux articulations : chevilles, genoux, poignets, coudes', 'Sous la poitrine', 'À mi-bras'], 1, 'Une coupe aux articulations donne une impression d’amputation.'),
    q('Quel effet a une contre-plongée sur une personne ?', ['Elle paraît plus petite et vulnérable', 'Elle paraît plus grande et puissante', 'Aucun effet', 'Elle devient floue'], 1, 'La plongée produit l’effet inverse ; la hauteur de l’appareil change la perception du sujet.'),
    q('Pourquoi penser au format final avant de cadrer ?', ['Pour économiser la batterie', 'Recadrer une image horizontale en 9:16 fait perdre une grande partie de l’image', 'Parce que le RAW l’exige', 'Ça n’a pas d’importance'], 1, 'Pour des déclinaisons, on laisse de la marge ou on fait deux cadrages.'),
    q('En vidéo, que dit la règle des 180° de l’axe ?', ['Régler la vitesse à 1/50 s', 'Rester du même côté de la ligne qui relie deux personnes qui se parlent', 'Tourner autour du sujet', 'Filmer à 180 images par seconde'], 1, 'Ainsi chacun garde sa place à l’écran d’un plan à l’autre ; à ne pas confondre avec l’angle d’obturation.'),
  ],
  styles: [
    q('Qu’est-ce qui distingue surtout un genre d’un autre ?', ['La marque de l’appareil', 'Ses codes visuels, ses contraintes techniques et son marché', 'Le prix des cartes mémoire', 'Rien'], 1, 'Mode, mariage, produit, reportage… chacun a sa logique et ses clients.'),
    q('Comment explorer les genres sans se disperser ?', ['Tout essayer la même semaine', 'Un genre par période, avec des références et un bilan, puis choisir une ou deux niches', 'Ne jamais choisir', 'Copier un style à l’identique'], 1, 'L’exploration méthodique permet de savoir ce qu’on aime, ce qu’on fait bien, et qui paie pour ça.'),
    q('Le style « clair et aérien » se caractérise par…', ['Des ombres très profondes', 'Des hautes lumières douces, des ombres claires et des couleurs pastel', 'Un fort grain argentique', 'Des couleurs saturées sur fond noir'], 1, 'C’est l’opposé du style « sombre et contrasté ».'),
    q('Pourquoi la photo d’architecture demande-t-elle souvent un trépied et une attention aux verticales ?', ['Pour l’autofocus', 'Pour des lignes droites et des verticales parallèles, avec une exposition soignée', 'Pour le flash', 'Ce n’est pas utile'], 1, 'Les verticales qui penchent trahissent une prise de vue peu maîtrisée ; le trépied permet précision et poses longues.'),
  ],
  materiel: [
    q('Quel est le facteur de recadrage d’un capteur Micro 4/3 ?', ['1', 'Environ 1,5', '2', '0,8'], 2, 'Un 25 mm sur Micro 4/3 cadre comme un 50 mm en plein format.'),
    q('Que signifie « 18–55 mm f/3,5–5,6 » ?', ['Une focale fixe', 'Un zoom dont l’ouverture maximale varie de f/3,5 à 18 mm à f/5,6 à 55 mm', 'Un objectif macro', 'Un zoom à ouverture constante'], 1, 'Un zoom « f/2,8 » constant garde la même ouverture maximale sur toute la plage.'),
    q('Pourquoi la monture engage-t-elle à long terme ?', ['Elle est soudée au boîtier', 'On change de boîtier plus souvent que d’objectifs : choisir une monture, c’est choisir un parc d’objectifs', 'Elle change la couleur', 'Elle n’a aucune importance'], 1, 'Regardez d’abord les objectifs disponibles, neufs, d’occasion et de marques tierces.'),
    q('Quel défaut d’objectif se corrige le moins bien en post-production ?', ['La distorsion', 'Le vignetage', 'Le manque de piqué et le flare', 'Les franges colorées'], 2, 'Les profils d’objectifs corrigent bien distorsion, vignetage et franges ; un objectif mou ou un contre-jour voilé beaucoup moins.'),
    q('Un boîtier « tropicalisé » est-il étanche ?', ['Oui, on peut le plonger', 'Non : ses joints résistent mieux à la poussière et à l’humidité, sans garantie d’étanchéité', 'Seulement sous la pluie forte', 'Oui, avec un filtre UV'], 1, 'La tropicalisation protège mieux, mais il faut toujours protéger le matériel de la pluie.'),
  ],
}
