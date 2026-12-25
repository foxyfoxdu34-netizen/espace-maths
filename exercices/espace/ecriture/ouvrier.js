// Calcul en arrière-plan : la page reste fluide pendant la lecture.
import { charger } from "./lecteur.js";
import { MODELE, TAILLE } from "./version.js";

let modele;
const pret = (async () => {
  const r = await fetch(new URL(MODELE, import.meta.url));
  if (!r.ok) throw new Error("modèle introuvable");
  const flux = r.body.getReader(), morceaux = [];
  let n = 0;
  for (;;) {
    const { done, value } = await flux.read();
    if (done) break;
    morceaux.push(value); n += value.length;
    postMessage({ part: Math.min(1, n / TAILLE) });
  }
  const t = new Uint8Array(n);
  n = 0;
  for (const m of morceaux) { t.set(m, n); n += m.length; }
  modele = charger(t.buffer);
  postMessage({ pret: true });
})().catch((e) => postMessage({ echec: String(e) }));

onmessage = async ({ data: { id, traits } }) => {
  await pret;
  if (!modele) return;
  try { postMessage({ id, lectures: modele.lire(traits) }); } catch (e) { postMessage({ id, lectures: [] }); }
};
