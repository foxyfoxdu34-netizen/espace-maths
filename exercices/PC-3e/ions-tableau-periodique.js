// Banque d'exercices interactifs : physique-chimie 3e, Ions, molécules et tableau périodique.
import { entier, choix, qcmMelange, melanger } from "../outils.js";
import { ch, ent, cours, fiche, q, exo, qcms, vfs, touchesCollege } from "../college.js";

const competences = {
  tableau: cours("Le tableau périodique des éléments", "1. Le tableau périodique des éléments"),
  formule: fiche("Interpréter une formule chimique", "Interpréter une formule chimique"),
  molecule: cours("Formules chimiques des molécules", "2. Formules chimiques des molécules"),
  ion: cours("Les ions", "3. Les ions"),
  composition: fiche("Trouver la composition d'un ion", "Trouver la composition d'un ion"),
  neutralite: cours("Solutions ioniques et électroneutralité", "4. Solutions ioniques et électroneutralité"),
  tests: fiche("Identifier un ion à partir d'un test", "Identifier un ion à partir d'un test"),
};

const ELEMENTS = [["hydrogène", "H", 1], ["hélium", "He", 2], ["carbone", "C", 6], ["azote", "N", 7], ["oxygène", "O", 8], ["sodium", "Na", 11], ["aluminium", "Al", 13], ["chlore", "Cl", 17], ["fer", "Fe", 26], ["cuivre", "Cu", 29], ["zinc", "Zn", 30], ["argent", "Ag", 47], ["or", "Au", 79]];
// [nom, formule, protons, charge]
const IONS = [["sodium", "Na^+", 11, 1], ["potassium", "K^+", 19, 1], ["calcium", "Ca^{2+}", 20, 2], ["magnésium", "Mg^{2+}", 12, 2], ["cuivre(II)", "Cu^{2+}", 29, 2], ["fer(II)", "Fe^{2+}", 26, 2], ["fer(III)", "Fe^{3+}", 26, 3], ["zinc", "Zn^{2+}", 30, 2], ["aluminium", "Al^{3+}", 13, 3], ["chlorure", "Cl^-", 17, -1], ["fluorure", "F^-", 9, -1], ["oxyde", "O^{2-}", 8, -2]];
// [nom avec article, formule, composition]
const MOLECULES = [["l'eau", "H_2O", { hydrogène: 2, oxygène: 1 }], ["le dioxyde de carbone", "CO_2", { carbone: 1, oxygène: 2 }], ["le méthane", "CH_4", { carbone: 1, hydrogène: 4 }], ["le protoxyde d'azote", "N_2O", { azote: 2, oxygène: 1 }], ["le butane", "C_4H_{10}", { carbone: 4, hydrogène: 10 }], ["le glucose", "C_6H_{12}O_6", { carbone: 6, hydrogène: 12, oxygène: 6 }], ["l'éthanol", "C_2H_6O", { carbone: 2, hydrogène: 6, oxygène: 1 }], ["l'ammoniac", "NH_3", { azote: 1, hydrogène: 3 }]];
const SIMPLES = [["le dioxygène", "O_2"], ["le dihydrogène", "H_2"], ["le diazote", "N_2"], ["l'eau", "H_2O"], ["le dioxyde de carbone", "CO_2"], ["le méthane", "CH_4"], ["le protoxyde d'azote", "N_2O"]];
// [ion, réactif, observation]
const TESTS = [["Cu^{2+}", "la soude", "un précipité bleu"], ["Fe^{2+}", "la soude", "un précipité vert"], ["Fe^{3+}", "la soude", "un précipité rouille"], ["Zn^{2+}", "la soude", "un précipité blanc"], ["Cl^-", "le nitrate d'argent", "un précipité blanc qui noircit à la lumière"]];
const elec = (c) => (Math.abs(c) > 1 ? "électrons" : "électron");
const autres = (t, bon, k = 3) => melanger(t.filter((x) => x !== bon)).slice(0, k);
const deNom = (n) => (/^[aeiouyhé]/.test(n) ? "d'" : "de ") + n;
const expliqueIon = (Z, c) => c > 0 ? `L'atome a $${Z}$ électrons ; l'ion porte $${c}$ charge${c > 1 ? "s" : ""} positive${c > 1 ? "s" : ""}, il a perdu $${c}$ ${elec(c)} : $${Z} - ${c} = ${Z - c}$.` : `L'atome a $${Z}$ électrons ; l'ion porte $${-c}$ charge${c < -1 ? "s" : ""} négative${c < -1 ? "s" : ""}, il a gagné $${-c}$ ${elec(c)} : $${Z} + ${-c} = ${Z - c}$.`;

