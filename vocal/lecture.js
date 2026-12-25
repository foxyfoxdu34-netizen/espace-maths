// Lecture vocale des cours, méthodes, énoncés et questions, avec la voix du navigateur (Web Speech).
// installer(zone) ajoute les boutons « Écouter » dans la zone, et les remet quand son contenu change
// (autre onglet, nouvel exercice, correction). Rien n'est envoyé ni enregistré par le site.
import { direMorceaux, direFormule } from "./formules.js";

const synth = window.speechSynthesis;
export const DISPO = !!synth && "SpeechSynthesisUtterance" in window;
const REGLAGES = "lecture-vocale"; // localStorage : { vitesse, voix }
const VITESSES = [["0.7", "Très lent"], ["0.85", "Lent"], ["1", "Normal"], ["1.2", "Rapide"]];
const ICONES = {
  son: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  lire: '<path d="M7 5v14l12-7z"/>',
  avant: '<path d="M18 5v14L8 12z"/><rect x="5" y="5" width="2.5" height="14" rx="1"/>',
  apres: '<path d="M6 5v14l10-7z"/><rect x="16.5" y="5" width="2.5" height="14" rx="1"/>',
  fermer: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
};
const icone = (nom) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">${ICONES[nom]}</svg>`;

// ---------- De la page au texte à lire ----------
const IGNORES = ".esp-pied, button, math-field, script, style, .niveau-classe, .ent-attente, .ent-commandes, .ent-aide, .ent-bilan, .ep-commandes, .ep-notes";
const BLOCS = "p, ul, ol, table, pre, div, section, blockquote, details, h1, h2, h3, h4, hr";
const formuleDe = (n) => n.querySelector('annotation[encoding="application/x-tex"]')?.textContent ?? "";

function morceaux(noeud, liste = []) {
  if (noeud.nodeType === Node.TEXT_NODE) { liste.push({ texte: noeud.data.replace(/\s+/g, " ") }); return liste; }
  if (noeud.nodeType !== Node.ELEMENT_NODE || noeud.matches(IGNORES) || noeud.matches("details")) return liste;
  if (noeud.matches(".katex, .katex-display")) liste.push({ tex: formuleDe(noeud) });
  else if (noeud.matches(".katex-error")) liste.push({ tex: noeud.textContent });
  else if (noeud.matches("svg")) { const nom = noeud.getAttribute("aria-label"); if (nom) liste.push({ texte: ` Figure : ${nom}. ` }); }
  else if (noeud.matches("code")) liste.push({ code: noeud.textContent });
  else if (noeud.matches("br")) liste.push({ texte: ", " });
  else for (const e of noeud.childNodes) morceaux(e, liste);
  return liste;
}

// Découpe un élément en blocs { el, texte } dans l'ordre de lecture ; les corrigés fermés sont passés.
function blocs(el, sortie = [], prefixe = "") {
  if (el.matches(IGNORES)) return sortie;
  const ajouter = (liste, cible = el) => {
    const texte = direMorceaux(liste);
    if (/[\p{L}\d]/u.test(texte)) { sortie.push({ el: cible, texte: prefixe + texte }); prefixe = ""; }
  };
  if (el.matches("details")) {
    if (!el.open) return sortie;
    enfants([...el.childNodes].filter((n) => n.nodeName !== "SUMMARY"), `${el.querySelector("summary")?.textContent ?? ""} : `);
    return sortie;
  }
  if (el.matches("pre")) {
    const python = el.querySelector("code[class*=python]");
    if (python) sortie.push({ el, texte: prefixe + "Programme Python : à lire sur l'écran." });
    else ajouter(el.textContent.trim().split("\n").flatMap((l) => [{ texte: l.trim() }, { texte: ". " }]));
    return sortie;
  }
  if (el.matches("table")) {
    for (const tr of el.rows) ajouter([...tr.cells].flatMap((c, i) => {
      const m = morceaux(c);
      return [...(i ? [{ texte: " ; " }] : []), ...(c.textContent.trim() ? m : [{ texte: "case vide" }])];
    }), tr);
    return sortie;
  }
  if (el.matches("ol, ul")) {
    let n = el.start ?? 1;
    const questions = el.matches(".ent-questions");
    for (const li of el.children) {
      blocs(li, sortie, prefixe + (questions ? `Question ${n++}. ` : el.matches("ol") ? `${n++}. ` : ""));
      prefixe = "";
    }
    return sortie;
  }
  if (el.matches(".ent-choix")) {
    [...el.children].forEach((b, i) => {
      const texte = direMorceaux([...b.childNodes].flatMap((x) => morceaux(x)));
      sortie.push({ el: b, texte: `Réponse ${i + 1} : ${texte}.` });
    });
    return sortie;
  }
  if (el.matches(".ent-unite")) {
    sortie.push({ el, texte: `Réponse en ${direFormule(formuleDe(el), "en ")}.` });
    return sortie;
  }
  enfants([...el.childNodes], prefixe);
  return sortie;

  // Suite de nœuds : le texte en ligne forme un bloc, chaque élément de type bloc est lu à part
  function enfants(noeuds, debut) {
    prefixe = debut;
    let ligne = [];
    const vider = () => { if (ligne.length) ajouter(ligne); ligne = []; };
    for (const n of noeuds) {
      if (n.nodeType === Node.ELEMENT_NODE && (n.matches(BLOCS) || n.matches(".ent-unite")) && !n.matches(".katex-display")) {
        vider();
        const avant = sortie.length;
        blocs(n, sortie, prefixe);
        if (sortie.length > avant) prefixe = "";
      } else morceaux(n, ligne);
    }
    vider();
  }
}

