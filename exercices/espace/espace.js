// Espace de travail d'une épreuve : la copie de l'élève, question par question.
// Structure commune ; les outils viennent de maths.js, pc.js et ecriture.js (format : FORMAT.md).
import { el, bouton, champ, texte, curseur, preparer, clavierEcran, gommerSaisie, finirGommage, ICONES } from "./champs.js";
import { chargerMathLive } from "../moteur.js";
import { outilsDe } from "./classes.js";

const MENUS = [
  { id: "ecrire", libelle: "Écrire", ordre: 10 }, { id: "calculs", libelle: "Calculs", ordre: 20 },
  { id: "raisonnement", libelle: "Raisonnement", ordre: 30 }, { id: "tableaux", libelle: "Tableaux", ordre: 40 },
  { id: "figures", libelle: "Figures", ordre: 50 }, { id: "symboles", libelle: "Symboles", ordre: 90 },
];

const ETROIT = matchMedia("(max-width: 700px)"); // téléphone : le bandeau se referme après chaque symbole

// Présentation de l'éditeur : une fois par session et par matière, à la première question ouverte (oubliée à la déconnexion, index.html)
const TUTO = "tuto-editeur";
const tutoVu = (matiere) => { try { return (sessionStorage.getItem(TUTO) ?? "").split(",").includes(matiere); } catch { return true; } };
const noterTuto = (matiere) => { try { if (!tutoVu(matiere)) sessionStorage.setItem(TUTO, [sessionStorage.getItem(TUTO), matiere].filter(Boolean).join(",")); } catch {} };

let outilsCharges = null;
function chargerOutils() {
  return (outilsCharges ??= Promise.all([import("./maths.js"), import("./pc.js"), import("./ecriture.js")].map((m) =>
    m.then((x) => x.default).catch((err) => { console.error("Outils non chargés :", err); return null; })))
    .then((ms) => ms.filter(Boolean)));
}

function installerStyles(modules) {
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
}
const contexteDe = (cle) => ({ cle, classe: cle.replace("PC-", ""), matiere: cle.startsWith("PC-") ? "pc" : "maths" });
const figuresDe = (noeuds) => noeuds.flatMap((n) => [...(n.matches?.("svg") ? [n] : []), ...(n.querySelectorAll?.("svg[role=img]") ?? [])]).map((s) => s.outerHTML);
function rendu(latex) {
  const s = el("span");
  s.innerHTML = window.katex.renderToString(latex, { throwOnError: false });
  return s;
}
const MANQUE = "Ce bloc ne peut pas être affiché pour le moment. Son contenu est conservé.";

// Relecture d'une copie envoyée, sans éditeur : renvoie poser(ou, blocs, énoncé affiché de l'exercice)
export async function lecteurDeCopie(cle) {
  const [modules] = await Promise.all([chargerOutils(), chargerMathLive()]);
  installerStyles(modules);
  const parId = new Map(modules.flatMap((m) => m.outils ?? []).map((o) => [o.id, o]));
  const rien = () => {};
  return (ou, blocs, noeuds = []) => {
    const ctx = {
      ...contexteDe(cle), lectureSeule: true, figures: figuresDe(noeuds), signaler: rien, bouton: () => el("span", "esp-rien"),
      champ: (o = {}) => champ({ ...o, lectureSeule: true }), texte: (o = {}) => texte({ ...o, lectureSeule: true }), inserer: rien, ajouterBloc: rien, rendu,
    };
    for (const b of blocs) {
      const zone = el("div", `esp-corps esp-type-${b.id}`);
      ou.append(zone);
      try { parId.get(b.id).monter(zone, b.etat, ctx); }
      catch (err) { console.error(err); zone.replaceChildren(el("p", "esp-manque", MANQUE)); }
    }
  };
}

