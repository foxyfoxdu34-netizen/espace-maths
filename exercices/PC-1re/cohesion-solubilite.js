// Banque d'exercices interactifs : physique-chimie Première, Cohésion, dissolution et solubilité.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";
const du = (x) => (/^(le |la |les |l')/.test(x) ? de(x) : /^[aeiouyéèêh]/i.test(x) ? "de l'" + x : "du " + x);
const de = (x) => (/^le /.test(x) ? x.replace(/^le /, "du ") : /^les /.test(x) ? x.replace(/^les /, "des ") : /^(la |l')/.test(x) ? "de " + x : /^[aeiouyéèêh]/i.test(x) ? "d'" + x : "de " + x);

const competences = {
  cohesion: { libelle: "Cohésion des solides : interactions entre entités", partie: "Cours", titre: "1. Cohésion des solides" },
  dissolution: { libelle: "Dissolution d'un solide ionique dans l'eau", partie: "Cours", titre: "2. Dissolution d'un solide ionique dans l'eau" },
  concentrations: { libelle: "Concentrations des ions en solution", partie: "Fiches méthodes", titre: "Calculer les concentrations des ions" },
  solubilite: { libelle: "Solubilité et miscibilité", partie: "Cours", titre: "3. Solubilité et miscibilité" },
  extraction: { libelle: "Extraction liquide-liquide", partie: "Cours", titre: "4. Extraction liquide-liquide" },
};

// Solides ioniques : cation, nombre, anion, nombre, M (g/mol)
const SOL = [
  { nom: "chlorure de sodium", f: "NaCl", cat: "Na^+", nc: 1, an: "Cl^-", na: 1, M: 58.5 },
  { nom: "chlorure de potassium", f: "KCl", cat: "K^+", nc: 1, an: "Cl^-", na: 1, M: 74.6 },
  { nom: "chlorure de calcium", f: "CaCl_2", cat: "Ca^{2+}", nc: 1, an: "Cl^-", na: 2, M: 111.0 },
  { nom: "chlorure de magnésium", f: "MgCl_2", cat: "Mg^{2+}", nc: 1, an: "Cl^-", na: 2, M: 95.2 },
  { nom: "chlorure de fer(III)", f: "FeCl_3", cat: "Fe^{3+}", nc: 1, an: "Cl^-", na: 3, M: 162.2 },
  { nom: "sulfate de sodium", f: "Na_2SO_4", cat: "Na^+", nc: 2, an: "SO_4^{2-}", na: 1, M: 142.1 },
  { nom: "sulfate de potassium", f: "K_2SO_4", cat: "K^+", nc: 2, an: "SO_4^{2-}", na: 1, M: 174.3 },
  { nom: "sulfate de cuivre(II)", f: "CuSO_4", cat: "Cu^{2+}", nc: 1, an: "SO_4^{2-}", na: 1, M: 159.6 },
  { nom: "sulfate d'aluminium", f: "Al_2(SO_4)_3", cat: "Al^{3+}", nc: 2, an: "SO_4^{2-}", na: 3, M: 342.2 },
  { nom: "nitrate de calcium", f: "Ca(NO_3)_2", cat: "Ca^{2+}", nc: 1, an: "NO_3^-", na: 2, M: 164.1 },
  { nom: "phosphate de sodium", f: "Na_3PO_4", cat: "Na^+", nc: 3, an: "PO_4^{3-}", na: 1, M: 163.9 },
];
const coef = (k) => (k === 1 ? "" : `${k}\\,`);
const eqDiss = (s) => `$\\mathrm{${s.f}(s)} \\rightarrow ${coef(s.nc)}\\mathrm{${s.cat}(aq)} + ${coef(s.na)}\\mathrm{${s.an}(aq)}$`;
const ion = (x) => `$\\mathrm{${x}}$`;
const C = () => choix([0.0100, 0.0200, 0.0500, 0.100, 0.150, 0.200, 0.250]);

const automatismes = [
  () => {
    const s = choix(SOL), c = C(), cat = Math.random() < 0.5, k = cat ? s.nc : s.na, x = cat ? s.cat : s.an;
    return { texte: `On dissout ${du(s.nom)} $\\mathrm{${s.f}}$ : concentration en soluté apporté $c = ${sci(c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$. Concentration effective en ions ${ion(x)} ?`, reponse: res(k * c, U.molL), competence: "concentrations", correction: `${eqDiss(s)} donc $[\\mathrm{${x}}] = ${k === 1 ? "" : k}c = ${sci(k * c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
  () => {
    const s = choix(SOL), c = C(), V = choix([100, 200, 250, 500]);
    return { texte: `Quelle masse ${de(s.nom)} ($M = ${sci(s.M, 4)}\\ \\mathrm{g\\cdot mol^{-1}}$) faut-il dissoudre pour préparer $${V}\\ \\mathrm{mL}$ de solution à $${sci(c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$ ?`, reponse: res(c * V / 1000 * s.M, U.g), competence: "dissolution", correction: `$m = c\\,V\\,M = ${sci(c, 3)} \\times ${sci(V / 1000, 3)} \\times ${sci(s.M, 4)} = ${sci(c * V / 1000 * s.M, 3)}\\ \\mathrm{g}$.` };
  },
  () => {
    const s = choix(SOL.filter((x) => x.nc + x.na > 2)), cat = s.nc > 1 && (s.na === 1 || Math.random() < 0.5);
    return { texte: `Équation de dissolution ${du(s.nom)} $\\mathrm{${s.f}(s)}$ dans l'eau : quel est le coefficient stœchiométrique de l'ion ${ion((cat ? s.cat : s.an) + "(aq)")} ?`, reponse: resEntier(cat ? s.nc : s.na), competence: "dissolution", correction: `${eqDiss(s)} (conservation des éléments et des charges).` };
  },
  () => {
    const [nom, sv] = choix([["le chlorure de sodium", 360], ["l'acide benzoïque", 3.4], ["la caféine", 22], ["le diiode", 0.33]]), V = choix([50, 100, 200, 250, 500]);
    return { texte: `La solubilité dans l'eau ${du(nom)} vaut $s = ${sci(sv, 2)}\\ \\mathrm{g\\cdot L^{-1}}$ (vers 20-25 °C). Masse maximale dissoute dans $${V}\\ \\mathrm{mL}$ d'eau ?`, reponse: res(sv * V / 1000, U.g), competence: "solubilite", correction: `$m_{max} = s \\times V = ${sci(sv, 2)} \\times ${sci(V / 1000, 3)} = ${sci(sv * V / 1000, 3)}\\ \\mathrm{g}$.` };
  },
  () => {
    const [nom, sv, M] = choix([["du chlorure de sodium", 360, 58.5], ["de l'acide benzoïque", 3.4, 122.1], ["de la caféine", 22, 194.2]]);
    return { texte: `Solubilité ${nom} dans l'eau : $${sci(sv, 2)}\\ \\mathrm{g\\cdot L^{-1}}$, $M = ${sci(M, 4)}\\ \\mathrm{g\\cdot mol^{-1}}$. Concentration en quantité de matière de la solution saturée ?`, reponse: res(sv / M, U.molL), competence: "solubilite", correction: `$c = \\dfrac{s}{M} = ${sci(sv / M, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
  () => {
    const [t, b] = choix([
      ["La cohésion du chlorure de sodium solide est assurée par :", ["des interactions électrostatiques entre ions de charges opposées", "des liaisons hydrogène", "des interactions de Van der Waals seulement", "des liaisons covalentes entre molécules"]],
      ["La cohésion du diiode solide (molécules $\\mathrm{I_2}$ apolaires) est assurée par :", ["des interactions de Van der Waals", "des interactions entre ions", "des liaisons hydrogène", "des liaisons covalentes entre molécules"]],
      ["La cohésion de la glace est principalement assurée par :", ["des liaisons hydrogène entre molécules d'eau", "des interactions entre ions", "des liaisons covalentes entre molécules", "aucune interaction"]],
      ["Une liaison hydrogène s'établit entre un atome H lié à un atome très électronégatif et :", ["un atome très électronégatif (N, O, F) porteur d'un doublet non liant", "un atome de carbone", "un autre atome d'hydrogène", "un ion sodium"]],
      ["Parmi ces interactions, la plus intense est en général :", ["l'interaction entre ions", "la liaison hydrogène", "l'interaction de Van der Waals", "elles sont toutes équivalentes"]],
      ["Une liaison hydrogène peut s'établir entre deux molécules :", ["d'eau $\\mathrm{H_2O}$", "de méthane $\\mathrm{CH_4}$", "de diiode $\\mathrm{I_2}$", "de dioxyde de carbone $\\mathrm{CO_2}$"]],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: "cohesion", correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, b] = choix([
      ["Les trois étapes de la dissolution d'un solide ionique dans l'eau sont, dans l'ordre :", ["dissociation, solvatation, dispersion", "solvatation, dispersion, dissociation", "dispersion, dissociation, solvatation", "fusion, solvatation, dispersion"]],
      ["Lors de la solvatation d'un cation par l'eau, les molécules d'eau orientent vers lui :", ["leur atome d'oxygène (porteur de $\\delta^-$)", "leurs atomes d'hydrogène (porteurs de $\\delta^+$)", "aucun atome en particulier", "leurs liaisons O–H"]],
      ["Lors de la solvatation d'un anion par l'eau, les molécules d'eau orientent vers lui :", ["leurs atomes d'hydrogène (porteurs de $\\delta^+$)", "leur atome d'oxygène (porteur de $\\delta^-$)", "aucun atome en particulier", "leurs doublets non liants"]],
      ["L'eau dissocie bien les solides ioniques car :", ["c'est un solvant polaire", "c'est un solvant apolaire", "elle est liquide à 20 °C", "ses molécules sont linéaires"]],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: "dissolution", correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [a, mis] = choix([["l'eau et l'éthanol", true], ["l'eau et le cyclohexane", false], ["l'eau et l'huile", false], ["l'eau et le dichlorométhane", false], ["le cyclohexane et l'huile", true], ["l'eau et l'acétone", true]]);
    return { texte: `Les liquides ${a} sont miscibles.`, reponse: vraiFaux(mis), competence: "solubilite", correction: mis ? "Vrai : ils ont des interactions semblables (tous deux polaires, ou tous deux apolaires) et forment une seule phase." : "Faux : l'un est polaire (eau), l'autre très peu ; on observe deux phases." };
  },
  () => {
    const d = Math.random() < 0.5 ? entier(70, 92) / 100 : entier(120, 160) / 100;
    return { texte: `Dans une ampoule à décanter, on mélange une solution aqueuse ($d \\approx 1{,}0$) et un solvant non miscible à l'eau de densité $${sci(d, 3)}$. La phase organique est :`, reponse: qcmMelange(...(d < 1 ? ["la phase supérieure", "la phase inférieure"] : ["la phase inférieure", "la phase supérieure"])), competence: "extraction", correction: `La phase la plus dense est en bas : $d = ${sci(d, 3)}$ ${d < 1 ? "< 1 : phase organique au-dessus" : "> 1 : phase organique en dessous"}.` };
  },
  () => {
    const [t, v, c, cor] = choix([
      ["Une espèce polaire est en général plus soluble dans un solvant polaire que dans un solvant apolaire.", true, "solubilite", "Vrai : « qui se ressemble s'assemble »."],
      ["Pour une extraction liquide-liquide, le solvant extracteur doit être miscible à l'eau.", false, "extraction", "Faux : il doit être non miscible à l'eau pour former deux phases."],
      ["Pour une extraction, l'espèce à extraire doit être plus soluble dans le solvant extracteur que dans l'eau.", true, "extraction", "Vrai."],
      ["L'éthanol peut servir à extraire une espèce dissoute dans l'eau.", false, "extraction", "Faux : l'éthanol est miscible à l'eau."],
      ["Lors de la dissolution d'un solide ionique, la solution obtenue est électriquement neutre.", true, "dissolution", "Vrai : il y a autant de charges positives que négatives."],
      ["Les interactions de Van der Waals existent aussi entre molécules apolaires.", true, "cohesion", "Vrai : elles existent entre toutes les entités."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: cor };
  },
  () => {
    const s = choix(SOL), m = entier(10, 80) / 10, V = choix([100, 200, 250, 500]), c = m / s.M / (V / 1000);
    return { texte: `On dissout $${sci(m, 2)}\\ \\mathrm{g}$ ${de(s.nom)} ($M = ${sci(s.M, 4)}\\ \\mathrm{g\\cdot mol^{-1}}$) dans de l'eau pour obtenir $${V}\\ \\mathrm{mL}$ de solution. Concentration en ions ${ion(s.an)} ?`, reponse: res(s.na * c, U.molL), competence: "concentrations", correction: `$c = \\dfrac{m}{MV} = ${sci(c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$ ; ${eqDiss(s)} donc $[\\mathrm{${s.an}}] = ${s.na === 1 ? "" : s.na}c = ${sci(s.na * c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const s = choix(SOL), V = choix([100, 200, 250]), m = entier(10, 60) / 10, n = m / s.M, c = n / (V / 1000);
    return {
      titre: "Préparer une solution ionique",
      enonce: `On dissout $${sci(m, 2)}\\ \\mathrm{g}$ ${de(s.nom)} $\\mathrm{${s.f}}$ ($M = ${sci(s.M, 4)}\\ \\mathrm{g\\cdot mol^{-1}}$) dans une fiole jaugée de $${V}\\ \\mathrm{mL}$. Équation de dissolution : ${eqDiss(s)}.`,
      questions: [
        { texte: "Quantité de soluté dissous (en mmol) :", reponse: res(n * 1000, U.mmol), competence: "dissolution", correction: `$n = \\dfrac{m}{M} = ${sci(n * 1000, 3)}\\ \\mathrm{mmol}$.` },
        { texte: "Concentration en soluté apporté :", reponse: res(c, U.molL), competence: "dissolution", correction: `$c = \\dfrac{n}{V} = ${sci(c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: `Concentration en ions ${ion(s.cat)} :`, reponse: res(s.nc * c, U.molL), competence: "concentrations", correction: `$[\\mathrm{${s.cat}}] = ${s.nc === 1 ? "" : s.nc}c = ${sci(s.nc * c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: `Concentration en ions ${ion(s.an)} :`, reponse: res(s.na * c, U.molL), competence: "concentrations", correction: `$[\\mathrm{${s.an}}] = ${s.na === 1 ? "" : s.na}c = ${sci(s.na * c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const s = choix(SOL.filter((x) => x.nc + x.na > 2)), c = C();
    return {
      titre: "Formule d'un solide ionique",
      enonce: `Le ${s.nom} est un solide ionique formé d'ions ${ion(s.cat)} et ${ion(s.an)}. Sa formule statistique traduit l'électroneutralité du solide.`,
      questions: [
        { texte: `Nombre d'ions ${ion(s.cat)} dans la formule statistique :`, reponse: resEntier(s.nc), competence: "cohesion", correction: `Formule $\\mathrm{${s.f}}$ : autant de charges $+$ que de charges $-$.` },
        { texte: `Nombre d'ions ${ion(s.an)} dans la formule statistique :`, reponse: resEntier(s.na), competence: "cohesion", correction: `Formule $\\mathrm{${s.f}}$.` },
        { texte: "La cohésion de ce solide est assurée par :", reponse: qcmMelange("des interactions électrostatiques entre ions", "des liaisons hydrogène", "des interactions de Van der Waals entre molécules"), competence: "cohesion", correction: "Solide ionique : attractions entre ions de charges opposées." },
        { texte: `On le dissout à $c = ${sci(c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$. Concentration en ions ${ion(s.an)} :`, reponse: res(s.na * c, U.molL), competence: "concentrations", correction: `${eqDiss(s)} : $[\\mathrm{${s.an}}] = ${s.na === 1 ? "" : s.na}c = ${sci(s.na * c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [nom, sv, M] = choix([["chlorure de sodium", 360, 58.5], ["acide benzoïque", 3.4, 122.1], ["la caféine", 22, 194.2]]);
    const V = choix([50, 100, 200]), mmax = sv * V / 1000, m = mmax * entier(13, 25) / 10;
    const mr = Number(m.toPrecision(2));
    return {
      titre: "Solution saturée",
      enonce: `La solubilité ${du(nom)} dans l'eau est $s = ${sci(sv, 2)}\\ \\mathrm{g\\cdot L^{-1}}$ (vers 20-25 °C), $M = ${sci(M, 4)}\\ \\mathrm{g\\cdot mol^{-1}}$. On introduit $${sci(mr, 2)}\\ \\mathrm{g}$ ${de(nom.replace(/^la /, ""))} dans $${V}\\ \\mathrm{mL}$ d'eau et on agite longuement.`,
      questions: [
        { texte: "Masse maximale pouvant être dissoute :", reponse: res(mmax, U.g), competence: "solubilite", correction: `$m_{max} = s V = ${sci(mmax, 3)}\\ \\mathrm{g}$.` },
        { texte: "Masse de solide restant non dissous :", reponse: res(mr - mmax, U.g), competence: "solubilite", correction: `$${sci(mr, 2)} - ${sci(mmax, 3)} = ${sci(mr - mmax, 3)}\\ \\mathrm{g}$ : la solution est saturée.` },
        { texte: "Concentration en quantité de matière du soluté dans la solution :", reponse: res(sv / M, U.molL), competence: "solubilite", correction: `Solution saturée : $c = \\dfrac{s}{M} = ${sci(sv / M, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const org = choix([["cyclohexane", 0.78], ["dichlorométhane", 1.33]]), cm = entier(15, 30) / 100, Vaq = choix([50, 100, 150]), Vo = choix([10, 15, 20]);
    const m = cm * Vaq; // mg
    return {
      titre: "Extraction du diiode",
      enonce: `On veut extraire le diiode d'une solution aqueuse ($${Vaq}\\ \\mathrm{mL}$, concentration massique $${sci(cm, 2)}\\ \\mathrm{g\\cdot L^{-1}}$). Données :<br>– ${org[0]} : non miscible à l'eau, densité $${sci(org[1], 3)}$, diiode très soluble ;<br>– éthanol : miscible à l'eau, densité $0{,}79$, diiode très soluble ;<br>– eau : diiode peu soluble ($0{,}33\\ \\mathrm{g\\cdot L^{-1}}$).`,
      questions: [
        { texte: "Solvant extracteur à choisir :", reponse: qcmMelange(`le ${org[0]}`, "l'éthanol", "l'un ou l'autre"), competence: "extraction", correction: `Le solvant doit être non miscible à l'eau et mieux dissoudre le diiode : le ${org[0]}.` },
        { texte: "Dans l'ampoule à décanter, la phase contenant le diiode (colorée) est :", reponse: qcmMelange(...(org[1] < 1 ? ["la phase supérieure", "la phase inférieure"] : ["la phase inférieure", "la phase supérieure"])), competence: "extraction", correction: `Densité ${du(org[0])} : $${sci(org[1], 3)}$ ${org[1] < 1 ? "< 1 : phase organique au-dessus" : "> 1 : phase organique en dessous"}.` },
        { texte: "Masse de diiode dans la solution aqueuse initiale (en mg) :", reponse: res(m, U.mg), competence: "extraction", correction: `$m = c_m V = ${sci(cm, 2)} \\times ${Vaq} = ${sci(m, 3)}\\ \\mathrm{mg}$.` },
        { texte: `On admet que tout le diiode passe dans $${Vo}\\ \\mathrm{mL}$ de solvant. Concentration massique dans la phase organique :`, reponse: res(m / Vo, U.gL), competence: "extraction", correction: `$c'_m = \\dfrac{m}{V_o} = \\dfrac{${sci(m, 3)}\\ \\mathrm{mg}}{${Vo}\\ \\mathrm{mL}} = ${sci(m / Vo, 3)}\\ \\mathrm{g\\cdot L^{-1}}$ : le diiode est concentré.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const c1 = choix([0.100, 0.150, 0.200]), c2 = choix([0.0500, 0.100, 0.200]), V1 = entier(5, 20) * 10, V2 = entier(5, 20) * 10, V = V1 + V2;
    const na = (c1 * V1) / V, ca = (c2 * V2) / V, cl = (c1 * V1 + 2 * c2 * V2) / V;
    return {
      titre: "Mélange de deux solutions ioniques",
      enonce: `On mélange $V_1 = ${V1}\\ \\mathrm{mL}$ de solution de chlorure de sodium à $c_1 = ${sci(c1, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$ et $V_2 = ${V2}\\ \\mathrm{mL}$ de solution de chlorure de calcium $\\mathrm{CaCl_2}$ à $c_2 = ${sci(c2, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$. Aucune réaction n'a lieu.`,
      questions: [
        { texte: "Concentration en ions $\\mathrm{Na^+}$ dans le mélange :", reponse: res(na, U.molL), competence: "concentrations", correction: `$[\\mathrm{Na^+}] = \\dfrac{c_1V_1}{V_1 + V_2} = ${sci(na, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "Concentration en ions $\\mathrm{Ca^{2+}}$ :", reponse: res(ca, U.molL), competence: "concentrations", correction: `$[\\mathrm{Ca^{2+}}] = \\dfrac{c_2V_2}{V_1 + V_2} = ${sci(ca, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "Concentration en ions $\\mathrm{Cl^-}$ :", reponse: res(cl, U.molL), competence: "concentrations", correction: `$\\mathrm{CaCl_2(s)} \\rightarrow \\mathrm{Ca^{2+}(aq)} + 2\\,\\mathrm{Cl^-(aq)}$ : $[\\mathrm{Cl^-}] = \\dfrac{c_1V_1 + 2c_2V_2}{V_1 + V_2} = ${sci(cl, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "L'électroneutralité s'écrit :", reponse: qcmMelange("$[\\mathrm{Na^+}] + 2[\\mathrm{Ca^{2+}}] = [\\mathrm{Cl^-}]$", "$[\\mathrm{Na^+}] + [\\mathrm{Ca^{2+}}] = [\\mathrm{Cl^-}]$", "$[\\mathrm{Na^+}] + [\\mathrm{Ca^{2+}}] = 2[\\mathrm{Cl^-}]$"), competence: "dissolution", correction: `Chaque $\\mathrm{Ca^{2+}}$ porte deux charges : $${sci(na, 3)} + 2 \\times ${sci(ca, 3)} = ${sci(cl, 3)}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
