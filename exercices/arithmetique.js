// Outils communs aux banques d'arithmétique (maths expertes).
export const mod = (a, n) => ((a % n) + n) % n;
export function puissMod(b, e, n) { let r = 1 % n; b = mod(b, n); for (let k = 0; k < e; k++) r = (r * b) % n; return r; }
// Inverse de a modulo n (null s'il n'existe pas)
export function inverse(a, n) { for (let x = 1; x < n; x++) if (mod(a * x, n) === 1) return x; return null; }
// Ordre de b modulo n (b premier avec n)
export function ordre(b, n) { let r = mod(b, n), k = 1; while (r !== 1) { r = (r * b) % n; k++; } return k; }
export function diviseurs(K) { const t = []; for (let d = 1; d <= K; d++) if (K % d === 0) t.push(d); return t; }
export function estPremier(n) { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
export const PREMIERS = Array.from({ length: 100 }, (_, k) => k).filter(estPremier);
// Décomposition : [[p, exposant], ...]
export function decomposer(n) { const t = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) t.push([p, e]); } return t; }
export const texDecomp = (t) => t.map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`)).join(" \\times ");
// Algorithme d'Euclide étendu : [d, u, v] avec au + bv = d
export function bezout(a, b) { if (b === 0) return [a, 1, 0]; const [d, u, v] = bezout(b, a % b); return [d, v, u - Math.floor(a / b) * v]; }
