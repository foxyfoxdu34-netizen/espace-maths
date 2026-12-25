// Dessin libre : main levée, segment, flèche, cercle, point nommé, texte ; sur fond blanc, quadrillé, repère ou figure de l'énoncé.
// État : { fond: "blanc" | "quadrille" | "repere" | "figure:0"…, h, objets: [{ t, c, … }] }, dans un cadre de 600 × h unités.
import { el, ICONES } from "../champs.js";

const L = 600, PAS = 30, COULEURS = [["#1e2333", "Noir"], ["#27489b", "Bleu"], ["#b3261e", "Rouge"], ["#2e7d54", "Vert"]];
const OUTILS = [["main", ICONES.crayon, "Main levée"], ["seg", ICONES.segment, "Segment"], ["fleche", ICONES.fleche, "Flèche"], ["cercle", ICONES.cercle, "Cercle : du centre vers le bord"], ["point", ICONES.point, "Point nommé"], ["texte", ICONES.lettre, "Texte"]];
const ech = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const n1 = (x) => Math.round(x * 10) / 10;

function trace(o) {
  const st = `stroke="${o.c}" fill="none"`;
  if (o.t === "main") return `<path ${st} d="M${o.p.map((q) => q.join(" ")).join("L")}${o.p.length === 1 ? "l.1 0" : ""}"/>`;
  if (o.t === "seg") return `<path ${st} d="M${o.a.join(" ")}L${o.b.join(" ")}"/>`;
  if (o.t === "fleche") {
    const [x, y] = o.b, g = Math.atan2(y - o.a[1], x - o.a[0]), p = (d) => `${n1(x - 13 * Math.cos(g + d))} ${n1(y - 13 * Math.sin(g + d))}`;
    return `<path ${st} d="M${o.a.join(" ")}L${x} ${y}M${p(.45)}L${x} ${y}L${p(-.45)}"/>`;
  }
  if (o.t === "cercle") return `<circle ${st} cx="${o.a[0]}" cy="${o.a[1]}" r="${n1(Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]))}"/>`;
  if (o.t === "point") return `<path ${st} d="M${o.a[0] - 5} ${o.a[1] - 5}l10 10m0-10l-10 10"/><text x="${o.a[0] + 9}" y="${o.a[1] - 8}" fill="${o.c}" font-style="italic">${ech(o.s)}</text>`;
  return `<text x="${o.a[0]}" y="${o.a[1] + 6}" fill="${o.c}">${ech(o.s)}</text>`;
}
// Distance d'un point à un objet
function distance(o, [x, y]) {
  const seg = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy); };
  if (o.t === "main") return Math.min(...o.p.map((q, i) => seg(o.p[Math.max(0, i - 1)], q)));
  if (o.t === "cercle") return Math.abs(Math.hypot(x - o.a[0], y - o.a[1]) - Math.hypot(o.b[0] - o.a[0], o.b[1] - o.a[1]));
  if (o.b) return seg(o.a, o.b);
  return seg(o.a, [o.a[0] + 10 * (o.s?.length ?? 0), o.a[1]]);
}

