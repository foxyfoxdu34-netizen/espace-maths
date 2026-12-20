// Banque d'exercices interactifs : physique-chimie Terminale, Décroissance radioactive.
import { entier, choix, qcmMelange, vraiFaux, expr } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  noyau: { libelle: "Composition d'un noyau, isotopes, diagramme (N,Z)", partie: "Cours", titre: "1. Stabilité des noyaux et diagramme" },
  equation: { libelle: "Équation d'une réaction nucléaire, lois de conservation", partie: "Fiches méthodes", titre: "Écrire l'équation d'une désintégration" },
  loi: { libelle: "Loi de décroissance radioactive", partie: "Cours", titre: "3. Loi de décroissance radioactive" },
  demivie: { libelle: "Constante radioactive et temps de demi-vie", partie: "Cours", titre: "3. Loi de décroissance radioactive" },
  activite: { libelle: "Activité d'un échantillon", partie: "Cours", titre: "4. Activité" },
  datation: { libelle: "Datation par radioactivité", partie: "Fiches méthodes", titre: "Calculer une durée avec la loi de décroissance" },
};

// [symbole, Z, A, type, symbole fils, demi-vie (texte), demi-vie en années ou null]
const NOYAUX = [
  ["C", 6, 14, "β⁻", "N", "5\\,730 ans", 5730], ["I", 53, 131, "β⁻", "Xe", "8{,}0 jours", null], ["Co", 27, 60, "β⁻", "Ni", "5{,}27 ans", 5.27],
  ["U", 92, 238, "α", "Th", "4{,}47 \\times 10^9 ans", 4.47e9], ["Ra", 88, 226, "α", "Rn", "1\\,600 ans", 1600], ["Po", 84, 210, "α", "Pb", "138 jours", null],
  ["F", 9, 18, "β⁺", "O", "110 min", null], ["Sr", 38, 90, "β⁻", "Y", "28{,}8 ans", 28.8], ["Am", 95, 241, "α", "Np", "432 ans", 432],
];
const fils = (n) => (n[3] === "α" ? [n[1] - 2, n[2] - 4] : n[3] === "β⁻" ? [n[1] + 1, n[2]] : [n[1] - 1, n[2]]);
const nuc = (s, Z, A) => `{}^{${A}}_{${Z}}\\mathrm{${s}}`;
const PART = { "α": "{}^{4}_{2}\\mathrm{He}", "β⁻": "{}^{\\;0}_{-1}\\mathrm{e}", "β⁺": "{}^{0}_{1}\\mathrm{e}" };

