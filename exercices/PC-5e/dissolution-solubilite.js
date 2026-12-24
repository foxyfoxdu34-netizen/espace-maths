// Banque d'exercices interactifs : physique-chimie 5e, Dissolution et solubilité.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  vocabulaire: cours("Soluté, solvant, solution", "1. Soluté, solvant, solution"),
  fondre: cours("Dissoudre n'est pas fondre", "2. Dissoudre n'est pas fondre"),
  masse: fiche("Calculer une masse dans une dissolution", "Calculer une masse dans une dissolution"),
  preparer: fiche("Préparer une solution", "Préparer une solution"),
  solubilite: cours("La solubilité", "4. La solubilité"),
  saturee: fiche("Savoir si une solution est saturée", "Savoir si une solution est saturée"),
  gaz: cours("Des gaz dissous dans l'eau", "5. Des gaz dissous dans l'eau"),
};
const SOL = [["sel", 360], ["bicarbonate de sodium", 96], ["sucre", 2000]]; // masse maximale par litre d'eau, en g
const de = (n) => `de ${n}`;

const automatismes = [
  () => { const [s, a, b] = choix([["du sucre", "le sucre", "l'eau"], ["du sel", "le sel", "l'eau"], ["du sirop en poudre", "la poudre de sirop", "l'eau"]]), t = choix([true, false]); return q(`On dissout ${s} dans de l'eau. Le ${t ? "soluté" : "solvant"} est :`, qcmMelange(t ? a : b, t ? b : a, "la solution"), "vocabulaire", "Le soluté est la matière dissoute, le solvant est le liquide qui dissout."); },
  tri("fondre", (x) => `${x} :`, { "il fond": ["Le beurre dans une poêle chaude", "Un glaçon au soleil", "Le chocolat dans une casserole"], "il se dissout": ["Le sucre dans le café", "Le sel dans l'eau des pâtes", "Un comprimé dans un verre d'eau"] }, (x, c) => (c === "il fond" ? "Une seule matière est chauffée : c'est un changement d'état." : "Il y a un soluté et un solvant : c'est une dissolution.")),
  tri("vocabulaire", (x) => `Dans l'eau, ${x} est :`, { soluble: ["le sel", "le sucre", "le bicarbonate de sodium"], insoluble: ["le sable", "la craie", "le poivre moulu"] }),
  () => { const a = entier(5, 40) * 10, b = entier(5, 40); return q(`On dissout ${v(b, U.g)} de sel dans ${v(a, U.g)} d'eau. Quelle est la masse de la solution ?`, rep(a + b, U.g, { rel: 0.003 }), "masse", R`$${a} + ${b} = ${a + b}\ \mathrm{g}$.`); },
  () => { const a = entier(5, 40) * 10, b = entier(5, 40); return q(`Une solution de ${v(a + b, U.g)} contient ${v(a, U.g)} d'eau. Quelle est la masse du soluté ?`, rep(b, U.g), "masse", R`$${a + b} - ${a} = ${b}\ \mathrm{g}$.`); },
  () => { const [n, s] = choix(SOL), k = choix([0.5, 2, 3, 0.25]); return q(`On peut dissoudre au maximum ${v(s, U.g)} ${de(n)} dans un litre d'eau. Quelle masse maximale peut-on dissoudre dans ${v(k, U.L)} ?`, rep(s * k, U.g), "saturee", R`$${f(s)} \times ${f(k)} = ${f(s * k)}\ \mathrm{g}$.`); },
  () => { const [n, s] = choix(SOL.slice(0, 2)), m = s + entier(1, 9) * 5; return q(`On verse ${v(m, U.g)} ${de(n)} dans un litre d'eau. La masse maximale dissoute est ${v(s, U.g)}. Quelle masse reste au fond ?`, rep(m - s, U.g), "saturee", R`$${m} - ${s} = ${m - s}\ \mathrm{g}$.`); },
  qcms("solubilite", [
    ["Une solution est saturée quand :", "Le solide ajouté reste au fond.", "elle ne peut plus dissoudre de soluté", "elle est colorée", "elle ne contient plus d'eau"],
    ["La solubilité est la masse maximale de soluté dissoute dans :", "Elle s'exprime en grammes par litre.", "un litre", "un gramme", "un verre"],
    ["Pour dissoudre plus de sucre dans la même eau, on peut :", "La plupart des solides se dissolvent mieux à chaud.", "la chauffer", "la refroidir", "la filtrer"],
  ]),
  qcms("preparer", [
    ["Pour préparer une solution, après avoir ajouté un peu d'eau au soluté, il faut :", "On complète avec l'eau ensuite.", "agiter jusqu'à dissolution complète", "filtrer", "laisser reposer une journée"],
    ["La touche « tare » d'une balance sert à :", "On pèse alors seulement ce que l'on ajoute.", "remettre l'affichage à zéro", "éteindre la balance", "changer d'unité"],
  ]),
  qcms("gaz", [
    ["Le gaz dissous dans une eau gazeuse est :", "Il s'échappe en bulles à l'ouverture.", "le dioxyde de carbone", "le dioxygène", "le diazote"],
    ["Le gaz dissous que respirent les poissons est :", "Ils le captent avec leurs branchies.", "le dioxygène", "le dioxyde de carbone", "l'hélium"],
    ["Un gaz se dissout mieux dans l'eau :", "C'est l'inverse de la plupart des solides.", "froide", "chaude", "salée et chaude"],
  ]),
  vfs("masse", [
    ["Quand le sucre se dissout, il disparaît vraiment.", false, "il est toujours dans l'eau : la masse se conserve."],
    ["La masse d'une solution est la somme des masses du solvant et du soluté.", true, "la masse se conserve lors d'une dissolution."],
  ]),
];