// Un titre et tout ce qui le suit jusqu'au prochain titre de même rang (ou plus haut)
function sectionDe(titre) {
  const rang = Number(titre.nodeName[1]);
  const l = [titre];
  for (let e = titre.nextElementSibling; e; e = e.nextElementSibling) {
    if (/^H[1-4]$/.test(e.nodeName) && Number(e.nodeName[1]) <= rang) break;
    if (e.matches(".entrainement")) break;
    l.push(e);
  }
  return l;
}

// Phrases courtes : Chrome coupe la parole au-delà d'une quinzaine de secondes
function phrases(texte, max = 170) {
  const r = [];
  let reste = texte;
  while (reste.length > max) {
    const debut = reste.slice(0, max);
    const coupe = [/^[\s\S]*[.!?:;] /, /^[\s\S]*, /, /^[\s\S]* /].map((re) => re.exec(debut)?.[0].length ?? 0).find((n) => n > 40) || max;
    r.push(reste.slice(0, coupe).trim());
    reste = reste.slice(coupe);
  }
  if (reste.trim()) r.push(reste.trim());
  return r;
}

// ---------- Voix et réglages ----------
let reglages = { vitesse: "1", voix: "" };
try { reglages = { ...reglages, ...JSON.parse(localStorage.getItem(REGLAGES) || "{}") }; } catch {}
if (!VITESSES.some(([v]) => v === reglages.vitesse)) reglages.vitesse = "1";
const garder = () => { try { localStorage.setItem(REGLAGES, JSON.stringify(reglages)); } catch {} };

// Voix françaises, les plus naturelles d'abord
function voixFrancaises() {
  const note = (v) => (/natural|neural|premium|enhanced|améliorée/i.test(v.name) ? 8 : 0) + (/google|siri/i.test(v.name) ? 4 : 0)
    + (/^fr[-_]FR/i.test(v.lang) ? 2 : 0) + (v.default ? 1 : 0) - (/espeak|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley/i.test(v.name) ? 10 : 0);
  return synth.getVoices().filter((v) => /^fr/i.test(v.lang)).sort((a, b) => note(b) - note(a));
}
const voixChoisie = () => { const l = voixFrancaises(); return l.find((v) => v.name === reglages.voix) ?? l[0] ?? null; };

// ---------- Lecture ----------
let file = [];          // { texte, el, bloc }
let position = 0;
let etat = "arret";     // arret | lecture | pause
let tour = 0;           // change à chaque arrêt : les événements d'une ancienne phrase sont ignorés
let enCours = null;     // phrase en cours (gardée en mémoire, sinon Chrome peut perdre sa fin)
let bouton = null;      // bouton « Écouter » à l'origine de la lecture
let veille = null;

function taire() {
  tour++;
  clearInterval(veille);
  const parlait = synth.speaking || synth.pending;
  synth.cancel();
  return parlait;
}

export function lire(elements, origine) {
  arreter();
  const l = elements.flatMap((e) => blocs(e));
  file = l.flatMap((b, i) => phrases(b.texte).map((texte) => ({ texte, el: b.el, bloc: i })));
  if (!file.length) return;
  position = 0;
  bouton = origine;
  marquerBouton(true);
  message("");
  montrerLecteur(true);
  if (synth.getVoices().length && !voixFrancaises().length) {
    echec("Aucune voix française n'est installée sur cet appareil : ajoute-en une dans ses réglages de langue ou de synthèse vocale.");
    return;
  }
  reprendre();
}

