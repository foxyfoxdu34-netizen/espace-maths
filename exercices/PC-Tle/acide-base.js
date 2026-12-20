// Banque d'exercices interactifs : physique-chimie Terminale, Transformations acide-base.
import { entier, choix, melanger, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  definition: { libelle: "Acide et base au sens de Brönsted", partie: "Cours", titre: "1. Acides et bases de Brönsted" },
  couple: { libelle: "Couple acide-base, espèces conjuguées", partie: "Cours", titre: "3. Couples à connaître" },
  equation: { libelle: "Écrire l'équation d'une réaction acide-base", partie: "Fiches méthodes", titre: "Écrire l'équation d'une réaction acide-base" },
  amphotere: { libelle: "Espèce amphotère, couples de l'eau", partie: "Cours", titre: "3. Couples à connaître" },
  lewis: { libelle: "Schémas de Lewis, familles (carboxylique, amine…)", partie: "Cours", titre: "4. Schémas de Lewis" },
  bilan: { libelle: "Bilan de matière d'une réaction acide-base", partie: "Cours", titre: "2. Réaction acide-base" },
};

const m = (f) => `\\mathrm{${f}}`;
// [acide, base, charge de l'acide, nom de l'acide, nom de la base]
const COUPLES = [
  ["CH_3COOH", "CH_3COO^-", 0, "acide éthanoïque", "ion éthanoate"],
  ["HCOOH", "HCOO^-", 0, "acide méthanoïque", "ion méthanoate"],
  ["C_6H_5COOH", "C_6H_5COO^-", 0, "acide benzoïque", "ion benzoate"],
  ["NH_4^+", "NH_3", 1, "ion ammonium", "ammoniac"],
  ["CH_3NH_3^+", "CH_3NH_2", 1, "ion méthylammonium", "méthylamine"],
  ["HF", "F^-", 0, "acide fluorhydrique", "ion fluorure"],
  ["HClO", "ClO^-", 0, "acide hypochloreux", "ion hypochlorite"],
  ["H_3O^+", "H_2O", 1, "ion oxonium", "eau"],
  ["H_2O", "HO^-", 0, "eau", "ion hydroxyde"],
  ["HCO_3^-", "CO_3^{2-}", -1, "ion hydrogénocarbonate", "ion carbonate"],
  ["CO_2,H_2O", "HCO_3^-", 0, "acide carbonique", "ion hydrogénocarbonate"],
];
const SANS_EAU = COUPLES.filter((c) => !c[0].includes("H_3O") && c[0] !== "H_2O" && c[1] !== "H_2O");
const couple = (c) => `${m(c[0])}/${m(c[1])}`;
const autresBases = (c) => melanger(COUPLES.filter((d) => d[1] !== c[1]).map((d) => m(d[1])));
const autresAcides = (c) => melanger(COUPLES.filter((d) => d[0] !== c[0]).map((d) => m(d[0])));
const chargeTex = (z) => (z === 0 ? "0" : z > 0 ? `+${z}` : String(z));
// doublets non liants : [formule, nombre]
const DOUBLETS = [["H_2O", 2], ["HO^-", 3], ["H_3O^+", 1], ["NH_3", 1], ["NH_4^+", 0], ["CH_3COOH", 4], ["CH_3COO^-", 5], ["CH_3NH_2", 1], ["HCOO^-", 5]];
const FAMILLES = [
  ["CH_3-CH_2-COOH", "acide carboxylique"], ["CH_3-COO^-", "ion carboxylate"], ["CH_3-CH_2-NH_2", "amine"],
  ["CH_3-NH_3^+", "ion ammonium"], ["H-COOH", "acide carboxylique"], ["CH_3-CH_2-CH_2-COO^-", "ion carboxylate"], ["(CH_3)_2NH", "amine"],
];
const VF = [
  ["Un acide au sens de Brönsted est une espèce capable de céder un ion hydrogène $\\mathrm{H^+}$.", true],
  ["Une base au sens de Brönsted est une espèce capable de céder un ion hydrogène $\\mathrm{H^+}$.", false],
  ["Une base au sens de Brönsted est une espèce capable de capter un ion hydrogène $\\mathrm{H^+}$.", true],
  ["L'eau est une espèce amphotère.", true],
  ["L'ion hydrogénocarbonate $\\mathrm{HCO_3^-}$ est une espèce amphotère.", true],
  ["L'ion ammonium $\\mathrm{NH_4^+}$ est une espèce amphotère.", false],
  ["Une réaction acide-base est un transfert d'électrons entre deux couples.", false],
  ["Une réaction acide-base est un transfert d'ion hydrogène entre l'acide d'un couple et la base d'un autre couple.", true],
  ["Dans un couple acide-base, l'acide et sa base conjuguée diffèrent d'un ion $\\mathrm{H^+}$.", true],
  ["L'atome d'azote d'une amine porte un doublet non liant, qui lui permet de capter un ion $\\mathrm{H^+}$.", true],
];

