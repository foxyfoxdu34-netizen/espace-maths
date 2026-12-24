// Banque d'exercices interactifs : Quatrième, Racine carrée.
import { entier, choix, nb, valeur, expr, fraction, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, tableau } from "../college-maths.js";

const competences = {
  calculer: fiche("Calculer une racine carrée exacte", "Calculer une racine carrée exacte"),
  definition: comp("Définition de la racine carrée", "1. Définition de la racine carrée"),
  proprietes: comp("Propriétés de la racine carrée", "2. Propriétés"),
  encadrer: fiche("Encadrer une racine carrée par deux entiers", "Encadrer une racine carrée par deux entiers"),
  comparer: fiche("Comparer des nombres avec des racines carrées", "Comparer des nombres avec des racines carrées"),
  carre: fiche("Trouver le côté d'un carré connaissant son aire", "Trouver le côté d'un carré connaissant son aire"),
  decimal: comp("Valeur exacte et valeur approchée", "5. Des nombres qui ne sont pas décimaux"),
};
const nonCarre = (a, b) => { let v; do v = entier(a, b); while (Number.isInteger(Math.sqrt(v))); return v; };
const racine = (n) => expr(`sqrt(${n})`, `\\sqrt{${n}}`);
const E = (n) => Math.floor(Math.sqrt(n));

