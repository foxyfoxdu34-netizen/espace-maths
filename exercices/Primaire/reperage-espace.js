// Banque d'exercices interactifs : Primaire, Le repérage dans l'espace.
import { entier, choix, qcm, melanger } from "../outils.js";
import { empilement } from "../college-maths.js";
import { q, exo, niv, val, cours, meth, quadrillage } from "../primaire.js";

const competences = { mots: cours("1. Se repérer : les mots de l'espace"), position: meth("Lire et donner la position d'une case"), programme: meth("Suivre un programme de déplacement"), coder: cours("3. Coder un déplacement"), cubes: meth("Compter des cubes empilés") };
const LET = "ABCDEF", nom = ([x, y]) => `(${LET[x]}, ${y})`, casse = ([x, y]) => [LET[x], y];
const PAS = [[0, 1], [1, 0], [0, -1], [-1, 0]], SENS = ["vers le haut", "vers la droite", "vers le bas", "vers la gauche"];
// Suit un programme : n = avancer de n cases, "D" ou "G" = pivoter
function suivre([x, y], sens, prog) { const chemin = [[x, y]]; for (const p of prog) { if (p === "D") sens = (sens + 1) % 4; else if (p === "G") sens = (sens + 3) % 4; else { x += PAS[sens][0] * p; y += PAS[sens][1] * p; chemin.push([x, y]); } } return { fin: [x, y], sens, chemin }; }
const dire = (prog) => prog.map((p) => (p === "D" ? "pivoter à droite" : p === "G" ? "pivoter à gauche" : `avancer de $${p}$`)).join(", ");
// Programme tiré au hasard qui reste dans un quadrillage 6 × 5
function tirage(n) {
  for (;;) { const d = [entier(0, 5), entier(1, 5)], sens = entier(0, 3), prog = [entier(1, 3)]; for (let i = 1; i < n; i++) prog.push(choix(["D", "G"]), entier(1, 3)); const r = suivre(d, sens, prog); if (r.chemin.every(([x, y]) => x >= 0 && x < 6 && y >= 1 && y <= 5)) return { d, depart: sens, prog, ...r }; } }
const qcmCase = (bonne, autres) => { const o = melanger([...new Set([bonne, ...autres].map(nom))].slice(0, 4)); return qcm(o, o.indexOf(nom(bonne))); };
const dedans = ([x, y]) => [Math.min(5, Math.max(0, x)), Math.min(5, Math.max(1, y))];
const voisins = ([x, y], d) => [[x, 6 - y], [5 - x, y], d, [y - 1, x + 1]].map(dedans);
const arrivee = (n) => { const t = tirage(n); return q(`Le robot suit ce programme : ${dire(t.prog)}. Où arrive-t-il ?${quadrillage(6, 5, { robot: { case: casse(t.d), sens: t.depart } })}`, qcmCase(t.fin, voisins(t.fin, t.d)), "programme", `Il passe par ${t.chemin.map(nom).join(", ")}.`); };
const lireCase = (l, h) => { const c = [entier(0, l - 1), entier(1, h)], o = choix(["chat", "ballon", "arbre", "clé"]); let a; do a = [entier(0, l - 1), entier(1, h)]; while (nom(a) === nom(c)); return q(`Dans quelle case est l'objet « ${o} » ?${quadrillage(l, h, { objets: [[o, ...casse(c)], ["maison", ...casse(a)]] })}`, qcmCase(c, [a, [(c[0] + 1) % l, c[1]], [c[0], (c[1] % h) + 1]]), "position", `Colonne ${LET[c[0]]}, ligne $${c[1]}$ : ${nom(c)}.`); };
const cubes = (haut) => { const n = haut.flat().reduce((a, b) => a + b, 0); return q(`Combien y a-t-il de petits cubes ? Aucun trou n'est caché.${empilement(haut)}`, val(n), "cubes", `On compte colonne par colonne : $${haut.flat().join(" + ")} = ${n}$.`); };

