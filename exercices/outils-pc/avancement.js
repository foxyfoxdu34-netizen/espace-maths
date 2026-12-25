// Tableau d'avancement vide : l'élève choisit le nombre d'espèces et d'états, et remplit toutes les cases.
import { el, esc, atelier, boutonVider } from "./commun.js";
import { creerLigne, clavier, ligneHtml, enTexte } from "./ligne.js";

const SIGNES = ["+", "→", "⇄", "="];
const t = (x) => [[x, 0]];
const VIERGE = () => ({
  especes: [[], [], [], []], signes: ["+", "→", "+"], colonne: t("Avancement"),
  lignes: ["État initial", "État intermédiaire", "État final"].map((nom) => ({ nom: t(nom), x: [], c: [[], [], [], []] })),
});

export function apercu(etat) {
  const e = { ...VIERGE(), ...(etat ?? {}) };
  let h = `<tr><th></th><th>${ligneHtml(e.colonne, "texte")}</th>${e.especes.map((v, i) => (i ? `<th class="opc-op">${esc(e.signes[i - 1])}</th>` : "") + `<th>${ligneHtml(v)}</th>`).join("")}</tr>`;
  for (const l of e.lignes) h += `<tr><td>${ligneHtml(l.nom, "texte")}</td><td>${ligneHtml(l.x, "maths")}</td>${l.c.map((v, i) => (i ? '<td class="opc-op"></td>' : "") + `<td>${ligneHtml(v, "maths")}</td>`).join("")}</tr>`;
  return `<div class="opc-apercu"><table class="opc-tab">${h}</table></div>`;
}

export function creer(zone, etat, options = {}) {
  const a = atelier(zone, etat, VIERGE(), "Tableau d'avancement", options);
  const touches = clavier(a), corps = el("div", { class: "opc-corps opc-defile" });
  const nb = () => a.e.especes.length;
  const fait = () => { a.valider(); a.redessiner(); };
  const compteur = (nom, moins, plus) => el("span", { class: "opc-grille", role: "group", "aria-label": nom }, el("button", { "aria-label": `${nom} : en retirer`, onclick: moins }, "−"), el("span", { style: "align-self:center" }, nom), el("button", { "aria-label": `${nom} : en ajouter`, onclick: plus }, "+"));

  a.redessiner = () => {
    a.lignes.length = 0;
    const rangees = [];
    // Entrée descend d'une case, comme dans un tableur
    const cellule = (valeur, mode, nom, poser, r, c, indication) => {
      const l = creerLigne({ valeur, mode, nom, indication, surChange: (v) => { poser(v); a.valider(nom); }, surActif: (k) => touches.activer(k, mode), surEntree: () => rangees[r + 1]?.[c]?.focus() });
      a.lignes.push(l);
      (rangees[r] ??= [])[c] = l;
      return l.noeud;
    };
    const e = a.e, tete = el("tr", {}, el("th", {}, "Équation"), el("th", {}, cellule(e.colonne, "texte", "Titre de la colonne d'avancement", (v) => { e.colonne = v; }, 0, 1)));
    e.especes.forEach((v, i) => {
      if (i) tete.append(el("th", { class: "opc-op" }, el("button", { title: "Changer ce signe", "aria-label": `Signe ${e.signes[i - 1]}, toucher pour changer`, onclick: () => { e.signes[i - 1] = SIGNES[(SIGNES.indexOf(e.signes[i - 1]) + 1) % SIGNES.length]; fait(); } }, e.signes[i - 1])));
      tete.append(el("th", {}, cellule(v, "chimie", `Espèce ${i + 1}`, (n) => { e.especes[i] = n; }, 0, i + 2, "espèce")));
    });
    const corpsTab = e.lignes.map((l, j) => {
      const tr = el("tr", {}, el("td", {}, cellule(l.nom, "texte", `Nom de l'état ${j + 1}`, (v) => { l.nom = v; }, j + 1, 0)), el("td", {}, cellule(l.x, "maths", `${enTexte(l.nom)}, avancement`, (v) => { l.x = v; }, j + 1, 1)));
      l.c.forEach((v, i) => { if (i) tr.append(el("td", { class: "opc-op" })); tr.append(el("td", {}, cellule(v, "maths", `${enTexte(l.nom)}, espèce ${i + 1}`, (n) => { l.c[i] = n; }, j + 1, i + 2))); });
      return tr;
    });
    corps.replaceChildren(el("table", { class: "opc-tab" }, el("tbody", {}, tete, ...corpsTab)));
    const premiere = rangees[0][2];
    if (premiere) touches.activer(premiere, "chimie");
  };
  a.barre.append(
    compteur("Espèces",
      () => { if (nb() > 1) { a.e.especes.pop(); a.e.signes.pop(); a.e.lignes.forEach((l) => l.c.pop()); fait(); } },
      () => { if (nb() < 8) { a.e.especes.push([]); a.e.signes.push("+"); a.e.lignes.forEach((l) => l.c.push([])); fait(); } }),
    compteur("États",
      () => { if (a.e.lignes.length > 1) { a.e.lignes.pop(); fait(); } },
      () => { if (a.e.lignes.length < 6) { a.e.lignes.push({ nom: t("État"), x: [], c: a.e.especes.map(() => []) }); fait(); } }),
    a.finBarre);
  a.finBarre.append(boutonVider(a, () => { a.e = VIERGE(); }));
  a.boite.append(corps, touches);
  a.redessiner();
  a.outil.focus = () => a.lignes[1]?.focus();
  return a.outil;
}
