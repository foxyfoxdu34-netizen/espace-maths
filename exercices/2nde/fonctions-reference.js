// Banque d'exercices interactifs : Seconde, Fonctions de référence.
import { entier, entierNonNul, choix, nb, texFrac, valeur, fraction, expr, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  affines: { libelle: "Fonctions affines : variations, signe", partie: "Cours", titre: "1. Fonctions affines" },
  carre: { libelle: "Fonction carré", partie: "Cours", titre: "2. Fonction carré" },
  inverse: { libelle: "Fonction inverse", partie: "Cours", titre: "3. Fonction inverse" },
  racine: { libelle: "Fonction racine carrée", partie: "Cours", titre: "4. Fonction racine carrée" },
  cube: { libelle: "Fonction cube", partie: "Cours", titre: "5. Fonction cube" },
  comparer: { libelle: "Comparer des nombres avec une fonction de référence", partie: "Cours", titre: "6. Comparer deux images" },
  resoudre: { libelle: "Résoudre x² = k, x² < k, 1/x < k…", partie: "Cours", titre: "7. Résoudre f(x) = k et f(x) < k" },
};

const K = [4, 9, 16, 25, 36, 49, 64, 81, 100];
const automatismes = [
  () => {
    const m = entierNonNul(-6, 6), p = entier(-9, 9);
    return { texte: `La fonction $f : x \\mapsto ${m === 1 ? "" : m === -1 ? "-" : m}x ${p < 0 ? "-" : "+"} ${Math.abs(p)}$ est sur $\\mathbb{R}$ :`, reponse: qcm(["croissante", "décroissante", "constante"], m > 0 ? 0 : 1), competence: "affines", correction: `Coefficient directeur $${m}$ ${m > 0 ? "$> 0$ : croissante" : "$< 0$ : décroissante"}.` };
  },
  () => {
    const m = entierNonNul(-6, 6), p = entierNonNul(-9, 9);
    return { texte: `Valeur de $x$ pour laquelle $${m === 1 ? "" : m === -1 ? "-" : m}x ${p < 0 ? "-" : "+"} ${Math.abs(p)}$ change de signe :`, reponse: fraction(-p, m), competence: "affines", correction: `$${m}x + ${par(p)} = 0 \\iff x = ${texFrac(-p, m)}$.` };
  },
  () => {
    const x1 = entier(-6, 6), y1 = entier(-6, 6); let x2; do x2 = entier(-6, 6); while (x2 === x1); const y2 = entier(-6, 6);
    return { texte: `$f$ est affine, $f(${x1}) = ${y1}$ et $f(${x2}) = ${y2}$. Coefficient directeur de $f$ :`, reponse: fraction(y2 - y1, x2 - x1), competence: "affines", correction: `$\\dfrac{f(${x2}) - f(${x1})}{${x2} - ${par(x1)}} = \\dfrac{${y2 - y1}}{${x2 - x1}} = ${texFrac(y2 - y1, x2 - x1)}$.` };
  },
  () => {
    const k = choix(K);
    return { texte: `Nombre de solutions de l'équation $x^2 = ${choix([k, -k, 0])}$ :`.replace(/x\^2 = (-?\d+)/, (m0, v) => m0), reponse: null, competence: "resoudre", correction: "" };
  },
  () => {
    const a = choix([-1, 1]) * entier(1, 9) / choix([1, 2]), b = a + choix([-1, 1]) * entier(1, 4) / choix([1, 2]);
    const pos = a > 0 && b > 0, neg = a < 0 && b < 0;
    if (!pos && !neg) return automatismes[4]();
    const sup = pos ? (a * a > b * b ? 0 : 1) : (a * a > b * b ? 0 : 1);
    return { texte: `Sans calculer, comparer $${par(a, nb(a))}^2$ et $${par(b, nb(b))}^2$ :`, reponse: qcm([`$${par(a, nb(a))}^2 > ${par(b, nb(b))}^2$`, `$${par(a, nb(a))}^2 < ${par(b, nb(b))}^2$`], sup), competence: "comparer", correction: `${pos ? "La fonction carré est croissante sur $[0\\,;+\\infty[$ : elle conserve l'ordre." : "La fonction carré est décroissante sur $]-\\infty\\,;0]$ : elle inverse l'ordre."} $${nb(a)} ${a < b ? "<" : ">"} ${nb(b)}$ donc $${par(a, nb(a))}^2 ${sup ? "<" : ">"} ${par(b, nb(b))}^2$.` };
  },
  () => {
    const s = choix([1, -1]), a = s * entier(1, 9), b = s * entier(1, 9);
    if (a === b) return automatismes[5]();
    const inf = 1 / a < 1 / b;
    return { texte: `Comparer $\\dfrac{1}{${a}}$ et $\\dfrac{1}{${b}}$ :`.replace(/\\dfrac\{1\}\{-(\d+)\}/g, "-\\dfrac{1}{$1}"), reponse: qcm(["le premier est le plus petit", "le premier est le plus grand"], inf ? 0 : 1), competence: "comparer", correction: `La fonction inverse est décroissante sur ${s > 0 ? "$]0\\,;+\\infty[$" : "$]-\\infty\\,;0[$"} : $${a} ${a < b ? "<" : ">"} ${b}$ donc $\\dfrac{1}{${a}} ${a < b ? ">" : "<"} \\dfrac{1}{${b}}$.`.replace(/\\dfrac\{1\}\{-(\d+)\}/g, "-\\dfrac{1}{$1}") };
  },
  () => {
    const k = choix(K), s = Math.sqrt(k);
    return { texte: `L'ensemble des solutions de $x^2 < ${k}$ est :`, reponse: qcmMelange(`$]-${s}\\,;${s}[$`, `$]-\\infty\\,;${s}[$`, `$]-\\infty\\,;-${s}[ \\cup ]${s}\\,;+\\infty[$`, `$[-${s}\\,;${s}]$`), competence: "resoudre", correction: `$x^2 < ${k} \\iff -${s} < x < ${s}$ (on lit sur la parabole les points sous la droite $y = ${k}$).` };
  },
  () => {
    const k = choix(K), s = Math.sqrt(k);
    return { texte: `L'ensemble des solutions de $x^2 \\geqslant ${k}$ est :`, reponse: qcmMelange(`$]-\\infty\\,;-${s}] \\cup [${s}\\,;+\\infty[$`, `$[${s}\\,;+\\infty[$`, `$[-${s}\\,;${s}]$`, `$]-\\infty\\,;-${s}[ \\cup ]${s}\\,;+\\infty[$`), competence: "resoudre", correction: `$x^2 \\geqslant ${k} \\iff x \\leqslant -${s}$ ou $x \\geqslant ${s}$.` };
  },
  () => {
    const k = choix([2, 3, 4, 5, 6, 7, 8, 9, 10]);
    return { texte: `Solution de $\\sqrt{x} = ${k}$ :`, reponse: valeur(k * k), competence: "racine", correction: `$\\sqrt{x} = ${k} \\iff x = ${k}^2 = ${k * k}$ (avec $x \\geqslant 0$).` };
  },
  () => {
    const k = entierNonNul(-5, 5);
    return { texte: `Solution de $x^3 = ${k ** 3}$ :`, reponse: valeur(k), competence: "cube", correction: `$${par(k)}^3 = ${k ** 3}$ et la fonction cube est strictement croissante : unique solution $${k}$.` };
  },
  () => {
    const k = entierNonNul(-6, 6);
    return { texte: `Solution de $\\dfrac{1}{x} = ${k}$ :`, reponse: fraction(1, k), competence: "inverse", correction: `$x = \\dfrac{1}{${k}} = ${texFrac(1, k)}$.` };
  },
  () => {
    const [e, v, c, comp] = choix([
      ["La fonction carré est croissante sur $\\mathbb{R}$.", false, "Elle est décroissante sur $]-\\infty\\,;0]$ et croissante sur $[0\\,;+\\infty[$.", "carre"],
      ["La fonction inverse est décroissante sur $]0\\,;+\\infty[$.", true, "Oui, et aussi sur $]-\\infty\\,;0[$ (mais pas sur la réunion).", "inverse"],
      ["Si $0 < a < b$, alors $\\dfrac{1}{a} < \\dfrac{1}{b}$.", false, "La fonction inverse est décroissante sur $]0\\,;+\\infty[$ : $\\dfrac{1}{a} > \\dfrac{1}{b}$.", "inverse"],
      ["Si $a < b$, alors $a^3 < b^3$.", true, "La fonction cube est croissante sur $\\mathbb{R}$.", "cube"],
      ["Pour tout réel $x \\geqslant 0$, $\\sqrt{x} \\leqslant x$.", false, "Pour $x = \\dfrac{1}{4}$, $\\sqrt{x} = \\dfrac{1}{2} > \\dfrac{1}{4}$.", "racine"],
      ["Pour tout $x \\geqslant 1$, $x \\leqslant x^2$.", true, "$x^2 - x = x(x - 1) \\geqslant 0$ pour $x \\geqslant 1$.", "carre"],
      ["La fonction racine carrée est définie sur $\\mathbb{R}$.", false, "Elle est définie sur $[0\\,;+\\infty[$.", "racine"],
      ["La courbe de la fonction carré est symétrique par rapport à l'axe des ordonnées.", true, "$(-x)^2 = x^2$ : la fonction est paire.", "carre"],
      ["La courbe de la fonction cube est symétrique par rapport à l'origine.", true, "$(-x)^3 = -x^3$ : la fonction est impaire.", "cube"],
    ]);
    return { texte: `Vrai ou faux : ${e}`, reponse: vraiFaux(v), competence: comp, correction: c };
  },
  () => {
    const a = entier(1, 5), b = entier(a + 1, 9);
    return { texte: `Si $x \\in [${a}\\,;${b}]$, alors $\\dfrac{1}{x}$ appartient à $[m\\,;M]$. Que vaut $M$ ?`, reponse: fraction(1, a), competence: "comparer", correction: `La fonction inverse est décroissante sur $]0\\,;+\\infty[$ : $\\dfrac{1}{${b}} \\leqslant \\dfrac{1}{x} \\leqslant \\dfrac{1}{${a}}$, donc $M = ${texFrac(1, a)}$.` };
  },
  () => {
    const a = entier(-6, -1), b = entier(1, 6);
    return { texte: `Si $x \\in [${a}\\,;${b}]$, quelle est la plus grande valeur possible de $x^2$ ?`, reponse: valeur(Math.max(a * a, b * b)), competence: "carre", correction: `$x^2$ est maximal au point le plus éloigné de $0$ : $\\max(${a * a}\\,;${b * b}) = ${Math.max(a * a, b * b)}$. (Le minimum est $0$, atteint en $0$.)` };
  },
];
// Automatisme 3 : nombre de solutions de x² = k
automatismes[3] = () => {
  const k = choix(K) * choix([1, -1, 0, 1]);
  const n = k > 0 ? 2 : k === 0 ? 1 : 0;
  return { texte: `Nombre de solutions réelles de l'équation $x^2 = ${k}$ :`, reponse: valeur(n), competence: "resoudre", correction: k > 0 ? `$x = -${Math.sqrt(k)}$ ou $x = ${Math.sqrt(k)}$.` : k === 0 ? "Seule solution : $0$." : "Un carré est positif : aucune solution." };
};

