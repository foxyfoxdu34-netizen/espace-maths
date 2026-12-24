// Banque d'exercices interactifs : physique-chimie 6e, Comparer des matières : masse pour un même volume.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  volume: cours("Même volume, masses différentes", "1. Même volume, masses différentes"),
  masse: cours("Même masse, volumes différents", "2. Même masse, volumes différents"),
  miscibles: cours("Des liquides qui ne se mélangent pas", "4. Des liquides qui ne se mélangent pas"),
  dessus: cours("Prévoir le liquide du dessus", "5. Prévoir le liquide du dessus"),
  comparer: fiche("Comparer deux matières", "Comparer deux matières"),
  proportion: fiche("Calculer une masse par proportionnalité", "Calculer une masse par proportionnalité"),
  couches: fiche("Prévoir l'ordre des couches", "Prévoir l'ordre des couches"),
};
// [nom, masse d'un litre en g]
const LIQ = [["huile", 920], ["miel", 1400], ["lait", 1030], ["alcool", 790], ["sirop", 1300]];
const NM = [["l'huile", 920], ["l'essence", 750], ["le pétrole", 850]];

const automatismes = [
  () => { const x = choix([2, 3, 5, 7, 10, 12, 25]); return q(`Quelle est la masse de ${v(x, U.L)} d'eau ?`, rep(x, U.kg), "volume", "Un litre d'eau a une masse d'un kilogramme."); },
  () => { const x = choix([100, 200, 250, 500, 750]); return q(`Quelle est la masse de ${v(x, U.mL)} d'eau ?`, rep(x, U.g), "volume", R`$1\ \mathrm{L}$ d'eau, soit $1\,000\ \mathrm{mL}$, a une masse de $1\,000\ \mathrm{g}$.`); },
  () => { const [n, m] = choix(LIQ), k = entier(2, 9); return q(`${v(1, U.L)} d'un liquide (${n}) a une masse de ${v(m, U.g)}. Quelle est la masse de ${v(k, U.L)} ?`, rep(k * m, U.g, { rel: 0.005 }), "proportion", R`$${k} \times ${f(m)} = ${f(k * m)}\ \mathrm{g}$.`); },
  () => { const [n, m] = choix(LIQ), k = entier(2, 6); return q(`${v(k, U.L)} d'un liquide (${n}) ont une masse de ${v(k * m, U.g)}. Quelle est la masse d'un litre ?`, rep(m, U.g, { rel: 0.005 }), "proportion", R`$${f(k * m)} \div ${k} = ${f(m)}\ \mathrm{g}$.`); },
  () => { const a = entier(8, 20) * 10, b = entier(70, 99); return q(`Un verre vide a une masse de ${v(a, U.g)}. Avec ${v(100, U.mL)} d'un liquide, il a une masse de ${v(a + b, U.g)}. Quelle est la masse du liquide ?`, rep(b, U.g), "comparer", R`$${a + b} - ${a} = ${b}\ \mathrm{g}$.`); },
  () => { const [n, m] = choix(NM); return q(`${v(1, U.L)} d'eau a une masse de $1\\,000\\ \\mathrm{g}$. Pour ${n}, c'est ${v(m, U.g)}. Au repos, quel liquide est au-dessus ?`, qcmMelange(n, "l'eau"), "dessus", "Le liquide le plus léger pour un même volume est au-dessus."); },
  tri("miscibles", (x) => `L'eau et ${x} sont :`, { miscibles: ["le sirop", "le vinaigre", "l'alcool"], "non miscibles": ["l'huile", "le pétrole", "l'essence"] }, (x, c) => (c === "miscibles" ? "Ils se mélangent complètement." : "Ils forment deux couches.")),
  qcms("masse", [
    ["Quelle est la masse la plus grande ?", "Un kilogramme, c'est toujours un kilogramme.", "elles sont égales", R`$1\ \mathrm{kg}$ de plomb`, R`$1\ \mathrm{kg}$ de plumes`],
    [R`Qui occupe le plus de place : $1\ \mathrm{kg}$ de plumes ou $1\ \mathrm{kg}$ de plomb ?`, "À masse égale, les volumes sont différents.", "les plumes", "le plomb", "c'est pareil"],
  ]),
  vfs("proportion", [
    ["Si le volume d'eau double, sa masse double.", true, "pour une même matière, la masse est proportionnelle au volume."],
    ["Si le volume d'huile est divisé par deux, sa masse ne change pas.", false, "elle est aussi divisée par deux."],
  ]),
  vfs("dessus", [
    ["Si l'on verse l'eau après l'huile, l'eau reste au-dessus.", false, "l'eau passe toujours au-dessous de l'huile."],
    ["L'ordre des couches ne dépend pas de la quantité versée.", true, "on compare les masses pour un même volume."],
  ]),
];

