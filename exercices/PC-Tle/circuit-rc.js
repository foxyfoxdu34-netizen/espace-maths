// Banque d'exercices interactifs : physique-chimie Terminale, Circuit RC.
import { entier, choix, qcmMelange, vraiFaux, expr } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  intensite: { libelle: "Intensité et débit de charges", partie: "Cours", titre: "1. Intensité d'un courant en régime variable" },
  condensateur: { libelle: "Condensateur : q = Cu, capacité", partie: "Cours", titre: "2. Comportement capacitif et condensateur" },
  charge: { libelle: "Charge d'un condensateur", partie: "Cours", titre: "3. Charge d'un condensateur" },
  decharge: { libelle: "Décharge d'un condensateur", partie: "Cours", titre: "4. Décharge du condensateur" },
  tau: { libelle: "Temps caractéristique, régimes", partie: "Cours", titre: "5. Temps caractéristique, régimes" },
  equadiff: { libelle: "Établir et résoudre l'équation d'un circuit RC", partie: "Fiches méthodes", titre: "Établir et résoudre l'équation d'un circuit RC" },
  mesure: { libelle: "Déterminer τ expérimentalement", partie: "Fiches méthodes", titre: "Déterminer " },
  capteurs: { libelle: "Capteurs capacitifs", partie: "Cours", titre: "6. Capteurs capacitifs" },
};

const R_ = [100, 220, 470, 1000, 2200, 4700, 10000], C_ = [1e-6, 2.2e-6, 4.7e-6, 10e-6, 47e-6, 100e-6];
const texR = (r) => (r >= 1000 ? `${sci(r / 1000, 2)}\\ \\mathrm{k\\Omega}` : `${r}\\ \\Omega`);
const texC = (c) => `${sci(c * 1e6, 2)}\\ \\mathrm{\\mu F}`;

