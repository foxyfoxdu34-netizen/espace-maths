// Présentation rapide de l'éditeur, en slides, à la première question ouverte d'une session (espace.js décide quand).
// Le contenu suit la matière, la classe et les outils de la barre. Il montre comment se servir des outils, jamais lequel
// choisir : les exemples sont fixes, sans lien avec l'exercice ouvert.
import { el, bouton, ICONES } from "./champs.js";

const CLASSES = ["Primaire", "6e", "5e", "4e", "3e", "2nde", "1re", "Tle"];
const SCHEMA = '<svg viewBox="0 0 320 170" width="320"><rect x="1" y="1" width="318" height="168" rx="10" fill="#fff" stroke="#cfc8b8"/><path d="M160 1v168" stroke="#cfc8b8"/><g stroke="#8c8f9a" stroke-width="5" stroke-linecap="round"><path d="M20 26h70M20 48h118M20 66h100"/><path d="M20 112h110"/></g><rect x="14" y="80" width="132" height="18" rx="5" fill="#e6ecfa"/><path d="M22 89h76" stroke="#27489b" stroke-width="5" stroke-linecap="round"/><g fill="#e6ecfa" stroke="#27489b"><rect x="174" y="16" width="26" height="16" rx="4"/><rect x="206" y="16" width="26" height="16" rx="4"/><rect x="238" y="16" width="26" height="16" rx="4"/></g><path d="M176 60h110M176 80h84M176 100h100" stroke="#1e2333" stroke-width="4" stroke-linecap="round"/></svg>';
const TRACE = '<svg viewBox="0 0 150 70" width="170" fill="none" stroke="#1e2333" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 26c8-6 13 2 14 12s6 16 14 9M35 25c-7 0-12 10-16 17s-7 10-12 8M52 38c8-1 15-1 23 0M63 27c1 8 1 14 0 23M94 24c5-10 19-9 17 2-1 9-13 17-19 24 8-2 15-1 23 0"/></svg>';

const depuis = (classe) => (x) => CLASSES.indexOf(classe) >= CLASSES.indexOf(x);
const T = String.raw;
// Ligne d'écriture chimique : ["C", 0], ["2", -1]… (outils-pc/ligne.js)
const ch = (...v) => v.map((x) => (Array.isArray(x) ? x : [x, 0]));
const op = (signe, lignes, plus) => ({ op: signe, n: 3, lignes: lignes.map(([k, c, s]) => ({ k, c: [...c].map((x) => (x === " " ? "" : x)), ...(s && { s, t: true }) })), ...plus });

