// Outils communs aux banques sur les matrices, graphes et chaînes de Markov.
import { nb } from "./outils.js";

// Matrice (tableau de lignes) en LaTeX ; une ligne seule [[a, b]] donne une matrice ligne.
export const texMat = (M, ecrire = nb) => `\\begin{pmatrix} ${M.map((l) => l.map(ecrire).join(" & ")).join(" \\\\ ")} \\end{pmatrix}`;
export const identite = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
export const mulM = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
export const addM = (A, B) => A.map((l, i) => l.map((x, j) => x + B[i][j]));
export const foisM = (k, A) => A.map((l) => l.map((x) => k * x));
export function puissM(A, n) { let R = identite(A.length); for (let k = 0; k < n; k++) R = mulM(R, A); return R; }
export const det2 = (A) => A[0][0] * A[1][1] - A[0][1] * A[1][0];
// Arrondi des calculs décimaux (probabilités) pour éviter 0,30000000000000004
export const net = (x) => Math.round(x * 1e10) / 1e10;
export const netM = (A) => A.map((l) => l.map(net));
// Matrice d'entiers au hasard
export const matHasard = (n, m, a, b, entier) => Array.from({ length: n }, () => Array.from({ length: m }, () => entier(a, b)));
