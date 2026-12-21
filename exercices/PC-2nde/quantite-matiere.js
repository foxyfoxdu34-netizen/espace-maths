// Banque d'exercices interactifs : physique-chimie Seconde, Quantité de matière et mole.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, N_A, touchesPhysique } from "../physique.js";

const competences = {
  entite: { libelle: "Masse d'une entité à partir de sa formule", partie: "Fiches méthodes", titre: "Calculer la masse d'une entité" },
  nombre: { libelle: "Nombre d'entités dans un échantillon", partie: "Fiches méthodes", titre: "Calculer le nombre d'entités dans un échantillon" },
  mole: { libelle: "La mole, constante d'Avogadro", partie: "Cours", titre: "4. La mole et la constante d'Avogadro" },
  quantite: { libelle: "Quantité de matière d'un échantillon", partie: "Fiches méthodes", titre: "Calculer une quantité de matière" },
};

// Masses des atomes (kg)
const MA = { H: 1.67e-27, C: 1.99e-26, N: 2.33e-26, O: 2.66e-26, Na: 3.82e-26, Cl: 5.89e-26, S: 5.32e-26, Ca: 6.66e-26, Fe: 9.27e-26, Cu: 1.06e-25 };
// [nom, formule LaTeX, composition]
const ESPECES = [
  ["l'eau", "H_2O", { H: 2, O: 1 }], ["le dioxyde de carbone", "CO_2", { C: 1, O: 2 }], ["le méthane", "CH_4", { C: 1, H: 4 }],
  ["l'ammoniac", "NH_3", { N: 1, H: 3 }], ["le glucose", "C_6H_{12}O_6", { C: 6, H: 12, O: 6 }], ["l'éthanol", "C_2H_6O", { C: 2, H: 6, O: 1 }],
  ["le dioxygène", "O_2", { O: 2 }], ["le diazote", "N_2", { N: 2 }], ["le saccharose", "C_{12}H_{22}O_{11}", { C: 12, H: 22, O: 11 }],
  ["l'acide éthanoïque", "C_2H_4O_2", { C: 2, H: 4, O: 2 }], ["le dioxyde de soufre", "SO_2", { S: 1, O: 2 }],
];
const masse = (comp) => Object.entries(comp).reduce((s, [a, k]) => s + k * MA[a], 0);
const donnees = (comp) => Object.keys(comp).map((a) => `$m(\\mathrm{${a}}) = ${sci(MA[a], 3, true)}\\ \\mathrm{kg}$`).join(", ");
const DNA = "N_A = 6{,}02 \\times 10^{23}\\ \\mathrm{mol^{-1}}";
const de = (n) => (n.startsWith("l'") ? "d'" + n.slice(2) : n.replace(/^le /, "de "));

