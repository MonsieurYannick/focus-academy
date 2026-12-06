// Quiz des « Cours du formateur ». Importé uniquement par worker/content.ts : les réponses
// et explications ne doivent jamais arriver dans le code client.
import type { QuizQuestion } from './types'

const q = (question: string, choices: string[], answer: number, explanation: string): QuizQuestion => ({ question, choices, answer, explanation })

const FONDATIONS: Record<string, QuizQuestion[]> = {
  lumiere: [
    q('Vous reculez une lampe de 1 m à 2 m du sujet. Que devient l’éclairement ?', ['Il baisse d’environ 10 %', 'Il est divisé par 2 (−1 IL)', 'Il est divisé par 4 (−2 IL)', 'Il ne change pas'], 2, 'Loi de l’inverse du carré : doubler la distance divise l’éclairement par 4, soit −2 IL.'),
    q('Qu’est-ce qui rend une lumière douce ?', ['Sa puissance', 'Sa couleur chaude', 'Une grande taille relative de la source par rapport au sujet', 'Une source très éloignée'], 2, 'La dureté dépend de la taille relative de la source : grande source = ombres à bord flou. Le soleil, très éloigné, se comporte comme une petite source dure.'),
    q('Une scène présente 14 IL d’écart et votre capteur en enregistre 12. Que faites-vous ?', ['Rien : l’appareil s’adapte comme l’œil', 'Vous choisissez ce que vous sacrifiez (ombres ou hautes lumières), ou vous modifiez la scène', 'Vous montez les ISO', 'Vous passez en JPEG'], 1, 'Le capteur ne peut pas tout ranger : il faut sacrifier une partie, ou éclairer, filtrer, faire deux expositions.'),
    q('Pourquoi un objet blanc à l’ombre sort-il bleuté sur la photo alors que vous le voyiez blanc ?', ['Le capteur est défectueux', 'L’œil compense la couleur de la lumière, l’appareil enregistre la couleur réelle', 'L’objectif ajoute du bleu', 'C’est un effet du JPEG'], 1, 'Le cerveau fait une balance des blancs automatique ; l’appareil enregistre la lumière bleutée de l’ombre telle qu’elle est.'),
    q('Un capteur de 50 mégapixels comparé à un 25 mégapixels de même taille :', ['Est deux fois meilleur en basse lumière', 'Permet de plus grands tirages, mais ses photosites plus petits ne l’avantagent pas en basse lumière', 'Donne des couleurs plus justes', 'Supprime le bruit'], 1, 'Le nombre de pixels décide de la taille de tirage possible, pas de la qualité en basse lumière ni de la beauté de l’image.'),
  ],
  materiel: [
    q('Quelle différence d’architecture distingue un hybride d’un reflex ?', ['L’hybride n’a pas de capteur', 'L’hybride n’a pas de miroir : la lumière arrive toujours sur le capteur et le viseur est électronique', 'Le reflex n’a pas d’objectif interchangeable', 'L’hybride n’enregistre que des JPEG'], 1, 'Sans miroir, l’AF est calculé sur le capteur et le viseur électronique affiche exposition, zébras et focus peaking.'),
    q('Pourquoi peut-on monter un objectif de reflex sur un hybride avec une simple bague ?', ['Parce que les marques sont compatibles', 'Parce que le tirage du reflex est plus long : la bague comble la différence', 'Parce que l’hybride a un capteur plus grand', 'On ne peut pas'], 1, 'Le tirage mécanique d’un reflex (44 à 52 mm) est plus long que celui d’un hybride (16 à 20 mm) : la bague n’est qu’un tube. L’inverse est impossible sans lentille correctrice.'),
    q('Une vidéo 4K à 200 Mb/s représente quel débit d’écriture ?', ['200 Mo/s', '100 Mo/s', '25 Mo/s', '8 Mo/s'], 2, 'Mb/s ÷ 8 = Mo/s : 200 ÷ 8 = 25 Mo/s, soit environ 85 minutes sur une carte de 128 Go.'),
    q('Quelle est la meilleure protection contre les champignons sur les optiques en climat humide ?', ['Un filtre UV', 'Une boîte fermée avec gel de silice, ou une armoire sèche', 'Laisser l’objectif au soleil', 'Le ranger dans un sac de transport'], 1, 'L’humidité permanente est la première cause de destruction des objectifs ; gel de silice régénéré ou armoire sèche.'),
    q('Selon le cours, quel est le véritable investissement de long terme ?', ['Le boîtier', 'La monture et les objectifs', 'La carte mémoire', 'Le sac'], 1, 'On change de boîtier plusieurs fois, d’objectifs rarement : la monture est une décision de dix ans.'),
  ],
  exposition: [
    q('Combien d’IL séparent f/2.8 de f/8 ?', ['1 IL', '2 IL', '3 IL', '5 IL'], 2, '2.8 → 4 → 5.6 → 8 : trois crans entiers, soit 3 IL.'),
    q('En basse lumière, dans quel ordre le professionnel arbitre-t-il ?', ['ISO, puis ouverture, puis vitesse', 'Vitesse, puis ouverture, puis ISO', 'Ouverture, puis ISO, puis vitesse', 'Peu importe'], 1, 'On vérifie d’abord que la vitesse est tenable, puis on ouvre, et on monte l’ISO en dernier.'),
    q('Vous photographiez une plage de sable clair en mesure matricielle. Que fait l’appareil ?', ['Il surexpose', 'Il sous-expose : il veut rendre le sable gris', 'Il expose parfaitement', 'Il passe en noir et blanc'], 1, 'Le posemètre vise un gris à 18 % : il assombrit ce qui est clair. Corrigez de +1 à +2 IL.'),
    q('Pourquoi « exposer à droite » en RAW réduit-il le bruit ?', ['Parce que l’ISO baisse automatiquement', 'Parce que les tons sont décrits avec plus de niveaux, dans la partie la plus riche du fichier', 'Parce que l’image est plus claire à l’écran', 'Parce que le JPEG est meilleur'], 1, 'En RAW, les tons clairs disposent de beaucoup plus de niveaux : en exposant à droite sans écrêter, on obtient moins de bruit après correction.'),
    q('Pour filmer à 1/50 s et f/2.8 en plein soleil, que vous faut-il ?', ['Monter l’ISO', 'Un filtre ND (par exemple ND 1.8) ou un ND variable', 'Un polarisant suffit toujours', 'Rien de particulier'], 1, 'Il y a de l’ordre de 6 à 7 IL de trop : seul un ND dense ou un ND variable permet de garder ces réglages.'),
  ],
  nettete: [
    q('Le fond est net et le sujet flou. Quelle est la cause la plus probable ?', ['Bougé de l’appareil', 'Mouvement du sujet', 'Diffraction', 'Lentille sale'], 1, 'Le bougé de l’appareil rend toute l’image floue ; un sujet flou sur fond net indique son mouvement.'),
    q('Quels sont les quatre facteurs de la profondeur de champ ?', ['Ouverture, vitesse, ISO, focale', 'Ouverture, distance du sujet, focale, taille du capteur', 'Focale, balance des blancs, distance, ISO', 'Vitesse, distance, capteur, mesure'], 1, 'Ouverture, distance, focale, format : quatre facteurs, et quatre seulement.'),
    q('À quoi sert l’hyperfocale ?', ['À flouter le fond', 'À rendre net de la moitié de la distance de mise au point jusqu’à l’infini', 'À mesurer la lumière', 'À stabiliser l’image'], 1, 'C’est l’outil du paysage et de l’architecture : net de H/2 à l’infini.'),
    q('Vous faites le point sur l’œil puis recadrez à f/1.4, très près du sujet. Que risquez-vous ?', ['Rien', 'Un décalage du plan net : l’œil n’est plus net', 'Une surexposition', 'Du bruit'], 1, 'En pivotant, le plan net se déplace (erreur de cosinus) : déplacez plutôt le collimateur.'),
    q('Pourquoi tourne-t-on souvent la fiction en mise au point manuelle ?', ['Parce que l’AF est interdit', 'Pour éviter les « pompages » de l’AF en pleine prise', 'Pour gagner de la lumière', 'Pour réduire le bruit'], 1, 'L’AF continu peut décrocher et chercher : en fiction, on prépare et répète le changement de point à la main.'),
  ],
  composition: [
    q('Dans un portrait, que place-t-on sur un point fort de la règle des tiers ?', ['Le menton', 'L’œil', 'Le centre de la tête', 'Les mains'], 1, 'On place l’œil (le plus proche) sur un point fort, et on laisse de l’espace du côté où le sujet regarde.'),
    q('Qu’est-ce qu’une « fusion » à éviter ?', ['Deux images assemblées', 'Un poteau ou un arbre qui semble sortir de la tête du sujet', 'Un fondu enchaîné', 'Un mélange de lumières'], 1, 'Un déplacement de 30 cm suffit souvent à faire disparaître ces éléments parasites.'),
    q('Quel procédé de profondeur est le plus efficace et le plus sous-utilisé selon le cours ?', ['Le flou de bougé', 'Le premier plan', 'Le format carré', 'La balance des blancs'], 1, 'Un élément au premier plan, même flou, fait entrer le spectateur dans l’espace.'),
    q('Centrer un sujet est :', ['Toujours une faute', 'Un choix légitime quand il exprime frontalité, symétrie ou autorité', 'Obligatoire en portrait', 'Interdit en vidéo'], 1, 'Centrez par décision, jamais par confort : le centrage dit « regarde-moi ».'),
    q('En vidéo, comment doit se terminer un panoramique ?', ['N’importe où', 'Sur un cadre composé', 'Sur un plan flou', 'Sur le ciel'], 1, 'Un mouvement de caméra commence et finit sur une composition, jamais « au milieu de rien ».'),
  ],
  couleur: [
    q('Vous réglez la balance sur 3 200 K sous un soleil à 5 500 K. L’image tire vers :', ['L’orange', 'Le bleu', 'Le vert', 'Elle reste neutre'], 1, 'L’appareil compense une lumière qu’il croit orangée en ajoutant du bleu.'),
    q('Pourquoi éviter la balance des blancs automatique pour une série de mariage ?', ['Elle est toujours fausse', 'Elle change d’une image à l’autre et rend la série incohérente', 'Elle est interdite en RAW', 'Elle consomme la batterie'], 1, 'L’AWB est souvent bonne image par image, mais varie dans une rafale : impossible à raccorder proprement.'),
    q('Quel IRC viser pour photographier des peaux ou des produits ?', ['Plus de 50', 'Plus de 80', 'Plus de 95', 'L’IRC n’a pas d’importance'], 2, 'Au-dessous, les carnations deviennent grisâtres ou verdâtres et se corrigent mal.'),
    q('Une image exportée en Adobe RVB sur le web paraît souvent :', ['Plus saturée', 'Désaturée', 'Plus nette', 'Identique'], 1, 'Le web suppose du sRVB : un fichier Adobe RVB mal converti paraît terne.'),
    q('Face à un intérieur éclairé par des tubes, une fenêtre et une lampe, quelle stratégie n’est PAS proposée ?', ['Éliminer les sources parasites', 'Aligner avec des gélatines', 'Assumer le mélange', 'Monter l’ISO pour neutraliser les couleurs'], 3, 'L’ISO ne change pas la couleur de la lumière : on élimine, on aligne, ou on assume.'),
  ],
  genres: [
    q('Quel schéma d’éclairage dessine un triangle de lumière sur la joue ombrée ?', ['Papillon', 'Boucle', 'Rembrandt', 'Split'], 2, 'Le triangle lumineux sous l’œil, côté ombre, est la signature du Rembrandt.'),
    q('Quelle est la méthode de la photo de rue proposée par le cours ?', ['Courir après les images', 'Repérer un lieu, attendre, rafaler au bon moment, penser en série', 'Toujours photographier au flash', 'Ne jamais cadrer à l’avance'], 1, 'Repérage, attente, rafale contrôlée, série : la préméditation plutôt que la course.'),
    q('À 20 mm, combien de temps pouvez-vous poser avant que les étoiles ne filent (règle des 500) ?', ['5 s', '25 s', '100 s', '500 s'], 1, '500 ÷ 20 = 25 secondes.'),
    q('Pour un fond blanc pur de packshot, on expose le fond :', ['Au même niveau que le produit', 'Environ 1 IL au-dessus du sujet', '3 IL sous le sujet', 'Sans lumière'], 1, 'Un fond environ 1 IL plus clair donne un blanc à 255, facile à détourer, sans surexposer le produit.'),
    q('Quand faut-il valider la liste des photos de groupe d’un mariage ?', ['Pendant le vin d’honneur', 'Par écrit avec le client, environ 48 h avant', 'Après le mariage', 'Jamais : on improvise'], 1, 'C’est le seul moment purement logistique de la journée ; une liste préparée fait gagner des heures.'),
  ],
}