const automatismes = [
  () => { const [n, s] = choix(ELEMENTS); return q(`Quel est le symbole de l'élément ${n} ?`, qcmMelange(ch(s), ...autres(ELEMENTS.map((e) => e[1]), s).map(ch)), "tableau", `Dans le tableau périodique, l'élément ${n} a pour symbole ${ch(s)}.`); },
  () => { const [n, s] = choix(ELEMENTS); return q(`Quel élément a pour symbole ${ch(s)} ?`, qcmMelange(n, ...autres(ELEMENTS.map((e) => e[0]), n)), "tableau", `${ch(s)} est le symbole de l'élément ${n}.`); },
  () => { const [n, s, Z] = choix(ELEMENTS); return q(`Dans le tableau périodique, l'élément ${n} (${ch(s)}) a pour numéro atomique $${Z}$. Combien de protons contient son noyau ?`, ent(Z), "tableau", `Le numéro atomique est le nombre de protons du noyau : $${Z}$.`); },
  () => { const [n, fo] = choix(SIMPLES); return q(`Quelle est la formule chimique correspondant à : ${n} ?`, qcmMelange(ch(fo), ...autres(SIMPLES.map((m) => m[1]), fo).map(ch)), "molecule", `Pour ${n}, la formule est ${ch(fo)}.`); },
  () => { const [n, fo, c] = choix(MOLECULES), [a, k] = choix(Object.entries(c)); return q(`Une molécule a pour formule ${ch(fo)}. Combien contient-elle d'atomes ${deNom(a)} ?`, ent(k), "formule", `L'indice écrit en bas à droite du symbole donne le nombre d'atomes (pas d'indice : un seul atome). Ici, $${k}$.`); },
  () => { const [n, fo, c] = choix(MOLECULES), t = Object.values(c).reduce((a, b) => a + b); return q(`Combien d'atomes y a-t-il en tout dans une molécule de formule ${ch(fo)} ?`, ent(t), "formule", `$${Object.values(c).join(" + ")} = ${t}$ atomes.`); },
  () => { const [n, fo, Z, c] = choix(IONS); return q(`L'atome correspondant à l'ion ${n} ${ch(fo)} possède $${Z}$ électrons. Combien l'ion en possède-t-il ?`, ent(Z - c), "composition", expliqueIon(Z, c)); },
  () => { const [n, fo, Z, c] = choix(IONS); const k = Math.abs(c), g = c > 0 ? "perdu" : "gagné", o = c > 0 ? "gagné" : "perdu"; return q(`Pour former l'ion ${ch(fo)}, l'atome a :`, qcmMelange(`${g} ${k} ${elec(k)}`, `${o} ${k} ${elec(k)}`, `${o} ${k} proton${k > 1 ? "s" : ""}`), "ion", `Seuls les électrons sont échangés. L'ion est ${c > 0 ? "positif : l'atome a perdu des charges négatives" : "négatif : l'atome a gagné des charges négatives"}.`); },
  () => { const [i, r, o] = choix(TESTS); return q(`On verse quelques gouttes d'une solution contenant ${r === "la soude" ? "de la soude" : "du nitrate d'argent"} : il se forme ${o}. Quel ion est mis en évidence ?`, qcmMelange(ch(i), ...autres(TESTS.map((t) => t[0]), i).map(ch)), "tests", `Avec ${r}, ${o} est caractéristique de l'ion ${ch(i)}.`); },
  () => { const [i, r, o] = choix(TESTS.slice(0, 4)); return q(`Que se forme-t-il quand on ajoute de la soude à une solution contenant des ions ${ch(i)} ?`, qcmMelange(o, ...TESTS.slice(0, 4).map((t) => t[2]).filter((x) => x !== o)), "tests", `Les ions ${ch(i)} donnent ${o} avec la soude.`); },
  vfs("neutralite", [
    ["Une solution ionique est électriquement neutre.", true, "il y a autant de charges positives que de charges négatives."],
    ["Une solution de chlorure de sodium contient des ions $\\mathrm{Na^+}$ et des ions $\\mathrm{Cl^-}$.", true, "ce sont les ions du sel dissous."],
    ["Dans une solution de chlorure de cuivre(II), il y a autant d'ions $\\mathrm{Cu^{2+}}$ que d'ions $\\mathrm{Cl^-}$.", false, "il faut deux ions $\\mathrm{Cl^-}$ pour compenser un ion $\\mathrm{Cu^{2+}}$."],
    ["L'eau sucrée contient des ions apportés par le sucre.", false, "le sucre est formé de molécules, pas d'ions."],
  ]),
  qcms("ion", [
    ["Un ion est :", "Un atome qui gagne ou perd des électrons n'est plus neutre : c'est un ion.", "un atome (ou un groupe d'atomes) qui a gagné ou perdu des électrons", "un atome neutre", "un atome qui a perdu des neutrons"],
    ["Lequel est un ion négatif ?", "Le signe − en haut à droite indique une charge négative.", ch("Cl^-"), ch("Na^+"), ch("Fe")],
    ["Lequel est une molécule ?", "Une molécule est un assemblage neutre d'atomes.", ch("H_2O"), ch("Fe"), ch("Cu^{2+}")],
  ]),
];

