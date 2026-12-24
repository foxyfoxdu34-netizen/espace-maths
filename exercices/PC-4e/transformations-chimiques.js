// Banque d'exercices interactifs : physique-chimie 4e, Transformations chimiques et équations de réaction.
import { entier, choix, qcmMelange, melanger } from "../outils.js";
import { R, f, v, rep, ent, ch, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  distinguer: fiche("Distinguer transformation chimique, changement d'état et mélange", "Distinguer transformation chimique, changement d'état et mélange"),
  bilan: cours("Réactifs et produits", "2. Réactifs et produits"),
  atomes: cours("Les atomes se réorganisent", "3. Les atomes se réorganisent"),
  ajuster: fiche("Vérifier et ajuster une équation simple", "Vérifier et ajuster une équation simple"),
  masse: fiche("Calculer une masse avec la conservation de la masse", "Calculer une masse avec la conservation de la masse"),
  loi: cours("La masse se conserve", "5. La masse se conserve"),
};
// Équations : [réactifs, produits], chaque espèce = [coefficient, formule LaTeX, composition]
const EQ = [
  [[[2, "H_2", { H: 2 }], [1, "O_2", { O: 2 }]], [[2, "H_2O", { H: 2, O: 1 }]]],
  [[[2, "Cu", { Cu: 1 }], [1, "O_2", { O: 2 }]], [[2, "CuO", { Cu: 1, O: 1 }]]],
  [[[1, "C", { C: 1 }], [1, "CO_2", { C: 1, O: 2 }]], [[2, "CO", { C: 1, O: 1 }]]],
  [[[1, "N_2", { N: 2 }], [3, "H_2", { H: 2 }]], [[2, "NH_3", { N: 1, H: 3 }]]],
  [[[1, "CH_4", { C: 1, H: 4 }], [2, "O_2", { O: 2 }]], [[1, "CO_2", { C: 1, O: 2 }], [2, "H_2O", { H: 2, O: 1 }]]],
  [[[4, "Al", { Al: 1 }], [3, "O_2", { O: 2 }]], [[2, "Al_2O_3", { Al: 2, O: 3 }]]],
  [[[2, "Mg", { Mg: 1 }], [1, "O_2", { O: 2 }]], [[2, "MgO", { Mg: 1, O: 1 }]]],
];
const cote = (t, sans) => t.map(([k, x], i) => (sans === i ? R`\square\ ` : k > 1 ? `${k}\\ ` : "") + x).join(" + ");
const equation = (e, sr, sp) => R`$\mathrm{${cote(e[0], sr)} \rightarrow ${cote(e[1], sp)}}$`;
const brute = (e) => R`$\mathrm{${e[0].map((x) => x[1]).join(" + ")} \rightarrow ${e[1].map((x) => x[1]).join(" + ")}}$`;
const compte = (t, s, coef = true) => t.reduce((a, [k, , c]) => a + (coef ? k : 1) * (c[s] || 0), 0);
const symboles = (e) => [...new Set(e[0].flatMap((x) => Object.keys(x[2])))];
const SITU = [["Du bois brûle.", 0], ["Du fer rouille.", 0], ["Un comprimé effervescent fait des bulles dans l'eau.", 0], ["Du lait tourne et devient aigre.", 0], ["Un glaçon fond.", 1], ["De l'eau bout.", 1], ["La cire d'une bougie durcit en refroidissant.", 1], ["On dissout du sucre dans du thé.", 2], ["On mélange de l'eau et du sirop.", 2], ["On secoue de l'huile et du vinaigre.", 2]];
const TYPES = ["une transformation chimique", "un changement d'état", "un mélange"];
const POURQUOI = ["De nouvelles espèces chimiques se forment.", "L'espèce chimique reste la même, seul son état change.", "Les espèces restent les mêmes, elles sont seulement réparties les unes parmi les autres."];

