// Banque d'exercices interactifs : physique-chimie Seconde, Le noyau de l'atome.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, resEntier, sci, U, E_CHARGE, touchesPhysique } from "../physique.js";

const competences = {
  constituants: { libelle: "Constituants de l'atome", partie: "Cours", titre: "1. Les constituants de l'atome" },
  ecriture: { libelle: "Écriture conventionnelle d'un noyau", partie: "Fiches méthodes", titre: "Passer de la composition d'un noyau à son écriture" },
  element: { libelle: "Élément chimique", partie: "Cours", titre: "4. Élément chimique" },
  tailles: { libelle: "Tailles de l'atome et du noyau", partie: "Cours", titre: "2. Taille de l'atome et du noyau" },
  masse: { libelle: "Masse de l'atome", partie: "Cours", titre: "6. La masse de l'atome est concentrée dans son noyau" },
  charge: { libelle: "Charges électriques, neutralité de l'atome", partie: "Cours", titre: "5. Neutralité de l'atome" },
};

const MN = 1.67e-27, ME = 9.11e-31, e = E_CHARGE;
// [symbole, nom, Z, A]
const NOYAUX = [
  ["H", "hydrogène", 1, 1], ["He", "hélium", 2, 4], ["Li", "lithium", 3, 7], ["C", "carbone", 6, 12], ["N", "azote", 7, 14],
  ["O", "oxygène", 8, 16], ["F", "fluor", 9, 19], ["Na", "sodium", 11, 23], ["Mg", "magnésium", 12, 24], ["Al", "aluminium", 13, 27],
  ["Si", "silicium", 14, 28], ["S", "soufre", 16, 32], ["Cl", "chlore", 17, 35], ["K", "potassium", 19, 39], ["Ca", "calcium", 20, 40],
  ["Fe", "fer", 26, 56], ["Cu", "cuivre", 29, 63], ["Zn", "zinc", 30, 65], ["Ag", "argent", 47, 108], ["Au", "or", 79, 197],
];
const nuc = ([X, , Z, A]) => `{}^{${A}}_{${Z}}\\mathrm{${X}}`;
const DM = "m_{\\text{nucléon}} = 1{,}67 \\times 10^{-27}\\ \\mathrm{kg}";

