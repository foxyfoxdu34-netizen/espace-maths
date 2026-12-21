// Banque d'exercices interactifs : physique-chimie Seconde, Cortège électronique et tableau périodique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { resEntier, touchesPhysique } from "../physique.js";

const competences = {
  configuration: { libelle: "Configuration électronique (Z ≤ 18)", partie: "Fiches méthodes", titre: "Écrire la configuration électronique d'un atome" },
  valence: { libelle: "Électrons de valence", partie: "Cours", titre: "4. Électrons de valence" },
  position: { libelle: "Position dans le tableau périodique", partie: "Fiches méthodes", titre: "Situer un élément dans le tableau à partir de sa configuration" },
  familles: { libelle: "Familles chimiques", partie: "Cours", titre: "5. Familles chimiques" },
  blocs: { libelle: "Blocs s et p", partie: "Cours", titre: "3. Position dans le tableau périodique" },
};

const SYM = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"];
const NOM = ["", "hydrogène", "hélium", "lithium", "béryllium", "bore", "carbone", "azote", "oxygène", "fluor", "néon", "sodium", "magnésium", "aluminium", "silicium", "phosphore", "soufre", "chlore", "argon"];
const COUCHES = [["1s", 2], ["2s", 2], ["2p", 6], ["3s", 2], ["3p", 6]];

// Configuration électronique LaTeX : 1s^2 2s^2 2p^4
function conf(Z) {
  const t = [];
  for (const [c, max] of COUCHES) { if (Z <= 0) break; const k = Math.min(Z, max); t.push(`${c}^{${k}}`); Z -= k; }
  return `\\mathrm{${t.join("\\,")}}`;
}
const ligne = (Z) => (Z <= 2 ? 1 : Z <= 10 ? 2 : 3);
const valence = (Z) => (Z <= 2 ? Z : Z <= 10 ? Z - 2 : Z - 10);
// Colonne (1 à 18) dans le tableau complet
const colonne = (Z) => (Z === 1 ? 1 : Z === 2 ? 18 : valence(Z) <= 2 ? valence(Z) : valence(Z) + 10);
const bloc = (Z) => (Z === 2 || valence(Z) <= 2 ? "s" : "p");
const FAM = { 1: "alcalins", 17: "halogènes", 18: "gaz nobles" };
const at = (Z) => `$\\mathrm{${SYM[Z]}}$ ($Z = ${Z}$)`;

