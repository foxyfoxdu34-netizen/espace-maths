// Banque d'exercices interactifs : physique-chimie Seconde, Transformation nucléaire.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  isotopes: { libelle: "Isotopes", partie: "Cours", titre: "1. Les isotopes" },
  equation: { libelle: "Écrire une réaction nucléaire (conservation de A et Z)", partie: "Fiches méthodes", titre: "Compléter l'équation d'une réaction nucléaire" },
  energie: { libelle: "Énergie des réactions nucléaires : Soleil, centrales", partie: "Cours", titre: "5. Ordres de grandeur des énergies" },
  nature: { libelle: "Transformation physique, chimique ou nucléaire", partie: "Fiches méthodes", titre: "Identifier le type d'une transformation" },
};

const N = (A, Z, X) => `{}^{${A}}_{${Z}}\\mathrm{${X}}`;
// Isotopes : [symbole, nom, Z, [A...]]
const ISO = [["H", "hydrogène", 1, [1, 2, 3]], ["C", "carbone", 6, [12, 13, 14]], ["O", "oxygène", 8, [16, 17, 18]], ["U", "uranium", 92, [234, 235, 238]], ["Cl", "chlore", 17, [35, 37]], ["Fe", "fer", 26, [54, 56, 57]]];
// Réactions : liste de [A, Z, X], avec un terme caché
const REACTIONS = [
  { nom: "fusion de l'hydrogène", r: [[2, 1, "H"], [3, 1, "H"]], p: [[4, 2, "He"], [1, 0, "n"]] },
  { nom: "fusion dans le Soleil", r: [[1, 1, "H"], [2, 1, "H"]], p: [[3, 2, "He"]] },
  { nom: "fission de l'uranium", r: [[235, 92, "U"], [1, 0, "n"]], p: [[94, 38, "Sr"], [140, 54, "Xe"], [2, 0, "n"]] },
  { nom: "fission de l'uranium", r: [[235, 92, "U"], [1, 0, "n"]], p: [[141, 56, "Ba"], [92, 36, "Kr"], [3, 0, "n"]] },
  { nom: "désintégration du carbone 14", r: [[14, 6, "C"]], p: [[14, 7, "N"], [0, -1, "e"]] },
  { nom: "désintégration de l'uranium 238", r: [[238, 92, "U"]], p: [[234, 90, "Th"], [4, 2, "He"]] },
  { nom: "désintégration du radium", r: [[226, 88, "Ra"]], p: [[222, 86, "Rn"], [4, 2, "He"]] },
];
const terme = ([A, Z, X]) => (X === "n" && A > 1 ? `${A}\\,${N(1, 0, "n")}` : N(A, Z, X));
const membre = (l) => l.map(terme).join(" + ");
const vraiA = ([A, Z, X]) => (X === "n" ? [1, 0] : [A, Z]);