function reprendre() {
  const parlait = taire();
  etat = "lecture";
  majLecteur();
  // Safari ignore une phrase lancée juste après une annulation ; sinon on parle tout de suite,
  // car l'iPhone n'autorise la première phrase que dans le geste de l'élève.
  const t = tour;
  if (parlait) setTimeout(() => { if (t === tour) phraseSuivante(); }, 80);
  else phraseSuivante();
}

function phraseSuivante() {
  const p = file[position];
  if (!p || !p.el.isConnected) { arreter(); return; }
  surligner(p.el);
  majLecteur();
  const t = tour;
  const u = new SpeechSynthesisUtterance(p.texte);
  const v = voixChoisie();
  if (v) u.voice = v;
  u.lang = v?.lang.replace("_", "-") ?? "fr-FR";
  u.rate = Number(reglages.vitesse);
  let commence = false;
  const suite = () => { if (t !== tour || enCours !== u) return; clearInterval(veille); position++; phraseSuivante(); };
  u.onstart = () => { commence = true; };
  u.onend = suite;
  u.onerror = (ev) => {
    if (t !== tour || ev.error === "interrupted" || ev.error === "canceled") return;
    echec(ev.error === "network" ? "La voix choisie a besoin d'Internet : vérifie la connexion ou choisis une autre voix."
      : "Le navigateur n'a pas pu lire le texte. Essaie une autre voix, ou un autre navigateur.");
  };
  enCours = u;
  // Certains navigateurs oublient de signaler la fin d'une phrase : on vérifie régulièrement.
  clearInterval(veille);
  let silences = 0;
  veille = setInterval(() => {
    if (t !== tour) return;
    silences = synth.speaking || synth.pending ? 0 : silences + 1;
    if (silences < 3) return;
    if (commence) suite();
    else echec("Aucune voix n'a répondu. Vérifie qu'une voix française est installée sur cet appareil.");
  }, 1000);
  synth.speak(u);
}

function pause() { taire(); etat = "pause"; majLecteur(); }

function echec(texte) { taire(); etat = "pause"; message(texte); majLecteur(); }

export function arreter() {
  if (!DISPO || etat === "arret") return;
  taire();
  etat = "arret";
  file = [];
  surligner(null);
  marquerBouton(false);
  bouton = null;
  montrerLecteur(false);
}

// sens -1 : début du passage, ou passage précédent si on y est déjà ; +1 : passage suivant
function sauter(sens) {
  const b = file[position]?.bloc;
  if (b === undefined) return;
  const debut = file.findIndex((p) => p.bloc === b);
  const cible = sens > 0 ? file.findIndex((p) => p.bloc > b) : position > debut ? debut : file.findIndex((p) => p.bloc === b - 1);
  if (cible < 0) { if (sens > 0) arreter(); return; }
  position = cible;
  if (etat === "lecture") reprendre(); else surligner(file[position].el);
}