const POSTPRODUCTION: Record<string, QuizQuestion[]> = {
  'flux-raw': [
    q('Pourquoi dit-on qu’un RAW n’est pas une image ?', ['Parce qu’il est en noir et blanc', 'Parce qu’il contient des données linéaires du capteur qu’un logiciel doit interpréter (dématriçage, couleur, courbe)', 'Parce qu’il ne contient pas de métadonnées', 'Parce qu’il est compressé'], 1, 'Le RAW est une « partition » : une valeur par photosite sous une mosaïque de filtres, que le dématriceur transforme en image.'),
    q('Que dit la règle 3-2-1 ?', ['3 cartes, 2 boîtiers, 1 objectif', '3 copies, sur 2 supports de nature différente, dont 1 hors site', '3 sauvegardes par jour', '3 disques identiques achetés ensemble'], 1, 'Exemple : disque de travail + disque de sauvegarde à la maison + cloud.'),
    q('Vous perdez votre catalogue Lightroom, mais pas vos RAW. Que perdez-vous ?', ['Rien', 'Le tri, les réglages, les mots-clés et les collections', 'Uniquement les aperçus', 'Les fichiers RAW eux-mêmes'], 1, 'Le catalogue contient tout le travail : le sauvegarder est aussi vital que sauvegarder les fichiers.'),
    q('Dans le protocole d’import, quand formate-t-on la carte ?', ['Avant l’import', 'Pendant l’import, pour gagner du temps', 'Après confirmation que les deux sauvegardes sont lisibles, et dans l’appareil', 'Jamais'], 2, 'Copier, vérifier, renommer, renseigner, sauvegarder, puis seulement formater, dans l’appareil.'),
    q('Quel est le principal défaut d’un nom de fichier comme DSC_0423.JPG ?', ['Il est trop long', 'Il ne contient aucune information : impossible de retrouver l’image par recherche', 'Il n’est pas lisible par Windows', 'Il abîme la qualité'], 1, 'Une convention date_lieu_client_type_numéro permet de retrouver une image en quelques secondes.'),
  ],
  developpement: [
    q('Pourquoi le même RAW s’ouvre-t-il différemment selon le logiciel ?', ['Le fichier est abîmé', 'Profil, courbe de base, réduction du bruit et accentuation par défaut diffèrent d’un logiciel à l’autre', 'Les écrans sont différents', 'Ce n’est pas possible'], 1, 'Le RAW est interprété : chaque dématriceur fait ses propres choix par défaut.'),
    q('Quel est l’ordre logique des premières corrections ?', ['Saturation, contraste, exposition', 'Profil, balance des blancs, exposition, hautes lumières/ombres, blancs/noirs, contraste', 'Netteté, bruit, recadrage', 'Color grading, puis balance des blancs'], 1, 'On part du rendu de base et de la couleur juste avant de placer les tonalités.'),
    q('Pourquoi préférer le dodge & burn au lissage de la peau ?', ['Il est plus rapide', 'Il sculpte les volumes en conservant la texture, alors que le lissage la détruit', 'Il supprime les rides automatiquement', 'Il augmente la saturation'], 1, 'La peau doit rester crédible à 100 % comme à 25 %.'),
    q('Dans une image de reportage, retirer une personne gênante est :', ['Une retouche normale', 'Une falsification', 'Une correction d’objectif', 'Obligatoire'], 1, 'On retire l’accidentel (poussière, câble), jamais le substantiel dans une image documentaire.'),
    q('Pourquoi faire un focus stacking à f/5.6–f/8 plutôt qu’une seule image à f/22 ?', ['Pour aller plus vite', 'Parce qu’à f/22 la diffraction dégrade toute l’image', 'Parce que f/22 donne moins de profondeur de champ', 'Parce que le stacking est obligatoire en macro'], 1, 'L’empilement combine des images nettes prises à une ouverture moyenne, sans la perte due à la diffraction.'),
  ],
  'couleur-pro': [
    q('Par quoi commence une retouche couleur professionnelle ?', ['Un preset', 'Le color grading', 'La correction : profil, balance des blancs, exposition', 'La saturation'], 2, 'Corriger avant de styliser : un blanc crédible et une exposition saine d’abord.'),
    q('Quelle est la différence entre le TSL et le color grading ?', ['Aucune', 'Le TSL modifie une couleur déjà présente ; le color grading ajoute une couleur selon la luminosité (ombres, tons moyens, hautes lumières)', 'Le TSL ne fonctionne qu’en noir et blanc', 'Le color grading ne touche que la peau'], 1, 'Le TSL pour corriger, le color grading pour styliser.'),
    q('Pour une peau plus lumineuse sans la rendre orange, vous montez plutôt :', ['La saturation orange', 'La luminance orange', 'La saturation globale', 'La température'], 1, 'La peau vit entre rouge et orange : la luminance l’éclaire sans la saturer.'),
    q('Dans un portrait de mariage, où garde-t-on une saturation très faible (souvent sous 8) dans le color grading ?', ['Les ombres', 'Les tons moyens, là où vit la peau', 'Les hautes lumières', 'Nulle part'], 1, 'Les ombres et les hautes lumières portent l’ambiance ; les tons moyens se touchent à peine.'),
    q('Sur une série de concert sous des LED changeantes, que ne faut-il pas synchroniser sans vérifier chaque image ?', ['La courbe', 'Le TSL', 'La température et l’exposition', 'Le color grading'], 2, 'On synchronise le style (courbe, TSL, grading, calibration), puis on corrige la lumière image par image.'),
    q('Dans Capture One, quel outil correspond au color grading de Lightroom ?', ['Color Editor Basic', 'Color Balance (3-Way)', 'Levels', 'Film Curve'], 1, 'Color Balance colore ombres, tons moyens et hautes lumières ; le Color Editor correspond au TSL.'),
  ],
}

