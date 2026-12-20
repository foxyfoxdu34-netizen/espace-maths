// Régénère contenus/index.js à partir de la liste ci-dessous.
// Utilisation : node contenus/generer-index.mjs
import { writeFileSync, existsSync } from "node:fs";
import { idNotion, PROGRAMMES } from "../notions.js";

const LISTE = [
  ["Tle", "Algèbre et géométrie", "Combinatoire et dénombrement", "Tle/denombrement.md"],
  ["Tle", "Algèbre et géométrie", "Vecteurs, droites et plans de l’espace", "Tle/vecteurs-espace.md"],
  ["Tle", "Algèbre et géométrie", "Orthogonalité et distances dans l’espace", "Tle/orthogonalite-distances.md"],
  ["Tle", "Algèbre et géométrie", "Représentations paramétriques et équations cartésiennes", "Tle/representations-parametriques.md"],
  ["Tle", "Analyse", "Suites", "Tle/suites.md"],
  ["Tle", "Analyse", "Limites des fonctions", "Tle/limites-fonctions.md"],
  ["Tle", "Analyse", "Compléments sur la dérivation", "Tle/derivation.md"],
  ["Tle", "Analyse", "Continuité des fonctions", "Tle/continuite.md"],
  ["Tle", "Analyse", "Fonction logarithme", "Tle/logarithme.md"],
  ["Tle", "Analyse", "Fonctions sinus et cosinus", "Tle/sinus-cosinus.md"],
  ["Tle", "Analyse", "Primitives, équations différentielles", "Tle/primitives-equations-differentielles.md"],
  ["Tle", "Analyse", "Calcul intégral", "Tle/calcul-integral.md"],
  ["Tle", "Probabilités", "Succession d’épreuves indépendantes, schéma de Bernoulli", "Tle/bernoulli-binomiale.md"],
  ["Tle", "Probabilités", "Sommes de variables aléatoires", "Tle/sommes-variables-aleatoires.md"],
  ["Tle", "Probabilités", "Concentration, loi des grands nombres", "Tle/loi-grands-nombres.md"],
  ["Tle", "Algorithmique et programmation", "Notion de liste", "Tle/listes.md"],
  ["Tle", "Vocabulaire ensembliste et logique", "Vocabulaire ensembliste et logique", "Tle/logique.md"],
  ["Tle", "Maths expertes : nombres complexes", "Nombres complexes : point de vue algébrique", "Tle/complexes-algebrique.md"],
  ["Tle", "Maths expertes : nombres complexes", "Nombres complexes : point de vue géométrique", "Tle/complexes-geometrique.md"],
  ["Tle", "Maths expertes : nombres complexes", "Nombres complexes et trigonométrie", "Tle/complexes-trigonometrie.md"],
  ["Tle", "Maths expertes : nombres complexes", "Équations polynomiales", "Tle/equations-polynomiales.md"],
  ["Tle", "Maths expertes : nombres complexes", "Nombres complexes en géométrie", "Tle/complexes-geometrie.md"],
  ["Tle", "Maths expertes : arithmétique", "Divisibilité et congruences", "Tle/divisibilite-congruences.md"],
  ["Tle", "Maths expertes : arithmétique", "PGCD, théorèmes de Bézout et de Gauss", "Tle/pgcd-bezout-gauss.md"],
  ["Tle", "Maths expertes : arithmétique", "Nombres premiers", "Tle/nombres-premiers.md"],
  ["Tle", "Maths expertes : graphes et matrices", "Graphes", "Tle/graphes.md"],
  ["Tle", "Maths expertes : graphes et matrices", "Matrices et calcul matriciel", "Tle/matrices.md"],
  ["Tle", "Maths expertes : graphes et matrices", "Suites de matrices", "Tle/suites-matrices.md"],
  ["Tle", "Maths expertes : graphes et matrices", "Chaînes de Markov", "Tle/chaines-markov.md"],
];

const dossier = new URL(".", import.meta.url).pathname;
const lignes = LISTE.map(([c, d, n, f]) => {
  if (!existsSync(dossier + f)) throw new Error("fichier manquant : " + f);
  const domaine = (PROGRAMMES[c] || []).find(([nom]) => nom === d);
  if (!domaine || !domaine[1].includes(n)) throw new Error("notion inconnue dans notions.js : " + [c, d, n].join(" | "));
  return `  ${JSON.stringify(idNotion(c, d, n))}: ${JSON.stringify("contenus/" + f)},`;
});
writeFileSync(dossier + "index.js",
  "// Fichier généré par contenus/generer-index.mjs : ne pas modifier à la main.\n" +
  "// Chaque fichier Markdown a quatre parties : # Cours, # Exercices, # Automatismes, # Fiches méthodes.\n" +
  "export const CONTENUS = {\n" + lignes.join("\n") + "\n};\n");
console.log(lignes.length + " contenus");
