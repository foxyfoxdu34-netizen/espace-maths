// Exercices interactifs : saisie avec un clavier mathématique (MathLive),
// vérification automatique des réponses, correction et bilan des notions à revoir.

const MATHLIVE = "https://cdn.jsdelivr.net/npm/mathlive@0.111.4/mathlive.min.mjs";

// ---------- Lecture et calcul d'une expression ----------
// La saisie arrive au format « ascii-math » de MathLive : (3)/(4), 3 * 2^n, sqrt(x), e^(2x), ln (x), +oo…

const FONCTIONS = { sqrt: Math.sqrt, ln: Math.log, log: Math.log10, exp: Math.exp, cos: Math.cos, sin: Math.sin, tan: Math.tan, abs: Math.abs };
const CONSTANTES = { pi: Math.PI, e: Math.E, oo: Infinity };
const NOMS = [...Object.keys(FONCTIONS), "pi", "oo"].sort((a, b) => b.length - a.length);

function jetons(s) {
  const t = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.,]/.test(c)) {
      const m = /^(\d+(?:[.,]\d+)?|[.,]\d+)/.exec(s.slice(i));
      if (!m) throw new Error(`virgule mal placée`);
      t.push({ type: "nb", v: parseFloat(m[0].replace(",", ".")) });
      i += m[0].length;
      continue;
    }
    if (/[a-zA-Z]/.test(c)) {
      let j = i;
      while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
      const mot = s.slice(i, j);
      let k = 0;
      while (k < mot.length) {
        const nom = NOMS.find((n) => mot.startsWith(n, k));
        if (nom) { t.push({ type: nom in FONCTIONS ? "fn" : "cst", v: nom }); k += nom.length; }
        else { t.push(mot[k] === "e" ? { type: "cst", v: "e" } : { type: "var", v: mot[k] }); k++; }
      }
      i = j;
      continue;
    }
    const op = { "+": "+", "-": "-", "−": "-", "*": "*", "×": "*", "·": "*", "/": "/", "÷": "/", "^": "^", "(": "(", ")": ")" }[c];
    if (op) { t.push({ type: "op", v: op }); i++; continue; }
    if (c === "_") throw new Error("écris seulement l'expression, sans indice");
    throw new Error(`symbole non reconnu : « ${c} »`);
  }
  return t;
}

// Calcul sur les réels (par défaut) ou sur les complexes [re, im] (réponses avec i).
const REELS = {
  nombre: (v) => v, constante: (c) => CONSTANTES[c], lettre: (l, e) => e[l],
  plus: (a, b) => a + b, moins: (a, b) => a - b, fois: (a, b) => a * b, divise: (a, b) => a / b, oppose: (a) => -a,
  puissance: (a, b) => Math.pow(a, b), fonction: (f, a) => FONCTIONS[f](a),
};
const cMul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cDiv = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
const cExp = (a) => [Math.exp(a[0]) * Math.cos(a[1]), Math.exp(a[0]) * Math.sin(a[1])];
const cLn = (a) => [Math.log(Math.hypot(a[0], a[1])), Math.atan2(a[1], a[0])];
const FONCTIONS_C = {
  exp: cExp, ln: cLn,
  sqrt: (a) => { const r = Math.hypot(a[0], a[1]); return [Math.sqrt((r + a[0]) / 2), Math.sign(a[1] || 1) * Math.sqrt((r - a[0]) / 2)]; },
  cos: (a) => [Math.cos(a[0]) * Math.cosh(a[1]), -Math.sin(a[0]) * Math.sinh(a[1])],
  sin: (a) => [Math.sin(a[0]) * Math.cosh(a[1]), Math.cos(a[0]) * Math.sinh(a[1])],
  tan: (a) => cDiv(FONCTIONS_C.sin(a), FONCTIONS_C.cos(a)),
  abs: (a) => [Math.hypot(a[0], a[1]), 0],
};
const COMPLEXES = {
  nombre: (v) => [v, 0], constante: (c) => [CONSTANTES[c], 0],
  lettre: (l) => { if (l === "i") return [0, 1]; throw new Error(`la lettre ${l} n'est pas attendue dans cette réponse`); },
  plus: (a, b) => [a[0] + b[0], a[1] + b[1]], moins: (a, b) => [a[0] - b[0], a[1] - b[1]], fois: cMul, divise: cDiv, oppose: (a) => [-a[0], -a[1]],
  puissance: (a, b) => {
    if (b[1] === 0 && Number.isInteger(b[0]) && Math.abs(b[0]) <= 64) {
      let r = [1, 0];
      for (let k = 0; k < Math.abs(b[0]); k++) r = cMul(r, a);
      return b[0] < 0 ? cDiv([1, 0], r) : r;
    }
    if (a[0] === Math.E && a[1] === 0) return cExp(b);
    return cExp(cMul(b, cLn(a)));
  },
  fonction: (f, a) => FONCTIONS_C[f](a),
};

