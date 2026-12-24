// Banque d'exercices interactifs : physique-chimie 4e, Atomes et molécules.
import { entier, choix, qcmMelange, melanger } from "../outils.js";
import { R, f, v, rep, ent, ch, cours, fiche, q, exo, qcms, vfs, touchesCollege } from "../college.js";

const competences = {
  atomes: cours("Les atomes", "1. Les atomes"),
  tableau: cours("Le tableau périodique", "2. Le tableau périodique"),
  molecules: cours("Les molécules", "3. Les molécules"),
  lire: fiche("Interpréter une formule chimique", "Interpréter une formule chimique"),
  ecrire: fiche("Écrire la formule d'une molécule", "Écrire la formule d'une molécule"),
  compter: fiche("Compter les atomes dans plusieurs molécules", "Compter les atomes dans plusieurs molécules"),
  pur: cours("Corps pur et mélange à l'échelle des molécules", "5. Corps pur et mélange à l'échelle des molécules"),
};
const NOM = { H: "hydrogène", C: "carbone", O: "oxygène", N: "azote" };
const ELEM = [["hydrogène", "H"], ["hélium", "He"], ["carbone", "C"], ["azote", "N"], ["oxygène", "O"], ["sodium", "Na"], ["aluminium", "Al"], ["chlore", "Cl"], ["fer", "Fe"], ["cuivre", "Cu"]];
// [nom, composition ordonnée]
const MOL = [["eau", { H: 2, O: 1 }], ["dioxyde de carbone", { C: 1, O: 2 }], ["méthane", { C: 1, H: 4 }], ["butane", { C: 4, H: 10 }], ["propane", { C: 3, H: 8 }], ["ammoniac", { N: 1, H: 3 }], ["glucose", { C: 6, H: 12, O: 6 }], ["éthanol", { C: 2, H: 6, O: 1 }], ["dioxyde d'azote", { N: 1, O: 2 }]];
const formee = (c) => `formée ${liste(c).startsWith("un ") ? "d'" : "de "}${liste(c)}`;
const form = (c) => Object.entries(c).map(([s, n]) => s + (n > 1 ? `_{${n}}` : "")).join("");
const total = (c) => Object.values(c).reduce((a, b) => a + b, 0);
const de = (s) => (/^[aeiouhéèy]/.test(s) ? "d'" : "de ") + s;
const nbA = (n, s) => `${n === 1 ? "un atome" : `$${n}$ atomes`} ${de(NOM[s])}`;
const liste = (c) => { const t = Object.entries(c).map(([s, n]) => nbA(n, s)); return t.length > 1 ? t.slice(0, -1).join(", ") + " et " + t.at(-1) : t[0]; };
// Formules fausses : nombres échangés, ajoutés ou oubliés
const fausses = (c) => { const e = Object.entries(c); const F = [e.map(([s]) => s).join(""), e.map(([s], i) => s + (e[(i + 1) % e.length][1] > 1 ? `_{${e[(i + 1) % e.length][1]}}` : "")).join(""), e.map(([s, n]) => `${s}_{${n + 1}}`).join(""), e.map(([s, n]) => `${n > 1 ? n : ""}${s}`).join("")]; return [...new Set(F)].filter((x) => x !== form(c)).slice(0, 3).map(ch); };

