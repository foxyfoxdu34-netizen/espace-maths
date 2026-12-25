// Éditeur de molécules : formules développées, semi-développées et topologiques, entourages annotés, doublets, flèches courbes.
// L'élève trace tout lui-même : aucune conversion d'une écriture à l'autre, aucune vérification de valence, aucun nom proposé.
import { el, esc, r1, atelier, menu, toile, icone, separateur, boutonVider, distSegment, nouvelId, pointeFleche, elargir, largeurTexte, apercuSvg, choixCouleur, COULEURS } from "./commun.js";

const TAILLE = 18, INDICE = 12.5;
const FORMES = {
  topologique: { nom: "Topologique", l: 46, pas: 30, defaut: "" },
  semi: { nom: "Semi-développée", l: 66, pas: 45, defaut: "CH3" },
  developpee: { nom: "Développée", l: 48, pas: 45, defaut: "C" },
};
const ATOMES = ["C", "H", "O", "N", "S", "P", "F", "Cl", "Br", "I"];
const GROUPES = ["CH3", "CH2", "CH", "OH", "HO", "O", "NH2", "H2N", "NH", "CO", "COOH", "H3C", "R"];
const VIDE = { forme: "topologique", atomes: [], liaisons: [], fleches: [], entourages: [], textes: [] };

// Étiquette découpée en morceaux : les chiffres qui suivent une lettre passent en indice.
function morceaux(t) {
  const m = [];
  for (const c of t) {
    const d = m[m.length - 1], ind = /\d/.test(c) && d && (d.ind || /[\p{L})]$/u.test(d.t));
    if (d && d.ind === !!ind) d.t += c; else m.push({ t: c, ind: !!ind });
  }
  return m;
}
const memoire = new Map();
// Boîte d'une étiquette. L'atome d'accroche (premier symbole autre que H) est centré sur le sommet : HO, H3C et OH s'alignent bien.
function etiquette(t) {
  if (!t) return { m: [], g: 0, d: 0, demi: 0 };
  if (memoire.has(t)) return memoire.get(t);
  const m = morceaux(t);
  let x = 0;
  for (const p of m) { p.x = x; x += p.l = largeurTexte(p.t, p.ind ? INDICE : TAILLE); }
  let centre = null, demi = 0;
  for (const p of m) {
    if (p.ind || centre !== null) continue;
    for (const s of p.t.matchAll(/\p{Lu}\p{Ll}?/gu)) if (s[0] !== "H") { demi = largeurTexte(s[0], TAILLE) / 2; centre = p.x + largeurTexte(p.t.slice(0, s.index), TAILLE) + demi; break; }
  }
  if (centre === null) { demi = largeurTexte(m[0].t[0], TAILLE) / 2; centre = demi; }
  const r = { m, g: -centre, d: x - centre, demi };
  memoire.set(t, r);
  return r;
}
const boiteAtome = (a) => { const e = etiquette(a.t); return a.t ? { x0: a.x + e.g - 3, x1: a.x + e.d + 3, y0: a.y - 11, y1: a.y + 11 } : null; };

// Portion d'une liaison hors des étiquettes
function rogner(a, b) {
  const bt = boiteAtome(a);
  if (!bt) return { x: a.x, y: a.y };
  const dx = b.x - a.x, dy = b.y - a.y;
  let k = 1;
  if (dx > 0.01) k = Math.min(k, (bt.x1 - a.x) / dx); if (dx < -0.01) k = Math.min(k, (bt.x0 - a.x) / dx);
  if (dy > 0.01) k = Math.min(k, (bt.y1 - a.y) / dy); if (dy < -0.01) k = Math.min(k, (bt.y0 - a.y) / dy);
  k = Math.min(k, 0.46);
  return { x: a.x + k * dx, y: a.y + k * dy };
}
const parId = (l, id) => l.find((o) => o.id === id);
const voisins = (e, a) => e.liaisons.flatMap((l) => (l.a === a.id ? [parId(e.atomes, l.b)] : l.b === a.id ? [parId(e.atomes, l.a)] : []));
const milieu = (e, l) => { const a = parId(e.atomes, l.a), b = parId(e.atomes, l.b); return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };

