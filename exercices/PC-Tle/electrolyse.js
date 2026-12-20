// Banque d'exercices interactifs : physique-chimie Terminale, Électrolyse.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, FARADAY, touchesPhysique } from "../physique.js";

const competences = {
  principe: { libelle: "Passage forcé du courant, électrolyseur", partie: "Cours", titre: "2. Constitution et fonctionnement d'un électrolyseur" },
  electrodes: { libelle: "Réactions aux électrodes (anode, cathode)", partie: "Fiches méthodes", titre: "Identifier les réactions aux électrodes" },
  quantite: { libelle: "Relier durée, intensité et quantité de matière", partie: "Fiches méthodes", titre: "Relier durée, intensité et quantités de matière" },
  stockage: { libelle: "Stockage et conversion d'énergie chimique", partie: "Cours", titre: "5. Stockage et conversion d'énergie chimique" },
};

// [métal, ion, nombre d'électrons, masse molaire]
const DEPOTS = [["cuivre", "Cu^{2+}", 2, 63.5], ["argent", "Ag^+", 1, 107.9], ["zinc", "Zn^{2+}", 2, 65.4], ["nickel", "Ni^{2+}", 2, 58.7], ["chrome", "Cr^{3+}", 3, 52.0]];

const automatismes = [
  () => {
    const I = entier(5, 50) / 10, t = entier(5, 60);
    return { texte: `Un électrolyseur est traversé par $I = ${sci(I, 2)}\\ \\mathrm{A}$ pendant $${t}\\ \\mathrm{min}$. Charge électrique ?`, reponse: res(I * t * 60, U.Cb), competence: "quantite", correction: `$Q = I\\,\\Delta t = ${sci(I, 2)} \\times ${t * 60} = ${sci(I * t * 60, 3)}\\ \\mathrm{C}$.` };
  },
  () => {
    const Q = entier(10, 99) * 100;
    return { texte: `Charge $Q = ${sci(Q, 2)}\\ \\mathrm{C}$. Quantité d'électrons ? ($F = 9{,}65 \\times 10^4\\ \\mathrm{C\\cdot mol^{-1}}$)`, reponse: res(Q / FARADAY, U.mol), competence: "quantite", correction: `$n(e^-) = Q/F = ${sci(Q / FARADAY, 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const d = choix(DEPOTS), ne = entier(10, 90) / 1000;
    return { texte: `Dépôt de ${d[0]} : $\\mathrm{${d[1]}} + ${d[2] > 1 ? d[2] : ""}\\,e^- \\rightarrow \\mathrm{${d[1].replace(/\^.*/, "")}}$. Quantité de métal déposée pour $n(e^-) = ${sci(ne, 2)}\\ \\mathrm{mol}$ ?`, reponse: res(ne / d[2], U.mol), competence: "quantite", correction: `$n(\\text{métal}) = n(e^-)/${d[2]} = ${sci(ne / d[2], 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const d = choix(DEPOTS), n = entier(5, 50) / 1000;
    return { texte: `On veut déposer $${sci(n, 2)}\\ \\mathrm{mol}$ de ${d[0]} (ion $\\mathrm{${d[1]}}$). Quelle charge faut-il faire passer ?`, reponse: res(n * d[2] * FARADAY, U.Cb), competence: "quantite", correction: `$Q = ${d[2]}\\,n\\,F = ${sci(n * d[2] * FARADAY, 3)}\\ \\mathrm{C}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["À la cathode d'un électrolyseur se produit :", ["une réduction", "une oxydation", "une réaction acide-base"], "electrodes"],
      ["L'anode d'un électrolyseur est reliée :", ["à la borne + du générateur", "à la borne − du générateur", "au pont salin"], "electrodes"],
      ["Une électrolyse est une transformation :", ["forcée, qui reçoit de l'énergie électrique", "spontanée, qui fournit de l'énergie électrique", "toujours exothermique"], "principe"],
      ["Lors de la recharge d'un accumulateur, il fonctionne en :", ["électrolyseur", "pile", "condensateur"], "stockage"],
      ["L'électrolyse de l'eau produit à la cathode :", ["du dihydrogène", "du dioxygène", "de l'ozone"], "electrodes"],
      ["Dans un électrolyseur, le système évolue :", ["dans le sens inverse de son sens d'évolution spontanée", "dans son sens spontané", "jusqu'à Qr = K"], "principe"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const n = entier(10, 60) / 1000, M = choix(DEPOTS);
    return { texte: `Masse de ${M[0]} ($M = ${sci(M[3], 3)}\\ \\mathrm{g\\cdot mol^{-1}}$) correspondant à $${sci(n, 2)}\\ \\mathrm{mol}$ ?`, reponse: res(n * M[3], U.g), competence: "quantite", correction: `$m = nM = ${sci(n * M[3], 3)}\\ \\mathrm{g}$.` };
  },
  () => {
    const I = entier(1, 10), Q = entier(10, 90) * 1000;
    return { texte: `Combien de temps (en min) faut-il pour faire passer $Q = ${sci(Q, 2)}\\ \\mathrm{C}$ avec $I = ${I}\\ \\mathrm{A}$ ?`, reponse: res(Q / I / 60, U.min), competence: "quantite", correction: `$\\Delta t = Q/I = ${sci(Q / I, 3)}\\ \\mathrm{s} = ${sci(Q / I / 60, 3)}\\ \\mathrm{min}$.` };
  },
  () => {
    const [t, v] = choix([
      ["Les accumulateurs stockent l'énergie sous forme chimique.", true],
      ["La photosynthèse convertit de l'énergie lumineuse en énergie chimique.", true],
      ["Dans un électrolyseur, l'oxydation a lieu à la cathode.", false],
      ["Le dihydrogène produit par électrolyse peut alimenter une pile à combustible.", true],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: /cathode/.test(t) ? "electrodes" : "stockage", correction: v ? "Vrai." : "Faux : l'oxydation a toujours lieu à l'anode." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const I = entier(5, 30) / 10, t = entier(10, 60);
    const Q = I * t * 60;
    return {
      titre: "Charge et électrons",
      enonce: `Un électrolyseur fonctionne pendant $${t}\\ \\mathrm{min}$ avec un courant $I = ${sci(I, 2)}\\ \\mathrm{A}$.`,
      questions: [
        { texte: "Durée en secondes :", reponse: res(t * 60, U.s), competence: "quantite", correction: `$${t} \\times 60 = ${t * 60}\\ \\mathrm{s}$.` },
        { texte: "Charge électrique :", reponse: res(Q, U.Cb), competence: "quantite", correction: `$Q = I\\,\\Delta t = ${sci(Q, 3)}\\ \\mathrm{C}$.` },
        { texte: "Quantité d'électrons :", reponse: res(Q / FARADAY, U.mol), competence: "quantite", correction: `$n = Q/F = ${sci(Q / FARADAY, 3)}\\ \\mathrm{mol}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const d = choix(DEPOTS), I = entier(5, 30) / 10, t = entier(10, 60);
    const ne = (I * t * 60) / FARADAY, m = (ne / d[2]) * d[3];
    return {
      titre: "Électrodéposition",
      enonce: `On dépose du ${d[0]} sur une pièce (cathode) à partir d'ions $\\mathrm{${d[1]}}$ ($M = ${sci(d[3], 3)}\\ \\mathrm{g\\cdot mol^{-1}}$), avec $I = ${sci(I, 2)}\\ \\mathrm{A}$ pendant $${t}\\ \\mathrm{min}$.`,
      questions: [
        { texte: "La pièce à recouvrir est reliée à la borne :", reponse: qcmMelange("−", "+"), competence: "electrodes", correction: "Les ions métalliques sont réduits à la cathode, reliée à la borne −." },
        { texte: "Quantité d'électrons échangés :", reponse: res(ne, U.mol), competence: "quantite", correction: `$n(e^-) = \\dfrac{I\\Delta t}{F} = ${sci(ne, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Masse de métal déposée :", reponse: res(m, U.g), competence: "quantite", correction: `$m = \\dfrac{n(e^-)}{${d[2]}} \\times M = ${sci(m, 3)}\\ \\mathrm{g}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const I = entier(10, 50) / 10, t = entier(1, 5);
    const ne = (I * t * 3600) / FARADAY, nH2 = ne / 2, nO2 = ne / 4, Vm = 24.0;
    return {
      titre: "Électrolyse de l'eau",
      enonce: `On électrolyse de l'eau : cathode $\\mathrm{2\\,H^+ + 2\\,e^- \\rightarrow H_2}$ ; anode $\\mathrm{2\\,H_2O \\rightarrow O_2 + 4\\,H^+ + 4\\,e^-}$. $I = ${sci(I, 2)}\\ \\mathrm{A}$ pendant $${t}\\ \\mathrm{h}$ ; $V_m = 24{,}0\\ \\mathrm{L\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Quantité d'électrons :", reponse: res(ne, U.mol), competence: "quantite", correction: `$n = \\dfrac{${sci(I, 2)} \\times ${t * 3600}}{9{,}65 \\times 10^4} = ${sci(ne, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Volume de dihydrogène :", reponse: res(nH2 * Vm, U.L), competence: "quantite", correction: `$n(\\mathrm{H_2}) = n(e^-)/2$ ; $V = ${sci(nH2 * Vm, 3)}\\ \\mathrm{L}$.` },
        { texte: "Volume de dioxygène :", reponse: res(nO2 * Vm, U.L), competence: "quantite", correction: `$n(\\mathrm{O_2}) = n(e^-)/4$ ; $V = ${sci(nO2 * Vm, 3)}\\ \\mathrm{L}$ (deux fois moins que $\\mathrm{H_2}$).` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const m = entier(10, 50) / 10, I = entier(1, 5), d = DEPOTS[0];
    const t = (m / d[3]) * 2 * FARADAY / I;
    return {
      titre: "Durée d'un cuivrage",
      enonce: `On veut déposer $${sci(m, 2)}\\ \\mathrm{g}$ de cuivre ($M = 63{,}5\\ \\mathrm{g\\cdot mol^{-1}}$, $\\mathrm{Cu^{2+} + 2\\,e^- \\rightarrow Cu}$) avec un courant de $${I}\\ \\mathrm{A}$.`,
      questions: [
        { texte: "Quantité de cuivre :", reponse: res(m / d[3], U.mol), competence: "quantite", correction: `$n = m/M = ${sci(m / d[3], 3)}\\ \\mathrm{mol}$.` },
        { texte: "Charge nécessaire :", reponse: res((m / d[3]) * 2 * FARADAY, U.Cb), competence: "quantite", correction: `$Q = 2nF = ${sci((m / d[3]) * 2 * FARADAY, 3)}\\ \\mathrm{C}$.` },
        { texte: "Durée (en min) :", reponse: res(t / 60, U.min), competence: "quantite", correction: `$\\Delta t = Q/I = ${sci(t, 3)}\\ \\mathrm{s} = ${sci(t / 60, 3)}\\ \\mathrm{min}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const cap = entier(20, 50) * 100, U0 = 3.7; // mAh, V
    const Q = cap * 3.6, E = Q * U0;
    return {
      titre: "Recharger un accumulateur lithium-ion",
      enonce: `Une batterie de téléphone a une capacité de $${cap}\\ \\mathrm{mA\\cdot h}$ sous $3{,}7\\ \\mathrm{V}$.`,
      questions: [
        { texte: "Pendant la recharge, la batterie se comporte comme :", reponse: qcmMelange("un électrolyseur", "une pile", "un résistor"), competence: "stockage", correction: "Le chargeur force la transformation inverse : électrolyseur." },
        { texte: "Charge stockée (en C) :", reponse: res(Q, U.Cb), competence: "quantite", correction: `$Q = ${cap} \\times 10^{-3} \\times 3\\,600 = ${sci(Q, 3)}\\ \\mathrm{C}$.` },
        { texte: "Énergie stockée (en J), $E = Q\\,U$ :", reponse: res(E, U.J), competence: "stockage", correction: `$E = ${sci(Q, 3)} \\times 3{,}7 = ${sci(E, 3)}\\ \\mathrm{J}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
