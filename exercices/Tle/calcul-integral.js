// Banque d'exercices interactifs : Terminale, Calcul intégral.
import { entier, entierNonNul, choix, melanger, nb, texFrac, txtFrac, frac, texSomme, expr, valeur, fraction, qcm, qcmMelange, par } from "../outils.js";

const competences = {
  definition: { libelle: "Intégrale et aire sous la courbe", partie: "Cours", titre: "1. Intégrale d'une fonction" },
  primitive: { libelle: "Calculer une intégrale avec une primitive", partie: "Fiches méthodes", titre: "Calculer une intégrale" },
  proprietes: { libelle: "Linéarité, Chasles, positivité", partie: "Cours", titre: "3. Propriétés" },
  aire: { libelle: "Calculer une aire", partie: "Fiches méthodes", titre: "Calculer une aire" },
  moyenne: { libelle: "Valeur moyenne", partie: "Cours", titre: "5. Valeur moyenne" },
  ipp: { libelle: "Intégration par parties", partie: "Cours", titre: "6. Intégration par parties" },
  rectangles: { libelle: "Méthode des rectangles", partie: "Cours", titre: "7. Calcul approché" },
  encadrer: { libelle: "Encadrer une intégrale, suites d'intégrales", partie: "Fiches méthodes", titre: "Encadrer une intégrale" },
};
const I = (a, b, f) => `\\displaystyle\\int_{${a}}^{${b}} ${f}\\,\\mathrm{d}x`;
// ∫_a^b (c x + d) dx exact = c(b²−a²)/2 + d(b−a), en fraction p/2
// (p/q)·m en LaTeX : 2x^2, -\dfrac{3}{2}x^2, x^2…
function monome(p, q, m) {
  const f = frac(p, q), s = f.p < 0 ? "-" : "", a = Math.abs(f.p);
  return f.q === 1 ? `${s}${a === 1 ? "" : a}${m}` : `${s}\\dfrac{${a}}{${f.q}}${m}`;
}
const coef = (a) => (a === 1 ? "" : a === -1 ? "-" : String(a));