const exercices = [
  exo(1, () => { const e = entier(10, 40) * 10, s = entier(5, 30), b = entier(80, 150); return {
    titre: "Peser avant et après",
    enonce: `Dans un bécher de ${v(b, U.g)}, on verse ${v(e, U.g)} d'eau et ${v(s, U.g)} de sel, puis on agite.`,
    questions: [
      q("Masse de la solution :", rep(e + s, U.g, { rel: 0.003 }), "masse", R`$${e} + ${s} = ${e + s}\ \mathrm{g}$.`),
      q("La balance, avec le bécher, indique :", rep(e + s + b, U.g, { rel: 0.003 }), "masse", R`$${e + s} + ${b} = ${e + s + b}\ \mathrm{g}$.`),
      q("Le solvant est :", qcmMelange("l'eau", "le sel", "le bécher"), "vocabulaire", "C'est le liquide qui dissout."),
    ] }; }),
  exo(2, () => { const c = choix([80, 100, 110, 120]), k = choix([0.25, 0.5, 1.5]), m = c * k; return {
    titre: "Le sucre d'une boisson",
    enonce: `Un litre de soda contient ${v(c, U.g)} de sucre. On en boit ${v(k, U.L)}.`,
    questions: [
      q("Masse de sucre bue :", rep(m, U.g), "saturee", R`$${c} \times ${f(k)} = ${f(m)}\ \mathrm{g}$.`),
      q(`Nombre de morceaux de sucre de ${v(5, U.g)} correspondant :`, rep(m / 5), "saturee", R`$${f(m)} \div 5 = ${f(m / 5)}$.`),
      q("On peut dissoudre jusqu'à 2 000 g de sucre dans un litre d'eau. Ce soda est-il saturé ?", qcmMelange("non", "oui"), "solubilite", "Il en contient beaucoup moins que le maximum."),
    ] }; }),
  exo(3, () => { const [n, s] = choix(SOL.slice(0, 2)), k = choix([0.5, 2]), M = s * k, r = entier(2, 9) * 5; return {
    titre: "Trop de soluté",
    enonce: `À ${v(20, U.C)}, on peut dissoudre au maximum ${v(s, U.g)} ${de(n)} dans un litre d'eau. On en verse ${v(M + r, U.g)} dans ${v(k, U.L)} d'eau.`,
    questions: [
      q("Masse maximale que l'on peut dissoudre dans ce volume :", rep(M, U.g), "saturee", R`$${s} \times ${f(k)} = ${f(M)}\ \mathrm{g}$.`),
      q("La solution est :", qcmMelange("saturée", "non saturée"), "solubilite", "On a versé plus que la masse maximale."),
      q("Masse de solide qui reste au fond :", rep(r, U.g), "saturee", R`$${f(M + r)} - ${f(M)} = ${r}\ \mathrm{g}$.`),
      q("Pour séparer ce solide de la solution, on peut :", qcmMelange("filtrer", "faire une chromatographie", "agiter"), "vocabulaire", "Le filtre retient le solide non dissous."),
    ] }; }),
  exo(4, () => { const c = choix([9, 20, 50, 80]), k = choix([0.2, 0.5, 2, 3]); return {
    titre: "Préparer une eau salée",
    enonce: `On veut préparer ${v(k, U.L)} d'une eau salée qui contient ${v(c, U.g)} de sel par litre.`,
    questions: [
      q("Masse de sel à peser :", rep(c * k, U.g), "preparer", R`$${c} \times ${f(k)} = ${f(c * k)}\ \mathrm{g}$.`),
      q("Avant de verser le sel sur la coupelle, on appuie sur :", qcmMelange("la touche tare", "la touche arrêt"), "preparer", "La masse de la coupelle n'est alors pas comptée."),
      q("Après dissolution, le mélange est :", qcmMelange("homogène", "hétérogène"), "vocabulaire", "On ne distingue plus le sel."),
      q("On laisse évaporer toute l'eau. Masse de sel récupérée :", rep(c * k, U.g), "masse", "Le sel était toujours présent : la masse se conserve."),
    ] }; }),
  exo(5, () => { const m = entier(34, 60), e = 100; return {
    titre: "Des cristaux en refroidissant",
    enonce: `Dans ${v(e, U.g)} d'eau, on peut dissoudre au maximum ${v(32, U.g)} de nitrate de potassium à ${v(20, U.C)} et ${v(64, U.g)} à ${v(40, U.C)}. On en dissout ${v(m, U.g)} à ${v(40, U.C)}, puis on refroidit à ${v(20, U.C)}.`,
    questions: [
      q("Quand la température augmente, la solubilité de ce solide :", qcmMelange("augmente", "diminue", "ne change pas"), "solubilite", R`On passe de $32\ \mathrm{g}$ à $64\ \mathrm{g}$.`),
      q("À 40 °C, tout le solide est-il dissous ?", qcmMelange("oui", "non"), "saturee", R`$${m} < 64$.`),
      q("Masse qui reste dissoute à 20 °C :", rep(32, U.g), "solubilite", "C'est la masse maximale à cette température."),
      q("Masse des cristaux formés :", rep(m - 32, U.g), "saturee", R`$${m} - 32 = ${m - 32}\ \mathrm{g}$.`),
      q("Masse totale du mélange après refroidissement :", rep(e + m, U.g, { rel: 0.003 }), "masse", R`$100 + ${m} = ${e + m}\ \mathrm{g}$ : la masse se conserve.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
