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
  ["Tle", "Probabilités", "Succession d’épreuves indépendantes, schéma de Bernoulli", "bernoulli-binomiale"],
  ["Tle", "Probabilités", "Sommes de variables aléatoires", "sommes-variables-aleatoires"],
  ["Tle", "Probabilités", "Concentration, loi des grands nombres", "loi-grands-nombres"],
  ["Tle", "Algorithmique et programmation", "Notion de liste", "listes"],
  ["Tle", "Vocabulaire ensembliste et logique", "Vocabulaire ensembliste et logique", "logique"],
  ["Tle", "Maths expertes : nombres complexes", "Nombres complexes : point de vue algébrique", "complexes-algebrique"],
  ["Tle", "Maths expertes : nombres complexes", "Nombres complexes : point de vue géométrique", "complexes-geometrique"],
  ["Tle", "Maths expertes : nombres complexes", "Nombres complexes et trigonométrie", "complexes-trigonometrie"],
  ["Tle", "Maths expertes : nombres complexes", "Équations polynomiales", "equations-polynomiales"],
  ["Tle", "Maths expertes : nombres complexes", "Nombres complexes en géométrie", "complexes-geometrie"],
  ["Tle", "Maths expertes : arithmétique", "Divisibilité et congruences", "divisibilite-congruences"],
  ["Tle", "Maths expertes : arithmétique", "PGCD, théorèmes de Bézout et de Gauss", "pgcd-bezout-gauss"],
  ["Tle", "Maths expertes : arithmétique", "Nombres premiers", "nombres-premiers"],
  ["Tle", "Maths expertes : graphes et matrices", "Graphes", "graphes"],
  ["Tle", "Maths expertes : graphes et matrices", "Matrices et calcul matriciel", "matrices"],
  ["Tle", "Maths expertes : graphes et matrices", "Suites de matrices", "suites-matrices"],
  ["Tle", "Maths expertes : graphes et matrices", "Chaînes de Markov", "chaines-markov"],
];

export const BANQUES = Object.fromEntries(LISTE.map(([c, d, n, f]) => [idNotion(c, d, n), `./${c}/${f}.js`]));
