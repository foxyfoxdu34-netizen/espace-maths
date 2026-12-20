// Banque d'exercices interactifs : physique-chimie Terminale, Modèle du gaz parfait.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, R_GAZ, N_A, touchesPhysique } from "../physique.js";

const competences = {
  grandeurs: { libelle: "Grandeurs macroscopiques et échelle microscopique", partie: "Cours", titre: "1. Grandeurs macroscopiques et échelle microscopique" },
  temperature: { libelle: "Température absolue (kelvin)", partie: "Cours", titre: "1. Grandeurs macroscopiques et échelle microscopique" },
  etat: { libelle: "Équation d'état du gaz parfait", partie: "Cours", titre: "2. Modèle et équation d'état du gaz parfait" },
  exploiter: { libelle: "Exploiter l'équation d'état", partie: "Fiches méthodes", titre: "Exploiter l'équation d'état" },
  limites: { libelle: "Limites du modèle du gaz parfait", partie: "Cours", titre: "3. Limites du modèle" },
};

const R = R_GAZ;

const automatismes = [
  () => {
    const c = entier(-40, 120);
    return { texte: `Convertir $${c}\\ \\mathrm{^{\\circ}C}$ en kelvins.`, reponse: res(c + 273.15, U.K, { abs: 0.2 }), competence: "temperature", correction: `$T = \\theta + 273{,}15 = ${sci(c + 273.15, 5)}\\ \\mathrm{K}$.` };
  },
  () => {
    const n = entier(1, 50) / 10, T = entier(270, 400), V = entier(1, 50); // L
    return { texte: `$n = ${sci(n, 2)}\\ \\mathrm{mol}$ de gaz parfait à $T = ${T}\\ \\mathrm{K}$ dans $V = ${V}\\ \\mathrm{L}$. Pression ? ($R = 8{,}314$ SI)`, reponse: res((n * R * T) / (V * 1e-3), U.Pa), competence: "etat", correction: `$P = \\dfrac{nRT}{V} = \\dfrac{${sci(n, 2)} \\times 8{,}314 \\times ${T}}{${sci(V * 1e-3, 2)}} = ${sci((n * R * T) / (V * 1e-3), 3)}\\ \\mathrm{Pa}$ (V en $\\mathrm{m^3}$ !).` };
  },
  () => {
    const P = entier(90, 300) * 1000, T = entier(270, 400), V = entier(1, 50);
    return { texte: `Gaz parfait : $P = ${sci(P, 3)}\\ \\mathrm{Pa}$, $V = ${V}\\ \\mathrm{L}$, $T = ${T}\\ \\mathrm{K}$. Quantité de matière ?`, reponse: res((P * V * 1e-3) / (R * T), U.mol), competence: "etat", correction: `$n = \\dfrac{PV}{RT} = ${sci((P * V * 1e-3) / (R * T), 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const P1 = entier(1, 5) * 1e5, V1 = entier(2, 20), V2 = entier(1, 30);
    return { texte: `À température constante, un gaz passe de $V_1 = ${V1}\\ \\mathrm{L}$ sous $P_1 = ${sci(P1, 2)}\\ \\mathrm{Pa}$ à $V_2 = ${V2}\\ \\mathrm{L}$. Nouvelle pression ?`, reponse: res((P1 * V1) / V2, U.Pa), competence: "exploiter", correction: `$PV = nRT$ constant (loi de Mariotte) : $P_2 = \\dfrac{P_1V_1}{V_2} = ${sci((P1 * V1) / V2, 3)}\\ \\mathrm{Pa}$.` };
  },
  () => {
    const P1 = entier(15, 30) / 10 * 1e5, T1 = entier(273, 293), T2 = T1 + entier(10, 60);
    return { texte: `Un pneu (volume constant) est gonflé à $${sci(P1, 2)}\\ \\mathrm{Pa}$ à $${T1}\\ \\mathrm{K}$. Il chauffe à $${T2}\\ \\mathrm{K}$. Nouvelle pression ?`, reponse: res((P1 * T2) / T1, U.Pa), competence: "exploiter", correction: `$P/T$ constant : $P_2 = P_1\\dfrac{T_2}{T_1} = ${sci((P1 * T2) / T1, 3)}\\ \\mathrm{Pa}$.` };
  },
  () => {
    const T = entier(273, 300), P = 1.013e5;
    return { texte: `Volume molaire d'un gaz parfait à $${T}\\ \\mathrm{K}$ sous $1{,}013 \\times 10^5\\ \\mathrm{Pa}$ (en L/mol) ?`, reponse: res(((R * T) / P) * 1000, "\\mathrm{L\\cdot mol^{-1}}"), competence: "etat", correction: `$V_m = \\dfrac{RT}{P} = ${sci((R * T) / P, 3)}\\ \\mathrm{m^3\\cdot mol^{-1}} = ${sci(((R * T) / P) * 1000, 3)}\\ \\mathrm{L\\cdot mol^{-1}}$.` };
  },
  () => {
    const P = 1.013e5, T = entier(273, 310), M = choix([[29, "l'air"], [32, "le dioxygène"], [44, "le dioxyde de carbone"], [4, "l'hélium"]]);
    return { texte: `Masse volumique de ${M[1]} ($M = ${M[0]}\\ \\mathrm{g\\cdot mol^{-1}}$) à $${T}\\ \\mathrm{K}$ sous $1{,}013 \\times 10^5\\ \\mathrm{Pa}$ (en $\\mathrm{kg\\cdot m^{-3}}$) ?`, reponse: res((P * M[0] * 1e-3) / (R * T), "\\mathrm{kg\\cdot m^{-3}}"), competence: "exploiter", correction: `$\\rho = \\dfrac{m}{V} = \\dfrac{PM}{RT} = ${sci((P * M[0] * 1e-3) / (R * T), 3)}\\ \\mathrm{kg\\cdot m^{-3}}$.` };
  },
  () => {
    const n = entier(1, 50) / 100;
    return { texte: `Nombre de molécules dans $${sci(n, 2)}\\ \\mathrm{mol}$ de gaz ? ($N_A = 6{,}02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$)`, reponse: res(n * N_A, ""), competence: "grandeurs", correction: `$N = nN_A = ${sci(n * N_A, 3)}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["La pression d'un gaz est due :", ["aux chocs des molécules sur les parois", "au poids des molécules", "à la température seule"], "grandeurs"],
      ["La température d'un gaz est liée :", ["à l'agitation des molécules", "au nombre de molécules", "au volume du récipient"], "grandeurs"],
      ["Le modèle du gaz parfait est valable :", ["à basse pression (gaz dilué)", "à très haute pression", "pour les liquides"], "limites"],
      ["Dans le modèle du gaz parfait, on néglige :", ["les interactions entre molécules et leur volume propre", "les chocs sur les parois", "la masse des molécules"], "limites"],
      ["Le zéro absolu correspond à :", ["0 K, soit −273,15 °C", "0 °C", "−100 °C"], "temperature"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v] = choix([
      ["À volume et quantité constants, la pression d'un gaz parfait est proportionnelle à sa température en °C.", false],
      ["À volume et quantité constants, la pression d'un gaz parfait est proportionnelle à sa température en kelvins.", true],
      ["Dans l'équation $PV = nRT$, le volume s'exprime en $\\mathrm{m^3}$.", true],
      ["Le gaz parfait est un bon modèle pour l'air à pression atmosphérique.", true],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: /air/.test(t) ? "limites" : "etat", correction: v ? "Vrai." : "Faux : la proportionnalité concerne la température absolue (en K)." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const V = entier(5, 50), th = entier(10, 30), P = entier(95, 105) * 1000;
    const T = th + 273.15, n = (P * V * 1e-3) / (R * T);
    return {
      titre: "Air dans une bouteille",
      enonce: `Une bouteille de $${V}\\ \\mathrm{L}$ contient de l'air à $${th}\\ \\mathrm{^{\\circ}C}$ sous $${sci(P, 3)}\\ \\mathrm{Pa}$.`,
      questions: [
        { texte: "Température en kelvins :", reponse: res(T, U.K, { abs: 0.2 }), competence: "temperature", correction: `$T = ${sci(T, 5)}\\ \\mathrm{K}$.` },
        { texte: "Volume en $\\mathrm{m^3}$ :", reponse: res(V * 1e-3, U.m3), competence: "exploiter", correction: `$${sci(V * 1e-3, 2)}\\ \\mathrm{m^3}$.` },
        { texte: "Quantité d'air :", reponse: res(n, U.mol), competence: "etat", correction: `$n = PV/(RT) = ${sci(n, 3)}\\ \\mathrm{mol}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const P1 = entier(20, 30) / 10 * 1e5, th1 = entier(5, 15), th2 = th1 + entier(20, 45);
    const P2 = (P1 * (th2 + 273.15)) / (th1 + 273.15);
    return {
      titre: "Pression des pneus",
      enonce: `Un pneu est gonflé à $${sci(P1, 2)}\\ \\mathrm{Pa}$ à $${th1}\\ \\mathrm{^{\\circ}C}$. Après un trajet, l'air est à $${th2}\\ \\mathrm{^{\\circ}C}$ ; le volume ne change pas.`,
      questions: [
        { texte: "Grandeur constante pendant l'échauffement :", reponse: qcmMelange("$P/T$", "$PV$", "$P \\times T$"), competence: "etat", correction: "$n$ et $V$ constants : $\\dfrac{P}{T} = \\dfrac{nR}{V}$ est constant." },
        { texte: "Nouvelle pression :", reponse: res(P2, U.Pa), competence: "exploiter", correction: `$P_2 = P_1\\dfrac{T_2}{T_1} = ${sci(P2, 3)}\\ \\mathrm{Pa}$ (températures en K).` },
        { texte: "Augmentation relative (en %) :", reponse: res(((P2 - P1) / P1) * 100, "\\%"), competence: "exploiter", correction: `$${sci(((P2 - P1) / P1) * 100, 3)}\\ \\%$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m = entier(1, 10) / 10, V = entier(5, 20), T = entier(280, 310), M = 32.0;
    return {
      titre: "Bouteille de dioxygène",
      enonce: `Une bouteille de $${V}\\ \\mathrm{L}$ contient $${sci(m * 1000, 3)}\\ \\mathrm{g}$ de dioxygène ($M = 32{,}0\\ \\mathrm{g\\cdot mol^{-1}}$) à $${T}\\ \\mathrm{K}$.`,
      questions: [
        { texte: "Quantité de dioxygène :", reponse: res((m * 1000) / M, U.mol), competence: "exploiter", correction: `$n = m/M = ${sci((m * 1000) / M, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Pression dans la bouteille :", reponse: res(((m * 1000) / M * R * T) / (V * 1e-3), U.Pa), competence: "etat", correction: `$P = nRT/V = ${sci(((m * 1000) / M * R * T) / (V * 1e-3), 3)}\\ \\mathrm{Pa}$.` },
        { texte: "Pour des pressions beaucoup plus élevées (plusieurs centaines de bars), le modèle du gaz parfait :", reponse: qcmMelange("devient moins fiable", "est parfaitement exact", "ne s'applique qu'aux liquides"), competence: "limites", correction: `Haute pression : les interactions entre molécules ne sont plus négligeables.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const h = entier(10, 30), Ps = 1.013e5, rho = 1030, g = 9.81, V0 = entier(2, 6); // m, L
    const P = Ps + rho * g * h, V = (V0 * Ps) / P;
    return {
      titre: "Ballon en plongée",
      enonce: `Un plongeur emporte un ballon souple contenant $${V0}\\ \\mathrm{L}$ d'air à la surface ($1{,}013 \\times 10^5\\ \\mathrm{Pa}$). Il descend à $${h}\\ \\mathrm{m}$ dans l'eau de mer ($\\rho = 1\\,030\\ \\mathrm{kg\\cdot m^{-3}}$, $g = 9{,}81$). Température constante.`,
      questions: [
        { texte: "Pression à cette profondeur :", reponse: res(P, U.Pa), competence: "exploiter", correction: `$P = P_0 + \\rho g h = ${sci(P, 3)}\\ \\mathrm{Pa}$.` },
        { texte: "Volume du ballon (en L) :", reponse: res(V, U.L), competence: "etat", correction: `$PV$ constant : $V = V_0\\dfrac{P_0}{P} = ${sci(V, 3)}\\ \\mathrm{L}$.` },
        { texte: "Le nombre de molécules d'air dans le ballon :", reponse: qcmMelange("ne change pas", "augmente", "diminue"), competence: "grandeurs", correction: "Le ballon est fermé : $n$ est constant, seules $P$ et $V$ changent." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const V = entier(100, 500), th = entier(80, 110), the = entier(0, 20), P = 1.013e5, M = 29e-3;
    const Ti = th + 273.15, Te = the + 273.15;
    const rhoI = (P * M) / (R * Ti), rhoE = (P * M) / (R * Te);
    return {
      titre: "Montgolfière",
      enonce: `Une montgolfière de $${V}\\ \\mathrm{m^3}$ contient de l'air chauffé à $${th}\\ \\mathrm{^{\\circ}C}$ ; l'air extérieur est à $${the}\\ \\mathrm{^{\\circ}C}$. Pression $1{,}013 \\times 10^5\\ \\mathrm{Pa}$, $M(\\text{air}) = 29\\ \\mathrm{g\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Masse volumique de l'air extérieur :", reponse: res(rhoE, "\\mathrm{kg\\cdot m^{-3}}"), competence: "exploiter", correction: `$\\rho = \\dfrac{PM}{RT} = ${sci(rhoE, 3)}\\ \\mathrm{kg\\cdot m^{-3}}$.` },
        { texte: "Masse volumique de l'air chaud :", reponse: res(rhoI, "\\mathrm{kg\\cdot m^{-3}}"), competence: "exploiter", correction: `$${sci(rhoI, 3)}\\ \\mathrm{kg\\cdot m^{-3}}$.` },
        { texte: "Masse maximale que l'on peut soulever (enveloppe comprise) :", reponse: res((rhoE - rhoI) * V, U.kg), competence: "exploiter", correction: `Poussée d'Archimède − poids de l'air chaud : $(\\rho_e - \\rho_i)Vg$, soit une masse $${sci((rhoE - rhoI) * V, 3)}\\ \\mathrm{kg}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