const automatismes = [
  () => { const a = entier(0, 12); return q(`Calculer $${a}^2$.`, valeur(a * a), "calculer", `$${a} \\times ${a} = ${a * a}$.`); },
  () => { const a = entier(0, 12); return q(`Calculer $\\sqrt{${a * a}}$.`, valeur(a), "calculer", `$${a}^2 = ${a * a}$ et $${a}$ est positif.`); },
  () => { const a = entier(1, 12) / 10; return q(`Calculer $\\sqrt{${nb(a * a)}}$.`, valeur(a), "calculer", `$${nb(a)}^2 = ${nb(a * a)}$.`); },
  () => {
    const a = entier(1, 9), b = choix([2, 3, 5, 7, 10, 11].filter((x) => a % x && x !== a));
    return q(`Calculer $\\sqrt{\\dfrac{${a * a}}{${b * b}}}$.`, fraction(a, b), "calculer", `$\\left(\\dfrac{${a}}{${b}}\\right)^2 = \\dfrac{${a * a}}{${b * b}}$.`);
  },
  () => { const a = nonCarre(2, 60); return q(`Calculer $\\left(\\sqrt{${a}}\\right)^2$.`, valeur(a), "proprietes", `Par définition, le carré de $\\sqrt{${a}}$ est $${a}$.`); },
  () => { const a = entier(2, 30), s = choix([1, -1]); return q(`Calculer $\\sqrt{${s < 0 ? `(-${a})` : a}^2}$.`, valeur(a), "proprietes", s > 0 ? `$${a}$ est positif, donc $\\sqrt{${a}^2} = ${a}$.` : `$(-${a})^2 = ${a * a}$ et $\\sqrt{${a * a}} = ${a}$ : une racine carrée est toujours positive.`); },
  () => {
    const a = entier(2, 11), t = choix([[`\\sqrt{-${a * a}}`, false, `$-${a * a}$ est négatif : il n'est le carré d'aucun nombre.`], [`-\\sqrt{${a * a}}`, true, `C'est l'opposé de $\\sqrt{${a * a}}$, soit $-${a}$.`], [`\\sqrt{(-${a})^2}`, true, `$(-${a})^2 = ${a * a}$ est positif.`], [`\\sqrt{${a} - ${a + 4}}`, false, `$${a} - ${a + 4} = -4$ est négatif.`]]);
    return q(`Le nombre $${t[0]}$ existe-t-il ?`, qcm(["Oui", "Non"], t[1] ? 0 : 1), "definition", t[2]);
  },
  () => {
    const n = nonCarre(2, 140), a = E(n);
    return q(`$\\sqrt{${n}}$ est compris entre deux entiers consécutifs. Quel est le plus petit des deux ?`, valeur(a), "encadrer", `$${a * a} < ${n} < ${(a + 1) ** 2}$, donc $${a} < \\sqrt{${n}} < ${a + 1}$.`);
  },
  () => {
    const a = entier(3, 11), d = choix([-3, -2, -1, 1, 2, 3]), n = a * a + d;
    return q(`Quel est le plus grand nombre ?`, qcm([`$${a}$`, `$\\sqrt{${n}}$`], d > 0 ? 1 : 0), "comparer", `$${a}^2 = ${a * a}$ et $\\left(\\sqrt{${n}}\\right)^2 = ${n}$ : on compare $${a * a}$ et $${n}$.`);
  },
  () => { const a = entier(3, 12); return q(`Un carré a une aire de $${a * a}$ cm². Combien mesure son côté, en cm ?`, valeur(a), "carre", `$\\sqrt{${a * a}} = ${a}$ cm.`); },
  () => { const n = nonCarre(5, 60); return q(`Un carré a une aire de $${n}$ cm². Donner la valeur exacte de son côté, en cm.`, racine(n), "carre", `Le côté mesure $\\sqrt{${n}}$ cm (valeur exacte).`); },
  () => {
    const [e, v, c, k] = choix([
      ["$\\sqrt{9 + 16} = \\sqrt{9} + \\sqrt{16}$.", false, "$\\sqrt{25} = 5$ alors que $3 + 4 = 7$.", "proprietes"],
      ["$\\sqrt{25} = -5$.", false, "Une racine carrée est toujours positive : $\\sqrt{25} = 5$.", "definition"],
      ["$\\sqrt{2}$ est un nombre décimal.", false, "Son écriture décimale ne s'arrête jamais.", "decimal"],
      ["$\\sqrt{2} = 1{,}414$.", false, "$1{,}414$ est une valeur approchée : son carré vaut $1{,}999396$.", "decimal"],
      ["$\\sqrt{0} = 0$.", true, "$0^2 = 0$.", "definition"],
      ["$50$ est un carré parfait.", false, "$7^2 = 49$ et $8^2 = 64$.", "encadrer"],
      ["Si $a$ et $b$ sont positifs et $a < b$, alors $\\sqrt{a} < \\sqrt{b}$.", true, "Des nombres positifs sont rangés dans le même ordre que leurs carrés.", "comparer"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Racines à connaître", () => {
    const a = entier(4, 12), b = entier(2, 9), c = entier(2, 40);
    return ["Calculer.", [
      q(`$\\sqrt{${a * a}}$`, valeur(a), "calculer", `$${a}^2 = ${a * a}$.`),
      q(`$-\\sqrt{${b * b}}$`, valeur(-b), "definition", `C'est l'opposé de $${b}$.`),
      q(`$\\left(\\sqrt{${c}}\\right)^2$`, valeur(c), "proprietes", `Par définition, on trouve $${c}$.`),
    ]];
  }),
  exo(1, "Le terrain carré", () => {
    const a = entier(6, 12), p = entier(8, 15);
    return [`Un terrain carré a une aire de $${a * a}$ m². On veut l'entourer d'une clôture à $${p}$ € le mètre.`, [
      q("Combien mesure son côté, en m ?", valeur(a), "carre", `$\\sqrt{${a * a}} = ${a}$ m.`),
      q("Quelle longueur de clôture faut-il, en m ?", valeur(4 * a), "carre", `$4 \\times ${a} = ${4 * a}$ m.`),
      q("Quel est le prix de la clôture, en euros ?", valeur(4 * a * p), "carre", `$${4 * a} \\times ${p} = ${4 * a * p}$ €.`),
    ]];
  }),
  exo(2, "Encadrer une racine carrée", () => {
    const n = nonCarre(10, 130), a = E(n), p = n - a * a < (a + 1) ** 2 - n;
    return [`On cherche à situer $\\sqrt{${n}}$ sans calculatrice.`, [
      q(`Quel est le plus grand carré parfait inférieur à $${n}$ ?`, valeur(a * a), "encadrer", `$${a}^2 = ${a * a}$ et $${a + 1}^2 = ${(a + 1) ** 2}$.`),
      q(`Quel est le plus petit carré parfait supérieur à $${n}$ ?`, valeur((a + 1) ** 2), "encadrer", `$${a + 1}^2 = ${(a + 1) ** 2}$.`),
      q(`Compléter : $\\dots < \\sqrt{${n}} < ${a + 1}$.`, valeur(a), "encadrer", `$\\sqrt{${a * a}} < \\sqrt{${n}} < \\sqrt{${(a + 1) ** 2}}$.`),
      q(`Sachant que $${nb(a + 0.5)}^2 = ${nb((a + 0.5) ** 2)}$, $\\sqrt{${n}}$ est-il plus grand que $${nb(a + 0.5)}$ ?`, qcm(["Oui", "Non"], p ? 1 : 0), "comparer", `On compare $${n}$ et $${nb((a + 0.5) ** 2)}$.`),
    ]];
  }),
  exo(2, "Calculs avec des racines carrées", () => {
    const a = entier(3, 9), b = entier(2, 8), c = entier(2, 5), [x, y, z] = choix([[9, 16, 5], [36, 64, 10], [25, 144, 13]]);
    return ["Calculer.", [
      q(`$\\sqrt{${a * a}} + \\sqrt{${b * b}}$`, valeur(a + b), "calculer", `$${a} + ${b} = ${a + b}$.`),
      q(`$${c} \\times \\sqrt{${a * a}} - ${b}$`, valeur(c * a - b), "calculer", `$${c} \\times ${a} - ${b} = ${c * a - b}$.`),
      q(`$\\sqrt{${x} + ${y}}$`, valeur(z), "calculer", `On calcule d'abord sous la racine : $\\sqrt{${x + y}} = ${z}$.`),
    ]];
  }),
  exo(3, "Affiner un encadrement", () => {
    const n = nonCarre(3, 40), a = Math.floor(Math.sqrt(n) * 10) / 10, b = Math.round(a * 10 + 1) / 10, c = (x) => Math.round(x * x * 100) / 100;
    return [`On cherche une valeur approchée de $\\sqrt{${n}}$ par essais.${tableau(["$x$", `$${nb(a)}$`, `$${nb(b)}$`], ["$x^2$", `$${nb(c(a))}$`, `$${nb(c(b))}$`])}`, [
      q("Entre quels entiers consécutifs se trouve-t-il ? Donner le plus petit.", valeur(E(n)), "encadrer", `$${E(n) ** 2} < ${n} < ${(E(n) + 1) ** 2}$.`),
      q(`D'après le tableau, $\\sqrt{${n}}$ est compris entre :`, qcm([`$${nb(a)}$ et $${nb(b)}$`, `$${nb(b)}$ et $${nb(Math.round(b * 10 + 1) / 10)}$`], 0), "comparer", `$${nb(c(a))} < ${n} < ${nb(c(b))}$.`),
      q("Quelle est la largeur de cet encadrement ?", valeur(0.1), "encadrer", `$${nb(b)} - ${nb(a)} = 0{,}1$.`),
    ]];
  }),
  exo(3, "Entiers entre deux racines carrées", () => {
    const m = nonCarre(5, 30), n = nonCarre(60, 140), a = E(m) + 1, b = E(n);
    return [`On cherche tous les entiers compris entre $\\sqrt{${m}}$ et $\\sqrt{${n}}$.`, [
      q("Quel est le plus petit de ces entiers ?", valeur(a), "encadrer", `$${(a - 1) ** 2} < ${m} < ${a * a}$, donc $${a - 1} < \\sqrt{${m}} < ${a}$.`),
      q("Quel est le plus grand de ces entiers ?", valeur(b), "encadrer", `$${b * b} < ${n} < ${(b + 1) ** 2}$, donc $${b} < \\sqrt{${n}} < ${b + 1}$.`),
      q("Combien y en a-t-il ?", valeur(b - a + 1), "comparer", `De $${a}$ à $${b}$ : $${b} - ${a} + 1 = ${b - a + 1}$.`),
    ]];
  }),
  exo(4, "Doubler l'aire d'un carré", () => {
    const c = entier(3, 7), A = c * c, n = 2 * A, a = E(n);
    return [`Un carré a un côté de $${c}$ cm. On veut construire un carré d'aire **double**.`, [
      q("Par combien l'aire est-elle multipliée si on double le côté ?", valeur(4), "carre", `$(2 \\times ${c})^2 = ${4 * A}$ et $${4 * A} \\div ${A} = 4$ : ce n'est pas la bonne méthode.`),
      q("Quelle est l'aire du carré cherché, en cm² ?", valeur(n), "carre", `$2 \\times ${A} = ${n}$ cm².`),
      q("Quel est le côté exact de ce carré, en cm ?", racine(n), "carre", `$\\sqrt{${n}}$ cm.`),
      q("Ce côté est compris entre deux entiers consécutifs. Donner le plus petit.", valeur(a), "encadrer", `$${a * a} < ${n} < ${(a + 1) ** 2}$.`),
    ]];
  }),
  exo(4, "Exact ou approché", () => {
    const [n, v, w] = choix([[2, 1.41, 1.9881], [3, 1.73, 2.9929], [5, 2.24, 5.0176], [7, 2.65, 7.0225]]);
    return [`Une calculatrice affiche, au centième près, $\\sqrt{${n}} \\approx ${nb(v)}$.`, [
      q(`Calculer $${nb(v)}^2$.`, valeur(w), "decimal", `$${nb(v)} \\times ${nb(v)} = ${nb(w)}$.`),
      q(`A-t-on $\\sqrt{${n}} = ${nb(v)}$ ?`, qcm(["Oui", "Non"], 1), "decimal", `$${nb(w)} \\neq ${n}$ : c'est une valeur approchée.`),
      q(`$${nb(v)}$ est-il plus grand ou plus petit que $\\sqrt{${n}}$ ?`, qcm(["plus grand", "plus petit"], w > n ? 0 : 1), "comparer", `On compare les carrés : $${nb(w)}$ et $${n}$.`),
      q(`La valeur exacte de $\\left(\\sqrt{${n}}\\right)^2$ est :`, valeur(n), "proprietes", "C'est la définition de la racine carrée."),
    ]];
  }),
  exo(5, "Pas un nombre décimal", () => {
    const n = choix([2, 3, 5, 7]), c = entier(2, 9), a = E(n);
    return [`On veut démontrer que $\\sqrt{${n}}$ n'est pas un nombre décimal.`, [
      q(`$\\sqrt{${n}}$ est-il un nombre entier ?`, qcm(["Oui", "Non"], 1), "encadrer", `$${a * a} < ${n} < ${(a + 1) ** 2}$, donc $${a} < \\sqrt{${n}} < ${a + 1}$.`),
      q(`On suppose que $\\sqrt{${n}}$ est décimal et que son dernier chiffre après la virgule est $${c}$. Quel est le dernier chiffre de son carré ?`, valeur((c * c) % 10), "decimal", `$${c}^2 = ${c * c}$, qui se termine par $${(c * c) % 10}$.`),
      q("Le carré d'un chiffre de $1$ à $9$ peut-il se terminer par $0$ ?", qcm(["Oui", "Non"], 1), "decimal", "Les carrés se terminent par $1$, $4$, $9$, $6$ ou $5$."),
      q("Quelle est la conclusion ?", qcmMelange(`Le carré aurait encore des chiffres après la virgule, or il vaut $${n}$ : c'est impossible.`, `Le carré est un nombre entier, donc $\\sqrt{${n}}$ est décimal.`, "On ne peut rien conclure."), "decimal", "C'est un raisonnement par l'absurde : la supposition de départ est fausse."),
    ]];
  }),
];

export default { competences, automatismes, exercices };
