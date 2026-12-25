// Socle des outils de physique-chimie de l'espace de travail : annuler et rétablir, menus déroulants, toile de dessin.
// Aucun de ces outils ne vérifie, ne complète ni ne corrige ce que fait l'élève.

export const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const r1 = (x) => Math.round(x * 10) / 10;
export const COULEURS = ["#1e2333", "#27489b", "#b3261e", "#2e7d54", "#b4532a", "#6b46a8"];
export const NOMS_COULEURS = ["noir", "bleu", "rouge", "vert", "orange", "violet"];

// el("button", { class, title, onclick, "aria-label" }, enfants…)
export function el(tag, attrs = {}, ...enfants) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "html") n.innerHTML = v;
    else n.setAttribute(k, v === true ? "" : v);
  }
  if (tag === "button" && !attrs.type) n.type = "button";
  n.append(...enfants.filter((x) => x !== null && x !== undefined && x !== false));
  return n;
}

const ICONES = {
  annuler: '<path d="M7 7H13a5 5 0 0 1 0 10H8M7 7l3.5-3.5M7 7l3.5 3.5"/>',
  retablir: '<path d="M15 7H9a5 5 0 0 0 0 10h5M15 7l-3.5-3.5M15 7l-3.5 3.5"/>',
  gomme: '<path d="M8.5 18.5 3.8 13.8a1.5 1.5 0 0 1 0-2.1l7.4-7.4a1.5 1.5 0 0 1 2.1 0l4.9 4.9a1.5 1.5 0 0 1 0 2.1l-7.2 7.2zM7.5 8l6.9 6.9M8.5 18.5H18"/>',
  deplacer: '<path d="M11 3v16M3 11h16M11 3 8.8 5.2M11 3l2.2 2.2M11 19l-2.2-2.2M11 19l2.2-2.2M3 11l2.2-2.2M3 11l2.2 2.2M19 11l-2.2-2.2M19 11l-2.2 2.2"/>',
  texte: '<path d="M5 6V4.5h12V6M11 4.5v13M8.5 17.5h5"/>',
  entourer: '<ellipse cx="11" cy="11" rx="8" ry="5.5" stroke-dasharray="3 2.2"/>',
  selection: '<path d="M6 3.5 17 11l-5 1.2-2.4 4.8z"/>',
  crayon: '<path d="M4 18l1-4L15 4l3 3L8 17z"/>',
  simple: '<path d="M4 15 18 7"/>',
  double: '<path d="M4 13 17 5.6M5.5 17 18.5 9.6"/>',
  triple: '<path d="M3 12 16 4.6M4.5 15.2l13-7.4M6 18.4 19 11"/>',
};
export const icone = (n) => `<svg viewBox="0 0 22 22" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[n] ?? ""}</svg>`;

