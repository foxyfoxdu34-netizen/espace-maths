// Banque d'exercices interactifs : Terminale, Représentations paramétriques et équations cartésiennes.
import { entier, entierNonNul, choix, texFrac, texSomme, expr, valeur, fraction, qcm, qcmMelange, par } from "../outils.js";
import { vecteur, vecteurNonNul, plus, moins, fois, scal, norme2, colineaires, col, pt, NOMS, racine } from "../geometrie.js";

const competences = {
  rep: { libelle: "Représentation paramétrique d'une droite", partie: "Cours", titre: "1. Représentation paramétrique" },
  cartesienne: { libelle: "Équation cartésienne d'un plan", partie: "Cours", titre: "2. Équation cartésienne" },
  positions: { libelle: "Positions relatives par le calcul", partie: "Cours", titre: "3. Positions relatives" },
  projete: { libelle: "Projeté orthogonal d'un point", partie: "Cours", titre: "4. Projeté orthogonal" },
  detRep: { libelle: "Déterminer une représentation paramétrique", partie: "Fiches méthodes", titre: "Déterminer une représentation" },
  detEq: { libelle: "Déterminer une équation de plan", partie: "Fiches méthodes", titre: "Déterminer une équation" },
  intersection: { libelle: "Intersection droite-plan", partie: "Fiches méthodes", titre: "Trouver l'intersection" },
  distance: { libelle: "Distance d'un point à un plan", partie: "Fiches méthodes", titre: "Projeté orthogonal et distance" },
};
const T = ["t"];
// Système paramétrique {x = a + ut, …}
const sys = (A, u, p = "t") => `\\begin{cases} x = ${texSomme([[A[0], ""], [u[0], p]])} \\\\ y = ${texSomme([[A[1], ""], [u[1], p]])} \\\\ z = ${texSomme([[A[2], ""], [u[2], p]])} \\end{cases}`.replace(/= 0 ([+-]) /g, (m, s) => (s === "-" ? "= -" : "= "));
const plan = (n, d) => `${texSomme([[n[0], "x"], [n[1], "y"], [n[2], "z"], [d, ""]])} = 0`;

