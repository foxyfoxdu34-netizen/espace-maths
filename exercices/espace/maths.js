// Outils communs et outils de maths de l'espace de travail. Format : FORMAT.md.
// Ils servent à écrire : aucun calcul, aucune vérification, et le même choix pour toutes les questions d'une classe.
import { el, ICONES } from "./champs.js";
import { arbre } from "./maths/arbre.js";
import { dessin } from "./maths/dessin.js";
import { operations } from "./maths/operations.js";
import { tableauVariations, tableauValeurs } from "./maths/tableaux.js";

const T = String.raw;

// ---------- Liens entre deux lignes ----------
const LIENS = [["", " "], ["=", "="], ["\\Leftrightarrow", "⇔"], ["\\Rightarrow", "⇒"], ["donc", "donc"], ["or", "or"], ["et", "et"], ["ou", "ou"], ["\\approx", "≈"], ["\\leqslant", "≤"], ["\\geqslant", "≥"], ["<", "<"], [">", ">"]];
function choixLien(valeur, ctx, change) {
  const nom = LIENS.find(([v]) => v === valeur)?.[1] ?? valeur;
  if (ctx.lectureSeule) return el("span", "esp-lien", nom);
  const s = el("select", "esp-lien");
  s.setAttribute("aria-label", "Lien avec la ligne précédente");
  s.title = "Lien avec la ligne précédente";
  for (const [v, t] of LIENS) s.append(new Option(t, v, false, v === valeur));
  s.addEventListener("change", () => change(s.value));
  return s;
}

// ---------- Calcul ligne par ligne ----------
const nouvelleLigne = (lien = "") => ({ lien, m: "", note: [] });
const contenuNote = (n) => (typeof n === "string" ? (n ? [n] : []) : n ?? []);

const calcul = {
  id: "calcul", type: "bloc", menu: "calculs", barre: true, libelle: "Calcul", icone: "=", aide: "Calcul ou équation, ligne par ligne",
  nouveau: () => ({ lignes: [nouvelleLigne()] }),
  monter(zone, etat, ctx) {
    const boite = el("div", "esp-lignes");
    let lignes = [], active = null;
    function ligne(l) {
      const r = el("div", "esp-lig");
      const x = { lien: l.lien ?? "", element: r };
      x.champ = ctx.champ({ latex: l.m, aide: "", entree: () => inserer(x, nouvelleLigne(x.lien)), vide: () => { if (lignes.length > 1) { const i = lignes.indexOf(x); oter(x); lignes[Math.max(0, i - 1)].champ.focus(); } } });
      x.note = ctx.texte({ contenu: contenuNote(l.note), aide: "commentaire", uneLigne: true, entree: () => inserer(x, nouvelleLigne(x.lien)) });
      x.note.element.classList.add("esp-note");
      r.append(choixLien(x.lien, ctx, (v) => { x.lien = v; ctx.signaler(); }), x.champ, x.note.element);
      r.addEventListener("focusin", () => { active = x; });
      x.champ.addEventListener("move-out", (ev) => {
        const v = lignes[lignes.indexOf(x) + ({ upward: -1, downward: 1 }[ev.detail.direction] ?? 0)];
        if (v && v !== x) { ev.preventDefault(); v.champ.focus(); }
      });
      return x;
    }
    function inserer(apres, donnees) {
      const x = ligne(donnees), i = apres ? lignes.indexOf(apres) + 1 : lignes.length;
      lignes.splice(i, 0, x);
      boite.insertBefore(x.element, boite.children[i] ?? null);
      ctx.signaler();
      setTimeout(() => x.champ.focus());
    }
    function oter(x) { x.element.remove(); lignes.splice(lignes.indexOf(x), 1); if (active === x) active = null; ctx.signaler(); }
    const lireLigne = (x) => ({ lien: x.lien, m: x.champ.value ?? x.champ.textContent, note: x.note.lire() });
    lignes = etat.lignes.map(ligne);
    boite.append(...lignes.map((x) => x.element));
    zone.append(boite);
    if (!ctx.lectureSeule) {
      const b = el("div", "esp-actions");
      b.append(
        ctx.bouton("Ligne", () => inserer(active, nouvelleLigne((active ?? lignes.at(-1)).lien)), { icone: ICONES.plus, aide: "Ajouter une ligne (Entrée)" }),
        ctx.bouton("Recopier la ligne", () => { const x = active ?? lignes.at(-1); inserer(x, { ...lireLigne(x), note: [] }); }, { icone: ICONES.copier, aide: "Recopier la ligne en dessous pour la transformer" }),
      );
      zone.append(b);
    }
    return {
      lire: () => ({ lignes: lignes.map(lireLigne) }),
      focus: () => lignes[0].champ.focus(),
      gommer(cible) { // la gomme retire une ligne déjà vide
        const x = lignes.find((l) => l.element.contains(cible));
        if (!x || lignes.length < 2 || x.champ.value || x.note.lire().length || cible.closest("select")) return false;
        oter(x);
        return true;
      },
    };
  },
};

