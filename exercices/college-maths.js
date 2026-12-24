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
// images = polygones en rouge ; segments [[x1, y1, x2, y2, couleur, pointillé]] ; axes: false → quadrillage seul (pas de coordonnées).
export function repere({ x, y, ux = 28, uy = 28, px = 1, py = 1, points = [], courbes = [], vecteurs = [], polygones = [], images = [], segments = [], axes = true, noms = ["", ""], alt = "Graphique dans un repère" }) {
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
  const poly = (p, trait, fond) => `<polygon points="${p.map(([a, b]) => r1(X(a)) + "," + r1(Y(b))).join(" ")}" fill="${fond}" stroke="${trait}" stroke-width="2"/>`;
  for (const p of polygones) s += poly(p, BLEU, "rgba(39,72,155,.10)");
  for (const p of images) s += poly(p, ROUGE, "rgba(179,38,30,.10)");
  for (const [a, b, d, e, col = TRAIT, tirets] of segments) s += ligne(X(a), Y(b), X(d), Y(e), col, 2, tirets ? 'stroke-dasharray="6 4"' : "");
  let c = "";
  for (const k of courbes) {
    const col = k.couleur || BLEU, n = 160, pts = [];
    for (let i = 0; i <= n; i++) { const v = x[0] + ((x[1] - x[0]) * i) / n, w = k.f(v); if (w >= y[0] - 4 && w <= y[1] + 4) pts.push(`${r1((v - x[0]) * ux)},${r1((y[1] - w) * uy)}`); }
    c += `<polyline points="${pts.join(" ")}" fill="none" stroke="${col}" stroke-width="2.4"/>`;
  }
  // svg imbriqué : coupe les courbes au bord du quadrillage
  if (c) s += `<svg x="${m}" y="18" width="${L}" height="${H}" overflow="hidden">${c}</svg>`;
  for (const k of courbes) if (k.nom) s += texte(X(k.en) + (k.decal || [6, -8])[0], Y(k.f(k.en)) + (k.decal || [6, -8])[1], k.nom, k.couleur || BLEU, "start", 'font-weight="bold"');
  for (const v of vecteurs) {
    const col = v.couleur || ROUGE, [a, b] = v.de, [d, e] = v.vers;
    s += fleche(X(a), Y(b), X(d), Y(e), col);
    const n = Math.hypot(d - a, e - b) || 1;
    if (v.nom) s += texte((X(a) + X(d)) / 2 - (15 * (e - b)) / n, (Y(b) + Y(e)) / 2 - (15 * (d - a)) / n + 5, v.nom, col, "middle", 'font-weight="bold"');
  }
  for (const [nom, a, b] of points) s += (nom[0] === "(" ? "" : `<circle cx="${r1(X(a))}" cy="${r1(Y(b))}" r="3.4" fill="${TRAIT}"/>`) + texte(X(a) + 6, Y(b) - 6, nom, TRAIT, "start", 'font-weight="bold"');
  return svg(L + m + 20, H + 18 + (axes ? 24 : 14), s, alt);
}

