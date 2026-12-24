// Banque d'exercices interactifs : Primaire, Organisation et gestion de données.
import { entier, choix, qcm, melanger } from "../outils.js";
import { barres, tableau, camembert, repere } from "../college-maths.js";
import { q, exo, niv, val, cours, meth, relier, distincts } from "../primaire.js";

const competences = { tableau: cours("1. Le tableau"), double: meth("Lire un tableau à double entrée"), barres: meth("Lire un diagramme en barres"), courbe: meth("Lire une courbe"), disque: cours("4. Le diagramme circulaire") };
const THEMES = [["animal", ["chat", "chien", "lapin", "poisson"]], ["fruit", ["pomme", "banane", "poire", "kiwi"]], ["sport", ["football", "danse", "judo", "tennis"]], ["couleur", ["rouge", "bleu", "vert", "jaune"]]];
const tot = (t) => t.reduce((a, b) => a + b, 0);
const enquete = (max) => { const [nom, mots] = choix(THEMES); return { nom, mots, n: distincts(4, 2, max) }; };
const tab = (e) => tableau([`**${e.nom}**`, ...e.mots], ["**élèves**", ...e.n.map((x) => `$${x}$`)]);
const dia = (e) => barres(e.mots, e.n, [e.nom, "élèves"], 66);
// Trois questions possibles sur une enquête : lecture, plus grand, total, écart
const surEnquete = (e, fig, c) => {
  const i = entier(0, 3), j = (i + entier(1, 3)) % 4, [a, b] = e.n[i] > e.n[j] ? [i, j] : [j, i], M = e.n.indexOf(Math.max(...e.n)), m = e.n.indexOf(Math.min(...e.n));
  return choix([
    () => q(`Combien d'élèves ont choisi « ${e.mots[i]} » ?${fig(e)}`, val(e.n[i]), c, `On lit : $${e.n[i]}$.`),
    () => q(`Quelle réponse a eu le plus de voix ?${fig(e)}`, qcm(e.mots, M), c, `« ${e.mots[M]} », avec $${e.n[M]}$ élèves.`),
    () => q(`Quelle réponse a eu le moins de voix ?${fig(e)}`, qcm(e.mots, m), c, `« ${e.mots[m]} », avec $${e.n[m]}$ élèves.`),
    () => q(`Combien d'élèves ont choisi « ${e.mots[a]} » de plus que « ${e.mots[b]} » ?${fig(e)}`, val(e.n[a] - e.n[b]), c, `$${e.n[a]} - ${e.n[b]} = ${e.n[a] - e.n[b]}$.`),
  ])();
};
const total = (e, fig, c) => q(`Chaque élève a donné une réponse. Combien d'élèves ont répondu ?${fig(e)}`, val(tot(e.n)), c, `$${e.n.join(" + ")} = ${tot(e.n)}$.`);
const croise = (max) => { const [a, b, c, d] = Array.from({ length: 4 }, () => entier(2, max)); return { a, b, c, d, t: (f = {}) => tableau(["", "**filles**", "**garçons**", "**total**"], ["**à pied**", ...[a, b, a + b].map((x, i) => f[i] || `$${x}$`)], ["**en vélo**", ...[c, d, c + d].map((x, i) => f[3 + i] || `$${x}$`)], ["**total**", ...[a + c, b + d, a + b + c + d].map((x, i) => f[6 + i] || `$${x}$`)]) }; };
const meteo = () => { const y = [5 * entier(0, 2)]; for (let i = 1; i < 5; i++) y.push(Math.min(25, Math.max(0, y[i - 1] + 5 * choix([1, 2, i > 2 ? -1 : 1, i > 2 ? -2 : 1])))); return y.map((t, i) => [2 * i, t]); };
const courbe = (p) => repere({ x: [0, 8], y: [0, 25], py: 5, ux: 44, uy: 7, courbes: [{ f: relier(p) }], noms: ["heures", "°C"], alt: "Température au fil des heures" });
const part = (k) => ({ 2: "la moitié", 4: "un quart" }[k]);