const CSS = `
.opc { position:relative; border:1px solid var(--ligne-forte,#d3cab9); border-radius:14px; background:#fff; color:var(--texte,#1e2333); font-size:.95rem; line-height:1.4; }
.opc *, .opc-apercu * { box-sizing:border-box; }
.opc button { font:inherit; font-weight:500; min-height:38px; min-width:38px; padding:5px 10px; border-radius:9px; border:1px solid transparent; background:transparent; color:var(--texte,#1e2333); cursor:pointer; display:inline-flex; align-items:center; justify-content:center; gap:6px; white-space:nowrap; touch-action:manipulation; }
.opc button:hover:not(:disabled) { background:var(--accent-clair,#e8edf8); }
.opc button[aria-pressed="true"], .opc button[aria-pressed="true"]:hover:not(:disabled) { background:var(--accent,#27489b); color:#fff; }
.opc button:disabled { opacity:.35; cursor:default; }
.opc button:focus-visible, .opc input:focus-visible { outline:3px solid rgba(39,72,155,.35); outline-offset:1px; }
.opc-barre { display:flex; flex-wrap:wrap; gap:3px; align-items:center; padding:6px; background:#f4f0e7; border-bottom:1px solid var(--ligne,#e6dfd2); border-radius:13px 13px 0 0; }
.opc-sep { width:1px; align-self:stretch; margin:5px 4px; background:var(--ligne-forte,#d3cab9); }
.opc-fin { margin-left:auto; display:flex; gap:2px; }
.opc-menu { position:relative; }
.opc-menu > button::after { content:""; width:0; height:0; border:4.5px solid transparent; border-top-color:currentColor; margin:4px 0 0 1px; }
.opc-volet { position:absolute; z-index:30; top:calc(100% + 5px); left:0; background:#fff; border:1px solid var(--ligne-forte,#d3cab9); border-radius:12px; box-shadow:0 8px 28px rgba(30,35,51,.18); padding:8px; width:max-content; max-width:min(340px,86vw); max-height:360px; overflow:auto; }
.opc-volet[hidden] { display:none; }
.opc-volet h5 { margin:6px 4px 3px; font:600 .74rem/1.3 Inter,system-ui,sans-serif; letter-spacing:.04em; text-transform:uppercase; color:var(--doux,#676b78); }
.opc-grille { display:flex; flex-wrap:wrap; gap:3px; }
.opc-liste { display:grid; gap:2px; }
.opc-liste button { justify-content:flex-start; text-align:left; white-space:normal; }
.opc-liste svg, .opc-grille svg { flex:none; }
.opc-aide { margin:0; padding:7px 12px; font-size:.86rem; color:var(--doux,#676b78); border-bottom:1px solid var(--ligne,#e6dfd2); min-height:34px; }
.opc-toile { display:block; width:100%; touch-action:none; cursor:crosshair; background:#fff; user-select:none; -webkit-user-select:none; }
.opc-toile text, .opc-apercu text { font-family:Inter,system-ui,sans-serif; }
.opc-repos > :is(.opc-corps,.opc-toile):last-child { border-radius:0 0 13px 13px; }
.opc-poignee { display:flex; justify-content:center; padding:2px; border-top:1px solid var(--ligne,#e6dfd2); }
.opc-poignee button { font-size:.82rem; color:var(--doux,#676b78); min-height:30px; }
.opc-panneau { display:flex; flex-wrap:wrap; gap:8px 12px; align-items:center; padding:10px 12px; border-top:1px solid var(--ligne,#e6dfd2); }
.opc-panneau:empty { display:none; }
.opc-panneau label { display:inline-flex; align-items:center; gap:6px; margin:0; font-size:.88rem; color:var(--doux,#676b78); font-weight:500; }
.opc input[type=text], .opc input[type=number] { font:inherit; padding:6px 9px; border:1px solid var(--ligne-forte,#d3cab9); border-radius:8px; background:#fff; color:inherit; width:auto; min-height:38px; }
.opc input.opc-court { width:72px; }
.opc-pastille { width:22px; height:22px; border-radius:50%; display:block; }
.opc button.opc-couleur { min-width:32px; min-height:32px; padding:3px; border-radius:50%; }
.opc button.opc-couleur[aria-pressed="true"], .opc button.opc-couleur[aria-pressed="true"]:hover:not(:disabled) { background:#fff; box-shadow:0 0 0 2px var(--accent,#27489b); }
.opc-corps { padding:12px; }

.opc-ligne { position:relative; display:inline-flex; align-items:center; min-height:44px; min-width:90px; padding:4px 10px; border:1px solid var(--ligne-forte,#d3cab9); border-radius:9px; background:#fff; font-size:1.15rem; cursor:text; }
.opc-ligne:focus-within { border-color:var(--accent,#27489b); box-shadow:0 0 0 3px rgba(39,72,155,.15); }
.opc-ligne input.opc-saisie { position:absolute; inset:0; width:100%; height:100%; min-height:0; opacity:0; border:0; padding:0; cursor:text; font-size:16px; }
.opc-rendu { white-space:pre; font-family:"KaTeX_Main","Cambria Math","Times New Roman",serif; font-size:1.12em; line-height:1.7; }
.opc-rendu sup, .opc-rendu sub { font-size:.7em; line-height:0; position:relative; vertical-align:baseline; }
.opc-rendu sup { top:-.55em; } .opc-rendu sub { top:.32em; }
.opc-rendu i { font-style:italic; padding-right:.03em; }
.opc-az { display:inline-flex; flex-direction:column; text-align:right; vertical-align:middle; font-size:.68em; line-height:1.12; margin:0 1px 0 3px; min-width:.6em; }
.opc-az > span { min-height:1.12em; display:block; }
.opc-az .opc-creux { border:1px dashed #b9ae98; border-radius:3px; min-width:.8em; }
.opc-curseur { display:inline-block; width:0; height:1.15em; border-left:2px solid var(--accent,#27489b); margin:0 -1px; vertical-align:-.2em; animation:opc-cli 1.1s steps(2,start) infinite; }
.opc-rendu sup .opc-curseur, .opc-rendu sub .opc-curseur, .opc-az .opc-curseur { height:1em; }
@keyframes opc-cli { to { visibility:hidden; } }
@media (prefers-reduced-motion:reduce) { .opc-curseur { animation:none; } }
.opc-indic { color:#a3a3ab; font-size:.92rem; }
.opc-clavier { display:flex; flex-wrap:wrap; gap:4px; align-items:center; padding:8px; border-top:1px solid var(--ligne,#e6dfd2); background:#f4f0e7; border-radius:0 0 13px 13px; }
.opc .opc-clavier > button, .opc .opc-clavier > span > button { background:#fff; border-color:var(--ligne,#e6dfd2); }
.opc-repos > :is(.opc-clavier,.opc-poignee), .opc-clavier[hidden] { display:none; }
.opc-clavier > span { display:inline-flex; flex-wrap:wrap; gap:3px; }
.opc-clavier button[aria-pressed="true"], .opc .opc-clavier > span > button[aria-pressed="true"] { background:var(--accent,#27489b); color:#fff; }
.opc-clavier .opc-volet { top:auto; bottom:calc(100% + 5px); }
.opc-eq { display:flex; align-items:center; gap:8px; margin-bottom:8px; }
.opc-apercu .opc-rendu { font-size:1.25rem; }
.opc-eq > span:first-child:not(.opc-rendu) { flex:0 0 auto; min-width:22px; color:var(--doux,#676b78); font-size:.86rem; font-weight:500; }
.opc-eq .opc-ligne { flex:1; min-width:0; overflow-x:auto; }
.opc-defile { overflow-x:auto; padding-bottom:4px; }
.opc table.opc-tab, .opc-apercu table.opc-tab { border-collapse:collapse; display:table; width:auto; border:0; margin:0; background:#fff; position:static; border-radius:0; }
.opc table.opc-tab :is(td,th), .opc-apercu table.opc-tab :is(td,th) { border:1px solid var(--ligne-forte,#d3cab9); padding:3px; text-align:center; background:#fff; font-weight:400; }
.opc-apercu table.opc-tab :is(td,th) { padding:6px 12px; }
.opc-apercu table.opc-tab :is(td,th):not(.opc-op) { min-width:52px; }
.opc table.opc-tab .opc-op, .opc-apercu table.opc-tab .opc-op { border-left:0; border-right:0; padding:3px 1px; }
.opc-tab .opc-ligne { min-width:84px; border-color:transparent; justify-content:center; width:100%; }
.opc-tab th .opc-ligne { min-width:104px; }
.opc-axe { display:flex; align-items:stretch; min-width:max-content; padding:4px 4px 0; }
.opc-zone { display:flex; flex-direction:column; align-items:center; justify-content:flex-end; min-width:130px; padding:0 8px 10px; border-bottom:3px solid var(--texte,#1e2333); }
.opc-borne { display:flex; flex-direction:column; align-items:center; width:0; position:relative; }
.opc-borne::before { content:""; position:absolute; bottom:-6px; top:0; border-left:2px dashed var(--accent,#27489b); }
.opc-bornes { display:flex; min-width:max-content; padding:8px 4px 0; }
.opc-pointe { align-self:flex-end; width:0; height:0; border:8px solid transparent; border-left:13px solid var(--texte,#1e2333); border-right:0; margin-bottom:-6.5px; }
.opc-apercu { max-width:100%; overflow-x:auto; margin:8px 0; }
.opc-apercu svg { max-width:100%; height:auto; display:block; }
.opc-vide { color:var(--doux,#676b78); font-style:italic; }
@media (max-width:560px) { .opc button .opc-mot { display:none; } }
`;
export function styles() {
  if (document.getElementById("opc-styles")) return;
  const s = el("style", { id: "opc-styles" });
  s.textContent = CSS;
  document.head.append(s);
}

