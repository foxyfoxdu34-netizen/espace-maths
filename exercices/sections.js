// Pages « Approfondissement » et « Épreuves types », réservées à la Terminale et à la 3e.
// Clé = programme : "Tle" et "3e" (maths), "PC-Tle" et "PC-3e" (physique-chimie).
// Une clé absente (ou une liste vide) masque l'onglet. Changer const V dans index.html après toute modification.

// Banques de problèmes : exercices/approfondissement/<clé>.js
export const APPROFONDISSEMENT = {
  // Tle: "./approfondissement/Tle.js",
  // "3e": "./approfondissement/3e.js",
  // physique-chimie : "PC-Tle": "./approfondissement/PC-Tle.js", "PC-3e": "./approfondissement/PC-3e.js",
};

// Épreuves : exercices/epreuves/<clé>/<slug>.js ; themes = une ligne qui résume le contenu.
// Ne pas renommer un slug en ligne : les notes déjà enregistrées s'y rapportent.
export const EPREUVES = {
  Tle: [
  ],
  "3e": [
  ],
  "PC-Tle": [
  ],
  "PC-3e": [
  ],
};