const automatismes = [
  () => {
    const [nom, f, c] = choix(ESPECES);
    return { texte: `Masse d'une molécule $\\mathrm{${f}}$ (${nom.replace(/^l'|^le /, "")}) ? Données : ${donnees(c)}.`, reponse: res(masse(c), U.kg), competence: "entite", correction: `$m = ${Object.entries(c).map(([a, k]) => `${k > 1 ? k + " \\times " : ""}m(\\mathrm{${a}})`).join(" + ")} = ${sci(masse(c), 3)}\\ \\mathrm{kg}$.` };
  },
  () => {
    const N = entier(11, 99) / 10 * 10 ** entier(21, 25);
    return { texte: `Quantité de matière correspondant à $${sci(N, 2, true)}$ entités ? ($${DNA}$)`, reponse: res(N / N_A, U.mol), competence: "quantite", correction: `$n = \\dfrac{N}{N_A} = \\dfrac{${sci(N, 2, true)}}{6{,}02 \\times 10^{23}} = ${sci(N / N_A, 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const n = entier(1, 99) / 10 ** entier(1, 3);
    return { texte: `Nombre d'entités dans $${sci(n, 2)}\\ \\mathrm{mol}$ ? ($${DNA}$)`, reponse: res(n * N_A, ""), competence: "mole", correction: `$N = n \\times N_A = ${sci(n, 2)} \\times 6{,}02 \\times 10^{23} = ${sci(n * N_A, 3, true)}$.` };
  },
  () => {
    const [nom, f, c] = choix(ESPECES), me = masse(c), m = entier(1, 200);
    return { texte: `Nombre de molécules dans $${m}\\ \\mathrm{g}$ ${de(nom)} ? (masse d'une molécule $\\mathrm{${f}}$ : $${sci(me, 3, true)}\\ \\mathrm{kg}$)`, reponse: res(m * 1e-3 / me, ""), competence: "nombre", correction: `$N = \\dfrac{m}{m_{\\text{molécule}}} = \\dfrac{${sci(m * 1e-3, 3, true)}}{${sci(me, 3, true)}} = ${sci(m * 1e-3 / me, 3, true)}$ (masse en kg).` };
  },
  () => {
    const [a, ma] = choix(Object.entries(MA).filter(([x]) => ["C", "Fe", "Cu", "Ca", "S"].includes(x))), m = entier(1, 100);
    return { texte: `Nombre d'atomes dans $${m}\\ \\mathrm{g}$ de $\\mathrm{${a}}$ pur ? ($m(\\mathrm{${a}}) = ${sci(ma, 3, true)}\\ \\mathrm{kg}$)`, reponse: res(m * 1e-3 / ma, ""), competence: "nombre", correction: `$N = \\dfrac{${sci(m * 1e-3, 3, true)}}{${sci(ma, 3, true)}} = ${sci(m * 1e-3 / ma, 3, true)}$.` };
  },
  () => {
    const [a, ma] = choix(Object.entries(MA).filter(([x]) => ["C", "Fe", "Cu", "Ca", "S", "Na"].includes(x))), m = entier(1, 100);
    const n = m * 1e-3 / ma / N_A;
    return { texte: `Quantité de matière d'atomes dans $${m}\\ \\mathrm{g}$ de $\\mathrm{${a}}$ ? ($m(\\mathrm{${a}}) = ${sci(ma, 3, true)}\\ \\mathrm{kg}$, $${DNA}$)`, reponse: res(n, U.mol), competence: "quantite", correction: `$N = \\dfrac{${sci(m * 1e-3, 3, true)}}{${sci(ma, 3, true)}} = ${sci(m * 1e-3 / ma, 3, true)}$ puis $n = \\dfrac{N}{N_A} = ${sci(n, 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Une mole contient :", ["$6{,}02 \\times 10^{23}$ entités", "$6{,}02 \\times 10^{-23}$ entités", "$1\\,000$ entités"], "mole"],
      ["L'unité de la quantité de matière est :", ["la mole ($\\mathrm{mol}$)", "le gramme", "le litre"], "quantite"],
      ["L'unité de la constante d'Avogadro est :", ["$\\mathrm{mol^{-1}}$", "$\\mathrm{mol}$", "sans unité"], "mole"],
      ["Une espèce chimique est une collection :", ["d'un très grand nombre d'entités identiques", "de quelques entités différentes", "d'une seule entité"], "nombre"],
      ["La relation entre $n$, $N$ et $N_A$ est :", ["$n = \\dfrac{N}{N_A}$", "$n = N \\times N_A$", "$n = \\dfrac{N_A}{N}$"], "quantite"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Une mole de molécules d'eau et une mole d'atomes de fer contiennent le même nombre d'entités.", true, "mole", "Vrai : une mole contient toujours $N_A$ entités."],
      ["Une mole d'eau et une mole de fer ont la même masse.", false, "entite", "Faux : les entités n'ont pas la même masse."],
      ["La masse d'une molécule est la somme des masses des atomes qui la composent.", true, "entite", "Vrai (aux électrons échangés près, négligeables)."],
      ["La constante d'Avogadro vaut exactement $6{,}022\\,140\\,76 \\times 10^{23}\\ \\mathrm{mol^{-1}}$.", true, "mole", "Vrai : c'est la définition actuelle de la mole."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
  () => {
    const n = entier(1, 50) / 10, [nom, f, c] = choix(ESPECES), me = masse(c);
    return { texte: `Masse de $${sci(n, 2)}\\ \\mathrm{mol}$ de molécules $\\mathrm{${f}}$, en grammes ? (masse d'une molécule : $${sci(me, 3, true)}\\ \\mathrm{kg}$, $${DNA}$)`, reponse: res(n * N_A * me * 1000, U.g), competence: "quantite", correction: `$N = n N_A = ${sci(n * N_A, 3, true)}$ puis $m = N \\times m_{\\text{molécule}} = ${sci(n * N_A * me, 3)}\\ \\mathrm{kg} = ${sci(n * N_A * me * 1000, 3)}\\ \\mathrm{g}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const [nom, f, c] = choix(ESPECES.slice(0, 4)), me = masse(c), m = entier(5, 100);
    return {
      titre: "Molécules dans un échantillon",
      enonce: `On dispose de $${m}\\ \\mathrm{g}$ ${de(nom)} $\\mathrm{${f}}$. Données : ${donnees(c)} ; $${DNA}$.`,
      questions: [
        { texte: "Masse d'une molécule :", reponse: res(me, U.kg), competence: "entite", correction: `$m_{\\text{molécule}} = ${sci(me, 3, true)}\\ \\mathrm{kg}$.` },
        { texte: "Nombre de molécules :", reponse: res(m * 1e-3 / me, ""), competence: "nombre", correction: `$N = \\dfrac{${sci(m * 1e-3, 3, true)}}{${sci(me, 3, true)}} = ${sci(m * 1e-3 / me, 3, true)}$.` },
        { texte: "Quantité de matière :", reponse: res(m * 1e-3 / me / N_A, U.mol), competence: "quantite", correction: `$n = \\dfrac{N}{N_A} = ${sci(m * 1e-3 / me / N_A, 3)}\\ \\mathrm{mol}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const me = masse(ESPECES[0][2]), V = choix([18, 25, 50, 100, 250]);
    return {
      titre: "Un verre d'eau",
      enonce: `Un verre contient $${V}\\ \\mathrm{mL}$ d'eau ($\\rho = 1{,}00\\ \\mathrm{g\\cdot mL^{-1}}$). Données : ${donnees(ESPECES[0][2])} ; $${DNA}$.`,
      questions: [
        { texte: "Masse d'eau en grammes :", reponse: res(V, U.g), competence: "nombre", correction: `$m = \\rho V = ${V}\\ \\mathrm{g}$.` },
        { texte: "Masse d'une molécule d'eau :", reponse: res(me, U.kg), competence: "entite", correction: `$m = 2 \\times 1{,}67 \\times 10^{-27} + 2{,}66 \\times 10^{-26} = ${sci(me, 3, true)}\\ \\mathrm{kg}$.` },
        { texte: "Nombre de molécules d'eau :", reponse: res(V * 1e-3 / me, ""), competence: "nombre", correction: `$N = ${sci(V * 1e-3 / me, 3, true)}$.` },
        { texte: "Quantité de matière d'eau :", reponse: res(V * 1e-3 / me / N_A, U.mol), competence: "quantite", correction: `$n = ${sci(V * 1e-3 / me / N_A, 3)}\\ \\mathrm{mol}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [a, nomA] = choix([["Fe", "fer"], ["Cu", "cuivre"], ["C", "carbone (graphite)"]]), m = entier(2, 50);
    const N = m * 1e-3 / MA[a];
    return {
      titre: "Compter des atomes",
      enonce: `Un objet en ${nomA} pur a une masse de $${m}\\ \\mathrm{g}$. Donnée : $m(\\mathrm{${a}}) = ${sci(MA[a], 3, true)}\\ \\mathrm{kg}$ ; $${DNA}$.`,
      questions: [
        { texte: "Nombre d'atomes :", reponse: res(N, ""), competence: "nombre", correction: `$N = \\dfrac{${sci(m * 1e-3, 3, true)}}{${sci(MA[a], 3, true)}} = ${sci(N, 3, true)}$.` },
        { texte: "Quantité de matière :", reponse: res(N / N_A, U.mol), competence: "quantite", correction: `$n = ${sci(N / N_A, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Masse d'une mole d'atomes, en grammes :", reponse: res(MA[a] * N_A * 1000, U.g), competence: "mole", correction: `$m = N_A \\times m(\\mathrm{${a}}) = ${sci(MA[a] * N_A * 1000, 3)}\\ \\mathrm{g}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const [nom, f, c] = choix(ESPECES.slice(4, 6).concat([ESPECES[8]])), me = masse(c), n = entier(1, 20) / 100;
    const nH = c.H;
    return {
      titre: "Du nombre de moles à la masse",
      enonce: `On veut peser $${sci(n, 2)}\\ \\mathrm{mol}$ ${de(nom)} $\\mathrm{${f}}$. Données : ${donnees(c)} ; $${DNA}$.`,
      questions: [
        { texte: "Masse d'une molécule :", reponse: res(me, U.kg), competence: "entite", correction: `$m = ${sci(me, 3, true)}\\ \\mathrm{kg}$.` },
        { texte: "Nombre de molécules à peser :", reponse: res(n * N_A, ""), competence: "mole", correction: `$N = n N_A = ${sci(n * N_A, 3, true)}$.` },
        { texte: "Masse à peser, en grammes :", reponse: res(n * N_A * me * 1000, U.g), competence: "quantite", correction: `$m = N \\times m_{\\text{molécule}} = ${sci(n * N_A * me * 1000, 3)}\\ \\mathrm{g}$.` },
        { texte: "Quantité de matière d'atomes d'hydrogène dans cet échantillon :", reponse: res(n * nH, U.mol), competence: "quantite", correction: `Chaque molécule contient ${nH} atomes H : $n_{\\mathrm{H}} = ${nH} \\times ${sci(n, 2)} = ${sci(n * nH, 3)}\\ \\mathrm{mol}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const ms = entier(3, 8), mc = masse(ESPECES[8][2]), V = choix([33, 50, 25]);
    const Cm = ms * 1000 / (V * 10) ;
    return {
      titre: "Sucre dans un soda",
      enonce: `Une canette de $${V}\\ \\mathrm{cL}$ de soda contient $${ms}$ morceaux de sucre de $5{,}0\\ \\mathrm{g}$ chacun (saccharose $\\mathrm{C_{12}H_{22}O_{11}}$). Données : ${donnees(ESPECES[8][2])} ; $${DNA}$.`,
      questions: [
        { texte: "Masse de saccharose dans la canette, en grammes :", reponse: res(ms * 5, U.g), competence: "nombre", correction: `$${ms} \\times 5{,}0 = ${ms * 5}\\ \\mathrm{g}$.` },
        { texte: "Masse d'une molécule de saccharose :", reponse: res(mc, U.kg), competence: "entite", correction: `$m = 12 \\times 1{,}99 \\times 10^{-26} + 22 \\times 1{,}67 \\times 10^{-27} + 11 \\times 2{,}66 \\times 10^{-26} = ${sci(mc, 3, true)}\\ \\mathrm{kg}$.` },
        { texte: "Quantité de matière de saccharose :", reponse: res(ms * 5e-3 / mc / N_A, U.mol), competence: "quantite", correction: `$N = \\dfrac{${sci(ms * 5e-3, 2, true)}}{${sci(mc, 3, true)}} = ${sci(ms * 5e-3 / mc, 3, true)}$ et $n = \\dfrac{N}{N_A} = ${sci(ms * 5e-3 / mc / N_A, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Concentration en masse de sucre du soda :", reponse: res(Cm * 5, U.gL), competence: "quantite", correction: `$C_m = \\dfrac{${ms * 5}}{${sci(V / 100, 2)}} = ${sci(Cm * 5, 3)}\\ \\mathrm{g\\cdot L^{-1}}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
