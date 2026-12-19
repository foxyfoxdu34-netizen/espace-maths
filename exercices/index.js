// Banques d'exercices interactifs, par notion (clé = idNotion).
import { idNotion } from "../notions.js";

const LISTE = [
  ["Tle", "Analyse", "Suites", "suites"],
  ["Tle", "Analyse", "Limites des fonctions", "limites-fonctions"],
  ["Tle", "Analyse", "Compléments sur la dérivation", "derivation"],
  ["Tle", "Analyse", "Continuité des fonctions", "continuite"],
  ["Tle", "Analyse", "Fonction logarithme", "logarithme"],
  ["Tle", "Analyse", "Fonctions sinus et cosinus", "sinus-cosinus"],
  ["Tle", "Analyse", "Primitives, équations différentielles", "primitives-equations-differentielles"],
  ["Tle", "Analyse", "Calcul intégral", "calcul-integral"],
];

export const BANQUES = Object.fromEntries(LISTE.map(([c, d, n, f]) => [idNotion(c, d, n), `./${c}/${f}.js`]));