// Une slide par outil : { titre (sinon le nom de l'outil), texte, bloc : [id, etat] (sinon les blocs du modèle) }.
// Un outil absent d'une classe n'a pas de slide : c'est classes.js qui décide.
const FICHES = {
  texte: ({ pc, primaire }) => (primaire
    ? { texte: ["Le bouton Texte sert à écrire une phrase."], bloc: ["texte", { contenu: ["Il reste 12 billes."] }] }
    : { texte: ["Pour écrire une phrase, avec des formules à l'intérieur si tu veux."], bloc: ["texte", { contenu: pc ? ["La vitesse est ", { m: T`v=12\,\mathrm{m/s}` }, "."] : ["L'aire est ", { m: T`A=12\,\mathrm{cm^2}` }, "."] }] }),
  titre: () => ({ texte: ["Pour nommer une partie de ta réponse quand elle est longue."], bloc: ["titre", { t: "Première partie" }] }),
  programme: () => ({ texte: ["Pour écrire des lignes de code. La touche Entrée garde le retrait de la ligne."], bloc: ["programme", { code: "for i in range(3):\n    print(i)" }] }),
  ecriture: () => ({ texte: ["Écris une formule au stylet, au doigt ou à la souris : le site la lit et l'affiche.", "Il se trompe parfois. Vérifie la formule, corrige-la si besoin, puis appuie sur Insérer."], image: ["trace"] }),
  calcul: () => ({ texte: ["Chaque étape a sa ligne, et la touche Entrée crée la suivante.", "Tu choisis le signe au début de la ligne, et tu peux ajouter un commentaire au bout."], bloc: ["calcul", { lignes: ["A=3\\times 4+5", "A=12+5", "A=17"].map((m) => ({ lien: "", m, note: [] })) }] }),
  systeme: () => ({ texte: ["Les équations restent alignées derrière une accolade.", "Le bouton Étape suivante recopie le système en dessous, pour que tu le transformes."], bloc: ["systeme", { etapes: [{ lien: "", lignes: [{ m: "x+y=5", note: [] }, { m: "x-y=1", note: [] }] }] }] }),
  "op-addition": () => ({ texte: ["Écris un chiffre par case. Les petites cases roses servent aux retenues.", "Pour une retenue, clique sur un chiffre, puis sur le bouton Retenue."], bloc: ["operation", op("+", [["r", " 1 "], ["o", " 47"], ["o", " 38", "+"], ["s", " 85"]])] }),
  "op-soustraction": () => ({ texte: ["Il y a deux lignes de petites cases pour les retenues.", "Le bouton Barrer raye un chiffre."], bloc: ["operation", op("-", [["o", " 58"], ["o", " 23", "−"], ["s", " 35"]])] }),
  "op-multiplication": () => ({ texte: ["Le bouton Ligne ajoute une ligne de calcul avant le résultat."], bloc: ["operation", op("x", [["o", " 32"], ["o", "  3", "×"], ["s", " 96"]])] }),
  "op-division": () => ({ texte: ["Le nombre à partager se place à gauche, le diviseur à droite, et le quotient en dessous.", "Le bouton Trait trace un trait sous une ligne."], bloc: ["operation", { op: ":", n: 3, lignes: [{ k: "o", c: ["1", "7", ""] }, { k: "d", c: ["", "2", ""] }], q: { n: 2, lignes: [{ k: "o", c: ["5", ""], t: true }, { k: "o", c: ["3", ""] }] } }] }),
  "m-deduction": () => ({ texte: ["Des débuts de phrase à compléter : ce que l'on sait, la propriété utilisée, la conclusion.", "Tous les plans de ce menu sont à trous. C'est toi qui choisis lequel prendre."] }),
  "m-recurrence": () => ({ texte: ["Un plan en quatre parties à compléter : propriété, initialisation, hérédité, conclusion."] }),
  "m-absurde": () => ({ texte: ["Quatre débuts de phrase, de l'hypothèse de départ jusqu'à la conclusion."] }),
  "m-cas": () => ({ texte: ["Une partie par cas, puis une conclusion. Tu écris toi-même la condition de chaque cas."] }),
  "m-contraposee": () => ({ texte: ["Une phrase pour énoncer la contraposée, puis la démonstration à écrire."] }),
  "m-equivalence": () => ({ texte: ["Deux parties, le sens direct et la réciproque, puis une conclusion."] }),
  "m-contre-exemple": () => ({ texte: ["Une phrase à compléter avec ton contre-exemple."] }),
  variations: ({ des }) => ({ texte: ["Clique dans une case pour changer un signe ou une flèche. Tu peux ajouter des valeurs et des lignes.", "Il peut servir pour les signes, pour les variations, ou pour les deux."],
    bloc: ["variations", { n: 3, x: { nom: "x", v: ["-2", "1", "4"] }, lignes: [...(des("1re") ? [{ type: "signe", nom: "f'(x)", z: ["", "0", ""], s: ["-", "+"] }] : []), { type: "variation", nom: "f(x)", g: ["5", "-4", "5"], d: ["", "", ""], b: [false, false, false], f: ["d", "m"] }] }] }),
  tableau: ({ pc, primaire }) => ({ texte: [primaire ? "Des cases à remplir. Tu peux ajouter des lignes et des colonnes." : "Un tableau à remplir : valeurs, effectifs, mesures. Tu ajoutes les lignes et les colonnes qu'il te faut."],
    bloc: ["tableau", { cases: pc ? [["t", "0", "1", "2"], ["d", "0", "5", "10"]] : [["1", "2", "3", "4"], ["5", "10", "15", "20"]] }] }),
  arbre: () => ({ texte: ["Des cases sur les branches et au bout des branches.", "Le bouton plus ajoute des branches là où tu en as besoin."], bloc: ["arbre", { racine: { enfants: [{ p: "0{,}3", n: "A", enfants: [] }, { p: "0{,}7", n: "B", enfants: [] }] } }] }),
  dessin: ({ primaire }) => ({ texte: [primaire ? "Une feuille pour dessiner, avec des crayons de couleur." : "Une feuille pour tracer à main levée, ou avec des segments, des flèches, des cercles et des points nommés.", ...(primaire ? [] : ["Le fond peut être blanc, quadrillé, ou montrer la figure de l'énoncé."])],
    bloc: ["dessin", { fond: "quadrille", h: 210, objets: [{ t: "seg", c: "#27489b", a: [150, 180], b: [450, 180] }, { t: "seg", c: "#27489b", a: [450, 180], b: [240, 30] }, { t: "seg", c: "#27489b", a: [240, 30], b: [150, 180] }] }] }),
  "pc-molecule": () => ({ texte: ["Place les atomes et trace les liaisons, en formule développée, semi-développée ou topologique.", "Tu peux entourer un groupe d'atomes et lui donner un nom."], bloc: ["pc-molecule", { forme: "semi", atomes: [{ id: 1, x: 60, y: 60, t: "CH3" }, { id: 2, x: 126, y: 60, t: "CH2" }, { id: 3, x: 192, y: 60, t: "OH" }], liaisons: [{ id: 1, a: 1, b: 2, o: 1 }, { id: 2, a: 2, b: 3, o: 1 }], fleches: [], entourages: [], textes: [] }] }),
  "pc-equation": () => ({ texte: ["Au clavier, un chiffre tapé après une lettre devient un indice.", "Des touches donnent la flèche, les charges et les autres notations."], bloc: ["pc-equation", { lignes: [{ nom: "", v: ch("C + O", ["2", -1], " → CO", ["2", -1]) }] }] }),
  "pc-avancement": () => ({ texte: ["Un tableau vide. Tu choisis le nombre d'espèces et d'états, puis tu remplis toutes les cases."],
    bloc: ["pc-avancement", { especes: [ch("A"), ch("B"), ch("C")], signes: ["+", "→"], colonne: ch("Avancement"), lignes: ["État initial", "État final"].map((n) => ({ nom: ch(n), x: [], c: [[], [], []] })) }] }),
  "pc-axe": () => ({ texte: ["Un axe que tu partages en zones, en plaçant les valeurs et les noms toi-même."], bloc: ["pc-axe", { nom: ch("grandeur"), bornes: [ch("5")], zones: [ch("zone 1"), ch("zone 2")] }] }),
  "pc-schema": ({ des }) => ({ texte: ["Une feuille à schémas, avec les symboles déjà prêts. Tu les places et tu les nommes.", des("5e") ? "Les symboles sont rangés par thème : électricité, mécanique, optique, chimie, énergie." : "Tu peux aussi tracer des flèches et écrire des légendes."],
    bloc: ["pc-schema", { fond: null, objets: des("5e") ? [["pile", 60, 40, 260, 40], ["lampe", 60, 130, 260, 130], ["segment", 60, 40, 60, 130], ["segment", 260, 40, 260, 130]].map(([type, x1, y1, x2, y2], i) => ({ id: i + 1, type, x1, y1, x2, y2, c: 0, n: [] }))
      : [{ id: 1, type: "liquide", x1: 80, y1: 30, x2: 170, y2: 130, c: 0, n: [] }] }] }),
  "pc-m-protocole": () => ({ texte: ["Trois parties à compléter : matériel, étapes, sécurité."] }),
  "pc-m-mecanique": () => ({ texte: ["Des débuts de ligne à compléter : système, référentiel, repère, forces, loi utilisée."] }),
  "pc-m-vecteurs": () => ({ texte: ["Des lignes toutes prêtes pour écrire un vecteur et ses coordonnées."] }),
  "pc-m-equadiff": () => ({ texte: ["Trois parties à compléter : établissement de l'équation, solution, condition initiale."] }),
  "pc-m-calcul": () => ({ texte: ["Des débuts de ligne à compléter : données, relation, application numérique, résultat."] }),
  "pc-m-graphique": () => ({ texte: ["Deux lignes à compléter : ta méthode et la valeur lue."] }),
};
const CHAPITRES = [["operations", "Opérations"], ["ecrire", "Écrire"], ["calculs", "Calculs"], ["raisonnement", "Raisonnement"], ["tableaux", "Tableaux"], ["figures", "Figures"], ["chimie", "Chimie"], ["physique", "Physique"], ["symboles", "Symboles"]];
// Au primaire les outils n'ont plus de menu : on retrouve leur chapitre ici
const PRIMAIRE = { texte: "ecrire", tableau: "tableaux", dessin: "figures" };

