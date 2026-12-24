// Aides pour les banques du primaire (classe unique, du CP au CM2) : niveau de chaque modèle,
// réponses écrites comme à l'école et figures (jetons, blocs de base dix, monnaie, règle, balance, verre, formes…).
import { entier, choix, valeur, fraction, nb } from "./outils.js";
import { q as qCollege, exo as exoCollege, svg, ligne, texte, fleche, schema, COULEURS } from "./college-maths.js";

// Écriture courte dans $…$ : 3 * 4 → ×, 12 : 3 → ÷, 3/4 → fraction, ... → pointillés, 12345.6 → 12 345,6
export const mef = (t) => t.replace(/\$([^$\n]+)\$/g, (_, f) => "$" + f
  .replace(/(\d+)(?:[.,](\d+))?/g, (_, e, d) => e.replace(/\B(?=(\d{3})+$)/g, "\\,") + (d ? `{,}${d}` : ""))
  .replace(/([\d\\,]+|\.\.\.)\/([\d\\,]+|\.\.\.)/g, "\\dfrac{$1}{$2}")
  .replace(/\.\.\./g, "\\ldots ").replace(/\*/g, "\\times ").replace(/ : /g, " \\div ") + "$");
export const q = (texte, rep, competence, correction) => qCollege(mef(texte), rep.type === "choix" ? { ...rep, options: rep.options.map(mef) } : rep, competence, mef(correction));

// niv("CE1", () => q(…)) : automatisme de niveau CE1 ; exo("CE1", difficulté, titre, () => [énoncé, [questions]])
export const niv = (classe, creer) => Object.assign(creer, { classe });
export const exo = (classe, niveau, titre, creer) => ({ classe, ...exoCollege(niveau, titre, () => { const [enonce, questions] = creer(); return [mef(enonce), questions]; }) });

// Nombre en LaTeX avec un espace entre les classes : 24 350{,}5
export const N = (x) => { const [e, d] = nb(x).split("{,}"); return e.replace(/\B(?=(\d{3})+$)/g, "\\,") + (d ? `{,}${d}` : ""); };
// Réponse = un nombre (avec une unité facultative, écrite après la case)
export const val = (x, unite) => ({ ...valeur(x, unite === "€" && !Number.isInteger(x) ? N(x).replace(/,\}(\d)$/, ",}$10") : N(x)), forme: "nombre", ...(unite && { unite: `\\text{${unite}}` }) });
export const F = (a, b) => `\\dfrac{${a}}{${b}}`;
// Réponse = une fraction, affichée sans la simplifier
export const fra = (p, q) => ({ ...fraction(p, q), tex: F(p, q), forme: "fraction" });
export const s = (n, mot = "s") => (n > 1 ? mot : "");
export const R = (x) => Math.round(x * 1e6) / 1e6;
export const signes = (a, b) => ({ type: "choix", options: ["$<$", "$=$", "$>$"], bonne: a < b ? 0 : a > b ? 2 : 1 });
const PRENOMS = ["Lina", "Hugo", "Inès", "Noé", "Zoé", "Sami", "Jade", "Léo", "Mila", "Adam", "Rose", "Tom", "Nour", "Paul", "Eva", "Malo"];
export function prenoms(n = 1) { const t = []; while (t.length < n) { const p = choix(PRENOMS); if (!t.includes(p)) t.push(p); } return t; }
// Élision : de("images") → d'images
export const de = (mot) => (/^[aeiouhéèê]/i.test(mot) ? "d'" : "de ") + mot;
// n entiers différents entre a et b
export function distincts(n, a, b) { const t = []; while (t.length < n) { const v = entier(a, b); if (!t.includes(v)) t.push(v); } return t; }
// Heure écrite : 8 h 05
export const heure = (t) => { const m = ((t % 1440) + 1440) % 1440; return `$${Math.floor(m / 60)}$ h${m % 60 ? ` $${String(m % 60).padStart(2, "0")}$` : ""}`; };

// ---------- Nombres en lettres (orthographe rectifiée : traits d'union partout) ----------
const U = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
const D = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante", "quatre-vingt", "quatre-vingt"];
function sousCent(n) {
  if (n < 20) return U[n];
  const d = Math.floor(n / 10), r = n % 10 + (d === 7 || d === 9 ? 10 : 0);
  if (!r) return D[d] + (d === 8 ? "s" : "");
  return D[d] + ((r === 1 || r === 11) && d < 8 ? "-et-" : "-") + U[r];
}
export function lettres(n) {
  if (n < 100) return sousCent(n);
  const tr = (base, nom, pluriel) => {
    const q = Math.floor(n / base), r = n % base, sep = base === 1e6 ? " " : "-";
    const tete = base <= 1000 && q === 1 ? nom : `${lettres(q).replace(base === 1000 ? /(cent|vingt)s$/ : /$^/, "$1")}${sep}${nom}${pluriel && q > 1 && (base > 1000 || !r) ? "s" : ""}`;
    return tete + (r ? sep + lettres(r) : "");
  };
  return n < 1000 ? tr(100, "cent", true) : n < 1e6 ? tr(1000, "mille", false) : tr(1e6, "million", true);
}

