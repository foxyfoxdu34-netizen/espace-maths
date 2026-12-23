// Banque d'exercices interactifs : physique-chimie 3e, Transformations chimiques et conservation de la masse.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, ch, rep, ent, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  distinguer: cours("Transformation chimique, physique ou mélange", "1. Transformation chimique, transformation physique, mélange"),
  bilan: cours("Réactifs, produits et bilan", "2. Réactifs, produits et bilan"),
  atomes: cours("Redistribution des atomes", "3. Redistribution des atomes et équation de réaction"),
  verifier: fiche("Vérifier qu'une équation est ajustée", "Vérifier qu'une équation est ajustée"),
  ajuster: fiche("Ajuster une équation de réaction", "Ajuster une équation de réaction"),
  masse: fiche("Utiliser la conservation de la masse", "Utiliser la conservation de la masse"),
  combustion: cours("Les combustions", "5. Les combustions"),
  climat: cours("Combustions, effet de serre et climat", "6. Combustions, gaz à effet de serre et climat"),
};

// Équations ajustées : [coefficient, formule, { atome: nombre }]
const H2 = ["H_2", { H: 2 }], O2 = ["O_2", { O: 2 }], H2O = ["H_2O", { H: 2, O: 1 }], CO2 = ["CO_2", { C: 1, O: 2 }];
const EQ = [
  { g: [[1, "CH_4", { C: 1, H: 4 }], [2, ...O2]], d: [[1, ...CO2], [2, ...H2O]] },
  { g: [[1, "C_3H_8", { C: 3, H: 8 }], [5, ...O2]], d: [[3, ...CO2], [4, ...H2O]] },
  { g: [[2, ...H2], [1, ...O2]], d: [[2, ...H2O]] },
  { g: [[4, "Al", { Al: 1 }], [3, ...O2]], d: [[2, "Al_2O_3", { Al: 2, O: 3 }]] },
  { g: [[2, "CO", { C: 1, O: 1 }], [1, ...O2]], d: [[2, ...CO2]] },
  { g: [[1, "N_2", { N: 2 }], [3, ...H2]], d: [[2, "NH_3", { N: 1, H: 3 }]] },
  { g: [[1, "C_2H_6O", { C: 2, H: 6, O: 1 }], [3, ...O2]], d: [[2, ...CO2], [3, ...H2O]] },
  { g: [[3, "Fe", { Fe: 1 }], [2, ...O2]], d: [[1, "Fe_3O_4", { Fe: 3, O: 4 }]] },
  { g: [[1, "C_5H_{12}", { C: 5, H: 12 }], [8, ...O2]], d: [[5, ...CO2], [6, ...H2O]] },
];
const cote = (t, trou) => t.map((e) => (e === trou ? "\\ldots\\ " : e[0] === 1 ? "" : `${e[0]}\\,`) + `\\mathrm{${e[1]}}`).join(" + ");
const equation = (e, trou) => `$${cote(e.g, trou)} \\rightarrow ${cote(e.d, trou)}$`;
const compte = (t, a) => t.reduce((s, [k, , c]) => s + k * (c[a] || 0), 0);
const NOMS = { H: "d'hydrogène", O: "d'oxygène", C: "de carbone", N: "d'azote", Al: "d'aluminium", Fe: "de fer" };
const bilanAtomes = (e) => [...new Set(e.g.flatMap((x) => Object.keys(x[2])))].map((a) => `$${compte(e.g, a)}$ ${ch(a)}`).join(", ");