const automatismes = [
  () => {
    const R = choix(R_), C = choix(C_);
    return { texte: `$R = ${texR(R)}$ et $C = ${texC(C)}$. Temps caractéristique $\\tau = RC$ (en ms) ?`, reponse: res(R * C * 1000, U.ms), competence: "tau", correction: `$\\tau = RC = ${sci(R, 3)} \\times ${sci(C, 2)} = ${sci(R * C, 3)}\\ \\mathrm{s} = ${sci(R * C * 1000, 3)}\\ \\mathrm{ms}$.` };
  },
  () => {
    const C = choix(C_), u = entier(1, 12);
    return { texte: `Un condensateur de $${texC(C)}$ est chargé sous $${u}\\ \\mathrm{V}$. Charge $q$ de son armature positive ?`, reponse: res(C * u, U.Cb), competence: "condensateur", correction: `$q = Cu = ${sci(C, 2)} \\times ${u} = ${sci(C * u, 3)}\\ \\mathrm{C}$.` };
  },
  () => {
    const dq = entier(1, 50) * 1e-6, dt = entier(1, 10) * 1e-3;
    return { texte: `La charge d'une armature augmente de $${sci(dq, 2)}\\ \\mathrm{C}$ en $${sci(dt * 1000, 2)}\\ \\mathrm{ms}$. Intensité moyenne (en mA) ?`, reponse: res((dq / dt) * 1000, U.mA), competence: "intensite", correction: `$i = \\dfrac{\\Delta q}{\\Delta t} = ${sci(dq / dt, 3)}\\ \\mathrm{A} = ${sci((dq / dt) * 1000, 3)}\\ \\mathrm{mA}$.` };
  },
  () => {
    const E = entier(2, 12), k = choix([1, 2, 3, 5]);
    return { texte: `Charge sous $E = ${E}\\ \\mathrm{V}$ : $u_C(t) = E(1 - e^{-t/\\tau})$. Valeur de $u_C$ à $t = ${k}\\tau$ ?`, reponse: res(E * (1 - Math.exp(-k)), U.V), competence: "charge", correction: `$u_C = ${E}(1 - e^{-${k}}) = ${sci(E * (1 - Math.exp(-k)), 3)}\\ \\mathrm{V}$${k === 1 ? " (63 % de E)" : k === 5 ? " (≈ E : régime permanent)" : ""}.` };
  },
  () => {
    const E = entier(2, 12), k = choix([1, 2, 3]);
    return { texte: `Décharge : $u_C(t) = U_0 e^{-t/\\tau}$ avec $U_0 = ${E}\\ \\mathrm{V}$. Valeur de $u_C$ à $t = ${k}\\tau$ ?`, reponse: res(E * Math.exp(-k), U.V), competence: "decharge", correction: `$u_C = ${E}e^{-${k}} = ${sci(E * Math.exp(-k), 3)}\\ \\mathrm{V}$${k === 1 ? " (37 % de U₀)" : ""}.` };
  },
  () => {
    const E = entier(2, 12), tau = choix([0.5, 1, 2, 5, 10]);
    return { texte: `Écrire $u_C(t)$ pour la charge sous $E = ${E}\\ \\mathrm{V}$ avec $\\tau = ${sci(tau, 1)}\\ \\mathrm{s}$ (variable $t$).`, reponse: expr(`${E}*(1-e^(-t/${tau}))`, `${E}\\left(1 - e^{-t/${sci(tau, 1)}}\\right)`, ["t"]), competence: "equadiff", correction: `Solution de $\\tau\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} + u_C = E$ avec $u_C(0) = 0$ : $u_C = ${E}(1 - e^{-t/${sci(tau, 1)}})$.` };
  },
  () => {
    const t63 = entier(2, 50), R = choix([1000, 2200, 4700, 10000]);
    return { texte: `Sur la courbe de charge, $u_C$ atteint 63 % de $E$ à $t = ${t63}\\ \\mathrm{ms}$. Avec $R = ${texR(R)}$, capacité (en µF) ?`, reponse: res(((t63 * 1e-3) / R) * 1e6, U.uF), competence: "mesure", correction: `$\\tau = ${t63}\\ \\mathrm{ms}$ et $C = \\tau/R = ${sci(((t63 * 1e-3) / R) * 1e6, 3)}\\ \\mathrm{\\mu F}$.` };
  },
  () => {
    const C = choix(C_), u = entier(1, 12);
    return { texte: `Énergie stockée dans un condensateur de $${texC(C)}$ chargé sous $${u}\\ \\mathrm{V}$ ($\\mathcal{E} = \\frac{1}{2}Cu^2$) ?`, reponse: res(0.5 * C * u * u, U.J), competence: "condensateur", correction: `$\\mathcal{E} = \\dfrac{1}{2} \\times ${sci(C, 2)} \\times ${u}^2 = ${sci(0.5 * C * u * u, 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const [t, b, cpt] = choix([
      ["En régime permanent (fin de charge), l'intensité dans le circuit RC est :", ["nulle", "maximale", "égale à E/R"], "tau"],
      ["Au début de la charge (u_C = 0), l'intensité vaut :", ["E/R", "0", "E·R"], "charge"],
      ["Si on double R, le temps caractéristique :", ["double", "est divisé par 2", "ne change pas"], "tau"],
      ["La tension aux bornes d'un condensateur :", ["est continue (pas de saut brusque)", "peut varier instantanément", "est toujours nulle"], "condensateur"],
      ["Un écran tactile capacitif détecte le doigt car :", ["la capacité change au contact", "la résistance devient nulle", "le doigt émet de la lumière"], "capteurs"],
      ["La capacité d'un condensateur plan augmente si :", ["la surface des armatures augmente", "les armatures s'éloignent", "la tension augmente"], "capteurs"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: cpt, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, w] = choix([
      ["On considère la charge terminée au bout d'environ 5τ.", true],
      ["Lors de la décharge, l'intensité garde le même sens que lors de la charge.", false],
      ["Pour un condensateur en convention récepteur, $i = C\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t}$.", true],
    ]);
    return { texte: t, reponse: vraiFaux(w), competence: /5τ/.test(t) ? "tau" : /décharge/.test(t) ? "decharge" : "condensateur", correction: w ? "Vrai." : "Faux : à la décharge le courant circule en sens inverse." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const R = choix(R_), C = choix(C_), E = entier(3, 12);
    const tau = R * C;
    return {
      titre: "Charge d'un condensateur",
      enonce: `Un condensateur de $${texC(C)}$, initialement déchargé, est chargé à travers $R = ${texR(R)}$ par une source idéale de tension $E = ${E}\\ \\mathrm{V}$.`,
      questions: [
        { texte: "Temps caractéristique (s) :", reponse: res(tau, U.s), competence: "tau", correction: `$\\tau = RC = ${sci(tau, 3)}\\ \\mathrm{s}$.` },
        { texte: "Tension en fin de charge :", reponse: res(E, U.V), competence: "charge", correction: `En régime permanent, $i = 0$ et $u_C = E = ${E}\\ \\mathrm{V}$.` },
        { texte: "Durée pratique de la charge ($5\\tau$, en s) :", reponse: res(5 * tau, U.s), competence: "tau", correction: `$5\\tau = ${sci(5 * tau, 3)}\\ \\mathrm{s}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const U0 = entier(5, 12), R = choix([1000, 4700, 10000]), C = choix([10e-6, 47e-6, 100e-6]);
    const tau = R * C, t = choix([0.5, 1, 2]) * tau;
    return {
      titre: "Décharge d'un condensateur",
      enonce: `Un condensateur ($${texC(C)}$) chargé sous $${U0}\\ \\mathrm{V}$ se décharge dans $R = ${texR(R)}$.`,
      questions: [
        { texte: "Intensité au début de la décharge (en mA, valeur absolue) :", reponse: res((U0 / R) * 1000, U.mA), competence: "decharge", correction: `$|i(0)| = U_0/R = ${sci((U0 / R) * 1000, 3)}\\ \\mathrm{mA}$.` },
        { texte: `Tension à $t = ${sci(t, 3)}\\ \\mathrm{s}$ :`, reponse: res(U0 * Math.exp(-t / tau), U.V), competence: "decharge", correction: `$u_C = U_0e^{-t/\\tau} = ${sci(U0 * Math.exp(-t / tau), 3)}\\ \\mathrm{V}$ ($\\tau = ${sci(tau, 3)}\\ \\mathrm{s}$).` },
        { texte: "Date à laquelle $u_C = U_0/2$ :", reponse: res(tau * Math.LN2, U.s), competence: "equadiff", correction: `$e^{-t/\\tau} = 1/2 \\iff t = \\tau\\ln 2 = ${sci(tau * Math.LN2, 3)}\\ \\mathrm{s}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const E = entier(3, 12), tau = choix([0.1, 0.2, 0.5, 1]);
    return {
      titre: "Établir l'équation de charge",
      enonce: `Circuit RC série alimenté par $E = ${E}\\ \\mathrm{V}$, $\\tau = RC = ${sci(tau, 1)}\\ \\mathrm{s}$, condensateur initialement déchargé. Loi des mailles : $E = Ri + u_C$ avec $i = C\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t}$.`,
      questions: [
        { texte: "L'équation différentielle s'écrit :", reponse: qcmMelange("$\\tau\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} + u_C = E$", "$\\tau\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} - u_C = E$", "$\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} + \\tau u_C = E$", "$\\tau\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} + u_C = 0$"), competence: "equadiff", correction: "$E = RC\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} + u_C$." },
        { texte: "Solution $u_C(t)$ (variable $t$) :", reponse: expr(`${E}*(1-e^(-t/${tau}))`, `${E}\\left(1 - e^{-t/${sci(tau, 1)}}\\right)`, ["t"]), competence: "equadiff", correction: `$u_C = E + Ae^{-t/\\tau}$ et $u_C(0) = 0$ donne $A = -E$ : $u_C = ${E}(1 - e^{-t/${sci(tau, 1)}})$.` },
        { texte: "Pente de la tangente à l'origine (V/s) :", reponse: res(E / tau, "\\mathrm{V\\cdot s^{-1}}"), competence: "mesure", correction: `$\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t}(0) = E/\\tau = ${sci(E / tau, 3)}\\ \\mathrm{V\\cdot s^{-1}}$ : la tangente coupe l'asymptote $u = E$ en $t = \\tau$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const R = choix([1000, 2200, 4700]), C = choix([10e-6, 22e-6, 47e-6]), E = 5;
    const tau = R * C;
    return {
      titre: "Mesurer une capacité inconnue",
      enonce: `Avec un microcontrôleur, on enregistre la charge d'un condensateur inconnu à travers $R = ${texR(R)}$ sous $E = 5{,}0\\ \\mathrm{V}$. La tension atteint $3{,}16\\ \\mathrm{V}$ à $t = ${sci(tau * 1000, 3)}\\ \\mathrm{ms}$.`,
      questions: [
        { texte: "Pourcentage de $E$ atteint :", reponse: res(63.2, "\\%", { abs: 0.3 }), competence: "mesure", correction: "$3{,}16/5{,}0 \\approx 63\\ \\%$ : on est à $t = \\tau$." },
        { texte: "Capacité (en µF) :", reponse: res(C * 1e6, U.uF), competence: "mesure", correction: `$C = \\tau/R = ${sci(C * 1e6, 3)}\\ \\mathrm{\\mu F}$.` },
        { texte: "Charge finale du condensateur (en C) :", reponse: res(C * E, U.Cb), competence: "condensateur", correction: `$q = CE = ${sci(C * E, 3)}\\ \\mathrm{C}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const S = entier(1, 10) / 10000, d = entier(5, 50) / 1e6, eps = 8.85e-12;
    const C = (eps * S) / d;
    return {
      titre: "Capteur capacitif (accéléromètre)",
      enonce: `Un capteur capacitif est un condensateur plan à air : $C = \\dfrac{\\varepsilon_0 S}{d}$ avec $\\varepsilon_0 = 8{,}85 \\times 10^{-12}\\ \\mathrm{F\\cdot m^{-1}}$, $S = ${sci(S * 1e4, 1)}\\ \\mathrm{cm^2}$, $d = ${sci(d * 1e6, 2)}\\ \\mathrm{\\mu m}$.`,
      questions: [
        { texte: "Capacité (en pF) :", reponse: res(C * 1e12, "\\mathrm{pF}"), competence: "capteurs", correction: `$C = \\dfrac{8{,}85 \\times 10^{-12} \\times ${sci(S, 1)}}{${sci(d, 2)}} = ${sci(C * 1e12, 3)}\\ \\mathrm{pF}$.` },
        { texte: "Si une accélération rapproche les armatures ($d$ divisé par 2), la capacité est :", reponse: qcmMelange("multipliée par 2", "divisée par 2", "inchangée"), competence: "capteurs", correction: "$C$ est inversement proportionnelle à $d$." },
        { texte: "Avec $R = 1{,}0\\ \\mathrm{M\\Omega}$, temps caractéristique (en µs) :", reponse: res(C * 1e6 * 1e6, "\\mathrm{\\mu s}"), competence: "tau", correction: `$\\tau = RC = ${sci(C * 1e6 * 1e6, 3)}\\ \\mathrm{\\mu s}$ : mesurer $\\tau$ permet de mesurer $C$, donc $d$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
