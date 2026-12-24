// Outils des banques de physique-chimie du collège : nombres en écriture décimale, unités du collège, QCM par compétence.
import { choix, qcmMelange, vraiFaux } from "./outils.js";
import { numP } from "./physique.js";

export const R = String.raw; // LaTeX sans doubler les \

// Vrai si x s'écrit exactement avec 5 chiffres significatifs au plus, ou si c'est un entier de moins de 8 chiffres
// (3 chiffres significatifs au plus pour un nombre en écriture scientifique).
const exact = (x) => (Math.abs(x) >= 1e7 || Math.abs(x) < 1e-3) ? Math.abs(Number(x.toPrecision(3)) - x) <= 1e-9 * Math.abs(x) : Math.abs(Number(x.toPrecision(5)) - x) <= 1e-9 * Math.abs(x) || (Math.abs(x) < 1e7 && Math.abs(x - Math.round(x)) < 1e-7);

// Nombre en LaTeX : écrit en entier s'il est exact, sinon arrondi à cs chiffres significatifs.
// f(1500) → 1\,500 ; f(2/3) → 0{,}667 ; f(1.5e8) → 1{,}5 \times 10^{8}
export function f(x, cs = 3) {
  if (x === 0) return "0";
  const v = exact(x) ? Number(x.toPrecision(10)) : Number(x.toPrecision(cs));
  const a = Math.abs(v), s = v < 0 ? "-" : "";
  if (a >= 1e7 || a < 1e-3) {
    const [m, e] = a.toExponential().split("e");
    return s + (m === "1" ? "" : `${m.replace(".", "{,}")} \\times `) + `10^{${Number(e)}}`;
  }
  const [ent, dec] = String(a).split(".");
  return s + ent.replace(/\B(?=(\d{3})+$)/g, "\\,") + (dec ? `{,}${dec}` : "");
}
// « = 12 » si le résultat est exact, « \approx 12{,}3 » s'il est arrondi.
export const eg = (x, cs = 3) => (exact(x) ? "= " : "\\approx ") + f(x, cs);
// Grandeur avec son unité, prête à placer dans un texte : $12\ \mathrm{kg}$
const prix = (x) => (Number.isInteger(x) ? f(x) : x.toFixed(2).replace(".", "{,}")); // 0{,}20 €
export const v = (x, unite, cs = 3) => `$${unite === U.eur ? prix(x) : f(x, cs)}\\ ${unite}$`;
// Formule chimique dans un texte : ch("H_2O")
export const ch = (formule) => `$\\mathrm{${formule}}$`;

// Réponse numérique : 2 % d'écart accepté par défaut ; abs : écart absolu.
export const rep = (x, unite = "", { rel = 0.02, abs } = {}) => ({
  type: "expr", attendu: numP(x), tex: unite === U.eur ? prix(x) : f(x), unite, tol: ((abs ?? rel * Math.abs(x)) * 1.0001 + 1e-300) / Math.max(1, Math.abs(x)),
});
// Entier exact (nombre de protons, coefficient…).
export const ent = (k, unite = "") => ({ type: "expr", attendu: `(${k})`, tex: String(k), unite });

export const cours = (libelle, titre) => ({ libelle, partie: "Cours", titre });
export const fiche = (libelle, titre) => ({ libelle, partie: "Fiches méthodes", titre });
export const q = (texte, reponse, competence, correction) => ({ texte, reponse, competence, correction });
export const exo = (niveau, creer) => ({ niveau, creer });
// Automatisme tiré dans une liste de QCM : [question, correction, bonne réponse, autres réponses…]
export const qcms = (competence, liste) => () => {
  const [texte, correction, ...options] = choix(liste);
  return q(texte, qcmMelange(...options), competence, correction);
};
// Automatisme vrai ou faux : [phrase, vrai ?, explication]
export const vfs = (competence, liste) => () => {
  const [texte, vrai, explication] = choix(liste);
  return q(`Vrai ou faux ? ${texte}`, vraiFaux(vrai), competence, `${vrai ? "Vrai" : "Faux"} : ${explication}`);
};

// Automatisme de classement : tri("etats", (x) => `${x} est :`, { solide: ["Le sable", …], liquide: […] }). explication(x, classe) facultative.
export const tri = (competence, question, classes, explication) => () => {
  const noms = Object.keys(classes), bonne = choix(noms), x = choix(classes[bonne]);
  return q(question(x), qcmMelange(bonne, ...noms), competence, explication ? explication(x, bonne) : `Bonne réponse : ${bonne}.`);
};

const rm = (s) => `\\mathrm{${s}}`;
export const U = {
  m: rm("m"), km: rm("km"), cm: rm("cm"), mm: rm("mm"), s: rm("s"), ms: rm("ms"), min: rm("min"), h: rm("h"), ans: "\\text{ans}", al: "\\text{a.l.}",
  kg: rm("kg"), g: rm("g"), t: rm("t"), L: rm("L"), mL: rm("mL"), cm3: rm("cm^3"), m3: rm("m^3"),
  gcm3: rm("g/cm^3"), kgm3: rm("kg/m^3"), gL: rm("g/L"), mps: rm("m/s"), kmh: rm("km/h"), kms: rm("km/s"),
  N: rm("N"), Nkg: rm("N/kg"), J: rm("J"), kJ: rm("kJ"), W: rm("W"), kW: rm("kW"), Wh: rm("Wh"), kWh: rm("kWh"), MW: rm("MW"),
  C: "\\mathrm{^\\circ C}", cL: rm("cL"), dL: rm("dL"), dm3: rm("dm^3"), q: rm("q"), cms: rm("cm/s"), jours: "\\text{jours}", mg: rm("mg"), V: rm("V"), A: rm("A"), mA: rm("mA"), ohm: "\\Omega", Hz: rm("Hz"), kHz: rm("kHz"), dB: rm("dB"), eur: "\\text{€}", pc: "\\%",
};

export const touchesCollege = [
  { latex: "\\times 10^{\\square}", insert: "\\times10^{#0}", tooltip: "× puissance de 10" },
  { latex: "10^{\\square}", insert: "10^{#0}", tooltip: "puissance de 10" },
];
