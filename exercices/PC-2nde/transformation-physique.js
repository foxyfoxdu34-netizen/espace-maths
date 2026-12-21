// Banque d'exercices interactifs : physique-chimie Seconde, Transformation physique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  etats: { libelle: "Noms des changements d'état", partie: "Cours", titre: "1. Les changements d'état" },
  equation: { libelle: "Équation d'un changement d'état", partie: "Fiches méthodes", titre: "Écrire l'équation d'un changement d'état" },
  micro: { libelle: "Modèle microscopique d'un changement d'état", partie: "Cours", titre: "3. Modèle microscopique" },
  thermique: { libelle: "Transformation endothermique ou exothermique", partie: "Fiches méthodes", titre: "Déterminer le sens du transfert thermique" },
  energie: { libelle: "Énergie de changement d'état Q = m L", partie: "Fiches méthodes", titre: "Calculer une énergie de changement d'état" },
  dissolution: { libelle: "Distinguer fusion et dissolution", partie: "Cours", titre: "4. Fusion ou dissolution ?" },
};

// [nom, départ, arrivée, endo ?]
const CHANGEMENTS = [
  ["fusion", "s", "l", true], ["solidification", "l", "s", false], ["vaporisation", "l", "g", true],
  ["liquéfaction", "g", "l", false], ["sublimation", "s", "g", true], ["condensation", "g", "s", false],
];
const ETAT = { s: "solide", l: "liquide", g: "gazeux" };
// [espèce, formule, Lfus (kJ/kg), Lvap (kJ/kg)]
const ESPECES = [["l'eau", "H_2O", 334, 2260], ["l'éthanol", "C_2H_6O", 109, 855], ["le cyclohexane", "C_6H_{12}", 31.3, 358]];
const kJkg = "\\mathrm{kJ\\cdot kg^{-1}}";
const eq = (f, a, b) => `$\\mathrm{${f}(${a}) \\rightarrow ${f}(${b})}$`;

