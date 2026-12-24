// Banque d'exercices interactifs : physique-chimie 5e, Les états de la matière.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  etats: cours("Trois états physiques", "1. Trois états physiques"),
  solides: cours("Les propriétés des solides", "2. Les propriétés des solides"),
  liquides: cours("Les propriétés des liquides", "3. Les propriétés des liquides"),
  gaz: cours("Les propriétés des gaz", "4. Les propriétés des gaz"),
  reconnaitre: fiche("Reconnaître un état physique", "Reconnaître un état physique"),
  surface: fiche("Dessiner la surface d'un liquide", "Dessiner la surface d'un liquide"),
  matiere: fiche("Montrer qu'un gaz est de la matière", "Montrer qu'un gaz est de la matière"),
};
const MATIERES = { solide: ["Le sable", "Un clou en fer", "Le sucre en poudre", "Un glaçon", "Une vitre", "La farine"], liquide: ["L'huile", "Le vinaigre", "Le lait", "L'eau du robinet", "L'alcool"], gazeux: ["L'air", "Le dioxygène", "La vapeur d'eau", "Le dioxyde de carbone", "L'hélium d'un ballon"] };

const automatismes = [
  tri("etats", (x) => `${x} est à l'état :`, MATIERES, (x, e) => `${x} est à l'état ${e}.`),
  tri("reconnaitre", (x) => `Une matière ${x}. Elle est à l'état :`, { solide: ["a une forme propre et un volume propre", "garde sa forme quand on la change de récipient"], liquide: ["a un volume propre mais pas de forme propre", "coule et a une surface libre horizontale"], gazeux: ["n'a ni forme propre ni volume propre", "occupe tout l'espace offert", "peut être facilement comprimée"] }),
  () => { const a = entier(5, 12) * 10, b = entier(2, 4) * 10; return q(`On pousse le piston d'une seringue bouchée pleine d'air. Le volume passe de ${v(a, U.mL)} à ${v(b, U.mL)}. De combien a-t-il diminué ?`, rep(a - b, U.mL), "gaz", R`$${a} - ${b} = ${a - b}\ \mathrm{mL}$.`); },
  () => { const a = entier(2, 9) * 50; return q(`On verse ${v(a, U.mL)} de jus d'un verre dans un saladier. Quel est le volume de jus dans le saladier ?`, rep(a, U.mL), "liquides", "Un liquide a un volume propre : il ne change pas."); },
  () => { const m = entier(300, 450), d = entier(3, 9); return q(`Un ballon très gonflé a une masse de ${v(m, U.g)}. On laisse sortir de l'air : la masse devient ${v(m - d, U.g)}. Quelle est la masse de l'air sorti ?`, rep(d, U.g), "matiere", R`$${m} - ${m - d} = ${d}\ \mathrm{g}$.`); },
  qcms("liquides", [
    ["La surface d'un liquide en contact avec l'air s'appelle :", "Au repos, elle est plane et horizontale.", "la surface libre", "le fond", "la forme propre"],
    ["Un liquide versé dans un vase :", "Il n'a pas de forme propre.", "prend la forme du vase", "garde sa forme", "occupe tout le vase jusqu'en haut"],
  ]),
  qcms("surface", [
    ["On penche une bouteille d'eau et on attend. La surface de l'eau est :", "Elle ne dépend pas de l'inclinaison du récipient.", "horizontale", "parallèle au fond de la bouteille", "verticale"],
    ["Pour dessiner la surface d'un liquide au repos, on trace :", "La surface libre est plane.", "un trait horizontal à la règle", "un trait parallèle au fond du récipient", "une ligne ondulée"],
  ]),
  vfs("solides", [
    ["Le sable est un liquide car il coule.", false, "chaque grain garde sa forme, c'est un solide."],
    ["Un solide a un volume propre.", true, "la place qu'il occupe ne change pas."],
    ["Un solide prend la forme de son récipient.", false, "il a une forme propre."],
  ]),
  vfs("gaz", [
    ["Un gaz occupe tout l'espace offert.", true, "il n'a pas de volume propre."],
    ["On peut comprimer un gaz.", true, "il peut prendre moins de place."],
    ["Un verre « vide » ne contient aucune matière.", false, "il contient de l'air."],
    ["La vapeur d'eau est visible.", false, "c'est un gaz invisible ; le nuage blanc est fait de gouttes d'eau."],
  ]),
];