// Atelier : état JSON, historique, barre d'outils. Un outil lit et modifie a.e, puis appelle a.valider().
// options.ui : réglages en cours (outil choisi, couleur…), gardés quand l'espace de travail recrée le bloc pour annuler.
// options.commune : l'espace de travail fournit déjà la gomme, Annuler et Rétablir ; l'outil n'affiche pas les siens.
export function atelier(zone, etat, defaut, nom, { changer, commune = false, ui = {} } = {}) {
  styles();
  const fin = new AbortController();
  const a = { e: structuredClone({ ...defaut, ...(etat ?? {}) }), signal: fin.signal, commune, ui, lignes: [], redessiner() {} };
  let dernier = JSON.stringify(a.e), passe = [], futur = [], cle = null, quand = 0;
  a.boite = el("section", { class: "opc", "aria-label": nom });
  a.barre = el("div", { class: "opc-barre", role: "toolbar", "aria-label": `Outils : ${nom}` });
  a.boite.append(a.barre);
  zone.replaceChildren(a.boite);
  // Le clavier et les réglages de taille ne s'affichent que pour le bloc en cours. Le repli attend un peu : la page ne bouge pas sous le doigt.
  const repos = (oui) => a.boite.classList.toggle("opc-repos", oui);
  repos(true);
  for (const type of ["pointerdown", "focusin"]) document.addEventListener(type, (ev) => { if (a.boite.contains(ev.target)) repos(false); else if (!a.boite.classList.contains("opc-repos")) setTimeout(() => { if (!a.boite.contains(document.activeElement)) repos(true); }, 300); }, { signal: fin.signal, capture: true });

  const bA = el("button", { title: "Annuler (Ctrl+Z)", "aria-label": "Annuler", html: icone("annuler"), onclick: () => aller(passe, futur) });
  const bR = el("button", { title: "Rétablir (Ctrl+Y)", "aria-label": "Rétablir", html: icone("retablir"), onclick: () => aller(futur, passe) });
  a.finBarre = el("div", { class: "opc-fin" }, ...(commune ? [] : [bA, bR]));
  const boutons = () => { bA.disabled = !passe.length; bR.disabled = !futur.length; };
  boutons();
  function aller(de, vers) {
    if (!de.length) return;
    vers.push(dernier);
    dernier = de.pop();
    a.e = JSON.parse(dernier);
    cle = null;
    boutons();
    a.redessiner();
    changer?.(JSON.parse(dernier));
  }
  // groupe : les frappes rapprochées dans une même case s'annulent ensemble
  a.valider = (groupe = null) => {
    if (commune) return changer?.();
    const j = JSON.stringify(a.e);
    if (j === dernier) return;
    const t = Date.now();
    if (!(groupe && groupe === cle && t - quand < 900 && passe.length)) { passe.push(dernier); if (passe.length > 200) passe.shift(); }
    cle = groupe; quand = t; dernier = j; futur = [];
    boutons();
    changer?.(JSON.parse(j));
  };
  a.boite.addEventListener("keydown", (ev) => {
    if (commune || !(ev.ctrlKey || ev.metaKey) || ev.altKey) return;
    const k = ev.key.toLowerCase();
    if (k === "z" && !ev.shiftKey) aller(passe, futur);
    else if (k === "y" || (k === "z" && ev.shiftKey)) aller(futur, passe);
    else return;
    ev.preventDefault();
    ev.stopPropagation();
  });
  a.outil = {
    lire: () => JSON.parse(JSON.stringify(a.e)),
    focus() { (a.lignes[0] ?? a.barre.querySelector("button"))?.focus?.(); },
    gommer: (x, y) => a.lignes.some((l) => l.gommer(x, y)),
    detruire() { fin.abort(); zone.replaceChildren(); },
  };
  return a;
}

