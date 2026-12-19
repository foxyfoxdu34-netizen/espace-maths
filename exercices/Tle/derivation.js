// Banque d'exercices interactifs : Terminale, Compléments sur la dérivation.
import { entier, entierNonNul, choix, melanger, nb, texFrac, txtFrac, texSomme, txtSomme, expr, valeur, fraction, qcm, qcmMelange, par } from "../outils.js";

const competences = {
  usuelles: { libelle: "Dérivées usuelles et opérations", partie: "Cours", titre: "1. Rappels" },
  composee: { libelle: "Dériver une fonction composée", partie: "Fiches méthodes", titre: "Dériver une fonction composée" },
  tangente: { libelle: "Équation d'une tangente", partie: "Cours", titre: "1. Rappels" },
  seconde: { libelle: "Dérivée seconde", partie: "Cours", titre: "4. Dérivée seconde" },
  convexite: { libelle: "Étudier la convexité", partie: "Fiches méthodes", titre: "Étudier la convexité" },
  inflexion: { libelle: "Point d'inflexion", partie: "Cours", titre: "6. Point d'inflexion" },
  inegalite: { libelle: "Inégalité par la convexité", partie: "Fiches méthodes", titre: "Démontrer une inégalité" },
  lecture: { libelle: "Lire les signes de f' et f''", partie: "Fiches méthodes", titre: "Lire un graphique" },
};

const X = ["x"];
const lin = (a, b) => texSomme([[a, "x"], [b, ""]]);
const linTxt = (a, b) => `(${a}*x+(${b}))`;
const coef = (a) => (a === 1 ? "" : a === -1 ? "-" : String(a));