const automatismes = [
  () => {
    const A = vecteur(), u = vecteurNonNul(-4, 4), t = entierNonNul(-3, 3), i = entier(0, 2);
    return {
      texte: `$\\mathcal{D} : ${sys(A, u)}$ ($t \\in \\mathbb{R}$). Coordonnée en $${NOMS[i]}$ du point de paramètre $t = ${t}$ ?`,
      reponse: valeur(A[i] + t * u[i]), competence: "rep",
      correction: `$${NOMS[i]} = ${A[i]} + ${par(u[i])} \\times ${par(t)} = ${A[i] + t * u[i]}$.`,
    };
  },
  () => {
    const A = vecteur(), u = vecteurNonNul(-4, 4), i = entier(0, 2);
    return {
      texte: `$\\mathcal{D} : ${sys(A, u)}$. Coordonnée en $${NOMS[i]}$ d'un vecteur directeur (celui qu'on lit sur le système) ?`,
      reponse: valeur(u[i]), competence: "rep",
      correction: `On lit les coefficients de $t$ : $\\vec{u}${col(u)}$.`,
    };
  },
  () => {
    const A = vecteur(), u = vecteurNonNul(-3, 3), t = entierNonNul(-3, 3), sur = choix([true, false]);
    let M = plus(A, fois(t, u));
    if (!sur) { M = [...M]; M[entier(0, 2)] += choix([-1, 1, 2]); }
    // test d'appartenance
    let ts = null, ok = true;
    for (let i = 0; i < 3; i++) {
      if (u[i] === 0) { if (M[i] !== A[i]) ok = false; continue; }
      const ti = (M[i] - A[i]) / u[i];
      if (ts === null) ts = ti; else if (Math.abs(ti - ts) > 1e-9) ok = false;
    }
    return {
      texte: `$\\mathcal{D} : ${sys(A, u)}$. Le point $M${pt(M)}$ appartient-il à $\\mathcal{D}$ ?`,
      reponse: qcm(["oui", "non"], ok ? 0 : 1), competence: "rep",
      correction: ok ? `Les trois équations donnent la même valeur $t = ${ts}$ : $M \\in \\mathcal{D}$.` : "On ne trouve pas une même valeur de $t$ pour les trois coordonnées : $M \\notin \\mathcal{D}$.",
    };
  },
  () => {
    const n = vecteurNonNul(-4, 4), A = vecteur();
    return {
      texte: `Le plan $\\mathcal{P}$ passe par $A${pt(A)}$ et a pour vecteur normal $\\vec{n}${col(n)}$. Son équation est $${texSomme([[n[0], "x"], [n[1], "y"], [n[2], "z"]])} + d = 0$. Que vaut $d$ ?`,
      reponse: valeur(-scal(n, A)), competence: "detEq",
      correction: `$A \\in \\mathcal{P}$ : $${n.map((x, i) => `${par(x)} \\times ${par(A[i])}`).join(" + ")} + d = 0$, donc $d = ${-scal(n, A)}$.`,
    };
  },
  () => {
    const n = vecteurNonNul(-5, 5), d = entier(-9, 9), i = entier(0, 2);
    return {
      texte: `$\\mathcal{P} : ${plan(n, d)}$. Coordonnée en $${NOMS[i]}$ d'un vecteur normal (celui qu'on lit sur l'équation) ?`,
      reponse: valeur(n[i]), competence: "cartesienne",
      correction: `Les coefficients de $x$, $y$, $z$ donnent $\\vec{n}${col(n)}$.`,
    };
  },
  () => {
    const n = vecteurNonNul(-4, 4), M = vecteur(-4, 4), sur = choix([true, false]);
    const d = -scal(n, M) + (sur ? 0 : choix([-2, -1, 1, 3]));
    const v = scal(n, M) + d;
    return {
      texte: `Le point $M${pt(M)}$ appartient-il au plan $${plan(n, d)}$ ?`,
      reponse: qcm(["oui", "non"], v === 0 ? 0 : 1), competence: "cartesienne",
      correction: `On remplace : $${n.map((x, i) => `${par(x)} \\times ${par(M[i])}`).join(" + ")} ${d < 0 ? "-" : "+"} ${Math.abs(d)} = ${v}$ ${v === 0 ? "$= 0$ : oui." : "$\\neq 0$ : non."}`.replace("$ $= 0$", " = 0$").replace("$ $\\neq 0$", " \\neq 0$"),
    };
  },
  () => {
    const A = vecteur(-4, 4), u = vecteurNonNul(-3, 3), n = vecteurNonNul(-3, 3);
    const nu = scal(n, u);
    if (nu === 0) return automatismes[6]();
    const t0 = entierNonNul(-3, 3), H = plus(A, fois(t0, u)), d = -scal(n, H);
    return {
      texte: `$\\mathcal{D} : ${sys(A, u)}$ et $\\mathcal{P} : ${plan(n, d)}$. Pour quelle valeur de $t$ le point de $\\mathcal{D}$ est-il dans $\\mathcal{P}$ ?`,
      reponse: valeur(t0), competence: "intersection",
      correction: `On remplace $x$, $y$, $z$ dans l'équation de $\\mathcal{P}$ : $${nu}t ${scal(n, A) + d < 0 ? "-" : "+"} ${Math.abs(scal(n, A) + d)} = 0$, donc $t = ${t0}$.`,
    };
  },
  () => {
    const n = vecteurNonNul(-3, 3), u0 = vecteurNonNul(-3, 3), par_ = choix([true, false]);
    let u = u0;
    if (par_) { const w = [n[1], -n[0], 0]; u = w.every((x) => !x) ? [0, n[2], -n[1]] : w; }
    const s = scal(n, u);
    return {
      texte: `Une droite de vecteur directeur $\\vec{u}${col(u)}$ et le plan $${plan(n, entier(-5, 5))}$ : la droite est-elle parallèle au plan ?`,
      reponse: qcm(["oui", "non"], s === 0 ? 0 : 1), competence: "positions",
      correction: `$\\vec{n} \\cdot \\vec{u} = ${s}$ : ${s === 0 ? "$\\vec{u}$ est orthogonal à $\\vec{n}$, la droite est parallèle au plan." : "non nul, la droite coupe le plan."}`,
    };
  },
  () => {
    const n = vecteurNonNul(-3, 3), k = choix([-2, 2, 3]), para = choix([true, false]);
    let m = fois(k, n);
    if (!para) { m = [...m]; m[entier(0, 2)] += 1; }
    const c = colineaires(n, m);
    return {
      texte: `Les plans $${plan(n, entier(-5, 5))}$ et $${plan(m, entier(-5, 5))}$ sont-ils parallèles ?`,
      reponse: qcm(["oui", "non"], c ? 0 : 1), competence: "positions",
      correction: c ? "Leurs vecteurs normaux sont colinéaires : les plans sont parallèles (ou confondus)." : "Leurs vecteurs normaux ne sont pas colinéaires : les plans sont sécants selon une droite.",
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const A = vecteur(), u = vecteurNonNul(-4, 4), B = plus(A, u), t = entierNonNul(-3, 3), i = entier(0, 2);
    return {
      titre: "Représentation paramétrique d'une droite (AB)",
      enonce: `$A${pt(A)}$ et $B${pt(B)}$. On note $\\mathcal{D}$ la droite $(AB)$, paramétrée par $M = A + t\\,\\overrightarrow{AB}$.`,
      questions: [
        ...[0, 1, 2].map((j) => ({ texte: `Coordonnée en $${NOMS[j]}$ de $\\overrightarrow{AB}$ :`, reponse: valeur(u[j]), competence: "detRep", correction: `$${B[j]} - ${par(A[j])} = ${u[j]}$.` })),
        { texte: `Dans la représentation, $${NOMS[i]} = \\dots$ (en fonction de $t$)`, reponse: expr(`${A[i]}+(${u[i]})*t`, texSomme([[A[i], ""], [u[i], "t"]]).replace(/^0 ([+-]) /, (m, s) => (s === "-" ? "-" : "")), T), competence: "detRep", correction: `$\\mathcal{D} : ${sys(A, u)}$.` },
        { texte: `Coordonnée en $${NOMS[i]}$ du point de paramètre $t = ${t}$ :`, reponse: valeur(A[i] + t * u[i]), competence: "rep", correction: `$${A[i]} + ${par(u[i])} \\times ${par(t)} = ${A[i] + t * u[i]}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = vecteurNonNul(-4, 4), A = vecteur(), B = vecteur(), d = -scal(n, A);
    const vB = scal(n, B) + d;
    return {
      titre: "Équation cartésienne d'un plan",
      enonce: `$\\mathcal{P}$ passe par $A${pt(A)}$ et admet $\\vec{n}${col(n)}$ comme vecteur normal.`,
      questions: [
        { texte: `$\\mathcal{P}$ a une équation $${texSomme([[n[0], "x"], [n[1], "y"], [n[2], "z"]])} + d = 0$. $d = \\dots$`, reponse: valeur(d), competence: "detEq", correction: `$\\vec{n} \\cdot \\overrightarrow{AM} = 0$ ; avec $M = A$ : $d = -(${n.map((x, i) => `${par(x)} \\times ${par(A[i])}`).join(" + ")}) = ${d}$.` },
        { texte: `Le point $B${pt(B)}$ appartient-il à $\\mathcal{P}$ ?`, reponse: qcm(["oui", "non"], vB === 0 ? 0 : 1), competence: "cartesienne", correction: `En remplaçant les coordonnées de $B$ : on obtient $${vB}$${vB === 0 ? " : $B \\in \\mathcal{P}$." : " $\\neq 0$ : $B \\notin \\mathcal{P}$."}` },
        { texte: "Valeur de $d'$ pour que le plan d'équation " + `$${texSomme([[n[0], "x"], [n[1], "y"], [n[2], "z"]])} + d' = 0$` + " passe par $B$ :", reponse: valeur(-scal(n, B)), competence: "detEq", correction: `$d' = -(${n.map((x, i) => `${par(x)} \\times ${par(B[i])}`).join(" + ")}) = ${-scal(n, B)}$ (plan parallèle à $\\mathcal{P}$ passant par $B$).` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const A = vecteur(-4, 4), u = vecteurNonNul(-3, 3), n = vecteurNonNul(-3, 3);
    const nu = scal(n, u);
    if (nu === 0) return this.creer();
    const t0 = entierNonNul(-3, 3), H = plus(A, fois(t0, u)), d = -scal(n, H);
    return {
      titre: "Intersection d'une droite et d'un plan",
      enonce: `$\\mathcal{D} : ${sys(A, u)}$ ($t \\in \\mathbb{R}$) et $\\mathcal{P} : ${plan(n, d)}$.`,
      questions: [
        { texte: "$\\vec{n} \\cdot \\vec{u} = \\dots$ (avec $\\vec{n}$ normal à $\\mathcal{P}$, $\\vec{u}$ directeur de $\\mathcal{D}$)", reponse: valeur(nu), competence: "positions", correction: `$\\vec{n}${col(n)}$, $\\vec{u}${col(u)}$ : $\\vec{n} \\cdot \\vec{u} = ${nu} \\neq 0$, donc $\\mathcal{D}$ coupe $\\mathcal{P}$.` },
        { texte: "Valeur du paramètre $t$ du point d'intersection :", reponse: valeur(t0), competence: "intersection", correction: `En remplaçant : $${nu}t ${scal(n, A) + d < 0 ? "-" : "+"} ${Math.abs(scal(n, A) + d)} = 0$, donc $t = ${t0}$.` },
        ...[0, 1, 2].map((i) => ({ texte: `Coordonnée en $${NOMS[i]}$ du point d'intersection :`, reponse: valeur(H[i]), competence: "intersection", correction: `$${NOMS[i]} = ${A[i]} + ${par(u[i])} \\times ${par(t0)} = ${H[i]}$.` })),
      ],
    };
  } },
  { niveau: 4, creer() {
    const n = vecteurNonNul(-3, 3), H = vecteur(-3, 3), t0 = entierNonNul(-2, 2);
    const M = plus(H, fois(-t0, n)), d = -scal(n, H);
    const dist2 = t0 * t0 * norme2(n);
    return {
      titre: "Projeté orthogonal sur un plan et distance",
      enonce: `$\\mathcal{P} : ${plan(n, d)}$ et $M${pt(M)}$. La droite $\\Delta$ passant par $M$ et orthogonale à $\\mathcal{P}$ coupe $\\mathcal{P}$ en $H$.`,
      questions: [
        { texte: "Un vecteur directeur de $\\Delta$ a pour coordonnée en $x$ :", reponse: valeur(n[0]), competence: "projete", correction: `$\\Delta$ est dirigée par le vecteur normal $\\vec{n}${col(n)}$ : $\\Delta : ${sys(M, n)}$.` },
        { texte: "Paramètre $t$ du point $H$ dans cette représentation :", reponse: valeur(t0), competence: "intersection", correction: `En remplaçant dans l'équation de $\\mathcal{P}$ : $${norme2(n)}t ${scal(n, M) + d < 0 ? "-" : "+"} ${Math.abs(scal(n, M) + d)} = 0$, donc $t = ${t0}$.` },
        { texte: "Coordonnée en $z$ de $H$ :", reponse: valeur(H[2]), competence: "projete", correction: `$H${pt(H)}$.` },
        { texte: "Distance du point $M$ au plan $\\mathcal{P}$ (valeur exacte) :", reponse: expr(`sqrt(${dist2})`, racine(dist2)), competence: "distance", correction: `$MH = |t| \\times \\|\\vec{n}\\| = ${Math.abs(t0)}\\sqrt{${norme2(n)}} = ${racine(dist2)}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const A = vecteur(-3, 3);
    let u, v;
    do { u = vecteurNonNul(-3, 3); v = vecteurNonNul(-3, 3); } while (colineaires(u, v) || u[0] * v[1] - u[1] * v[0] === 0);
    const t0 = entierNonNul(-2, 2), s0 = entierNonNul(-2, 2), I = plus(A, fois(t0, u));
    const secantes = choix([true, false]);
    const B = secantes ? moins(I, fois(s0, v)) : plus(moins(I, fois(s0, v)), [0, 0, 1]);
    // résolution des deux premières équations : A + t u = B + s v
    const D = u[0] * (-v[1]) - u[1] * (-v[0]);
    const r = moins(B, A);
    const t = (r[0] * (-v[1]) - r[1] * (-v[0])) / D, s = (u[0] * r[1] - u[1] * r[0]) / D;
    const ok = Math.abs(A[2] + t * u[2] - (B[2] + s * v[2])) < 1e-9;
    return {
      titre: "Positions de deux droites",
      enonce: `$\\mathcal{D}_1 : ${sys(A, u)}$ ($t \\in \\mathbb{R}$) et $\\mathcal{D}_2 : ${sys(B, v, "s")}$ ($s \\in \\mathbb{R}$).`,
      questions: [
        { texte: "Les droites sont-elles parallèles ?", reponse: qcm(["oui", "non"], 1), competence: "positions", correction: `Les vecteurs directeurs $${col(u)}$ et $${col(v)}$ ne sont pas colinéaires.` },
        { texte: "En égalant les deux premières coordonnées, on trouve $t = \\dots$", reponse: fraction(Math.round(t * D), D), competence: "positions", correction: `Le système $\\begin{cases} ${texSomme([[A[0], ""], [u[0], "t"]])} = ${texSomme([[B[0], ""], [v[0], "s"]])} \\\\ ${texSomme([[A[1], ""], [u[1], "t"]])} = ${texSomme([[B[1], ""], [v[1], "s"]])} \\end{cases}$ donne $t = ${texFrac(Math.round(t * D), D)}$ et $s = ${texFrac(Math.round(s * D), D)}$.` },
        { texte: "La troisième équation est-elle vérifiée ?", reponse: qcm(["oui", "non"], ok ? 0 : 1), competence: "positions", correction: ok ? "Oui : le système a une solution." : "Non : le système n'a pas de solution." },
        { texte: "Les droites $\\mathcal{D}_1$ et $\\mathcal{D}_2$ sont :", reponse: qcmMelange(ok ? "sécantes" : "non coplanaires", "parallèles", ok ? "non coplanaires" : "sécantes"), competence: "positions", correction: ok ? `Elles se coupent au point de paramètre $t = ${texFrac(Math.round(t * D), D)}$.` : "Ni parallèles ni sécantes : elles sont non coplanaires." },
      ],
    };
  } },
];

const touches = [{ latex: "t" }];

export default { competences, automatismes, exercices, touches };
