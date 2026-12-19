// Outils communs aux banques d'exercices : tirages aléatoires et écriture des nombres.

export const entier = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const choix = (t) => t[Math.floor(Math.random() * t.length)];
export function entierNonNul(a, b) {
  let v;
  do v = entier(a, b); while (v === 0);
  return v;
}
export function melanger(t) {
  const r = [...t];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export function pgcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}

// Fraction irréductible, dénominateur positif.
export function frac(p, q = 1) {
  if (q < 0) { p = -p; q = -q; }
  const d = pgcd(p, q);
  return { p: p / d, q: q / d };
}

// Nombre décimal en LaTeX, virgule française : 2.5 → 2{,}5
export function nb(x) {
  const s = String(Math.round(x * 1e9) / 1e9);
  return s.replace(".", "{,}");
}

// Fraction en LaTeX : entier, ou \dfrac avec le signe devant.
export function texFrac(p, q = 1) {
  const f = frac(p, q);
  if (f.q === 1) return String(f.p);
  return (f.p < 0 ? "-" : "") + `\\dfrac{${Math.abs(f.p)}}{${f.q}}`;
}

// Fraction pour la vérification : (p)/(q)
export const txtFrac = (p, q = 1) => { const f = frac(p, q); return f.q === 1 ? `(${f.p})` : `(${f.p})/(${f.q})`; };

// Somme de termes « coefficient × monôme » en LaTeX, sans coefficient 1 ni terme nul.
// termes : [[3, "n^2"], [-2, "n"], [5, ""]] → "3n^2 - 2n + 5"
export function texSomme(termes, nombre = nb) {
  let s = "";
  for (const [c, m] of termes) {
    if (c === 0) continue;
    const abs = Math.abs(c);
    const coef = m && abs === 1 ? "" : nombre(abs);
    const t = coef + m;
    s += s === "" ? (c < 0 ? "-" : "") + t : (c < 0 ? " - " : " + ") + t;
  }
  return s || "0";
}
// Même somme pour la vérification : "3*n^2+(-2)*n+5"
export const txtSomme = (termes) =>
  termes.filter(([c]) => c !== 0).map(([c, m]) => (m ? `(${c})*${m}` : `(${c})`)).join("+") || "0";

// Raison ou nombre entre parenthèses si besoin pour une puissance : (-2)^n, \left(\dfrac{1}{2}\right)^n
export function texBase(p, q = 1) {
  const t = texFrac(p, q);
  return /^\d+$/.test(t) ? t : `\\left(${t}\\right)`;
}
export function texBaseDec(x) {
  return x >= 0 && Number.isInteger(x) ? String(x) : `\\left(${nb(x)}\\right)`;
}

// ---------- Réponses attendues ----------
// expr : réponse calculable (comparée numériquement), tex : son affichage, lettres : variables permises.
export const expr = (attendu, tex, lettres = []) => ({ type: "expr", attendu, tex, lettres });
// Écriture décimale d'un nombre pour le calcul (jamais de notation 1e-9, que le lecteur prendrait pour e).
export const num = (x) => (x !== 0 && (Math.abs(x) < 1e-6 || Math.abs(x) >= 1e21) ? x.toFixed(20) : String(x));
export const valeur = (x, tex = nb(x)) => expr(`(${num(x)})`, tex);
export const fraction = (p, q) => expr(txtFrac(p, q), texFrac(p, q));
// Valeur approchée acceptée à « tol » près (tolérance absolue).
export const approx = (x, tol, tex) => ({ type: "expr", attendu: `(${num(x)})`, tex, tol: tol / Math.max(1, Math.abs(x)) });
export const qcm = (options, bonne) => ({ type: "choix", options, bonne });
export const vraiFaux = (vrai) => qcm(["Vrai", "Faux"], vrai ? 0 : 1);
export const PLUS_INF = expr("+oo", "+\\infty");
export const MOINS_INF = expr("-oo", "-\\infty");
export const limite = (L) => (L === Infinity ? PLUS_INF : L === -Infinity ? MOINS_INF : valeur(L));
// QCM dont les options sont mélangées : la bonne est la première de la liste donnée.
export function qcmMelange(bonne, ...autres) {
  const opts = melanger([bonne, ...autres.filter((o, i, t) => o !== bonne && t.indexOf(o) === i)]);
  return qcm(opts, opts.indexOf(bonne));
}
// Nombre entre parenthèses s'il est négatif : (-3)
export const par = (x, tex = nb(x)) => (x < 0 ? `(${tex})` : tex);
// « + 3 » ou « - 3 » pour écrire la suite d'une expression
export const signe = (x, tex = nb(Math.abs(x))) => (x < 0 ? `- ${tex}` : `+ ${tex}`);
// Primitive : juste à une constante près.
export const primitive = (attendu, tex, lettres = ["x"]) => ({ type: "expr", attendu, tex, lettres, constante: true });

// ---------- Probabilités ----------
export function binomial(n, k) {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}
export const probaBinom = (n, p, k) => binomial(n, k) * p ** k * (1 - p) ** (n - k);
export const cumulBinom = (n, p, k) => { let s = 0; for (let i = 0; i <= k; i++) s += probaBinom(n, p, i); return s; };
// Arrondi à 10^-d, avec la virgule : 0{,}123
export const arrondi = (x, d = 3) => nb(Math.round(x * 10 ** d) / 10 ** d);
// Réponse « arrondie à 10^-d » : on accepte toute valeur à moins d'une demi-unité près (plus une marge).
export const arrondie = (x, d = 3) => ({ type: "expr", attendu: `(${num(x)})`, tex: arrondi(x, d), tol: (0.5 * 10 ** -d + 1e-9) / Math.max(1, Math.abs(x)) });
