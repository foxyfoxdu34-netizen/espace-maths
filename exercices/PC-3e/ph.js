// Banque d'exercices interactifs : physique-chimie 3e, Acidité, basicité et pH.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, ch, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  nature: fiche("Dire si une solution est acide, neutre ou basique", "Déterminer si une solution est acide, neutre ou basique"),
  echelle: cours("L'échelle de pH", "1. L'échelle de pH"),
  mesurer: fiche("Mesurer un pH", "Mesurer un pH avec du papier pH"),
  ions: cours("Ions hydrogène et ions hydroxyde", "3. Ions hydrogène et ions hydroxyde"),
  diluer: fiche("Prévoir l'évolution du pH", "Prévoir l'évolution du pH"),
  reaction: cours("Réaction entre un acide et une base", "5. Réaction entre un acide et une base"),
  securite: cours("Sécurité", "6. Sécurité"),
};

const SOLUTIONS = [["le jus de citron", 2.4], ["le vinaigre", 2.8], ["un soda au cola", 2.5], ["le jus d'orange", 3.5], ["le café", 5], ["l'eau pure", 7], ["l'eau de mer", 8.1], ["l'eau savonneuse", 9.5], ["l'eau de Javel", 11.5], ["un déboucheur de canalisations", 13.5]];
const nature = (p) => (p < 7 ? "acide" : p > 7 ? "basique" : "neutre");
const signe = (p) => (p < 7 ? "<" : p > 7 ? ">" : "=");
const TROIS = ["acide", "basique", "neutre"];
const qNature = (p) => qcmMelange(nature(p), ...TROIS.filter((x) => x !== nature(p)));

const automatismes = [
  () => { const [n, p] = choix(SOLUTIONS); return q(`On mesure le pH d'une solution : ${n}, $\\mathrm{pH} = ${f(p)}$. Cette solution est :`, qNature(p), "nature", `$${f(p)} ${signe(p)} 7$ : la solution est ${nature(p)}.`); },
  () => { const p = choix([entier(5, 65) / 10, 7, entier(75, 135) / 10]); return q(`Une solution a un pH de $${f(p)}$. Elle est :`, qNature(p), "nature", `$${f(p)} ${signe(p)} 7$ : la solution est ${nature(p)}.`); },
  () => { const a = entier(10, 35) / 10, b = a + entier(5, 25) / 10; return q(`Laquelle de ces deux solutions est la plus acide : A ($\\mathrm{pH} = ${f(a)}$) ou B ($\\mathrm{pH} = ${f(b)}$) ?`, qcmMelange("la solution A", "la solution B"), "echelle", "Plus le pH est petit, plus la solution est acide."); },
  () => { const a = entier(8, 10), b = a + entier(1, 3); return q(`Laquelle est la plus basique : A ($\\mathrm{pH} = ${a}$) ou B ($\\mathrm{pH} = ${b}$) ?`, qcmMelange("la solution B", "la solution A"), "echelle", "Plus le pH est grand, plus la solution est basique."); },
  () => { const p = choix([2, 3, 4, 5, 9, 10, 11, 12]); const h = p < 7; return q(`Dans une solution de $\\mathrm{pH} = ${p}$, il y a :`, qcmMelange(`plus d'ions ${ch(h ? "H^+" : "HO^-")} que d'ions ${ch(h ? "HO^-" : "H^+")}`, `plus d'ions ${ch(h ? "HO^-" : "H^+")} que d'ions ${ch(h ? "H^+" : "HO^-")}`, `autant d'ions ${ch("H^+")} que d'ions ${ch("HO^-")}`), "ions", `La solution est ${nature(p)} : les ions ${ch(h ? "H^+" : "HO^-")} sont les plus nombreux.`); },
  () => { const p = choix([1, 2, 3, 4, 10, 11, 12, 13]); return q(`On ajoute beaucoup d'eau pure à une solution de $\\mathrm{pH} = ${p}$. Son pH :`, qcmMelange(p < 7 ? "augmente et se rapproche de 7" : "diminue et se rapproche de 7", p < 7 ? "diminue" : "augmente", "ne change pas"), "diluer", `Diluer rend une solution moins ${nature(p)} : le pH se rapproche de $7$ sans le dépasser.`); },
  qcms("echelle", [
    ["Dans l'eau, l'échelle de pH va de :", "En solution aqueuse courante, le pH est compris entre 0 et 14.", "$0$ à $14$", "$1$ à $10$", "$0$ à $100$"],
    ["Le pH d'une solution neutre vaut :", "C'est le cas de l'eau pure.", "$7$", "$0$", "$14$"],
    ["Le pH :", "Le pH est un nombre sans unité.", "n'a pas d'unité", "se mesure en g/L", "se mesure en degrés"],
  ]),
  qcms("mesurer", [
    ["Quel instrument donne la mesure la plus précise du pH ?", "Le pH-mètre donne le dixième d'unité, le papier pH seulement une valeur approchée.", "un pH-mètre", "le papier pH", "un thermomètre"],
    ["Pour utiliser du papier pH, il faut :", "On ne trempe jamais le papier dans le flacon, pour ne pas polluer la solution.", "déposer une goutte de solution sur le papier avec une baguette de verre", "plonger tout le rouleau dans la solution", "chauffer la solution"],
    ["Après l'avoir plongée dans une solution, on rince la sonde du pH-mètre avec :", "L'eau distillée évite de fausser la mesure suivante.", "de l'eau distillée", "du vinaigre", "du savon"],
  ]),
  qcms("ions", [
    ["La formule de l'ion hydrogène est :", "Il est responsable de l'acidité.", ch("H^+"), ch("HO^-"), ch("H_2")],
    ["La formule de l'ion hydroxyde est :", "Il est responsable de la basicité.", ch("HO^-"), ch("H^+"), ch("H_2O")],
    ["Dans une solution neutre, il y a :", "Les deux sortes d'ions sont présentes en quantités égales.", `autant d'ions ${ch("H^+")} que d'ions ${ch("HO^-")}`, "aucun ion hydrogène", `plus d'ions ${ch("H^+")}`],
  ]),
  qcms("reaction", [
    ["L'équation de la réaction entre un acide et une base est :", "Les ions hydrogène et hydroxyde forment de l'eau.", R`$\mathrm{H^+ + HO^- \rightarrow H_2O}$`, R`$\mathrm{H_2O \rightarrow H_2 + O}$`, R`$\mathrm{H^+ + H_2O \rightarrow HO^-}$`],
    ["Quand on mélange un acide et une base, la température :", "La réaction libère de l'énergie thermique : elle peut être dangereuse avec des solutions concentrées.", "augmente", "diminue", "ne change jamais"],
    ["On verse peu à peu de la soude (basique) dans une solution acide. Le pH :", R`Les ions $\mathrm{HO^-}$ consomment les ions $\mathrm{H^+}$ : la solution est de moins en moins acide.`, "augmente", "diminue", "reste constant"],
  ]),
  qcms("securite", [
    ["Pour diluer un acide concentré, on verse :", "Verser l'eau dans l'acide peut provoquer des projections brûlantes.", "l'acide dans l'eau", "l'eau dans l'acide", "les deux en même temps"],
    ["Le pictogramme « corrosif » signifie que le produit :", "Il faut porter des gants et des lunettes.", "peut ronger la peau et les métaux", "prend feu facilement", "est sans danger"],
    ["Mélanger de l'eau de Javel et un détartrant acide :", "Ce mélange dégage du dichlore, un gaz toxique.", "est interdit : un gaz toxique se dégage", "améliore le nettoyage", "ne présente aucun risque"],
  ]),
];