// ---------- Figures ----------
const { bleu: BLEU, rouge: ROUGE, vert: VERT, noir: NOIR } = COULEURS;
const rect = (x, y, l, h, fond, trait = NOIR, e = 1.2, plus = "") => `<rect x="${x}" y="${y}" width="${l}" height="${h}" fill="${fond}" stroke="${trait}" stroke-width="${e}" ${plus}/>`;
const rond = (x, y, r, fond, trait = NOIR, e = 1.2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fond}" stroke="${trait}" stroke-width="${e}"/>`;
const GRAS = 'font-weight="bold"';

// Collections de jetons côte à côte : jetons([12, 9], ["A", "B"], par) ; par = jetons par ligne
export function jetons(nombres, noms = [], par = 10) {
  const c = 22, C = ["#5b7cc9", "#d9822b", "#4e9b73"], h = Math.max(...nombres.map((n) => Math.ceil(n / par)));
  let g = "", x = 14;
  nombres.forEach((n, k) => {
    for (let i = 0; i < n; i++) g += rond(x + 9 + (i % par) * c, 20 + Math.floor(i / par) * c, 8, C[k % 3]);
    const l = Math.min(n, par) * c;
    if (noms[k]) g += texte(x + l / 2, h * c + 26, noms[k]);
    x += Math.max(l, 40) + 22;
  });
  return svg(x - 8, h * c + (noms.length ? 36 : 18), g, "Collections de jetons");
}
// Matériel de base dix : m cubes de mille, c plaques, d barres, u cubes
export function materiel({ m = 0, c = 0, d = 0, u = 0 }) {
  let g = "", x = 12;
  for (let i = 0; i < m; i++) { g += `<polygon points="${x},26 ${x + 14},12 ${x + 74},12 ${x + 60},26" fill="#c9d6f2" stroke="${NOIR}"/><polygon points="${x + 60},26 ${x + 74},12 ${x + 74},72 ${x + 60},86" fill="#8fa8dc" stroke="${NOIR}"/>` + rect(x, 26, 60, 60, "#a9bbe3") + texte(x + 30, 61, "1000", NOIR); x += 84; }
  for (let i = 0; i < c; i++) { g += rect(x, 26, 60, 60, "#dfe7f7"); for (let k = 1; k < 10; k++) g += ligne(x + 6 * k, 26, x + 6 * k, 86, "#8b97b5", 0.6) + ligne(x, 26 + 6 * k, x + 60, 26 + 6 * k, "#8b97b5", 0.6); x += 68; }
  for (let i = 0; i < d; i++) { g += rect(x, 26, 7, 60, "#f4d9a8"); for (let k = 1; k < 10; k++) g += ligne(x, 26 + 6 * k, x + 7, 26 + 6 * k, "#8a6400", 0.7); x += 12; }
  if (d) x += 6;
  for (let i = 0; i < u; i++) g += rect(x + (i % 3) * 13, 77 - Math.floor(i / 3) * 13, 8, 8, "#e9a5a0");
  if (u) x += Math.min(u, 3) * 13;
  return svg(Math.max(x + 8, 90), 98, g, "Matériel de base dix");
}
// Pièces et billets, valeurs en centimes : monnaie([1000, 200, 50])
export function monnaie(valeurs) {
  let g = "", x = 12;
  for (const v of valeurs) {
    if (v >= 500) { g += rect(x, 14, 74, 40, { 500: "#dcdcd4", 1000: "#f2c9bd", 2000: "#c5d5ef", 5000: "#f6dba8" }[v] || "#cfe5cf", NOIR, 1.2, 'rx="4"') + texte(x + 37, 39, `${v / 100} €`, NOIR, "middle", GRAS); x += 84; }
    else { const r = v >= 100 ? 21 : 18; g += rond(x + r, 34, r, v >= 100 ? "#ece7d6" : v >= 10 ? "#f0d27a" : "#dfa27c") + texte(x + r, 38, v >= 100 ? `${v / 100} €` : `${v} c`, NOIR, "middle", GRAS); x += 2 * r + 9; }
  }
  return svg(x + 4, 68, g, "Pièces et billets : " + valeurs.map((v) => (v >= 100 ? v / 100 + " €" : v + " c")).join(", "));
}
// Segment mesuré à la règle : de a à b (cm), règle de max cm ; mm: true → graduée en millimètres
export function regle(a, b, max = 12, mm = false) {
  const u = Math.min(40, 500 / max), X = (v) => 20 + v * u;
  let g = rect(8, 44, max * u + 24, 44, "#fbf3dc", "#a08a50") + ligne(X(a), 26, X(b), 26, ROUGE, 4) + ligne(X(a), 30, X(a), 44, ROUGE, 1, 'stroke-dasharray="3 3"') + ligne(X(b), 30, X(b), 44, ROUGE, 1, 'stroke-dasharray="3 3"');
  for (let i = 0; i <= max * (mm ? 10 : 1); i++) { const v = mm ? i / 10 : i, plein = Number.isInteger(v); g += ligne(X(v), 44, X(v), plein ? 58 : i % 5 ? 50 : 54, NOIR, plein ? 1.4 : 0.8); if (plein) g += texte(X(v), 73, v); }
  return svg(max * u + 40, 98, g + texte(max * u + 20, 86, "cm", NOIR, "end", 'font-size="10"'), "Segment rouge mesuré avec une règle graduée en centimètres");
}
// Balance en équilibre (penche = 0) ou penchée du côté gauche (1) ou droit (-1)
export function balance(gauche, droite, penche = 0) {
  const d = penche * 12, plat = (x, y, t) => `<path d="M ${x - 55} ${y} Q ${x} ${y + 22} ${x + 55} ${y}" fill="#dfe7f7" stroke="${NOIR}" stroke-width="2"/>` + texte(x, y - 8, t, BLEU, "middle", GRAS);
  return svg(320, 128, ligne(75, 58 + d, 245, 58 - d, NOIR, 3) + ligne(160, 58, 160, 112, NOIR, 4) + ligne(120, 114, 200, 114, NOIR, 4) + plat(75, 44 + d, gauche) + plat(245, 44 - d, droite), "Balance à deux plateaux");
}
// Verre gradué : graduations de pas en pas jusqu'à max, rempli jusqu'à niveau
export function verre(niveau, max, pas, unite = "cL") {
  const Y = (v) => 160 - (v / max) * 135, n = Math.round(max / pas);
  let g = rect(40, Y(niveau), 80, 160 - Y(niveau), "#a9d3ea", "none") + `<path d="M 40 12 V 160 H 120 V 12" fill="none" stroke="${NOIR}" stroke-width="2.4"/>`;
  for (let i = 1; i <= n; i++) { const grand = n <= 6 || i % 2 === 0; g += ligne(120, Y(i * pas), grand ? 104 : 110, Y(i * pas), NOIR, 1.4); if (grand) g += texte(127, Y(i * pas) + 4, `${i * pas} ${unite}`, NOIR, "start"); }
  return svg(200, 172, g, "Récipient gradué");
}
// Figures planes numérotées ou nommées : formes(["carre", "losange", …], noms)
const FORMES = {
  carre: "15,15 75,15 75,75 15,75", rectangle: "5,25 95,25 95,70 5,70", triangle: "5,72 70,72 95,20", "triangle rectangle": "15,78 90,78 15,20", "triangle isocèle": "50,8 78,80 22,80", "triangle équilatéral": "50,14 88,80 12,80",
  losange: "50,8 82,46 50,84 18,46", trapeze: "30,22 70,22 95,75 8,75", "trapeze rectangle": "20,20 60,20 92,76 20,76", quadrilatere: "12,30 60,10 90,70 25,80", pentagone: "50,8 90,38 75,82 25,82 10,38", hexagone: "28,12 72,12 94,46 72,80 28,80 6,46", "carré penché": "50,6 90,46 50,86 10,46", "rectangle penché": "8,50 60,8 92,48 40,90",
};
export function formes(genres, noms = genres.map((_, i) => String(i + 1))) {
  let g = "";
  genres.forEach((k, i) => {
    const x = 10 + i * 116;
    g += k === "cercle" ? `<g transform="translate(${x} 8)">${rond(50, 46, 37, "#eaf0fb", BLEU, 2)}</g>` : `<polygon transform="translate(${x} 8)" points="${FORMES[k]}" fill="#eaf0fb" stroke="${BLEU}" stroke-width="2"/>`;
    if (noms[i]) g += texte(x + 50, 116, noms[i], NOIR, "middle", GRAS);
  });
  return svg(genres.length * 116 + 4, 126, g, "Figures planes");
}
// Angles côte à côte : angles([40, 90], ["A", "B"]) ; tourne = inclinaison du premier côté
export function angles(mesures, noms, tourne = mesures.map(() => 0)) {
  let g = "";
  mesures.forEach((m, i) => {
    const P = (deg, r) => { const a = (deg * Math.PI) / 180; return [r * Math.cos(a), -r * Math.sin(a)]; }, t = tourne[i], B = [P(t, 85), P(t + m, 85), [0, 0]];
    const x0 = Math.min(...B.map((p) => p[0])), x1 = Math.max(...B.map((p) => p[0])), y1 = Math.max(...B.map((p) => p[1]));
    const O = [i * 190 + 95 - (x0 + x1) / 2, 104 - y1], v = (p) => [O[0] + p[0], O[1] + p[1]], [p, q] = [P(t, 22), P(t + m, 22)].map(v);
    g += ligne(...O, ...v(B[0]), NOIR, 2.2) + ligne(...O, ...v(B[1]), NOIR, 2.2) + `<path d="M ${p.map(R)} A 22 22 0 0 0 ${q.map(R)}" fill="none" stroke="${ROUGE}" stroke-width="2"/>` + texte(i * 190 + 95, 128, noms[i], NOIR, "middle", GRAS);
  });
  return svg(mesures.length * 190, 138, g, "Angles " + noms.join(", "));
}
export const boule = () => svg(130, 130, rond(65, 65, 50, "#eaf0fb", NOIR, 2) + `<path d="M 15 65 A 50 15 0 0 0 115 65" fill="none" stroke="${NOIR}" stroke-width="1.6"/><path d="M 15 65 A 50 15 0 0 1 115 65" fill="none" stroke="#676b78" stroke-width="1.2" stroke-dasharray="5 4"/>`, "Boule");
// Quadrillage de cases repérées (colonnes A, B, C… ; lignes 1, 2, 3… de bas en haut).
// objets [["école", "C", 2]] ; robot { case: ["A", 1], sens: 0 à 3 (haut, droite, bas, gauche) } ; chemin [["A", 1], …]
export function quadrillage(l, h, { objets = [], robot = null, chemin = [] } = {}) {
  const c = 46, X = (col) => 30 + (col.charCodeAt(0) - 65) * c, Y = (li) => 12 + (h - li) * c;
  let g = "";
  for (let i = 0; i < l; i++) { g += texte(30 + i * c + c / 2, 12 + h * c + 17, String.fromCharCode(65 + i)); for (let j = 1; j <= h; j++) g += rect(30 + i * c, Y(j), c, c, "#fff", "#b9b2a2"); }
  for (let j = 1; j <= h; j++) g += texte(17, Y(j) + c / 2 + 5, j);
  for (let i = 1; i < chemin.length; i++) { const [a, b] = [chemin[i - 1], chemin[i]].map(([x, y]) => [X(x) + c / 2, Y(y) + c / 2]); g += i === chemin.length - 1 ? fleche(...a, ...b, ROUGE) : ligne(...a, ...b, ROUGE, 2.4); }
  for (const [n, x, y] of objets) g += rect(X(x) + 3, Y(y) + 3, c - 6, c - 6, "#e9f3ee", VERT, 1.4, 'rx="6"') + texte(X(x) + c / 2, Y(y) + c / 2 + 4, n, NOIR, "middle", 'font-size="10.5"');
  if (robot) { const [x, y] = robot.case; g += `<polygon transform="translate(${X(x) + c / 2} ${Y(y) + c / 2}) rotate(${robot.sens * 90})" points="0,-16 12,13 0,6 -12,13" fill="${ROUGE}"/>`; }
  return svg(l * c + 42, h * c + 38, g, "Quadrillage de cases");
}
// Rectangle ou polygone avec ses mesures : côtés posés sur un schéma à main levée
export const rectangle = (long, large, l = 170, h = 90) => schema({ points: { A: [0, 0], B: [l, 0], C: [l, h], D: [0, h] }, segments: ["AB", "BC", "CD", "DA"], droits: [["D", "A", "B"], ["A", "B", "C"], ["B", "C", "D"], ["C", "D", "A"]], textes: [[l / 2, -8, long], [l - 28, h / 2 + 5, large]], noms: false, alt: `Rectangle de ${long} sur ${large}` });
// Courbe passant par des points [[x, y], …] : fonction à donner à repere({ courbes: [{ f }] })
export const relier = (pts) => (x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };

// ---------- Écriture courte des banques ----------
// cours("1. Titre du cours") et meth("Titre de la fiche") : compétence dont le libellé est le titre sans son numéro
const comp = (partie) => (titre, libelle = titre.replace(/^\d+\. /, "")) => ({ libelle, partie, titre });
export const cours = comp("Cours");
export const meth = comp("Fiches méthodes");