const automatismes = [
  () => { const e = choix(EQ), t = choix([...e.g, ...e.d].filter((x) => x[0] > 1)); return q(`Quel nombre faut-il écrire à la place des pointillés pour ajuster l'équation ? ${equation(e, t)}`, ent(t[0]), "ajuster", `${equation(e)} : de chaque côté, on compte ${bilanAtomes(e)}.`); },
  () => { const e = choix(EQ), s = choix(["g", "d"]), a = choix(Object.keys(e.g[0][2])); return q(`Combien d'atomes ${NOMS[a]} compte-t-on du côté des ${s === "g" ? "réactifs" : "produits"} dans l'équation ajustée ${equation(e)} ?`, ent(compte(e[s], a)), "verifier", `$${e[s].filter((x) => x[2][a]).map((x) => `${x[0]} \\times ${x[2][a]}`).join(" + ")} = ${compte(e[s], a)}$ atome${compte(e[s], a) > 1 ? "s" : ""} ${NOMS[a]}.`); },
  () => {
    const e = choix(EQ), juste = choix([true, false]); let m = e;
    if (!juste) { const t = choix([...e.g, ...e.d].filter((x) => x[0] > 1)); const r = (x) => (x === t ? [x[0] - 1, x[1], x[2]] : x); m = { g: e.g.map(r), d: e.d.map(r) }; }
    return q(`Cette équation est-elle ajustée ? ${equation(m)}`, qcmMelange(juste ? "oui" : "non", juste ? "non" : "oui"), "verifier", juste ? `Oui : ${bilanAtomes(e)} de chaque côté.` : `Non : les atomes ne sont pas conservés. L'équation ajustée est ${equation(e)}.`);
  },
  () => { const a = entier(5, 60), b = entier(5, 60); return q(`${v(a, U.g)} de réactif A réagissent entièrement avec ${v(b, U.g)} de réactif B. Un seul produit se forme. Quelle est sa masse ?`, rep(a + b, U.g), "masse", R`La masse se conserve : $${a} + ${b} = ${a + b}\ \mathrm{g}$.`); },
  () => { const a = entier(1, 20) * 3, o = a * 8 / 3; return q(`On brûle entièrement ${v(a, U.g)} de carbone. Il se forme ${v(a + o, U.g)} de dioxyde de carbone. Quelle masse de dioxygène a été consommée ?`, rep(o, U.g), "masse", R`Conservation de la masse : $${f(a + o)} - ${a} = ${f(o)}\ \mathrm{g}$.`); },
  () => { const k = entier(1, 12); return q(`La combustion de ${v(4 * k, U.g)} de méthane consomme ${v(16 * k, U.g)} de dioxygène et produit ${v(11 * k, U.g)} de dioxyde de carbone et de l'eau. Quelle est la masse d'eau produite ?`, rep(9 * k, U.g), "masse", R`Réactifs : $${4 * k} + ${16 * k} = ${20 * k}\ \mathrm{g}$. Eau : $${20 * k} - ${11 * k} = ${9 * k}\ \mathrm{g}$.`); },
  qcms("distinguer", [
    ["La fusion d'un glaçon est :", "L'eau reste de l'eau : seul son état change.", "une transformation physique", "une transformation chimique", "un mélange"],
    ["La combustion d'une bougie est :", "De nouvelles espèces apparaissent (dioxyde de carbone, eau).", "une transformation chimique", "une transformation physique", "un mélange"],
    ["La dissolution du sucre dans l'eau est :", "Le sucre et l'eau sont toujours présents, sans nouvelle espèce.", "un mélange", "une transformation chimique", "un changement d'état"],
    ["La formation de rouille sur un clou est :", "Le fer et le dioxygène de l'air se transforment en une nouvelle espèce.", "une transformation chimique", "une transformation physique", "un mélange"],
    ["L'ébullition de l'eau est :", "L'eau passe de l'état liquide à l'état gazeux.", "une transformation physique", "une transformation chimique", "un mélange"],
  ]),
  qcms("bilan", [
    ["Les réactifs sont les espèces qui :", "Les réactifs sont consommés, les produits se forment.", "disparaissent pendant la transformation", "apparaissent pendant la transformation", "ne changent pas"],
    ["Dans le bilan « méthane + dioxygène → dioxyde de carbone + eau », l'eau est :", "Elle est écrite après la flèche : elle se forme.", "un produit", "un réactif", "un mélange"],
    ["Dans un bilan de réaction, la flèche se lit :", "La flèche indique le sens de la transformation.", "« donne »", "« est égal à »", "« se mélange avec »"],
  ]),
  qcms("combustion", [
    ["Dans une combustion à l'air libre, le comburant est :", "Le dioxygène de l'air permet la combustion.", "le dioxygène", "le diazote", "le dioxyde de carbone"],
    ["La combustion complète du méthane produit :", "Une combustion complète d'un combustible contenant du carbone et de l'hydrogène donne ces deux produits.", "du dioxyde de carbone et de l'eau", "du dioxygène et de l'eau", "du diazote et du carbone"],
    ["Quel gaz trouble l'eau de chaux ?", "C'est le test caractéristique du dioxyde de carbone.", "le dioxyde de carbone", "le dioxygène", "le dihydrogène"],
    ["Quel gaz toxique peut se former quand une combustion manque d'air ?", "Le monoxyde de carbone est inodore et mortel : il faut aérer et entretenir les appareils.", "le monoxyde de carbone", "le diazote", "la vapeur d'eau"],
    ["Quel gaz ravive une bûchette incandescente ?", "C'est le test du dioxygène.", "le dioxygène", "le dioxyde de carbone", "le diazote"],
  ]),
  vfs("atomes", [
    ["Pendant une transformation chimique, des atomes disparaissent.", false, "les atomes sont conservés, ils se réarrangent autrement."],
    ["Pendant une transformation chimique, les molécules des réactifs sont détruites et de nouvelles molécules se forment.", true, "les mêmes atomes s'assemblent différemment."],
    ["La masse totale des produits formés est égale à la masse des réactifs consommés.", true, "car les atomes sont conservés."],
    ["Pour ajuster une équation, on peut modifier les indices dans les formules.", false, "on ne change que les coefficients devant les formules."],
  ]),
  qcms("climat", [
    ["Lequel est un gaz à effet de serre ?", "Le dioxyde de carbone, le méthane, le protoxyde d'azote et la vapeur d'eau sont des gaz à effet de serre.", "le dioxyde de carbone", "le diazote", "le dioxygène"],
    ["Quelle combustion ne produit pas de dioxyde de carbone ?", "Le dihydrogène ne contient pas de carbone : sa combustion ne donne que de l'eau.", "celle du dihydrogène", "celle du méthane", "celle de l'essence"],
    ["Le dioxyde de carbone dissous dans les océans :", "Il rend l'eau de mer un peu plus acide, ce qui fragilise les coraux et les coquillages.", "les acidifie", "les rend plus basiques", "n'a aucun effet"],
  ]),
];