const automatismes = [
  () => {
    const n = choix(NOYAUX);
    return { texte: `Nombre de protons du noyau $${nuc(n)}$ ?`, reponse: resEntier(n[2]), competence: "ecriture", correction: `$Z = ${n[2]}$ : le noyau contient ${n[2]} proton${n[2] > 1 ? "s" : ""}.` };
  },
  () => {
    const n = choix(NOYAUX);
    return { texte: `Nombre de neutrons du noyau $${nuc(n)}$ ?`, reponse: resEntier(n[3] - n[2]), competence: "ecriture", correction: `$N = A - Z = ${n[3]} - ${n[2]} = ${n[3] - n[2]}$.` };
  },
  () => {
    const n = choix(NOYAUX);
    return { texte: `Un noyau de ${n[1]} contient $${n[2]}$ protons et $${n[3] - n[2]}$ neutrons. Son nombre de masse $A$ ?`, reponse: resEntier(n[3]), competence: "ecriture", correction: `$A = Z + N = ${n[2]} + ${n[3] - n[2]} = ${n[3]}$ : $${nuc(n)}$.` };
  },
  () => {
    const n = choix(NOYAUX);
    return { texte: `Nombre d'électrons d'un atome de ${n[1]} $${nuc(n)}$ ?`, reponse: resEntier(n[2]), competence: "charge", correction: `L'atome est électriquement neutre : autant d'électrons que de protons, soit $${n[2]}$.` };
  },
  () => {
    const n = choix(NOYAUX);
    return { texte: `Charge électrique du noyau $${nuc(n)}$ en coulombs ? ($e = 1{,}60 \\times 10^{-19}\\ \\mathrm{C}$)`, reponse: res(n[2] * e, U.Cb), competence: "charge", correction: `$q = Z e = ${n[2]} \\times 1{,}60 \\times 10^{-19} = ${sci(n[2] * e, 3)}\\ \\mathrm{C}$.` };
  },
  () => {
    const n = choix(NOYAUX);
    return { texte: `Masse approchée d'un atome $${nuc(n)}$ ? ($${DM}$, masse des électrons négligée)`, reponse: res(n[3] * MN, U.kg), competence: "masse", correction: `$m \\approx A \\times m_{\\text{nucléon}} = ${n[3]} \\times 1{,}67 \\times 10^{-27} = ${sci(n[3] * MN, 3)}\\ \\mathrm{kg}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Ordre de grandeur de la taille d'un atome :", ["$10^{-10}\\ \\mathrm{m}$", "$10^{-15}\\ \\mathrm{m}$", "$10^{-6}\\ \\mathrm{m}$"], "tailles"],
      ["Ordre de grandeur de la taille d'un noyau :", ["$10^{-15}\\ \\mathrm{m}$", "$10^{-10}\\ \\mathrm{m}$", "$10^{-20}\\ \\mathrm{m}$"], "tailles"],
      ["Un élément chimique est caractérisé par :", ["son numéro atomique $Z$", "son nombre de masse $A$", "son nombre de neutrons"], "element"],
      ["La masse d'un atome est concentrée :", ["dans son noyau", "dans son cortège électronique", "uniformément dans l'atome"], "masse"],
      ["Le noyau est constitué :", ["de protons et de neutrons", "de protons et d'électrons", "de neutrons et d'électrons"], "constituants"],
      ["Le neutron porte une charge :", ["nulle", "$+e$", "$-e$"], "charge"],
      ["Le proton porte une charge :", ["$+e$", "$-e$", "nulle"], "charge"],
      ["Entre le noyau et les électrons, il y a essentiellement :", ["du vide", "d'autres noyaux", "des neutrons"], "tailles"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const ra = entier(5, 30) / 100 * 1e-9, rn = entier(12, 80) / 10 * 1e-15;
    return { texte: `Un atome a un rayon de $${sci(ra, 2, true)}\\ \\mathrm{m}$ et son noyau un rayon de $${sci(rn, 2, true)}\\ \\mathrm{m}$. Combien de fois l'atome est-il plus grand que son noyau ?`, reponse: res(ra / rn, ""), competence: "tailles", correction: `$\\dfrac{r_{\\text{atome}}}{r_{\\text{noyau}}} = \\dfrac{${sci(ra, 2, true)}}{${sci(rn, 2, true)}} = ${sci(ra / rn, 3)}$, de l'ordre de $10^5$.` };
  },
  () => {
    const n = choix(NOYAUX.slice(1));
    const mn = n[3] * MN, me = n[2] * ME;
    return { texte: `Rapport $\\dfrac{m_{\\text{noyau}}}{m_{\\text{électrons}}}$ pour l'atome $${nuc(n)}$ ? ($${DM}$, $m_e = 9{,}11 \\times 10^{-31}\\ \\mathrm{kg}$)`, reponse: res(mn / me, ""), competence: "masse", correction: `$\\dfrac{${n[3]} \\times 1{,}67 \\times 10^{-27}}{${n[2]} \\times 9{,}11 \\times 10^{-31}} = ${sci(mn / me, 3)}$ : la masse des électrons est négligeable.` };
  },
  () => {
    const i = entier(0, NOYAUX.length - 1), n = NOYAUX[i];
    const autres = [NOYAUX[(i + 1) % NOYAUX.length], NOYAUX[(i + 3) % NOYAUX.length]];
    return { texte: `Un noyau contient $${n[2]}$ protons et $${n[3] - n[2]}$ neutrons. Son écriture conventionnelle est :`, reponse: qcmMelange(`$${nuc(n)}$`, ...[...new Set([nuc([n[0], n[1], n[3] - n[2], n[3]]), nuc([n[0], n[1], n[3], n[2]]), nuc([n[0], n[1], n[2], n[3] - n[2]]), ...autres.map(nuc)])].filter((x) => x !== nuc(n)).slice(0, 3).map((x) => `$${x}$`)), competence: "ecriture", correction: `$A = ${n[3]}$ en haut, $Z = ${n[2]}$ en bas : $${nuc(n)}$ (${n[1]}).` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Deux atomes ayant le même nombre de protons appartiennent au même élément chimique.", true, "element", "Vrai : l'élément est défini par $Z$."],
      ["Le nombre de masse $A$ est le nombre de neutrons.", false, "ecriture", "Faux : $A$ est le nombre de nucléons (protons + neutrons)."],
      ["L'atome est électriquement neutre.", true, "charge", "Vrai : il contient autant d'électrons que de protons."],
      ["Le noyau est environ $100\\,000$ fois plus petit que l'atome.", true, "tailles", "Vrai : $10^{-10} / 10^{-15} = 10^5$."],
      ["L'électron est plus lourd que le proton.", false, "masse", "Faux : il est environ $1\\,800$ fois plus léger."],
      ["Un ion $\\mathrm{Na^+}$ appartient à l'élément sodium.", true, "element", "Vrai : il a toujours $Z = 11$ ; seul le nombre d'électrons change."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const n = choix(NOYAUX.slice(2));
    return {
      titre: "Composition d'un atome",
      enonce: `On considère l'atome de ${n[1]} dont le noyau s'écrit $${nuc(n)}$.`,
      questions: [
        { texte: "Nombre de protons :", reponse: resEntier(n[2]), competence: "ecriture", correction: `$Z = ${n[2]}$.` },
        { texte: "Nombre de neutrons :", reponse: resEntier(n[3] - n[2]), competence: "ecriture", correction: `$N = A - Z = ${n[3] - n[2]}$.` },
        { texte: "Nombre d'électrons :", reponse: resEntier(n[2]), competence: "charge", correction: `Atome neutre : ${n[2]} électrons.` },
        { texte: "Nombre de nucléons :", reponse: resEntier(n[3]), competence: "constituants", correction: `$A = ${n[3]}$ nucléons.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = choix(NOYAUX.slice(3));
    const q = n[2] * e, qe = -n[2] * e;
    return {
      titre: "Charges dans un atome",
      enonce: `Atome $${nuc(n)}$ ; charge élémentaire $e = 1{,}60 \\times 10^{-19}\\ \\mathrm{C}$.`,
      questions: [
        { texte: "Charge du noyau :", reponse: res(q, U.Cb), competence: "charge", correction: `$q_{\\text{noyau}} = Ze = ${sci(q, 3)}\\ \\mathrm{C}$.` },
        { texte: "Charge totale des électrons :", reponse: res(qe, U.Cb), competence: "charge", correction: `$q = -Ze = ${sci(qe, 3)}\\ \\mathrm{C}$.` },
        { texte: "Charge de l'atome :", reponse: resEntier(0, U.Cb), competence: "charge", correction: "Les deux charges se compensent : l'atome est neutre." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const n = choix(NOYAUX.slice(3)), ma = n[3] * MN, m = entier(1, 50);
    return {
      titre: "Compter les atomes d'un échantillon",
      enonce: `On dispose d'un échantillon de ${n[1]} pur de masse $${m}\\ \\mathrm{g}$. Le noyau de cet atome s'écrit $${nuc(n)}$ ; $${DM}$.`,
      questions: [
        { texte: "Masse approchée d'un atome :", reponse: res(ma, U.kg), competence: "masse", correction: `$m_{\\text{atome}} \\approx ${n[3]} \\times 1{,}67 \\times 10^{-27} = ${sci(ma, 3)}\\ \\mathrm{kg}$.` },
        { texte: "Nombre d'atomes dans l'échantillon :", reponse: res(m * 1e-3 / ma, ""), competence: "masse", correction: `$N = \\dfrac{m}{m_{\\text{atome}}} = \\dfrac{${sci(m * 1e-3, 2, true)}}{${sci(ma, 3)}} = ${sci(m * 1e-3 / ma, 3)}$.` },
        { texte: "Pourquoi néglige-t-on les électrons ?", reponse: qcmMelange("leur masse est environ 1 800 fois plus petite que celle d'un nucléon", "ils n'ont pas de masse", "ils sont dans le noyau"), competence: "masse", correction: "$m_e \\approx 9{,}11 \\times 10^{-31}\\ \\mathrm{kg} \\ll m_{\\text{nucléon}}$." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const rn = entier(10, 70) / 10 * 1e-15, ra = entier(5, 20) / 100 * 1e-9, D = choix([1, 10, 100]);
    const k = ra / rn;
    return {
      titre: "Changer d'échelle",
      enonce: `Le rayon d'un noyau vaut $${sci(rn, 2, true)}\\ \\mathrm{m}$ et celui de l'atome $${sci(ra, 2, true)}\\ \\mathrm{m}$. On représente le noyau par une bille de $${D}\\ \\mathrm{cm}$ de rayon.`,
      questions: [
        { texte: "Rapport $\\dfrac{r_{\\text{atome}}}{r_{\\text{noyau}}}$ :", reponse: res(k, ""), competence: "tailles", correction: `$\\dfrac{${sci(ra, 2, true)}}{${sci(rn, 2, true)}} = ${sci(k, 3)}$.` },
        { texte: "Rayon de l'atome à cette échelle, en mètres :", reponse: res(k * D / 100, U.m), competence: "tailles", correction: `$r = ${sci(k, 3)} \\times ${sci(D / 100, 1)} = ${sci(k * D / 100, 3)}\\ \\mathrm{m}$.` },
        { texte: "On dit que la matière a une structure :", reponse: qcmMelange("lacunaire", "compacte", "continue"), competence: "tailles", correction: "L'atome est essentiellement constitué de vide : structure lacunaire." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const n = choix(NOYAUX.slice(5)), M = entier(2, 20);
    const rhoN = (n[3] * MN) / ((4 / 3) * Math.PI * (1.2e-15 * Math.cbrt(n[3])) ** 3);
    return {
      titre: "Masse volumique du noyau",
      enonce: `On modélise le noyau $${nuc(n)}$ par une boule de rayon $r = 1{,}2 \\times 10^{-15} \\times A^{1/3}\\ \\mathrm{m}$ ; $${DM}$. Volume d'une boule : $V = \\dfrac{4}{3}\\pi r^3$.`,
      questions: [
        { texte: "Rayon du noyau :", reponse: res(1.2e-15 * Math.cbrt(n[3]), U.m), competence: "tailles", correction: `$r = 1{,}2 \\times 10^{-15} \\times ${n[3]}^{1/3} = ${sci(1.2e-15 * Math.cbrt(n[3]), 3)}\\ \\mathrm{m}$.` },
        { texte: "Masse du noyau :", reponse: res(n[3] * MN, U.kg), competence: "masse", correction: `$m = ${n[3]} \\times 1{,}67 \\times 10^{-27} = ${sci(n[3] * MN, 3)}\\ \\mathrm{kg}$.` },
        { texte: "Masse volumique du noyau en $\\mathrm{kg\\cdot m^{-3}}$ :", reponse: res(rhoN, "\\mathrm{kg\\cdot m^{-3}}"), competence: "masse", correction: `$\\rho = \\dfrac{m}{V} = ${sci(rhoN, 3)}\\ \\mathrm{kg\\cdot m^{-3}}$ (environ $10^{17}$ : énorme !).` },
        { texte: `Masse d'un dé à coudre de $${M}\\ \\mathrm{cm^3}$ rempli de « matière nucléaire » :`, reponse: res(rhoN * M * 1e-6, U.kg), competence: "masse", correction: `$m = \\rho V = ${sci(rhoN, 3)} \\times ${sci(M * 1e-6, 2, true)} = ${sci(rhoN * M * 1e-6, 3)}\\ \\mathrm{kg}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