const exercices = [
  { niveau: 1, creer() {
    const m = entierNonNul(-5, 5), p = entier(-8, 8), x = entier(-5, 5);
    return {
      titre: "Une fonction affine",
      enonce: `$f(x) = ${m === 1 ? "" : m === -1 ? "-" : m}x ${p < 0 ? "-" : "+"} ${Math.abs(p)}$.`,
      questions: [
        { texte: `$f(${x}) = \\dots$`, reponse: valeur(m * x + p), competence: "affines", correction: `$${m} \\times ${par(x)} + ${par(p)} = ${m * x + p}$.` },
        { texte: "Antécédent de $0$ :", reponse: fraction(-p, m), competence: "affines", correction: `$x = ${texFrac(-p, m)}$.` },
        { texte: `$f(x) > 0$ pour :`, reponse: qcm([`$x > ${texFrac(-p, m)}$`, `$x < ${texFrac(-p, m)}$`], m > 0 ? 0 : 1), competence: "affines", correction: `$f$ est ${m > 0 ? "croissante" : "décroissante"} et s'annule en $${texFrac(-p, m)}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const k = choix(K), s = Math.sqrt(k);
    return {
      titre: "Équations et inéquations avec un carré",
      enonce: `On travaille avec la fonction carré.`,
      questions: [
        { texte: `Plus grande solution de $x^2 = ${k}$ :`, reponse: valeur(s), competence: "resoudre", correction: `$x = \\pm ${s}$.` },
        { texte: `Combien d'entiers $n$ vérifient $n^2 \\leqslant ${k}$ ?`, reponse: valeur(2 * s + 1), competence: "resoudre", correction: `$-${s} \\leqslant n \\leqslant ${s}$ : $${2 * s + 1}$ entiers.` },
        { texte: `Solution de $x^2 = -${k}$ : combien y en a-t-il ?`, reponse: valeur(0), competence: "carre", correction: "Un carré est toujours positif : aucune." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(1, 4), b = entier(a + 2, 9);
    return {
      titre: "Encadrements",
      enonce: `On sait que $${a} \\leqslant x \\leqslant ${b}$.`,
      questions: [
        { texte: "Plus petite valeur possible de $x^2$ :", reponse: valeur(a * a), competence: "carre", correction: `Carré croissant sur $[0\\,;+\\infty[$ : $${a * a} \\leqslant x^2 \\leqslant ${b * b}$.` },
        { texte: "Plus petite valeur possible de $\\dfrac{1}{x}$ :", reponse: fraction(1, b), competence: "inverse", correction: `Inverse décroissante : $\\dfrac{1}{${b}} \\leqslant \\dfrac{1}{x} \\leqslant \\dfrac{1}{${a}}$.` },
        { texte: "Plus grande valeur possible de $-2x + 1$ :", reponse: valeur(-2 * a + 1), competence: "affines", correction: `$x \\mapsto -2x + 1$ est décroissante : maximum en $x = ${a}$, $${-2 * a + 1}$.` },
        { texte: "Plus grande valeur possible de $x^3$ :", reponse: valeur(b ** 3), competence: "cube", correction: `Cube croissant : $${b}^3 = ${b ** 3}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const k = entier(2, 6);
    return {
      titre: "Inéquations avec l'inverse",
      enonce: `On résout des inéquations faisant intervenir $\\dfrac{1}{x}$, avec $x \\neq 0$.`,
      questions: [
        { texte: `Ensemble des solutions de $\\dfrac{1}{x} > ${k}$ :`, reponse: qcmMelange(`$\\left]0\\,;\\dfrac{1}{${k}}\\right[$`, `$\\left]\\dfrac{1}{${k}}\\,;+\\infty\\right[$`, `$\\left]-\\infty\\,;\\dfrac{1}{${k}}\\right[$`, `$\\left]-\\infty\\,;0\\right[$`), competence: "resoudre", correction: `$\\dfrac{1}{x} > ${k} > 0$ impose $x > 0$, puis $x < \\dfrac{1}{${k}}$.` },
        { texte: `Ensemble des solutions de $\\dfrac{1}{x} < -${k}$ :`, reponse: qcmMelange(`$\\left]-\\dfrac{1}{${k}}\\,;0\\right[$`, `$\\left]-\\infty\\,;-\\dfrac{1}{${k}}\\right[$`, `$\\left]0\\,;\\dfrac{1}{${k}}\\right[$`, `$\\left]-\\dfrac{1}{${k}}\\,;+\\infty\\right[$`), competence: "resoudre", correction: `$x < 0$ obligatoirement ; sur $]-\\infty\\,;0[$ la fonction inverse est décroissante : $x > -\\dfrac{1}{${k}}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entier(2, 9), b = entier(a + 1, 15);
    return {
      titre: "Racine carrée",
      enonce: `On considère la fonction racine carrée sur $[0\\,;+\\infty[$.`,
      questions: [
        { texte: `Solution de $\\sqrt{x} = ${a}$ :`, reponse: valeur(a * a), competence: "racine", correction: `$x = ${a * a}$.` },
        { texte: `Combien d'entiers $n$ vérifient $${a} \\leqslant \\sqrt{n} \\leqslant ${b}$ ?`, reponse: valeur(b * b - a * a + 1), competence: "racine", correction: `$${a * a} \\leqslant n \\leqslant ${b * b}$ : $${b * b - a * a + 1}$ entiers.` },
        { texte: "Comparer $\\sqrt{x}$ et $x$ pour $x = \\dfrac{1}{" + (a * a) + "}$ : $\\sqrt{x} = \\dots$", reponse: fraction(1, a), competence: "comparer", correction: `$\\sqrt{\\dfrac{1}{${a * a}}} = \\dfrac{1}{${a}} > \\dfrac{1}{${a * a}}$ : entre $0$ et $1$, $\\sqrt{x} > x$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m = choix([2, 3, 4, -1, -2]), p = entier(-6, 6);
    return {
      titre: "Intersection d'une droite et de la parabole",
      enonce: `On cherche les points communs à la parabole $y = x^2$ et à la droite $y = ${m === 1 ? "" : m === -1 ? "-" : m}x$.`,
      questions: [
        { texte: "L'équation à résoudre est $x^2 = " + (m === -1 ? "-" : m) + "x$, soit $x(x - (" + m + ")) = 0$. Nombre de points communs :", reponse: valeur(2), competence: "carre", correction: `$x = 0$ ou $x = ${m}$.` },
        { texte: "Abscisse non nulle du point commun :", reponse: valeur(m), competence: "resoudre", correction: `$x = ${m}$.` },
        { texte: "Ordonnée de ce point :", reponse: valeur(m * m), competence: "carre", correction: `$y = ${par(m)}^2 = ${m * m}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entier(2, 6);
    return {
      titre: "Position relative de x, x² et x³",
      enonce: `On compare $x$, $x^2$ et $x^3$ selon les valeurs de $x$.`,
      questions: [
        { texte: `Pour $x = \\dfrac{1}{${a}}$, le plus grand des trois est :`, reponse: qcm(["$x$", "$x^2$", "$x^3$"], 0), competence: "comparer", correction: `$\\dfrac{1}{${a}} > \\dfrac{1}{${a * a}} > \\dfrac{1}{${a ** 3}}$ : entre $0$ et $1$, $x > x^2 > x^3$.` },
        { texte: `Pour $x = ${a}$, le plus grand des trois est :`, reponse: qcm(["$x$", "$x^2$", "$x^3$"], 2), competence: "comparer", correction: `$${a} < ${a * a} < ${a ** 3}$.` },
        { texte: `Pour $x = -${a}$, le plus grand des trois est :`, reponse: qcm(["$x$", "$x^2$", "$x^3$"], 1), competence: "cube", correction: `$x^2 = ${a * a} > 0$ alors que $x$ et $x^3$ sont négatifs.` },
        { texte: "Valeurs de $x \\geqslant 0$ pour lesquelles $x^2 = x$ : la plus grande est", reponse: valeur(1), competence: "resoudre", correction: "$x^2 - x = x(x - 1) = 0$ : $x = 0$ ou $x = 1$." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(2, 6);
    return {
      titre: "Résoudre graphiquement 1/x et x",
      enonce: `On cherche les points d'intersection des courbes $y = \\dfrac{1}{x}$ et $y = ${k * k}x$.`,
      questions: [
        { texte: "L'équation équivaut (pour $x \\neq 0$) à $x^2 = \\dots$", reponse: fraction(1, k * k), competence: "inverse", correction: `$\\dfrac{1}{x} = ${k * k}x \\iff x^2 = \\dfrac{1}{${k * k}}$.` },
        { texte: "Solution positive :", reponse: fraction(1, k), competence: "resoudre", correction: `$x = \\dfrac{1}{${k}}$ (ou $-\\dfrac{1}{${k}}$).` },
        { texte: `Pour $x > 0$, $\\dfrac{1}{x} > ${k * k}x$ lorsque :`, reponse: qcm([`$0 < x < \\dfrac{1}{${k}}$`, `$x > \\dfrac{1}{${k}}$`], 0), competence: "comparer", correction: `Pour $x > 0$ : $1 > ${k * k}x^2 \\iff x < \\dfrac{1}{${k}}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = entier(-6, -1), b = entier(1, 6), c = entier(1, 4);
    return {
      titre: "Image d'un intervalle",
      enonce: `$x \\in [${a}\\,;${b}]$. On étudie $g(x) = x^2 + ${c}$ et $h(x) = \\dfrac{1}{x^2 + ${c}}$.`,
      questions: [
        { texte: "Valeur minimale de $g(x)$ :", reponse: valeur(c), competence: "carre", correction: `$0 \\in [${a}\\,;${b}]$ : $x^2$ vaut au minimum $0$, donc $g$ au minimum $${c}$.` },
        { texte: "Valeur maximale de $g(x)$ :", reponse: valeur(Math.max(a * a, b * b) + c), competence: "carre", correction: `$x^2 \\leqslant ${Math.max(a * a, b * b)}$, donc $g(x) \\leqslant ${Math.max(a * a, b * b) + c}$.` },
        { texte: "Valeur maximale de $h(x)$ :", reponse: fraction(1, c), competence: "inverse", correction: `$h(x) = \\dfrac{1}{g(x)}$ avec $g(x) > 0$ : $h$ est maximale quand $g$ est minimale, $\\dfrac{1}{${c}}$.` },
        { texte: "Valeur minimale de $h(x)$ :", reponse: fraction(1, Math.max(a * a, b * b) + c), competence: "inverse", correction: `$\\dfrac{1}{${Math.max(a * a, b * b) + c}}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