const automatismes = [
  niv("CP", () => surEnquete(enquete(10), tab, "tableau")), niv("CP", () => surEnquete(enquete(9), dia, "barres")), niv("CP", () => total(enquete(9), tab, "tableau")),
  niv("CE1", () => surEnquete(enquete(12), dia, "barres")), niv("CE1", () => total(enquete(12), dia, "barres")), niv("CE1", () => surEnquete(enquete(60), tab, "tableau")),
  niv("CE2", () => surEnquete(enquete(20), dia, "barres")),
  niv("CE2", () => { const T = croise(15), [x, l, c] = choix([[T.a, "filles", "à pied"], [T.b, "garçons", "à pied"], [T.c, "filles", "en vélo"], [T.d, "garçons", "en vélo"]]); return q(`Combien de ${l} viennent ${c} ?${T.t()}`, val(x), "double", `Au croisement de la ligne « ${c} » et de la colonne « ${l} » : $${x}$.`); }),
  niv("CE2", () => { const T = croise(18); return q(`Quel nombre manque dans le tableau ?${T.t({ 1: "?" })}`, val(T.b), "double", `Sur la ligne « à pied » : $${T.a + T.b} - ${T.a} = ${T.b}$.`); }),
  niv("CM1", () => { const p = meteo(), i = entier(0, 4); return q(`Quelle est la température à $${p[i][0]}$ h ?${courbe(p)}`, val(p[i][1], "°C"), "courbe", `On part de $${p[i][0]}$ en bas, on monte jusqu'à la courbe, puis on lit à gauche : $${p[i][1]}$.`); }),
  niv("CM1", () => { const p = meteo(), i = entier(0, 3), s = p[i + 1][1] - p[i][1]; return q(`Entre $${2 * i}$ h et $${2 * i + 2}$ h, la température :${courbe(p)}`, qcm(["monte", "ne change pas", "baisse"], s > 0 ? 0 : s ? 2 : 1), "courbe", `Elle passe de $${p[i][1]}$ à $${p[i + 1][1]}$ °C.`); }),
  niv("CM1", () => { const T = croise(60); return q(`Quel nombre manque dans le tableau ?${T.t({ 3: "?" })}`, val(T.c), "double", `Dans la colonne « filles » : $${T.a + T.c} - ${T.a} = ${T.c}$.`); }),
  niv("CM2", () => { const u = entier(2, 12), [nom, mots] = choix(THEMES), k = choix([2, 4]), i = k === 2 ? 0 : 1; return q(`$${4 * u}$ élèves ont répondu à une enquête (${nom === "couleur" ? "couleur préférée" : nom + " préféré"}). « ${mots[i]} » occupe ${part(k)} du disque. Combien d'élèves ont choisi « ${mots[i]} » ?${camembert([[mots[0], 2 * u], [mots[1], u], [mots[2], u]])}`, val((4 * u) / k), "disque", `On divise par $${k}$ : $${4 * u} : ${k} = ${(4 * u) / k}$.`); }),
  niv("CM2", () => { const [, mots] = choix(THEMES), t = melanger([1, 2, 5]), i = t.indexOf(5); return q(`Quelle réponse a eu plus de la moitié des voix ?${camembert(t.map((x, j) => [mots[j], x]))}`, qcm(mots.slice(0, 3), i), "disque", `La part « ${mots[i]} » est plus grande qu'un demi-disque.`); }),
  niv("CM2", () => { const p = meteo(), M = Math.max(...p.map(([, y]) => y)), m = Math.min(...p.map(([, y]) => y)); return q(`Quel est l'écart entre la température la plus haute et la plus basse ?${courbe(p)}`, val(M - m, "°C"), "courbe", `$${M} - ${m} = ${M - m}$.`); }),
];

