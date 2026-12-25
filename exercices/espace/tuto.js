// Présentation rapide de l'éditeur, en slides, à la première question ouverte d'une session (espace.js décide quand).
// Le contenu suit la matière, la classe et les outils de la barre. Il montre comment se servir des outils, jamais lequel
// choisir : les exemples sont fixes, sans lien avec l'exercice ouvert.
import { el, bouton, ICONES } from "./champs.js";

const CLASSES = ["Primaire", "6e", "5e", "4e", "3e", "2nde", "1re", "Tle"];
const SCHEMA = '<svg viewBox="0 0 320 170" width="320"><rect x="1" y="1" width="318" height="168" rx="10" fill="#fff" stroke="#cfc8b8"/><path d="M160 1v168" stroke="#cfc8b8"/><g stroke="#8c8f9a" stroke-width="5" stroke-linecap="round"><path d="M20 26h70M20 48h118M20 66h100"/><path d="M20 112h110"/></g><rect x="14" y="80" width="132" height="18" rx="5" fill="#e6ecfa"/><path d="M22 89h76" stroke="#27489b" stroke-width="5" stroke-linecap="round"/><g fill="#e6ecfa" stroke="#27489b"><rect x="174" y="16" width="26" height="16" rx="4"/><rect x="206" y="16" width="26" height="16" rx="4"/><rect x="238" y="16" width="26" height="16" rx="4"/></g><path d="M176 60h110M176 80h84M176 100h100" stroke="#1e2333" stroke-width="4" stroke-linecap="round"/></svg>';
const TRACE = '<svg viewBox="0 0 150 70" width="170" fill="none" stroke="#1e2333" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 26c8-6 13 2 14 12s6 16 14 9M35 25c-7 0-12 10-16 17s-7 10-12 8M52 38c8-1 15-1 23 0M63 27c1 8 1 14 0 23M94 24c5-10 19-9 17 2-1 9-13 17-19 24 8-2 15-1 23 0"/></svg>';

