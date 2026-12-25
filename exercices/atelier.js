// Problèmes tirés au hasard gardés sur l'appareil : l'énoncé tiré est enregistré avec les réponses, on peut donc le reprendre.
// localStorage[cle] = { vus : [rangs des modèles déjà proposés], liste : [{ id, maj, ex (problème tiré), saisies : { rang : … }, valide, score }] }
// La copie rédigée est à part, dans localStorage[cleCopie(id)] (voir espace/espace.js).
const MAX = 30, UN_JOUR = 24 * 3600e3;
const memoire = new Map(); // si le navigateur refuse d'enregistrer, le problème reste ouvert jusqu'à la fermeture de la page

export function stockProblemes(cle, cleCopie) {
  function lire() {
    if (memoire.has(cle)) return memoire.get(cle);
    try { const d = JSON.parse(localStorage.getItem(cle)); return { vus: d?.vus ?? [], liste: d?.liste ?? [] }; } catch { return { vus: [], liste: [] }; }
  }
  function ecrire(d) {
    try { localStorage.setItem(cle, JSON.stringify(d)); memoire.delete(cle); } catch { memoire.set(cle, d); }
  }
  function copieEcrite(id) {
    try {
      const d = JSON.parse(localStorage.getItem(cleCopie(id)));
      return [...Object.values(d?.s ?? {}), ...Object.values(d?.q ?? {})].some((blocs) => blocs.some((b) => b.id !== "texte" || b.etat.contenu?.length));
    } catch { return false; }
  }
  const travaille = (p) => p.valide || Object.keys(p.saisies).length > 0 || copieEcrite(p.id);
  function retirer(d, p) {
    d.liste.splice(d.liste.indexOf(p), 1);
    try { localStorage.removeItem(cleCopie(p.id)); } catch {}
  }

  return {
    // Rang d'un modèle au hasard : tous sont vus avant d'en revoir un
    choisir(rangs) {
      const d = lire(), dernier = d.vus.at(-1);
      let libres = rangs.filter((r) => !d.vus.includes(r));
      if (!libres.length) {
        d.vus = d.vus.filter((r) => !rangs.includes(r));
        libres = rangs.length > 1 ? rangs.filter((r) => r !== dernier) : rangs;
      }
      const r = libres[Math.floor(Math.random() * libres.length)];
      d.vus.push(r); ecrire(d);
      return r;
    },
    ajouter(ex) {
      const d = lire(), maintenant = Date.now();
      // Ménage : les problèmes ouverts sans rien écrire, puis les plus anciens, terminés d'abord
      for (const p of d.liste.filter((x) => maintenant - x.maj > UN_JOUR && !travaille(x))) retirer(d, p);
      while (d.liste.length >= MAX) retirer(d, d.liste.findLast((p) => p.valide) ?? d.liste.at(-1));
      const id = maintenant.toString(36);
      d.liste.unshift({ id, maj: maintenant, ex, saisies: {} });
      ecrire(d);
      return id;
    },
    trouver: (id) => lire().liste.find((p) => p.id === id),
    noter(id, changer) {
      const d = lire(), p = d.liste.find((x) => x.id === id);
      if (!p) return;
      changer(p); p.maj = Date.now();
      ecrire(d);
    },
    liste: () => lire().liste.filter(travaille),
  };
}
