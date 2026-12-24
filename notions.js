// Notions de mathématiques par classe, d'après les programmes officiels
// (cycle 2, cycle 3, cycle 4, 2nde, 1re spécialité, Tle spécialité + maths expertes).
// Une notion = un chapitre du programme de l'année.
// Ne pas renommer une notion déjà utilisée : son identifiant dépend de son texte
// et les statuts enregistrés pour les élèves seraient perdus.

const CYCLE2_NOMBRES = ["Les nombres entiers", "Les quatre opérations", "Le calcul mental", "La résolution de problèmes"];

// Fichiers des notions de 3e (maths) : contenus/3e/<slug>.md et exercices/3e/<slug>.js
//   Nombres rationnels → nombres-rationnels
//   Puissances → puissances
//   Racine carrée → racine-carree
//   Multiples et diviseurs → multiples-diviseurs
//   Calcul littéral et algébrique → calcul-litteral
//   Repérage sur une droite et dans le plan → reperage
//   Représentation de l’espace → representation-espace
//   Triangles → triangles
//   Translations et vecteurs → translations-vecteurs
//   Statistiques → statistiques
//   Probabilités → probabilites
//   Proportionnalité → proportionnalite
//   Fonctions → fonctions
//   La pensée informatique → pensee-informatique
// Fichiers des notions de 1re (maths) : contenus/1re/<slug>.md et exercices/1re/<slug>.js
//   Suites numériques, modèles discrets → suites
//   Équations, fonctions polynômes du second degré → second-degre
//   Dérivation → derivation
//   Variations et courbes représentatives des fonctions → variations-courbes
//   Fonction exponentielle → exponentielle
//   Fonctions trigonométriques → trigonometrie
//   Calcul vectoriel et produit scalaire → produit-scalaire
//   Géométrie repérée → geometrie-reperee
//   Probabilités conditionnelles et indépendance → probabilites-conditionnelles
//   Variables aléatoires réelles → variables-aleatoires
//   Notion de liste → listes
//   Vocabulaire ensembliste et logique → logique
export const NOTIONS = {
  CP: [
    ["Nombres, calcul et résolution de problèmes", CYCLE2_NOMBRES],
    ["Grandeurs et mesures", ["Les longueurs", "Les masses", "La monnaie", "Le repérage dans le temps"]],
    ["Espace et géométrie", ["Les solides", "La géométrie plane", "Le repérage dans l’espace"]],
    ["Organisation et gestion de données", ["Organisation et gestion de données"]],
  ],
  CE1: [
    ["Nombres, calcul et résolution de problèmes", ["Les nombres entiers", "Les fractions", "Les quatre opérations", "Le calcul mental", "La résolution de problèmes"]],
    ["Grandeurs et mesures", ["Les longueurs", "Les masses", "La monnaie", "Le repérage dans le temps et les durées"]],
    ["Espace et géométrie", ["Les solides", "La géométrie plane", "Le repérage dans l’espace"]],
    ["Organisation et gestion de données", ["Organisation et gestion de données"]],
  ],
  CE2: [
    ["Nombres, calcul et résolution de problèmes", ["Les nombres entiers", "Les fractions", "Les quatre opérations", "Le calcul mental", "La résolution de problèmes"]],
    ["Grandeurs et mesures", ["Les longueurs", "Les masses", "Les contenances", "La monnaie", "Le repérage dans le temps et les durées"]],
    ["Espace et géométrie", ["Les solides", "La géométrie plane"]],
    ["Organisation et gestion de données", ["Organisation et gestion de données"]],
  ],
  CM1: [
    ["Nombres, calcul et résolution de problèmes", ["Les nombres entiers", "Les fractions", "Les nombres décimaux", "Le calcul mental", "Les quatre opérations", "La résolution de problèmes", "Algèbre"]],
    ["Grandeurs et mesures", ["Les longueurs", "Les masses", "Les contenances", "Les aires", "Les angles", "Le repérage dans le temps et les durées"]],
    ["Espace et géométrie", ["La géométrie plane", "Les solides", "Le repérage dans l’espace"]],
    ["Données et probabilités", ["Organisation et gestion de données", "Les probabilités"]],
    ["Proportionnalité", ["La proportionnalité"]],
    ["Pensée informatique", ["Initiation à la pensée informatique"]],
  ],
  CM2: [
    ["Nombres, calcul et résolution de problèmes", ["Les nombres entiers", "Les fractions", "Les nombres décimaux", "Le calcul mental", "Les quatre opérations", "La résolution de problèmes", "Algèbre"]],
    ["Grandeurs et mesures", ["Les aires", "Les angles", "Le repérage dans le temps et les durées"]],
    ["Espace et géométrie", ["La géométrie plane", "Les solides", "Déplacements dans l’espace"]],
    ["Données et probabilités", ["Organisation et gestion de données", "Les probabilités"]],
    ["Proportionnalité", ["La proportionnalité"]],
    ["Pensée informatique", ["Initiation à la pensée informatique"]],
  ],
  "6e": [
    ["Nombres, calcul et résolution de problèmes", ["Les nombres entiers et décimaux", "Les fractions", "Algèbre"]],
    ["Grandeurs et mesures", ["Les longueurs", "Les aires", "Les volumes", "Le repérage dans le temps et les durées"]],
    ["Espace et géométrie", ["Étude de configurations planes", "La vision dans l’espace"]],
    ["Données et probabilités", ["Organisation et gestion de données", "Les probabilités"]],
    ["Proportionnalité", ["La proportionnalité"]],
    ["Pensée informatique", ["Initiation à la pensée informatique"]],
  ],
  "5e": [
    ["Nombres et calculs", ["Opérations", "Nombres relatifs", "Nombres rationnels", "Puissances", "Calcul littéral et algébrique"]],
    ["Espace et géométrie", ["Repérage sur une droite et dans le plan", "Représentation de l’espace", "Transformations", "Angles", "Triangles", "Parallélogrammes"]],
    ["Données et probabilités", ["Statistiques", "Probabilités"]],
    ["Proportionnalité, fonctions", ["Proportionnalité", "Fonctions"]],
    ["Pensée informatique", ["La pensée informatique"]],
  ],
  "4e": [
    ["Nombres et calculs", ["Opérations sur les nombres relatifs", "Nombres rationnels", "Puissances", "Racine carrée", "Calcul littéral et algébrique"]],
    ["Espace et géométrie", ["Transformations", "Repérage sur une droite et dans le plan", "Représentation de l’espace", "Parallélogrammes et translations", "Triangles"]],
    ["Données et probabilités", ["Statistiques", "Probabilités"]],
    ["Proportionnalité, fonctions", ["Proportionnalité", "Fonctions"]],
    ["Pensée informatique", ["La pensée informatique"]],
  ],
  "3e": [
    ["Nombres et calculs", ["Nombres rationnels", "Puissances", "Racine carrée", "Multiples et diviseurs", "Calcul littéral et algébrique"]],
    ["Espace et géométrie", ["Repérage sur une droite et dans le plan", "Représentation de l’espace", "Triangles", "Translations et vecteurs"]],
    ["Données et probabilités", ["Statistiques", "Probabilités"]],
    ["Proportionnalité, fonctions", ["Proportionnalité", "Fonctions"]],
    ["Pensée informatique", ["La pensée informatique"]],
  ],
  "2nde": [
    ["Nombres et calculs", ["Manipuler les nombres réels", "Multiples, diviseurs et nombres premiers", "Calcul littéral"]],
    ["Géométrie", ["Vecteurs du plan", "Problèmes de géométrie", "Droites du plan"]],
    ["Fonctions", ["Fonctions de référence", "Représenter algébriquement et graphiquement les fonctions", "Variations et extremums"]],
    ["Statistiques et probabilités", ["Information chiffrée et statistique descriptive", "Modéliser le hasard, calculer des probabilités", "Échantillonnage"]],
    ["Algorithmique et programmation", ["Variables et instructions élémentaires", "Notion de fonction (programmation)"]],
    ["Vocabulaire ensembliste et logique", ["Vocabulaire ensembliste et logique"]],
  ],
  "1re": [
    ["Algèbre", ["Suites numériques, modèles discrets", "Équations, fonctions polynômes du second degré"]],
    ["Analyse", ["Dérivation", "Variations et courbes représentatives des fonctions", "Fonction exponentielle", "Fonctions trigonométriques"]],
    ["Géométrie", ["Calcul vectoriel et produit scalaire", "Géométrie repérée"]],
    ["Probabilités et statistiques", ["Probabilités conditionnelles et indépendance", "Variables aléatoires réelles"]],
    ["Algorithmique et programmation", ["Notion de liste"]],
    ["Vocabulaire ensembliste et logique", ["Vocabulaire ensembliste et logique"]],
  ],
  Tle: [
    ["Algèbre et géométrie", ["Combinatoire et dénombrement", "Vecteurs, droites et plans de l’espace", "Orthogonalité et distances dans l’espace", "Représentations paramétriques et équations cartésiennes"]],
    ["Analyse", ["Suites", "Limites des fonctions", "Compléments sur la dérivation", "Continuité des fonctions", "Fonction logarithme", "Fonctions sinus et cosinus", "Primitives, équations différentielles", "Calcul intégral"]],
    ["Probabilités", ["Succession d’épreuves indépendantes, schéma de Bernoulli", "Sommes de variables aléatoires", "Concentration, loi des grands nombres"]],
    ["Algorithmique et programmation", ["Notion de liste"]],
    ["Vocabulaire ensembliste et logique", ["Vocabulaire ensembliste et logique"]],
    ["Maths expertes : nombres complexes", ["Nombres complexes : point de vue algébrique", "Nombres complexes : point de vue géométrique", "Nombres complexes et trigonométrie", "Équations polynomiales", "Nombres complexes en géométrie"]],
    ["Maths expertes : arithmétique", ["Divisibilité et congruences", "PGCD, théorèmes de Bézout et de Gauss", "Nombres premiers"]],
    ["Maths expertes : graphes et matrices", ["Graphes", "Matrices et calcul matriciel", "Suites de matrices", "Chaînes de Markov"]],
  ],
};

