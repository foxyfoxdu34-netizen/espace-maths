// Banque d'exercices interactifs : Première, Fonction exponentielle.
import { entier, entierNonNul, choix, frac, texFrac, txtFrac, texSomme, txtSomme, expr, valeur, fraction, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  definition: { libelle: "Définition de la fonction exponentielle", partie: "Cours", titre: "1. Définition" },
  algebre: { libelle: "Propriétés algébriques de l'exponentielle", partie: "Cours", titre: "2. Propriétés algébriques" },
  suites: { libelle: "Suites géométriques de terme e^(na)", partie: "Cours", titre: "5. Lien avec les suites géométriques" },
  etude: { libelle: "Signe et variations de la fonction exponentielle", partie: "Cours", titre: "3. Signe, variations, courbe" },
  derivee: { libelle: "Dériver x ↦ e^(ax + b)", partie: "Cours", titre: "4. Les fonctions" },
  equations: { libelle: "Résoudre une équation avec des exponentielles", partie: "Fiches méthodes", titre: "Résoudre une équation ou une inéquation" },
  inequations: { libelle: "Résoudre une inéquation avec des exponentielles", partie: "Fiches méthodes", titre: "Résoudre une équation ou une inéquation" },
  produit: { libelle: "Dériver un produit u × e^(ax + b)", partie: "Fiches méthodes", titre: "Étudier une fonction du type" },
  variations: { libelle: "Étudier les variations et l'extremum", partie: "Fiches méthodes", titre: "Étudier une fonction du type" },
};

const X = ["x"];
const lin = (a, b) => texSomme([[a, "x"], [b, ""]]);
const linTxt = (a, b) => `(${a}*x+(${b}))`;
const coef = (a) => (a === 1 ? "" : a === -1 ? "-" : String(a));
// e^n en LaTeX (e pour n = 1)
const pe = (n) => (n === 1 ? "e" : `e^{${n}}`);
// k e^n en LaTeX, entier si n = 0
const kpe = (k, n) => (n === 0 ? String(k) : coef(k) + pe(n));
// exposant a(n + 1)
const an1 = (a) => (a === 1 ? "n + 1" : `${coef(a)}(n + 1)`);
// e^{ax + b} en LaTeX et pour le calcul
const E = (a, b) => `e^{${lin(a, b)}}`;
const Et = (a, b) => `e^${linTxt(a, b)}`;
// k e^{…} en LaTeX
const kE = (k, a, b) => `${coef(k)}${E(a, b)}`;
// Facteur affine devant une exponentielle : (2x + 1), x, -x…
const facteur = (m, p) => (p === 0 ? coef(m) + "x" : `(${lin(m, p)})`);
// Ensembles de solutions proposés dans les QCM d'inéquations
const intervalles = (t) => [`$]${t}\\,;+\\infty[$`, `$]-\\infty\\,;${t}[$`, `$[${t}\\,;+\\infty[$`, `$]-\\infty\\,;${t}]$`];

// Résolution de e^{ax+b} ? e^{cx+d} : (a - c)x ? d - b
function inequationAffine(a, b, c, d, large) {
  const k = a - c, r = d - b, t = texFrac(r, k);
  const [sup, inf, supL, infL] = intervalles(t);
  const versLeHaut = k > 0;
  const bonne = versLeHaut ? (large ? supL : sup) : (large ? infL : inf);
  return { k, r, t, bonne, options: [sup, inf, supL, infL] };
}