// Questions d'un énoncé affiché : paragraphes qui commencent par « 1. », « 2. a. », « b. », « Q3. » ou « Affirmation 2. »
export function questionsDe(noeuds) {
  const liste = [];
  let partie = null, courante = null, rang = 0, numero = "", intro = [];
  for (const n of noeuds) {
    if (/^H[34]$/.test(n.nodeName)) { partie = n; rang++; numero = ""; courante = null; continue; }
    const s = n.nodeName === "P" && n.firstChild?.nodeName === "STRONG" ? n.firstChild.textContent.trim() : "";
    const m = /^(?:(Q?\d+|Affirmation \d+)\.)?\s*(?:([a-h])\.)?$/.exec(s);
    if (s && m && (m[1] || m[2])) {
      // « 4. On pose… » suivi de « a. » : une simple introduction, pas une question
      if (m[2] === "a" && !m[1] && liste.at(-1)?.nom === numero + ".") intro = liste.pop().noeuds;
      if (m[1]) numero = m[1];
      const nom = [numero && numero + ".", m[2] && m[2] + "."].filter(Boolean).join(" ");
      let cle = [rang && `P${rang}`, nom].filter(Boolean).join(" ");
      while (liste.some((q) => q.cle === cle)) cle += "'";
      courante = { cle, nom, partie, noeuds: [...intro, n] };
      liste.push(courante);
      intro = [];
    } else courante?.noeuds.push(n); // l'introduction d'une partie n'appartient à aucune question
  }
  return liste.length ? liste : [{ cle: "tout", nom: "Ma réponse", partie: null, noeuds: [] }];
}