const exercices = [
  exo(1, () => { const a = entier(20, 45) / 10, b = entier(85, 125) / 10; return {
    titre: "Trois flacons sans étiquette",
    enonce: `On mesure le pH de trois solutions : flacon A : $${f(a)}$ ; flacon B : $7$ ; flacon C : $${f(b)}$. Ce sont de l'eau pure, du vinaigre blanc dilué et un produit nettoyant basique.`,
    questions: [
      q("Le flacon A contient une solution :", qNature(a), "nature", `$${f(a)} < 7$.`),
      q("Le vinaigre dilué est dans le flacon :", qcmMelange("A", "B", "C"), "nature", "Le vinaigre est acide : son pH est inférieur à 7."),
      q("L'eau pure est dans le flacon :", qcmMelange("B", "A", "C"), "echelle", "L'eau pure est neutre, son pH vaut 7."),
      q(`Le flacon qui contient le plus d'ions ${ch("HO^-")} (à volume égal) est :`, qcmMelange("C", "A", "B"), "ions", "C'est la solution basique."),
    ] }; }),
  exo(2, () => { const p = choix([2, 3]); return {
    titre: "Diluer du jus de citron",
    enonce: `Un jus de citron a un pH de $${p}$. Lucie en verse un peu dans un grand verre d'eau et mesure de nouveau le pH.`,
    questions: [
      q("Le jus de citron est :", qNature(p), "nature", `$${p} < 7$.`),
      q("Quel pH Lucie peut-elle mesurer après dilution ?", qcmMelange(`$${p + 1}$`, `$${p - 1}$`, "$9$"), "diluer", "La solution devient moins acide : le pH augmente, mais reste inférieur à 7."),
      q("En ajoutant toujours plus d'eau, le pH se rapproche de :", rep(7), "diluer", "Le pH tend vers celui de l'eau pure : 7."),
      q(`Dans la solution diluée, les ions les plus nombreux entre ${ch("H^+")} et ${ch("HO^-")} sont :`, qcmMelange(ch("H^+"), ch("HO^-")), "ions", "La solution est encore acide."),
    ] }; }),
  exo(3, () => { const n = choix([8, 10, 12]); return {
    titre: "Suivre le pH d'un mélange",
    enonce: R`On verse peu à peu de la soude (solution basique) dans de l'acide chlorhydrique et on relève le pH : ` + `$0\\ \\mathrm{mL}$ versé : $\\mathrm{pH} = 1{,}5$ ; ${v(n / 2, U.mL)} : $2$ ; ${v(n, U.mL)} : $7$ ; ${v(1.5 * n, U.mL)} : $11{,}5$ ; ${v(2 * n, U.mL)} : $12$.`,
    questions: [
      q("Au départ, la solution est :", qNature(1.5), "nature", "$1{,}5 < 7$."),
      q("Volume de soude versé quand la solution devient neutre :", rep(n, U.mL), "reaction", `Le pH vaut 7 pour ${v(n, U.mL)} de soude.`),
      q("La réaction qui se produit forme :", qcmMelange("de l'eau", "du dihydrogène", "du dioxygène"), "reaction", R`$\mathrm{H^+ + HO^- \rightarrow H_2O}$.`),
      q(`Après avoir versé ${v(2 * n, U.mL)}, les ions en excès sont :`, qcmMelange(`les ions hydroxyde ${ch("HO^-")}`, `les ions hydrogène ${ch("H^+")}`), "ions", "Le pH est supérieur à 7 : la solution est basique."),
    ] }; }),
  exo(4, () => { const V = entier(30, 80), p = choix([7.8, 8, 8.2]), dose = choix([10, 15, 20]), k = Math.round((p - 7.2) * 10); return {
    titre: "L'eau de la piscine",
    enonce: `Le pH de l'eau d'une piscine doit être compris entre $7{,}0$ et $7{,}4$. Le volume du bassin est ${v(V, U.m3)} et on mesure un pH de $${f(p)}$. La notice d'un produit correcteur indique : « ${v(dose, U.g)} par m³ d'eau pour faire baisser le pH de $0{,}1$ ».`,
    questions: [
      q("L'eau de la piscine est :", qNature(p), "nature", `$${f(p)} > 7$ : légèrement basique.`),
      q("Le produit correcteur « pH moins » est :", qcmMelange("acide", "basique", "neutre"), "diluer", "Pour faire baisser le pH, il faut un produit acide."),
      q("De combien faut-il faire baisser le pH pour atteindre $7{,}2$ ?", rep(k / 10), "echelle", `$${f(p)} - 7{,}2 = ${f(k / 10)}$.`),
      q("Masse de produit à verser, en kg :", rep(dose * V * k / 1000, U.kg), "diluer", R`$${dose} \times ${V} \times ${k} = ${f(dose * V * k)}\ \mathrm{g} = ${f(dose * V * k / 1000)}\ \mathrm{kg}$.`),
    ] }; }),
  exo(5, () => { const V = entier(2, 9) * 100; return {
    titre: "Traiter des eaux industrielles",
    enonce: `Une usine doit rejeter ${v(V, U.L)} d'eau de pH égal à $2$. La loi impose un pH compris entre $5{,}5$ et $8{,}5$. Un essai montre qu'il faut ${v(5, U.mL)} de soude pour neutraliser ${v(1, U.L)} de cette eau.`,
    questions: [
      q("L'usine peut-elle rejeter cette eau directement ?", qcmMelange("non, elle est trop acide", "oui", "non, elle est trop basique"), "nature", "$2 < 5{,}5$ : l'eau est beaucoup trop acide."),
      q("Volume de soude nécessaire pour tout neutraliser, en L :", rep(5 * V / 1000, U.L), "reaction", R`$5 \times ${V} = ${f(5 * V)}\ \mathrm{mL} = ${f(5 * V / 1000)}\ \mathrm{L}$.`),
      q("Pourquoi ne verse-t-on pas beaucoup plus de soude ?", qcmMelange("l'eau deviendrait trop basique", "l'eau redeviendrait acide", "la soude s'évaporerait"), "diluer", `Un excès d'ions ${ch("HO^-")} ferait dépasser $8{,}5$.`),
      q("Ion qui réagit avec l'ion hydroxyde lors du traitement :", qcmMelange(ch("H^+"), ch("Cl^-"), ch("Na^+")), "ions", R`$\mathrm{H^+ + HO^- \rightarrow H_2O}$.`),
      q("L'ouvrier qui manipule la soude concentrée doit porter :", qcmMelange("des gants et des lunettes", "seulement une blouse", "aucune protection"), "securite", "La soude concentrée est corrosive."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