const automatismes = [
  () => {
    const a = entierNonNul(-6, 6);
    let b; do b = entierNonNul(-6, 6); while (a + b === 0);
    return {
      texte: `Écrire $${pe(a)} \\times ${pe(b)}$ sous la forme $e^k$.`,
      reponse: expr(`e^(${a + b})`, `e^{${a + b}}`), competence: "algebre",
      correction: `$e^a \\times e^b = e^{a + b}$ : $${pe(a)} \\times ${pe(b)} = e^{${a} ${b < 0 ? "-" : "+"} ${Math.abs(b)}} = e^{${a + b}}$.`,
    };
  },
  () => {
    const a = entierNonNul(-6, 6);
    let b; do b = entierNonNul(-6, 6); while (a - b === 0);
    return {
      texte: `Écrire $\\dfrac{${pe(a)}}{${pe(b)}}$ sous la forme $e^k$.`,
      reponse: expr(`e^(${a - b})`, `e^{${a - b}}`), competence: "algebre",
      correction: `$\\dfrac{e^a}{e^b} = e^{a - b}$ : $e^{${a} - ${par(b)}} = e^{${a - b}}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), n = entier(2, 4);
    return {
      texte: `Écrire $\\left(${pe(a)}\\right)^${n}$ sous la forme $e^k$.`,
      reponse: expr(`e^(${a * n})`, `e^{${a * n}}`), competence: "algebre",
      correction: `$(e^a)^n = e^{na}$ : $\\left(${pe(a)}\\right)^${n} = e^{${n} \\times ${par(a)}} = e^{${a * n}}$.`,
    };
  },
  () => {
    const a = entierNonNul(-7, 7);
    return {
      texte: `Écrire $\\dfrac{1}{${pe(a)}}$ sous la forme $e^k$.`,
      reponse: expr(`e^(${-a})`, `e^{${-a}}`), competence: "algebre",
      correction: `$\\dfrac{1}{e^a} = e^{-a}$ : $\\dfrac{1}{${pe(a)}} = e^{${-a}}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4);
    let b, c, d;
    do { b = entier(-5, 5); c = entierNonNul(-4, 4); d = entier(-5, 5); } while (a + c === 0 || b + d === 0);
    return {
      texte: `Simplifier $${E(a, b)} \\times ${E(c, d)}$ sous la forme $e^{\\dots}$.`,
      reponse: expr(Et(a + c, b + d), E(a + c, b + d), X), competence: "algebre",
      correction: `On ajoute les exposants : $(${lin(a, b)}) + (${lin(c, d)}) = ${lin(a + c, b + d)}$, donc le produit vaut $${E(a + c, b + d)}$.`,
    };
  },
  () => {
    const b = entierNonNul(-4, 4), n = entier(2, 3);
    // (e^{x+b})^n / e^{x} = e^{(n-1)x + nb}
    return {
      texte: `Simplifier $\\dfrac{\\left(${E(1, b)}\\right)^${n}}{e^{x}}$ sous la forme $e^{\\dots}$.`,
      reponse: expr(Et(n - 1, n * b), E(n - 1, n * b), X), competence: "algebre",
      correction: `$\\left(${E(1, b)}\\right)^${n} = e^{${n}(${lin(1, b)})} = ${E(n, n * b)}$, puis on retranche l'exposant $x$ : $${E(n - 1, n * b)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entierNonNul(-8, 8);
    return {
      texte: `Résoudre $${E(a, b)} = 1$. $x = \\dots$`,
      reponse: fraction(-b, a), competence: "equations",
      correction: `$1 = e^0$ et $e^u = e^v \\iff u = v$ : $${lin(a, b)} = 0 \\iff x = ${texFrac(-b, a)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5);
    let b, c, d;
    do { b = entier(-6, 6); c = entier(-5, 5); d = entier(-6, 6); } while (c === a || d === b);
    return {
      texte: `Résoudre $${E(a, b)} = ${E(c, d)}$. $x = \\dots$`,
      reponse: fraction(d - b, a - c), competence: "equations",
      correction: `$e^u = e^v \\iff u = v$ : $${lin(a, b)} = ${lin(c, d)} \\iff ${a - c === 1 ? "" : a - c === -1 ? "-" : a - c}x = ${d - b} \\iff x = ${texFrac(d - b, a - c)}$.`,
    };
  },
  () => {
    const r1 = entier(-5, 3), r2 = r1 + entier(1, 5), s = r1 + r2, p = r1 * r2;
    const [quoi, v] = choix([["la plus petite", r1], ["la plus grande", r2]]);
    return {
      texte: `Donner ${quoi} solution de $e^{x^2} = e^{${texSomme([[s, "x"], [-p, ""]])}}$.`,
      reponse: valeur(v), competence: "equations",
      correction: `$e^{x^2} = e^{${texSomme([[s, "x"], [-p, ""]])}} \\iff ${texSomme([[1, "x^2"], [-s, "x"], [p, ""]])} = 0 \\iff (x - ${par(r1)})(x - ${par(r2)}) = 0$ : solutions $${r1}$ et $${r2}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-6, 6), c = entier(-6, 6);
    if (c === b) return automatismes[9]();
    const large = choix([true, false]);
    const { t, bonne, options } = inequationAffine(a, b, 0, c, large);
    return {
      texte: `Ensemble des solutions de $${E(a, b)} ${large ? "\\geq" : ">"} ${pe(c)}$ :`,
      reponse: qcmMelange(bonne, ...options), competence: "inequations",
      correction: `La fonction exponentielle est strictement croissante : $${lin(a, b)} ${large ? "\\geq" : ">"} ${c} \\iff ${coef(a)}x ${large ? "\\geq" : ">"} ${c - b}$${a < 0 ? " (on divise par un nombre négatif : le sens change)" : ""}, soit $x ${(a > 0) === true ? (large ? "\\geq" : ">") : (large ? "\\leq" : "<")} ${t}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-6, 6);
    return {
      texte: `Dériver $f(x) = ${E(a, b)}$.`,
      reponse: expr(`${a}*${Et(a, b)}`, kE(a, a, b), X), competence: "derivee",
      correction: `$\\left(e^{ax + b}\\right)' = ae^{ax + b}$ : $f'(x) = ${kE(a, a, b)}$.`,
    };
  },
  () => {
    const k = entierNonNul(-6, 6), a = entierNonNul(-4, 4);
    return {
      texte: `Dériver $f(x) = ${coef(k)}e^{${coef(a)}x}$.`,
      reponse: expr(`${k * a}*e^(${a}*x)`, `${coef(k * a)}e^{${coef(a)}x}`, X), competence: "derivee",
      correction: `$\\left(e^{ax}\\right)' = ae^{ax}$ : $f'(x) = ${par(k)} \\times ${par(a)}e^{${coef(a)}x} = ${coef(k * a)}e^{${coef(a)}x}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-3, 3);
    return {
      texte: `Soit $f(x) = ${E(a, b)}$. Calculer $f'(0)$.`,
      reponse: expr(`${a}*e^(${b})`, kpe(a, b)), competence: "derivee",
      correction: `$f'(x) = ${kE(a, a, b)}$ donc $f'(0) = ${coef(a)}e^{${b}}${b === 0 ? ` = ${a}` : ""}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4);
    const r = `(${texSomme([[a, "x"], [1, ""]])})e^{${coef(a)}x}`;
    return {
      texte: `Dériver $f(x) = xe^{${coef(a)}x}$.`,
      reponse: expr(`(1+${a}*x)*e^(${a}*x)`, r, X), competence: "produit",
      correction: `$(uv)' = u'v + uv'$ : $f'(x) = 1 \\times e^{${coef(a)}x} + x \\times ${par(a)}e^{${coef(a)}x} = ${r}$.`,
    };
  },
  () => {
    const m = entierNonNul(-4, 4), p = entierNonNul(-6, 6);
    const r = `(${lin(m, m + p)})e^x`.replace("(x)e^x", "xe^x");
    return {
      texte: `Dériver $f(x) = (${lin(m, p)})e^x$.`,
      reponse: expr(`(${m}*x+${m + p})*e^x`, r, X), competence: "produit",
      correction: `$f'(x) = ${m}e^x + (${lin(m, p)})e^x = ${r}$.`,
    };
  },
  () => {
    const a = choix([-3, -2, -1, 1, 2, 3]), k = entier(1, 5);
    return {
      texte: `On pose $u_n = ${k === 1 ? "" : k}e^{${coef(a)}n}$. La suite $(u_n)$ est géométrique ; quelle est sa raison ?`,
      reponse: expr(`e^(${a})`, `${pe(a)}`), competence: "suites",
      correction: `$u_{n+1} = ${k === 1 ? "" : k}e^{${an1(a)}} = ${k === 1 ? "" : k}e^{${coef(a)}n} \\times ${pe(a)}$ : la raison est $${pe(a)}$.`,
    };
  },
  () => {
    const a = choix([-3, -2, -1, 1, 2, 3]);
    return {
      texte: `La suite $u_n = e^{${coef(a)}n}$ est :`,
      reponse: qcmMelange(a > 0 ? "strictement croissante" : "strictement décroissante", "strictement croissante", "strictement décroissante", "constante"), competence: "suites",
      correction: `C'est une suite géométrique de premier terme $1 > 0$ et de raison $${pe(a)}$, ${a > 0 ? "supérieure" : "inférieure"} à $1$ car $${a} ${a > 0 ? ">" : "<"} 0$.`,
    };
  },
  () => {
    const [f, bonne, autres, c, comp] = choix([
      ["e^0", "1", ["0", "e", "-1"], "Par définition, $\\exp(0) = e^0 = 1$.", "definition"],
      ["e^1", "e \\approx 2{,}718", ["1", "0", "e \\approx 3{,}142"], "$e = \\exp(1) \\approx 2{,}718$.", "definition"],
      ["e^{x} \\times e^{-x}", "1", ["0", "e^{x^2}", "-1"], "$e^x \\times e^{-x} = e^{x - x} = e^0 = 1$.", "algebre"],
      ["\\left(e^{x}\\right)'", "e^x", ["xe^{x-1}", "e^{x-1}", "1"], "La fonction exponentielle est égale à sa dérivée.", "definition"],
      ["e^{2x}", "\\left(e^{x}\\right)^2", ["e^{x^2}", "2e^{x}", "e^2 + e^x"], "$(e^x)^2 = e^{2x}$, mais $e^{x^2}$ et $2e^x$ sont différents en général.", "algebre"],
    ]);
    return {
      texte: `$${f}$ est égal à :`,
      reponse: qcmMelange(`$${bonne}$`, ...autres.map((o) => `$${o}$`)), competence: comp, correction: c,
    };
  },
  () => {
    const [t, v, comp, c] = choix([
      ["La fonction exponentielle est l'unique fonction dérivable sur $\\mathbb{R}$ telle que $f' = f$ et $f(0) = 1$.", true, "definition", "C'est sa définition."],
      ["Pour tout réel $x$, $e^x > 0$.", true, "etude", "La fonction exponentielle est strictement positive sur $\\mathbb{R}$."],
      ["Il existe un réel $x$ tel que $e^x = 0$.", false, "etude", "Faux : $e^x > 0$ pour tout réel $x$."],
      ["La fonction exponentielle est strictement décroissante sur $\\mathbb{R}$.", false, "etude", "Faux : sa dérivée $e^x$ est strictement positive, elle est strictement croissante."],
      ["Pour tous réels $a$ et $b$, $e^{a + b} = e^a + e^b$.", false, "algebre", "Faux : $e^{a + b} = e^a \\times e^b$ (par exemple $e^{0 + 0} = 1 \\neq 2$)."],
      ["Pour tous réels $a$ et $b$, $e^a < e^b \\iff a < b$.", true, "inequations", "Car la fonction exponentielle est strictement croissante."],
      ["La tangente à la courbe de $\\exp$ au point d'abscisse $0$ a pour équation $y = x + 1$.", true, "etude", "$\\exp'(0) = e^0 = 1$ et $\\exp(0) = 1$ : $y = 1 \\times (x - 0) + 1 = x + 1$."],
      ["Pour tout réel $x$, $e^{-x} = -e^x$.", false, "algebre", "Faux : $e^{-x} = \\dfrac{1}{e^x}$, qui est strictement positif."],
      ["Pour tout réel $x$, $(x - 2)e^x$ est du signe de $x - 2$.", true, "etude", "Car $e^x > 0$ pour tout réel $x$."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: comp, correction: c };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entier(2, 5), b = entier(2, 5), c = entierNonNul(-4, 4), n = entier(2, 4);
    let d; do d = entierNonNul(-5, 5); while (d === 2);
    const k1 = a + b - c, k2 = n * c - a, k3 = 2 - d;
    return {
      titre: "Propriétés algébriques",
      enonce: `On donne $A = \\dfrac{${pe(a)} \\times ${pe(b)}}{${pe(c)}}$, $B = \\dfrac{\\left(${pe(c)}\\right)^${n}}{${pe(a)}}$ et, pour tout réel $x$, $C(x) = \\dfrac{e^{2x + 2}}{e^{${lin(1, d)}}}$.`,
      questions: [
        { texte: "Écrire $A$ sous la forme $e^k$ : $A = \\dots$", reponse: expr(`e^(${k1})`, `${pe(k1)}`), competence: "algebre", correction: `$A = \\dfrac{e^{${a + b}}}{${pe(c)}} = e^{${a + b} - ${par(c)}} = ${pe(k1)}$.` },
        { texte: "Écrire $B$ sous la forme $e^k$ : $B = \\dots$", reponse: expr(`e^(${k2})`, `${pe(k2)}`), competence: "algebre", correction: `$\\left(${pe(c)}\\right)^${n} = e^{${n * c}}$, donc $B = e^{${n * c} - ${a}} = ${pe(k2)}$.` },
        { texte: "Simplifier $C(x)$ sous la forme $e^{\\dots}$ : $C(x) = \\dots$", reponse: expr(Et(1, k3), E(1, k3), X), competence: "algebre", correction: `$C(x) = e^{(2x + 2) - (${lin(1, d)})} = ${E(1, k3)}$.` },
        { texte: "Calculer $A \\times e^{" + (-k1) + "}$.", reponse: valeur(1), competence: "algebre", correction: `$A \\times e^{${-k1}} = e^{${k1} + ${par(-k1)}} = e^0 = 1$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const a = entierNonNul(-4, 4), b = entier(-3, 3), k = entierNonNul(-5, 5), m = entier(-6, 6);
    const g = texSomme([[k, "e^{-x}"], [m, "x"]]);
    const gp = texSomme([[-k, "e^{-x}"], [m, ""]]);
    return {
      titre: "Dériver des fonctions exponentielles",
      enonce: `Sur $\\mathbb{R}$, on pose $f(x) = ${E(a, b)}$ et $g(x) = ${g}$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`${a}*${Et(a, b)}`, kE(a, a, b), X), competence: "derivee", correction: `$\\left(e^{ax + b}\\right)' = ae^{ax + b}$ : $f'(x) = ${kE(a, a, b)}$.` },
        { texte: "$f'(0) = \\dots$", reponse: expr(`${a}*e^(${b})`, kpe(a, b)), competence: "derivee", correction: `$f'(0) = ${coef(a)}e^{${b}}${b === 0 ? ` = ${a}` : ""}$.` },
        { texte: "$g'(x) = \\dots$", reponse: expr(`${-k}*e^(-x)+${m}`, gp, X), competence: "derivee", correction: `$\\left(e^{-x}\\right)' = -e^{-x}$ : $g'(x) = ${gp}$.` },
        { texte: "$g'(0) = \\dots$", reponse: valeur(m - k), competence: "derivee", correction: `$g'(0) = ${-k} \\times e^0 ${m < 0 ? "-" : "+"} ${Math.abs(m)} = ${m - k}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entierNonNul(-4, 4), b = entierNonNul(-8, 8);
    const c = entierNonNul(-4, 4), d = entier(-6, 6);
    let e2; do e2 = entier(-4, 4); while (e2 === c);
    const f2 = entier(-6, 6);
    let r1, r2;
    do { r1 = entier(-4, 2); r2 = r1 + entier(1, 5); } while (r1 === 0 || r2 === 0);
    const s = r1 + r2, p = r1 * r2;
    return {
      titre: "Équations avec des exponentielles",
      enonce: `On résout dans $\\mathbb{R}$ les équations $(E_1) : ${E(a, b)} = 1$, $(E_2) : ${E(c, d)} = ${E(e2, f2)}$ et $(E_3) : e^{x^2} \\times ${pe(p)} = e^{${texSomme([[s, "x"]])}}$.`,
      questions: [
        { texte: "Solution de $(E_1)$ : $x = \\dots$", reponse: fraction(-b, a), competence: "equations", correction: `$1 = e^0$, donc $(E_1) \\iff ${lin(a, b)} = 0 \\iff x = ${texFrac(-b, a)}$.` },
        { texte: "Solution de $(E_2)$ : $x = \\dots$", reponse: fraction(f2 - d, c - e2), competence: "equations", correction: `$e^u = e^v \\iff u = v$ : $${lin(c, d)} = ${lin(e2, f2)} \\iff ${coef(c - e2)}x = ${f2 - d} \\iff x = ${texFrac(f2 - d, c - e2)}$.` },
        { texte: "Plus petite solution de $(E_3)$ :", reponse: valeur(r1), competence: "equations", correction: `$e^{x^2} \\times ${pe(p)} = e^{x^2 ${p < 0 ? "-" : "+"} ${Math.abs(p)}}$, donc $(E_3) \\iff ${texSomme([[1, "x^2"], [-s, "x"], [p, ""]])} = 0$. Le discriminant vaut $${s * s - 4 * p}$ et les solutions sont $${r1}$ et $${r2}$.` },
        { texte: "Plus grande solution de $(E_3)$ :", reponse: valeur(r2), competence: "equations", correction: `$(x - ${par(r1)})(x - ${par(r2)}) = 0$ : la plus grande solution est $${r2}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entierNonNul(-4, 4);
    let b, c, d;
    do { b = entier(-6, 6); c = entier(-4, 4); d = entier(-6, 6); } while (c === a || d === b);
    const large = choix([true, false]);
    const I = inequationAffine(a, b, c, d, large);
    const r1 = entier(-4, 2), r2 = r1 + entier(2, 5), s = r1 + r2, p = r1 * r2;
    const sg = large ? "\\geq" : ">";
    return {
      titre: "Inéquations avec des exponentielles",
      enonce: `On résout dans $\\mathbb{R}$ les inéquations $(I_1) : ${E(a, b)} ${sg} ${E(c, d)}$ et $(I_2) : e^{x^2} \\leq e^{${texSomme([[s, "x"], [-p, ""]])}}$.`,
      questions: [
        { texte: `$(I_1)$ équivaut à $${coef(a - c)}x ${sg} k$ avec $k = \\dots$`, reponse: valeur(d - b), competence: "inequations", correction: `La fonction exponentielle est strictement croissante : $(I_1) \\iff ${lin(a, b)} ${sg} ${lin(c, d)} \\iff ${coef(a - c)}x ${sg} ${d - b}$.` },
        { texte: "Ensemble des solutions de $(I_1)$ :", reponse: qcmMelange(I.bonne, ...I.options), competence: "inequations", correction: `On divise par $${a - c}$${a - c < 0 ? ", négatif, donc le sens de l'inégalité change" : ", positif"} : $x ${a - c > 0 ? sg : large ? "\\leq" : "<"} ${I.t}$, soit $${I.bonne.slice(1, -1)}$.` },
        { texte: "$(I_2)$ admet pour ensemble de solutions un intervalle $[\\alpha\\,;\\beta]$. $\\alpha = \\dots$", reponse: valeur(r1), competence: "inequations", correction: `$(I_2) \\iff x^2 \\leq ${texSomme([[s, "x"], [-p, ""]])} \\iff ${texSomme([[1, "x^2"], [-s, "x"], [p, ""]])} \\leq 0$. Ce trinôme a pour racines $${r1}$ et $${r2}$ et il est négatif entre ses racines : $\\alpha = ${r1}$.` },
        { texte: "$\\beta = \\dots$", reponse: valeur(r2), competence: "inequations", correction: `$\\beta = ${r2}$ : l'ensemble des solutions est $[${r1}\\,;${r2}]$.` },
        { texte: "Combien d'entiers sont solutions de $(I_2)$ ?", reponse: valeur(r2 - r1 + 1), competence: "inequations", correction: `Les entiers de $${r1}$ à $${r2}$ : il y en a $${r2} - ${par(r1)} + 1 = ${r2 - r1 + 1}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entierNonNul(-3, 3), x0 = entier(-3, 2), b = -a * x0 - a;
    const f = `${facteur(a, b)}e^x`;
    const fp = `${facteur(a, a + b)}e^x`;
    const nature = a > 0 ? "un minimum" : "un maximum";
    return {
      titre: "Étude d'une fonction du type (ax + b)e^x",
      enonce: `Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = ${f}$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`(${a}*x+(${a + b}))*e^x`, fp, X), competence: "produit", correction: `$(uv)' = u'v + uv'$ avec $u = ${lin(a, b)}$ et $v = e^x$ : $f'(x) = ${a}e^x + (${lin(a, b)})e^x = ${fp}$.` },
        { texte: "Valeur de $x$ en laquelle $f'$ s'annule :", reponse: valeur(x0), competence: "variations", correction: `$e^x > 0$, donc $f'(x)$ est du signe de $${lin(a, a + b)}$, qui s'annule en $x = ${x0}$.` },
        { texte: `En $x = ${x0}$, la fonction $f$ admet :`, reponse: qcmMelange(nature, "un minimum", "un maximum", "ni minimum ni maximum"), competence: "variations", correction: `$${lin(a, a + b)}$ est ${a > 0 ? "négatif puis positif" : "positif puis négatif"} (coefficient $${a}$ ${a > 0 ? "positif" : "négatif"}) : $f$ est ${a > 0 ? "décroissante puis croissante" : "croissante puis décroissante"}, elle admet ${nature} en $${x0}$.` },
        { texte: "Valeur de cet extremum :", reponse: expr(`${-a}*e^(${x0})`, kpe(-a, x0)), competence: "variations", correction: `$f(${x0}) = (${a} \\times ${par(x0)} ${b < 0 ? "-" : "+"} ${Math.abs(b)})e^{${x0}} = ${kpe(-a, x0)}$.` },
        { texte: "Pour quelle valeur de $x$ a-t-on $f(x) = 0$ ?", reponse: fraction(-b, a), competence: "etude", correction: `$e^x \\neq 0$, donc $f(x) = 0 \\iff ${lin(a, b)} = 0 \\iff x = ${texFrac(-b, a)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = choix([-2, -1, 1, 2]), k = entier(2, 6), n = entier(3, 6);
    return {
      titre: "Une suite géométrique",
      enonce: `Pour tout entier naturel $n$, on pose $u_n = ${k}e^{${coef(a)}n}$.`,
      questions: [
        { texte: "$u_0 = \\dots$", reponse: valeur(k), competence: "suites", correction: `$u_0 = ${k}e^0 = ${k}$.` },
        { texte: "Pour tout $n$, $\\dfrac{u_{n+1}}{u_n} = \\dots$", reponse: expr(`e^(${a})`, `${pe(a)}`), competence: "suites", correction: `$\\dfrac{u_{n+1}}{u_n} = \\dfrac{${k}e^{${an1(a)}}}{${k}e^{${coef(a)}n}} = e^{${coef(a)}(n + 1) - ${a === 1 ? "n" : `(${coef(a)}n)`}} = ${pe(a)}$ : $(u_n)$ est géométrique de raison $${pe(a)}$.` },
        { texte: "La suite $(u_n)$ est :", reponse: qcmMelange(a > 0 ? "strictement croissante" : "strictement décroissante", "strictement croissante", "strictement décroissante", "ni croissante ni décroissante"), competence: "suites", correction: `Premier terme $${k} > 0$ et raison $${pe(a)} ${a > 0 ? "> 1" : "\\in\\, ]0\\,;1["}$ car $${a} ${a > 0 ? ">" : "<"} 0$ et $\\exp$ est strictement croissante.` },
        { texte: `$u_{${n}} = \\dots$ (valeur exacte)`, reponse: expr(`${k}*e^(${a * n})`, `${k}e^{${a * n}}`), competence: "suites", correction: `$u_{${n}} = u_0 \\times \\left(${pe(a)}\\right)^{${n}} = ${k}e^{${a * n}}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = choix([-2, -1, 1, 2]);
    const m = Math.abs(a) === 2 ? choix([-4, -2, 2, 4]) : entierNonNul(-3, 3);
    let x0; do x0 = entier(-3, 3); while (a * x0 + 1 === 0 || Math.abs(a * x0) > 4);
    const p = (-m * (a * x0 + 1)) / a;
    const b = choix([-2, -1, 1, 2]) - a * x0; // exposant en x0 entre -2 et 2
    const e0 = a * x0 + b;
    const am = a * m, cst = m + a * p;
    const f = `${facteur(m, p)}${E(a, b)}`;
    const fp = `${facteur(am, cst)}${E(a, b)}`;
    const nature = am > 0 ? "un minimum" : "un maximum";
    const T = `${b === 0 ? "" : `${pe(b)}`}${b === 0 ? texSomme([[cst, "x"], [p, ""]]) : `(${texSomme([[cst, "x"], [p, ""]])})`}`;
    return {
      titre: "Dériver un produit u × e^(ax + b)",
      enonce: `Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = ${f}$.`,
      questions: [
        { texte: "$f'(x) = \\dots$ (sous forme factorisée)", reponse: expr(`(${am}*x+(${cst}))*${Et(a, b)}`, fp, X), competence: "produit", correction: `$(uv)' = u'v + uv'$ avec $u = ${lin(m, p)}$ et $v = ${E(a, b)}$, $v' = ${kE(a, a, b)}$ : $f'(x) = ${m}${E(a, b)} + ${par(a)}(${lin(m, p)})${E(a, b)} = ${fp}$.` },
        { texte: "Valeur de $x$ en laquelle $f$ admet un extremum :", reponse: valeur(x0), competence: "variations", correction: `$${E(a, b)} > 0$, donc $f'(x)$ a le signe de $${lin(am, cst)}$, qui s'annule en changeant de signe en $x = ${x0}$.` },
        { texte: "Cet extremum est :", reponse: qcmMelange(nature, "un minimum", "un maximum"), competence: "variations", correction: `Le coefficient $${am}$ est ${am > 0 ? "positif" : "négatif"} : $f'$ est ${am > 0 ? "négative puis positive" : "positive puis négative"}, c'est ${nature}.` },
        { texte: "Valeur exacte de cet extremum :", reponse: expr(`${-m / a}*e^(${e0})`, `${coef(-m / a)}${pe(e0)}`), competence: "variations", correction: `$f(${x0}) = (${m} \\times ${par(x0)} ${p < 0 ? "-" : "+"} ${Math.abs(p)})e^{${a} \\times ${par(x0)} ${b < 0 ? "-" : "+"} ${Math.abs(b)}} = ${coef(-m / a)}${pe(e0)}$.` },
        { texte: "Équation de la tangente à la courbe de $f$ au point d'abscisse $0$ : $y = \\dots$", reponse: expr(`e^(${b})*(${cst}*x+(${p}))`, T, X), competence: "derivee", correction: `$f(0) = ${kpe(p, b)}$ et $f'(0) = ${kpe(cst, b)}$ : $y = f'(0)x + f(0) = ${T}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entierNonNul(-3, 3);
    const T = `${pe(a)}x ${1 - a < 0 ? "-" : "+"} ${Math.abs(1 - a) === 1 ? "" : Math.abs(1 - a)}${pe(a)}`;
    const Tsimple = 1 - a === 0 ? `${pe(a)}x` : T;
    return {
      titre: "Tangentes à la courbe de l'exponentielle",
      enonce: `On note $\\mathcal{C}$ la courbe de la fonction exponentielle et, pour un réel $t$, $T_t$ la tangente à $\\mathcal{C}$ au point d'abscisse $t$.`,
      questions: [
        { texte: `Coefficient directeur de $T_{${a}}$ :`, reponse: expr(`e^(${a})`, `${pe(a)}`), competence: "etude", correction: `$\\exp' = \\exp$, donc le coefficient directeur est $${pe(a)}$.` },
        { texte: `Équation de $T_{${a}}$ : $y = \\dots$`, reponse: expr(`e^(${a})*x+(${1 - a})*e^(${a})`, Tsimple, X), competence: "etude", correction: `$y = ${pe(a)}(x - ${par(a)}) + ${pe(a)} = ${pe(a)}x + ${par(1 - a)}${pe(a)}$, soit $y = ${Tsimple}$.` },
        { texte: "Ordonnée à l'origine de $T_t$, en fonction de $t$ :", reponse: expr("(1-t)*e^t", "(1 - t)e^t", ["t"]), competence: "etude", correction: "$T_t : y = e^t(x - t) + e^t = e^tx + (1 - t)e^t$." },
        { texte: "Valeur de $t$ pour laquelle $T_t$ passe par l'origine :", reponse: valeur(1), competence: "etude", correction: "$e^t > 0$, donc $(1 - t)e^t = 0 \\iff t = 1$." },
        { texte: "Équation de cette tangente : $y = \\dots$", reponse: expr("e*x", "ex", X), competence: "etude", correction: "Pour $t = 1$ : $y = e^1x + 0$, soit $y = ex$." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const k = choix([-4, -3, -2, 2, 3, 4, 5]);
    const lo = Math.min(0, k), hi = Math.max(0, k);
    return {
      titre: "Une équation du second degré en e^x",
      enonce: `On considère l'équation $(E) : e^{2x} - (1 + ${pe(k)})e^x + ${pe(k)} = 0$. On pose $X = e^x$.`,
      questions: [
        { texte: "L'équation devient $X^2 - (1 + e^{" + k + "})X + e^{" + k + "} = 0$. Produit des racines de ce trinôme :", reponse: expr(`e^(${k})`, `${pe(k)}`), competence: "algebre", correction: `$e^{2x} = (e^x)^2 = X^2$. On vérifie que $1$ et $${pe(k)}$ sont racines : leur somme est $1 + ${pe(k)}$ et leur produit $${pe(k)}$ (c'est $\\dfrac{c}{a}$).` },
        { texte: "Plus petite solution de $(E)$ :", reponse: valeur(lo), competence: "equations", correction: `$X = 1 \\iff e^x = e^0 \\iff x = 0$ et $X = ${pe(k)} \\iff x = ${k}$. Plus petite solution : $${lo}$.` },
        { texte: "Plus grande solution de $(E)$ :", reponse: valeur(hi), competence: "equations", correction: `Les solutions sont $0$ et $${k}$ : la plus grande est $${hi}$.` },
        { texte: "Nombre d'entiers $x$ vérifiant $e^{2x} - (1 + e^{" + k + "})e^x + e^{" + k + "} < 0$ :", reponse: valeur(hi - lo - 1), competence: "inequations", correction: `$(X - 1)(X - ${pe(k)}) < 0 \\iff X$ est strictement compris entre ses racines $${k > 0 ? `1` : `${pe(k)}`}$ et $${k > 0 ? `${pe(k)}` : `1`}$, soit, par stricte croissance de $\\exp$, $${lo} < x < ${hi}$ : il y a $${hi - lo - 1}$ entier${hi - lo - 1 > 1 ? "s" : ""}.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = choix([-2, -1, 1, 2]);
    const q = `${pe(a)}`, qt = `e^(${a})`;
    const n0 = entier(2, 4);
    return {
      titre: "Somme de termes d'une suite géométrique",
      enonce: `Pour tout entier naturel $n$, on pose $u_n = e^{${coef(a)}n}$ et $S_n = u_0 + u_1 + \\dots + u_n$.`,
      questions: [
        { texte: "Raison de la suite géométrique $(u_n)$ :", reponse: expr(qt, q), competence: "suites", correction: `$u_{n+1} = e^{${an1(a)}} = u_n \\times ${pe(a)}$ : raison $${q}$, premier terme $u_0 = 1$.` },
        { texte: "$S_n = \\dots$ (en fonction de $n$)", reponse: expr(`(1-e^(${a}*(n+1)))/(1-${qt})`, `\\dfrac{1 - e^{${an1(a)}}}{1 - ${q}}`, ["n"]), competence: "suites", correction: `La raison est différente de $1$ : $S_n = u_0 \\times \\dfrac{1 - q^{n+1}}{1 - q} = \\dfrac{1 - e^{${an1(a)}}}{1 - ${q}}$.` },
        { texte: `$S_{${n0}} \\times (1 - ${q}) = \\dots$ (valeur exacte)`, reponse: expr(`1-e^(${a * (n0 + 1)})`, `1 - e^{${a * (n0 + 1)}}`), competence: "suites", correction: `$S_{${n0}}(1 - ${q}) = 1 - e^{${a} \\times ${n0 + 1}} = 1 - e^{${a * (n0 + 1)}}$.` },
        { texte: "La suite $(S_n)$ est :", reponse: qcmMelange("strictement croissante", "strictement décroissante", "constante"), competence: "suites", correction: "$S_{n+1} - S_n = u_{n+1} = e^{" + coef(a) + "(n + 1)} > 0$ : $(S_n)$ est strictement croissante (quel que soit le signe de l'exposant)." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