const automatismes = [
  () => {
    const a = entierNonNul(-5, 5), b = entier(-6, 6), n = entier(2, 5);
    const ex = `${n * a}(${lin(a, b)})${n - 1 > 1 ? `^${n - 1}` : ""}`;
    return {
      texte: `Dériver $f(x) = (${lin(a, b)})^${n}$.`,
      reponse: expr(`${n * a}*${linTxt(a, b)}^${n - 1}`, ex, X), competence: "composee",
      correction: `$(u^n)' = nu'u^{n-1}$ avec $u = ${lin(a, b)}$, $u' = ${a}$ : $f'(x) = ${n} \\times ${par(a)}(${lin(a, b)})${n - 1 > 1 ? `^${n - 1}` : ""} = ${ex}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-6, 6);
    return {
      texte: `Dériver $f(x) = e^{${lin(a, b)}}$.`,
      reponse: expr(`${a}*e^${linTxt(a, b)}`, `${coef(a)}e^{${lin(a, b)}}`, X), competence: "composee",
      correction: `$(e^u)' = u'e^u$ avec $u' = ${a}$ : $f'(x) = ${coef(a)}e^{${lin(a, b)}}$.`,
    };
  },
  () => {
    const a = entier(1, 6), b = entier(1, 9);
    return {
      texte: `Dériver $f(x) = \\sqrt{${lin(a, b)}}$ sur l'intervalle où $${lin(a, b)} > 0$.`,
      reponse: expr(`${a}/(2*sqrt(${linTxt(a, b)}))`, `\\dfrac{${a}}{2\\sqrt{${lin(a, b)}}}`, X), competence: "composee",
      correction: `$(\\sqrt{u})' = \\dfrac{u'}{2\\sqrt{u}}$ : $f'(x) = \\dfrac{${a}}{2\\sqrt{${lin(a, b)}}}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entier(-6, 6);
    return {
      texte: `Dériver $f(x) = \\dfrac{1}{${lin(a, b)}}$.`,
      reponse: expr(`-(${a})/${linTxt(a, b)}^2`, `\\dfrac{${-a}}{(${lin(a, b)})^2}`, X), competence: "composee",
      correction: `$\\left(\\dfrac{1}{u}\\right)' = -\\dfrac{u'}{u^2}$ : $f'(x) = \\dfrac{${-a}}{(${lin(a, b)})^2}$.`,
    };
  },
  () => {
    const k = entier(1, 4), n = entier(2, 4);
    return {
      texte: `Dériver $f(x) = (x^2 + ${k})^${n}$.`,
      reponse: expr(`${2 * n}*x*(x^2+${k})^${n - 1}`, `${2 * n}x(x^2 + ${k})${n - 1 > 1 ? `^${n - 1}` : ""}`, X), competence: "composee",
      correction: `$u = x^2 + ${k}$, $u' = 2x$ : $f'(x) = ${n} \\times 2x(x^2 + ${k})${n - 1 > 1 ? `^${n - 1}` : ""} = ${2 * n}x(x^2 + ${k})${n - 1 > 1 ? `^${n - 1}` : ""}$.`,
    };
  },
  () => {
    const a = entierNonNul(-3, 3);
    return {
      texte: `Dériver $f(x) = e^{${coef(a)}x^2}$.`,
      reponse: expr(`${2 * a}*x*e^(${a}*x^2)`, `${coef(2 * a)}xe^{${coef(a)}x^2}`, X), competence: "composee",
      correction: `$u = ${coef(a)}x^2$, $u' = ${2 * a}x$ : $f'(x) = ${coef(2 * a)}xe^{${coef(a)}x^2}$.`,
    };
  },
  () => {
    const a = entierNonNul(-3, 3), b = entier(-6, 6), c = entier(-9, 9), d = entier(-9, 9);
    return {
      texte: `Calculer $f''(x)$ pour $f(x) = ${texSomme([[a, "x^3"], [b, "x^2"], [c, "x"], [d, ""]])}$.`,
      reponse: expr(txtSomme([[6 * a, "x"], [2 * b, ""]]), texSomme([[6 * a, "x"], [2 * b, ""]]), X), competence: "seconde",
      correction: `$f'(x) = ${texSomme([[3 * a, "x^2"], [2 * b, "x"], [c, ""]])}$, puis $f''(x) = ${texSomme([[6 * a, "x"], [2 * b, ""]])}$.`,
    };
  },
  () => {
    const a = entierNonNul(-2, 2), x0 = entier(-3, 3), c = entier(-5, 5);
    const b = -3 * a * x0;
    return {
      texte: `$f(x) = ${texSomme([[a, "x^3"], [b, "x^2"], [c, "x"]])}$. Abscisse du point d'inflexion de sa courbe ?`,
      reponse: valeur(x0), competence: "inflexion",
      correction: `$f''(x) = ${texSomme([[6 * a, "x"], [2 * b, ""]])}$ s'annule en changeant de signe en $x = ${x0}$.`,
    };
  },
  () => {
    const [f, bonne, c] = choix([
      [`e^{${entierNonNul(-3, 3)}x}`, "convexe", "$f''(x) = a^2e^{ax} > 0$."],
      ["x^2 + 3x", "convexe", "$f''(x) = 2 > 0$."],
      ["-x^2 + 1", "concave", "$f''(x) = -2 < 0$."],
      ["\\ln x", "concave", "$f''(x) = -\\dfrac{1}{x^2} < 0$ sur $]0\\,;+\\infty[$."],
      ["\\sqrt{x}", "concave", "$f''(x) = -\\dfrac{1}{4x\\sqrt{x}} < 0$ sur $]0\\,;+\\infty[$."],
      ["\\dfrac{1}{x}", "convexe", "$f''(x) = \\dfrac{2}{x^3} > 0$ sur $]0\\,;+\\infty[$."],
      ["x^4", "convexe", "$f''(x) = 12x^2 \\geq 0$."],
    ]);
    return {
      texte: `Sur son ensemble de définition (ou sur $]0\\,;+\\infty[$), la fonction $f(x) = ${f}$ est :`,
      reponse: qcm(["convexe", "concave", "ni l'un ni l'autre"], bonne === "convexe" ? 0 : 1), competence: "convexite", correction: c,
    };
  },
  () => {
    const [t, bonne, c] = choix([
      ["$f''$ est positive sur $I$", "convexe sur $I$", "$f'' \\geq 0$ : $f$ est convexe."],
      ["$f'$ est croissante sur $I$", "convexe sur $I$", "$f'$ croissante équivaut à $f$ convexe."],
      ["$f'$ est décroissante sur $I$", "concave sur $I$", "$f'$ décroissante équivaut à $f$ concave."],
      ["$f''$ est négative sur $I$", "concave sur $I$", "$f'' \\leq 0$ : $f$ est concave."],
      ["la courbe de $f$ est au-dessus de ses tangentes sur $I$", "convexe sur $I$", "C'est la définition géométrique de la convexité."],
    ]);
    return { texte: `On sait que ${t}. Alors $f$ est :`, reponse: qcmMelange(bonne, "convexe sur $I$", "concave sur $I$", "croissante sur $I$"), competence: "lecture", correction: c };
  },
  () => {
    const a = entier(-3, 3), b = entier(-4, 4), c = entier(-5, 5);
    const fa = a * a + b * a + c, d = 2 * a + b;
    return {
      texte: `Équation de la tangente en $${a}$ à la courbe de $f(x) = ${texSomme([[1, "x^2"], [b, "x"], [c, ""]])}$ : $y = \\dots$`,
      reponse: expr(txtSomme([[d, "x"], [fa - d * a, ""]]), texSomme([[d, "x"], [fa - d * a, ""]]), X), competence: "tangente",
      correction: `$f(${a}) = ${fa}$, $f'(x) = ${texSomme([[2, "x"], [b, ""]])}$ donc $f'(${a}) = ${d}$. $y = f'(${a})(x - ${par(a)}) + f(${a}) = ${texSomme([[d, "x"], [fa - d * a, ""]])}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entier(-5, 5);
    return {
      texte: `Dériver $f(x) = x e^{${coef(a)}x}$.`,
      reponse: expr(`(1+${a}*x)*e^(${a}*x)`, `(${texSomme([[a, "x"], [1, ""]])})e^{${coef(a)}x}`, X), competence: "usuelles",
      correction: `Produit : $f'(x) = 1 \\times e^{${coef(a)}x} + x \\times ${par(a)}e^{${coef(a)}x} = (${texSomme([[a, "x"], [1, ""]])})e^{${coef(a)}x}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entierNonNul(-4, 4), b = entier(-5, 5), n = entier(2, 4), k = entier(1, 5);
    return {
      titre: "Dériver des fonctions composées",
      enonce: `On considère $f(x) = (${lin(a, b)})^${n}$, $g(x) = e^{${coef(-k)}x + 1}$ et $h(x) = \\sqrt{x^2 + ${k}}$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`${n * a}*${linTxt(a, b)}^${n - 1}`, `${n * a}(${lin(a, b)})${n > 2 ? `^${n - 1}` : ""}`, X), competence: "composee", correction: `$f'(x) = ${n} \\times ${par(a)} \\times (${lin(a, b)})${n > 2 ? `^${n - 1}` : ""}$.` },
        { texte: "$g'(x) = \\dots$", reponse: expr(`-${k}*e^(-${k}*x+1)`, `${coef(-k)}e^{${coef(-k)}x + 1}`, X), competence: "composee", correction: `$(e^u)' = u'e^u$ avec $u' = ${-k}$.` },
        { texte: "$h'(x) = \\dots$", reponse: expr(`x/sqrt(x^2+${k})`, `\\dfrac{x}{\\sqrt{x^2 + ${k}}}`, X), competence: "composee", correction: `$h'(x) = \\dfrac{2x}{2\\sqrt{x^2 + ${k}}} = \\dfrac{x}{\\sqrt{x^2 + ${k}}}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = choix([1, -1, 2]), x0 = entier(-2, 3), c = entier(-6, 6), d = entier(-5, 5);
    const b = -3 * a * x0;
    const f = texSomme([[a, "x^3"], [b, "x^2"], [c, "x"], [d, ""]]);
    return {
      titre: "Convexité d'une fonction polynôme",
      enonce: `Soit $f(x) = ${f}$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(txtSomme([[3 * a, "x^2"], [2 * b, "x"], [c, ""]]), texSomme([[3 * a, "x^2"], [2 * b, "x"], [c, ""]]), X), competence: "usuelles", correction: `$f'(x) = ${texSomme([[3 * a, "x^2"], [2 * b, "x"], [c, ""]])}$.` },
        { texte: "$f''(x) = \\dots$", reponse: expr(txtSomme([[6 * a, "x"], [2 * b, ""]]), texSomme([[6 * a, "x"], [2 * b, ""]]), X), competence: "seconde", correction: `$f''(x) = ${texSomme([[6 * a, "x"], [2 * b, ""]])}$.` },
        { texte: "Abscisse du point d'inflexion :", reponse: valeur(x0), competence: "inflexion", correction: `$f''(x) = 0 \\iff x = ${x0}$, et $f''$ change de signe en $${x0}$.` },
        { texte: `Sur $[${x0}\\,;+\\infty[$, $f$ est :`, reponse: qcm(["convexe", "concave"], a > 0 ? 0 : 1), competence: "convexite", correction: `$f''$ est affine de coefficient $${6 * a}$ ; pour $x \\geq ${x0}$, $f''(x) ${a > 0 ? "\\geq" : "\\leq"} 0$ : $f$ est ${a > 0 ? "convexe" : "concave"}.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entier(-3, 3);
    const t = (k) => texSomme([[1, "x"], [k, ""]]);
    return {
      titre: "Convexité d'un produit avec l'exponentielle",
      enonce: `Soit $f(x) = (${t(a)})e^x$ sur $\\mathbb{R}$.`.replace("(x)e^x", "xe^x"),
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`(x+${a + 1})*e^x`, `(${t(a + 1)})e^x`, X), competence: "usuelles", correction: `$f'(x) = e^x + (${t(a)})e^x = (${t(a + 1)})e^x$.` },
        { texte: "$f''(x) = \\dots$", reponse: expr(`(x+${a + 2})*e^x`, `(${t(a + 2)})e^x`, X), competence: "seconde", correction: `$f''(x) = e^x + (${t(a + 1)})e^x = (${t(a + 2)})e^x$.` },
        { texte: "Abscisse du point d'inflexion :", reponse: valeur(-a - 2), competence: "inflexion", correction: `$e^x > 0$, donc $f''(x)$ a le signe de $${t(a + 2)}$, qui s'annule et change de signe en $${-a - 2}$.` },
        { texte: `Sur $]-\\infty\\,;${-a - 2}]$, $f$ est :`, reponse: qcm(["convexe", "concave"], 1), competence: "convexite", correction: `Pour $x \\leq ${-a - 2}$, $${t(a + 2)} \\leq 0$ donc $f''(x) \\leq 0$ : $f$ est concave.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [f, a, fa, d, tg, tgTxt, ineg, conv] = choix([
      ["e^x", 0, "1", 1, "x + 1", "x+1", "e^x \\geq x + 1", "convexe"],
      ["\\ln x", 1, "0", 1, "x - 1", "x-1", "\\ln x \\leq x - 1", "concave"],
      ["\\sqrt{x}", 1, "1", 0.5, "\\dfrac{1}{2}x + \\dfrac{1}{2}", "x/2+1/2", "\\sqrt{x} \\leq \\dfrac{x + 1}{2}", "concave"],
      ["\\dfrac{1}{x}", 1, "1", -1, "-x + 2", "-x+2", "\\dfrac{1}{x} \\geq 2 - x", "convexe"],
    ]);
    return {
      titre: "Tangente et convexité",
      enonce: `Soit $f(x) = ${f}$ et $T$ sa tangente au point d'abscisse $${a}$.`,
      questions: [
        { texte: `$f'(${a}) = \\dots$`, reponse: valeur(d), competence: "usuelles", correction: `On dérive $f$ puis on remplace $x$ par $${a}$ : $f'(${a}) = ${nb(d)}$.` },
        { texte: "Équation de $T$ : $y = \\dots$", reponse: expr(tgTxt, tg, X), competence: "tangente", correction: `$y = f'(${a})(x - ${a}) + f(${a})$ avec $f(${a}) = ${fa}$ : $y = ${tg}$.` },
        { texte: `Sur son domaine (ou sur $]0\\,;+\\infty[$), $f$ est :`, reponse: qcm(["convexe", "concave"], conv === "convexe" ? 0 : 1), competence: "convexite", correction: `Le signe de $f''$ le montre : $f$ est ${conv}.` },
        { texte: "On en déduit :", reponse: qcmMelange(`$${ineg}$`, `$${ineg.replace("\\geq", "@").replace("\\leq", "\\geq").replace("@", "\\leq")}$`), competence: "inegalite", correction: `Une fonction ${conv} est ${conv === "convexe" ? "au-dessus" : "en dessous"} de ses tangentes : $${ineg}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const m = choix([1, 2, 3]);
    const m2 = m * m, m4 = m2 * m2;
    const E = `e^{-\\frac{x^2}{${2 * m2}}}`, Et = `e^(-x^2/${2 * m2})`;
    return {
      titre: "Courbe en cloche",
      enonce: `Soit $f(x) = ${E}$ sur $\\mathbb{R}$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`-x/${m2}*${Et}`, `-\\dfrac{x}{${m2}}${E}`.replace("\\dfrac{x}{1}", "x"), X), competence: "composee", correction: `$(e^u)' = u'e^u$ avec $u' = -\\dfrac{x}{${m2}}$.` },
        { texte: "$f''(x) = \\dots$", reponse: expr(`(x^2-${m2})/${m4}*${Et}`, `\\dfrac{x^2 - ${m2}}{${m4}}${E}`.replace("\\dfrac{x^2 - 1}{1}", "(x^2 - 1)"), X), competence: "seconde", correction: `$f''(x) = -\\dfrac{1}{${m2}}${E} + \\left(-\\dfrac{x}{${m2}}\\right)^2${E} = \\dfrac{x^2 - ${m2}}{${m4}}${E}$.` },
        { texte: "Abscisse positive du point d'inflexion :", reponse: valeur(m), competence: "inflexion", correction: `$f''(x)$ a le signe de $x^2 - ${m2}$, qui change de signe en $-${m}$ et en $${m}$.` },
        { texte: `Sur $[-${m}\\,;${m}]$, $f$ est :`, reponse: qcm(["convexe", "concave"], 1), competence: "convexite", correction: `Pour $-${m} \\leq x \\leq ${m}$, $x^2 - ${m2} \\leq 0$ : $f$ est concave.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = entierNonNul(-3, 3);
    const ax = `${coef(a)}x`;
    return {
      titre: "Démontrer une inégalité",
      enonce: `Soit $g(x) = e^{${ax}} - ${ax.startsWith("-") ? `(${ax})` : ax} - 1$ sur $\\mathbb{R}$. On veut montrer que $e^{${ax}} \\geq 1 + ${ax.startsWith("-") ? `(${ax})` : ax}$.`,
      questions: [
        { texte: "$g'(x) = \\dots$", reponse: expr(`${a}*e^(${a}*x)-(${a})`, `${coef(a)}e^{${ax}} ${a < 0 ? "+" : "-"} ${Math.abs(a)}`, X), competence: "composee", correction: `$g'(x) = ${coef(a)}e^{${ax}} ${a < 0 ? "+" : "-"} ${Math.abs(a)}$.` },
        { texte: "$g''(x) = \\dots$", reponse: expr(`${a * a}*e^(${a}*x)`, `${coef(a * a)}e^{${ax}}`, X), competence: "seconde", correction: `$g''(x) = ${a * a}e^{${ax}}$.` },
        { texte: "$g$ est :", reponse: qcm(["convexe", "concave"], 0), competence: "convexite", correction: "$g''(x) > 0$ : $g$ est convexe." },
        { texte: "Valeur de $x$ où $g'$ s'annule :", reponse: valeur(0), competence: "usuelles", correction: `$g'(x) = 0 \\iff e^{${ax}} = 1 \\iff x = 0$.` },
        { texte: "Minimum de $g$ sur $\\mathbb{R}$ :", reponse: valeur(0), competence: "inegalite", correction: `$g'$ est croissante (car $g$ convexe) et s'annule en $0$ : $g$ est minimale en $0$, $g(0) = 0$. Donc $g(x) \\geq 0$, c'est l'inégalité voulue.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