// c : { classe, matiere, outils (de la classe), libre (brouillon), demarche (la question a une case résultat), etroit }
// Renvoie [{ chapitre, ou (où trouver l'outil), titre, texte, image }]. Toutes les slides en Terminale ; ailleurs, les outils absents tombent.
function slides({ classe, matiere, outils, libre, demarche, etroit }) {
  const pc = matiere === "pc", primaire = classe === "Primaire", c = { pc, primaire, des: depuis(classe) };
  const l = [];
  const slide = (chapitre, titre, texte, image, ou) => l.push({ chapitre, titre, texte, image, ou });

  if (libre) slide("Pour commencer", "Ton brouillon", ["Cette page blanche sert à chercher. Elle ne compte pas dans ta note et s'efface à la série suivante."], [["svg", SCHEMA]]);
  else slide("Pour commencer", "Ton espace de travail", [
    etroit ? "Clique sur une question : sa page s'ouvre pour y écrire. Le bouton Sujet te ramène à l'énoncé."
      : primaire ? "À gauche, tu lis l'exercice. À droite, tu cherches." : "À gauche, tu lis l'énoncé. À droite, tu écris, une page par question.",
    ...(demarche ? ["À la fin, tape ton résultat sous la question."] : [])], [["svg", SCHEMA]]);

  for (const [menu, nom] of CHAPITRES) {
    const siens = outils.filter((o) => (o.id === "ecriture" ? "ecrire" : o.menu ?? (o.id.startsWith("op-") ? "operations" : PRIMAIRE[o.id])) === menu), palettes = siens.filter((o) => o.type === "palette");
    let simples = siens.filter((o) => o.type !== "palette");
    const ou = (o) => (o.barre ? "Dans la barre d'outils" : `Menu ${nom}`);
    // En physique-chimie, les plans de raisonnement tiennent sur une seule slide
    if (pc && menu === "raisonnement" && simples.length) { slide(nom, "Les plans de raisonnement", ["Chaque bouton pose un plan à trous, que tu complètes. C'est toi qui choisis lequel prendre."], [["outils", ...simples.map((o) => o.id)]], `Menu ${nom}`); simples = []; }
    for (const o of simples) {
      const f = FICHES[o.id]?.(c) ?? { texte: [o.aide ?? o.libelle] };
      slide(nom, f.titre ?? o.libelle, f.texte, [["outils", o.id], ...(f.image ? [f.image] : f.bloc ? [["blocs", { id: f.bloc[0], etat: f.bloc[1] }]] : o.blocs ? [["blocs", ...o.blocs]] : [])], ou(o));
      if (o.id === "texte" && !primaire) slide(nom, "Formule et clavier", ["Le bouton Formule place une formule à l'endroit du curseur.", "Le bouton clavier affiche les touches mathématiques à l'écran."], [["outils", "formule", "clavier"], ["formule", pc ? T`\dfrac{d}{t}` : T`\dfrac{3}{4}+2`]], "Dans la barre d'outils");
    }
    if (palettes.length) slide(nom, menu === "symboles" ? "Les symboles" : menu === "chimie" ? "Les notations de chimie" : "Les unités et les notations",
      [palettes.length > 1 ? "Les signes sont rangés par thème. Un clic place le signe à l'endroit du curseur." : "Un clic place le signe à l'endroit du curseur."], [["signes", ...palettes]], `Menu ${nom}`);
  }

  slide("Pour finir", "Corriger", ["La gomme efface ce que tu touches. Les flèches annulent ou rétablissent ton dernier geste.", ...(primaire ? [] : ["Quand tu touches un bloc, de petits boutons servent à le monter, le descendre, le copier ou le supprimer."])], [["outils", "gomme", "annuler", "retablir"], ...(primaire ? [] : [["outils", "haut", "bas", "copier", "fermer"]])]);
  const revoir = "Pour revoir cette présentation, appuie sur le point d'interrogation, dans la barre d'outils.";
  if (libre) slide("Pour finir", "À toi !", ["Quand tu as fini de chercher, reviens aux questions pour taper tes réponses.", revoir], [["outils", "aide"]]);
  else slide("Pour finir", "Enregistrer", [`Le bouton Enregistrer pose ton travail sous la question, dans ${primaire ? "l'exercice" : "l'énoncé"}. Tu peux le modifier ensuite.`, revoir], [["enregistrer"], ["outils", "aide"]]);
  return l;
}

