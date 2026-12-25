// Pages « Approfondissement » et « Épreuves types », réservées à la Terminale et à la 3e.
// Clé = programme : "Tle" et "3e" (maths), "PC-Tle" et "PC-3e" (physique-chimie).
// Une clé absente (ou une liste vide) masque l'onglet. Changer const V dans index.html après toute modification.

// Banques de problèmes : exercices/approfondissement/<clé>.js
export const APPROFONDISSEMENT = {
  Tle: "./approfondissement/Tle.js",
  "3e": "./approfondissement/3e.js",
  "PC-Tle": "./approfondissement/PC-Tle.js",
  "PC-3e": "./approfondissement/PC-3e.js",
};

// Épreuves : exercices/epreuves/<clé>/<slug>.js ; themes = une ligne qui résume le contenu.
// Ne pas renommer un slug en ligne : les notes déjà enregistrées s'y rapportent.
export const EPREUVES = {
  Tle: [
    { slug: "bac-1", titre: "Épreuve type n° 1", duree: 240, themes: "Pavé droit, contrôle de qualité, suite et Python, fonction avec logarithme" },
    { slug: "bac-2", titre: "Épreuve type n° 2", duree: 240, themes: "Médicament (équation différentielle, exponentielle), vrai ou faux, sommes de variables aléatoires, trajectoire dans l'espace" },
    { slug: "bac-3", titre: "Épreuve type n° 3 (sans calculatrice)", duree: 240, themes: "Suite d'intégrales, trigonométrie, dénombrement et probabilités, équation différentielle" },
    { slug: "bac-4", titre: "Épreuve type n° 4", duree: 240, themes: "Suites et modèles, probabilités conditionnelles, section d'un cube, logarithme et aires" },
  ],
  "3e": [
    { slug: "brevet-1", titre: "Épreuve type n° 1", duree: 120, themes: "Un week-end en montagne : Pythagore et Thalès, tarifs, statistiques, volumes" },
    { slug: "brevet-2", titre: "Épreuve type n° 2", duree: 120, themes: "La fête du collège : diviseurs, programme de calcul, translation, probabilités" },
    { slug: "brevet-3", titre: "Épreuve type n° 3", duree: 120, themes: "L'énergie et la lumière : trigonométrie, fonction affine, puissances de 10, boîtes à moustaches" },
    { slug: "brevet-4", titre: "Épreuve type n° 4", duree: 120, themes: "Le nouveau stade : Scratch, calcul littéral, sphère, vitesses" },
  ],
  "PC-Tle": [
    { slug: "sujet-1", titre: "Sujet type 1 : détartrer, secourir, garder au chaud", duree: 210, themes: "Acide faible, titrage, cinétique ; chute avec et sans parachute ; loi de Newton thermique" },
    { slug: "sujet-2", titre: "Sujet type 2 : observer la Terre, imiter la banane, dater l'eau", duree: 210, themes: "Satellite, lunette, photons, effet Doppler ; synthèse d'un ester ; radioactivité" },
    { slug: "sujet-3", titre: "Sujet type 3 : une fontaine, du cuivre et de la pluie", duree: 210, themes: "Bernoulli, projectile, décibels ; électrolyse, étalonnage ; circuit RC" },
  ],
  "PC-3e": [
    { slug: "sujet-1", titre: "Sujet type 1 : le phare et la mer", duree: 30, themes: "Lumière et son, mouvement et énergie, pH de l'eau de mer" },
    { slug: "sujet-2", titre: "Sujet type 2 : un trail en montagne", duree: 30, themes: "Vitesse, énergie potentielle, oxydation du fer, puissance" },
    { slug: "sujet-3", titre: "Sujet type 3 : un aquarium à la maison", duree: 30, themes: "Masse volumique, circuit en dérivation, coût de l'énergie, pH" },
    { slug: "sujet-4", titre: "Sujet type 4 : un vol en montgolfière", duree: 30, themes: "Masse volumique et forces, combustion, lecture de graphique" },
    { slug: "sujet-5", titre: "Sujet type 5 : une soirée de concert", duree: 30, themes: "Fréquence et niveau sonore, puissance électrique, dioxyde de carbone" },
  ],
};