const automatismes = [
  () => {
    const [n, a, b] = choix(CHANGEMENTS);
    return { texte: `Passage de l'état ${ETAT[a]} à l'état ${ETAT[b]} :`, reponse: qcmMelange(n, ...CHANGEMENTS.filter((c) => c[0] !== n).map((c) => c[0]).slice(0, 3)), competence: "etats", correction: `C'est une ${n}.` };
  },
  () => {
    const [n, a, b] = choix(CHANGEMENTS), [, f] = choix(ESPECES);
    return { texte: `Équation de la ${n} de l'espèce $\\mathrm{${f}}$ :`, reponse: qcmMelange(eq(f, a, b), eq(f, b, a), eq(f, a, ["s", "l", "g"].find((x) => x !== a && x !== b))), competence: "equation", correction: `${n[0].toUpperCase() + n.slice(1)} : de l'état ${ETAT[a]} à l'état ${ETAT[b]}, ${eq(f, a, b)}.` };
  },
  () => {
    const [n, , , endo] = choix(CHANGEMENTS);
    return { texte: `La ${n} est une transformation :`, reponse: endo ? qcmMelange("endothermique", "exothermique") : qcmMelange("exothermique", "endothermique"), competence: "thermique", correction: endo ? `La ${n} nécessite un apport d'énergie : endothermique.` : `La ${n} libère de l'énergie : exothermique.` };
  },
  () => {
    const [nom, f, Lf] = choix(ESPECES), m = entier(10, 500);
    return { texte: `Énergie nécessaire pour faire fondre $${m}\\ \\mathrm{g}$ ${nom.startsWith("l'") ? "d'" + nom.slice(2) : "de " + nom.slice(3)} solide à sa température de fusion ? ($L_{\\text{fus}} = ${sci(Lf, 3)}\\ \\mathrm{kJ\\cdot kg^{-1}}$)`, reponse: res(m / 1000 * Lf, U.kJ), competence: "energie", correction: `$Q = m L_{\\text{fus}} = ${sci(m / 1000, 3)} \\times ${sci(Lf, 3)} = ${sci(m / 1000 * Lf, 3)}\\ \\mathrm{kJ}$ (masse en kg).` };
  },
  () => {
    const m = entier(1, 50) / 10;
    return { texte: `Énergie nécessaire pour vaporiser $${sci(m, 2)}\\ \\mathrm{kg}$ d'eau à $100\\ ^{\\circ}\\mathrm{C}$ ? ($L_{\\text{vap}} = 2\\,260\\ \\mathrm{kJ\\cdot kg^{-1}}$)`, reponse: res(m * 2260, U.kJ), competence: "energie", correction: `$Q = m L_{\\text{vap}} = ${sci(m, 2)} \\times 2\\,260 = ${sci(m * 2260, 3)}\\ \\mathrm{kJ}$.` };
  },
  () => {
    const Q = entier(10, 400);
    return { texte: `On fournit $${Q}\\ \\mathrm{kJ}$ à de la glace à $0\\ ^{\\circ}\\mathrm{C}$. Masse de glace fondue, en grammes ? ($L_{\\text{fus}} = 334\\ \\mathrm{kJ\\cdot kg^{-1}}$)`, reponse: res(Q / 334 * 1000, U.g), competence: "energie", correction: `$m = \\dfrac{Q}{L_{\\text{fus}}} = \\dfrac{${Q}}{334} = ${sci(Q / 334, 3)}\\ \\mathrm{kg} = ${sci(Q / 334 * 1000, 3)}\\ \\mathrm{g}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Lors de la fusion, à l'échelle microscopique :", ["les entités deviennent plus désordonnées mais restent proches", "les entités se brisent en atomes", "les entités disparaissent"], "micro"],
      ["Lors d'un changement d'état, les entités chimiques :", ["restent les mêmes", "sont transformées en d'autres entités", "changent de noyau"], "micro"],
      ["Le sucre qui « disparaît » dans l'eau subit :", ["une dissolution", "une fusion", "une vaporisation"], "dissolution"],
      ["Le beurre qui devient liquide dans une poêle subit :", ["une fusion", "une dissolution", "une solidification"], "dissolution"],
      ["La formation de buée sur une vitre froide est :", ["une liquéfaction", "une vaporisation", "une fusion"], "etats"],
      ["Le givre qui se forme directement à partir de la vapeur d'eau est :", ["une condensation", "une solidification", "une sublimation"], "etats"],
      ["La transpiration rafraîchit le corps car l'évaporation de la sueur est :", ["endothermique", "exothermique", "sans échange d'énergie"], "thermique"],
      ["Pendant le changement d'état d'un corps pur, la température :", ["reste constante", "augmente", "diminue"], "micro"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Une transformation exothermique cède de l'énergie au milieu extérieur.", true, "thermique", "Vrai : « exo » = vers l'extérieur."],
      ["La solidification de l'eau est endothermique.", false, "thermique", "Faux : elle libère de l'énergie (exothermique)."],
      ["La masse se conserve lors d'un changement d'état.", true, "micro", "Vrai : les entités sont conservées."],
      ["La fusion et la dissolution désignent le même phénomène.", false, "dissolution", "Faux : la fusion concerne une seule espèce qui passe à l'état liquide ; la dissolution est la dispersion d'un soluté dans un solvant."],
      ["L'énergie de changement d'état est proportionnelle à la masse qui change d'état.", true, "energie", "Vrai : $Q = m L$."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
  () => {
    const Q = entier(50, 900), m = entier(20, 300);
    return { texte: `Il faut $${Q}\\ \\mathrm{kJ}$ pour vaporiser $${m}\\ \\mathrm{g}$ d'un liquide à sa température d'ébullition. Énergie massique de vaporisation ?`, reponse: res(Q / (m / 1000), kJkg), competence: "energie", correction: `$L = \\dfrac{Q}{m} = \\dfrac{${Q}}{${sci(m / 1000, 3)}} = ${sci(Q / (m / 1000), 3)}\\ \\mathrm{kJ\\cdot kg^{-1}}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const m = entier(10, 80) * 10;
    return {
      titre: "Faire fondre des glaçons",
      enonce: `On sort $${m}\\ \\mathrm{g}$ de glaçons à $0\\ ^{\\circ}\\mathrm{C}$ du congélateur ; ils fondent entièrement. $L_{\\text{fus}}(\\text{eau}) = 334\\ \\mathrm{kJ\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Équation de la transformation :", reponse: qcmMelange(eq("H_2O", "s", "l"), eq("H_2O", "l", "s"), eq("H_2O", "s", "g")), competence: "equation", correction: `${eq("H_2O", "s", "l")}.` },
        { texte: "Cette transformation est :", reponse: qcmMelange("endothermique", "exothermique"), competence: "thermique", correction: "La glace reçoit de l'énergie de l'air : endothermique." },
        { texte: "Énergie reçue par la glace :", reponse: res(m / 1000 * 334, U.kJ), competence: "energie", correction: `$Q = m L_{\\text{fus}} = ${sci(m / 1000, 3)} \\times 334 = ${sci(m / 1000 * 334, 3)}\\ \\mathrm{kJ}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const P = choix([1000, 1500, 2000]), m = entier(2, 10) * 100, t = (m / 1000 * 2260 * 1000) / P;
    return {
      titre: "Casserole qui s'évapore",
      enonce: `Une plaque de cuisson transmet $${P}\\ \\mathrm{J}$ par seconde à une casserole d'eau bouillante. On cherche le temps nécessaire pour vaporiser $${m}\\ \\mathrm{g}$ d'eau. $L_{\\text{vap}} = 2\\,260\\ \\mathrm{kJ\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Énergie nécessaire, en kJ :", reponse: res(m / 1000 * 2260, U.kJ), competence: "energie", correction: `$Q = ${sci(m / 1000, 2)} \\times 2\\,260 = ${sci(m / 1000 * 2260, 3)}\\ \\mathrm{kJ}$.` },
        { texte: "Durée nécessaire, en secondes :", reponse: res(t, U.s), competence: "energie", correction: `$\\Delta t = \\dfrac{Q}{${P}} = \\dfrac{${sci(m / 1000 * 2260 * 1000, 3)}}{${P}} = ${sci(t, 3)}\\ \\mathrm{s}$.` },
        { texte: "Nom de ce changement d'état :", reponse: qcmMelange("vaporisation", "liquéfaction", "sublimation"), competence: "etats", correction: "Liquide → gaz : vaporisation (ici ébullition)." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [nom, f, Lf, Lv] = choix(ESPECES.slice(1)), m = entier(50, 500), Q = m / 1000 * Lv;
    return {
      titre: "Identifier un liquide par son énergie de vaporisation",
      enonce: `Pour vaporiser $${m}\\ \\mathrm{g}$ d'un liquide à sa température d'ébullition, il faut $${sci(Q, 3)}\\ \\mathrm{kJ}$. Données : $L_{\\text{vap}}$ (eau) $= 2\\,260$, (éthanol) $= 855$, (cyclohexane) $= 358\\ \\mathrm{kJ\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Énergie massique de vaporisation du liquide :", reponse: res(Lv, kJkg), competence: "energie", correction: `$L = \\dfrac{Q}{m} = \\dfrac{${sci(Q, 3)}}{${sci(m / 1000, 3)}} = ${sci(Lv, 3)}\\ \\mathrm{kJ\\cdot kg^{-1}}$.` },
        { texte: "Le liquide est :", reponse: qcmMelange(nom, ...["l'eau", "l'éthanol", "le cyclohexane"].filter((x) => x !== nom)), competence: "energie", correction: `C'est ${nom} ($\\mathrm{${f}}$).` },
        { texte: "Lors de la liquéfaction de cette vapeur, l'énergie libérée vaut (en kJ) :", reponse: res(Q, U.kJ), competence: "thermique", correction: `La liquéfaction est la transformation inverse : elle libère $${sci(Q, 3)}\\ \\mathrm{kJ}$ (exothermique).` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const mg = entier(20, 80), Q = entier(10, 40);
    const fondu = Math.min(mg, Q / 334 * 1000);
    return {
      titre: "Glaçons dans une boisson",
      enonce: `On place $${mg}\\ \\mathrm{g}$ de glaçons à $0\\ ^{\\circ}\\mathrm{C}$ dans une boisson. La boisson cède $${Q}\\ \\mathrm{kJ}$ aux glaçons. $L_{\\text{fus}} = 334\\ \\mathrm{kJ\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Énergie nécessaire pour faire fondre tous les glaçons :", reponse: res(mg / 1000 * 334, U.kJ), competence: "energie", correction: `$Q = ${sci(mg / 1000, 2)} \\times 334 = ${sci(mg / 1000 * 334, 3)}\\ \\mathrm{kJ}$.` },
        { texte: "Masse de glace fondue, en grammes :", reponse: res(fondu, U.g), competence: "energie", correction: Q / 334 * 1000 >= mg ? `L'énergie cédée suffit à tout faire fondre : $${mg}\\ \\mathrm{g}$.` : `$m = \\dfrac{${Q}}{334} = ${sci(Q / 334 * 1000, 3)}\\ \\mathrm{g}$ (il reste de la glace).` },
        { texte: "Pour la boisson, la fusion des glaçons est :", reponse: qcmMelange("un refroidissement (la boisson cède de l'énergie)", "un réchauffement"), competence: "thermique", correction: "La fusion est endothermique pour la glace : la boisson lui cède de l'énergie et se refroidit." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const m = entier(1, 5) * 100, Q1 = m / 1000 * 334, Q2 = m / 1000 * 4.18 * 100, Q3 = m / 1000 * 2260;
    return {
      titre: "De la glace à la vapeur",
      enonce: `On transforme $${m}\\ \\mathrm{g}$ de glace à $0\\ ^{\\circ}\\mathrm{C}$ en vapeur à $100\\ ^{\\circ}\\mathrm{C}$. Données : $L_{\\text{fus}} = 334\\ \\mathrm{kJ\\cdot kg^{-1}}$ ; $L_{\\text{vap}} = 2\\,260\\ \\mathrm{kJ\\cdot kg^{-1}}$ ; chauffer $1\\ \\mathrm{kg}$ d'eau liquide de $1\\ ^{\\circ}\\mathrm{C}$ demande $4{,}18\\ \\mathrm{kJ}$.`,
      questions: [
        { texte: "Énergie pour la fusion :", reponse: res(Q1, U.kJ), competence: "energie", correction: `$Q_1 = ${sci(m / 1000, 2)} \\times 334 = ${sci(Q1, 3)}\\ \\mathrm{kJ}$.` },
        { texte: "Énergie pour chauffer l'eau liquide de $0$ à $100\\ ^{\\circ}\\mathrm{C}$ :", reponse: res(Q2, U.kJ), competence: "energie", correction: `$Q_2 = ${sci(m / 1000, 2)} \\times 4{,}18 \\times 100 = ${sci(Q2, 3)}\\ \\mathrm{kJ}$.` },
        { texte: "Énergie pour la vaporisation :", reponse: res(Q3, U.kJ), competence: "energie", correction: `$Q_3 = ${sci(m / 1000, 2)} \\times 2\\,260 = ${sci(Q3, 3)}\\ \\mathrm{kJ}$.` },
        { texte: "Énergie totale :", reponse: res(Q1 + Q2 + Q3, U.kJ), competence: "energie", correction: `$Q = ${sci(Q1 + Q2 + Q3, 3)}\\ \\mathrm{kJ}$ : la vaporisation est de loin l'étape la plus coûteuse.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
