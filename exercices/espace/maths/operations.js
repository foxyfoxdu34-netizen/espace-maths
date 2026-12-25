// Opérations posées : une grille vide, un chiffre par case. L'élève place lui-même les nombres, les retenues et les virgules ;
// rien n'est aligné, calculé ni signalé à sa place.
// État : { op : "+" | "-" | "x" | ":", n (colonnes), lignes : [{ k, c : [n textes], s (signe), t (trait dessous), b : [rangs barrés] }],
//          q : { n, lignes } (division : diviseur et quotient) }
// k : "o" nombre de départ, "r" retenues (petites cases), "i" ligne intermédiaire, "s" résultat, "d" ligne d'une division
import { el, ICONES } from "../champs.js";

const ligne = (k, n, plus = {}) => ({ k, c: Array(n).fill(""), ...plus });
const DEPART = {
  "+": () => ({ op: "+", n: 6, lignes: [ligne("r", 6), ligne("o", 6), ligne("o", 6, { s: "+", t: true }), ligne("s", 6)] }),
  "-": () => ({ op: "-", n: 6, lignes: [ligne("r", 6), ligne("o", 6), ligne("r", 6), ligne("o", 6, { s: "−", t: true }), ligne("s", 6)] }),
  x: () => ({ op: "x", n: 6, lignes: [ligne("r", 6), ligne("o", 6), ligne("o", 6, { s: "×", t: true }), ligne("s", 6)] }),
  ":": () => ({ op: ":", n: 6, lignes: [ligne("o", 6), ...Array.from({ length: 4 }, () => ligne("d", 6))], q: { n: 5, lignes: [ligne("o", 5, { t: true }), ligne("o", 5)] } }),
};
const NOMS = { o: "nombre", r: "retenue", i: "ligne intermédiaire", s: "résultat", d: "calcul de la division" };

