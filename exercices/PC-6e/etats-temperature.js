// Banque d'exercices interactifs : physique-chimie 6e, États de la matière et température.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  etats: cours("Solide, liquide ou gaz", "1. Solide, liquide ou gaz"),
  changements: cours("Les changements d'état", "2. Les changements d'état"),
  temperature: cours("Mesurer une température", "3. Mesurer une température"),
  palier: cours("Le palier de température", "4. Le palier de température"),
  evaporation: cours("Évaporation et ébullition", "5. Évaporation et ébullition"),
  relever: fiche("Relever une température", "Relever une température"),
  reperer: fiche("Repérer un palier", "Repérer un palier"),
};
const NOMS = ["fusion", "solidification", "vaporisation", "liquéfaction"];
const CAS = [["Un glaçon devient de l'eau liquide", 0], ["Du chocolat coule dans une casserole chaude", 0], ["L'eau devient de la glace", 1], ["La cire d'une bougie éteinte durcit", 1], ["Une flaque sèche au soleil", 2], ["L'eau bout dans une casserole", 2], ["De la buée se forme sur un miroir froid", 3], ["Des gouttes apparaissent sous un couvercle", 3]];
const etat = (t) => (t < 0 ? "solide" : t < 100 ? "liquide" : "gazeux");

const automatismes = [
  () => { const [x, k] = choix(CAS); return q(`${x}. C'est une :`, qcmMelange(NOMS[k], ...NOMS), "changements", `C'est une ${NOMS[k]}.`); },
  tri("etats", (x) => `${x} : dans quel état ?`, { solide: ["Le sable", "Un glaçon", "Le sucre en poudre", "Une pierre"], liquide: ["L'huile", "Le lait", "La pluie", "Le vinaigre"], gazeux: ["L'air", "La vapeur d'eau", "Le dioxygène"] }, (x, e) => `C'est l'état ${e}.`),
  () => { const t = choix([-20, -12, -5, 8, 25, 60, 95, 110, 130]); return q(`Au niveau de la mer, l'eau pure à ${v(t, U.C)} est à l'état :`, qcmMelange(etat(t), "solide", "liquide", "gazeux"), "temperature", "L'eau est solide sous 0 °C, liquide entre 0 °C et 100 °C, gazeuse au-dessus de 100 °C."); },
  () => { const a = entier(2, 9), b = entier(3, 15); return q(`La température passe de ${v(-a, U.C)} à ${v(b, U.C)}. De combien de degrés a-t-elle augmenté ?`, rep(a + b, U.C), "relever", R`${a} degrés pour arriver à $0$, puis ${b} degrés : $${a} + ${b} = ${a + b}\ \mathrm{^\circ C}$.`); },
  () => { const p = choix([1, 2]), n = entier(1, 4), d = entier(1, 7) * 10; return q(`Sur un thermomètre, un petit intervalle vaut ${v(p, U.C)}. Le liquide s'arrête ${n} intervalle${n > 1 ? "s" : ""} au-dessus de ${v(d, U.C)}. Quelle est la température ?`, rep(d + n * p, U.C, { abs: 0.4 }), "relever", R`$${d} + ${n} \times ${p} = ${d + n * p}\ \mathrm{^\circ C}$.`); },
  () => { const T = entier(12, 40), a = T + entier(3, 6), b = a + entier(4, 8), c = T - entier(2, 5); return q(`On refroidit un liquide. Températures relevées, en degrés : ${b} ; ${a} ; ${T} ; ${T} ; ${T} ; ${c}. À quelle température se solidifie-t-il ?`, rep(T, U.C, { abs: 0.4 }), "reperer", `La valeur ${T} se répète : c'est le palier.`); },
  qcms("palier", [
    ["Pendant la fusion de la glace pure, la température :", "C'est un palier.", R`reste à $0\ \mathrm{^\circ C}$`, "augmente", "diminue"],
    ["Le trait horizontal d'une courbe de température s'appelle :", "La température ne change pas.", "un palier", "un sommet", "un axe"],
    ["Pendant le palier de fusion, on observe :", "Le changement d'état n'est pas terminé.", "du solide et du liquide", "seulement du solide", "seulement du gaz"],
  ]),
  qcms("evaporation", [
    ["Le linge sèche dehors. C'est une :", "Elle se fait à la surface, à toute température.", "évaporation", "ébullition", "fusion"],
    ["De grosses bulles se forment dans tout le liquide. C'est une :", "L'eau pure bout à 100 °C au niveau de la mer.", "ébullition", "évaporation", "solidification"],
  ]),
  vfs("etats", [
    ["La vapeur d'eau est visible.", false, "c'est un gaz invisible ; le nuage est fait de gouttes d'eau."],
    ["Un solide garde sa forme.", true, "il a une forme propre."],
    ["Un gaz a un volume propre.", false, "il occupe toute la place offerte."],
  ]),
  vfs("changements", [
    ["Un changement d'état est réversible.", true, "on peut revenir à l'état de départ."],
    ["Pour solidifier un liquide, on le chauffe.", false, "on le refroidit."],
    ["La fusion se produit quand on chauffe.", true, "le solide devient liquide."],
  ]),
];

