// Banque d'exercices interactifs : Première, Calcul vectoriel et produit scalaire.
import { entier, entierNonNul, choix, nb, frac, texFrac, expr, valeur, fraction, approx, qcm, qcmMelange, vraiFaux, par } from "../outils.js";
import { col, pt, racine } from "../geometrie.js";

const competences = {
  definition: { libelle: "Produit scalaire : définition avec le cosinus", partie: "Cours", titre: "2. Définitions du produit scalaire" },
  projete: { libelle: "Produit scalaire et projeté orthogonal", partie: "Cours", titre: "2. Définitions du produit scalaire" },
  analytique: { libelle: "Expression analytique, norme dans une base orthonormée", partie: "Cours", titre: "3. Propriétés et expression en coordonnées" },
  proprietes: { libelle: "Bilinéarité, identités de polarisation", partie: "Cours", titre: "4. Identités remarquables et polarisation" },
  orthogonalite: { libelle: "Vecteurs orthogonaux", partie: "Cours", titre: "5. Orthogonalité" },
  alkashi: { libelle: "Formule d'Al-Kashi", partie: "Cours", titre: "6. Formule d'Al-Kashi" },
  angle: { libelle: "Calculer un angle avec le produit scalaire", partie: "Fiches méthodes", titre: "Calculer un angle" },
  calcul: { libelle: "Choisir une méthode pour calculer un produit scalaire", partie: "Fiches méthodes", titre: "Choisir une méthode de calcul du produit scalaire" },
  ensemble: { libelle: "Ensemble des points M tels que MA·MB = k", partie: "Fiches méthodes", titre: "Déterminer l'ensemble des points" },
};

const vec = (n) => `\\overrightarrow{${n}}`;
const ps = (u, v) => u[0] * v[0] + u[1] * v[1];
const n2 = (u) => ps(u, u);
const moins = (u, v) => [u[0] - v[0], u[1] - v[1]];
const v2 = (a = -5, b = 5) => [entier(a, b), entier(a, b)];
function v2NonNul(a = -5, b = 5) { let v; do v = v2(a, b); while (!v[0] && !v[1]); return v; }
const rac = (n) => expr(`sqrt(${n})`, racine(n));
// k√m / q simplifié en LaTeX (k, q entiers, m sans facteur carré)
function texRacFrac(k, m, q = 1) {
  const f = frac(k, q), s = f.p < 0 ? "-" : "", a = Math.abs(f.p);
  const num = m === 1 ? String(a) : `${a === 1 ? "" : a}\\sqrt{${m}}`;
  return f.q === 1 ? s + num : `${s}\\dfrac{${num}}{${f.q}}`;
}
// √N / q simplifié
function texRacineSur(N, q) {
  let a = 1, b = N;
  for (let k = 2; k * k <= b; k++) while (b % (k * k) === 0) { b /= k * k; a *= k; }
  return texRacFrac(a, b, q);
}
const ecrit = (u, v) => `${par(u[0])} \\times ${par(v[0])} + ${par(u[1])} \\times ${par(v[1])}`;
const deg = (d) => `${d}^\\circ`;
// Angles remarquables : [degrés, coefficient rationnel du cosinus p/q, radical m] → cos = p√m / q
const ANGLES = [[0, 1, 1, 1], [30, 1, 2, 3], [45, 1, 2, 2], [60, 1, 2, 1], [90, 0, 1, 1], [120, -1, 2, 1], [135, -1, 2, 2], [150, -1, 2, 3], [180, -1, 1, 1]];
const COS_TEX = { 0: "1", 30: "\\dfrac{\\sqrt{3}}{2}", 45: "\\dfrac{\\sqrt{2}}{2}", 60: "\\dfrac{1}{2}", 90: "0", 120: "-\\dfrac{1}{2}", 135: "-\\dfrac{\\sqrt{2}}{2}", 150: "-\\dfrac{\\sqrt{3}}{2}", 180: "-1" };

