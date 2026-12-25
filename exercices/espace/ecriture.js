// Écriture à la main : l'élève écrit au stylet, au doigt ou à la souris, relit la formule obtenue, la corrige
// si besoin, puis l'insère dans sa copie. Tout se passe dans le navigateur, aucun tracé n'est envoyé.
import { el, ICONES, curseur } from "./champs.js";
import { versLatex } from "./ecriture/latex.js";
import { demarrer, oublier, lire } from "./ecriture/service.js";

const STYLO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 5l5 5-8.500 8.500L4 20l1.500-5.500zM15.500 2.800l5 5"/><path d="M14 21c2-1.800 3.500 1 5.500-.5"/></svg>';
const PAUSE = 550; // ms sans écrire avant la lecture

// Distance d'un point à un segment, pour la gomme
function ecart([x, y], [a, b], [c, d]) {
  const u = c - a, v = d - b, t = Math.min(1, Math.max(0, ((x - a) * u + (y - b) * v) / (u * u + v * v || 1)));
  return Math.hypot(x - a - t * u, y - b - t * v);
}

function ouvrir(zone, ctx) {
  let gomme = false, stylet = false;
  const lignes = [];
  const outils = el("div", "esp-ecr-outils"), corps = el("div", "esp-ecr-lignes"), info = el("p", "esp-ecr-info");
  info.setAttribute("role", "status");
  const choisir = (g) => { gomme = g; bStylo.setAttribute("aria-pressed", String(!g)); bGomme.setAttribute("aria-pressed", String(g)); zone.classList.toggle("esp-ecr-gomme", g); };
  const bStylo = ctx.bouton("Écrire", () => choisir(false), { icone: ICONES.crayon });
  const bGomme = ctx.bouton("Gomme", () => choisir(true), { icone: ICONES.gomme, aide: "Effacer des traits" });
  const bAnnuler = ctx.bouton("", () => derniere().annuler(), { icone: ICONES.annuler, aide: "Annuler le dernier geste" });
  const bVider = ctx.bouton("Tout effacer", () => { while (lignes.length > 1) lignes.at(-1).retirer(); lignes[0].vider(); choisir(false); });
  const bLigne = ctx.bouton("Ligne", () => { const l = ajouter(); l.element.scrollIntoView({ block: "nearest" }); }, { icone: ICONES.plus, aide: "Ajouter une ligne d'écriture" });
  const bInserer = ctx.bouton("Insérer", inserer, { cls: "esp-ecr-ok", aide: "Placer dans la copie, à l'endroit du curseur" });
  outils.append(bStylo, bGomme, bAnnuler, bVider, bLigne, bInserer);
  zone.classList.add("esp-ecr");
  zone.append(outils, info, corps);
  let active = null;
  const derniere = () => (active && lignes.includes(active) ? active : lignes.at(-1));
  const maj = () => {
    bInserer.disabled = !lignes.some((l) => l.latex());
    bAnnuler.disabled = !derniere()?.peutAnnuler();
    bVider.disabled = lignes.length < 2 && !lignes[0]?.peutAnnuler();
  };

  function ajouter() {
    const element = el("div", "esp-ecr-ligne"), feuille = el("div", "esp-ecr-feuille"), toile = el("canvas"), resultat = el("div", "esp-ecr-resultat");
    toile.setAttribute("aria-label", "Zone d'écriture à la main");
    toile.setAttribute("role", "img");
    let traits = [], passe = [], cours = null, touches = [], minuterie = 0, tour = 0, corrige = false;
    const attente = el("span", "esp-ecr-attente", "Écris une formule ici"), choix = el("div", "esp-ecr-choix");
    const saisie = ctx.champ({ latex: "", aide: "Formule lue", change: () => { corrige = true; choix.replaceChildren(...(traits.length ? [bRelire] : [])); maj(); } });
    const bRelire = ctx.bouton("Relire le tracé", () => { corrige = false; reconnaitre(); }, { aide: "Remplacer la correction par la lecture du tracé" });
    const bHaut = ctx.bouton("", () => { const g = element.classList.toggle("haute"); bHaut.setAttribute("aria-pressed", String(g)); }, { icone: ICONES.bas, aide: "Agrandir la zone d'écriture", cls: "esp-ecr-haut" });
    feuille.append(toile, attente, bHaut);
    resultat.append(saisie, choix);
    element.append(feuille, resultat);
    corps.append(element);

    // Dessin
    const g = toile.getContext("2d");
    let dpr = 1;
    const tracer = (t) => {
      g.beginPath(); g.moveTo(...t[0]);
      if (t.length < 3) g.lineTo(t.at(-1)[0] + 0.1, t.at(-1)[1]);
      else for (let i = 1; i < t.length; i++) { const m = i === t.length - 1 ? t[i] : [(t[i][0] + t[i + 1][0]) / 2, (t[i][1] + t[i + 1][1]) / 2]; g.quadraticCurveTo(...t[i], ...m); }
      g.stroke();
    };
    function dessiner() {
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, toile.width / dpr, toile.height / dpr);
      g.lineWidth = 2.4; g.lineCap = g.lineJoin = "round"; g.strokeStyle = "#1e2333";
      for (const t of traits) tracer(t);
      if (cours) tracer(cours);
      attente.hidden = traits.length > 0 || !!cours;
    }
    const taille = () => { dpr = Math.max(1, devicePixelRatio || 1); toile.width = Math.round(toile.clientWidth * dpr); toile.height = Math.round(toile.clientHeight * dpr); dessiner(); };
    const ro = new ResizeObserver(taille);
    ro.observe(toile);
    // Quand la lecture de cette ligne change de hauteur, la ligne en cours d'écriture, plus bas, ne doit pas bouger
    let hauteur = 0;
    const roResultat = new ResizeObserver(() => {
      const h = resultat.offsetHeight, ecartH = h - hauteur;
      if (hauteur && h && ecartH && active && lignes.indexOf(active) > lignes.indexOf(api)) {
        let d = element.parentElement;
        while (d && !(/auto|scroll/.test(getComputedStyle(d).overflowY) && d.scrollHeight > d.clientHeight)) d = d.parentElement;
        if (d) d.scrollTop += ecartH;
      }
      hauteur = h;
    });
    roResultat.observe(resultat);

    // Lecture
    const montrer = (latex) => { saisie.value = latex; corrige = false; maj(); };
    async function reconnaitre() {
      const n = ++tour;
      if (!traits.length) { choix.replaceChildren(); montrer(""); return; }
      if (corrige) { choix.replaceChildren(bRelire); return; }
      resultat.classList.add("lit");
      const r = await lire(traits);
      if (n !== tour) return;
      resultat.classList.remove("lit");
      if (corrige) return;
      const vus = [...new Set(r.map((x) => versLatex(x.jetons)))].filter(Boolean);
      montrer(vus[0] ?? "");
      proposer(vus);
    }
    // Autres lectures possibles du même tracé
    function proposer(vus) {
      choix.replaceChildren(...vus.slice(0, 4).map((latex, i) => {
        const b = ctx.bouton("", () => { montrer(latex); [...choix.children].forEach((c) => c.setAttribute("aria-pressed", String(c === b))); }, { aide: "Choisir cette lecture" });
        b.append(ctx.rendu(latex)); b.setAttribute("aria-pressed", String(!i));
        return b;
      }));
      choix.hidden = vus.length < 2;
    }
    const change = () => { clearTimeout(minuterie); choix.hidden = false; dessiner(); maj(); minuterie = setTimeout(reconnaitre, traits.length ? PAUSE : 0); };
    const retenir = () => { passe.push([...traits]); if (passe.length > 100) passe.shift(); };

    // Pointeurs : un stylet utilisé une fois fait ignorer la paume et les doigts
    const point = (ev) => { const r = toile.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
    function gommer(p, q) {
      const n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 5));
      for (let i = 0; i <= n; i++) {
        const c = [p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n];
        const reste = traits.filter((t) => !t.some((a, k) => ecart(c, a, t[k + 1] ?? a) < 9));
        if (reste.length < traits.length) { if (!touches.length) retenir(); touches.push(1); traits = reste; dessiner(); }
      }
    }
    let id = null, efface = false, avant = null;
    toile.addEventListener("pointerdown", (ev) => {
      if (ev.pointerType === "pen") stylet = true;
      if (id !== null || (ev.pointerType === "touch" && stylet) || (ev.button !== 0 && ev.button !== 5)) return;
      ev.preventDefault();
      if (document.activeElement?.closest?.(".esp-ecr")) document.activeElement.blur();
      window.mathVirtualKeyboard?.hide();
      id = ev.pointerId; toile.setPointerCapture(id); active = api;
      clearTimeout(minuterie); tour++; resultat.classList.remove("lit");
      efface = gomme || ev.button === 5; touches = []; avant = point(ev);
      if (efface) gommer(avant, avant); else { cours = [avant]; dessiner(); }
    });
    toile.addEventListener("pointermove", (ev) => {
      if (ev.pointerId !== id) return;
      for (const e of ev.getCoalescedEvents?.().length ? ev.getCoalescedEvents() : [ev]) {
        const p = point(e);
        if (efface) { gommer(avant, p); avant = p; } else if (Math.hypot(p[0] - avant[0], p[1] - avant[1]) > 0.8) { cours.push(p); avant = p; }
      }
      if (!efface) dessiner();
    });
    const lever = (ev) => {
      if (ev.pointerId !== id) return;
      id = null;
      if (!efface && ev.type !== "pointercancel") { retenir(); traits.push(cours); }
      cours = null;
      change();
    };
    toile.addEventListener("pointerup", lever);
    toile.addEventListener("pointercancel", lever);

    const api = {
      element, traits: () => traits, latex: () => saisie.value.trim(),
      peutAnnuler: () => passe.length > 0,
      annuler() { if (passe.length) { traits = passe.pop(); corrige = false; change(); } },
      vider() { if (traits.length) retenir(); traits = []; corrige = false; change(); },
      retirer() { clearTimeout(minuterie); tour++; ro.disconnect(); roResultat.disconnect(); element.remove(); lignes.splice(lignes.indexOf(api), 1); maj(); },
      relire: reconnaitre,
    };
    if (lignes.length) feuille.append(ctx.bouton("", () => api.retirer(), { icone: ICONES.fermer, aide: "Retirer cette ligne", cls: "esp-ecr-retirer" }));
    lignes.push(api);
    maj();
    return api;
  }

  function inserer() {
    const L = lignes.map((l) => l.latex()).filter(Boolean);
    if (L.length === 1) {
      const dedans = curseur.champ?.isConnected; // l'élève était au milieu d'une formule : on y reste
      ctx.inserer(L[0]);
      if (!dedans) setTimeout(sortir, 300);
    }
    else if (L.length) ctx.ajouterBloc("calcul", { lignes: L.map((m) => { const l = /^\\(Leftrightarrow|Rightarrow)\s*/.exec(m); return { lien: l ? "\\" + l[1] : "", m: l ? m.slice(l[0].length) : m, note: "" }; }) });
    while (lignes.length > 1) lignes.at(-1).retirer();
    lignes[0].vider();
    choisir(false);
  }
  // Après l'insertion, la suite s'écrira à côté de la formule et non dedans
  function sortir() {
    const f = curseur.champ?.closest(".esp-f"), t = f?.closest(".esp-texte")?.espTexte;
    if (!t) return;
    const r = document.createRange();
    r.setStartAfter(f); r.collapse(true);
    curseur.champ = null; curseur.texte = t; curseur.plage = r;
  }

  const suivi = (e) => {
    info.hidden = e.pret;
    info.replaceChildren(e.echec ? "La lecture de l'écriture n'a pas pu se charger. " : `Préparation de la lecture (7 Mo, la première fois) : ${Math.round(100 * e.part)} %`);
    if (e.echec) info.append(ctx.bouton("Réessayer", () => demarrer()));
    if (e.pret) lignes.forEach((l) => l.traits().length && l.relire());
  };
  choisir(false);
  ajouter();
  demarrer(suivi);
  return { fermer() { oublier(suivi); while (lignes.length) lignes.at(-1).retirer(); } };
}