// Notions de physique-chimie, par classe (programme de spécialité, voie générale).
// Clé de classe dans les listes de contenus et d'exercices : "PC-" + classe (ex. "PC-Tle", "PC-1re", "PC-2nde"),
// dossiers contenus/PC-Tle/, exercices/PC-Tle/, contenus/PC-1re/, exercices/PC-1re/. Mêmes règles : ne pas renommer une notion.
export const NOTIONS_PC = {
  // Fichiers des notions de 6e : contenus/PC-6e/<slug>.md et exercices/PC-6e/<slug>.js
  // Partie physique-chimie du programme de sciences et technologie du cycle 3 (attendus de fin de 6e), sans le vivant ni la technologie.
  //   Les matériaux et leurs propriétés → materiaux
  //   États de la matière et température → etats-temperature
  //   Mesurer une masse et un volume → masse-volume
  //   Comparer des matières : masse et volume → comparer-matieres
  //   Séparer les constituants d’un mélange → melanges-separation
  //   Dissoudre un solide dans l’eau → dissolution-saturation
  //   L’air et l’effet de serre → air-effet-serre
  //   Les transformations chimiques → transformations-chimiques
  //   Produits dangereux et sécurité → securite-chimie
  //   Mouvement et vitesse → mouvement-vitesse
  //   La Terre et les planètes → terre-planetes
  //   Les formes d’énergie et leurs conversions → formes-energie
  //   Les ressources en énergie → ressources-energie
  //   Lumière, ombres et phases de la Lune → lumiere-ombres
  //   Le jour, la nuit et les saisons → jour-nuit-saisons
  //   Le circuit électrique à une boucle → circuit-boucle
  //   Les signaux pour transmettre une information → signaux-information
  "6e": [
    ["Matière et mélanges", ["Les matériaux et leurs propriétés", "États de la matière et température", "Mesurer une masse et un volume", "Comparer des matières : masse et volume", "Séparer les constituants d’un mélange", "Dissoudre un solide dans l’eau", "L’air et l’effet de serre", "Les transformations chimiques", "Produits dangereux et sécurité"]],
    ["Mouvement et planètes", ["Mouvement et vitesse", "La Terre et les planètes"]],
    ["L’énergie", ["Les formes d’énergie et leurs conversions", "Les ressources en énergie"]],
    ["Lumière, électricité et information", ["Lumière, ombres et phases de la Lune", "Le jour, la nuit et les saisons", "Le circuit électrique à une boucle", "Les signaux pour transmettre une information"]],
  ],
  // Fichiers des notions de 5e : contenus/PC-5e/<slug>.md et exercices/PC-5e/<slug>.js
  // Répartition du cycle 4 : notions abordées dès la 5e, sans masse volumique, équations de réaction, forces ni lois de l’électricité (4e et 3e).
  //   Les états de la matière → etats-matiere
  //   Les changements d’état → changements-etat
  //   Mesurer une masse et un volume → masse-volume
  //   Corps purs et mélanges → corps-purs-melanges
  //   Séparer les constituants d’un mélange → separer-melange
  //   Dissolution et solubilité → dissolution-solubilite
  //   Premières transformations chimiques → premieres-transformations
  //   Le système solaire → systeme-solaire
  //   Décrire un mouvement → decrire-mouvement
  //   Actions et interactions → actions-interactions
  //   Sources et formes d’énergie → sources-energie
  //   Le circuit électrique → circuit-electrique
  //   Circuits en série et en dérivation → serie-derivation
  //   Premières mesures : intensité et tension → mesures-electriques
  //   Sources et propagation de la lumière → lumiere-propagation
  //   Ombres, phases de la Lune et éclipses → ombres-eclipses
  //   Produire et entendre un son → son
  "5e": [
    ["Organisation et transformations de la matière", ["Les états de la matière", "Les changements d’état", "Mesurer une masse et un volume", "Corps purs et mélanges", "Séparer les constituants d’un mélange", "Dissolution et solubilité", "Premières transformations chimiques", "Le système solaire"]],
    ["Mouvement et interactions", ["Décrire un mouvement", "Actions et interactions"]],
    ["L’énergie, ses transferts et ses conversions", ["Sources et formes d’énergie", "Le circuit électrique", "Circuits en série et en dérivation", "Premières mesures : intensité et tension"]],
    ["Des signaux pour observer et communiquer", ["Sources et propagation de la lumière", "Ombres, phases de la Lune et éclipses", "Produire et entendre un son"]],
  ],
  // Fichiers des notions de 4e : contenus/PC-4e/<slug>.md et exercices/PC-4e/<slug>.js
  // Répartition du cycle 4 : notions étudiées dès la 4e ; l’atome, le pH, l’énergie cinétique et la puissance électrique restent en 3e.
  //   États de la matière et modèle particulaire → etats-particules
  //   Masse volumique → masse-volumique
  //   L’air et les gaz → air
  //   Atomes et molécules → atomes-molecules
  //   Transformations chimiques et équations de réaction → transformations-chimiques
  //   Combustions → combustions
  //   Vitesse et types de mouvement → vitesse-mouvements
  //   Interactions et forces → interactions-forces
  //   Transferts et conversions d’énergie → conversions-energie
  //   Intensité du courant électrique → intensite
  //   Tension électrique → tension
  //   Résistance électrique → resistance
  //   Vitesse du son et échos → vitesse-son
  //   Vitesse de la lumière → vitesse-lumiere
  "4e": [
    ["Organisation et transformations de la matière", ["États de la matière et modèle particulaire", "Masse volumique", "L’air et les gaz", "Atomes et molécules", "Transformations chimiques et équations de réaction", "Combustions"]],
    ["Mouvement et interactions", ["Vitesse et types de mouvement", "Interactions et forces"]],
    ["L’énergie, ses transferts et ses conversions", ["Transferts et conversions d’énergie", "Intensité du courant électrique", "Tension électrique", "Résistance électrique"]],
    ["Des signaux pour observer et communiquer", ["Vitesse du son et échos", "Vitesse de la lumière"]],
  ],
  // Fichiers des notions de 3e : contenus/PC-3e/<slug>.md et exercices/PC-3e/<slug>.js
  // Le programme est commun au cycle 4 (5e, 4e, 3e) : répartition pour la 3e d'après ses repères de progressivité.
  //   Constitution de l’atome → atome
  //   Ions, molécules et tableau périodique → ions-tableau-periodique
  //   Masse volumique → masse-volumique
  //   Transformations chimiques et conservation de la masse → transformations-chimiques
  //   Acidité, basicité et pH → ph
  //   Réactions entre acides et métaux → acides-metaux
  //   L’Univers et l’origine de la matière → univers
  //   Mouvement et vitesse → mouvement-vitesse
  //   Modéliser une action par une force → forces
  //   Gravitation universelle → gravitation
  //   Poids et masse → poids-masse
  //   Formes, transferts et conversions d’énergie → formes-energie
  //   Énergie cinétique et énergie potentielle → energie-cinetique-potentielle
  //   Lois de l’électricité → lois-electricite
  //   Résistance et loi d’Ohm → loi-ohm
  //   Puissance et énergie électriques → puissance-energie-electriques
  //   Signaux sonores → signaux-sonores
  //   Signaux lumineux et information → signaux-lumineux
  "3e": [
    ["Organisation et transformations de la matière", ["Constitution de l’atome", "Ions, molécules et tableau périodique", "Masse volumique", "Transformations chimiques et conservation de la masse", "Acidité, basicité et pH", "Réactions entre acides et métaux", "L’Univers et l’origine de la matière"]],
    ["Mouvement et interactions", ["Mouvement et vitesse", "Modéliser une action par une force", "Gravitation universelle", "Poids et masse"]],
    ["L’énergie, ses transferts et ses conversions", ["Formes, transferts et conversions d’énergie", "Énergie cinétique et énergie potentielle", "Lois de l’électricité", "Résistance et loi d’Ohm", "Puissance et énergie électriques"]],
    ["Des signaux pour observer et communiquer", ["Signaux sonores", "Signaux lumineux et information"]],
  ],
  // Fichiers des notions de 2nde : contenus/PC-2nde/<slug>.md et exercices/PC-2nde/<slug>.js
  //   Corps purs et mélanges → corps-purs-melanges
  //   Solutions aqueuses et concentration en masse → solutions-aqueuses
  //   Le noyau de l’atome → noyau-atome
  //   Cortège électronique et tableau périodique → cortege-electronique
  //   Ions, molécules et schéma de Lewis → ions-molecules
  //   Quantité de matière et mole → quantite-matiere
  //   Transformation physique → transformation-physique
  //   Transformation chimique → transformation-chimique
  //   Synthèse d’une espèce chimique → synthese-espece
  //   Transformation nucléaire → transformation-nucleaire
  //   Décrire un mouvement → decrire-mouvement
  //   Modéliser une action par une force → forces
  //   Principe d’inertie → principe-inertie
  //   Émission et perception d’un son → son
  //   Lumière et spectres → lumiere-spectres
  //   Réflexion et réfraction → reflexion-refraction
  //   Lentilles et vision → lentilles-vision
  //   Circuits électriques et capteurs → circuits-capteurs
  "2nde": [
    ["Constitution et transformations de la matière", ["Corps purs et mélanges", "Solutions aqueuses et concentration en masse", "Le noyau de l’atome", "Cortège électronique et tableau périodique", "Ions, molécules et schéma de Lewis", "Quantité de matière et mole", "Transformation physique", "Transformation chimique", "Synthèse d’une espèce chimique", "Transformation nucléaire"]],
    ["Mouvement et interactions", ["Décrire un mouvement", "Modéliser une action par une force", "Principe d’inertie"]],
    ["Ondes et signaux", ["Émission et perception d’un son", "Lumière et spectres", "Réflexion et réfraction", "Lentilles et vision", "Circuits électriques et capteurs"]],
  ],
  // Fichiers des notions de 1re : contenus/PC-1re/<slug>.md et exercices/PC-1re/<slug>.js
  //   Composition d’un système chimique → composition-systeme
  //   Oxydo-réduction → oxydoreduction
  //   Avancement d’une réaction → avancement
  //   Titrage colorimétrique → titrage-colorimetrique
  //   Schéma de Lewis, géométrie et polarité → lewis-polarite
  //   Cohésion, dissolution et solubilité → cohesion-solubilite
  //   Structure des entités organiques → structure-organique
  //   Synthèse d’espèces organiques → synthese-organique
  //   Combustions → combustions
  //   Interactions et champs → interactions-champs
  //   Fluide au repos → fluide-repos
  //   Mouvement d’un système → mouvement-systeme
  //   Énergie électrique → energie-electrique
  //   Énergie mécanique → energie-mecanique
  //   Ondes mécaniques → ondes-mecaniques
  //   Lentilles et images → lentilles-images
  //   Couleurs → couleurs
  //   Ondes électromagnétiques et photons → photons
  "1re": [
    ["Constitution et transformations de la matière", ["Composition d’un système chimique", "Oxydo-réduction", "Avancement d’une réaction", "Titrage colorimétrique", "Schéma de Lewis, géométrie et polarité", "Cohésion, dissolution et solubilité", "Structure des entités organiques", "Synthèse d’espèces organiques", "Combustions"]],
    ["Mouvement et interactions", ["Interactions et champs", "Fluide au repos", "Mouvement d’un système"]],
    ["L’énergie : conversions et transferts", ["Énergie électrique", "Énergie mécanique"]],
    ["Ondes et signaux", ["Ondes mécaniques", "Lentilles et images", "Couleurs", "Ondes électromagnétiques et photons"]],
  ],
  Tle: [
    ["Constitution et transformations de la matière", ["Transformations acide-base", "Analyse d’un système par des méthodes physiques", "Titrages", "Cinétique chimique", "Décroissance radioactive", "Sens d’évolution spontanée et piles", "Force des acides et des bases", "Électrolyse", "Synthèse organique"]],
    ["Mouvement et interactions", ["Décrire un mouvement", "Deuxième loi de Newton", "Mouvement dans un champ uniforme", "Mouvement dans un champ de gravitation", "Écoulement d’un fluide"]],
    ["L’énergie : conversions et transferts", ["Modèle du gaz parfait", "Premier principe de la thermodynamique", "Transferts thermiques"]],
    ["Ondes et signaux", ["Intensité sonore", "Diffraction", "Interférences", "Effet Doppler", "Lunette astronomique", "Effet photoélectrique et photons", "Circuit RC"]],
  ],
};

// Matières suivies. cle(classe) = clé de programme utilisée par idNotion et les listes.
export const MATIERES = {
  maths: { libelle: "Maths", notions: NOTIONS, cle: (classe) => classe },
  pc: { libelle: "Physique-chimie", notions: NOTIONS_PC, cle: (classe) => "PC-" + classe },
};

// Tous les programmes par clé : "CP" … "Tle" (maths), "PC-1re", "PC-Tle" (physique-chimie).
export const PROGRAMMES = { ...NOTIONS };
for (const [classe, domaines] of Object.entries(NOTIONS_PC)) PROGRAMMES["PC-" + classe] = domaines;

// Identifiant stable d'une notion : classe + domaine + intitulé, simplifiés.
export function idNotion(classe, domaine, notion) {
  return [classe, domaine, notion].join("|").normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9|]+/g, "-");
}

export const STATUTS = [
  { v: "non_vue", libelle: "Non vue" },
  { v: "en_cours", libelle: "En cours" },
  { v: "acquise", libelle: "Acquise" },
];
