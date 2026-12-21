// Banque d'exercices interactifs : Première, Fonctions trigonométriques.
import { entier, entierNonNul, choix, melanger, nb, frac, texFrac, expr, valeur, fraction, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  cercle: { libelle: "Cercle trigonométrique, enroulement, point image", partie: "Cours", titre: "2. Enroulement de la droite réelle" },
  radian: { libelle: "Le radian, conversions degrés/radians, longueur d'arc", partie: "Cours", titre: "1. Cercle trigonométrique et radian" },
  valeurs: { libelle: "Cosinus et sinus d'un réel, valeurs remarquables", partie: "Cours", titre: "4. Valeurs remarquables" },
  associes: { libelle: "Angles associés : cos(-x), cos(π - x), cos(π/2 - x)…", partie: "Cours", titre: "5. Angles associés" },
  fonctions: { libelle: "Fonctions cosinus et sinus : parité, périodicité", partie: "Cours", titre: "7. Fonctions cosinus et sinus" },
  principale: { libelle: "Trouver le point image d'un réel, sa mesure principale", partie: "Fiches méthodes", titre: "Placer l'image d'un réel sur le cercle" },
  pythagore: { libelle: "Calculer sin x connaissant cos x (et inversement)", partie: "Cours", titre: "3. Cosinus et sinus d'un réel" },
  equations: { libelle: "Résoudre cos x = cos a, sin x = sin a sur un intervalle", partie: "Fiches méthodes", titre: "Résoudre" },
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
const angle = (k, d) => expr(txtAngle(k, d), texAngle(k, d));
// Représentant de k·π/d dans [0 ; 2π[ (en multiples de π) : [p, q]
function dans02(k, d) {
  const f = frac(k, d);
  return [(((f.p % (2 * f.q)) + 2 * f.q) % (2 * f.q)), f.q];
}
// Mesure principale (dans ]-π ; π]) : [p, q]
function mesPrincipale(k, d) {
  const [p, q] = dans02(k, d);
  return [p > q ? p - 2 * q : p, q];
}
// Valeur exacte d'un cosinus/sinus remarquable, à partir de sa valeur numérique.
const EXACTS = [[0, "0"], [0.5, "\\dfrac{1}{2}"], [Math.SQRT2 / 2, "\\dfrac{\\sqrt{2}}{2}"], [Math.sqrt(3) / 2, "\\dfrac{\\sqrt{3}}{2}"], [1, "1"]];
function texExact(v) {
  for (const [x, t] of EXACTS) {
    if (Math.abs(v - x) < 1e-9) return t;
    if (Math.abs(v + x) < 1e-9) return "-" + t;
  }
  return nb(v);
}
const arr = (v) => Math.round(v * 1e12) / 1e12;
const exact = (f, k, d) => { const v = Math[f]((k * Math.PI) / d); return expr(`(${arr(v)})`, texExact(v)); };
const ANGLES = [[0, 1], [1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [1, 1], [7, 6], [5, 4], [4, 3], [3, 2], [5, 3], [7, 4], [11, 6]];
// Coefficient devant une fonction : cos x, -cos x, 3cos x
const texCoef = (c, f) => (c === 1 ? f : c === -1 ? `-${f}` : `${c}${f}`);

// Solutions dans [0 ; 2π[ de cos x = cos(kπ/d) ou sin x = sin(kπ/d), triées (multiples de π : [p, q]).
function solutions(f, k, d) {
  const [p, q] = dans02(k, d);
  const autre = f === "cos" ? dans02(-p, q) : dans02(q - p, q);
  const l = [[p, q], autre].sort((a, b) => a[0] / a[1] - b[0] / b[1]);
  return l[0][0] * l[1][1] === l[1][0] * l[0][1] ? [l[0]] : l;
}
// Valeurs remarquables non triviales : [f, tex de la valeur, k, d] avec f(kπ/d) = valeur.
const REMARQUABLES = [
  ["cos", "\\dfrac{1}{2}", 1, 3], ["cos", "-\\dfrac{1}{2}", 2, 3], ["cos", "\\dfrac{\\sqrt{2}}{2}", 1, 4], ["cos", "-\\dfrac{\\sqrt{2}}{2}", 3, 4],
  ["cos", "\\dfrac{\\sqrt{3}}{2}", 1, 6], ["cos", "-\\dfrac{\\sqrt{3}}{2}", 5, 6],
  ["sin", "\\dfrac{1}{2}", 1, 6], ["sin", "-\\dfrac{1}{2}", -1, 6], ["sin", "\\dfrac{\\sqrt{2}}{2}", 1, 4], ["sin", "-\\dfrac{\\sqrt{2}}{2}", -1, 4],
  ["sin", "\\dfrac{\\sqrt{3}}{2}", 1, 3], ["sin", "-\\dfrac{\\sqrt{3}}{2}", -1, 3],
];
const DEGRES = [15, 18, 20, 30, 36, 45, 60, 72, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];
const deg = (d) => `${d}^\\circ`;

const automatismes = [
  () => {
    const d = choix(DEGRES);
    return {
      texte: `Convertir $${deg(d)}$ en radians.`,
      reponse: angle(d, 180), competence: "radian",
      correction: `$180^\\circ$ correspondent à $\\pi$ radians : $${deg(d)} = ${d} \\times \\dfrac{\\pi}{180} = ${texAngle(d, 180)}$ rad.`,
    };
  },
  () => {
    const d = choix([2, 3, 4, 5, 6, 9, 10, 12, 18]), k = entier(1, 2 * d - 1);
    return {
      texte: `Convertir $${texAngle(k, d)}$ radians en degrés.`,
      reponse: valeur((180 * k) / d), competence: "radian",
      correction: `$\\pi$ rad $= 180^\\circ$ : $${texAngle(k, d)} = ${texFrac(k, d)} \\times 180^\\circ = ${deg((180 * k) / d)}$.`,
    };
  },
  () => {
    const [k, d] = choix(ANGLES), s = choix([1, -1]), f = choix(["cos", "sin"]);
    const r = exact(f, s * k, d);
    return {
      texte: `Valeur exacte de $\\${f}\\left(${texAngle(s * k, d)}\\right)$ ?`,
      reponse: r, competence: "valeurs",
      correction: `On place le point image de $${texAngle(s * k, d)}$ sur le cercle trigonométrique ; ${f === "cos" ? "son abscisse" : "son ordonnée"} vaut $${r.tex}$.`,
    };
  },
  () => {
    const [t, bonne, c] = choix([
      ["\\cos(-x)", "\\cos x", "Les points images de $x$ et $-x$ sont symétriques par rapport à l'axe des abscisses."],
      ["\\sin(-x)", "-\\sin x", "Les points images de $x$ et $-x$ sont symétriques par rapport à l'axe des abscisses."],
      ["\\cos(\\pi - x)", "-\\cos x", "Les points images de $x$ et $\\pi - x$ sont symétriques par rapport à l'axe des ordonnées."],
      ["\\sin(\\pi - x)", "\\sin x", "Les points images de $x$ et $\\pi - x$ sont symétriques par rapport à l'axe des ordonnées."],
      ["\\cos(\\pi + x)", "-\\cos x", "Les points images de $x$ et $\\pi + x$ sont symétriques par rapport à l'origine."],
      ["\\sin(\\pi + x)", "-\\sin x", "Les points images de $x$ et $\\pi + x$ sont symétriques par rapport à l'origine."],
      ["\\cos\\left(\\dfrac{\\pi}{2} - x\\right)", "\\sin x", "Les points images de $x$ et $\\dfrac{\\pi}{2} - x$ sont symétriques par rapport à la droite d'équation $y = x$."],
      ["\\sin\\left(\\dfrac{\\pi}{2} - x\\right)", "\\cos x", "Les points images de $x$ et $\\dfrac{\\pi}{2} - x$ sont symétriques par rapport à la droite d'équation $y = x$."],
      ["\\cos\\left(\\dfrac{\\pi}{2} + x\\right)", "-\\sin x", "On tourne d'un quart de tour : $\\cos\\left(\\dfrac{\\pi}{2} + x\\right) = -\\sin x$."],
      ["\\sin\\left(\\dfrac{\\pi}{2} + x\\right)", "\\cos x", "On tourne d'un quart de tour : $\\sin\\left(\\dfrac{\\pi}{2} + x\\right) = \\cos x$."],
      ["\\cos(x + 2\\pi)", "\\cos x", "La fonction cosinus est $2\\pi$-périodique."],
    ]);
    const opts = ["\\cos x", "-\\cos x", "\\sin x", "-\\sin x"].filter((o) => o !== bonne);
    return { texte: `Pour tout réel $x$, $${t} = \\dots$`, reponse: qcmMelange(`$${bonne}$`, ...opts.map((o) => `$${o}$`)), competence: "associes", correction: c };
  },
  () => {
    const q = choix([3, 4, 5, 7]), p = entierNonNul(-(q - 1), q - 1);
    const f = choix(["cos", "sin"]);
    const [t, s, c] = choix(f === "cos"
      ? [["\\cos(-a)", 1, "Le cosinus est pair"], ["\\cos(\\pi - a)", -1, "$\\cos(\\pi - a) = -\\cos a$"], ["\\cos(\\pi + a)", -1, "$\\cos(\\pi + a) = -\\cos a$"],
         ["\\sin\\left(\\dfrac{\\pi}{2} - a\\right)", 1, "$\\sin\\left(\\dfrac{\\pi}{2} - a\\right) = \\cos a$"], ["\\sin\\left(\\dfrac{\\pi}{2} + a\\right)", 1, "$\\sin\\left(\\dfrac{\\pi}{2} + a\\right) = \\cos a$"],
         ["\\cos(a + 2\\pi)", 1, "Le cosinus est $2\\pi$-périodique"]]
      : [["\\sin(-a)", -1, "Le sinus est impair"], ["\\sin(\\pi - a)", 1, "$\\sin(\\pi - a) = \\sin a$"], ["\\sin(\\pi + a)", -1, "$\\sin(\\pi + a) = -\\sin a$"],
         ["\\cos\\left(\\dfrac{\\pi}{2} - a\\right)", 1, "$\\cos\\left(\\dfrac{\\pi}{2} - a\\right) = \\sin a$"], ["\\cos\\left(\\dfrac{\\pi}{2} + a\\right)", -1, "$\\cos\\left(\\dfrac{\\pi}{2} + a\\right) = -\\sin a$"],
         ["\\sin(a - 2\\pi)", 1, "Le sinus est $2\\pi$-périodique"]]);
    return {
      texte: `On sait que $\\${f} a = ${texFrac(p, q)}$. Calculer $${t}$.`,
      reponse: fraction(s * p, q), competence: "associes",
      correction: `${c} : $${t} = ${texFrac(s * p, q)}$.`,
    };
  },
  () => {
    const d = choix([3, 4, 6]);
    let k;
    do k = entierNonNul(-8 * d, 8 * d); while (frac(k, d).q === 1 || Math.abs(k) <= d);
    const [m, q] = mesPrincipale(k, d), n = Math.round((k / d - m / q) / 2);
    return {
      texte: `Mesure principale (dans $]-\\pi\\,;\\pi]$) de l'angle $${texAngle(k, d)}$ ?`,
      reponse: angle(m, q), competence: "principale",
      correction: `$${texAngle(k, d)} = ${texAngle(m, q)} ${n > 0 ? "+" : "-"} ${Math.abs(n) === 1 ? "" : Math.abs(n) + " \\times "}2\\pi$ et $${texAngle(m, q)} \\in ]-\\pi\\,;\\pi]$.`,
    };
  },
  () => {
    const R = entier(2, 9);
    if (choix([true, false])) {
      const d = choix([2, 3, 4, 6]), k = entier(1, 2 * d - 1);
      return {
        texte: `Sur un cercle de rayon $${R}$ cm, quelle est la longueur (en cm) de l'arc intercepté par un angle au centre de $${texAngle(k, d)}$ radian${k / d > 1 ? "s" : ""} ?`,
        reponse: angle(R * k, d), competence: "radian",
        correction: `Longueur d'arc $= R \\times \\theta = ${R} \\times ${texAngle(k, d)} = ${texAngle(R * k, d)}$ cm.`,
      };
    }
    const L = entier(1, 4 * R);
    return {
      texte: `Sur un cercle de rayon $${R}$ cm, un arc mesure $${L}$ cm. Mesure en radians de l'angle au centre qui l'intercepte ?`,
      reponse: fraction(L, R), competence: "radian",
      correction: `$\\theta = \\dfrac{\\text{longueur}}{R} = \\dfrac{${L}}{${R}}${frac(L, R).q !== R ? ` = ${texFrac(L, R)}` : ""}$ rad.`,
    };
  },
  () => {
    const [f, bonne, c] = choix([
      ["x^2\\cos x", "paire", "$(-x)^2\\cos(-x) = x^2\\cos x$."],
      ["x\\sin x", "paire", "$(-x)\\sin(-x) = (-x)(-\\sin x) = x\\sin x$."],
      ["x\\cos x", "impaire", "$(-x)\\cos(-x) = -x\\cos x$."],
      ["\\sin x + x^3", "impaire", "$\\sin(-x) + (-x)^3 = -\\sin x - x^3$ : somme de deux fonctions impaires."],
      ["\\cos x - x^2", "paire", "Différence de deux fonctions paires."],
      ["\\sin x \\cos x", "impaire", "$\\sin(-x)\\cos(-x) = -\\sin x \\cos x$."],
      ["\\cos x + x", "ni paire ni impaire", "$f(-x) = \\cos x - x$, qui n'est égal ni à $f(x)$ ni à $-f(x)$ pour tout $x$ (essayer $x = \\pi$)."],
      ["(\\sin x)^2", "paire", "$(\\sin(-x))^2 = (-\\sin x)^2 = (\\sin x)^2$."],
      ["\\sin x + \\cos x", "ni paire ni impaire", "$f(-x) = -\\sin x + \\cos x$ ; par exemple $f\\left(\\dfrac{\\pi}{2}\\right) = 1$ et $f\\left(-\\dfrac{\\pi}{2}\\right) = -1$, mais $f(0) = 1 \\neq -f(0)$."],
    ]);
    const o = ["paire", "impaire", "ni paire ni impaire"];
    return { texte: `La fonction $x \\mapsto ${f}$, définie sur $\\mathbb{R}$, est :`, reponse: qcm(o, o.indexOf(bonne)), competence: "fonctions", correction: c };
  },
  () => {
    const [t, v, c] = choix([
      ["pour tout réel $x$, $\\cos(x + 2\\pi) = \\cos x$", true, "La fonction cosinus est $2\\pi$-périodique."],
      ["pour tout réel $x$, $\\sin(x + \\pi) = \\sin x$", false, "$\\sin(x + \\pi) = -\\sin x$ ; par exemple $\\sin\\left(\\dfrac{3\\pi}{2}\\right) = -1 \\neq \\sin\\left(\\dfrac{\\pi}{2}\\right)$."],
      ["pour tout réel $x$, $\\cos(x + \\pi) = -\\cos x$", true, "Les points images de $x$ et $x + \\pi$ sont symétriques par rapport à l'origine."],
      ["la fonction sinus est paire", false, "Elle est impaire : $\\sin(-x) = -\\sin x$."],
      ["la fonction cosinus est paire", true, "$\\cos(-x) = \\cos x$ pour tout réel $x$."],
      ["pour tout réel $x$, $-1 \\leq \\sin x \\leq 1$", true, "Le sinus est l'ordonnée d'un point du cercle de rayon $1$."],
      ["pour tout réel $x$, $\\cos^2 x + \\sin^2 x = 1$", true, "Le point image est sur le cercle de centre $O$ et de rayon $1$."],
      ["il existe un réel $x$ tel que $\\cos x = 1{,}2$", false, "Un cosinus est toujours compris entre $-1$ et $1$."],
      ["pour tout réel $x$, $\\cos\\left(\\dfrac{\\pi}{2} + x\\right) = \\sin x$", false, "$\\cos\\left(\\dfrac{\\pi}{2} + x\\right) = -\\sin x$."],
      ["pour tout réel $x$, $\\cos(2x) = 2\\cos x$", false, "Pour $x = 0$ : $\\cos 0 = 1$ mais $2\\cos 0 = 2$."],
      ["la courbe de la fonction sinus est symétrique par rapport à l'origine", true, "La fonction sinus est impaire."],
      ["les réels $\\dfrac{\\pi}{3}$ et $\\dfrac{7\\pi}{3}$ ont le même point image sur le cercle trigonométrique", true, "$\\dfrac{7\\pi}{3} = \\dfrac{\\pi}{3} + 2\\pi$."],
    ]);
    return { texte: `Vrai ou faux : ${t}.`, reponse: vraiFaux(v), competence: /point image/.test(t) ? "cercle" : "fonctions", correction: c };
  },
  () => {
    const [a, b, c] = choix([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [7, 24, 25]]);
    const f = choix(["cos", "sin"]), g = f === "cos" ? "sin" : "cos";
    const [inter, sg] = choix(f === "cos"
      ? [["[0\\,;\\pi]", 1], ["[-\\pi\\,;0]", -1], ["[\\pi\\,;2\\pi]", -1]]
      : [["\\left[-\\dfrac{\\pi}{2}\\,;\\dfrac{\\pi}{2}\\right]", 1], ["\\left[\\dfrac{\\pi}{2}\\,;\\pi\\right]", -1], ["\\left[\\dfrac{\\pi}{2}\\,;\\dfrac{3\\pi}{2}\\right]", -1]]);
    const s0 = choix([1, -1]);
    return {
      texte: `On sait que $\\${f} x = ${texFrac(s0 * a, c)}$ et $x \\in ${inter}$. Calculer $\\${g} x$.`,
      reponse: fraction(sg * b, c), competence: "pythagore",
      correction: `$\\cos^2 x + \\sin^2 x = 1$ donc $\\${g}^2 x = 1 - \\dfrac{${a * a}}{${c * c}} = \\dfrac{${b * b}}{${c * c}}$. Sur $${inter}$, $\\${g} x$ est ${sg > 0 ? "positif" : "négatif"} : $\\${g} x = ${texFrac(sg * b, c)}$.`,
    };
  },
  () => {
    const d = choix([5, 7, 9, 11]);
    let k;
    do k = entier(1, 2 * d - 1); while (k === d);
    const f = choix(["cos", "sin"]), x = k / d;
    const pos = f === "sin" ? x < 1 : x < 0.5 || x > 1.5;
    return {
      texte: `Signe de $\\${f}\\left(${texAngle(k, d)}\\right)$ :`,
      reponse: qcm(["positif", "négatif"], pos ? 0 : 1), competence: "cercle",
      correction: `$${texAngle(k, d)}$ est compris entre $${["0", "\\dfrac{\\pi}{2}", "\\pi", "\\dfrac{3\\pi}{2}"][Math.floor(2 * x)]}$ et $${["\\dfrac{\\pi}{2}", "\\pi", "\\dfrac{3\\pi}{2}", "2\\pi"][Math.floor(2 * x)]}$ : son point image a ${f === "cos" ? "une abscisse" : "une ordonnée"} ${pos ? "positive" : "négative"}.`,
    };
  },
  () => {
    const f = choix(["cos", "sin"]);
    const [a, n, c] = choix([
      ["1", 1, `Seul le point $(${f === "cos" ? "1\\,;0" : "0\\,;1"})$ convient.`],
      ["-1", 1, `Seul le point $(${f === "cos" ? "-1\\,;0" : "0\\,;-1"})$ convient.`],
      ["\\dfrac{1}{2}", 2, `Deux points du cercle ont ${f === "cos" ? "pour abscisse" : "pour ordonnée"} $\\dfrac{1}{2}$.`],
      ["-0{,}7", 2, `$-1 < -0{,}7 < 1$ : deux points du cercle conviennent.`],
      ["\\dfrac{3}{2}", 0, "Un cosinus ou un sinus est toujours compris entre $-1$ et $1$."],
      ["-2", 0, "Un cosinus ou un sinus est toujours compris entre $-1$ et $1$."],
      ["0{,}3", 2, `$-1 < 0{,}3 < 1$ : deux points du cercle conviennent.`],
    ]);
    return { texte: `Nombre de solutions de $\\${f} x = ${a}$ dans $[0\\,;2\\pi[$ ?`, reponse: qcm(["0", "1", "2", "3"], n), competence: "equations", correction: c };
  },
  () => {
    const d = choix([5, 7, 8, 9, 10, 12]), k = entier(1, Math.ceil(d / 2) - 1);
    if (choix([true, false])) return {
      texte: `On sait que $x = ${texAngle(k, d)}$ est solution de $\\sin x = \\sin\\left(${texAngle(k, d)}\\right)$. Quelle est l'autre solution dans $[0\\,;\\pi]$ ?`,
      reponse: angle(d - k, d), competence: "equations",
      correction: `$\\sin(\\pi - a) = \\sin a$ : l'autre solution est $\\pi - ${texAngle(k, d)} = ${texAngle(d - k, d)}$.`,
    };
    return {
      texte: `Résoudre $\\cos x = \\cos\\left(${texAngle(k, d)}\\right)$ dans $]-\\pi\\,;\\pi]$ : donner la solution négative.`,
      reponse: angle(-k, d), competence: "equations",
      correction: `$\\cos(-a) = \\cos a$ : les solutions sont $${texAngle(k, d)}$ et $${texAngle(-k, d)}$.`,
    };
  },
  () => {
    const d = choix([5, 7, 8, 9, 10, 11]), k = entier(1, d - 1);
    const [t, c] = choix([
      [`\\cos\\left(${texAngle(k, d)}\\right) + \\cos\\left(${texAngle(d - k, d)}\\right)`, `$\\cos(\\pi - a) = -\\cos a$ : les deux premiers termes s'annulent`],
      [`\\sin\\left(${texAngle(k, d)}\\right) + \\sin\\left(${texAngle(d + k, d)}\\right)`, `$\\sin(\\pi + a) = -\\sin a$ : les deux premiers termes s'annulent`],
      [`\\sin\\left(${texAngle(k, d)}\\right) - \\sin\\left(${texAngle(d - k, d)}\\right)`, `$\\sin(\\pi - a) = \\sin a$ : les deux premiers termes s'annulent`],
      [`\\cos\\left(${texAngle(k, d)}\\right) - \\cos\\left(${texAngle(-k, d)}\\right)`, `$\\cos(-a) = \\cos a$ : les deux premiers termes s'annulent`],
    ]);
    const [e, v, vt] = choix([["\\cos 0", 1, "1"], ["\\sin\\dfrac{\\pi}{2}", 1, "1"], ["\\cos \\pi", -1, "-1"], ["\\sin\\dfrac{\\pi}{6}", 0.5, "\\dfrac{1}{2}"], ["\\cos\\dfrac{2\\pi}{3}", -0.5, "-\\dfrac{1}{2}"]]);
    return {
      texte: `Calculer $${t} + ${e}$.`,
      reponse: expr(`(${v})`, vt), competence: "associes",
      correction: `${c}, et $${e} = ${vt}$. Le résultat est $${vt}$.`,
    };
  },
  () => {
    const d = choix([3, 4, 6]);
    let k;
    do k = entier(2 * d + 1, 12 * d); while (frac(k, d).q === 1);
    if (choix([true, false])) k = -k;
    const [p, q] = dans02(k, d);
    return {
      texte: `Quel réel de $[0\\,;2\\pi[$ a le même point image que $${texAngle(k, d)}$ sur le cercle trigonométrique ?`,
      reponse: angle(p, q), competence: "principale",
      correction: `On ${k > 0 ? "retire" : "ajoute"} un multiple de $2\\pi$ : $${texAngle(k, d)} ${k > 0 ? "-" : "+"} ${texAngle(Math.round(Math.abs(k / d - p / q) * q), q)} = ${texAngle(p, q)}$.`,
    };
  },
  () => ({
    texte: "Sur le cercle trigonométrique, le point image du réel $x$ a pour coordonnées :",
    reponse: qcmMelange("$(\\cos x\\,;\\sin x)$", "$(\\sin x\\,;\\cos x)$", "$(\\cos x\\,;-\\sin x)$", "$(x\\,;\\cos x)$"),
    competence: "cercle",
    correction: "Par définition, l'abscisse du point image de $x$ est $\\cos x$ et son ordonnée est $\\sin x$.",
  }),
];

// Questions d'équation : solutions dans [0 ; 2π[ et ]-π ; π].
function questionsEquation(f, k, d, eq) {
  const s = solutions(f, k, d);
  const sp = s.map(([p, q]) => (p > q ? [p - 2 * q, q] : [p, q])).sort((a, b) => a[0] / a[1] - b[0] / b[1]);
  const liste = s.map(([p, q]) => texAngle(p, q)).join("$ et $");
  return [
    { texte: `Plus petite solution de $${eq}$ dans $[0\\,;2\\pi[$ :`, reponse: angle(...s[0]), competence: "equations", correction: `Dans $[0\\,;2\\pi[$, les solutions sont $${liste}$.` },
    { texte: `Plus grande solution de $${eq}$ dans $[0\\,;2\\pi[$ :`, reponse: angle(...s[s.length - 1]), competence: "equations", correction: `Dans $[0\\,;2\\pi[$, les solutions sont $${liste}$.` },
    { texte: `Plus petite solution de $${eq}$ dans $]-\\pi\\,;\\pi]$ :`, reponse: angle(...sp[0]), competence: "equations", correction: `Dans $]-\\pi\\,;\\pi]$, les solutions sont $${sp.map(([p, q]) => texAngle(p, q)).join("$ et $")}$.` },
  ];
}

const exercices = [
  { niveau: 1, creer() {
    const [d1, d2] = melanger(DEGRES.filter((d) => d !== 180 && d !== 360)).slice(0, 2);
    const r = [[5, 6], [3, 4], [7, 4], [2, 5], [4, 9], [11, 12], [7, 6], [5, 3]];
    const [[k1, e1], [k2, e2]] = melanger(r).slice(0, 2);
    return {
      titre: "Conversions degrés-radians",
      enonce: "On rappelle que $180^\\circ$ correspondent à $\\pi$ radians.",
      questions: [
        { texte: `$${deg(d1)} = \\dots$ rad`, reponse: angle(d1, 180), competence: "radian", correction: `$${d1} \\times \\dfrac{\\pi}{180} = ${texAngle(d1, 180)}$.` },
        { texte: `$${deg(d2)} = \\dots$ rad`, reponse: angle(d2, 180), competence: "radian", correction: `$${d2} \\times \\dfrac{\\pi}{180} = ${texAngle(d2, 180)}$.` },
        { texte: `$${texAngle(k1, e1)}$ rad $= \\dots$ degrés`, reponse: valeur((180 * k1) / e1), competence: "radian", correction: `$${texFrac(k1, e1)} \\times 180 = ${(180 * k1) / e1}$.` },
        { texte: `$${texAngle(k2, e2)}$ rad $= \\dots$ degrés`, reponse: valeur((180 * k2) / e2), competence: "radian", correction: `$${texFrac(k2, e2)} \\times 180 = ${(180 * k2) / e2}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const qs = melanger(ANGLES).slice(0, 4).map(([k, d], i) => {
      const f = i % 2 ? "sin" : "cos", r = exact(f, k, d);
      return { texte: `$\\${f}\\left(${texAngle(k, d)}\\right) = \\dots$`, reponse: r, competence: "valeurs", correction: `On lit ${f === "cos" ? "l'abscisse" : "l'ordonnée"} du point image de $${texAngle(k, d)}$ sur le cercle trigonométrique : $${r.tex}$.` };
    });
    return { titre: "Valeurs remarquables", enonce: "Donner les valeurs exactes, à l'aide du cercle trigonométrique.", questions: qs };
  } },
  { niveau: 2, creer() {
    const d = choix([3, 4, 6]);
    let k;
    do k = entier(2 * d + 1, 10 * d); while (frac(k, d).q === 1);
    const [p, q] = dans02(k, d), [m, r] = mesPrincipale(k, d);
    const c = exact("cos", k, d), s = exact("sin", k, d);
    return {
      titre: "Point image d'un réel",
      enonce: `On considère le réel $x = ${texAngle(k, d)}$ et son point image $M$ sur le cercle trigonométrique.`,
      questions: [
        { texte: "Réel de $[0\\,;2\\pi[$ ayant le même point image que $x$ :", reponse: angle(p, q), competence: "principale", correction: `$${texAngle(k, d)} = ${texAngle(p, q)} + ${Math.round((k / d - p / q) / 2) === 1 ? "" : Math.round((k / d - p / q) / 2) + " \\times "}2\\pi$.` },
        { texte: "Mesure principale de $x$ (dans $]-\\pi\\,;\\pi]$) :", reponse: angle(m, r), competence: "principale", correction: m === p ? `$${texAngle(p, q)}$ est déjà dans $]-\\pi\\,;\\pi]$.` : `$${texAngle(p, q)} - 2\\pi = ${texAngle(m, r)} \\in ]-\\pi\\,;\\pi]$.` },
        { texte: "$\\cos x = \\dots$", reponse: c, competence: "valeurs", correction: `$\\cos x = \\cos\\left(${texAngle(m, r)}\\right) = ${c.tex}$.` },
        { texte: "$\\sin x = \\dots$", reponse: s, competence: "valeurs", correction: `$\\sin x = \\sin\\left(${texAngle(m, r)}\\right) = ${s.tex}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const [a, b, c] = choix([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]]);
    const [inter, sg] = choix([["\\left[-\\dfrac{\\pi}{2}\\,;0\\right]", -1], ["\\left[0\\,;\\dfrac{\\pi}{2}\\right]", 1]]);
    return {
      titre: "Utiliser cos² x + sin² x = 1",
      enonce: `On sait que $\\cos x = \\dfrac{${a}}{${c}}$ et $x \\in ${inter}$.`,
      questions: [
        { texte: "Signe de $\\sin x$ :", reponse: qcm(["positif", "négatif"], sg > 0 ? 0 : 1), competence: "cercle", correction: `Sur $${inter}$, le point image est ${sg > 0 ? "au-dessus" : "au-dessous"} de l'axe des abscisses : $\\sin x ${sg > 0 ? "\\geq" : "\\leq"} 0$.` },
        { texte: "$\\sin x = \\dots$", reponse: fraction(sg * b, c), competence: "pythagore", correction: `$\\sin^2 x = 1 - \\dfrac{${a * a}}{${c * c}} = \\dfrac{${b * b}}{${c * c}}$, et avec le signe : $\\sin x = ${texFrac(sg * b, c)}$.` },
        { texte: "$\\cos(\\pi - x) = \\dots$", reponse: fraction(-a, c), competence: "associes", correction: `$\\cos(\\pi - x) = -\\cos x = -\\dfrac{${a}}{${c}}$.` },
        { texte: "$\\sin(\\pi + x) = \\dots$", reponse: fraction(-sg * b, c), competence: "associes", correction: `$\\sin(\\pi + x) = -\\sin x = ${texFrac(-sg * b, c)}$.` },
        { texte: "$\\cos\\left(\\dfrac{\\pi}{2} - x\\right) = \\dots$", reponse: fraction(sg * b, c), competence: "associes", correction: `$\\cos\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin x = ${texFrac(sg * b, c)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    let a, b, c, p, q, r;
    do { a = entierNonNul(-3, 3); b = entierNonNul(-3, 3); c = entierNonNul(-3, 3); } while (-a + b + c === 0);
    do { p = entierNonNul(-3, 3); q = entierNonNul(-3, 3); r = entierNonNul(-3, 3); } while (p - q - r === 0);
    const kA = -a + b + c, kB = p - q - r;
    const terme = (coef, t, premier) => `${premier ? (coef === 1 ? "" : coef === -1 ? "-" : coef) : (coef < 0 ? " - " : " + ") + (Math.abs(coef) === 1 ? "" : Math.abs(coef))}${t}`;
    const A = terme(a, "\\cos(\\pi - x)", true) + terme(b, "\\cos(-x)") + terme(c, "\\sin\\left(\\dfrac{\\pi}{2} - x\\right)");
    const B = terme(p, "\\sin(\\pi - x)", true) + terme(q, "\\sin(-x)") + terme(r, "\\cos\\left(\\dfrac{\\pi}{2} + x\\right)");
    return {
      titre: "Simplifier avec les angles associés",
      enonce: `Pour tout réel $x$, on pose $A(x) = ${A}$ et $B(x) = ${B}$.`,
      questions: [
        { texte: "$A(x) = \\dots$ (forme simplifiée)", reponse: expr(`(${kA})*cos(x)`, texCoef(kA, "\\cos x"), X), competence: "associes", correction: `$\\cos(\\pi - x) = -\\cos x$, $\\cos(-x) = \\cos x$ et $\\sin\\left(\\dfrac{\\pi}{2} - x\\right) = \\cos x$, donc $A(x) = (${-a} ${b < 0 ? "-" : "+"} ${Math.abs(b)} ${c < 0 ? "-" : "+"} ${Math.abs(c)})\\cos x = ${texCoef(kA, "\\cos x")}$.` },
        { texte: "$B(x) = \\dots$ (forme simplifiée)", reponse: expr(`(${kB})*sin(x)`, texCoef(kB, "\\sin x"), X), competence: "associes", correction: `$\\sin(\\pi - x) = \\sin x$, $\\sin(-x) = -\\sin x$ et $\\cos\\left(\\dfrac{\\pi}{2} + x\\right) = -\\sin x$, donc $B(x) = (${p} ${-q < 0 ? "-" : "+"} ${Math.abs(q)} ${-r < 0 ? "-" : "+"} ${Math.abs(r)})\\sin x = ${texCoef(kB, "\\sin x")}$.` },
        { texte: "$A(\\pi) = \\dots$", reponse: valeur(-kA), competence: "valeurs", correction: `$\\cos \\pi = -1$ donc $A(\\pi) = ${-kA}$.` },
        { texte: "$B\\left(\\dfrac{\\pi}{6}\\right) = \\dots$", reponse: fraction(kB, 2), competence: "valeurs", correction: `$\\sin\\dfrac{\\pi}{6} = \\dfrac{1}{2}$ donc $B\\left(\\dfrac{\\pi}{6}\\right) = ${texFrac(kB, 2)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const d = choix([5, 7, 8, 9, 10]), k = entier(1, d - 1);
    if (frac(k, d).q !== d) return this.creer();
    const [f, val, kk, dd] = choix(REMARQUABLES.filter((r) => r[0] === "cos"));
    const s = solutions("cos", kk, dd);
    return {
      titre: "Équations cos x = cos a",
      enonce: `On résout l'équation $(E) : \\cos x = \\cos\\left(${texAngle(k, d)}\\right)$, puis l'équation $(F) : \\${f} x = ${val}$.`,
      questions: [
        { texte: "Plus petite solution de $(E)$ dans $]-\\pi\\,;\\pi]$ :", reponse: angle(-k, d), competence: "equations", correction: `$\\cos x = \\cos a \\iff x = a + 2k\\pi$ ou $x = -a + 2k\\pi$. Dans $]-\\pi\\,;\\pi]$ : $${texAngle(-k, d)}$ et $${texAngle(k, d)}$.` },
        { texte: "Plus grande solution de $(E)$ dans $]-\\pi\\,;\\pi]$ :", reponse: angle(k, d), competence: "equations", correction: `Les solutions dans $]-\\pi\\,;\\pi]$ sont $${texAngle(-k, d)}$ et $${texAngle(k, d)}$.` },
        { texte: "Plus grande solution de $(E)$ dans $[0\\,;2\\pi[$ :", reponse: angle(2 * d - k, d), competence: "equations", correction: `$${texAngle(-k, d)} + 2\\pi = ${texAngle(2 * d - k, d)}$.` },
        { texte: "Plus petite solution de $(F)$ dans $[0\\,;2\\pi[$ :", reponse: angle(...s[0]), competence: "equations", correction: `$${val} = \\cos\\left(${texAngle(kk, dd)}\\right)$ : dans $[0\\,;2\\pi[$, les solutions sont $${s.map(([p, q]) => texAngle(p, q)).join("$ et $")}$.` },
        { texte: "Plus grande solution de $(F)$ dans $[0\\,;2\\pi[$ :", reponse: angle(...s[1]), competence: "equations", correction: `$2\\pi - ${texAngle(kk, dd)} = ${texAngle(...s[1])}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const [f, val, k, d] = choix(REMARQUABLES);
    // équation a·f(x) + b = 0 avec f(x) = val
    const [n, racine] = { "\\dfrac{1}{2}": [1, ""], "\\dfrac{\\sqrt{2}}{2}": [1, "\\sqrt{2}"], "\\dfrac{\\sqrt{3}}{2}": [1, "\\sqrt{3}"] }[val.replace("-", "")];
    const neg = val.startsWith("-");
    const cst = racine ? racine : String(n);
    const eq = `2\\${f} x ${neg ? "+" : "-"} ${cst} = 0`;
    const v = Math[f]((k * Math.PI) / d);
    const qs = questionsEquation(f, k, d, eq);
    return {
      titre: `Équation trigonométrique (${f === "cos" ? "cosinus" : "sinus"})`,
      enonce: `On considère l'équation $${eq}$.`,
      questions: [
        { texte: `L'équation équivaut à $\\${f} x = \\dots$`, reponse: expr(`(${arr(v)})`, val), competence: "equations", correction: `$2\\${f} x = ${neg ? "-" : ""}${cst}$ donc $\\${f} x = ${val}$.` },
        { texte: "Nombre de solutions dans $[0\\,;2\\pi[$ :", reponse: qcm(["0", "1", "2", "3"], 2), competence: "equations", correction: `$-1 < ${val} < 1$ : deux points du cercle trigonométrique ont ${f === "cos" ? "cette abscisse" : "cette ordonnée"}.` },
        ...qs,
      ],
    };
  } },
  { niveau: 4, creer() {
    const f = choix(["cos", "sin"]), a = choix([1, 2, 3, -1, -2]);
    const ft = `${texCoef(a, `\\${f}(2x)`)}`;
    const v6 = a * Math[f](Math.PI / 3);
    return {
      titre: "Parité et périodicité",
      enonce: `Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${ft}$.`,
      questions: [
        { texte: "$f\\left(\\dfrac{\\pi}{6}\\right) = \\dots$", reponse: expr(`(${arr(v6)})`, f === "cos" ? texFrac(a, 2) : (a < 0 ? "-" : "") + (Math.abs(a) === 2 ? "\\sqrt{3}" : `\\dfrac{${Math.abs(a) === 1 ? "" : Math.abs(a)}\\sqrt{3}}{2}`)), competence: "valeurs", correction: `$f\\left(\\dfrac{\\pi}{6}\\right) = ${a === 1 ? "" : a === -1 ? "-" : a + " \\times "}\\${f}\\left(\\dfrac{\\pi}{3}\\right)$ avec $\\${f}\\dfrac{\\pi}{3} = ${f === "cos" ? "\\dfrac{1}{2}" : "\\dfrac{\\sqrt{3}}{2}"}$.` },
        { texte: "Pour tout réel $x$, $f(-x) = \\dots$", reponse: qcm(["$f(x)$", "$-f(x)$"], f === "cos" ? 0 : 1), competence: "fonctions", correction: f === "cos" ? "$\\cos(-2x) = \\cos(2x)$ : $f$ est paire." : "$\\sin(-2x) = -\\sin(2x)$ : $f$ est impaire." },
        { texte: "Dans un repère orthogonal, la courbe de $f$ est symétrique par rapport :", reponse: qcm(["à l'axe des ordonnées", "à l'origine du repère"], f === "cos" ? 0 : 1), competence: "fonctions", correction: f === "cos" ? "$f$ est paire : symétrie par rapport à l'axe des ordonnées." : "$f$ est impaire : symétrie par rapport à l'origine." },
        { texte: "Pour tout réel $x$, $f(x + \\pi) = f(x)$.", reponse: vraiFaux(true), competence: "fonctions", correction: `$\\${f}(2(x + \\pi)) = \\${f}(2x + 2\\pi) = \\${f}(2x)$ : $f$ est $\\pi$-périodique.` },
        { texte: "Pour tout réel $x$, $f\\left(x + \\dfrac{\\pi}{2}\\right) = f(x)$.", reponse: vraiFaux(false), competence: "fonctions", correction: `$\\${f}(2x + \\pi) = -\\${f}(2x)$ : on obtient $-f(x)$, et non $f(x)$ (essayer $x = ${f === "cos" ? "0" : "\\dfrac{\\pi}{4}"}$).` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const f = choix(["cos", "sin"]);
    // [a, b, c, racines (multiples remarquables)] du polynôme aX² + bX + c
    const [a, b, c, r1, r2] = choix([[2, -1, -1, -0.5, 1], [2, 1, -1, -1, 0.5], [2, -3, 1, 0.5, 1], [2, 3, 1, -1, -0.5], [4, 0, -1, -0.5, 0.5], [2, 0, -1, -Math.SQRT2 / 2, Math.SQRT2 / 2], [4, 0, -3, -Math.sqrt(3) / 2, Math.sqrt(3) / 2]]);
    const P = `${a}X^2${b ? (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "X" : ""} ${c < 0 ? "-" : "+"} ${Math.abs(c)}`;
    const E = P.replace(/X/g, `\\${f} x`).replace(`\\${f} x^2`, `\\${f}^2 x`);
    // solutions dans [0 ; 2π[ : on parcourt les multiples de π/12
    const sols = [];
    for (let j = 0; j < 24; j++) {
      const v = Math[f]((j * Math.PI) / 12);
      if (Math.abs(v - r1) < 1e-9 || Math.abs(v - r2) < 1e-9) sols.push(j);
    }
    const n = sols.length, k0 = sols[0], k1 = sols[n - 1];
    const tr = (r) => expr(`(${arr(r)})`, texExact(r));
    const delta = b * b - 4 * a * c;
    return {
      titre: "Équation se ramenant au second degré",
      enonce: `On veut résoudre dans $[0\\,;2\\pi[$ l'équation $${E} = 0$. On pose $X = \\${f} x$.`,
      questions: [
        { texte: `Plus petite racine du polynôme $${P}$ :`, reponse: tr(r1), competence: "equations", correction: `$\\Delta = ${delta}$ ; les racines sont $${texExact(r1)}$ et $${texExact(r2)}$.` },
        { texte: `Plus grande racine du polynôme $${P}$ :`, reponse: tr(r2), competence: "equations", correction: `Les racines sont $${texExact(r1)}$ et $${texExact(r2)}$, toutes deux dans $[-1\\,;1]$.` },
        { texte: "Nombre de solutions de l'équation dans $[0\\,;2\\pi[$ :", reponse: qcm(["2", "3", "4", "5"], n - 2), competence: "equations", correction: `On résout $\\${f} x = ${texExact(r1)}$ et $\\${f} x = ${texExact(r2)}$ dans $[0\\,;2\\pi[$ : solutions $${sols.map((j) => texAngle(j, 12)).join("$, $")}$, soit $${n}$ solutions.` },
        { texte: "Plus petite solution dans $[0\\,;2\\pi[$ :", reponse: angle(k0, 12), competence: "equations", correction: `Les solutions sont $${sols.map((j) => texAngle(j, 12)).join("$, $")}$.` },
        { texte: "Plus grande solution dans $[0\\,;2\\pi[$ :", reponse: angle(k1, 12), competence: "equations", correction: `Les solutions sont $${sols.map((j) => texAngle(j, 12)).join("$, $")}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches };
