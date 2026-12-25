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

export function listerEpreuves(zone, cle, epreuves) {
  const intro = el("p", "", "Des sujets originaux, construits sur le modèle des vraies épreuves et limités au programme. Réponds à l'écran, dans l'espace de travail, ou sur feuille, dans le temps prévu, puis corrige-toi.");
  const liste = el("div", "ep-liste");
  for (const e of epreuves) {
    const a = el("a", "ep-fiche");
    a.href = `#epreuves-${cle}-${e.slug}`;
    a.append(el("b", "", e.titre), el("span", "", `${dureeLisible(e.duree)} · ${e.themes}`));
    liste.append(a);
  }
  zone.replaceChildren(intro, liste);
}

// options : { rendre, quarts (échelle des notes enregistrées), cleChrono, enregistrer(resultat) facultatif,
//             espace facultatif : { cle : programme, cleBrouillon } ouvre l'espace de travail à côté de l'énoncé }
export function monterEpreuve(zone, ep, { rendre, quarts, cleChrono, enregistrer, espace }) {
  zone.replaceChildren();
  const ajouter = (html, ou = zone) => { const t = document.createElement("template"); t.innerHTML = html; const n = [...t.content.children]; ou.append(t.content); return n; };

  const barre = el("div", "ep-commandes");
  const bChrono = el("button", "", "Démarrer le chronomètre");
  const bImprimer = el("button", "discret", "Imprimer le sujet");
  const bFini = el("button", "", "J'ai terminé : voir les corrigés");
  const affichage = el("span", "ep-chrono");
  for (const b of [bChrono, bImprimer, bFini]) b.type = "button";
  affichage.setAttribute("role", "timer");
  barre.append(bChrono, bFini, bImprimer, affichage);
  zone.append(barre);

  const total = ep.exercices.reduce((s, x) => s + x.points, 0) + (ep.langue || 0);
  ajouter(rendre(`**Durée : ${dureeLisible(ep.duree)}. Note sur ${nombre(total)}${ep.langue ? `, dont ${points(ep.langue)} pour la maîtrise de la langue` : ""}.** ${ep.calculatrice ?? ""}\n\n${ep.consignes ?? ""}`));
  const copies = [];
  const fins = ep.exercices.map((x, i) => {
    const h = el("h2", "", (x.partie ? "" : `Exercice ${x.numero ?? i + 1} : `) + x.titre + " ");
    h.append(el("span", "ep-points", `(${points(x.points)})`));
    // L'énoncé d'un côté, la copie de l'autre
    const exo = el("div", "ep-exo"), enonce = el("div", "ep-enonce"), copie = el("div", "ep-copie");
    enonce.append(h);
    exo.append(enonce, copie);
    zone.append(exo);
    const n = ajouter(rendre(x.enonce), enonce);
    copies.push({ zone: copie, noeuds: n });
    return n[n.length - 1] ?? h;
  });

  // Espace de travail : il s'ajoute après l'énoncé, qui reste utilisable si le chargement échoue
  let travail = null, rendue = false;
  if (espace) {
    const bEcran = el("button", "ep-ecran", "Répondre à l'écran"), bCopie = el("button", "discret", "Imprimer ma copie");
    bEcran.type = bCopie.type = "button";
    const lireChoix = () => { try { return localStorage.getItem("espace-ferme") !== "1"; } catch { return true; } };
    const ouvrir = (oui) => {
      document.body.classList.toggle("esp-large", oui);
      bEcran.setAttribute("aria-pressed", String(oui));
      bCopie.hidden = !oui;
      if (travail) { travail.barre.hidden = !oui || rendue; if (!oui) travail.fermer(); }
      try { localStorage.setItem("espace-ferme", oui ? "0" : "1"); } catch {}
    };
    import("./espace/espace.js").then((m) => m.monterEspace({ ...espace, exercices: copies })).then((t) => {
      if (!barre.isConnected) return;
      travail = t;
      bFini.after(bEcran);
      bImprimer.after(bCopie);
      affichage.before(t.etatSauve);
      barre.after(t.barre);
      // La barre d'outils se colle juste sous les commandes
      new ResizeObserver(() => requestAnimationFrame(() => zone.style.setProperty("--ep-haut", barre.offsetHeight + "px"))).observe(barre);
      ouvrir(lireChoix());
      if (rendue) t.rendre();
      bEcran.addEventListener("click", () => ouvrir(!document.body.classList.contains("esp-large")));
      bCopie.addEventListener("click", () => { document.body.classList.add("impression-copie"); window.print(); document.body.classList.remove("impression-copie"); });
    }).catch((err) => { console.error(err); barre.append(el("p", "erreur", "L'espace de travail n'a pas pu être chargé. Le sujet reste utilisable sur feuille.")); });
    const quitter = () => { document.body.classList.remove("esp-large"); window.removeEventListener("hashchange", quitter); };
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
      fins[i].after(d);
    });
    noter();
    zone.querySelector(".ep-enonce")?.scrollIntoView({ block: "start", behavior: "smooth" });
  });

  function noter() {
    const boite = el("section", "ep-notes");
    boite.append(el("h2", "", "Ma note"), el("p", "ent-aide", "Les corrigés sont maintenant sous chaque exercice, avec le barème. Compte tes points honnêtement (par quarts de point), exercice par exercice."));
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
    zone.append(boite);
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
