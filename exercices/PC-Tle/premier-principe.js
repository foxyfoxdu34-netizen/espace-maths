// Banque d'exercices interactifs : physique-chimie Terminale, Premier principe de la thermodynamique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  interne: { libelle: "Énergie interne, contributions microscopiques", partie: "Cours", titre: "1. Énergie interne d'un système" },
  principe: { libelle: "Premier principe : ΔU = W + Q", partie: "Cours", titre: "2. Premier principe de la thermodynamique" },
  capacite: { libelle: "Capacité thermique, ΔU = C ΔT", partie: "Cours", titre: "3. Système incompressible et capacité thermique" },
  bilan: { libelle: "Effectuer un bilan énergétique", partie: "Fiches méthodes", titre: "Effectuer un bilan d'énergie" },
  sens: { libelle: "Sens d'un transfert thermique", partie: "Cours", titre: "2. Premier principe de la thermodynamique" },
};

const C_EAU = 4180;
const SUBST = [["eau", 4180], ["aluminium", 897], ["cuivre", 385], ["fer", 449], ["huile", 2000]];

const automatismes = [
  () => {
    const W = entier(-500, 500), Q = entier(-500, 500);
    return { texte: `Un système reçoit un travail $W = ${W}\\ \\mathrm{J}$ et un transfert thermique $Q = ${Q}\\ \\mathrm{J}$. Variation de son énergie interne ?`, reponse: resEntier(W + Q, U.J), competence: "principe", correction: `$\\Delta U = W + Q = ${W} + (${Q}) = ${W + Q}\\ \\mathrm{J}$.` };
  },
  () => {
    const s = choix(SUBST), m = entier(1, 50) / 10, dT = entier(2, 60);
    return { texte: `Énergie pour chauffer $${sci(m, 2)}\\ \\mathrm{kg}$ de ${s[0]} ($c = ${s[1]}\\ \\mathrm{J\\cdot kg^{-1}\\cdot K^{-1}}$) de $${dT}\\ \\mathrm{K}$ ?`, reponse: res(m * s[1] * dT, U.J), competence: "capacite", correction: `$\\Delta U = mc\\Delta T = ${sci(m, 2)} \\times ${s[1]} \\times ${dT} = ${sci(m * s[1] * dT, 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const m = entier(1, 20) / 10, t1 = entier(10, 30), t2 = entier(40, 90);
    return { texte: `On chauffe $${sci(m, 2)}\\ \\mathrm{kg}$ d'eau ($c = 4\\,180\\ \\mathrm{J\\cdot kg^{-1}\\cdot K^{-1}}$) de $${t1}$ à $${t2}\\ \\mathrm{^{\\circ}C}$. Énergie reçue (en kJ) ?`, reponse: res((m * C_EAU * (t2 - t1)) / 1000, U.kJ), competence: "capacite", correction: `$Q = mc(\\theta_f - \\theta_i) = ${sci((m * C_EAU * (t2 - t1)) / 1000, 3)}\\ \\mathrm{kJ}$ (un écart de 1 °C vaut un écart de 1 K).` };
  },
  () => {
    const m = entier(1, 10) / 10, s = choix(SUBST);
    return { texte: `Capacité thermique d'un bloc de ${s[0]} de $${sci(m, 1)}\\ \\mathrm{kg}$ ($c = ${s[1]}\\ \\mathrm{J\\cdot kg^{-1}\\cdot K^{-1}}$) ?`, reponse: res(m * s[1], U.JK), competence: "capacite", correction: `$C = mc = ${sci(m * s[1], 3)}\\ \\mathrm{J\\cdot K^{-1}}$.` };
  },
  () => {
    const P = entier(5, 30) * 100, m = entier(5, 20) / 10, dT = entier(20, 80);
    return { texte: `Une bouilloire de $${P}\\ \\mathrm{W}$ chauffe $${sci(m, 2)}\\ \\mathrm{kg}$ d'eau de $${dT}\\ \\mathrm{K}$ (pertes négligées). Durée ?`, reponse: res((m * C_EAU * dT) / P, U.s), competence: "bilan", correction: `$P\\Delta t = mc\\Delta T$ donc $\\Delta t = \\dfrac{${sci(m, 2)} \\times 4\\,180 \\times ${dT}}{${P}} = ${sci((m * C_EAU * dT) / P, 3)}\\ \\mathrm{s}$.` };
  },
  () => {
    const Q = entier(5, 80) * 1000, m = entier(1, 10) / 10, s = choix(SUBST);
    return { texte: `Un bloc de ${s[0]} ($${sci(m, 1)}\\ \\mathrm{kg}$, $c = ${s[1]}$ SI) reçoit $${sci(Q, 2)}\\ \\mathrm{J}$. Élévation de température ?`, reponse: res(Q / (m * s[1]), U.K), competence: "capacite", correction: `$\\Delta T = \\dfrac{Q}{mc} = ${sci(Q / (m * s[1]), 3)}\\ \\mathrm{K}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Un transfert thermique spontané a lieu :", ["du corps chaud vers le corps froid", "du corps froid vers le corps chaud", "dans les deux sens également"], "sens"],
      ["L'énergie interne d'un système est liée :", ["à l'agitation et aux interactions de ses entités microscopiques", "à sa vitesse d'ensemble", "à son altitude"], "interne"],
      ["Par convention, $W > 0$ signifie que le système :", ["reçoit du travail", "fournit du travail", "ne reçoit rien"], "principe"],
      ["Un système incompressible qui refroidit a :", ["ΔU < 0", "ΔU > 0", "ΔU = 0"], "capacite"],
      ["Le premier principe exprime :", ["la conservation de l'énergie", "le sens des transferts", "la conservation de la température"], "principe"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const m1 = entier(1, 5) / 10, t1 = entier(60, 90), m2 = entier(1, 5) / 10, t2 = entier(10, 25);
    const tf = (m1 * t1 + m2 * t2) / (m1 + m2);
    return { texte: `On mélange $${sci(m1, 1)}\\ \\mathrm{kg}$ d'eau à $${t1}\\ \\mathrm{^{\\circ}C}$ et $${sci(m2, 1)}\\ \\mathrm{kg}$ d'eau à $${t2}\\ \\mathrm{^{\\circ}C}$ (calorimètre parfait). Température finale ?`, reponse: res(tf, U.C), competence: "bilan", correction: `$m_1c(\\theta_f - ${t1}) + m_2c(\\theta_f - ${t2}) = 0$ donc $\\theta_f = \\dfrac{m_1\\theta_1 + m_2\\theta_2}{m_1 + m_2} = ${sci(tf, 3)}\\ \\mathrm{^{\\circ}C}$.` };
  },
  () => {
    const [t, v] = choix([
      ["Si un système est isolé, son énergie interne est constante.", true],
      ["La température et le transfert thermique désignent la même grandeur.", false],
      ["Pour un solide ou un liquide, $\\Delta U = C\\Delta T$.", true],
      ["Frotter deux mains l'une contre l'autre les échauffe par travail.", true],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: /C\\Delta T/.test(t) ? "capacite" : "principe", correction: v ? "Vrai." : "Faux : la température est une grandeur d'état, le transfert thermique est une énergie échangée." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const m = entier(5, 20) / 10, t1 = entier(10, 20), P = entier(10, 25) * 100;
    const Q = m * C_EAU * (100 - t1);
    return {
      titre: "Chauffer de l'eau",
      enonce: `On chauffe $${sci(m, 2)}\\ \\mathrm{kg}$ d'eau de $${t1}\\ \\mathrm{^{\\circ}C}$ jusqu'à $100\\ \\mathrm{^{\\circ}C}$ avec une plaque de $${P}\\ \\mathrm{W}$. $c = 4\\,180\\ \\mathrm{J\\cdot kg^{-1}\\cdot K^{-1}}$.`,
      questions: [
        { texte: "Variation de température (en K) :", reponse: res(100 - t1, U.K), competence: "capacite", correction: `$\\Delta T = ${100 - t1}\\ \\mathrm{K}$.` },
        { texte: "Énergie reçue par l'eau :", reponse: res(Q, U.J), competence: "capacite", correction: `$Q = mc\\Delta T = ${sci(Q, 3)}\\ \\mathrm{J}$.` },
        { texte: "Durée minimale de chauffage (en min) :", reponse: res(Q / P / 60, U.min), competence: "bilan", correction: `$\\Delta t = Q/P = ${sci(Q / P, 3)}\\ \\mathrm{s} = ${sci(Q / P / 60, 3)}\\ \\mathrm{min}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const W = entier(1, 9) * 100, Q = -entier(1, 9) * 100;
    return {
      titre: "Compression d'un gaz",
      enonce: `On comprime un gaz : il reçoit un travail de $${W}\\ \\mathrm{J}$ et cède $${-Q}\\ \\mathrm{J}$ par transfert thermique au milieu extérieur.`,
      questions: [
        { texte: "Valeur algébrique de $Q$ :", reponse: resEntier(Q, U.J), competence: "principe", correction: `Le système cède de l'énergie : $Q = ${Q}\\ \\mathrm{J}$.` },
        { texte: "$\\Delta U$ :", reponse: resEntier(W + Q, U.J), competence: "principe", correction: `$\\Delta U = W + Q = ${W + Q}\\ \\mathrm{J}$.` },
        { texte: "La température du gaz :", reponse: W + Q > 0 ? qcmMelange("augmente", "diminue", "reste constante") : W + Q < 0 ? qcmMelange("diminue", "augmente", "reste constante") : qcmMelange("reste constante", "augmente", "diminue"), competence: "interne", correction: W + Q > 0 ? "$\\Delta U > 0$ : l'agitation microscopique augmente." : W + Q < 0 ? "$\\Delta U < 0$ : la température diminue." : "$\\Delta U = 0$." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const s = choix(SUBST.filter((x) => x[0] !== "eau" && x[0] !== "huile")), ms = entier(1, 5) / 10, ts = entier(80, 100), me = entier(2, 5) / 10, te = entier(15, 22);
    const tf = (ms * s[1] * ts + me * C_EAU * te) / (ms * s[1] + me * C_EAU);
    return {
      titre: "Méthode des mélanges",
      enonce: `On plonge un bloc de ${s[0]} ($${sci(ms, 1)}\\ \\mathrm{kg}$, $c = ${s[1]}$ SI) à $${ts}\\ \\mathrm{^{\\circ}C}$ dans $${sci(me, 1)}\\ \\mathrm{kg}$ d'eau à $${te}\\ \\mathrm{^{\\circ}C}$, dans un calorimètre parfaitement isolé.`,
      questions: [
        { texte: "Somme des transferts thermiques reçus par le bloc et l'eau :", reponse: res(0, U.J, { abs: 1e-6 }), competence: "bilan", correction: "Système {bloc + eau} isolé : $Q_{bloc} + Q_{eau} = 0$." },
        { texte: "Température finale :", reponse: res(tf, U.C), competence: "bilan", correction: `$\\theta_f = \\dfrac{m_sc_s\\theta_s + m_ec_e\\theta_e}{m_sc_s + m_ec_e} = ${sci(tf, 3)}\\ \\mathrm{^{\\circ}C}$.` },
        { texte: "Énergie cédée par le bloc (en J, valeur positive) :", reponse: res(ms * s[1] * (ts - tf), U.J), competence: "capacite", correction: `$m_sc_s(\\theta_s - \\theta_f) = ${sci(ms * s[1] * (ts - tf), 3)}\\ \\mathrm{J}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const m = entier(800, 1500), v = entier(15, 35), mf = entier(5, 15), c = 450;
    const Ec = 0.5 * m * v * v, dT = Ec / (mf * c);
    return {
      titre: "Échauffement des freins",
      enonce: `Une voiture de $${m}\\ \\mathrm{kg}$ roulant à $${v}\\ \\mathrm{m\\cdot s^{-1}}$ freine jusqu'à l'arrêt. On suppose que toute l'énergie cinétique est convertie en énergie interne des disques de frein (masse totale $${mf}\\ \\mathrm{kg}$, $c = 450\\ \\mathrm{J\\cdot kg^{-1}\\cdot K^{-1}}$).`,
      questions: [
        { texte: "Énergie cinétique initiale :", reponse: res(Ec, U.J), competence: "bilan", correction: `$E_c = \\dfrac{1}{2}mv^2 = ${sci(Ec, 3)}\\ \\mathrm{J}$.` },
        { texte: "Élévation de température des disques :", reponse: res(dT, U.K), competence: "capacite", correction: `$\\Delta T = \\dfrac{E_c}{m_fc} = ${sci(dT, 3)}\\ \\mathrm{K}$.` },
        { texte: "Le transfert d'énergie vers les disques se fait par :", reponse: qcmMelange("travail des forces de frottement", "rayonnement", "convection"), competence: "principe", correction: "Les forces de frottement travaillent : l'énergie cinétique devient de l'énergie interne." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const m = entier(10, 50) / 100, ti = entier(-20, -5), L = 3.34e5, cg = 2100;
    const Q = m * cg * (0 - ti) + m * L + m * C_EAU * 20;
    return {
      titre: "Fondre un glaçon",
      enonce: `On veut transformer $${sci(m, 2)}\\ \\mathrm{kg}$ de glace à $${ti}\\ \\mathrm{^{\\circ}C}$ en eau liquide à $20\\ \\mathrm{^{\\circ}C}$. $c_{glace} = 2\\,100$, $c_{eau} = 4\\,180\\ \\mathrm{J\\cdot kg^{-1}\\cdot K^{-1}}$ ; énergie de fusion $L = 3{,}34 \\times 10^5\\ \\mathrm{J\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Énergie pour amener la glace à $0\\ \\mathrm{^{\\circ}C}$ :", reponse: res(m * cg * -ti, U.J), competence: "capacite", correction: `$mc_g\\Delta T = ${sci(m * cg * -ti, 3)}\\ \\mathrm{J}$.` },
        { texte: "Énergie pour la fusion :", reponse: res(m * L, U.J), competence: "bilan", correction: `$mL = ${sci(m * L, 3)}\\ \\mathrm{J}$.` },
        { texte: "Énergie totale nécessaire :", reponse: res(Q, U.J), competence: "bilan", correction: `On ajoute le chauffage de l'eau de 0 à 20 °C ($${sci(m * C_EAU * 20, 3)}\\ \\mathrm{J}$) : $Q = ${sci(Q, 3)}\\ \\mathrm{J}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