// ---------- Système, étape par étape ----------
const eqVide = () => ({ m: "", note: [] });
const systeme = {
  id: "systeme", type: "bloc", menu: "calculs", libelle: "Système", icone: ICONES.systeme, aide: "Système d'équations, étape par étape",
  nouveau: () => ({ etapes: [{ lien: "", lignes: [eqVide(), eqVide()] }] }),
  monter(zone, etat, ctx) {
    const boite = el("div", "esp-etapes");
    let etapes = [], active = null;
    function etape(d) {
      const s = { lien: d.lien ?? "", lignes: [], element: el("div", "esp-etape"), corps: el("div", "esp-systeme") };
      const accolade = el("span", "esp-accolade");
      accolade.innerHTML = '<svg viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true"><path d="M9 1C4 1 5 8 5 20V38C5 46 4 50 1 50C4 50 5 54 5 62V80C5 92 4 99 9 99" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>';
      s.element.append(choixLien(s.lien, ctx, (v) => { s.lien = v; ctx.signaler(); }), accolade, s.corps);
      if (!ctx.lectureSeule) s.element.append(ctx.bouton("", () => ajouterEq(s, null, eqVide()), { icone: ICONES.plus, aide: "Ajouter une équation à cette étape", cls: "esp-plus" }));
      s.element.addEventListener("focusin", () => { active = s; });
      for (const l of d.lignes) poserEq(s, null, l);
      return s;
    }
    function poserEq(s, apres, l) {
      const x = { element: el("div", "esp-eq") };
      x.champ = ctx.champ({ latex: l.m,
        entree: () => { const v = s.lignes[s.lignes.indexOf(x) + 1]; v ? v.champ.focus() : ajouterEq(s, x, eqVide()); },
        vide: () => oterEq(s, x) });
      x.note = ctx.texte({ contenu: contenuNote(l.note), aide: "commentaire", uneLigne: true });
      x.note.element.classList.add("esp-note");
      x.element.append(x.champ, x.note.element);
      x.champ.addEventListener("move-out", (ev) => {
        const v = s.lignes[s.lignes.indexOf(x) + ({ upward: -1, downward: 1 }[ev.detail.direction] ?? 0)];
        if (v && v !== x) { ev.preventDefault(); v.champ.focus(); }
      });
      const i = apres ? s.lignes.indexOf(apres) + 1 : s.lignes.length;
      s.lignes.splice(i, 0, x);
      s.corps.insertBefore(x.element, s.corps.children[i] ?? null);
      return x;
    }
    function ajouterEq(s, apres, l) { const x = poserEq(s, apres, l); ctx.signaler(); setTimeout(() => x.champ.focus()); }
    function oterEq(s, x) {
      if (s.lignes.length > 1) { const i = s.lignes.indexOf(x); x.element.remove(); s.lignes.splice(i, 1); s.lignes[Math.max(0, i - 1)].champ.focus?.(); }
      else if (etapes.length > 1) { s.element.remove(); etapes.splice(etapes.indexOf(s), 1); if (active === s) active = null; }
      else return false;
      ctx.signaler();
      return true;
    }
    const lireEtape = (s) => ({ lien: s.lien, lignes: s.lignes.map((x) => ({ m: x.champ.value ?? x.champ.textContent, note: x.note.lire() })) });
    function ajouterEtape(recopier) {
      const de = active ?? etapes.at(-1), d = lireEtape(de);
      const s = etape({ lien: de.lien, lignes: d.lignes.map((l) => (recopier ? { m: l.m, note: [] } : eqVide())) });
      etapes.splice(etapes.indexOf(de) + 1, 0, s);
      de.element.after(s.element);
      ctx.signaler();
      setTimeout(() => s.lignes[0].champ.focus());
    }
    etapes = etat.etapes.map(etape);
    boite.append(...etapes.map((s) => s.element));
    zone.append(boite);
    if (!ctx.lectureSeule) {
      const b = el("div", "esp-actions");
      b.append(
        ctx.bouton("Étape suivante", () => ajouterEtape(true), { icone: ICONES.copier, aide: "Recopier le système en dessous pour le transformer" }),
        ctx.bouton("Étape vide", () => ajouterEtape(false), { icone: ICONES.plus, aide: "Ajouter un système vide en dessous" }),
      );
      zone.append(b);
    }
    return {
      lire: () => ({ etapes: etapes.map(lireEtape) }),
      focus: () => etapes[0].lignes[0].champ.focus(),
      gommer(cible) {
        for (const s of etapes) for (const x of s.lignes)
          if (x.element.contains(cible)) return !x.champ.value && !x.note.lire().length ? oterEq(s, x) : false;
        return false;
      },
    };
  },
};

