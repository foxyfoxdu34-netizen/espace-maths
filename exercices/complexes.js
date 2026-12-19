// Outils communs aux banques sur les nombres complexes.
import { nb, num, frac, texFrac } from "./outils.js";

// a + bi en LaTeX (a, b réels) : 3 - 2i, i, -i, 5, 0
export function texC(a, b, ecrire = nb) {
  if (b === 0) return ecrire(a);
  const im = Math.abs(b) === 1 ? "i" : `${ecrire(Math.abs(b))}i`;
  if (a === 0) return (b < 0 ? "-" : "") + im;
  return `${ecrire(a)} ${b < 0 ? "-" : "+"} ${im}`;
}
// (p/q) + (r/s) i en LaTeX, parties rationnelles
export function texCFrac(p, q, r, s) {
  const re = frac(p, q), im = frac(r, s);
  if (im.p === 0) return texFrac(re.p, re.q);
  const imAbs = Math.abs(im.p) === 1 && im.q === 1 ? "i" : im.q === 1 ? `${Math.abs(im.p)}i` : `\\dfrac{${Math.abs(im.p)}}{${im.q}}i`;
  if (re.p === 0) return (im.p < 0 ? "-" : "") + imAbs;
  return `${texFrac(re.p, re.q)} ${im.p < 0 ? "-" : "+"} ${imAbs}`;
}
// Réponse complexe : comparée comme nombre complexe (la saisie peut contenir i, e^{iθ}…).
export const complexe = (re, im, tex = texC(re, im)) => ({ type: "expr", attendu: `(${num(re)})+(${num(im)})*i`, tex, lettres: [], complexe: true });
export const complexeExpr = (attendu, tex) => ({ type: "expr", attendu, tex, lettres: [], complexe: true });
export const touchesComplexes = [
  { latex: "i", tooltip: "nombre i" },
  { latex: "e^{i\\square}", insert: "e^{i#0}", tooltip: "exponentielle imaginaire" },
  { latex: "\\cos", insert: "\\cos\\left(#0\\right)", tooltip: "cosinus" },
  { latex: "\\sin", insert: "\\sin\\left(#0\\right)", tooltip: "sinus" },
];
// Produit et quotient de complexes [re, im]
export const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
export const conj = (a) => [a[0], -a[1]];
export const module2 = (a) => a[0] * a[0] + a[1] * a[1];
export function puiss(a, n) { let r = [1, 0]; for (let k = 0; k < n; k++) r = mul(r, a); return r; }

// Angles remarquables : [k, d] pour kπ/d, et l'écriture exacte de cos et sin
export function texAngle(k, d) {
  const f = frac(k, d);
  if (f.p === 0) return "0";
  const s = f.p < 0 ? "-" : "", a = Math.abs(f.p);
  if (f.q === 1) return `${s}${a === 1 ? "" : a}\\pi`;
  return `${s}\\dfrac{${a === 1 ? "" : a}\\pi}{${f.q}}`;
}
export const txtAngle = (k, d) => `(${k}*pi/${d})`;
// Ramène kπ/d dans ]-π ; π]
export function principal(k, d) {
  let m = k % (2 * d);
  if (m > d) m -= 2 * d;
  if (m <= -d) m += 2 * d;
  return m;
}
