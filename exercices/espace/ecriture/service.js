// Accès au lecteur : un seul pour la page, démarré à la première ouverture du panneau.
let ouvrier = null, num = 0;
const attentes = new Map(), suivis = new Set();
export const etat = { pret: false, echec: false, part: 0 };

export function demarrer(suivi) {
  if (suivi) { suivis.add(suivi); suivi(etat); }
  if (ouvrier) return;
  etat.echec = false;
  const echec = () => { ouvrier?.terminate(); ouvrier = null; etat.echec = true; for (const r of attentes.values()) r([]); attentes.clear(); suivis.forEach((f) => f(etat)); };
  try { ouvrier = new Worker(new URL("./ouvrier.js", import.meta.url), { type: "module" }); } catch { echec(); return; }
  ouvrier.onerror = echec;
  ouvrier.onmessage = ({ data }) => {
    if (data.id) { attentes.get(data.id)?.(data.lectures); attentes.delete(data.id); return; }
    if (data.echec) { echec(); return; }
    if (data.pret) etat.pret = true; else etat.part = data.part;
    suivis.forEach((f) => f(etat));
  };
}
export const oublier = (suivi) => suivis.delete(suivi);

// Lectures possibles d'une suite de traits, la plus probable d'abord : [{ jetons, p }]
export const lire = (traits) => new Promise((r) => { attentes.set(++num, r); ouvrier ? ouvrier.postMessage({ id: num, traits }) : r([]); });