const automatismes = [
  () => { const [n, s] = choix(ELEM), p = de(n); return q(`Quel est le symbole de l'atome ${p} ?`, qcmMelange(ch(s), ...melanger(ELEM.filter((x) => x[1] !== s)).slice(0, 3).map((x) => ch(x[1]))), "tableau", `Le symbole de l'atome ${p} est ${ch(s)}.`); },
  () => { const [n, s] = choix(ELEM); return q(`Quel atome a pour symbole ${ch(s)} ?`, qcmMelange(n, ...melanger(ELEM.filter((x) => x[1] !== s)).slice(0, 3).map((x) => x[0])), "tableau", `${ch(s)} est le symbole de l'atome ${de(n)}.`); },
  () => { const [nom, c] = choix(MOL), s = choix(Object.keys(c)); return q(`Combien d'atomes ${de(NOM[s])} y a-t-il dans une molécule ${ch(form(c))} (${nom}) ?`, ent(c[s]), "lire", c[s] === 1 ? "Aucun nombre n'est écrit à droite du symbole : il y a un seul atome." : `Le nombre écrit en bas à droite du symbole est $${c[s]}$.`); },
  () => { const [nom, c] = choix(MOL); return q(`Combien d'atomes en tout y a-t-il dans une molécule ${ch(form(c))} (${nom}) ?`, ent(total(c)), "lire", `$${Object.values(c).join(" + ")} = ${total(c)}$ atomes.`); },
  () => { const [, c] = choix(MOL), k = entier(2, 6), s = choix(Object.keys(c)); return q(`Combien d'atomes ${de(NOM[s])} y a-t-il dans ${ch(`${k}\\ ${form(c)}`)} ?`, ent(k * c[s]), "compter", R`Il y a $${k}$ molécules avec chacune $${c[s]}$ : $${k} \times ${c[s]} = ${k * c[s]}$.`); },
  () => { const [nom, c] = choix(MOL); return q(`Quelle est la formule d'une molécule ${formee(c)} ?`, qcmMelange(ch(form(c)), ...fausses(c)), "ecrire", `On écrit ${ch(form(c))} : c'est la formule de cette espèce (${nom}).`); },
  qcms("molecules", [
    ["Une molécule est :", "Les atomes y sont liés entre eux.", "un assemblage d'atomes liés", "un morceau d'atome", "un mélange de gaz"],
    ["Une molécule d'eau contient :", R`Sa formule est $\mathrm{H_2O}$.`, "deux atomes d'hydrogène et un atome d'oxygène", "un atome d'hydrogène et deux atomes d'oxygène", "un atome d'eau"],
    ["La formule du dioxygène est :", "Deux atomes d'oxygène liés.", ch("O_2"), ch("O"), ch("2O"), ch("CO_2")],
    [`La molécule ${ch("CO_2")} s'appelle :`, "« di » indique deux atomes d'oxygène.", "le dioxyde de carbone", "le monoxyde de carbone", "le dioxygène", "le méthane"],
    [`La molécule ${ch("N_2")} s'appelle :`, "Deux atomes d'azote liés.", "le diazote", "le dioxygène", "l'ammoniac"],
    [`La molécule ${ch("CH_4")} s'appelle :`, "C'est le principal constituant du gaz naturel.", "le méthane", "le butane", "le dioxyde de carbone"],
  ]),
  qcms("atomes", [
    ["La taille d'un atome est voisine de :", "Un dixième de milliardième de mètre.", R`$0{,}1\ \mathrm{nm}$`, R`$0{,}1\ \mathrm{mm}$`, R`$0{,}1\ \mathrm{m}$`],
    ["Dans les modèles moléculaires, l'atome d'oxygène est représenté en :", "Blanc : hydrogène ; noir : carbone ; bleu : azote.", "rouge", "noir", "blanc", "bleu"],
    ["Dans les modèles moléculaires, l'atome de carbone est représenté en :", "Rouge : oxygène ; blanc : hydrogène ; bleu : azote.", "noir", "rouge", "blanc", "bleu"],
    [`${ch("Co")} désigne :`, "Une seule majuscule : un seul atome.", "un atome de cobalt", "une molécule de monoxyde de carbone", "deux atomes de carbone"],
    [`${ch("CO")} désigne :`, "Deux majuscules : deux atomes différents.", "une molécule de monoxyde de carbone", "un atome de cobalt", "un atome de carbone"],
  ]),
  vfs("pur", [
    ["Dans un corps pur fait de molécules, toutes les molécules sont identiques.", true, "il ne contient qu'une seule espèce chimique."],
    ["L'air est un corps pur.", false, "il contient surtout deux sortes de molécules, le diazote et le dioxygène."],
    ["Quand l'eau bout, ses molécules se cassent.", false, "les molécules d'eau restent les mêmes, elles s'éloignent les unes des autres."],
    [`Un flacon qui contient des molécules ${ch("O_2")} et ${ch("CO_2")} contient un mélange.`, true, "il y a deux sortes de molécules."],
  ]),
];