const automatismes = [
  () => {
    const a = entier(-3, 2), b = a + entier(1, 4), c = entierNonNul(-4, 4), d = entier(-5, 5);
    const num = c * (b * b - a * a) + 2 * d * (b - a);
    return {
      texte: `Calculer $${I(a, b, `(${texSomme([[c, "x"], [d, ""]])})`)}$.`,
      reponse: fraction(num, 2), competence: "primitive",
      correction: `Une primitive est $F(x) = ${monome(c, 2, "x^2")}${d ? ` ${d < 0 ? "-" : "+"} ${Math.abs(d) === 1 ? "" : Math.abs(d)}x` : ""}$ ; on calcule $F(${b}) - F(${a}) = ${texFrac(num, 2)}$.`,
    };
  },
  () => {
    const n = entier(1, 4), b = entier(1, 3);
    return {
      texte: `Calculer $${I(0, b, `x^${n}`)}$.`,
      reponse: fraction(b ** (n + 1), n + 1), competence: "primitive",
      correction: `$\\left[\\dfrac{x^{${n + 1}}}{${n + 1}}\\right]_0^{${b}} = \\dfrac{${b ** (n + 1)}}{${n + 1}}$${frac(b ** (n + 1), n + 1).q === 1 ? ` $= ${b ** (n + 1) / (n + 1)}$` : ""}.`,
    };
  },
  () => {
    const k = entierNonNul(-3, 3);
    return {
      texte: `Calculer $${I(0, 1, `e^{${coef(k)}x}`)}$ (valeur exacte).`,
      reponse: expr(`(e^(${k})-1)/(${k})`, k > 0 ? `\\dfrac{e^{${k}} - 1}{${k}}` : `\\dfrac{1 - e^{${k}}}{${-k}}`), competence: "primitive",
      correction: `$\\left[\\dfrac{1}{${k}}e^{${coef(k)}x}\\right]_0^1 = \\dfrac{e^{${k}} - 1}{${k}}$.`,
    };
  },
  () => {
    const a = entier(2, 9);
    return {
      texte: `Calculer $${I(1, a, "\\dfrac{1}{x}")}$.`,
      reponse: expr(`ln(${a})`, `\\ln ${a}`), competence: "primitive",
      correction: `$\\left[\\ln x\\right]_1^{${a}} = \\ln ${a} - \\ln 1 = \\ln ${a}$.`,
    };
  },
  () => {
    const [b, f, v, c] = choix([
      ["\\pi", "\\sin x", 2, "$[-\\cos x]_0^{\\pi} = 1 + 1 = 2$."],
      ["\\frac{\\pi}{2}", "\\cos x", 1, "$[\\sin x]_0^{\\pi/2} = 1$."],
      ["\\pi", "\\cos x", 0, "$[\\sin x]_0^{\\pi} = 0$."],
      ["\\frac{\\pi}{2}", "\\sin x", 1, "$[-\\cos x]_0^{\\pi/2} = 0 + 1 = 1$."],
    ]);
    return { texte: `Calculer $${I(0, b, f)}$.`, reponse: valeur(v), competence: "primitive", correction: c };
  },
  () => {
    const p = entierNonNul(-6, 6), q = entierNonNul(-6, 6), a = entierNonNul(-3, 3), b = entierNonNul(-3, 3);
    return {
      texte: `On sait que $${I(0, 1, "f(x)")} = ${p}$ et $${I(0, 1, "g(x)")} = ${q}$. Calculer $${I(0, 1, `\\big(${coef(a)}f(x) ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}g(x)\\big)`)}$.`,
      reponse: valeur(a * p + b * q), competence: "proprietes",
      correction: `Par linéarité : $${a} \\times ${par(p)} ${b < 0 ? "-" : "+"} ${Math.abs(b)} \\times ${par(q)} = ${a * p + b * q}$.`,
    };
  },
  () => {
    const p = entier(-6, 9), q = entier(-6, 9), b = entier(1, 4), c = b + entier(1, 4);
    return {
      texte: `On sait que $${I(0, b, "f(x)")} = ${p}$ et $${I(b, c, "f(x)")} = ${q}$. Que vaut $${I(0, c, "f(x)")}$ ?`,
      reponse: valeur(p + q), competence: "proprietes",
      correction: `Relation de Chasles : $${p} + ${par(q)} = ${p + q}$.`,
    };
  },
  () => {
    const p = entierNonNul(-9, 9), a = entier(0, 3), b = a + entier(1, 4);
    return {
      texte: `On sait que $${I(a, b, "f(x)")} = ${p}$. Que vaut $${I(b, a, "f(x)")}$ ?`,
      reponse: valeur(-p), competence: "proprietes",
      correction: `Échanger les bornes change le signe : $${-p}$.`,
    };
  },
  () => {
    const a = choix([1, 2, 3, 6]);
    return {
      texte: `Valeur moyenne de $f(x) = x^2$ sur $[0\\,;${a}]$ ?`,
      reponse: fraction(a * a, 3), competence: "moyenne",
      correction: `$\\mu = \\dfrac{1}{${a}}${I(0, a, "x^2")} = \\dfrac{1}{${a}} \\times \\dfrac{${a ** 3}}{3} = ${texFrac(a * a, 3)}$.`,
    };
  },
  () => {
    const k = entierNonNul(-5, 5), a = entier(0, 3), b = a + entier(1, 5);
    return {
      texte: `Valeur moyenne de la fonction constante $f(x) = ${k}$ sur $[${a}\\,;${b}]$ ?`,
      reponse: valeur(k), competence: "moyenne",
      correction: `$\\mu = \\dfrac{1}{${b - a}} \\times ${k} \\times ${b - a} = ${k}$ : une constante est sa propre moyenne.`,
    };
  },
  () => {
    const [t, bonne, c] = choix([
      [`$f(x) \\geq 0$ sur $[1\\,;3]$. Le signe de $${I(1, 3, "f(x)")}$ est :`, "positif ou nul", "Positivité de l'intégrale ($1 \\leq 3$)."],
      [`$f(x) \\leq 0$ sur $[0\\,;2]$. Le signe de $${I(0, 2, "f(x)")}$ est :`, "négatif ou nul", "Positivité appliquée à $-f$."],
      [`$f(x) \\geq 0$ sur $[0\\,;4]$. Le signe de $${I(4, 0, "f(x)")}$ est :`, "négatif ou nul", "Les bornes sont dans le mauvais ordre : l'intégrale change de signe."],
    ]);
    return { texte: t, reponse: qcm(["positif ou nul", "négatif ou nul"], bonne === "positif ou nul" ? 0 : 1), competence: "proprietes", correction: c };
  },
  () => {
    const n = choix([2, 4]), k = choix([1, 2]);
    // rectangles à gauche pour x^2 sur [0 ; k]
    const h = k / n;
    let s = 0;
    for (let i = 0; i < n; i++) s += h * (i * h) ** 2;
    const f = frac(Math.round(s * 64), 64);
    return {
      texte: `Avec ${n} rectangles de même largeur (hauteur prise à gauche), quelle valeur approchée obtient-on de $${I(0, k, "x^2")}$ ?`,
      reponse: fraction(f.p, f.q), competence: "rectangles",
      correction: `Largeur $${texFrac(k, n)}$ ; somme $${texFrac(k, n)}\\left(${[...Array(n).keys()].map((i) => `f\\left(${texFrac(i * k, n)}\\right)`).join(" + ")}\\right) = ${texFrac(f.p, f.q)}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entierNonNul(-3, 3), b = entier(-4, 4), c = entier(1, 3);
    const items = melanger([
      { t: I(0, c, `${coef(3 * a)}x^2`), r: fraction(a * c ** 3, 1), c: `$\\left[${coef(a)}x^3\\right]_0^{${c}} = ${a * c ** 3}$.` },
      { t: I(-1, 1, `(${texSomme([[1, "x"], [b, ""]])})`), r: valeur(2 * b), c: `$\\left[\\dfrac{x^2}{2} ${b < 0 ? "-" : "+"} ${Math.abs(b)}x\\right]_{-1}^{1} = ${2 * b}$.` },
      { t: I(1, 2, `${coef(2 * a)}x`), r: valeur(3 * a), c: `$\\left[${coef(a)}x^2\\right]_1^2 = ${4 * a} - ${par(a)} = ${3 * a}$.` },
      { t: I(0, c, "(x^3 + 1)"), r: fraction(c ** 4 + 4 * c, 4), c: `$\\left[\\dfrac{x^4}{4} + x\\right]_0^{${c}} = ${texFrac(c ** 4 + 4 * c, 4)}$.` },
    ]).slice(0, 3);
    return { titre: "Intégrales de polynômes", enonce: "Calculer les intégrales suivantes (valeur exacte).", questions: items.map((x) => ({ texte: `$${x.t}$`, reponse: x.r, competence: "primitive", correction: x.c })) };
  } },
  { niveau: 2, creer() {
    const k = entier(1, 4);
    return {
      titre: "Aire sous une parabole",
      enonce: `Soit $f(x) = ${k * k} - x^2$.`,
      questions: [
        { texte: "Plus grande racine de $f$ :", reponse: valeur(k), competence: "aire", correction: `$${k * k} - x^2 = 0 \\iff x = \\pm ${k}$.` },
        { texte: `Signe de $f$ sur $[-${k}\\,;${k}]$ :`, reponse: qcm(["positif", "négatif"], 0), competence: "aire", correction: "Entre ses racines, le trinôme est du signe opposé au coefficient de $x^2$ : positif." },
        { texte: `Aire (en unités d'aire) du domaine entre la courbe et l'axe des abscisses :`, reponse: fraction(4 * k ** 3, 3), competence: "aire", correction: `$${I(-k, k, `(${k * k} - x^2)`)} = \\left[${k * k}x - \\dfrac{x^3}{3}\\right]_{-${k}}^{${k}} = ${texFrac(4 * k ** 3, 3)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(2, 6);
    return {
      titre: "Valeur moyenne",
      enonce: `Soit $f(x) = e^x$ sur $[0\\,;\\ln ${a}]$.`,
      questions: [
        { texte: `$${I(0, `\\ln ${a}`, "e^x")} = \\dots$`, reponse: valeur(a - 1), competence: "primitive", correction: `$[e^x]_0^{\\ln ${a}} = ${a} - 1 = ${a - 1}$.` },
        { texte: "Valeur moyenne de $f$ sur cet intervalle (valeur exacte) :", reponse: expr(`${a - 1}/ln(${a})`, `\\dfrac{${a - 1}}{\\ln ${a}}`), competence: "moyenne", correction: `$\\mu = \\dfrac{1}{\\ln ${a} - 0} \\times ${a - 1} = \\dfrac{${a - 1}}{\\ln ${a}}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m = entier(1, 5);
    return {
      titre: "Aire entre deux courbes",
      enonce: `Soit $f(x) = x^2$ et $g(x) = ${m === 1 ? "" : m}x$.`,
      questions: [
        { texte: "Abscisse non nulle du point d'intersection :", reponse: valeur(m), competence: "aire", correction: `$x^2 = ${m}x \\iff x(x - ${m}) = 0$.` },
        { texte: `Sur $[0\\,;${m}]$, quelle courbe est au-dessus ?`, reponse: qcm(["celle de $g$", "celle de $f$"], 0), competence: "aire", correction: `$g(x) - f(x) = x(${m} - x) \\geq 0$ sur $[0\\,;${m}]$.` },
        { texte: "Aire du domaine compris entre les deux courbes :", reponse: fraction(m ** 3, 6), competence: "aire", correction: `$${I(0, m, `(${m === 1 ? "" : m}x - x^2)`)} = \\left[\\dfrac{${m}x^2}{2} - \\dfrac{x^3}{3}\\right]_0^{${m}} = ${texFrac(m ** 3, 6)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = choix([1, 2, -1]);
    const qs = [
      { texte: `$${I(0, 1, a === 1 ? "xe^x" : `xe^{${coef(a)}x}`)} = \\dots$`, reponse: expr(`(${a}-1)*e^(${a})/(${a * a})+1/(${a * a})`, a === 1 ? "1" : a === 2 ? "\\dfrac{e^2 + 1}{4}" : "1 - \\dfrac{2}{e}"), competence: "ipp", correction: `On pose $u = x$, $v' = e^{${coef(a)}x}$ : $u' = 1$, $v = \\dfrac{1}{${a}}e^{${coef(a)}x}$. ${a === 1 ? "$[xe^x]_0^1 - \\int_0^1 e^x\\,\\mathrm{d}x = e - (e - 1) = 1$." : a === 2 ? "$\\left[\\dfrac{x}{2}e^{2x}\\right]_0^1 - \\dfrac{1}{2}\\int_0^1 e^{2x}\\,\\mathrm{d}x = \\dfrac{e^2}{2} - \\dfrac{e^2 - 1}{4} = \\dfrac{e^2 + 1}{4}$." : "$[-xe^{-x}]_0^1 + \\int_0^1 e^{-x}\\,\\mathrm{d}x = -e^{-1} + 1 - e^{-1} = 1 - \\dfrac{2}{e}$."}` },
      { texte: `$${I(1, "e", "\\ln x")} = \\dots$`, reponse: valeur(1), competence: "ipp", correction: "On pose $u = \\ln x$, $v' = 1$ : $[x\\ln x]_1^e - \\int_1^e 1\\,\\mathrm{d}x = e - (e - 1) = 1$." },
      { texte: `$${I(0, "\\pi", "x\\sin x")} = \\dots$`, reponse: expr("pi", "\\pi"), competence: "ipp", correction: "On pose $u = x$, $v' = \\sin x$ : $[-x\\cos x]_0^{\\pi} + \\int_0^{\\pi}\\cos x\\,\\mathrm{d}x = \\pi + 0 = \\pi$." },
    ];
    return { titre: "Intégration par parties", enonce: "Calculer avec une intégration par parties (valeur exacte).", questions: qs };
  } },
  { niveau: 5, creer() {
    return {
      titre: "Suite d'intégrales",
      enonce: `Pour tout entier $n \\geq 0$, on pose $I_n = ${I(0, 1, "x^ne^x")}$.`,
      questions: [
        { texte: "$I_0 = \\dots$", reponse: expr("e-1", "e - 1"), competence: "primitive", correction: "$I_0 = [e^x]_0^1 = e - 1$." },
        { texte: "Par parties, $I_{n+1} = e - (n + 1)I_n$. En déduire $I_1$ :", reponse: valeur(1), competence: "ipp", correction: "$I_1 = e - 1 \\times (e - 1) = 1$." },
        { texte: "$I_2 = \\dots$", reponse: expr("e-2", "e - 2"), competence: "ipp", correction: "$I_2 = e - 2I_1 = e - 2$." },
        { texte: "La suite $(I_n)$ est :", reponse: qcmMelange("décroissante", "croissante", "ni l'un ni l'autre"), competence: "encadrer", correction: "Sur $[0\\,;1]$, $x^{n+1} \\leq x^n$, donc $x^{n+1}e^x \\leq x^ne^x$ et $I_{n+1} \\leq I_n$." },
        { texte: "Sachant que $0 \\leq I_n \\leq \\dfrac{e}{n + 1}$, limite de $(I_n)$ :", reponse: valeur(0), competence: "encadrer", correction: "Par les gendarmes, $I_n \\to 0$." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const k = entier(1, 3);
    return {
      titre: "Encadrer une intégrale",
      enonce: `Soit $J = ${I(0, 1, `\\dfrac{1}{1 + x^${k + 1}}`)}$.`,
      questions: [
        { texte: `Sur $[0\\,;1]$, $\\dfrac{1}{1 + x^${k + 1}}$ est compris entre $\\dfrac{1}{2}$ et :`, reponse: valeur(1), competence: "encadrer", correction: `$0 \\leq x^${k + 1} \\leq 1$, donc $1 \\leq 1 + x^${k + 1} \\leq 2$ et $\\dfrac{1}{2} \\leq \\dfrac{1}{1 + x^${k + 1}} \\leq 1$.` },
        { texte: "On en déduit $J \\geq \\dots$", reponse: fraction(1, 2), competence: "proprietes", correction: "Par croissance de l'intégrale : $\\dfrac{1}{2} \\times (1 - 0) \\leq J$." },
        { texte: "et $J \\leq \\dots$", reponse: valeur(1), competence: "proprietes", correction: "De même, $J \\leq 1 \\times (1 - 0) = 1$." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