// ---------- Texte, intertitre, programme ----------
const blocTexte = {
  id: "texte", type: "bloc", menu: "ecrire", barre: true, libelle: "Texte", icone: ICONES.texte, aide: "Phrases et formules mêlées",
  nouveau: () => ({ contenu: [] }),
  monter(zone, etat, ctx) {
    const t = ctx.texte({ contenu: etat.contenu, aide: ctx.classe === "Primaire" ? "Écris ici." : "Écris ta réponse. Touche $ pour une formule." });
    zone.append(t.element);
    return { lire: () => ({ contenu: t.lire() }), focus: t.focus };
  },
};
const titre = {
  id: "titre", type: "bloc", menu: "ecrire", libelle: "Intertitre", icone: ICONES.lettre, aide: "Titre d'une partie de la réponse",
  nouveau: () => ({ t: "" }),
  monter(zone, etat, ctx) {
    if (ctx.lectureSeule) { zone.append(el("p", "esp-titre", etat.t)); return { lire: () => etat }; }
    const i = el("input", "esp-titre");
    i.value = etat.t; i.placeholder = "Intertitre"; i.setAttribute("aria-label", "Intertitre");
    i.addEventListener("input", ctx.signaler);
    zone.append(i);
    return { lire: () => ({ t: i.value }), focus: () => i.focus(), gommer: () => { if (!i.value) return false; i.value = ""; return true; } };
  },
};
const programme = {
  id: "programme", type: "bloc", menu: "ecrire", libelle: "Programme", icone: "&lt;/&gt;", aide: "Lignes de code",
  nouveau: () => ({ code: "" }),
  monter(zone, etat, ctx) {
    if (ctx.lectureSeule) { zone.append(el("pre", "esp-code", etat.code)); return { lire: () => etat }; }
    const t = el("textarea", "esp-code");
    t.value = etat.code; t.spellcheck = false; t.autocapitalize = "off"; t.placeholder = "Écris ton programme ici"; t.setAttribute("aria-label", "Programme");
    const taille = () => { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; };
    t.addEventListener("keydown", (ev) => {
      if (ev.key === "Tab" && !ev.shiftKey) { ev.preventDefault(); t.setRangeText("    ", t.selectionStart, t.selectionEnd, "end"); }
      else if (ev.key === "Enter") { // garde le retrait de la ligne
        ev.preventDefault();
        const debut = t.value.slice(0, t.selectionStart).split("\n").at(-1).match(/^ */)[0];
        t.setRangeText("\n" + debut, t.selectionStart, t.selectionEnd, "end");
      } else return;
      taille(); ctx.signaler();
    });
    t.addEventListener("input", () => { taille(); ctx.signaler(); });
    zone.append(t);
    setTimeout(taille);
    return {
      lire: () => ({ code: t.value }), focus: () => t.focus(),
      gommer(cible, x, y) { // efface la ligne de code touchée
        const s = getComputedStyle(t), i = Math.floor((y - t.getBoundingClientRect().top - parseFloat(s.paddingTop)) / parseFloat(s.lineHeight));
        const l = t.value.split("\n");
        if (!l[i]) return false;
        l[i] = ""; t.value = l.join("\n");
        return true;
      },
    };
  },
};

