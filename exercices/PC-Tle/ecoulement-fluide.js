// Banque d'exercices interactifs : physique-chimie Terminale, Écoulement d'un fluide.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, G_TERRE, touchesPhysique } from "../physique.js";

const competences = {
  archimede: { libelle: "Poussée d'Archimède", partie: "Cours", titre: "1. Poussée d'Archimède" },
  debit: { libelle: "Débit volumique, conservation du débit", partie: "Cours", titre: "2. Écoulement en régime permanent, débit" },
  bernoulli: { libelle: "Relation de Bernoulli", partie: "Cours", titre: "3. Relation de Bernoulli" },
  venturi: { libelle: "Effet Venturi", partie: "Cours", titre: "4. Effet Venturi" },
  methode: { libelle: "Exploiter Bernoulli (vidange, conduite)", partie: "Fiches méthodes", titre: "Utiliser la relation de Bernoulli" },
};

const g = G_TERRE, RHO = 1000;

const automatismes = [
  () => {
    const V = entier(1, 50) / 10;
    return { texte: `Un objet de volume $${sci(V, 2)}\\ \\mathrm{L}$ est entièrement immergé dans l'eau ($\\rho = 1\\,000\\ \\mathrm{kg\\cdot m^{-3}}$, $g = 9{,}81$). Poussée d'Archimède ?`, reponse: res(RHO * V * 1e-3 * g, U.N), competence: "archimede", correction: `$\\Pi = \\rho V g = 1\\,000 \\times ${sci(V * 1e-3, 2)} \\times 9{,}81 = ${sci(RHO * V * 1e-3 * g, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const rho = choix([[1.2, "l'air"], [1000, "l'eau"], [1030, "l'eau de mer"], [800, "l'huile"]]), V = entier(1, 20) / 100;
    return { texte: `Poussée d'Archimède sur un corps de volume $${sci(V, 2)}\\ \\mathrm{m^3}$ immergé dans ${rho[1]} ($\\rho = ${sci(rho[0], 3)}\\ \\mathrm{kg\\cdot m^{-3}}$) ?`, reponse: res(rho[0] * V * g, U.N), competence: "archimede", correction: `$\\Pi = \\rho_{fluide} V g = ${sci(rho[0] * V * g, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const S = entier(1, 20), v = entier(1, 30) / 10; // cm², m/s
    return { texte: `De l'eau s'écoule à $${sci(v, 2)}\\ \\mathrm{m\\cdot s^{-1}}$ dans un tuyau de section $${S}\\ \\mathrm{cm^2}$. Débit volumique (en $\\mathrm{m^3\\cdot s^{-1}}$) ?`, reponse: res(S * 1e-4 * v, U.m3s), competence: "debit", correction: `$D_V = Sv = ${S} \\times 10^{-4} \\times ${sci(v, 2)} = ${sci(S * 1e-4 * v, 3)}\\ \\mathrm{m^3\\cdot s^{-1}}$.` };
  },
  () => {
    const S1 = entier(4, 20), S2 = entier(1, S1 - 1), v1 = entier(5, 30) / 10;
    return { texte: `Une conduite passe d'une section $S_1 = ${S1}\\ \\mathrm{cm^2}$ à $S_2 = ${S2}\\ \\mathrm{cm^2}$. Vitesse dans la partie 2 si $v_1 = ${sci(v1, 2)}\\ \\mathrm{m\\cdot s^{-1}}$ ?`, reponse: res((S1 * v1) / S2, U.ms1), competence: "debit", correction: `Conservation du débit : $S_1v_1 = S_2v_2$ donc $v_2 = ${sci((S1 * v1) / S2, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const d1 = entier(2, 6), d2 = entier(1, d1 - 1) , v1 = entier(5, 20) / 10;
    return { texte: `Le diamètre d'un tuyau passe de $${d1}\\ \\mathrm{cm}$ à $${d2}\\ \\mathrm{cm}$. Vitesse dans la partie étroite si $v_1 = ${sci(v1, 2)}\\ \\mathrm{m\\cdot s^{-1}}$ ?`, reponse: res(v1 * (d1 / d2) ** 2, U.ms1), competence: "debit", correction: `$S \\propto d^2$ : $v_2 = v_1\\left(\\dfrac{d_1}{d_2}\\right)^2 = ${sci(v1 * (d1 / d2) ** 2, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const h = entier(5, 50) / 10;
    return { texte: `Un réservoir ouvert se vide par un petit orifice situé $${sci(h, 2)}\\ \\mathrm{m}$ sous la surface. Vitesse d'éjection (formule de Torricelli) ?`, reponse: res(Math.sqrt(2 * g * h), U.ms1), competence: "methode", correction: `Bernoulli entre la surface (vitesse ≈ 0, $P_{atm}$) et l'orifice ($P_{atm}$) : $v = \\sqrt{2gh} = ${sci(Math.sqrt(2 * g * h), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const v1 = entier(1, 4), v2 = v1 + entier(1, 6);
    return { texte: `Conduite horizontale, eau : $v_1 = ${v1}\\ \\mathrm{m\\cdot s^{-1}}$, $v_2 = ${v2}\\ \\mathrm{m\\cdot s^{-1}}$. Différence de pression $P_1 - P_2$ ?`, reponse: res(0.5 * RHO * (v2 * v2 - v1 * v1), U.Pa), competence: "venturi", correction: `$P_1 - P_2 = \\dfrac{1}{2}\\rho(v_2^2 - v_1^2) = ${sci(0.5 * RHO * (v2 * v2 - v1 * v1), 3)}\\ \\mathrm{Pa}$ : la pression est plus faible là où la vitesse est grande.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Effet Venturi : dans un rétrécissement d'une conduite horizontale :", ["la vitesse augmente et la pression diminue", "la vitesse et la pression augmentent", "la vitesse diminue et la pression augmente"], "venturi"],
      ["La poussée d'Archimède est dirigée :", ["verticalement vers le haut", "verticalement vers le bas", "selon le courant"], "archimede"],
      ["La relation de Bernoulli s'applique à un fluide :", ["incompressible, en écoulement permanent, sans frottement", "compressible et visqueux", "au repos seulement"], "bernoulli"],
      ["La poussée d'Archimède est due :", ["aux différences de pression du fluide entre le bas et le haut du corps", "au poids du corps", "à la viscosité"], "archimede"],
      ["La conservation du débit volumique suppose un fluide :", ["incompressible, en régime permanent", "compressible", "au repos"], "debit"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const m = entier(1, 9) / 10, V = entier(2, 15) / 10000;
    const flotte = RHO * V * g > m * g;
    return { texte: `Un objet de $${sci(m, 1)}\\ \\mathrm{kg}$ et de volume $${sci(V, 2)}\\ \\mathrm{m^3}$ est lâché dans l'eau. Que fait-il ?`, reponse: qcmMelange(flotte ? "il remonte (flotte)" : "il coule", flotte ? "il coule" : "il remonte (flotte)"), competence: "archimede", correction: `Poids $${sci(m * g, 3)}\\ \\mathrm{N}$, poussée totalement immergé $${sci(RHO * V * g, 3)}\\ \\mathrm{N}$ : ${flotte ? "la poussée l'emporte, il remonte" : "le poids l'emporte, il coule"} (masse volumique $${sci(m / V, 3)}\\ \\mathrm{kg\\cdot m^{-3}}$).` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const V = entier(5, 30) / 10000, m = Math.round(RHO * V * entier(13, 30)) / 10;
    return {
      titre: "Pesée dans l'eau",
      enonce: `Un objet de masse $${sci(m, 2)}\\ \\mathrm{kg}$ et de volume $${sci(V, 2)}\\ \\mathrm{m^3}$ est suspendu à un dynamomètre et totalement immergé dans l'eau ($\\rho = 1\\,000\\ \\mathrm{kg\\cdot m^{-3}}$, $g = 9{,}81$).`,
      questions: [
        { texte: "Poids de l'objet :", reponse: res(m * g, U.N), competence: "archimede", correction: `$P = mg = ${sci(m * g, 3)}\\ \\mathrm{N}$.` },
        { texte: "Poussée d'Archimède :", reponse: res(RHO * V * g, U.N), competence: "archimede", correction: `$\\Pi = \\rho V g = ${sci(RHO * V * g, 3)}\\ \\mathrm{N}$.` },
        { texte: "Indication du dynamomètre (équilibre) :", reponse: res(m * g - RHO * V * g, U.N), competence: "archimede", correction: `$T = P - \\Pi = ${sci(m * g - RHO * V * g, 3)}\\ \\mathrm{N}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const d = entier(1, 3) / 100, debitL = entier(2, 20) / 10; // m, m, L/s
    const S = Math.PI * (d / 2) ** 2;
    return {
      titre: "Lance d'incendie",
      enonce: `Une lance a un embout de diamètre $${sci(d * 100, 1)}\\ \\mathrm{cm}$ ; le débit est de $${sci(debitL, 2)}\\ \\mathrm{L\\cdot s^{-1}}$.`,
      questions: [
        { texte: "Débit en $\\mathrm{m^3\\cdot s^{-1}}$ :", reponse: res(debitL * 1e-3, U.m3s), competence: "debit", correction: `$${sci(debitL * 1e-3, 2)}\\ \\mathrm{m^3\\cdot s^{-1}}$.` },
        { texte: "Section de l'embout ($\\mathrm{m^2}$) :", reponse: res(S, "\\mathrm{m^2}"), competence: "debit", correction: `$S = \\pi (d/2)^2 = ${sci(S, 3)}\\ \\mathrm{m^2}$.` },
        { texte: "Vitesse de sortie de l'eau :", reponse: res((debitL * 1e-3) / S, U.ms1), competence: "debit", correction: `$v = D_V/S = ${sci((debitL * 1e-3) / S, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const h = entier(10, 50) / 10, s = entier(1, 5); // m, cm²
    const v = Math.sqrt(2 * g * h);
    return {
      titre: "Vidange d'un réservoir",
      enonce: `Un grand réservoir ouvert contient de l'eau sur une hauteur $h = ${sci(h, 2)}\\ \\mathrm{m}$ au-dessus d'un orifice de section $${s}\\ \\mathrm{cm^2}$. On suppose la surface libre quasi immobile.`,
      questions: [
        { texte: "Vitesse d'éjection :", reponse: res(v, U.ms1), competence: "methode", correction: `Bernoulli : $P_{atm} + \\rho g h = P_{atm} + \\dfrac{1}{2}\\rho v^2$ donc $v = \\sqrt{2gh} = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Débit (en $\\mathrm{L\\cdot s^{-1}}$) :", reponse: res(v * s * 1e-4 * 1000, U.Ls), competence: "debit", correction: `$D_V = sv = ${sci(v * s * 1e-4, 3)}\\ \\mathrm{m^3\\cdot s^{-1}} = ${sci(v * s * 1e-4 * 1000, 3)}\\ \\mathrm{L\\cdot s^{-1}}$.` },
        { texte: "Quand le niveau baisse, la vitesse d'éjection :", reponse: qcmMelange("diminue", "augmente", "reste constante"), competence: "bernoulli", correction: "$v = \\sqrt{2gh}$ diminue avec $h$." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const S1 = entier(10, 30), S2 = entier(2, 8), v1 = entier(5, 20) / 10;
    const v2 = (S1 * v1) / S2, dP = 0.5 * RHO * (v2 * v2 - v1 * v1);
    return {
      titre: "Tube de Venturi",
      enonce: `De l'eau circule dans un tube horizontal de section $S_1 = ${S1}\\ \\mathrm{cm^2}$ à $v_1 = ${sci(v1, 2)}\\ \\mathrm{m\\cdot s^{-1}}$, puis dans un étranglement de section $S_2 = ${S2}\\ \\mathrm{cm^2}$.`,
      questions: [
        { texte: "Vitesse dans l'étranglement :", reponse: res(v2, U.ms1), competence: "debit", correction: `$v_2 = \\dfrac{S_1}{S_2}v_1 = ${sci(v2, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Différence de pression $P_1 - P_2$ :", reponse: res(dP, U.Pa), competence: "venturi", correction: `$P_1 - P_2 = \\dfrac{1}{2}\\rho(v_2^2 - v_1^2) = ${sci(dP, 3)}\\ \\mathrm{Pa}$.` },
        { texte: "Dénivellation entre deux tubes manométriques, $\\Delta h = (P_1 - P_2)/(\\rho g)$ :", reponse: res(dP / (RHO * g), U.m), competence: "venturi", correction: `$\\Delta h = ${sci(dP / (RHO * g), 3)}\\ \\mathrm{m}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const z = entier(5, 30), v = entier(1, 3), P1 = 3e5, d1 = 0.02, d2 = 0.01;
    const v2 = v * (d1 / d2) ** 2, P2 = P1 + 0.5 * RHO * (v * v - v2 * v2) - RHO * g * z;
    return {
      titre: "Alimentation d'un étage",
      enonce: `L'eau arrive au rez-de-chaussée à $P_1 = 3{,}0 \\times 10^5\\ \\mathrm{Pa}$ et $v_1 = ${v}\\ \\mathrm{m\\cdot s^{-1}}$ dans un tuyau de $2{,}0\\ \\mathrm{cm}$ de diamètre. Elle monte de $${z}\\ \\mathrm{m}$ dans un tuyau de $1{,}0\\ \\mathrm{cm}$ de diamètre.`,
      questions: [
        { texte: "Vitesse à l'étage :", reponse: res(v2, U.ms1), competence: "debit", correction: `Diamètre divisé par 2, section par 4 : $v_2 = 4v_1 = ${v2}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Pression à l'étage (Bernoulli) :", reponse: res(P2, U.Pa), competence: "methode", correction: `$P_2 = P_1 + \\dfrac{1}{2}\\rho(v_1^2 - v_2^2) - \\rho g z = ${sci(P2, 3)}\\ \\mathrm{Pa}$.` },
        { texte: "Terme $\\rho g z$ dû à la hauteur :", reponse: res(RHO * g * z, U.Pa), competence: "bernoulli", correction: `$\\rho g z = ${sci(RHO * g * z, 3)}\\ \\mathrm{Pa}$ : c'est lui qui fait le plus baisser la pression.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