function dessinLiaison(e, l) {
  const a = parId(e.atomes, l.a), b = parId(e.atomes, l.b), p = rogner(a, b), q = rogner(b, a);
  const L = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L, ux = (b.x - a.x) / L, uy = (b.y - a.y) / L;
  const trait = (d, r = 0) => `<line x1="${r1(p.x + nx * d + ux * r)}" y1="${r1(p.y + ny * d + uy * r)}" x2="${r1(q.x + nx * d - ux * r)}" y2="${r1(q.y + ny * d - uy * r)}"/>`;
  if (l.o === 3) return trait(0) + trait(5, a.t || b.t ? 0 : 5) + trait(-5, a.t || b.t ? 0 : 5);
  if (l.o !== 2) return trait(0);
  // Double liaison entre deux sommets de la chaîne : le second trait est du côté des voisins (à l'intérieur d'un cycle)
  if (!a.t && !b.t) {
    let cote = 0;
    for (const v of [...voisins(e, a), ...voisins(e, b)]) if (v !== a && v !== b) cote += Math.sign(r1((v.x - a.x) * nx + (v.y - a.y) * ny));
    return trait(0) + trait(cote < 0 ? -5.5 : 5.5, 5);
  }
  return trait(3) + trait(-3);
}

// Emplacements libres autour d'un atome, pour les doublets et les lacunes
function libres(e, a) {
  const et = etiquette(a.t), pris = voisins(e, a).map((v) => Math.atan2(v.y - a.y, v.x - a.x));
  if (et.d > et.demi + 3) pris.push(0);
  if (-et.g > et.demi + 3) pris.push(Math.PI);
  if (a.q) pris.push(-Math.PI / 4);
  const ecart = (u, v) => Math.abs(Math.atan2(Math.sin(u - v), Math.cos(u - v)));
  const reste = [-Math.PI / 2, Math.PI / 2, 0, Math.PI, -Math.PI / 4, (-3 * Math.PI) / 4, Math.PI / 4, (3 * Math.PI) / 4], choisis = [];
  const total = (a.dnl || 0) + (a.lac ? 1 : 0);
  while (choisis.length < total && reste.length) {
    const note = (u) => Math.min(9, ...pris.map((v) => ecart(u, v)), ...choisis.map((v) => ecart(u, v)));
    reste.sort((u, v) => note(v) - note(u));
    choisis.push(reste.shift());
  }
  return choisis;
}

function dessinAtome(e, a, edition) {
  const et = etiquette(a.t);
  let s = "";
  for (const p of et.m) s += `<text x="${r1(a.x + et.g + p.x)}" y="${r1(a.y + (p.ind ? 10.5 : 6.5))}" font-size="${p.ind ? INDICE : TAILLE}" font-weight="500">${esc(p.t)}</text>`;
  if (!a.t && edition && !voisins(e, a).length) s += `<circle cx="${r1(a.x)}" cy="${r1(a.y)}" r="3.5" fill="#1e2333"/>`;
  if (a.q) s += `<text x="${r1(a.x + (a.t ? et.d + 1 : 6))}" y="${r1(a.y - 7)}" font-size="14" font-weight="600">${esc(a.q)}</text>`;
  libres(e, a).forEach((u, i) => {
    const d = a.t ? Math.max(13, Math.abs(Math.cos(u)) * (et.demi + 6)) : 9, cx = a.x + d * Math.cos(u), cy = a.y + d * Math.sin(u), deg = r1((u * 180) / Math.PI + 90);
    s += a.lac && i === (a.dnl || 0)
      ? `<rect x="${r1(cx - 6)}" y="${r1(cy - 2.5)}" width="12" height="5" fill="#fff" stroke="#1e2333" stroke-width="1.3" transform="rotate(${deg} ${r1(cx)} ${r1(cy)})"/>`
      : `<line x1="${r1(cx - 6)}" y1="${r1(cy)}" x2="${r1(cx + 6)}" y2="${r1(cy)}" stroke="#1e2333" stroke-width="2.2" stroke-linecap="round" transform="rotate(${deg} ${r1(cx)} ${r1(cy)})"/>`;
  });
  return s;
}

const ancre = (e, r) => (r.a ? parId(e.atomes, r.a) : milieu(e, parId(e.liaisons, r.l)));
const existe = (e, r) => (r.a ? parId(e.atomes, r.a) : parId(e.liaisons, r.l));
function courbeFleche(e, f) {
  let p = ancre(e, f.de), q = ancre(e, f.vers);
  const L = Math.hypot(q.x - p.x, q.y - p.y) || 1, s = f.c ?? 1, k = s * Math.max(20, Math.min(46, L * 0.55));
  const c = { x: (p.x + q.x) / 2 + ((q.y - p.y) / L) * k, y: (p.y + q.y) / 2 - ((q.x - p.x) / L) * k };
  const recule = (u, d) => { const n = Math.hypot(c.x - u.x, c.y - u.y) || 1; return { x: u.x + ((c.x - u.x) / n) * d, y: u.y + ((c.y - u.y) / n) * d }; };
  p = recule(p, f.de.a ? 13 : 5); q = recule(q, f.vers.a ? 14 : 6);
  return { p, q, c, m: { x: (p.x + 2 * c.x + q.x) / 4, y: (p.y + 2 * c.y + q.y) / 4 } };
}
function dessinFleche(e, f) {
  const { p, q, c } = courbeFleche(e, f);
  return `<path d="M${r1(p.x)} ${r1(p.y)}Q${r1(c.x)} ${r1(c.y)} ${r1(q.x)} ${r1(q.y)}" fill="none" stroke="#b3261e" stroke-width="1.8"/>` + pointeFleche(c.x, c.y, q.x, q.y, "#b3261e", 8);
}