export const separateur = () => el("span", { class: "opc-sep" });

// Bouton à menu déroulant. remplir(volet, fermer) est appelé à chaque ouverture.
export function menu(a, etiquette, remplir, titre) {
  const volet = el("div", { class: "opc-volet", hidden: true });
  const b = el("button", { "aria-haspopup": "true", "aria-expanded": "false", title: titre, html: etiquette });
  const fermer = () => { volet.hidden = true; b.setAttribute("aria-expanded", "false"); };
  b.addEventListener("click", () => {
    if (!volet.hidden) return fermer();
    volet.replaceChildren();
    remplir(volet, fermer);
    volet.hidden = false;
    b.setAttribute("aria-expanded", "true");
    volet.style.left = "0px";
    const v = volet.getBoundingClientRect(), page = a.boite.closest(".esp-page")?.getBoundingClientRect();
    const gauche = (page?.left ?? 0) + 8, droite = Math.min(page?.right ?? Infinity, document.documentElement.clientWidth) - 8;
    if (v.right > droite) volet.style.left = Math.max(gauche - v.left, droite - v.right) + "px";
  });
  document.addEventListener("pointerdown", (ev) => { if (!volet.hidden && !n.contains(ev.target)) fermer(); }, { signal: a.signal, capture: true });
  const n = el("div", { class: "opc-menu", onkeydown: (ev) => { if (ev.key === "Escape" && !volet.hidden) { fermer(); b.focus(); ev.stopPropagation(); } } }, b, volet);
  n.bouton = b;
  n.fermer = fermer;
  return n;
}

