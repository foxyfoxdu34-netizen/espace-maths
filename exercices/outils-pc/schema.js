// Schémas de physique et de chimie : forces, circuits, optique, énergie, verrerie, repère quadrillé, figure de l'énoncé à annoter.
// L'élève pose et nomme chaque élément ; rien n'est relié, calculé ni vérifié à sa place.
import { el, esc, r1, atelier, menu, toile, icone, separateur, boutonVider, distSegment, nouvelId, pointeFleche, elargir, largeurTexte, apercuSvg, choixCouleur, COULEURS } from "./commun.js";
import { creerLigne, clavier, ligneTspans, enTexte, estVide } from "./ligne.js";

const VIDE = { fond: null, objets: [] };
const L = (x1, y1, x2, y2, plus = "") => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" ${plus}/>`;
const cercle = (r, plus = "") => `<circle r="${r}" fill="#fff" ${plus}/>`;
const lettre = (t, u) => cercle(15) + `<text transform="rotate(${r1(-u)})" y="6" text-anchor="middle" font-size="16" font-weight="600" stroke="none" fill="currentColor">${t}</text>`;

// Dipôles : symbole centré, axe horizontal ; d = demi-largeur occupée ; dessin(u) reçoit l'angle du dipôle
const DIPOLES = {
  pile: ["Pile", 5, () => L(-5, -14, -5, 14) + L(5, -7, 5, 7, 'stroke-width="4"')],
  generateur: ["Générateur", 15, (u) => lettre("G", u)],
  tension: ["Source idéale de tension", 15, () => cercle(15) + L(-15, 0, 15, 0)],
  resistance: ["Conducteur ohmique", 20, () => '<rect x="-20" y="-8" width="40" height="16" fill="#fff"/>'],
  condensateur: ["Condensateur", 5, () => L(-5, -14, -5, 14) + L(5, -14, 5, 14)],
  lampe: ["Lampe", 15, () => cercle(15) + L(-10.6, -10.6, 10.6, 10.6) + L(-10.6, 10.6, 10.6, -10.6)],
  moteur: ["Moteur", 15, (u) => lettre("M", u)],
  diode: ["Diode", 9, () => '<path d="M-9 -10V10L9 0Z" fill="#fff"/>' + L(9, -10, 9, 10)],
  del: ["DEL", 9, () => '<path d="M-9 -10V10L9 0Z" fill="#fff"/>' + L(9, -10, 9, 10) + '<path d="M-2 -13l6 -8m-4 1l4 -1l0 4M6 -13l6 -8m-4 1l4 -1l0 4" fill="none" stroke-width="1.4"/>'],
  ouvert: ["Interrupteur ouvert", 15, () => L(-15, 0, 12, -14) + '<circle cx="-15" r="2.5" fill="currentColor"/><circle cx="15" r="2.5" fill="currentColor"/>'],
  ferme: ["Interrupteur fermé", 15, () => L(-15, 0, 15, 0) + '<circle cx="-15" r="2.5" fill="currentColor"/><circle cx="15" r="2.5" fill="currentColor"/>'],
  amperemetre: ["Ampèremètre", 15, (u) => lettre("A", u)],
  voltmetre: ["Voltmètre", 15, (u) => lettre("V", u)],
};
// Tracés de deux points
const TRACES = {
  segment: "Segment", pointille: "Pointillés", fleche: "Flèche", double: "Double flèche", courbe: "Arc", arcfleche: "Arc fléché",
  vecteur: "Vecteur", axe: "Axe orienté", rect: "Rectangle", ellipse: "Ellipse ou cercle", sol: "Support",
  rayon: "Rayon lumineux", convergente: "Lentille convergente", divergente: "Lentille divergente", miroir: "Miroir plan", ecran: "Écran",
  recipient: "Récipient", liquide: "Récipient avec liquide", electrode: "Électrode", pont: "Pont salin",
  reservoir: "Case (rectangle arrondi)", convertisseur: "Case (ellipse)", repere: "Repère quadrillé",
};
const MENUS = [
  ["Tracés", ["segment", "pointille", "fleche", "double", "courbe", "arcfleche", "rect", "ellipse"]],
  ["Mécanique", ["vecteur", "axe", "sol"]],
  ["Électricité", Object.keys(DIPOLES)],
  ["Optique", ["rayon", "convergente", "divergente", "miroir", "ecran"]],
  ["Chimie", ["recipient", "liquide", "electrode", "pont"]],
  ["Énergie", ["reservoir", "convertisseur", "fleche"]],
];
const nomDe = (t) => DIPOLES[t]?.[0] ?? TRACES[t] ?? { point: "Point", texte: "Texte", crayon: "Crayon" }[t];
const PLEINS = new Set(["rect", "ellipse", "reservoir", "convertisseur", "recipient", "liquide", "electrode", "pont", "repere"]);
const INTERIEUR = new Set(["reservoir", "convertisseur", "rect", "ellipse"]);
const ARCS = new Set(["courbe", "arcfleche"]);
const cadre = (o) => ({ x: Math.min(o.x1, o.x2), y: Math.min(o.y1, o.y2), l: Math.abs(o.x2 - o.x1), h: Math.abs(o.y2 - o.y1) });
const fr = (x) => String(Number(x.toPrecision(6))).replace(".", ",").replace("-", "−");
const controle = (o) => ({ x: (o.x1 + o.x2) / 2 + (o.cx ?? 0), y: (o.y1 + o.y2) / 2 + (o.cy ?? 0) });
// Point de contrôle de la courbe de Bézier pour que l'arc passe par la poignée
const bezier = (o) => { const c = controle(o); return { x: 2 * c.x - (o.x1 + o.x2) / 2, y: 2 * c.y - (o.y1 + o.y2) / 2 }; };