const TEINTES = ["#eceaf0", "#e3eafa", "#fbe5e2", "#dff1e6", "#fae8dd", "#ede4f8"];
function boiteEntourage(e, g) {
  let b = null;
  for (const id of g.atomes) { const a = parId(e.atomes, id); if (!a) continue; const t = boiteAtome(a) ?? { x0: a.x, x1: a.x, y0: a.y, y1: a.y }; b = elargir(elargir(b, t.x0, t.y0, 9), t.x1, t.y1, 9); }
  return b;
}
const placeNom = (e, g) => { const b = boiteEntourage(e, g); return b && { x: (b[0] + b[2]) / 2 + (g.dx || 0), y: b[3] + 19 + (g.dy || 0) }; };
function dessinEntourage(e, g, actif) {
  const c = COULEURS[g.c ?? 1], fond = TEINTES[g.c ?? 1], atomes = g.atomes.map((id) => parId(e.atomes, id)).filter(Boolean);
  if (!atomes.length) return "";
  // Contour : la même forme deux fois, large en couleur puis plus étroite en teinte claire
  const forme = (ep) => {
    let s = "";
    for (const a of atomes) { const b = boiteAtome(a) ?? { x0: a.x, x1: a.x }; const x0 = Math.min(b.x0 + 9, a.x), x1 = Math.max(b.x1 - 9, a.x); s += `<line x1="${r1(x0)}" y1="${r1(a.y)}" x2="${r1(x1 + 0.01)}" y2="${r1(a.y)}" stroke-width="${ep}"/>`; }
    for (const l of e.liaisons) if (g.atomes.includes(l.a) && g.atomes.includes(l.b)) { const a = parId(e.atomes, l.a), b = parId(e.atomes, l.b); s += `<line x1="${r1(a.x)}" y1="${r1(a.y)}" x2="${r1(b.x)}" y2="${r1(b.y)}" stroke-width="${ep}"/>`; }
    return s;
  };
  return `<g stroke-linecap="round" stroke="${c}">${forme(actif ? 39 : 37.5)}</g><g stroke-linecap="round" stroke="${fond}">${forme(34)}</g>`;
}
function nomEntourage(e, g) {
  const p = g.nom && placeNom(e, g);
  return p ? `<text x="${r1(p.x)}" y="${r1(p.y)}" text-anchor="middle" font-size="14" font-weight="600" fill="${COULEURS[g.c ?? 1]}">${esc(g.nom)}</text>` : "";
}

function dessinTout(e, edition = false, actif = null) {
  return e.entourages.map((g) => dessinEntourage(e, g, g.id === actif)).join("")
    + `<g stroke="#1e2333" stroke-width="2" stroke-linecap="round">${e.liaisons.map((l) => dessinLiaison(e, l)).join("")}</g>`
    + `<g fill="#1e2333">${e.atomes.map((a) => dessinAtome(e, a, edition)).join("")}</g>`
    + e.fleches.map((f) => dessinFleche(e, f)).join("")
    + e.textes.map((t) => `<text x="${r1(t.x)}" y="${r1(t.y + 6)}" text-anchor="middle" font-size="17" font-weight="500" fill="#1e2333">${esc(t.t)}</text>`).join("")
    + e.entourages.map((g) => nomEntourage(e, g)).join("");
}
function boiteTout(e) {
  let b = null;
  for (const a of e.atomes) { const t = boiteAtome(a) ?? { x0: a.x, x1: a.x, y0: a.y, y1: a.y }; b = elargir(elargir(b, t.x0, t.y0, 10), t.x1, t.y1, 10); }
  for (const g of e.entourages) { const g1 = boiteEntourage(e, g); if (g1) b = elargir(elargir(b, g1[0], g1[1], 4), g1[2], g1[3], 4); const p = g.nom && placeNom(e, g); if (p) { const l = largeurTexte(g.nom, 14, 600) / 2; b = elargir(elargir(b, p.x - l, p.y - 14), p.x + l, p.y + 5); } }
  for (const f of e.fleches) { const { m } = courbeFleche(e, f); b = elargir(b, m.x, m.y, 8); }
  for (const t of e.textes) { const l = largeurTexte(t.t, 17) / 2; b = elargir(elargir(b, t.x - l, t.y - 12), t.x + l, t.y + 12); }
  return b;
}
const nettoyer = (e) => {
  e.liaisons = e.liaisons.filter((l) => parId(e.atomes, l.a) && parId(e.atomes, l.b));
  e.fleches = e.fleches.filter((f) => existe(e, f.de) && existe(e, f.vers));
  for (const g of e.entourages) g.atomes = g.atomes.filter((id) => parId(e.atomes, id));
  e.entourages = e.entourages.filter((g) => g.atomes.length);
};