const automatismes = [
  niv("CP", () => { const t = melanger(["chat", "ballon", "arbre"]), k = choix([0, 1, 2]), Q = [`Qu'est-ce qui est juste à gauche de l'objet « ${t[1]} » ?`, `Qu'est-ce qui est entre « ${t[0]} » et « ${t[2]} » ?`, `Qu'est-ce qui est juste à droite de l'objet « ${t[1]} » ?`][k], o = [...t].sort(); return q(`${Q}${quadrillage(3, 1, { objets: t.map((n, i) => [n, LET[i], 1]) })}`, qcm(o, o.indexOf(t[k])), "mots", `De gauche à droite : ${t.join(", ")}. C'est « ${t[k]} ».`); }),
  niv("CP", () => lireCase(4, 3)),
  niv("CP", () => cubes([[entier(1, 3), entier(1, 3), entier(1, 2)]])),
  niv("CP", () => { const x = entier(0, 2), n = entier(1, 5 - x); return q(`Le robot avance de $${n}$ case${n > 1 ? "s" : ""}. Dans quelle colonne arrive-t-il ?${quadrillage(6, 1, { robot: { case: [LET[x], 1], sens: 1 } })}`, qcm([...LET], x + n), "programme", `Il part de ${LET[x]} et avance vers la droite : il arrive en ${LET[x + n]}.`); }),
  niv("CE1", () => lireCase(5, 4)),
  niv("CE1", () => arrivee(2)),
  niv("CE1", () => { const s = entier(0, 3), d = choix(["D", "G"]), f = (s + (d === "D" ? 1 : 3)) % 4; return q(`Le robot pivote d'un quart de tour à ${d === "D" ? "droite" : "gauche"}. Vers où regarde-t-il ensuite ?${quadrillage(3, 3, { robot: { case: ["B", 2], sens: s } })}`, qcm(SENS, f), "coder", `Il regardait ${SENS[s]}. Après avoir pivoté, il regarde ${SENS[f]}. Il n'a pas changé de case.`); }),
  niv("CE1", () => { const h = [2, entier(1, 2), 1]; return cubes([h, [entier(1, h[0]), 1, 1]]); }),
  niv("CM1", () => arrivee(3)),
  niv("CM1", () => { const a = entier(2, 3), b = entier(1, 2); return cubes([[a, b, 1], [b, 1, 1]]); }),
  niv("CM1", () => { const [a, b, c] = [entier(2, 5), entier(2, 5), entier(2, 4)]; return q(`Un pavé est fait de $${c}$ étages. Chaque étage a $${a}$ rangées de $${b}$ cubes. Combien de cubes en tout ?`, val(a * b * c), "cubes", `Un étage : $${a} * ${b} = ${a * b}$. En tout : $${c} * ${a * b} = ${a * b * c}$.`); }),
  niv("CM2", () => arrivee(4)),
  niv("CM2", () => { const t = tirage(3), autre = (i) => t.prog.map((p, j) => (j === i && typeof p === "string" ? (p === "D" ? "G" : "D") : p)), o = [t.prog, autre(1), autre(3)], m = melanger(o); return q(`Quel programme donne ce déplacement ? Le robot part de ${nom(t.d)} et regarde ${SENS[t.depart]}.${quadrillage(6, 5, { chemin: t.chemin.map(casse), robot: { case: casse(t.d), sens: t.depart } })}`, qcm(m.map(dire), m.indexOf(t.prog)), "coder", `Le bon programme est : ${dire(t.prog)}.`); }),
  niv("CM2", () => { const n = entier(2, 3), k = entier(2, 5); return q(`On enlève $${k}$ petits cubes d'un grand cube de $${n + 1}$ cubes de côté. Combien de petits cubes reste-t-il ?`, val((n + 1) ** 3 - k), "cubes", `Le grand cube a $${n + 1} * ${n + 1} * ${n + 1} = ${(n + 1) ** 3}$ petits cubes. $${(n + 1) ** 3} - ${k} = ${(n + 1) ** 3 - k}$.`); }),
];