const exercices = [
  exo(1, () => { const V = entier(3, 9) * 100; return {
    titre: "Le jus dans la carafe",
    enonce: `On verse ${v(V, U.mL)} de jus d'une bouteille dans une carafe, puis on penche la carafe.`,
    questions: [
      q("L'état physique du jus est :", qcmMelange("liquide", "solide", "gazeux"), "etats", "Il coule et prend la forme du récipient."),
      q("Volume de jus dans la carafe :", rep(V, U.mL), "liquides", "Un liquide a un volume propre."),
      q("Au repos, la surface libre est :", qcmMelange("horizontale", "penchée comme la carafe"), "surface", "La surface libre d'un liquide au repos est toujours horizontale."),
    ] }; }),
  exo(2, () => { const V = entier(4, 10) * 10, d = entier(1, 3) * 10; return {
    titre: "Deux seringues",
    enonce: `Deux seringues bouchées contiennent ${v(V, U.mL)}, l'une d'air, l'autre d'eau. On appuie fort sur les pistons.`,
    questions: [
      q(`Le volume de l'air diminue de ${v(d, U.mL)}. Nouveau volume :`, rep(V - d, U.mL), "gaz", R`$${V} - ${d} = ${V - d}\ \mathrm{mL}$.`),
      q("Volume de l'eau :", rep(V, U.mL), "liquides", "On ne peut pas comprimer un liquide."),
      q("On relâche le piston de la seringue d'air. Il :", qcmMelange("revient en arrière", "reste enfoncé", "s'enfonce encore"), "gaz", "L'air reprend sa place."),
    ] }; }),
  exo(3, () => { const [n, e, p] = choix([["du miel", "liquide", "il coule lentement et sa surface devient horizontale"], ["de la semoule", "solide", "chaque grain garde sa forme"], ["du gel douche", "liquide", "il coule et prend la forme du flacon"], ["du sel fin", "solide", "chaque grain garde sa forme"]]); return {
    titre: "Solide ou liquide ?",
    enonce: `On veut connaître l'état physique d'une matière : ${n}.`,
    questions: [
      q("Pour une poudre, on doit regarder :", qcmMelange("un seul grain", "le tas entier", "la couleur"), "reconnaitre", "Le tas change de forme, mais pas les grains."),
      q("Cette matière est à l'état :", qcmMelange(e, e === "solide" ? "liquide" : "solide", "gazeux"), "reconnaitre", `Cette matière est ${e} : ${p}.`),
      q("Peut-on la comprimer facilement comme de l'air ?", qcmMelange("non", "oui"), "gaz", "Seuls les gaz se compriment facilement."),
    ] }; }),
  exo(4, () => { const m = entier(400, 600), a = entier(4, 9), b = entier(2, 5); return {
    titre: "L'air a une masse",
    enonce: `Un ballon peu gonflé a une masse de ${v(m, U.g)}. On ajoute de l'air avec une pompe : la balance indique ${v(m + a + b, U.g)}.`,
    questions: [
      q("Masse d'air ajoutée :", rep(a + b, U.g), "matiere", R`$${m + a + b} - ${m} = ${a + b}\ \mathrm{g}$.`),
      q(`On laisse sortir ${v(b, U.g)} d'air. La balance indique alors :`, rep(m + a, U.g, { rel: 0.0005 }), "matiere", R`$${m + a + b} - ${b} = ${m + a}\ \mathrm{g}$.`),
      q("Cette expérience montre que l'air :", qcmMelange("est de la matière", "est un solide", "n'a pas de volume"), "matiere", "La matière a une masse et occupe un volume."),
      q("Dans le ballon, l'air :", qcmMelange("occupe tout l'espace", "tombe au fond", "reste près de la valve"), "gaz", "Un gaz occupe tout l'espace offert."),
    ] }; }),
  exo(5, () => { const [x, y, z] = choix([[0, 1, 2], [2, 0, 1], [1, 2, 0]]), E = ["solide", "liquide", "gazeux"], O = ["un bloc glisse sans changer de forme", "le contenu coule et sa surface reste horizontale", "on ne voit rien, mais le contenu occupe toute la boîte"], a = (k) => qcmMelange(E[k], ...E); return {
    titre: "Trois boîtes mystère",
    enonce: `On penche trois boîtes. Boîte A : ${O[x]}. Boîte B : ${O[y]}. Boîte C : ${O[z]}.`,
    questions: [
      q("État du contenu de la boîte A :", a(x), "reconnaitre", `Observation : ${O[x]}. C'est l'état ${E[x]}.`),
      q("État du contenu de la boîte B :", a(y), "reconnaitre", `Observation : ${O[y]}. C'est l'état ${E[y]}.`),
      q("État du contenu de la boîte C :", a(z), "reconnaitre", `Observation : ${O[z]}. C'est l'état ${E[z]}.`),
      q("Quel contenu peut-on facilement comprimer ?", qcmMelange(`celui de la boîte ${"ABC"[[x, y, z].indexOf(2)]}`, "celui de la boîte A", "celui de la boîte B", "celui de la boîte C"), "gaz", "Seul un gaz se comprime facilement."),
      q("On verse le contenu liquide dans une boîte deux fois plus grande. Son volume :", qcmMelange("ne change pas", "double", "diminue de moitié"), "liquides", "Un liquide a un volume propre."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