export function apercu(etat) {
  const e = { ...structuredClone(VIDE), ...(etat ?? {}) };
  return apercuSvg(dessinTout(e), boiteTout(e), "Formule dessinée par l'élève");
}

const AIDES = {
  liaison: "Glisse pour tracer une liaison, ou touche un atome pour prolonger la chaîne. Touche une liaison pour la rendre simple, double ou triple.",
  atome: "Touche un atome pour le remplacer, ou un endroit vide pour en poser un. Glisse depuis un atome pour en attacher un nouveau.",
  cycle: "Touche un endroit vide pour poser le cycle, ou un atome pour l'y accrocher.",
  charge: "Touche un atome pour ajouter ou retirer la charge choisie.",
  doublet: "Touche un atome pour ajouter un doublet non liant. Après quatre, on revient à zéro.",
  lacune: "Touche un atome pour ajouter ou retirer une lacune.",
  fleche: "Glisse d'un atome ou d'une liaison vers un autre pour tracer une flèche courbe. Touche une flèche pour changer son côté.",
  entourer: "Touche les atomes à entourer un par un, ou encadre-les en glissant. Écris ensuite ton annotation sous le dessin.",
  texte: "Écris ton texte sous le dessin, puis touche l'endroit où le poser.",
  deplacer: "Glisse un atome pour le déplacer, une liaison pour déplacer toute la molécule, ou un texte.",
  gomme: "Touche ou frotte ce que tu veux effacer.",
};