const operation = {
  id: "operation", type: "bloc", libelle: "Opération posée",
  nouveau: DEPART["+"],
  monter(zone, etat, ctx) {
    const e = etat;
    let active = null; // { g (grille), l (ligne), j }
    const cadre = el("div", "esp-defile"), boite = el("div", `esp-op${e.op === ":" ? " esp-op-division" : ""}`);
    cadre.append(boite);
    zone.append(cadre);
    const grilles = () => [e, ...(e.q ? [e.q] : [])];
    const caseDe = (g, l, j) => boite.querySelector(`[data-p="${grilles().indexOf(g)}.${g.lignes.indexOf(l)}.${j}"]`);
    function viser(g, i, j) { const c = g.lignes[i] && caseDe(g, g.lignes[i], j); if (c) { c.focus(); c.select(); } return !!c; }

    // Dans la copie relue, une ligne de retenues restée vide ne s'affiche pas
    const vide = (l) => ctx.lectureSeule && l.k === "r" && !l.c.some(Boolean);

    function dessiner() {
      boite.replaceChildren(...grilles().map((g, rang) => {
        const table = el("div", "esp-op-grille");
        // Première colonne : le signe, ou le mot « Retenues » devant les petites cases
        const marge = !rang && (e.op !== ":" || g.lignes.some((l) => l.k === "r"));
        if (rang && e.lignes[0].k === "r" && !vide(e.lignes[0])) table.classList.add("esp-op-decale");
        table.style.gridTemplateColumns = `${marge ? "3em " : ""}repeat(${g.n}, var(--esp-op-case))`;
        g.lignes.forEach((l, i) => {
          if (vide(l)) return;
          const petit = l.k === "r" ? " petit" : "", trait = l.t ? " trait" : "";
          if (marge) table.append(el("span", `esp-op-signe${petit}${trait}`, l.k === "r" ? "Retenues" : l.s ?? ""));
          l.c.forEach((v, j) => {
            const cls = `esp-op-case${petit}${trait}${l.b?.includes(j) ? " barre" : ""}`;
            if (ctx.lectureSeule) { table.append(el("span", cls, v)); return; }
            const c = el("input", cls);
            c.value = v; c.dataset.p = `${rang}.${i}.${j}`;
            c.type = "text"; c.inputMode = "decimal"; c.autocomplete = "off"; c.maxLength = 3;
            c.setAttribute("aria-label", `${NOMS[l.k]}, ligne ${i + 1}, colonne ${j + 1}`);
            c.addEventListener("focus", () => { active = { g, l, j }; });
            c.addEventListener("input", () => saisir(g, l, i, j, c));
            c.addEventListener("keydown", (ev) => {
              const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[ev.key];
              if (d && !ev.ctrlKey && !ev.metaKey) { ev.preventDefault(); viser(g, i + d[0], j + d[1]); }
              else if (ev.key === "Enter") { ev.preventDefault(); viser(g, i + 1, j); }
              else if (ev.key === "Backspace" && !c.value) { ev.preventDefault(); const k = j - sens(l); if (viser(g, i, k)) poser(g, l, k, ""); }
            });
            table.append(c);
          });
        });
        return table;
      }));
    }
    // Un nombre s'écrit de gauche à droite, une retenue ou un résultat colonne par colonne vers la gauche
    const sens = (l) => (l.k === "o" || l.k === "d" ? 1 : -1);
    function poser(g, l, j, v) { l.c[j] = v; const c = caseDe(g, l, j); if (c) c.value = v; ctx.signaler(); }
    function saisir(g, l, i, j, c) {
      const avant = l.c[j], t = c.value.replace(/\./g, ","), chiffres = t.replace(/\D/g, "");
      const neuf = [...chiffres].find((x, k) => chiffres.length > 1 && (x !== avant[0] || k)) ?? chiffres[0] ?? "";
      const virgule = l.k !== "r" && t.includes(",");
      // Une virgule tapée dans la case vide qui suit un chiffre va à ce chiffre
      if (virgule && !neuf && !avant && sens(l) > 0 && /^\d$/.test(l.c[j - 1] ?? "")) { c.value = ""; poser(g, l, j - 1, l.c[j - 1] + ","); return; }
      if (!t && l.b) { l.b = l.b.filter((x) => x !== j); c.classList.remove("barre"); }
      poser(g, l, j, neuf + (virgule ? "," : ""));
      if (chiffres && neuf && l.k !== "r") viser(g, i, j + sens(l));
    }
    // Bouton « Retenue » : va à la petite case au-dessus du chiffre choisi, et ajoute la ligne de petites cases si elle manque
    function retenue() {
      const l = active?.g === e ? active.l : null, j = l ? Math.min(active.j, e.n - 1) : e.n - 1;
      let i = 0;
      if (l?.k === "r") i = e.lignes.indexOf(l);
      else if (e.op === ":" || (e.op === "-" && l?.k === "o")) i = l ? e.lignes.indexOf(l) : 0;
      else if (e.op === "x" && (l?.k === "i" || l?.k === "s")) i = Math.max(0, e.lignes.findIndex((x) => x.k === "i"));
      if (e.lignes[i].k !== "r") {
        if (e.lignes[i - 1]?.k === "r") i--;
        else { e.lignes.splice(i, 0, ligne("r", e.n)); dessiner(); ctx.signaler(); }
      }
      viser(e, i, j);
    }
    const changer = (f) => () => { f(); dessiner(); ctx.signaler(); if (active && active.g.lignes.includes(active.l)) viser(active.g, active.g.lignes.indexOf(active.l), Math.min(active.j, active.g.n - 1)); };

    dessiner();
    if (!ctx.lectureSeule) {
      const droite = e.op === ":", b = el("div", "esp-actions"), plus = { icone: ICONES.plus }, moins = { icone: ICONES.moins };
      const inserer = (l, avant) => { const i = e.lignes.findIndex(avant); e.lignes.splice(i < 0 ? e.lignes.length : i, 0, l); };
      if (e.op === "+") b.append(ctx.bouton("Nombre", changer(() => { const o = e.lignes.findLast((l) => l.k === "o"); delete o.t; e.lignes.splice(e.lignes.indexOf(o) + 1, 0, ligne("o", e.n, { s: "+", t: true })); }), { ...plus, aide: "Ajouter un nombre à l'addition" }));
      if (e.op === "x") b.append(ctx.bouton("Ligne", changer(() => {
        const inter = e.lignes.filter((l) => l.k === "i");
        for (const l of inter) delete l.t;
        inserer(ligne("i", e.n, inter.length ? { s: "+", t: true } : { t: true }), (l) => l.k === "s");
      }), { ...plus, aide: "Ajouter une ligne de calcul avant le résultat" }));
      if (e.op === ":") b.append(ctx.bouton("Ligne", changer(() => e.lignes.push(ligne("d", e.n))), { ...plus, aide: "Ajouter une ligne en bas" }));
      b.append(
        ctx.bouton("Retenue", retenue, { icone: ICONES.plus, aide: "Écrire une retenue dans la petite case au-dessus du chiffre choisi" }),
        // Division : le dividende part de la gauche, on élargit à droite ; sinon à gauche
        ctx.bouton("Colonne", changer(() => {
          for (const l of e.lignes) { droite ? l.c.push("") : l.c.unshift(""); if (!droite && l.b) l.b = l.b.map((j) => j + 1); }
          e.n++; if (!droite && active?.g === e) active.j++;
        }), { ...plus, aide: `Ajouter une colonne à ${droite ? "droite" : "gauche"}` }),
        ctx.bouton("Colonne", changer(() => {
          if (e.n < 3 || e.lignes.some((l) => l.c.at(droite ? -1 : 0))) return;
          for (const l of e.lignes) { droite ? l.c.pop() : l.c.shift(); if (l.b) l.b = l.b.map((j) => (droite ? j : j - 1)).filter((j) => j >= 0 && j < l.c.length); }
          e.n--; if (!droite && active?.g === e) active.j = Math.max(0, active.j - 1);
        }), { ...moins, aide: `Retirer la ${droite ? "dernière" : "première"} colonne, si elle est vide` }),
        ctx.bouton("Barrer", changer(() => { if (!active) return; const { l, j } = active, t = new Set(l.b); t.has(j) ? t.delete(j) : t.add(j); l.b = [...t]; }), { aide: "Barrer ou débarrer le chiffre choisi" }),
      );
      if (e.op === ":") b.append(ctx.bouton("Trait", changer(() => { if (active?.g === e) active.l.t = !active.l.t; }), { aide: "Tracer ou retirer un trait sous la ligne choisie" }));
      zone.append(b);
    }
    return {
      lire: () => structuredClone(e),
      focus: () => boite.querySelector("input:not(.petit)")?.focus(),
      gommer(cible) {
        const [r, i, j] = (cible.dataset?.p ?? "").split(".").map(Number);
        const l = grilles()[r]?.lignes[i];
        if (!l || (!l.c[j] && !l.b?.includes(j))) return false;
        l.b = (l.b ?? []).filter((x) => x !== j);
        l.c[j] = ""; cible.value = ""; cible.classList.remove("barre");
        return true;
      },
    };
  },
};

const poser = (id, op, libelle, icone) => ({ id, type: "modele", menu: "operations", libelle, icone, aide: `Poser une ${libelle.toLowerCase()}`, get blocs() { return [{ id: "operation", etat: DEPART[op]() }]; } });
export const operations = [
  operation,
  poser("op-addition", "+", "Addition", "+"), poser("op-soustraction", "-", "Soustraction", "−"),
  poser("op-multiplication", "x", "Multiplication", "×"), poser("op-division", ":", "Division", "÷"),
];
