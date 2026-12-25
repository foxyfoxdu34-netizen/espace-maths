// Ligne d'écriture chimique ou mathématique : lettres droites ou italiques, indices, exposants, A et Z d'un noyau.
// Valeur = suite de morceaux [texte, style]. Styles : 0 ligne, 1 exposant, -1 indice, 2 nombre A (haut gauche), -2 nombre Z (bas gauche).
import { el, esc, menu } from "./commun.js";

const versCar = (v) => (v ?? []).flatMap(([t, s]) => [...t].map((c) => [c, s]));
const versMorceaux = (cars) => cars.reduce((l, [c, s]) => { const d = l[l.length - 1]; if (d && d[1] === s) d[0] += c; else l.push([c, s]); return l; }, []);
export const estVide = (v) => !v?.some(([t]) => t.trim());
export const enTexte = (v) => (v ?? []).map(([t]) => t).join("");

const CURSEUR = '<span class="opc-curseur"></span>';
// Rendu HTML ; pos = position du curseur (absent en lecture seule), style = style de la prochaine frappe
function rendre(cars, mode, pos = -1, style = 0, saisie = false) {
  const morceaux = [];
  const mettre = (s, h) => { const d = morceaux[morceaux.length - 1]; if (d && d.s === s) d.h += h; else morceaux.push({ s, h }); };
  cars.forEach(([c, s], i) => {
    if (i === pos) mettre(style, CURSEUR);
    const t = esc(c);
    const h = mode === "maths" && s === 0 && /\p{L}/u.test(c) ? `<i>${t}</i>` : t;
    mettre(s, saisie ? `<span data-i="${i}">${h}</span>` : h);
  });
  if (pos === cars.length) mettre(style, CURSEUR);
  let html = "";
  for (let i = 0; i < morceaux.length; i++) {
    const { s, h } = morceaux[i];
    if (Math.abs(s) === 2) {
      let A = "", Z = "";
      const premier = s;
      for (; i < morceaux.length && Math.abs(morceaux[i].s) === 2; i++) {
        if (morceaux[i].s === 2 && (Z && premier === 2)) break; // un nouveau A après un Z : autre noyau
        morceaux[i].s === 2 ? (A += morceaux[i].h) : (Z += morceaux[i].h);
      }
      i--;
      const creux = pos >= 0;
      html += `<span class="opc-az"><span${A || !creux ? "" : ' class="opc-creux"'}>${A || "&nbsp;"}</span><span${Z || !creux ? "" : ' class="opc-creux"'}>${Z || "&nbsp;"}</span></span>`;
    } else html += s === 1 ? `<sup>${h}</sup>` : s === -1 ? `<sub>${h}</sub>` : h;
  }
  return html;
}
export const ligneHtml = (v, mode = "chimie") => `<span class="opc-rendu">${rendre(versCar(v), mode)}</span>`;

// Étiquette SVG (indices et exposants seulement)
export function ligneTspans(v) {
  let bas = 0;
  const s = (v ?? []).map(([t, st]) => {
    const y = st === 1 ? -5 : st === -1 ? 4 : 0, d = y - bas;
    bas = y;
    return `<tspan${d ? ` dy="${d}"` : ""}${st ? ' font-size="11"' : ""}>${esc(t)}</tspan>`;
  });
  return s.join("");
}

const TEX = { "→": "\\rightarrow ", "⇄": "\\rightleftarrows ", "−": "-", "×": "\\times ", "·": "\\cdot ", "≤": "\\leq ", "≥": "\\geq ", "≈": "\\approx ", "γ": "\\gamma ", "α": "\\alpha ", "β": "\\beta ", "ξ": "\\xi ", "ν": "\\nu ", "\u0305": "", "%": "\\%", " ": "\\ ", "_": "\\_", "{": "\\{", "}": "\\}", "#": "\\#", "&": "\\&", "$": "\\$", "\\": "\\backslash ", "^": "\\hat{}", "~": "\\sim " };
export function ligneLatex(v, mode = "chimie") {
  const t = (x) => [...x].map((c) => TEX[c] ?? c).join("");
  const c = (v ?? []).map(([x, s]) => (s === 1 ? `^{${t(x)}}` : s === -1 ? `_{${t(x)}}` : s === 2 ? `{}^{${t(x)}}` : s === -2 ? `_{${t(x)}}` : t(x))).join("");
  return mode === "chimie" ? `\\mathrm{${c}}` : c;
}