// Bouton « Tout effacer » : annulable, donc sans demande de confirmation.
export const boutonVider = (a, vider) => el("button", { title: "Tout effacer (annulable)", onclick: () => { vider(); a.valider(); a.redessiner(); } }, "Tout effacer");

// Toile SVG. dessin() renvoie { html, boite: [x0, y0, x1, y1] | null } ; gestes = { bas(p, ev), bouge(p), haut(p, touche) }.
// touche vaut true si le pointeur n'a presque pas bougé.
export function toile(a, { dessin, gestes, nom }) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "opc-toile");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", nom);
  let depart = null, bouge = false, vue = [0, 0, 640, 320];
  const hauteur = () => a.e.h ?? 320;
  const cadrer = (b) => {
    const l = Math.max(300, svg.clientWidth || 640);
    vue = [0, 0, l, hauteur()];
    if (b) {
      // la vue ne change que si le dessin déborde vraiment
      const x0 = b[0] < 0 ? b[0] - 12 : 0, y0 = b[1] < 0 ? b[1] - 12 : 0;
      vue = [x0, y0, (b[2] > l ? b[2] + 12 : l) - x0, (b[3] > hauteur() ? b[3] + 12 : hauteur()) - y0];
    }
    svg.style.height = hauteur() + "px";
    svg.setAttribute("viewBox", vue.map(r1).join(" "));
  };
  const t = {
    svg,
    get vue() { return vue; },
    dessiner() { const d = dessin(vue); if (!depart) cadrer(d.boite); svg.innerHTML = d.html; },
    point(ev) { const m = svg.getScreenCTM(); const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse()); return { x: p.x, y: p.y }; },
  };
  svg.addEventListener("pointerdown", (ev) => {
    if (ev.button || depart) return;
    ev.preventDefault();
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    svg.setPointerCapture(ev.pointerId);
    const p = t.point(ev);
    depart = { id: ev.pointerId, cx: ev.clientX, cy: ev.clientY };
    bouge = false;
    gestes.bas(p, ev);
  });
  svg.addEventListener("pointermove", (ev) => {
    if (!depart || ev.pointerId !== depart.id) return;
    if (!bouge && Math.hypot(ev.clientX - depart.cx, ev.clientY - depart.cy) < 7) return;
    bouge = true;
    gestes.bouge(t.point(ev));
  });
  const finir = (ev) => {
    if (!depart || ev.pointerId !== depart.id) return;
    depart = null;
    gestes.haut(t.point(ev), !bouge);
    t.dessiner();
  };
  svg.addEventListener("pointerup", finir);
  svg.addEventListener("pointercancel", finir);
  const ro = new ResizeObserver(() => { if (!depart) t.dessiner(); });
  ro.observe(svg);
  a.signal.addEventListener("abort", () => ro.disconnect());
  t.poignee = el("div", { class: "opc-poignee" },
    el("button", { onclick: () => { a.e.h = Math.min(900, hauteur() + 120); a.valider(); t.dessiner(); } }, "Agrandir la zone"),
    el("button", { onclick: () => { a.e.h = Math.max(200, hauteur() - 120); a.valider(); t.dessiner(); } }, "Réduire la zone"));
  return t;
}

