// Banque d'exercices interactifs : Terminale, Fonction logarithme.
import { entier, entierNonNul, choix, melanger, nb, texFrac, txtFrac, texSomme, expr, valeur, fraction, qcm, qcmMelange, PLUS_INF, MOINS_INF, limite, par } from "../outils.js";

const competences = {
  definition: { libelle: "Définition : ln et exponentielle", partie: "Cours", titre: "1. Définition" },
  proprietes: { libelle: "Propriétés algébriques de ln", partie: "Cours", titre: "2. Propriétés algébriques" },
  equations: { libelle: "Équations et inéquations avec ln", partie: "Fiches méthodes", titre: "Résoudre une équation" },
  seuils: { libelle: "Seuils : résoudre aⁿ > b", partie: "Cours", titre: "3. Équations et inéquations" },
  derivee: { libelle: "Dérivée de ln et de ln(u)", partie: "Cours", titre: "4. Dérivée et variations" },
  limites: { libelle: "Limites avec ln", partie: "Cours", titre: "5. Limites" },
  etude: { libelle: "Étudier une fonction avec ln", partie: "Fiches méthodes", titre: "Étudier une fonction avec" },
};
const X = ["x"];
const lin = (a, b) => texSomme([[a, "x"], [b, ""]]);

const automatismes = [
  () => {
    const k = entierNonNul(-9, 9), a = entier(2, 30);
    const [t, r, c] = choix([
      [`\\ln(e^{${k}})`, valeur(k), `$\\ln(e^x) = x$ pour tout réel $x$ : $\\ln(e^{${k}}) = ${k}$.`],
      [`e^{\\ln ${a}}`, valeur(a), `$e^{\\ln x} = x$ pour $x > 0$ : $e^{\\ln ${a}} = ${a}$.`],
      [`\\ln\\left(\\dfrac{1}{e^{${Math.abs(k)}}}\\right)`, valeur(-Math.abs(k)), `$\\ln\\left(\\dfrac{1}{e^{${Math.abs(k)}}}\\right) = -\\ln(e^{${Math.abs(k)}}) = ${-Math.abs(k)}$.`],
      ["\\ln\\sqrt{e}", fraction(1, 2), "$\\ln\\sqrt{e} = \\ln(e^{1/2}) = \\dfrac{1}{2}$."],
      ["\\ln 1", valeur(0), "$\\ln 1 = 0$ car $e^0 = 1$."],
      [`\\ln(e^{${k}}) + \\ln e`, valeur(k + 1), `$${k} + 1 = ${k + 1}$.`],
    ]);
    return { texte: `Calculer $${t}$.`, reponse: r, competence: "definition", correction: c };
  },
  () => {
    const a = entier(2, 9), b = entier(2, 9);
    return {
      texte: `Écrire $\\ln ${a} + \\ln ${b}$ sous la forme $\\ln c$. Que vaut $c$ ?`,
      reponse: valeur(a * b), competence: "proprietes",
      correction: `$\\ln a + \\ln b = \\ln(ab)$ : $c = ${a} \\times ${b} = ${a * b}$.`,
    };
  },
  () => {
    const b = choix([2, 3, 5]), n = entier(2, b === 2 ? 7 : 4), s = choix([1, -1]);
    const v = b ** n;
    return {
      texte: `On écrit $\\ln ${s > 0 ? v : `\\dfrac{1}{${v}}`} = k\\ln ${b}$. Que vaut $k$ ?`,
      reponse: valeur(s * n), competence: "proprietes",
      correction: `$${v} = ${b}^{${n}}$ donc $\\ln ${s > 0 ? v : `\\dfrac{1}{${v}}`} = ${s > 0 ? "" : "-"}${n}\\ln ${b}$ : $k = ${s * n}$.`,
    };
  },
  () => {
    const a = entier(2, 9), b = entier(2, 9), n = entier(2, 3);
    return {
      texte: `Simplifier $\\ln(${a * b}) - \\ln(${a})$ en écrivant $\\ln c$. Que vaut $c$ ?`,
      reponse: valeur(b), competence: "proprietes",
      correction: `$\\ln a - \\ln b = \\ln\\dfrac{a}{b}$ : $c = \\dfrac{${a * b}}{${a}} = ${b}$.`,
    };
  },
  () => {
    const k = entierNonNul(-5, 5);
    return {
      texte: `Résoudre $\\ln x = ${k}$.`,
      reponse: expr(`e^(${k})`, `e^{${k}}`), competence: "equations",
      correction: `$\\ln x = ${k} \\iff x = e^{${k}}$.`,
    };
  },
  () => {
    const a = entier(2, 20);
    return {
      texte: `Résoudre $e^x = ${a}$.`,
      reponse: expr(`ln(${a})`, `\\ln ${a}`), competence: "equations",
      correction: `$e^x = ${a} \\iff x = \\ln ${a}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-6, 6);
    return {
      texte: `Résoudre $\\ln(${lin(a, b)}) = 0$.`,
      reponse: fraction(1 - b, a), competence: "equations",
      correction: `$\\ln X = 0 \\iff X = 1$ : $${lin(a, b)} = 1 \\iff x = ${texFrac(1 - b, a)}$ (et on a bien $${lin(a, b)} = 1 > 0$).`,
    };
  },
  () => {
    const a = choix([2, 3, 1.5, 1.1, 1.05]), N = choix([100, 1000, 50, 500, 10000]);
    const n = Math.floor(Math.log(N) / Math.log(a)) + 1;
    return {
      texte: `Plus petit entier $n$ tel que $${nb(a)}^n > ${N}$ ?`,
      reponse: valeur(n), competence: "seuils",
      correction: `$${nb(a)}^n > ${N} \\iff n\\ln ${nb(a)} > \\ln ${N} \\iff n > \\dfrac{\\ln ${N}}{\\ln ${nb(a)}} \\approx ${nb(Math.round((Math.log(N) / Math.log(a)) * 100) / 100)}$ (car $\\ln ${nb(a)} > 0$). Donc $n = ${n}$.`,
    };
  },
  () => {
    const q = choix([0.5, 0.9, 0.8, 0.95, 0.7]), e = choix([0.01, 0.001, 0.1]);
    const n = Math.floor(Math.log(e) / Math.log(q)) + 1;
    return {
      texte: `Plus petit entier $n$ tel que $${nb(q)}^n < ${nb(e)}$ ?`,
      reponse: valeur(n), competence: "seuils",
      correction: `$n\\ln ${nb(q)} < \\ln ${nb(e)} \\iff n > \\dfrac{\\ln ${nb(e)}}{\\ln ${nb(q)}} \\approx ${nb(Math.round((Math.log(e) / Math.log(q)) * 100) / 100)}$ (on divise par $\\ln ${nb(q)} < 0$, l'inégalité change de sens). Donc $n = ${n}$.`,
    };
  },
  () => {
    const a = entier(1, 6), b = entier(-5, 6), k = entier(1, 5);
    const [f, d, dt, c] = choix([
      [`\\ln(${lin(a, b)})`, `(${a})/(${a}*x+(${b}))`, `\\dfrac{${a}}{${lin(a, b)}}`, `$(\\ln u)' = \\dfrac{u'}{u}$ avec $u' = ${a}$.`],
      ["x\\ln x", "ln(x)+1", "\\ln x + 1", "Produit : $1 \\times \\ln x + x \\times \\dfrac{1}{x} = \\ln x + 1$."],
      [`\\ln(x^2 + ${k})`, `2x/(x^2+${k})`, `\\dfrac{2x}{x^2 + ${k}}`, `$u = x^2 + ${k}$, $u' = 2x$.`],
      ["(\\ln x)^2", "2*ln(x)/x", "\\dfrac{2\\ln x}{x}", "$(u^2)' = 2u'u$ avec $u = \\ln x$, $u' = \\dfrac{1}{x}$."],
      [`${k}\\ln x - x`, `${k}/x-1`, `\\dfrac{${k}}{x} - 1`, "$(\\ln x)' = \\dfrac{1}{x}$."],
    ]);
    return { texte: `Dériver $f(x) = ${f}$ (sur l'intervalle où elle est définie).`, reponse: expr(d, dt, X), competence: "derivee", correction: c };
  },
  () => {
    const n = entier(1, 3), k = entier(1, 5);
    const [t, L, c] = choix([
      ["\\lim\\limits_{x \\to 0^+} \\ln x", -Infinity, "Limite de référence."],
      ["\\lim\\limits_{x \\to +\\infty} \\ln x", Infinity, "Limite de référence."],
      [`\\lim\\limits_{x \\to +\\infty} \\dfrac{\\ln x}{x^${n}}`, 0, "Croissances comparées."],
      [`\\lim\\limits_{x \\to 0^+} x^${n}\\ln x`, 0, "Croissances comparées."],
      [`\\lim\\limits_{x \\to +\\infty} \\ln\\left(1 + \\dfrac{${k}}{x}\\right)`, 0, `$1 + \\dfrac{${k}}{x} \\to 1$ et $\\ln$ est continue en $1$ : la limite est $\\ln 1 = 0$.`],
      [`\\lim\\limits_{x \\to 0} \\dfrac{\\ln(1 + x)}{x}`, 1, "C'est le nombre dérivé de $\\ln$ en $1$ : $\\dfrac{1}{1} = 1$."],
      [`\\lim\\limits_{x \\to 0^+} \\dfrac{\\ln x}{x}`, -Infinity, "$\\ln x \\to -\\infty$ et $\\dfrac{1}{x} \\to +\\infty$ : produit $-\\infty$."],
    ]);
    return { texte: `Donner $${t}$.`, reponse: limite(L), competence: "limites", correction: c };
  },
  () => {
    const a = entier(1, 5), b = entier(-9, 9);
    return {
      texte: `$f(x) = \\ln(${lin(a, -b)})$ est définie pour $x > \\dots$ ?`,
      reponse: fraction(b, a), competence: "definition",
      correction: `$\\ln$ est définie sur $]0\\,;+\\infty[$ : il faut $${lin(a, -b)} > 0$, soit $x > ${texFrac(b, a)}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const b = choix([2, 3]), m = entier(2, 4), n = entier(2, 4);
    const items = melanger([
      { t: `\\ln ${b ** m} + \\ln ${b ** n}`, k: m + n, c: `$${m}\\ln ${b} + ${n}\\ln ${b} = ${m + n}\\ln ${b}$.` },
      { t: `\\ln ${b ** (m + n)} - \\ln ${b ** n}`, k: m, c: `$\\ln\\dfrac{${b ** (m + n)}}{${b ** n}} = \\ln ${b ** m} = ${m}\\ln ${b}$.` },
      { t: `\\ln \\dfrac{1}{${b ** m}}`, k: -m, c: `$-\\ln ${b ** m} = -${m}\\ln ${b}$.` },
      { t: `\\ln\\sqrt{${b ** (2 * n)}}`, k: n, c: `$\\sqrt{${b ** (2 * n)}} = ${b ** n}$, donc $${n}\\ln ${b}$.` },
    ]).slice(0, 3);
    return {
      titre: "Simplifier des logarithmes",
      enonce: `Écrire chaque nombre sous la forme $k\\ln ${b}$ et donner $k$.`,
      questions: items.map((x) => ({ texte: `$${x.t}$`, reponse: valeur(x.k), competence: "proprietes", correction: x.c })),
    };
  } },
  { niveau: 2, creer() {
    const k = entier(0, 6), a = entier(2, 5);
    return {
      titre: "Équations avec logarithme",
      enonce: `On veut résoudre (E) : $\\ln(2x - 1) = \\ln(x + ${k})$ et (F) : $\\ln x + \\ln ${a} = 0$.`,
      questions: [
        { texte: "(E) n'a de sens que pour $x > \\dots$", reponse: fraction(1, 2), competence: "equations", correction: `Il faut $2x - 1 > 0$ et $x + ${k} > 0$, soit $x > \\dfrac{1}{2}$.` },
        { texte: "Solution de (E) :", reponse: valeur(k + 1), competence: "equations", correction: `$\\ln$ est strictement croissante : $2x - 1 = x + ${k} \\iff x = ${k + 1}$, qui est bien $> \\dfrac{1}{2}$.` },
        { texte: "Solution de (F) :", reponse: fraction(1, a), competence: "equations", correction: `$\\ln(${a}x) = 0 \\iff ${a}x = 1 \\iff x = \\dfrac{1}{${a}}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const C = entier(1, 9) * 1000, t = choix([2, 3, 4, 5]), m = choix([2, 3]);
    const q = 1 + t / 100, n = Math.floor(Math.log(m) / Math.log(q)) + 1;
    return {
      titre: "Placement et seuil",
      enonce: `Un capital de $${C}$ € est placé à $${t}\\,\\%$ par an (intérêts composés). On note $C_n$ le capital au bout de $n$ années.`,
      questions: [
        { texte: "$C_n = \\dots$ (en fonction de $n$)", reponse: expr(`${C}*${q}^n`, `${C} \\times ${nb(q)}^n`, ["n"]), competence: "seuils", correction: `On multiplie par $${nb(q)}$ chaque année : $C_n = ${C} \\times ${nb(q)}^n$.` },
        { texte: `L'inéquation $C_n > ${m * C}$ équivaut à $n > \\dots$ (valeur exacte)`, reponse: expr(`ln(${m})/ln(${q})`, `\\dfrac{\\ln ${m}}{\\ln ${nb(q)}}`), competence: "seuils", correction: `$${nb(q)}^n > ${m} \\iff n\\ln ${nb(q)} > \\ln ${m} \\iff n > \\dfrac{\\ln ${m}}{\\ln ${nb(q)}}$ car $\\ln ${nb(q)} > 0$.` },
        { texte: `Au bout de combien d'années le capital aura-t-il été multiplié par $${m}$ ?`, reponse: valeur(n), competence: "seuils", correction: `$\\dfrac{\\ln ${m}}{\\ln ${nb(q)}} \\approx ${nb(Math.round((Math.log(m) / Math.log(q)) * 100) / 100)}$, donc $n = ${n}$ ans.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = choix([1, 2, 3, 4, 0.5]);
    return {
      titre: "Étude de ax − ln x",
      enonce: `Soit $f(x) = ${a === 1 ? "" : nb(a)}x - \\ln x$ sur $]0\\,;+\\infty[$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`${a}-1/x`, `${nb(a)} - \\dfrac{1}{x}`, X), competence: "derivee", correction: `$f'(x) = ${nb(a)} - \\dfrac{1}{x} = \\dfrac{${a === 1 ? "" : nb(a)}x - 1}{x}$.` },
        { texte: "$f$ atteint son minimum en $x = \\dots$", reponse: fraction(...(a === 0.5 ? [2, 1] : [1, a])), competence: "etude", correction: `$f'(x)$ est du signe de $${a === 1 ? "" : nb(a)}x - 1$ : négatif puis positif, nul en $x = ${texFrac(...(a === 0.5 ? [2, 1] : [1, a]))}$.` },
        { texte: "Valeur exacte de ce minimum :", reponse: expr(`1+ln(${a})`, a === 1 ? "1" : `1 + \\ln ${nb(a)}`), competence: "proprietes", correction: `$f\\left(${texFrac(...(a === 0.5 ? [2, 1] : [1, a]))}\\right) = 1 - \\ln ${texFrac(...(a === 0.5 ? [2, 1] : [1, a]))} = 1 + \\ln ${nb(a)}$.` },
        { texte: "Limite de $f$ en $0^+$ :", reponse: PLUS_INF, competence: "limites", correction: "$-\\ln x \\to +\\infty$ et $" + nb(a) + "x \\to 0$." },
        { texte: "Limite de $f$ en $+\\infty$ :", reponse: PLUS_INF, competence: "limites", correction: `$f(x) = x\\left(${nb(a)} - \\dfrac{\\ln x}{x}\\right)$ et $\\dfrac{\\ln x}{x} \\to 0$ : $+\\infty$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entier(-2, 2);
    const num = a === 0 ? "\\ln x" : a < 0 ? `\\ln x - ${-a}` : `${a} + \\ln x`;
    const f = `\\dfrac{${num}}{x}`;
    return {
      titre: "Étude de (a + ln x)/x",
      enonce: `Soit $f(x) = ${f}$ sur $]0\\,;+\\infty[$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`(${1 - a}-ln(x))/x^2`, `\\dfrac{${texSomme([[1 - a, ""]])} - \\ln x}{x^2}`.replace("{0 - \\ln x}", "{-\\ln x}"), X), competence: "derivee", correction: `Quotient : $f'(x) = \\dfrac{\\frac{1}{x} \\times x - (${num}) \\times 1}{x^2} = \\dfrac{${1 - a} - \\ln x}{x^2}$.` },
        { texte: "$f$ atteint son maximum en $x = \\dots$", reponse: expr(`e^(${1 - a})`, 1 - a === 1 ? "e" : `e^{${1 - a}}`), competence: "etude", correction: `$f'(x) > 0 \\iff \\ln x < ${1 - a} \\iff x < e^{${1 - a}}$ : $f$ croît puis décroît, maximum en $e^{${1 - a}}$.` },
        { texte: "Valeur de ce maximum :", reponse: expr(`e^(${a - 1})`, `e^{${a - 1}}`), competence: "etude", correction: `$f(e^{${1 - a}}) = \\dfrac{${a} + ${1 - a}}{e^{${1 - a}}} = e^{${a - 1}}$.` },
        { texte: "Limite de $f$ en $0^+$ :", reponse: MOINS_INF, competence: "limites", correction: `$${num} \\to -\\infty$ et $\\dfrac{1}{x} \\to +\\infty$ : produit $-\\infty$.` },
        { texte: "Limite de $f$ en $+\\infty$ :", reponse: valeur(0), competence: "limites", correction: `$f(x) = \\dfrac{${a}}{x} + \\dfrac{\\ln x}{x}$ : les deux termes tendent vers $0$.`.replace("\\dfrac{0}{x} + ", "") },
      ],
    };
  } },
  { niveau: 5, creer() {
    let p = entier(-2, 3), q = entier(-1, 4);
    if (p >= q) return this.creer();
    const s = p + q, P = p * q;
    return {
      titre: "Inéquation en ln x",
      enonce: `On veut résoudre sur $]0\\,;+\\infty[$ l'inéquation $(\\ln x)^2 ${s === 0 ? "" : (s > 0 ? "- " : "+ ") + (Math.abs(s) === 1 ? "" : Math.abs(s)) + "\\ln x "}${P === 0 ? "" : (P > 0 ? "+ " : "- ") + Math.abs(P) + " "}< 0$. On pose $X = \\ln x$.`,
      questions: [
        { texte: "Plus petite racine du trinôme en $X$ :", reponse: valeur(p), competence: "equations", correction: `$X^2 ${s >= 0 ? "-" : "+"} ${Math.abs(s)}X ${P >= 0 ? "+" : "-"} ${Math.abs(P)} = (X - ${par(p)})(X - ${par(q)})$ : racines $${p}$ et $${q}$.` },
        { texte: "Plus grande racine :", reponse: valeur(q), competence: "equations", correction: `Les racines sont $${p}$ et $${q}$.` },
        { texte: "Les solutions vérifient $x > \\dots$ (borne gauche exacte)", reponse: expr(`e^(${p})`, p === 0 ? "1" : `e^{${p}}`), competence: "equations", correction: `Le trinôme est négatif entre ses racines : $${p} < \\ln x < ${q} \\iff e^{${p}} < x < e^{${q}}$ (exp est strictement croissante).` },
        { texte: "et $x < \\dots$ (borne droite exacte)", reponse: expr(`e^(${q})`, q === 1 ? "e" : q === 0 ? "1" : `e^{${q}}`), competence: "equations", correction: `L'ensemble des solutions est $]e^{${p}}\\,;e^{${q}}[$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
