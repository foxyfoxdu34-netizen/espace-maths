// Banque d'exercices interactifs : Maths expertes, nombres complexes (point de vue géométrique).
import { entier, entierNonNul, choix, nb, frac, expr, valeur, fraction, qcmMelange } from "../outils.js";
import { texC, complexe, complexeExpr, touchesComplexes, module2, puiss, texAngle, txtAngle, principal } from "../complexes.js";
import { racine } from "../geometrie.js";

const competences = {
  plan: { libelle: "Affixes de points et de vecteurs", partie: "Cours", titre: "1. Le plan complexe" },
  module: { libelle: "Module", partie: "Cours", titre: "2. Module" },
  arguments: { libelle: "Arguments", partie: "Cours", titre: "3. Arguments" },
  formeTrig: { libelle: "Forme trigonométrique", partie: "Fiches méthodes", titre: "Trouver la forme trigonométrique" },
  distance: { libelle: "Distances, nature d'un triangle", partie: "Fiches méthodes", titre: "Calculer une distance" },
  ensembles: { libelle: "Ensembles de points", partie: "Fiches méthodes", titre: "Déterminer un ensemble" },
  puissance: { libelle: "Grandes puissances", partie: "Fiches méthodes", titre: "Calculer une grande puissance" },
};
const S3 = Math.sqrt(3);
// Complexes remarquables : affichage, valeur, module² et argument kπ/d
const REMARQUABLES = [
  { tex: "1 + i", v: [1, 1], m2: 2, k: 1, d: 4 }, { tex: "1 - i", v: [1, -1], m2: 2, k: -1, d: 4 },
  { tex: "-1 + i", v: [-1, 1], m2: 2, k: 3, d: 4 }, { tex: "-1 - i", v: [-1, -1], m2: 2, k: -3, d: 4 },
  { tex: "\\sqrt{3} + i", v: [S3, 1], m2: 4, k: 1, d: 6 }, { tex: "1 + i\\sqrt{3}", v: [1, S3], m2: 4, k: 1, d: 3 },
  { tex: "-1 + i\\sqrt{3}", v: [-1, S3], m2: 4, k: 2, d: 3 }, { tex: "-\\sqrt{3} + i", v: [-S3, 1], m2: 4, k: 5, d: 6 },
  { tex: "\\sqrt{3} - i", v: [S3, -1], m2: 4, k: -1, d: 6 }, { tex: "-1 - i\\sqrt{3}", v: [-1, -S3], m2: 4, k: -2, d: 3 },
  { tex: "i", v: [0, 1], m2: 1, k: 1, d: 2 }, { tex: "-i", v: [0, -1], m2: 1, k: -1, d: 2 }, { tex: "-1", v: [-1, 0], m2: 1, k: 1, d: 1 },
];
function remarquable() {
  const R = choix(REMARQUABLES), c = choix([1, 1, 2, 3]);
  const tex = c === 1 ? R.tex : R.tex === "i" || R.tex === "-i" || R.tex === "-1" ? R.tex.replace(/^(-?)/, `$1${c}`) : `${c}(${R.tex})`;
  return { ...R, tex, v: [c * R.v[0], c * R.v[1]], m2: c * c * R.m2, c };
}
const tz = (u) => texC(u[0], u[1]);
const z = (a = -6, b = 6) => [entier(a, b), entier(a, b)];

