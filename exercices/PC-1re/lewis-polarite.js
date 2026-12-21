// Banque d'exercices interactifs : physique-chimie Première, Schéma de Lewis, géométrie et polarité.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { resAbs, resEntier, touchesPhysique } from "../physique.js";

const competences = {
  lewis: { libelle: "Établir le schéma de Lewis d'une molécule ou d'un ion", partie: "Cours", titre: "2. Schéma de Lewis d'une molécule ou d'un ion" },
  geometrie: { libelle: "Prévoir la géométrie d'une entité", partie: "Cours", titre: "3. Géométrie des entités" },
  electroneg: { libelle: "Électronégativité et polarisation d'une liaison", partie: "Cours", titre: "4. Électronégativité et polarisation d'une liaison" },
  polarite: { libelle: "Polarité d'une entité moléculaire", partie: "Cours", titre: "5. Polarité d'une molécule" },
  methode: { libelle: "Établir un schéma de Lewis pas à pas", partie: "Fiches méthodes", titre: "Établir un schéma de Lewis" },
};

// Électronégativités de Pauling
const CHI = { H: 2.20, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Cl: 3.16, Br: 2.96, I: 2.66, S: 2.58 };
const v = (x) => String(x.toFixed(2)).replace(".", "{,}");
const SEUIL = "on considère une liaison polarisée si $\\Delta\\chi \\geq 0{,}4$";

// Atomes (Z ≤ 18) : configuration et électrons de valence
const ATOMES = [["H", 1], ["C", 6], ["N", 7], ["O", 8], ["F", 9], ["Na", 11], ["Mg", 12], ["Al", 13], ["Si", 14], ["P", 15], ["S", 16], ["Cl", 17]];
function config(Z) {
  const sc = [["1s", 2], ["2s", 2], ["2p", 6], ["3s", 2], ["3p", 6]];
  let r = Z; const t = [];
  for (const [n, c] of sc) { if (r <= 0) break; const k = Math.min(c, r); t.push(`${n}^{${k}}`); r -= k; }
  return t.join("\\,");
}
const valence = (Z) => (Z <= 2 ? Z : Z <= 10 ? Z - 2 : Z - 10);

