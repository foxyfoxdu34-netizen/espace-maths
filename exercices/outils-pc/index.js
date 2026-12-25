// Outils de physique-chimie de l'espace de travail.
import * as molecule from "./molecule.js";
import * as equation from "./equation.js";
import * as avancement from "./avancement.js";
import * as axe from "./axe.js";
import * as schema from "./schema.js";

// creer(zone, etat, { changer, commune, figures }) → { lire, focus, gommer(x, y), detruire } ; apercu(etat, { figures }) → HTML en lecture seule
export const OUTILS_PC = [
  { id: "pc-molecule", menu: "chimie", nom: "Molécule", aide: "Dessiner une molécule", icone: "⌬", cles: ["PC-Tle"], ...molecule },
  { id: "pc-equation", menu: "chimie", nom: "Équation chimique ou nucléaire", aide: "Écrire des équations de réaction", icone: "⇄", cles: ["PC-Tle", "PC-3e"], ...equation },
  { id: "pc-avancement", menu: "chimie", nom: "Tableau d'avancement", aide: "Poser un tableau vide", icone: "▦", cles: ["PC-Tle"], ...avancement },
  { id: "pc-axe", menu: "chimie", nom: "Axe à zones", aide: "Partager un axe en zones, par exemple un diagramme de prédominance", icone: "⟶", cles: ["PC-Tle", "PC-3e"], ...axe },
  { id: "pc-schema", menu: "physique", nom: "Schéma de physique-chimie", aide: "Circuit, forces, optique, verrerie, graphique, avec leurs symboles", icone: "✎", cles: ["PC-Tle", "PC-3e"], ...schema },
];