export const dessin = {
  id: "dessin", type: "bloc", menu: "figures", libelle: "Dessin", icone: ICONES.crayon, aide: "Figure, courbe ou schéma à la main",
  nouveau: () => ({ fond: "blanc", h: 330, objets: [] }),
  monter(zone, etat, ctx) {
    const e = etat;
    let outil = "main", couleur = COULEURS[0][0], cours = null;
    const cadre = el("div", "esp-dessin"), barre = el("div", "esp-actions esp-dessin-outils"), figure = el("div", "esp-dessin-fond");
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("role", "img"); s.setAttribute("aria-label", "Dessin de l'élève");
    cadre.append(figure, s);
    function fond() {
      const f = /^figure:(\d+)$/.exec(e.fond);
      figure.innerHTML = f ? ctx.figures[+f[1]] ?? "" : "";
      figure.firstElementChild?.setAttribute("preserveAspectRatio", "xMidYMid meet");
      cadre.style.aspectRatio = `${L} / ${e.h}`;
      s.setAttribute("viewBox", `0 0 ${L} ${e.h}`);
    }
    function grille() {
      if (e.fond !== "quadrille" && e.fond !== "repere") return "";
      let d = "";
      for (let x = PAS; x < L; x += PAS) d += `M${x} 0V${e.h}`;
      for (let y = PAS; y < e.h; y += PAS) d += `M0 ${y}H${L}`;
      const ox = L / 2, oy = Math.round(e.h / 2 / PAS) * PAS;
      return `<path d="${d}" stroke="#d9d2c4" stroke-width="1" fill="none"/>` + (e.fond === "repere"
        ? `<path d="M0 ${oy}H${L - 3}m-9-5l9 5-9 5M${ox} ${e.h}V3m-5 9l5-9 5 9M${ox + PAS} ${oy - 5}v10M${ox - 5} ${oy - PAS}h10" stroke="#676b78" stroke-width="1.6" fill="none"/>` : "");
    }
    const dessiner = () => { s.innerHTML = `${grille()}<g stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" font-size="19">${[...e.objets, ...(cours ? [cours] : [])].map(trace).join("")}</g>`; };
    const position = (ev) => { const r = s.getBoundingClientRect(); return [n1((ev.clientX - r.left) * L / r.width), n1((ev.clientY - r.top) * e.h / r.height)]; };
    // Sur quadrillage, les extrémités se posent sur les nœuds proches
    const aimant = (p) => (e.fond === "quadrille" || e.fond === "repere" ? p.map((v) => { const g = Math.round(v / PAS) * PAS; return Math.abs(g - v) < 7 ? g : v; }) : p);
    fond(); dessiner();
    zone.append(cadre);
    const vue = {
      lire: () => structuredClone(e),
      gommer(cible, x, y) {
        if (!cadre.contains(cible)) return false;
        const p = position({ clientX: x, clientY: y }), i = e.objets.findLastIndex((o) => distance(o, p) < 9);
        if (i < 0) return false;
        e.objets.splice(i, 1); dessiner();
        return true;
      },
    };
    if (ctx.lectureSeule) return vue;

    const groupe = (liste, actif, choisir, cls) => {
      const g = el("span", "esp-segments " + cls);
      const bs = liste.map(([v, contenu, aide]) => { const b = ctx.bouton("", () => { choisir(v); bs.forEach((x) => x.setAttribute("aria-pressed", String(x === b))); }, { icone: contenu, aide }); b.setAttribute("aria-pressed", String(v === actif)); return b; });
      g.append(...bs);
      return g;
    };
    const f = el("select");
    f.setAttribute("aria-label", "Fond du dessin");
    const fonds = [["blanc", "Fond blanc"], ["quadrille", "Quadrillage"], ["repere", "Repère"], ...ctx.figures.map((_, i) => [`figure:${i}`, ctx.figures.length > 1 ? `Figure ${i + 1} de l'énoncé` : "Figure de l'énoncé"])];
    for (const [v, t] of fonds) f.append(new Option(t, v, false, v === e.fond));
    f.addEventListener("change", () => { e.fond = f.value; fond(); dessiner(); ctx.signaler(); });
    barre.append(groupe(OUTILS, outil, (v) => { outil = v; }, ""), groupe(COULEURS.map(([c, nom]) => [c, `<i style="background:${c}"></i>`, nom]), couleur, (v) => { couleur = v; }, "esp-couleurs"), f);
    zone.prepend(barre);

    // Nom d'un point ou texte : petite case posée sur le dessin
    function nommer(o) {
      const i = el("input", "esp-dessin-saisie");
      i.style.left = `${o.a[0] / L * 100}%`; i.style.top = `${o.a[1] / e.h * 100}%`;
      i.setAttribute("aria-label", o.t === "point" ? "Nom du point" : "Texte"); i.maxLength = 40;
      let fini = false;
      const finir = () => {
        if (fini) return;
        fini = true;
        o.s = i.value.trim(); i.remove(); cours = null;
        if (o.s || o.t === "point") { e.objets.push(o); ctx.signaler(); }
        dessiner();
      };
      i.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === "Escape") { ev.preventDefault(); finir(); } });
      i.addEventListener("blur", finir);
      cadre.append(i);
      setTimeout(() => i.focus());
    }
    s.addEventListener("pointerdown", (ev) => {
      if (ev.button) return;
      if (cadre.querySelector("input")) return; // le clic valide la case ouverte
      ev.preventDefault();
      const p = position(ev);
      if (outil === "point" || outil === "texte") { const o = { t: outil, c: couleur, a: outil === "point" ? aimant(p) : p, s: "" }; cours = outil === "point" ? o : null; dessiner(); nommer(o); return; }
      s.setPointerCapture(ev.pointerId);
      cours = outil === "main" ? { t: "main", c: couleur, p: [p] } : { t: outil, c: couleur, a: aimant(p), b: aimant(p) };
      dessiner();
    });
    s.addEventListener("pointermove", (ev) => {
      if (!cours || !s.hasPointerCapture(ev.pointerId)) return;
      if (cours.t === "main") for (const q of ev.getCoalescedEvents?.() ?? [ev]) { const p = position(q), d = cours.p.at(-1); if (Math.hypot(p[0] - d[0], p[1] - d[1]) > 2) cours.p.push(p); }
      else cours.b = aimant(position(ev));
      dessiner();
    });
    const lever = () => {
      if (!cours || cours.t === "point") return;
      const nul = cours.t !== "main" && Math.hypot(cours.b[0] - cours.a[0], cours.b[1] - cours.a[1]) < 4;
      if (!nul) e.objets.push(cours);
      cours = null; dessiner();
      if (!nul) ctx.signaler();
    };
    s.addEventListener("pointerup", lever); s.addEventListener("pointercancel", lever);
    return vue;
  },
};
