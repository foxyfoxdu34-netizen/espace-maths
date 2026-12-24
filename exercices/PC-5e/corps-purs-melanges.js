// Banque d'exercices interactifs : physique-chimie 5e, Corps purs et mélanges.
import { entier, choix, melanger, qcmMelange } from "../outils.js";
import { R, f, v, rep, ent, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  classer: fiche("Classer une matière", "Classer une matière"),
  pur: cours("Corps pur ou mélange ?", "1. Corps pur ou mélange ?"),
  homogene: cours("Mélange homogène ou hétérogène", "2. Mélange homogène ou hétérogène"),
  miscible: fiche("Tester la miscibilité de deux liquides", "Tester la miscibilité de deux liquides"),
  couches: cours("Liquides miscibles ou non miscibles", "3. Liquides miscibles ou non miscibles"),
  air: cours("L'air est un mélange", "4. L'air est un mélange"),
  eau: fiche("Rechercher la présence d'eau", "Rechercher la présence d'eau"),
};
const TEST = [["une tomate", true], ["de l'huile", false], ["du lait", true], ["de la mie de pain", true], ["du sucre en poudre", false], ["du jus d'orange", true], ["du sel sec", false]];

const automatismes = [
  tri("classer", (x) => `${x} est :`, { "un corps pur": ["L'eau distillée", "Le dioxygène", "Le fer", "Le diazote"], "un mélange": ["L'air", "L'eau de mer", "Le lait", "L'eau minérale", "Le jus de pomme"] }),
  tri("homogene", (x) => `${x} : à l'œil nu, ce mélange est :`, { homogène: ["De l'eau sucrée", "Du vinaigre dans de l'eau", "Du café filtré", "De l'eau salée"], hétérogène: ["De l'eau et du sable", "De l'eau et de l'huile", "Une salade de fruits", "De l'eau boueuse", "Un jus avec de la pulpe"] }),
  tri("couches", (x) => `${x} : ces deux liquides sont :`, { miscibles: ["L'eau et le sirop", "L'eau et le vinaigre", "L'eau et l'alcool"], "non miscibles": ["L'eau et l'huile", "L'huile et le vinaigre"] }),
  () => { const k = entier(2, 40); return q(`Quel est, à peu près, le volume de dioxygène dans ${v(5 * k, U.L)} d'air ? (un cinquième de l'air)`, rep(k, U.L), "air", R`$${5 * k} \div 5 = ${k}\ \mathrm{L}$.`); },
  () => { const k = entier(2, 30); return q(`Quel est, à peu près, le volume de diazote dans ${v(5 * k, U.L)} d'air ? (quatre cinquièmes de l'air)`, rep(4 * k, U.L), "air", R`$${5 * k} \div 5 \times 4 = ${4 * k}\ \mathrm{L}$.`); },
  () => { const [n, e] = choix(TEST); return q(`On dépose du sulfate de cuivre anhydre sur ${n}. La poudre :`, qcmMelange(e ? "devient bleue" : "reste blanche", e ? "reste blanche" : "devient bleue"), "eau", e ? "La substance contient de l'eau." : "La substance ne contient pas d'eau."); },
  qcms("miscible", [
    ["Après agitation puis repos, on observe deux couches. Les liquides sont :", "Ils se sont séparés.", "non miscibles", "miscibles", "purs"],
    ["Après agitation puis repos, on observe un seul liquide limpide. Les liquides sont :", "Le mélange est homogène.", "miscibles", "non miscibles", "gelés"],
    ["Pour tester la miscibilité, après avoir agité, il faut :", "Sinon, on ne voit pas si les liquides se séparent.", "laisser reposer", "chauffer", "filtrer"],
  ]),
  qcms("air", [
    ["Le gaz le plus abondant dans l'air est :", "Il représente environ quatre cinquièmes de l'air.", "le diazote", "le dioxygène", "le dioxyde de carbone"],
    ["Le gaz de l'air indispensable à la respiration est :", "Il représente environ un cinquième de l'air.", "le dioxygène", "le diazote", "l'argon"],
  ]),
  vfs("pur", [
    ["Un liquide limpide est toujours un corps pur.", false, "l'eau sucrée est limpide, mais c'est un mélange."],
    ["Une eau minérale est un mélange.", true, "elle contient des sels minéraux."],
    ["Un corps pur contient une seule espèce chimique.", true, "c'est la définition."],
    ["Un jus « 100 % pur jus » est un corps pur.", false, "il contient de l'eau, des sucres, des vitamines."],
  ]),
];

