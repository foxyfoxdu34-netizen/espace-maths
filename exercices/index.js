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
  ["Tle", "Algèbre et géométrie", "Combinatoire et dénombrement", "denombrement"],
  ["Tle", "Algèbre et géométrie", "Vecteurs, droites et plans de l’espace", "vecteurs-espace"],
  ["Tle", "Algèbre et géométrie", "Orthogonalité et distances dans l’espace", "orthogonalite-distances"],
  ["Tle", "Algèbre et géométrie", "Représentations paramétriques et équations cartésiennes", "representations-parametriques"],
];

export const BANQUES = Object.fromEntries(LISTE.map(([c, d, n, f]) => [idNotion(c, d, n), `./${c}/${f}.js`]));