const automatismes = [
  () => {
    const Z = entier(1, 18), mauvais = (Z === 1 ? [2, 3] : Z === 18 ? [17, 16] : [Z - 1, Z + 1]).map(conf);
    return { texte: `Configuration électronique de l'atome ${at(Z)} à l'état fondamental :`, reponse: qcmMelange(`$${conf(Z)}$`, ...mauvais.map((x) => `$${x}$`)), competence: "configuration", correction: `On remplit $1s$, $2s$, $2p$, $3s$, $3p$ dans l'ordre (2, 2, 6, 2, 6 électrons au plus) : $${conf(Z)}$.` };
  },
  () => {
    const Z = entier(1, 18);
    return { texte: `Nombre d'électrons de valence de l'atome ${at(Z)} ?`, reponse: resEntier(valence(Z)), competence: "valence", correction: `$${conf(Z)}$ : la couche de valence (la dernière, $n = ${ligne(Z)}$) contient $${valence(Z)}$ électron${valence(Z) > 1 ? "s" : ""}.` };
  },
  () => {
    const Z = entier(1, 18);
    return { texte: `Numéro de la ligne (période) de l'élément ${at(Z)} dans le tableau périodique ?`, reponse: resEntier(ligne(Z)), competence: "position", correction: `$${conf(Z)}$ : la couche la plus externe est $n = ${ligne(Z)}$, donc ${ligne(Z)}${ligne(Z) === 1 ? "re" : "e"} ligne.` };
  },
  () => {
    const Z = entier(1, 18);
    return { texte: `Numéro de la colonne (de 1 à 18) de l'élément ${at(Z)} ?`, reponse: resEntier(colonne(Z)), competence: "position", correction: `$${conf(Z)}$ : ${Z === 2 ? "l'hélium est placé avec les gaz nobles, colonne 18" : bloc(Z) === "s" ? `bloc s avec ${valence(Z)} électron(s) de valence : colonne ${colonne(Z)}` : `bloc p avec ${valence(Z)} électrons de valence : colonne ${valence(Z)} + 10 = ${colonne(Z)}`}.` };
  },
  () => {
    const Z = entier(1, 18);
    return { texte: `L'élément ${at(Z)} appartient au bloc :`, reponse: Z === 2 || bloc(Z) === "s" ? qcmMelange("s", "p") : qcmMelange("p", "s"), competence: "blocs", correction: `$${conf(Z)}$ : la dernière sous-couche remplie est ${Z === 2 ? "$1s$ (bloc s)" : `de type ${bloc(Z)}`}.` };
  },
  () => {
    const l = entier(2, 3), c = choix([1, 2, 13, 14, 15, 16, 17, 18]);
    const Z = (l === 2 ? 2 : 10) + (c <= 2 ? c : c - 10);
    return { texte: `Numéro atomique de l'élément situé à la ligne ${l}, colonne ${c} ?`, reponse: resEntier(Z), competence: "position", correction: `Ligne ${l} : couche $n = ${l}$ ; colonne ${c} : ${c <= 2 ? c : c - 10} électron(s) de valence. Configuration $${conf(Z)}$, soit $Z = ${Z}$ (${NOM[Z]}).` };
  },
  () => {
    const Z = choix([3, 9, 10, 11, 17, 18, 2]), f = FAM[colonne(Z)];
    return { texte: `L'élément ${at(Z)} appartient à la famille des :`, reponse: qcmMelange(f, ...Object.values(FAM).filter((x) => x !== f)), competence: "familles", correction: `Colonne ${colonne(Z)} : famille des ${f}.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Les gaz nobles sont dans la colonne :", ["18", "1", "17"], "familles"],
      ["Les halogènes sont dans la colonne :", ["17", "1", "18"], "familles"],
      ["Les alcalins sont dans la colonne :", ["1", "2", "18"], "familles"],
      ["Les éléments d'une même colonne ont :", ["le même nombre d'électrons de valence", "le même nombre de couches", "la même masse"], "familles"],
      ["Les éléments d'une même ligne ont :", ["la même couche externe $n$", "le même nombre d'électrons de valence", "des propriétés chimiques identiques"], "position"],
      ["Les gaz nobles sont :", ["très peu réactifs", "très réactifs", "tous solides"], "familles"],
      ["Les éléments sont classés dans le tableau par :", ["numéro atomique croissant", "masse volumique croissante", "ordre alphabétique"], "position"],
      ["La sous-couche $2p$ peut contenir au plus :", ["6 électrons", "2 électrons", "8 électrons"], "configuration"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Les éléments d'une même famille ont des propriétés chimiques voisines.", true, "familles", "Vrai : même nombre d'électrons de valence."],
      ["Le sodium ($Z = 11$) et le lithium ($Z = 3$) sont dans la même colonne.", true, "familles", "Vrai : tous deux ont 1 électron de valence (colonne 1, alcalins)."],
      ["Le chlore ($Z = 17$) possède 17 électrons de valence.", false, "valence", "Faux : $1s^2 2s^2 2p^6 3s^2 3p^5$, soit 7 électrons de valence."],
      ["La sous-couche $3s$ se remplit avant la sous-couche $2p$.", false, "configuration", "Faux : l'ordre est $1s$, $2s$, $2p$, $3s$, $3p$."],
      ["L'hélium a 2 électrons de valence mais il est placé dans la colonne des gaz nobles.", true, "familles", "Vrai : sa couche externe ($n = 1$) est complète, comme celle des autres gaz nobles."],
      ["Les éléments du bloc s ont leur dernier électron dans une sous-couche $s$.", true, "blocs", "Vrai : c'est la définition du bloc."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
  () => {
    const Z = entier(1, 18);
    return { texte: `Un atome a pour configuration électronique $${conf(Z)}$. Son numéro atomique ?`, reponse: resEntier(Z), competence: "configuration", correction: `On additionne les exposants : $Z = ${Z}$ (atome neutre). C'est ${NOM[Z].match(/^[aeiouéh]/) ? "l'" : "le "}${NOM[Z]}.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const Z = entier(3, 18);
    return {
      titre: "Configuration et position",
      enonce: `On étudie l'atome de ${NOM[Z]}, de numéro atomique $Z = ${Z}$.`,
      questions: [
        { texte: "Configuration électronique à l'état fondamental :", reponse: qcmMelange(`$${conf(Z)}$`, `$${conf(Z - 1)}$`, `$${conf(Z < 18 ? Z + 1 : Z - 2)}$`), competence: "configuration", correction: `$${conf(Z)}$.` },
        { texte: "Nombre d'électrons de valence :", reponse: resEntier(valence(Z)), competence: "valence", correction: `${valence(Z)} électron(s) sur la couche $n = ${ligne(Z)}$.` },
        { texte: "Ligne du tableau périodique :", reponse: resEntier(ligne(Z)), competence: "position", correction: `Ligne ${ligne(Z)}.` },
        { texte: "Colonne du tableau périodique (1 à 18) :", reponse: resEntier(colonne(Z)), competence: "position", correction: `Colonne ${colonne(Z)}.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const c = choix([1, 2, 13, 14, 15, 16, 17]), Z2 = (c <= 2 ? c : c - 10) + 2, Z3 = Z2 + 8;
    return {
      titre: "Deux éléments d'une même colonne",
      enonce: `Les éléments ${NOM[Z2]} ($Z = ${Z2}$) et ${NOM[Z3]} ($Z = ${Z3}$) sont dans la même colonne.`,
      questions: [
        { texte: `Nombre d'électrons de valence de ${NOM[Z2]} :`, reponse: resEntier(valence(Z2)), competence: "valence", correction: `$${conf(Z2)}$ : ${valence(Z2)} électron(s) de valence.` },
        { texte: `Nombre d'électrons de valence de ${NOM[Z3]} :`, reponse: resEntier(valence(Z3)), competence: "valence", correction: `$${conf(Z3)}$ : ${valence(Z3)} électron(s) de valence.` },
        { texte: "Ces deux éléments :", reponse: qcmMelange("ont des propriétés chimiques voisines", "ont la même masse", "sont tous deux des gaz nobles"), competence: "familles", correction: "Même nombre d'électrons de valence : même famille, propriétés chimiques voisines." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const l = entier(2, 3), c = choix([13, 14, 15, 16, 17]), Z = (l === 2 ? 2 : 10) + c - 10;
    return {
      titre: "Retrouver un élément",
      enonce: `Un élément se trouve dans la ${l}e ligne et la colonne ${c} du tableau périodique.`,
      questions: [
        { texte: "Nombre d'électrons de valence :", reponse: resEntier(c - 10), competence: "valence", correction: `Colonne ${c} (bloc p) : $${c} - 10 = ${c - 10}$ électrons de valence.` },
        { texte: "Numéro atomique :", reponse: resEntier(Z), competence: "position", correction: `Configuration $${conf(Z)}$ : $Z = ${Z}$.` },
        { texte: "Cet élément est :", reponse: qcmMelange(NOM[Z], NOM[Z + 1], NOM[Z - 1]), competence: "position", correction: `$Z = ${Z}$ : ${NOM[Z]} ($\\mathrm{${SYM[Z]}}$).` },
        { texte: "Bloc :", reponse: qcmMelange("p", "s"), competence: "blocs", correction: "La dernière sous-couche occupée est une sous-couche $p$." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const Z = choix([9, 17, 3, 11, 10, 18]), f = FAM[colonne(Z)];
    const reac = f === "gaz nobles" ? "très peu réactif" : "très réactif";
    return {
      titre: "Famille et réactivité",
      enonce: `L'atome de ${NOM[Z]} a pour configuration électronique $${conf(Z)}$.`,
      questions: [
        { texte: "Numéro atomique :", reponse: resEntier(Z), competence: "configuration", correction: `$Z = ${Z}$.` },
        { texte: "Colonne du tableau :", reponse: resEntier(colonne(Z)), competence: "position", correction: `Colonne ${colonne(Z)}.` },
        { texte: "Famille :", reponse: qcmMelange(f, ...Object.values(FAM).filter((x) => x !== f)), competence: "familles", correction: `Colonne ${colonne(Z)} : ${f}.` },
        { texte: "Cet élément est :", reponse: qcmMelange(reac, reac === "très réactif" ? "très peu réactif" : "très réactif"), competence: "familles", correction: f === "gaz nobles" ? "Couche externe complète : très stable, très peu réactif." : `Les ${f} sont des éléments très réactifs.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const Z = entier(11, 17), v = valence(Z);
    return {
      titre: "Analyser un atome inconnu",
      enonce: `Un atome possède $${Z - 10}$ électron${Z > 11 ? "s" : ""} sur sa couche $n = 3$, et ses couches $n = 1$ et $n = 2$ sont complètes.`,
      questions: [
        { texte: "Nombre total d'électrons :", reponse: resEntier(Z), competence: "configuration", correction: `$2 + 8 + ${Z - 10} = ${Z}$ électrons.` },
        { texte: "Configuration électronique :", reponse: qcmMelange(`$${conf(Z)}$`, `$${conf(Z - 8)}$`, `$\\mathrm{1s^{2}\\,2s^{2}\\,2p^{6}\\,3p^{${Z - 10}}}$`), competence: "configuration", correction: `$${conf(Z)}$.` },
        { texte: "Électrons de valence :", reponse: resEntier(v), competence: "valence", correction: `${v} électron(s) sur la couche $n = 3$.` },
        { texte: "Élément de la ligne 2 qui appartient à la même famille ($Z$) :", reponse: resEntier(Z - 8), competence: "familles", correction: `Même nombre d'électrons de valence, une couche de moins : $Z = ${Z - 8}$ (${NOM[Z - 8]}).` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