const automatismes = [
  () => { const [s, k] = choix(SITU); return q(`${s} C'est :`, qcmMelange(TYPES[k], ...TYPES.filter((_, i) => i !== k)), "distinguer", POURQUOI[k]); },
  () => { const a = entier(3, 40), b = entier(3, 40); return q(`${v(a, U.g)} d'un réactif réagissent complètement avec ${v(b, U.g)} d'un autre. Il se forme un seul produit. Quelle est sa masse ?`, rep(a + b, U.g), "masse", R`La masse se conserve : $${a} + ${b} = ${a + b}\ \mathrm{g}$.`); },
  () => { const a = entier(3, 40), b = entier(3, 40); return q(`Un seul produit se forme, de masse ${v(a + b, U.g)}. On a consommé ${v(a, U.g)} du premier réactif. Quelle masse du second réactif a-t-on consommée ?`, rep(b, U.g), "masse", R`$${a + b} - ${a} = ${b}\ \mathrm{g}$.`); },
  () => { const e = choix(EQ), s = choix(symboles(e)); return q(`Dans l'équation ${equation(e)}, combien y a-t-il d'atomes de symbole ${ch(s)} du côté des réactifs ?`, ent(compte(e[0], s)), "ajuster", `Il y en a $${compte(e[0], s)}$ à gauche, et aussi $${compte(e[1], s)}$ à droite : l'équation est ajustée pour cet atome.`); },
  () => { const e = choix(EQ), i = entier(0, e[1].length - 1); return q(`Quel nombre faut-il écrire dans la case pour ajuster l'équation ${equation(e, undefined, i)} ?`, ent(e[1][i][0]), "ajuster", `L'équation ajustée est ${equation(e)}.`); },
  () => { const e = choix(EQ), ok = choix([true, false]); return q(`L'équation ${ok ? equation(e) : brute(e)} est-elle ajustée ?`, qcmMelange(ok ? "oui" : "non", ok ? "non" : "oui"), "ajuster", ok ? "On compte autant d'atomes de chaque sorte des deux côtés." : `Il n'y a pas autant d'atomes de chaque sorte des deux côtés. Il faut écrire ${equation(e)}.`); },
  qcms("bilan", [
    ["Dans une transformation chimique, les espèces qui disparaissent sont :", "Elles réagissent et sont consommées.", "les réactifs", "les produits", "les coefficients"],
    ["Dans une transformation chimique, les espèces qui se forment sont :", "Elles n'étaient pas là au départ.", "les produits", "les réactifs", "les mélanges"],
    [R`Fer + soufre $\rightarrow$ sulfure de fer. Quel est le produit ?`, "Il est écrit après la flèche.", "le sulfure de fer", "le fer", "le soufre"],
    [R`Carbone + dioxygène $\rightarrow$ dioxyde de carbone. Quels sont les réactifs ?`, "Ils sont écrits avant la flèche.", "le carbone et le dioxygène", "le dioxyde de carbone", "le carbone et le dioxyde de carbone"],
    ["Dans un bilan, la flèche se lit :", "Les réactifs donnent les produits.", "« donne »", "« est égal à »", "« plus »"],
  ]),
  vfs("atomes", [
    ["Lors d'une transformation chimique, les atomes sont conservés.", true, "ils se réorganisent pour former d'autres molécules."],
    ["Lors d'une transformation chimique, les molécules restent les mêmes.", false, "les molécules des réactifs se défont, d'autres molécules se forment."],
    [`Pour ajuster une équation, on peut remplacer ${ch("H_2O")} par ${ch("H_2O_2")}.`, false, "on ne modifie jamais une formule : ce serait une autre espèce."],
    ["Les nombres placés devant les formules indiquent la proportion de molécules.", true, "ils servent à respecter la conservation des atomes."],
  ]),
  vfs("loi", [
    ["Quand un gaz s'échappe, la balance indique une masse plus petite.", true, "la masse du gaz n'a pas disparu, elle est dans l'air."],
    ["La masse des produits formés est égale à la masse des réactifs consommés.", true, "c'est la loi de Lavoisier."],
    ["Dans un récipient fermé, la masse diminue pendant une transformation chimique.", false, "rien ne sort, la masse totale reste la même."],
  ]),
];

