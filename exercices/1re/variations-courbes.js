// Banque d'exercices interactifs : Première, Variations et courbes représentatives des fonctions.
import { entier, entierNonNul, choix, frac, texFrac, txtFrac, texSomme, txtSomme, expr, valeur, fraction, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  signe: { libelle: "Signe de la dérivée et sens de variation", partie: "Cours", titre: "1. Signe de la dérivée et sens de variation" },
  extremum: { libelle: "Extremum local", partie: "Fiches méthodes", titre: "Déterminer les extremums" },
  signeDerivee: { libelle: "Étudier le signe d'une dérivée", partie: "Cours", titre: "1. Signe de la dérivée et sens de variation" },
  tableau: { libelle: "Dresser et lire un tableau de variations", partie: "Cours", titre: "3. Étudier les variations : le tableau de variations" },
  position: { libelle: "Position relative de deux courbes", partie: "Cours", titre: "6. Position relative de deux courbes" },
  degre3: { libelle: "Étude d'un polynôme de degré 3", partie: "Fiches méthodes", titre: "Étudier les variations d'une fonction" },
  rationnelle: { libelle: "Étude d'une fonction rationnelle", partie: "Fiches méthodes", titre: "Étudier les variations d'une fonction" },
  inegalite: { libelle: "Démontrer une inégalité par l'étude d'une fonction", partie: "Fiches méthodes", titre: "Démontrer une inégalité" },
  optimisation: { libelle: "Problème d'optimisation", partie: "Fiches méthodes", titre: "Résoudre un problème d'optimisation" },
};

const X = ["x"];
const lin = (a, b) => texSomme([[a, "x"], [b, ""]]);
const poly2 = (a, b, c) => texSomme([[a, "x^2"], [b, "x"], [c, ""]]);
const poly2Txt = (a, b, c) => txtSomme([[a, "x^2"], [b, "x"], [c, ""]]);
const poly3 = (a, b, c, d) => texSomme([[a, "x^3"], [b, "x^2"], [c, "x"], [d, ""]]);
const VARS = ["croissante", "décroissante"];
const facteur = (r) => (r === 0 ? "x" : `(${lin(1, -r)})`);

// Polynôme de degré 3 dont la dérivée est 3a(x - p)(x - q), p < q, coefficients entiers.
function cubique() {
  let p, q;
  do { p = entier(-3, 2); q = entier(p + 1, 3); } while (q - p > 4);
  const a = (p + q) % 2 ? choix([2, -2]) : choix([1, -1, 2, -2]);
  const b = (-3 * a * (p + q)) / 2, c = 3 * a * p * q, d = entier(-5, 5);
  const f = (x) => a * x ** 3 + b * x ** 2 + c * x + d;
  return { a, b, c, d, p, q, f, tex: poly3(a, b, c, d), der: poly2(3 * a, 2 * b, c), derTxt: poly2Txt(3 * a, 2 * b, c) };
}