function hachures(o, c) {
  const l = Math.hypot(o.x2 - o.x1, o.y2 - o.y1) || 1, ux = (o.x2 - o.x1) / l, uy = (o.y2 - o.y1) / l;
  let s = "";
  for (let d = 4; d < l; d += 9) s += L(o.x1 + ux * d, o.y1 + uy * d, o.x1 + ux * (d - 6) - uy * 8, o.y1 + uy * (d - 6) + ux * 8, 'stroke-width="1.2"');
  return s;
}
function dessinRepere(o) {
  const b = cadre(o), gris = 'stroke="#d8d2c4" stroke-width="1"', [x0, x1, px] = o.X, [y0, y1, py] = o.Y;
  let s = "";
  const nx = Math.round((x1 - x0) / px), ny = Math.round((y1 - y0) / py);
  const t = (x, y, v, a) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}" font-size="11.5" fill="#676b78" stroke="none">${v}</text>`;
  if (nx >= 1 && nx <= 60) { const saut = Math.ceil(28 / (b.l / nx)); for (let k = 0; k <= nx; k++) { const x = b.x + (b.l * k) / nx; s += L(x, b.y, x, b.y + b.h, gris); if (k % saut === 0) s += t(x, b.y + b.h + 15, fr(x0 + k * px), "middle"); } }
  if (ny >= 1 && ny <= 60) { const saut = Math.ceil(16 / (b.h / ny)); for (let k = 0; k <= ny; k++) { const y = b.y + b.h - (b.h * k) / ny; s += L(b.x, y, b.x + b.l, y, gris); if (k % saut === 0) s += t(b.x - 6, y + 4, fr(y0 + k * py), "end"); } }
  s += L(b.x, b.y + b.h, b.x + b.l + 14, b.y + b.h) + pointeFleche(b.x, b.y + b.h, b.x + b.l + 16, b.y + b.h, "currentColor", 8) + L(b.x, b.y + b.h, b.x, b.y - 14) + pointeFleche(b.x, b.y + b.h, b.x, b.y - 16, "currentColor", 8);
  const nom = (v, x, y, a) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}" font-size="14" font-weight="500" stroke="none" fill="currentColor">${ligneTspans(v)}</text>`;
  return s + nom(o.nx, b.x + b.l + 14, b.y + b.h + 32, "end") + nom(o.ny, b.x + 12, b.y - 10, "start");
}

