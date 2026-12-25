// Équations chimiques, demi-équations électroniques et équations nucléaires, ligne par ligne. Rien n'est équilibré ni vérifié.
import { el, esc, atelier, menu } from "./commun.js";
import { creerLigne, clavier, ligneHtml, estVide } from "./ligne.js";

const NEUF = { lignes: [{ nom: "", v: [] }] };
const MODELES = [
  ["Une équation", [""]],
  ["Deux demi-équations et un bilan", ["Demi-équation 1", "Demi-équation 2", "Bilan"]],
  ["Plusieurs étapes", ["Étape 1", "Étape 2", "Étape 3"]],
];

export function apercu(etat) {
  const l = (etat?.lignes ?? []).filter((x) => !estVide(x.v));
  if (!l.length) return `<p class="opc-vide">Aucune équation écrite.</p>`;
  return `<div class="opc-apercu">${l.map((x) => `<div class="opc-eq">${x.nom ? `<span>${esc(x.nom)}</span>` : ""}${ligneHtml(x.v)}</div>`).join("")}</div>`;
}

export function creer(zone, etat, options = {}) {
  const a = atelier(zone, etat, NEUF, "Équation chimique", options);
  const corps = el("div", { class: "opc-corps" }), touches = clavier(a, { noyaux: true });
  const ajouter = (i, nom = "") => { a.e.lignes.splice(i, 0, { nom, v: [] }); a.valider(); a.redessiner(); a.lignes[i].focus(); };
  a.redessiner = () => {
    a.lignes.length = 0;
    corps.replaceChildren(...a.e.lignes.map((x, i) => {
      const l = creerLigne({
        valeur: x.v, nom: x.nom || `Équation ${i + 1}`, indication: "Écris ton équation ici",
        surChange: (v) => { x.v = v; a.valider("ligne" + i); }, surEntree: () => ajouter(i + 1), surActif: (k) => touches.activer(k),
      });
      a.lignes.push(l);
      return el("div", { class: "opc-eq" }, el("span", {}, x.nom || `${i + 1}.`), l.noeud,
        a.e.lignes.length > 1 && el("button", { title: "Supprimer cette ligne", "aria-label": "Supprimer cette ligne", onclick: () => { a.e.lignes.splice(i, 1); a.valider(); a.redessiner(); } }, "×"));
    }));
    if (a.lignes[0]) touches.activer(a.lignes[0]);
  };
  a.barre.append(
    menu(a, "Modèle", (v, fermer) => v.append(el("div", { class: "opc-liste" }, ...MODELES.map(([nom, l]) => el("button", {
      onclick: () => { const ecrites = a.e.lignes.filter((x) => !estVide(x.v)); a.e.lignes = [...ecrites, ...l.map((n) => ({ nom: n, v: [] }))]; a.valider(); fermer(); a.redessiner(); a.lignes[ecrites.length].focus(); },
    }, nom)))), "Lignes prêtes à remplir"),
    el("button", { onclick: () => ajouter(a.e.lignes.length) }, "+ Ligne"), a.finBarre);
  a.boite.append(corps, touches);
  a.redessiner();
  return a.outil;
}