const exercices = [
  exo(1, () => { const x = entier(3, 9), m = choix([0.5, 1, 1.5]); return {
    titre: "Le seau d'eau",
    enonce: `Un seau vide a une masse de ${v(m, U.kg)}. On y verse ${v(x, U.L)} d'eau.`,
    questions: [
      q("Masse de l'eau :", rep(x, U.kg), "volume", "Un litre d'eau a une masse d'un kilogramme."),
      q("Masse totale :", rep(x + m, U.kg, { rel: 0.01 }), "comparer", R`$${x} + ${f(m)} = ${f(x + m)}\ \mathrm{kg}$.`),
    ] }; }),
  exo(2, () => { const [n, m] = choix(LIQ), a = entier(2, 4), b = entier(5, 10); return {
    titre: "Remplir des bidons",
    enonce: `Un bidon contient ${v(a, U.L)} d'un liquide (${n}). La masse de ce liquide est ${v(a * m, U.g)}.`,
    questions: [
      q("Masse d'un litre :", rep(m, U.g, { rel: 0.005 }), "proportion", R`$${f(a * m)} \div ${a} = ${f(m)}\ \mathrm{g}$.`),
      q(`Masse de ${v(b, U.L)} de ce liquide :`, rep(b * m, U.g, { rel: 0.005 }), "proportion", R`$${b} \times ${f(m)} = ${f(b * m)}\ \mathrm{g}$.`),
      q("Pour un même volume, ce liquide est :", qcmMelange(m > 1000 ? "plus lourd que l'eau" : "plus léger que l'eau", m > 1000 ? "plus léger que l'eau" : "plus lourd que l'eau"), "volume", R`On compare $${f(m)}\ \mathrm{g}$ et $1\,000\ \mathrm{g}$ pour un litre.`),
    ] }; }),
  exo(3, () => { const a = entier(10, 16) * 10, [n, d] = choix([["l'huile", 92], ["l'essence", 75], ["le pétrole", 85]]); return {
    titre: "Deux liquides à comparer",
    enonce: `Un verre vide a une masse de ${v(a, U.g)}. Avec ${v(100, U.mL)} d'eau, il a une masse de ${v(a + 100, U.g)}. Avec ${v(100, U.mL)} d'un autre liquide (${n.replace(/^l['e] ?/, "")}), il a une masse de ${v(a + d, U.g)}.`,
    questions: [
      q("Masse des 100 mL de ce liquide :", rep(d, U.g), "comparer", R`$${a + d} - ${a} = ${d}\ \mathrm{g}$.`),
      q("Les deux liquides ne sont pas miscibles. Quel liquide est au-dessus ?", qcmMelange(n, "l'eau"), "couches", R`$${d}\ \mathrm{g}$ contre $100\ \mathrm{g}$ pour le même volume : ${n} est au-dessus.`),
      q("On verse deux fois plus d'eau. L'ordre des couches :", qcmMelange("ne change pas", "s'inverse"), "dessus", "On compare toujours des volumes égaux."),
      q(`Masse d'un litre de ce liquide :`, rep(10 * d, U.g), "proportion", R`Un litre, c'est $10$ fois $100\ \mathrm{mL}$ : $10 \times ${d} = ${10 * d}\ \mathrm{g}$.`),
    ] }; }),
  exo(4, () => { const [A, B, C] = choix([[["miel", 140], ["eau", 100], ["huile", 92]], [["sirop", 130], ["eau", 100], ["pétrole", 85]], [["miel", 140], ["eau", 100], ["essence", 75]]]), L = [A[0], B[0], C[0]]; return {
    titre: "La tour de liquides",
    enonce: `On verse doucement trois liquides dans un verre, sans mélanger. Masse de ${v(100, U.mL)} : ${[C, A, B].map(([n, m]) => `${n}, ${v(m, U.g)}`).join(" ; ")}.`,
    questions: [
      q("Liquide tout en bas :", qcmMelange(A[0], ...L), "couches", "C'est le plus lourd pour un même volume."),
      q("Liquide tout en haut :", qcmMelange(C[0], ...L), "couches", "C'est le plus léger pour un même volume."),
      q(`Masse de ${v(500, U.mL)} du liquide du bas :`, rep(5 * A[1], U.g), "proportion", R`$5 \times ${A[1]} = ${5 * A[1]}\ \mathrm{g}$.`),
      q(R`Un objet de $100\ \mathrm{mL}$ a une masse de $95\ \mathrm{g}$. Dans l'eau seule, il :`, qcmMelange("flotte", "coule"), "dessus", "Pour un même volume, il est plus léger que l'eau."),
    ] }; }),
  exo(5, () => { const [n, d] = choix([["argent", 105], ["or", 193]]), k = entier(3, 6), vrai = choix([true, false]), autre = 89, a = entier(10, 20) * 10, m = k * (vrai ? d : autre); return {
    titre: "Le métal mystère",
    enonce: `Un vendeur affirme qu'une statuette est en ${n} pur. Sa masse est ${v(m, U.g)}. Plongée dans ${v(a, U.mL)} d'eau, elle fait monter le niveau à ${v(a + 10 * k, U.mL)}. Un morceau de ${v(10, U.mL)} de ce métal pur a une masse de ${v(d, U.g)}.`,
    questions: [
      q("Volume de la statuette :", rep(10 * k, U.mL), "comparer", R`$${a + 10 * k} - ${a} = ${10 * k}\ \mathrm{mL}$.`),
      q(`Masse qu'elle aurait si elle était en ${n} pur :`, rep(k * d, U.g, { rel: 0.01 }), "proportion", R`$${k} \times ${d} = ${f(k * d)}\ \mathrm{g}$.`),
      q("Le vendeur dit-il la vérité ?", qcmMelange(vrai ? "c'est possible" : "non", vrai ? "non" : "c'est possible"), "comparer", vrai ? "La masse mesurée est celle du métal pur." : "La masse mesurée est trop petite."),
      q(`Masse de ${v(10, U.mL)} de la matière de la statuette :`, rep(vrai ? d : autre, U.g), "proportion", R`$${f(m)} \div ${k} = ${vrai ? d : autre}\ \mathrm{g}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
