// Banque d'exercices interactifs : Maths expertes, matrices et calcul matriciel.
import { entier, entierNonNul, choix, texFrac, valeur, fraction, vraiFaux, qcmMelange } from "../outils.js";
import { texMat, mulM, addM, foisM, det2, matHasard } from "../matrices.js";

const competences = {
  definitions: { libelle: "Matrices : définitions, tailles", partie: "Cours", titre: "1. Définitions" },
  operations: { libelle: "Opérations sur les matrices", partie: "Cours", titre: "2. Opérations" },
  inverse: { libelle: "Inverse d'une matrice carrée", partie: "Cours", titre: "3. Inverse" },
  representations: { libelle: "Systèmes et transformations", partie: "Cours", titre: "4. Représentations" },
  produit: { libelle: "Méthode : produit de matrices", partie: "Fiches méthodes", titre: "Calculer un produit" },
  inverser: { libelle: "Méthode : inverser une matrice 2 × 2", partie: "Fiches méthodes", titre: "Inverser" },
  systeme: { libelle: "Méthode : système linéaire et matrices", partie: "Fiches méthodes", titre: "Résoudre un système" },
  montrer: { libelle: "Méthode : vérifier un inverse", partie: "Fiches méthodes", titre: "Montrer" },
};

const m2 = () => matHasard(2, 2, -5, 5, entier);
const ligneCol = (A, B, i, j) => A[i].map((x, k) => `${x < 0 ? `(${x})` : x} \\times ${B[k][j] < 0 ? `(${B[k][j]})` : B[k][j]}`).join(" + ");
// Matrice 2 × 2 de déterminant donné
function deDet(dets) {
  for (;;) { const A = m2(); if (dets.includes(det2(A))) return A; }
}
const comatrice2 = (A) => [[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]];
const det3 = (A) => A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);
// Adjointe (transposée de la comatrice) : A × adj(A) = det(A) I
function adj3(A) {
  const c = (i, j) => { const r = [0, 1, 2].filter((x) => x !== i), s = [0, 1, 2].filter((x) => x !== j); return (-1) ** (i + j) * (A[r[0]][s[0]] * A[r[1]][s[1]] - A[r[0]][s[1]] * A[r[1]][s[0]]); };
  return [0, 1, 2].map((i) => [0, 1, 2].map((j) => c(j, i)));
}
const texSysteme = (A, B) => `\\begin{cases} ${A.map((l, i) => `${terme(l[0], "x", true)} ${terme(l[1], "y")} = ${B[i]}`).join(" \\\\ ")} \\end{cases}`;
function terme(c, v, premier = false) {
  const abs = Math.abs(c) === 1 ? v : `${Math.abs(c)}${v}`;
  if (c === 0) return "";
  return premier ? (c < 0 ? `-${abs}` : abs) : (c < 0 ? `- ${abs}` : `+ ${abs}`);
}