const exercices = [
  exo(1, () => { const [a, b] = choix([[7, 4], [14, 8], [21, 12], [28, 16], [35, 20]]); return {
    titre: "Le fer et le soufre",
    enonce: `On chauffe ${v(a, U.g)} de fer avec ${v(b, U.g)} de soufre. Tout le fer et tout le soufre réagissent. Il se forme du sulfure de fer.`,
    questions: [
      q("Les réactifs sont :", qcmMelange("le fer et le soufre", "le sulfure de fer", "le fer et le sulfure de fer"), "bilan", "Ce sont les espèces qui disparaissent."),
      q("Masse de sulfure de fer formée :", rep(a + b, U.g), "masse", R`$${a} + ${b} = ${a + b}\ \mathrm{g}$.`),
      q("Il s'agit :", qcmMelange("d'une transformation chimique", "d'un mélange", "d'un changement d'état"), "distinguer", "Une nouvelle espèce s'est formée."),
    ] }; }),
  exo(2, () => { const e = choix(EQ), S = symboles(e); return {
    titre: "Vérifier une équation",
    enonce: `On étudie l'équation ${equation(e)}.`,
    questions: [
      ...S.map((s) => q(`Nombre d'atomes ${ch(s)} à gauche :`, ent(compte(e[0], s)), "ajuster", "On multiplie le nombre placé devant la formule par le petit nombre à droite du symbole.")),
      ...S.map((s) => q(`Nombre d'atomes ${ch(s)} à droite :`, ent(compte(e[1], s)), "ajuster", `Il y en a $${compte(e[1], s)}$, comme à gauche.`)),
    ] }; }),
  exo(3, () => { const m0 = entier(2200, 2800) / 10, d = entier(6, 25) / 10; return {
    titre: "Un gaz qui s'échappe",
    enonce: `Un verre d'eau et un comprimé effervescent ont ensemble une masse de ${v(m0, U.g)}. On met le comprimé dans l'eau. Quand les bulles s'arrêtent, la balance indique ${v(m0 - d, U.g)}.`,
    questions: [
      q("Masse de gaz échappée :", rep(d, U.g, { rel: 0.01 }), "masse", R`$${f(m0)} - ${f(m0 - d)} = ${f(d)}\ \mathrm{g}$.`),
      q("La formation d'un gaz montre qu'il s'agit :", qcmMelange("d'une transformation chimique", "d'un changement d'état", "d'une simple dissolution"), "distinguer", "Ce gaz, le dioxyde de carbone, n'était pas présent au départ."),
      q("Dans un flacon fermé, la balance aurait indiqué à la fin :", rep(m0, U.g, { rel: 0.0005 }), "loi", "Rien ne peut sortir : la masse totale se conserve."),
    ] }; }),
  exo(4, () => { const [e, i] = choix([[EQ[1], 0], [EQ[6], 0], [EQ[0], 0], [EQ[3], 1], [EQ[5], 1], [EQ[4], 1]]), k = entier(2, 6); return {
    titre: "Ajuster et utiliser une équation",
    enonce: `Une réaction s'écrit, avec un nombre manquant : ${equation(e, i)}.`,
    questions: [
      q("Nombre à écrire dans la case :", ent(e[0][i][0]), "ajuster", `L'équation ajustée est ${equation(e)}.`),
      q("Pour ajuster une équation, on a le droit de modifier :", qcmMelange("les nombres devant les formules", "les petits nombres dans les formules", "les symboles des atomes"), "ajuster", "Changer un petit nombre changerait l'espèce chimique."),
      q(`On fait réagir $${k * e[0][0][0]}$ ${/_/.test(e[0][0][1]) ? "molécules" : "atomes"} ${ch(e[0][0][1])}. Combien de molécules ${ch(e[0][1][1])} faut-il ?`, ent(k * e[0][1][0]), "atomes", R`Il en faut $${k}$ fois plus que dans l'équation : $${k} \times ${e[0][1][0]} = ${k * e[0][1][0]}$.`),
    ] }; }),
  exo(5, () => { const k = entier(2, 5), trop = entier(2, 6), fer = 7 * k, s = 4 * k; return {
    titre: "Un réactif en trop",
    enonce: R`${v(7, U.g)} de fer réagissent exactement avec ${v(4, U.g)} de soufre pour former du sulfure de fer. On chauffe ${v(fer, U.g)} de fer avec ${v(s + trop, U.g)} de soufre.`,
    questions: [
      q("Masse de soufre nécessaire pour consommer tout le fer :", rep(s, U.g), "masse", R`$${fer} \div 7 = ${k}$, donc $${k} \times 4 = ${s}\ \mathrm{g}$.`),
      q("À la fin, il reste :", qcmMelange("du soufre", "du fer", "aucun réactif"), "bilan", "On a mis plus de soufre que nécessaire."),
      q("Masse de ce réactif restant :", rep(trop, U.g), "masse", R`$${s + trop} - ${s} = ${trop}\ \mathrm{g}$.`),
      q("Masse de sulfure de fer formée :", rep(fer + s, U.g), "masse", R`$${fer} + ${s} = ${fer + s}\ \mathrm{g}$.`),
      q("Masse totale de solide à la fin :", rep(fer + s + trop, U.g, { rel: 0.005 }), "loi", R`Elle est égale à la masse de départ : $${fer} + ${s + trop} = ${fer + s + trop}\ \mathrm{g}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