let ouvert = null;
export const fermerTuto = () => ouvert?.();

// options : { cle, classe, matiere, outils, libre, demarche, monter(zone, id, etat) : bloc en lecture seule, rendu(latex), fini() }
export function montrerTuto(options) {
  fermerTuto();
  const etroit = matchMedia("(max-width: 899px)").matches, liste = slides({ ...options, etroit });
  const voile = el("div", `esp-tuto${options.classe === "Primaire" ? " esp-primaire" : ""}`), boite = el("section", "esp-tuto-boite contenu"), contenu = el("div", "esp-tuto-contenu"), points = el("span", "esp-tuto-points"), sommaire = el("select", "esp-tuto-sommaire"), haut = el("div", "esp-tuto-haut"), pied = el("div", "esp-tuto-pied");
  boite.setAttribute("role", "dialog"); boite.setAttribute("aria-modal", "true"); boite.setAttribute("aria-label", "Présentation de l'éditeur");
  contenu.setAttribute("aria-live", "polite"); contenu.tabIndex = -1;
  const commande = (cls, texte, f) => { const b = el("button", cls, texte); b.type = "button"; b.addEventListener("click", f); return b; };
  const passer = commande("discret", "Passer", () => fermer()), avant = commande("esp-tuto-avant", "Précédent", () => aller(rang - 1)), apres = commande("", "Suivant", () => (rang === liste.length - 1 ? fermer() : aller(rang + 1)));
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
    else if (genre === "blocs") { d.classList.toggle("long", x.length > 6); d.classList.toggle("large", x[0].id === "dessin"); for (const b of x) { const z = el("div"); d.append(z); options.monter(z, b.id, b.etat); } }
    else if (genre === "formule") d.append(options.rendu(x[0]));
    else if (genre === "enregistrer") d.textContent = "Enregistrer";
    else if (genre === "trace") { d.innerHTML = TRACE; d.append(el("span", "", "→"), options.rendu("x+2")); }
    else if (genre === "signes") for (const o of x) {
      const rang = el("div", "esp-tuto-rang"), touches = o.groupes.flatMap((g) => g.touches).filter((t) => !/matrix|cases|binom/.test(t.latex)), n = x.length > 4 ? 4 : x.length > 1 ? 6 : 14, pas = Math.max(1, touches.length / n);
      if (x.length > 1) rang.append(el("b", "", o.libelle));
      for (let k = 0; k < Math.min(n, touches.length); k++) { const s = el("span", "esp-tuto-signe"); s.append(options.rendu(touches[Math.floor(k * pas)].latex)); rang.append(s); }
      d.append(rang);
    }
    return d;
  }
  function aller(i) {
    if (i < 0 || i >= liste.length) return;
    rang = i;
    const s = liste[i], dessin = el("div", "esp-tuto-image");
    dessin.inert = true; dessin.setAttribute("aria-hidden", "true");
    dessin.append(...s.image.map(image));
    contenu.replaceChildren(dessin, ...(s.ou ? [el("p", "esp-tuto-ou", s.ou)] : []), el("h2", "", s.titre), ...s.texte.map((t) => el("p", "", t)));
    contenu.scrollTop = 0;
    points.textContent = `${i + 1} / ${liste.length}`;
    sommaire.value = i;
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

  sommaire.setAttribute("aria-label", "Aller à un outil");
  for (const c of [...new Set(liste.map((s) => s.chapitre))]) {
    const g = el("optgroup"); g.label = c;
    g.append(...liste.flatMap((s, i) => (s.chapitre === c ? [new Option(s.titre, i)] : [])));
    sommaire.append(g);
  }
  sommaire.addEventListener("change", () => aller(Number(sommaire.value)));
  haut.append(sommaire, passer); pied.append(avant, points, apres);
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