// c : { cle, classe, matiere, outils (de la classe), libre (brouillon), demarche (la question a une case résultat), etroit }
function slides({ classe, matiere, outils, libre, demarche, etroit }) {
  const pc = matiere === "pc", primaire = classe === "Primaire", a = (id) => outils.some((o) => o.id === id), des = (x) => CLASSES.indexOf(classe) >= CLASSES.indexOf(x);
  const nom = (id) => outils.find((o) => o.id === id)?.libelle, menu = (id) => outils.filter((o) => o.menu === id && o.type !== "palette").map((o) => o.id);
  const operation = { titre: "Poser une opération", texte: ["Choisis l'opération, puis écris un chiffre par case.", "Les petites cases roses servent aux retenues : clique sur un chiffre, puis sur le bouton Retenue."],
    image: [["outils", "op-addition", "op-soustraction", "op-multiplication", "op-division"], ["bloc", "operation", { op: "+", n: 3, lignes: [{ k: "r", c: ["", "1", ""] }, { k: "o", c: ["", "4", "7"] }, { k: "o", c: ["", "3", "8"], s: "+", t: true }, { k: "s", c: ["", "8", "5"] }] }]] };
  const l = [];

  l.push(libre ? { titre: "Ton brouillon", texte: ["Cette page blanche sert à chercher. Elle ne compte pas dans ta note et s'efface à la série suivante."], image: [["svg", SCHEMA]] }
    : { titre: "Ton espace de travail", image: [["svg", SCHEMA]], texte: [
      etroit ? "Clique sur une question : sa page s'ouvre pour y écrire. Le bouton Sujet te ramène à l'énoncé."
        : primaire ? "À gauche, tu lis l'exercice. À droite, tu cherches." : "À gauche, tu lis l'énoncé. À droite, tu écris, une page par question.",
      ...(demarche ? ["À la fin, tape ton résultat sous la question."] : [])] });

  if (primaire) l.push({ titre: "Écrire et dessiner", texte: ["Le bouton Texte sert à écrire une phrase. Le bouton Dessin ouvre une feuille avec des crayons.", "Le bouton Tableau pose des cases à remplir."], image: [["outils", "texte", "dessin", "tableau"], ["bloc", "texte", { contenu: ["Il reste 12 billes."] }]] }, operation);
  else {
    l.push({ titre: "Écrire une phrase et des formules", texte: ["Le bouton Texte ajoute une phrase. Le bouton Formule place une formule à l'endroit du curseur.", "Le bouton clavier affiche les touches mathématiques à l'écran."],
      image: [["outils", "texte", "formule", "clavier"], ["bloc", "texte", { contenu: pc ? ["La vitesse est ", { m: "v=12\\,\\mathrm{m/s}" }, "."] : ["L'aire est ", { m: "A=12\\,\\mathrm{cm^2}" }, "."] }]] });
    const systeme = !pc && a("systeme");
    l.push({ titre: "Calculer ligne par ligne", texte: ["Avec le bouton Calcul, chaque étape a sa ligne, et la touche Entrée crée la suivante. Tu peux ajouter un commentaire au bout de la ligne.", ...(systeme ? ["Dans le menu Calculs, l'outil Système garde les équations derrière une accolade et les recopie à l'étape suivante."] : [])],
      image: [["outils", "calcul", ...(systeme ? ["systeme"] : [])], systeme ? ["bloc", "systeme", { etapes: [{ lien: "", lignes: [{ m: "x+y=5", note: [] }, { m: "x-y=1", note: [] }] }] }]
        : ["bloc", "calcul", { lignes: [{ lien: "", m: "A=3\\times 4+5", note: [] }, { lien: "", m: "A=12+5", note: [] }, { lien: "", m: "A=17", note: [] }] }]] });
    if (!pc && a("op-addition")) l.push(operation);
    if (!pc && menu("raisonnement").length) {
      const exemple = { Tle: "la récurrence ou la disjonction de cas", "1re": "la contraposée ou la disjonction de cas", "2nde": "la double implication ou le contre-exemple", "3e": "la disjonction de cas ou le contre-exemple" }[classe] ?? "« on sait que, or, donc » ou le contre-exemple";
      l.push({ titre: "Organiser un raisonnement", texte: [`Le menu Raisonnement pose un plan à trous, par exemple ${exemple}.`, "C'est toi qui choisis le plan et qui le remplis."], image: [["outils", ...menu("raisonnement")]] });
    }
    if (pc) {
      const chimie = menu("chimie").filter((i) => !i.startsWith("pc-m-"));
      const e = (...v) => v.map((x) => (Array.isArray(x) ? x : [x, 0]));
      l.push({ titre: "Les outils de physique", texte: [`Le menu Physique ouvre une feuille à schémas, avec les symboles déjà prêts${des("5e") ? " : circuits, forces, optique" : ""}.`, "Tu y trouves aussi les unités, à placer d'un clic après un nombre."],
        image: [["outils", ...menu("physique").slice(0, etroit ? 1 : 3)], ["bloc", "pc-schema", { fond: null, objets: des("5e") ? [
          { id: 1, type: "pile", x1: 60, y1: 40, x2: 260, y2: 40, c: 0, n: [] }, { id: 2, type: "lampe", x1: 60, y1: 130, x2: 260, y2: 130, c: 0, n: [] },
          { id: 3, type: "segment", x1: 60, y1: 40, x2: 60, y2: 130, c: 0, n: [] }, { id: 4, type: "segment", x1: 260, y1: 40, x2: 260, y2: 130, c: 0, n: [] }]
          : [{ id: 1, type: "liquide", x1: 80, y1: 30, x2: 170, y2: 130, c: 0, n: [] }] }]] });
      if (chimie.length) l.push({ titre: "Les outils de chimie", texte: [
        "Dans le menu Chimie, l'équation chimique s'écrit au clavier : un chiffre tapé après une lettre devient un indice.",
        ...(a("pc-molecule") ? [`Tu peux aussi dessiner une molécule${a("pc-avancement") ? " ou poser un tableau d'avancement vide" : ""}.`] : [])],
        image: [["outils", ...chimie], ["bloc", "pc-equation", { lignes: [{ nom: "", v: e("C + O", ["2", -1], " → CO", ["2", -1]) }] }]] });
      else l.push({ titre: "Présenter une expérience", texte: ["Le menu Chimie pose le plan d'un protocole : matériel, étapes, sécurité. Tu remplis chaque partie."], image: [["outils", ...menu("chimie")]] });
    }
    const autres = [...menu("tableaux"), ...menu("figures")];
    l.push({ titre: "Tableaux, figures et symboles", texte: [`Les menus Tableaux et Figures contiennent des modèles vides${a("variations") && !pc ? ", comme le tableau de signes et de variations" : ""}${a("arbre") && !pc ? `${a("variations") ? " ou" : ", comme"} l'arbre` : ""}.`, "Le menu Symboles range les signes par thème : un clic place le signe à l'endroit du curseur."],
      image: [["outils", ...autres], ["symboles"]] });
    if (a("ecriture")) l.push({ titre: "Écrire à la main", texte: ["Écris une formule au stylet, au doigt ou à la souris : le site la lit et l'affiche.", "Il se trompe parfois. Vérifie la formule, corrige-la si besoin, puis appuie sur Insérer."], image: [["outils", "ecriture"], ["trace"]] });
  }

  l.push({ titre: "Corriger", texte: ["La gomme efface ce que tu touches. Les flèches annulent ou rétablissent ton dernier geste.", ...(primaire ? [] : ["Quand tu touches un bloc, de petits boutons servent à le monter, le descendre, le copier ou le supprimer."])], image: [["outils", "gomme", "annuler", "retablir"], ...(primaire ? [] : [["outils", "haut", "bas", "copier", "fermer"]])] });
  const revoir = "Pour revoir cette présentation, appuie sur le point d'interrogation, dans la barre d'outils.";
  l.push(libre ? { titre: "À toi !", texte: ["Quand tu as fini de chercher, reviens aux questions pour taper tes réponses.", revoir], image: [["outils", "aide"]] }
    : { titre: "Enregistrer", texte: [`Le bouton Enregistrer pose ton travail sous la question, dans ${primaire ? "l'exercice" : "l'énoncé"}. Tu peux le modifier ensuite.`, revoir], image: [["enregistrer"], ["outils", "aide"]] });
  return l;
}

let ouvert = null;
export const fermerTuto = () => ouvert?.();

// options : { cle, classe, matiere, outils, libre, demarche, monter(zone, id, etat) : bloc en lecture seule, rendu(latex), fini() }
export function montrerTuto(options) {
  fermerTuto();
  const etroit = matchMedia("(max-width: 899px)").matches, liste = slides({ ...options, etroit });
  const voile = el("div", `esp-tuto${options.classe === "Primaire" ? " esp-primaire" : ""}`), boite = el("section", "esp-tuto-boite contenu"), contenu = el("div", "esp-tuto-contenu"), points = el("div", "esp-tuto-points"), haut = el("div", "esp-tuto-haut"), pied = el("div", "esp-tuto-pied");
  boite.setAttribute("role", "dialog"); boite.setAttribute("aria-modal", "true"); boite.setAttribute("aria-label", "Présentation de l'éditeur");
  contenu.setAttribute("aria-live", "polite"); contenu.tabIndex = -1;
  const commande = (cls, texte, f) => { const b = el("button", cls, texte); b.type = "button"; b.addEventListener("click", f); return b; };
  const passer = commande("discret", "Passer la présentation", () => fermer()), avant = commande("esp-tuto-avant", "Précédent", () => aller(rang - 1)), apres = commande("", "Suivant", () => (rang === liste.length - 1 ? fermer() : aller(rang + 1)));
  let rang = 0, vocal = null, ecouter = null, suivre = false; // suivre : l'élève a lancé la voix, elle continue d'une slide à l'autre

  const faux = (id) => {
    const o = { formule: ["Formule", "√x"], clavier: ["", ICONES.clavier], gomme: ["Gomme", ICONES.gomme], annuler: ["", ICONES.annuler], retablir: ["", ICONES.retablir], haut: ["", ICONES.haut], bas: ["", ICONES.bas], copier: ["", ICONES.copier], fermer: ["", ICONES.fermer], aide: ["", "?"] }[id];
    const t = options.outils.find((x) => x.id === id);
    return bouton(o ? o[0] : t.libelle, () => {}, { icone: o ? o[1] : t.icone });
  };
  function image([genre, ...x]) {
    const d = el("div", `esp-tuto-${genre}`);
    if (genre === "svg") d.innerHTML = x[0];
    else if (genre === "outils") d.append(...x.map(faux));
    else if (genre === "bloc") options.monter(d, ...x);
    else if (genre === "enregistrer") d.textContent = "Enregistrer";
    else if (genre === "trace") { d.innerHTML = TRACE; d.append(el("span", "", "→"), options.rendu("x+2")); }
    else if (genre === "symboles") {
      const vus = options.outils.filter((o) => o.type === "palette" && o.menu === "symboles").flatMap((o) => o.groupes.flatMap((g) => g.touches).slice(0, 3)).slice(0, 9);
      d.append(...vus.map((t) => { const s = el("span", "esp-tuto-signe"); s.append(options.rendu(t.latex)); return s; }));
    }
    return d;
  }
  function aller(i) {
    if (i < 0 || i >= liste.length) return;
    rang = i;
    const s = liste[i], dessin = el("div", "esp-tuto-image");
    dessin.inert = true; dessin.setAttribute("aria-hidden", "true");
    dessin.append(...s.image.map(image));
    contenu.replaceChildren(dessin, el("h2", "", s.titre), ...s.texte.map((t) => el("p", "", t)));
    contenu.scrollTop = 0;
    [...points.children].forEach((p, k) => p.classList.toggle("ici", k === i));
    points.setAttribute("aria-label", `Page ${i + 1} sur ${liste.length}`);
    avant.disabled = !i;
    apres.textContent = i === liste.length - 1 ? "Commencer" : "Suivant";
    passer.hidden = i === liste.length - 1;
    vocal?.arreter();
    if (suivre && ecouter) vocal.lire(aLire(), ecouter);
  }
  const aLire = () => [...contenu.querySelectorAll("h2, p")];
  const surTouche = (ev) => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.key === "Escape") { ev.preventDefault(); fermer(); }
    else if (ev.target.closest?.("select")) return;
    else if (ev.key === "ArrowRight") aller(rang + 1);
    else if (ev.key === "ArrowLeft") aller(rang - 1);
  };
  const taire = () => { suivre = false; };
  // Le reste de la page ne répond plus, sauf la barre de lecture (vitesse, voix, pause)
  const caches = [...document.body.children].filter((x) => !x.inert && !x.matches(".lecteur, script, style"));
  function fermer(termine = true) {
    if (ouvert !== quitter) return;
    ouvert = null;
    vocal?.arreter();
    voile.remove();
    for (const x of caches) x.inert = false;
    window.removeEventListener("keydown", surTouche); document.removeEventListener("lecture-fermee", taire);
    if (termine) options.fini?.();
  }
  const quitter = () => fermer(false);
  ouvert = quitter;

  points.setAttribute("role", "img");
  points.append(...liste.map(() => el("span")));
  haut.append(passer); pied.append(avant, points, apres);
  boite.append(haut, contenu, pied); voile.append(boite); document.body.append(voile);
  for (const x of caches) x.inert = true;
  window.addEventListener("keydown", surTouche); document.addEventListener("lecture-fermee", taire);
  aller(0);
  contenu.focus({ preventScroll: true });
  import("../../vocal/lecture.js").then((m) => {
    if (!m.DISPO || !m.creerBouton || ouvert !== quitter) return;
    vocal = m; m.arreter();
    ecouter = m.creerBouton("Écouter la présentation", aLire);
    ecouter.append(el("span", "", "Écouter"));
    ecouter.addEventListener("click", () => { suivre = ecouter.classList.contains("en-lecture"); });
    haut.prepend(ecouter);
  }).catch((err) => console.error(err));
}
