// Banque d'exercices interactifs : Terminale, Primitives et équations différentielles.
import { entier, entierNonNul, choix, melanger, nb, texFrac, txtFrac, frac, texSomme, txtSomme, expr, valeur, fraction, qcm, qcmMelange, primitive, par } from "../outils.js";

const competences = {
  definition: { libelle: "Primitive et équation y' = f", partie: "Cours", titre: "1. Équation différentielle" },
  reference: { libelle: "Primitives des fonctions de référence", partie: "Cours", titre: "2. Primitives des fonctions de référence" },
  composees: { libelle: "Primitives de formes composées", partie: "Fiches méthodes", titre: "Trouver une primitive" },
  ay: { libelle: "Équation y' = ay", partie: "Cours", titre: "4. L'équation" },
  ayb: { libelle: "Équation y' = ay + b", partie: "Cours", titre: "5. L'équation" },
  ayf: { libelle: "Équation y' = ay + f", partie: "Cours", titre: "6. L'équation" },
};
const X = ["x"];
const coef = (a) => (a === 1 ? "" : a === -1 ? "-" : String(a));
// a/b x^n en LaTeX
function texMon(p, q, m) {
  const f = frac(p, q);
  if (f.p === 0) return "0";
  const s = f.p < 0 ? "-" : "";
  if (f.q === 1) return `${s}${Math.abs(f.p) === 1 && m ? "" : Math.abs(f.p)}${m}`;
  return `${s}\\dfrac{${Math.abs(f.p)}}{${f.q}}${m}`;
}
const AIDE = " (une primitive suffit, la constante n'a pas d'importance)";