export const distSegment = (p, a, b) => {
  const dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy || 1;
  const k = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2));
  return Math.hypot(p.x - a.x - k * dx, p.y - a.y - k * dy);
};
export const nouvelId = (...listes) => 1 + Math.max(0, ...listes.flat().map((o) => o.id));
export function pointeFleche(x1, y1, x2, y2, c, t = 9) {
  const u = Math.atan2(y2 - y1, x2 - x1), p = (d) => `${r1(x2 - t * Math.cos(u + d))},${r1(y2 - t * Math.sin(u + d))}`;
  return `<polygon points="${r1(x2)},${r1(y2)} ${p(0.42)} ${p(-0.42)}" fill="${c}"/>`;
}
export function elargir(b, x, y, m = 0) {
  if (!b) return [x - m, y - m, x + m, y + m];
  return [Math.min(b[0], x - m), Math.min(b[1], y - m), Math.max(b[2], x + m), Math.max(b[3], y + m)];
}
// Largeur d'un texte en pixels, pour les étiquettes dessinées
let regle = null;
export function largeurTexte(t, taille, gras = 500) {
  regle ??= document.createElement("canvas").getContext("2d");
  regle.font = `${gras} ${taille}px Inter, system-ui, sans-serif`;
  return regle.measureText(t).width;
}
export function apercuSvg(html, b, nom) {
  if (!b) return `<p class="opc-vide">Rien de dessiné.</p>`;
  const m = 14, l = b[2] - b[0] + 2 * m, h = b[3] - b[1] + 2 * m;
  return `<div class="opc-apercu"><svg viewBox="${[b[0] - m, b[1] - m, l, h].map(r1).join(" ")}" width="${r1(l)}" height="${r1(h)}" role="img" aria-label="${esc(nom)}">${html}</svg></div>`;
}
export function choixCouleur(actuelle, choisir) {
  const g = el("span", { class: "opc-grille", role: "group", "aria-label": "Couleur" });
  COULEURS.forEach((c, i) => g.append(el("button", { class: "opc-couleur", title: NOMS_COULEURS[i], "aria-label": NOMS_COULEURS[i], "aria-pressed": String(i === (actuelle ?? 0)), onclick: () => choisir(i) }, el("span", { class: "opc-pastille", style: `background:${c}` }))));
  return g;
}
