// Aides pour les banques du collège : écriture courte des questions et figures en SVG
// (repères, droites graduées, boîtes à moustaches, diagrammes, schémas, blocs de programme).
// Les figures sont renvoyées sur une seule ligne, entourées de lignes vides, pour passer telles quelles dans rendre().

import { texSomme, txtSomme } from "./outils.js";

export const comp = (libelle, titre, partie = "Cours") => ({ libelle, partie, titre });
export const fiche = (libelle, titre) => comp(libelle, titre, "Fiches méthodes");
export const q = (texte, reponse, competence, correction) => ({ texte, reponse, competence, correction });
// exo(niveau, titre, () => [énoncé, [questions]])
export const exo = (niveau, titre, creer) => ({ niveau, creer() { const [enonce, questions] = creer(); return { titre, enonce, questions }; } });
export const ouiNon = (oui) => ({ type: "choix", options: ["Oui", "Non"], bonne: oui ? 0 : 1 });
// Tableau Markdown : premières cellules = ligne d'en-tête
export const tableau = (...lignes) => "\n\n" + [lignes[0], lignes[0].map(() => "---"), ...lignes.slice(1)].map((l) => "| " + l.join(" | ") + " |").join("\n") + "\n\n";

// Expressions du premier et du second degré : écriture LaTeX (lin, tri) et forme calculable (linT, triT)
export const lin = (a, b, x = "x") => texSomme([[a, x], [b, ""]]);
export const linT = (a, b) => txtSomme([[a, "x"], [b, ""]]);
export const tri = (a, b, c) => texSomme([[a, "x^2"], [b, "x"], [c, ""]]);
export const triT = (a, b, c) => txtSomme([[a, "x^2"], [b, "x"], [c, ""]]);
export const X = ["x"];

