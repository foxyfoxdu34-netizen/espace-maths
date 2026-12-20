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
  ["PC-Tle", "Constitution et transformations de la matière", "Transformations acide-base", "PC-Tle/acide-base.md"],
  ["PC-Tle", "Constitution et transformations de la matière", "Analyse d’un système par des méthodes physiques", "PC-Tle/methodes-physiques.md"],
  ["PC-Tle", "Constitution et transformations de la matière", "Titrages", "PC-Tle/titrages.md"],
  ["PC-Tle", "Constitution et transformations de la matière", "Cinétique chimique", "PC-Tle/cinetique.md"],
  ["PC-Tle", "Constitution et transformations de la matière", "Décroissance radioactive", "PC-Tle/radioactivite.md"],
  ["PC-Tle", "Constitution et transformations de la matière", "Sens d’évolution spontanée et piles", "PC-Tle/evolution-spontanee-piles.md"],
  ["PC-Tle", "Constitution et transformations de la matière", "Force des acides et des bases", "PC-Tle/force-acides-bases.md"],
  ["PC-Tle", "Constitution et transformations de la matière", "Électrolyse", "PC-Tle/electrolyse.md"],
  ["PC-Tle", "Constitution et transformations de la matière", "Synthèse organique", "PC-Tle/synthese-organique.md"],
  ["PC-Tle", "Mouvement et interactions", "Décrire un mouvement", "PC-Tle/decrire-mouvement.md"],
  ["PC-Tle", "Mouvement et interactions", "Deuxième loi de Newton", "PC-Tle/deuxieme-loi-newton.md"],
  ["PC-Tle", "Mouvement et interactions", "Mouvement dans un champ uniforme", "PC-Tle/champ-uniforme.md"],
  ["PC-Tle", "Mouvement et interactions", "Mouvement dans un champ de gravitation", "PC-Tle/champ-gravitation.md"],
  ["PC-Tle", "Mouvement et interactions", "Écoulement d’un fluide", "PC-Tle/ecoulement-fluide.md"],
  ["PC-Tle", "L’énergie : conversions et transferts", "Modèle du gaz parfait", "PC-Tle/gaz-parfait.md"],
  ["PC-Tle", "L’énergie : conversions et transferts", "Premier principe de la thermodynamique", "PC-Tle/premier-principe.md"],
  ["PC-Tle", "L’énergie : conversions et transferts", "Transferts thermiques", "PC-Tle/transferts-thermiques.md"],
  ["PC-Tle", "Ondes et signaux", "Intensité sonore", "PC-Tle/intensite-sonore.md"],
  ["PC-Tle", "Ondes et signaux", "Diffraction", "PC-Tle/diffraction.md"],
  ["PC-Tle", "Ondes et signaux", "Interférences", "PC-Tle/interferences.md"],
  ["PC-Tle", "Ondes et signaux", "Effet Doppler", "PC-Tle/effet-doppler.md"],
  ["PC-Tle", "Ondes et signaux", "Lunette astronomique", "PC-Tle/lunette-astronomique.md"],
  ["PC-Tle", "Ondes et signaux", "Effet photoélectrique et photons", "PC-Tle/photons.md"],
  ["PC-Tle", "Ondes et signaux", "Circuit RC", "PC-Tle/circuit-rc.md"],
  ["PC-1re", "Constitution et transformations de la matière", "Composition d’un système chimique", "PC-1re/composition-systeme.md"],
  ["PC-1re", "Constitution et transformations de la matière", "Oxydo-réduction", "PC-1re/oxydoreduction.md"],
  ["PC-1re", "Constitution et transformations de la matière", "Avancement d’une réaction", "PC-1re/avancement.md"],
  ["PC-1re", "Constitution et transformations de la matière", "Titrage colorimétrique", "PC-1re/titrage-colorimetrique.md"],
  ["PC-1re", "Constitution et transformations de la matière", "Schéma de Lewis, géométrie et polarité", "PC-1re/lewis-polarite.md"],
  ["PC-1re", "Constitution et transformations de la matière", "Cohésion, dissolution et solubilité", "PC-1re/cohesion-solubilite.md"],
  ["PC-1re", "Constitution et transformations de la matière", "Structure des entités organiques", "PC-1re/structure-organique.md"],
  ["PC-1re", "Constitution et transformations de la matière", "Synthèse d’espèces organiques", "PC-1re/synthese-organique.md"],
  ["PC-1re", "Constitution et transformations de la matière", "Combustions", "PC-1re/combustions.md"],
  ["PC-1re", "Mouvement et interactions", "Interactions et champs", "PC-1re/interactions-champs.md"],
  ["PC-1re", "Mouvement et interactions", "Fluide au repos", "PC-1re/fluide-repos.md"],
  ["PC-1re", "Mouvement et interactions", "Mouvement d’un système", "PC-1re/mouvement-systeme.md"],
  ["PC-1re", "L’énergie : conversions et transferts", "Énergie électrique", "PC-1re/energie-electrique.md"],
  ["PC-1re", "L’énergie : conversions et transferts", "Énergie mécanique", "PC-1re/energie-mecanique.md"],
  ["PC-1re", "Ondes et signaux", "Ondes mécaniques", "PC-1re/ondes-mecaniques.md"],
  ["PC-1re", "Ondes et signaux", "Lentilles et images", "PC-1re/lentilles-images.md"],
  ["PC-1re", "Ondes et signaux", "Couleurs", "PC-1re/couleurs.md"],
  ["PC-1re", "Ondes et signaux", "Ondes électromagnétiques et photons", "PC-1re/photons.md"],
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