// Droite graduée de a à b ; pas = écart entre deux graduations, etiquettes = nombres écrits, points [[nom, abscisse]]
export function droiteGraduee({ a, b, pas, etiquettes, points = [], largeur = 520, alt = "Droite graduée" }) {
  const X = (v) => 22 + ((v - a) / (b - a)) * (largeur - 50);
  let s = fleche(8, 40, largeur - 6, 40, TRAIT).replace('"2.4"', '"1.5"');
  for (let i = 0; i <= Math.round((b - a) / pas); i++) { const v = a + i * pas; s += ligne(X(v), 35, X(v), 45, TRAIT, 1.3); }
  for (const v of etiquettes) s += ligne(X(v), 32, X(v), 48, TRAIT, 2) + texte(X(v), 63, fr(v));
  for (const [n, v] of points) s += `<circle cx="${r1(X(v))}" cy="40" r="4" fill="${ROUGE}"/>` + texte(n.length > 6 && v === a ? 6 : X(v), 24, n, ROUGE, n.length > 6 && v === a ? "start" : "middle", 'font-weight="bold"');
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

// Angle marqué au point (x, y), entre les directions a et b (radians, sens direct), du côté de l'angle saillant.
function secteur(x, y, a, b, t, c = ROUGE, r = 20) {
  let d = (b - a) % (2 * Math.PI); if (d < 0) d += 2 * Math.PI;
  if (d > Math.PI) { a = b; d = 2 * Math.PI - d; }
  const P = (v, k = r) => [x + k * Math.cos(v), y - k * Math.sin(v)], [p, f, m] = [P(a), P(a + d), P(a + d / 2, r + (d < 0.7 ? 24 : 16))];
  return `<path d="M ${r1(p[0])} ${r1(p[1])} A ${r} ${r} 0 0 0 ${r1(f[0])} ${r1(f[1])}" fill="none" stroke="${c}" stroke-width="2"/>` + (t ? texte(m[0], m[1] + 5, t, c, "middle", 'font-weight="bold"') : "");
}

// Deux droites coupées par une sécante. angle = inclinaison de la sécante, ecart = inclinaison de la droite du bas (0 : parallèles).
// marques [["E0", "50°"], …] : E = intersection du haut, F = celle du bas ; secteurs numérotés dans le sens direct :
// 0 en haut à droite, 1 en haut à gauche, 2 en bas à gauche, 3 en bas à droite. Alternes internes : E2 et F0, E3 et F1.
export function deuxDroites({ angle = 60, ecart = 0, marques = [], noms = ["(d)", "(d')", "(s)"] }) {
  const t = (angle * Math.PI) / 180, k = (ecart * Math.PI) / 180, c = Math.cos(t) / Math.sin(t), O = { E: [170 + 50 * c, 70], F: [170 - 50 * c, 170] };
  let s = ligne(20, 70, 320, 70, BLEU, 2) + ligne(20, 170 + (O.F[0] - 20) * Math.tan(k), 320, 170 - (320 - O.F[0]) * Math.tan(k), BLEU, 2) + ligne(170 + 108 * c, 12, 170 - 108 * c, 228, TRAIT, 2);
  s += texte(24, 62, noms[0], BLEU, "start") + texte(24, 162 + (O.F[0] - 24) * Math.tan(k), noms[1], BLEU, "start") + texte(170 + 108 * c + (c < 0 ? 10 : -10), 20, noms[2], TRAIT, c < 0 ? "start" : "end");
  for (const [p, m, col = ROUGE] of marques) { const e = p[0] === "F" ? k : 0, b = [e, t, Math.PI + e, Math.PI + t, 2 * Math.PI + e], i = +p[1]; s += secteur(...O[p[0]], b[i], b[i + 1], m, col); }
  return svg(340, 240, s, "Deux droites coupées par une sécante");
}

// Empilement de cubes : hauteurs[rangée][colonne], de la rangée du fond à la rangée de devant.
export function empilement(hauteurs) {
  const c = 34, f = 15, R = hauteurs.length, C = hauteurs[0].length, H = Math.max(...hauteurs.flat()), bas = 14 + H * c + R * f;
  let s = "";
  const face = (p, fond) => `<polygon points="${p.map((v) => v.join(",")).join(" ")}" fill="${fond}" stroke="${TRAIT}" stroke-width="1.4"/>`;
  hauteurs.forEach((l, i) => l.forEach((h, j) => { for (let z = 0; z < h; z++) {
    const d = (R - 1 - i) * f, x = 14 + j * c + d, y = bas - d - z * c;
    s += face([[x, y], [x + c, y], [x + c, y - c], [x, y - c]], "#dfe7f7") + face([[x, y - c], [x + c, y - c], [x + c + f, y - c - f], [x + f, y - c - f]], "#f6f8fd") + face([[x + c, y], [x + c + f, y - f], [x + c + f, y - c - f], [x + c, y - c]], "#a9bbe3");
  } }));
  return svg(28 + C * c + R * f, bas + 14, s, "Empilement de cubes");
}

// Schéma (pas à l'échelle) : points { A: [x, y] } en pixels, segments ["AB", …], droits [["A", "B", "C"]] = angle droit en B,
// textes [[x, y, "5 cm"]], codes [["AB", 2]] = deux petits traits sur [AB] (longueurs égales),
// arcs [["A", "B", "C", "50°"]] = angle marqué en B. Les noms des points sont écrits du côté opposé au centre de la figure,
// sauf décalage choisi dans places { O: [dx, dy] }.
export function schema({ points, segments, droits = [], textes = [], codes = [], arcs = [], places = {}, noms = true, alt = "Figure à main levée" }) {
  const P = Object.entries(points), xs = P.map(([, p]) => p[0]), ys = P.map(([, p]) => p[1]);
  const cx = xs.reduce((a, b) => a + b) / P.length, cy = ys.reduce((a, b) => a + b) / P.length;
  const dx = 34 - Math.min(...xs), dy = 28 - Math.min(...ys);
  let s = "";
  for (const g of segments) { const [p, r] = [points[g[0]], points[g[1]]]; s += ligne(p[0], p[1], r[0], r[1], TRAIT, 2); }
  for (const [a, b, c] of droits) {
    const o = points[b], v = (t) => { const d = [points[t][0] - o[0], points[t][1] - o[1]], n = Math.hypot(...d); return [(d[0] / n) * 12, (d[1] / n) * 12]; }, u = v(a), w = v(c);
    s += `<polyline points="${r1(o[0] + u[0])},${r1(o[1] + u[1])} ${r1(o[0] + u[0] + w[0])},${r1(o[1] + u[1] + w[1])} ${r1(o[0] + w[0])},${r1(o[1] + w[1])}" fill="none" stroke="${ROUGE}" stroke-width="1.6"/>`;
  }
  for (const [g, k] of codes) {
    const [p, r] = [points[g[0]], points[g[1]]], n = Math.hypot(r[0] - p[0], r[1] - p[1]), u = [(r[0] - p[0]) / n, (r[1] - p[1]) / n];
    for (let i = 0; i < k; i++) { const e = (i - (k - 1) / 2) * 5, x = (p[0] + r[0]) / 2 + u[0] * e, y = (p[1] + r[1]) / 2 + u[1] * e; s += ligne(x - u[1] * 7, y + u[0] * 7, x + u[1] * 7, y - u[0] * 7, ROUGE, 1.8); }
  }
  for (const [a, b, c, t] of arcs) { const o = points[b], d = (n) => Math.atan2(o[1] - points[n][1], points[n][0] - o[0]); s += secteur(o[0], o[1], d(a), d(c), t); }
  if (noms) for (const [n, [x, y]] of P) { const a = Math.atan2(y - cy, x - cx), [u, v] = places[n] || [15 * Math.cos(a), 15 * Math.sin(a)]; s += texte(x + u, y + v + 5, n, TRAIT, "middle", 'font-weight="bold"'); }
  for (const [x, y, t] of textes) s += texte(x, y, t, BLEU);
  return svg(Math.max(...xs) - Math.min(...xs) + 68, Math.max(...ys) - Math.min(...ys) + 56, `<g transform="translate(${r1(dx)} ${r1(dy)})">${s}</g>`, alt);
}

// Solides en perspective cavalière. genre : pave, prisme, cylindre, pyramide, cone.
// t = textes à placer : { h: hauteur, a: côté avant de la base ou rayon, b: côté fuyant, g: génératrice }
export function solide(genre, t = {}) {
  const tiret = 'stroke-dasharray="5 4"', L = (p, q, cache) => ligne(...p, ...q, cache ? "#676b78" : TRAIT, cache ? 1.3 : 2, cache ? tiret : "");
  const mot = (x, y, v, ancre) => (v ? texte(x, y, v, BLEU, ancre, 'stroke="#fff" stroke-width="4" paint-order="stroke"') : "");
  const demi = (y, bas) => `<path d="M 30 ${y} A 75 20 0 0 ${bas ? 0 : 1} 180 ${y}" fill="none" stroke="${bas ? TRAIT : "#676b78"}" stroke-width="${bas ? 2 : 1.3}" ${bas ? "" : tiret}/>`;
  const droit = (x, y) => `<polyline points="${x},${y - 10} ${x + 10},${y - 10} ${x + 10},${y}" fill="none" stroke="${ROUGE}" stroke-width="1.4"/>`;
  let s = "";
  if (genre === "pyramide") {
    const [A, B, C, D, S, H] = [[25, 185], [145, 185], [195, 140], [75, 140], [110, 20], [110, 162]];
    s = L(A, B) + L(B, C) + L(C, D, 1) + L(D, A, 1) + L(S, A) + L(S, B) + L(S, C) + L(S, D, 1) + L(S, H, 1) + droit(...H) + mot(104, 110, t.h, "end") + mot(85, 203, t.a) + mot(178, 172, t.b, "start") + texte(110, 14, "S", TRAIT, "middle", 'font-weight="bold"');
  } else if (genre === "cone") {
    const S = [105, 20], H = [105, 165];
    s = demi(165, true) + demi(165, false) + L(S, [30, 165]) + L(S, [180, 165]) + L(S, H, 1) + L(H, [180, 165], 1) + droit(...H) + mot(99, 115, t.h, "end") + mot(142, 160, t.a) + mot(154, 90, t.g, "start") + texte(105, 14, "S", TRAIT, "middle", 'font-weight="bold"');
  } else if (genre === "cylindre") {
    s = `<ellipse cx="105" cy="40" rx="75" ry="20" fill="none" stroke="${TRAIT}" stroke-width="2"/>` + demi(165, true) + demi(165, false) + L([30, 40], [30, 165]) + L([180, 40], [180, 165]) + L([105, 40], [180, 40], 1) + mot(142, 35, t.a) + mot(188, 107, t.h, "start");
  } else if (genre === "pave") {
    const [A, B, C, D] = [[25, 185], [145, 185], [190, 145], [70, 145]], H = ([x, y]) => [x, y - 95];
    s = L(A, B) + L(B, C) + L(C, D, 1) + L(D, A, 1) + L(H(A), H(B)) + L(H(B), H(C)) + L(H(C), H(D)) + L(H(D), H(A)) + L(A, H(A)) + L(B, H(B)) + L(C, H(C)) + L(D, H(D), 1) + mot(85, 203, t.a) + mot(174, 176, t.b, "start") + mot(196, 100, t.h, "start");
  } else {
    // prisme droit couché : base triangulaire rectangle à l'avant, hauteur du prisme vers la droite
    const [A, B, C] = [[25, 175], [25, 85], [85, 175]], F = ([x, y]) => [x + 105, y - 45];
    s = L(A, B) + L(B, C) + L(C, A) + L(F(B), F(C)) + L(F(A), F(B), 1) + L(F(A), F(C), 1) + L(A, F(A), 1) + L(B, F(B)) + L(C, F(C)) + droit(...A) + mot(20, 134, t.b, "end") + mot(55, 193, t.a) + mot(145, 166, t.h, "start");
  }
  const NOMS = { pyramide: "Pyramide de sommet S", cone: "Cône de révolution de sommet S", cylindre: "Cylindre de révolution", pave: "Pavé droit", prisme: "Prisme droit à base triangulaire" };
  return svg(260, 212, `<g transform="translate(20 0)">${s}</g>`, NOMS[genre] + " en perspective cavalière");
}

// Diagramme circulaire : parts [[nom, effectif], …] ; les noms sont écrits dans la légende.
export function camembert(parts, legende = (n) => n) {
  const total = parts.reduce((s, [, e]) => s + e, 0), C = [BLEU, "#c98a1b", VERT, ROUGE, "#6b46a8", "#1d6a86"];
  let a = -Math.PI / 2, s = "";
  parts.forEach(([n, e], i) => {
    const b = a + (2 * Math.PI * e) / total, P = (x) => `${r1(95 + 80 * Math.cos(x))} ${r1(95 + 80 * Math.sin(x))}`;
    s += `<path d="M 95 95 L ${P(a)} A 80 80 0 ${b - a > Math.PI ? 1 : 0} 1 ${P(b)} Z" fill="${C[i]}" stroke="#fff" stroke-width="2"/><rect x="200" y="${24 + i * 26}" width="14" height="14" fill="${C[i]}"/>` + texte(222, 36 + i * 26, legende(n, e), TRAIT, "start");
    a = b;
  });
  return svg(360, 190, s, "Diagramme circulaire");
}

// Fraction d'une fraction : rectangle partagé en b colonnes et d lignes, a colonnes et c lignes coloriées ;
// la partie commune (la plus foncée) représente a/b × c/d.
export function aireFraction(a, b, c, d) {
  const l = 240 / b, h = 120 / d;
  let s = `<rect x="15" y="15" width="${r1(a * l)}" height="120" fill="rgba(39,72,155,.15)"/><rect x="15" y="15" width="${r1(a * l)}" height="${r1(c * h)}" fill="rgba(39,72,155,.55)"/>`;
  for (let i = 0; i <= b; i++) s += ligne(15 + i * l, 15, 15 + i * l, 135);
  for (let j = 0; j <= d; j++) s += ligne(15, 15 + j * h, 255, 15 + j * h);
  return svg(270, 150, s, `Rectangle partagé en ${b} colonnes et ${d} lignes`);
}

// Triangle rectangle en C inscrit dans le cercle de diamètre [AB], centre O ; angle = position de C (degrés).
export function demiCercle(noms = ["A", "B", "C", "O"], angle = 60, textes = []) {
  const t = (angle * Math.PI) / 180, C = [130 + 90 * Math.cos(t), 120 - 90 * Math.sin(t)], g = 'font-weight="bold"';
  const u = (P) => { const n = Math.hypot(P[0] - C[0], P[1] - C[1]); return [((P[0] - C[0]) / n) * 11, ((P[1] - C[1]) / n) * 11]; }, v = u([40, 120]), w = u([220, 120]);
  const s = `<circle cx="130" cy="120" r="90" fill="none" stroke="${BLEU}" stroke-width="1.6"/><circle cx="130" cy="120" r="3" fill="${TRAIT}"/>` + ligne(40, 120, 220, 120, TRAIT, 2) + ligne(40, 120, ...C, TRAIT, 2) + ligne(220, 120, ...C, TRAIT, 2)
    + `<polyline points="${r1(C[0] + v[0])},${r1(C[1] + v[1])} ${r1(C[0] + v[0] + w[0])},${r1(C[1] + v[1] + w[1])} ${r1(C[0] + w[0])},${r1(C[1] + w[1])}" fill="none" stroke="${ROUGE}" stroke-width="1.6"/>`
    + texte(28, 125, noms[0], TRAIT, "middle", g) + texte(232, 125, noms[1], TRAIT, "middle", g) + texte(130 + 105 * Math.cos(t), 125 - 105 * Math.sin(t), noms[2], TRAIT, "middle", g) + texte(130, 138, noms[3], TRAIT, "middle", g) + textes.map(([x, y, m]) => texte(x, y, m, BLEU)).join("");
  return svg(260, 225, s, "Triangle inscrit dans un cercle dont un côté est un diamètre");
}

// Programme par blocs (style Scratch) : lignes [retrait, genre, texte] ; genres : debut, var, si, boucle, dire, stylo, mvt, moi
const GENRES = { debut: "#8a6400", var: "#b4532a", si: "#8a5a00", boucle: "#8a5a00", dire: "#6b46a8", stylo: "#1f7350", mvt: "#27489b", moi: "#a3315c", capteur: "#1d6a86" };
export const blocs = (...lignes) => bloc(`<div style="display:inline-block;max-width:100%;font-size:.95rem;line-height:1.35">${lignes.map(([n, g, t]) => `<div style="margin:2px 0 2px ${n * 26}px;padding:5px 12px;border-radius:7px;width:fit-content;color:#fff;background:${GENRES[g]}">${String(t).replace(/</g, "&lt;")}</div>`).join("")}</div>`);
