// Axe partagé en zones par des valeurs : diagramme de prédominance, zones de virage, domaines de longueurs d'onde…
import { el, atelier } from "./commun.js";
import { creerLigne, clavier, ligneHtml } from "./ligne.js";

const NEUF = { nom: [], bornes: [[]], zones: [[], []] };

export function apercu(etat) {
  const e = { ...NEUF, ...(etat ?? {}) };
  const z = e.zones.map((v, i) => (i ? '<div class="opc-borne"></div>' : "") + `<div class="opc-zone">${ligneHtml(v)}</div>`).join("");
  const b = e.zones.map((_, i) => (i ? `<span style="width:0;display:flex;justify-content:center;white-space:nowrap">${ligneHtml(e.bornes[i - 1], "maths")}</span>` : "") + '<span style="min-width:130px"></span>').join("");
  return `<div class="opc-apercu"><div class="opc-axe">${z}<div class="opc-pointe"></div>&nbsp;${ligneHtml(e.nom, "chimie")}</div><div class="opc-bornes">${b}</div></div>`;
}

export function creer(zone, etat, options = {}) {
  const a = atelier(zone, etat, NEUF, "Axe à zones", options);
  const touches = clavier(a), corps = el("div", { class: "opc-corps opc-defile" });
  a.redessiner = () => {
    a.lignes.length = 0;
    const cellule = (valeur, mode, nom, indication, poser) => { const l = creerLigne({ valeur, mode, nom, indication, surChange: (v) => { poser(v); a.valider(nom); }, surActif: (k) => touches.activer(k, mode) }); a.lignes.push(l); return l.noeud; };
    const axe = el("div", { class: "opc-axe" }), bornes = el("div", { class: "opc-bornes" }), LARG = "170px";
    a.e.zones.forEach((v, i) => {
      if (i) {
        axe.append(el("div", { class: "opc-borne" }));
        bornes.append(el("span", { style: "width:0;display:flex;justify-content:center;z-index:1" }, cellule(a.e.bornes[i - 1], "maths", `Valeur ${i}`, "valeur", (n) => { a.e.bornes[i - 1] = n; })));
      }
      axe.append(el("div", { class: "opc-zone", style: `width:${LARG}` }, cellule(v, "chimie", `Zone ${i + 1}`, "zone", (n) => { a.e.zones[i] = n; })));
      bornes.append(el("span", { style: `width:${LARG};flex:none` }));
    });
    axe.append(el("div", { class: "opc-pointe" }), el("span", { style: "align-self:flex-end;margin:0 0 -14px 8px" }, cellule(a.e.nom, "chimie", "Nom de l'axe", "axe", (n) => { a.e.nom = n; })));
    corps.replaceChildren(axe, bornes);
    touches.activer(a.lignes[0], "chimie");
  };
  a.barre.append(
    el("button", { onclick: () => { if (a.e.bornes.length < 6) { a.e.bornes.push([]); a.e.zones.push([]); a.valider(); a.redessiner(); } } }, "+ Zone"),
    el("button", { onclick: () => { if (a.e.bornes.length > 1) { a.e.bornes.pop(); a.e.zones.pop(); a.valider(); a.redessiner(); } } }, "− Zone"), a.finBarre);
  a.boite.append(corps, touches);
  a.redessiner();
  return a.outil;
}