function corpsObjet(o, c) {
  const { type: t, x1, y1, x2, y2 } = o, seg = L(x1, y1, x2, y2);
  if (DIPOLES[t]) {
    const [, d, f] = DIPOLES[t], l = Math.hypot(x2 - x1, y2 - y1), u = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, m = Math.max(l / 2, d + 6);
    return `<g transform="translate(${r1((x1 + x2) / 2)} ${r1((y1 + y2) / 2)}) rotate(${r1(u)})">${L(-m, 0, -d, 0)}${L(d, 0, m, 0)}${f(u)}</g>`;
  }
  const b = PLEINS.has(t) ? cadre(o) : null, long = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / long, uy = (y2 - y1) / long;
  const pt = (a, b2, c2, d, k) => pointeFleche(a, b2, c2, d, c, k);
  switch (t) {
    case "segment": return seg;
    case "pointille": return L(x1, y1, x2, y2, 'stroke-dasharray="7 5"');
    case "fleche": case "axe": return L(x1, y1, x2 - ux * 5, y2 - uy * 5) + pt(x1, y1, x2, y2, 10);
    case "vecteur": return L(x1, y1, x2 - ux * 6, y2 - uy * 6, 'stroke-width="3"') + pt(x1, y1, x2, y2, 13);
    case "double": return L(x1 + ux * 5, y1 + uy * 5, x2 - ux * 5, y2 - uy * 5, 'stroke-width="1.4"') + pt(x1, y1, x2, y2, 9) + pt(x2, y2, x1, y1, 9);
    case "courbe": case "arcfleche": { const q = bezier(o); return `<path d="M${r1(x1)} ${r1(y1)}Q${r1(q.x)} ${r1(q.y)} ${r1(x2)} ${r1(y2)}" fill="none"/>` + (t === "arcfleche" ? pt(q.x, q.y, x2, y2, 10) : ""); }
    case "rect": return `<rect x="${r1(b.x)}" y="${r1(b.y)}" width="${r1(b.l)}" height="${r1(b.h)}" fill="none"/>`;
    case "ellipse": case "convertisseur": return `<ellipse cx="${r1(b.x + b.l / 2)}" cy="${r1(b.y + b.h / 2)}" rx="${r1(b.l / 2)}" ry="${r1(b.h / 2)}" fill="${t === "ellipse" ? "none" : "#fff"}"/>`;
    case "reservoir": return `<rect x="${r1(b.x)}" y="${r1(b.y)}" width="${r1(b.l)}" height="${r1(b.h)}" rx="12" fill="#fff"/>`;
    case "sol": case "miroir": return seg + hachures(o, c);
    case "ecran": return L(x1, y1, x2, y2, 'stroke-width="5"');
    case "rayon": { const mx = x1 + (x2 - x1) * 0.55, my = y1 + (y2 - y1) * 0.55; return L(x1, y1, x2, y2, 'stroke-width="1.8"') + pt(x1, y1, mx, my, 10); }
    case "convergente": return seg + pt(x1, y1, x2, y2, 12) + pt(x2, y2, x1, y1, 12);
    case "divergente": return seg + pt(x2 + ux * 20, y2 + uy * 20, x2 - ux * 1, y2 - uy * 1, 12) + pt(x1 - ux * 20, y1 - uy * 20, x1 + ux * 1, y1 + uy * 1, 12);
    case "recipient": case "liquide": return (t === "liquide" ? `<rect x="${r1(b.x)}" y="${r1(b.y + b.h * 0.3)}" width="${r1(b.l)}" height="${r1(b.h * 0.7)}" fill="#dcebf7" stroke="none"/>` + L(b.x, b.y + b.h * 0.3, b.x + b.l, b.y + b.h * 0.3, 'stroke-width="1.2"') : "") + `<path d="M${r1(b.x)} ${r1(b.y)}V${r1(b.y + b.h)}H${r1(b.x + b.l)}V${r1(b.y)}" fill="none"/>`;
    case "electrode": return `<rect x="${r1(b.x)}" y="${r1(b.y)}" width="${r1(b.l)}" height="${r1(b.h)}" fill="#cfcac0"/>`;
    case "pont": { const e = Math.min(16, b.l / 3, b.h / 2); return `<path d="M${r1(b.x)} ${r1(b.y + b.h)}V${r1(b.y)}H${r1(b.x + b.l)}V${r1(b.y + b.h)}H${r1(b.x + b.l - e)}V${r1(b.y + e)}H${r1(b.x + e)}V${r1(b.y + b.h)}Z" fill="#fff"/>`; }
    case "repere": return dessinRepere(o);
    case "point": return L(x1 - 5, y1 - 5, x1 + 5, y1 + 5) + L(x1 - 5, y1 + 5, x1 + 5, y1 - 5);
    case "crayon": return `<polyline points="${o.pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join(" ")}" fill="none"/>`;
  }
  return "";
}