let surligne = null;
function surligner(el) {
  if (el === surligne) return;
  surligne?.classList.remove("lecture-active");
  surligne = el;
  if (!el) return;
  el.classList.add("lecture-active");
  const r = el.getBoundingClientRect();
  if (r.top < 70 || r.bottom > innerHeight - 100)
    el.scrollIntoView({ block: r.height > innerHeight * 0.6 ? "start" : "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

// ---------- Barre de lecture (en bas de l'écran) ----------
let lecteur = null;
function creerLecteur() {
  lecteur = document.createElement("div");
  lecteur.className = "lecteur";
  lecteur.setAttribute("role", "region");
  lecteur.setAttribute("aria-label", "Lecture vocale");
  lecteur.hidden = true;
  lecteur.innerHTML = `<div class="lecteur-commandes">
      <button type="button" data-a="avant" aria-label="Passage précédent">${icone("avant")}</button>
      <button type="button" data-a="lire" class="lecteur-principal"></button>
      <button type="button" data-a="apres" aria-label="Passage suivant">${icone("apres")}</button>
      <select data-a="vitesse" aria-label="Vitesse de lecture">${VITESSES.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select>
      <select data-a="voix" aria-label="Voix"></select>
      <button type="button" data-a="fermer" aria-label="Arrêter la lecture">${icone("fermer")}</button>
    </div><p class="lecteur-message" role="status"></p>`;
  document.body.append(lecteur);
  const c = (a) => lecteur.querySelector(`[data-a="${a}"]`);
  c("avant").addEventListener("click", () => sauter(-1));
  c("apres").addEventListener("click", () => sauter(1));
  c("fermer").addEventListener("click", () => { arreter(); document.dispatchEvent(new Event("lecture-fermee")); });
  c("lire").addEventListener("click", () => { if (etat === "lecture") pause(); else { message(""); reprendre(); } });
  c("vitesse").value = reglages.vitesse;
  c("vitesse").addEventListener("change", (e) => { reglages.vitesse = e.target.value; garder(); if (etat === "lecture") reprendre(); });
  c("voix").addEventListener("change", (e) => { reglages.voix = e.target.value; garder(); message(""); if (etat === "lecture") reprendre(); });
  majVoix();
}

function majVoix() {
  if (!lecteur) return;
  const s = lecteur.querySelector('[data-a="voix"]');
  const l = voixFrancaises();
  s.replaceChildren(...l.map((v) => new Option(v.name.replace(/^Microsoft |\s*\(.*?\)|\s+-\s+French.*$/g, ""), v.name)));
  s.value = voixChoisie()?.name ?? "";
  s.hidden = l.length < 2;
}

function montrerLecteur(oui) {
  if (!lecteur) { if (!oui) return; creerLecteur(); }
  lecteur.hidden = !oui;
  document.body.classList.toggle("lecture-ouverte", oui);
  placer();
}
// Le clavier mathématique occupe aussi le bas de l'écran : la barre se place au-dessus
function placer() {
  const k = window.mathVirtualKeyboard;
  if (lecteur) lecteur.style.bottom = k?.visible ? `${k.boundingRect.height + 8}px` : "";
}

function majLecteur() {
  if (!lecteur) return;
  const b = lecteur.querySelector('[data-a="lire"]');
  const joue = etat === "lecture";
  b.innerHTML = icone(joue ? "pause" : "lire");
  b.setAttribute("aria-label", joue ? "Mettre en pause" : "Reprendre la lecture");
}
function message(texte) { if (lecteur) lecteur.querySelector(".lecteur-message").textContent = texte; }

// ---------- Boutons « Écouter » ----------
function marquerBouton(actif) {
  if (!bouton) return;
  bouton.classList.toggle("en-lecture", actif);
  bouton.querySelector("svg").outerHTML = icone(actif ? "stop" : "son");
  bouton.setAttribute("aria-label", actif ? "Arrêter la lecture" : bouton.dataset.nom);
  bouton.title = bouton.getAttribute("aria-label");
}

export function creerBouton(nom, elements) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "ecouter";
  b.dataset.nom = nom;
  b.title = nom;
  b.setAttribute("aria-label", nom);
  b.innerHTML = icone("son");
  b.addEventListener("click", () => { if (bouton === b) arreter(); else lire(elements(), b); });
  return b;
}

function decorer(zone) {
  const neufs = (sel) => [...zone.querySelectorAll(sel)].filter((e) => !e.dataset.ecoute && (e.dataset.ecoute = "1"));
  // Exercices interactifs : tout l'exercice, puis chaque question
  for (const h of neufs(".ent-carte > h3"))
    h.append(creerBouton("Écouter tout l'exercice", () => [h, ...h.parentElement.querySelectorAll(":scope > .ent-hors-programme, :scope > .ent-enonce, :scope > .ent-questions")]));
  for (const li of neufs(".ent-questions > li")) (li.querySelector(".ent-texte > p") ?? li.querySelector(".ent-texte")).append(creerBouton("Écouter la question", () => [li]));
  // Cours, fiches méthodes et exercices rédigés : par titre
  for (const h of neufs(":scope > h2:not(.separateur-statique), :scope > h3, .ep-enonce > :is(h2, h3)")) h.append(creerBouton("Écouter cette partie", () => sectionDe(h)));
  // Automatismes : question par question
  for (const d of neufs(":scope > ol > li > details, :scope > ol > li > p > details")) d.before(creerBouton("Écouter la question", () => [d.closest("li")]));
  // Corrigés
  for (const d of neufs(":scope > details, .ep-enonce > details, .ep-droite > details, .ent-correction")) d.querySelector("summary")?.after(creerBouton("Écouter le corrigé", () => [d]));
}

export function installer(zone) {
  if (!DISPO) return;
  decorer(zone);
  new MutationObserver(() => {
    decorer(zone);
    if (etat !== "arret" && !file[position]?.el.isConnected) arreter();
  }).observe(zone, { childList: true, subtree: true });
}

if (DISPO) {
  synth.cancel(); // une lecture peut survivre au rechargement de la page
  synth.getVoices(); // déclenche le chargement de la liste
  synth.addEventListener?.("voiceschanged", majVoix);
  window.addEventListener("hashchange", arreter);
  window.addEventListener("pagehide", () => synth.cancel());
  // Le clavier mathématique est chargé plus tard, avec les exercices
  document.addEventListener("focusin", () => setTimeout(placer, 300));
  document.addEventListener("focusout", () => setTimeout(placer, 300));
}