// Transforme le texte en fonction calculable ; renvoie aussi les lettres utilisées.
export function compiler(texte, A = REELS) {
  const t = jetons(texte);
  const lettres = new Set(t.filter((k) => k.type === "var").map((k) => k.v));
  let p = 0;
  const est = (v) => t[p] && t[p].type === "op" && t[p].v === v;
  const debutFacteur = () => t[p] && (t[p].type !== "op" || t[p].v === "(");

  function expr() {
    let g = terme();
    while (est("+") || est("-")) {
      const o = t[p++].v, a = g, d = terme();
      g = o === "+" ? (e) => A.plus(a(e), d(e)) : (e) => A.moins(a(e), d(e));
    }
    return g;
  }
  function terme() {
    let g = unaire();
    for (;;) {
      if (est("*") || est("/")) {
        const o = t[p++].v, a = g, d = unaire();
        g = o === "*" ? (e) => A.fois(a(e), d(e)) : (e) => A.divise(a(e), d(e));
      } else if (debutFacteur()) {
        const a = g, d = puissance();
        g = (e) => A.fois(a(e), d(e));
      } else break;
    }
    return g;
  }
  function unaire() {
    if (est("-")) { p++; const a = unaire(); return (e) => A.oppose(a(e)); }
    if (est("+")) { p++; return unaire(); }
    return puissance();
  }
  function puissance() {
    const b = primaire();
    if (est("^")) { p++; const x = unaire(); return (e) => A.puissance(b(e), x(e)); }
    return b;
  }
  function parenthese() {
    const a = expr();
    if (!est(")")) throw new Error("une parenthèse n'est pas fermée");
    p++;
    return a;
  }
  function primaire() {
    const k = t[p++];
    if (!k) throw new Error("la réponse est incomplète");
    if (k.type === "nb") { const v = A.nombre(k.v); return () => v; }
    if (k.type === "cst") { const v = A.constante(k.v); return () => v; }
    if (k.type === "var") { if (A === COMPLEXES) { const v = A.lettre(k.v); return () => v; } return (e) => A.lettre(k.v, e); }
    if (k.type === "fn") {
      const a = est("(") ? (p++, parenthese()) : puissance();
      return (e) => A.fonction(k.v, a(e));
    }
    if (k.type === "op" && k.v === "(") return parenthese();
    throw new Error("la réponse est mal écrite");
  }

  const f = expr();
  if (p < t.length) throw new Error("la réponse est mal écrite");
  return { f, lettres };
}

// Réponse complexe : on compare les deux nombres complexes.
function comparerComplexe(texte, attendu, tol) {
  let u;
  try { u = compiler(texte, COMPLEXES).f({}); } catch (err) { return { ok: false, erreur: err.message }; }
  const a = compiler(attendu, COMPLEXES).f({});
  if (!u.every(Number.isFinite)) return { ok: false };
  return { ok: Math.hypot(u[0] - a[0], u[1] - a[1]) <= tol * Math.max(1, Math.hypot(a[0], a[1])) };
}

const VALEURS = { n: [1, 2, 3, 4, 7, 12], k: [1, 2, 3, 5, 8, 11], x: [0.37, 1.21, 2.6, -0.8, 3.3, -1.7], t: [0.25, 1.1, 2.3, 0.6, 3.7, 1.9] };

// Compare la saisie à la réponse attendue en les calculant pour plusieurs valeurs des lettres.
// aConstantePres : une primitive est juste si elle ne diffère de l'attendue que d'une constante.
// phys (physique-chimie) : { unite } → l'unité éventuellement tapée après le nombre est ignorée ;
// { cs } → le nombre doit être écrit avec exactement cs chiffres significatifs.
export function comparer(saisie, attendu, lettres = [], tol = 1e-9, aConstantePres = false, complexe = false, phys = {}) {
  let texte = saisie.split("=").pop().trim();
  if (phys.unite && !lettres.length) texte = sansUnite(texte);
  if (!texte) return { ok: false, vide: true };
  if (phys.cs) {
    const r = comparer(texte, attendu, lettres, tol);
    if (!r.ok) return r;
    const n = chiffresSignificatifs(texte);
    if (n === null) return { ok: false, erreur: "écris le résultat sous forme d'un nombre décimal, éventuellement × 10^n" };
    if (n !== phys.cs) return { ok: false, cs: phys.cs, csLu: n };
    return r;
  }
  if (complexe) return comparerComplexe(texte, attendu, tol);
  let u;
  try { u = compiler(texte); } catch (err) { return { ok: false, erreur: err.message }; }
  for (const l of u.lettres)
    if (!lettres.includes(l)) return { ok: false, erreur: `la lettre ${l} n'est pas attendue dans cette réponse` };
  const a = compiler(attendu);
  let decalage = null;
  for (let i = 0; i < 6; i++) {
    const env = {};
    for (const l of lettres) env[l] = (VALEURS[l] || VALEURS.x)[i];
    let va = a.f(env), vu = u.f(env);
    if (aConstantePres && Number.isFinite(va) && Number.isFinite(vu)) {
      if (decalage === null) decalage = vu - va;
      vu -= decalage;
    }
    if (Number.isNaN(va)) continue;
    if (!Number.isFinite(va)) { if (vu !== va) return { ok: false }; continue; }
    if (!Number.isFinite(vu) || Math.abs(vu - va) > tol * Math.max(1, Math.abs(va))) return { ok: false };
  }
  return { ok: true };
}

