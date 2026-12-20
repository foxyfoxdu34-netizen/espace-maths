// Banque d'exercices interactifs : physique-chimie Terminale, Transferts thermiques.
import { entier, choix, qcmMelange, vraiFaux, expr } from "../outils.js";
import { res, sci, U, SIGMA_SB, touchesPhysique } from "../physique.js";

const competences = {
  modes: { libelle: "Modes de transfert : conduction, convection, rayonnement", partie: "Cours", titre: "1. Trois modes de transfert thermique" },
  flux: { libelle: "Flux thermique et résistance thermique", partie: "Cours", titre: "2. Flux thermique et résistance thermique" },
  terre: { libelle: "Bilan thermique de la Terre, effet de serre", partie: "Cours", titre: "3. Bilan thermique du système Terre-atmosphère" },
  newton: { libelle: "Loi de Newton, évolution de la température", partie: "Cours", titre: "4. Loi de Newton et évolution de la température" },
  equadiff: { libelle: "Établir et résoudre l'équation différentielle", partie: "Fiches méthodes", titre: "Modéliser le refroidissement (loi de Newton)" },
};

const automatismes = [
  () => {
    const dT = entier(5, 30), R = entier(1, 50) / 100;
    return { texte: `Une paroi de résistance thermique $R_{th} = ${sci(R, 2)}\\ \\mathrm{K\\cdot W^{-1}}$ sépare deux milieux dont les températures diffèrent de $${dT}\\ \\mathrm{K}$. Flux thermique ?`, reponse: res(dT / R, U.W), competence: "flux", correction: `$\\Phi = \\dfrac{\\Delta T}{R_{th}} = ${sci(dT / R, 3)}\\ \\mathrm{W}$.` };
  },
  () => {
    const e = entier(5, 30) / 100, lam = choix([[0.04, "laine de verre"], [1.0, "béton"], [0.15, "bois"], [0.8, "brique"]]), S = entier(5, 30);
    return { texte: `Mur en ${lam[1]} ($\\lambda = ${sci(lam[0], 2)}\\ \\mathrm{W\\cdot m^{-1}\\cdot K^{-1}}$), épaisseur $${sci(e * 100, 2)}\\ \\mathrm{cm}$, surface $${S}\\ \\mathrm{m^2}$. Résistance thermique $R_{th} = \\dfrac{e}{\\lambda S}$ ?`, reponse: res(e / (lam[0] * S), U.KW), competence: "flux", correction: `$R_{th} = \\dfrac{${sci(e, 2)}}{${sci(lam[0], 2)} \\times ${S}} = ${sci(e / (lam[0] * S), 3)}\\ \\mathrm{K\\cdot W^{-1}}$.` };
  },
  () => {
    const R1 = entier(1, 30) / 100, R2 = entier(1, 30) / 100;
    return { texte: `Deux couches de résistances $${sci(R1, 2)}$ et $${sci(R2, 2)}\\ \\mathrm{K\\cdot W^{-1}}$ sont accolées (en série). Résistance totale ?`, reponse: res(R1 + R2, U.KW), competence: "flux", correction: `En série, les résistances s'ajoutent : $${sci(R1 + R2, 3)}\\ \\mathrm{K\\cdot W^{-1}}$.` };
  },
  () => {
    const Phi = entier(50, 500), h = entier(1, 24);
    return { texte: `Une maison perd $${Phi}\\ \\mathrm{W}$ par ses murs pendant $${h}\\ \\mathrm{h}$. Énergie perdue (en J) ?`, reponse: res(Phi * h * 3600, U.J), competence: "flux", correction: `$Q = \\Phi\\,\\Delta t = ${Phi} \\times ${h * 3600} = ${sci(Phi * h * 3600, 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const T = entier(250, 320);
    return { texte: `Puissance surfacique rayonnée par un corps noir à $${T}\\ \\mathrm{K}$ ? ($\\sigma = 5{,}67 \\times 10^{-8}$ SI, loi de Stefan-Boltzmann)`, reponse: res(SIGMA_SB * T ** 4, U.Wm2), competence: "terre", correction: `$p = \\sigma T^4 = ${sci(SIGMA_SB * T ** 4, 3)}\\ \\mathrm{W\\cdot m^{-2}}$.` };
  },
  () => {
    const tau = entier(5, 60), Te = entier(15, 25), T0 = entier(60, 95);
    return { texte: `Loi de Newton : $T(t) = ${Te} + ${T0 - Te}\\,e^{-t/${tau}}$ (t en min, T en °C). Écrire $T(t)$ au clavier en fonction de $t$.`, reponse: expr(`${Te}+${T0 - Te}*e^(-t/${tau})`, `${Te} + ${T0 - Te}e^{-t/${tau}}`, ["t"]), competence: "equadiff", correction: `$T(t) = T_{ext} + (T_0 - T_{ext})e^{-t/\\tau}$ avec $\\tau = ${tau}\\ \\mathrm{min}$.` };
  },
  () => {
    const tau = entier(5, 60), Te = entier(15, 25), T0 = entier(60, 95), t = entier(5, 60);
    const T = Te + (T0 - Te) * Math.exp(-t / tau);
    return { texte: `Un café à $${T0}\\ \\mathrm{^{\\circ}C}$ refroidit dans une pièce à $${Te}\\ \\mathrm{^{\\circ}C}$ avec $\\tau = ${tau}\\ \\mathrm{min}$. Température au bout de $${t}\\ \\mathrm{min}$ ?`, reponse: res(T, U.C), competence: "newton", correction: `$T = ${Te} + ${T0 - Te}e^{-${t}/${tau}} = ${sci(T, 3)}\\ \\mathrm{^{\\circ}C}$.` };
  },
  () => {
    const m = entier(1, 5) / 10, c = 4180, h = entier(1, 10), S = entier(1, 10) / 100;
    return { texte: `Système incompressible de capacité $C = mc$ ($m = ${sci(m, 1)}\\ \\mathrm{kg}$, $c = 4\\,180$ SI), échangeant selon $\\Phi = hS(T_{ext} - T)$ avec $h = ${h}\\ \\mathrm{W\\cdot m^{-2}\\cdot K^{-1}}$, $S = ${sci(S, 2)}\\ \\mathrm{m^2}$. Temps caractéristique $\\tau = \\dfrac{mc}{hS}$ ?`, reponse: res((m * c) / (h * S), U.s), competence: "equadiff", correction: `$\\tau = \\dfrac{${sci(m * c, 3)}}{${sci(h * S, 2)}} = ${sci((m * c) / (h * S), 3)}\\ \\mathrm{s}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Le transfert thermique à travers une vitre se fait principalement par :", ["conduction", "convection", "rayonnement"], "modes"],
      ["L'air chaud qui monte au-dessus d'un radiateur illustre :", ["la convection", "la conduction", "le rayonnement"], "modes"],
      ["Le seul mode de transfert possible dans le vide est :", ["le rayonnement", "la conduction", "la convection"], "modes"],
      ["Si l'albédo de la Terre augmente, sa température moyenne :", ["diminue", "augmente", "ne change pas"], "terre"],
      ["L'effet de serre est dû à des gaz qui :", ["absorbent le rayonnement infrarouge émis par la Terre", "réfléchissent la lumière visible du Soleil", "produisent de la chaleur"], "terre"],
      ["Une grande résistance thermique correspond à :", ["un bon isolant", "un bon conducteur thermique", "un flux thermique élevé"], "flux"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const Ti = entier(18, 22), Te = entier(-5, 10), R = entier(5, 30) / 1000;
    const Phi = (Ti - Te) / R;
    return {
      titre: "Pertes par un mur",
      enonce: `Un mur sépare l'intérieur à $${Ti}\\ \\mathrm{^{\\circ}C}$ de l'extérieur à $${Te}\\ \\mathrm{^{\\circ}C}$. Sa résistance thermique vaut $${sci(R, 2)}\\ \\mathrm{K\\cdot W^{-1}}$.`,
      questions: [
        { texte: "Écart de température (en K) :", reponse: res(Ti - Te, U.K), competence: "flux", correction: `$\\Delta T = ${Ti - Te}\\ \\mathrm{K}$.` },
        { texte: "Flux thermique :", reponse: res(Phi, U.W), competence: "flux", correction: `$\\Phi = \\Delta T / R_{th} = ${sci(Phi, 3)}\\ \\mathrm{W}$, de l'intérieur vers l'extérieur.` },
        { texte: "Énergie perdue en 24 h (en kWh) :", reponse: res((Phi * 24) / 1000, "\\mathrm{kWh}"), competence: "flux", correction: `$${sci(Phi, 3)}\\ \\mathrm{W} \\times 24\\ \\mathrm{h} = ${sci((Phi * 24) / 1000, 3)}\\ \\mathrm{kWh}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const S = entier(10, 30), eb = 0.20, lb = 1.0, ei = entier(5, 20) / 100, li = 0.04;
    const Rb = eb / (lb * S), Ri = ei / (li * S);
    return {
      titre: "Isoler un mur",
      enonce: `Un mur de béton ($e = 20\\ \\mathrm{cm}$, $\\lambda = 1{,}0\\ \\mathrm{W\\cdot m^{-1}\\cdot K^{-1}}$) de $${S}\\ \\mathrm{m^2}$ est doublé par $${sci(ei * 100, 2)}\\ \\mathrm{cm}$ de laine de verre ($\\lambda = 0{,}040$). $R_{th} = e/(\\lambda S)$.`,
      questions: [
        { texte: "Résistance du béton :", reponse: res(Rb, U.KW), competence: "flux", correction: `$R_b = ${sci(Rb, 3)}\\ \\mathrm{K\\cdot W^{-1}}$.` },
        { texte: "Résistance de la laine de verre :", reponse: res(Ri, U.KW), competence: "flux", correction: `$R_i = ${sci(Ri, 3)}\\ \\mathrm{K\\cdot W^{-1}}$.` },
        { texte: "Rapport des flux sans et avec isolant :", reponse: res((Rb + Ri) / Rb, ""), competence: "flux", correction: `$\\dfrac{\\Phi_{sans}}{\\Phi_{avec}} = \\dfrac{R_b + R_i}{R_b} = ${sci((Rb + Ri) / Rb, 3)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const A = choix([0.30, 0.25, 0.35]), P = 342;
    const T = Math.pow(((1 - A) * P) / SIGMA_SB, 0.25);
    return {
      titre: "Température de la Terre sans effet de serre",
      enonce: `La Terre reçoit en moyenne $342\\ \\mathrm{W\\cdot m^{-2}}$ du Soleil ; son albédo vaut $${sci(A, 2)}$. Sans atmosphère absorbante, elle rayonne comme un corps noir ($\\sigma = 5{,}67 \\times 10^{-8}$ SI).`,
      questions: [
        { texte: "Puissance surfacique absorbée :", reponse: res((1 - A) * P, U.Wm2), competence: "terre", correction: `$(1 - A) \\times 342 = ${sci((1 - A) * P, 3)}\\ \\mathrm{W\\cdot m^{-2}}$.` },
        { texte: "Température d'équilibre (K) :", reponse: res(T, U.K), competence: "terre", correction: `$\\sigma T^4 = (1 - A)P$ donc $T = ${sci(T, 3)}\\ \\mathrm{K}$, soit environ $${Math.round(T - 273)}\\ \\mathrm{^{\\circ}C}$.` },
        { texte: "La température réelle (≈ 15 °C) est plus élevée à cause :", reponse: qcmMelange("de l'effet de serre", "de l'albédo", "de la convection seule"), competence: "terre", correction: "L'atmosphère absorbe une partie du rayonnement infrarouge et en renvoie vers le sol." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const Te = entier(15, 22), T0 = entier(70, 90), tau = entier(10, 40);
    const t12 = tau * Math.log(2);
    return {
      titre: "Refroidissement d'une tasse de thé",
      enonce: `La température du thé vérifie $\\dfrac{\\mathrm{d}T}{\\mathrm{d}t} + \\dfrac{T}{\\tau} = \\dfrac{T_{ext}}{\\tau}$ avec $T_{ext} = ${Te}\\ \\mathrm{^{\\circ}C}$, $\\tau = ${tau}\\ \\mathrm{min}$, $T(0) = ${T0}\\ \\mathrm{^{\\circ}C}$.`,
      questions: [
        { texte: "Expression de $T(t)$ ($t$ en min) :", reponse: expr(`${Te}+${T0 - Te}*e^(-t/${tau})`, `${Te} + ${T0 - Te}e^{-t/${tau}}`, ["t"]), competence: "equadiff", correction: `Solution : $T = T_{ext} + Ae^{-t/\\tau}$ ; $T(0) = ${T0}$ donne $A = ${T0 - Te}$.` },
        { texte: "Température limite :", reponse: res(Te, U.C), competence: "newton", correction: `$T \\to T_{ext} = ${Te}\\ \\mathrm{^{\\circ}C}$.` },
        { texte: `Date à laquelle l'écart avec l'extérieur est divisé par 2 :`, reponse: res(t12, U.min), competence: "equadiff", correction: `$e^{-t/\\tau} = \\dfrac{1}{2} \\iff t = \\tau\\ln 2 = ${sci(t12, 3)}\\ \\mathrm{min}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const m = entier(2, 10) / 10, c = 4180, h = entier(5, 15), S = entier(2, 6) / 100, Te = 20, T0 = entier(60, 90);
    const tau = (m * c) / (h * S), t = entier(10, 40) * 60;
    return {
      titre: "Modéliser le refroidissement (loi de Newton)",
      enonce: `Un récipient d'eau ($m = ${sci(m, 1)}\\ \\mathrm{kg}$, $c = 4\\,180\\ \\mathrm{J\\cdot kg^{-1}\\cdot K^{-1}}$) à $${T0}\\ \\mathrm{^{\\circ}C}$ échange avec l'air à $20\\ \\mathrm{^{\\circ}C}$ un flux $\\Phi = hS(T_{ext} - T)$ avec $h = ${h}\\ \\mathrm{W\\cdot m^{-2}\\cdot K^{-1}}$ et $S = ${sci(S, 2)}\\ \\mathrm{m^2}$.`,
      questions: [
        { texte: "Bilan : $mc\\dfrac{\\mathrm{d}T}{\\mathrm{d}t} = \\dots$", reponse: qcmMelange("$hS(T_{ext} - T)$", "$hS(T - T_{ext})$", "$hST$", "$0$"), competence: "newton", correction: "Premier principe : $\\dfrac{\\mathrm{d}U}{\\mathrm{d}t} = mc\\dfrac{\\mathrm{d}T}{\\mathrm{d}t} = \\Phi = hS(T_{ext} - T)$." },
        { texte: "Temps caractéristique $\\tau$ (en s) :", reponse: res(tau, U.s), competence: "equadiff", correction: `$\\tau = \\dfrac{mc}{hS} = ${sci(tau, 3)}\\ \\mathrm{s}$.` },
        { texte: `Température au bout de $${t / 60}\\ \\mathrm{min}$ :`, reponse: res(Te + (T0 - Te) * Math.exp(-t / tau), U.C), competence: "equadiff", correction: `$T = 20 + ${T0 - Te}e^{-${t}/${sci(tau, 3)}} = ${sci(Te + (T0 - Te) * Math.exp(-t / tau), 3)}\\ \\mathrm{^{\\circ}C}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