const automatismes = [
  () => {
    const [t, v, c] = choix([
      ["Si $f'(x) > 0$ pour tout $x$ de l'intervalle $I$, alors $f$ est strictement croissante sur $I$.", true, "C'est le théorème reliant le signe de la dérivée au sens de variation."],
      ["Si $f$ est décroissante sur $I$, alors $f'(x) \\leq 0$ pour tout $x$ de $I$.", true, "Les taux de variation sont négatifs ou nuls, donc leurs limites aussi."],
      ["Si $f'(x) < 0$ pour tout $x$ de $I$, alors $f$ est croissante sur $I$.", false, "Faux : une dérivée strictement négative signifie que $f$ est strictement décroissante."],
      ["Si $f'$ est nulle sur tout un intervalle $I$, alors $f$ est constante sur $I$.", true, "Une dérivée nulle sur un intervalle caractérise les fonctions constantes."],
      ["Si $f$ est croissante sur $I$, alors $f$ est positive sur $I$.", false, "Faux : $x \\mapsto x$ est croissante sur $\\mathbb{R}$ mais négative sur $]-\\infty\\,;0[$. Le signe de $f'$ ne donne pas celui de $f$."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: "signe", correction: c };
  },
  () => {
    const a = entierNonNul(-5, 5), p = entier(-6, 6);
    const droite = choix([true, false]), croissant = (a > 0) === droite;
    return {
      texte: `On sait que $f'(x) = ${a === 1 ? "" : a === -1 ? "-" : a}${facteur(p)}$. Sur $${droite ? `[${p}\\,;+\\infty[` : `]-\\infty\\,;${p}]`}$, $f$ est :`,
      reponse: qcm(VARS, croissant ? 0 : 1), competence: "signeDerivee",
      correction: `Pour $x ${droite ? ">" : "<"} ${p}$, $${lin(1, -p)}$ est ${droite ? "positif" : "négatif"} ; multiplié par $${a}$, $f'(x)$ est ${croissant ? "positif" : "négatif"} : $f$ est ${croissant ? "croissante" : "décroissante"}.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), s = entier(-5, 5), c = entier(-9, 9), b = -2 * a * s;
    return {
      texte: `Abscisse de l'extremum de $f(x) = ${poly2(a, b, c)}$ ?`,
      reponse: valeur(s), competence: "extremum",
      correction: `$f'(x) = ${lin(2 * a, b)}$ s'annule en changeant de signe en $x = ${s}$.`,
    };
  },
  () => {
    const k = entier(1, 4);
    const max = choix([true, false]);
    return {
      texte: `Abscisse du ${max ? "maximum" : "minimum"} local de $f(x) = x^3 - ${3 * k * k}x$ ?`,
      reponse: valeur(max ? -k : k), competence: "degre3",
      correction: `$f'(x) = 3x^2 - ${3 * k * k} = 3(x - ${k})(x + ${k})$ : positive à l'extérieur des racines, négative entre. $f$ croît jusqu'en $-${k}$ (maximum local), décroît jusqu'en $${k}$ (minimum local), puis croît.`,
    };
  },
  () => {
    const k = entier(1, 6);
    return {
      texte: `Minimum de $f(x) = x + \\dfrac{${k * k}}{x}$ sur $]0\\,;+\\infty[$ ?`,
      reponse: valeur(2 * k), competence: "rationnelle",
      correction: `$f'(x) = 1 - \\dfrac{${k * k}}{x^2} = \\dfrac{x^2 - ${k * k}}{x^2}$, négative sur $]0\\,;${k}]$ et positive sur $[${k}\\,;+\\infty[$ : le minimum est $f(${k}) = ${k} + ${k} = ${2 * k}$.`,
    };
  },
  () => {
    const [t, v, c] = choix([
      ["Si $f'(a) = 0$, alors $f$ admet un extremum local en $a$.", false, "Faux : pour $f(x) = x^3$, $f'(0) = 0$ mais $f$ est croissante sur $\\mathbb{R}$ ; il faut que $f'$ change de signe."],
      ["Si $f'$ s'annule en changeant de signe en $a$, alors $f$ admet un extremum local en $a$.", true, "C'est la condition suffisante du cours."],
      ["Si $f$ est dérivable et admet un extremum local en $a$ (intérieur à l'intervalle), alors $f'(a) = 0$.", true, "C'est la condition nécessaire du cours : la tangente y est horizontale."],
      ["En un extremum local, la tangente à la courbe est verticale.", false, "Faux : elle est horizontale, car $f'(a) = 0$."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: "extremum", correction: c };
  },
  () => {
    const al = entier(-5, 5), v = entier(-9, 9), min = choix([true, false]);
    return {
      texte: `$f'$ est ${min ? "négative" : "positive"} sur $]-\\infty\\,;${al}]$ et ${min ? "positive" : "négative"} sur $[${al}\\,;+\\infty[$, et $f(${al}) = ${v}$. Quel est le ${min ? "minimum" : "maximum"} de $f$ sur $\\mathbb{R}$ ?`,
      reponse: valeur(v), competence: "tableau",
      correction: `$f$ est ${min ? "décroissante puis croissante" : "croissante puis décroissante"} : elle atteint son ${min ? "minimum" : "maximum"} en $${al}$, qui vaut $${v}$.`,
    };
  },
  () => {
    const k = entier(1, 6);
    return {
      texte: `Sur $]0\\,;${k}[$, la courbe de $f(x) = x^2$ est, par rapport à la droite d'équation $y = ${k === 1 ? "" : k}x$ :`,
      reponse: qcm(["au-dessus", "en dessous"], 1), competence: "position",
      correction: `$x^2 - ${k === 1 ? "" : k}x = x(x - ${k})$ : produit d'un nombre positif et d'un nombre négatif sur $]0\\,;${k}[$, donc négatif. La courbe est en dessous.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entierNonNul(-6, 6);
    return {
      texte: `$f'(x) = \\dfrac{${lin(a, b)}}{x^2 + 1}$. En quelle valeur $f'$ s'annule-t-elle en changeant de signe ?`,
      reponse: fraction(-b, a), competence: "signeDerivee",
      correction: `$x^2 + 1 > 0$, donc $f'(x)$ a le signe de $${lin(a, b)}$, qui s'annule en changeant de signe en $x = ${texFrac(-b, a)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-3, 3), b = entier(-5, 5), c = entier(-9, 9), d = entier(-9, 9);
    return {
      texte: `$f(x) = ${poly3(a, b, c, d)}$. $f'(x) = \\dots$`,
      reponse: expr(poly2Txt(3 * a, 2 * b, c), poly2(3 * a, 2 * b, c), X), competence: "degre3",
      correction: `On dérive terme à terme : $f'(x) = ${poly2(3 * a, 2 * b, c)}$.`,
    };
  },
  () => {
    const s = entier(-5, 5), v = entier(-9, 9);
    return {
      texte: `Maximum de $f(x) = ${poly2(-1, 2 * s, v - s * s)}$ sur $\\mathbb{R}$ ?`,
      reponse: valeur(v), competence: "extremum",
      correction: `$f'(x) = ${lin(-2, 2 * s)}$ est positive pour $x < ${s}$ et négative pour $x > ${s}$ : le maximum est $f(${s}) = ${v}$.`,
    };
  },
  () => {
    const u = entier(-5, 2), w = u + entier(1, 4), croit = choix([true, false]);
    return {
      texte: `$f$ est ${croit ? "croissante" : "décroissante"} sur $[${u - 1}\\,;${w + 1}]$. Comparer $f(${u})$ et $f(${w})$ :`,
      reponse: qcmMelange(`$f(${u}) ${croit ? "\\leq" : "\\geq"} f(${w})$`, `$f(${u}) ${croit ? "\\geq" : "\\leq"} f(${w})$`, "on ne peut pas savoir"),
      competence: "signe",
      correction: `$${u} < ${w}$ et $f$ ${croit ? "conserve" : "renverse"} l'ordre : $f(${u}) ${croit ? "\\leq" : "\\geq"} f(${w})$.`,
    };
  },
  () => {
    const S = 2 * entier(2, 12);
    return {
      texte: `Deux réels positifs $x$ et $y$ vérifient $x + y = ${S}$. Valeur maximale du produit $xy$ ?`,
      reponse: valeur((S * S) / 4), competence: "optimisation",
      correction: `$P(x) = x(${S} - x) = -x^2 + ${S}x$, $P'(x) = -2x + ${S}$ s'annule en $${S / 2}$ (maximum) : $P(${S / 2}) = ${S / 2} \\times ${S / 2} = ${(S * S) / 4}$.`,
    };
  },
  () => {
    let a, b, c, d;
    do { a = entierNonNul(-4, 4); b = entier(-5, 5); c = entier(1, 3); d = entierNonNul(-5, 5); } while (a * d - b * c === 0);
    const n = a * d - b * c, r = frac(-d, c);
    return {
      texte: `Sur $\\left]${texFrac(-d, c)}\\,;+\\infty\\right[$, la fonction $f(x) = \\dfrac{${lin(a, b)}}{${lin(c, d)}}$ est :`,
      reponse: qcm(VARS, n > 0 ? 0 : 1), competence: "rationnelle",
      correction: `$f'(x) = \\dfrac{${par(a)}(${lin(c, d)}) - ${par(c)}(${lin(a, b)})}{(${lin(c, d)})^2} = \\dfrac{${n}}{(${lin(c, d)})^2}$, ${n > 0 ? "positive" : "négative"} : $f$ est ${n > 0 ? "croissante" : "décroissante"}.`,
    };
  },
  () => {
    const p = entierNonNul(-6, 6) * 3;
    return {
      texte: `Combien d'extremums locaux la fonction $f(x) = x^3 ${p < 0 ? "-" : "+"} ${Math.abs(p)}x$ admet-elle sur $\\mathbb{R}$ ?`,
      reponse: valeur(p < 0 ? 2 : 0), competence: "degre3",
      correction: p < 0
        ? `$f'(x) = 3x^2 - ${-p} = 3(x^2 - ${-p / 3})$ s'annule deux fois en changeant de signe : deux extremums locaux.`
        : `$f'(x) = 3x^2 + ${p} > 0$ : $f$ est strictement croissante, aucun extremum local.`,
    };
  },
  () => {
    const k = entier(1, 4);
    return {
      texte: `On pose $g(x) = x^3 - ${3 * k * k}x + ${2 * k ** 3}$ sur $[0\\,;+\\infty[$. En quelle valeur $g$ atteint-elle son minimum ?`,
      reponse: valeur(k), competence: "inegalite",
      correction: `$g'(x) = 3x^2 - ${3 * k * k} = 3(x - ${k})(x + ${k})$ : négative sur $[0\\,;${k}]$, positive ensuite. Minimum en $${k}$ : $g(${k}) = 0$, donc $g(x) \\geq 0$ sur $[0\\,;+\\infty[$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entierNonNul(-4, 4), p = entier(-5, 5), v = entier(-9, 9);
    const min = a > 0;
    return {
      titre: "Du signe de la dérivée aux variations",
      enonce: `Une fonction $f$ dérivable sur $\\mathbb{R}$ a pour dérivée $f'(x) = ${a === 1 ? "" : a === -1 ? "-" : a}${facteur(p)}$, et $f(${p}) = ${v}$.`,
      questions: [
        { texte: "En quelle valeur $f'$ s'annule-t-elle ?", reponse: valeur(p), competence: "signeDerivee", correction: `$f'(x) = 0 \\iff x = ${p}$.` },
        { texte: `Sur $]-\\infty\\,;${p}]$, $f$ est :`, reponse: qcm(VARS, min ? 1 : 0), competence: "signe", correction: `Pour $x < ${p}$, $${lin(1, -p)} < 0$, donc $f'(x)$ est du signe de $${-a}$ : ${min ? "négatif" : "positif"}. $f$ est ${min ? "décroissante" : "croissante"}.` },
        { texte: `Sur $[${p}\\,;+\\infty[$, $f$ est :`, reponse: qcm(VARS, min ? 0 : 1), competence: "signe", correction: `Pour $x > ${p}$, $f'(x)$ est du signe de $${a}$ : $f$ est ${min ? "croissante" : "décroissante"}.` },
        { texte: `En $${p}$, $f$ admet :`, reponse: qcm(["un minimum", "un maximum"], min ? 0 : 1), competence: "extremum", correction: `$f'$ s'annule en changeant de signe : $f$ admet un ${min ? "minimum" : "maximum"} en $${p}$.` },
        { texte: "Valeur de cet extremum :", reponse: valeur(v), competence: "tableau", correction: `C'est $f(${p}) = ${v}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entierNonNul(-3, 3), s = entier(-4, 4), c = entier(-8, 8), b = -2 * a * s;
    const v = a * s * s + b * s + c;
    return {
      titre: "Variations d'une fonction du second degré",
      enonce: `Soit $f(x) = ${poly2(a, b, c)}$ sur $\\mathbb{R}$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(txtSomme([[2 * a, "x"], [b, ""]]), lin(2 * a, b), X), competence: "signeDerivee", correction: `$f'(x) = ${lin(2 * a, b)}$.` },
        { texte: "Valeur de $x$ où $f'$ s'annule :", reponse: valeur(s), competence: "signeDerivee", correction: `$${lin(2 * a, b)} = 0 \\iff x = ${s}$.` },
        { texte: `Sur $]-\\infty\\,;${s}]$, $f$ est :`, reponse: qcm(VARS, a > 0 ? 1 : 0), competence: "signe", correction: `$f'$ est affine de coefficient directeur $${2 * a}$ ; elle est ${a > 0 ? "négative" : "positive"} avant $${s}$ : $f$ est ${a > 0 ? "décroissante" : "croissante"}.` },
        { texte: `${a > 0 ? "Minimum" : "Maximum"} de $f$ sur $\\mathbb{R}$ :`, reponse: valeur(v), competence: "extremum", correction: `L'extremum est atteint en $${s}$ : $f(${s}) = ${v}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    let r1, r2;
    do { r1 = entier(-4, 3); r2 = entier(r1 + 1, 5); } while (r2 - r1 > 6);
    const m = entierNonNul(-3, 3), p = entier(-5, 5);
    const b = m - (r1 + r2), c = p + r1 * r2;
    return {
      titre: "Position d'une parabole et d'une droite",
      enonce: `Soit $f(x) = ${poly2(1, b, c)}$, de courbe $\\mathcal{C}$, et la droite $D : y = ${lin(m, p)}$.`,
      questions: [
        { texte: "Développer $f(x) - (" + `${lin(m, p)}` + ")$.", reponse: expr(poly2Txt(1, -(r1 + r2), r1 * r2), poly2(1, -(r1 + r2), r1 * r2), X), competence: "position", correction: `$f(x) - (${lin(m, p)}) = ${poly2(1, -(r1 + r2), r1 * r2)}$.` },
        { texte: "Plus petite abscisse d'un point d'intersection de $\\mathcal{C}$ et $D$ :", reponse: valeur(r1), competence: "position", correction: `$${poly2(1, -(r1 + r2), r1 * r2)} = ${facteur(r1)}${facteur(r2)}$ s'annule en $${r1}$ et $${r2}$.` },
        { texte: "Plus grande abscisse d'un point d'intersection :", reponse: valeur(r2), competence: "position", correction: `C'est $${r2}$.` },
        { texte: `Sur $]${r1}\\,;${r2}[$, $\\mathcal{C}$ est :`, reponse: qcm(["au-dessus de $D$", "en dessous de $D$"], 1), competence: "position", correction: `Un trinôme de coefficient $1 > 0$ est négatif entre ses racines : $f(x) - y_D < 0$, donc $\\mathcal{C}$ est en dessous de $D$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const C = cubique();
    const vMax = C.a > 0 ? C.f(C.p) : C.f(C.q), vMin = C.a > 0 ? C.f(C.q) : C.f(C.p);
    const asked = choix(["max", "min"]);
    return {
      titre: "Étude d'un polynôme de degré 3",
      enonce: `Soit $f(x) = ${C.tex}$ sur $\\mathbb{R}$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(C.derTxt, C.der, X), competence: "degre3", correction: `$f'(x) = ${C.der} = ${3 * C.a}${facteur(C.p)}${facteur(C.q)}$.` },
        { texte: "Plus petite valeur où $f'$ s'annule :", reponse: valeur(C.p), competence: "signeDerivee", correction: `$f'(x) = ${3 * C.a}${facteur(C.p)}${facteur(C.q)}$ s'annule en $${C.p}$ et $${C.q}$.` },
        { texte: "Plus grande valeur où $f'$ s'annule :", reponse: valeur(C.q), competence: "signeDerivee", correction: `C'est $${C.q}$.` },
        { texte: `Sur $[${C.p}\\,;${C.q}]$, $f$ est :`, reponse: qcm(VARS, C.a > 0 ? 1 : 0), competence: "tableau", correction: `Un trinôme est du signe opposé à son coefficient $${3 * C.a}$ entre ses racines : $f'$ est ${C.a > 0 ? "négative" : "positive"}, $f$ est ${C.a > 0 ? "décroissante" : "croissante"}.` },
        { texte: `Valeur du ${asked === "max" ? "maximum" : "minimum"} local de $f$ :`, reponse: valeur(asked === "max" ? vMax : vMin), competence: "extremum",
          correction: `Le ${asked === "max" ? "maximum" : "minimum"} local est atteint en $${(asked === "max") === (C.a > 0) ? C.p : C.q}$ : il vaut $${asked === "max" ? vMax : vMin}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const k = entier(1, 4), d = entier(-3, 3), m = entier(-4, 4);
    const k2 = k * k, den = d === 0 ? "x" : `${lin(1, -d)}`;
    const ftex = `${lin(1, m)} + \\dfrac{${k2}}{${den}}`;
    return {
      titre: "Étude d'une fonction rationnelle",
      enonce: `Soit $f(x) = ${ftex}$ sur $]${d}\\,;+\\infty[$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`1-${k2}/(x-(${d}))^2`, `1 - \\dfrac{${k2}}{${d === 0 ? "x^2" : `(${den})^2`}}`, X), competence: "rationnelle", correction: `$f'(x) = 1 + ${k2} \\times \\left(-\\dfrac{1}{${d === 0 ? "x^2" : `(${den})^2`}}\\right) = \\dfrac{${d === 0 ? "x^2" : `(${den})^2`} - ${k2}}{${d === 0 ? "x^2" : `(${den})^2`}}$.` },
        { texte: "Valeur de $x$ où $f'$ s'annule :", reponse: valeur(d + k), competence: "signeDerivee", correction: `Sur $]${d}\\,;+\\infty[$, $${den} > 0$ et $${d === 0 ? "x^2" : `(${den})^2`} = ${k2} \\iff ${den} = ${k} \\iff x = ${d + k}$.` },
        { texte: `Sur $]${d}\\,;${d + k}]$, $f$ est :`, reponse: qcm(VARS, 1), competence: "tableau", correction: `Pour $${d} < x < ${d + k}$, $0 < ${den} < ${k}$ donc $${d === 0 ? "x^2" : `(${den})^2`} < ${k2}$ : $f'(x) < 0$, $f$ est décroissante.` },
        { texte: `Minimum de $f$ sur $]${d}\\,;+\\infty[$ :`, reponse: valeur(d + m + 2 * k), competence: "extremum", correction: `$f$ décroît puis croît : minimum $f(${d + k}) = ${d + k} ${m < 0 ? "-" : "+"} ${Math.abs(m)} + \\dfrac{${k2}}{${k}} = ${d + m + 2 * k}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entierNonNul(-2, 2), c = entier(-4, 4);
    const m = 3 * a * a + c, o = -2 * a ** 3;
    return {
      titre: "Position d'une courbe et d'une tangente",
      enonce: `Soit $f(x) = ${texSomme([[1, "x^3"], [c, "x"]])}$, de courbe $\\mathcal{C}$, et $T$ sa tangente au point d'abscisse $${a}$.`,
      questions: [
        { texte: `$f'(${a}) = \\dots$`, reponse: valeur(m), competence: "signeDerivee", correction: `$f'(x) = ${texSomme([[3, "x^2"], [c, ""]])}$ donc $f'(${a}) = ${m}$.` },
        { texte: "Équation de $T$ : $y = \\dots$", reponse: expr(txtSomme([[m, "x"], [o, ""]]), lin(m, o), X), competence: "position", correction: `$f(${a}) = ${a ** 3 + c * a}$, $y = ${m}(x - ${par(a)}) ${a ** 3 + c * a < 0 ? "-" : "+"} ${Math.abs(a ** 3 + c * a)} = ${lin(m, o)}$.` },
        { texte: "Développer $f(x) - (" + lin(m, o) + ")$.", reponse: expr(txtSomme([[1, "x^3"], [-3 * a * a, "x"], [2 * a ** 3, ""]]), texSomme([[1, "x^3"], [-3 * a * a, "x"], [2 * a ** 3, ""]]), X), competence: "position", correction: `$f(x) - (${lin(m, o)}) = ${texSomme([[1, "x^3"], [-3 * a * a, "x"], [2 * a ** 3, ""]])}$, que l'on peut factoriser : $(${lin(1, -a)})^2(${lin(1, 2 * a)})$.` },
        { texte: "Abscisse de l'autre point commun à $\\mathcal{C}$ et $T$ :", reponse: valeur(-2 * a), competence: "position", correction: `$(${lin(1, -a)})^2(${lin(1, 2 * a)}) = 0 \\iff x = ${a}$ ou $x = ${-2 * a}$.` },
        { texte: `Pour $x > ${-2 * a}$, $\\mathcal{C}$ est :`, reponse: qcm(["au-dessus de $T$", "en dessous de $T$"], 0), competence: "position", correction: `Pour $x > ${-2 * a}$, $(${lin(1, -a)})^2 \\geq 0$ et $${lin(1, 2 * a)} > 0$ : la différence est positive, $\\mathcal{C}$ est au-dessus de $T$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(1, 4), k3 = k ** 3;
    return {
      titre: "Démontrer une inégalité",
      enonce: `On veut montrer que pour tout réel $x \\geq 0$, $2x^3 + ${k3} \\geq ${3 * k}x^2$. On pose $g(x) = 2x^3 - ${3 * k}x^2 + ${k3}$ sur $[0\\,;+\\infty[$.`,
      questions: [
        { texte: "$g'(x) = \\dots$", reponse: expr(`6*x^2-${6 * k}*x`, `6x^2 - ${6 * k}x`, X), competence: "signeDerivee", correction: `$g'(x) = 6x^2 - ${6 * k}x = 6x(x - ${k})$.` },
        { texte: `Sur $[0\\,;${k}]$, $g$ est :`, reponse: qcm(VARS, 1), competence: "tableau", correction: `Pour $0 < x < ${k}$, $6x > 0$ et $x - ${k} < 0$ : $g'(x) < 0$, $g$ est décroissante.` },
        { texte: "Valeur de $x$ où $g$ atteint son minimum sur $[0\\,;+\\infty[$ :", reponse: valeur(k), competence: "extremum", correction: `$g$ décroît sur $[0\\,;${k}]$ puis croît : minimum en $${k}$.` },
        { texte: "Valeur de ce minimum :", reponse: valeur(0), competence: "extremum", correction: `$g(${k}) = ${2 * k3} - ${3 * k3} + ${k3} = 0$.` },
        { texte: "On en déduit :", reponse: qcmMelange(`pour tout $x \\geq 0$, $2x^3 + ${k3} \\geq ${3 * k}x^2$`, `pour tout $x \\geq 0$, $2x^3 + ${k3} \\leq ${3 * k}x^2$`, `il existe $x \\geq 0$ tel que $2x^3 + ${k3} < ${3 * k}x^2$`), competence: "inegalite", correction: `Le minimum de $g$ est $0$, donc $g(x) \\geq 0$, c'est-à-dire $2x^3 + ${k3} \\geq ${3 * k}x^2$, avec égalité seulement en $x = ${k}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(1, 6), m = entier(1, 3), m2 = m * m;
    const ktex = k === 1 ? "" : k;
    return {
      titre: "Extremums d'une fonction rationnelle",
      enonce: `Soit $f(x) = \\dfrac{${ktex}x}{x^2 + ${m2}}$ sur $\\mathbb{R}$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`${k}*(${m2}-x^2)/(x^2+${m2})^2`, `\\dfrac{${k === 1 ? "" : k}${k === 1 ? `${m2} - x^2` : `(${m2} - x^2)`}}{(x^2 + ${m2})^2}`, X), competence: "rationnelle", correction: `$f'(x) = \\dfrac{${k}(x^2 + ${m2}) - ${ktex}x \\times 2x}{(x^2 + ${m2})^2} = \\dfrac{${k}(${m2} - x^2)}{(x^2 + ${m2})^2}$.` },
        { texte: "Valeur positive où $f'$ s'annule :", reponse: valeur(m), competence: "signeDerivee", correction: `Le dénominateur est strictement positif ; $${m2} - x^2 = 0 \\iff x = ${m}$ ou $x = -${m}$.` },
        { texte: `Sur $[-${m}\\,;${m}]$, $f$ est :`, reponse: qcm(VARS, 0), competence: "tableau", correction: `Pour $-${m} < x < ${m}$, $x^2 < ${m2}$ donc $f'(x) > 0$ : $f$ est croissante.` },
        { texte: "Maximum de $f$ sur $\\mathbb{R}$ :", reponse: fraction(k, 2 * m), competence: "extremum", correction: `$f$ croît sur $[-${m}\\,;${m}]$ et décroît après : maximum $f(${m}) = \\dfrac{${k * m}}{${2 * m2}} = ${texFrac(k, 2 * m)}$.` },
        { texte: "Minimum de $f$ sur $\\mathbb{R}$ :", reponse: fraction(-k, 2 * m), competence: "extremum", correction: `De même, $f$ décroît sur $]-\\infty\\,;-${m}]$ puis croît : minimum $f(-${m}) = ${texFrac(-k, 2 * m)}$ ($f$ est impaire).` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const k = entier(1, 5), L = 6 * k;
    return {
      titre: "Boîte de volume maximal",
      enonce: `Dans une plaque carrée de côté $${L}$ cm, on découpe aux quatre coins un carré de côté $x$ cm ($0 < x < ${L / 2}$), puis on relève les bords pour former une boîte sans couvercle.`,
      questions: [
        { texte: "Volume $V(x)$ de la boîte, en cm³ : $V(x) = \\dots$", reponse: expr(`x*(${L}-2*x)^2`, `x(${L} - 2x)^2`, X), competence: "optimisation", correction: `Le fond est un carré de côté $${L} - 2x$ et la hauteur vaut $x$ : $V(x) = x(${L} - 2x)^2$.` },
        { texte: "$V'(x) = \\dots$", reponse: expr(`12*x^2-${8 * L}*x+${L * L}`, `12x^2 - ${8 * L}x + ${L * L}`, X), competence: "signeDerivee", correction: `$V(x) = 4x^3 - ${4 * L}x^2 + ${L * L}x$, donc $V'(x) = 12x^2 - ${8 * L}x + ${L * L} = (${L} - 2x)(${L} - 6x)$.` },
        { texte: `Valeur de $x$ dans $]0\\,;${L / 2}[$ où $V'$ s'annule :`, reponse: valeur(k), competence: "signeDerivee", correction: `$(${L} - 2x)(${L} - 6x) = 0 \\iff x = ${L / 2}$ ou $x = ${k}$ ; seule $${k}$ est dans l'intervalle.` },
        { texte: `Sur $]0\\,;${k}]$, $V$ est :`, reponse: qcm(VARS, 0), competence: "tableau", correction: `Pour $0 < x < ${k}$, les deux facteurs sont positifs : $V'(x) > 0$, $V$ est croissante (puis décroissante sur $[${k}\\,;${L / 2}[$).` },
        { texte: "Volume maximal, en cm³ :", reponse: valeur(16 * k ** 3), competence: "optimisation", correction: `$V(${k}) = ${k} \\times ${4 * k}^2 = ${16 * k ** 3}$ cm³.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const k = entier(2, 9), al = entier(2, 20), cf = k * k;
    return {
      titre: "Minimiser un coût moyen",
      enonce: `Une entreprise fabrique $x$ centaines d'objets ($x > 0$). Le coût total, en milliers d'euros, est $C(x) = x^2 + ${al}x + ${cf}$. Le coût moyen est $C_M(x) = \\dfrac{C(x)}{x}$.`,
      questions: [
        { texte: "$C_M(x) = x + \\dots$ (complète l'expression)", reponse: expr(`${al}+${cf}/x`, `${al} + \\dfrac{${cf}}{x}`, X), competence: "rationnelle", correction: `$C_M(x) = \\dfrac{x^2 + ${al}x + ${cf}}{x} = x + ${al} + \\dfrac{${cf}}{x}$.` },
        { texte: "$C_M'(x) = \\dots$", reponse: expr(`1-${cf}/x^2`, `1 - \\dfrac{${cf}}{x^2}`, X), competence: "rationnelle", correction: `$C_M'(x) = 1 - \\dfrac{${cf}}{x^2} = \\dfrac{x^2 - ${cf}}{x^2}$.` },
        { texte: "Production (en centaines) qui minimise le coût moyen :", reponse: valeur(k), competence: "optimisation", correction: `Sur $]0\\,;+\\infty[$, $C_M'(x)$ a le signe de $x^2 - ${cf} = (x - ${k})(x + ${k})$ : négatif sur $]0\\,;${k}]$, positif ensuite. Minimum en $x = ${k}$.` },
        { texte: "Coût moyen minimal (en milliers d'euros par centaine) :", reponse: valeur(2 * k + al), competence: "optimisation", correction: `$C_M(${k}) = ${k} + ${al} + \\dfrac{${cf}}{${k}} = ${2 * k + al}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
