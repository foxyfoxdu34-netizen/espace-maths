// Banque d'exercices interactifs : Première, Dérivation.
import { entier, entierNonNul, choix, frac, nb, texFrac, txtFrac, texSomme, txtSomme, expr, valeur, fraction, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  taux: { libelle: "Taux de variation", partie: "Cours", titre: "1. Taux de variation" },
  nombreDerive: { libelle: "Nombre dérivé", partie: "Cours", titre: "2. Nombre dérivé" },
  tangente: { libelle: "Équation de la tangente", partie: "Fiches méthodes", titre: "Déterminer l'équation d'une tangente" },
  usuelles: { libelle: "Dérivées des fonctions usuelles", partie: "Cours", titre: "4. Fonction dérivée et dérivées usuelles" },
  somme: { libelle: "Dériver une somme, un produit par un réel", partie: "Cours", titre: "5. Opérations sur les fonctions dérivables" },
  produit: { libelle: "Dériver un produit", partie: "Fiches méthodes", titre: "Choisir la bonne formule de dérivation" },
  quotient: { libelle: "Dériver un quotient", partie: "Fiches méthodes", titre: "Choisir la bonne formule de dérivation" },
  affine: { libelle: "Dériver x ↦ g(ax + b)", partie: "Cours", titre: "5. Opérations sur les fonctions dérivables" },
};

const X = ["x"];
const lin = (a, b) => texSomme([[a, "x"], [b, ""]]);
const linTxt = (a, b) => `(${a}*x+(${b}))`;
// Quotient en LaTeX avec le signe devant : num / den (den en LaTeX)
const texQ = (num, den) => (num < 0 ? `-\\dfrac{${-num}}{${den}}` : `\\dfrac{${num}}{${den}}`);
// p / (q × den) simplifié, den en LaTeX (ex. \sqrt{x})
function texFracDen(p, q, den) {
  const f = frac(p, q);
  return `${f.p < 0 ? "-" : ""}\\dfrac{${Math.abs(f.p)}}{${f.q === 1 ? "" : f.q}${den}}`;
}
// Somme de termes à coefficients fractionnaires : [[[p, q], "x"], [[p, q], ""]]
function texSommeF(termes) {
  let s = "";
  for (const [[p, q], m] of termes) {
    const f = frac(p, q);
    if (f.p === 0) continue;
    const abs = texFrac(Math.abs(f.p), f.q);
    const t = (m && abs === "1" ? "" : abs) + m;
    s += s === "" ? (f.p < 0 ? "-" : "") + t : (f.p < 0 ? " - " : " + ") + t;
  }
  return s || "0";
}
// « \\dfrac{p}{q} = forme simplifiée », sans répétition inutile
const eqFrac = (p, q) => (texFrac(p, q) === `\\dfrac{${p}}{${q}}` ? texFrac(p, q) : `\\dfrac{${p}}{${q}} = ${texFrac(p, q)}`);
const puiss = (base, n) => (n === 1 ? `(${base})` : `(${base})^${n}`);
const poly3 = (a, b, c, d) => texSomme([[a, "x^3"], [b, "x^2"], [c, "x"], [d, ""]]);
const poly3Txt = (a, b, c, d) => txtSomme([[a, "x^3"], [b, "x^2"], [c, "x"], [d, ""]]);
const der3 = (a, b, c) => texSomme([[3 * a, "x^2"], [2 * b, "x"], [c, ""]]);
const der3Txt = (a, b, c) => txtSomme([[3 * a, "x^2"], [2 * b, "x"], [c, ""]]);