const automatismes = [
  () => {
    const u = v2(), v = v2();
    return {
      texte: `Dans une base orthonormée, $\\vec{u}${col(u)}$ et $\\vec{v}${col(v)}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
      reponse: valeur(ps(u, v)), competence: "analytique",
      correction: `$\\vec{u} \\cdot \\vec{v} = xx' + yy' = ${ecrit(u, v)} = ${ps(u, v)}$.`,
    };
  },
  () => {
    const u = v2NonNul(-6, 6);
    return {
      texte: `Dans une base orthonormée, $\\vec{u}${col(u)}$. Calculer $\\|\\vec{u}\\|$ (valeur exacte).`,
      reponse: rac(n2(u)), competence: "analytique",
      correction: `$\\|\\vec{u}\\| = \\sqrt{x^2 + y^2} = \\sqrt{${par(u[0])}^2 + ${par(u[1])}^2} = \\sqrt{${n2(u)}}${racine(n2(u)) !== `\\sqrt{${n2(u)}}` ? ` = ${racine(n2(u))}` : ""}$.`,
    };
  },
  () => {
    const a = entier(1, 8), b = entier(1, 8), [d, p, q, m] = choix(ANGLES);
    const t = texRacFrac(a * b * p, m, q);
    return {
      texte: `$\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${b}$ et $(\\vec{u}, \\vec{v})$ forment un angle de $${deg(d)}$. Calculer $\\vec{u} \\cdot \\vec{v}$ (valeur exacte).`,
      reponse: expr(`${a * b * p}*sqrt(${m})/${q}`, t), competence: "definition",
      correction: `$\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(${deg(d)}) = ${a} \\times ${b} \\times ${COS_TEX[d]} = ${t}$.`,
    };
  },
  () => {
    const a = entierNonNul(-6, 6), b = entierNonNul(-6, 6), c = entier(-6, 6);
    // u(m ; a), v(b ; c) : mb + ac = 0
    return {
      texte: `Dans une base orthonormée, $\\vec{u}${col(["m", a])}$ et $\\vec{v}${col([b, c])}$. Pour quelle valeur de $m$ sont-ils orthogonaux ?`,
      reponse: fraction(-a * c, b), competence: "orthogonalite",
      correction: `$\\vec{u} \\cdot \\vec{v} = ${b}m ${a * c < 0 ? "-" : "+"} ${Math.abs(a * c)} = 0 \\iff m = ${texFrac(-a * c, b)}$.`,
    };
  },
  () => {
    const a = entier(1, 6), b = entier(1, 6), p = entier(-8, 8), s2 = a * a + 2 * p + b * b;
    if (s2 < 0) return automatismes[4]();
    return {
      texte: `$\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${b}$ et $\\|\\vec{u} + \\vec{v}\\|^2 = ${s2}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
      reponse: valeur(p), competence: "proprietes",
      correction: `$\\vec{u} \\cdot \\vec{v} = \\dfrac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right) = \\dfrac{1}{2}(${s2} - ${a * a} - ${b * b}) = ${p}$.`,
    };
  },
  () => {
    const a = entier(1, 6), b = entier(1, 6), p = entier(-a * b, a * b);
    return {
      texte: `$\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${b}$ et $\\vec{u} \\cdot \\vec{v} = ${p}$. Calculer $\\|\\vec{u} - \\vec{v}\\|^2$.`,
      reponse: valeur(a * a - 2 * p + b * b), competence: "proprietes",
      correction: `$\\|\\vec{u} - \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 - 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2 = ${a * a} - 2 \\times ${par(p)} + ${b * b} = ${a * a - 2 * p + b * b}$.`,
    };
  },
  () => {
    const a = entier(2, 9), h = entier(1, 9), meme = choix([true, false]);
    return {
      texte: `$AB = ${a}$. Le projeté orthogonal $H$ de $C$ sur la droite $(AB)$ vérifie $AH = ${h}$, ${meme ? "$H$ et $B$ étant du même côté de $A$" : "$A$ étant entre $H$ et $B$"}. Calculer $${vec("AB")} \\cdot ${vec("AC")}$.`,
      reponse: valeur(meme ? a * h : -a * h), competence: "projete",
      correction: `$${vec("AB")} \\cdot ${vec("AC")} = ${vec("AB")} \\cdot ${vec("AH")}$, et les vecteurs $${vec("AB")}$ et $${vec("AH")}$ sont de ${meme ? "même sens" : "sens contraires"} : $${meme ? "" : "-"}AB \\times AH = ${meme ? a * h : -a * h}$.`,
    };
  },
  () => {
    const a = entier(1, 8);
    const [prod, v, c] = choix([
      [`${vec("AB")} \\cdot ${vec("AC")}`, a * a, `Le projeté de $C$ sur $(AB)$ est $B$ : $${vec("AB")} \\cdot ${vec("AC")} = AB^2 = ${a * a}$.`],
      [`${vec("AB")} \\cdot ${vec("AD")}`, 0, "Les côtés $[AB]$ et $[AD]$ sont perpendiculaires."],
      [`${vec("AB")} \\cdot ${vec("CD")}`, -a * a, `$${vec("CD")} = -${vec("AB")}$ : produit $-AB^2 = -${a * a}$.`],
      [`${vec("AB")} \\cdot ${vec("DC")}`, a * a, `$${vec("DC")} = ${vec("AB")}$ : produit $AB^2 = ${a * a}$.`],
      [`${vec("AC")} \\cdot ${vec("BD")}`, 0, "Les diagonales d'un carré sont perpendiculaires."],
      [`${vec("BA")} \\cdot ${vec("BD")}`, a * a, `Le projeté de $D$ sur $(BA)$ est $A$ : produit $BA^2 = ${a * a}$.`],
    ]);
    return { texte: `$ABCD$ est un carré de côté $${a}$. Calculer $${prod}$.`, reponse: valeur(v), competence: "calcul", correction: c };
  },
  () => {
    const b = entier(2, 9), c = entier(2, 9), d = choix([60, 90, 120]);
    const a2 = b * b + c * c - (d === 60 ? b * c : d === 120 ? -b * c : 0);
    return {
      texte: `Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $\\widehat{BAC} = ${deg(d)}$. Calculer $BC$ (valeur exacte).`,
      reponse: rac(a2), competence: "alkashi",
      correction: `Al-Kashi : $BC^2 = AB^2 + AC^2 - 2 \\times AB \\times AC \\times \\cos\\widehat{BAC} = ${c * c} + ${b * b} - 2 \\times ${c} \\times ${b} \\times ${COS_TEX[d]} = ${a2}$, donc $BC = ${racine(a2)}$.`,
    };
  },
  () => {
    const [u0, v0, d] = choix([
      [[1, 0], [1, 1], 45], [[1, 0], [0, 1], 90], [[1, 1], [-1, 1], 90], [[1, 0], [-1, 1], 135], [[1, 2], [-2, 1], 90],
      [[1, 1], [0, 1], 45], [[1, 1], [-1, 0], 135], [[2, 1], [1, 3], 45], [[1, 3], [-2, -1], 135],
    ]);
    const k = entier(1, 3), m = entier(1, 3), u = u0.map((x) => k * x), v = v0.map((x) => m * x);
    const p = ps(u, v);
    return {
      texte: `Dans une base orthonormée, $\\vec{u}${col(u)}$ et $\\vec{v}${col(v)}$. Mesure en degrés de l'angle $(\\vec{u}, \\vec{v})$ (géométrique) ?`,
      reponse: valeur(d), competence: "angle",
      correction: `$\\cos\\theta = \\dfrac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\| \\times \\|\\vec{v}\\|} = \\dfrac{${p}}{${racine(n2(u))} \\times ${racine(n2(v))}} = ${COS_TEX[d]}$, d'où $\\theta = ${deg(d)}$.`,
    };
  },
  () => {
    const [t, v, c] = choix([
      ["$\\vec{u} \\cdot \\vec{u} = \\|\\vec{u}\\|^2$", true, "C'est le carré scalaire."],
      ["$\\vec{u} \\cdot \\vec{v} = \\vec{v} \\cdot \\vec{u}$", true, "Le produit scalaire est symétrique."],
      ["$(3\\vec{u}) \\cdot \\vec{v} = 3(\\vec{u} \\cdot \\vec{v})$", true, "Le produit scalaire est bilinéaire."],
      ["$(3\\vec{u}) \\cdot (3\\vec{v}) = 3(\\vec{u} \\cdot \\vec{v})$", false, "$(3\\vec{u}) \\cdot (3\\vec{v}) = 9(\\vec{u} \\cdot \\vec{v})$."],
      ["si $\\vec{u} \\cdot \\vec{v} = 0$, alors $\\vec{u} = \\vec{0}$ ou $\\vec{v} = \\vec{0}$", false, "Deux vecteurs non nuls orthogonaux ont un produit scalaire nul."],
      ["$\\|\\vec{u} + \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2$ pour tous vecteurs", false, "Il manque le terme $2\\vec{u} \\cdot \\vec{v}$ : l'égalité n'a lieu que si $\\vec{u} \\perp \\vec{v}$."],
      ["$(\\vec{u} + \\vec{v}) \\cdot (\\vec{u} - \\vec{v}) = \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2$", true, "On développe : les termes $\\vec{u} \\cdot \\vec{v}$ se compensent."],
      ["un produit scalaire est toujours positif", false, "Il est négatif si l'angle entre les vecteurs est obtus."],
      ["si l'angle $(\\vec{u}, \\vec{v})$ est obtus, alors $\\vec{u} \\cdot \\vec{v} < 0$ (vecteurs non nuls)", true, "Le cosinus d'un angle obtus est négatif."],
      ["le vecteur nul est orthogonal à tout vecteur", true, "$\\vec{0} \\cdot \\vec{u} = 0$ pour tout $\\vec{u}$."],
    ]);
    return { texte: `Vrai ou faux : ${t}.`, reponse: vraiFaux(v), competence: "proprietes", correction: c };
  },
  () => {
    const p = entier(-6, 6), q = entier(-6, 6), a = entierNonNul(-3, 3), b = entierNonNul(-3, 3);
    const t = `${a === 1 ? "" : a === -1 ? "-" : a}\\vec{v} ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}\\vec{w}`;
    return {
      texte: `On sait que $\\vec{u} \\cdot \\vec{v} = ${p}$ et $\\vec{u} \\cdot \\vec{w} = ${q}$. Calculer $\\vec{u} \\cdot (${t})$.`,
      reponse: valeur(a * p + b * q), competence: "proprietes",
      correction: `Par bilinéarité : $${par(a)} \\times ${par(p)} + ${par(b)} \\times ${par(q)} = ${a * p + b * q}$.`,
    };
  },
  () => {
    const A = v2(-5, 5), B = v2(-5, 5);
    if (A[0] === B[0] && A[1] === B[1]) return automatismes[12]();
    const ask = choix(["x", "y", "r"]);
    const d2 = n2(moins(B, A));
    if (ask === "r") return {
      texte: `$A${pt(A)}$ et $B${pt(B)}$ dans un repère orthonormé. L'ensemble des points $M$ tels que $${vec("MA")} \\cdot ${vec("MB")} = 0$ est un cercle. Son rayon (valeur exacte) ?`,
      reponse: expr(`sqrt(${d2})/2`, texRacineSur(d2, 2)), competence: "ensemble",
      correction: `C'est le cercle de diamètre $[AB]$ ; $AB = \\sqrt{${d2}}$, donc le rayon est $${texRacineSur(d2, 2)}$.`,
    };
    const i = ask === "x" ? 0 : 1;
    return {
      texte: `$A${pt(A)}$ et $B${pt(B)}$ dans un repère orthonormé. L'ensemble des points $M$ tels que $${vec("MA")} \\cdot ${vec("MB")} = 0$ est un cercle. ${ask === "x" ? "Abscisse" : "Ordonnée"} de son centre ?`,
      reponse: fraction(A[i] + B[i], 2), competence: "ensemble",
      correction: `C'est le cercle de diamètre $[AB]$ : son centre est le milieu de $[AB]$, d'${ask === "x" ? "abscisse" : "ordonnée"} $\\dfrac{${A[i]} + ${par(B[i])}}{2} = ${texFrac(A[i] + B[i], 2)}$.`,
    };
  },
  () => {
    const A = v2(-4, 4), B = v2(-4, 4), C = v2(-4, 4);
    const u = moins(B, A), v = moins(C, A);
    return {
      texte: `Dans un repère orthonormé, $A${pt(A)}$, $B${pt(B)}$ et $C${pt(C)}$. Calculer $${vec("AB")} \\cdot ${vec("AC")}$.`,
      reponse: valeur(ps(u, v)), competence: "analytique",
      correction: `$${vec("AB")}${col(u)}$ et $${vec("AC")}${col(v)}$, donc $${vec("AB")} \\cdot ${vec("AC")} = ${ecrit(u, v)} = ${ps(u, v)}$.`,
    };
  },
  () => {
    const a = entier(1, 7), b = entier(1, 7), p = entier(-a * b, a * b);
    return {
      texte: `$\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${b}$ et $\\vec{u} \\cdot \\vec{v} = ${p}$. Calculer $(\\vec{u} + \\vec{v}) \\cdot (\\vec{u} - \\vec{v})$.`,
      reponse: valeur(a * a - b * b), competence: "proprietes",
      correction: `$(\\vec{u} + \\vec{v}) \\cdot (\\vec{u} - \\vec{v}) = \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2 = ${a * a} - ${b * b} = ${a * a - b * b}$ (la valeur de $\\vec{u} \\cdot \\vec{v}$ est inutile).`,
    };
  },
  () => {
    const a = entier(2, 8), b = entier(2, 8), meme = choix([true, false]);
    return {
      texte: `$\\vec{u}$ et $\\vec{v}$ sont colinéaires et de ${meme ? "même sens" : "sens contraires"}, avec $\\|\\vec{u}\\| = ${a}$ et $\\|\\vec{v}\\| = ${b}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
      reponse: valeur(meme ? a * b : -a * b), competence: "definition",
      correction: `L'angle entre les vecteurs mesure $${meme ? "0^\\circ" : "180^\\circ"}$, de cosinus $${meme ? 1 : -1}$ : $\\vec{u} \\cdot \\vec{v} = ${meme ? "" : "-"}${a} \\times ${b} = ${meme ? a * b : -a * b}$.`,
    };
  },
  () => {
    const a = entier(2, 10);
    const [t, v, c] = choix([
      [`${vec("AB")} \\cdot ${vec("AC")}`, [a * a, 2], `$AB \\times AC \\times \\cos 60^\\circ = ${a} \\times ${a} \\times \\dfrac{1}{2}$`],
      [`${vec("AB")} \\cdot ${vec("BC")}`, [-a * a, 2], `$${vec("AB")} \\cdot ${vec("BC")} = -${vec("BA")} \\cdot ${vec("BC")} = -${a} \\times ${a} \\times \\dfrac{1}{2}$`],
      [`${vec("BA")} \\cdot ${vec("BC")}`, [a * a, 2], `$BA \\times BC \\times \\cos 60^\\circ = ${a} \\times ${a} \\times \\dfrac{1}{2}$`],
    ]);
    return {
      texte: `$ABC$ est un triangle équilatéral de côté $${a}$. Calculer $${t}$.`,
      reponse: fraction(...v), competence: "definition",
      correction: `${c} $= ${texFrac(...v)}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const u = v2NonNul(-6, 6);
    let v = v2NonNul(-6, 6);
    if (choix([true, false])) { const k = entierNonNul(-2, 2); v = [-k * u[1], k * u[0]]; }
    const s = ps(u, v);
    return {
      titre: "Produit scalaire et normes en repère",
      enonce: `Dans une base orthonormée, $\\vec{u}${col(u)}$ et $\\vec{v}${col(v)}$.`,
      questions: [
        { texte: "$\\vec{u} \\cdot \\vec{v} = \\dots$", reponse: valeur(s), competence: "analytique", correction: `$${ecrit(u, v)} = ${s}$.` },
        { texte: "$\\|\\vec{u}\\| = \\dots$", reponse: rac(n2(u)), competence: "analytique", correction: `$\\sqrt{${par(u[0])}^2 + ${par(u[1])}^2} = ${racine(n2(u))}$.` },
        { texte: "$\\|\\vec{v}\\| = \\dots$", reponse: rac(n2(v)), competence: "analytique", correction: `$\\sqrt{${par(v[0])}^2 + ${par(v[1])}^2} = ${racine(n2(v))}$.` },
        { texte: "Les vecteurs $\\vec{u}$ et $\\vec{v}$ sont-ils orthogonaux ?", reponse: qcm(["oui", "non"], s === 0 ? 0 : 1), competence: "orthogonalite", correction: s === 0 ? "Le produit scalaire est nul : ils sont orthogonaux." : "Le produit scalaire n'est pas nul : ils ne sont pas orthogonaux." },
      ],
    };
  } },
  { niveau: 1, creer() {
    const a = entier(2, 6), b = entier(2, 6), [d, p, q, m] = choix(ANGLES.filter((x) => x[0] > 0 && x[0] < 180 && x[0] !== 90));
    const t = texRacFrac(a * b * p, m, q);
    const sym = [-a * b * p, m, q];
    return {
      titre: "Définition avec le cosinus",
      enonce: `On donne $\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${b}$, et l'angle géométrique entre $\\vec{u}$ et $\\vec{v}$ mesure $${deg(d)}$.`,
      questions: [
        { texte: "$\\vec{u} \\cdot \\vec{v} = \\dots$", reponse: expr(`${a * b * p}*sqrt(${m})/${q}`, t), competence: "definition", correction: `$${a} \\times ${b} \\times \\cos(${deg(d)}) = ${a} \\times ${b} \\times ${COS_TEX[d]} = ${t}$.` },
        { texte: "$(-\\vec{u}) \\cdot \\vec{v} = \\dots$", reponse: expr(`${sym[0]}*sqrt(${m})/${q}`, texRacFrac(...sym)), competence: "proprietes", correction: `$(-\\vec{u}) \\cdot \\vec{v} = -(\\vec{u} \\cdot \\vec{v}) = ${texRacFrac(...sym)}$.` },
        { texte: "$\\vec{u} \\cdot \\vec{u} = \\dots$", reponse: valeur(a * a), competence: "definition", correction: `$\\vec{u} \\cdot \\vec{u} = \\|\\vec{u}\\|^2 = ${a * a}$.` },
        { texte: `$(2\\vec{u}) \\cdot (${b}\\vec{v}) = \\dots$`, reponse: expr(`${2 * b * a * b * p}*sqrt(${m})/${q}`, texRacFrac(2 * b * a * b * p, m, q)), competence: "proprietes", correction: `Par bilinéarité : $2 \\times ${b} \\times (\\vec{u} \\cdot \\vec{v}) = ${2 * b} \\times ${t.startsWith("-") ? `\\left(${t}\\right)` : t} = ${texRacFrac(2 * b * a * b * p, m, q)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    let A, B, C, u, v;
    do { A = v2(-4, 4); u = v2NonNul(-4, 4); v = v2NonNul(-4, 4); } while (u[0] * v[1] - u[1] * v[0] === 0);
    B = [A[0] + u[0], A[1] + u[1]]; C = [A[0] + v[0], A[1] + v[1]];
    const s = ps(u, v), th = (Math.acos(s / Math.sqrt(n2(u) * n2(v))) * 180) / Math.PI, thT = nb(Math.round(th * 10) / 10);
    return {
      titre: "Angle dans un triangle",
      enonce: `Dans un repère orthonormé, on considère $A${pt(A)}$, $B${pt(B)}$ et $C${pt(C)}$.`,
      questions: [
        { texte: `$${vec("AB")} \\cdot ${vec("AC")} = \\dots$`, reponse: valeur(s), competence: "analytique", correction: `$${vec("AB")}${col(u)}$ et $${vec("AC")}${col(v)}$ : $${ecrit(u, v)} = ${s}$.` },
        { texte: "$AB = \\dots$", reponse: rac(n2(u)), competence: "analytique", correction: `$AB = \\sqrt{${n2(u)}}${racine(n2(u)) !== `\\sqrt{${n2(u)}}` ? ` = ${racine(n2(u))}` : ""}$.` },
        { texte: "$AC = \\dots$", reponse: rac(n2(v)), competence: "analytique", correction: `$AC = \\sqrt{${n2(v)}}${racine(n2(v)) !== `\\sqrt{${n2(v)}}` ? ` = ${racine(n2(v))}` : ""}$.` },
        { texte: "Mesure de l'angle $\\widehat{BAC}$ en degrés, arrondie à $0{,}1$ :", reponse: approx(th, 0.1, thT), competence: "angle", correction: `$\\cos\\widehat{BAC} = \\dfrac{${vec("AB")} \\cdot ${vec("AC")}}{AB \\times AC} = \\dfrac{${s}}{\\sqrt{${n2(u)}} \\times \\sqrt{${n2(v)}}}$, d'où, à la calculatrice, $\\widehat{BAC} \\approx ${thT}^\\circ$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(2, 8);
    let b; do b = entier(2, 8); while (b === a);
    return {
      titre: "Produits scalaires dans un rectangle",
      enonce: `$ABCD$ est un rectangle avec $AB = ${a}$ et $AD = ${b}$. $I$ est le milieu de $[BC]$.`,
      questions: [
        { texte: `$${vec("AB")} \\cdot ${vec("AC")} = \\dots$`, reponse: valeur(a * a), competence: "projete", correction: `Le projeté orthogonal de $C$ sur $(AB)$ est $B$ : $${vec("AB")} \\cdot ${vec("AC")} = AB^2 = ${a * a}$.` },
        { texte: `$${vec("AD")} \\cdot ${vec("AC")} = \\dots$`, reponse: valeur(b * b), competence: "projete", correction: `Le projeté orthogonal de $C$ sur $(AD)$ est $D$ : $AD^2 = ${b * b}$.` },
        { texte: `$${vec("AB")} \\cdot ${vec("AI")} = \\dots$`, reponse: valeur(a * a), competence: "projete", correction: `Le projeté orthogonal de $I$ sur $(AB)$ est $B$ : $AB^2 = ${a * a}$.` },
        { texte: `$${vec("AC")} \\cdot ${vec("BD")} = \\dots$`, reponse: valeur(b * b - a * a), competence: "calcul", correction: `$${vec("AC")} = ${vec("AB")} + ${vec("AD")}$ et $${vec("BD")} = ${vec("AD")} - ${vec("AB")}$, donc $${vec("AC")} \\cdot ${vec("BD")} = AD^2 - AB^2 = ${b * b} - ${a * a} = ${b * b - a * a}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entier(2, 6), b = entier(2, 6), p = entierNonNul(-a * b + 1, a * b - 1);
    return {
      titre: "Identités de polarisation et bilinéarité",
      enonce: `On donne $\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${b}$ et $\\vec{u} \\cdot \\vec{v} = ${p}$.`,
      questions: [
        { texte: "$\\|\\vec{u} + \\vec{v}\\|^2 = \\dots$", reponse: valeur(a * a + 2 * p + b * b), competence: "proprietes", correction: `$\\|\\vec{u}\\|^2 + 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2 = ${a * a} + ${2 * p < 0 ? `(${2 * p})` : 2 * p} + ${b * b} = ${a * a + 2 * p + b * b}$.` },
        { texte: "$\\|\\vec{u} - \\vec{v}\\|^2 = \\dots$", reponse: valeur(a * a - 2 * p + b * b), competence: "proprietes", correction: `$\\|\\vec{u}\\|^2 - 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2 = ${a * a - 2 * p + b * b}$.` },
        { texte: "$(\\vec{u} + 2\\vec{v}) \\cdot (\\vec{u} - \\vec{v}) = \\dots$", reponse: valeur(a * a + p - 2 * b * b), competence: "proprietes", correction: `On développe : $\\|\\vec{u}\\|^2 - \\vec{u} \\cdot \\vec{v} + 2\\vec{v} \\cdot \\vec{u} - 2\\|\\vec{v}\\|^2 = ${a * a} + ${par(p)} - ${2 * b * b} = ${a * a + p - 2 * b * b}$.` },
        { texte: "Valeur de $k$ pour laquelle $\\vec{u} + k\\vec{v}$ est orthogonal à $\\vec{u}$ :", reponse: fraction(-a * a, p), competence: "orthogonalite", correction: `$(\\vec{u} + k\\vec{v}) \\cdot \\vec{u} = ${a * a} ${p < 0 ? "-" : "+"} ${Math.abs(p)}k = 0 \\iff k = ${texFrac(-a * a, p)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const b = entier(3, 9), c = entier(3, 9), d = choix([60, 120]);
    const a2 = b * b + c * c + (d === 60 ? -b * c : b * c);
    const pAB = d === 60 ? [b * c, 2] : [-b * c, 2];
    // cos B = (a² + c² - b²) / (2ac)
    const thB = (Math.acos((a2 + c * c - b * b) / (2 * c * Math.sqrt(a2))) * 180) / Math.PI, tB = nb(Math.round(thB * 10) / 10);
    return {
      titre: "Formule d'Al-Kashi",
      enonce: `Dans un triangle $ABC$, $AB = ${c}$, $AC = ${b}$ et $\\widehat{BAC} = ${deg(d)}$.`,
      questions: [
        { texte: `$${vec("AB")} \\cdot ${vec("AC")} = \\dots$`, reponse: fraction(...pAB), competence: "definition", correction: `$AB \\times AC \\times \\cos ${deg(d)} = ${c} \\times ${b} \\times ${COS_TEX[d]} = ${texFrac(...pAB)}$.` },
        { texte: "$BC^2 = \\dots$", reponse: valeur(a2), competence: "alkashi", correction: `$BC^2 = AB^2 + AC^2 - 2${vec("AB")} \\cdot ${vec("AC")} = ${c * c} + ${b * b} ${d === 60 ? "-" : "+"} ${b * c} = ${a2}$.` },
        { texte: "$BC = \\dots$ (valeur exacte)", reponse: rac(a2), competence: "alkashi", correction: `$BC = \\sqrt{${a2}}${racine(a2) !== `\\sqrt{${a2}}` ? ` = ${racine(a2)}` : ""}$.` },
        { texte: "Mesure de l'angle $\\widehat{ABC}$ en degrés, arrondie à $0{,}1$ :", reponse: approx(thB, 0.1, tB), competence: "angle", correction: `Al-Kashi en $B$ : $\\cos\\widehat{ABC} = \\dfrac{BA^2 + BC^2 - AC^2}{2 \\times BA \\times BC} = \\dfrac{${c * c} + ${a2} - ${b * b}}{2 \\times ${c} \\times \\sqrt{${a2}}}$, d'où $\\widehat{ABC} \\approx ${tB}^\\circ$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    let A, B;
    do { A = v2(-5, 5); B = v2(-5, 5); } while (A[0] === B[0] && A[1] === B[1]);
    const sx = A[0] + B[0], sy = A[1] + B[1], g = A[0] * B[0] + A[1] * B[1], d2 = n2(moins(B, A));
    const P = choix([[A[0], B[1]], [B[0], A[1]], v2(-5, 5)]);
    const pp = ps(moins(A, P), moins(B, P));
    return {
      titre: "Ensemble des points M tels que MA·MB = 0",
      enonce: `Dans un repère orthonormé, $A${pt(A)}$ et $B${pt(B)}$. On note $\\mathcal{C}$ l'ensemble des points $M(x\\,;y)$ tels que $${vec("MA")} \\cdot ${vec("MB")} = 0$.`,
      questions: [
        { texte: `En développant, $${vec("MA")} \\cdot ${vec("MB")} = x^2 + y^2 + \\alpha x + \\beta y + \\gamma$. Valeur de $\\gamma$ :`, reponse: valeur(g), competence: "analytique", correction: `$${vec("MA")} \\cdot ${vec("MB")} = (${A[0]} - x)(${B[0]} - x) + (${A[1]} - y)(${B[1]} - y)$ ; le terme constant est $${par(A[0])} \\times ${par(B[0])} + ${par(A[1])} \\times ${par(B[1])} = ${g}$.` },
        { texte: "$\\mathcal{C}$ est un cercle. Abscisse de son centre :", reponse: fraction(sx, 2), competence: "ensemble", correction: `$\\mathcal{C}$ est le cercle de diamètre $[AB]$ ; son centre est le milieu $I$ de $[AB]$, d'abscisse $${texFrac(sx, 2)}$.` },
        { texte: "Ordonnée de son centre :", reponse: fraction(sy, 2), competence: "ensemble", correction: `$y_I = \\dfrac{${A[1]} + ${par(B[1])}}{2} = ${texFrac(sy, 2)}$.` },
        { texte: "Rayon de $\\mathcal{C}$ (valeur exacte) :", reponse: expr(`sqrt(${d2})/2`, texRacineSur(d2, 2)), competence: "ensemble", correction: `$AB = \\sqrt{${d2}}$, et le rayon vaut $\\dfrac{AB}{2} = ${texRacineSur(d2, 2)}$.` },
        { texte: `Le point $P${pt(P)}$ appartient-il à $\\mathcal{C}$ ?`, reponse: qcm(["oui", "non"], pp === 0 ? 0 : 1), competence: "ensemble", correction: `$${vec("PA")} \\cdot ${vec("PB")} = ${ecrit(moins(A, P), moins(B, P))} = ${pp}$ : ${pp === 0 ? "$P \\in \\mathcal{C}$." : "$P \\notin \\mathcal{C}$."}` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const A = v2(-3, 3);
    let u; do u = v2NonNul(-3, 3); while (n2(u) > 13);
    const t = choix([-1, 1, 2, 3, 0.5, -0.5].filter((x) => Number.isInteger(x * 2))), s = entierNonNul(-2, 2);
    const twoH = [2 * A[0] + 2 * t * u[0], 2 * A[1] + 2 * t * u[1]];
    const B = [A[0] + u[0], A[1] + u[1]];
    const C2 = [twoH[0] - 2 * s * u[1], twoH[1] + 2 * s * u[0]];
    if (C2[0] % 2 || C2[1] % 2) return this.creer();
    const C = [C2[0] / 2, C2[1] / 2], AC = moins(C, A), p = ps(u, AC);
    return {
      titre: "Projeté orthogonal sur une droite",
      enonce: `Dans un repère orthonormé, $A${pt(A)}$, $B${pt(B)}$ et $C${pt(C)}$. On note $H$ le projeté orthogonal de $C$ sur la droite $(AB)$ : $${vec("AH")} = t\\,${vec("AB")}$.`,
      questions: [
        { texte: `$${vec("AB")} \\cdot ${vec("AC")} = \\dots$`, reponse: valeur(p), competence: "analytique", correction: `$${vec("AB")}${col(u)}$, $${vec("AC")}${col(AC)}$ : $${ecrit(u, AC)} = ${p}$.` },
        { texte: "$t = \\dots$", reponse: fraction(p, n2(u)), competence: "projete", correction: `$${vec("AB")} \\cdot ${vec("AC")} = ${vec("AB")} \\cdot ${vec("AH")} = t\\,AB^2$, donc $t = \\dfrac{${p}}{${n2(u)}} = ${texFrac(p, n2(u))}$.` },
        { texte: "Abscisse de $H$ :", reponse: fraction(twoH[0], 2), competence: "projete", correction: `$x_H = x_A + t \\times ${par(u[0])} = ${texFrac(twoH[0], 2)}$.` },
        { texte: "Ordonnée de $H$ :", reponse: fraction(twoH[1], 2), competence: "projete", correction: `$y_H = y_A + t \\times ${par(u[1])} = ${texFrac(twoH[1], 2)}$.` },
        { texte: "Distance $CH$ (valeur exacte) :", reponse: rac(s * s * n2(u)), competence: "calcul", correction: `$${vec("HC")}${col([-s * u[1], s * u[0]])}$, donc $CH = ${racine(s * s * n2(u))}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    let a, b, c;
    do { a = entier(3, 9); b = entier(3, 9); c = entier(3, 9); } while (a >= b + c || b >= a + c || c >= a + b || (b * b + c * c - a * a) === 0);
    const N = (a + b + c) * (-a + b + c) * (a - b + c) * (a + b - c);
    const ps2 = b * b + c * c - a * a, thA = (Math.acos(ps2 / (2 * b * c)) * 180) / Math.PI, tA = nb(Math.round(thA * 10) / 10);
    return {
      titre: "Résoudre un triangle",
      enonce: `$ABC$ est un triangle tel que $BC = ${a}$, $AC = ${b}$ et $AB = ${c}$.`,
      questions: [
        { texte: `$${vec("AB")} \\cdot ${vec("AC")} = \\dots$`, reponse: fraction(ps2, 2), competence: "proprietes", correction: `$BC^2 = \\|${vec("AC")} - ${vec("AB")}\\|^2 = AC^2 + AB^2 - 2${vec("AB")} \\cdot ${vec("AC")}$, donc $${vec("AB")} \\cdot ${vec("AC")} = \\dfrac{${b * b} + ${c * c} - ${a * a}}{2} = ${texFrac(ps2, 2)}$.` },
        { texte: "$\\cos\\widehat{BAC} = \\dots$", reponse: fraction(ps2, 2 * b * c), competence: "alkashi", correction: `$\\cos\\widehat{BAC} = \\dfrac{${vec("AB")} \\cdot ${vec("AC")}}{AB \\times AC} = \\dfrac{${ps2}}{${2 * b * c}} = ${texFrac(ps2, 2 * b * c)}$.` },
        { texte: "L'angle $\\widehat{BAC}$ est :", reponse: qcm(["aigu", "obtus"], ps2 > 0 ? 0 : 1), competence: "definition", correction: `Son cosinus est ${ps2 > 0 ? "positif : l'angle est aigu" : "négatif : l'angle est obtus"}.` },
        { texte: "Mesure de $\\widehat{BAC}$ en degrés, arrondie à $0{,}1$ :", reponse: approx(thA, 0.1, tA), competence: "angle", correction: `À la calculatrice : $\\widehat{BAC} \\approx ${tA}^\\circ$.` },
        { texte: "Aire du triangle $ABC$ (valeur exacte) :", reponse: expr(`sqrt(${N})/4`, texRacineSur(N, 4)), competence: "alkashi", correction: `$\\sin^2\\widehat{BAC} = 1 - \\cos^2\\widehat{BAC}$ et l'aire vaut $\\dfrac{1}{2} \\times AB \\times AC \\times \\sin\\widehat{BAC} = \\dfrac{1}{2}\\sqrt{(AB \\times AC)^2 - (${vec("AB")} \\cdot ${vec("AC")})^2} = ${texRacineSur(N, 4)}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const c = entier(1, 5), r = entier(c + 1, 9), k = r * r - c * c;
    return {
      titre: "Ensemble des points M tels que MA·MB = k",
      enonce: `$A$ et $B$ sont deux points tels que $AB = ${2 * c}$, et $I$ est le milieu de $[AB]$. On cherche l'ensemble $\\mathcal{E}$ des points $M$ tels que $${vec("MA")} \\cdot ${vec("MB")} = ${k}$.`,
      questions: [
        { texte: `$${vec("MA")} = ${vec("MI")} + ${vec("IA")}$ et $${vec("MB")} = ${vec("MI")} - ${vec("IA")}$. Donc $${vec("MA")} \\cdot ${vec("MB")} = MI^2 - \\dots$`, reponse: valeur(c * c), competence: "proprietes", correction: `$(${vec("MI")} + ${vec("IA")}) \\cdot (${vec("MI")} - ${vec("IA")}) = MI^2 - IA^2$ et $IA = \\dfrac{AB}{2} = ${c}$, donc $IA^2 = ${c * c}$.` },
        { texte: "Pour $M \\in \\mathcal{E}$, $MI^2 = \\dots$", reponse: valeur(r * r), competence: "ensemble", correction: `$MI^2 - ${c * c} = ${k} \\iff MI^2 = ${r * r}$.` },
        { texte: "$\\mathcal{E}$ est :", reponse: qcmMelange(`le cercle de centre $I$ et de rayon $${r}$`, `le cercle de diamètre $[AB]$`, `la médiatrice de $[AB]$`, `le cercle de centre $I$ et de rayon $${r * r}$`), competence: "ensemble", correction: `$MI^2 = ${r * r} \\iff MI = ${r}$ : c'est le cercle de centre $I$ et de rayon $${r}$.` },
        { texte: `Valeur de $${vec("MA")} \\cdot ${vec("MB")}$ lorsque $M = I$ :`, reponse: valeur(-c * c), competence: "calcul", correction: `$${vec("IA")} \\cdot ${vec("IB")} = -IA^2 = -${c * c}$ (vecteurs opposés).` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
