// Banque d'exercices interactifs : Première, Géométrie repérée.
import { entier, entierNonNul, choix, texFrac, texSomme, expr, valeur, fraction, qcm, qcmMelange, vraiFaux, par } from "../outils.js";
import { col, pt, racine } from "../geometrie.js";

const competences = {
  normal: { libelle: "Vecteur normal à une droite", partie: "Cours", titre: "1. Vecteur normal à une droite" },
  equation: { libelle: "Équation cartésienne et vecteur directeur d'une droite", partie: "Cours", titre: "1. Vecteur normal à une droite" },
  cercle: { libelle: "Équation d'un cercle", partie: "Cours", titre: "3. Équation d'un cercle" },
  parabole: { libelle: "Parabole d'équation y = ax² + bx + c", partie: "Cours", titre: "4. Parabole" },
  projete: { libelle: "Projeté orthogonal d'un point sur une droite", partie: "Cours", titre: "2. Projeté orthogonal d'un point sur une droite, distance" },
  eqNormale: { libelle: "Équation d'une droite de vecteur normal donné", partie: "Fiches méthodes", titre: "Déterminer une équation de droite connaissant un point et un vecteur normal" },
  centreRayon: { libelle: "Centre et rayon d'un cercle par complétion du carré", partie: "Fiches méthodes", titre: "Reconnaître une équation de cercle" },
  diametre: { libelle: "Cercle de diamètre [AB]", partie: "Cours", titre: "3. Équation d'un cercle" },
  sommet: { libelle: "Sommet d'une parabole", partie: "Fiches méthodes", titre: "Déterminer le sommet et l'axe d'une parabole" },
  distance: { libelle: "Distance d'un point à une droite", partie: "Fiches méthodes", titre: "Déterminer le projeté orthogonal d'un point sur une droite" },
};

const vec = (n) => `\\overrightarrow{${n}}`;
const rac = (n) => expr(`sqrt(${n})`, racine(n));
const n2 = (u) => u[0] * u[0] + u[1] * u[1];
const v2 = (a = -5, b = 5) => [entier(a, b), entier(a, b)];
// Équation de droite ax + by + c = 0
const eqD = (a, b, c) => `${texSomme([[a, "x"], [b, "y"], [c, ""]])} = 0`;
// « ax + by + c = 0 » avec c inconnu
const formeD = (a, b, l = "c") => `${texSomme([[a, "x"], [b, "y"]])} + ${l} = 0`;
// (x - a)^2
const carre = (l, a) => (a === 0 ? `${l}^2` : `(${l} ${a > 0 ? "-" : "+"} ${Math.abs(a)})^2`);
const eqC = (a, b, r2) => `${carre("x", a)} + ${carre("y", b)} = ${r2}`;
const eqCdev = (a, b, r2) => `${texSomme([[1, "x^2"], [1, "y^2"], [-2 * a, "x"], [-2 * b, "y"], [a * a + b * b - r2, ""]])} = 0`;
// Points à coordonnées entières sur les cercles de rayon √r2 centrés en O
const RESEAU = {
  5: [[1, 2], [2, 1]], 10: [[1, 3], [3, 1]], 13: [[2, 3], [3, 2]], 25: [[3, 4], [4, 3], [5, 0], [0, 5]], 50: [[1, 7], [7, 1], [5, 5]],
};
function pointsCercle(r2) {
  const res = [];
  for (const [p, q] of RESEAU[r2]) for (const s of [1, -1]) for (const t of [1, -1]) res.push([s * p, t * q]);
  return res.filter((u, i, T) => T.findIndex((w) => w[0] === u[0] && w[1] === u[1]) === i);
}
// √d2 / 2 simplifié
const texDemi = (d2) => (d2 % 4 === 0 ? racine(d2 / 4) : `\\dfrac{${racine(d2)}}{2}`);
const ouiNon = (oui) => qcm(["oui", "non"], oui ? 0 : 1);
// ax² + bx + c en LaTeX
const trin = (a, b, c) => texSomme([[a, "x^2"], [b, "x"], [c, ""]]);