const VIDEO: Record<string, QuizQuestion[]> = {
  langage: [
    q('Que montre l’effet Koulechov ?', ['Qu’un zoom est plus expressif qu’un travelling', 'Que le sens d’un plan dépend des plans qui l’entourent : le montage crée l’émotion', 'Que le son compte plus que l’image', 'Qu’il faut toujours commencer par un gros plan'], 1, 'Le même visage neutre paraît affamé, triste ou désirant selon le plan qui le précède.'),
    q('Deux personnes discutent. Pourquoi ne franchit-on pas l’axe par une coupe ?', ['Parce que c’est interdit par la loi', 'Parce qu’elles sembleraient regarder du même côté : la géographie devient incompréhensible', 'Parce que la lumière change', 'Parce que le son se décale'], 1, 'Pour changer de côté : un mouvement visible qui traverse la ligne, ou un plan neutre sur l’axe.'),
    q('Entre deux plans successifs du même sujet, que faut-il changer pour éviter un saut visuel ?', ['La balance des blancs', 'L’angle d’au moins 30° ou l’échelle de plan', 'La cadence', 'Rien'], 1, 'C’est la règle des 30°.'),
    q('Qu’est-ce qu’un L-cut ?', ['Une coupe en forme de L dans l’image', 'Le son du plan précédent continue sur l’image du plan suivant', 'Le son du plan suivant commence avant son image', 'Un fondu au noir'], 1, 'Le J-cut est l’inverse : on entend le plan suivant avant de le voir.'),
    q('Pourquoi demande-t-on à la personne interviewée de redire ses phrases clés en entier ?', ['Pour l’entraîner', 'Parce qu’au montage on n’a que les réponses : une phrase doit se comprendre sans la question', 'Pour remplir le temps', 'Pour tester le micro'], 1, 'Une réponse qui commence par « oui, mais… » ne s’utilise pas seule.'),
  ],
  tournage: [
    q('Pourquoi tourner à 25 i/s en Afrique francophone ou en Europe ?', ['C’est plus net', 'Le réseau électrique est en 50 Hz : on évite le scintillement des lampes et des LED', 'Les fichiers sont plus légers', 'C’est obligatoire sur YouTube'], 1, 'À 30 i/s sous un éclairage en 50 Hz, des bandes défilent et la luminosité varie.'),
    q('À 25 i/s, quelle vitesse donne la règle des 180° ?', ['1/25 s', '1/50 s', '1/100 s', '1/250 s'], 1, 'Vitesse = 1 / (2 × cadence) = 1/50 s.'),
    q('Comment tenir 1/50 s à f/2.8 en plein soleil ?', ['Monter les ISO', 'Avec un filtre ND (ND 1.8 ou variable)', 'Avec un polarisant seul', 'En passant à 60 i/s'], 1, 'Sans ND, il faudrait fermer vers f/16 et perdre le flou d’arrière-plan.'),
    q('Pour un ralenti ×4 livré en 25 i/s, vous tournez à :', ['50 i/s', '100 i/s, vers 1/200 s', '120 i/s à 1/50 s', '30 i/s'], 1, '100 ÷ 25 = 4, et la vitesse suit la nouvelle cadence.'),
    q('Pourquoi garder une piste audio sur la caméra quand le son est enregistré à part ?', ['Elle est meilleure', 'Pour synchroniser au montage et sauver la prise si l’enregistreur a un problème', 'Pour la musique', 'Ce n’est pas utile'], 1, 'Le son témoin permet aussi la synchronisation automatique par forme d’onde.'),
  ],
  son: [
    q('Quel niveau viser en crête pour une voix enregistrée en 24 bits ?', ['0 dBFS', 'Environ −12 dBFS', '−40 dBFS', '+6 dBFS'], 1, 'La marge absorbe les rires et les éclats ; le 24 bits évite tout bruit après normalisation.'),
    q('Quel est le premier facteur de qualité d’une prise de son ?', ['Le prix du micro', 'La distance entre le micro et la bouche', 'Le logiciel de montage', 'La fréquence d’échantillonnage'], 1, 'Chaque doublement de distance fait perdre environ 6 dB de voix face à l’ambiance.'),
    q('Dans une pièce qui résonne, quel micro éviter pour une interview ?', ['Le micro cravate', 'Le micro canon', 'Le cardioïde sur perche', 'L’hypercardioïde'], 1, 'Le canon capte mal en intérieur réverbérant : on préfère un cardioïde sur perche ou un cravate.'),
    q('Qu’est-ce qu’on ne peut PAS réparer au montage ?', ['Un bruit de climatisation', 'Un ronflement à 50 Hz', 'Le vent dans le micro et la saturation numérique', 'Un décalage constant entre le son et l’image'], 2, 'Le vent et la saturation se refont ou se couvrent ; le reste se répare plus ou moins bien.'),
    q('Quel volume final viser pour YouTube ?', ['−23 LUFS', '−14 LUFS', '−8 LUFS', '0 LUFS'], 1, '−16 LUFS pour Apple Podcasts, −23 LUFS pour la télévision européenne (EBU R128).'),
  ],
  'eclairage-video': [
    q('Qu’est-ce qui rend une lumière douce ?', ['Sa couleur', 'Une grande taille apparente de la source par rapport au sujet', 'Sa puissance', 'Le nombre de projecteurs'], 1, 'Diffuser, rapprocher ou renvoyer sur une grande surface blanche agrandit la source.'),
    q('Quel est le rôle du contre-jour dans un éclairage trois points ?', ['Éclairer le visage', 'Détacher le sujet du fond par un liseré lumineux', 'Remplir les ombres', 'Changer la couleur'], 1, 'La clé donne la direction, le remplissage règle le contraste, le contre-jour sépare du fond.'),
    q('Où placer une peau claire au waveform ?', ['20 à 30 IRE', '60 à 70 IRE', '95 à 100 IRE', 'Peu importe'], 1, 'Peaux mates : 45 à 55 IRE ; hautes lumières sous 95 IRE.'),
    q('Qu’est-ce qu’une lumière motivée ?', ['Une lumière très forte', 'Une lumière dont la source est justifiée dans la scène (fenêtre, lampe, néon)', 'Une lumière colorée', 'Une lumière automatique'], 1, 'Elle rend l’image crédible et décide de la direction de l’éclairage.'),
    q('Quel objet est indispensable pour aligner plusieurs caméras en couleur ?', ['Un trépied', 'Une charte (de blanc ou de couleurs) filmée par toutes les caméras', 'Un micro', 'Un filtre ND'], 1, 'Au montage, la charte permet d’égaliser les caméras en quelques minutes.'),
  ],
}