const exercices = [
  exo("CP", 1, "L'enquête de la classe", () => { const e = enquete(8), i = entier(0, 3), M = e.n.indexOf(Math.max(...e.n)); return [`Voici les réponses des élèves.${tab(e)}`, [q(`Combien d'élèves ont choisi « ${e.mots[i]} » ?`, val(e.n[i]), "tableau", `$${e.n[i]}$.`), q("Quelle réponse a eu le plus de voix ?", qcm(e.mots, M), "tableau", `« ${e.mots[M]} ».`), q("Combien d'élèves ont répondu en tout ?", val(tot(e.n)), "tableau", `$${e.n.join(" + ")} = ${tot(e.n)}$.`)]]; }),
  exo("CE1", 2, "Lire les barres", () => { const e = enquete(12), M = e.n.indexOf(Math.max(...e.n)), m = e.n.indexOf(Math.min(...e.n)); return [`Observe le diagramme.${dia(e)}`, [q("Quelle est la barre la plus haute ?", qcm(e.mots, M), "barres", `« ${e.mots[M]} », avec $${e.n[M]}$ élèves.`), q("Combien d'élèves pour la barre la plus basse ?", val(e.n[m]), "barres", `« ${e.mots[m]} » : $${e.n[m]}$.`), q("Quel est l'écart entre ces deux barres ?", val(e.n[M] - e.n[m]), "barres", `$${e.n[M]} - ${e.n[m]} = ${e.n[M] - e.n[m]}$.`)]]; }),
  exo("CE2", 3, "Le tableau à compléter", () => { const T = croise(20); return [`Des nombres ont été effacés.${T.t({ 0: "A", 5: "B", 8: "C" })}`, [q("Quel nombre se cache derrière A ?", val(T.a), "double", `$${T.a + T.b} - ${T.b} = ${T.a}$.`), q("Quel nombre se cache derrière B ?", val(T.c + T.d), "double", `$${T.c} + ${T.d} = ${T.c + T.d}$.`), q("Quel nombre se cache derrière C ?", val(T.a + T.b + T.c + T.d), "double", `$${T.a + T.b} + ${T.c + T.d} = ${T.a + T.b + T.c + T.d}$.`)]]; }),
  exo("CM1", 3, "La matinée au refuge", () => { const p = [[0, 5], [2, 5 * entier(0, 1)], [4, 10], [6, 5 * entier(3, 4)], [8, 25]]; return [`On relève la température toutes les 2 heures.${courbe(p)}`, [q("Quelle est la température à 6 h ?", val(p[3][1], "°C"), "courbe", `$${p[3][1]}$.`), q("À quelle heure fait-il 10 °C ?", val(4, "h"), "courbe", "On part de 10 à gauche, on va jusqu'à la courbe et on lit en bas : 4."), q("De combien de degrés la température monte-t-elle entre 4 h et 8 h ?", val(15, "°C"), "courbe", "$25 - 10 = 15$.")]]; }),
  exo("CM2", 4, "Le disque des transports", () => { const u = entier(3, 9), N = 8 * u; return [`$${N}$ élèves disent comment ils viennent. La moitié vient à pied, un quart en bus, et les parts « vélo » et « voiture » sont égales.${camembert([["à pied", 4 * u], ["bus", 2 * u], ["vélo", u], ["voiture", u]])}`, [q("Combien viennent à pied ?", val(4 * u), "disque", `$${N} : 2 = ${4 * u}$.`), q("Combien viennent en bus ?", val(2 * u), "disque", `$${N} : 4 = ${2 * u}$.`), q("Combien viennent en vélo ?", val(u), "disque", `Il reste $${N} - ${4 * u} - ${2 * u} = ${2 * u}$ élèves, partagés en deux : $${u}$.`)]]; }),
  exo("CM2", 5, "Deux classes, un diagramme", () => { const e = enquete(20), k = entier(1, 5); return [`Le diagramme montre les réponses de la classe A. Dans la classe B, chaque réponse a eu $${k}$ voix de plus.${dia(e)}`, [q("Combien d'élèves ont répondu dans la classe A ?", val(tot(e.n)), "barres", `$${e.n.join(" + ")} = ${tot(e.n)}$.`), q("Combien d'élèves ont répondu dans la classe B ?", val(tot(e.n) + 4 * k), "barres", `4 réponses, $${k}$ voix de plus à chaque fois : $${tot(e.n)} + 4 * ${k} = ${tot(e.n) + 4 * k}$.`), q(`Combien d'élèves des deux classes ont choisi « ${e.mots[0]} » ?`, val(2 * e.n[0] + k), "barres", `$${e.n[0]} + ${e.n[0] + k} = ${2 * e.n[0] + k}$.`)]]; }),
];
export default { simple: true, competences, automatismes, exercices };
