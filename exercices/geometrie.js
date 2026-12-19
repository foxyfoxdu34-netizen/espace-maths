// Outils communs aux banques de géométrie dans l'espace : vecteurs et points à coordonnées entières.
import { entier, entierNonNul } from "./outils.js";

export const vecteur = (a = -5, b = 5) => [entier(a, b), entier(a, b), entier(a, b)];
export function vecteurNonNul(a = -5, b = 5) {
  let v;
  do v = vecteur(a, b); while (v.every((x) => x === 0));
  return v;
}
export const plus = (u, v) => u.map((x, i) => x + v[i]);
export const moins = (u, v) => u.map((x, i) => x - v[i]);
export const fois = (k, u) => u.map((x) => k * x);
export const scal = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
export const norme2 = (u) => scal(u, u);
export const vectoriel = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
export const colineaires = (u, v) => vectoriel(u, v).every((x) => x === 0);
export const det = (u, v, w) => scal(vectoriel(u, v), w);
export { entierNonNul };

// Affichage : colonne de coordonnées, ou point A(1 ; 2 ; 3)
export const col = (u) => `\\begin{pmatrix}${u.join("\\\\")}\\end{pmatrix}`;
export const pt = (u) => `(${u.join("\\,;")})`;
export const NOMS = ["x", "y", "z"];
// √n simplifié en LaTeX : 2\sqrt{3}, 5, \sqrt{7}
export function racine(n) {
  if (n === 0) return "0";
  let a = 1, b = n;
  for (let k = 2; k * k <= b; k++) while (b % (k * k) === 0) { b /= k * k; a *= k; }
  return b === 1 ? String(a) : `${a === 1 ? "" : a}\\sqrt{${b}}`;
}
