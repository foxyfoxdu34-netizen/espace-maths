// Outils des banques de physique-chimie : écriture scientifique, chiffres significatifs, unités, constantes.
import { qcmMelange } from "./outils.js";

// Constantes (valeurs usuelles des sujets de Terminale)
export const G_TERRE = 9.81;          // m·s⁻²
export const C_LUMIERE = 3.00e8;      // m·s⁻¹
export const H_PLANCK = 6.63e-34;     // J·s
export const E_CHARGE = 1.60e-19;     // C
export const G_GRAV = 6.67e-11;       // N·m²·kg⁻²
export const R_GAZ = 8.314;           // J·mol⁻¹·K⁻¹
export const N_A = 6.02e23;           // mol⁻¹
export const FARADAY = 9.65e4;        // C·mol⁻¹
export const KE = 1.0e-14;
export const I0 = 1.0e-12;            // W·m⁻²
export const SIGMA_SB = 5.67e-8;      // W·m⁻²·K⁻⁴

// Valeur arrondie à n chiffres significatifs.
export const arrondiCS = (x, n = 3) => (x === 0 ? 0 : Number(x.toPrecision(n)));

// Écriture LaTeX avec n chiffres significatifs : décimale si 10⁻² ≤ |x| < 10⁴, sinon scientifique.
// sci(0.000324, 2) → 3{,}2 \times 10^{-4} ; sci(12.34, 3) → 12{,}3
export function sci(x, n = 3, scientifique = false) {
  if (x === 0) return "0";
  const [m, ex] = x.toExponential(n - 1).split("e");
  const E = Number(ex);
  if (!scientifique && E >= -2 && E < 4) return Number(m * 10 ** E).toFixed(Math.max(0, n - 1 - E)).replace(".", "{,}");
  return `${m.replace(".", "{,}")} \\times 10^{${E}}`;
}
// Écriture sans perte pour le calcul de vérification : 3.24*10^(-34)
export const numP = (x) => {
  if (x === 0) return "0";
  const [m, ex] = x.toExponential(14).split("e");
  return `(${m}*10^(${Number(ex)}))`;
};

// Réponse numérique de physique.
//   unite : LaTeX affiché après la case (\mathrm{mol\cdot L^{-1}}) ; l'unité tapée par l'élève est ignorée.
//   cs : nombre de chiffres significatifs EXIGÉ (sinon la réponse est seulement comparée en valeur).
//   n : chiffres significatifs de la réponse affichée (défaut 3, ou cs).
//   rel : écart relatif accepté (défaut 2 %) ; abs : écart absolu accepté (remplace rel, ex. pH).
export function res(x, unite = "", { cs, n, rel = 0.02, abs } = {}) {
  const chiffres = cs || n || 3;
  let tolAbs = abs ?? rel * Math.abs(x);
  if (cs) {
    const E = Math.floor(Math.log10(Math.abs(arrondiCS(x, cs)) || 1));
    tolAbs = Math.max(0.5 * 10 ** (E - cs + 1), 0.01 * Math.abs(x));
  }
  return { type: "expr", attendu: numP(x), tex: sci(x, chiffres), unite, cs, tol: (tolAbs * 1.0001 + 1e-300) / Math.max(1, Math.abs(x)) };
}
// pH, pKa, niveaux en dB… : écart absolu accepté (défaut 0,05) et d décimales affichées.
export const resAbs = (x, unite = "", abs = 0.05, d = 2) => ({ type: "expr", attendu: numP(x), tex: x.toFixed(d).replace(".", "{,}"), unite, tol: abs * 1.0001 / Math.max(1, Math.abs(x)) });
// Entier exact (nombres de nucléons, coefficients…).
export const resEntier = (k, unite = "") => ({ type: "expr", attendu: `(${k})`, tex: String(k), unite });

// Unités usuelles en LaTeX
export const U = {
  m: "\\mathrm{m}", km: "\\mathrm{km}", cm: "\\mathrm{cm}", mm: "\\mathrm{mm}", nm: "\\mathrm{nm}", um: "\\mathrm{\\mu m}",
  s: "\\mathrm{s}", ms: "\\mathrm{ms}", min: "\\mathrm{min}", h: "\\mathrm{h}", ans: "\\text{ans}", j: "\\text{jours}",
  kg: "\\mathrm{kg}", g: "\\mathrm{g}", mg: "\\mathrm{mg}",
  ms1: "\\mathrm{m\\cdot s^{-1}}", ms2: "\\mathrm{m\\cdot s^{-2}}", kmh: "\\mathrm{km\\cdot h^{-1}}",
  N: "\\mathrm{N}", J: "\\mathrm{J}", kJ: "\\mathrm{kJ}", eV: "\\mathrm{eV}", W: "\\mathrm{W}", Pa: "\\mathrm{Pa}", hPa: "\\mathrm{hPa}",
  K: "\\mathrm{K}", C: "\\mathrm{^{\\circ}C}", rad: "\\mathrm{rad}", deg: "^{\\circ}",
  mol: "\\mathrm{mol}", mmol: "\\mathrm{mmol}", molL: "\\mathrm{mol\\cdot L^{-1}}", gL: "\\mathrm{g\\cdot L^{-1}}", gmol: "\\mathrm{g\\cdot mol^{-1}}",
  L: "\\mathrm{L}", mL: "\\mathrm{mL}", m3: "\\mathrm{m^3}", m3s: "\\mathrm{m^3\\cdot s^{-1}}", Ls: "\\mathrm{L\\cdot s^{-1}}",
  molLs: "\\mathrm{mol\\cdot L^{-1}\\cdot s^{-1}}", molLmin: "\\mathrm{mol\\cdot L^{-1}\\cdot min^{-1}}",
  Sm: "\\mathrm{S\\cdot m^{-1}}", mSm: "\\mathrm{mS\\cdot m^{-1}}", S: "\\mathrm{S}",
  Hz: "\\mathrm{Hz}", kHz: "\\mathrm{kHz}", dB: "\\mathrm{dB}", Wm2: "\\mathrm{W\\cdot m^{-2}}",
  V: "\\mathrm{V}", A: "\\mathrm{A}", mA: "\\mathrm{mA}", F: "\\mathrm{F}", uF: "\\mathrm{\\mu F}", nF: "\\mathrm{nF}", Ohm: "\\Omega", kOhm: "\\mathrm{k}\\Omega",
  Cb: "\\mathrm{C}", mAh: "\\mathrm{mA\\cdot h}", Ah: "\\mathrm{A\\cdot h}", Bq: "\\mathrm{Bq}", s1: "\\mathrm{s^{-1}}", an1: "\\text{an}^{-1}",
  KW: "\\mathrm{K\\cdot W^{-1}}", JK: "\\mathrm{J\\cdot K^{-1}}", JkgK: "\\mathrm{J\\cdot kg^{-1}\\cdot K^{-1}}", Vm: "\\mathrm{V\\cdot m^{-1}}",
};

// QCM sur l'ordre de grandeur ou le sens : réutilise qcmMelange.
export { qcmMelange };

// Ligne de touches ajoutée au clavier pour la physique-chimie.
export const touchesPhysique = [
  { latex: "\\times 10^{\\square}", insert: "\\times10^{#0}", tooltip: "× puissance de 10" },
  { latex: "10^{\\square}", insert: "10^{#0}", tooltip: "puissance de 10" },
  { label: "log", insert: "\\log\\left(#0\\right)", tooltip: "logarithme décimal" },
  { latex: "t" },
];