const exercices = [
  exo(1, () => { const k = entier(1, 10), c = 3 * k, o = 8 * k; return {
    titre: "Combustion du carbone",
    enonce: `On brûle ${v(c, U.g)} de carbone (fusain) dans ${v(o, U.g)} de dioxygène. Tout est consommé et il ne se forme que du dioxyde de carbone.`,
    questions: [
      q("Les réactifs sont :", qcmMelange("le carbone et le dioxygène", "le dioxyde de carbone", "le carbone et le dioxyde de carbone"), "bilan", "Ce sont les espèces consommées."),
      q("Masse de dioxyde de carbone formée :", rep(c + o, U.g), "masse", R`$${c} + ${o} = ${c + o}\ \mathrm{g}$.`),
      q("Équation de la réaction :", qcmMelange(R`$\mathrm{C + O_2 \rightarrow CO_2}$`, R`$\mathrm{C + O \rightarrow CO_2}$`, R`$\mathrm{CO_2 \rightarrow C + O_2}$`), "atomes", R`Le dioxygène a pour formule $\mathrm{O_2}$ : un atome $\mathrm{C}$ et deux atomes $\mathrm{O}$ de chaque côté.`),
      q("Test pour identifier le gaz formé :", qcmMelange("il trouble l'eau de chaux", "il ravive une bûchette incandescente", "il explose à l'approche d'une flamme"), "combustion", "Le dioxyde de carbone trouble l'eau de chaux."),
    ] }; }),
  exo(2, () => { const e = choix(EQ.filter((x) => x.d.length === 2)); return {
    titre: "Équation d'une combustion",
    enonce: `La combustion complète d'un combustible a pour équation : ${equation(e)}.`,
    questions: [
      q("Formule du combustible :", qcmMelange(ch(e.g[0][1]), ch("O_2"), ch("CO_2")), "combustion", `Le comburant est ${ch("O_2")}, le combustible est ${ch(e.g[0][1])}.`),
      q("Nombre de molécules de dioxygène nécessaires pour une molécule de combustible :", ent(e.g[1][0]), "atomes", `C'est le coefficient devant ${ch("O_2")}.`),
      q("Nombre d'atomes d'oxygène du côté des produits :", ent(compte(e.d, "O")), "verifier", `$${e.d.map((x) => `${x[0]} \\times ${x[2].O}`).join(" + ")} = ${compte(e.d, "O")}$.`),
      q("Nombre d'atomes d'hydrogène du côté des réactifs :", ent(compte(e.g, "H")), "verifier", `La formule ${ch(e.g[0][1])} en contient $${compte(e.g, "H")}$, comme les produits.`),
    ] }; }),
  exo(3, () => { const L = entier(1, 4); return {
    titre: "Ajuster pas à pas",
    enonce: R`La formation d'ammoniac a pour bilan : diazote + dihydrogène $\rightarrow$ ammoniac. On cherche à ajuster $\ldots\ \mathrm{N_2} + \ldots\ \mathrm{H_2} \rightarrow 2\,\mathrm{NH_3}$.`,
    questions: [
      q(`Nombre d'atomes d'azote dans $2\\,\\mathrm{NH_3}$ :`, ent(2), "verifier", R`$2 \times 1 = 2$.`),
      q(`Coefficient à écrire devant ${ch("N_2")} :`, ent(1), "ajuster", `Une molécule ${ch("N_2")} apporte les $2$ atomes d'azote.`),
      q(`Nombre d'atomes d'hydrogène dans $2\\,\\mathrm{NH_3}$ :`, ent(6), "verifier", R`$2 \times 3 = 6$.`),
      q(`Coefficient à écrire devant ${ch("H_2")} :`, ent(3), "ajuster", R`$\dfrac{6}{2} = 3$ molécules de dihydrogène.`),
      q(`Pour former ${v(17 * L, U.g)} d'ammoniac, on consomme ${v(14 * L, U.g)} de diazote. Masse de dihydrogène consommée :`, rep(3 * L, U.g), "masse", R`$${17 * L} - ${14 * L} = ${3 * L}\ \mathrm{g}$.`),
    ] }; }),
  exo(4, () => { const d = entier(4, 12) * 100, c = choix([5, 6, 7]), V2 = d * c / 100, m = 2.3 * V2; return {
    titre: "Bilan carbone d'un trajet",
    enonce: `Une voiture consomme ${v(c, U.L)} d'essence pour $100\\ \\mathrm{km}$. La combustion de $1\\ \\mathrm{L}$ d'essence produit environ $2{,}3\\ \\mathrm{kg}$ de dioxyde de carbone. Le trajet mesure ${v(d, U.km)}. Le même trajet en train émet environ $3\\ \\mathrm{g}$ de dioxyde de carbone par kilomètre et par personne.`,
    questions: [
      q("Volume d'essence consommé :", rep(V2, U.L), "combustion", R`$\dfrac{${c} \times ${f(d)}}{100} = ${f(V2)}\ \mathrm{L}$.`),
      q("Masse de dioxyde de carbone produite, en kg :", rep(m, U.kg), "climat", R`$2{,}3 \times ${f(V2)} = ${f(m)}\ \mathrm{kg}$.`),
      q("Masse émise en train pour une personne, en kg :", rep(3 * d / 1000, U.kg), "climat", R`$3 \times ${f(d)} = ${f(3 * d)}\ \mathrm{g} = ${f(3 * d / 1000)}\ \mathrm{kg}$.`),
      q("Le dioxyde de carbone contribue au réchauffement climatique parce qu'il :", qcmMelange("absorbe une partie du rayonnement émis par la Terre", "détruit la couche d'ozone", "réfléchit la lumière du Soleil"), "climat", "C'est un gaz à effet de serre."),
    ] }; }),
  exo(5, () => { const k = entier(1, 9), p = 11 * k, o = 40 * k, c = 33 * k, e = 18 * k; return {
    titre: "Un réchaud au propane",
    enonce: `Un réchaud brûle du propane ${ch("C_3H_8")}. On a mesuré : ${v(p, U.g)} de propane consommés avec ${v(o, U.g)} de dioxygène ; il se forme ${v(c, U.g)} de dioxyde de carbone et de l'eau. Équation à ajuster : $\\mathrm{C_3H_8} + a\\,\\mathrm{O_2} \\rightarrow b\\,\\mathrm{CO_2} + c\\,\\mathrm{H_2O}$.`,
    questions: [
      q("Coefficient $b$ :", ent(3), "ajuster", `Il y a $3$ atomes de carbone dans ${ch("C_3H_8")} : $b = 3$.`),
      q("Coefficient $c$ :", ent(4), "ajuster", R`$8$ atomes d'hydrogène, $2$ par molécule d'eau : $c = \dfrac{8}{2} = 4$.`),
      q("Coefficient $a$ :", ent(5), "ajuster", R`Oxygène côté produits : $3 \times 2 + 4 \times 1 = 10$, donc $a = \dfrac{10}{2} = 5$.`),
      q("Masse d'eau formée :", rep(e, U.g), "masse", R`$${p} + ${o} - ${c} = ${e}\ \mathrm{g}$.`),
      q("Masse de dioxyde de carbone formée pour $1\\ \\mathrm{kg}$ de propane, en kg :", rep(3, U.kg), "climat", R`$\dfrac{${c}}{${p}} = 3$ : il se forme trois fois plus de dioxyde de carbone que de propane brûlé, soit $3\ \mathrm{kg}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