const automatismes = [
  () => {
    const u = z(); if (!module2(u)) return automatismes[0]();
    return { texte: `Module de $${tz(u)}$ (valeur exacte) ?`, reponse: expr(`sqrt(${module2(u)})`, racine(module2(u))), competence: "module", correction: `$|a + ib| = \\sqrt{a^2 + b^2} = \\sqrt{${module2(u)}} = ${racine(module2(u))}$.` };
  },
  () => {
    const R = remarquable();
    return { texte: `Argument (dans $]-\\pi\\,;\\pi]$) de $${R.tex}$ ?`, reponse: expr(txtAngle(R.k, R.d), texAngle(R.k, R.d)), competence: "arguments", correction: `$|z| = ${racine(R.m2)}$ et $\\dfrac{z}{|z|} = \\cos\\theta + i\\sin\\theta$ avec $\\theta = ${texAngle(R.k, R.d)}$.` };
  },
  () => {
    const a = entier(1, 6), b = entier(1, 6), n = entier(2, 4);
    return choix([
      { texte: `$|z_1| = ${a}$ et $|z_2| = ${b}$. Que vaut $|z_1 z_2|$ ?`, reponse: valeur(a * b), competence: "module", correction: `$|z_1 z_2| = |z_1| \\times |z_2| = ${a * b}$.` },
      { texte: `$|z_1| = ${a}$ et $|z_2| = ${b}$. Que vaut $\\left|\\dfrac{z_1}{z_2}\\right|$ ?`, reponse: fraction(a, b), competence: "module", correction: `$\\left|\\dfrac{z_1}{z_2}\\right| = \\dfrac{${a}}{${b}}$.` },
      { texte: `$|z| = ${a}$. Que vaut $|z^{${n}}|$ ?`, reponse: valeur(a ** n), competence: "module", correction: `$|z^n| = |z|^n = ${a}^{${n}} = ${a ** n}$.` },
    ]);
  },
  () => {
    const [k1, d1] = choix([[1, 3], [1, 4], [1, 6], [2, 3], [-1, 4], [-1, 6]]), [k2, d2] = choix([[1, 3], [1, 4], [1, 6], [1, 2], [-1, 3]]);
    const d = d1 * d2 / (function g(a, b) { return b ? g(b, a % b) : a; })(d1, d2), k = principal(k1 * (d / d1) + k2 * (d / d2), d);
    return { texte: `$\\arg(z_1) = ${texAngle(k1, d1)}$ et $\\arg(z_2) = ${texAngle(k2, d2)}$. Argument de $z_1 z_2$ dans $]-\\pi\\,;\\pi]$ ?`, reponse: expr(txtAngle(k, d), texAngle(k, d)), competence: "arguments", correction: `$\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2) = ${texAngle(k, d)}$ (à $2\\pi$ près).` };
  },
  () => {
    const A = z(), B = z();
    if (!module2([B[0] - A[0], B[1] - A[1]])) return automatismes[4]();
    const m2 = module2([B[0] - A[0], B[1] - A[1]]);
    return { texte: `$A$ et $B$ ont pour affixes $${tz(A)}$ et $${tz(B)}$. Calculer $AB$.`, reponse: expr(`sqrt(${m2})`, racine(m2)), competence: "distance", correction: `$AB = |z_B - z_A| = |${tz([B[0] - A[0], B[1] - A[1]])}| = ${racine(m2)}$.` };
  },
  () => {
    const A = z(), B = z();
    return choix([
      { texte: `$z_A = ${tz(A)}$, $z_B = ${tz(B)}$. Affixe du vecteur $\\overrightarrow{AB}$ ?`, reponse: complexe(B[0] - A[0], B[1] - A[1]), competence: "plan", correction: `$z_B - z_A = ${tz([B[0] - A[0], B[1] - A[1]])}$.` },
      { texte: `$z_A = ${tz(A)}$, $z_B = ${tz(B)}$. Affixe du milieu de $[AB]$ ?`, reponse: complexeExpr(`(${A[0] + B[0]}+(${A[1] + B[1]})*i)/2`, texC((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)), competence: "plan", correction: `$\\dfrac{z_A + z_B}{2} = ${texC((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)}$.` },
    ]);
  },
  () => {
    const r = entier(1, 4);
    // [k, d, cos exact, sin exact] : valeurs pour r = 1, écrites pour r quelconque ci-dessous
    const [k, d, re, im] = choix([
      [1, 3, ["", 1, 2], ["\\sqrt{3}", 1, 2]], [1, 6, ["\\sqrt{3}", 1, 2], ["", 1, 2]], [2, 3, ["-", 1, 2], ["\\sqrt{3}", 1, 2]],
      [1, 4, ["\\sqrt{2}", 1, 2], ["\\sqrt{2}", 1, 2]], [-1, 4, ["\\sqrt{2}", 1, 2], ["-\\sqrt{2}", 1, 2]], [1, 2, null, ["", 1, 1]],
      [1, 1, ["-", 1, 1], null], [-1, 3, ["", 1, 2], ["-\\sqrt{3}", 1, 2]],
    ]);
    // partie : [racine ou signe, numérateur, dénominateur] → (r × num / den) × racine
    const ecrire = (x) => {
      if (!x) return null;
      const neg = x[0].startsWith("-"), rac = x[0].replace("-", "");
      const f = frac(r * x[1], x[2]);
      const c = f.q === 1 ? (f.p === 1 && rac ? "" : String(f.p)) : `\\dfrac{${f.p}}{${f.q}}`;
      return { neg, t: c + rac };
    };
    const A = ecrire(re), B = ecrire(im);
    let tex = A ? (A.neg ? "-" : "") + A.t : "";
    if (B) tex += (tex ? (B.neg ? " - " : " + ") : B.neg ? "-" : "") + (B.t === "1" ? "" : B.t) + "i";
    return {
      texte: `Forme algébrique de $${r === 1 ? "" : r}\\left(\\cos ${texAngle(k, d)} + i\\sin ${texAngle(k, d)}\\right)$ ?`,
      reponse: complexeExpr(`${r}*(cos(${k}*pi/${d})+i*sin(${k}*pi/${d}))`, tex),
      competence: "formeTrig",
      correction: `$\\cos ${texAngle(k, d)}$ et $\\sin ${texAngle(k, d)}$ sont des valeurs remarquables : on obtient $${tex}$.`,
    };
  },
  () => {
    const a = z(-4, 4), r = entier(1, 5), b = z(-4, 4);
    if (a[0] === b[0] && a[1] === b[1]) return automatismes[7]();
    return choix([
      { texte: `L'ensemble des points $M(z)$ tels que $|z - (${tz(a)})| = ${r}$ est :`, reponse: qcmMelange(`le cercle de centre $${tz(a)}$ et de rayon $${r}$`, `la droite d'équation $y = ${r}$`, `le cercle de centre $${tz([-a[0], -a[1]])}$ et de rayon $${r}$`), competence: "ensembles", correction: `$|z - z_\\Omega| = r$ signifie $\\Omega M = r$ : cercle de centre $\\Omega(${tz(a)})$, de rayon $${r}$.` },
      { texte: `L'ensemble des points $M(z)$ tels que $|z - (${tz(a)})| = |z - (${tz(b)})|$ est :`, reponse: qcmMelange("la médiatrice du segment joignant les deux points", "un cercle", "la droite passant par les deux points"), competence: "ensembles", correction: "$AM = BM$ : c'est la médiatrice de $[AB]$." },
    ]);
  },
  () => {
    const R = remarquable();
    return choix([
      { texte: `Module de $${R.tex}$ ?`, reponse: expr(`sqrt(${R.m2})`, racine(R.m2)), competence: "module", correction: `$\\sqrt{${nb(Math.round(R.v[0] ** 2 * 1e6) / 1e6)} + ${nb(Math.round(R.v[1] ** 2 * 1e6) / 1e6)}} = ${racine(R.m2)}$.` },
      { texte: `$\\arg(z) = ${texAngle(R.k, R.d)}$. Argument de $\\overline{z}$ dans $]-\\pi\\,;\\pi]$ ?`, reponse: expr(txtAngle(principal(-R.k, R.d), R.d), texAngle(principal(-R.k, R.d), R.d)), competence: "arguments", correction: `$\\arg(\\overline{z}) = -\\arg(z) = ${texAngle(principal(-R.k, R.d), R.d)}$.` },
    ]);
  },
];

const exercices = [
  { niveau: 1, creer() {
    const A = z(), B = z(), C = z();
    const AB = [B[0] - A[0], B[1] - A[1]];
    if (!module2(AB)) return this.creer();
    return {
      titre: "Points du plan complexe",
      enonce: `$A$, $B$, $C$ ont pour affixes $z_A = ${tz(A)}$, $z_B = ${tz(B)}$, $z_C = ${tz(C)}$.`,
      questions: [
        { texte: "Affixe de $\\overrightarrow{AB}$ :", reponse: complexe(...AB), competence: "plan", correction: `$z_B - z_A = ${tz(AB)}$.` },
        { texte: "$AB = \\dots$", reponse: expr(`sqrt(${module2(AB)})`, racine(module2(AB))), competence: "distance", correction: `$|${tz(AB)}| = ${racine(module2(AB))}$.` },
        { texte: "Affixe du point $D$ tel que $ABCD$ soit un parallélogramme :", reponse: complexe(A[0] + C[0] - B[0], A[1] + C[1] - B[1]), competence: "plan", correction: `$\\overrightarrow{AD} = \\overrightarrow{BC}$ : $z_D = z_A + z_C - z_B = ${tz([A[0] + C[0] - B[0], A[1] + C[1] - B[1]])}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const R = remarquable();
    return {
      titre: "Forme trigonométrique",
      enonce: `Soit $z = ${R.tex}$.`,
      questions: [
        { texte: "$|z| = \\dots$", reponse: expr(`sqrt(${R.m2})`, racine(R.m2)), competence: "module", correction: `$|z| = ${racine(R.m2)}$.` },
        { texte: "Argument de $z$ dans $]-\\pi\\,;\\pi]$ :", reponse: expr(txtAngle(R.k, R.d), texAngle(R.k, R.d)), competence: "arguments", correction: `$\\cos\\theta = \\dfrac{\\mathrm{Re}(z)}{|z|}$ et $\\sin\\theta = \\dfrac{\\mathrm{Im}(z)}{|z|}$ donnent $\\theta = ${texAngle(R.k, R.d)}$.` },
        { texte: "Forme trigonométrique de $z$ :", reponse: qcmMelange(`$${racine(R.m2)}\\left(\\cos ${texAngle(R.k, R.d)} + i\\sin ${texAngle(R.k, R.d)}\\right)$`, `$${racine(R.m2)}\\left(\\cos ${texAngle(-R.k, R.d)} + i\\sin ${texAngle(-R.k, R.d)}\\right)$`, `$${racine(R.m2)}\\left(\\sin ${texAngle(R.k, R.d)} + i\\cos ${texAngle(R.k, R.d)}\\right)$`), competence: "formeTrig", correction: `$z = |z|(\\cos\\theta + i\\sin\\theta)$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const A = z(-3, 3), u = [entierNonNul(-3, 3), entier(-3, 3)], k = choix([1, 2]);
    const B = [A[0] + u[0], A[1] + u[1]];
    // C tel que AC est AB tourné de 90° et multiplié par k
    const C = [A[0] - k * u[1], A[1] + k * u[0]];
    const AB2 = module2(u), AC2 = module2([C[0] - A[0], C[1] - A[1]]), BC2 = module2([C[0] - B[0], C[1] - B[1]]);
    const nature = AB2 === AC2 ? "rectangle isocèle en $A$" : "rectangle en $A$ (non isocèle)";
    return {
      titre: "Nature d'un triangle",
      enonce: `$z_A = ${tz(A)}$, $z_B = ${tz(B)}$, $z_C = ${tz(C)}$.`,
      questions: [
        { texte: "$AB = \\dots$", reponse: expr(`sqrt(${AB2})`, racine(AB2)), competence: "distance", correction: `$|z_B - z_A| = ${racine(AB2)}$.` },
        { texte: "$AC = \\dots$", reponse: expr(`sqrt(${AC2})`, racine(AC2)), competence: "distance", correction: `$|z_C - z_A| = ${racine(AC2)}$.` },
        { texte: "$BC = \\dots$", reponse: expr(`sqrt(${BC2})`, racine(BC2)), competence: "distance", correction: `$|z_C - z_B| = ${racine(BC2)}$.` },
        { texte: "Le triangle $ABC$ est :", reponse: qcmMelange(nature, AB2 === AC2 ? "rectangle en $A$ (non isocèle)" : "rectangle isocèle en $A$", "équilatéral"), competence: "distance", correction: `$AB^2 + AC^2 = ${AB2 + AC2} = BC^2$ : rectangle en $A$ (Pythagore)${AB2 === AC2 ? ", et $AB = AC$ : isocèle." : "."}` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const n = choix([6, 8, 10, 12, 16, 20]), base = choix([{ tex: "1 + i", v: [1, 1], m2: 2, k: 1, d: 4 }, { tex: "1 - i", v: [1, -1], m2: 2, k: -1, d: 4 }]);
    const r = puiss(base.v, n), arg = principal(base.k * n, base.d);
    return {
      titre: "Une grande puissance",
      enonce: `On veut calculer $(${base.tex})^{${n}}$.`,
      questions: [
        { texte: `Module de $${base.tex}$ :`, reponse: expr("sqrt(2)", "\\sqrt{2}"), competence: "module", correction: "$\\sqrt{1 + 1} = \\sqrt{2}$." },
        { texte: `Argument de $(${base.tex})^{${n}}$ dans $]-\\pi\\,;\\pi]$ :`, reponse: expr(txtAngle(arg, base.d), texAngle(arg, base.d)), competence: "arguments", correction: `$${n} \\times ${texAngle(base.k, base.d)} = ${texAngle(base.k * n, base.d)}$, soit $${texAngle(arg, base.d)}$ à $2\\pi$ près.` },
        { texte: `Module de $(${base.tex})^{${n}}$ :`, reponse: valeur(2 ** (n / 2)), competence: "module", correction: `$(\\sqrt{2})^{${n}} = 2^{${n / 2}} = ${2 ** (n / 2)}$.` },
        { texte: `Forme algébrique de $(${base.tex})^{${n}}$ :`, reponse: complexe(...r), competence: "puissance", correction: `$${2 ** (n / 2)}\\left(\\cos ${texAngle(arg, base.d)} + i\\sin ${texAngle(arg, base.d)}\\right) = ${tz(r)}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = z(-4, 4), b = z(-4, 4), r = entier(1, 6);
    if (a[0] === b[0] && a[1] === b[1]) return this.creer();
    const mil = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    return {
      titre: "Ensembles de points",
      enonce: `On note $A(${tz(a)})$ et $B(${tz(b)})$. $E_1$ est l'ensemble des points $M(z)$ tels que $|z - (${tz(a)})| = ${r}$, et $E_2$ celui des points tels que $|z - (${tz(a)})| = |z - (${tz(b)})|$.`,
      questions: [
        { texte: "$E_1$ est un cercle. Affixe de son centre :", reponse: complexe(...a), competence: "ensembles", correction: `$AM = ${r}$ : cercle de centre $A$.` },
        { texte: "Rayon de $E_1$ :", reponse: valeur(r), competence: "ensembles", correction: `Rayon $${r}$.` },
        { texte: "$E_2$ est :", reponse: qcmMelange("la médiatrice de $[AB]$", "le cercle de diamètre $[AB]$", "la droite $(AB)$"), competence: "ensembles", correction: "$AM = BM$ : médiatrice de $[AB]$." },
        { texte: "Affixe du milieu de $[AB]$, qui appartient à $E_2$ :", reponse: complexeExpr(`(${a[0] + b[0]}+(${a[1] + b[1]})*i)/2`, texC(mil[0], mil[1])), competence: "plan", correction: `$\\dfrac{z_A + z_B}{2} = ${texC(mil[0], mil[1])}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesComplexes };
