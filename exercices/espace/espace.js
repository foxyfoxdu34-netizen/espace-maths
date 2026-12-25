// Espace de travail d'une épreuve : la copie de l'élève, question par question.
// Structure commune ; les outils viennent de maths.js, pc.js et ecriture.js (format : FORMAT.md).
import { el, bouton, champ, texte, curseur, preparer, clavierEcran, gommerSaisie, finirGommage, ICONES } from "./champs.js";

const MENUS = [
  { id: "ecrire", libelle: "Écrire", ordre: 10 }, { id: "calculs", libelle: "Calculs", ordre: 20 },
  { id: "raisonnement", libelle: "Raisonnement", ordre: 30 }, { id: "tableaux", libelle: "Tableaux", ordre: 40 },
  { id: "figures", libelle: "Figures", ordre: 50 }, { id: "symboles", libelle: "Symboles", ordre: 90 },
];

const ETROIT = matchMedia("(max-width: 700px)"); // téléphone : le bandeau se referme après chaque symbole

let outilsCharges = null;
function chargerOutils() {
  return (outilsCharges ??= Promise.all([import("./maths.js"), import("./pc.js"), import("./ecriture.js")].map((m) =>
    m.then((x) => x.default).catch((err) => { console.error("Outils non chargés :", err); return null; })))
    .then((ms) => ms.filter(Boolean)));
}

// Questions d'un énoncé affiché : paragraphes qui commencent par « 1. », « 2. a. », « b. », « Q3. » ou « Affirmation 2. »
export function questionsDe(noeuds) {
  const liste = [];
  let partie = null, rang = 0, numero = "", intro = [];
  for (const n of noeuds) {
    if (/^H[34]$/.test(n.nodeName)) { partie = n; rang++; numero = ""; continue; }
    const s = n.nodeName === "P" && n.firstChild?.nodeName === "STRONG" ? n.firstChild.textContent.trim() : "";
    const m = /^(?:(Q?\d+|Affirmation \d+)\.)?\s*(?:([a-h])\.)?$/.exec(s);
    if (s && m && (m[1] || m[2])) {
      // « 4. On pose… » suivi de « a. » : une simple introduction, pas une question
      if (m[2] === "a" && !m[1] && liste.at(-1)?.nom === numero + ".") intro = liste.pop().noeuds;
      if (m[1]) numero = m[1];
      const nom = [numero && numero + ".", m[2] && m[2] + "."].filter(Boolean).join(" ");
      let cle = [rang && `P${rang}`, nom].filter(Boolean).join(" ");
      while (liste.some((q) => q.cle === cle)) cle += "'";
      liste.push({ cle, nom, partie, noeuds: [...intro, n] });
      intro = [];
    } else liste.at(-1)?.noeuds.push(n);
  }
  return liste.length ? liste : [{ cle: "tout", nom: "Ma réponse", partie: null, noeuds: [] }];
}

// options : { cle : "Tle", "PC-3e"…, cleBrouillon, exercices: [{ zone (où poser la copie), noeuds (énoncé affiché) }] }
// Renvoie { barre, rendre(oui) : passe la copie en lecture seule, estVide() }
export async function monterEspace({ cle, cleBrouillon, exercices }) {
  const [modules] = await Promise.all([chargerOutils(), preparer([])]);
  const pour = (o) => !o.cles || o.cles.includes(cle);
  const outils = modules.flatMap((m) => m.outils ?? []).filter(pour);
  const menus = [...new Map([...MENUS, ...modules.flatMap((m) => m.menus ?? [])].map((m) => [m.id, m])).values()].sort((a, b) => a.ordre - b.ordre);
  const parId = new Map(modules.flatMap((m) => m.outils ?? []).map((o) => [o.id, o]));
  if (!document.getElementById("esp-styles")) {
    const style = el("style");
    style.id = "esp-styles";
    style.textContent = modules.map((m) => m.css ?? "").join("\n");
    document.head.append(style);
  }
  if (!document.getElementById("esp-css")) {
    const lien = el("link");
    lien.id = "esp-css"; lien.rel = "stylesheet"; lien.href = new URL("./espace.css", import.meta.url).href;
    document.head.append(lien);
  }

  const contexte = { cle, classe: cle.replace("PC-", ""), matiere: cle.startsWith("PC-") ? "pc" : "maths" };
  let seule = false, gomme = false, uid = 0;
  const questions = []; // { cle, zone, blocs: [{ uid, id, etat, element, corps, vue }], figures }
  let qActive = null, bActif = null;

  // ---------- Brouillon ----------
  const etatSauve = el("span", "esp-sauve");
  etatSauve.setAttribute("role", "status");
  const photo = () => JSON.stringify(Object.fromEntries(questions.filter((q) => q.blocs.length).map((q) => [q.cle, q.blocs.map((b) => ({ uid: b.uid, id: b.id, etat: b.etat }))])));
  function lireBrouillon() { try { return JSON.parse(localStorage.getItem(cleBrouillon))?.q ?? {}; } catch { return {}; } }
  function sauver(p) {
    try { localStorage.setItem(cleBrouillon, `{"v":1,"maj":${Date.now()},"q":${p}}`); etatSauve.textContent = "Brouillon enregistré sur cet appareil"; etatSauve.classList.remove("esp-echec"); }
    catch { etatSauve.textContent = "Brouillon non enregistré : la mémoire du navigateur est pleine ou bloquée"; etatSauve.classList.add("esp-echec"); }
  }
  let passe = [], futur = [], actuel = "{}", attente = null, groupe = false;
  function valider() {
    if (groupe) return;
    clearTimeout(attente); attente = null;
    const p = photo();
    if (p === actuel) return;
    passe.push(actuel); if (passe.length > 200) passe.shift();
    futur = []; actuel = p;
    sauver(p); majBoutons();
  }
  function modifie(b) {
    if (b?.vue) b.etat = b.vue.lire();
    // Une première frappe ouvre un cran d'annulation, une pause de 0,7 s le ferme
    clearTimeout(attente);
    attente = setTimeout(valider, 700);
  }
  function remonterDans(sens) {
    if (seule) return;
    valider();
    const [de, vers] = sens < 0 ? [passe, futur] : [futur, passe];
    if (!de.length) return;
    vers.push(actuel); actuel = de.pop();
    appliquer(JSON.parse(actuel));
    sauver(actuel); majBoutons();
  }
  function appliquer(donnees) {
    let change = null;
    for (const q of questions) {
      const voulu = donnees[q.cle] ?? [], anciens = new Map(q.blocs.map((b) => [b.uid, b]));
      q.blocs = voulu.map((v) => {
        uid = Math.max(uid, v.uid ?? 0);
        const a = anciens.get(v.uid);
        if (a) {
          anciens.delete(v.uid);
          if (JSON.stringify(a.etat) !== JSON.stringify(v.etat)) { a.etat = v.etat; monterBloc(a); change = a; }
          return a;
        }
        const b = creerBloc(q, v.id, v.etat, v.uid);
        change = b;
        return b;
      });
      for (const a of anciens.values()) { a.vue?.demonter?.(); a.element.remove(); }
      q.blocs.forEach((b, i) => { if (q.liste.children[i] !== b.element) q.liste.insertBefore(b.element, q.liste.children[i] ?? null); });
      majQuestion(q);
    }
    if (change) { activer(change.q, change); change.element.scrollIntoView({ block: "nearest" }); }
  }

  // ---------- Blocs ----------
  function ctxPour(b) {
    const signaler = () => { if (!seule) modifie(b); };
    return {
      ...contexte, lectureSeule: seule, figures: b?.q.figures ?? qActive?.figures ?? [], signaler, bouton: seule ? () => el("span", "esp-rien") : bouton,
      champ: (o = {}) => champ({ ...o, lectureSeule: seule, change: () => { o.change?.(); signaler(); } }),
      texte: (o = {}) => texte({ ...o, lectureSeule: seule, change: () => { o.change?.(); signaler(); } }),
      inserer, ajouterBloc, rendu,
    };
  }
  function rendu(latex) {
    const s = el("span");
    s.innerHTML = window.katex.renderToString(latex, { throwOnError: false });
    return s;
  }
  function monterBloc(b) {
    b.vue?.demonter?.();
    b.vue = null;
    const zone = el("div", `esp-corps esp-type-${b.id}`);
    b.corps.replaceChildren(zone);
    const o = parId.get(b.id);
    if (!o?.monter) { zone.append(el("p", "esp-manque", "Ce bloc ne peut pas être affiché pour le moment. Son contenu est conservé.")); return; }
    try { b.vue = o.monter(zone, structuredClone(b.etat), ctxPour(b)); }
    catch (err) { console.error(err); zone.replaceChildren(el("p", "esp-manque", "Ce bloc ne peut pas être affiché pour le moment. Son contenu est conservé.")); }
  }
  function creerBloc(q, id, etat, u = ++uid) {
    const b = { uid: u, id, etat, q, element: el("div", "esp-bloc"), corps: el("div") };
    const outils = el("div", "esp-poignee");
    const nom = parId.get(id)?.libelle ?? "bloc";
    outils.append(
      bouton("", () => deplacer(b, -1), { icone: ICONES.haut, aide: "Monter" }),
      bouton("", () => deplacer(b, 1), { icone: ICONES.bas, aide: "Descendre" }),
      bouton("", () => { const c = creerBloc(q, id, structuredClone(b.etat)); placerApres(b, c); }, { icone: ICONES.copier, aide: "Dupliquer" }),
      bouton("", () => retirer(b), { icone: ICONES.fermer, aide: `Supprimer : ${nom}` }),
    );
    b.element.append(b.corps, outils);
    b.element.bloc = b;
    b.element.addEventListener("focusin", () => activer(q, b));
    b.element.addEventListener("pointerdown", () => activer(q, b));
    monterBloc(b);
    return b;
  }
  function placerApres(repere, b) {
    const q = b.q, i = repere ? q.blocs.indexOf(repere) + 1 : q.blocs.length;
    q.blocs.splice(i, 0, b);
    q.liste.insertBefore(b.element, q.liste.children[i] ?? null);
    majQuestion(q); activer(q, b); valider();
  }
  function deplacer(b, sens) {
    const l = b.q.blocs, i = l.indexOf(b), j = i + sens;
    if (j < 0 || j >= l.length) return;
    [l[i], l[j]] = [l[j], l[i]];
    // On déplace le voisin : le bloc actif garde ainsi son curseur
    if (sens < 0) b.element.after(l[i].element); else b.element.before(l[i].element);
    valider();
  }
  function retirer(b) {
    b.vue?.demonter?.();
    b.element.remove();
    b.q.blocs.splice(b.q.blocs.indexOf(b), 1);
    if (bActif === b) bActif = null;
    if (curseur.champ && !curseur.champ.isConnected) curseur.champ = null;
    if (curseur.texte && !curseur.texte.element.isConnected) curseur.texte = null;
    majQuestion(b.q); valider();
  }
  function activer(q, b) {
    if (seule) return;
    if (qActive !== q) {
      qActive?.section.classList.remove("active");
      qActive = q;
      q.section.classList.add("active");
      q.suivre?.();
    }
    bActif?.element.classList.remove("actif");
    bActif = b ?? null;
    bActif?.element.classList.add("actif");
  }
  function ajouterBloc(id, etat) {
    if (seule) return null;
    const o = parId.get(id), q = qActive ?? questions[0];
    if (!o) return null;
    const b = creerBloc(q, id, etat ?? o.nouveau());
    // Un texte resté vide laisse sa place
    const vide = bActif?.id === "texte" && !bActif.etat.contenu?.length ? bActif : null;
    placerApres(bActif?.q === q ? bActif : null, b);
    if (vide) retirer(vide);
    activer(q, b);
    setTimeout(() => { b.vue?.focus?.(); b.element.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 30);
    return b;
  }
  // Un squelette s'annule d'un seul coup ; le curseur va dans son premier texte
  function ajouterModele(blocs) {
    if (attente) valider();
    groupe = true;
    const ajoutes = blocs.map((x) => ajouterBloc(x.id, structuredClone(x.etat)));
    groupe = false; valider();
    const b = ajoutes.find((x) => x?.id !== "titre") ?? ajoutes[0];
    setTimeout(() => { b?.vue?.focus?.(); ajoutes[0]?.element.scrollIntoView({ block: "center", behavior: "smooth" }); }, 60);
  }
  // Écrit à la position du curseur : formule active, texte actif, sinon nouveau texte
  function inserer(latex) {
    if (seule) return;
    let mf = curseur.champ?.isConnected ? curseur.champ : null;
    if (!mf) {
      let t = curseur.texte?.element.isConnected ? curseur.texte : null;
      if (!t) { const b = ajouterBloc("texte"); t = b.element.querySelector(".esp-texte").espTexte; }
      mf = t.insererFormule();
    }
    if (!latex) return;
    const poser = () => { mf.insert(latex, { focus: true, scrollIntoView: true, selectionMode: "placeholder" }); mf.dispatchEvent(new Event("input", { bubbles: true })); };
    mf.isConnected && mf.shadowRoot?.childElementCount ? poser() : mf.addEventListener("mount", poser, { once: true });
  }

  // ---------- Questions ----------
  function majQuestion(q) { q.section.classList.toggle("vide", !q.blocs.length); }
  for (const [i, ex] of exercices.entries()) {
    const copie = el("section", "esp-copie");
    copie.setAttribute("aria-label", "Ma copie");
    ex.zone.append(copie);
    const figures = ex.noeuds.flatMap((n) => [...(n.matches?.("svg") ? [n] : []), ...(n.querySelectorAll?.("svg[role=img]") ?? [])]).map((s) => s.outerHTML);
    let partie = null;
    for (const d of questionsDe(ex.noeuds)) {
      if (d.partie !== partie) { partie = d.partie; const t = el("p", "esp-partie"); t.append(...[...partie.childNodes].filter((n) => !n.matches?.("button")).map((n) => n.cloneNode(true))); copie.append(t); }
      const q = { cle: `${i + 1}|${d.cle}`, blocs: [], figures, section: el("div", "esp-question vide"), liste: el("div", "esp-liste") };
      const tete = el("div", "esp-tete"), suite = el("button", "esp-suite", "Écrire ici");
      suite.type = "button";
      tete.append(el("span", "esp-numero", d.nom));
      if (d.noeuds.length) {
        const rappel = el("div", "esp-rappel"), b = bouton("Relire la question", () => {
          if (rappel.hidden) rappel.replaceChildren(...d.noeuds.map((n) => { const c = n.cloneNode(true); c.querySelectorAll(".ecouter").forEach((x) => x.remove()); return c; }));
          rappel.hidden = !rappel.hidden;
          b.setAttribute("aria-expanded", String(!rappel.hidden));
        }, { cls: "esp-relire" });
        rappel.hidden = true;
        tete.append(b, rappel);
        // Écran large : l'énoncé, à gauche, suit la question travaillée
        q.suivre = () => {
          const boite = d.noeuds[0].closest(".ep-enonce");
          if (!boite || boite.scrollHeight <= boite.clientHeight + 4) return;
          const y = d.noeuds[0].getBoundingClientRect().top - boite.getBoundingClientRect().top;
          if (y < 0 || y > boite.clientHeight * 0.6) boite.scrollBy({ top: y - 40, behavior: "smooth" });
        };
      }
      suite.addEventListener("click", () => {
        const dernier = q.blocs.at(-1);
        activer(q, dernier);
        if (dernier?.id === "texte") dernier.vue?.focus(); else { curseur.champ = curseur.texte = null; ajouterBloc("texte"); }
      });
      q.section.append(tete, q.liste, suite);
      copie.append(q.section);
      questions.push(q);
    }
  }

  // ---------- Barre d'outils ----------
  const barre = el("div", "esp-barre"), ligne = el("div", "esp-ligne"), bandeau = el("div", "esp-bandeau");
  barre.setAttribute("role", "toolbar"); barre.setAttribute("aria-label", "Outils d'écriture");
  bandeau.hidden = true;
  let ouvert = null;
  const fermerBandeau = () => { bandeau.hidden = true; ouvert?.setAttribute("aria-expanded", "false"); ouvert = null; };
  function lancer(o) {
    finGomme();
    if (o.type === "bloc") { fermerBandeau(); ajouterBloc(o.id); }
    else if (o.type === "modele") { fermerBandeau(); ajouterModele(o.blocs); }
    else if (o.type === "panneau") { fermerBandeau(); ouvrirPanneau(o); }
  }
  function grille(o) {
    const d = el("div", "esp-palette");
    for (const g of o.groupes) {
      const boite = el("div", "esp-groupe"), touches = el("div", "esp-touches");
      if (g.titre) boite.append(el("span", "esp-groupe-titre", g.titre));
      for (const t of g.touches) {
        const b = bouton("", () => { finGomme(); if (ETROIT.matches) fermerBandeau(); inserer(t.inserer ?? t.latex); if (clavierEcran.voulu) window.mathVirtualKeyboard.show(); }, { aide: t.aide ?? t.latex, cls: "esp-touche" });
        b.append(rendu(t.latex));
        touches.append(b);
      }
      boite.append(touches);
      d.append(boite);
    }
    return d;
  }
  function remplirBandeau(menu) {
    const siens = outils.filter((o) => o.menu === menu.id);
    const simples = siens.filter((o) => o.type !== "palette"), palettes = siens.filter((o) => o.type === "palette");
    bandeau.replaceChildren();
    if (simples.length) {
      const d = el("div", "esp-choix");
      for (const o of simples) d.append(bouton(o.libelle, () => lancer(o), { icone: o.icone, aide: o.aide ?? o.libelle }));
      bandeau.append(d);
    }
    if (palettes.length === 1) bandeau.append(grille(palettes[0]));
    else if (palettes.length) {
      const onglets = el("div", "esp-onglets"), zone = el("div");
      const choisir = (o, b) => {
        onglets.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        zone.replaceChildren(grille(o));
        menu.dernier = o.id;
      };
      for (const o of palettes) {
        const b = bouton(o.libelle, () => choisir(o, b), { icone: o.icone });
        onglets.append(b);
        if (o.id === (menu.dernier ?? palettes[0].id)) choisir(o, b);
      }
      choisir(palettes.find((o) => o.id === menu.dernier) ?? palettes[0], onglets.children[Math.max(0, palettes.findIndex((o) => o.id === menu.dernier))]);
      bandeau.append(onglets, zone);
    }
    bandeau.append(bouton("", fermerBandeau, { icone: ICONES.fermer, aide: "Fermer le bandeau", cls: "esp-fermer" }));
  }
  for (const o of outils.filter((o) => o.barre)) ligne.append(bouton(o.libelle, () => lancer(o), { icone: o.icone, aide: o.aide ?? o.libelle }));
  ligne.append(bouton("Formule", () => { finGomme(); curseur.champ = null; inserer(""); }, { icone: "√x", aide: "Insérer une formule dans le texte (touche $)" }));
  for (const m of menus) {
    if (!outils.some((o) => o.menu === m.id)) continue;
    const b = bouton(m.libelle, () => {
      if (ouvert === b) { fermerBandeau(); return; }
      fermerBandeau();
      if (ETROIT.matches) window.mathVirtualKeyboard?.hide();
      remplirBandeau(m);
      bandeau.hidden = false; ouvert = b;
      b.setAttribute("aria-expanded", "true");
    }, { cls: "esp-menu" });
    b.setAttribute("aria-expanded", "false");
    ligne.append(b);
  }
  const bGomme = bouton("Gomme", () => (gomme ? finGomme() : debutGomme()), { icone: ICONES.gomme, aide: "Gomme : passer sur ce qu'on veut effacer" });
  const bAnnuler = bouton("", () => remonterDans(-1), { icone: ICONES.annuler, aide: "Annuler (Ctrl+Z)" });
  const bRetablir = bouton("", () => remonterDans(1), { icone: ICONES.retablir, aide: "Rétablir (Ctrl+Y)" });
  const bClavier = bouton("", () => bClavier.setAttribute("aria-pressed", String(clavierEcran.basculer())), { icone: ICONES.clavier, aide: "Clavier mathématique à l'écran" });
  bGomme.setAttribute("aria-pressed", "false");
  bClavier.setAttribute("aria-pressed", String(clavierEcran.voulu));
  const fin = el("span", "esp-fin");
  fin.append(bGomme, bAnnuler, bRetablir, bClavier);
  ligne.append(fin);
  barre.append(ligne, bandeau);
  const majBoutons = () => { bAnnuler.disabled = !passe.length; bRetablir.disabled = !futur.length; };

  // ---------- Panneau ancré en bas (écriture à la main…) ----------
  let panneau = null;
  function ouvrirPanneau(o) {
    if (panneau) { const meme = panneau.id === o.id; fermerPanneau(); if (meme) return; }
    window.mathVirtualKeyboard?.hide();
    const boite = el("section", "esp-panneau"), corps = el("div", "esp-panneau-corps"), tete = el("div", "esp-panneau-tete");
    boite.setAttribute("aria-label", o.libelle);
    tete.append(el("b", "", o.libelle), bouton("", fermerPanneau, { icone: ICONES.fermer, aide: "Fermer" }));
    boite.append(tete, corps);
    document.body.append(boite);
    const ctx = ctxPour(null);
    ctx.signaler = () => {};
    ctx.champ = (x = {}) => { const m = champ(x), garde = curseur.champ, t = curseur.texte; m.addEventListener("focusin", () => { curseur.champ = garde?.isConnected ? garde : null; curseur.texte = t; }); return m; };
    panneau = { id: o.id, boite, vue: o.ouvrir(corps, ctx) };
    const place = () => { if (boite.isConnected) document.body.style.paddingBottom = boite.offsetHeight + "px"; };
    panneau.ro = new ResizeObserver(() => requestAnimationFrame(place)); panneau.ro.observe(boite);
  }
  function fermerPanneau() {
    if (!panneau) return;
    panneau.vue?.fermer?.(); panneau.ro.disconnect(); panneau.boite.remove(); panneau = null;
    document.body.style.paddingBottom = "";
  }

  // ---------- Gomme ----------
  const copies = exercices.map((x) => x.zone);
  function debutGomme() { gomme = true; fermerBandeau(); window.mathVirtualKeyboard?.hide(); document.activeElement?.blur?.(); bGomme.setAttribute("aria-pressed", "true"); copies.forEach((c) => c.classList.add("esp-gomme")); }
  function finGomme() { gomme = false; bGomme.setAttribute("aria-pressed", "false"); copies.forEach((c) => c.classList.remove("esp-gomme")); }
  let trait = null;
  const touches = new Set(); // blocs dont une saisie est marquée pendant le geste
  function gommerEn(x, y) {
    const cible = document.elementFromPoint(x, y), b = cible?.closest(".esp-bloc")?.bloc;
    if (!b || cible.closest(".esp-poignee")) return;
    if (b.vue?.gommer?.(cible, x, y)) modifie(b);
    else if (gommerSaisie(cible, x, y)) touches.add(b);
  }
  for (const c of copies) {
    c.addEventListener("pointerdown", (ev) => {
      if (!gomme || ev.target.closest(".esp-poignee, .esp-tete, .esp-suite")) return;
      ev.preventDefault(); ev.stopPropagation();
      trait = [ev.clientX, ev.clientY];
      gommerEn(...trait);
    }, { capture: true });
    c.addEventListener("pointermove", (ev) => {
      if (!gomme || !trait) return;
      ev.preventDefault(); ev.stopPropagation();
      // Points intermédiaires : un geste rapide n'oublie rien
      const [x0, y0] = trait, d = Math.hypot(ev.clientX - x0, ev.clientY - y0), n = Math.floor(d / 3);
      for (let k = 1; k <= n; k++) gommerEn(x0 + (ev.clientX - x0) * k / n, y0 + (ev.clientY - y0) * k / n);
      if (n) trait = [ev.clientX, ev.clientY];
    }, { capture: true });
    for (const t of ["mousedown", "click", "touchstart", "dblclick"]) c.addEventListener(t, (ev) => {
      if (gomme && !ev.target.closest(".esp-poignee, .esp-tete, .esp-suite")) { ev.preventDefault(); ev.stopPropagation(); }
    }, { capture: true, passive: false });
  }
  const surTouche = (ev) => {
    if (!barre.isConnected) { nettoyer(); return; }
    if (ev.key === "Escape") { if (gomme) finGomme(); else if (ouvert) fermerBandeau(); return; }
    if (seule || !(ev.ctrlKey || ev.metaKey) || ev.altKey) return;
    if (!ev.composedPath().some((n) => copies.includes(n)) && document.activeElement !== document.body) return;
    const k = ev.key.toLowerCase();
    if (k === "z" || k === "y") { ev.preventDefault(); ev.stopPropagation(); remonterDans(k === "y" || ev.shiftKey ? 1 : -1); }
  };
  const lacher = () => {
    if (!trait) return;
    trait = null;
    finirGommage();
    touches.forEach(modifie); touches.clear();
  };
  const partir = () => { if (attente) valider(); };
  function nettoyer() {
    partir();
    fermerPanneau(); window.mathVirtualKeyboard?.hide();
    window.removeEventListener("keydown", surTouche, true); window.removeEventListener("pointerup", lacher); window.removeEventListener("pointercancel", lacher);
    window.removeEventListener("pagehide", partir); window.removeEventListener("hashchange", nettoyer);
    for (const q of questions) for (const b of q.blocs) b.vue?.demonter?.();
    curseur.champ = curseur.texte = null;
  }
  window.addEventListener("keydown", surTouche, true); window.addEventListener("pointerup", lacher); window.addEventListener("pointercancel", lacher);
  window.addEventListener("pagehide", partir); window.addEventListener("hashchange", nettoyer);

  appliquer(lireBrouillon());
  actuel = photo(); majBoutons();
  bActif?.element.classList.remove("actif"); bActif = null;
  qActive?.section.classList.remove("active"); qActive = null;

  return {
    barre, etatSauve, fermer: () => { finGomme(); fermerBandeau(); fermerPanneau(); },
    estVide: () => questions.every((q) => !q.blocs.length),
    // Copie rendue : tout devient lisible seulement
    rendre(oui = true) {
      if (attente) valider();
      finGomme(); fermerBandeau(); fermerPanneau(); window.mathVirtualKeyboard?.hide();
      seule = oui;
      if (oui) for (const q of questions) q.section.classList.toggle("vide", q.blocs.every((b) => b.id === "texte" && !b.etat.contenu.length));
      barre.hidden = oui;
      copies.forEach((c) => c.classList.toggle("esp-rendue", oui));
      for (const q of questions) q.blocs.forEach(monterBloc);
    },
    effacer() { if (attente) valider(); appliquer({}); valider(); },
  };
}