const exercices = [
  exo(1, () => { const [nom, c] = choix(MOL), S = Object.keys(c); return {
    titre: "Carte d'identité d'une molécule",
    enonce: `La molécule de formule ${ch(form(c))} (${nom}).`,
    questions: [
      ...S.map((s) => q(`Nombre d'atomes ${de(NOM[s])} :`, ent(c[s]), "lire", c[s] === 1 ? "Pas de nombre à droite du symbole : un seul atome." : `On lit $${c[s]}$ à droite du symbole.`)),
      q("Nombre total d'atomes :", ent(total(c)), "lire", `$${Object.values(c).join(" + ")} = ${total(c)}$.`),
    ] }; }),
  exo(2, () => { const [a, b] = melanger(MOL).slice(0, 2); return {
    titre: "Du modèle à la formule",
    enonce: `Une molécule A est ${formee(a[1])}. Une molécule B est ${formee(b[1])}.`,
    questions: [
      q("Formule de la molécule A :", qcmMelange(ch(form(a[1])), ...fausses(a[1])), "ecrire", `C'est ${ch(form(a[1]))}.`),
      q("Formule de la molécule B :", qcmMelange(ch(form(b[1])), ...fausses(b[1])), "ecrire", `C'est ${ch(form(b[1]))}.`),
      q("Nombre total d'atomes dans la molécule A :", ent(total(a[1])), "lire", `$${Object.values(a[1]).join(" + ")} = ${total(a[1])}$.`),
    ] }; }),
  exo(3, () => { const [nom, c] = choix(MOL), k = entier(3, 8), S = Object.keys(c); return {
    titre: "Compter dans plusieurs molécules",
    enonce: `On considère ${ch(`${k}\\ ${form(c)}`)} (${nom}).`,
    questions: [
      q("Nombre de molécules :", ent(k), "compter", "C'est le nombre écrit devant la formule."),
      ...S.map((s) => q(`Nombre d'atomes ${de(NOM[s])} :`, ent(k * c[s]), "compter", R`$${k} \times ${c[s]} = ${k * c[s]}$.`)),
      q("Nombre total d'atomes :", ent(k * total(c)), "compter", R`$${k} \times ${total(c)} = ${k * total(c)}$.`),
    ] }; }),
  exo(4, () => { const o = entier(1, 3), n = 4 * o, c = entier(3, 7); return {
    titre: "Deux flacons de gaz",
    enonce: `Le flacon A contient $${n}$ molécules ${ch("N_2")} et $${o}$ molécule${o > 1 ? "s" : ""} ${ch("O_2")}. Le flacon B contient $${c}$ molécules ${ch("CO_2")}.`,
    questions: [
      q("Le flacon A contient :", qcmMelange("un mélange", "un corps pur"), "pur", "Il y a deux sortes de molécules."),
      q("Le flacon B contient :", qcmMelange("un corps pur", "un mélange"), "pur", "Toutes les molécules sont identiques."),
      q("Le flacon A peut représenter :", qcmMelange("de l'air", "de l'eau", "du gaz naturel"), "pur", R`Quatre molécules de diazote pour une de dioxygène, comme dans l'air.`),
      q("Nombre d'atomes d'azote dans le flacon A :", ent(2 * n), "compter", R`$${n} \times 2 = ${2 * n}$.`),
      q("Nombre d'atomes d'oxygène dans le flacon B :", ent(2 * c), "compter", R`$${c} \times 2 = ${2 * c}$.`),
    ] }; }),
  exo(5, () => { const d = choix([0.1, 0.2, 0.25]), L = choix([1, 2, 5]), n = L * 1e6 / d; return {
    titre: "Des atomes en file",
    enonce: R`On aligne des atomes de ${v(d, R`\mathrm{nm}`)} de diamètre sur une longueur de ${v(L, R`\mathrm{mm}`)}. On rappelle que $1\ \mathrm{mm} = 1\,000\,000\ \mathrm{nm}$.`,
    questions: [
      q("Longueur de la file, en nanomètres :", rep(L * 1e6, R`\mathrm{nm}`), "atomes", R`$${L} \times 1\,000\,000 = ${f(L * 1e6)}\ \mathrm{nm}$.`),
      q("Nombre d'atomes, en millions :", rep(n / 1e6), "atomes", R`$${f(L * 1e6)} \div ${f(d)}$, soit ${v(n / 1e6, R`\text{millions}`)} d'atomes.`),
      q("Peut-on voir un atome avec un microscope ordinaire, qui distingue des détails de 200 nm ?", qcmMelange("non, l'atome est bien trop petit", "oui, sans difficulté"), "atomes", R`$200 \div ${f(d)} = ${f(200 / d)}$ : l'atome est $${f(200 / d)}$ fois plus petit.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