const taille = (o) => (o.type === "texte" ? 17 : 16);
const largeurNom = (o) => o.n.reduce((s, [t, st]) => s + largeurTexte(t, st ? 11 : taille(o), 600), 0);
// Position (centre) de l'étiquette : par défaut à côté du tracé, sinon là où l'élève l'a glissée
function placeNom(o) {
  let x, y;
  if (o.type === "texte") { x = o.x1; y = o.y1; }
  else if (o.type === "point") { x = o.x1 + 14; y = o.y1 - 13; }
  else if (o.type === "crayon") { [x, y] = o.pts[o.pts.length - 1]; x += 14; y -= 12; }
  else if (PLEINS.has(o.type)) { const b = cadre(o); x = b.x + b.l / 2; y = INTERIEUR.has(o.type) ? b.y + b.h / 2 : b.y + b.h + 16; }
  else if (["vecteur", "axe"].includes(o.type)) { const l = Math.hypot(o.x2 - o.x1, o.y2 - o.y1) || 1; x = o.x2 - ((o.y2 - o.y1) / l) * 18; y = o.y2 + ((o.x2 - o.x1) / l) * 18; }
  else {
    const c = ARCS.has(o.type) ? controle(o) : { x: (o.x1 + o.x2) / 2, y: (o.y1 + o.y2) / 2 }, l = Math.hypot(o.x2 - o.x1, o.y2 - o.y1) || 1, d = DIPOLES[o.type] ? 28 : 16;
    let nx = (o.y2 - o.y1) / l, ny = -(o.x2 - o.x1) / l;
    if (ny > 0.01 || (Math.abs(ny) < 0.01 && nx < 0)) { nx = -nx; ny = -ny; }
    x = c.x + nx * (d + Math.abs(nx) * largeurNom(o) / 2); y = c.y + ny * d;
  }
  return { x: x + (o.lx ?? 0), y: y + (o.ly ?? 0) };
}
function dessinNom(o) {
  if (estVide(o.n)) return "";
  const p = placeNom(o), l = largeurNom(o);
  let s = `<text x="${r1(p.x)}" y="${r1(p.y + 5.5)}" text-anchor="middle" font-size="${taille(o)}" font-weight="600" stroke="none" fill="currentColor">${ligneTspans(o.n)}</text>`;
  if (o.vec) { const d = Math.max(7, l / 2), y = p.y - 12; s += L(p.x - d, y, p.x + d - 2, y, 'stroke-width="1.4"') + pointeFleche(p.x - d, y, p.x + d + 1, y, "currentColor", 6); }
  return s;
}
const dessinObjet = (o) => { const c = COULEURS[o.c ?? 0]; return `<g stroke="${c}" style="color:${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${corpsObjet(o, c)}${dessinNom(o)}</g>`; };

function boiteObjet(o) {
  let b = null;
  if (o.type === "crayon") for (const [x, y] of o.pts) b = elargir(b, x, y, 3);
  else if (o.type === "point") b = elargir(b, o.x1, o.y1, 7);
  else if (o.type !== "texte") {
    const m = DIPOLES[o.type] ? 22 : ["miroir", "sol"].includes(o.type) ? 9 : 7;
    b = elargir(elargir(b, o.x1, o.y1, m), o.x2, o.y2, m);
    if (ARCS.has(o.type)) { const c = controle(o); b = elargir(b, c.x, c.y, 6); }
    if (o.type === "repere") b = elargir(elargir(b, b[0] - 36, b[1] - 24), b[2] + 12, b[3] + 32);
  }
  if (!estVide(o.n)) { const p = placeNom(o), l = largeurNom(o) / 2 + 3; b = elargir(elargir(b, p.x - l, p.y - 15), p.x + l, p.y + 11); }
  return b;
}
// Figure de l'énoncé : placée en haut à gauche, à sa taille d'origine
function lireFigure(figures, i) {
  const f = i === null || i === undefined ? null : figures?.[i], m = f && /<svg([^>]*)>([\s\S]*)<\/svg>/.exec(f);
  if (!m) return null;
  const v = /viewBox="([^"]+)"/.exec(m[1])?.[1].split(/[\s,]+/).map(Number);
  if (!v || v.length !== 4) return null;
  return { l: v[2], h: v[3], html: `<svg x="0" y="0" width="${v[2]}" height="${v[3]}" viewBox="${v.join(" ")}">${m[2]}</svg>` };
}
function tout(e, figures) {
  const f = lireFigure(figures, e.fond);
  let b = f ? [0, 0, f.l, f.h] : null;
  for (const o of e.objets) { const k = boiteObjet(o); if (k) b = elargir(elargir(b, k[0], k[1]), k[2], k[3]); }
  return { html: (f?.html ?? "") + e.objets.map(dessinObjet).join(""), boite: b };
}

export function apercu(etat, { figures } = {}) {
  const d = tout({ ...structuredClone(VIDE), ...(etat ?? {}) }, figures);
  return apercuSvg(d.html, d.boite, "Schéma dessiné par l'élève");
}