const exercices = [
  exo(1, () => { const [n, fo, c] = choix(MOLECULES.slice(4)), t = Object.values(c).reduce((a, b) => a + b); return {
    titre: "Lire une formule",
    enonce: `On étudie ${n}, de formule ${ch(fo)}.`,
    questions: [
      ...Object.entries(c).map(([a, k]) => q(`Nombre d'atomes ${deNom(a)} :`, ent(k), "formule", `La formule ${ch(fo)} indique $${k}$ atome${k > 1 ? "s" : ""} ${deNom(a)}.`)),
      q("Nombre total d'atomes dans la molécule :", ent(t), "formule", `$${Object.values(c).join(" + ")} = ${t}$.`),
      q("Charge électrique de la molécule :", qcmMelange("elle est neutre", "elle est positive", "elle est négative"), "molecule", "Une molécule est un assemblage neutre d'atomes."),
    ] }; }),
  exo(2, () => { const [n, fo, Z, c] = choix(IONS); return {
    titre: "Composition d'un ion",
    enonce: `L'ion ${n} a pour formule ${ch(fo)}. Son noyau contient $${Z}$ protons.`,
    questions: [
      q("Nombre d'électrons de l'atome neutre correspondant :", ent(Z), "composition", `L'atome est neutre : $${Z}$ électrons.`),
      q("Nombre d'électrons de l'ion :", ent(Z - c), "composition", expliqueIon(Z, c)),
      q("Nombre de protons de l'ion :", ent(Z), "ion", "Le noyau n'est pas modifié quand un atome devient un ion."),
      q("Numéro atomique de cet élément dans le tableau périodique :", ent(Z), "tableau", "C'est le nombre de protons."),
    ] }; }),
  exo(3, () => { const [cat, nom, k, col] = choix([["Cu^{2+}", "chlorure de cuivre(II)", 2, "bleu"], ["Fe^{2+}", "chlorure de fer(II)", 2, "vert"], ["Fe^{3+}", "chlorure de fer(III)", 3, "rouille"], ["Zn^{2+}", "chlorure de zinc", 2, "blanc"]]), N = entier(2, 20) * 100; return {
    titre: "Une solution mystère",
    enonce: `Un flacon contient une solution de ${nom}. Elle contient des ions ${ch(cat)} et des ions ${ch("Cl^-")}.`,
    questions: [
      q("Couleur du précipité obtenu avec la soude :", qcmMelange(col, ...["bleu", "vert", "rouille", "blanc"].filter((x) => x !== col)), "tests", `Les ions ${ch(cat)} donnent un précipité ${col} avec la soude.`),
      q("Réactif à utiliser pour mettre en évidence les ions chlorure :", qcmMelange("le nitrate d'argent", "la soude", "l'eau de chaux"), "tests", "Le nitrate d'argent donne un précipité blanc qui noircit à la lumière."),
      q(`Combien d'ions ${ch("Cl^-")} faut-il pour compenser la charge d'un ion ${ch(cat)} ?`, ent(k), "neutralite", `L'ion ${ch(cat)} porte $${k}$ charges positives : il faut $${k}$ ions ${ch("Cl^-")}.`),
      q(`Un tout petit volume contient $${N}$ ions ${ch(cat)}. Combien contient-il d'ions ${ch("Cl^-")} ?`, ent(k * N), "neutralite", `La solution est neutre : $${k} \\times ${N} = ${k * N}$ ions chlorure.`),
    ] }; }),
  exo(4, () => { const [n, fo, Z, c] = choix(IONS.filter((i) => i[3] > 0 && i[2] > 10)); const e = Z - c; return {
    titre: "Retrouver un ion",
    enonce: `Une particule possède $${Z}$ protons et $${e}$ électrons. Extrait du tableau périodique : ${melanger(IONS.filter((i, k, t) => t.findIndex((j) => j[2] === i[2]) === k)).map((i) => `${ch(i[1].replace(/\^.*/, ""))} ($Z = ${i[2]}$)`).join(" ; ")}.`,
    questions: [
      q("Cette particule est :", qcmMelange("un ion positif", "un ion négatif", "un atome"), "ion", `Il y a plus de protons ($${Z}$) que d'électrons ($${e}$) : elle est chargée positivement.`),
      q("Nombre de charges positives en excès :", ent(c), "composition", `$${Z} - ${e} = ${c}$.`),
      q("Formule de cette particule :", qcmMelange(ch(fo), ch(fo.replace("+", "-")), ch(fo.replace(/\^.*/, "")), ch(fo.replace(/\^.*/, c === 1 ? "^{2+}" : "^+"))), "composition", `$Z = ${Z}$ correspond à ${ch(fo.replace(/\^.*/, ""))} ; avec $${c}$ charge${c > 1 ? "s" : ""} positive${c > 1 ? "s" : ""}, on obtient ${ch(fo)}.`),
    ] }; }),
  exo(5, () => { const a = entier(2, 9) * 10, b = entier(1, 6) * 10, x = 2 * a + b; return {
    titre: "Une eau minérale simplifiée",
    enonce: `Un échantillon minuscule d'eau contient $${a}$ ions calcium ${ch("Ca^{2+}")}, $${b}$ ions sodium ${ch("Na^+")} et uniquement des ions chlorure ${ch("Cl^-")} comme ions négatifs. Numéros atomiques : ${ch("Ca")} : $20$ ; ${ch("Na")} : $11$ ; ${ch("Cl")} : $17$.`,
    questions: [
      q("Nombre total de charges positives :", ent(x), "neutralite", `$2 \\times ${a} + ${b} = ${x}$.`),
      q("Nombre d'ions chlorure :", ent(x), "neutralite", `La solution est neutre, chaque ion ${ch("Cl^-")} porte une charge négative : il en faut $${x}$.`),
      q("Nombre d'électrons d'un ion calcium :", ent(18), "composition", expliqueIon(20, 2)),
      q("Nombre d'électrons d'un ion chlorure :", ent(18), "composition", expliqueIon(17, -1)),
      q("Le test au nitrate d'argent sur cette eau donne :", qcmMelange("un précipité blanc qui noircit à la lumière", "un précipité bleu", "aucun précipité"), "tests", "L'eau contient des ions chlorure."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