const automatismes = [
  () => {
    const k = entierNonNul(-4, 4), a = entier(-4, 3), b = a + entier(1, 4);
    return {
      texte: `Taux de variation de $f(x) = ${texSomme([[k, "x^2"]])}$ entre $${a}$ et $${b}$ ?`,
      reponse: valeur(k * (a + b)), competence: "taux",
      correction: `$\\dfrac{f(${b}) - f(${a})}{${b} - ${par(a)}} = \\dfrac{${k * b * b} - ${par(k * a * a)}}{${b - a}} = ${k * (a + b)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5);
    const r = texSomme([[2 * a, ""], [1, "h"]]);
    return {
      texte: `Pour $f(x) = x^2$ et $h \\neq 0$, simplifier $\\dfrac{f(${a} + h) - f(${a})}{h}$.`,
      reponse: expr(`2*(${a})+h`, r, ["h"]), competence: "taux",
      correction: `$(${a} + h)^2 - ${par(a)}^2 = ${2 * a}h + h^2$, donc le quotient vaut $${r}$.`,
    };
  },
  () => {
    const a = entierNonNul(-3, 3), b = entier(-6, 6), c = entier(-9, 9), x0 = entier(-3, 3);
    return {
      texte: `$f(x) = ${texSomme([[a, "x^2"], [b, "x"], [c, ""]])}$. Calculer $f'(${x0})$.`,
      reponse: valeur(2 * a * x0 + b), competence: "nombreDerive",
      correction: `$f'(x) = ${texSomme([[2 * a, "x"], [b, ""]])}$ donc $f'(${x0}) = ${2 * a * x0 + b}$.`,
    };
  },
  () => {
    const k = entierNonNul(-6, 6), n = entier(2, 7);
    const r = texSomme([[k * n, n - 1 > 1 ? `x^{${n - 1}}` : "x"]]);
    return {
      texte: `Dériver $f(x) = ${texSomme([[k, `x^{${n}}`]])}$.`,
      reponse: expr(`${k * n}*x^${n - 1}`, r, X), competence: "usuelles",
      correction: `$(x^n)' = nx^{n-1}$ : $f'(x) = ${k} \\times ${n}x${n - 1 > 1 ? `^{${n - 1}}` : ""} = ${r}$.`,
    };
  },
  () => {
    const k = entierNonNul(-9, 9);
    return {
      texte: `Dériver $f(x) = ${texQ(k, "x")}$ sur $]0\\,;+\\infty[$.`,
      reponse: expr(`-(${k})/x^2`, texQ(-k, "x^2"), X), competence: "usuelles",
      correction: `$\\left(\\dfrac{1}{x}\\right)' = -\\dfrac{1}{x^2}$ : $f'(x) = ${k} \\times \\left(-\\dfrac{1}{x^2}\\right) = ${texQ(-k, "x^2")}$.`,
    };
  },
  () => {
    const k = entierNonNul(-8, 8);
    const r = texFracDen(k, 2, "\\sqrt{x}");
    return {
      texte: `Dériver $f(x) = ${texSomme([[k, "\\sqrt{x}"]])}$ sur $]0\\,;+\\infty[$.`,
      reponse: expr(`${k}/(2*sqrt(x))`, r, X), competence: "usuelles",
      correction: `$(\\sqrt{x})' = \\dfrac{1}{2\\sqrt{x}}$ : $f'(x) = ${r}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entier(-6, 6), c = entier(-9, 9), d = entier(-9, 9);
    return {
      texte: `Dériver $f(x) = ${poly3(a, b, c, d)}$.`,
      reponse: expr(der3Txt(a, b, c), der3(a, b, c), X), competence: "somme",
      correction: `On dérive terme à terme (la constante a pour dérivée $0$) : $f'(x) = ${der3(a, b, c)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entierNonNul(-6, 6);
    const r = `\\dfrac{${lin(3 * a, b)}}{2\\sqrt{x}}`;
    return {
      texte: `Dériver $f(x) = (${lin(a, b)})\\sqrt{x}$ sur $]0\\,;+\\infty[$.`,
      reponse: expr(`(${3 * a}*x+(${b}))/(2*sqrt(x))`, r, X), competence: "produit",
      correction: `$(uv)' = u'v + uv'$ : $f'(x) = ${a}\\sqrt{x} + \\dfrac{${lin(a, b)}}{2\\sqrt{x}} = \\dfrac{${2 * a}x + (${lin(a, b)})}{2\\sqrt{x}} = ${r}$.`,
    };
  },
  () => {
    let a, b, c, d;
    do { a = entierNonNul(-5, 5); b = entier(-6, 6); c = entierNonNul(-3, 3); d = entier(-6, 6); } while (a * d - b * c === 0);
    const n = a * d - b * c;
    const r = texQ(n, `(${lin(c, d)})^2`);
    return {
      texte: `Dériver $f(x) = \\dfrac{${lin(a, b)}}{${lin(c, d)}}$ là où le dénominateur ne s'annule pas.`,
      reponse: expr(`(${n})/${linTxt(c, d)}^2`, r, X), competence: "quotient",
      correction: `$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$ : numérateur $${par(a)}(${lin(c, d)}) - ${par(c)}(${lin(a, b)}) = ${n}$, donc $f'(x) = ${r}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entierNonNul(-6, 6), n = entier(2, 4);
    const r = `${n * a}${puiss(lin(a, b), n - 1)}`;
    return {
      texte: `Dériver $f(x) = (${lin(a, b)})^${n}$.`,
      reponse: expr(`${n * a}*${linTxt(a, b)}^${n - 1}`, r, X), competence: "affine",
      correction: `$f(x) = g(${lin(a, b)})$ avec $g(X) = X^${n}$ : $f'(x) = ${par(a)} \\times g'(${lin(a, b)}) = ${par(a)} \\times ${n}${puiss(lin(a, b), n - 1)} = ${r}$.`,
    };
  },
  () => {
    const a = choix([1, 2, 3, 4, 5, 6, -1, -2]), b = a > 0 ? entier(-2, 9) : entier(4, 9);
    const r = texFracDen(a, 2, `\\sqrt{${lin(a, b)}}`);
    return {
      texte: `Dériver $f(x) = \\sqrt{${lin(a, b)}}$ là où $${lin(a, b)} > 0$.`,
      reponse: expr(`${a}/(2*sqrt(${linTxt(a, b)}))`, r, X), competence: "affine",
      correction: `$f(x) = g(${lin(a, b)})$ avec $g = \\sqrt{\\phantom{x}}$ : $f'(x) = ${par(a)} \\times \\dfrac{1}{2\\sqrt{${lin(a, b)}}} = ${r}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-6, 6);
    const r = texQ(-a, `(${lin(a, b)})^2`);
    return {
      texte: `Dériver $f(x) = \\dfrac{1}{${lin(a, b)}}$ là où $${lin(a, b)} \\neq 0$.`,
      reponse: expr(`-(${a})/${linTxt(a, b)}^2`, r, X), competence: "affine",
      correction: `$f(x) = g(${lin(a, b)})$ avec $g(X) = \\dfrac{1}{X}$ : $f'(x) = ${par(a)} \\times \\left(-\\dfrac{1}{(${lin(a, b)})^2}\\right) = ${r}$.`,
    };
  },
  () => {
    const a = entier(-3, 3), b = entier(-4, 4), c = entier(-5, 5);
    const fa = a * a + b * a + c, d = 2 * a + b, r = texSomme([[d, "x"], [fa - d * a, ""]]);
    return {
      texte: `Équation de la tangente au point d'abscisse $${a}$ à la courbe de $f(x) = ${texSomme([[1, "x^2"], [b, "x"], [c, ""]])}$ : $y = \\dots$`,
      reponse: expr(txtSomme([[d, "x"], [fa - d * a, ""]]), r, X), competence: "tangente",
      correction: `$f(${a}) = ${fa}$ et $f'(x) = ${texSomme([[2, "x"], [b, ""]])}$ donc $f'(${a}) = ${d}$. $y = f'(${a})(x - ${par(a)}) + f(${a})$, soit $y = ${r}$.`,
    };
  },
  () => {
    const a = entier(-4, 4), m = entier(-6, 6), p = entier(-8, 8);
    const T = texSomme([[m, "x"], [p, ""]]);
    const [t, r, c] = choix([
      [`f'(${a})`, valeur(m), `$f'(${a})$ est le coefficient directeur de la tangente : $f'(${a}) = ${m}$.`],
      [`f(${a})`, valeur(m * a + p), `Le point de contact est sur la tangente : $f(${a}) = ${par(m)} \\times ${par(a)} ${p < 0 ? "-" : "+"} ${Math.abs(p)} = ${m * a + p}$.`],
    ]);
    return {
      texte: `La tangente à la courbe de $f$ au point d'abscisse $${a}$ a pour équation $y = ${T}$. Que vaut $${t}$ ?`,
      reponse: r, competence: "nombreDerive", correction: c,
    };
  },
  () => {
    const [f, bonne, autres, c] = choix([
      ["\\sqrt{x}", "\\dfrac{1}{2\\sqrt{x}}", ["\\dfrac{1}{\\sqrt{x}}", "2\\sqrt{x}", "\\dfrac{\\sqrt{x}}{2}"], "Sur $]0\\,;+\\infty[$, $(\\sqrt{x})' = \\dfrac{1}{2\\sqrt{x}}$ ($\\sqrt{x}$ n'est pas dérivable en $0$)."],
      ["\\dfrac{1}{x}", "-\\dfrac{1}{x^2}", ["\\dfrac{1}{x^2}", "\\ln x", "-\\dfrac{1}{x}"], "Sur $\\mathbb{R}^*$, $\\left(\\dfrac{1}{x}\\right)' = -\\dfrac{1}{x^2}$."],
      ["x^5", "5x^4", ["5x^6", "4x^5", "x^4"], "$(x^n)' = nx^{n-1}$ : $(x^5)' = 5x^4$."],
      ["x^2", "2x", ["x", "2x^2", "2"], "$(x^2)' = 2x$."],
      ["x", "1", ["x", "0", "2"], "La dérivée de $x \\mapsto x$ est la fonction constante $1$."],
    ]);
    return {
      texte: `La dérivée de $x \\mapsto ${f}$ est :`,
      reponse: qcmMelange(`$${bonne}$`, ...autres.map((o) => `$${o}$`)), competence: "usuelles", correction: c,
    };
  },
  () => {
    const [t, v, comp, c] = choix([
      ["La fonction racine carrée est dérivable en $0$.", false, "usuelles", "Son taux de variation entre $0$ et $h > 0$ vaut $\\dfrac{1}{\\sqrt{h}}$, qui ne tend vers aucun réel : elle n'est pas dérivable en $0$."],
      ["$f'(a)$ est le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $a$.", true, "nombreDerive", "C'est l'interprétation graphique du nombre dérivé."],
      ["Pour toutes fonctions dérivables $u$ et $v$, $(uv)' = u'v'$.", false, "produit", "Faux : $(uv)' = u'v + uv'$."],
      ["Pour toutes fonctions dérivables $u$ et $v$ (avec $v$ non nulle), $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$.", true, "quotient", "C'est la formule de dérivation d'un quotient."],
      ["Pour tout entier $n \\geq 1$, $(x^n)' = nx^{n+1}$.", false, "usuelles", "Faux : $(x^n)' = nx^{n-1}$."],
      ["Une fonction constante a pour dérivée la fonction nulle.", true, "usuelles", "Le taux de variation d'une fonction constante est toujours nul."],
      ["La tangente au point d'abscisse $a$ a pour équation $y = f'(a)(x - a) + f(a)$.", true, "tangente", "C'est la formule du cours."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: comp, correction: c };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entierNonNul(-3, 3), b = entier(-5, 5), c = entierNonNul(-9, 9), d = entier(-9, 9);
    const k = entierNonNul(-6, 6), m = entierNonNul(-5, 5) * 2;
    return {
      titre: "Dérivées usuelles",
      enonce: `On considère $f(x) = ${poly3(a, b, c, d)}$ sur $\\mathbb{R}$, $g(x) = ${texQ(k, "x")}$ et $h(x) = ${texSomme([[m, "\\sqrt{x}"]])}$ sur $]0\\,;+\\infty[$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(der3Txt(a, b, c), der3(a, b, c), X), competence: "somme", correction: `On dérive terme à terme : $f'(x) = ${der3(a, b, c)}$.` },
        { texte: "$g'(x) = \\dots$", reponse: expr(`-(${k})/x^2`, texQ(-k, "x^2"), X), competence: "usuelles", correction: `$g'(x) = ${k} \\times \\left(-\\dfrac{1}{x^2}\\right) = ${texQ(-k, "x^2")}$.` },
        { texte: "$h'(x) = \\dots$", reponse: expr(`${m}/(2*sqrt(x))`, texFracDen(m, 2, "\\sqrt{x}"), X), competence: "usuelles", correction: `$h'(x) = ${m} \\times \\dfrac{1}{2\\sqrt{x}} = ${texFracDen(m, 2, "\\sqrt{x}")}$.` },
        { texte: "$h'(1) = \\dots$", reponse: valeur(m / 2), competence: "nombreDerive", correction: `$h'(1) = \\dfrac{${m}}{2\\sqrt{1}} = ${m / 2}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const a = entierNonNul(-4, 4), c = entier(-6, 6);
    const fa = a * a + c, T = texSomme([[2 * a, "x"], [c - a * a, ""]]);
    return {
      titre: "Taux de variation et nombre dérivé",
      enonce: `Soit $f(x) = ${texSomme([[1, "x^2"], [c, ""]])}$ et $h$ un réel non nul.`,
      questions: [
        { texte: `Simplifier le taux de variation $\\dfrac{f(${a} + h) - f(${a})}{h}$.`, reponse: expr(`2*(${a})+h`, texSomme([[2 * a, ""], [1, "h"]]), ["h"]), competence: "taux", correction: `$f(${a} + h) - f(${a}) = (${a} + h)^2 - ${par(a)}^2 = ${2 * a}h + h^2$ ; en divisant par $h$ : $${texSomme([[2 * a, ""], [1, "h"]])}$.` },
        { texte: `En déduire $f'(${a})$.`, reponse: valeur(2 * a), competence: "nombreDerive", correction: `Quand $h$ tend vers $0$, le taux tend vers $${2 * a}$ : $f'(${a}) = ${2 * a}$.` },
        { texte: `$f(${a}) = \\dots$`, reponse: valeur(fa), competence: "tangente", correction: `$f(${a}) = ${par(a)}^2${c ? ` ${c < 0 ? "-" : "+"} ${Math.abs(c)}` : ""} = ${fa}$.` },
        { texte: `Équation de la tangente au point d'abscisse $${a}$ : $y = \\dots$`, reponse: expr(txtSomme([[2 * a, "x"], [c - a * a, ""]]), T, X), competence: "tangente", correction: `$y = f'(${a})(x - ${par(a)}) + f(${a}) = ${2 * a}(x - ${par(a)}) ${fa < 0 ? "-" : "+"} ${Math.abs(fa)}$, soit $y = ${T}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = choix([1, -1, 2]), b = entier(-3, 3), c = entier(-5, 5), d = entier(-6, 6), x0 = entier(-2, 2);
    const fx0 = a * x0 ** 3 + b * x0 ** 2 + c * x0 + d, m = 3 * a * x0 * x0 + 2 * b * x0 + c;
    const T = texSomme([[m, "x"], [fx0 - m * x0, ""]]);
    return {
      titre: "Équation d'une tangente",
      enonce: `Soit $f(x) = ${poly3(a, b, c, d)}$ et $\\mathcal{C}$ sa courbe. On cherche la tangente $T$ à $\\mathcal{C}$ au point d'abscisse $${x0}$.`,
      questions: [
        { texte: `$f(${x0}) = \\dots$`, reponse: valeur(fx0), competence: "tangente", correction: `On remplace $x$ par $${x0}$ : $f(${x0}) = ${fx0}$.` },
        { texte: "$f'(x) = \\dots$", reponse: expr(der3Txt(a, b, c), der3(a, b, c), X), competence: "somme", correction: `$f'(x) = ${der3(a, b, c)}$.` },
        { texte: `$f'(${x0}) = \\dots$`, reponse: valeur(m), competence: "nombreDerive", correction: `$f'(${x0}) = ${m}$ : c'est le coefficient directeur de $T$.` },
        { texte: "Équation de $T$ : $y = \\dots$", reponse: expr(txtSomme([[m, "x"], [fx0 - m * x0, ""]]), T, X), competence: "tangente", correction: `$y = f'(${x0})(x - ${par(x0)}) + f(${x0}) = ${m}(x - ${par(x0)}) ${fx0 < 0 ? "-" : "+"} ${Math.abs(fx0)}$, soit $y = ${T}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entierNonNul(-3, 3), b = entierNonNul(-5, 5), n = entier(3, 4);
    const p = choix([2, 3, 4]), q = entierNonNul(-6, 6);
    const r1 = `${n * a}${puiss(lin(a, b), n - 1)}`;
    return {
      titre: "Dériver une fonction du type g(ax + b)",
      enonce: `On considère $f(x) = (${lin(a, b)})^${n}$ sur $\\mathbb{R}$, $g(x) = \\sqrt{${lin(p, q)}}$ et $h(x) = \\dfrac{1}{${lin(p, q)}}$ là où ces écritures ont un sens.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`${n * a}*${linTxt(a, b)}^${n - 1}`, r1, X), competence: "affine", correction: `$(g(ax + b))' = a\\,g'(ax + b)$ avec $g(X) = X^${n}$ : $f'(x) = ${par(a)} \\times ${n}${puiss(lin(a, b), n - 1)} = ${r1}$.` },
        { texte: "$g'(x) = \\dots$", reponse: expr(`${p}/(2*sqrt(${linTxt(p, q)}))`, texFracDen(p, 2, `\\sqrt{${lin(p, q)}}`), X), competence: "affine", correction: `$g'(x) = ${p} \\times \\dfrac{1}{2\\sqrt{${lin(p, q)}}} = ${texFracDen(p, 2, `\\sqrt{${lin(p, q)}}`)}$.` },
        { texte: "$h'(x) = \\dots$", reponse: expr(`-${p}/${linTxt(p, q)}^2`, texQ(-p, `(${lin(p, q)})^2`), X), competence: "affine", correction: `$h'(x) = ${p} \\times \\left(-\\dfrac{1}{(${lin(p, q)})^2}\\right) = ${texQ(-p, `(${lin(p, q)})^2`)}$.` },
        { texte: "$f'(0) = \\dots$", reponse: valeur(n * a * b ** (n - 1)), competence: "nombreDerive", correction: `$f'(0) = ${n * a} \\times ${par(b)}^${n - 1} = ${n * a * b ** (n - 1)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entierNonNul(-4, 4), b = entierNonNul(-6, 6);
    let p, c;
    do { p = entierNonNul(-5, 5); c = entier(1, 4); } while (p * c - b === 0);
    const n = p * c - b;
    const r = `\\dfrac{${lin(3 * a, b)}}{2\\sqrt{x}}`;
    return {
      titre: "Dériver un produit et un quotient",
      enonce: `Sur $]0\\,;+\\infty[$, on pose $f(x) = (${lin(a, b)})\\sqrt{x}$ et $g(x) = \\dfrac{${lin(p, b)}}{x + ${c}}$.`,
      questions: [
        { texte: "$f'(x) = \\dots$ (une seule fraction)", reponse: expr(`(${3 * a}*x+(${b}))/(2*sqrt(x))`, r, X), competence: "produit", correction: `$(uv)' = u'v + uv'$ avec $u = ${lin(a, b)}$, $v = \\sqrt{x}$ : $f'(x) = ${a}\\sqrt{x} + \\dfrac{${lin(a, b)}}{2\\sqrt{x}} = \\dfrac{${2 * a}x + (${lin(a, b)})}{2\\sqrt{x}} = ${r}$.` },
        { texte: "$f'(4) = \\dots$", reponse: fraction(12 * a + b, 4), competence: "nombreDerive", correction: `$f'(4) = \\dfrac{${12 * a} ${b < 0 ? "-" : "+"} ${Math.abs(b)}}{2 \\times 2} = ${texFrac(12 * a + b, 4)}$.` },
        { texte: "$g'(x) = \\dots$", reponse: expr(`(${n})/(x+${c})^2`, texQ(n, `(x + ${c})^2`), X), competence: "quotient", correction: `$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$ : $g'(x) = \\dfrac{${par(p)}(x + ${c}) - (${lin(p, b)}) \\times 1}{(x + ${c})^2} = ${texQ(n, `(x + ${c})^2`)}$.` },
        { texte: "$g'(0) = \\dots$", reponse: fraction(n, c * c), competence: "nombreDerive", correction: `$g'(0) = ${eqFrac(n, c * c)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    let a, b, c;
    do { a = entierNonNul(-4, 4); b = entier(-6, 6); c = entierNonNul(-4, 4); } while (a * c - b === 0);
    const n = a * c - b;
    const f0 = [b, c], d0 = [n, c * c];
    const T = texSommeF([[d0, "x"], [f0, ""]]);
    return {
      titre: "Tangente à la courbe d'un quotient",
      enonce: `Soit $f(x) = \\dfrac{${lin(a, b)}}{${lin(1, c)}}$ sur un intervalle contenant $0$ où $${lin(1, c)} \\neq 0$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`(${n})/(x+(${c}))^2`, texQ(n, `(${lin(1, c)})^2`), X), competence: "quotient", correction: `$f'(x) = \\dfrac{${par(a)}(${lin(1, c)}) - (${lin(a, b)}) \\times 1}{(${lin(1, c)})^2} = ${texQ(n, `(${lin(1, c)})^2`)}$.` },
        { texte: "$f(0) = \\dots$", reponse: fraction(b, c), competence: "tangente", correction: `$f(0) = ${eqFrac(b, c)}$.` },
        { texte: "$f'(0) = \\dots$", reponse: fraction(n, c * c), competence: "nombreDerive", correction: `$f'(0) = ${eqFrac(n, c * c)}$.` },
        { texte: "Équation de la tangente au point d'abscisse $0$ : $y = \\dots$", reponse: expr(`${txtFrac(n, c * c)}*x+${txtFrac(b, c)}`, T, X), competence: "tangente", correction: `$y = f'(0)(x - 0) + f(0)$, soit $y = ${T}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    let a, s, x0, b;
    do { a = entierNonNul(-4, 4); s = entier(1, 4); x0 = entier(-3, 3); b = s * s - a * x0; }
    while ([0.37, 1.21, 2.6, -0.8, 3.3, -1.7].filter((t) => a * t + b > 0).length < 3);
    const T = texSommeF([[[a, 2 * s], "x"], [[2 * s * s - a * x0, 2 * s], ""]]);
    return {
      titre: "Tangente à la courbe d'une racine",
      enonce: `Soit $f(x) = \\sqrt{${lin(a, b)}}$, définie là où $${lin(a, b)} \\geq 0$.`,
      questions: [
        { texte: "$f'(x) = \\dots$ (là où $f$ est dérivable)", reponse: expr(`${a}/(2*sqrt(${linTxt(a, b)}))`, texFracDen(a, 2, `\\sqrt{${lin(a, b)}}`), X), competence: "affine", correction: `$f(x) = g(${lin(a, b)})$ avec $g = \\sqrt{\\phantom{x}}$ : $f'(x) = ${par(a)} \\times \\dfrac{1}{2\\sqrt{${lin(a, b)}}} = ${texFracDen(a, 2, `\\sqrt{${lin(a, b)}}`)}$.` },
        { texte: `$f(${x0}) = \\dots$`, reponse: valeur(s), competence: "tangente", correction: `$f(${x0}) = \\sqrt{${s * s}} = ${s}$.` },
        { texte: `$f'(${x0}) = \\dots$`, reponse: fraction(a, 2 * s), competence: "nombreDerive", correction: `$f'(${x0}) = \\dfrac{${a}}{2\\sqrt{${s * s}}} = ${texFrac(a, 2 * s)}$.` },
        { texte: `Équation de la tangente au point d'abscisse $${x0}$ : $y = \\dots$`, reponse: expr(`${txtFrac(a, 2 * s)}*(x-(${x0}))+${s}`, T, X), competence: "tangente", correction: `$y = ${texFrac(a, 2 * s)}(x - ${par(x0)}) + ${s}$, soit $y = ${T}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const b = entier(-6, 6), c = entier(-6, 6), x0 = entierNonNul(-3, 3), m = 2 * x0 + b, p = entier(-5, 5);
    const fx0 = x0 * x0 + b * x0 + c, T = texSomme([[m, "x"], [fx0 - m * x0, ""]]);
    return {
      titre: "Tangente parallèle à une droite",
      enonce: `Soit $f(x) = ${texSomme([[1, "x^2"], [b, "x"], [c, ""]])}$ et la droite $D : y = ${texSomme([[m, "x"], [p, ""]])}$. On cherche le point de la courbe de $f$ où la tangente est parallèle à $D$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(txtSomme([[2, "x"], [b, ""]]), texSomme([[2, "x"], [b, ""]]), X), competence: "usuelles", correction: `$f'(x) = ${texSomme([[2, "x"], [b, ""]])}$.` },
        { texte: "Abscisse du point cherché :", reponse: valeur(x0), competence: "nombreDerive", correction: `Deux droites parallèles ont le même coefficient directeur : $f'(x) = ${m} \\iff ${texSomme([[2, "x"], [b, ""]])} = ${m} \\iff x = ${x0}$.` },
        { texte: "Ordonnée de ce point :", reponse: valeur(fx0), competence: "tangente", correction: `$f(${x0}) = ${fx0}$.` },
        { texte: "Équation de cette tangente : $y = \\dots$", reponse: expr(txtSomme([[m, "x"], [fx0 - m * x0, ""]]), T, X), competence: "tangente", correction: `$y = ${m}(x - ${par(x0)}) ${fx0 < 0 ? "-" : "+"} ${Math.abs(fx0)}$, soit $y = ${T}$${fx0 - m * x0 === p ? " (c'est la droite $D$ elle-même)" : ""}.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(1, 5), k2 = k * k;
    return {
      titre: "Tangentes passant par l'origine",
      enonce: `Soit $f(x) = x^2 + ${k2}$ et, pour un réel $a$, $T_a$ la tangente à la courbe de $f$ au point d'abscisse $a$.`,
      questions: [
        { texte: "Coefficient directeur de $T_a$, en fonction de $a$ :", reponse: expr("2*a", "2a", ["a"]), competence: "nombreDerive", correction: "$f'(x) = 2x$ donc $f'(a) = 2a$." },
        { texte: "Ordonnée à l'origine de $T_a$, en fonction de $a$ :", reponse: expr(`${k2}-a^2`, `${k2} - a^2`, ["a"]), competence: "tangente", correction: `$T_a : y = 2a(x - a) + a^2 + ${k2} = 2ax - a^2 + ${k2}$.` },
        { texte: "Valeur positive de $a$ pour laquelle $T_a$ passe par l'origine :", reponse: valeur(k), competence: "tangente", correction: `$T_a$ passe par $O$ si et seulement si $${k2} - a^2 = 0$, soit $a = ${k}$ ou $a = -${k}$.` },
        { texte: "Équation de cette tangente (avec $a > 0$) : $y = \\dots$", reponse: expr(`${2 * k}*x`, `${2 * k}x`, X), competence: "tangente", correction: `Avec $a = ${k}$ : $y = ${2 * k}x$.` },
        { texte: "Combien de tangentes à la courbe passent par l'origine ?", reponse: valeur(2), competence: "tangente", correction: `Deux : pour $a = ${k}$ et $a = -${k}$ (droites $y = ${2 * k}x$ et $y = -${2 * k}x$).` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const k = entier(1, 6), a = entier(1, 4);
    const T = texSommeF([[[-k, a * a], "x"], [[2 * k, a], ""]]);
    return {
      titre: "Un triangle d'aire constante",
      enonce: `Soit $f(x) = ${texQ(k, "x")}$ sur $]0\\,;+\\infty[$ et $T$ la tangente à sa courbe au point d'abscisse $${a}$. $T$ coupe l'axe des abscisses en $A$ et l'axe des ordonnées en $B$.`,
      questions: [
        { texte: `$f'(${a}) = \\dots$`, reponse: fraction(-k, a * a), competence: "nombreDerive", correction: `$f'(x) = -\\dfrac{${k}}{x^2}$ donc $f'(${a}) = ${texFrac(-k, a * a)}$.` },
        { texte: "Équation de $T$ : $y = \\dots$", reponse: expr(`${txtFrac(-k, a * a)}*x+${txtFrac(2 * k, a)}`, T, X), competence: "tangente", correction: `$f(${a}) = ${texFrac(k, a)}$ : $y = ${texFrac(-k, a * a)}(x - ${a}) + ${texFrac(k, a)} = ${T}$.` },
        { texte: "Abscisse de $A$ :", reponse: valeur(2 * a), competence: "tangente", correction: `On résout $y = 0$ : $${texFrac(k, a * a)}x = ${texFrac(2 * k, a)}$, donc $x = ${2 * a}$.` },
        { texte: "Ordonnée de $B$ :", reponse: fraction(2 * k, a), competence: "tangente", correction: `C'est l'ordonnée à l'origine de $T$ : $${texFrac(2 * k, a)}$.` },
        { texte: "Aire du triangle $OAB$ :", reponse: valeur(2 * k), competence: "tangente", correction: `$\\dfrac{OA \\times OB}{2} = \\dfrac{1}{2} \\times ${2 * a} \\times ${texFrac(2 * k, a)} = ${2 * k}$ : elle ne dépend pas du point choisi.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = entierNonNul(-3, 3), b = entier(-4, 4), c = entierNonNul(-5, 5), d = entier(-6, 6);
    const v1 = a + b + c + d;
    // On impose f'(1) = s1 (s1 peut être nul : tangente horizontale)
    const s1 = 3 * a + 2 * b + c;
    return {
      titre: "Retrouver une fonction à partir de tangentes",
      enonce: `On cherche une fonction $f(x) = ax^3 + bx^2 + cx + d$ telle que sa courbe passe par $A(0\\,;${d})$, la tangente en $A$ ait pour coefficient directeur $${c}$, la courbe passe par $B(1\\,;${v1})$ et la tangente en $B$ ait pour coefficient directeur $${s1}$.`,
      questions: [
        { texte: "$d = \\dots$", reponse: valeur(d), competence: "nombreDerive", correction: `$f(0) = d = ${d}$.` },
        { texte: "$c = \\dots$", reponse: valeur(c), competence: "nombreDerive", correction: `$f'(x) = 3ax^2 + 2bx + c$, donc $f'(0) = c = ${c}$.` },
        { texte: "$a = \\dots$", reponse: valeur(a), competence: "somme", correction: `$f(1) = ${v1}$ donne $a + b = ${a + b}$ ; $f'(1) = ${s1}$ donne $3a + 2b = ${3 * a + 2 * b}$. En retranchant deux fois la première : $a = ${3 * a + 2 * b} - ${par(2 * (a + b))} = ${a}$.` },
        { texte: "$b = \\dots$", reponse: valeur(b), competence: "somme", correction: `$b = ${a + b} - ${par(a)} = ${b}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