// options : { changer, commune, figures: [chaînes SVG de l'énoncé] }
export function creer(zone, etat, options = {}) {
  const a = atelier(zone, etat, VIDE, "Schéma", options), figures = options.figures ?? [];
  const ui = a.ui;
  let outil = ui.outil ?? (a.e.objets.length ? "selection" : "segment"), couleur = ui.couleur ?? 0, aimant = ui.aimant ?? true, choisi = null, geste = null;
  const objet = () => a.e.objets.find((o) => o.id === choisi) ?? null;

  const bouts = () => a.e.objets.flatMap((o) => (o === geste?.neuf || o === geste?.o || o.type === "crayon" || o.type === "texte" ? [] : o.x2 === undefined ? [[o.x1, o.y1]] : [[o.x1, o.y1], [o.x2, o.y2]]));
  const dansRepere = (p) => a.e.fond !== null || a.e.objets.some((o) => { if (o.type !== "repere" || o === geste?.o) return false; const b = cadre(o); return p.x > b.x - 5 && p.x < b.x + b.l + 5 && p.y > b.y - 5 && p.y < b.y + b.h + 5; });
  function caler(p, depuis) {
    if (!aimant) return { x: r1(p.x), y: r1(p.y) };
    let m = null;
    for (const [x, y] of bouts()) { const d = Math.hypot(p.x - x, p.y - y); if (d < 11 && (!m || d < m.d)) m = { d, x, y }; }
    if (m) return { x: m.x, y: m.y };
    if (dansRepere(p)) return { x: r1(p.x), y: r1(p.y) }; // lecture fine sur un graphique
    const q = { x: Math.round(p.x / 10) * 10, y: Math.round(p.y / 10) * 10 };
    if (depuis) { if (Math.abs(p.x - depuis.x) < 9) q.x = depuis.x; if (Math.abs(p.y - depuis.y) < 9) q.y = depuis.y; }
    return q;
  }
  function distance(o, p) {
    if (!estVide(o.n)) { const n = placeNom(o); if (Math.abs(p.x - n.x) < largeurNom(o) / 2 + 6 && Math.abs(p.y - n.y) < 13) return 1; }
    const A = { x: o.x1, y: o.y1 }, B = { x: o.x2, y: o.y2 };
    if (o.type === "texte") return 99;
    if (o.type === "point") return Math.hypot(p.x - o.x1, p.y - o.y1) - 3;
    if (o.type === "crayon") return Math.min(...o.pts.map((q, i) => (i ? distSegment(p, { x: o.pts[i - 1][0], y: o.pts[i - 1][1] }, { x: q[0], y: q[1] }) : 99)));
    if (ARCS.has(o.type)) { const c = controle(o); return Math.min(distSegment(p, A, c), distSegment(p, c, B)); }
    if (PLEINS.has(o.type)) {
      const b = cadre(o), dedans = p.x > b.x && p.x < b.x + b.l && p.y > b.y && p.y < b.y + b.h;
      if (dedans && ["reservoir", "convertisseur", "electrode"].includes(o.type)) return 5;
      const c = [[b.x, b.y], [b.x + b.l, b.y], [b.x + b.l, b.y + b.h], [b.x, b.y + b.h]].map(([x, y]) => ({ x, y }));
      return Math.min(...c.map((u, i) => distSegment(p, u, c[(i + 1) % 4])));
    }
    return distSegment(p, A, B) - (DIPOLES[o.type] ? 6 : 0);
  }
  const sous = (p, r = 12) => { let m = null; for (const o of a.e.objets) { const d = distance(o, p); if (d < r && (!m || d <= m.d)) m = { d, o }; } return m?.o ?? null; };
  const surNom = (o, p) => { if (estVide(o.n) || o.type === "texte") return false; const n = placeNom(o); return Math.abs(p.x - n.x) < largeurNom(o) / 2 + 6 && Math.abs(p.y - n.y) < 13; };
  const poignees = (o) => (!o || o.type === "crayon" || o.type === "texte" ? [] : o.x2 === undefined ? [] : [{ k: "1", x: o.x1, y: o.y1 }, { k: "2", x: o.x2, y: o.y2 }, ...(ARCS.has(o.type) ? [{ k: "c", ...controle(o) }] : [])]);
  const gommer = (p) => { const o = sous(p, 9); if (!o) return false; a.e.objets = a.e.objets.filter((x) => x !== o); if (choisi === o.id) choisi = null; return true; };
  const neuf = (type, p) => ({ id: nouvelId(a.e.objets), type, x1: p.x, y1: p.y, c: couleur, n: [], ...(type === "vecteur" ? { vec: true } : {}), ...(type === "repere" ? { X: [0, 10, 1], Y: [0, 10, 1], nx: [], ny: [], c: 0 } : {}) });

  const t = toile(a, {
    nom: "Zone de dessin du schéma",
    dessin(vue) {
      const d = tout(a.e, figures);
      let s = "";
      if (aimant && a.e.fond === null) s += `<defs><pattern id="opc-points" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="0.8" cy="0.8" r="0.8" fill="#d8d2c4"/></pattern></defs><rect x="${Math.floor(vue[0] / 20) * 20}" y="${Math.floor(vue[1] / 20) * 20}" width="${vue[2] + 40}" height="${vue[3] + 40}" fill="url(#opc-points)"/>`;
      s += d.html;
      const o = objet();
      if (o) {
        const b = boiteObjet(o);
        if (b) s += `<rect x="${r1(b[0] - 4)}" y="${r1(b[1] - 4)}" width="${r1(b[2] - b[0] + 8)}" height="${r1(b[3] - b[1] + 8)}" fill="none" stroke="#27489b" stroke-width="1" stroke-dasharray="4 4" opacity=".6"/>`;
        for (const h of poignees(o)) s += `<circle cx="${r1(h.x)}" cy="${r1(h.y)}" r="6.5" fill="#fff" stroke="#27489b" stroke-width="2"/>`;
      }
      return { html: s, boite: d.boite };
    },
    gestes: {
      bas(p) {
        geste = { p };
        const o = objet(), h = outil !== "gomme" && outil !== "crayon" && poignees(o).find((k) => Math.hypot(k.x - p.x, k.y - p.y) < 13);
        if (h && (outil === "selection" || h.k === "c")) { geste.poignee = h.k; geste.o = o; return; }
        if (outil === "gomme") { gommer(p); t.dessiner(); }
        else if (outil === "selection") {
          const s = o && surNom(o, p) ? o : sous(p);
          choisi = s?.id ?? null;
          if (s) { geste.o = s; geste.nom = surNom(s, p); geste.copie = structuredClone(s); }
          panneau();
          t.dessiner();
        } else if (outil === "crayon") { geste.neuf = { ...neuf("crayon", p), pts: [[r1(p.x), r1(p.y)]] }; a.e.objets.push(geste.neuf); }
      },
      bouge(p) {
        const g = geste, o = g.o;
        if (outil === "gomme") gommer(p);
        else if (g.poignee === "c") { o.cx = r1(p.x - (o.x1 + o.x2) / 2); o.cy = r1(p.y - (o.y1 + o.y2) / 2); }
        else if (g.poignee) { const k = g.poignee, z = k === "1" ? { x: o.x2, y: o.y2 } : { x: o.x1, y: o.y1 }, q = caler(p, z); o["x" + k] = q.x; o["y" + k] = q.y; }
        else if (outil === "selection") {
          if (!o) return;
          const s = g.copie;
          let dx = p.x - g.p.x, dy = p.y - g.p.y;
          if (g.nom) { o.lx = r1((s.lx ?? 0) + dx); o.ly = r1((s.ly ?? 0) + dy); }
          else if (o.type === "crayon") o.pts = s.pts.map(([x, y]) => [r1(x + dx), r1(y + dy)]);
          else {
            if (o.type !== "texte") { const q = caler({ x: s.x1 + dx, y: s.y1 + dy }); dx = q.x - s.x1; dy = q.y - s.y1; }
            o.x1 = r1(s.x1 + dx); o.y1 = r1(s.y1 + dy);
            if (s.x2 !== undefined) { o.x2 = r1(s.x2 + dx); o.y2 = r1(s.y2 + dy); }
          }
        } else if (outil === "crayon") { const d = g.neuf.pts[g.neuf.pts.length - 1]; if (Math.hypot(p.x - d[0], p.y - d[1]) > 2.5) g.neuf.pts.push([r1(p.x), r1(p.y)]); }
        else if (outil !== "texte" && outil !== "point") {
          if (!g.neuf) { const q = caler(g.p); g.neuf = neuf(outil, q); a.e.objets.push(g.neuf); }
          const q = caler(p, { x: g.neuf.x1, y: g.neuf.y1 });
          g.neuf.x2 = q.x; g.neuf.y2 = q.y;
          if (ARCS.has(outil)) { g.neuf.cx = r1((q.y - g.neuf.y1) * 0.25); g.neuf.cy = r1(-(q.x - g.neuf.x1) * 0.25); }
          choisi = g.neuf.id;
        }
        t.dessiner();
      },
      haut(p, touche) {
        const g = geste;
        geste = null;
        const e = a.e;
        if (outil === "crayon" && g.neuf) { if (g.neuf.pts.length < 2) e.objets.pop(); choisi = null; }
        else if (g.neuf && Math.hypot(g.neuf.x2 - g.neuf.x1, g.neuf.y2 - g.neuf.y1) < 8) { e.objets = e.objets.filter((o) => o !== g.neuf); choisi = null; }
        else if (touche && !g.poignee && outil === "point") { const q = caler(p), o = neuf("point", q); e.objets.push(o); choisi = o.id; }
        else if (touche && outil === "texte") {
          const s = sous(p);
          if (s?.type === "texte") choisi = s.id;
          else { e.objets = e.objets.filter((o) => o.type !== "texte" || !estVide(o.n)); const o = neuf("texte", { x: r1(p.x), y: r1(p.y) }); e.objets.push(o); choisi = o.id; }
          panneau(true);
        } else if (touche && !["selection", "gomme", "crayon"].includes(outil)) { const s = sous(p); choisi = s?.id ?? null; }
        a.valider();
        if (outil !== "texte") panneau();
      },
    },
  });

  const aide = el("p", { class: "opc-aide", role: "status" }), bas = el("div", { class: "opc-panneau" }), touches = clavier(a, { mode: "maths" });
  const choisir = (o) => { outil = o; if (o === "crayon" || o === "gomme") choisi = null; maj(); panneau(); t.dessiner(); };
  const boutons = {};
  const direct = (o, ic, mot) => (boutons[o] = el("button", { title: mot, "aria-label": mot, html: `${icone(ic)}<span class="opc-mot">${mot}</span>`, onclick: () => choisir(o) }));
  // Vignette d'un élément dans son menu
  const vignette = (type) => {
    const o = { ...neuf(type, { x: 0, y: 0 }), vec: false, x2: 40, y2: 0, c: 0 };
    if (PLEINS.has(type)) Object.assign(o, type === "electrode" ? { x1: 16, x2: 24, y1: 0, y2: 26 } : { x1: 4, x2: 36, y1: 2, y2: 24 });
    else if (["convergente", "divergente", "ecran"].includes(type)) Object.assign(o, { x1: 20, x2: 20, y1: -2, y2: 28 });
    else if (DIPOLES[type]) Object.assign(o, { x1: -8, x2: 48, y1: 13, y2: 13 });
    else Object.assign(o, { x1: 2, x2: 38, y1: 13, y2: 13 });
    if (ARCS.has(type)) Object.assign(o, { y1: 20, y2: 20, cx: 0, cy: -12 });
    return `<svg viewBox="-10 -6 60 38" width="48" height="30" aria-hidden="true">${dessinObjet(o)}</svg>`;
  };
  const menus = MENUS.map(([nom, types]) => {
    const m = menu(a, nom, (v, fermer) => v.append(el("div", { class: "opc-liste" }, ...types.map((k) => el("button", { "aria-pressed": String(outil === k), html: vignette(k) + `<span>${nomDe(k)}</span>`, onclick: () => { fermer(); choisir(k); } })))), nom);
    m.types = types;
    return m;
  });
  const mGraphe = menu(a, "Graphique", (v, fermer) => {
    v.append(el("div", { class: "opc-liste" }, el("button", { "aria-pressed": String(outil === "repere"), onclick: () => { fermer(); choisir("repere"); } }, "Repère quadrillé"), el("button", { "aria-pressed": String(outil === "point"), onclick: () => { fermer(); choisir("point"); } }, "Point (croix)")));
    if (figures.length) v.append(el("h5", {}, "Figure de l'énoncé"), el("div", { class: "opc-liste" }, ...figures.map((f, i) => el("button", { "aria-pressed": String(a.e.fond === i), onclick: () => fond(i, fermer) }, `Annoter la figure ${i + 1}`)), a.e.fond !== null && el("button", { onclick: () => fond(null, fermer) }, "Retirer la figure")));
  }, "Repère, points, figure de l'énoncé");
  const fond = (i, fermer) => { a.e.fond = i; const f = lireFigure(figures, i); if (f) a.e.h = Math.min(900, Math.max(a.e.h ?? 320, Math.ceil(f.h) + 20)); a.valider(); fermer(); t.dessiner(); };
  const bAimant = el("button", { title: "Caler les tracés sur les points de la grille et sur les bouts déjà posés", onclick: () => { aimant = !aimant; maj(); t.dessiner(); } }, "Aimant");

  a.barre.append(direct("selection", "selection", "Choisir"), direct("crayon", "crayon", "Crayon"), direct("texte", "texte", "Texte"), separateur(), ...menus, mGraphe, separateur(), bAimant, ...(a.commune ? [] : [direct("gomme", "gomme", "Gomme")]), a.finBarre);
  a.finBarre.append(boutonVider(a, () => { a.e = { ...structuredClone(VIDE), h: a.e.h }; choisi = null; }));

  function maj() {
    Object.assign(ui, { outil, aimant });
    for (const [k, b] of Object.entries(boutons)) b.setAttribute("aria-pressed", String(outil === k));
    let vu = false;
    for (const m of menus) { const oui = !vu && m.types.includes(outil); vu ||= oui; m.bouton.setAttribute("aria-pressed", String(oui)); }
    mGraphe.bouton.setAttribute("aria-pressed", String(outil === "repere" || outil === "point"));
    bAimant.setAttribute("aria-pressed", String(aimant));
    aide.textContent = {
      selection: "Touche un élément pour le nommer, le colorer ou le supprimer. Glisse-le pour le déplacer, ou tire ses ronds pour le régler.",
      crayon: "Dessine à main levée.", gomme: "Touche ou frotte ce que tu veux effacer.", texte: "Touche l'endroit où écrire, puis tape ton texte sous le dessin.",
      point: "Touche l'endroit où poser le point.", repere: "Glisse en diagonale pour tracer le repère, puis règle ses graduations sous le dessin.",
    }[outil] ?? `${nomDe(outil)} : glisse d'un bout à l'autre pour le tracer, puis nomme-le sous le dessin.`;
  }
  function panneau(ecrire = false) {
    bas.replaceChildren();
    a.lignes.length = 0;
    touches.hidden = true;
    const o = objet();
    if (!o) { if (!["selection", "gomme"].includes(outil)) bas.append(choixCouleur(couleur, (i) => { ui.couleur = couleur = i; panneau(); })); return; }
    const champ = (nom, cle, indication) => { const l = creerLigne({ valeur: o[cle], mode: "maths", nom, indication, surChange: (v) => { o[cle] = v; a.valider(cle + o.id); t.dessiner(); }, surActif: (k) => { touches.hidden = false; touches.activer(k, "maths"); } }); a.lignes.push(l); return l; };
    const couleurs = choixCouleur(o.c, (i) => { o.c = ui.couleur = couleur = i; a.valider(); panneau(); t.dessiner(); });
    if (o.type === "repere") {
      const bornes = (cle, nom) => ["de", "à", "pas"].map((mot, i) => { const c = el("input", { type: "text", inputmode: "decimal", class: "opc-court", value: fr(o[cle][i]).replace("−", "-"), "aria-label": `${nom}, ${mot}`, onchange: () => { const v = Number(c.value.replace(",", ".").replace("−", "-")); if (c.value.trim() && Number.isFinite(v) && (i < 2 || v > 0)) { o[cle][i] = v; a.valider(); t.dessiner(); } else c.value = fr(o[cle][i]); } }); return el("label", {}, mot, c); });
      bas.append(el("label", {}, "Horizontal", champ("Nom de l'axe horizontal", "nx", "grandeur (unité)").noeud), ...bornes("X", "Axe horizontal"), el("span", { style: "flex-basis:100%" }), el("label", {}, "Vertical", champ("Nom de l'axe vertical", "ny", "grandeur (unité)").noeud), ...bornes("Y", "Axe vertical"));
    } else {
      const l = champ("Étiquette", "n", o.type === "texte" ? "ton texte" : "nom");
      l.noeud.style.minWidth = "150px";
      const v = el("input", { type: "checkbox", onchange: () => { o.vec = v.checked; a.valider(); t.dessiner(); } });
      v.checked = !!o.vec;
      bas.append(el("label", {}, o.type === "texte" ? "Texte" : "Nom", l.noeud), el("label", {}, v, "Flèche au-dessus"), couleurs);
      if (ecrire) requestAnimationFrame(() => l.focus());
    }
    bas.append(el("button", { onclick: () => { const c = structuredClone(o); c.id = nouvelId(a.e.objets); for (const k of ["x1", "x2", "y1", "y2"]) if (c[k] !== undefined) c[k] += 20; if (c.pts) c.pts = c.pts.map(([x, y]) => [x + 20, y + 20]); a.e.objets.push(c); choisi = c.id; outil = "selection"; a.valider(); a.redessiner(); } }, "Dupliquer"),
      el("button", { onclick: () => { a.e.objets = a.e.objets.filter((x) => x !== o); choisi = null; a.valider(); a.redessiner(); } }, "Supprimer"));
  }
  a.redessiner = () => { if (!objet()) choisi = null; maj(); panneau(); t.dessiner(); };
  a.boite.addEventListener("keydown", (ev) => { if ((ev.key === "Delete" || ev.key === "Backspace") && objet() && !/INPUT/.test(ev.target.tagName)) { a.e.objets = a.e.objets.filter((x) => x.id !== choisi); choisi = null; a.valider(); a.redessiner(); ev.preventDefault(); } });
  a.boite.append(aide, t.svg, bas, touches, t.poignee);
  a.redessiner();
  a.outil.gommer = (x, y) => { if (a.lignes.some((l) => l.gommer(x, y))) return true; const r = t.svg.getBoundingClientRect(); if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false; const ok = gommer(t.point({ clientX: x, clientY: y })); if (ok) { t.dessiner(); panneau(); } return ok; };
  return a.outil;
}
