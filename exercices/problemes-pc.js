// Outils des problèmes longs de physique-chimie (approfondissement et épreuves types) :
// écriture courte des questions, questions rédigées, graphiques et schémas en SVG.
import { qcmMelange } from "./outils.js";
import { res, resAbs, resEntier, sci } from "./physique.js";
import { svg, ligne, texte, fleche, COULEURS } from "./college-maths.js";
export { entier, choix } from "./outils.js";
export { svg, ligne, texte, fleche, COULEURS, tableau } from "./college-maths.js";
export { res, resAbs, resEntier };

export const R = String.raw; // LaTeX sans doubler les \
export const s = sci;
// Grandeur avec unité, prête à placer dans un texte : gr(12.3, U.kg, 3)
export const gr = (x, unite, n = 3) => `$${sci(x, n)}\\ ${unite}$`;

// Questions : num (nombre avec unité), pH (écart absolu), ent (entier exact), qcm (bonne réponse en premier), red (rédigée)
export const num = (texte, x, unite, competence, correction, opts) => ({ texte, reponse: res(x, unite, opts), competence, correction });
export const pH = (texte, x, competence, correction, abs = 0.06, d = 1) => ({ texte, reponse: resAbs(x, "", abs, d), competence, correction });
export const ent = (texte, k, unite, competence, correction) => ({ texte, reponse: resEntier(k, unite), competence, correction });
export const qcm = (texte, options, competence, correction) => ({ texte, reponse: qcmMelange(...options), competence, correction });
// Question rédigée : l'élève écrit, puis compare avec le corrigé et coche les éléments attendus.
export const red = (texte, attendus, competence, correction) => ({ texte, reponse: { type: "redaction", attendus }, competence, correction });
// Coups de pouce dépliables d'une question ouverte : aide(num(…), "indice 1", "indice 2")
export const aide = (question, ...indices) => ({ ...question, indices });

const fr = (x) => String(Number(x.toPrecision(6))).replace(".", ",").replace("-", "−");
// Graphique : x et y = [min, max, pas] ; noms = [abscisse, ordonnée] ; courbes [{ f ou pts, nom, couleur, en: [x, y] }] ;
// points [[x, y]] ; reperes [[x1, y1, x2, y2]] en pointillés.
export function graphe({ x, y, noms, alt, courbes = [], points = [], reperes = [], l = 520, h = 300 }) {
  const g = 54, b = 44, d = 20, t = 30;
  const X = (v) => g + ((v - x[0]) / (x[1] - x[0])) * (l - g - d), Y = (v) => h - b - ((v - y[0]) / (y[1] - y[0])) * (h - b - t);
  let c = "";
  const petit = 'font-size="11"';
  for (let k = 0; x[0] + k * x[2] <= x[1] * (1 + 1e-9); k++) { const v = x[0] + k * x[2]; c += ligne(X(v), Y(y[0]), X(v), Y(y[1]), "#e1ddd3", 1) + texte(X(v), h - b + 16, fr(v), "#676b78", "middle", petit); }
  for (let k = 0; y[0] + k * y[2] <= y[1] * (1 + 1e-9); k++) { const v = y[0] + k * y[2]; c += ligne(X(x[0]), Y(v), X(x[1]), Y(v), "#e1ddd3", 1) + texte(g - 7, Y(v) + 4, fr(v), "#676b78", "end", petit); }
  c += ligne(X(x[0]), Y(y[0]), X(x[1]), Y(y[0])) + ligne(X(x[0]), Y(y[0]), X(x[0]), Y(y[1]));
  c += texte(l - d, h - 8, noms[0], COULEURS.noir, "end") + texte(8, 17, noms[1], COULEURS.noir, "start");
  for (const [x1, y1, x2, y2] of reperes) c += ligne(X(x1), Y(y1), X(x2), Y(y2), COULEURS.vert, 1.5, 'stroke-dasharray="6 4"');
  courbes.forEach((k, i) => {
    const col = k.couleur || [COULEURS.bleu, COULEURS.rouge, COULEURS.vert][i % 3], n = 240;
    const p = k.pts ?? Array.from({ length: n + 1 }, (_, j) => { const v = x[0] + ((x[1] - x[0]) * j) / n; return [v, k.f(v)]; });
    c += `<polyline points="${p.filter(([, v]) => v >= y[0] - 1e-9 && v <= y[1] * (1 + 1e-9)).map(([u, v]) => X(u).toFixed(1) + "," + Y(v).toFixed(1)).join(" ")}" fill="none" stroke="${col}" stroke-width="2.2"/>`;
    if (k.nom) c += texte(X(k.en[0]), Y(k.en[1]), k.nom, col, "start", 'font-weight="600"');
  });
  for (const [u, v] of points) c += `<circle cx="${X(u).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="3.6" fill="${COULEURS.rouge}"/>`;
  return svg(l, h, c, alt);
}