const automatismes = [
  () => {
    const n = choix(NOYAUX);
    return { texte: `Combien de neutrons contient le noyau $${nuc(n[0], n[1], n[2])}$ ?`, reponse: resEntier(n[2] - n[1]), competence: "noyau", correction: `$N = A - Z = ${n[2]} - ${n[1]} = ${n[2] - n[1]}$.` };
  },
  () => {
    const n = choix(NOYAUX), [Z, A] = fils(n);
    return { texte: `$${nuc(n[0], n[1], n[2])}$ est radioactif ${n[3]}. Nombre de masse du noyau fils ?`, reponse: resEntier(A), competence: "equation", correction: `$${nuc(n[0], n[1], n[2])} \\rightarrow ${nuc(n[4], Z, A)} + ${PART[n[3]]}$ (conservation de $A$ et de $Z$).` };
  },
  () => {
    const n = choix(NOYAUX), [Z, A] = fils(n);
    return { texte: `$${nuc(n[0], n[1], n[2])}$ est radioactif ${n[3]}. Numéro atomique du noyau fils ?`, reponse: resEntier(Z), competence: "equation", correction: `$${nuc(n[0], n[1], n[2])} \\rightarrow ${nuc(n[4], Z, A)} + ${PART[n[3]]}$.` };
  },
  () => {
    const n = choix(NOYAUX), [Z, A] = fils(n);
    return { texte: `$${nuc(n[0], n[1], n[2])} \\rightarrow ${nuc(n[4], Z, A)} + {}^{A'}_{Z'}\\mathrm{X}$. Quel est le type de radioactivité ?`, reponse: qcmMelange(n[3], ...["α", "β⁻", "β⁺"].filter((x) => x !== n[3])), competence: "equation", correction: `Conservation : $A' = ${n[2] - A}$, $Z' = ${n[1] - Z}$ : la particule émise est $${PART[n[3]]}$, radioactivité ${n[3]}.` };
  },
  () => {
    const t = entier(2, 60);
    return { texte: `Un noyau a une demi-vie de $${t}\\ \\mathrm{jours}$. Constante radioactive $\\lambda$ (en $\\mathrm{jour^{-1}}$) ?`, reponse: res(Math.LN2 / t, "\\mathrm{jour^{-1}}"), competence: "demivie", correction: `$\\lambda = \\dfrac{\\ln 2}{t_{1/2}} = \\dfrac{\\ln 2}{${t}} = ${sci(Math.LN2 / t, 3)}\\ \\mathrm{jour^{-1}}$.` };
  },
  () => {
    const k = choix([2, 3, 4, 5]);
    return { texte: `Au bout de $${k}$ demi-vies, quelle fraction des noyaux initiaux reste-t-il ? (donner un nombre décimal)`, reponse: res(1 / 2 ** k, "", { n: 5, rel: 1e-6 }), competence: "demivie", correction: `$N = N_0 / 2^{${k}} = N_0 / ${2 ** k}$, soit $${sci(1 / 2 ** k, 4)}$.` };
  },
  () => {
    const N = entier(11, 99) / 10 * 10 ** entier(12, 18), t = entier(2, 30);
    const lam = Math.LN2 / (t * 86400);
    return { texte: `Un échantillon contient $N = ${sci(N, 2)}$ noyaux de demi-vie $${t}$ jours. Activité en becquerels ?`, reponse: res(lam * N, U.Bq), competence: "activite", correction: `$\\lambda = \\dfrac{\\ln 2}{${t} \\times 86\\,400} = ${sci(lam, 3)}\\ \\mathrm{s^{-1}}$ ; $A = \\lambda N = ${sci(lam * N, 3)}\\ \\mathrm{Bq}$.` };
  },
  () => {
    const N0 = entier(2, 9) * 10 ** entier(6, 9), lam = entier(5, 40) / 1000;
    return { texte: `Écrire $N(t)$ pour $N_0 = ${sci(N0, 1)}$ et $\\lambda = ${sci(lam, 2)}\\ \\mathrm{s^{-1}}$ (variable $t$).`, reponse: expr(`${N0}*e^(-${lam}*t)`, `${sci(N0, 1)}\\,e^{-${sci(lam, 2)}t}`, ["t"]), competence: "loi", correction: `Solution de $\\dfrac{\\mathrm{d}N}{\\mathrm{d}t} = -\\lambda N$ : $N(t) = N_0 e^{-\\lambda t} = ${sci(N0, 1)}\\,e^{-${sci(lam, 2)}t}$.` };
  },
  () => {
    const r = entier(10, 90) / 100;
    return { texte: `Un bois ancien n'a plus que $${Math.round(r * 100)}\\ \\%$ du carbone 14 d'un bois vivant ($t_{1/2} = 5\\,730$ ans). Âge ?`, reponse: res((-Math.log(r) * 5730) / Math.LN2, U.ans), competence: "datation", correction: `$t = \\dfrac{t_{1/2}}{\\ln 2}\\ln\\dfrac{N_0}{N} = \\dfrac{5\\,730}{\\ln 2}\\ln\\dfrac{1}{${sci(r, 2)}} = ${sci((-Math.log(r) * 5730) / Math.LN2, 3)}$ ans.` };
  },
  () => {
    const [t, v, c] = choix([
      ["La désintégration d'un noyau donné est un phénomène aléatoire.", true, "loi"],
      ["La demi-vie dépend de la quantité initiale de noyaux.", false, "demivie"],
      ["Un noyau situé au-dessus de la vallée de stabilité (trop de neutrons) est plutôt émetteur β⁻.", true, "noyau"],
      ["Des isotopes ont le même nombre de neutrons.", false, "noyau"],
      ["L'activité d'un échantillon diminue avec le temps.", true, "activite"],
      ["Le plomb est un bon matériau pour se protéger des rayonnements γ.", true, "activite"],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: v ? "Vrai." : "Faux : la demi-vie ne dépend que du noyau ; des isotopes ont le même nombre de protons (même Z) et des nombres de neutrons différents." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const n = choix(NOYAUX), [Z, A] = fils(n);
    return {
      titre: "Équation d'une désintégration",
      enonce: `Le noyau $${nuc(n[0], n[1], n[2])}$ est radioactif ${n[3]} et donne un noyau de ${n[4]}.`,
      questions: [
        { texte: "Nombre de protons du noyau père :", reponse: resEntier(n[1]), competence: "noyau", correction: `$Z = ${n[1]}$.` },
        { texte: "Nombre de masse du noyau fils :", reponse: resEntier(A), competence: "equation", correction: `$${nuc(n[0], n[1], n[2])} \\rightarrow ${nuc(n[4], Z, A)} + ${PART[n[3]]}$.` },
        { texte: "Numéro atomique du noyau fils :", reponse: resEntier(Z), competence: "equation", correction: `Conservation de la charge : $Z = ${Z}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const t = entier(2, 20), N0 = entier(2, 9) * 1e10, k = choix([2, 3]);
    return {
      titre: "Demi-vie et nombre de noyaux",
      enonce: `Un échantillon contient $N_0 = ${sci(N0, 1)}$ noyaux d'un isotope de demi-vie $${t}\\ \\mathrm{h}$.`,
      questions: [
        { texte: `Nombre de noyaux restants après $${k * t}\\ \\mathrm{h}$ :`, reponse: res(N0 / 2 ** k, ""), competence: "demivie", correction: `$${k * t}\\ \\mathrm{h} = ${k}\\,t_{1/2}$ : $N = N_0/2^{${k}} = ${sci(N0 / 2 ** k, 3)}$.` },
        { texte: "Constante radioactive (en $\\mathrm{h^{-1}}$) :", reponse: res(Math.LN2 / t, "\\mathrm{h^{-1}}"), competence: "demivie", correction: `$\\lambda = \\ln 2 / ${t} = ${sci(Math.LN2 / t, 3)}\\ \\mathrm{h^{-1}}$.` },
        { texte: "Nombre de noyaux restants après $1\\ \\mathrm{h}$ :", reponse: res(N0 * Math.exp(-Math.LN2 / t), ""), competence: "loi", correction: `$N = N_0 e^{-\\lambda \\times 1} = ${sci(N0 * Math.exp(-Math.LN2 / t), 3)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const A0 = entier(20, 90) * 1e6, t12 = 8.0, d = entier(3, 20);
    const A = A0 * Math.exp((-Math.LN2 * d) / t12);
    return {
      titre: "Iode 131 en médecine nucléaire",
      enonce: `Un patient reçoit une dose d'iode 131 ($t_{1/2} = 8{,}0$ jours) d'activité $A_0 = ${sci(A0, 2)}\\ \\mathrm{Bq}$.`,
      questions: [
        { texte: `Activité au bout de $${d}$ jours :`, reponse: res(A, U.Bq), competence: "activite", correction: `$A = A_0 e^{-\\lambda t} = ${sci(A0, 2)} \\times e^{-\\frac{\\ln 2}{8{,}0} \\times ${d}} = ${sci(A, 3)}\\ \\mathrm{Bq}$.` },
        { texte: "Nombre initial de noyaux d'iode 131 :", reponse: res(A0 / (Math.LN2 / (t12 * 86400)), ""), competence: "activite", correction: `$N_0 = A_0/\\lambda$ avec $\\lambda = \\dfrac{\\ln 2}{8{,}0 \\times 86\\,400} = ${sci(Math.LN2 / (t12 * 86400), 3)}\\ \\mathrm{s^{-1}}$ : $N_0 = ${sci(A0 / (Math.LN2 / (t12 * 86400)), 3)}$.` },
        { texte: "Durée (en jours) pour que l'activité soit divisée par 10 :", reponse: res((t12 * Math.log(10)) / Math.LN2, U.j), competence: "loi", correction: `$e^{-\\lambda t} = 0{,}1 \\iff t = \\dfrac{t_{1/2}\\ln 10}{\\ln 2} = ${sci((t12 * Math.log(10)) / Math.LN2, 3)}$ jours.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const A0 = 13.6, A = entier(30, 120) / 10; // désintégrations par min et par g
    const t = (5730 / Math.LN2) * Math.log(A0 / A);
    return {
      titre: "Datation au carbone 14",
      enonce: `Le carbone d'un organisme vivant a une activité de $13{,}6$ désintégrations par minute et par gramme. Un fragment de charbon de bois préhistorique a une activité de $${sci(A, 2)}$ ; $t_{1/2}(\\mathrm{^{14}C}) = 5\\,730$ ans.`,
      questions: [
        { texte: "Constante radioactive du carbone 14 (en $\\mathrm{an^{-1}}$) :", reponse: res(Math.LN2 / 5730, U.an1), competence: "demivie", correction: `$\\lambda = \\ln 2 / 5\\,730 = ${sci(Math.LN2 / 5730, 3)}\\ \\mathrm{an^{-1}}$.` },
        { texte: "Âge du fragment :", reponse: res(t, U.ans), competence: "datation", correction: `$t = \\dfrac{1}{\\lambda}\\ln\\dfrac{A_0}{A} = ${sci(t, 3)}$ ans.` },
        { texte: "Cette méthode convient pour des âges jusqu'à environ :", reponse: qcmMelange("50 000 ans", "500 ans", "5 milliards d'années", "100 ans"), competence: "datation", correction: "Au-delà d'une dizaine de demi-vies, l'activité est trop faible pour être mesurée : environ 50 000 ans." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const lam = entier(5, 30) / 1000, N0 = entier(2, 9) * 1e8, t = entier(30, 150);
    return {
      titre: "Établir la loi de décroissance",
      enonce: `Le nombre de noyaux vérifie $\\dfrac{\\mathrm{d}N}{\\mathrm{d}t} = -\\lambda N$ avec $\\lambda = ${sci(lam, 2)}\\ \\mathrm{s^{-1}}$ et $N(0) = ${sci(N0, 1)}$.`,
      questions: [
        { texte: "Expression de $N(t)$ (variable $t$) :", reponse: expr(`${N0}*e^(-${lam}*t)`, `${sci(N0, 1)}\\,e^{-${sci(lam, 2)}t}`, ["t"]), competence: "loi", correction: `Les solutions de $y' = -\\lambda y$ sont $Ce^{-\\lambda t}$ ; avec $N(0) = N_0$ : $N(t) = ${sci(N0, 1)}\\,e^{-${sci(lam, 2)}t}$.` },
        { texte: `$N$ à $t = ${t}\\ \\mathrm{s}$ :`, reponse: res(N0 * Math.exp(-lam * t), ""), competence: "loi", correction: `$N = ${sci(N0 * Math.exp(-lam * t), 3)}$.` },
        { texte: "Temps de demi-vie :", reponse: res(Math.LN2 / lam, U.s), competence: "demivie", correction: `$N_0 e^{-\\lambda t_{1/2}} = N_0/2 \\iff t_{1/2} = \\ln 2/\\lambda = ${sci(Math.LN2 / lam, 3)}\\ \\mathrm{s}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