const automatismes = [
  () => {
    const c = choix(COUPLES);
    return { texte: `Quelle est la base conjuguée de l'acide $${m(c[0])}$ (${c[3]}) ?`, reponse: qcmMelange(`$${m(c[1])}$`, ...autresBases(c).slice(0, 3).map((x) => `$${x}$`)), competence: "couple", correction: `On retire un ion $\\mathrm{H^+}$ à l'acide : couple $${couple(c)}$.` };
  },
  () => {
    const c = choix(COUPLES);
    return { texte: `Quel est l'acide conjugué de la base $${m(c[1])}$ (${c[4]}) ?`, reponse: qcmMelange(`$${m(c[0])}$`, ...autresAcides(c).slice(0, 3).map((x) => `$${x}$`)), competence: "couple", correction: `On ajoute un ion $\\mathrm{H^+}$ à la base : couple $${couple(c)}$.` };
  },
  () => {
    const c = choix(COUPLES.filter((d) => d[0] !== "CO_2,H_2O"));
    const z = c[2] - 1;
    return { texte: `Quelle est la charge (en charges élémentaires $e$) de la base conjuguée de $${m(c[0])}$ ?`, reponse: resEntier(z), competence: "couple", correction: `La base a un ion $\\mathrm{H^+}$ de moins : charge $${chargeTex(c[2])} - 1 = ${chargeTex(z)}$ ; c'est $${m(c[1])}$.` };
  },
  () => {
    const c = choix(SANS_EAU);
    return { texte: `Compléter la demi-équation : $${m(c[0])} = ${m(c[1])} + \\dots$`, reponse: qcmMelange("$\\mathrm{H^+}$", "$\\mathrm{e^-}$", "$\\mathrm{H_2O}$", "$\\mathrm{HO^-}$"), competence: "couple", correction: `Un acide cède un ion hydrogène : $${m(c[0])} = ${m(c[1])} + \\mathrm{H^+}$.` };
  },
  () => {
    const [f, n] = choix(DOUBLETS);
    return { texte: `Combien de doublets non liants comporte le schéma de Lewis de $${m(f)}$ ?`, reponse: resEntier(n), competence: "lewis", correction: `$${m(f)}$ : ${n} doublet${n > 1 ? "s" : ""} non liant${n > 1 ? "s" : ""}. (O : 2 doublets s'il fait 2 liaisons, 3 s'il porte une charge $-$ avec 1 liaison, 1 s'il fait 3 liaisons ; N : 1 doublet avec 3 liaisons, 0 avec 4 liaisons.)` };
  },
  () => {
    const [f, fam] = choix(FAMILLES);
    return { texte: `À quelle famille appartient l'espèce $${m(f)}$ ?`, reponse: qcmMelange(fam, ...["acide carboxylique", "ion carboxylate", "amine", "ion ammonium"].filter((x) => x !== fam)), competence: "lewis", correction: `$${m(f)}$ : ${fam}.` };
  },
  () => {
    const [t, v] = choix(VF);
    return { texte: t, reponse: vraiFaux(v), competence: choix(["definition"]), correction: v ? "Vrai." : "Faux : un acide cède un ion $\\mathrm{H^+}$, une base en capte un ; une réaction acide-base est un transfert d'ion $\\mathrm{H^+}$ ; une espèce amphotère est l'acide d'un couple et la base d'un autre." };
  },
  () => {
    const e = choix([["H_2O", true], ["HCO_3^-", true], ["CH_3COOH", false], ["NH_3", false], ["HO^-", false], ["NH_4^+", false], ["CO_3^{2-}", false]]);
    return { texte: `L'espèce $${m(e[0])}$ est-elle amphotère ?`, reponse: qcm(["Oui", "Non"], e[1] ? 0 : 1), competence: "amphotere", correction: e[1] ? `Oui : $${m(e[0])}$ est la base d'un couple et l'acide d'un autre (${e[0] === "H_2O" ? "$\\mathrm{H_3O^+/H_2O}$ et $\\mathrm{H_2O/HO^-}$" : "$\\mathrm{CO_2,H_2O/HCO_3^-}$ et $\\mathrm{HCO_3^-/CO_3^{2-}}$"}).` : `Non : $${m(e[0])}$ n'appartient qu'à un seul couple.` };
  },
  () => {
    const [a, b] = melanger(SANS_EAU.filter((c) => c[0] !== "CO_2,H_2O" && c[1] !== "HCO_3^-")).slice(0, 2);
    const bon = `$${m(a[1])} + ${m(b[0])}$`;
    return { texte: `On fait réagir l'acide $${m(a[0])}$ sur la base $${m(b[1])}$. Quels sont les produits ?`, reponse: qcmMelange(bon, `$${m(a[1])} + ${m(b[1])}$`, `$${m(b[0])} + ${m(a[0])}$`, `$${m(a[1])} + \\mathrm{H_2O}$`), competence: "equation", correction: `L'acide cède $\\mathrm{H^+}$ à la base : $${m(a[0])} + ${m(b[1])} \\rightarrow ${m(a[1])} + ${m(b[0])}$.` };
  },
  () => {
    const c = choix(SANS_EAU.filter((d) => d[2] === 0 && !d[0].includes(",") && d[1] !== "HCO_3^-"));
    return { texte: `On introduit $${m(c[0])}$ dans l'eau. Quelle base joue le rôle de capteur d'ion $\\mathrm{H^+}$ ?`, reponse: qcmMelange("$\\mathrm{H_2O}$", `$${m(c[1])}$`, "$\\mathrm{HO^-}$", "$\\mathrm{H_3O^+}$"), competence: "amphotere", correction: `L'eau est la base du couple $\\mathrm{H_3O^+/H_2O}$ : $${m(c[0])} + \\mathrm{H_2O} \\rightarrow ${m(c[1])} + \\mathrm{H_3O^+}$.` };
  },
  () => {
    const n = entier(2, 9) / 10, k = entier(2, 6);
    return { texte: `On ajoute $${sci(n * k / 10, 2)}$ mol d'ion hydroxyde à $${sci(n, 2)}$ mol d'acide éthanoïque (réaction totale). Quelle quantité d'acide reste-t-il ?`, reponse: res(n - n * k / 10, U.mol), competence: "bilan", correction: `$\\mathrm{CH_3COOH + HO^- \\rightarrow CH_3COO^- + H_2O}$, une mole pour une mole : $n = ${sci(n, 2)} - ${sci(n * k / 10, 2)} = ${sci(n - n * k / 10, 2)}$ mol.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const [a, b] = melanger(SANS_EAU.filter((c) => !c[0].includes(",") && c[1] !== "HCO_3^-")).slice(0, 2);
    return {
      titre: "Repérer les couples dans une équation",
      enonce: `On considère la réaction : $${m(a[0])} + ${m(b[1])} \\rightarrow ${m(a[1])} + ${m(b[0])}$.`,
      questions: [
        { texte: "Quelle espèce cède un ion $\\mathrm{H^+}$ ?", reponse: qcmMelange(`$${m(a[0])}$`, `$${m(b[1])}$`, `$${m(a[1])}$`, `$${m(b[0])}$`), competence: "definition", correction: `L'acide $${m(a[0])}$ cède $\\mathrm{H^+}$.` },
        { texte: "Quel est le couple de la base qui réagit ?", reponse: qcmMelange(`$${couple(b)}$`, `$${couple(a)}$`, `$${m(a[0])}/${m(b[1])}$`), competence: "couple", correction: `$${m(b[1])}$ capte $\\mathrm{H^+}$ et devient $${m(b[0])}$ : couple $${couple(b)}$.` },
        { texte: "Combien d'ions $\\mathrm{H^+}$ sont échangés par réaction ?", reponse: resEntier(1), competence: "equation", correction: "Un seul ion $\\mathrm{H^+}$ passe de l'acide à la base." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const c = choix(SANS_EAU.filter((d) => d[2] === 0 && !d[0].includes(",") && d[1] !== "HCO_3^-"));
    return {
      titre: "Un acide dans l'eau",
      enonce: `On dissout du ${c[3]} $${m(c[0])}$ dans l'eau.`,
      questions: [
        { texte: "Dans cette réaction, l'eau se comporte comme :", reponse: qcmMelange("une base", "un acide", "un oxydant", "un catalyseur"), competence: "amphotere", correction: "L'eau capte l'ion $\\mathrm{H^+}$ : elle joue le rôle de base (couple $\\mathrm{H_3O^+/H_2O}$)." },
        { texte: "Quels sont les produits ?", reponse: qcmMelange(`$${m(c[1])} + \\mathrm{H_3O^+}$`, `$${m(c[1])} + \\mathrm{HO^-}$`, `$${m(c[0])} + \\mathrm{HO^-}$`, `$\\mathrm{H_2} + ${m(c[1])}$`), competence: "equation", correction: `$${m(c[0])} + \\mathrm{H_2O} \\rightarrow ${m(c[1])} + \\mathrm{H_3O^+}$.` },
        { texte: "Avec la soude, l'eau se comporterait au contraire comme un acide. Quelle est alors sa base conjuguée ?", reponse: qcmMelange("$\\mathrm{HO^-}$", "$\\mathrm{H_3O^+}$", "$\\mathrm{O^{2-}}$", "$\\mathrm{H_2}$"), competence: "amphotere", correction: "Couple $\\mathrm{H_2O/HO^-}$ : l'eau est amphotère." },
      ],
    };
  } },
  { niveau: 3, creer() {
    return {
      titre: "Le système de l'acide carbonique",
      enonce: "Dans le sang, on trouve les couples $\\mathrm{CO_2,H_2O/HCO_3^-}$ et $\\mathrm{HCO_3^-/CO_3^{2-}}$.",
      questions: [
        { texte: "Quelle espèce est amphotère ?", reponse: qcmMelange("$\\mathrm{HCO_3^-}$", "$\\mathrm{CO_3^{2-}}$", "$\\mathrm{CO_2,H_2O}$"), competence: "amphotere", correction: "$\\mathrm{HCO_3^-}$ est la base du premier couple et l'acide du second." },
        { texte: "Charge de l'ion carbonate (en $e$) :", reponse: resEntier(-2), competence: "couple", correction: "$\\mathrm{HCO_3^-}$ perd un $\\mathrm{H^+}$ : charge $-1 - 1 = -2$." },
        { texte: "Quels sont les produits de la réaction de $\\mathrm{CO_2,H_2O}$ sur $\\mathrm{CO_3^{2-}}$ ?", reponse: qcmMelange("$2\\,\\mathrm{HCO_3^-}$", "$\\mathrm{HCO_3^-} + \\mathrm{H_2O}$", "$\\mathrm{CO_2} + \\mathrm{CO_3^{2-}}$", "$\\mathrm{H_3O^+} + \\mathrm{HCO_3^-}$"), competence: "equation", correction: "$\\mathrm{CO_2,H_2O + CO_3^{2-} \\rightarrow 2\\,HCO_3^-}$." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const [f, n, nom, fam] = choix([["CH_3-COOH", 4, "acide éthanoïque", "acide carboxylique"], ["CH_3-CH_2-NH_2", 1, "éthylamine", "amine"], ["CH_3-COO^-", 5, "ion éthanoate", "ion carboxylate"]]);
    return {
      titre: "Schéma de Lewis et caractère acide ou basique",
      enonce: `On étudie l'espèce $${m(f)}$ (${nom}).`,
      questions: [
        { texte: "Famille de cette espèce :", reponse: qcmMelange(fam, ...["acide carboxylique", "ion carboxylate", "amine", "ion ammonium"].filter((x) => x !== fam)), competence: "lewis", correction: `C'est un(e) ${fam}.` },
        { texte: "Nombre de doublets non liants dans son schéma de Lewis :", reponse: resEntier(n), competence: "lewis", correction: fam === "amine" ? "L'azote porte 1 doublet non liant." : fam === "acide carboxylique" ? "Chaque O porte 2 doublets : 4." : "L'un des O porte 2 doublets, l'autre (chargé) 3 : 5." },
        { texte: "Cette espèce est :", reponse: qcm(["un acide", "une base"], fam === "acide carboxylique" ? 0 : 1), competence: "definition", correction: fam === "acide carboxylique" ? "Elle peut céder le $\\mathrm{H}$ du groupe $\\mathrm{-COOH}$ : c'est un acide." : "Un doublet non liant peut capter un ion $\\mathrm{H^+}$ : c'est une base." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const na = entier(10, 40) / 10, nb = entier(5, 35) / 10; // mmol
    const x = Math.min(na, nb);
    return {
      titre: "Bilan de matière : acide éthanoïque et ammoniac",
      enonce: `On mélange $${sci(na, 2)}$ mmol d'acide éthanoïque et $${sci(nb, 2)}$ mmol d'ammoniac. La réaction $\\mathrm{CH_3COOH + NH_3 \\rightarrow CH_3COO^- + NH_4^+}$ est supposée totale.`,
      questions: [
        { texte: "Avancement maximal $x_{max}$ :", reponse: res(x, U.mmol), competence: "bilan", correction: `Les coefficients valent 1 : $x_{max} = \\min(${sci(na, 2)}\\,;${sci(nb, 2)}) = ${sci(x, 2)}$ mmol.` },
        { texte: "Quantité d'ion ammonium formée :", reponse: res(x, U.mmol), competence: "bilan", correction: `$n(\\mathrm{NH_4^+}) = x_{max} = ${sci(x, 2)}$ mmol.` },
        { texte: "Quantité restante du réactif en excès :", reponse: res(Math.abs(na - nb) || 0, U.mmol, { abs: 0.01 }), competence: "bilan", correction: `$|${sci(na, 2)} - ${sci(nb, 2)}| = ${sci(Math.abs(na - nb) || 0, 2)}$ mmol.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