// Molécules : e = électrons de valence au total, L = doublets liants, NL = doublets non liants (total),
// NLc = doublets non liants de l'atome central, geo, polaire
const GEO = ["linéaire", "coudée", "pyramidale (à base triangulaire)", "tétraédrique", "triangulaire plane"];
const MOL = [
  { f: "\\mathrm{H_2O}", nom: "l'eau", e: 8, L: 2, NL: 2, NLc: 2, c: "O", geo: "coudée", pol: true, liaison: ["O", "H"], expl: "deux liaisons O–H polarisées non alignées : les effets ne se compensent pas" },
  { f: "\\mathrm{NH_3}", nom: "l'ammoniac", e: 8, L: 3, NL: 1, NLc: 1, c: "N", geo: "pyramidale (à base triangulaire)", pol: true, liaison: ["N", "H"], expl: "trois liaisons N–H polarisées dans une pyramide : les effets ne se compensent pas" },
  { f: "\\mathrm{CH_4}", nom: "le méthane", e: 8, L: 4, NL: 0, NLc: 0, c: "C", geo: "tétraédrique", pol: false, liaison: ["C", "H"], expl: "liaisons C–H non polarisées ($\\Delta\\chi = 0{,}35$) et géométrie symétrique" },
  { f: "\\mathrm{CO_2}", nom: "le dioxyde de carbone", e: 16, L: 4, NL: 4, NLc: 0, c: "C", geo: "linéaire", pol: false, liaison: ["C", "O"], expl: "deux liaisons C=O polarisées opposées : les effets se compensent" },
  { f: "\\mathrm{CCl_4}", nom: "le tétrachlorométhane", e: 32, L: 4, NL: 12, NLc: 0, c: "C", geo: "tétraédrique", pol: false, liaison: ["C", "Cl"], expl: "quatre liaisons C–Cl polarisées identiques disposées en tétraèdre : les effets se compensent" },
  { f: "\\mathrm{CHCl_3}", nom: "le chloroforme", e: 26, L: 4, NL: 9, NLc: 0, c: "C", geo: "tétraédrique", pol: true, liaison: ["C", "Cl"], expl: "tétraèdre non symétrique (trois C–Cl polarisées, une C–H non polarisée) : pas de compensation" },
  { f: "\\mathrm{CH_3Cl}", nom: "le chlorométhane", e: 14, L: 4, NL: 3, NLc: 0, c: "C", geo: "tétraédrique", pol: true, liaison: ["C", "Cl"], expl: "une seule liaison polarisée C–Cl : pas de compensation" },
  { f: "\\mathrm{HCN}", nom: "le cyanure d'hydrogène", e: 10, L: 4, NL: 1, NLc: 0, c: "C", geo: "linéaire", pol: true, liaison: ["C", "N"], expl: "la liaison C≡N polarisée n'est compensée par rien (C–H non polarisée)" },
  { f: "\\mathrm{CH_2O}", nom: "le méthanal", e: 12, L: 4, NL: 2, NLc: 0, c: "C", geo: "triangulaire plane", pol: true, liaison: ["C", "O"], expl: "une liaison C=O polarisée non compensée" },
];
const DIAT = [
  { f: "\\mathrm{H_2}", e: 2, L: 1, NL: 0 }, { f: "\\mathrm{O_2}", e: 12, L: 2, NL: 4 }, { f: "\\mathrm{N_2}", e: 10, L: 3, NL: 2 },
  { f: "\\mathrm{Cl_2}", e: 14, L: 1, NL: 6 }, { f: "\\mathrm{HCl}", e: 8, L: 1, NL: 3 },
];
const IONS = [
  { f: "\\mathrm{H_3O^+}", nom: "l'ion oxonium", calc: "3 \\times 1 + 6 - 1", e: 8, L: 3, NL: 1, geo: "pyramidale (à base triangulaire)", c: "O" },
  { f: "\\mathrm{NH_4^+}", nom: "l'ion ammonium", calc: "4 \\times 1 + 5 - 1", e: 8, L: 4, NL: 0, geo: "tétraédrique", c: "N" },
  { f: "\\mathrm{HO^-}", nom: "l'ion hydroxyde", calc: "1 + 6 + 1", e: 8, L: 1, NL: 3, geo: "linéaire", c: "O" },
];
const LIAISONS = [["O", "H"], ["N", "H"], ["C", "O"], ["C", "Cl"], ["H", "Cl"], ["H", "F"], ["C", "N"], ["C", "H"], ["H", "Br"], ["H", "I"], ["C", "F"], ["C", "Br"], ["C", "I"], ["S", "O"]];
const dchi = ([a, b]) => Math.abs(CHI[a] - CHI[b]);
const plusEN = ([a, b]) => (CHI[a] > CHI[b] ? a : b);
const ouiNon = (b) => (b ? ["polaire", "apolaire"] : ["apolaire", "polaire"]);