const BLEU = "#27489b", ROUGE = "#b3261e", VERT = "#2e7d54", TRAIT = "#1e2333", GRILLE = "#e1ddd3";
export const COULEURS = { bleu: BLEU, rouge: ROUGE, vert: VERT, noir: TRAIT };
const r1 = (x) => Math.round(x * 10) / 10;
const fr = (x) => String(Math.round(x * 1000) / 1000).replace(".", ",").replace("-", "−");
const bloc = (html) => `\n\n<div class="ent-figure" style="margin:10px 0;max-width:100%;overflow-x:auto">${html}</div>\n\n`;
const svg = (l, h, contenu, alt) => bloc(`<svg viewBox="0 0 ${r1(l)} ${r1(h)}" width="${r1(l)}" height="${r1(h)}" role="img" aria-label="${alt}" style="max-width:100%;min-width:${Math.min(Math.round(l), 430)}px;height:auto;background:#fff;border:1px solid #e6dfd2;border-radius:10px" font-family="sans-serif" font-size="13">${contenu}</svg>`);
const ligne = (x1, y1, x2, y2, c = TRAIT, e = 1.5, plus = "") => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${e}" ${plus}/>`;
const texte = (x, y, t, c = TRAIT, ancre = "middle", plus = "") => `<text x="${r1(x)}" y="${r1(y)}" fill="${c}" text-anchor="${ancre}" ${plus}>${t}</text>`;
function fleche(x1, y1, x2, y2, c) {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${r1(x2 - 11 * Math.cos(a + d))},${r1(y2 - 11 * Math.sin(a + d))}`;
  return ligne(x1, y1, x2 - 6 * Math.cos(a), y2 - 6 * Math.sin(a), c, 2.4) + `<polygon points="${r1(x2)},${r1(y2)} ${p(0.42)} ${p(-0.42)}" fill="${c}"/>`;
}

// Repère : x et y = [min, max] ; ux, uy = pixels par unité ; px, py = pas des graduations.
// points [[nom, x, y]], courbes [{ f, couleur, nom, en }], vecteurs [{ de, vers, nom, couleur }], polygones [[[x, y], …]]
// axes: false → quadrillage seul (pas de coordonnées).
export function repere({ x, y, ux = 28, uy = 28, px = 1, py = 1, points = [], courbes = [], vecteurs = [], polygones = [], axes = true, noms = ["", ""], alt = "Graphique dans un repère" }) {
  const m = axes ? 30 : 14, L = (x[1] - x[0]) * ux, H = (y[1] - y[0]) * uy;
  const X = (v) => m + (v - x[0]) * ux, Y = (v) => 18 + (y[1] - v) * uy;
  let s = "";
  for (let v = Math.ceil(x[0] / px) * px; v <= x[1] + 1e-9; v += px) s += ligne(X(v), Y(y[0]), X(v), Y(y[1]), GRILLE, 1);
  for (let v = Math.ceil(y[0] / py) * py; v <= y[1] + 1e-9; v += py) s += ligne(X(x[0]), Y(v), X(x[1]), Y(v), GRILLE, 1);
  if (axes) {
    s += fleche(X(x[0]), Y(0), X(x[1]) + 10, Y(0), TRAIT).replace('"2.4"', '"1.5"') + fleche(X(0), Y(y[0]), X(0), Y(y[1]) - 10, TRAIT).replace('"2.4"', '"1.5"');
    const petit = 'font-size="11"';
    for (let v = Math.ceil(x[0] / px) * px; v <= x[1] + 1e-9; v += px) if (Math.abs(v) > 1e-9) s += texte(X(v), Y(0) + 14, fr(v), "#676b78", "middle", petit);
    for (let v = Math.ceil(y[0] / py) * py; v <= y[1] + 1e-9; v += py) if (Math.abs(v) > 1e-9) s += texte(X(0) - 5, Y(v) + 4, fr(v), "#676b78", "end", petit);
    s += texte(X(0) - 5, Y(0) + 14, "0", "#676b78", "end", petit);
    if (noms[0]) s += texte(X(x[1]) + 8, Y(0) - 8, noms[0], TRAIT, "end", petit);
    if (noms[1]) s += texte(X(0) + 12, Y(y[1]) - 4, noms[1], TRAIT, "start", petit);
  }
  for (const p of polygones) s += `<polygon points="${p.map(([a, b]) => r1(X(a)) + "," + r1(Y(b))).join(" ")}" fill="rgba(39,72,155,.10)" stroke="${BLEU}" stroke-width="2"/>`;
  let c = "";
  for (const k of courbes) {
    const col = k.couleur || BLEU, n = 160, pts = [];
    for (let i = 0; i <= n; i++) { const v = x[0] + ((x[1] - x[0]) * i) / n, w = k.f(v); if (w >= y[0] - 4 && w <= y[1] + 4) pts.push(`${r1((v - x[0]) * ux)},${r1((y[1] - w) * uy)}`); }
    c += `<polyline points="${pts.join(" ")}" fill="none" stroke="${col}" stroke-width="2.4"/>`;
  }
  // svg imbriqué : coupe les courbes au bord du quadrillage
  if (c) s += `<svg x="${m}" y="18" width="${L}" height="${H}" overflow="hidden">${c}</svg>`;
  for (const k of courbes) if (k.nom) s += texte(X(k.en) + 6, Y(k.f(k.en)) - 8, k.nom, k.couleur || BLEU, "start", 'font-weight="bold"');
  for (const v of vecteurs) {
    const col = v.couleur || ROUGE, [a, b] = v.de, [d, e] = v.vers;
    s += fleche(X(a), Y(b), X(d), Y(e), col);
    const n = Math.hypot(d - a, e - b) || 1;
    if (v.nom) s += texte((X(a) + X(d)) / 2 - (15 * (e - b)) / n, (Y(b) + Y(e)) / 2 - (15 * (d - a)) / n + 5, v.nom, col, "middle", 'font-weight="bold"');
  }
  for (const [nom, a, b] of points) s += `<circle cx="${r1(X(a))}" cy="${r1(Y(b))}" r="3.4" fill="${TRAIT}"/>` + texte(X(a) + 6, Y(b) - 6, nom, TRAIT, "start", 'font-weight="bold"');
  return svg(L + m + 20, H + 18 + (axes ? 24 : 14), s, alt);
}

// Droite graduée de a à b ; pas = écart entre deux graduations, etiquettes = nombres écrits, points [[nom, abscisse]]
export function droiteGraduee({ a, b, pas, etiquettes, points = [], largeur = 520, alt = "Droite graduée" }) {
  const X = (v) => 22 + ((v - a) / (b - a)) * (largeur - 50);
  let s = fleche(8, 40, largeur - 6, 40, TRAIT).replace('"2.4"', '"1.5"');
  for (let i = 0; i <= Math.round((b - a) / pas); i++) { const v = a + i * pas; s += ligne(X(v), 35, X(v), 45, TRAIT, 1.3); }
  for (const v of etiquettes) s += ligne(X(v), 32, X(v), 48, TRAIT, 2) + texte(X(v), 63, fr(v));
  for (const [n, v] of points) s += `<circle cx="${r1(X(v))}" cy="40" r="4" fill="${ROUGE}"/>` + texte(X(v), 24, n, ROUGE, "middle", 'font-weight="bold"');
  return svg(largeur, 74, s, alt);
}

// Boîtes à moustaches : series [{ nom, v: [min, Q1, médiane, Q3, max] }]
export function boites({ a, b, pas, series }) {
  const largeur = 540, g = 80, X = (v) => g + ((v - a) / (b - a)) * (largeur - g - 25), bas = 12 + series.length * 46;
  let s = "";
  for (let v = a; v <= b + 1e-9; v += pas) s += ligne(X(v), 8, X(v), bas, GRILLE, 1) + texte(X(v), bas + 17, fr(v), "#676b78", "middle", 'font-size="11"');
  series.forEach(({ nom, v }, i) => {
    const y = 34 + i * 46, c = i ? ROUGE : BLEU;
    s += texte(8, y + 4, nom, c, "start", 'font-weight="bold"') + ligne(X(v[0]), y, X(v[1]), y, c, 2) + ligne(X(v[3]), y, X(v[4]), y, c, 2) + ligne(X(v[0]), y - 8, X(v[0]), y + 8, c, 2) + ligne(X(v[4]), y - 8, X(v[4]), y + 8, c, 2);
    s += `<rect x="${r1(X(v[1]))}" y="${y - 14}" width="${r1(X(v[3]) - X(v[1]))}" height="28" fill="#e8edf8" stroke="${c}" stroke-width="2"/>` + ligne(X(v[2]), y - 14, X(v[2]), y + 14, c, 3);
  });
  return svg(largeur, bas + 26, s, "Boîte à moustaches");
}

// Diagramme en barres : valeurs et effectifs
export function barres(valeurs, effectifs, noms = ["Valeur", "Effectif"]) {
  const max = Math.max(...effectifs), u = 150 / max, l = 44, L = 60 + valeurs.length * l, Y = (e) => 180 - e * u;
  let s = "";
  const pas = max > 12 ? 2 : 1;
  for (let e = 0; e <= max; e += pas) s += ligne(40, Y(e), L, Y(e), GRILLE, 1) + texte(34, Y(e) + 4, e, "#676b78", "end", 'font-size="11"');
  valeurs.forEach((v, i) => { s += `<rect x="${50 + i * l}" y="${r1(Y(effectifs[i]))}" width="26" height="${r1(effectifs[i] * u)}" fill="${BLEU}"/>` + texte(63 + i * l, 196, fr(v)); });
  s += ligne(40, 180, L, 180) + ligne(40, 20, 40, 180) + texte(8, 13, noms[1], TRAIT, "start", 'font-size="11"') + texte(L, 213, noms[0], TRAIT, "end", 'font-size="11"');
  return svg(L + 14, 220, s, "Diagramme en barres");
}

// Schéma (pas à l'échelle) : points { A: [x, y] } en pixels, segments ["AB", …], droits [["A", "B", "C"]] = angle droit en B,
// textes [[x, y, "5 cm"]]. Les noms des points sont écrits du côté opposé au centre de la figure.
export function schema({ points, segments, droits = [], textes = [], noms = true, alt = "Figure à main levée" }) {
  const P = Object.entries(points), xs = P.map(([, p]) => p[0]), ys = P.map(([, p]) => p[1]);
  const cx = xs.reduce((a, b) => a + b) / P.length, cy = ys.reduce((a, b) => a + b) / P.length;
  const dx = 34 - Math.min(...xs), dy = 28 - Math.min(...ys);
  let s = "";
  for (const g of segments) { const [p, r] = [points[g[0]], points[g[1]]]; s += ligne(p[0], p[1], r[0], r[1], TRAIT, 2); }
  for (const [a, b, c] of droits) {
    const o = points[b], v = (t) => { const d = [points[t][0] - o[0], points[t][1] - o[1]], n = Math.hypot(...d); return [(d[0] / n) * 12, (d[1] / n) * 12]; }, u = v(a), w = v(c);
    s += `<polyline points="${r1(o[0] + u[0])},${r1(o[1] + u[1])} ${r1(o[0] + u[0] + w[0])},${r1(o[1] + u[1] + w[1])} ${r1(o[0] + w[0])},${r1(o[1] + w[1])}" fill="none" stroke="${ROUGE}" stroke-width="1.6"/>`;
  }
  if (noms) for (const [n, [x, y]] of P) { const a = Math.atan2(y - cy, x - cx); s += texte(x + 15 * Math.cos(a), y + 15 * Math.sin(a) + 5, n, TRAIT, "middle", 'font-weight="bold"'); }
  for (const [x, y, t] of textes) s += texte(x, y, t, BLEU);
  return svg(Math.max(...xs) - Math.min(...xs) + 68, Math.max(...ys) - Math.min(...ys) + 56, `<g transform="translate(${r1(dx)} ${r1(dy)})">${s}</g>`, alt);
}

// Programme par blocs (style Scratch) : lignes [retrait, genre, texte] ; genres : debut, var, si, boucle, dire, stylo, mvt, moi
const GENRES = { debut: "#8a6400", var: "#b4532a", si: "#8a5a00", boucle: "#8a5a00", dire: "#6b46a8", stylo: "#1f7350", mvt: "#27489b", moi: "#a3315c", capteur: "#1d6a86" };
export const blocs = (...lignes) => bloc(`<div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35">${lignes.map(([n, g, t]) => `<div style="margin:2px 0 2px ${n * 26}px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:${GENRES[g]}">${t.replace(/</g, "&lt;")}</div>`).join("")}</div>`);