// Une question à la fois : un clic sur la question, dans le sujet, ouvre sa page dans l'éditeur. « Enregistrer » pose
// la réponse sous la question, dans le sujet. Le travail en cours est gardé en brouillon même sans enregistrer.
// options : { cle : "Tle", "PC-3e"…, cleBrouillon, zone (où poser l'éditeur), exercices: [{ titre, noeuds (énoncé affiché), questions facultatif }],
//             touches : touches du clavier propres à la page, simple : clavier du primaire,
//             libre : une seule page, ouverte d'office et jamais enregistrée (brouillon des automatismes),
//             sans : identifiants d'outils à retirer (démo publique),
//             surPage(ouverte) : une page vient de s'ouvrir ou de se fermer (petits écrans) }
// questions : [{ cle, nom, noeuds, demarche (la question a aussi une case résultat), ailleurs() : répondu hors de l'éditeur }] ;
// sans elles, les questions sont lues dans l'énoncé.
// Renvoie { rendre() : enregistre tout et ferme l'éditeur, copie() : enregistre tout et renvoie les réponses, fermer(), demonter(), clavierVoulu() }
export async function monterEspace({ cle, cleBrouillon, zone: moitie, exercices, surPage, touches: propres = [], simple = false, libre = false, sans = [] }) {
  const [modules] = await Promise.all([chargerOutils(), preparer(propres, simple)]);
  const outils = outilsDe(modules.flatMap((m) => m.outils ?? []), cle).filter((o) => !sans.includes(o.id));
  const menus = [...new Map([...MENUS, ...modules.flatMap((m) => m.menus ?? [])].map((m) => [m.id, m])).values()].sort((a, b) => a.ordre - b.ordre);
  const parId = new Map(modules.flatMap((m) => m.outils ?? []).map((o) => [o.id, o]));
  installerStyles(modules);

  const primaire = cle === "Primaire";
  moitie.classList.toggle("esp-primaire", primaire);
  const contexte = contexteDe(cle);
  let seule = false, gomme = false, uid = 0;
  const questions = []; // { cle, blocs: [{ uid, id, etat, element, corps, vue }], enregistre (blocs posés dans le sujet), passe, futur, actuel, figures }
  let qActive = null, bActif = null;

  // ---------- Brouillon ----------
  const etatSauve = el("span", "esp-sauve");
  etatSauve.setAttribute("role", "status");
  const vide = (blocs) => blocs.every((b) => b.id === "texte" && !b.etat.contenu?.length);
  const photo = (q) => JSON.stringify(q.blocs.map((b) => ({ uid: b.uid, id: b.id, etat: b.etat })));
  const contenu = (blocs) => JSON.stringify(vide(blocs) ? [] : blocs.map((b) => [b.id, b.etat]));
  const aEnregistrer = (q) => contenu(q.blocs) !== contenu(q.enregistre);
  // q : travail en cours ; s : réponses enregistrées, montrées dans le sujet
  function lireBrouillon() { try { const d = JSON.parse(localStorage.getItem(cleBrouillon)); return { q: d?.q ?? {}, s: d?.s ?? {} }; } catch { return { q: {}, s: {} }; } }
  function sauver() {
    const d = { v: 2, maj: Date.now(), q: {}, s: {} };
    for (const q of questions) {
      if (q.blocs.length) d.q[q.cle] = q.blocs.map((b) => ({ uid: b.uid, id: b.id, etat: b.etat }));
      if (q.enregistre.length) d.s[q.cle] = q.enregistre;
    }
    try { localStorage.setItem(cleBrouillon, JSON.stringify(d)); etatSauve.classList.remove("esp-echec"); return true; }
    catch { etatSauve.textContent = "Rien n'est gardé : la mémoire du navigateur est pleine ou bloquée"; etatSauve.classList.add("esp-echec"); return false; }
  }
  // Annuler et Rétablir agissent sur la question ouverte
  let attente = null, enAttente = null, groupe = false;
  function valider() {
    if (groupe) return;
    clearTimeout(attente); attente = null;
    const q = enAttente ?? qActive;
    enAttente = null;
    if (!q) return;
    const p = photo(q);
    if (p === q.actuel) return;
    q.passe.push(q.actuel); if (q.passe.length > 200) q.passe.shift();
    q.futur = []; q.actuel = p;
    sauver(); majBoutons(); majEtat(q);
  }
  function modifie(b) {
    if (b?.vue) b.etat = b.vue.lire();
    enAttente = b?.q ?? qActive;
    // Une première frappe ouvre un cran d'annulation, une pause de 0,7 s le ferme
    clearTimeout(attente);
    attente = setTimeout(valider, 700);
  }
  function remonterDans(sens) {
    if (seule || !qActive) return;
    valider();
    const q = qActive, [de, vers] = sens < 0 ? [q.passe, q.futur] : [q.futur, q.passe];
    if (!de.length) return;
    vers.push(q.actuel); q.actuel = de.pop();
    appliquer(q, JSON.parse(q.actuel));
    sauver(); majBoutons(); majEtat(q);
  }
  function appliquer(q, voulu) {
    let change = null;
    const anciens = new Map(q.blocs.map((b) => [b.uid, b]));
    q.blocs = voulu.map((v) => {
      uid = Math.max(uid, v.uid ?? 0);
      const a = anciens.get(v.uid);
      if (a) {
        anciens.delete(v.uid);
        if (JSON.stringify(a.etat) !== JSON.stringify(v.etat)) { a.etat = v.etat; monterBloc(a); change = a; }
        return a;
      }
      return (change = creerBloc(q, v.id, v.etat, v.uid));
    });
    for (const a of anciens.values()) { a.vue?.demonter?.(); a.element.remove(); }
    q.blocs.forEach((b, i) => { if (q.liste.children[i] !== b.element) q.liste.insertBefore(b.element, q.liste.children[i] ?? null); });
    majQuestion(q);
    if (change && qActive === q) { activer(q, change); change.element.scrollIntoView({ block: "nearest" }); }
  }

  // ---------- Blocs ----------
  function ctxPour(b, fige = false) {
    const signaler = () => { if (!fige) modifie(b); };
    return {
      ...contexte, lectureSeule: fige, figures: b?.q.figures ?? qActive?.figures ?? [], signaler, bouton: fige ? () => el("span", "esp-rien") : bouton,
      champ: (o = {}) => champ({ ...o, lectureSeule: fige, change: () => { o.change?.(); signaler(); } }),
      texte: (o = {}) => texte({ ...o, lectureSeule: fige, change: () => { o.change?.(); signaler(); } }),
      inserer, ajouterBloc, rendu,
    };
  }
  function monterBloc(b, fige = false) {
    b.vue?.demonter?.();
    b.vue = null;
    const zone = el("div", `esp-corps esp-type-${b.id}`);
    b.corps.replaceChildren(zone);
    const o = parId.get(b.id);
    if (!o?.monter) { zone.append(el("p", "esp-manque", MANQUE)); return; }
    try { b.vue = o.monter(zone, structuredClone(b.etat), ctxPour(b, fige)); }
    catch (err) { console.error(err); zone.replaceChildren(el("p", "esp-manque", MANQUE)); }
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
    bActif?.element.classList.remove("actif");
    bActif = b ?? null;
    bActif?.element.classList.add("actif");
  }
  function ajouterBloc(id, etat) {
    if (seule) return null;
    const o = parId.get(id), q = qActive;
    if (!o || !q) return null;
    const b = creerBloc(q, id, etat ?? o.nouveau());
    // Un texte resté vide laisse sa place
    const libre = bActif?.id === "texte" && !bActif.etat.contenu?.length ? bActif : null;
    placerApres(bActif?.q === q ? bActif : null, b);
    if (libre) retirer(libre);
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
    if (seule || !qActive) return;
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
  const majQuestion = (q) => q.section.classList.toggle("vide", !q.blocs.length);
  const page = el("div", "esp-page"), accueil = el("div", "esp-accueil"), tete = el("div", "esp-tete");
  accueil.append(el("p", "esp-accueil-titre", "Choisis une question dans le sujet"), el("p", "", "Sa page s'ouvre ici. Quand ta réponse est prête, enregistre-la : elle apparaît sous la question, dans le sujet."));
  page.append(accueil);
  for (const [i, ex] of exercices.entries()) {
    const figures = figuresDe(ex.noeuds);
    for (const d of ex.questions ?? questionsDe(ex.noeuds)) {
      const q = {
        cle: `${i + 1}|${d.cle}`, nom: d.nom, titre: ex.titre, partie: d.partie, noeuds: d.noeuds, demarche: d.demarche, ailleurs: d.ailleurs, figures,
        blocs: [], enregistre: [], passe: [], futur: [], actuel: "[]", vues: [],
        section: el("div", "esp-question vide"), liste: el("div", "esp-liste"), reponse: el("div", "esp-reponse"),
      };
      const suite = el("div", "esp-suite");
      suite.addEventListener("click", () => {
        const dernier = q.blocs.at(-1);
        activer(q, dernier);
        if (dernier?.id === "texte") dernier.vue?.focus(); else { curseur.champ = curseur.texte = null; ajouterBloc("texte"); }
      });
      q.section.hidden = true;
      q.section.append(q.liste, suite);
      page.append(q.section);
      questions.push(q);
      // Dans le sujet : la question s'ouvre d'un clic, la réponse enregistrée se pose dessous
      const bouts = d.noeuds.length ? d.noeuds : ex.noeuds;
      q.ouvrir = el("button", "esp-ouvrir");
      q.ouvrir.type = "button";
      q.ouvrir.addEventListener("click", () => ouvrirQuestion(q));
      const pied = el("div", "esp-pied");
      pied.append(q.reponse, q.ouvrir);
      bouts.at(-1).after(pied);
      q.bouts = [...bouts, pied];
      for (const n of q.bouts) {
        n.classList?.add("esp-q");
        n.addEventListener("pointerenter", () => { if (!seule) q.bouts.forEach((x) => x.classList?.add("survol")); });
        n.addEventListener("pointerleave", () => q.bouts.forEach((x) => x.classList?.remove("survol")));
        n.addEventListener("click", (ev) => {
          if (seule || !document.body.classList.contains("esp-large") || ev.target.closest("button, a, summary") || String(getSelection())) return;
          ouvrirQuestion(q);
        });
      }
    }
  }
  function ouvrirQuestion(q) {
    if (seule) return;
    surPage?.(true);
    if (qActive !== q) {
      valider(); finGomme(); fermerBandeau();
      if (qActive) { qActive.section.hidden = true; qActive.bouts.forEach((x) => x.classList?.remove("ouverte")); bActif?.element.classList.remove("actif"); }
      curseur.champ = curseur.texte = null; bActif = null;
      qActive = q;
      accueil.hidden = true; q.section.hidden = false; barre.hidden = false; tete.hidden = libre;
      q.bouts.forEach((x) => x.classList?.add("ouverte"));
      page.scrollTop = 0;
      majTete(); majBoutons(); majEtat(q);
    }
    if (!q.blocs.length) { // page blanche : prête à écrire, sans compter comme une modification
      const b = creerBloc(q, "texte", { contenu: [] });
      q.blocs.push(b); q.liste.append(b.element); majQuestion(q); q.actuel = photo(q);
    }
    const b = q.blocs.at(-1);
    activer(q, b);
    if (!tutoVu(contexte.matiere)) presenter();
    else setTimeout(() => { if (qActive === q) b.vue?.focus?.(); }, 40);
  }
  let fermerPresentation = null;
  async function presenter() {
    const reprendre = () => { noterTuto(contexte.matiere); (bActif ?? qActive?.blocs.at(-1))?.vue?.focus?.(); };
    finGomme(); fermerBandeau(); window.mathVirtualKeyboard?.hide(); document.activeElement?.blur?.();
    try {
      const m = await import("./tuto.js");
      if (!moitie.isConnected || !qActive) return;
      fermerPresentation = m.fermerTuto;
      m.montrerTuto({
        ...contexte, outils: [...outils, ...["operation"].filter((id) => !outils.some((o) => o.id === id)).map((id) => parId.get(id))], libre, demarche: !!qActive.demarche, rendu, fini: reprendre,
        monter(zone, id, etat) { const b = { id, etat, corps: zone, q: { figures: [] } }; monterBloc(b, true); },
      });
    } catch (err) { console.error(err); reprendre(); }
  }
  const mot = (q) => (!q.demarche ? "réponse" : primaire ? "recherche" : "démarche");
  function majEtat(q) {
    const enCours = aEnregistrer(q), a = q.enregistre.length > 0;
    q.ouvrir.textContent = enCours ? "Brouillon non enregistré : reprendre" : a ? `Modifier ma ${mot(q)}` : !q.demarche ? "Répondre" : primaire ? "Faire ma recherche" : "Rédiger ma démarche";
    q.ouvrir.classList.toggle("en-cours", enCours);
    if (q !== qActive) return;
    bEnregistrer.disabled = !enCours;
    if (!etatSauve.classList.contains("esp-echec")) etatSauve.textContent = enCours ? "Pas encore enregistré" : a ? "Enregistré" : "";
  }
  function poserReponse(q) {
    q.vues.forEach((v) => v?.demonter?.());
    q.vues = [];
    q.reponse.replaceChildren();
    q.reponse.hidden = !q.enregistre.length;
    if (!q.enregistre.length) return;
    q.reponse.append(el("p", "esp-reponse-nom", `Ma ${mot(q)}${d1(q)}`));
    for (const x of q.enregistre) {
      const b = { id: x.id, etat: x.etat, q, corps: el("div") };
      q.reponse.append(b.corps);
      monterBloc(b, true);
      q.vues.push(b.vue);
    }
  }
  const d1 = (q) => (q.noeuds.length ? ` (${q.nom.replace(/\.$/, "")})` : "");
  function enregistrer(q = qActive, montrer = true) {
    if (!q) return;
    if (enAttente) valider();
    q.enregistre = vide(q.blocs) ? [] : q.blocs.map((b) => structuredClone({ id: b.id, etat: b.etat }));
    poserReponse(q); sauver(); majEtat(q);
    if (!montrer) return;
    if (ETROIT.matches || matchMedia("(max-width: 899px)").matches) { document.activeElement?.blur?.(); window.mathVirtualKeyboard?.hide(); }
    surPage?.(false);
    q.reponse.classList.remove("nouvelle"); void q.reponse.offsetWidth; q.reponse.classList.add("nouvelle");
    (q.enregistre.length ? q.reponse : q.ouvrir).scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  // ---------- En-tête de la page ----------
  const nomPage = el("div", "esp-nom"), bEnregistrer = el("button", "esp-enregistrer", "Enregistrer");
  bEnregistrer.type = "button"; bEnregistrer.title = "Mettre ma réponse dans le sujet (Ctrl+S)";
  bEnregistrer.addEventListener("click", () => enregistrer());
  const voisine = (sens) => { const v = questions[questions.indexOf(qActive) + sens]; if (v) { ouvrirQuestion(v); v.bouts[0].scrollIntoView?.({ block: "center", behavior: "smooth" }); } };
  const bPrec = bouton("", () => voisine(-1), { icone: ICONES.haut, aide: "Question précédente", cls: "esp-prec" }), bSuiv = bouton("", () => voisine(1), { icone: ICONES.bas, aide: "Question suivante", cls: "esp-suiv" });
  const bSujet = bouton("Sujet", () => { valider(); window.mathVirtualKeyboard?.hide(); surPage?.(false); }, { aide: "Revenir au sujet", cls: "esp-vers-sujet" });
  const rappel = el("div", "esp-rappel"), bRelire = bouton("Relire la question", () => {
    if (rappel.hidden) rappel.replaceChildren(...qActive.noeuds.map((n) => { const c = n.cloneNode(true); c.classList?.remove("esp-q", "ouverte", "survol"); c.querySelectorAll(".ecouter").forEach((x) => x.remove()); return c; }));
    rappel.hidden = !rappel.hidden;
  }, { cls: "esp-relire" });
  function majTete() {
    const i = questions.indexOf(qActive), sans = (n) => [...n.childNodes].filter((x) => !x.matches?.("button")).map((x) => x.cloneNode(true));
    const t = el("b", "", qActive.nom), p = el("span");
    p.append(qActive.titre, ...(qActive.partie ? [" · ", ...sans(qActive.partie)] : []));
    nomPage.replaceChildren(t, p);
    bPrec.disabled = !i; bSuiv.disabled = i === questions.length - 1;
    rappel.hidden = true; bRelire.hidden = !qActive.noeuds.length;
  }
  tete.append(bSujet, nomPage, bRelire, bPrec, bSuiv, etatSauve, bEnregistrer);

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
  if (!primaire) ligne.append(bouton("Formule", () => { finGomme(); curseur.champ = null; inserer(""); }, { icone: "√x", aide: "Insérer une formule dans le texte (touche $)" }));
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
  fin.append(bGomme, bAnnuler, bRetablir, bClavier, bouton("", () => presenter(), { icone: "?", aide: "Revoir la présentation de l'éditeur", cls: "esp-aide" }));
  ligne.append(fin);
  barre.append(ligne, bandeau);
  barre.hidden = tete.hidden = true;
  const pied = el("div", "esp-bas");
  moitie.append(tete, rappel, barre, page, pied);
  rappel.hidden = true;
  const majBoutons = () => { bAnnuler.disabled = !qActive?.passe.length; bRetablir.disabled = !qActive?.futur.length; };

  // ---------- Panneau ancré en bas (écriture à la main…) ----------
  let panneau = null;
  function ouvrirPanneau(o) {
    if (panneau) { const meme = panneau.id === o.id; fermerPanneau(); if (meme) return; }
    window.mathVirtualKeyboard?.hide();
    const boite = el("section", "esp-panneau"), corps = el("div", "esp-panneau-corps"), tete = el("div", "esp-panneau-tete");
    boite.setAttribute("aria-label", o.libelle);
    tete.append(el("b", "", o.libelle), bouton("", fermerPanneau, { icone: ICONES.fermer, aide: "Fermer" }));
    boite.append(tete, corps);
    pied.append(boite);
    const ctx = ctxPour(null);
    ctx.signaler = () => {};
    ctx.champ = (x = {}) => { const m = champ(x), garde = curseur.champ, t = curseur.texte; m.addEventListener("focusin", () => { curseur.champ = garde?.isConnected ? garde : null; curseur.texte = t; }); return m; };
    panneau = { id: o.id, boite, vue: o.ouvrir(corps, ctx) };
  }
  function fermerPanneau() {
    if (!panneau) return;
    panneau.vue?.fermer?.(); panneau.boite.remove(); panneau = null;
  }

  // ---------- Gomme ----------
  const copies = [page];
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
      if (!gomme || ev.target.closest(".esp-poignee")) return;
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
      if (gomme && !ev.target.closest(".esp-poignee")) { ev.preventDefault(); ev.stopPropagation(); }
    }, { capture: true, passive: false });
  }
  const surTouche = (ev) => {
    if (!moitie.isConnected) { nettoyer(); return; }
    if (ev.key === "Escape") { if (gomme) finGomme(); else if (ouvert) fermerBandeau(); return; }
    if (seule || !(ev.ctrlKey || ev.metaKey) || ev.altKey) return;
    const k = ev.key.toLowerCase();
    if (k === "s" && qActive) { ev.preventDefault(); ev.stopPropagation(); if (!libre && (aEnregistrer(qActive) || enAttente)) enregistrer(); return; }
    if (!ev.composedPath().includes(page) && document.activeElement !== document.body) return;
    if (k === "z" || k === "y") { ev.preventDefault(); ev.stopPropagation(); remonterDans(k === "y" || ev.shiftKey ? 1 : -1); }
  };
  const lacher = () => {
    if (!trait) return;
    trait = null;
    finirGommage();
    touches.forEach(modifie); touches.clear();
  };
  const partir = () => { if (attente) valider(); };
  // Le clavier à l'écran ne doit rien cacher
  const surClavier = () => document.body.style.setProperty("--esp-clavier", (window.mathVirtualKeyboard.visible ? window.mathVirtualKeyboard.boundingRect.height : 0) + "px");
  window.mathVirtualKeyboard.addEventListener("geometrychange", surClavier);
  function nettoyer() {
    partir();
    fermerPanneau(); fermerPresentation?.(); window.mathVirtualKeyboard?.hide();
    window.mathVirtualKeyboard.removeEventListener("geometrychange", surClavier);
    window.removeEventListener("keydown", surTouche, true); window.removeEventListener("pointerup", lacher); window.removeEventListener("pointercancel", lacher);
    window.removeEventListener("pagehide", partir); window.removeEventListener("hashchange", nettoyer);
    for (const q of questions) { for (const b of q.blocs) b.vue?.demonter?.(); q.vues.forEach((v) => v?.demonter?.()); }
    curseur.champ = curseur.texte = null;
  }
  window.addEventListener("keydown", surTouche, true); window.addEventListener("pointerup", lacher); window.addEventListener("pointercancel", lacher);
  window.addEventListener("pagehide", partir); window.addEventListener("hashchange", nettoyer);

  const garde = lireBrouillon();
  for (const q of questions) {
    appliquer(q, garde.q[q.cle] ?? []);
    q.actuel = photo(q);
    q.enregistre = garde.s[q.cle] ?? [];
    poserReponse(q); majEtat(q);
  }
  bActif = null; majBoutons();
  if (libre) ouvrirQuestion(questions[0]);

  return {
    demonter() { nettoyer(); moitie.replaceChildren(); },
    clavierVoulu: () => clavierEcran.voulu,
    // Toutes les réponses, pour l'envoi au professeur : { clé de la question : [{ id, etat }] } ; les brouillons sont d'abord enregistrés
    copie() {
      valider();
      for (const q of questions) if (aEnregistrer(q)) enregistrer(q, false);
      return Object.fromEntries(questions.filter((q) => q.enregistre.length).map((q) => [q.cle, structuredClone(q.enregistre)]));
    },
    fermer() { valider(); finGomme(); fermerBandeau(); fermerPanneau(); window.mathVirtualKeyboard?.hide(); },
    // Épreuve terminée : tout est enregistré, l'éditeur laisse la place aux corrigés
    rendre() {
      this.fermer();
      for (const q of questions) {
        if (aEnregistrer(q)) enregistrer(q, false);
        q.ouvrir.remove();
        q.bouts.forEach((x) => x.classList?.remove("ouverte", "survol", "esp-q"));
        if (!q.enregistre.length && !q.demarche && !q.ailleurs?.()) { q.reponse.hidden = false; q.reponse.replaceChildren(el("p", "esp-reponse-nom", `Pas de réponse${d1(q)}`)); }
      }
      seule = true;
      for (const n of [tete, rappel, barre, page, pied]) n.remove();
    },
  };
}
