// Banque d'exercices interactifs : Terminale, Fonctions sinus et cosinus.
import { entier, entierNonNul, choix, melanger, nb, texFrac, frac, texSomme, expr, valeur, fraction, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  cercle: { libelle: "Valeurs remarquables, cercle trigonométrique", partie: "Cours", titre: "1. Rappels" },
  parite: { libelle: "Périodicité et parité", partie: "Cours", titre: "2. Périodicité" },
  derivees: { libelle: "Dériver sin et cos", partie: "Cours", titre: "3. Dérivées" },
  etude: { libelle: "Étudier une fonction trigonométrique", partie: "Fiches méthodes", titre: "Étudier une fonction trigonométrique" },
  equations: { libelle: "Équations cos x = a, sin x = a", partie: "Cours", titre: "5. Équations" },
  inequations: { libelle: "Inéquations trigonométriques", partie: "Cours", titre: "6. Inéquations" },
  autres: { libelle: "Calculer un cosinus ou un sinus non remarquable", partie: "Fiches méthodes", titre: "Calculer un cosinus" },
};
const X = ["x"];
const touches = [
  { latex: "\\cos", insert: "\\cos\\left(#0\\right)", tooltip: "cosinus" },
  { latex: "\\sin", insert: "\\sin\\left(#0\\right)", tooltip: "sinus" },
];