export default {
  menus: [],
  css: `
.esp-ecr, .esp-ecr * { overflow-anchor:none; }
.esp-ecr { display:flex; flex-direction:column; gap:8px; }
.esp-ecr-outils { position:sticky; top:-8px; z-index:2; display:flex; flex-wrap:wrap; gap:6px; align-items:center; padding:6px 0; background:var(--carte); }
.esp-ecr .esp-ecr-outils .esp-bouton[aria-pressed="true"] { background:var(--accent); color:#fff; border-color:var(--accent); }
.esp-ecr .esp-ecr-outils .esp-ecr-ok { margin-left:auto; background:var(--accent); color:#fff; border-color:var(--accent); font-weight:600; }
.esp-ecr .esp-ecr-outils .esp-ecr-ok:hover:not(:disabled) { background:var(--accent-fonce) !important; }
.esp-ecr-info { margin:0; font-size:.88rem; color:var(--doux); }
.esp-ecr-lignes { display:flex; flex-direction:column; gap:10px; }
.esp-ecr-ligne { border:1px solid var(--ligne-forte); border-radius:12px; overflow:hidden; background:#fff; }
.esp-ecr-feuille { position:relative; height:clamp(130px, 21vh, 190px); }
.esp-ecr-ligne.haute .esp-ecr-feuille { height:clamp(220px, 36vh, 340px); }
.esp-ecr-feuille canvas { display:block; width:100%; height:100%; touch-action:none; cursor:crosshair; user-select:none; -webkit-user-select:none; }
.esp-ecr-gomme canvas { cursor:cell; }
.esp-ecr-attente { position:absolute; inset:0; display:grid; place-items:center; color:#8c8f9a; pointer-events:none; }
.esp-ecr-attente[hidden] { display:none; }
.esp-ecr-feuille .esp-bouton { position:absolute; right:6px; bottom:6px; padding:6px; border-color:var(--ligne); }
.esp-ecr-feuille .esp-ecr-retirer { bottom:auto; top:6px; }
.esp-ecr-haut svg { transition:transform .15s; }
.esp-ecr-haut[aria-pressed="true"] svg { transform:rotate(180deg); }
.esp-ecr-resultat { display:flex; flex-wrap:wrap; gap:8px; align-items:center; padding:8px 10px; border-top:1px solid var(--ligne); background:#fbfaf6; min-height:54px; }
.esp-ecr-resultat .esp-champ { flex:1 1 260px; min-width:0; max-width:100%; font-size:1.25rem; }
.esp-ecr-resultat.lit .esp-champ { opacity:.45; }
.esp-ecr-choix { display:flex; gap:6px; overflow-x:auto; max-width:100%; }
.esp-ecr-choix[hidden] { display:none; }
.esp-ecr .esp-ecr-choix .esp-bouton { flex:none; font-size:1rem; }
.esp-ecr .esp-ecr-choix .esp-bouton[aria-pressed="true"] { background:var(--accent-clair); color:var(--texte); border-color:var(--accent); }
.esp-ecr-choix .esp-bouton * { pointer-events:none; }`,
  outils: [{ id: "ecriture", type: "panneau", barre: true, libelle: "Écrire à la main", icone: STYLO, aide: "Écrire une formule au stylet, au doigt ou à la souris", ouvrir }],
};
