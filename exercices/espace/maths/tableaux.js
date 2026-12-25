// Tableau de valeurs (grille libre) et tableau de signes et de variations.
import { el, ICONES } from "../champs.js";

export const tableauValeurs = {
  id: "tableau", type: "bloc", menu: "tableaux", libelle: "Tableau", icone: ICONES.grille, aide: "Tableau à remplir (valeurs, effectifs…)",
  nouveau: () => ({ cases: [["", "", "", ""], ["", "", "", ""]] }),
  monter(zone, etat, ctx) {
    let cases = etat.cases, champs = [];
    const cadre = el("div", "esp-defile"), boite = el("div", "esp-grille");
    cadre.append(boite);
    const lire = () => ({ cases: champs.map((l) => l.map((c) => c.value ?? c.textContent)) });
    function dessiner() {
      boite.style.gridTemplateColumns = `repeat(${cases[0].length}, minmax(64px, max-content))`;
      champs = cases.map((l, i) => l.map((m, j) => {
        const c = ctx.champ({ latex: m, entree: () => (champs[i][j + 1] ?? champs[i + 1]?.[0])?.focus() });
        c.addEventListener("move-out", (ev) => {
          const [di, dj] = { upward: [-1, 0], downward: [1, 0], forward: [0, 1], backward: [0, -1] }[ev.detail.direction];
          const v = champs[i + di]?.[j + dj];
          if (v) { ev.preventDefault(); v.focus(); }
        });
        return c;
      }));
      boite.replaceChildren(...champs.flat());
    }
    const changer = (f) => () => { cases = f(lire().cases); dessiner(); ctx.signaler(); };
    dessiner();
    zone.append(cadre);
    if (!ctx.lectureSeule) {
      const b = el("div", "esp-actions");
      b.append(
        ctx.bouton("Colonne", changer((c) => c.map((l) => [...l, ""])), { icone: ICONES.plus }), ctx.bouton("Colonne", changer((c) => (c[0].length > 1 ? c.map((l) => l.slice(0, -1)) : c)), { icone: ICONES.moins, aide: "Retirer la dernière colonne" }),
        ctx.bouton("Ligne", changer((c) => [...c, c[0].map(() => "")]), { icone: ICONES.plus }), ctx.bouton("Ligne", changer((c) => (c.length > 1 ? c.slice(0, -1) : c)), { icone: ICONES.moins, aide: "Retirer la dernière ligne" }),
      );
      zone.append(b);
    }
    return { lire, focus: () => champs[0][0].focus() };
  },
};

// État : { n (nombre de valeurs), x: { nom, v: [latex] }, lignes: [
//   { type: "signe", nom, s: [n-1 : "" | "+" | "-"], z: [n : "" | "0" | "||" | "|"] },
//   { type: "variation", nom, f: [n-1 : "" | "m" | "d" | "c"], g: [n latex], d: [n latex], b: [n booléen : double barre] } ] }
const signeVide = (n) => ({ type: "signe", nom: "", s: Array(n - 1).fill(""), z: Array(n).fill("") });
const variationVide = (n) => ({ type: "variation", nom: "", f: Array(n - 1).fill(""), g: Array(n).fill(""), d: Array(n).fill(""), b: Array(n).fill(false) });
const suivant = (liste, v) => liste[(liste.indexOf(v) + 1) % liste.length];
const FLECHES = { m: "M4 36L92 6", d: "M4 6L92 36", c: "M4 21L92 21" };

