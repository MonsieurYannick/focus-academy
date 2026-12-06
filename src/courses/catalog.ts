// Catalogue public : titres, résumés et programme. Le texte des leçons et les quiz n'en font
// pas partie : ils sont servis par le Worker (worker/content.ts) aux seuls comptes autorisés.
import type { Course, Lesson, Module } from './types'
import { TEACHER_COURSES } from './formateur'

const lesson = (id: string, title: string, minutes: number, summary: string): Lesson => ({ id, title, minutes, summary })

/** Ateliers pratiques : tutos, astuces, labos et exercices pour pratiquer le cours. */
export const ATELIERS: Course[] = [
  {
    id: 'fondamentaux',
    title: 'Fondamentaux de l’image',
    tagline: 'Lire une image, composer, cadrer, connaître les genres et les styles, choisir son matériel : la base commune de la photo et de la vidéo.',
    level: 'Débutant',
    hours: 10,
    status: 'available',
    accent: '#7fc8b0',
    tools: ['Votre appareil ou smartphone', 'Grille des tiers activée'],
    outcomes: [
      'Comprendre comment le regard parcourt une image et organiser la hiérarchie',
      'Utiliser les outils de composition : tiers, symétrie, lignes, cadre, profondeur, espace négatif',
      'Maîtriser les valeurs de plan, les angles et les formats',
      'Situer les grands genres et styles de la photo et de la vidéo',
      'Choisir son matériel selon son métier',
    ],
    modules: [
      { id: 'composition', title: 'Lire et composer une image', summary: 'Le regard, le poids visuel, les outils de composition.', lessons: [
        lesson('lire-image', 'Comment l’œil lit une image', 25, 'Ce qui attire le regard, le poids visuel et la hiérarchie.'),
        lesson('composition', 'Les outils de composition', 35, 'Tiers, symétrie, lignes, cadre dans le cadre, profondeur, espace négatif.'),
      ] },
      { id: 'cadrage', title: 'Cadrer', summary: 'Valeurs de plan, coupes, angles, formats.', lessons: [
        lesson('cadrage', 'Valeurs de plan, angles et formats', 30, 'La grammaire du cadrage, commune à la photo et à la vidéo.'),
      ] },
      { id: 'styles', title: 'Genres et styles', summary: 'La carte des domaines de l’image.', lessons: [
        lesson('genres-styles', 'Les genres et les styles', 30, 'Codes, contraintes et marchés de chaque domaine, et comment les explorer.'),
      ] },
      { id: 'materiel', title: 'Le matériel et projet', summary: 'Capteurs, montures, objectifs, accessoires ; une série de 12 images.', lessons: [
        lesson('materiel-photo', 'Le matériel photo en profondeur', 35, 'Capteurs, hybrides, montures, objectifs, accessoires, achat.'),
        lesson('projet-fondamentaux', 'Projet : une série de 12 images', 180, 'Composition, cadrage et style au service d’un récit.'),
      ] },
    ],
  },
  {
    id: 'smartphone',
    title: 'Photo au smartphone',
    tagline: 'Tirer le meilleur de son téléphone, éclairer avec presque rien, retoucher sur mobile et gagner ses premiers revenus.',
    level: 'Débutant',
    hours: 10,
    status: 'available',
    accent: '#ffd36e',
    tools: ['Votre smartphone', 'Snapseed ou Lightroom mobile (versions gratuites)'],
    outcomes: [
      'Comprendre la photographie computationnelle et les réglages de son téléphone',
      'Éclairer portraits, produits et plats avec la lumière naturelle et des accessoires maison',
      'Retoucher sur mobile dans le bon ordre et livrer une série cohérente',
      'Construire une offre payante honnête et rentable',
    ],
    modules: [
      { id: 'bases', title: 'Maîtriser son téléphone et la lumière', summary: 'Réglages, modules, lumière gratuite, sujets courants.', lessons: [
        lesson('maitriser', 'Maîtriser son smartphone', 30, 'Ce qui se passe dans le téléphone, les modules, les réglages, la prise en main.'),
        lesson('lumiere-sujets', 'Lumière et sujets au téléphone', 35, 'Fenêtre, ombre ouverte, accessoires maison ; portraits, produits, plats, événements.'),
        lesson('situations-difficiles', 'Les situations difficiles', 30, 'Contre-jour, intérieur sombre, nuit, mouvement, contraste — et savoir dire non.'),
      ] },
      { id: 'video', title: 'Filmer au téléphone', summary: 'Réglages, stabilité, lumière, son, tournage pour le montage.', lessons: [
        lesson('video-smartphone', 'Filmer avec son smartphone', 35, 'Réglages, 180°, stabilité, lumière, micro-cravate, plans pour le montage.'),
      ] },
      { id: 'retouche', title: 'Retoucher sur mobile', summary: 'Snapseed, Lightroom mobile, série cohérente.', lessons: [
        lesson('retouche-mobile', 'Retouche et série sur mobile', 30, 'L’ordre de travail, les pièges du téléphone, la cohérence d’une série.'),
      ] },
      { id: 'vendre', title: 'Vendre ses images au smartphone', summary: 'Offres, prix, professionnalisme, projet.', lessons: [
        lesson('vendre-smartphone', 'Une porte d’entrée payante', 30, 'Ce que le téléphone vend bien, les offres, les prix, le projet du pack commerce.'),
        lesson('projet-smartphone', 'Projet final : le pack de lancement d’un commerce', 240, 'Photos, vidéos et proposition mensuelle pour un vrai commerce.'),
      ] },
    ],
  },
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
    id: 'evenementiel',
    title: 'Mariage & événements',
    tagline: 'Couvrir un mariage ivoirien de la dot à la réception, maîtriser la lumière difficile, les concerts, les événements d’entreprise et la livraison.',
    level: 'Intermédiaire → avancé',
    hours: 18,
    status: 'available',
    accent: '#f08a7e',
    tools: ['Votre boîtier et un flash cobra', 'Logiciel de développement (Camera Raw dans Photopea, ou équivalent)'],
    outcomes: [
      'Comprendre et respecter les cérémonies coutumières, civiles et religieuses',
      'Préparer un mariage : questionnaire, repérage, liste de plans, matériel sans point de panne',
      'Exposer en lumière difficile : flash indirect, obturateur traîné, gélatines, soleil de midi',
      'Diriger une séance couple et des photos de groupe rapides',
      'Photographier concerts, spectacles et événements d’entreprise',
      'Trier, développer et livrer une série cohérente dans les délais',
    ],
    modules: [
      { id: 'mariage', title: 'Le mariage ivoirien et sa préparation', summary: 'Cérémonies, familles, respect, organisation.', lessons: [
        lesson('mariage-ivoirien', 'Comprendre le mariage ivoirien', 30, 'Dot, civil, religieux, réception : ce que vous photographiez et pour qui.'),
        lesson('preparation', 'Préparer un mariage', 35, 'Questionnaire, repérage, liste de plans, matériel et équipe.'),
      ] },
      { id: 'lumiere', title: 'La lumière difficile', summary: 'Flash indirect, ambiance, gélatines, soleil, églises sombres.', lessons: [
        lesson('flash-evenement', 'Flash et lumière en événement', 40, 'Doser l’ambiance et le flash, partout et sans mise en place.'),
      ] },
      { id: 'jour-j', title: 'Le jour J', summary: 'Cérémonies, séance couple, groupes, invités.', lessons: [
        lesson('ceremonies', 'Photographier les cérémonies', 30, 'Anticiper, se placer, être silencieux, ne rien manquer.'),
        lesson('couple-groupes', 'Couple, groupes et invités', 35, 'Diriger sans figer, organiser les groupes avec une autorité souriante.'),
      ] },
      { id: 'evenements', title: 'Concerts et événements d’entreprise', summary: 'Scène, fosse, conférences, galas, livraison express.', lessons: [
        lesson('concert', 'Concerts et spectacles', 30, 'Accréditation, trois chansons sans flash, lumière de scène, récit.'),
        lesson('corporate', 'Événements d’entreprise', 30, 'Brief, personnalités, orateurs, protocole, livraison pendant l’événement.'),
      ] },
      { id: 'livraison', title: 'Livrer et projet final', summary: 'Sécuriser, trier, développer, livrer, album.', lessons: [
        lesson('livraison', 'Trier, développer, livrer', 30, 'Du soir même à l’album : une livraison qui fait recommander.'),
        lesson('projet-evenementiel', 'Projet final : couvrir un événement réel', 240, 'Préparer, couvrir, livrer, analyser.'),
      ] },
    ],
  },
  {
    id: 'mode',
    title: 'Mode, lookbook & éditorial',
    tagline: 'Diriger un modèle, maîtriser les poses, produire le lookbook d’un créateur et des séries éditoriales qui affirment votre style.',
    level: 'Intermédiaire → avancé',
    hours: 20,
    status: 'available',
    accent: '#e58fb3',
    tools: ['Votre boîtier', 'Flash ou lumière continue', 'Studio 3D FOCUS'],
    outcomes: [
      'Diriger un modèle professionnel ou débutant avec confiance et respect',
      'Choisir et adapter les poses au vêtement et au corps',
      'Produire un lookbook cohérent aux couleurs fidèles avec un créateur local',
      'Concevoir et réaliser une série éditoriale à partir d’un concept',
    ],
    modules: [
      { id: 'direction', title: 'Direction de modèle et poses', summary: 'Communication, détails du corps, répertoire de poses.', lessons: [
        lesson('direction-modele', 'Diriger un modèle', 30, 'Créer la confiance, communiquer, surveiller les détails, respecter.'),
        lesson('poses', 'Les poses en mode', 30, 'Principes du corps en image, répertoire, adaptation au vêtement et au corps.'),
      ] },
      { id: 'preparation', title: 'Stylisme et préparation', summary: 'Tenues, kit, couleurs, maquillage et coiffure.', lessons: [
        lesson('stylisme', 'Stylisme et préparation des tenues', 30, 'Préparer, entretenir et vérifier les tenues ; travailler avec maquillage et coiffure.'),
      ] },
      { id: 'lumiere', title: 'Lumière de mode et beauté', summary: 'Recettes de studio et d’extérieur, photo beauté, coiffure.', lessons: [
        lesson('lumiere-mode', 'Les lumières de la mode', 40, 'Cinq recettes de studio, cinq d’extérieur, et la gestion des matières.'),
        lesson('beaute', 'La photo beauté', 35, 'Lumières, cadrage, préparation, coiffures et tresses.'),
      ] },
      { id: 'collection', title: 'Créateurs, lookbook et défilés', summary: 'Brief créateur, lookbook, équipe, défilés et coulisses.', lessons: [
        lesson('createurs-lookbook', 'Travailler avec les créateurs : le lookbook', 40, 'Cohérence, tissus, couleurs fidèles, équipe et planning.'),
        lesson('defile', 'Défilés et coulisses', 30, 'Position, réglages, rythme d’un look, coulisses, livraison rapide.'),
      ] },
      { id: 'editorial', title: 'Éditorial et projet final', summary: 'Concept, lumière éditoriale, lieu, série.', lessons: [
        lesson('editorial', 'L’image éditoriale', 40, 'Du concept à la série : lumière, lieu, récit, style d’auteur.'),
        lesson('projet-mode', 'Projet final : lookbook et éditorial pour un créateur', 300, 'Lookbook, série éditoriale, beauté et déclinaisons pour une vraie marque.'),
      ] },
    ],
  },
  {
    id: 'produit',
    title: 'Produit, e-commerce, publicité & branding',
    tagline: 'Des catalogues e-commerce avec peu de matériel, des mises en scène qui font rêver, l’identité visuelle d’une marque et la campagne publicitaire.',
    level: 'Intermédiaire → avancé',
    hours: 20,
    status: 'available',
    accent: '#9ad0ec',
    tools: ['Fenêtre, fond papier, cartons blancs, trépied', 'Photopea', 'Studio 3D FOCUS'],
    outcomes: [
      'Monter un studio de produit à petit budget et produire un catalogue homogène',
      'Créer des mises en scène lifestyle et culinaires',
      'Construire la charte photo d’une marque',
      'Lire un brief d’agence et produire une campagne pour la mise en page',
    ],
    modules: [
      { id: 'ecommerce', title: 'E-commerce, matières et retouche', summary: 'Studio économique, matières difficiles, retouche de catalogue.', lessons: [
        lesson('ecommerce', 'Photo de produits pour l’e-commerce', 35, 'Ce que veulent les vendeurs en ligne, et comment le produire en série.'),
        lesson('matieres', 'Les matières difficiles', 40, 'Bijoux, montres, verre, liquides, surfaces brillantes, polarisant.'),
        lesson('retouche-produit', 'Retouche de produit', 40, 'Nettoyer, détourer, fond blanc pur, ombres, assemblages, fidélité.'),
      ] },
      { id: 'mise-en-scene', title: 'Mise en scène, culinaire et restaurants', summary: 'Stylisme d’objets, flat lay, food, commande de restaurant.', lessons: [
        lesson('mise-en-scene', 'Mise en scène, flat lay et food', 35, 'Raconter un usage, choisir les accessoires, photographier la cuisine.'),
        lesson('restaurant', 'La commande d’un restaurant', 35, 'Plats, ambiance, équipe, rythme avec la cuisine, plateformes, offre récurrente.'),
      ] },
      { id: 'video', title: 'Vidéo de produit', summary: 'Plans qui vendent, lumière, stop motion, forfaits.', lessons: [
        lesson('video-produit', 'La vidéo de produit', 35, 'Rotation, travelling, macro, ralenti, stop motion, montage et forfaits.'),
      ] },
      { id: 'marque', title: 'Branding, publicité et projet final', summary: 'Charte photo, campagne, brief, mise en page, projet.', lessons: [
        lesson('branding', 'Le branding photographique', 35, 'Construire et livrer l’identité visuelle d’une marque.'),
        lesson('publicite', 'La campagne publicitaire', 40, 'Brief, maquette, produit héros, prise de vue connectée, responsabilité.'),
        lesson('projet-produit', 'Projet final : l’ensemble d’une marque', 300, 'Catalogue, mises en scène, campagne, vidéo et charte pour une marque locale.'),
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
    id: 'video',
    title: 'Vidéo : caméra, lumière, son, réalisation',
    tagline: 'Filmer en ingénieur : réglages de caméra, matériel, mouvements, lumière, son, styles, réalisation et film de mariage.',
    level: 'Débutant → avancé',
    hours: 20,
    status: 'available',
    accent: '#5fd4a0',
    tools: ['Hybride, caméra ou smartphone', 'Micro-cravate', 'DaVinci Resolve (gratuit)', 'Studio 3D FOCUS'],
    outcomes: [
      'Choisir résolution, cadence, codec, débit et profondeur de couleur en connaissance de cause',
      'Composer son kit vidéo par fonctions et par étapes',
      'Maîtriser mouvements de caméra, continuité, champ-contrechamp et plans de coupe',
      'Éclairer une interview et des personnes en mouvement',
      'Enregistrer un son professionnel et livrer à la bonne sonie',
      'Préparer une production et réaliser un film de mariage',
    ],
    modules: [
      { id: 'technique', title: 'La caméra et le matériel', summary: 'Réglages vidéo, codecs, débits, kit par fonctions.', lessons: [
        lesson('camera-video', 'Réglages de la caméra vidéo', 40, 'Résolution, cadence, codec, débit, bits, profils, exposition, mise au point.'),
        lesson('materiel-video', 'Le matériel vidéo', 35, 'Caméras, objectifs, stabilisation, son, lumière : le kit par étapes.'),
      ] },
      { id: 'image', title: 'Cadrer, bouger, éclairer', summary: 'Mouvements, continuité, plans de coupe, lumière vidéo.', lessons: [
        lesson('cadrage-mouvements', 'Mouvements de caméra et continuité', 40, 'Ce que racontent les mouvements, raccords, axe, plans de coupe.'),
        lesson('lumiere-video', 'La lumière en vidéo', 35, 'Trois points, lumière motivée, mouvement, couleur, jour.'),
      ] },
      { id: 'son', title: 'Le son', summary: 'Micros, niveaux, bruits, sonie, musique.', lessons: [
        lesson('son', 'Enregistrer un son professionnel', 40, 'La moitié du film : micros, réglages, pratiques, sonie et droits.'),
      ] },
      { id: 'realisation', title: 'Styles, réalisation et film de mariage', summary: 'Styles d’image, préproduction, film de mariage.', lessons: [
        lesson('styles-video', 'Les styles d’image en vidéo', 30, 'Cinématique, documentaire, clip, corporate, publicité, réseaux.'),
        lesson('realisation', 'Préparer et réaliser un film', 35, 'Intention, découpage, storyboard, plan de tournage, équipe, autorisations.'),
        lesson('film-mariage', 'Filmer un mariage', 40, 'Livrables, préparation, tournage, montage autour des voix, teaser.'),
      ] },
    ],
  },
  {
    id: 'reseaux',
    title: 'Vidéo pour les réseaux sociaux',
    tagline: 'Reels, TikTok, Shorts et statuts : format vertical, accroche, son, sous-titres, montage rapide et stratégie.',
    level: 'Débutant → intermédiaire',
    hours: 12,
    status: 'available',
    accent: '#ff9f6e',
    tools: ['Smartphone ou caméra', 'Application de montage mobile (ex. CapCut)', 'DaVinci Resolve (gratuit)'],
    outcomes: [
      'Tourner et cadrer en vertical en respectant les zones de sécurité',
      'Construire une vidéo courte qui accroche et retient',
      'Soigner la voix, la musique et des sous-titres lisibles',
      'Monter vite et tenir un calendrier éditorial',
      'Vendre des packs de contenus vidéo',
    ],
    modules: [
      { id: 'format', title: 'Le format vertical', summary: '9:16, zones de sécurité, cadrage, réglages.', lessons: [
        lesson('vertical', 'Tourner en vertical', 25, 'Format, zones de sécurité, cadrer en vertical, réglages au téléphone.'),
        lesson('face-camera', 'Parler face caméra', 30, 'Technique, aisance, énergie, confiance, et filmer les témoignages.'),
      ] },
      { id: 'accroche', title: 'Accroche et structure', summary: 'Les premières secondes, la rétention, les formats.', lessons: [
        lesson('accroche', 'Accrocher et retenir', 30, 'Structure d’une vidéo courte, types d’accroche, mini-script.'),
      ] },
      { id: 'son', title: 'Son et sous-titres', summary: 'Voix, musique, licences, sous-titres, textes.', lessons: [
        lesson('son-sous-titres', 'Son, sous-titres et textes', 30, 'Une vidéo qui fonctionne avec et sans le son.'),
      ] },
      { id: 'strategie', title: 'Montage rapide et stratégie', summary: 'Méthode de montage, rythme, calendrier, statistiques, offre.', lessons: [
        lesson('montage-strategie', 'Monter vite et publier avec un but', 35, 'Méthode en sept étapes, rythme, calendrier, statistiques, packs.'),
      ] },
      { id: 'marques', title: 'Travailler pour les marques et projet final', summary: 'Production, UGC, partenariats, droits ; mini-série publiée.', lessons: [
        lesson('marques-ugc', 'Vidéos pour les marques et UGC', 35, 'Modèles de travail, brief, accroches multiples, droits, transparence, prix.'),
        lesson('projet-reseaux', 'Projet final : une mini-série publiée', 300, 'Six vidéos sur un mois, publiées, mesurées et analysées.'),
      ] },
    ],
  },
  {
    id: 'montage',
    title: 'Montage : langage et narration',
    tagline: 'Le montage comme une école de cinéma : son histoire, ses théories, sa grammaire, ses figures créatives, la narration, le rythme et le son — dans le logiciel de votre choix.',
    level: 'Débutant → avancé',
    hours: 40,
    status: 'available',
    accent: '#8bd17c',
    tools: ['DaVinci Resolve (gratuit)', 'Premiere Pro', 'CapCut'],
    outcomes: [
      'Situer le montage dans son histoire et citer ses grandes théories (Koulechov, Eisenstein, Bazin, Murch)',
      'Organiser, dérusher et monter un projet dans Resolve, Premiere ou CapCut',
      'Maîtriser la grammaire : valeurs de plans, raccords, règle des 180°, ellipses, montage alterné et parallèle',
      'Utiliser les figures créatives : match cut, jump cut, smash cut, montage-séquence, transitions de tournage',
      'Construire un récit, doser l’émotion et le rythme, monter sur la musique',
      'Faire du son la moitié du film : ambiances, bruitages, sound design, mixage',
      'Exporter et livrer comme un professionnel',
    ],
    modules: [
      { id: 'fondations', title: 'Fondations : définitions, histoire, théories', summary: 'Ce qu’est le montage, d’où il vient, ce qu’en ont dit ses grands penseurs.', lessons: [
        lesson('definitions-histoire', 'Le montage : définitions et histoire', 45, 'Des frères Lumière au montage numérique : comment le cinéma a inventé la coupe.'),
        lesson('theories', 'Les grandes théories du montage', 45, 'Koulechov, Eisenstein, Poudovkine, Bazin, Murch : pourquoi une coupe crée du sens.'),
      ] },
      { id: 'outils', title: 'Outils et méthode', summary: 'Les logiciels, leur histoire, l’organisation d’un projet professionnel.', lessons: [
        lesson('logiciels', 'Les logiciels de montage : prise en main', 50, 'Histoire des outils, interfaces de Resolve, Premiere et CapCut, premier montage.'),
        lesson('organisation', 'Organiser, dérusher, sélectionner', 45, 'Arborescence, import, proxies, dérushage, synchronisation, multicaméra, sauvegardes.'),
      ] },
      { id: 'langage', title: 'Le langage des plans et des raccords', summary: 'La matière du monteur et les règles qui rendent une coupe invisible.', lessons: [
        lesson('plans-valeurs', 'Plans, valeurs, angles et mouvements', 45, 'Lire un plan comme un monteur : ce que chaque valeur et chaque angle racontent.'),
        lesson('grammaire', 'Les raccords et la règle des 180°', 50, 'Raccords de regard, de mouvement, de direction, dans l’axe ; continuité et ruptures voulues.'),
        lesson('temps-ellipses', 'Le temps au montage', 45, 'Ellipse, temps réel, dilatation, flash-back, montage alterné et parallèle.'),
      ] },
      { id: 'creativite', title: 'Figures créatives', summary: 'Les figures de style du montage et les transitions inventives.', lessons: [
        lesson('figures-style', 'Match cut, jump cut, smash cut, montage-séquence', 50, 'Les figures qui font la signature d’un monteur, et quand les oser.'),
        lesson('transitions-creatives', 'Transitions créatives', 45, 'Transitions préparées au tournage et au montage : masquage, mouvement, son, lumière.'),
      ] },
      { id: 'narration', title: 'Raconter : récit, émotion, rythme', summary: 'La structure du récit, la règle des six, le tempo et la musique.', lessons: [
        lesson('structure-recit', 'La structure du récit', 45, 'Trois actes, arc, enjeu, accroche, chute : construire une histoire au montage.'),
        lesson('rythme-emotion', 'Émotion et rythme', 45, 'La règle des six, choisir le moment de couper, respiration, accélération, silence.'),
        lesson('rythme-musique', 'Monter sur la musique', 45, 'Lire une musique, couper sans mécanique, tension et respiration, adapter la durée.'),
      ] },
      { id: 'son', title: 'Le son, moitié du film', summary: 'Dialogues, ambiances, bruitages, sound design et mixage.', lessons: [
        lesson('son-montage', 'Sound design et mixage', 50, 'Les couches du son, coupes J et L, bruitages, silence, mixage et sonie.'),
      ] },
      { id: 'livraison', title: 'Finir et livrer', summary: 'Exporter, vérifier, livrer, archiver.', lessons: [
        lesson('export', 'Exporter et livrer', 40, 'Conteneurs, codecs, débits, versions, vérification, livraison et archives.'),
      ] },
    ],
  },
  {
    id: 'montage-genres',
    title: 'Montage par genre : les projets',
    tagline: 'Neuf genres, neuf métiers : analyse d’œuvres réelles, méthode professionnelle et projet complet pour chacun.',
    level: 'Intermédiaire → avancé',
    hours: 45,
    status: 'available',
    accent: '#5fcf9f',
    tools: ['DaVinci Resolve', 'Premiere Pro', 'CapCut'],
    outcomes: [
      'Monter un film corporate, de mariage, un clip, une pub, un aftermovie, un documentaire, une fiction et des formats réseaux',
      'Analyser une œuvre professionnelle plan par plan',
      'Adapter rythme, structure et son aux codes de chaque genre — puis s’en affranchir',
      'Constituer un portfolio de projets variés',
    ],
    modules: [
      { id: 'corporate', title: 'Film corporate et institutionnel', summary: 'Présenter une entreprise, ses métiers, ses valeurs.', lessons: [
        lesson('corporate-methode', 'Le film corporate : codes et méthode', 45, 'Brief, message, interview, plans d’illustration, rythme, validation client.'),
        lesson('corporate-projet', 'Projet : film d’entreprise de 2 minutes', 60, 'Du dérushage à la livraison, avec la grille d’évaluation.'),
      ] },
      { id: 'mariage', title: 'Film de mariage', summary: 'Teaser, film long, discours, émotions.', lessons: [
        lesson('mariage-methode', 'Le film de mariage : codes et méthode', 50, 'Styles, structure, sons des discours, musique, cérémonies traditionnelles et religieuses.'),
        lesson('mariage-projet', 'Projet : teaser et film de mariage', 60, 'Un teaser de 60 secondes et un film de 8 à 12 minutes.'),
      ] },
      { id: 'clip', title: 'Clip musical', summary: 'Performance, narration, effets stylisés.', lessons: [
        lesson('clip-methode', 'Le clip musical : codes et méthode', 50, 'Histoire du clip, performance et récit, montage au rythme, play-back, synchronisation.'),
        lesson('clip-projet', 'Projet : clip d’un titre complet', 60, 'Synchroniser, construire, styliser un clip de 3 minutes.'),
      ] },
      { id: 'pub', title: 'Publicité et branding', summary: 'Spots de 15, 30, 60 secondes, film de marque.', lessons: [
        lesson('pub-methode', 'La publicité : codes et méthode', 50, 'Message unique, accroche, rythme publicitaire, packshot, logo, versions courtes.'),
        lesson('pub-projet', 'Projet : spot de 30 s et ses déclinaisons', 60, 'Un spot de 30 s décliné en 15 s, 6 s et format vertical.'),
      ] },
      { id: 'aftermovie', title: 'Aftermovie et concert', summary: 'Énergie, multicaméra, son live.', lessons: [
        lesson('aftermovie-methode', 'Aftermovie et concert : codes et méthode', 50, 'Énergie, foule, multicaméra, son live, montage au tempo.'),
        lesson('aftermovie-projet', 'Projet : aftermovie et captation', 60, 'Un aftermovie de 90 secondes et un titre live en multicaméra.'),
      ] },
      { id: 'documentaire', title: 'Documentaire et interview', summary: 'Le récit par la parole et le réel.', lessons: [
        lesson('documentaire-methode', 'Documentaire et interview : codes et méthode', 50, 'Histoire du documentaire, radio edit, plans de coupe, coupes J et L, éthique.'),
        lesson('documentaire-projet', 'Projet : portrait documentaire', 60, 'Un portrait de 5 minutes construit par la parole.'),
      ] },
      { id: 'fiction', title: 'Court-métrage de fiction', summary: 'Découpage, jeu, tension dramatique.', lessons: [
        lesson('fiction-methode', 'La fiction : codes et méthode', 50, 'Scénario, découpage, choix des prises, jeu, champ-contrechamp, tension.'),
        lesson('fiction-projet', 'Projet : monter une scène dialoguée', 60, 'Monter une scène, puis la remonter pour changer son sens.'),
      ] },
      { id: 'reseaux', title: 'Formats réseaux sociaux', summary: 'Reels, TikTok, YouTube.', lessons: [
        lesson('reseaux-methode', 'Les formats réseaux : codes et méthode', 45, 'Accroche, vertical, sous-titres animés, rythme, boucles, tendances.'),
        lesson('reseaux-projet', 'Projet : série de trois Reels', 60, 'Trois formats courts pour un même sujet, avec statistiques à analyser.'),
      ] },
      { id: 'experimental', title: 'Projet très créatif', summary: 'Montage expérimental, art vidéo, signature personnelle.', lessons: [
        lesson('experimental-methode', 'Le montage expérimental', 50, 'Avant-gardes, montage associatif, collage, rythme libre : chercher sa signature.'),
        lesson('experimental-projet', 'Projet : une œuvre personnelle', 60, 'Un film court libre, présenté avec une note d’intention.'),
      ] },
    ],
  },
  {
    id: 'vfx-1',
    title: 'Effets visuels · Niveau 1 — Effets pour vidéastes',
    tagline: 'Débutant : l’histoire des effets spéciaux et les effets dont tout vidéaste a besoin, en mariage, pub, clip et réseaux.',
    level: 'Niveau 1 · Débutant',
    hours: 20,
    status: 'soon',
    accent: '#c58bf0',
    tools: ['DaVinci Resolve / Fusion', 'Premiere Pro / After Effects', 'CapCut'],
    outcomes: [
      'Raconter l’histoire des effets spéciaux et visuels, de Méliès au numérique',
      'Créer des titres et des tiers inférieurs propres et lisibles',
      'Stabiliser, masquer, flouter et suivre un élément',
      'Jouer avec le temps : ralenti, rampe de vitesse, arrêt sur image, time-lapse',
      'Réaliser des transitions créatives sans tomber dans l’effet gratuit',
    ],
    modules: [
      { id: 'bases', title: 'Définitions et histoire', summary: 'Effets spéciaux, effets visuels, et un siècle d’inventions.', lessons: [
        lesson('definitions-histoire', 'Effets spéciaux et visuels : définitions et histoire', 45, 'De Méliès à l’image de synthèse : comment le cinéma a appris à truquer.'),
      ] },
      { id: 'titres', title: 'Titres et typographie', summary: 'Lisibilité, hiérarchie, animation simple.', lessons: [
        lesson('titres-typo', 'Titres, tiers inférieurs et typographie', 45, 'Choisir, composer et animer du texte à l’écran.'),
      ] },
      { id: 'corriger', title: 'Corriger et cacher', summary: 'Stabiliser, masquer, flouter, suivre.', lessons: [
        lesson('stabilisation', 'Stabiliser une image', 40, 'Comment fonctionne la stabilisation, ses réglages, ses limites.'),
        lesson('masques-suivi', 'Masques, flous et suivi simple', 45, 'Flouter un visage, isoler une zone, accrocher un élément qui bouge.'),
      ] },
      { id: 'temps', title: 'Jouer avec le temps', summary: 'Ralenti, accéléré, rampes, arrêt sur image.', lessons: [
        lesson('vitesse-temps', 'Ralenti, rampe de vitesse et time-lapse', 45, 'Cadences, interpolation, speed ramp, freeze frame, hyperlapse.'),
      ] },
      { id: 'transitions', title: 'Transitions et effets de style', summary: 'Créatifs, mais au service du film.', lessons: [
        lesson('transitions-fx', 'Transitions et effets de style', 45, 'Zoom, fouet, glitch, light leaks, masques en mouvement : comment et quand.'),
      ] },
      { id: 'pratique', title: 'Recettes par genre', summary: 'Les effets utiles en mariage, pub, clip et réseaux.', lessons: [
        lesson('recettes-genres', 'Recettes d’effets par genre', 50, 'Des effets éprouvés pour chaque genre, et un projet de synthèse.'),
      ] },
    ],
  },
  {
    id: 'vfx-2',
    title: 'Effets visuels · Niveau 2 — Compositing et motion design',
    tagline: 'Intermédiaire : la théorie du compositing, l’incrustation, la rotoscopie, le suivi, le nettoyage d’image et l’animation graphique.',
    level: 'Niveau 2 · Intermédiaire',
    hours: 35,
    status: 'soon',
    accent: '#9d7bf0',
    tools: ['Fusion (DaVinci Resolve)', 'After Effects'],
    outcomes: [
      'Comprendre la couche alpha, la prémultiplication et l’ordre des opérations',
      'Travailler en nœuds (Fusion) et en calques (After Effects)',
      'Incruster un fond vert proprement, rotoscoper, suivre en 2D et en planaire',
      'Effacer un objet et intégrer un élément : couleur, grain, flou, lumière',
      'Animer selon les principes de l’animation et concevoir du motion design',
    ],
    modules: [
      { id: 'compositing', title: 'La théorie du compositing', summary: 'Alpha, nœuds et calques, espace de travail.', lessons: [
        lesson('compositing-theorie', 'Le compositing : définitions, histoire, théorie', 50, 'Du trucage optique au compositing numérique : alpha, prémultiplication, opérations.'),
        lesson('fusion-after-effects', 'Prise en main de Fusion et d’After Effects', 50, 'Nœuds contre calques : la même incrustation construite dans les deux logiciels.'),
      ] },
      { id: 'incrustation', title: 'Incrustation et rotoscopie', summary: 'Fond vert avancé et détourage image par image.', lessons: [
        lesson('keying', 'L’incrustation sur fond vert, en profondeur', 50, 'Tournage, keyers, matte, bords, spill, cheveux, intégration.'),
        lesson('rotoscopie', 'La rotoscopie', 50, 'Histoire, méthode, splines, flou de mouvement, organisation du travail.'),
      ] },
      { id: 'suivi', title: 'Suivi et nettoyage', summary: 'Tracking 2D, planaire, retouche d’image vidéo.', lessons: [
        lesson('tracking', 'Le suivi 2D et planaire', 50, 'Points, plans, stabilisation inverse, remplacement d’écran.'),
        lesson('nettoyage', 'Nettoyer une image : effacer un objet', 50, 'Clean plate, paint, remplissage selon le contenu, retrait de câbles et de logos.'),
      ] },
      { id: 'integration', title: 'Intégration', summary: 'Faire croire qu’un élément a été filmé.', lessons: [
        lesson('integration', 'Couleur, grain, flou et lumière', 50, 'Les règles de l’intégration : noirs, blancs, couleur, grain, profondeur, ombres.'),
      ] },
      { id: 'motion', title: 'Motion design', summary: 'Animer avec intention.', lessons: [
        lesson('animation-principes', 'Les principes de l’animation', 50, 'Les douze principes, courbes de vitesse, anticipation, rebond.'),
        lesson('motion-design', 'Motion design : typographie et graphisme animés', 55, 'Typographie cinétique, infographie, logo animé, formes et rythme.'),
      ] },
    ],
  },
  {
    id: 'vfx-3',
    title: 'Effets visuels · Niveau 3 — 3D et intégration',
    tagline: 'Avancé : Blender, suivi de caméra 3D, éclairage HDRI, rendu en passes, intégration d’objets, extension de décor et simulations.',
    level: 'Niveau 3 · Avancé',
    hours: 40,
    status: 'soon',
    accent: '#7b6cf0',
    tools: ['Blender (gratuit)', 'Fusion', 'After Effects'],
    outcomes: [
      'Prendre en main Blender : interface, modélisation, matériaux, lumière, rendu',
      'Suivre une caméra en 3D et reconstruire la scène filmée',
      'Éclairer un objet 3D comme le plan réel (HDRI) et le rendre en passes',
      'Intégrer un objet 3D, étendre un décor, créer particules et simulations',
    ],
    modules: [
      { id: 'blender', title: 'Blender', summary: 'Le logiciel 3D gratuit des indépendants.', lessons: [
        lesson('blender-bases', 'Blender : définitions, histoire et prise en main', 55, 'La 3D en images de synthèse, l’histoire de Blender, l’interface, la navigation.'),
        lesson('modelisation-materiaux', 'Modéliser, texturer, éclairer, rendre', 55, 'Maillages, modificateurs, matériaux, lumières, Eevee et Cycles.'),
      ] },
      { id: 'matchmove', title: 'Suivi de caméra 3D', summary: 'Reconstruire la caméra du tournage.', lessons: [
        lesson('suivi-camera-3d', 'Le suivi de caméra 3D (matchmove)', 55, 'Parallaxe, points de suivi, résolution de la caméra, orientation de la scène.'),
      ] },
      { id: 'lumiere-rendu', title: 'Lumière et rendu', summary: 'Éclairer comme le réel, rendre pour le compositing.', lessons: [
        lesson('hdri-eclairage', 'Éclairer avec une HDRI', 50, 'Capturer ou choisir une HDRI, ombres de contact, catch de lumière.'),
        lesson('passes-rendu', 'Le rendu en passes', 50, 'Passes et AOV, EXR multicouche, recomposer l’image dans Fusion ou After Effects.'),
      ] },
      { id: 'integration-3d', title: 'Intégration 3D', summary: 'Objets, décors, mondes.', lessons: [
        lesson('integration-objets', 'Intégrer un objet 3D dans un plan réel', 55, 'Du suivi au compositing final, pas à pas.'),
        lesson('extension-decor', 'Étendre un décor', 55, 'Matte painting, projection de caméra, ciel, bâtiments.'),
      ] },
      { id: 'simulation', title: 'Particules et simulations', summary: 'Fumée, feu, poussière, tissus.', lessons: [
        lesson('particules-simulations', 'Particules et simulations', 55, 'Systèmes de particules, fumée et feu, corps rigides, tissus : principes et limites.'),
      ] },
    ],
  },
  {
    id: 'drone',
    title: 'Drone : réglementation et image aérienne',
    tagline: 'Voler dans les règles et en sécurité, puis composer des plans aériens utiles aux mariages, à l’hôtellerie, à l’immobilier et aux clips.',
    level: 'Intermédiaire',
    hours: 8,
    status: 'available',
    accent: '#a3b8ff',
    tools: ['Drone (selon la réglementation en vigueur)', 'Filtres ND', 'DaVinci Resolve (gratuit)'],
    outcomes: [
      'Connaître le cadre et la démarche de vérification auprès de l’ANAC',
      'Appliquer une liste de vérification avant chaque vol',
      'Régler l’image aérienne et composer des mouvements motivés',
      'Intégrer le drone dans une prestation et un contrat',
    ],
    modules: [
      { id: 'reglementation', title: 'Réglementation et sécurité', summary: 'Autorisations, principes de sécurité, contrat.', lessons: [
        lesson('reglementation', 'Voler dans les règles', 30, 'Ce que disent les sources, la démarche auprès de l’ANAC, les principes de sécurité.'),
      ] },
      { id: 'pilotage', title: 'Pilotage, vidéo et photo aérienne', summary: 'Procédure, climat, réglages, mouvements, photo aérienne.', lessons: [
        lesson('pilotage-image', 'Piloter et filmer', 35, 'Liste de vérification, batteries et chaleur, réglages, grammaire du plan aérien.'),
        lesson('photo-aerienne', 'La photo aérienne', 30, 'Composer d’en haut, RAW et bracketing, panoramas, retouche honnête.'),
      ] },
      { id: 'missions', title: 'Missions professionnelles', summary: 'Mariage, hôtel, immobilier, chantier, clip ; prix.', lessons: [
        lesson('missions-drone', 'Les missions de drone', 35, 'Plans, organisation et livraison par type de client ; prix réel.'),
      ] },
    ],
  },
  {
    id: 'metier',
    title: 'Vivre de l’image : prix, contrats, clients',
    tagline: 'Trouver son style et sa niche, fixer ses prix en Côte d’Ivoire et à l’international, maîtriser contrats, droit d’auteur et droit à l’image.',
    level: 'Tous niveaux',
    hours: 16,
    status: 'available',
    accent: '#c9a0ff',
    tools: ['Tableur et traitement de texte gratuits', 'Instagram (compte professionnel)', 'WhatsApp Business'],
    outcomes: [
      'Définir son style, sa niche et son positionnement',
      'Calculer son prix plancher et construire trois formules',
      'Chiffrer une licence d’utilisation pour un client international',
      'Rédiger devis, factures, contrats de prestation et de licence, autorisations de modèle',
      'Appliquer la loi ivoirienne sur le droit d’auteur et respecter le droit à l’image',
      'Trouver des clients et les fidéliser avec Instagram et WhatsApp Business',
    ],
    modules: [
      { id: 'positionnement', title: 'Style, niche, portfolio', summary: 'Se découvrir, se spécialiser, montrer ce qu’on veut vendre.', lessons: [
        lesson('style-niche', 'Trouver son style et sa niche', 35, 'Style, niche, positionnement : la méthode pour devenir la référence d’un domaine.'),
        lesson('portfolio', 'Construire un portfolio qui vend', 30, 'Tri à froid, séquence, supports et projets personnels.'),
      ] },
      { id: 'prix', title: 'Fixer ses prix', summary: 'Prix plancher, marché, valeur, formules, international, devis et factures.', lessons: [
        lesson('tarifs', 'Fixer ses prix et se positionner', 40, 'La méthode pour décider soi-même de son prix selon son rendu et ses ambitions.'),
        lesson('international', 'Travailler à l’international', 35, 'Création, licence, frais : la logique des tarifs commerciaux et des devises.'),
        lesson('devis-facture', 'Devis, factures, paiements', 30, 'Le parcours d’une commande, un devis qui vend, une facture qui se paie.'),
      ] },
      { id: 'droit', title: 'Droit et contrats', summary: 'Droit d’auteur ivoirien, droit à l’image, contrats types.', lessons: [
        lesson('droit-auteur', 'Le droit d’auteur du photographe', 40, 'Ce que dit la loi ivoirienne n° 2016-555 : vos droits, leur durée, leur cession.'),
        lesson('droit-image', 'Le droit à l’image', 30, 'Photographier et publier des personnes sans faute : consentement, mineurs, modèles.'),
        lesson('contrats', 'Les contrats du métier', 45, 'Prestation, licence, autorisation de modèle, collaboration : les clauses indispensables.'),
      ] },
      { id: 'clients', title: 'Trouver et garder ses clients', summary: 'Instagram, WhatsApp Business, prospection, expérience client.', lessons: [
        lesson('reseaux-pro', 'Instagram et WhatsApp Business', 35, 'Être découvert, convertir une conversation en commande, gagner du temps.'),
        lesson('clients', 'Prospecter et fidéliser', 30, 'Partenaires, prospection, expérience client et situations difficiles.'),
      ] },
      { id: 'entreprise', title: 'Gérer son entreprise et projet final', summary: 'Se formaliser, organiser son argent, présenter son plan.', lessons: [
        lesson('statut', 'Se formaliser et s’organiser', 25, 'RCCM, DFE, statut, séparation de l’argent, assurance.'),
        lesson('projet-metier', 'Projet final : mon plan d’entreprise', 120, 'Positionnement, prix, documents, vitrine, organisation : un dossier complet.'),
      ] },
    ],
  },
]

/** Tout le catalogue : les cours du formateur d'abord, puis les ateliers pratiques. */
export const COURSES: Course[] = [...TEACHER_COURSES, ...ATELIERS]
export { TEACHER_COURSES }

/** Adresse d'un cours ou d'une leçon : /cours/… pour les cours du formateur, /parcours/… pour les ateliers. */
export function coursePath(target: Course | string, lessonId?: string) {
  const id = typeof target === 'string' ? target : target.id
  const item = typeof target === 'string' ? COURSES.find((entry) => entry.id === target) : target
  const base = item?.section === 'formateur' ? '/cours' : '/parcours'
  return lessonId ? `${base}/${id}/${lessonId}` : `${base}/${id}`
}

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
  return target.status === 'available' && !target.reference && module.lessons.length > 0
}