function robot(n) {
  const t = tirage(n), avance = t.prog.filter((p) => p > 0);
  return [`Le robot suit ce programme : ${dire(t.prog)}.${quadrillage(6, 5, { robot: { case: casse(t.d), sens: t.depart } })}`, [
    q("De quelle case part-il ?", qcmCase(t.d, voisins(t.d, t.fin)), "position", `Il part de ${nom(t.d)}.`),
    q("De combien de cases avance-t-il en tout ?", val(avance.reduce((a, b) => a + b)), "programme", `$${avance.join(" + ")} = ${avance.reduce((a, b) => a + b)}$.`),
    q("Dans quelle case arrive-t-il ?", qcmCase(t.fin, voisins(t.fin, t.d)), "programme", `Il passe par ${t.chemin.map(nom).join(", ")}.`),
    q("Vers où regarde-t-il à la fin ?", qcm(SENS, t.sens), "coder", `Au départ, il regarde ${SENS[t.depart]}. À la fin, il regarde ${SENS[t.sens]}.`)]];
}

const exercices = [
  exo("CP", 1, "Le plan du quartier", () => { const c = [[0, 3], [2, 1], [3, 2]], n = melanger(["école", "parc", "mairie"]); return [`Voici un plan.${quadrillage(4, 3, { objets: n.map((o, i) => [o, ...casse(c[i])]) })}`, [q(`Dans quelle case est « ${n[0]} » ?`, qcmCase(c[0], [c[1], [0, 1]]), "position", `En ${nom(c[0])}.`), q(`Qu'y a-t-il en ${nom(c[1])} ?`, qcm(n, 1), "position", `Il y a « ${n[1]} ».`), q(`Qu'y a-t-il en ${nom(c[2])} ?`, qcm(n, 2), "position", `Il y a « ${n[2]} ».`)]]; }),
  exo("CP", 2, "La file", () => { const n = entier(7, 12), k = entier(3, n - 2); return [`Des enfants sont en file, l'un derrière l'autre. Il y a $${n}$ enfants. Sami est le $${k}$e.`, [q("Combien d'enfants sont devant Sami ?", val(k - 1), "mots", `$${k} - 1 = ${k - 1}$.`), q("Combien d'enfants sont derrière Sami ?", val(n - k), "mots", `$${n} - ${k} = ${n - k}$.`)]]; }),
  exo("CE1", 3, "Le petit robot", () => robot(2)),
  exo("CM1", 3, "L'immeuble de cubes", () => { const h = [[3, 2, 1], [2, 1, 1]], n = 10; return [`Observe cet empilement. Aucun trou n'est caché.${empilement(h)}`, [q("Combien y a-t-il de cubes ?", val(n), "cubes", `$${h.flat().join(" + ")} = ${n}$.`), q("Combien y a-t-il de cubes à l'étage du bas ?", val(6), "cubes", "2 rangées de 3 cubes : 6."), q(`On veut compléter pour faire un pavé de $3 * 2$ cubes au sol et de $3$ étages. Combien de cubes manque-t-il ?`, val(8), "cubes", "Le pavé a $3 * 2 * 3 = 18$ cubes. $18 - 10 = 8$.")]]; }),
  exo("CM1", 4, "Le grand trajet", () => robot(3)),
  exo("CM2", 4, "Un trajet à quatre étapes", () => robot(4)),
  exo("CM2", 5, "Le retour", () => { const [a, b] = [entier(2, 4), entier(1, 3)], t = suivre([0, 1], 0, [a, "D", b]); return [`Un robot part de (A, 1) et regarde vers le haut. Programme : avancer de $${a}$, pivoter à droite, avancer de $${b}$.${quadrillage(6, 5, { robot: { case: ["A", 1], sens: 0 } })}`, [q("Dans quelle case arrive-t-il ?", qcmCase(t.fin, voisins(t.fin, [0, 1])), "programme", `Il arrive en ${nom(t.fin)}.`), q("Il pivote encore à droite. Vers où regarde-t-il ?", qcm(SENS, 2), "coder", "Haut, puis droite, puis bas : il regarde vers le bas."), q("De combien de cases doit-il avancer pour revenir sur la ligne 1 ?", val(a), "programme", `Il est sur la ligne $${a + 1}$ : $${a}$ cases.`), q(`Il pivote alors à droite. De combien de cases doit-il avancer pour revenir en (A, 1) ?`, val(b), "programme", `Il regarde vers la gauche : $${b}$ case${b > 1 ? "s" : ""}.`)]]; }),
];
export default { simple: true, competences, automatismes, exercices };