export const tableauVariations = {
  id: "variations", type: "bloc", menu: "tableaux", libelle: "Signes et variations", icone: ICONES.variations, aide: "Tableau de signes, de variations, ou les deux",
  cles: ["Tle", "PC-Tle"],
  nouveau: () => ({ n: 3, x: { nom: "x", v: ["", "", ""] }, lignes: [signeVide(3), variationVide(3)] }),
  monter(zone, etat, ctx) {
    const e = etat, cadre = el("div", "esp-defile"), boite = el("div", "esp-tv");
    cadre.append(boite);
    const poser = (n, ligne, colonne, etendue = 1) => { n.style.gridRow = ligne; n.style.gridColumn = `${colonne} / span ${etendue}`; boite.append(n); return n; };
    const saisie = (objet, cle, aide) => {
      const c = ctx.champ({ latex: objet[cle], aide: "", change: () => { objet[cle] = c.value; } });
      if (aide) c.setAttribute("aria-label", aide);
      return c;
    };
    // Case qui change à chaque clic
    function cycle(objet, i, valeurs, dessiner, aide) {
      const b = el(ctx.lectureSeule ? "span" : "button", "esp-cycle");
      const maj = () => { b.innerHTML = dessiner(objet[i]); b.classList.toggle("rempli", !!objet[i]); };
      b.maj = maj; b.vider = () => { if (!objet[i]) return false; objet[i] = valeurs[0]; maj(); redessinerSiBesoin(); return true; };
      if (!ctx.lectureSeule) {
        b.type = "button"; b.title = aide; b.setAttribute("aria-label", aide);
        b.addEventListener("click", () => { objet[i] = suivant(valeurs, objet[i]); maj(); redessinerSiBesoin(); ctx.signaler(); });
      }
      maj();
      return b;
    }
    let redessinerSiBesoin = () => {};
    // Hauteur d'une valeur : donnée par la flèche voisine
    function niveaux(l, i) {
      const gauche = { m: "haut", d: "bas", c: "milieu" }[l.f[i - 1]], droite = { m: "bas", d: "haut", c: "milieu" }[l.f[i]];
      const seul = gauche && droite && gauche !== droite ? "milieu" : gauche ?? droite ?? "milieu";
      return { gauche: gauche ?? "milieu", droite: droite ?? "milieu", seul };
    }
    function dessiner() {
      boite.replaceChildren();
      boite.style.gridTemplateColumns = `minmax(56px, max-content) minmax(40px, max-content) repeat(${e.n - 1}, minmax(52px, 1fr) minmax(40px, max-content))`;
      const fond = (ligne) => { const f = el("div", "esp-tv-rang"); poser(f, ligne, 1, 2 * e.n); };
      fond(1);
      poser(saisie(e.x, "nom", "Variable"), 1, 1).classList.add("esp-tv-nom");
      e.x.v.forEach((_, i) => poser(saisie(e.x.v, i, "Valeur de la première ligne"), 1, 2 + 2 * i));
      const aPlacer = [];
      e.lignes.forEach((l, k) => {
        const r = k + 2;
        fond(r);
        const nom = el("div", "esp-tv-nom");
        nom.append(saisie(l, "nom", "Nom de la ligne"));
        if (!ctx.lectureSeule && e.lignes.length > 1) nom.append(ctx.bouton("", () => { e.lignes.splice(k, 1); dessiner(); ctx.signaler(); }, { icone: ICONES.fermer, aide: "Retirer cette ligne", cls: "esp-moins" }));
        poser(nom, r, 1);
        if (l.type === "signe") {
          for (let i = 0; i < e.n; i++) {
            poser(cycle(l.z, i, ["", "0", "||", "|"], (v) => ({ "0": '<i class="esp-barre-v"></i><b>0</b>', "||": '<i class="esp-double"></i>', "|": '<i class="esp-barre-v"></i>' }[v] ?? ""), "Sous la valeur : vide, zéro, double barre ou trait (cliquer)"), r, 2 + 2 * i).classList.add("esp-z");
            if (i < e.n - 1) poser(cycle(l.s, i, ["", "+", "-"], (v) => ({ "+": "+", "-": "−" }[v] ?? ""), "Signe (cliquer)"), r, 3 + 2 * i).classList.add("esp-s");
          }
        } else {
          for (let i = 0; i < e.n; i++) {
            const c = el("div", "esp-tv-valeur");
            const placer = () => { const v = niveaux(l, i); c.dataset.seul = v.seul; c.dataset.gauche = v.gauche; c.dataset.droite = v.droite; };
            aPlacer.push(placer); placer();
            c.classList.toggle("double", !!l.b[i]);
            const g = saisie(l.g, i, "Valeur ou limite"); g.classList.add("gauche");
            c.append(g);
            if (l.b[i]) { const d = saisie(l.d, i, "Limite à droite"); d.classList.add("droite"); c.append(el("i", "esp-double"), d); }
            if (!ctx.lectureSeule) c.append(ctx.bouton("", () => { l.b[i] = !l.b[i]; if (!l.b[i]) l.d[i] = ""; dessiner(); ctx.signaler(); }, { icone: "‖", aide: "Mettre ou enlever une double barre", cls: "esp-bascule" }));
            poser(c, r, 2 + 2 * i);
            if (i < e.n - 1) poser(cycle(l.f, i, ["", "m", "d", "c"], (v) => (v ? `<svg viewBox="0 0 100 42" preserveAspectRatio="none" aria-hidden="true"><path d="${FLECHES[v]}" vector-effect="non-scaling-stroke"/></svg><svg class="esp-pointe ${v}" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 4-8 4" /></svg>` : ""), "Flèche (cliquer)"), r, 3 + 2 * i).classList.add("esp-fleche");
          }
        }
      });
      redessinerSiBesoin = () => aPlacer.forEach((f) => f());
    }
    dessiner();
    zone.append(cadre);
    if (!ctx.lectureSeule) {
      const b = el("div", "esp-actions"), agir = (f) => () => { f(); dessiner(); ctx.signaler(); };
      b.append(
        ctx.bouton("Valeur", agir(() => {
          e.n++; e.x.v.push("");
          for (const l of e.lignes) l.type === "signe" ? (l.s.push(""), l.z.push("")) : (l.f.push(""), l.g.push(""), l.d.push(""), l.b.push(false));
        }), { icone: ICONES.plus, aide: "Ajouter une colonne" }),
        ctx.bouton("Valeur", agir(() => {
          if (e.n <= 2) return;
          e.n--; e.x.v.pop();
          for (const l of e.lignes) l.type === "signe" ? (l.s.pop(), l.z.pop()) : (l.f.pop(), l.g.pop(), l.d.pop(), l.b.pop());
        }), { icone: ICONES.moins, aide: "Retirer la dernière colonne" }),
        ctx.bouton("Ligne de signes", agir(() => e.lignes.push(signeVide(e.n))), { icone: ICONES.plus }),
        ctx.bouton("Ligne de variations", agir(() => e.lignes.push(variationVide(e.n))), { icone: ICONES.plus }),
      );
      zone.append(b);
    }
    return {
      lire: () => structuredClone(e),
      focus: () => boite.querySelectorAll("math-field")[1]?.focus(),
      gommer: (cible) => cible.closest(".esp-cycle")?.vider() ?? false,
    };
  },
};