const automatismes = [
  () => {
    const a = entierNonNul(-6, 6), b = entierNonNul(-6, 6), c = entier(-9, 9), k = choix([-3, -2, 2, 3]);
    return {
      texte: `Le vecteur $\\vec{n}${col([k * a, "m"])}$ est normal à la droite $d : ${eqD(a, b, c)}$. Valeur de $m$ ?`,
      reponse: valeur(k * b), competence: "normal",
      correction: `$${col([a, b])}$ est normal à $d$ ; $\\vec{n}$ lui est colinéaire, et sa première coordonnée en est le produit par $${k}$, donc $m = ${k} \\times ${par(b)} = ${k * b}$.`,
    };
  },
  () => {
    const a = entierNonNul(-6, 6), b = entierNonNul(-6, 6), c = entier(-9, 9), k = choix([-2, -1, 1, 2]);
    return {
      texte: `Le vecteur $\\vec{u}${col([-k * b, "m"])}$ est un vecteur directeur de la droite $d : ${eqD(a, b, c)}$. Valeur de $m$ ?`,
      reponse: valeur(k * a), competence: "equation",
      correction: `$${col([-b, a])}$ dirige $d$ (de la forme $(-b\\,;a)$) ; $\\vec{u}$ est son produit par $${k}$, donc $m = ${k * a}$.`,
    };
  },
  () => {
    const a = entierNonNul(-6, 6), b = entierNonNul(-6, 6), A = v2();
    const c = -(a * A[0] + b * A[1]);
    return {
      texte: `La droite $d$ passe par $A${pt(A)}$ et admet $\\vec{n}${col([a, b])}$ pour vecteur normal. Elle a une équation de la forme $${formeD(a, b)}$. Valeur de $c$ ?`,
      reponse: valeur(c), competence: "eqNormale",
      correction: `$A \\in d$ : $${par(a)} \\times ${par(A[0])} + ${par(b)} \\times ${par(A[1])} + c = 0$, donc $c = ${c}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entierNonNul(-5, 5), x0 = entier(-5, 5), m = entier(-6, 6);
    const c = -(a * x0 + b * m);
    return {
      texte: `Le point $A(${x0}\\,;m)$ appartient à la droite $d : ${eqD(a, b, c)}$. Valeur de $m$ ?`,
      reponse: valeur(m), competence: "equation",
      correction: `$${par(a)} \\times ${par(x0)} ${texSomme([[b, "m"], [c, ""]]).replace(/^(?!-)/, "+ ").replace(/^-/, "- ")} = 0$, soit $${texSomme([[b, "m"]])} =${b * m}$, donc $m = ${m}$.`,
    };
  },
  () => {
    const a = entier(-6, 6), b = entier(-6, 6), r2 = choix([4, 9, 16, 25, 5, 8, 10, 13, 18, 20]), q = choix(["x", "y", "r"]);
    if (q === "r") return {
      texte: `Le cercle $\\mathcal{C}$ a pour équation $${eqC(a, b, r2)}$. Son rayon (valeur exacte) ?`,
      reponse: rac(r2), competence: "cercle",
      correction: `L'équation est de la forme $(x - x_\\Omega)^2 + (y - y_\\Omega)^2 = r^2$ avec $r^2 = ${r2}$, donc $r = ${racine(r2)}$.`,
    };
    return {
      texte: `Le cercle $\\mathcal{C}$ a pour équation $${eqC(a, b, r2)}$. ${q === "x" ? "Abscisse" : "Ordonnée"} de son centre ?`,
      reponse: valeur(q === "x" ? a : b), competence: "cercle",
      correction: `L'équation est de la forme $(x - x_\\Omega)^2 + (y - y_\\Omega)^2 = r^2$ : le centre est $\\Omega${pt([a, b])}$.`,
    };
  },
  () => {
    const a = entier(-5, 5), b = entier(-5, 5), r2 = choix([1, 4, 9, 16, 25, 36, 2, 5, 10, 13]);
    return {
      texte: `Le cercle $\\mathcal{C}$ a pour équation $${eqCdev(a, b, r2)}$. Son rayon (valeur exacte) ?`,
      reponse: rac(r2), competence: "centreRayon",
      correction: `On complète les carrés : $${eqC(a, b, r2)}$ (on a ajouté $${a * a}$ et $${b * b}$ de chaque côté). Donc $r = ${racine(r2)}$.`,
    };
  },
  () => {
    const a = entier(-6, 6), b = entier(-6, 6), r2 = choix([1, 4, 9, 16, 25, 5, 10]), q = choix([0, 1]);
    return {
      texte: `Le cercle $\\mathcal{C}$ a pour équation $${eqCdev(a, b, r2)}$. ${q === 0 ? "Abscisse" : "Ordonnée"} de son centre ?`,
      reponse: valeur(q === 0 ? a : b), competence: "centreRayon",
      correction: q === 0
        ? `$x^2 ${-2 * a < 0 ? "-" : "+"} ${Math.abs(2 * a)}x = ${carre("x", a)} - ${a * a}$ : l'abscisse du centre est $${a}$.`
        : `$y^2 ${-2 * b < 0 ? "-" : "+"} ${Math.abs(2 * b)}y = ${carre("y", b)} - ${b * b}$ : l'ordonnée du centre est $${b}$.`,
    };
  },
  () => {
    const a = entierNonNul(-6, 6), b = entierNonNul(-6, 6), r = entier(1, 7);
    const g = a * a + b * b - r * r;
    return {
      texte: `Le cercle de centre $\\Omega${pt([a, b])}$ et de rayon $${r}$ a une équation de la forme $x^2 + y^2 + \\alpha x + \\beta y + \\gamma = 0$. Valeur de $\\gamma$ ?`,
      reponse: valeur(g), competence: "cercle",
      correction: `$${eqC(a, b, r * r)}$ ; en développant, le terme constant est $${a * a} + ${b * b} - ${r * r} = ${g}$.`,
    };
  },
  () => {
    const O = v2(-4, 4), r2 = choix([5, 10, 13, 25]), [p, q] = choix(pointsCercle(r2)), sur = choix([true, false]);
    const P = sur ? [O[0] + p, O[1] + q] : [O[0] + p, O[1] + q + choix([-1, 1])];
    const d2 = n2([P[0] - O[0], P[1] - O[1]]);
    return {
      texte: `Le point $P${pt(P)}$ appartient-il au cercle d'équation $${eqC(O[0], O[1], r2)}$ ?`,
      reponse: ouiNon(d2 === r2), competence: "cercle",
      correction: `$(${P[0]} - ${par(O[0])})^2 + (${P[1]} - ${par(O[1])})^2 = ${d2}$, ${d2 === r2 ? "égal" : "différent de"} $${r2}$ : ${d2 === r2 ? "oui" : "non"}.`,
    };
  },
  () => {
    const a = entierNonNul(-3, 3), b = entierNonNul(-8, 8), c = entier(-9, 9);
    return {
      texte: `Abscisse du sommet de la parabole d'équation $y = ${trin(a, b, c)}$ ?`,
      reponse: fraction(-b, 2 * a), competence: "sommet",
      correction: `$x_S = -\\dfrac{b}{2a} = -\\dfrac{${b}}{${2 * a}} = ${texFrac(-b, 2 * a)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-3, 3), al = entier(-4, 4), be = entier(-8, 8);
    const b = -2 * a * al, c = a * al * al + be;
    return {
      texte: `Ordonnée du sommet de la parabole d'équation $y = ${trin(a, b, c)}$ ?`,
      reponse: valeur(be), competence: "sommet",
      correction: `$x_S = -\\dfrac{b}{2a} = ${al}$ et $y_S = ${a === 1 ? "" : a === -1 ? "-" : a}${par(al)}^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)} \\times ${par(al)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${be}$.`,
    };
  },
  () => {
    const a = entierNonNul(-3, 3), b = entierNonNul(-9, 9), c = entier(-9, 9);
    return {
      texte: `La parabole d'équation $y = ${trin(a, b, c)}$ a pour axe de symétrie la droite d'équation $x = k$. Valeur de $k$ ?`,
      reponse: fraction(-b, 2 * a), competence: "parabole",
      correction: `L'axe de symétrie passe par le sommet : $k = -\\dfrac{b}{2a} = ${texFrac(-b, 2 * a)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entier(-6, 6), c = entier(-6, 6);
    return {
      texte: `Le sommet de la parabole d'équation $y = ${trin(a, b, c)}$ est :`,
      reponse: qcm(["son point le plus bas", "son point le plus haut"], a > 0 ? 0 : 1), competence: "parabole",
      correction: `$a = ${a}$ est ${a > 0 ? "positif : la parabole est tournée vers le haut, le sommet est son point le plus bas" : "négatif : la parabole est tournée vers le bas, le sommet est son point le plus haut"}.`,
    };
  },
  () => {
    const n = choix([[3, 4], [4, -3], [1, 2], [2, -1], [1, 1], [1, 3], [6, 8]]).map((x) => x * choix([1, -1]));
    const H = v2(-4, 4), t = entierNonNul(-2, 2), M = [H[0] + t * n[0], H[1] + t * n[1]];
    const c = -(n[0] * H[0] + n[1] * H[1]), d2 = t * t * n2(n), v = n[0] * M[0] + n[1] * M[1] + c;
    return {
      texte: `Distance du point $M${pt(M)}$ à la droite $d : ${eqD(n[0], n[1], c)}$ (valeur exacte) ?`,
      reponse: rac(d2), competence: "distance",
      correction: `Le projeté orthogonal $H$ de $M$ sur $d$ s'écrit $M + k\\vec{n}$ avec $\\vec{n}${col(n)}$ ; $H \\in d$ donne $${v} + ${n2(n)}k = 0$, soit $k = ${-t}$ et $H${pt(H)}$. Donc $MH = \\sqrt{${d2}} = ${racine(d2)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-6, 6), b = entierNonNul(-6, 6), b2 = entierNonNul(-6, 6), c = entier(-9, 9), c2 = entier(-9, 9);
    const t2 = `m x ${b2 < 0 ? "-" : "+"} ${Math.abs(b2) === 1 ? "" : Math.abs(b2)}y ${c2 < 0 ? "-" : "+"} ${Math.abs(c2)} = 0`;
    return {
      texte: `Pour quelle valeur de $m$ les droites $d : ${eqD(a, b, c)}$ et $d' : ${t2}$ sont-elles perpendiculaires ?`,
      reponse: fraction(-b * b2, a), competence: "normal",
      correction: `Elles sont perpendiculaires si et seulement si leurs vecteurs normaux $${col([a, b])}$ et $${col(["m", b2])}$ sont orthogonaux : $${texSomme([[a, "m"]])} +${par(b)} \\times ${par(b2)} = 0$, soit $m = ${texFrac(-b * b2, a)}$.`,
    };
  },
  () => {
    const [t, v, c, k] = choix([
      ["le vecteur $\\vec{n}(a\\,;b)$ est normal à la droite d'équation $ax + by + c = 0$", true, "C'est la propriété du cours.", "normal"],
      ["le vecteur $\\vec{u}(-b\\,;a)$ dirige la droite d'équation $ax + by + c = 0$", true, "Il est orthogonal à $\\vec{n}(a\\,;b)$ : $-ab + ba = 0$.", "equation"],
      ["le vecteur $\\vec{u}(a\\,;b)$ dirige la droite d'équation $ax + by + c = 0$", false, "$(a\\,;b)$ est un vecteur normal ; un vecteur directeur est $(-b\\,;a)$.", "equation"],
      ["deux droites sont perpendiculaires si et seulement si leurs vecteurs normaux sont orthogonaux", true, "Les vecteurs normaux font le même angle que les droites.", "normal"],
      ["$x^2 + y^2 = -4$ est l'équation d'un cercle", false, "Une somme de carrés ne peut pas valoir $-4$ : l'ensemble est vide.", "cercle"],
      ["le cercle de centre $\\Omega(a\\,;b)$ et de rayon $r$ a pour équation $(x - a)^2 + (y - b)^2 = r$", false, "Le second membre est $r^2$.", "cercle"],
      ["la parabole d'équation $y = ax^2 + bx + c$ a pour axe de symétrie la droite d'équation $x = -\\dfrac{b}{2a}$", true, "Cet axe passe par le sommet.", "parabole"],
      ["si $a > 0$, la parabole d'équation $y = ax^2 + bx + c$ est tournée vers le bas", false, "Si $a > 0$, elle est tournée vers le haut.", "parabole"],
      ["le projeté orthogonal de $M$ sur $d$ est le point de $d$ le plus proche de $M$", true, "Par le théorème de Pythagore, $MP^2 = MH^2 + HP^2 \\geqslant MH^2$ pour tout $P \\in d$.", "projete"],
      [`$M$ appartient au cercle de diamètre $[AB]$ si et seulement si $${vec("MA")} \\cdot ${vec("MB")} = 0$`, true, "C'est la caractérisation du cercle de diamètre $[AB]$.", "diametre"],
    ]);
    return { texte: `Vrai ou faux : ${t}.`, reponse: vraiFaux(v), competence: k, correction: c };
  },
  () => {
    let A, B;
    do { A = v2(-5, 5); B = v2(-5, 5); } while (A[0] === B[0] && A[1] === B[1]);
    const q = choix(["x", "y", "r"]), d2 = n2([B[0] - A[0], B[1] - A[1]]);
    if (q === "r") return {
      texte: `$A${pt(A)}$ et $B${pt(B)}$ dans un repère orthonormé. Rayon du cercle de diamètre $[AB]$ (valeur exacte) ?`,
      reponse: expr(`sqrt(${d2})/2`, texDemi(d2)), competence: "diametre",
      correction: `$AB = \\sqrt{${d2}}$ et le rayon vaut $\\dfrac{AB}{2} = ${texDemi(d2)}$.`,
    };
    const i = q === "x" ? 0 : 1;
    return {
      texte: `$A${pt(A)}$ et $B${pt(B)}$ dans un repère orthonormé. ${q === "x" ? "Abscisse" : "Ordonnée"} du centre du cercle de diamètre $[AB]$ ?`,
      reponse: fraction(A[i] + B[i], 2), competence: "diametre",
      correction: `Le centre est le milieu de $[AB]$ : $\\dfrac{${A[i]} + ${par(B[i])}}{2} = ${texFrac(A[i] + B[i], 2)}$.`,
    };
  },
  () => {
    const M = v2(-6, 6), q = choix([0, 1]);
    return {
      texte: `Dans un repère orthonormé, $H$ est le projeté orthogonal de $M${pt(M)}$ sur la droite d'équation $y = x$. ${q === 0 ? "Abscisse" : "Ordonnée"} de $H$ ?`,
      reponse: fraction(M[0] + M[1], 2), competence: "projete",
      correction: `$H(t\\,;t)$ et $${vec("MH")}(t - ${par(M[0])}\\,;t - ${par(M[1])})$ est orthogonal au vecteur directeur $(1\\,;1)$ : $2t - ${par(M[0] + M[1])} = 0$, d'où $t = ${texFrac(M[0] + M[1], 2)}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entierNonNul(-5, 5), b = entierNonNul(-5, 5), A = v2(-4, 4), c = -(a * A[0] + b * A[1]);
    const k = entierNonNul(-2, 2), sur = choix([true, false]);
    const B = sur ? [A[0] - k * b, A[1] + k * a] : [A[0] - k * b + 1, A[1] + k * a];
    const vB = a * B[0] + b * B[1] + c;
    return {
      titre: "Droite de vecteur normal donné",
      enonce: `Dans un repère orthonormé, $d$ est la droite passant par $A${pt(A)}$ et de vecteur normal $\\vec{n}${col([a, b])}$.`,
      questions: [
        { texte: `$d$ a une équation de la forme $${formeD(a, b)}$. Valeur de $c$ :`, reponse: valeur(c), competence: "eqNormale", correction: `$M(x\\,;y) \\in d \\iff ${vec("AM")} \\cdot \\vec{n} = 0 \\iff ${a}(x - ${par(A[0])}) + ${par(b)}(y - ${par(A[1])}) = 0$, soit $${eqD(a, b, c)}$ : $c = ${c}$.` },
        { texte: `Le vecteur $\\vec{u}${col([-b, "m"])}$ dirige $d$. Valeur de $m$ :`, reponse: valeur(a), competence: "equation", correction: `Un vecteur directeur de $d$ est $(-b\\,;a) = ${col([-b, a])}$ : $m = ${a}$.` },
        { texte: "Ordonnée du point d'intersection de $d$ avec l'axe des ordonnées :", reponse: fraction(-c, b), competence: "equation", correction: `On pose $x = 0$ : $${texSomme([[b, "y"], [c, ""]])} = 0$, d'où $y = ${texFrac(-c, b)}$.` },
        { texte: `Le point $B${pt(B)}$ appartient-il à $d$ ?`, reponse: ouiNon(vB === 0), competence: "equation", correction: `$${par(a)} \\times ${par(B[0])} + ${par(b)} \\times ${par(B[1])} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${vB}$ : ${vB === 0 ? "oui" : "non"}.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const a = entierNonNul(-5, 5), b = entierNonNul(-5, 5), r = 5, sur = choix([true, false]);
    const [p, q] = choix(pointsCercle(25).filter((u) => u[0] && u[1]));
    const P = sur ? [a + p, b + q] : [a + p, b + q + choix([-1, 1])];
    const d2 = n2([P[0] - a, P[1] - b]);
    return {
      titre: "Cercle défini par son centre et son rayon",
      enonce: `Dans un repère orthonormé, $\\mathcal{C}$ est le cercle de centre $\\Omega${pt([a, b])}$ et de rayon $${r}$.`,
      questions: [
        { texte: "Une équation de $\\mathcal{C}$ est $(x - \\alpha)^2 + (y - \\beta)^2 = k$. Valeur de $k$ :", reponse: valeur(25), competence: "cercle", correction: `$M \\in \\mathcal{C} \\iff \\Omega M^2 = r^2$, soit $${eqC(a, b, 25)}$ : $k = 25$.` },
        { texte: "En développant, on obtient $x^2 + y^2 + \\alpha x + \\beta y + \\gamma = 0$. Valeur de $\\gamma$ :", reponse: valeur(a * a + b * b - 25), competence: "cercle", correction: `$${eqCdev(a, b, 25)}$ : $\\gamma = ${a * a} + ${b * b} - 25 = ${a * a + b * b - 25}$.` },
        { texte: `Le point $P${pt(P)}$ appartient-il à $\\mathcal{C}$ ?`, reponse: ouiNon(d2 === 25), competence: "cercle", correction: `$\\Omega P^2 = ${par(P[0] - a)}^2 + ${par(P[1] - b)}^2 = ${d2}$ : ${d2 === 25 ? "oui" : "non, ce n'est pas $25$"}.` },
        { texte: `Plus grande ordonnée d'un point de $\\mathcal{C}$ d'abscisse $${a}$ :`, reponse: valeur(b + 5), competence: "cercle", correction: `Avec $x = ${a}$ : $${carre("y", b)} = 25$, donc $y = ${b} - 5$ ou $y = ${b} + 5$ ; la plus grande est $${b + 5}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entierNonNul(-5, 5), b = entierNonNul(-5, 5), r2 = choix([1, 4, 9, 16, 25, 36, 2, 5, 10, 13, 20]);
    return {
      titre: "Centre et rayon par complétion du carré",
      enonce: `Dans un repère orthonormé, on considère l'ensemble $\\mathcal{C}$ des points $M(x\\,;y)$ tels que $${eqCdev(a, b, r2)}$.`,
      questions: [
        { texte: `$x^2 ${-2 * a < 0 ? "-" : "+"} ${Math.abs(2 * a)}x = (x - \\alpha)^2 - k$. Valeur de $k$ :`, reponse: valeur(a * a), competence: "centreRayon", correction: `$x^2 ${-2 * a < 0 ? "-" : "+"} ${Math.abs(2 * a)}x = ${carre("x", a)} - ${a * a}$ : $k = ${a * a}$.` },
        { texte: "Abscisse du centre de $\\mathcal{C}$ :", reponse: valeur(a), competence: "centreRayon", correction: `On complète aussi $y^2 ${-2 * b < 0 ? "-" : "+"} ${Math.abs(2 * b)}y = ${carre("y", b)} - ${b * b}$ ; l'équation devient $${eqC(a, b, r2)}$. Le centre a pour abscisse $${a}$.` },
        { texte: "Ordonnée du centre de $\\mathcal{C}$ :", reponse: valeur(b), competence: "centreRayon", correction: `D'après $${eqC(a, b, r2)}$, l'ordonnée du centre est $${b}$.` },
        { texte: "Rayon de $\\mathcal{C}$ (valeur exacte) :", reponse: rac(r2), competence: "centreRayon", correction: `$r^2 = ${r2}$, donc $r = ${racine(r2)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entierNonNul(-3, 3), al = entierNonNul(-4, 4), be = entier(-8, 8);
    const b = -2 * a * al, c = a * al * al + be;
    return {
      titre: "Sommet et axe d'une parabole",
      enonce: `Dans un repère orthonormé, $\\mathcal{P}$ est la parabole d'équation $y = ${trin(a, b, c)}$.`,
      questions: [
        { texte: "Abscisse du sommet $S$ de $\\mathcal{P}$ :", reponse: valeur(al), competence: "sommet", correction: `$x_S = -\\dfrac{b}{2a} = -\\dfrac{${b}}{${2 * a}} = ${al}$.` },
        { texte: "Ordonnée de $S$ :", reponse: valeur(be), competence: "sommet", correction: `$y_S = ${a === 1 ? "" : a === -1 ? "-" : a}${par(al)}^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)} \\times ${par(al)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${be}$.` },
        { texte: "Le sommet $S$ est :", reponse: qcm(["le point le plus bas de la parabole", "le point le plus haut de la parabole"], a > 0 ? 0 : 1), competence: "parabole", correction: `$a = ${a}$ est ${a > 0 ? "positif : parabole tournée vers le haut, $S$ est le point le plus bas" : "négatif : parabole tournée vers le bas, $S$ est le point le plus haut"}.` },
        { texte: `$\\mathcal{P}$ coupe l'axe des ordonnées en $(0\\,;${c})$. Abscisse de l'autre point de $\\mathcal{P}$ d'ordonnée $${c}$ :`, reponse: valeur(2 * al), competence: "parabole", correction: `Ce point est le symétrique de $(0\\,;${c})$ par rapport à l'axe de symétrie $x = ${al}$ : son abscisse est $2 \\times ${par(al)} = ${2 * al}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    let A, B;
    do { A = v2(-5, 5); B = v2(-5, 5); } while (A[0] === B[0] || A[1] === B[1]);
    const d2 = n2([B[0] - A[0], B[1] - A[1]]), g = A[0] * B[0] + A[1] * B[1];
    const C = choix([[A[0], B[1]], [B[0], A[1]], v2(-5, 5)]);
    const pc = (A[0] - C[0]) * (B[0] - C[0]) + (A[1] - C[1]) * (B[1] - C[1]);
    return {
      titre: "Cercle de diamètre [AB]",
      enonce: `Dans un repère orthonormé, $A${pt(A)}$ et $B${pt(B)}$. On note $\\mathcal{C}$ le cercle de diamètre $[AB]$ ; un point $M(x\\,;y)$ est sur $\\mathcal{C}$ si et seulement si $${vec("MA")} \\cdot ${vec("MB")} = 0$.`,
      questions: [
        { texte: `En développant $${vec("MA")} \\cdot ${vec("MB")} = 0$, on obtient $x^2 + y^2 + \\alpha x + \\beta y + \\gamma = 0$. Valeur de $\\gamma$ :`, reponse: valeur(g), competence: "diametre", correction: `$(${A[0]} - x)(${B[0]} - x) + (${A[1]} - y)(${B[1]} - y) = 0$ ; le terme constant est $${par(A[0])} \\times ${par(B[0])} + ${par(A[1])} \\times ${par(B[1])} = ${g}$.` },
        { texte: "Abscisse du centre de $\\mathcal{C}$ :", reponse: fraction(A[0] + B[0], 2), competence: "diametre", correction: `Le centre est le milieu $I$ de $[AB]$ : $x_I = \\dfrac{${A[0]} + ${par(B[0])}}{2} = ${texFrac(A[0] + B[0], 2)}$.` },
        { texte: "Ordonnée du centre de $\\mathcal{C}$ :", reponse: fraction(A[1] + B[1], 2), competence: "diametre", correction: `$y_I = \\dfrac{${A[1]} + ${par(B[1])}}{2} = ${texFrac(A[1] + B[1], 2)}$.` },
        { texte: "Rayon de $\\mathcal{C}$ (valeur exacte) :", reponse: expr(`sqrt(${d2})/2`, texDemi(d2)), competence: "diametre", correction: `$AB = \\sqrt{${d2}}$, donc $r = \\dfrac{AB}{2} = ${texDemi(d2)}$.` },
        { texte: `Le point $C${pt(C)}$ appartient-il à $\\mathcal{C}$ ?`, reponse: ouiNon(pc === 0), competence: "diametre", correction: `$${vec("CA")} \\cdot ${vec("CB")} = ${par(A[0] - C[0])} \\times ${par(B[0] - C[0])} + ${par(A[1] - C[1])} \\times ${par(B[1] - C[1])} = ${pc}$ : ${pc === 0 ? "oui" : "non"}.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    let A, B, C, u, v;
    do {
      A = v2(-4, 4); B = v2(-4, 4); C = v2(-4, 4);
      u = B[0] - A[0]; v = B[1] - A[1];
    } while (!u || !v || u * (C[1] - A[1]) - v * (C[0] - A[0]) === 0);
    const c = -(u * C[0] + v * C[1]), cm = -(u * (A[0] + B[0]) + v * (A[1] + B[1]));
    return {
      titre: "Hauteur et médiatrice dans un triangle",
      enonce: `Dans un repère orthonormé, on considère le triangle $ABC$ avec $A${pt(A)}$, $B${pt(B)}$ et $C${pt(C)}$. On note $h$ la hauteur issue de $C$ et $\\Delta$ la médiatrice de $[AB]$.`,
      questions: [
        { texte: `$${vec("AB")}$ est normal à $h$, qui a donc une équation de la forme $${formeD(u, v)}$. Valeur de $c$ :`, reponse: valeur(c), competence: "eqNormale", correction: `$${vec("AB")}${col([u, v])}$ ; $C \\in h$ : $${par(u)} \\times ${par(C[0])} + ${par(v)} \\times ${par(C[1])} + c = 0$, donc $c = ${c}$.` },
        { texte: `Le point $D(m\\,;${C[1] + u})$ appartient à $h$. Valeur de $m$ :`, reponse: valeur(C[0] - v), competence: "equation", correction: `$${texSomme([[u, "m"]])} ${v < 0 ? "-" : "+"} ${Math.abs(v)} \\times ${par(C[1] + u)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = 0$ donne $m = ${C[0] - v}$ (on retrouve $D = C + \\vec{w}$ avec $\\vec{w}${col([-v, u])}$ directeur de $h$).` },
        { texte: `$\\Delta$ passe par le milieu $I$ de $[AB]$ et a pour vecteur normal $2${vec("AB")}$. Elle a une équation de la forme $${formeD(2 * u, 2 * v, "c'")}$. Valeur de $c'$ :`, reponse: valeur(cm), competence: "eqNormale", correction: `$I\\left(${texFrac(A[0] + B[0], 2)}\\,;${texFrac(A[1] + B[1], 2)}\\right)$ et $${2 * u} \\times x_I + ${par(2 * v)} \\times y_I + c' = 0$, soit $c' = -(${par(u)} \\times ${par(A[0] + B[0])} + ${par(v)} \\times ${par(A[1] + B[1])}) = ${cm}$.` },
        { texte: "Les droites $h$ et $\\Delta$ sont :", reponse: qcmMelange("parallèles", "perpendiculaires", "sécantes non perpendiculaires"), competence: "normal", correction: `Elles ont des vecteurs normaux colinéaires ($${vec("AB")}$ et $2${vec("AB")}$) : elles sont parallèles (éventuellement confondues si $CA = CB$).` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entierNonNul(-3, 3), b = entierNonNul(-3, 3), H = v2(-4, 4), t = entierNonNul(-2, 2);
    const M = [H[0] + t * a, H[1] + t * b], c = -(a * H[0] + b * H[1]);
    const cp = -(b * M[0] - a * M[1]), val = a * M[0] + b * M[1] + c, d2 = t * t * (a * a + b * b);
    return {
      titre: "Projeté orthogonal et distance à une droite",
      enonce: `Dans un repère orthonormé, $d$ est la droite d'équation $${eqD(a, b, c)}$ et $M${pt(M)}$. On note $H$ le projeté orthogonal de $M$ sur $d$.`,
      questions: [
        { texte: `La perpendiculaire $\\Delta$ à $d$ passant par $M$ a une équation de la forme $${formeD(b, -a, "c'")}$. Valeur de $c'$ :`, reponse: valeur(cp), competence: "eqNormale", correction: `Un vecteur directeur de $d$, $${col([-b, a])}$, est normal à $\\Delta$, donc aussi $${col([b, -a])}$. $M \\in \\Delta$ : $${par(b)} \\times ${par(M[0])} - ${par(a)} \\times ${par(M[1])} + c' = 0$, donc $c' = ${cp}$.` },
        { texte: "Abscisse de $H$ :", reponse: valeur(H[0]), competence: "projete", correction: `$H = M + k\\vec{n}$ avec $\\vec{n}${col([a, b])}$ : $H(${M[0]} ${a < 0 ? "-" : "+"} ${Math.abs(a)}k\\,;${M[1]} ${b < 0 ? "-" : "+"} ${Math.abs(b)}k)$. $H \\in d$ donne $${val} + ${a * a + b * b}k = 0$, soit $k = ${-t}$, d'où $x_H = ${H[0]}$.` },
        { texte: "Ordonnée de $H$ :", reponse: valeur(H[1]), competence: "projete", correction: `$y_H = ${M[1]} + ${par(b)} \\times ${par(-t)} = ${H[1]}$.` },
        { texte: "Distance du point $M$ à la droite $d$ (valeur exacte) :", reponse: rac(d2), competence: "distance", correction: `C'est $MH$ : $${vec("MH")}${col([H[0] - M[0], H[1] - M[1]])}$, donc $MH = \\sqrt{${d2}} = ${racine(d2)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const O = v2(-3, 3), r2 = choix([5, 10, 13, 25]), [p, q] = choix(pointsCercle(r2).filter((u) => u[0] && u[1]));
    const T = [O[0] + p, O[1] + q], c = -(p * T[0] + q * T[1]);
    return {
      titre: "Tangente à un cercle",
      enonce: `Dans un repère orthonormé, $\\mathcal{C}$ est le cercle d'équation $${eqC(O[0], O[1], r2)}$, de centre $\\Omega$, et $T${pt(T)}$.`,
      questions: [
        { texte: "$\\Omega T^2 = \\dots$", reponse: valeur(r2), competence: "cercle", correction: `$\\Omega${pt(O)}$ et $\\Omega T^2 = ${par(p)}^2 + ${par(q)}^2 = ${r2}$ : $T$ est bien sur $\\mathcal{C}$.` },
        { texte: `La tangente $\\mathcal{T}$ à $\\mathcal{C}$ en $T$ est perpendiculaire à $(\\Omega T)$ ; elle a une équation de la forme $${formeD(p, q)}$. Valeur de $c$ :`, reponse: valeur(c), competence: "eqNormale", correction: `$${vec("\\Omega T")}${col([p, q])}$ est normal à $\\mathcal{T}$ et $T \\in \\mathcal{T}$ : $${par(p)} \\times ${par(T[0])} + ${par(q)} \\times ${par(T[1])} + c = 0$, donc $c = ${c}$.` },
        { texte: "Ordonnée du point d'intersection de $\\mathcal{T}$ avec l'axe des ordonnées :", reponse: fraction(-c, q), competence: "equation", correction: `Avec $x = 0$ : $${texSomme([[q, "y"], [c, ""]])} = 0$, donc $y = ${texFrac(-c, q)}$.` },
        { texte: "Distance du centre $\\Omega$ à la droite $\\mathcal{T}$ (valeur exacte) :", reponse: rac(r2), competence: "distance", correction: `Le projeté orthogonal de $\\Omega$ sur $\\mathcal{T}$ est $T$, donc la distance vaut $\\Omega T = ${racine(r2)}$, le rayon.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const O = v2(-3, 3), r2 = choix([10, 13, 25, 50]), P = pointsCercle(r2);
    let i, j, k;
    do { i = entier(0, P.length - 1); j = entier(0, P.length - 1); k = entier(0, P.length - 1); } while (i === j || j === k || i === k);
    const [A, B, C] = [P[i], P[j], P[k]].map((w) => [O[0] + w[0], O[1] + w[1]]);
    const u = [B[0] - A[0], B[1] - A[1]], w = [C[0] - A[0], C[1] - A[1]];
    const c1 = -(u[0] * (A[0] + B[0]) + u[1] * (A[1] + B[1])), c2 = -(w[0] * (A[0] + C[0]) + w[1] * (A[1] + C[1]));
    return {
      titre: "Cercle circonscrit à un triangle",
      enonce: `Dans un repère orthonormé, $A${pt(A)}$, $B${pt(B)}$ et $C${pt(C)}$. On cherche le centre $\\Omega$ du cercle circonscrit au triangle $ABC$, intersection des médiatrices $\\Delta_1$ de $[AB]$ et $\\Delta_2$ de $[AC]$.`,
      questions: [
        { texte: `$\\Delta_1$ a pour vecteur normal $2${vec("AB")}$ ; une équation est de la forme $${formeD(2 * u[0], 2 * u[1])}$. Valeur de $c$ :`, reponse: valeur(c1), competence: "eqNormale", correction: `$\\Delta_1$ passe par le milieu de $[AB]$, $\\left(${texFrac(A[0] + B[0], 2)}\\,;${texFrac(A[1] + B[1], 2)}\\right)$, d'où $c = -(${par(u[0])} \\times ${par(A[0] + B[0])} + ${par(u[1])} \\times ${par(A[1] + B[1])}) = ${c1}$.` },
        { texte: `$\\Delta_2$ a pour vecteur normal $2${vec("AC")}$ ; une équation est de la forme $${formeD(2 * w[0], 2 * w[1], "c'")}$. Valeur de $c'$ :`, reponse: valeur(c2), competence: "eqNormale", correction: `$\\Delta_2$ passe par le milieu de $[AC]$, $\\left(${texFrac(A[0] + C[0], 2)}\\,;${texFrac(A[1] + C[1], 2)}\\right)$, d'où $c' = ${c2}$.` },
        { texte: "Abscisse de $\\Omega$ :", reponse: valeur(O[0]), competence: "normal", correction: `On résout le système $${eqD(2 * u[0], 2 * u[1], c1)}$ et $${eqD(2 * w[0], 2 * w[1], c2)}$ : $\\Omega${pt(O)}$, donc $x_\\Omega = ${O[0]}$.` },
        { texte: "Ordonnée de $\\Omega$ :", reponse: valeur(O[1]), competence: "normal", correction: `$y_\\Omega = ${O[1]}$ (on vérifie que $\\Omega${pt(O)}$ satisfait les deux équations).` },
        { texte: "Rayon du cercle circonscrit (valeur exacte) :", reponse: rac(r2), competence: "cercle", correction: `$\\Omega A^2 = ${par(A[0] - O[0])}^2 + ${par(A[1] - O[1])}^2 = ${r2}$, donc $r = ${racine(r2)}$ ; le cercle a pour équation $${eqC(O[0], O[1], r2)}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    let p, q;
    do { p = entier(-3, 3); q = entier(-3, 3); } while (!p || !q);
    const A = v2(-3, 3), k = entierNonNul(-3, 3), s = entier(-2, 3), m = entierNonNul(-2, 2);
    const B = [A[0] + k * p, A[1] + k * q], H = [A[0] + s * p, A[1] + s * q], C = [H[0] - m * q, H[1] + m * p];
    const c = q * A[0] - p * A[1], N = p * p + q * q;
    return {
      titre: "Distance d'un point à une droite et aire d'un triangle",
      enonce: `Dans un repère orthonormé, $A${pt(A)}$, $B${pt(B)}$ et $C${pt(C)}$. On note $H$ le projeté orthogonal de $C$ sur la droite $(AB)$.`,
      questions: [
        { texte: `$(AB)$ a une équation de la forme $${formeD(-q, p)}$. Valeur de $c$ :`, reponse: valeur(c), competence: "equation", correction: `$${vec("AB")}${col([k * p, k * q])}$ est colinéaire à $${col([p, q])}$, donc $${col([-q, p])}$ est normal à $(AB)$. $A \\in (AB)$ : $c = ${par(q)} \\times ${par(A[0])} - ${par(p)} \\times ${par(A[1])} = ${c}$.` },
        { texte: "Abscisse de $H$ :", reponse: valeur(H[0]), competence: "projete", correction: `$H = A + t\\vec{u}$ avec $\\vec{u}${col([p, q])}$, et $${vec("CH")} \\cdot \\vec{u} = 0$. Comme $${vec("AC")} \\cdot \\vec{u} = ${(C[0] - A[0]) * p + (C[1] - A[1]) * q}$ et $\\|\\vec{u}\\|^2 = ${N}$, on obtient $t = ${s}$, d'où $x_H = ${H[0]}$.` },
        { texte: "Ordonnée de $H$ :", reponse: valeur(H[1]), competence: "projete", correction: `$y_H = ${A[1]} + ${par(s)} \\times ${par(q)} = ${H[1]}$.` },
        { texte: "Distance de $C$ à la droite $(AB)$ (valeur exacte) :", reponse: rac(m * m * N), competence: "distance", correction: `$${vec("HC")}${col([C[0] - H[0], C[1] - H[1]])}$, donc $CH = \\sqrt{${m * m * N}} = ${racine(m * m * N)}$.` },
        { texte: "Aire du triangle $ABC$ :", reponse: fraction(Math.abs(k * m) * N, 2), competence: "distance", correction: `$AB = \\sqrt{${k * k * N}}$ et l'aire vaut $\\dfrac{AB \\times CH}{2} = \\dfrac{\\sqrt{${k * k * N}} \\times \\sqrt{${m * m * N}}}{2} = \\dfrac{${Math.abs(k * m) * N}}{2} = ${texFrac(Math.abs(k * m) * N, 2)}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