const automatismes = [
  () => {
    const [X, nom, Z, As] = choix(ISO), A = choix(As);
    return { texte: `Nombre de neutrons de l'isotope $${N(A, Z, X)}$ du ${nom} ?`, reponse: resEntier(A - Z), competence: "isotopes", correction: `$A - Z = ${A} - ${Z} = ${A - Z}$.` };
  },
  () => {
    const [X, nom, Z, As] = choix(ISO), [A1, A2] = As;
    return { texte: `Les noyaux $${N(A1, Z, X)}$ et $${N(A2, Z, X)}$ sont :`, reponse: qcmMelange("des isotopes", "des éléments différents", "des ions"), competence: "isotopes", correction: `Même $Z = ${Z}$ (même élément, ${nom}), $A$ différents : isotopes.` };
  },
  () => {
    const R = choix(REACTIONS), all = [...R.r, ...R.p], i = entier(0, all.length - 1);
    const [A0, Z0, X0] = all[i];
    const show = (l, off) => l.map((t, j) => (j + off === i ? "{}^{A}_{Z}\\mathrm{X}" : terme(t))).join(" + ");
    const k = X0 === "n" && A0 > 1 ? A0 : 1;
    if (k > 1) return automatismes[2]();
    return { texte: `Dans l'équation $${show(R.r, 0)} \\rightarrow ${show(R.p, R.r.length)}$, que vaut $A$ ?`, reponse: resEntier(A0), competence: "equation", correction: `Conservation du nombre de nucléons : $${membre(R.r)} \\rightarrow ${membre(R.p)}$, donc $A = ${A0}$ (et $Z = ${Z0}$).` };
  },
  () => {
    const R = choix(REACTIONS), all = [...R.r, ...R.p], i = entier(0, all.length - 1);
    const [A0, Z0, X0] = all[i];
    if (X0 === "n" && A0 > 1) return automatismes[3]();
    const show = (l, off) => l.map((t, j) => (j + off === i ? "{}^{A}_{Z}\\mathrm{X}" : terme(t))).join(" + ");
    return { texte: `Dans l'équation $${show(R.r, 0)} \\rightarrow ${show(R.p, R.r.length)}$, que vaut $Z$ ?`, reponse: resEntier(Z0), competence: "equation", correction: `Conservation de la charge : $Z = ${Z0}$ ($${N(A0, Z0, X0)}$).` };
  },
  () => {
    const [t, b] = choix([
      ["Combustion du bois :", "chimique"], ["Fonte de la neige :", "physique"], ["Réactions au cœur du Soleil :", "nucléaire"],
      ["Production d'électricité dans une centrale nucléaire :", "nucléaire"], ["Dissolution du sel dans l'eau :", "physique"], ["Rouille du fer :", "chimique"],
      ["$\\mathrm{H_2O(l) \\rightarrow H_2O(g)}$", "physique"], ["$\\mathrm{C + O_2 \\rightarrow CO_2}$", "chimique"], [`$${N(2, 1, "H")} + ${N(3, 1, "H")} \\rightarrow ${N(4, 2, "He")} + ${N(1, 0, "n")}$`, "nucléaire"],
    ]);
    return { texte: `Nature de la transformation — ${t}`, reponse: qcmMelange(b, ...["physique", "chimique", "nucléaire"].filter((x) => x !== b)), competence: "nature", correction: b === "nucléaire" ? "Les noyaux sont modifiés : transformation nucléaire." : b === "chimique" ? "Les espèces changent mais les éléments (noyaux) se conservent : transformation chimique." : "Les espèces restent les mêmes : transformation physique." };
  },
  () => {
    const [t, b, c] = choix([
      ["Dans le Soleil, l'énergie provient de :", ["la fusion de noyaux légers", "la fission de noyaux lourds", "la combustion du gaz"], "energie"],
      ["Dans une centrale nucléaire, l'énergie provient de :", ["la fission de noyaux d'uranium", "la fusion de l'hydrogène", "la combustion de l'uranium"], "energie"],
      ["La fusion nucléaire consiste à :", ["former un noyau plus lourd à partir de noyaux légers", "casser un noyau lourd", "mélanger deux liquides"], "energie"],
      ["La fission nucléaire consiste à :", ["casser un noyau lourd en noyaux plus légers", "assembler deux noyaux légers", "faire fondre un métal"], "energie"],
      ["Au cours d'une transformation nucléaire, se conservent :", ["le nombre de nucléons et la charge", "les éléments chimiques", "les noyaux"], "equation"],
      ["Deux isotopes ont :", ["le même nombre de protons", "le même nombre de neutrons", "le même nombre de masse"], "isotopes"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const m = entier(1, 20), Eu = 8.2e10, Ec = 3.0e4;
    return { texte: `La fission de $1\\ \\mathrm{g}$ d'uranium 235 libère $8{,}2 \\times 10^{10}\\ \\mathrm{J}$ ; la combustion de $1\\ \\mathrm{g}$ de charbon $3{,}0 \\times 10^{4}\\ \\mathrm{J}$. Masse de charbon (en tonnes) libérant autant d'énergie que $${m}\\ \\mathrm{g}$ d'uranium 235 ?`, reponse: res(m * Eu / Ec / 1e6, "\\text{t}"), competence: "energie", correction: `$m = \\dfrac{${m} \\times 8{,}2 \\times 10^{10}}{3{,}0 \\times 10^4} = ${sci(m * Eu / Ec, 3, true)}\\ \\mathrm{g} = ${sci(m * Eu / Ec / 1e6, 3)}\\ \\text{t}$.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Au cours d'une transformation nucléaire, les éléments chimiques se conservent.", false, "nature", "Faux : les noyaux changent, donc les éléments aussi."],
      ["Le carbone 12 et le carbone 14 sont deux isotopes.", true, "isotopes", "Vrai : $Z = 6$ pour les deux."],
      ["L'uranium 235 et l'uranium 238 ont le même nombre de neutrons.", false, "isotopes", "Faux : 143 et 146 neutrons."],
      ["Les réactions nucléaires libèrent beaucoup plus d'énergie, par gramme, que les réactions chimiques.", true, "energie", "Vrai : environ un million de fois plus."],
      ["Le neutron se note $\\,{}^{1}_{0}\\mathrm{n}$.", true, "equation", "Vrai : 1 nucléon, charge nulle."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const [X, nom, Z, As] = choix(ISO), [A1, A2] = As;
    return {
      titre: "Deux isotopes",
      enonce: `On considère les noyaux $${N(A1, Z, X)}$ et $${N(A2, Z, X)}$ du ${nom}.`,
      questions: [
        { texte: `Neutrons de $${N(A1, Z, X)}$ :`, reponse: resEntier(A1 - Z), competence: "isotopes", correction: `$${A1} - ${Z} = ${A1 - Z}$.` },
        { texte: `Neutrons de $${N(A2, Z, X)}$ :`, reponse: resEntier(A2 - Z), competence: "isotopes", correction: `$${A2} - ${Z} = ${A2 - Z}$.` },
        { texte: "Ces noyaux :", reponse: qcmMelange("appartiennent au même élément", "appartiennent à deux éléments différents"), competence: "isotopes", correction: `Même $Z = ${Z}$ : même élément, ce sont des isotopes.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const R = REACTIONS[0];
    return {
      titre: "Fusion du deutérium et du tritium",
      enonce: `Dans un réacteur de fusion, un noyau de deutérium $${N(2, 1, "H")}$ fusionne avec un noyau de tritium $${N(3, 1, "H")}$ pour donner un noyau d'hélium et une particule $\\,{}^{A}_{Z}\\mathrm{X}$.`,
      questions: [
        { texte: "Nombre de masse $A$ de la particule :", reponse: resEntier(1), competence: "equation", correction: "$2 + 3 = 4 + A$, donc $A = 1$." },
        { texte: "Numéro atomique $Z$ de la particule :", reponse: resEntier(0), competence: "equation", correction: "$1 + 1 = 2 + Z$, donc $Z = 0$ : c'est un neutron." },
        { texte: "Équation complète :", reponse: qcmMelange(`$${membre(R.r)} \\rightarrow ${membre(R.p)}$`, `$${membre(R.r)} \\rightarrow ${N(4, 2, "He")} + ${N(1, 1, "p")}$`, `$${membre(R.r)} \\rightarrow ${N(5, 2, "He")}$`), competence: "equation", correction: `$${membre(R.r)} \\rightarrow ${membre(R.p)}$.` },
        { texte: "Ce type de réaction se produit :", reponse: qcmMelange("dans les étoiles", "dans les centrales nucléaires actuelles", "lors d'une combustion"), competence: "energie", correction: "La fusion de noyaux légers alimente les étoiles comme le Soleil." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const R = choix(REACTIONS.slice(2, 4)), [a, b, n] = R.p, k = n[0];
    return {
      titre: "Fission de l'uranium 235",
      enonce: `Un neutron percute un noyau d'uranium $${N(235, 92, "U")}$ qui se casse en deux noyaux, $\\,{}^{${a[0]}}_{Z}\\mathrm{${a[2]}}$ et $\\,{}^{A}_{${b[1]}}\\mathrm{${b[2]}}$, en libérant $${k}$ neutrons.`,
      questions: [
        { texte: `Numéro atomique $Z$ de $\\mathrm{${a[2]}}$ :`, reponse: resEntier(a[1]), competence: "equation", correction: `$92 + 0 = Z + ${b[1]} + 0$, donc $Z = ${a[1]}$.` },
        { texte: `Nombre de masse $A$ de $\\mathrm{${b[2]}}$ :`, reponse: resEntier(b[0]), competence: "equation", correction: `$235 + 1 = ${a[0]} + A + ${k}$, donc $A = ${b[0]}$.` },
        { texte: "Pourquoi parle-t-on de réaction en chaîne ?", reponse: qcmMelange("les neutrons libérés peuvent provoquer d'autres fissions", "les noyaux formés fusionnent à nouveau", "la réaction ne s'arrête jamais d'elle-même"), competence: "energie", correction: `Chaque fission libère ${k} neutrons qui peuvent casser d'autres noyaux d'uranium.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const P = choix([900, 1300, 1450]), t = 3600 * 24 * 365, Eg = 8.2e10;
    const E = P * 1e6 * t / 0.33;
    return {
      titre: "Consommation d'un réacteur",
      enonce: `Un réacteur produit une puissance électrique de $${P}\\ \\mathrm{MW}$ (soit $${P} \\times 10^6\\ \\mathrm{J}$ par seconde) avec un rendement de 33 %. La fission de $1\\ \\mathrm{g}$ d'uranium 235 libère $8{,}2 \\times 10^{10}\\ \\mathrm{J}$. Une année dure environ $3{,}15 \\times 10^7\\ \\mathrm{s}$.`,
      questions: [
        { texte: "Énergie électrique produite en un an :", reponse: res(P * 1e6 * t, U.J), competence: "energie", correction: `$E = ${P} \\times 10^6 \\times 3{,}15 \\times 10^7 = ${sci(P * 1e6 * t, 3)}\\ \\mathrm{J}$.` },
        { texte: "Énergie libérée par les fissions en un an :", reponse: res(E, U.J), competence: "energie", correction: `$E_{\\text{fission}} = \\dfrac{E}{0{,}33} = ${sci(E, 3)}\\ \\mathrm{J}$.` },
        { texte: "Masse d'uranium 235 consommée, en kg :", reponse: res(E / Eg / 1000, U.kg), competence: "energie", correction: `$m = \\dfrac{${sci(E, 3)}}{8{,}2 \\times 10^{10}} = ${sci(E / Eg, 3)}\\ \\mathrm{g} = ${sci(E / Eg / 1000, 3)}\\ \\mathrm{kg}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const R = choix([REACTIONS[5], REACTIONS[6]]), [p, a] = R.p, [r] = R.r;
    return {
      titre: "Désintégration d'un noyau lourd",
      enonce: `Le noyau $${N(r[0], r[1], r[2])}$ se désintègre spontanément en un noyau $\\,{}^{A}_{Z}\\mathrm{${p[2]}}$ en émettant un noyau d'hélium $${N(4, 2, "He")}$.`,
      questions: [
        { texte: "Nombre de masse $A$ :", reponse: resEntier(p[0]), competence: "equation", correction: `$${r[0]} = A + 4$, donc $A = ${p[0]}$.` },
        { texte: "Numéro atomique $Z$ :", reponse: resEntier(p[1]), competence: "equation", correction: `$${r[1]} = Z + 2$, donc $Z = ${p[1]}$.` },
        { texte: "Neutrons du noyau formé :", reponse: resEntier(p[0] - p[1]), competence: "isotopes", correction: `$${p[0]} - ${p[1]} = ${p[0] - p[1]}$.` },
        { texte: "Le noyau formé appartient :", reponse: qcmMelange("à un autre élément chimique", "au même élément chimique"), competence: "nature", correction: `$Z$ passe de ${r[1]} à ${p[1]} : l'élément a changé, c'est une transformation nucléaire.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