// Angle k·π/d en LaTeX, simplifié.
function texAngle(k, d) {
  const f = frac(k, d);
  if (f.p === 0) return "0";
  const s = f.p < 0 ? "-" : "", a = Math.abs(f.p);
  if (f.q === 1) return `${s}${a === 1 ? "" : a}\\pi`;
  return `${s}\\dfrac{${a === 1 ? "" : a}\\pi}{${f.q}}`;
}
const txtAngle = (k, d) => `(${k}*pi/${d})`;
// Valeur exacte d'un cosinus/sinus remarquable, à partir de sa valeur numérique.
const EXACTS = [[0, "0"], [0.5, "\\dfrac{1}{2}"], [Math.SQRT2 / 2, "\\dfrac{\\sqrt{2}}{2}"], [Math.sqrt(3) / 2, "\\dfrac{\\sqrt{3}}{2}"], [1, "1"]];
function texExact(v) {
  for (const [x, t] of EXACTS) {
    if (Math.abs(v - x) < 1e-9) return t;
    if (Math.abs(v + x) < 1e-9) return "-" + t;
  }
  return nb(v);
}
const ANGLES = [[1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [1, 1], [7, 6], [5, 4], [4, 3], [3, 2], [5, 3], [7, 4], [11, 6]];

const automatismes = [
  () => {
    const [k, d] = choix(ANGLES), s = choix([1, -1]), f = choix(["cos", "sin"]);
    const v = Math[f]((s * k * Math.PI) / d), t = texExact(v);
    return {
      texte: `Valeur exacte de $\\${f}\\left(${texAngle(s * k, d)}\\right)$ ?`,
      reponse: expr(`${Math.round(v * 1e12) / 1e12}`, t), competence: "cercle",
      correction: `On place $${texAngle(s * k, d)}$ sur le cercle trigonométrique ; ${f === "cos" ? "l'abscisse" : "l'ordonnée"} du point vaut $${t}$.`,
    };
  },
  () => {
    const [t, bonne, autres, c] = choix([
      ["\\cos(\\pi - x)", "-\\cos x", ["\\cos x", "\\sin x", "-\\sin x"], "Symétrie par rapport à l'axe des ordonnées."],
      ["\\sin(\\pi - x)", "\\sin x", ["-\\sin x", "\\cos x", "-\\cos x"], "Symétrie par rapport à l'axe des ordonnées."],
      ["\\cos(-x)", "\\cos x", ["-\\cos x", "\\sin x", "-\\sin x"], "Le cosinus est pair."],
      ["\\sin(-x)", "-\\sin x", ["\\sin x", "\\cos x", "-\\cos x"], "Le sinus est impair."],
      ["\\cos(\\pi + x)", "-\\cos x", ["\\cos x", "\\sin x", "-\\sin x"], "Symétrie par rapport à l'origine."],
      ["\\sin(x + 2\\pi)", "\\sin x", ["-\\sin x", "\\cos x", "-\\cos x"], "Le sinus est $2\\pi$-périodique."],
      ["\\cos\\left(\\dfrac{\\pi}{2} - x\\right)", "\\sin x", ["-\\sin x", "\\cos x", "-\\cos x"], "Angles complémentaires."],
    ]);
    return { texte: `Simplifier $${t}$.`, reponse: qcmMelange(`$${bonne}$`, ...autres.map((a) => `$${a}$`)), competence: "parite", correction: c };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-4, 4), f = choix(["cos", "sin"]);
    const arg = texSomme([[a, "x"], [b, ""]]), argT = `(${a}*x+(${b}))`;
    const d = f === "cos" ? `${-a}*sin${argT}` : `${a}*cos${argT}`;
    const coefTex = (c) => (c === 1 ? "" : c === -1 ? "-" : c);
    const dt = f === "cos" ? `${coefTex(-a)}\\sin(${arg})` : `${coefTex(a)}\\cos(${arg})`;
    return {
      texte: `Dériver $f(x) = \\${f}(${arg})$.`,
      reponse: expr(d, dt, X), competence: "derivees",
      correction: f === "cos" ? `$(\\cos u)' = -u'\\sin u$ : $f'(x) = ${dt}$.` : `$(\\sin u)' = u'\\cos u$ : $f'(x) = ${dt}$.`,
    };
  },
  () => {
    const a = entier(2, 6), f = choix(["cos", "sin"]);
    return {
      texte: `Plus petite période positive de $x \\mapsto \\${f}(${a}x)$ ?`,
      reponse: expr(`2*pi/${a}`, texAngle(2, a)), competence: "parite",
      correction: `$\\${f}(${a}(x + T)) = \\${f}(${a}x + ${a}T)$ : il faut $${a}T = 2\\pi$, soit $T = ${texAngle(2, a)}$.`,
    };
  },
  () => {
    const [f, bonne, c] = choix([
      ["x\\sin x", "paire", "$(-x)\\sin(-x) = (-x)(-\\sin x) = x\\sin x$."],
      ["x\\cos x", "impaire", "$(-x)\\cos(-x) = -x\\cos x$."],
      ["\\cos(2x) + x^2", "paire", "Somme de deux fonctions paires."],
      ["\\sin x + x^3", "impaire", "Somme de deux fonctions impaires."],
      ["\\sin^2 x", "paire", "$\\sin^2(-x) = (-\\sin x)^2 = \\sin^2 x$."],
      ["\\sin x + \\cos x", "ni paire ni impaire", "$f(-x) = -\\sin x + \\cos x$, qui n'est égal ni à $f(x)$ ni à $-f(x)$."],
    ]);
    return { texte: `La fonction $x \\mapsto ${f}$ est :`, reponse: qcm(["paire", "impaire", "ni paire ni impaire"], ["paire", "impaire", "ni paire ni impaire"].indexOf(bonne)), competence: "parite", correction: c };
  },
  () => {
    const [f, val, k, d, inter] = choix([
      ["cos", "\\dfrac{1}{2}", 1, 3, "[0\\,;\\pi]"],
      ["cos", "\\dfrac{\\sqrt{2}}{2}", 1, 4, "[0\\,;\\pi]"],
      ["cos", "-\\dfrac{1}{2}", 2, 3, "[0\\,;\\pi]"],
      ["cos", "-\\dfrac{\\sqrt{3}}{2}", 5, 6, "[0\\,;\\pi]"],
      ["cos", "0", 1, 2, "[0\\,;\\pi]"],
      ["sin", "\\dfrac{\\sqrt{3}}{2}", 1, 3, "\\left[-\\dfrac{\\pi}{2}\\,;\\dfrac{\\pi}{2}\\right]"],
      ["sin", "-\\dfrac{1}{2}", -1, 6, "\\left[-\\dfrac{\\pi}{2}\\,;\\dfrac{\\pi}{2}\\right]"],
      ["sin", "-\\dfrac{\\sqrt{2}}{2}", -1, 4, "\\left[-\\dfrac{\\pi}{2}\\,;\\dfrac{\\pi}{2}\\right]"],
      ["sin", "1", 1, 2, "\\left[-\\dfrac{\\pi}{2}\\,;\\dfrac{\\pi}{2}\\right]"],
    ]);
    return {
      texte: `Résoudre $\\${f} x = ${val}$ sur $${inter}$.`,
      reponse: expr(txtAngle(k, d), texAngle(k, d)), competence: "equations",
      correction: `Sur $${inter}$, la fonction $\\${f}$ est strictement monotone : une seule solution, $x = ${texAngle(k, d)}$ (valeur remarquable).`,
    };
  },
  () => {
    const [a, n, c] = choix([
      ["\\dfrac{1}{2}", 2, "Deux points du cercle ont pour abscisse $\\dfrac{1}{2}$ : $\\pm\\dfrac{\\pi}{3}$."],
      ["1", 1, "Seul $x = 0$ convient."],
      ["-1", 1, "Seul $x = \\pi$ convient (et $-\\pi$ est exclu)."],
      ["\\dfrac{3}{2}", 0, "Un cosinus est toujours entre $-1$ et $1$."],
      ["-0{,}3", 2, "$-1 < -0{,}3 < 1$ : deux points du cercle conviennent."],
      ["0", 2, "$\\pm\\dfrac{\\pi}{2}$."],
    ]);
    return { texte: `Nombre de solutions de $\\cos x = ${a}$ sur $]-\\pi\\,;\\pi]$ ?`, reponse: qcm(["0", "1", "2", "3"], n), competence: "equations", correction: c };
  },
  () => {
    const [a, b, c] = choix([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
    const f = choix(["cos", "sin"]), g = f === "cos" ? "sin" : "cos";
    const neg = choix([false, true]);
    const inter = f === "cos" ? (neg ? "[-\\pi\\,;0]" : "[0\\,;\\pi]") : (neg ? "\\left[\\dfrac{\\pi}{2}\\,;\\pi\\right]" : "\\left[0\\,;\\dfrac{\\pi}{2}\\right]");
    const signeRes = f === "cos" ? (neg ? -1 : 1) : (neg ? -1 : 1);
    return {
      texte: `On sait que $\\${f} x = \\dfrac{${a}}{${c}}$ et $x \\in ${inter}$. Calculer $\\${g} x$.`,
      reponse: fraction(signeRes * b, c), competence: "autres",
      correction: `$\\cos^2 x + \\sin^2 x = 1$ donc $\\${g}^2 x = 1 - \\dfrac{${a * a}}{${c * c}} = \\dfrac{${b * b}}{${c * c}}$. Sur $${inter}$, $\\${g} x$ est ${signeRes > 0 ? "positif" : "négatif"} : $\\${g} x = ${texFrac(signeRes * b, c)}$.`,
    };
  },
  () => {
    const [t, v, c] = choix([
      ["\\lim\\limits_{x \\to 0} \\dfrac{\\sin x}{x}", 1, "C'est le nombre dérivé de $\\sin$ en $0$ : $\\cos 0 = 1$."],
      ["\\lim\\limits_{x \\to 0} \\dfrac{\\cos x - 1}{x}", 0, "C'est le nombre dérivé de $\\cos$ en $0$ : $-\\sin 0 = 0$."],
      ["\\lim\\limits_{x \\to +\\infty} \\dfrac{\\cos x}{x}", 0, "$-\\dfrac{1}{x} \\leq \\dfrac{\\cos x}{x} \\leq \\dfrac{1}{x}$ : gendarmes."],
    ]);
    return { texte: `Donner $${t}$.`, reponse: valeur(v), competence: "derivees", correction: c };
  },
  () => {
    const k = choix([7, 9, 11, 13, 17, 19, 23, -7, -5, -13]), d = choix([4, 6, 3]);
    if (frac(k, d).q === 1) return automatismes[9]();
    // mesure principale dans ]-π ; π]
    let m = k % (2 * d); if (m > d) m -= 2 * d; if (m <= -d) m += 2 * d;
    return {
      texte: `Mesure principale (dans $]-\\pi\\,;\\pi]$) de l'angle $${texAngle(k, d)}$ ?`,
      reponse: expr(txtAngle(m, d), texAngle(m, d)), competence: "cercle",
      correction: `On retire ou ajoute des multiples de $2\\pi = ${texAngle(2 * d, d).replace("2\\pi", `\\dfrac{${2 * d}\\pi}{${d}}`)}$ : $${texAngle(k, d)} ${k > m ? "-" : "+"} ${texAngle(Math.abs(k - m), d)} = ${texAngle(m, d)}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const qs = melanger(ANGLES).slice(0, 3).map(([k, d], i) => {
      const f = i % 2 ? "sin" : "cos", v = Math[f]((k * Math.PI) / d), t = texExact(v);
      return { texte: `$\\${f}\\left(${texAngle(k, d)}\\right) = \\dots$`, reponse: expr(`${Math.round(v * 1e12) / 1e12}`, t), competence: "cercle", correction: `Sur le cercle trigonométrique : $${t}$.` };
    });
    return { titre: "Valeurs remarquables", enonce: "Donner les valeurs exactes.", questions: qs };
  } },
  { niveau: 2, creer() {
    const [a, b, c] = choix([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
    return {
      titre: "Utiliser cos² + sin² = 1",
      enonce: `On sait que $\\cos x = \\dfrac{${a}}{${c}}$ et $x \\in \\left[-\\dfrac{\\pi}{2}\\,;0\\right]$.`,
      questions: [
        { texte: "Signe de $\\sin x$ :", reponse: qcm(["positif", "négatif"], 1), competence: "cercle", correction: "Sur $\\left[-\\dfrac{\\pi}{2}\\,;0\\right]$, le point est sous l'axe des abscisses : $\\sin x \\leq 0$." },
        { texte: "$\\sin x = \\dots$", reponse: fraction(-b, c), competence: "autres", correction: `$\\sin^2 x = 1 - \\dfrac{${a * a}}{${c * c}} = \\dfrac{${b * b}}{${c * c}}$ et $\\sin x \\leq 0$ : $\\sin x = -\\dfrac{${b}}{${c}}$.` },
        { texte: "$\\cos(-x) = \\dots$", reponse: fraction(a, c), competence: "parite", correction: "Le cosinus est pair : $\\cos(-x) = \\cos x$." },
        { texte: "$\\sin(\\pi - x) = \\dots$", reponse: fraction(-b, c), competence: "parite", correction: "$\\sin(\\pi - x) = \\sin x$." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(2, 5), b = entier(2, 5), k = entier(1, 4);
    return {
      titre: "Dériver des fonctions trigonométriques",
      enonce: `Soit $f(x) = \\cos(${a}x)$, $g(x) = ${k}\\sin\\left(x + \\dfrac{\\pi}{${b}}\\right)$ et $h(x) = x\\sin x$.`.replace(" 1\\sin", " \\sin"),
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`-${a}*sin(${a}x)`, `-${a}\\sin(${a}x)`, X), competence: "derivees", correction: `$f'(x) = -${a}\\sin(${a}x)$.` },
        { texte: "$g'(x) = \\dots$", reponse: expr(`${k}*cos(x+pi/${b})`, `${k === 1 ? "" : k}\\cos\\left(x + \\dfrac{\\pi}{${b}}\\right)`, X), competence: "derivees", correction: `$g'(x) = ${k === 1 ? "" : k}\\cos\\left(x + \\dfrac{\\pi}{${b}}\\right)$.` },
        { texte: "$h'(x) = \\dots$", reponse: expr("sin(x)+x*cos(x)", "\\sin x + x\\cos x", X), competence: "derivees", correction: "Produit : $h'(x) = \\sin x + x\\cos x$." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [val, k, d, n] = choix([["\\dfrac{1}{2}", 1, 6, 4], ["\\dfrac{\\sqrt{2}}{2}", 1, 8, 4], ["\\dfrac{\\sqrt{3}}{2}", 1, 12, 4], ["0", 1, 4, 4]]);
    return {
      titre: "Équation cos(2x) = a",
      enonce: `On résout $\\cos(2x) = ${val}$ sur $]-\\pi\\,;\\pi]$.`,
      questions: [
        { texte: `Les solutions de $\\cos X = ${val}$ sur $]-\\pi\\,;\\pi]$ sont $\\pm$ :`, reponse: expr(txtAngle(2 * k, d), texAngle(2 * k, d)), competence: "equations", correction: `$\\cos X = ${val} \\iff X = \\pm ${texAngle(2 * k, d)} + 2k\\pi$.` },
        { texte: "Plus petite solution positive de $\\cos(2x) = " + val + "$ :", reponse: expr(txtAngle(k, d), texAngle(k, d)), competence: "equations", correction: `$2x = ${texAngle(2 * k, d)} + 2k\\pi \\iff x = ${texAngle(k, d)} + k\\pi$.` },
        { texte: "Nombre de solutions sur $]-\\pi\\,;\\pi]$ :", reponse: qcm(["2", "4", "6"], 1), competence: "equations", correction: `$x = \\pm ${texAngle(k, d)} + k\\pi$ : sur $]-\\pi\\,;\\pi]$, on obtient $${n}$ solutions ($k = 0$ et $k = \\pm 1$ selon le signe).` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [f, a, bornes, c] = choix([
      ["cos", "\\dfrac{1}{2}", [-1, 3, 1, 3], "Les points du cercle d'abscisse $\\geq \\dfrac{1}{2}$ sont entre $-\\dfrac{\\pi}{3}$ et $\\dfrac{\\pi}{3}$."],
      ["cos", "\\dfrac{\\sqrt{2}}{2}", [-1, 4, 1, 4], "Les points d'abscisse $\\geq \\dfrac{\\sqrt{2}}{2}$ sont entre $-\\dfrac{\\pi}{4}$ et $\\dfrac{\\pi}{4}$."],
      ["sin", "\\dfrac{1}{2}", [1, 6, 5, 6], "Les points d'ordonnée $\\geq \\dfrac{1}{2}$ sont entre $\\dfrac{\\pi}{6}$ et $\\dfrac{5\\pi}{6}$."],
      ["sin", "\\dfrac{\\sqrt{3}}{2}", [1, 3, 2, 3], "Les points d'ordonnée $\\geq \\dfrac{\\sqrt{3}}{2}$ sont entre $\\dfrac{\\pi}{3}$ et $\\dfrac{2\\pi}{3}$."],
    ]);
    return {
      titre: "Inéquation sur ]−π ; π]",
      enonce: `On résout $\\${f} x \\geq ${a}$ sur $]-\\pi\\,;\\pi]$. L'ensemble des solutions est un intervalle $[\\alpha\\,;\\beta]$.`,
      questions: [
        { texte: "$\\alpha = \\dots$", reponse: expr(txtAngle(bornes[0], bornes[1]), texAngle(bornes[0], bornes[1])), competence: "inequations", correction: c },
        { texte: "$\\beta = \\dots$", reponse: expr(txtAngle(bornes[2], bornes[3]), texAngle(bornes[2], bornes[3])), competence: "inequations", correction: c },
      ],
    };
  } },
  { niveau: 4, creer() {
    return {
      titre: "Étude de x − sin x",
      enonce: "Soit $f(x) = x - \\sin x$ sur $[0\\,;+\\infty[$.",
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr("1-cos(x)", "1 - \\cos x", X), competence: "derivees", correction: "$f'(x) = 1 - \\cos x$." },
        { texte: "Signe de $f'(x)$ :", reponse: qcmMelange("positif ou nul", "négatif ou nul", "change de signe"), competence: "etude", correction: "$\\cos x \\leq 1$ donc $1 - \\cos x \\geq 0$." },
        { texte: "$f(0) = \\dots$", reponse: valeur(0), competence: "etude", correction: "$f(0) = 0 - \\sin 0 = 0$." },
        { texte: "On en déduit, pour tout $x \\geq 0$ :", reponse: qcmMelange("$\\sin x \\leq x$", "$\\sin x \\geq x$", "$\\sin x \\leq 0$"), competence: "etude", correction: "$f$ est croissante et $f(0) = 0$, donc $f(x) \\geq 0$, soit $\\sin x \\leq x$." },
      ],
    };
  } },
  { niveau: 5, creer() {
    return {
      titre: "Étude de e⁻ˣ sin x",
      enonce: "Soit $f(x) = e^{-x}\\sin x$ sur $[0\\,;\\pi]$.",
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr("e^(-x)*(cos(x)-sin(x))", "e^{-x}(\\cos x - \\sin x)", X), competence: "derivees", correction: "$f'(x) = -e^{-x}\\sin x + e^{-x}\\cos x = e^{-x}(\\cos x - \\sin x)$." },
        { texte: "Sur $[0\\,;\\pi]$, $f'$ s'annule en $x = \\dots$", reponse: expr("pi/4", "\\dfrac{\\pi}{4}"), competence: "equations", correction: "$\\cos x = \\sin x$ sur $[0\\,;\\pi]$ pour $x = \\dfrac{\\pi}{4}$." },
        { texte: "Sur $\\left[0\\,;\\dfrac{\\pi}{4}\\right]$, $f$ est :", reponse: qcm(["croissante", "décroissante"], 0), competence: "etude", correction: "Pour $0 \\leq x < \\dfrac{\\pi}{4}$, $\\cos x > \\sin x$ : $f'(x) > 0$." },
        { texte: "Valeur exacte du maximum de $f$ :", reponse: expr("e^(-pi/4)*sqrt(2)/2", "\\dfrac{\\sqrt{2}}{2}e^{-\\frac{\\pi}{4}}"), competence: "etude", correction: "$f\\left(\\dfrac{\\pi}{4}\\right) = e^{-\\frac{\\pi}{4}} \\times \\dfrac{\\sqrt{2}}{2}$." },
        { texte: "$f(\\pi) = \\dots$", reponse: valeur(0), competence: "cercle", correction: "$\\sin \\pi = 0$." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches };
