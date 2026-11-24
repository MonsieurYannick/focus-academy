// Catalogue public : titres, résumés et programme. Le texte des leçons et les quiz n'en font
// pas partie : ils sont servis par le Worker (worker/content.ts) aux seuls comptes autorisés.
import type { Course, Lesson, Module } from './types'

const lesson = (id: string, title: string, minutes: number, summary: string): Lesson => ({ id, title, minutes, summary })

export const COURSES: Course[] = [
  {
    id: 'photo',
    title: 'Photo studio & lumière',
    tagline: 'Exposer juste, sculpter la lumière, réussir portraits et packshots — avec le studio 3D comme terrain d’entraînement.',
    level: 'Débutant → avancé',
    hours: 14,
    status: 'available',
    accent: '#f5b544',
    tools: ['Studio 3D FOCUS', 'Votre appareil (ou smartphone en manuel)'],
    outcomes: [
      'Mesurer la lumière et exposer juste du premier coup, au flash comme en lumière continue',
      'Choisir et placer une source selon la qualité de lumière voulue',
      'Construire les grands schémas du portrait et maîtriser les ratios',
      'Photographier toutes les carnations, notamment les peaux foncées, avec justesse',
      'Réaliser un packshot publicitaire et une image lifestyle en lumière naturelle',
    ],
    modules: [
      { id: 'demarrer', title: 'Bien démarrer', summary: 'Comment apprendre l’image, ce qu’il faut vraiment acheter, et travailler sous climat tropical.', lessons: [
        lesson('methode', 'Apprendre l’image : 4 piliers, 3 vitesses', 20, 'La grille qui permet de juger n’importe quelle image et la méthode pour progresser vite.'),
        lesson('materiel', 'Le matériel par budget et le climat tropical', 20, 'Raisonner par usage, les trois achats à éviter, protéger son matériel de l’humidité et de la chaleur.'),
      ] },
      { id: 'exposition', title: 'Exposer juste', summary: 'Ouverture, vitesse, ISO, mesure de la lumière, flash ou continu.', lessons: [
        lesson('triangle', 'Une seule quantité de lumière', 25, 'Ouverture, vitesse et ISO : trois robinets pour une même quantité, et ce que chacun coûte.'),
        lesson('posemetre', 'Mesurer la lumière', 25, 'Posemètre incident, mesure réfléchie, histogramme : savoir avant de déclencher.'),
        lesson('flash-continu', 'Flash ou lumière continue', 20, 'Pourquoi la vitesse ne change rien au flash, la synchro, et quand choisir l’un ou l’autre.'),
      ] },
      { id: 'lumiere', title: 'Comprendre la lumière', summary: 'Dureté, distance, modificateurs et puissance.', lessons: [
        lesson('qualite', 'Dure ou douce : la taille apparente', 25, 'Ce qui rend une lumière douce n’est pas la boîte : c’est sa taille vue du sujet.'),
        lesson('distance', 'La loi du carré inverse', 20, 'Deux fois plus loin, quatre fois moins de lumière : l’utiliser plutôt que la subir.'),
        lesson('materiel-lumiere', 'Modificateurs et puissance', 25, 'Softbox, octa, strip, beauty dish, parapluie… et assez de joules pour les nourrir.'),
      ] },
      { id: 'portrait', title: 'Les schémas du portrait', summary: 'Les grands schémas et le contrôle du contraste.', lessons: [
        lesson('schemas', 'Rembrandt, loop, butterfly, split, clamshell', 30, 'Cinq positions de lumière, cinq intentions. Les reconnaître et les construire.'),
        lesson('ratio', 'Le ratio d’éclairage', 20, 'Doser principale et débouchage en IL pour choisir le caractère d’un visage.'),
      ] },
      { id: 'fond', title: 'Le fond et la séparation', summary: 'Contre-jour, high-key, low-key.', lessons: [
        lesson('fond', 'Contre-jour, high-key, low-key', 30, 'Gérer le fond comme une deuxième image : le blanchir, le noircir, détacher le sujet.'),
      ] },
      { id: 'carnations', title: 'Toutes les carnations', summary: 'Exposer et éclairer les peaux foncées, métissées et claires.', lessons: [
        lesson('peaux', 'Photographier toutes les peaux', 30, 'Exposition, reflets, modificateurs et balance des blancs pour rendre chaque carnation avec justesse.'),
      ] },
      { id: 'naturelle', title: 'Lumière naturelle', summary: 'Fenêtre, réflecteur, soleil tropical.', lessons: [
        lesson('fenetre', 'Fenêtre, réflecteur et soleil', 25, 'La plus belle lumière est souvent gratuite — à condition de la diriger.'),
      ] },
      { id: 'produit', title: 'Produit & publicité', summary: 'Packshot, verre, métal, food.', lessons: [
        lesson('packshot', 'Le packshot publicitaire', 30, 'Le verre reflète, le métal miroite, la nourriture brille en contre-jour : éclairer ce qui ne « prend » pas la lumière.'),
      ] },
      { id: 'optique', title: 'Optique & profondeur de champ', summary: 'Focale, perspective, zone de netteté.', lessons: [
        lesson('profondeur', 'Focale, perspective et profondeur de champ', 25, 'Les quatre facteurs de la netteté, et pourquoi le 85 mm flatte les visages.'),
      ] },
      { id: 'video', title: 'Vers la vidéo & projet final', summary: 'Lumière continue, règle des 180°, et le projet de fin de parcours.', lessons: [
        lesson('video', 'Lumière continue et règle des 180°', 20, 'Ce qui change quand l’image bouge : obturateur, ND et sources continues.'),
        lesson('projet', 'Projet final : une mini-campagne', 60, 'Un portrait, un packshot, une image lifestyle : la même marque, trois images cohérentes.'),
      ] },
    ],
  },
  {
    id: 'retouche',
    title: 'Retouche beauté professionnelle',
    tagline: 'Une peau réelle et soignée, jamais plastique : la méthode des retoucheurs beauté, du RAW à l’export.',
    level: 'Intermédiaire → expert',
    hours: 16,
    status: 'available',
    accent: '#e58fb3',
    tools: ['Labo retouche FOCUS', 'Photopea (gratuit, navigateur)', 'ou Photoshop', 'Lightroom / Camera Raw'],
    outcomes: ['Développer un RAW de portrait proprement', 'Nettoyer une peau sans perdre sa texture', 'Maîtriser séparation de fréquences et dodge & burn', 'Harmoniser les carnations, y compris les peaux foncées, sans jamais les éclaircir', 'Livrer une série cohérente au niveau de retouche commandé'],
    modules: [
      { id: 'workflow', title: 'Méthode et niveaux de retouche', summary: 'La règle d’or, l’ordre de travail, les niveaux et l’éthique.', lessons: [
        lesson('niveaux', 'La méthode des retoucheurs beauté', 25, 'Règle d’or, ordre de travail, retouche légère, éditoriale ou high-end, et éthique.'),
      ] },
      { id: 'raw', title: 'Développer le RAW d’un portrait', summary: 'Balance, exposition, profil, peau neutre.', lessons: [
        lesson('developpement', 'Développer un portrait', 30, 'L’ordre des réglages et le travail de la peau dans le panneau TSL.'),
      ] },
      { id: 'nettoyage', title: 'Nettoyage de la peau', summary: 'Correcteur, tampon, ordre de travail.', lessons: [
        lesson('nettoyage', 'Nettoyer sans effacer', 30, 'Le bon outil pour chaque défaut, et ce qu’il faut laisser.'),
      ] },
      { id: 'frequences', title: 'Séparation de fréquences', summary: 'Texture et couleur, traitées séparément.', lessons: [
        lesson('frequences', 'Le principe et la mise en place', 35, 'Basse et haute fréquence, et les réglages exacts dans Photopea et Photoshop.'),
        lesson('frequences-pratique', 'Uniformiser sans plastifier', 25, 'Corriger les tons zone par zone et la texture au tampon, avec retenue.'),
      ] },
      { id: 'dodge-burn', title: 'Dodge & burn', summary: 'Micro et macro : sculpter sans flouter.', lessons: [
        lesson('dodge-burn', 'Peindre avec la lumière', 35, 'Égaliser les irrégularités et sculpter les volumes sans toucher à la texture.'),
      ] },
      { id: 'details', title: 'Yeux, dents, cheveux, maquillage', summary: 'Les finitions qui font le niveau pro.', lessons: [
        lesson('yeux-dents', 'Yeux, dents et cheveux', 25, 'Le regard et le sourire, sans effet poupée ni dents fluorescentes.'),
        lesson('maquillage', 'Maquillage digital et fluidification', 20, 'Renforcer le maquillage, corriger un tissu — et respecter l’identité.'),
      ] },
      { id: 'carnations', title: 'Harmoniser les carnations', summary: 'Peaux foncées, métissées, claires : uniformiser sans blanchir.', lessons: [
        lesson('carnations', 'Harmoniser toutes les carnations', 30, 'Teinte, valeur, saturation : trois couches pour une peau fidèle.'),
      ] },
      { id: 'export', title: 'Finition et livraison', summary: 'Netteté, formats, cohérence d’une série.', lessons: [
        lesson('export', 'Accentuer, exporter, livrer', 25, 'Netteté de sortie, formats, sRVB et contrôle qualité d’une série.'),
        lesson('projet-retouche', 'Projet final : une campagne beauté', 90, 'Trois portraits, trois carnations, une série éditoriale cohérente.'),
      ] },
    ],
  },
  {
    id: 'etalonnage',
    title: 'Étalonnage & color grading',
    tagline: 'Corriger avant de styliser : lire les scopes, construire un look et le garder cohérent sur une série.',
    level: 'Intermédiaire → avancé',
    hours: 12,
    status: 'available',
    accent: '#5fb3d9',
    tools: ['Labo couleur FOCUS', 'DaVinci Resolve (gratuit)', 'Lightroom / Capture One'],
    outcomes: ['Lire forme d’onde, parade et vectorscope', 'Faire une correction primaire neutre, guidée par les scopes', 'Isoler et corriger une couleur sans abîmer la peau', 'Construire un look, le décliner et le garder cohérent', 'Diagnostiquer une couleur ratée par sa cause'],
    modules: [
      { id: 'couleur', title: 'Comprendre la couleur', summary: 'Teinte, saturation, luminance, température, harmonies.', lessons: [
        lesson('theorie-couleur', 'Teinte, saturation, luminance', 25, 'Le vocabulaire commun, la roue et ce que les couleurs racontent.'),
      ] },
      { id: 'scopes', title: 'Lire les scopes', summary: 'Forme d’onde, parade RVB, vectorscope, histogramme.', lessons: [
        lesson('scopes', 'Les quatre scopes', 35, 'Ce que chaque mesure dit, et comment la lire sur une vraie image.'),
      ] },
      { id: 'primaire', title: 'Correction primaire', summary: 'Le workflow en 8 étapes : corriger avant de styliser.', lessons: [
        lesson('workflow-couleur', 'Le workflow universel', 25, 'Les sept outils, l’ordre des étapes et la table de décision.'),
        lesson('primaire', 'Balance, exposition, roues', 35, 'Une image neutre et lisible, guidée par les scopes.'),
      ] },
      { id: 'secondaire', title: 'Correction secondaire', summary: 'TSL, masques, ligne et zone des tons chair.', lessons: [
        lesson('secondaire', 'Isoler une couleur', 30, 'Le TSL, les masques et le soin des carnations.'),
      ] },
      { id: 'log', title: 'Log, Rec.709 et LUT', summary: 'Du fichier plat à l’image finale.', lessons: [
        lesson('log-lut', 'Filmer en Log, déplier avec une LUT', 30, 'Pourquoi 10 bits, quel ordre, quels pièges.'),
      ] },
      { id: 'looks', title: 'Construire et diagnostiquer un look', summary: 'Recettes, variantes, cohérence, diagnostic.', lessons: [
        lesson('looks', 'Construire un look', 35, 'Sept recettes, déclinaisons et cohérence d’une série.'),
        lesson('diagnostic', 'Diagnostiquer une couleur ratée', 20, 'La table de pannes et la règle des trois questions.'),
        lesson('projet-etalonnage', 'Projet final : une série clean luxe', 90, 'Cinq images cohérentes, évaluées sur 20.'),
      ] },
    ],
  },
  {
    id: 'montage',
    title: 'Montage vidéo',
    tagline: 'Raconter, rythmer, faire entendre : du dérushage à l’export pour les réseaux et le client.',
    level: 'Débutant → avancé',
    hours: 14,
    status: 'soon',
    accent: '#8bd17c',
    tools: ['DaVinci Resolve (gratuit)', 'CapCut ou Shotcut sur PC modestes'],
    outcomes: ['Organiser et dérusher un projet', 'Monter une interview, une pub et un clip réseaux sociaux', 'Utiliser coupes J/L et raccords', 'Mixer voix, musique et ambiances', 'Exporter au bon format'],
    modules: [
      { id: 'grammaire', title: 'Grammaire du montage', summary: 'Plans, raccords, ellipses, point de vue.', lessons: [] },
      { id: 'organisation', title: 'Organisation et dérushage', summary: 'Dossiers, chutiers, sélection.', lessons: [] },
      { id: 'interview', title: 'Monter une interview', summary: 'Coupes J et L, plans de coupe, rythme de parole.', lessons: [] },
      { id: 'rythme', title: 'Rythme et musique', summary: 'Monter sur la musique, tension, respiration.', lessons: [] },
      { id: 'son', title: 'Le son', summary: 'Niveaux, nettoyage, mixage voix-musique.', lessons: [] },
      { id: 'formats', title: 'Formats et export', summary: 'Codecs, débits, verticaux, livraison client.', lessons: [] },
    ],
  },
]

export function course(id: string) {
  return COURSES.find((item) => item.id === id)
}

export function findLesson(courseId: string, lessonId: string) {
  const current = course(courseId)
  if (!current) return null
  const flat = current.modules.flatMap((module) => module.lessons.map((item) => ({ module, lesson: item })))
  const index = flat.findIndex((item) => item.lesson.id === lessonId)
  if (index < 0) return null
  return { course: current, module: flat[index].module, lesson: flat[index].lesson, previous: flat[index - 1] ?? null, next: flat[index + 1] ?? null }
}

export function allLessons(target: Course): { module: Module; lesson: Lesson }[] {
  return target.modules.flatMap((module) => module.lessons.map((item) => ({ module, lesson: item })))
}

/** Chaque module rédigé d'un parcours disponible se termine par un quiz (contrôlé par content.test.ts). */
export function hasQuiz(target: Course, module: Module) {
  return target.status === 'available' && module.lessons.length > 0
}
