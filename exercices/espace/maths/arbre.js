// Arbre pondéré. État : { racine: { enfants: [{ p, n, enfants: […] }] } } (p : sur la branche, n : au bout).
import { el, ICONES } from "../champs.js";

const noeud = () => ({ p: "", n: "", enfants: [] });
export const arbre = {
  id: "arbre", type: "bloc", menu: "figures", libelle: "Arbre", icone: ICONES.arbre, aide: "Arbre à compléter",
  nouveau: () => ({ racine: { enfants: [noeud(), noeud()] } }),
  monter(zone, etat, ctx) {
    const racine = etat.racine, cadre = el("div", "esp-defile"), boite = el("div", "esp-arbre");
    const traits = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    cadre.append(boite); zone.append(cadre);
    let liens = [];
    function branche(d, parent, depart) {
      const r = el("div", "esp-branche");
      const saisie = (cle, aide, cls) => { const c = ctx.champ({ latex: d[cle], change: () => { d[cle] = c.value; tracer(); } }); c.setAttribute("aria-label", aide); c.classList.add(cls); return c; };
      const bout = el("div", "esp-noeud");
      const p = saisie("p", "Sur la branche", "esp-proba");
      bout.append(saisie("n", "Au bout de la branche", "esp-issue"));
      if (!ctx.lectureSeule) bout.append(
        ctx.bouton("", () => { d.enfants.push(noeud()); if (d.enfants.length === 1) d.enfants.push(noeud()); refaire(); }, { icone: ICONES.plus, aide: "Ajouter des branches ici", cls: "esp-moins" }),
        ctx.bouton("", () => { if (parent === racine && racine.enfants.length === 1) return; parent.enfants.splice(parent.enfants.indexOf(d), 1); refaire(); }, { icone: ICONES.fermer, aide: "Retirer cette branche", cls: "esp-moins" }));
      liens.push([depart, bout, p]);
      r.append(p, bout);
      if (d.enfants.length) r.append(enfants(d, bout));
      return r;
    }
    function enfants(d, depart) {
      const c = el("div", "esp-enfants");
      c.append(...d.enfants.map((x) => branche(x, d, depart)));
      return c;
    }
    function dessiner() {
      liens = [];
      const origine = el("div", "esp-origine");
      if (!ctx.lectureSeule) origine.append(ctx.bouton("", () => { racine.enfants.push(noeud()); refaire(); }, { icone: ICONES.plus, aide: "Ajouter une branche au départ", cls: "esp-moins" }));
      boite.replaceChildren(traits, origine, enfants(racine, origine));
      tracer();
    }
    function refaire() { dessiner(); ctx.signaler(); }
    function tracer() {
      const b = boite.getBoundingClientRect();
      if (!b.width) return;
      traits.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
      traits.innerHTML = liens.map(([de, vers]) => {
        const a = de.getBoundingClientRect(), z = vers.getBoundingClientRect();
        return `<path d="M${a.right - b.left} ${a.top + a.height / 2 - b.top}L${z.left - b.left} ${z.top + z.height / 2 - b.top}"/>`;
      }).join("");
    }
    traits.setAttribute("aria-hidden", "true");
    dessiner();
    const ro = new ResizeObserver(() => requestAnimationFrame(tracer));
    ro.observe(boite);
    return { lire: () => ({ racine: structuredClone(racine) }), focus: () => boite.querySelector("math-field").focus(), demonter: () => ro.disconnect() };
  },
};