const VIDE = "\u200b\u200b";
// options : { valeur, mode: "chimie" | "maths" | "texte", nom, indication, surChange(v), surEntree(), surActif(ligne) }
export function creerLigne({ valeur, mode = "chimie", nom, indication = "", surChange, surEntree, surActif }) {
  let cars = versCar(valeur), pos = cars.length, force = null; // force : style choisi par l'élève (null = automatique)
  const rendu = el("span", { class: "opc-rendu" });
  const champ = el("input", { class: "opc-saisie", type: "text", "aria-label": nom, autocomplete: "off", autocapitalize: "none", autocorrect: "off", spellcheck: "false" });
  if (matchMedia("(pointer: coarse)").matches) champ.inputMode = "none"; // sur tablette, le clavier de l'outil suffit ; « abc » ouvre celui de l'appareil
  const noeud = el("span", { class: "opc-ligne" }, rendu, champ);
  const actif = () => document.activeElement === champ;
  const styleCourant = () => force ?? 0;

  const vider = () => { champ.value = VIDE; try { champ.setSelectionRange(1, 1); } catch {} };
  const afficher = () => {
    rendu.innerHTML = cars.length || actif() ? rendre(cars, mode, actif() ? pos : -1, styleCourant(), true) : `<span class="opc-indic">${esc(indication)}</span>`;
    champ.setAttribute("aria-valuetext", cars.map(([c]) => c).join(""));
    ligne.surStyle?.(force);
    const c = rendu.querySelector(".opc-curseur");
    if (c && noeud.scrollWidth > noeud.clientWidth) noeud.scrollLeft = c.offsetLeft - noeud.clientWidth / 2;
  };
  const change = () => { afficher(); surChange?.(versMorceaux(cars)); };
  const poser = (c, s) => { cars.splice(pos, 0, [c, s]); pos++; };
  const espace = () => { if (pos && cars[pos - 1][0] !== " ") poser(" ", 0); };
  const operateur = (c) => { force = null; espace(); poser(c, 0); poser(" ", 0); };

  function taper(c) {
    if (c === "\n") return;
    if (mode === "texte") return poser(c, 0);
    if (c === "^") { force = force === 1 ? null : 1; return; }
    if (c === "_") { force = force === -1 ? null : -1; return; }
    if (c === " ") { if (force !== null) force = null; else espace(); return; }
    if (c === "*") c = "×";
    if (c === "-") c = "−";
    if (mode === "maths") {
      if (force !== null && (/[=<>≤≥≈→]/.test(c) || (force === -1 && /[+−×/]/.test(c)))) force = null;
      if (c === "−" && force === null && pos && !/[ (=×/]/.test(cars[pos - 1][0])) return operateur(c);
      if ("=≈≤≥<>→".includes(c) || (c === "+" && force === null)) return operateur(c);
      return poser(c, styleCourant());
    }
    if (c === "=" || c === "→" || c === "⇄") return operateur(c);
    if (c === ">") return operateur("→");
    if (c === "<") return operateur("⇄");
    if (force !== null) {
      if (/[\d+−]/.test(c)) { poser(c, force); if (force === 1 && c !== "−" && !/\d/.test(c)) force = null; else if (force === 1 && c === "−") force = null; return; }
      force = null;
    }
    const av = cars[pos - 1];
    const colle = av && (av[1] === -1 || (av[1] === 0 && /[\p{L})\]]/u.test(av[0])));
    if (/\d/.test(c)) return poser(c, colle ? -1 : 0);
    if (c === "+") return operateur("+");
    if (c === "−") return poser(c, colle ? 1 : 0);
    poser(c, 0);
  }
  const effacer = () => { if (force !== null && Math.abs(force) === 2 && !(pos && Math.abs(cars[pos - 1][1]) === 2)) { force = null; afficher(); } else if (pos) { cars.splice(--pos, 1); change(); } };
  const bouger = (p) => { force = null; pos = Math.max(0, Math.min(cars.length, p)); afficher(); };

  const ligne = {
    noeud,
    champ,
    valeur: () => versMorceaux(cars),
    focus: () => champ.focus({ preventScroll: true }),
    taper(t) { for (const c of t) taper(c); change(); },
    // Morceaux tout prêts choisis sur le clavier : [["Na", 0], ["+", 1]]
    placer(v) { force = null; for (const [c, s] of versCar(v)) poser(c, s); change(); },
    operateur(c) { operateur(c); change(); },
    style(s) { force = force === s ? null : s; afficher(); },
    effacer,
    gauche: () => bouger(pos - 1),
    droite: () => bouger(pos + 1),
    // Gomme de l'espace de travail : efface le caractère sous le pointeur
    gommer(x, y) {
      for (const n of rendu.querySelectorAll("[data-i]")) {
        const b = n.getBoundingClientRect();
        if (x < b.left - 1 || x > b.right + 1 || y < b.top - 3 || y > b.bottom + 3) continue;
        const i = Number(n.dataset.i);
        cars.splice(i, 1);
        if (pos > i) pos--;
        change();
        return true;
      }
      return false;
    },
    clavierAppareil() { champ.inputMode = champ.inputMode === "none" ? "text" : "none"; champ.blur(); champ.focus(); return champ.inputMode !== "none"; },
    surStyle: null,
  };

  champ.addEventListener("focus", () => { vider(); afficher(); surActif?.(ligne); });
  champ.addEventListener("blur", () => { force = null; afficher(); });
  champ.addEventListener("keydown", (ev) => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const f = {
      Backspace: effacer,
      Delete: () => { if (pos < cars.length) { cars.splice(pos, 1); change(); } },
      ArrowLeft: () => bouger(pos - 1), ArrowRight: () => bouger(force !== null ? pos : pos + 1),
      Home: () => bouger(0), End: () => bouger(cars.length),
      ArrowUp: mode !== "texte" && (() => ligne.style(Math.abs(force) === 2 ? 2 : 1)),
      ArrowDown: mode !== "texte" && (() => ligne.style(Math.abs(force) === 2 ? -2 : -1)),
      Enter: () => surEntree?.(),
    }[ev.key];
    if (!f) return;
    ev.preventDefault();
    f();
  });
  champ.addEventListener("input", (ev) => {
    if (ev.isComposing && /^[\^¨`´~]$/.test(ev.data ?? "")) return; // accent en attente (clavier français)
    const t = champ.value.replace(/\u200b/g, ""), manque = champ.value.length - t.length < 2;
    vider();
    if (t) ligne.taper(t.normalize("NFC").replace(/â/g, "^a").replace(/ê/g, "^e"));
    else if (manque) effacer();
  });
  champ.addEventListener("compositionend", () => { const t = champ.value.replace(/\u200b/g, ""); vider(); if (t) ligne.taper(t); });
  // Placer le curseur là où l'on touche
  noeud.addEventListener("pointerup", (ev) => {
    const s = [...rendu.querySelectorAll("[data-i]")];
    if (!s.length) return;
    let meilleur = null;
    for (const x of s) {
      const b = x.getBoundingClientRect(), d = Math.abs(ev.clientX - (b.left + b.width / 2)) + 0.4 * Math.abs(ev.clientY - (b.top + b.height / 2));
      if (!meilleur || d < meilleur.d) meilleur = { d, i: Number(x.dataset.i) + (ev.clientX > b.left + b.width / 2 ? 1 : 0) };
    }
    bouger(meilleur.i);
  });
  afficher();
  return ligne;
}

const touche = (html, titre, action) => el("button", { html: `<span>${html}</span>`, title: titre, "aria-label": titre, onpointerdown: (ev) => ev.preventDefault(), onclick: action });
const FREQUENTS = ["H", "C", "N", "O", "S", "P", "Na", "Cl"];
// Tous les éléments sont proposés, dans l'ordre du tableau périodique, sans nom ni numéro : aucun indice.
const ELEMENTS = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf".split(" ");
const CHARGES = ["+", "−", "2+", "2−", "3+", "3−"];

// Clavier commun à toutes les lignes d'un outil ; il écrit dans la dernière ligne active.
export function clavier(a, { mode = "chimie", noyaux = false } = {}) {
  let active = null, courant = mode;
  const n = el("div", { class: "opc-clavier", role: "group", "aria-label": "Clavier" });
  const faire = (f) => () => { if (!active) return; if (document.activeElement !== active.champ) active.focus(); f(active); };
  const groupe = (...b) => el("span", {}, ...b);
  const styles = {};
  const bStyle = (s, html, titre) => (styles[s] = touche(html, titre, faire((l) => l.style(s))));
  const chiffres = () => groupe(..."0123456789".split("").map((c) => touche(c, c, faire((l) => l.taper(c)))));
  const nav = () => groupe(touche("←", "Curseur à gauche", faire((l) => l.gauche())), touche("→|", "Curseur à droite, ou sortir de l'indice", faire((l) => l.droite())), touche("⌫", "Effacer le caractère précédent", faire((l) => l.effacer())), touche("abc", "Clavier de l'appareil", faire((l) => l.clavierAppareil())));
  const lettres = (noms) => menu(a, "Lettres", (v) => {
    v.append(el("div", { class: "opc-grille" }, ...noms.map((c) => touche(esc(c), c, faire((l) => l.placer([[c, 0]]))))));
  });
  function construire() {
    n.replaceChildren();
    for (const k in styles) delete styles[k];
    if (courant === "texte") return n.append(nav());
    if (courant === "chimie") {
      n.append(
        groupe(...FREQUENTS.map((x) => touche(x, x, faire((l) => l.placer([[x, 0]]))))),
        menu(a, "Éléments", (v) => v.append(el("div", { class: "opc-grille" }, ...ELEMENTS.map((x) => touche(x, x, faire((l) => l.placer([[x, 0]]))))))),
        lettres([..."ABDEGKLMQRTXYZabcdefghijklmnopqrstuvwxyz", "α", "β", "γ", "ν"]),
        groupe(touche("(", "Parenthèse ouvrante", faire((l) => l.taper("("))), touche(")", "Parenthèse fermante", faire((l) => l.taper(")")))),
        chiffres(),
        groupe(bStyle(-1, "x<sub>2</sub>", "Indice (flèche bas)"), bStyle(1, "x<sup>2</sup>", "Exposant (flèche haut)")),
        menu(a, "Charges", (v) => v.append(el("div", { class: "opc-grille" }, ...CHARGES.map((c) => touche(`X<sup>${c}</sup>`, "Charge " + c, faire((l) => l.placer([[c, 1]]))))))),
        groupe(touche("+", "Plus, entre deux espèces", faire((l) => l.operateur("+"))), touche("→", "Flèche simple", faire((l) => l.operateur("→"))), touche("⇄", "Double flèche", faire((l) => l.operateur("⇄"))), touche("=", "Signe égal", faire((l) => l.operateur("=")))),
        menu(a, "États", (v) => v.append(el("div", { class: "opc-grille" }, ...["(s)", "(l)", "(g)", "(aq)"].map((c) => touche(c, c, faire((l) => l.placer([[c, 0]]))))))),
        touche("e<sup>−</sup>", "Électron", faire((l) => l.placer([["e", 0], ["−", 1]]))),
        touche("–", "Liaison dans une formule semi-développée", faire((l) => l.placer([["–", 0]]))),
      );
      if (noyaux) n.append(groupe(bStyle(2, "<sup>A</sup>X", "Nombre en haut à gauche du symbole"), bStyle(-2, "<sub>Z</sub>X", "Nombre en bas à gauche du symbole")));
    } else {
      n.append(
        chiffres(),
        groupe(...["n", "x", "c", "V", ",", "(", ")"].map((c) => touche(/[a-zV]/.test(c) ? `<i>${c}</i>` : c, c, faire((l) => l.taper(c))))),
        lettres([..."abdefghijklmopqrstuvwyzABCDEFGHIJKLMNOPQRSTUWXYZ", "α", "β", "θ", "λ", "ξ", "ρ", "σ", "τ", "φ", "ω", "Δ", "′"]),
        groupe(...[["+", "+"], ["−", "-"], ["×", "×"], ["/", "/"], ["=", "="]].map(([s, c]) => touche(s, s, faire((l) => l.taper(c))))),
        groupe(bStyle(-1, "x<sub>i</sub>", "Indice (flèche bas)"), bStyle(1, "x<sup>2</sup>", "Exposant (flèche haut)"), touche("×10<sup>n</sup>", "Fois dix puissance", faire((l) => { l.taper("×10"); l.style(1); }))),
        menu(a, "Signes", (v) => v.append(el("div", { class: "opc-grille" }, ...["≈", "<", ">", "≤", "≥", "·", "%", "°"].map((c) => touche(esc(c), c, faire((l) => l.taper(c))))))),
      );
    }
    n.append(nav());
  }
  construire();
  n.activer = (l, m = mode) => {
    active = l;
    if (m !== courant) { courant = m; construire(); }
    l.surStyle = (s) => { for (const k in styles) styles[k].setAttribute("aria-pressed", String(s === Number(k))); };
    l.surStyle(null);
  };
  return n;
}