const automatismes = [
  () => {
    const [s, Z] = choix(ATOMES);
    return { texte: `Combien d'électrons de valence possède l'atome de $\\mathrm{${s}}$ ($Z = ${Z}$) ?`, reponse: resEntier(valence(Z)), competence: "lewis", correction: `Configuration $${config(Z)}$ : $${valence(Z)}$ électron(s) sur la couche externe.` };
  },
  () => {
    const [s, n] = choix([["H", 1], ["C", 4], ["N", 3], ["O", 2], ["Cl", 1], ["F", 1], ["S", 2]]);
    return { texte: `Combien de liaisons covalentes l'atome $\\mathrm{${s}}$ établit-il en général dans une molécule ?`, reponse: resEntier(n), competence: "lewis", correction: `Il lui manque $${n}$ électron(s) pour obtenir ${s === "H" ? "un duet" : "un octet"} : il forme $${n}$ liaison(s).` };
  },
  () => {
    const m = choix([...MOL, ...DIAT]);
    return { texte: `Combien de doublets (liants et non liants) le schéma de Lewis de $${m.f}$ comporte-t-il au total ?`, reponse: resEntier(m.e / 2), competence: "methode", correction: `$${m.e}$ électrons de valence au total, soit $${m.e} / 2 = ${m.e / 2}$ doublets (${m.L} liants, ${m.NL} non liants).` };
  },
  () => {
    const m = choix([...MOL, ...DIAT]);
    return { texte: `Combien de doublets non liants le schéma de Lewis de $${m.f}$ comporte-t-il ?`, reponse: resEntier(m.NL), competence: "lewis", correction: `$${m.e / 2}$ doublets au total dont $${m.L}$ liants : $${m.NL}$ non liant(s).` };
  },
  () => {
    const m = choix(MOL.filter((x) => x.f !== "\\mathrm{HCN}"));
    return { texte: `Géométrie de la molécule $${m.f}$ :`, reponse: qcmMelange(m.geo, ...GEO.filter((g) => g !== m.geo).slice(0, 3)), competence: "geometrie", correction: `L'atome central $\\mathrm{${m.c}}$ est entouré de ${m.L - (m.f === "\\mathrm{CO_2}" ? 2 : m.f === "\\mathrm{CH_2O}" ? 1 : 0)} groupe(s) d'électrons liants et de ${m.NLc} doublet(s) non liant(s), qui se repoussent au maximum : géométrie ${m.geo}.` };
  },
  () => {
    const l = choix(LIAISONS), d = dchi(l);
    return { texte: `Électronégativités : $\\chi(\\mathrm{${l[0]}}) = ${v(CHI[l[0]])}$, $\\chi(\\mathrm{${l[1]}}) = ${v(CHI[l[1]])}$. Calculer $\\Delta\\chi$ pour la liaison $\\mathrm{${l[0]}{-}${l[1]}}$.`, reponse: resAbs(d, "", 0.02, 2), competence: "electroneg", correction: `$\\Delta\\chi = |${v(CHI[l[0]])} - ${v(CHI[l[1]])}| = ${v(d)}$.` };
  },
  () => {
    const l = choix(LIAISONS.filter((x) => dchi(x) >= 0.4)), a = plusEN(l), b = l[0] === a ? l[1] : l[0];
    return { texte: `Dans la liaison $\\mathrm{${l[0]}{-}${l[1]}}$ ($\\chi(\\mathrm{${l[0]}}) = ${v(CHI[l[0]])}$, $\\chi(\\mathrm{${l[1]}}) = ${v(CHI[l[1]])}$), la charge partielle $\\delta^-$ est portée par :`, reponse: qcmMelange(`l'atome $\\mathrm{${a}}$`, `l'atome $\\mathrm{${b}}$`, "aucun des deux atomes"), competence: "electroneg", correction: `$\\mathrm{${a}}$ est le plus électronégatif : il attire le doublet liant et porte $\\delta^-$.` };
  },
  () => {
    const l = choix(LIAISONS), d = dchi(l), p = d >= 0.4;
    return { texte: `$\\chi(\\mathrm{${l[0]}}) = ${v(CHI[l[0]])}$, $\\chi(\\mathrm{${l[1]}}) = ${v(CHI[l[1]])}$ ; ${SEUIL}. La liaison $\\mathrm{${l[0]}{-}${l[1]}}$ est polarisée.`, reponse: vraiFaux(p), competence: "electroneg", correction: `$\\Delta\\chi = ${v(d)} ${p ? "\\geq" : "<"} 0{,}4$ : ${p ? "liaison polarisée" : "liaison considérée comme non polarisée"}.` };
  },
  () => {
    const m = choix(MOL);
    return { texte: `La molécule $${m.f}$ (${m.geo}) est :`, reponse: qcmMelange(...ouiNon(m.pol)), competence: "polarite", correction: `${m.pol ? "Polaire" : "Apolaire"} : ${m.expl}.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Dans le tableau périodique, l'électronégativité augmente :", ["de gauche à droite dans une période et de bas en haut dans une colonne", "de droite à gauche dans une période", "de haut en bas dans une colonne", "avec le numéro atomique, quelle que soit la position"], "electroneg"],
      ["L'élément le plus électronégatif est :", ["le fluor", "le carbone", "le sodium", "l'hydrogène"], "electroneg"],
      ["Une lacune électronique se représente par :", ["un rectangle vide", "un tiret", "deux points", "un signe +"], "lewis"],
      ["Dans $\\mathrm{BF_3}$, le bore n'est entouré que de 3 doublets liants. On dit qu'il possède :", ["une lacune électronique", "un doublet non liant", "une charge négative", "un octet complet"], "lewis"],
      ["L'ion $\\mathrm{H^+}$ possède :", ["une lacune électronique (aucun électron)", "un doublet non liant", "deux doublets liants", "un électron célibataire"], "lewis"],
      ["Les doublets d'électrons autour d'un atome central se disposent :", ["le plus loin possible les uns des autres (répulsion)", "le plus près possible", "toujours dans un même plan", "au hasard"], "geometrie"],
      ["Une molécule possédant des liaisons polarisées est apolaire si :", ["les barycentres des charges partielles positives et négatives sont confondus", "elle contient un atome de carbone", "elle est coudée", "elle contient des doublets non liants"], "polarite"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const i = choix(IONS);
    return { texte: `Combien d'électrons de valence faut-il répartir dans le schéma de Lewis de $${i.f}$ ?`, reponse: resEntier(i.e), competence: "methode", correction: `$${i.calc} = ${i.e}$ électrons (on retire un électron par charge $+$, on en ajoute un par charge $-$), soit $${i.e / 2}$ doublets.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const m = choix(MOL.filter((x) => ["\\mathrm{H_2O}", "\\mathrm{NH_3}", "\\mathrm{CH_4}"].includes(x.f)));
    const Z = { O: 8, N: 7, C: 6 }[m.c];
    return {
      titre: "Schéma de Lewis d'une molécule simple",
      enonce: `On étudie la molécule $${m.f}$ (${m.nom}). Données : $Z(\\mathrm{H}) = 1$, $Z(\\mathrm{${m.c}}) = ${Z}$.`,
      questions: [
        { texte: `Nombre d'électrons de valence de l'atome $\\mathrm{${m.c}}$ :`, reponse: resEntier(valence(Z)), competence: "lewis", correction: `$${config(Z)}$ : $${valence(Z)}$ électrons de valence.` },
        { texte: "Nombre total de doublets à répartir dans la molécule :", reponse: resEntier(m.e / 2), competence: "methode", correction: `$${valence(Z)} + ${m.L} \\times 1 = ${m.e}$ électrons, soit $${m.e / 2}$ doublets.` },
        { texte: `Nombre de doublets non liants portés par $\\mathrm{${m.c}}$ :`, reponse: resEntier(m.NLc), competence: "lewis", correction: `$${m.L}$ doublets liants ($${m.L}$ liaisons ${m.c}–H) ; il reste $${m.e / 2} - ${m.L} = ${m.NLc}$ doublet(s) non liant(s) sur $\\mathrm{${m.c}}$, qui respecte ainsi l'octet.` },
        { texte: "Géométrie de la molécule :", reponse: qcmMelange(m.geo, ...GEO.filter((g) => g !== m.geo).slice(0, 3)), competence: "geometrie", correction: `4 doublets autour de $\\mathrm{${m.c}}$ (disposition tétraédrique) dont ${m.NLc} non liant(s) : géométrie ${m.geo}.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const X = choix(["F", "Cl", "Br", "I"]), d = CHI[X] - CHI.H, p = d >= 0.4;
    return {
      titre: "Les halogénures d'hydrogène",
      enonce: `On étudie la molécule $\\mathrm{H${X}}$. Électronégativités de Pauling : $\\chi(\\mathrm{H}) = 2{,}20$, $\\chi(\\mathrm{${X}}) = ${v(CHI[X])}$ ; ${SEUIL}. L'atome $\\mathrm{${X}}$ possède 7 électrons de valence.`,
      questions: [
        { texte: `Nombre de doublets non liants portés par $\\mathrm{${X}}$ :`, reponse: resEntier(3), competence: "lewis", correction: `$1 + 7 = 8$ électrons, 4 doublets dont 1 liant : 3 doublets non liants sur $\\mathrm{${X}}$.` },
        { texte: "$\\Delta\\chi$ de la liaison :", reponse: resAbs(d, "", 0.02, 2), competence: "electroneg", correction: `$\\Delta\\chi = ${v(CHI[X])} - 2{,}20 = ${v(d)}$.` },
        { texte: "L'atome qui porte la charge partielle $\\delta^-$ :", reponse: qcmMelange(`$\\mathrm{${X}}$`, "$\\mathrm{H}$", "aucun"), competence: "electroneg", correction: `$\\mathrm{${X}}$ est plus électronégatif que $\\mathrm{H}$.` },
        { texte: "La molécule est :", reponse: qcmMelange(...ouiNon(p)), competence: "polarite", correction: `Molécule diatomique : une seule liaison, ${p ? "polarisée" : "non polarisée"} ($\\Delta\\chi = ${v(d)}$) : la molécule est ${p ? "polaire" : "apolaire"}.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m = choix(MOL.filter((x) => ["\\mathrm{H_2O}", "\\mathrm{NH_3}", "\\mathrm{CO_2}", "\\mathrm{CCl_4}", "\\mathrm{CHCl_3}", "\\mathrm{CH_3Cl}", "\\mathrm{CH_4}"].includes(x.f)));
    const l = m.liaison, d = dchi(l), p = d >= 0.4;
    return {
      titre: "Polarité d'une molécule",
      enonce: `On étudie la molécule $${m.f}$ (${m.nom}), de géométrie ${m.geo}. Électronégativités : $\\chi(\\mathrm{${l[0]}}) = ${v(CHI[l[0]])}$, $\\chi(\\mathrm{${l[1]}}) = ${v(CHI[l[1]])}$ ; ${SEUIL}.`,
      questions: [
        { texte: `Nombre total de doublets du schéma de Lewis :`, reponse: resEntier(m.e / 2), competence: "methode", correction: `$${m.e}$ électrons de valence, soit $${m.e / 2}$ doublets.` },
        { texte: `$\\Delta\\chi$ de la liaison $\\mathrm{${l[0]}{-}${l[1]}}$ :`, reponse: resAbs(d, "", 0.02, 2), competence: "electroneg", correction: `$\\Delta\\chi = ${v(d)}$.` },
        { texte: `La liaison $\\mathrm{${l[0]}{-}${l[1]}}$ est polarisée.`, reponse: vraiFaux(p), competence: "electroneg", correction: `$${v(d)} ${p ? "\\geq" : "<"} 0{,}4$.` },
        { texte: "La molécule est :", reponse: qcmMelange(...ouiNon(m.pol)), competence: "polarite", correction: `${m.pol ? "Polaire" : "Apolaire"} : ${m.expl}.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const i = choix(IONS);
    return {
      titre: "Schéma de Lewis d'un ion polyatomique",
      enonce: `On veut établir le schéma de Lewis de ${i.nom} $${i.f}$. Électrons de valence : $\\mathrm{H}$ : 1, $\\mathrm{N}$ : 5, $\\mathrm{O}$ : 6.`,
      questions: [
        { texte: "Nombre d'électrons de valence à répartir :", reponse: resEntier(i.e), competence: "methode", correction: `$${i.calc} = ${i.e}$.` },
        { texte: "Nombre de doublets liants :", reponse: resEntier(i.L), competence: "lewis", correction: `Chaque $\\mathrm{H}$ forme une liaison avec $\\mathrm{${i.c}}$ : $${i.L}$ doublet(s) liant(s).` },
        { texte: "Nombre de doublets non liants :", reponse: resEntier(i.NL), competence: "lewis", correction: `$${i.e / 2} - ${i.L} = ${i.NL}$ doublet(s) non liant(s), tous sur $\\mathrm{${i.c}}$ (octet respecté).` },
        { texte: "Géométrie de l'ion :", reponse: qcmMelange(i.geo, ...GEO.filter((g) => g !== i.geo).slice(0, 3)), competence: "geometrie", correction: i.L === 1 ? "Deux atomes seulement : l'ion est forcément linéaire." : `${i.L} doublets liants et ${i.NL} non liant(s) autour de $\\mathrm{${i.c}}$ : géométrie ${i.geo}.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const m = choix([
      { f: "\\mathrm{CH_2O}", nom: "méthanal", e: 12, L: 4, NL: 2, geo: "triangulaire plane", pol: true, ex: "une liaison double C=O, deux liaisons C–H ; 2 doublets non liants sur O" },
      { f: "\\mathrm{HCN}", nom: "cyanure d'hydrogène", e: 10, L: 4, NL: 1, geo: "linéaire", pol: true, ex: "une liaison C–H, une liaison triple C≡N ; 1 doublet non liant sur N" },
      { f: "\\mathrm{COCl_2}", nom: "phosgène", e: 24, L: 4, NL: 8, geo: "triangulaire plane", pol: true, ex: "une liaison double C=O, deux liaisons C–Cl ; 2 doublets non liants sur O, 3 sur chaque Cl" },
      { f: "\\mathrm{CO_2}", nom: "dioxyde de carbone", e: 16, L: 4, NL: 4, geo: "linéaire", pol: false, ex: "deux liaisons doubles C=O ; 2 doublets non liants sur chaque O" },
    ]);
    return {
      titre: "Molécule avec liaisons multiples",
      enonce: `On étudie la molécule de ${m.nom} $${m.f}$, dont le carbone est l'atome central. Électrons de valence : H : 1, C : 4, N : 5, O : 6, Cl : 7. Électronégativités : $\\chi(\\mathrm{H}) = 2{,}20$, $\\chi(\\mathrm{C}) = 2{,}55$, $\\chi(\\mathrm{N}) = 3{,}04$, $\\chi(\\mathrm{O}) = 3{,}44$, $\\chi(\\mathrm{Cl}) = 3{,}16$.`,
      questions: [
        { texte: "Nombre total de doublets :", reponse: resEntier(m.e / 2), competence: "methode", correction: `$${m.e}$ électrons de valence : $${m.e / 2}$ doublets.` },
        { texte: "Nombre de doublets liants (en respectant l'octet de C, N, O, Cl et le duet de H) :", reponse: resEntier(m.L), competence: "lewis", correction: `Le carbone forme 4 liaisons : ${m.ex}. Soit $${m.L}$ doublets liants et $${m.e / 2} - ${m.L} = ${m.NL}$ non liants.` },
        { texte: "Géométrie autour du carbone :", reponse: qcmMelange(m.geo, ...GEO.filter((g) => g !== m.geo).slice(0, 3)), competence: "geometrie", correction: `Le carbone n'a pas de doublet non liant et est entouré de ${m.geo === "linéaire" ? "2" : "3"} groupes d'électrons (une liaison multiple compte comme un seul groupe) : géométrie ${m.geo}.` },
        { texte: "La molécule est :", reponse: qcmMelange(...ouiNon(m.pol)), competence: "polarite", correction: m.pol ? "Polaire : les liaisons polarisées ne se compensent pas." : "Apolaire : les deux liaisons C=O, opposées, se compensent." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
