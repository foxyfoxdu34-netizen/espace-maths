// Régénère contenus/index.js à partir de la liste ci-dessous.
// Utilisation : node contenus/generer-index.mjs
import { writeFileSync, existsSync } from "node:fs";
import { idNotion } from "../notions.js";

const LISTE = [
  ["Tle", "Analyse", "Suites", "Tle/suites.md"],
  ["Tle", "Analyse", "Limites des fonctions", "Tle/limites-fonctions.md"],
  ["Tle", "Analyse", "Compléments sur la dérivation", "Tle/derivation.md"],
  ["Tle", "Analyse", "Continuité des fonctions", "Tle/continuite.md"],
  ["Tle", "Analyse", "Fonction logarithme", "Tle/logarithme.md"],
  ["Tle", "Analyse", "Fonctions sinus et cosinus", "Tle/sinus-cosinus.md"],
  ["Tle", "Analyse", "Primitives, équations différentielles", "Tle/primitives-equations-differentielles.md"],
  ["Tle", "Analyse", "Calcul intégral", "Tle/calcul-integral.md"],
];

const dossier = new URL(".", import.meta.url).pathname;
const lignes = LISTE.map(([c, d, n, f]) => {
  if (!existsSync(dossier + f)) throw new Error("fichier manquant : " + f);
  return `  ${JSON.stringify(idNotion(c, d, n))}: ${JSON.stringify("contenus/" + f)},`;
});
writeFileSync(dossier + "index.js",
  "// Fichier généré par contenus/generer-index.mjs : ne pas modifier à la main.\n" +
  "// Chaque fichier Markdown a quatre parties : # Cours, # Exercices, # Automatismes, # Fiches méthodes.\n" +
  "export const CONTENUS = {\n" + lignes.join("\n") + "\n};\n");
console.log(lignes.length + " contenus");
