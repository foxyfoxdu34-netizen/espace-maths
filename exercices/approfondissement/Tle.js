// Approfondissement, Terminale (maths) : problèmes longs qui mélangent les notions, parfois au-delà du programme.
import analyse from "./Tle-analyse.js";
import autres from "./Tle-autres.js";
import expertes from "./Tle-expertes.js";

const c = (libelle, notion) => ({ libelle, notion });
const competences = {
  suites: c("Étudier une suite", "Suites"),
  ln: c("Utiliser le logarithme", "Fonction logarithme"),
  integrale: c("Calculer une intégrale", "Calcul intégral"),
  equadiff: c("Résoudre une équation différentielle", "Primitives, équations différentielles"),
  derivation: c("Optimiser avec une dérivée", "Compléments sur la dérivation"),
  optimiser: c("Utiliser une inégalité de convexité", "Compléments sur la dérivation"),
  continuite: c("Encadrer la solution d'une équation", "Continuité des fonctions"),
  denombrement: c("Dénombrer", "Combinatoire et dénombrement"),
  bernoulli: c("Répéter des épreuves indépendantes", "Succession d’épreuves indépendantes, schéma de Bernoulli"),
  sommes: c("Espérance et variance d'une somme", "Sommes de variables aléatoires"),
  concentration: c("Inégalité de Bienaymé-Tchebychev", "Concentration, loi des grands nombres"),
  espace: c("Distances et orthogonalité dans l'espace", "Orthogonalité et distances dans l’espace"),
  congruences: c("Calculer avec des congruences", "Divisibilité et congruences"),
  bezout: c("Trouver une relation de Bézout", "PGCD, théorèmes de Bézout et de Gauss"),
  algebre: c("Raisonner sur les nombres premiers", "Nombres premiers"),
  calculC: c("Calculer avec des complexes", "Nombres complexes : point de vue algébrique"),
  geometrieC: c("Interpréter module et argument", "Nombres complexes : point de vue géométrique"),
  suitesG: c("Suites géométriques", "Suites"),
  markov: c("Étudier une chaîne de Markov", "Chaînes de Markov"),
  graphes: c("Exploiter un graphe", "Graphes"),
  matrices: c("Calculer avec des matrices", "Matrices et calcul matriciel"),
};

export default {
  competences,
  exercices: [...analyse, ...autres, ...expertes],
  touches: [{ latex: "t" }, { latex: "i", tooltip: "nombre i" }, { latex: "\\cos", insert: "\\cos\\left(#0\\right)", tooltip: "cosinus" }, { latex: "\\sin", insert: "\\sin\\left(#0\\right)", tooltip: "sinus" }],
};
