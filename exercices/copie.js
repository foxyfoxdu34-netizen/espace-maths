// Copie envoyée au professeur : l'énoncé, les réponses de l'élève à leur place, et les corrigés repliés.
// Contenu enregistré dans la base (table copies) :
//   { v: 1, type: "epreuve", cle, slug, reponses }   l'énoncé est relu dans epreuves/<cle>/<slug>.js
//   { v: 1, type: "exercice", cle, ex (énoncé tiré), saisies : { rang : … }, termine, reponses }
//   reponses : { "<exercice>|<question>" : [{ id : outil, etat }] } (clés de espace.js)
import { chargerBiblios, rendre } from "../rendu.js";
import { el, champ } from "./espace/champs.js";
import { lecteurDeCopie, questionsDe } from "./espace/espace.js";
import { comparer, ecritSimplement } from "./moteur.js";

const bloc = (html, cls = "") => { const d = el("div", cls); d.innerHTML = rendre(html ?? ""); return d; };
const corrige = (titre, md) => { const d = el("details", "ep-corrige"); d.append(el("summary", "", titre), bloc(md)); return d; };

export async function monterCopie(zone, copie, v) {
  await chargerBiblios();
  const poser = await lecteurDeCopie(copie.cle), restantes = new Map(Object.entries(copie.reponses ?? {}));
  zone.replaceChildren();
  // Réponse de la question « cle », ou null si l'élève n'a rien écrit
  const reponse = (cle, nom, noeuds) => {
    const blocs = restantes.get(cle);
    if (!blocs) return null;
    restantes.delete(cle);
    const d = el("div", "esp-reponse");
    d.append(el("p", "esp-reponse-nom", `Réponse de l'élève${nom ? ` (${nom.replace(/\.$/, "")})` : ""}`));
    poser(d, blocs, noeuds);
    return d;
  };
  const vide = (texte = "Pas de réponse") => { const d = el("div", "esp-reponse"); d.append(el("p", "esp-reponse-nom", texte)); return d; };

  if (copie.type === "epreuve") {
    const ep = (await import(`./epreuves/${copie.cle}/${copie.slug}.js?v=${v}`)).default;
    ep.exercices.forEach((x, i) => {
      const boite = el("div", "ep-enonce"), nom = x.partie ? x.titre : `Exercice ${x.numero ?? i + 1}`;
      boite.append(el("h2", "", x.partie ? x.titre : `${nom} : ${x.titre}`), ...bloc(x.enonce).children);
      zone.append(boite);
      const noeuds = [...boite.children].slice(1);
      for (const q of questionsDe(noeuds)) (q.noeuds.at(-1) ?? noeuds.at(-1)).after(reponse(`${i + 1}|${q.cle}`, q.noeuds.length ? q.nom : "", noeuds) ?? vide(q.noeuds.length ? `Pas de réponse (${q.nom.replace(/\.$/, "")})` : undefined));
      boite.append(corrige(`Corrigé : ${nom}`, x.corrige));
    });
  } else {
    const { ex, saisies = {} } = copie, boite = el("div", "ep-enonce"), liste = el("ol", "ent-questions");
    boite.append(el("h2", "", ex.titre));
    if (!copie.termine) boite.append(el("p", "ent-aide", "L'élève n'avait pas encore cliqué sur « J'ai terminé » au moment de l'envoi."));
    if (ex.enonce) boite.append(bloc(ex.enonce, "ent-enonce"));
    // Mêmes figures, dans le même ordre, que sur l'écran de l'élève : ses dessins peuvent en avoir une pour fond
    const noeuds = [bloc(ex.enonce), ...ex.questions.flatMap((q) => [q.texte, ...(q.indices ?? []), ...(q.reponse.options ?? [])].map((t) => bloc(t)))];
    ex.questions.forEach((q, i) => {
      const li = el("li");
      li.append(bloc(q.texte, "ent-texte"));
      const r = reponse(`1|${i + 1}`, "", noeuds);
      if (r) li.append(r);
      li.append(...resultat(q.reponse, saisies[i], li, !!r));
      if (q.correction) li.append(corrige("Corrigé", q.correction));
      liste.append(li);
    });
    boite.append(liste);
    zone.append(boite);
  }
  // Énoncé modifié depuis l'envoi : aucune réponse ne disparaît
  for (const cle of [...restantes.keys()]) zone.append(reponse(cle, cle.replace("|", ", question "), []));

  // Résultat tapé sous la question, avec le verdict de la correction automatique
  function resultat(r, saisie, li, redige) {
    if (r.type === "redaction") return saisie ? [vide("Réponse de l'élève"), el("p", "bloc", saisie)] : redige ? [] : [vide()];
    if (saisie === undefined) return [el("p", "ent-aide", "Pas de résultat donné.")];
    const ligne = el("p"), verdict = el("div", "ent-verdict");
    ligne.append(el("span", "ent-resultat", "Résultat de l'élève : "));
    let ok;
    if (r.type === "choix") { ligne.append(...bloc(r.options[saisie]).firstElementChild.childNodes); ok = saisie === r.bonne; }
    else {
      ligne.append(champ({ latex: saisie.latex, lectureSeule: true }));
      if (r.unite) ligne.append(" ", ...bloc(`$${r.unite}$`).firstElementChild.childNodes);
      ok = comparer(saisie.ascii, r.attendu, r.lettres || [], r.tol ?? 1e-9, !!r.constante, !!r.complexe, { unite: r.unite, cs: r.cs }).ok
        && (!r.forme || ecritSimplement(saisie.ascii, r.forme));
    }
    li.classList.add(ok ? "juste" : "faux");
    verdict.append(bloc(ok ? "✓ Juste." : `✗ Réponse attendue : ${r.type === "choix" ? r.options[r.bonne] : `$${r.tex}${r.unite ? "\\ " + r.unite : ""}$`}`));
    return [ligne, verdict];
  }
}