const automatismes = [
  () => {
    const a = entierNonNul(-6, 6), n = entier(1, 5);
    return {
      texte: `Donner une primitive de $f(x) = ${coef(a)}x${n > 1 ? `^${n}` : ""}$.`,
      reponse: primitive(`${a}/${n + 1}*x^${n + 1}`, texMon(a, n + 1, `x^${n + 1}`)), competence: "reference",
      correction: `Une primitive de $x^n$ est $\\dfrac{x^{n+1}}{n+1}$ : $F(x) = ${texMon(a, n + 1, `x^${n + 1}`)}$ (+ une constante).`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), k = entier(1, 5);
    return {
      texte: `Donner une primitive de $f(x) = ${k === 1 ? "" : k}e^{${coef(a)}x}$.`,
      reponse: primitive(`${k}/${a}*e^(${a}*x)`, `${texMon(k, a, "")}e^{${coef(a)}x}`.replace(/^1e/, "e").replace(/^-1e/, "-e")), competence: "reference",
      correction: `Une primitive de $e^{ax}$ est $\\dfrac{1}{a}e^{ax}$ : $F(x) = ${texMon(k, a, "")}e^{${coef(a)}x}$.`.replace("= 1e", "= e").replace("= -1e", "= -e"),
    };
  },
  () => {
    const k = entier(1, 6);
    const [f, F, Ft, c] = choix([
      [`\\dfrac{${k}}{x}`, `${k}*ln(x)`, `${coef(k)}\\ln x`, "Une primitive de $\\dfrac{1}{x}$ sur $]0\\,;+\\infty[$ est $\\ln x$."],
      [`\\dfrac{1}{x^2}`, "-1/x", "-\\dfrac{1}{x}", "Une primitive de $\\dfrac{1}{x^2}$ est $-\\dfrac{1}{x}$."],
      [`\\dfrac{1}{\\sqrt{x}}`, "2*sqrt(x)", "2\\sqrt{x}", "Une primitive de $\\dfrac{1}{\\sqrt{x}}$ est $2\\sqrt{x}$."],
      [`\\cos x`, "sin(x)", "\\sin x", "Une primitive de $\\cos$ est $\\sin$."],
      [`\\sin x`, "-cos(x)", "-\\cos x", "Une primitive de $\\sin$ est $-\\cos$."],
      [`${k}x^2 + ${2 * k}x`, `${k}/3*x^3+${k}*x^2`, `${texMon(k, 3, "x^3")} + ${coef(k)}x^2`, "On intègre terme à terme."],
    ]);
    return { texte: `Donner une primitive de $f(x) = ${f}$ sur $]0\\,;+\\infty[$.`, reponse: primitive(F, Ft), competence: "reference", correction: c + ` $F(x) = ${Ft}$.` };
  },
  () => {
    const k = entier(1, 4), a = entierNonNul(-3, 3);
    const [f, F, Ft, c] = choix([
      [`2xe^{x^2}`, "e^(x^2)", "e^{x^2}", "Forme $u'e^u$ avec $u = x^2$ : primitive $e^u$."],
      [`\\dfrac{2x}{x^2 + ${k}}`, `ln(x^2+${k})`, `\\ln(x^2 + ${k})`, `Forme $\\dfrac{u'}{u}$ avec $u = x^2 + ${k} > 0$ : primitive $\\ln u$.`],
      [`2x(x^2 + ${k})^3`, `(x^2+${k})^4/4`, `\\dfrac{(x^2 + ${k})^4}{4}`, "Forme $u'u^3$ : primitive $\\dfrac{u^4}{4}$."],
      [`\\dfrac{x}{x^2 + ${k}}`, `ln(x^2+${k})/2`, `\\dfrac{1}{2}\\ln(x^2 + ${k})`, "C'est $\\dfrac{1}{2} \\times \\dfrac{u'}{u}$ avec $u = x^2 + " + k + "$."],
      [`xe^{x^2}`, "e^(x^2)/2", "\\dfrac{1}{2}e^{x^2}", "C'est $\\dfrac{1}{2}u'e^u$ avec $u = x^2$."],
      [`(${texSomme([[a, "x"], [k, ""]])})^2`, `(${a}*x+${k})^3/(${3 * a})`, `\\dfrac{(${texSomme([[a, "x"], [k, ""]])})^3}{${3 * a}}`, `Forme $u^2$ avec $u' = ${a}$ : primitive $\\dfrac{u^3}{3 \\times ${par(a)}}$.`],
      [`\\dfrac{\\ln x}{x}`, "(ln(x))^2/2", "\\dfrac{(\\ln x)^2}{2}", "Forme $u'u$ avec $u = \\ln x$ : primitive $\\dfrac{u^2}{2}$."],
    ]);
    return { texte: `Donner une primitive de $f(x) = ${f}$${AIDE}.`, reponse: primitive(F, Ft), competence: "composees", correction: c + ` $F(x) = ${Ft}$.` };
  },
  () => {
    const a = entierNonNul(-4, 4), k = entierNonNul(-6, 6);
    return {
      texte: `Solution de $y' = ${a === 1 ? "" : a === -1 ? "-" : a}y$ telle que $y(0) = ${k}$ ?`,
      reponse: expr(`${k}*e^(${a}*x)`, `${coef(k)}e^{${coef(a)}x}`, X), competence: "ay",
      correction: `Les solutions sont $y = Ce^{${coef(a)}x}$ ; $y(0) = C = ${k}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-9, 9);
    return {
      texte: `Solution constante de $y' = ${coef(a)}y ${b < 0 ? "-" : "+"} ${Math.abs(b)}$ ?`,
      reponse: fraction(-b, a), competence: "ayb",
      correction: `Une constante $c$ vérifie $0 = ${a}c ${b < 0 ? "-" : "+"} ${Math.abs(b)}$, soit $c = -\\dfrac{b}{a} = ${texFrac(-b, a)}$.`,
    };
  },
  () => {
    const a = choix([-2, -1, 1, 2, 3, -3]), b = a * entier(-4, 4), y0 = entier(-5, 6);
    const c = -b / a, C = y0 - c;
    const t = `${C === 0 ? "" : `${coef(C)}e^{${coef(a)}x}`}${c === 0 ? "" : (C === 0 ? "" : c < 0 ? " - " : " + ") + (C === 0 ? c : Math.abs(c))}` || "0";
    return {
      texte: `Solution de $y' = ${coef(a)}y ${b < 0 ? "-" : "+"} ${Math.abs(b)}$ avec $y(0) = ${y0}$ ?`.replace(" + 0$", "$"),
      reponse: expr(`${C}*e^(${a}*x)+(${c})`, t, X), competence: "ayb",
      correction: `Solutions : $y = Ce^{${coef(a)}x} ${c < 0 ? "-" : "+"} ${Math.abs(c)}$ (solution constante $${c}$). $y(0) = C ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${y0}$ donc $C = ${C}$.`,
    };
  },
  () => {
    const a = entier(-3, 3), b = entier(-4, 4), c = entier(-5, 5), y0 = entier(-5, 5);
    const tx = [texMon(a, 3, "x^3"), texMon(b, 2, "x^2"), texMon(c, 1, "x"), String(y0)].filter((t) => t !== "0");
    const tex = tx.length ? tx.join(" + ").replace(/\+ -/g, "- ") : "0";
    return {
      texte: `Primitive $F$ de $f(x) = ${texSomme([[a, "x^2"], [b, "x"], [c, ""]])}$ telle que $F(0) = ${y0}$ ?`,
      reponse: expr(`${a}/3*x^3+${b}/2*x^2+${c}*x+(${y0})`, tex, X), competence: "definition",
      correction: `On cherche $F(x) = ${[texMon(a, 3, "x^3"), texMon(b, 2, "x^2"), texMon(c, 1, "x"), "C"].filter((t) => t !== "0").join(" + ").replace(/\+ -/g, "- ")}$ ; $F(0) = C = ${y0}$, donc $F(x) = ${tex}$.`,
    };
  },
  () => {
    const [t, bonne, autres, c] = choix([
      ["y' = 3y", "y = Ce^{3x}", ["y = 3e^{x} + C", "y = Ce^{x/3}"], "Les solutions de $y' = ay$ sont $Ce^{ax}$."],
      ["y' + 2y = 0", "y = Ce^{-2x}", ["y = Ce^{2x}", "y = -2e^{x} + C"], "$y' = -2y$ : solutions $Ce^{-2x}$."],
      ["y' = -y + 4", "y = Ce^{-x} + 4", ["y = Ce^{-x} - 4", "y = Ce^{x} + 4"], "Solution constante $4$, plus les solutions de $y' = -y$."],
      ["2y' = y", "y = Ce^{x/2}", ["y = Ce^{2x}", "y = 2Ce^{x}"], "$y' = \\dfrac{1}{2}y$."],
    ]);
    return { texte: `Solutions de l'équation $${t}$ ($C$ réel quelconque) :`, reponse: qcmMelange(`$${bonne}$`, ...autres.map((a) => `$${a}$`)), competence: "ay", correction: c };
  },
  () => {
    const [F, f, bon, c] = choix([
      ["x\\ln x - x", "\\ln x", true, "$(x\\ln x - x)' = \\ln x + 1 - 1 = \\ln x$."],
      ["xe^x", "(x + 1)e^x", true, "$(xe^x)' = e^x + xe^x$."],
      ["xe^x", "xe^x", false, "$(xe^x)' = (x + 1)e^x \\neq xe^x$."],
      ["\\ln(x^2)", "\\dfrac{2}{x}", true, "$(\\ln(x^2))' = \\dfrac{2x}{x^2} = \\dfrac{2}{x}$."],
      ["\\dfrac{x^3}{3} + 5", "x^2", true, "La dérivée de $\\dfrac{x^3}{3} + 5$ est $x^2$."],
      ["\\sin(2x)", "\\cos(2x)", false, "$(\\sin(2x))' = 2\\cos(2x)$."],
    ]);
    return { texte: `$F(x) = ${F}$ est-elle une primitive de $f(x) = ${f}$ (sur $]0\\,;+\\infty[$) ?`, reponse: qcm(["oui", "non"], bon ? 0 : 1), competence: "definition", correction: `On dérive $F$ : ${c}` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entier(1, 5), b = entierNonNul(-6, 6), c = entier(-9, 9), k = entier(2, 5);
    return {
      titre: "Primitives de fonctions usuelles",
      enonce: `Donner une primitive de chaque fonction${AIDE}.`,
      questions: [
        { texte: `$f(x) = ${texSomme([[3 * a, "x^2"], [2 * b, "x"], [c, ""]])}$`, reponse: primitive(txtSomme([[a, "x^3"], [b, "x^2"], [c, "x"]]), texSomme([[a, "x^3"], [b, "x^2"], [c, "x"]])), competence: "reference", correction: `$F(x) = ${texSomme([[a, "x^3"], [b, "x^2"], [c, "x"]])}$.` },
        { texte: `$g(x) = e^{${k}x}$`, reponse: primitive(`e^(${k}x)/${k}`, `\\dfrac{1}{${k}}e^{${k}x}`), competence: "reference", correction: `$G(x) = \\dfrac{1}{${k}}e^{${k}x}$.` },
        { texte: `$h(x) = \\dfrac{${k}}{x}$ sur $]0\\,;+\\infty[$`, reponse: primitive(`${k}*ln(x)`, `${k}\\ln x`), competence: "reference", correction: `$H(x) = ${k}\\ln x$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const k = entier(1, 4), y0 = entier(-3, 5);
    const C = y0 - 1 / k;
    return {
      titre: "Primitive vérifiant une condition",
      enonce: `Soit $f(x) = e^{${k}x} + x$. On cherche la primitive $F$ de $f$ telle que $F(0) = ${y0}$.`.replace("e^{1x}", "e^{x}"),
      questions: [
        { texte: "Les primitives de $f$ sont $F(x) = \\dots + C$ ; donner la partie sans $C$ :", reponse: primitive(`e^(${k}x)/${k}+x^2/2`, `${k === 1 ? "" : `\\dfrac{1}{${k}}`}e^{${k === 1 ? "" : k}x} + \\dfrac{x^2}{2}`), competence: "reference", correction: `$F(x) = ${k === 1 ? "" : `\\dfrac{1}{${k}}`}e^{${k === 1 ? "" : k}x} + \\dfrac{x^2}{2} + C$.` },
        { texte: "Valeur de $C$ :", reponse: fraction(y0 * k - 1, k), competence: "definition", correction: `$F(0) = ${k === 1 ? "1" : `\\dfrac{1}{${k}}`} + C = ${y0}$, donc $C = ${texFrac(y0 * k - 1, k)}$.` },
        { texte: "$F(1) = \\dots$ (valeur exacte)", reponse: expr(`e^${k}/${k}+1/2+(${C})`, `${k === 1 ? "e" : `\\dfrac{e^{${k}}}{${k}}`} + \\dfrac{1}{2} ${C < 0 ? "-" : "+"} ${texFrac(Math.abs(y0 * k - 1), k)}`), competence: "definition", correction: `$F(1) = ${k === 1 ? "e" : `\\dfrac{e^{${k}}}{${k}}`} + \\dfrac{1}{2} + C$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const N0 = entier(2, 9) * 100, lam = choix([0.1, 0.2, 0.05, 0.5]), t = choix(lam === 0.5 ? [1, 2, 4] : [5, 10]);
    const v = N0 * Math.exp(-lam * t);
    return {
      titre: "Désintégration radioactive",
      enonce: `Le nombre de noyaux $N(t)$ vérifie $N'(t) = -${nb(lam)}\\,N(t)$ et $N(0) = ${N0}$ ($t$ en années).`,
      questions: [
        { texte: "Les solutions de $y' = -" + nb(lam) + "y$ sont :", reponse: qcmMelange(`$Ce^{-${nb(lam)}t}$`, `$Ce^{${nb(lam)}t}$`, `$-${nb(lam)}e^{t} + C$`), competence: "ay", correction: `$y' = ay$ a pour solutions $Ce^{at}$ avec $a = -${nb(lam)}$.` },
        { texte: "$N(t) = \\dots$ (écrire avec la lettre $x$ à la place de $t$)", reponse: expr(`${N0}*e^(-${lam}*x)`, `${N0}e^{-${nb(lam)}x}`, X), competence: "ay", correction: `$N(0) = C = ${N0}$ : $N(t) = ${N0}e^{-${nb(lam)}t}$.` },
        { texte: `$N(${t})$ arrondi à l'unité :`, reponse: { type: "expr", attendu: `(${v})`, tex: String(Math.round(v)), tol: 0.5 / v + 1e-9 }, competence: "ay", correction: `$N(${t}) = ${N0}e^{-${nb(lam * t)}} \\approx ${Math.round(v)}$.` },
        { texte: "Demi-vie (valeur exacte) : $t = \\dots$", reponse: expr(`ln(2)/${lam}`, `\\dfrac{\\ln 2}{${nb(lam)}}`), competence: "ay", correction: `$e^{-${nb(lam)}t} = \\dfrac{1}{2} \\iff -${nb(lam)}t = -\\ln 2 \\iff t = \\dfrac{\\ln 2}{${nb(lam)}}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = choix([-1, -2, -3, -0.5]), L = entier(1, 8) * 2, b = -a * L, y0 = entier(-4, 12);
    const C = y0 - L;
    return {
      titre: "Équation y' = ay + b",
      enonce: `On étudie (E) : $y' = ${nb(a)}y + ${nb(b)}$, avec la condition $y(0) = ${y0}$.`.replace("-1y", "-y"),
      questions: [
        { texte: "Solution constante de (E) :", reponse: valeur(L), competence: "ayb", correction: `$0 = ${nb(a)}c + ${nb(b)} \\iff c = ${L}$.` },
        { texte: "Solution de (E) vérifiant la condition :", reponse: expr(`${C}*e^(${a}*x)+${L}`, `${C === 0 ? "" : `${coef(C)}e^{${a === -1 ? "-" : nb(a)}x} + `}${L}`, X), competence: "ayb", correction: `$y = Ce^{${nb(a)}x} + ${L}$ et $y(0) = C + ${L} = ${y0}$, donc $C = ${C}$.` },
        { texte: "Limite de cette solution en $+\\infty$ :", reponse: valeur(L), competence: "ayb", correction: `$${nb(a)} < 0$ donc $e^{${nb(a)}x} \\to 0$ : la solution tend vers $${L}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(1, 5), n = entier(2, 4);
    const qs = melanger([
      { texte: `$f(x) = \\dfrac{3x^2}{x^3 + ${k}}$ sur $[0\\,;+\\infty[$`, reponse: primitive(`ln(x^3+${k})`, `\\ln(x^3 + ${k})`), competence: "composees", correction: `Forme $\\dfrac{u'}{u}$ avec $u = x^3 + ${k} > 0$.` },
      { texte: `$f(x) = (2x + 1)e^{x^2 + x}$`, reponse: primitive("e^(x^2+x)", "e^{x^2 + x}"), competence: "composees", correction: "Forme $u'e^u$ avec $u = x^2 + x$." },
      { texte: `$f(x) = 3(3x - 1)^${n}$`, reponse: primitive(`(3x-1)^${n + 1}/${n + 1}`, `\\dfrac{(3x - 1)^{${n + 1}}}{${n + 1}}`), competence: "composees", correction: `Forme $u'u^{${n}}$ : primitive $\\dfrac{u^{${n + 1}}}{${n + 1}}$.` },
      { texte: `$f(x) = \\dfrac{1}{${k}x + 1}$ sur $[0\\,;+\\infty[$`, reponse: primitive(`ln(${k}x+1)/${k}`, `\\dfrac{1}{${k}}\\ln(${k}x + 1)`), competence: "composees", correction: `C'est $\\dfrac{1}{${k}} \\times \\dfrac{u'}{u}$ avec $u = ${k}x + 1$.` },
      { texte: `$f(x) = \\cos x \\, e^{\\sin x}$`, reponse: primitive("e^(sin(x))", "e^{\\sin x}"), competence: "composees", correction: "Forme $u'e^u$ avec $u = \\sin x$." },
    ]).slice(0, 3);
    return { titre: "Reconnaître une forme composée", enonce: `Donner une primitive de chaque fonction${AIDE}.`, questions: qs };
  } },
  { niveau: 5, creer() {
    const a = choix([1, 2, -1, -2]), m = a * entierNonNul(-3, 3), c = -a * m;
    const p = choix([-2, -1, 1, 2, 3]), d = m - a * p;
    const y0 = entier(-4, 6), C = y0 - p;
    const f = texSomme([[c, "x"], [d, ""]]);
    return {
      titre: "Équation y' = ay + f(x)",
      enonce: `On étudie (E) : $y' = ${coef(a)}y ${f.startsWith("-") ? "- " + f.slice(1) : "+ " + f}$.`.replace("+ 0$", "$"),
      questions: [
        { texte: "Coefficient $m$ de la solution affine $y = mx + p$ :", reponse: valeur(m), competence: "ayf", correction: `On remplace : $m = ${a}(mx + p) ${f.startsWith("-") ? "- " + f.slice(1) : "+ " + f}$. Coefficients de $x$ : $0 = ${a}m ${c < 0 ? "-" : "+"} ${Math.abs(c)}$, donc $m = ${m}$.` },
        { texte: "Valeur de $p$ :", reponse: valeur(p), competence: "ayf", correction: `Constantes : $m = ${a}p ${d < 0 ? "-" : "+"} ${Math.abs(d)}$, soit $${m} = ${a}p ${d < 0 ? "-" : "+"} ${Math.abs(d)}$, donc $p = ${p}$.` },
        { texte: `Solution de (E) telle que $y(0) = ${y0}$ :`, reponse: expr(`${C}*e^(${a}*x)+${m}*x+(${p})`, `${C === 0 ? "" : `${coef(C)}e^{${coef(a)}x} + `}${texSomme([[m, "x"], [p, ""]])}`.replace("+ -", "- "), X), competence: "ayf", correction: `Solutions : $y = Ce^{${coef(a)}x} + ${texSomme([[m, "x"], [p, ""]])}$. $y(0) = C + ${par(p)} = ${y0}$ donc $C = ${C}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