const automatismes = [
  () => {
    const n = entier(1, 4), p = entier(1, 4), q = entier(1, 4);
    return { texte: `$A$ est de taille $${n} \\times ${p}$ et $B$ de taille $${p} \\times ${q}$. Taille de $AB$ ?`, reponse: qcmMelange(`$${n} \\times ${q}$`, `$${p} \\times ${p}$`, `$${q} \\times ${n}$`, `$${n} \\times ${p}$`), competence: "definitions", correction: `$AB$ a le nombre de lignes de $A$ et le nombre de colonnes de $B$.` };
  },
  () => {
    const A = m2(), B = m2(), i = entier(0, 1), j = entier(0, 1), P = mulM(A, B);
    return { texte: `$A = ${texMat(A)}$, $B = ${texMat(B)}$. Coefficient $(${i + 1}, ${j + 1})$ de $AB$ ?`, reponse: valeur(P[i][j]), competence: "produit", correction: `Ligne $${i + 1}$ de $A$ par colonne $${j + 1}$ de $B$ : $${ligneCol(A, B, i, j)} = ${P[i][j]}$.` };
  },
  () => {
    const A = m2(), B = m2(), k = entierNonNul(-3, 3), i = entier(0, 1), j = entier(0, 1), S = addM(A, foisM(k, B));
    return { texte: `$A = ${texMat(A)}$, $B = ${texMat(B)}$. Coefficient $(${i + 1}, ${j + 1})$ de $A ${k < 0 ? "-" : "+"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}B$ ?`, reponse: valeur(S[i][j]), competence: "operations", correction: `$${A[i][j]} ${k < 0 ? "-" : "+"} ${Math.abs(k)} \\times ${B[i][j] < 0 ? `(${B[i][j]})` : B[i][j]} = ${S[i][j]}$.` };
  },
  () => {
    const A = m2();
    return { texte: `Déterminant $ad - bc$ de $${texMat(A)}$ ?`, reponse: valeur(det2(A)), competence: "inverser", correction: `$${A[0][0]} \\times ${A[1][1] < 0 ? `(${A[1][1]})` : A[1][1]} - ${A[0][1] < 0 ? `(${A[0][1]})` : A[0][1]} \\times ${A[1][0] < 0 ? `(${A[1][0]})` : A[1][0]} = ${det2(A)}$.` };
  },
  () => {
    const A = deDet([1, -1, 2, -2, 3, -3, 4, -4]), d = det2(A), C = comatrice2(A), i = entier(0, 1), j = entier(0, 1);
    return { texte: `$A = ${texMat(A)}$. Coefficient $(${i + 1}, ${j + 1})$ de $A^{-1}$ ?`, reponse: fraction(C[i][j], d), competence: "inverse", correction: `$A^{-1} = \\dfrac{1}{${d}}${texMat(C)}$ : coefficient $${texFrac(C[i][j], d)}$.` };
  },
  () => {
    const A = Math.random() < 0.4 ? (() => { const a = entierNonNul(-4, 4), b = entierNonNul(-4, 4), k = entierNonNul(-2, 2); return [[a, b], [k * a, k * b]]; })() : m2();
    return { texte: `$${texMat(A)}$ est inversible ?`, reponse: vraiFaux(det2(A) !== 0), competence: "inverse", correction: `$ad - bc = ${det2(A)}$ ${det2(A) ? "est non nul" : "est nul"}.` };
  },
  () => {
    const l = entierNonNul(-3, 3), m = entierNonNul(-3, 3), k = entier(2, 5), quoi = entier(0, 1), v = [l, m][quoi];
    return { texte: `$D = ${texMat([[l, 0], [0, m]])}$. Coefficient $(${quoi + 1}, ${quoi + 1})$ de $D^{${k}}$ ?`, reponse: valeur(v ** k), competence: "operations", correction: `Matrice diagonale : $${v < 0 ? `(${v})` : v}^{${k}} = ${v ** k}$.` };
  },
  () => ({ texte: "Pour deux matrices carrées $A$ et $B$ de même taille, a-t-on toujours $AB = BA$ ?", reponse: vraiFaux(false), competence: "operations", correction: "Le produit n'est pas commutatif : avec $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ et $B = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$, $AB \\neq BA$." }),
  () => {
    let A; do A = m2(); while (A[0][0] === 0 || A[1][0] === 0);
    const B = [entier(-9, 9), entier(-9, 9)], i = entier(0, 1), j = entier(0, 1);
    return { texte: `Le système $${texSysteme(A, B)}$ s'écrit $AX = B$. Coefficient $(${i + 1}, ${j + 1})$ de $A$ ?`, reponse: valeur(A[i][j]), competence: "systeme", correction: `$A = ${texMat(A)}$.` };
  },
  () => {
    const A = deDet([2, -2, 3, -3, 4, -4, 5, -5]), C = comatrice2(A);
    return { texte: `$A = ${texMat(A)}$, $B = ${texMat(C)}$ et $AB = kI_2$. Que vaut $k$ ?`, reponse: valeur(det2(A)), competence: "montrer", correction: `$AB = ${texMat(mulM(A, C))} = ${det2(A)}I_2$, donc $A^{-1} = \\dfrac{1}{${det2(A)}}B$.` };
  },
  () => {
    const x = entierNonNul(-5, 5), y = entierNonNul(-5, 5), [M, nom] = choix([[[[0, -1], [1, 0]], "la rotation de centre $O$ et d'angle $\\dfrac{\\pi}{2}$"], [[[1, 0], [0, -1]], "la symétrie d'axe des abscisses"], [[[-1, 0], [0, -1]], "la symétrie de centre $O$"]]);
    const im = mulM(M, [[x], [y]]), quoi = entier(0, 1);
    return { texte: `Image de $M(${x}\\,;${y})$ par ${nom}, de matrice $${texMat(M)}$ : ${quoi ? "ordonnée" : "abscisse"} ?`, reponse: valeur(im[quoi][0]), competence: "representations", correction: `$${texMat(M)}${texMat([[x], [y]])} = ${texMat(im)}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const A = m2(), B = m2(), P = mulM(A, B), Q = mulM(B, A);
    return {
      titre: "Produit de deux matrices",
      enonce: `$A = ${texMat(A)}$ et $B = ${texMat(B)}$.`,
      questions: [
        { texte: "Coefficient $(1, 1)$ de $AB$ :", reponse: valeur(P[0][0]), competence: "produit", correction: `$${ligneCol(A, B, 0, 0)} = ${P[0][0]}$.` },
        { texte: "Coefficient $(1, 2)$ de $AB$ :", reponse: valeur(P[0][1]), competence: "produit", correction: `$${ligneCol(A, B, 0, 1)} = ${P[0][1]}$.` },
        { texte: "Coefficient $(2, 1)$ de $AB$ :", reponse: valeur(P[1][0]), competence: "produit", correction: `$${ligneCol(A, B, 1, 0)} = ${P[1][0]}$.` },
        { texte: "Coefficient $(1, 1)$ de $BA$ :", reponse: valeur(Q[0][0]), competence: "operations", correction: `$${ligneCol(B, A, 0, 0)} = ${Q[0][0]}$. $AB = ${texMat(P)}$ et $BA = ${texMat(Q)}$${P[0][0] === Q[0][0] && P[0][1] === Q[0][1] && P[1][0] === Q[1][0] && P[1][1] === Q[1][1] ? " (ici égales, c'est rare)" : " : en général $AB \\neq BA$"}.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const A = deDet([1, -1, 2, -2, 3, -3, 4, 5]), d = det2(A), C = comatrice2(A);
    return {
      titre: "Inverse d'une matrice 2 × 2",
      enonce: `$A = ${texMat(A)}$.`,
      questions: [
        { texte: "$ad - bc = \\dots$", reponse: valeur(d), competence: "inverser", correction: `$${d}$, non nul : $A$ est inversible.` },
        { texte: "Coefficient $(1, 1)$ de $A^{-1}$ :", reponse: fraction(C[0][0], d), competence: "inverse", correction: `$A^{-1} = \\dfrac{1}{${d}}${texMat(C)}$.` },
        { texte: "Coefficient $(1, 2)$ de $A^{-1}$ :", reponse: fraction(C[0][1], d), competence: "inverser", correction: `On échange $a$ et $d$, on change le signe de $b$ et $c$ : $${texFrac(C[0][1], d)}$.` },
        { texte: "Coefficient $(2, 1)$ de $A^{-1}$ :", reponse: fraction(C[1][0], d), competence: "inverser", correction: `$${texFrac(C[1][0], d)}$.` },
        { texte: "$A \\times A^{-1} = \\dots$", reponse: qcmMelange("$I_2$", "$A$", "$0$"), competence: "montrer", correction: "Par définition de l'inverse." },
      ],
    };
  } },
  { niveau: 3, creer() {
    let A; do A = deDet([1, -1, 2, -2]); while (A[0][0] === 0 || A[1][0] === 0);
    const x = entier(-5, 5), y = entier(-5, 5), B = mulM(A, [[x], [y]]).map((l) => l[0]), d = det2(A), C = comatrice2(A);
    return {
      titre: "Système linéaire",
      enonce: `On résout $${texSysteme(A, B)}$ en l'écrivant $AX = B$.`,
      questions: [
        { texte: "Déterminant de $A$ :", reponse: valeur(d), competence: "systeme", correction: `$A = ${texMat(A)}$, $ad - bc = ${d}$.` },
        { texte: "Coefficient $(1, 2)$ de $A^{-1}$ :", reponse: fraction(C[0][1], d), competence: "inverser", correction: `$A^{-1} = \\dfrac{1}{${d}}${texMat(C)}$.` },
        { texte: "$x = \\dots$", reponse: valeur(x), competence: "systeme", correction: `$X = A^{-1}B$ : $x = \\dfrac{${C[0][0]} \\times ${B[0] < 0 ? `(${B[0]})` : B[0]} + ${C[0][1] < 0 ? `(${C[0][1]})` : C[0][1]} \\times ${B[1] < 0 ? `(${B[1]})` : B[1]}}{${d}} = ${x}$.` },
        { texte: "$y = \\dots$", reponse: valeur(y), competence: "representations", correction: `De même $y = ${y}$ ; on vérifie dans les deux équations.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    let A, d;
    do { A = matHasard(3, 3, -2, 3, entier); d = det3(A); } while (![1, -1, 2, -2, 3, -3].includes(d));
    const B = adj3(A), i = entier(0, 2), j = entier(0, 2);
    return {
      titre: "Vérifier l'inverse d'une matrice 3 × 3",
      enonce: `$A = ${texMat(A)}$ et $B = ${texMat(B)}$.`,
      questions: [
        { texte: "Coefficient $(1, 1)$ de $AB$ :", reponse: valeur(d), competence: "produit", correction: `$${ligneCol(A, B, 0, 0)} = ${d}$.` },
        { texte: "Coefficient $(1, 2)$ de $AB$ :", reponse: valeur(0), competence: "produit", correction: `$${ligneCol(A, B, 0, 1)} = 0$.` },
        { texte: `On admet que $AB = ${d}I_3$. Alors $A^{-1} = kB$ avec $k = \\dots$`, reponse: fraction(1, d), competence: "montrer", correction: `$A \\times \\left(\\dfrac{1}{${d}}B\\right) = I_3$ (et de même dans l'autre sens).` },
        { texte: `Coefficient $(${i + 1}, ${j + 1})$ de $A^{-1}$ :`, reponse: fraction(B[i][j], d), competence: "inverse", correction: `$\\dfrac{${B[i][j]}}{${d}}$${d === 1 || d === -1 || B[i][j] % d === 0 ? ` $= ${texFrac(B[i][j], d)}$` : ""}.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const R = [[0, -1], [1, 0]], S = [[1, 0], [0, -1]], x = entierNonNul(-5, 5), y = entierNonNul(-5, 5), SR = mulM(S, R), im = mulM(SR, [[x], [y]]);
    return {
      titre: "Transformations du plan",
      enonce: `$R = ${texMat(R)}$ est la matrice de la rotation de centre $O$ et d'angle $\\dfrac{\\pi}{2}$, $S = ${texMat(S)}$ celle de la symétrie d'axe des abscisses.`,
      questions: [
        { texte: "Coefficient $(1, 1)$ de $R^2$ :", reponse: valeur(-1), competence: "operations", correction: "$R^2 = -I_2$ : rotation d'angle $\\pi$." },
        { texte: "Plus petit entier $k \\geq 1$ tel que $R^k = I_2$ :", reponse: valeur(4), competence: "representations", correction: "Quatre quarts de tour : $R^4 = (R^2)^2 = I_2$." },
        { texte: "Coefficient $(1, 2)$ de $SR$ :", reponse: valeur(SR[0][1]), competence: "produit", correction: `$SR = ${texMat(SR)}$.` },
        { texte: `$M(${x}\\,;${y})$ : abscisse de l'image de $M$ par $SR$ (rotation puis symétrie) :`, reponse: valeur(im[0][0]), competence: "representations", correction: `$${texMat(SR)}${texMat([[x], [y]])} = ${texMat(im)}$.` },
        { texte: `Ordonnée de cette image :`, reponse: valeur(im[1][0]), competence: "representations", correction: `$${im[1][0]}$ : $SR$ est la symétrie d'axe la droite d'équation $y = -x$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