// ---------- Squelettes de raisonnement ----------
const P = T`\placeholder{}`;
const t = (...contenu) => ({ id: "texte", etat: { contenu } }), h = (x) => ({ id: "titre", etat: { t: x } });
const modele = (id, libelle, icone, blocs, cles) => ({ id, type: "modele", menu: "raisonnement", libelle, icone, blocs, ...(cles && { cles }) });
const LYCEE = ["Tle", "PC-Tle"];
const raisonnements = [
  modele("m-deduction", "On sait que, or, donc", "∴", [t("On sait que ", { m: P }, ".\nOr "), t("Donc ")]),
  modele("m-recurrence", "Récurrence", "n+1", [
    h("Propriété"), t("Pour tout entier naturel ", { m: T`n\geqslant ${P}` }, ", on note ", { m: "P(n)" }, " la propriété : « ", { m: P }, " »."),
    h("Initialisation"), t("Pour ", { m: `n=${P}` }, " : "),
    h("Hérédité"), t("Soit ", { m: "k" }, " un entier tel que ", { m: T`k\geqslant ${P}` }, ". On suppose que ", { m: "P(k)" }, " est vraie, c'est-à-dire ", { m: P }, ".\nMontrons que ", { m: "P(k+1)" }, " est vraie, c'est-à-dire ", { m: P }, "."),
    h("Conclusion"), t("La propriété est vraie pour ", { m: `n=${P}` }, " et elle est héréditaire. Donc, pour tout entier ", { m: T`n\geqslant ${P}` }, ", ", { m: P }, "."),
  ], LYCEE),
  modele("m-absurde", "Par l'absurde", "⊥", [t("On suppose, par l'absurde, que "), t("Alors "), t("C'est impossible, car "), t("Donc ")]),
  modele("m-cas", "Disjonction de cas", "1|2", [h("Premier cas"), t("Si ", { m: P }, " : "), h("Second cas"), t("Si ", { m: P }, " : "), h("Conclusion"), t("Dans tous les cas, ")]),
  modele("m-contraposee", "Contraposée", "¬", [t("On démontre la contraposée : si ", { m: P }, ", alors ", { m: P }, "."), t("On suppose que "), t("Donc ")], LYCEE),
  modele("m-equivalence", "Double implication", "⇔", [h("Sens direct"), t("On suppose que "), h("Réciproque"), t("On suppose que "), h("Conclusion"), t("")], LYCEE),
  modele("m-contre-exemple", "Contre-exemple", "✗", [t("L'affirmation est fausse. Contre-exemple : ")]),
];

// ---------- Symboles ----------
const k = (latex, aide, inserer) => ({ latex, aide, ...(inserer && { inserer }) });
const palette = (id, libelle, groupes, cles) => ({ id, type: "palette", menu: "symboles", libelle, groupes: groupes.map(([titre, ...touches]) => ({ titre, touches })), ...(cles && { cles }) });
const C = ["3e", "PC-3e"];
const structures = ["Écriture",
  k(T`\dfrac{a}{b}`, "fraction", T`\frac{#@}{#?}`), k("a^{n}", "puissance", "#@^{#?}"), k("a^2", "carré", "#@^2"), k("a_{n}", "indice", "#@_{#?}"),
  k(T`\sqrt{a}`, "racine carrée", T`\sqrt{#0}`), k("(a)", "parenthèses", T`\left(#0\right)`), k("[a]", "crochets", T`\left[#0\right]`),
  k(T`|a|`, "valeur absolue ou distance", T`\left|#0\right|`), k(T`\cancel{a}`, "barrer", T`\cancel{#0}`), k(T`\boxed{a}`, "encadrer", T`\boxed{#0}`)];