const EXPERT: Record<string, QuizQuestion[]> = {
  montage: [
    q('À quoi servent les proxys ?', ['À améliorer la qualité finale', 'À monter avec des fichiers légers sur un ordinateur modeste ; l’export reprend les originaux', 'À remplacer les sauvegardes', 'À étalonner plus vite'], 1, 'ProRes Proxy, DNxHR LB ou H.264 1080p : le logiciel substitue les originaux à l’export.'),
    q('Quel est l’ordre de la méthode du premier assemblage ?', ['Étalonner, puis monter', 'Tout assembler, éliminer 20 à 30 %, affiner, puis étalonner', 'Peaufiner le début, puis la suite', 'Poser la musique en dernier'], 1, 'On vérifie que le film tient debout avant de le peaufiner.'),
    q('Sur le vectorscope, où se placent des carnations correctes ?', ['Au centre', 'Sur une ligne oblique entre le rouge et le jaune', 'Sur l’axe bleu', 'N’importe où'], 1, 'C’est la ligne des peaux : on corrige les dérives avant toute retouche esthétique.'),
    q('Quelle transition utiliser par défaut ?', ['Le fondu enchaîné', 'La coupe franche', 'Le balayage', 'Le fondu au noir'], 1, 'Le fondu au noir marque une fin de chapitre, une ou deux fois par film au plus.'),
    q('Pourquoi exporter un master avant les déclinaisons ?', ['Pour gagner du temps de rendu', 'Pour que toutes les versions viennent de la meilleure qualité, sans oubli ni réglage divergent', 'Parce que YouTube l’exige', 'Ce n’est pas utile'], 1, 'On décline ensuite YouTube, vertical, version courte… depuis ce master.'),
  ],
  motion: [
    q('Quelle taille minimale pour un titre vidéo ?', ['1 % de la hauteur', 'Environ 5 % de la hauteur de l’image', '20 % de la hauteur', 'Peu importe'], 1, '2,5 % pour un sous-titre, avec 10 % de marge de sécurité.'),
    q('Pourquoi une animation sans « ease in / ease out » paraît-elle amateur ?', ['Elle est trop lente', 'Rien ne bouge à vitesse constante dans la nature : le mouvement paraît mécanique', 'Elle est trop colorée', 'Elle consomme plus de mémoire'], 1, 'On règle les accélérations dans l’éditeur de courbes.'),
    q('Quelle est la première cause d’une incrustation sur fond vert ratée ?', ['Le logiciel', 'Un fond mal éclairé, irrégulier', 'La couleur des yeux', 'La cadence'], 1, 'Viennent ensuite un sujet trop près du fond, le flou de mouvement, des vêtements verts, le 4:2:0.'),
    q('Qu’est-ce que le « spill » ?', ['Un bruit de fond', 'Le débordement de la couleur du fond sur les contours du sujet', 'Une transition', 'Un type de police'], 1, 'On le traite avec un suppresseur, une légère désaturation des contours et un resserrement du masque.'),
    q('Quel outil permet de remplacer l’image d’un écran de téléphone qui bouge ?', ['La stabilisation', 'Le suivi planaire', 'Le fondu', 'La LUT'], 1, 'Le suivi planaire suit une surface et sa perspective.'),
  ],
  metier: [
    q('Comment calcule-t-on un coût journalier minimum ?', ['Prix des concurrents ÷ 2', 'Coût annuel de fonctionnement ÷ environ 180 jours facturables', 'Coût annuel ÷ 365', 'Prix du boîtier ÷ 30'], 1, 'On ne facture pas tous les jours : administration, prospection, formation, pannes.'),
    q('Un boîtier à 1 500 000 F CFA, amorti sur 3 ans et utilisé 40 jours par an, coûte par jour d’utilisation environ :', ['1 250 F CFA', '12 500 F CFA', '41 000 F CFA', '500 000 F CFA'], 1, '1 500 000 ÷ (3 × 40) = 12 500 F CFA.'),
    q('Quelle est l’erreur commerciale numéro un selon le cours ?', ['Un devis trop détaillé', 'Les corrections illimitées', 'Un acompte trop élevé', 'Un portfolio trop court'], 1, 'Deux séries de corrections incluses, pas plus, et le reste facturé.'),
    q('Votre client a payé la prestation. Peut-il utiliser les images pour tout, partout, sans limite ?', ['Oui, il a payé', 'Non : il a le droit d’usage prévu par écrit (supports, durée, territoire)', 'Oui, sauf à la télévision', 'Seulement s’il les retouche'], 1, 'Payer une prestation ne rend pas propriétaire des droits : on cède ou on licencie un usage précis.'),
    q('Pour diffuser à des fins commerciales l’image d’un mineur, il faut :', ['Rien de particulier', 'L’autorisation écrite des parents', 'Flouter les adultes', 'Une simple autorisation orale de l’enfant'], 1, 'Autorisation parentale obligatoire, et un refus se respecte immédiatement.'),
  ],
}

export const TEACHER_QUIZZES: Record<string, Record<string, QuizQuestion[]>> = {
  'formateur-fondations': FONDATIONS,
  'formateur-postproduction': POSTPRODUCTION,
  'formateur-video': VIDEO,
  'formateur-expert': EXPERT,
}