// options : { changer, commune }
export function creer(zone, etat, options = {}) {
  const a = atelier(zone, etat, VIDE, "Molécule", options);
  const ui = a.ui;
  let outil = ui.outil ?? "liaison", ordre = ui.ordre ?? 1, courant = ui.forme === a.e.forme ? ui.courant : FORMES[a.e.forme].defaut, taille = ui.taille ?? 6, charge = ui.charge ?? "+", texte = ui.texte ?? "", actif = null;
  let geste = null; // tracé en cours
  const forme = () => FORMES[a.e.forme];

  // ---- Recherche de ce qui est sous le pointeur ----
  const atomeEn = (p, r = 17) => { let m = null; for (const x of a.e.atomes) { const b = boiteAtome(x); const d = b && p.x > b.x0 - 2 && p.x < b.x1 + 2 && p.y > b.y0 - 3 && p.y < b.y1 + 3 ? Math.min(10, Math.hypot(p.x - x.x, p.y - x.y)) : Math.hypot(p.x - x.x, p.y - x.y); if (d <= r && (!m || d < m.d)) m = { d, x }; } return m?.x ?? null; };
  const liaisonEn = (p, r = 11) => { let m = null; for (const l of a.e.liaisons) { const d = distSegment(p, parId(a.e.atomes, l.a), parId(a.e.atomes, l.b)); if (d <= r && (!m || d < m.d)) m = { d, l }; } return m?.l ?? null; };
  const texteEn = (p) => a.e.textes.find((t) => Math.abs(p.x - t.x) < largeurTexte(t.t, 17) / 2 + 8 && Math.abs(p.y - t.y) < 15);
  const nomEn = (p) => a.e.entourages.find((g) => { const n = g.nom && placeNom(a.e, g); return n && Math.abs(p.x - n.x) < largeurTexte(g.nom, 14, 600) / 2 + 6 && Math.abs(p.y - n.y + 5) < 13; });
  const flecheEn = (p) => a.e.fleches.find((f) => { const k = courbeFleche(a.e, f); return [k.p, k.m, k.q].some((u, i, t) => i && distSegment(p, t[i - 1], u) < 9); });

  // ---- Construction ----
  const ajouterAtome = (x, y, t = courant) => { const n = { id: nouvelId(a.e.atomes), x: r1(x), y: r1(y), t }; a.e.atomes.push(n); return n; };
  function lier(u, v, o = 1) {
    if (u === v) return;
    const l = a.e.liaisons.find((k) => (k.a === u.id && k.b === v.id) || (k.a === v.id && k.b === u.id));
    if (l) l.o = o; else a.e.liaisons.push({ id: nouvelId(a.e.liaisons), a: u.id, b: v.id, o });
  }
  // Bout d'une nouvelle liaison tracée de u vers p : angle calé, longueur fixe, ou atome déjà là
  function bout(u, p) {
    const v = atomeEn(p, 16);
    if (v && v !== u) return { v };
    const pas = (forme().pas * Math.PI) / 180, ang = Math.round(Math.atan2(p.y - u.y, p.x - u.x) / pas) * pas;
    const q = { x: u.x + forme().l * Math.cos(ang), y: u.y + forme().l * Math.sin(ang) }, w = atomeEn(q, 9);
    return w && w !== u ? { v: w } : q;
  }
  // Direction la plus dégagée pour prolonger depuis un atome touché
  function prolonger(u) {
    const vs = voisins(a.e, u).map((v) => Math.atan2(v.y - u.y, v.x - u.x)), d = Math.PI / 180;
    let essais;
    if (a.e.forme !== "topologique") essais = [0, 90, -90, 180, 45, -45, 135, -135].map((k) => (vs.length ? vs[0] + Math.PI : 0) + k * d);
    else if (!vs.length) essais = [-30 * d, 30 * d];
    else if (vs.length === 1) essais = [vs[0] + 120 * d, vs[0] - 120 * d, vs[0] + Math.PI];
    else { const s = vs.reduce((t, v) => [t[0] + Math.cos(v), t[1] + Math.sin(v)], [0, 0]); const o = Math.hypot(...s) < 0.1 ? vs[0] + Math.PI / 2 : Math.atan2(-s[1], -s[0]); essais = [o, o + 60 * d, o - 60 * d, o + 30 * d, o - 30 * d]; }
    const pt = (ang) => ({ x: u.x + forme().l * Math.cos(ang), y: u.y + forme().l * Math.sin(ang) });
    const place = (q) => Math.min(forme().l * 1.05, ...a.e.atomes.filter((x) => x !== u).map((x) => Math.hypot(x.x - q.x, x.y - q.y)));
    let mieux = null;
    for (const ang of essais) { const q = pt(ang), n = place(q) - (a.e.forme === "topologique" ? 0.1 * Math.abs(q.y - u.y) : 0); if (!mieux || n > mieux.n + 1) mieux = { q, n }; }
    return mieux.q;
  }
  function poserCycle(p) {
    const u = atomeEn(p), n = taille, R = forme().l / (2 * Math.sin(Math.PI / n));
    let c, dep;
    if (u) {
      const vs = voisins(a.e, u);
      const ang = vs.length ? Math.atan2(-vs.reduce((s, v) => s + v.y - u.y, 0), -vs.reduce((s, v) => s + v.x - u.x, 0)) : 0;
      c = { x: u.x + R * Math.cos(ang), y: u.y + R * Math.sin(ang) }; dep = ang + Math.PI;
    } else { c = p; dep = n === 4 ? -Math.PI / 4 : -Math.PI / 2; }
    const s = Array.from({ length: n }, (_, i) => {
      if (u && i === 0) return u;
      const x = c.x + R * Math.cos(dep + (2 * Math.PI * i) / n), y = c.y + R * Math.sin(dep + (2 * Math.PI * i) / n);
      return atomeEn({ x, y }, 6) ?? ajouterAtome(x, y, a.e.forme === "topologique" ? "" : courant || "C");
    });
    s.forEach((x, i) => { const y = s[(i + 1) % n]; if (!voisins(a.e, x).includes(y)) lier(x, y); });
  }
  function gommer(p) {
    const e = a.e, t = texteEn(p), n = nomEn(p);
    if (t) e.textes = e.textes.filter((x) => x !== t);
    else if (n) n.nom = "";
    else {
      const x = atomeEn(p, 12), l = !x && liaisonEn(p, 8), f = !x && !l && flecheEn(p);
      if (x) e.atomes = e.atomes.filter((y) => y !== x);
      else if (l) e.liaisons = e.liaisons.filter((y) => y !== l);
      else if (f) e.fleches = e.fleches.filter((y) => y !== f);
      else {
        // zone d'un entourage, à côté des atomes
        const g = [...e.entourages].reverse().find((k) => k.atomes.some((id) => { const y = parId(e.atomes, id); return Math.hypot(p.x - y.x, p.y - y.y) < 21; }));
        if (!g) return false;
        e.entourages = e.entourages.filter((y) => y !== g);
      }
    }
    nettoyer(e);
    // un sommet sans lettre qui n'a plus de liaison ne se voit pas : il disparaît avec elle
    e.atomes = e.atomes.filter((x) => x.t || x.q || x.dnl || x.lac || voisins(e, x).length);
    nettoyer(e);
    if (!parId(a.e.entourages, actif)) actif = null;
    return true;
  }
  const morceau = (id) => { const vu = new Set([id]); for (let n = 0; n !== vu.size;) { n = vu.size; for (const l of a.e.liaisons) { if (vu.has(l.a)) vu.add(l.b); if (vu.has(l.b)) vu.add(l.a); } } return a.e.atomes.filter((x) => vu.has(x.id)); };
  const entourageActif = () => { let g = parId(a.e.entourages, actif); if (!g) { g = { id: nouvelId(a.e.entourages), atomes: [], nom: "", c: 1 + (a.e.entourages.length % 5) }; a.e.entourages.push(g); actif = g.id; } return g; };

  // ---- Gestes ----
  const t = toile(a, {
    nom: "Zone de dessin de la molécule",
    dessin() {
      let s = dessinTout(a.e, true, outil === "entourer" ? actif : null);
      if (geste?.trait) { const [u, v] = geste.trait; s += `<line x1="${r1(u.x)}" y1="${r1(u.y)}" x2="${r1(v.x)}" y2="${r1(v.y)}" stroke="#27489b" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/><circle cx="${r1(v.x)}" cy="${r1(v.y)}" r="5" fill="#27489b"/>`; }
      if (geste?.cadre) { const [u, v] = geste.cadre; s += `<rect x="${r1(Math.min(u.x, v.x))}" y="${r1(Math.min(u.y, v.y))}" width="${r1(Math.abs(u.x - v.x))}" height="${r1(Math.abs(u.y - v.y))}" fill="rgba(39,72,155,.08)" stroke="#27489b" stroke-dasharray="5 4"/>`; }
      return { html: s, boite: boiteTout(a.e) };
    },
    gestes: {
      bas(p) {
        geste = { p, x: atomeEn(p) };
        if (outil === "gomme") { geste.efface = gommer(p); t.dessiner(); }
        if (outil === "deplacer") {
          const tx = texteEn(p), nm = nomEn(p), l = !geste.x && liaisonEn(p);
          geste.cibles = tx ? [tx] : geste.x ? [geste.x] : nm ? [{ get x() { return nm.dx || 0; }, set x(v) { nm.dx = v; }, get y() { return nm.dy || 0; }, set y(v) { nm.dy = v; } }] : l ? morceau(l.a) : [];
          geste.depart = geste.cibles.map((c) => ({ x: c.x, y: c.y }));
        }
        if (outil === "fleche") geste.source = geste.x ? { a: geste.x.id } : liaisonEn(p) ? { l: liaisonEn(p).id } : null;
      },
      bouge(p) {
        if (outil === "gomme") { if (gommer(p)) geste.efface = true; }
        else if (outil === "deplacer") geste.cibles.forEach((c, i) => { c.x = r1(geste.depart[i].x + p.x - geste.p.x); c.y = r1(geste.depart[i].y + p.y - geste.p.y); });
        else if (outil === "liaison" || (outil === "atome" && geste.x)) { const u = geste.x ?? geste.p, b = bout(u, p); geste.fin = b; geste.trait = [u, b.v ?? b]; }
        else if (outil === "fleche" && geste.source) geste.trait = [ancre(a.e, geste.source), p];
        else if (outil === "entourer") geste.cadre = [geste.p, p];
        t.dessiner();
      },
      haut(p, touche) {
        const e = a.e, x = geste.x, l = !x && liaisonEn(p), g = geste;
        geste = null;
        if (outil === "gomme" || outil === "deplacer") { /* déjà fait */ }
        else if (outil === "liaison" || outil === "atome") {
          if (!touche && g.fin) { const u = x ?? ajouterAtome(g.p.x, g.p.y); lier(u, g.fin.v ?? ajouterAtome(g.fin.x, g.fin.y), ordre); }
          else if (touche && outil === "atome") { if (x) x.t = courant; else if (l) l.o = (l.o % 3) + 1; else ajouterAtome(p.x, p.y); }
          else if (touche) {
            if (x) { const q = prolonger(x), v = atomeEn(q, 9); lier(x, v && v !== x ? v : ajouterAtome(q.x, q.y), ordre); }
            else if (l) l.o = l.o === ordre ? (l.o % 3) + 1 : ordre;
            else { const u = ajouterAtome(p.x, p.y); if (e.forme === "topologique" && !courant) { const q = prolonger(u); lier(u, ajouterAtome(q.x, q.y), ordre); } }
          }
        } else if (outil === "cycle") { if (touche) poserCycle(p); }
        else if (outil === "charge") { if (x) x.q = x.q === charge ? "" : charge; }
        else if (outil === "doublet") { if (x) x.dnl = ((x.dnl || 0) + 1) % 5; }
        else if (outil === "lacune") { if (x) x.lac = x.lac ? 0 : 1; }
        else if (outil === "fleche") {
          const f = touche && flecheEn(p);
          if (f) f.c = -(f.c ?? 1);
          else if (!touche && g.source) {
            const v = atomeEn(p, 20), k = !v && liaisonEn(p), vers = v ? { a: v.id } : k ? { l: k.id } : null;
            if (vers && JSON.stringify(vers) !== JSON.stringify(g.source)) e.fleches.push({ id: nouvelId(e.fleches), de: g.source, vers, c: 1 });
          }
        } else if (outil === "entourer") {
          if (touche && x) { const k = entourageActif(), i = k.atomes.indexOf(x.id); i < 0 ? k.atomes.push(x.id) : k.atomes.splice(i, 1); if (!k.atomes.length) { e.entourages = e.entourages.filter((y) => y !== k); actif = null; } }
          else if (touche && l) { const k = entourageActif(); for (const id of [l.a, l.b]) if (!k.atomes.includes(id)) k.atomes.push(id); }
          else if (touche) { const n = nomEn(p); actif = n ? n.id : null; }
          else {
            const x0 = Math.min(g.p.x, p.x), x1 = Math.max(g.p.x, p.x), y0 = Math.min(g.p.y, p.y), y1 = Math.max(g.p.y, p.y);
            const dedans = e.atomes.filter((y) => y.x >= x0 && y.x <= x1 && y.y >= y0 && y.y <= y1);
            if (dedans.length) { const k = entourageActif(); for (const y of dedans) if (!k.atomes.includes(y.id)) k.atomes.push(y.id); }
          }
          panneau();
        } else if (outil === "texte" && touche) {
          const v = texteEn(p);
          if (v) { if (texte.trim()) v.t = texte.trim(); } else if (texte.trim()) e.textes.push({ id: nouvelId(e.textes), x: r1(p.x), y: r1(p.y), t: texte.trim() });
        }
        a.valider();
      },
    },
  });

  // ---- Barre ----
  const aide = el("p", { class: "opc-aide", role: "status" }), bas = el("div", { class: "opc-panneau" });
  const boutons = {};
  const choisir = (o) => { if (outil === "entourer" && o !== "entourer") actif = null; outil = o; maj(); panneau(); t.dessiner(); };
  const direct = (o, ic, mot, titre) => (boutons[o] = el("button", { title: titre ?? mot, "aria-label": titre ?? mot, html: `${icone(ic)}<span class="opc-mot">${mot}</span>`, onclick: () => choisir(o) }));
  const chimique = (x) => morceaux(x).map((m) => (m.ind ? `<sub>${m.t}</sub>` : esc(m.t))).join("");

  const mForme = menu(a, "", (v, fermer) => {
    v.append(el("div", { class: "opc-liste" }, ...Object.entries(FORMES).map(([k, f]) => el("button", { "aria-pressed": String(a.e.forme === k), onclick: () => { a.e.forme = k; courant = f.defaut; outil = k === "topologique" ? "liaison" : "atome"; a.valider(); fermer(); maj(); panneau(); } }, "Formule " + f.nom.toLowerCase()))),
      el("h5", {}, "Le dessin déjà fait n'est pas converti"));
  }, "Écriture de la molécule");
  const mAtome = menu(a, "", (v, fermer) => {
    const mettre = (x) => { courant = x; if (outil !== "liaison") outil = "atome"; fermer(); choisir(outil === "liaison" && x === "" ? "liaison" : "atome"); };
    const g = (l) => el("div", { class: "opc-grille" }, ...l.map((x) => el("button", { "aria-pressed": String(courant === x), html: `<span>${chimique(x)}</span>`, onclick: () => mettre(x) })));
    const champ = el("input", { type: "text", class: "opc-court", maxlength: 14, "aria-label": "Autre atome ou groupe", placeholder: "Autre", onkeydown: (ev) => { if (ev.key === "Enter" && champ.value.trim()) { ev.preventDefault(); mettre(champ.value.trim()); } } });
    v.append(el("h5", {}, "Atomes"), g(ATOMES), el("h5", {}, "Groupes d'atomes"), g(GROUPES), el("h5", {}, "Autre"),
      el("div", { class: "opc-grille" }, champ, el("button", { onclick: () => champ.value.trim() && mettre(champ.value.trim()) }, "Choisir"), a.e.forme === "topologique" && el("button", { "aria-pressed": String(courant === ""), onclick: () => mettre("") }, "Sommet sans lettre")));
  }, "Atome ou groupe à poser");
  const mCycle = menu(a, "Cycle", (v, fermer) => v.append(el("div", { class: "opc-liste" }, ...[3, 4, 5, 6].map((n) => el("button", { "aria-pressed": String(outil === "cycle" && taille === n), onclick: () => { taille = n; fermer(); choisir("cycle"); } }, `Cycle à ${n} atomes`)))), "Poser un cycle");
  const mPlus = menu(a, "Électrons", (v, fermer) => {
    const b = (nom, actifQuand, f) => el("button", { "aria-pressed": String(actifQuand), onclick: () => { f(); fermer(); } }, nom);
    v.append(el("h5", {}, "Charges"), el("div", { class: "opc-grille" }, ...["+", "−", "2+", "2−", "δ+", "δ−"].map((c) => b(c, outil === "charge" && charge === c, () => { charge = c; choisir("charge"); }))),
      el("h5", {}, "Schéma de Lewis"), el("div", { class: "opc-liste" }, b("Doublet non liant", outil === "doublet", () => choisir("doublet")), b("Lacune électronique", outil === "lacune", () => choisir("lacune"))),
      el("h5", {}, "Mécanisme"), el("div", { class: "opc-liste" }, b("Flèche courbe", outil === "fleche", () => choisir("fleche"))));
  }, "Charges, doublets, lacunes, flèches courbes");
  const ordres = [["simple", 1, "Liaison simple"], ["double", 2, "Liaison double"], ["triple", 3, "Liaison triple"]].map(([ic, o, nom]) => {
    const b = el("button", { title: nom, "aria-label": nom, html: icone(ic), onclick: () => { ordre = o; choisir("liaison"); } });
    b.ordre = o;
    return b;
  });
  a.barre.append(mForme, separateur(), ...ordres, mAtome, mCycle, mPlus, separateur(),
    direct("entourer", "entourer", "Annoter", "Entourer et annoter"), direct("texte", "texte", "Texte", "Poser un texte"), direct("deplacer", "deplacer", "Déplacer"),
    ...(a.commune ? [] : [direct("gomme", "gomme", "Gomme")]), a.finBarre);
  a.finBarre.append(boutonVider(a, () => { const { forme: f, h } = a.e; a.e = { ...structuredClone(VIDE), forme: f, h }; actif = null; }));

  function maj() {
    Object.assign(ui, { outil, ordre, courant, taille, charge, forme: a.e.forme });
    mForme.bouton.textContent = forme().nom;
    mAtome.bouton.innerHTML = "<span>Atome : <b>" + (courant ? chimique(courant) : "sommet") + "</b></span>";
    for (const b of ordres) b.setAttribute("aria-pressed", String(outil === "liaison" && ordre === b.ordre));
    for (const [k, b] of Object.entries(boutons)) b.setAttribute("aria-pressed", String(outil === k));
    mAtome.bouton.setAttribute("aria-pressed", String(outil === "atome"));
    mCycle.bouton.setAttribute("aria-pressed", String(outil === "cycle"));
    mPlus.bouton.setAttribute("aria-pressed", String(["charge", "doublet", "lacune", "fleche"].includes(outil)));
    aide.textContent = AIDES[outil];
  }
  function panneau() {
    bas.replaceChildren();
    if (outil === "texte") {
      const c = el("input", { type: "text", maxlength: 60, value: texte, placeholder: "δ+, →, 2, acide…", oninput: () => { ui.texte = texte = c.value; } });
      bas.append(el("label", {}, "Texte à poser", c));
    }
    const g = outil === "entourer" && parId(a.e.entourages, actif);
    if (g) {
      const c = el("input", { type: "text", maxlength: 60, value: g.nom, placeholder: "Ton annotation", oninput: () => { g.nom = c.value; t.dessiner(); a.valider("nom" + g.id); } });
      bas.append(el("label", {}, "Annotation", c), choixCouleur(g.c, (i) => { g.c = i; a.valider(); panneau(); t.dessiner(); }),
        el("button", { onclick: () => { actif = null; panneau(); t.dessiner(); } }, "Nouvel entourage"),
        el("button", { onclick: () => { a.e.entourages = a.e.entourages.filter((x) => x !== g); actif = null; a.valider(); panneau(); t.dessiner(); } }, "Supprimer"));
    } else if (outil === "entourer" && a.e.entourages.length) {
      bas.append("Reprendre :", ...a.e.entourages.map((x, i) => el("button", { onclick: () => { actif = x.id; panneau(); t.dessiner(); } }, el("span", { class: "opc-pastille", style: `background:${COULEURS[x.c ?? 1]};width:14px;height:14px` }), x.nom || `Entourage ${i + 1}`)));
    }
  }
  a.redessiner = () => { if (!parId(a.e.entourages, actif)) actif = null; maj(); panneau(); t.dessiner(); };
  a.boite.append(aide, t.svg, bas, t.poignee);
  a.redessiner();
  // Les étiquettes sont mesurées : on recommence quand la police du site est chargée
  document.fonts?.load(`500 ${TAILLE}px Inter`).then(() => { memoire.clear(); if (!a.signal.aborted && !geste) t.dessiner(); }).catch(() => {});
  a.outil.gommer = (x, y) => { const r = t.svg.getBoundingClientRect(); if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false; const ok = gommer(t.point({ clientX: x, clientY: y })); if (ok) { t.dessiner(); panneau(); } return ok; };
  return a.outil;
}