const exercices = [
  exo(1, () => { const c = entier(4, 12) * 10, m = entier(5, 30), k = choix([0.5, 1.5, 2]); return {
    titre: "L'étiquette d'une eau minérale",
    enonce: `Un litre d'une eau minérale contient ${v(c, U.mg)} de calcium et ${v(m, U.mg)} de magnésium.`,
    questions: [
      q("Cette eau est :", qcmMelange("un mélange homogène", "un mélange hétérogène", "un corps pur"), "classer", "Elle a plusieurs constituants, que l'on ne distingue pas à l'œil nu."),
      q(`Masse de calcium dans ${v(k, U.L)} :`, rep(k * c, U.mg), "pur", R`$${f(k)} \times ${c} = ${f(k * c)}\ \mathrm{mg}$.`),
    ] }; }),
  exo(2, () => { const l = melanger(TEST).slice(0, 4), n = l.filter((x) => x[1]).length; return {
    titre: "Chercher de l'eau",
    enonce: `On teste quatre substances avec du sulfate de cuivre anhydre : ${l.map(([x, e]) => `${x}, ${e ? "bleu" : "blanc"}`).join(" ; ")}.`,
    questions: [
      q("Couleur de la poudre avant le test :", qcmMelange("blanche", "bleue", "rouge"), "eau", "Elle bleuit seulement en présence d'eau."),
      q("Combien de ces substances contiennent de l'eau ?", ent(n), "eau", "On compte les tests où la poudre est devenue bleue."),
      q("Ce test prouve-t-il que l'eau est pure ?", qcmMelange("non", "oui"), "eau", "Il montre seulement la présence d'eau."),
    ] }; }),
  exo(3, () => { const m = choix([79, 85, 92]), V = 100; return {
    titre: "Deux liquides dans un tube",
    enonce: `On agite de l'eau et un liquide X, puis on laisse reposer : deux couches apparaissent. ${v(V, U.mL)} du liquide X ont une masse de ${v(m, U.g)}.`,
    questions: [
      q("L'eau et le liquide X sont :", qcmMelange("non miscibles", "miscibles"), "miscible", "Ils forment deux couches après repos."),
      q("Masse de 100 mL d'eau :", rep(100, U.g), "couches", "Un litre d'eau a une masse d'un kilogramme, donc 100 mL ont une masse de 100 g."),
      q("Le liquide du dessus est :", qcmMelange("le liquide X", "l'eau"), "couches", "À volume égal, le liquide X est plus léger."),
      q("Le mélange obtenu est :", qcmMelange("hétérogène", "homogène"), "homogene", "On distingue les deux liquides."),
    ] }; }),
  exo(4, () => { const a = entier(3, 6), b = entier(2, 5), V = a * b * 2.5, r = choix([15, 20, 25]), h = entier(6, 9); return {
    titre: "L'air de la chambre",
    enonce: `Une chambre mesure ${v(a, U.m)} sur ${v(b, U.m)}, avec une hauteur de ${v(2.5, U.m)}. Le dioxygène occupe un cinquième du volume de l'air.`,
    questions: [
      q("Volume d'air :", rep(V, U.m3), "air", R`$${a} \times ${b} \times 2{,}5 = ${f(V)}\ \mathrm{m^3}$.`),
      q("Volume de dioxygène, en mètres cubes :", rep(V / 5, U.m3), "air", R`$${f(V)} \div 5 = ${f(V / 5)}\ \mathrm{m^3}$.`),
      q("Volume de dioxygène, en litres :", rep(V * 200, U.L), "air", R`$${f(V / 5)} \times 1\,000 = ${f(V * 200)}\ \mathrm{L}$.`),
      q(`Un dormeur utilise ${v(r, U.L)} de dioxygène par heure. Volume utilisé en ${v(h, U.h)} :`, rep(r * h, U.L), "air", R`$${r} \times ${h} = ${r * h}\ \mathrm{L}$.`),
    ] }; }),
  exo(5, () => { const L = [["l'eau distillée", "bleue", "une seule couche", "palier à 100 °C"], ["l'eau salée", "bleue", "une seule couche", "pas de palier"], ["l'éthanol", "blanche", "une seule couche", "palier à 78 °C"], ["l'huile", "blanche", "deux couches", "non mesuré"]], l = melanger(L), lettre = (n) => "ABCD"[l.findIndex((x) => x[0] === n)]; return {
    titre: "L'enquête des quatre flacons",
    enonce: `Quatre flacons contiennent de l'eau distillée, de l'eau salée, de l'éthanol et de l'huile. Voici trois tests : couleur du sulfate de cuivre, mélange avec de l'eau, ébullition. ${l.map((x, i) => `Flacon ${"ABCD"[i]} : ${x[1]}, ${x[2]}, ${x[3]}`).join(" ; ")}.`,
    questions: L.map(([n], i) => q(`Le flacon qui contient ${n} est :`, qcmMelange(lettre(n), "A", "B", "C", "D"), ["pur", "pur", "eau", "couches"][i], ["Il contient de l'eau et bout avec un palier à 100 °C.", "Il contient de l'eau, mais n'a pas de palier : c'est un mélange.", "Il ne contient pas d'eau et bout à 78 °C.", "L'huile et l'eau ne sont pas miscibles."][i])),
  }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