const comparer = ["Comparer", k("=", "égal"), k(T`\neq`, "différent"), k(T`\approx`, "environ égal"), k("<", "strictement inférieur"), k(">", "strictement supérieur"), k(T`\leqslant`, "inférieur ou égal"), k(T`\geqslant`, "supérieur ou égal")];
const operer = ["Opérations", k("+", "plus"), k("-", "moins"), k(T`\times`, "fois"), k(T`\div`, "divisé par"), k(T`\pm`, "plus ou moins"), k(T`\%`, "pour cent"), k(T`\times 10^{n}`, "fois 10 puissance", T`\times 10^{#?}`)];
const symboles = [
  palette("s-primaire", "Symboles", [
    ["Calculer", k("+", "plus"), k("-", "moins"), k(T`\times`, "fois"), k(T`\div`, "divisé par"), k("=", "égal"), k(T`\dfrac{a}{b}`, "fraction", T`\frac{#@}{#?}`), k("(a)", "parenthèses", T`\left(#0\right)`)],
    ["Comparer", k("<", "plus petit que"), k(">", "plus grand que"), k(T`\approx`, "environ égal")],
  ]),
  palette("s-base", "Base", [structures, operer, comparer]),
  palette("s-geo3", "Géométrie", [
    ["Objets", k("[AB]", "segment"), k("(AB)", "droite"), k("[AB)", "demi-droite"), k(T`\widehat{ABC}`, "angle", T`\widehat{#0}`), k(T`\overrightarrow{AB}`, "vecteur", T`\overrightarrow{#0}`), k("30^\\circ", "degré", "^{\\circ}")],
    ["Relations", k(T`\parallel`, "parallèle à"), k(T`\perp`, "perpendiculaire à"), k(T`\in`, "appartient à"), k(T`\notin`, "n'appartient pas à")],
    ["Mesures", k(T`\pi`, "pi"), k(T`\cos`, "cosinus", T`\cos\left(#0\right)`), k(T`\sin`, "sinus", T`\sin\left(#0\right)`), k(T`\tan`, "tangente", T`\tan\left(#0\right)`), k(T`\mathrm{cm}^2`, "centimètre carré"), k(T`\mathrm{cm}^3`, "centimètre cube")],
  ], C),
  palette("s-fct3", "Fonctions, probabilités", [
    ["Fonctions", k("f(x)", "image", "f\\left(#0\\right)"), k(T`x\mapsto`, "associe")],
    ["Probabilités", k("P(A)", "probabilité", "P\\left(#0\\right)"), k(T`\overline{A}`, "événement contraire", T`\overline{#0}`)],
  ], C),
  palette("s-analyse", "Analyse", [
    ["Fonctions", k("e^{x}", "exponentielle", "e^{#0}"), k(T`\ln`, "logarithme népérien", T`\ln\left(#0\right)`), k(T`\log`, "logarithme décimal", T`\log\left(#0\right)`), k(T`\cos`, "cosinus", T`\cos\left(#0\right)`), k(T`\sin`, "sinus", T`\sin\left(#0\right)`), k(T`\tan`, "tangente", T`\tan\left(#0\right)`), k("f'", "dérivée", "#@'"), k("f''", "dérivée seconde", "#@''"), k(T`\dfrac{\mathrm{d}y}{\mathrm{d}x}`, "dérivée, notation différentielle", T`\frac{\mathrm{d}#?}{\mathrm{d}#?}`), k(T`f\circ g`, "composée", T`\circ`)],
    ["Limites", k(T`\lim\limits_{x\to a}`, "limite", T`\lim_{#?\to #?}`), k(T`\to`, "tend vers"), k(T`+\infty`, "plus l'infini"), k(T`-\infty`, "moins l'infini"), k("a^{+}", "par valeurs supérieures", "#@^{+}"), k("a^{-}", "par valeurs inférieures", "#@^{-}")],
    ["Intégrales et sommes", k(T`\int_a^b`, "intégrale", T`\int_{#?}^{#?}#?\,\mathrm{d}#?`), k(T`\left[F\right]_a^b`, "crochet", T`\left[#?\right]_{#?}^{#?}`), k(T`\sum_{k=0}^{n}`, "somme", T`\sum_{#?}^{#?}#?`), k(T`\prod_{k=1}^{n}`, "produit", T`\prod_{#?}^{#?}#?`), k("n!", "factorielle", "#@!")],
    ["Accolade", k(T`\begin{cases}a\\b\end{cases}`, "définition par morceaux", T`\begin{cases}#?&#?\\#?&#?\end{cases}`)],
  ], LYCEE),
  palette("s-ensembles", "Ensembles et logique", [
    ["Ensembles", k(T`\mathbb{N}`, "entiers naturels"), k(T`\mathbb{Z}`, "entiers relatifs"), k(T`\mathbb{R}`, "réels"), k(T`\mathbb{R}^{*}`, "réels non nuls"), k(T`\in`, "appartient à"), k(T`\notin`, "n'appartient pas à"), k(T`\subset`, "inclus dans"), k(T`\cup`, "union"), k(T`\cap`, "intersection"), k(T`\varnothing`, "ensemble vide"), k(T`\{a\}`, "accolades", T`\left\{#0\right\}`)],
    ["Intervalles", k("[a\\,;b]", "intervalle fermé", "[#?\\,;#?]"), k("]a\\,;b[", "intervalle ouvert", "]#?\\,;#?["), k("[a\\,;b[", "intervalle ouvert à droite", "[#?\\,;#?["), k("]a\\,;b]", "intervalle ouvert à gauche", "]#?\\,;#?]")],
    ["Logique", k(T`\forall`, "pour tout"), k(T`\exists`, "il existe"), k(T`\Rightarrow`, "implique"), k(T`\Leftrightarrow`, "équivaut à")],
  ], LYCEE),
  palette("s-geo", "Géométrie", [
    ["Vecteurs", k(T`\overrightarrow{AB}`, "vecteur", T`\overrightarrow{#0}`), k(T`\begin{pmatrix}x\\y\end{pmatrix}`, "coordonnées dans le plan", T`\begin{pmatrix}#?\\#?\end{pmatrix}`), k(T`\begin{pmatrix}x\\y\\z\end{pmatrix}`, "coordonnées dans l'espace", T`\begin{pmatrix}#?\\#?\\#?\end{pmatrix}`), k(T`\left\|\vec u\right\|`, "norme", T`\left\|#0\right\|`), k(T`\cdot`, "produit scalaire")],
    ["Relations", k(T`\perp`, "orthogonal à"), k(T`\parallel`, "parallèle à"), k(T`\widehat{ABC}`, "angle", T`\widehat{#0}`), k("30^\\circ", "degré", "^{\\circ}")],
    ["Accolade", k(T`\begin{cases}x=\\y=\\z=\end{cases}`, "accolade à trois lignes", T`\begin{cases}#?\\#?\\#?\end{cases}`)],
  ], LYCEE),
  palette("s-proba", "Probabilités", [
    ["Événements", k("P(A)", "probabilité", "P\\left(#0\\right)"), k("P_{B}(A)", "probabilité conditionnelle", "P_{#?}\\left(#?\\right)"), k(T`\overline{A}`, "événement contraire", T`\overline{#0}`), k(T`\cap`, "intersection"), k(T`\cup`, "union")],
    ["Variables aléatoires", k(T`\dbinom{n}{k}`, "coefficient binomial", T`\binom{#?}{#?}`), k(T`\mathcal{B}(n\,;p)`, "loi binomiale", T`\mathcal{B}\left(#?\,;#?\right)`), k("E(X)", "espérance", "E\\left(#0\\right)"), k("V(X)", "variance", "V\\left(#0\\right)"), k(T`\sigma(X)`, "écart type", T`\sigma\left(#0\right)`)],
  ], LYCEE),
  palette("s-expertes", "Maths expertes", [
    ["Complexes", k(T`\mathbb{C}`, "complexes"), k("i", "nombre i"), k(T`\overline{z}`, "conjugué", T`\overline{#0}`), k("|z|", "module", T`\left|#0\right|`), k(T`\arg(z)`, "argument", T`\arg\left(#0\right)`), k(T`e^{i\theta}`, "forme exponentielle", "e^{i#0}"), k(T`[2\pi]`, "modulo 2 pi", T`\ \left[2\pi\right]`)],
    ["Arithmétique", k(T`a\mid b`, "divise", T`\mid`), k(T`\nmid`, "ne divise pas"), k(T`a\equiv b\ [n]`, "congru à", T`\equiv #?\ \left[#?\right]`), k(T`a\wedge b`, "PGCD", T`\wedge`)],
    ["Matrices", k(T`\begin{pmatrix}a&b\\c&d\end{pmatrix}`, "matrice 2 × 2", T`\begin{pmatrix}#?&#?\\#?&#?\end{pmatrix}`), k(T`\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix}`, "matrice 3 × 3", T`\begin{pmatrix}#?&#?&#?\\#?&#?&#?\\#?&#?&#?\end{pmatrix}`), k(T`\begin{pmatrix}a&b\end{pmatrix}`, "matrice ligne", T`\begin{pmatrix}#?&#?\end{pmatrix}`), k(T`\begin{pmatrix}a\\b\end{pmatrix}`, "matrice colonne", T`\begin{pmatrix}#?\\#?\end{pmatrix}`), k("M^{-1}", "inverse", "#@^{-1}")],
  ]),
  palette("s-grec", "Lettres grecques", [["", ...["alpha", "beta", "gamma", "delta", "Delta", "varepsilon", "theta", "lambda", "mu", "nu", "pi", "rho", "sigma", "Sigma", "tau", "varphi", "Phi", "omega", "Omega"].map((g) => k("\\" + g, g.replace("var", "")))]], LYCEE),
];

export default {
  menus: [{ id: "operations", libelle: "Opérations", ordre: 15 }],
  outils: [blocTexte, ...operations, titre, programme, calcul, systeme, ...raisonnements, tableauVariations, tableauValeurs, arbre, dessin, ...symboles],
};