const exercices = [
  exo(1, () => { const [x, k] = choix(CAS); return {
    titre: "Nommer et expliquer",
    enonce: `On observe : « ${x}. »`,
    questions: [
      q("Nom du changement d'état :", qcmMelange(NOMS[k], ...NOMS), "changements", `C'est une ${NOMS[k]}.`),
      q("Pour ce changement d'état, la matière est :", qcmMelange(k % 2 ? "refroidie" : "chauffée", k % 2 ? "chauffée" : "refroidie"), "changements", k % 2 ? "La solidification et la liquéfaction se font en refroidissant." : "La fusion et la vaporisation se font en chauffant."),
    ] }; }),
  exo(2, () => { const p = choix([2, 5]), i = 10 / p, d = entier(1, 5) * 10, n = p === 5 ? 1 : entier(1, 4), m = entier(1, 3); return {
    titre: "Lire un thermomètre",
    enonce: `Un thermomètre porte un nombre tous les ${v(10, U.C)}. Il y a ${i} intervalles égaux entre deux nombres.`,
    questions: [
      q("Un intervalle vaut :", rep(p, U.C), "relever", R`$10 \div ${i} = ${p}\ \mathrm{^\circ C}$.`),
      q(`Le liquide s'arrête ${n} intervalle${n > 1 ? "s" : ""} au-dessus de ${v(d, U.C)}. Température :`, rep(d + n * p, U.C, { abs: 0.4 }), "relever", R`$${d} + ${n} \times ${p} = ${d + n * p}\ \mathrm{^\circ C}$.`),
      q(`Elle augmente encore de ${m} intervalle${m > 1 ? "s" : ""}. Nouvelle température :`, rep(d + (n + m) * p, U.C, { abs: 0.4 }), "relever", R`$${d + n * p} + ${m} \times ${p} = ${d + (n + m) * p}\ \mathrm{^\circ C}$.`),
    ] }; }),
  exo(3, () => { const pas = choix([1, 2, 5]), i = entier(2, 3), l = entier(2, 4), T = [...Array(i)].map((_, k) => -4 * (i - k)).concat(Array(l + 1).fill(0), [4, 9]); return {
    titre: "La glace fond",
    enonce: `On chauffe de la glace pilée et on note la température.\n\nDurée (min) : ${T.map((_, k) => k * pas).join(" ; ")}.\n\nTempérature (°C) : ${T.join(" ; ").replace(/-/g, "−")}.`,
    questions: [
      q("Le palier commence à l'instant :", rep(i * pas, U.min), "reperer", R`La température atteint $0\ \mathrm{^\circ C}$ à $${i * pas}\ \mathrm{min}$.`),
      q("Durée du palier :", rep(l * pas, U.min), "reperer", R`$${(i + l) * pas} - ${i * pas} = ${l * pas}\ \mathrm{min}$.`),
      q("Changement d'état pendant le palier :", qcmMelange("fusion", ...NOMS), "changements", "Le solide devient liquide."),
      q("À la dernière mesure, l'eau est :", qcmMelange("liquide", "solide", "solide et liquide"), "palier", "Le palier est terminé : toute la glace a fondu."),
    ] }; }),
  exo(4, () => { const T = entier(45, 62), a = T + entier(15, 30), b = entier(18, 25), d = entier(6, 15); return {
    titre: "La cire qui refroidit",
    enonce: `Une cire liquide refroidit de ${v(a, U.C)} à ${v(T, U.C)}, reste à ${v(T, U.C)} pendant ${v(d, U.min)}, puis refroidit jusqu'à ${v(b, U.C)}.`,
    questions: [
      q("Changement d'état observé :", qcmMelange("solidification", ...NOMS), "changements", "Le liquide devient solide en refroidissant."),
      q("Température de solidification :", rep(T, U.C, { abs: 0.4 }), "reperer", "C'est la température du palier."),
      q("Si on réchauffe cette cire, elle fondra à :", rep(T, U.C, { abs: 0.4 }), "palier", "La fusion et la solidification ont lieu à la même température."),
      q("Baisse totale de température :", rep(a - b, U.C), "relever", R`$${a} - ${b} = ${a - b}\ \mathrm{^\circ C}$.`),
    ] }; }),
  exo(5, () => { const m = entier(4, 9) * 100, p = entier(2, 5) * 10, t = entier(3, 6); return {
    titre: "L'eau qui bout",
    enonce: `Une casserole contient ${v(m, U.g)} d'eau pure qui bout, au niveau de la mer. Chaque minute, ${v(p, U.g)} d'eau deviennent de la vapeur.`,
    questions: [
      q("Température de l'eau :", rep(100, U.C, { abs: 0.5 }), "temperature", "L'eau pure bout à 100 °C au niveau de la mer."),
      q(`Masse d'eau vaporisée en ${v(t, U.min)} :`, rep(p * t, U.g), "evaporation", R`$${t} \times ${p} = ${p * t}\ \mathrm{g}$.`),
      q("Masse d'eau liquide restante :", rep(m - p * t, U.g, { rel: 0.005 }), "evaporation", R`$${m} - ${p * t} = ${m - p * t}\ \mathrm{g}$.`),
      q("On monte le feu au maximum. La température de l'eau :", qcmMelange(R`reste à $100\ \mathrm{^\circ C}$`, "augmente beaucoup", "diminue"), "palier", "Pendant l'ébullition, la température ne change pas."),
      q("Qu'est-ce qui change alors ?", qcmMelange("l'eau se vaporise plus vite", "l'eau devient solide", "rien du tout"), "evaporation", "Il y a plus de bulles : l'eau disparaît plus vite."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