// Enlève l'unité tapée après un nombre : « 3,2 * 10^(-5) m o l » → « 3,2 * 10^(-5) ».
function sansUnite(texte) {
  const t = texte.replace(/"/g, " ");
  const m = /^[\s\d.,+\-*/^()]*(?:(?:log|ln|sqrt|pi)[\s\d.,+\-*/^()]*)*/.exec(t);
  return m[0].replace(/[\s*·/^(+\-]+$/, "").trim() || t.trim();
}
// Nombre de chiffres significatifs d'une écriture « a » ou « a * 10^(b) » ; null si ce n'est pas un nombre.
export function chiffresSignificatifs(texte) {
  const m = /^[-+]?\s*(\d+(?:[.,]\d+)?|[.,]\d+)\s*(?:\*\s*10\s*\^\s*(?:\(\s*[-+]?\s*\d+\s*\)|[-+]?\d+))?$/.exec(texte.replace(/\s+/g, " ").trim());
  if (!m) return null;
  const chiffres = m[1].replace(/[.,]/g, "").replace(/^0+/, "");
  return chiffres.length || 1;
}

// forme "nombre" : un seul nombre ; forme "fraction" : un nombre ou une fraction (l'unité est ignorée).
export function ecritSimplement(texte, forme) {
  const t = texte.split("=").pop().replace(/[a-zA-Z€"²\s]/g, "");
  return (forme === "fraction" ? /^\(?[\d.,]+\)?(\/\(?[\d.,]+\)?)?$/ : /^\(?[\d.,]+\)?$/).test(t);
}

// ---------- Clavier mathématique ----------
let mathlive = null;
export function chargerMathLive() {
  if (!mathlive) {
    mathlive = import(MATHLIVE).then(() => customElements.whenDefined("math-field")).then(() => {
      const MF = customElements.get("math-field");
      MF.soundsDirectory = null;
      MF.keypressSound = null;
      MF.plonkSound = null;
      const k = window.mathVirtualKeyboard;
      k.layouts = clavier([]);
      // Le clavier ne doit pas cacher la fin de la page.
      k.addEventListener("geometrychange", () => {
        document.body.style.paddingBottom = k.visible ? k.boundingRect.height + "px" : "";
      });
    });
  }
  return mathlive;
}

// Clavier de base, plus une ligne de touches propres à la notion (cos, sin, t…) si la banque en donne.
const LIGNES_BASE = [
  ["[7]", "[8]", "[9]", "[/]", { latex: "\\frac{\\square}{\\square}", insert: "\\frac{#@}{#?}", tooltip: "fraction" }, { latex: "n" }, { latex: "x" }, "[(]", "[)]"],
  ["[4]", "[5]", "[6]", "[*]", { latex: "\\square^{\\square}", insert: "#@^{#?}", tooltip: "puissance" }, { latex: "\\square^2", insert: "#@^2", tooltip: "carré" }, { latex: "\\sqrt{\\square}", insert: "\\sqrt{#0}", tooltip: "racine carrée" }, { label: "ln", insert: "\\ln\\left(#0\\right)", tooltip: "logarithme népérien" }, { latex: "e^{\\square}", insert: "e^{#0}", tooltip: "exponentielle" }],
  ["[1]", "[2]", "[3]", "[-]", { latex: "\\pi" }, { latex: "\\infty" }, { latex: "+\\infty" }, { latex: "-\\infty" }, "[left]"],
  ["[0]", { label: ",", insert: "{,}", tooltip: "virgule" }, "[+]", { label: "effacer", command: ["deleteAll"], class: "action small" }, "[backspace]", "[right]", { label: "fermer", command: ["hideVirtualKeyboard"], class: "action small", width: 1.5 }],
];
// Clavier du primaire (banque.simple) : chiffres, virgule et fraction seulement.
const LIGNES_SIMPLES = [
  ["[7]", "[8]", "[9]", LIGNES_BASE[0][4], "[backspace]"],
  ["[4]", "[5]", "[6]", LIGNES_BASE[3][1], { label: "effacer", command: ["deleteAll"], class: "action small" }],
  ["[1]", "[2]", "[3]", "[0]", "[left]", "[right]", { label: "fermer", command: ["hideVirtualKeyboard"], class: "action small" }],
];
export function clavier(touches, simple = false) {
  if (simple) return [{ label: "Nombres", displayEditToolbar: false, rows: LIGNES_SIMPLES }];
  return [{ label: "Maths", displayEditToolbar: false, rows: touches.length ? [touches, ...LIGNES_BASE] : LIGNES_BASE }];
}

const ETROIT = globalThis.matchMedia?.("(max-width: 899px)") ?? { matches: false };
function creerChamp() {
  const mf = document.createElement("math-field");
  mf.className = "ent-champ";
  // Propriétés posées en attributs : le champ n'est pas encore dans la page.
  mf.setAttribute("math-virtual-keyboard-policy", "manual");
  mf.setAttribute("smart-fence", "");
  mf.addEventListener("focusin", () => {
    window.mathVirtualKeyboard.show();
    setTimeout(() => mf.scrollIntoView({ block: "center", behavior: "smooth" }), 250);
  });
  return mf;
}

// ---------- Suivi (sur cet appareil) ----------
function lireSuivi(cle) {
  try { return JSON.parse(localStorage.getItem(cle) || "{}"); } catch { return {}; }
}
function ajouterSuivi(cle, resultats) {
  const s = lireSuivi(cle);
  for (const [c, { ok, total }] of Object.entries(resultats)) {
    s[c] = s[c] || { ok: 0, total: 0 };
    s[c].ok += ok; s[c].total += total;
  }
  try { localStorage.setItem(cle, JSON.stringify(s)); } catch {}
  return s;
}

// ---------- Interface ----------
const el = (tag, cls, texte) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (texte !== undefined) e.textContent = texte;
  return e;
};

// options : { mode: "Exercices" | "Automatismes" | "Approfondissement", chemin, rendre, revoir(partie, titre), cleSuivi,
//             niveaux facultatif : niveaux du primaire débloqués pour l'élève,
//             peutRevoir(partie, titre) facultatif : ce passage est-il visible pour l'élève ?
//             lienNotion(nom) facultatif : adresse d'une notion citée par une compétence (approfondissement),
//             suitNotion(nom) facultatif : l'élève suit-il cette notion ?
//             enregistrer(resultat) facultatif : envoie le bilan en ligne (compte élève),
//             brouillon facultatif (automatismes) : { cle : programme, cleBrouillon }, éditeur ouvert à la demande à côté des questions,
//             atelier facultatif : { cle : programme, page, id, adresse (accueil), adresseDe(id), cleStock, cleCopie(id), max, envoi(id, ex) facultatif }, un problème à la fois sur écran
//             partagé (énoncé et éditeur). Sans id connu : page d'accueil, avec les problèmes commencés sur cet appareil }
export async function monterEntrainement(boite, options) {
  const { mode, rendre, revoir, cleSuivi, enregistrer } = options;
  boite.className = "entrainement";
  boite.append(el("p", "ent-attente", "Chargement des exercices…"));
  const [banque] = await Promise.all([import(options.chemin).then((m) => m.default), chargerMathLive()]);
  window.mathVirtualKeyboard.layouts = clavier(banque.touches || [], banque.simple);
  boite.replaceChildren();
  const approfondir = mode === "Approfondissement";
  const { atelier } = options;
  const [{ ecranPartage, ecranVoulu, pleinEcran }, stock] = atelier
    ? await Promise.all([import("./espace/ecran.js"), import("./atelier.js").then((m) => m.stockProblemes(atelier.cleStock, atelier.cleCopie, atelier.max))]) : [{}];
  let ecran = null; // écran partagé du problème ouvert

  const entete = el("div", "ent-entete");
  entete.append(el("h2", "", approfondir ? "Problèmes d'approfondissement" : mode === "Automatismes" ? "S'entraîner : automatismes" : "S'entraîner : exercices"));
  entete.append(el("p", "ent-aide", approfondir
    ? `Des problèmes longs et difficiles, tirés au hasard, qui mélangent plusieurs notions. Certains sortent du programme : la notion nouvelle est alors expliquée dans l'énoncé. Prends le temps de chercher, et n'ouvre un coup de pouce que si tu es bloqué. ${atelier ? "L'énoncé s'affiche à gauche et tu rédiges à droite. " : ""}Les calculs sont corrigés automatiquement ; tes réponses rédigées sont à comparer au corrigé.`
    : atelier && banque.simple ? "L'exercice est à gauche. À droite, tu cherches : tu peux écrire, dessiner et poser des opérations. Puis tu tapes ton résultat sous la question."
    : atelier ? "Les questions changent à chaque fois. L'énoncé s'affiche à gauche et tu rédiges ta démarche à droite. Tes résultats, tapés sous les questions, sont corrigés automatiquement."
    : "Les questions changent à chaque fois. Clique dans une case réponse : le clavier mathématique s'ouvre en bas de l'écran (tu peux aussi taper au clavier). Valide pour obtenir la correction et le bilan."));
  const commandes = el("div", "ent-commandes");
  entete.append(commandes);
  const zone = el("div", "ent-zone");
  boite.append(entete, zone);

  // Primaire : chaque modèle porte sa classe (CP à CM2) ; on choisit la classe au lieu de la difficulté.
  const modeles = (mode === "Automatismes" ? banque.automatismes : banque.exercices)
    .filter((m) => !m.classe || !options.niveaux || options.niveaux.includes(m.classe))
    // Approfondissement : un problème n'est proposé que si l'élève suit toutes ses notions (maths expertes)
    .filter((m) => !m.notions || !options.suitNotion || m.notions.every(options.suitNotion));
  const classes = ["CP", "CE1", "CE2", "CM1", "CM2"].filter((c) => modeles.some((m) => m.classe === c));
  let classe = null;
  try { classe = localStorage.getItem("niveau-primaire"); } catch {}
  if (!classes.includes(classe)) classe = null;
  const pastille = (c) => { const p = el("span", `niveau-classe niveau-${c}`, c); p.title = `Niveau ${c}`; return p; };

  let niveau = 0;
  let theme = "", pioche = []; // approfondissement : on ne revoit un problème qu'après avoir vu tous les autres
  if (classes.length === 1) classe = classes[0];
  else if (classes.length) {
    const groupe = el("div", "ent-niveaux");
    groupe.setAttribute("role", "radiogroup");
    groupe.setAttribute("aria-label", "Niveau");
    for (const c of [null, ...classes]) {
      const b = el("button", "", c ?? "Tous les niveaux");
      b.type = "button";
      b.setAttribute("aria-pressed", String(c === classe));
      b.addEventListener("click", () => {
        classe = c;
        try { c ? localStorage.setItem("niveau-primaire", c) : localStorage.removeItem("niveau-primaire"); } catch {}
        for (const x of groupe.children) x.setAttribute("aria-pressed", String(x === b));
        if (!atelier) nouveau();
      });
      groupe.append(b);
    }
    commandes.append(groupe);
  } else if (approfondir) {
    const themes = [...new Set(modeles.flatMap((m) => m.notions.map((n) => options.domaineDe(n))))].filter(Boolean);
    const s = el("select", "ent-theme");
    s.setAttribute("aria-label", "Thème");
    s.append(new Option("Tous les thèmes", ""), ...themes.map((t) => new Option(t, t)));
    s.addEventListener("change", () => { theme = s.value; pioche = []; if (!atelier) nouveau(); });
    commandes.append(s);
  } else if (mode === "Exercices") {
    const groupe = el("div", "ent-niveaux");
    groupe.setAttribute("role", "radiogroup");
    groupe.setAttribute("aria-label", "Difficulté");
    const libelles = ["Au hasard", "★", "★★", "★★★", "★★★★", "★★★★★"];
    libelles.forEach((l, i) => {
      const b = el("button", "", l);
      b.type = "button";
      b.setAttribute("aria-pressed", String(i === niveau));
      b.addEventListener("click", () => {
        niveau = i; pioche = [];
        for (const x of groupe.children) x.setAttribute("aria-pressed", String(x === b));
        if (!atelier) nouveau();
      });
      groupe.append(b);
    });
    commandes.append(groupe);
  }
  const bNouveau = el("button", "ent-nouveau", mode === "Automatismes" ? "Nouvelle série" : approfondir ? "Nouveau problème" : "Nouvel exercice");
  bNouveau.type = "button";
  bNouveau.addEventListener("click", () => nouveau());
  commandes.append(bNouveau);

  // Brouillon des automatismes : l'éditeur s'ouvre à côté des questions ; il repart vide à chaque série
  let brouillon = null; // { volet, editeur }
  const bBrouillon = el("button", "discret", "Brouillon");
  if (options.brouillon) {
    bBrouillon.type = "button";
    bBrouillon.setAttribute("aria-expanded", "false");
    bBrouillon.addEventListener("click", () => montrerBrouillon(!brouillon || brouillon.volet.hidden));
    commandes.append(bBrouillon);
  }
  async function montrerBrouillon(oui) {
    bBrouillon.setAttribute("aria-expanded", String(oui));
    if (brouillon) { brouillon.volet.hidden = !oui; brouillon.volet.classList.remove("replie"); if (!oui) brouillon.editeur?.fermer(); return; }
    if (!oui) return;
    if (ETROIT.matches) zone.scrollIntoView({ block: "start" }); // les questions restent visibles au-dessus du brouillon
    const volet = el("aside", "ent-brouillon"), tete = el("div", "ent-brouillon-tete"), corps = el("div", "ent-brouillon-corps"), fermer = el("button", "discret", "Fermer"), ancre = el("div"), nom = el("button", "ent-brouillon-nom", "Brouillon");
    // Petit écran : le brouillon se replie quand on tape une réponse, et se rouvre d'un toucher sur son nom
    nom.type = "button"; nom.addEventListener("click", () => { if (ETROIT.matches) { volet.classList.toggle("replie"); window.mathVirtualKeyboard?.hide(); } });
    volet.setAttribute("aria-label", "Brouillon");
    fermer.type = "button"; fermer.addEventListener("click", () => { montrerBrouillon(false); bBrouillon.focus(); });
    ancre.hidden = true;
    ancre.append(el("span"));
    tete.append(nom, el("span", "ent-aide", "Il s'efface à la série suivante."), fermer);
    corps.append(el("p", "ent-attente", "Chargement de l'éditeur…"));
    volet.append(tete, corps, ancre);
    boite.append(volet);
    const b = (brouillon = { volet, editeur: null });
    try {
      const { monterEspace } = await import("./espace/espace.js");
      try { localStorage.removeItem(options.brouillon.cleBrouillon); } catch {}
      if (b !== brouillon) return; // nouvelle série pendant le chargement
      const e = await monterEspace({
        ...options.brouillon, zone: corps, libre: true, touches: banque.touches, simple: banque.simple,
        exercices: [{ titre: "Brouillon", noeuds: [], questions: [{ cle: "brouillon", nom: "Brouillon", noeuds: [ancre.firstChild] }] }],
      });
      corps.querySelector(".ent-attente")?.remove();
      if (b === brouillon) b.editeur = e; else e.demonter();
    } catch (err) { console.error(err); corps.replaceChildren(el("p", "erreur", "Le brouillon n'a pas pu être chargé.")); }
  }
  function viderBrouillon() {
    if (!brouillon) return;
    brouillon.editeur?.demonter(); brouillon.volet.remove(); brouillon = null;
    bBrouillon.setAttribute("aria-expanded", "false");
    try { localStorage.removeItem(options.brouillon.cleBrouillon); } catch {}
  }

  function tirer() {
    if (mode === "Automatismes") {
      const source = classe ? modeles.filter((g) => g.classe === classe) : modeles;
      const gens = [];
      let pool = [];
      while (gens.length < 10) {
        if (!pool.length) pool = [...source].sort(() => Math.random() - 0.5);
        gens.push(pool.pop());
      }
      if (classes.length) gens.sort((a, b) => classes.indexOf(a.classe) - classes.indexOf(b.classe));
      // Un même modèle peut sortir plusieurs fois : on évite de reposer exactement la même question.
      const deja = new Set();
      const questions = gens.map((g) => {
        let q = g();
        for (let k = 0; k < 10 && deja.has(q.texte); k++) q = g();
        deja.add(q.texte);
        return { ...q, classe: g.classe };
      });
      return { titre: "Série de 10 questions", questions };
    }
    if (atelier) {
      const du = (m) => (!theme || m.notions.some((n) => options.domaineDe(n) === theme)) && (!niveau || m.niveau === niveau) && (!classe || m.classe === classe);
      const m = banque.exercices[stock.choisir(modeles.filter(du).map((x) => banque.exercices.indexOf(x)))];
      return { niveau: m.niveau, notions: m.notions, horsProgramme: m.horsProgramme, classe: m.classe, theme, difficulte: niveau, ...m.creer() };
    }
    if (approfondir) {
      if (!pioche.length) pioche = modeles.filter((m) => !theme || m.notions.some((n) => options.domaineDe(n) === theme)).sort(() => Math.random() - 0.5);
      const m = pioche.pop();
      return { niveau: m.niveau, notions: m.notions, horsProgramme: m.horsProgramme, ...m.creer() };
    }
    const candidats = modeles.filter((e) => (!niveau || e.niveau === niveau) && (!classe || e.classe === classe));
    const g = candidats[Math.floor(Math.random() * candidats.length)];
    return { niveau: g.niveau, classe: g.classe, ...g.creer() };
  }

  function nouveau() {
    window.mathVirtualKeyboard?.hide();
    const ex = tirer();
    if (atelier) { ecran?.rester(); location.hash = atelier.adresseDe(stock.ajouter(ex)); return; }
    viderBrouillon();
    zone.replaceChildren();
    afficher(ex);
  }

  // Page d'accueil de l'atelier : les problèmes commencés sur cet appareil
  function listerProblemes() {
    bNouveau.addEventListener("click", () => { if (ecranVoulu()) pleinEcran(true); }, { capture: true });
    const l = stock.liste().filter((p) => !p.ex.classe || !options.niveaux || options.niveaux.includes(p.ex.classe));
    if (!l.length) return;
    const liste = el("div", "ep-liste");
    for (const p of l) {
      const a = el("a", "ep-fiche");
      a.href = atelier.adresseDe(p.id);
      a.addEventListener("click", (ev) => { if (!ev.ctrlKey && !ev.metaKey && !ev.shiftKey && ecranVoulu()) pleinEcran(true); });
      const jour = new Date(p.maj).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
      a.append(el("b", "", p.ex.titre), el("span", "", `${p.valide ? `Terminé${p.score?.total ? ` : ${p.score.ok} / ${p.score.total}${approfondir ? " aux calculs" : ""}` : ""}` : "En cours"} · ${jour} · ${"★".repeat(p.ex.niveau)}`));
      liste.append(a);
    }
    zone.append(el("h3", "", approfondir ? "Mes problèmes" : "Mes exercices"), el("p", "ent-aide", `Ils sont gardés sur cet appareil avec leur énoncé et tes réponses, dans la limite des ${atelier.max} plus récents.`), liste);
  }

  // Un problème de l'atelier : énoncé à gauche, éditeur à droite
  function ouvrirProbleme(p) {
    const page = atelier.page, barre = el("div", "ep-commandes"), gauche = el("div", "ep-gauche"), droite = el("div", "ep-droite");
    const bImprimer = el("button", "discret ep-impr", "Imprimer");
    bImprimer.type = "button";
    bImprimer.addEventListener("click", () => { document.body.classList.add("impression-tout"); window.print(); document.body.classList.remove("impression-tout"); });
    page.replaceChildren(barre, gauche, droite);
    theme = p.ex.theme ?? ""; niveau = p.ex.difficulte ?? 0;
    afficher(p.ex, { p, barre, gauche, droite, bImprimer });
  }

  // travail : { p (problème gardé), barre, gauche, droite, bImprimer }, seulement dans l'atelier
  function afficher(ex, travail = null) {
    const carte = el("div", travail ? "ep-enonce ent-probleme" : "ent-carte");
    const titre = el(travail ? "h2" : "h3", "", ex.titre);
    const garde = travail?.p.saisies ?? {}; // réponses déjà tapées
    const garder = (i, v) => { if (travail) stock.noter(travail.p.id, (p) => { if (v === null) delete p.saisies[i]; else p.saisies[i] = v; }); };
    if (ex.niveau) titre.innerHTML += ` <span class="etoiles">${"★".repeat(ex.niveau)}${"☆".repeat(5 - ex.niveau)}</span>`;
    if (ex.classe) titre.append(pastille(ex.classe));
    carte.append(titre);
    if (ex.horsProgramme) carte.append(el("p", "ent-hors-programme", `Au-delà du programme : ${ex.horsProgramme}. Tout ce qu'il faut savoir est dans l'énoncé.`));
    if (ex.enonce) { const e = el("div", "ent-enonce"); e.innerHTML = rendre(ex.enonce); carte.append(e); }
    const liste = el("ol", "ent-questions");
    const saisies = ex.questions.map((q, rang) => {
      const li = el("li");
      const texte = el("div", "ent-texte");
      texte.innerHTML = rendre(q.texte);
      const ligne = el("div", "ent-saisie");
      let lire;
      if (q.reponse.type === "choix") {
        const g = el("div", "ent-choix");
        g.setAttribute("role", "radiogroup");
        let choisi = garde[rang] ?? -1;
        q.reponse.options.forEach((o, i) => {
          const b = el("button", "");
          b.type = "button";
          b.innerHTML = rendre(o).replace(/^<p>|<\/p>\s*$/g, "");
          b.setAttribute("aria-pressed", String(garde[rang] === i));
          b.addEventListener("click", () => {
            choisi = i; garder(rang, i);
            for (const x of g.children) x.setAttribute("aria-pressed", String(x === b));
          });
          g.append(b);
        });
        ligne.append(g);
        lire = () => ({ choisi, boutons: g });
      } else if (q.reponse.type === "redaction") {
        const t = el("textarea", "ent-redaction");
        t.rows = 4;
        t.placeholder = "Rédige ta réponse ici, ou sur ta feuille.";
        t.setAttribute("aria-label", "Réponse rédigée");
        t.value = garde[rang] ?? "";
        const etat = () => t.classList.toggle("ent-hors-ecran", !!travail && !t.value.trim()); // à l'écran, on répond dans l'éditeur
        etat();
        t.addEventListener("change", () => { garder(rang, t.value.trim() ? t.value : null); etat(); });
        ligne.append(t);
        lire = () => ({ zone: t });
      } else {
        const mf = creerChamp();
        let ascii = garde[rang]?.ascii;
        if (travail) {
          mf.textContent = garde[rang]?.latex ?? "";
          ligne.append(el("span", "ent-resultat", "Mon résultat"));
          mf.addEventListener("input", () => { ascii = undefined; garder(rang, mf.value ? { latex: mf.value, ascii: mf.getValue("ascii-math") } : null); });
        }
        // En passant de la case à l'éditeur, le clavier à l'écran se ferme, sauf s'il y est demandé
        const voulu = () => (travail ? ecran?.clavierVoulu() : brouillon?.editeur?.clavierVoulu());
        if (options.brouillon) mf.addEventListener("focusin", () => { if (ETROIT.matches) brouillon?.volet.classList.add("replie"); });
        if (travail || options.brouillon) mf.addEventListener("focusout", () => setTimeout(() => {
          const a = document.activeElement;
          if (!a?.matches(".ent-champ") && (travail || a?.closest(".ent-brouillon")) && !voulu()) window.mathVirtualKeyboard.hide();
        }, 60));
        ligne.append(mf);
        if (q.reponse.unite) { ligne.style.cssText = "display:flex;align-items:center;gap:10px"; const u = el("span", "ent-unite"); u.style.fontSize = "1.15rem"; u.innerHTML = rendre(`$${q.reponse.unite}$`).replace(/^<p>|<\/p>\s*$/g, ""); ligne.append(u); }
        lire = () => ({ texte: ascii ?? mf.getValue("ascii-math"), champ: mf });
      }
      const verdict = el("div", "ent-verdict");
      li.append(texte);
      (q.indices || []).forEach((aide, i, l) => {
        const d = el("details", "ent-correction ent-indice");
        d.append(el("summary", "", l.length > 1 ? `Coup de pouce ${i + 1}` : "Coup de pouce"));
        const corps = el("div");
        corps.innerHTML = rendre(aide);
        d.append(corps);
        li.append(d);
      });
      li.append(ligne, verdict);
      if (q.classe) li.append(pastille(q.classe));
      liste.append(li);
      return { q, lire, verdict, li, texte };
    });
    carte.append(liste);
    const bValider = el("button", "ent-valider", travail ? "J'ai terminé : voir le corrigé" : "Valider mes réponses");
    bValider.type = "button";
    const bilan = el("div", "ent-bilan");
    if (travail) {
      travail.barre.append(bValider, travail.bImprimer);
      travail.gauche.append(carte);
      const id = travail.p.id, envoi = atelier.envoi?.(id, ex);
      ecran = ecranPartage({
        envoi: envoi && { derniere: envoi.derniere, async envoyer(reponses) {
          const p = stock.trouver(id);
          if (!Object.keys(reponses).length && !Object.keys(p.saisies).length) throw new Error("ta copie est vide");
          return envoi.envoyer({ v: 1, type: "exercice", cle: atelier.cle, ex, saisies: p.saisies, termine: !!p.valide, reponses });
        } },
        ...travail, zone: atelier.page, titre: ex.titre, retour: atelier.adresse, apres: travail.bImprimer,
        espace: {
          cle: atelier.cle, cleBrouillon: atelier.cleCopie(travail.p.id), touches: banque.touches, simple: banque.simple,
          exercices: [{ titre: ex.titre, noeuds: [...carte.children], questions: saisies.map((s, i) => ({ cle: String(i + 1), nom: `${i + 1}.`, noeuds: [s.texte], demarche: s.q.reponse.type !== "redaction", ailleurs: () => !!s.lire().zone?.value.trim() })) }],
        },
      });
    } else { carte.append(bValider, bilan); zone.append(carte); }

    // rejouer : problème déjà terminé que l'on rouvre, rien n'est enregistré une seconde fois
    function valider(rejouer) {
      window.mathVirtualKeyboard?.hide();
      bValider.disabled = true;
      ecran?.finir();
      const parCompetence = {};
      let bonnes = 0, redigees = 0;
      for (const s of saisies) {
        const r = s.q.reponse;
        const lu = s.lire();
        if (r.type === "redaction") { redigees++; lu.zone.readOnly = true; montrerAttendus(s); continue; }
        let res;
        if (r.type === "choix") {
          res = { ok: lu.choisi === r.bonne, vide: lu.choisi < 0 };
          for (const b of lu.boutons.children) b.disabled = true;
        } else {
          res = comparer(lu.texte, r.attendu, r.lettres || [], r.tol ?? 1e-9, !!r.constante, !!r.complexe, { unite: r.unite, cs: r.cs });
          // forme (primaire) : un résultat est attendu, pas le calcul recopié
          if (r.forme && res.ok && !ecritSimplement(lu.texte, r.forme)) res = { ok: false, erreur: "écris seulement le résultat, sans opération" };
          lu.champ.readOnly = true; lu.champ.setAttribute("read-only", "");
        }
        if (res.ok) bonnes++;
        const c = s.q.competence;
        parCompetence[c] = parCompetence[c] || { ok: 0, total: 0 };
        parCompetence[c].total++;
        if (res.ok) parCompetence[c].ok++;
        s.li.classList.add(res.ok ? "juste" : "faux");
        const attendu = r.type === "choix" ? r.options[r.bonne] : `$${r.tex}${r.unite ? "\\ " + r.unite : ""}$`;
        let message = res.ok ? "✓ Juste." : res.vide ? "✗ Pas de réponse." : "✗ Ce n'est pas la bonne réponse.";
        if (res.erreur) message = `✗ Réponse illisible : ${res.erreur}.`;
        if (res.cs) message = `✗ La valeur est bonne, mais il faut l'écrire avec ${res.cs} chiffre${res.cs > 1 ? "s" : ""} significatif${res.cs > 1 ? "s" : ""} (tu en as écrit ${res.csLu}).`;
        if (!res.ok) message += ` Réponse attendue : ${attendu}`;
        s.verdict.innerHTML = rendre(message);
        if (s.q.correction) corriger(s, !res.ok);
      }
      if (travail) {
        bValider.remove();
        if (!rejouer) stock.noter(travail.p.id, (p) => { p.valide = true; p.score = { ok: bonnes, total: saisies.length - redigees }; });
        (ecran.partage() ? travail.droite : carte).prepend(bilan);
        ecran.montrerCorriges();
      }
      afficherBilan(bilan, bonnes, saisies.length - redigees, parCompetence, redigees, ex.notions, rejouer);
      if (!travail) bilan.scrollIntoView({ block: "nearest", behavior: "smooth" });
      else if (!ecran.partage() && !rejouer) window.scrollTo({ top: 0, behavior: "smooth" });
    }
    bValider.addEventListener("click", () => valider(false));
    if (travail?.p.valide) valider(true);
  }

  // À l'écran, le corrigé se place à droite, en face des réponses ; sinon sous la question
  function corriger(s, ouvert) {
    const aDroite = ecran?.partage() ? atelier.page.querySelector(".ep-droite") : null;
    const d = el("details", "ent-correction");
    d.open = ouvert;
    d.append(el("summary", "", aDroite ? `Corrigé de la question ${[...s.li.parentElement.children].indexOf(s.li) + 1}` : "Correction"));
    const corps = el("div");
    corps.innerHTML = rendre(s.q.correction);
    d.append(corps);
    (aDroite ?? s.li).append(d);
    return d;
  }

  // Réponse rédigée : pas de correction automatique, l'élève coche ce qu'il a bien écrit.
  function montrerAttendus(s) {
    const liste = el("ul", "ent-attendus");
    for (const a of s.q.reponse.attendus || []) {
      const li = el("li"), l = el("label"), c = el("input"), t = el("span");
      c.type = "checkbox";
      t.innerHTML = rendre(a).replace(/^<p>|<\/p>\s*$/g, "");
      l.append(c, t); li.append(l); liste.append(li);
    }
    s.li.classList.add("redigee");
    const d = s.q.correction ? corriger(s, true) : null;
    (d && ecran?.partage() ? d : s.verdict).append(el("p", "", "Compare avec le corrigé et coche ce que ta réponse contient :"), liste);
  }

  function afficherBilan(bilan, bonnes, total, parCompetence, redigees = 0, notions = null, rejouer = false) {
    bilan.replaceChildren();
    const note = el("p", "ent-score");
    note.innerHTML = `<b>${bonnes} / ${total}</b> ${bonnes === total ? "— bravo, tout est juste !" : ""}`;
    bilan.append(el("h4", "", "Bilan"), note);
    if (redigees) bilan.append(el("p", "ent-aide", `Ce score porte sur les réponses corrigées automatiquement. ${redigees > 1 ? `Les ${redigees} réponses rédigées n'y sont pas comptées` : "La réponse rédigée n'y est pas comptée"}.`));
    if (notions) bilan.append(el("p", "ent-aide", `Notions mobilisées : ${notions.join(" ; ")}.`));
    const aRevoir = [], acquis = [];
    for (const [c, r] of Object.entries(parCompetence)) (r.ok === r.total ? acquis : aRevoir).push(c);
    const comp = (c) => banque.competences[c] || { libelle: c };
    if (acquis.length) {
      const p = el("p", "ent-acquis");
      p.append(el("b", "", "Réussi : "), acquis.map((c) => comp(c).libelle).join(" ; "));
      bilan.append(p);
    }
    if (aRevoir.length) {
      bilan.append(el("p", "ent-revoir-titre", "Notions à revoir :"));
      const ul = el("ul", "ent-revoir");
      for (const c of aRevoir) {
        const info = comp(c);
        const li = el("li");
        li.append(el("span", "", info.libelle + " "));
        if (info.partie && (!options.peutRevoir || options.peutRevoir(info.partie, info.titre))) {
          const b = el("button", "lien", info.partie === "Cours" ? "→ revoir le cours" : "→ fiche méthode");
          b.type = "button";
          b.addEventListener("click", () => revoir(info.partie, info.titre));
          li.append(b);
        }
        const adresse = info.notion && options.lienNotion?.(info.notion);
        if (adresse) { const a = el("a", "lien-notion", "→ revoir la notion"); a.href = adresse; li.append(a); }
        ul.append(li);
      }
      bilan.append(ul);
    }
    // Enregistrement en ligne (seulement pour un élève connecté)
    if (enregistrer && !rejouer) {
      const etat = el("p", "ent-enregistre", "Enregistrement du résultat…");
      bilan.append(etat);
      const details = {};
      for (const [c, r] of Object.entries(parCompetence)) details[c] = { libelle: comp(c).libelle, ok: r.ok, total: r.total };
      Promise.resolve()
        .then(() => enregistrer({ mode: approfondir ? "Exercices" : mode, score: bonnes, total, details }))
        .then(() => { etat.textContent = "✓ Résultat enregistré : ta prof le verra sur ta fiche."; })
        .catch((err) => { etat.classList.add("ent-echec"); etat.textContent = "Le résultat n'a pas pu être enregistré (" + (err?.message || err) + ")."; });
    }
    // Suivi cumulé sur cet appareil
    const suivi = rejouer ? lireSuivi(cleSuivi) : ajouterSuivi(cleSuivi, parCompetence);
    const det = el("details", "ent-suivi");
    det.append(el("summary", "", approfondir ? "Mon suivi en approfondissement (sur cet appareil)" : "Mon suivi sur cette notion (sur cet appareil)"));
    const table = el("table");
    for (const [c, r] of Object.entries(suivi).sort((a, b) => a[1].ok / a[1].total - b[1].ok / b[1].total)) {
      const tr = el("tr");
      const pct = Math.round((100 * r.ok) / r.total);
      tr.append(el("td", "", comp(c).libelle), el("td", "", `${r.ok} / ${r.total}`));
      const td = el("td");
      const barre = el("span", "ent-barre");
      barre.style.setProperty("--p", pct + "%");
      barre.title = pct + " %";
      td.append(barre);
      tr.append(td);
      table.append(tr);
    }
    det.append(table);
    bilan.append(det);
    const suite = el("button", "ent-nouveau", mode === "Automatismes" ? "Nouvelle série" : approfondir ? "Problème suivant" : "Exercice suivant");
    suite.type = "button";
    suite.addEventListener("click", () => { nouveau(); if (!atelier) boite.scrollIntoView({ block: "start", behavior: "smooth" }); });
    bilan.append(suite);
  }

  if (!atelier) nouveau();
  else {
    const p = atelier.id && stock.trouver(atelier.id);
    if (p) ouvrirProbleme(p);
    else { document.body.classList.remove("esp-large"); listerProblemes(); }
  }
}
