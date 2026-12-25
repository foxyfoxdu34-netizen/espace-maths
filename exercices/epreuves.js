// Épreuves types (bac, brevet) : liste, sujet imprimable, chronomètre, corrigés après « J'ai terminé », auto-notation.
// Une épreuve = export default {
//   titre, duree (minutes), calculatrice (texte), consignes (Markdown, facultatif), langue (points de maîtrise de la langue),
//   exercices: [{ titre, points, notions, enonce, corrige }] }   (enonce et corrige : Markdown + LaTeX, titres internes en ###)

const el = (tag, cls, texte) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (texte !== undefined) e.textContent = texte;
  return e;
};
const nombre = (x) => String(Math.round(x * 100) / 100).replace(".", ",");
const points = (x) => `${nombre(x)} point${x >= 2 ? "s" : ""}`;
export const dureeLisible = (min) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? " " + String(min % 60).padStart(2, "0") : ""}`);
const LANGUE = "Maîtrise de la langue : orthographe et syntaxe correctes, vocabulaire juste, raisonnement clairement rédigé";

const ecranVoulu = () => { try { return localStorage.getItem("espace-ferme") !== "1"; } catch { return true; } };
function pleinEcran(oui) {
  try {
    if (oui && !document.fullscreenElement) document.documentElement.requestFullscreen?.()?.catch(() => {});
    if (!oui && document.fullscreenElement) document.exitFullscreen()?.catch(() => {});
  } catch {}
}

export function listerEpreuves(zone, cle, epreuves) {
  const intro = el("p", "", "Des sujets originaux, construits sur le modèle des vraies épreuves et limités au programme. Réponds à l'écran, dans l'espace de travail, ou sur feuille, dans le temps prévu, puis corrige-toi.");
  const liste = el("div", "ep-liste");
  for (const e of epreuves) {
    const a = el("a", "ep-fiche");
    a.href = `#epreuves-${cle}-${e.slug}`;
    // Le plein écran du navigateur n'est accordé que pendant un clic ; sans lui, le sujet couvre quand même la page
    a.addEventListener("click", (ev) => { if (!ev.ctrlKey && !ev.metaKey && !ev.shiftKey && ecranVoulu()) pleinEcran(true); });
    a.append(el("b", "", e.titre), el("span", "", `${dureeLisible(e.duree)} · ${e.themes}`));
    liste.append(a);
  }
  zone.replaceChildren(intro, liste);
}

// options : { rendre, quarts (échelle des notes enregistrées), cleChrono, enregistrer(resultat) facultatif,
//             espace facultatif : { cle : programme, cleBrouillon, retour (adresse) }, écran partagé sujet et éditeur }
export function monterEpreuve(zone, ep, { rendre, quarts, cleChrono, enregistrer, espace }) {
  zone.replaceChildren();
  const ajouter = (html, ou = gauche) => { const t = document.createElement("template"); t.innerHTML = html; const n = [...t.content.children]; ou.append(t.content); return n; };

  const barre = el("div", "ep-commandes");
  const bChrono = el("button", "", "Démarrer le chronomètre");
  const bImprimer = el("button", "discret ep-impr", "Imprimer le sujet");
  const bFini = el("button", "", "J'ai terminé : voir les corrigés");
  const affichage = el("span", "ep-chrono");
  for (const b of [bChrono, bImprimer, bFini]) b.type = "button";
  affichage.setAttribute("role", "timer");
  barre.append(bChrono, bFini, bImprimer, affichage);
  const gauche = el("div", "ep-gauche"), droite = el("div", "ep-droite");
  zone.append(barre, gauche, droite);

  const total = ep.exercices.reduce((s, x) => s + x.points, 0) + (ep.langue || 0);
  ajouter(rendre(`**Durée : ${dureeLisible(ep.duree)}. Note sur ${nombre(total)}${ep.langue ? `, dont ${points(ep.langue)} pour la maîtrise de la langue` : ""}.** ${ep.calculatrice ?? ""}\n\n${ep.consignes ?? ""}`));
  const copies = [];
  const fins = ep.exercices.map((x, i) => {
    const h = el("h2", "", (x.partie ? "" : `Exercice ${x.numero ?? i + 1} : `) + x.titre + " ");
    h.append(el("span", "ep-points", `(${points(x.points)})`));
    const enonce = el("div", "ep-enonce");
    enonce.append(h);
    gauche.append(enonce);
    const n = ajouter(rendre(x.enonce), enonce);
    copies.push({ titre: x.partie ? x.titre : `Exercice ${x.numero ?? i + 1}`, noeuds: n });
    return enonce;
  });

  // Écran partagé : le sujet à gauche, l'éditeur à droite. Le sujet reste utilisable si l'éditeur ne se charge pas.
  let travail = null, rendue = false;
  const partage = () => document.body.classList.contains("esp-large");
  if (espace) {
    const b = (texte, cls = "discret") => { const x = el("button", cls, texte); x.type = "button"; return x; };
    const bMode = b("Travailler sur feuille"), bCopie = b("Imprimer ma copie", "discret ep-impr"), bPlein = b("Plein écran", "discret ep-plein"), quitterLien = el("a", "ep-quitter", "← Quitter");
    quitterLien.href = espace.retour;
    const ouvrir = (oui, garder = true) => {
      document.body.classList.toggle("esp-large", oui);
      bMode.textContent = oui ? "Travailler sur feuille" : "Répondre à l'écran";
      bCopie.hidden = !oui;
      if (!oui) { travail?.fermer(); zone.classList.remove("page-ouverte"); pleinEcran(false); }
      if (garder) try { localStorage.setItem("espace-ferme", oui ? "0" : "1"); } catch {}
    };
    const surPage = (ouverte) => zone.classList.toggle("page-ouverte", ouverte);
    const majPlein = () => { bPlein.textContent = document.fullscreenElement ? "Quitter le plein écran" : "Plein écran"; };
    bPlein.hidden = !document.fullscreenEnabled;
    bPlein.addEventListener("click", () => pleinEcran(!document.fullscreenElement));
    document.addEventListener("fullscreenchange", majPlein); majPlein();
    bMode.addEventListener("click", () => { ouvrir(!partage()); if (partage()) pleinEcran(true); });
    bCopie.addEventListener("click", () => { document.body.classList.add("impression-copie"); window.print(); document.body.classList.remove("impression-copie"); });
    barre.prepend(quitterLien, el("b", "ep-titre", ep.titre));
    bImprimer.after(bCopie, bMode, bPlein);
    ouvrir(ecranVoulu(), false);
    const attente = el("p", "ent-attente", "Chargement de l'éditeur…");
    droite.append(attente);
    import("./espace/espace.js").then((m) => m.monterEspace({ ...espace, zone: droite, exercices: copies, surPage })).then((t) => {
      attente.remove();
      if (!barre.isConnected) return;
      travail = t;
      if (rendue) t.rendre();
    }).catch((err) => { console.error(err); attente.className = "erreur"; attente.textContent = "L'éditeur n'a pas pu être chargé. Le sujet reste utilisable sur feuille."; });
    const quitter = () => {
      document.body.classList.remove("esp-large");
      pleinEcran(false);
      window.removeEventListener("hashchange", quitter);
      document.removeEventListener("fullscreenchange", majPlein);
    };
    window.addEventListener("hashchange", quitter);
  }

  // Chronomètre : l'heure de départ est gardée sur l'appareil, il survit au rechargement de la page
  const lireDepart = () => { try { return Number(localStorage.getItem(cleChrono)) || 0; } catch { return 0; } };
  const garderDepart = (t) => { try { t ? localStorage.setItem(cleChrono, t) : localStorage.removeItem(cleChrono); } catch {} };
  let depart = lireDepart(), minuterie = null;
  if (Date.now() - depart > 24 * 3600e3) depart = 0;
  const afficher = () => {
    if (!barre.isConnected) { clearInterval(minuterie); return; }
    const reste = Math.round(ep.duree * 60 - (Date.now() - depart) / 1000), a = Math.abs(reste);
    const hms = [Math.floor(a / 3600), Math.floor(a / 60) % 60, a % 60].map((x) => String(x).padStart(2, "0")).join(":");
    affichage.textContent = reste >= 0 ? hms : `Temps dépassé de ${hms}`;
    affichage.classList.toggle("fini", reste < 0);
  };
  const lancer = () => { bChrono.textContent = "Remettre à zéro"; afficher(); clearInterval(minuterie); minuterie = setInterval(afficher, 1000); };
  bChrono.addEventListener("click", () => {
    if (depart) { depart = 0; garderDepart(0); clearInterval(minuterie); affichage.textContent = ""; affichage.classList.remove("fini"); bChrono.textContent = "Démarrer le chronomètre"; }
    else { depart = Date.now(); garderDepart(depart); lancer(); }
  });
  if (depart) lancer();
  bImprimer.addEventListener("click", () => window.print());

  bFini.addEventListener("click", () => {
    clearInterval(minuterie);
    garderDepart(0);
    if (depart) affichage.textContent = `Terminé en ${dureeLisible(Math.max(1, Math.round((Date.now() - depart) / 60000)))}`;
    bChrono.remove(); bFini.remove();
    rendue = true;
    travail?.rendre();
    ep.exercices.forEach((x, i) => {
      const d = el("details", "ep-corrige");
      d.append(el("summary", "", x.partie ? `Corrigé : ${x.titre}` : `Corrigé de l'exercice ${x.numero ?? i + 1}`));
      const corps = el("div");
      corps.innerHTML = rendre(x.corrige);
      d.append(corps);
      // Écran partagé : le corrigé en face des réponses ; sur feuille : sous chaque exercice
      if (partage()) droite.append(d); else fins[i].append(d);
    });
    noter(partage() ? droite : gauche);
    if (partage()) { zone.classList.add("page-ouverte"); gauche.scrollTop = droite.scrollTop = 0; droite.prepend(retourSujet()); }
    else zone.querySelector(".ep-enonce")?.scrollIntoView({ block: "start", behavior: "smooth" });
  });

  // Petit écran : on passe du corrigé au sujet et inversement
  function retourSujet() {
    const b = el("button", "ep-bascule", "Voir le sujet et mes réponses"), v = el("button", "ep-bascule", "Voir les corrigés");
    b.type = v.type = "button";
    b.addEventListener("click", () => zone.classList.remove("page-ouverte"));
    v.addEventListener("click", () => zone.classList.add("page-ouverte"));
    gauche.prepend(v);
    return b;
  }

  function noter(ou) {
    const boite = el("section", "ep-notes");
    boite.append(el("h2", "", "Ma note"), el("p", "ent-aide", "Les corrigés sont affichés, avec le barème. Compte tes points honnêtement (par quarts de point), exercice par exercice."));
    const lignes = ep.exercices.map((x, i) => [x.partie ? x.titre : `Exercice ${x.numero ?? i + 1} : ${x.titre}`, x.points]);
    if (ep.langue) lignes.push([LANGUE, ep.langue]);
    const champs = lignes.map(([nom, max]) => {
      const l = el("label"), c = el("input");
      c.type = "number"; c.min = 0; c.max = max; c.step = 0.25; c.inputMode = "decimal";
      l.append(el("span", "", `${nom} (sur ${nombre(max)})`), c);
      boite.append(l);
      return c;
    });
    const b = el("button", "", "Calculer ma note"), resultat = el("p", "ent-score"), etat = el("p", "ent-enregistre");
    b.type = "button";
    resultat.setAttribute("role", "status");
    boite.append(b, resultat, etat);
    ou.append(boite);
    b.addEventListener("click", () => {
      const vides = champs.some((c) => c.value === "" || !c.checkValidity());
      if (vides) { resultat.textContent = "Remplis chaque ligne avec un nombre de quarts de point, sans dépasser le maximum."; return; }
      const notes = champs.map((c) => Math.round(Number(c.value) * quarts)), somme = notes.reduce((s, x) => s + x, 0);
      resultat.textContent = `${nombre(somme / quarts)} / ${nombre(total)}`;
      if (!enregistrer) return;
      b.disabled = true;
      etat.textContent = "Enregistrement du résultat…";
      etat.classList.remove("ent-echec");
      const details = Object.fromEntries(lignes.map(([nom, max], i) => [`ex${i + 1}`, { libelle: nom.split(" : ").slice(0, nom === LANGUE ? 1 : 2).join(" : "), ok: notes[i], total: max * quarts }]));
      Promise.resolve().then(() => enregistrer({ mode: "Exercices", score: somme, total: total * quarts, details }))
        .then(() => { etat.textContent = "✓ Note enregistrée : ta prof la verra sur ta fiche."; })
        .catch((err) => { b.disabled = false; etat.classList.add("ent-echec"); etat.textContent = `La note n'a pas pu être enregistrée (${err?.message || err}).`; });
    });
  }
}
