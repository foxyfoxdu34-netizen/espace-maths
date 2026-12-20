// Banque d'exercices interactifs : physique-chimie Terminale, Effet photoélectrique et photons.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, H_PLANCK, C_LUMIERE, E_CHARGE, touchesPhysique } from "../physique.js";

const competences = {
  photon: { libelle: "Le photon : énergie, vitesse, masse", partie: "Cours", titre: "1. Le photon" },
  calcul: { libelle: "Calculer avec l'énergie des photons", partie: "Fiches méthodes", titre: "Calculer avec l'énergie des photons" },
  effet: { libelle: "L'effet photoélectrique, travail d'extraction", partie: "Cours", titre: "2. L'effet photoélectrique" },
  bilan: { libelle: "Bilan d'énergie : Ec = hν − W", partie: "Cours", titre: "3. Bilan d'énergie" },
  exploiter: { libelle: "Exploiter l'effet photoélectrique", partie: "Fiches méthodes", titre: "Exploiter l'effet photoélectrique" },
  applications: { libelle: "Absorption, émission, applications", partie: "Cours", titre: "4. Absorption et émission de photons" },
  rendement: { libelle: "Rendement d'une cellule photovoltaïque", partie: "Cours", titre: "5. Rendement d'une cellule photovoltaïque" },
};

const h = H_PLANCK, c = C_LUMIERE, e = E_CHARGE;
const DONNEES = "$h = 6{,}63 \\times 10^{-34}\\ \\mathrm{J\\cdot s}$, $c = 3{,}00 \\times 10^8\\ \\mathrm{m\\cdot s^{-1}}$, $1\\ \\mathrm{eV} = 1{,}60 \\times 10^{-19}\\ \\mathrm{J}$";
const METAUX = [["césium", 1.94], ["potassium", 2.29], ["sodium", 2.36], ["zinc", 4.31], ["cuivre", 4.65]];

const automatismes = [
  () => {
    const l = entier(30, 80) * 10;
    return { texte: `Énergie (en J) d'un photon de longueur d'onde $${l}\\ \\mathrm{nm}$ ? (${DONNEES})`, reponse: res((h * c) / (l * 1e-9), U.J), competence: "calcul", correction: `$E = \\dfrac{hc}{\\lambda} = \\dfrac{6{,}63 \\times 10^{-34} \\times 3{,}00 \\times 10^8}{${l} \\times 10^{-9}} = ${sci((h * c) / (l * 1e-9), 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const l = entier(30, 80) * 10;
    return { texte: `Énergie (en eV) d'un photon de $${l}\\ \\mathrm{nm}$ ? (${DONNEES})`, reponse: res((h * c) / (l * 1e-9) / e, U.eV), competence: "calcul", correction: `$E = \\dfrac{hc}{\\lambda} = ${sci((h * c) / (l * 1e-9), 3)}\\ \\mathrm{J} = ${sci((h * c) / (l * 1e-9) / e, 3)}\\ \\mathrm{eV}$.` };
  },
  () => {
    const f = entier(40, 120) / 10 * 1e14;
    return { texte: `Énergie d'un photon de fréquence $\\nu = ${sci(f, 2)}\\ \\mathrm{Hz}$ (en J) ?`, reponse: res(h * f, U.J), competence: "photon", correction: `$E = h\\nu = 6{,}63 \\times 10^{-34} \\times ${sci(f, 2)} = ${sci(h * f, 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const E = entier(15, 40) / 10;
    return { texte: `Un photon a une énergie de $${sci(E, 2)}\\ \\mathrm{eV}$. Longueur d'onde (en nm) ? (${DONNEES})`, reponse: res(((h * c) / (E * e)) * 1e9, U.nm), competence: "calcul", correction: `$\\lambda = \\dfrac{hc}{E} = \\dfrac{1{,}99 \\times 10^{-25}}{${sci(E, 2)} \\times 1{,}60 \\times 10^{-19}} = ${sci(((h * c) / (E * e)) * 1e9, 3)}\\ \\mathrm{nm}$.` };
  },
  () => {
    const [m, W] = choix(METAUX);
    return { texte: `Travail d'extraction du ${m} : $W = ${sci(W, 3)}\\ \\mathrm{eV}$. Longueur d'onde seuil (en nm) ? (${DONNEES})`, reponse: res(((h * c) / (W * e)) * 1e9, U.nm), competence: "effet", correction: `$\\lambda_s = \\dfrac{hc}{W} = ${sci(((h * c) / (W * e)) * 1e9, 3)}\\ \\mathrm{nm}$ : il faut $\\lambda < \\lambda_s$ pour extraire des électrons.` };
  },
  () => {
    const [m, W] = choix(METAUX), l = entier(20, 50) * 10;
    const E = (h * c) / (l * 1e-9) / e, ok = E > W;
    return { texte: `On éclaire du ${m} ($W = ${sci(W, 3)}\\ \\mathrm{eV}$) avec une lumière de $${l}\\ \\mathrm{nm}$. Y a-t-il effet photoélectrique ?`, reponse: qcmMelange(ok ? "Oui" : "Non", ok ? "Non" : "Oui"), competence: "effet", correction: `$E = hc/\\lambda = ${sci(E, 3)}\\ \\mathrm{eV}$ ${ok ? ">" : "<"} $W$ : ${ok ? "des électrons sont extraits" : "aucun électron n'est extrait, quelle que soit l'intensité"}.` };
  },
  () => {
    const [m, W] = choix(METAUX), E = W + entier(2, 20) / 10;
    return { texte: `Photon de $${sci(E, 3)}\\ \\mathrm{eV}$ sur du ${m} ($W = ${sci(W, 3)}\\ \\mathrm{eV}$). Énergie cinétique maximale des électrons extraits (eV) ?`, reponse: res(E - W, U.eV), competence: "bilan", correction: `$E_c = h\\nu - W = ${sci(E, 3)} - ${sci(W, 3)} = ${sci(E - W, 3)}\\ \\mathrm{eV}$.` };
  },
  () => {
    const Pr = entier(50, 250), S = entier(10, 20) / 10, G = 1000;
    return { texte: `Un panneau de $${sci(S, 2)}\\ \\mathrm{m^2}$ reçoit $1\\,000\\ \\mathrm{W\\cdot m^{-2}}$ et fournit $${Pr}\\ \\mathrm{W}$ électriques. Rendement (en %) ?`, reponse: res((Pr / (G * S)) * 100, "\\%"), competence: "rendement", correction: `$\\eta = \\dfrac{P_{\\text{élec}}}{P_{lum}} = \\dfrac{${Pr}}{${sci(G * S, 3)}} = ${sci((Pr / (G * S)) * 100, 3)}\\ \\%$.` };
  },
  () => {
    const [t, b, cpt] = choix([
      ["Le photon a une masse :", ["nulle", "égale à celle de l'électron", "très grande"], "photon"],
      ["Dans le vide, un photon se déplace à la vitesse :", ["c", "c/2", "qui dépend de sa fréquence"], "photon"],
      ["Augmenter l'intensité d'une lumière de fréquence trop faible :", ["ne provoque toujours pas l'effet photoélectrique", "provoque l'effet photoélectrique", "augmente l'énergie de chaque photon"], "effet"],
      ["L'effet photoélectrique a montré :", ["le caractère particulaire de la lumière", "le caractère ondulatoire de la lumière", "l'existence du noyau"], "effet"],
      ["Une diode électroluminescente convertit :", ["de l'énergie électrique en lumière (émission de photons)", "de la lumière en énergie électrique", "de la chaleur en lumière"], "applications"],
      ["Une cellule photovoltaïque convertit :", ["de l'énergie lumineuse en énergie électrique", "de l'énergie électrique en lumière", "de la chaleur en électricité"], "applications"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: cpt, correction: `Réponse : ${b[0]}.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const l = choix([405, 532, 633, 650]);
    const E = (h * c) / (l * 1e-9);
    return {
      titre: "Énergie des photons d'un laser",
      enonce: `Un laser émet une lumière de longueur d'onde $${l}\\ \\mathrm{nm}$. ${DONNEES}.`,
      questions: [
        { texte: "Fréquence :", reponse: res(c / (l * 1e-9), U.Hz), competence: "photon", correction: `$\\nu = c/\\lambda = ${sci(c / (l * 1e-9), 3)}\\ \\mathrm{Hz}$.` },
        { texte: "Énergie d'un photon (J) :", reponse: res(E, U.J), competence: "calcul", correction: `$E = h\\nu = ${sci(E, 3)}\\ \\mathrm{J}$.` },
        { texte: "Énergie d'un photon (eV) :", reponse: res(E / e, U.eV), competence: "calcul", correction: `$${sci(E / e, 3)}\\ \\mathrm{eV}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const P = entier(1, 5) / 1000, l = choix([532, 633, 650]);
    const E = (h * c) / (l * 1e-9);
    return {
      titre: "Nombre de photons émis",
      enonce: `Un pointeur laser de puissance $${sci(P * 1000, 1)}\\ \\mathrm{mW}$ émet à $${l}\\ \\mathrm{nm}$. ${DONNEES}.`,
      questions: [
        { texte: "Énergie d'un photon (J) :", reponse: res(E, U.J), competence: "calcul", correction: `$E = hc/\\lambda = ${sci(E, 3)}\\ \\mathrm{J}$.` },
        { texte: "Énergie émise en une seconde (J) :", reponse: res(P, U.J), competence: "calcul", correction: `$P \\times 1\\ \\mathrm{s} = ${sci(P, 1)}\\ \\mathrm{J}$.` },
        { texte: "Nombre de photons émis par seconde :", reponse: res(P / E, ""), competence: "photon", correction: `$N = P/E = ${sci(P / E, 3)}$ photons par seconde.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [m, W] = choix(METAUX.slice(0, 3)), l = entier(25, 45) * 10;
    const E = (h * c) / (l * 1e-9) / e, Ec = E - W;
    return {
      titre: "Effet photoélectrique sur un métal alcalin",
      enonce: `On éclaire une plaque de ${m} ($W = ${sci(W, 3)}\\ \\mathrm{eV}$) avec une radiation de $${l}\\ \\mathrm{nm}$. ${DONNEES}.`,
      questions: [
        { texte: "Énergie d'un photon (eV) :", reponse: res(E, U.eV), competence: "calcul", correction: `$E = hc/\\lambda = ${sci(E, 3)}\\ \\mathrm{eV}$.` },
        { texte: "Énergie cinétique maximale des électrons (eV) :", reponse: res(Ec, U.eV), competence: "bilan", correction: `$E_c = E - W = ${sci(Ec, 3)}\\ \\mathrm{eV}$.` },
        { texte: "Vitesse maximale des électrons ($m_e = 9{,}11 \\times 10^{-31}\\ \\mathrm{kg}$) :", reponse: res(Math.sqrt((2 * Ec * e) / 9.11e-31), U.ms1), competence: "exploiter", correction: `$v = \\sqrt{2E_c/m_e} = ${sci(Math.sqrt((2 * Ec * e) / 9.11e-31), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const W = choix(METAUX)[1], f1 = entier(8, 12) * 1e14, f2 = f1 + entier(2, 5) * 1e14;
    const E1 = (h * f1) / e - W, E2 = (h * f2) / e - W;
    return {
      titre: "Retrouver la constante de Planck",
      enonce: `Pour un même métal, on mesure l'énergie cinétique maximale des électrons : $${sci(E1, 3)}\\ \\mathrm{eV}$ pour $\\nu_1 = ${sci(f1, 2)}\\ \\mathrm{Hz}$ et $${sci(E2, 3)}\\ \\mathrm{eV}$ pour $\\nu_2 = ${sci(f2, 2)}\\ \\mathrm{Hz}$ ($1\\ \\mathrm{eV} = 1{,}60 \\times 10^{-19}\\ \\mathrm{J}$).`,
      questions: [
        { texte: "Pente $\\Delta E_c / \\Delta\\nu$ (en J·s) :", reponse: res(h, "\\mathrm{J\\cdot s}", { rel: 0.03 }), competence: "bilan", correction: `$\\dfrac{(${sci(E2, 3)} - ${sci(E1, 3)}) \\times 1{,}60 \\times 10^{-19}}{${sci(f2 - f1, 2)}} \\approx ${sci(h, 3)}\\ \\mathrm{J\\cdot s}$ : c'est la constante de Planck.` },
        { texte: "Travail d'extraction du métal (eV) :", reponse: res(W, U.eV, { rel: 0.03 }), competence: "exploiter", correction: `$W = h\\nu_1 - E_{c1} = ${sci(W, 3)}\\ \\mathrm{eV}$.` },
        { texte: "Fréquence seuil (Hz) :", reponse: res((W * e) / h, U.Hz, { rel: 0.03 }), competence: "effet", correction: `$\\nu_s = W/h = ${sci((W * e) / h, 3)}\\ \\mathrm{Hz}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const S = entier(15, 25) / 10, G = entier(600, 1000), eta = entier(15, 22) / 100, t = entier(3, 8);
    const P = G * S * eta;
    return {
      titre: "Production d'un panneau photovoltaïque",
      enonce: `Un panneau de $${sci(S, 2)}\\ \\mathrm{m^2}$, de rendement $${Math.round(eta * 100)}\\ \\%$, reçoit un éclairement de $${G}\\ \\mathrm{W\\cdot m^{-2}}$ pendant $${t}\\ \\mathrm{h}$.`,
      questions: [
        { texte: "Puissance lumineuse reçue :", reponse: res(G * S, U.W), competence: "rendement", correction: `$${G} \\times ${sci(S, 2)} = ${sci(G * S, 3)}\\ \\mathrm{W}$.` },
        { texte: "Puissance électrique fournie :", reponse: res(P, U.W), competence: "rendement", correction: `$P = \\eta P_{lum} = ${sci(P, 3)}\\ \\mathrm{W}$.` },
        { texte: "Énergie électrique produite (kWh) :", reponse: res((P * t) / 1000, "\\mathrm{kWh}"), competence: "rendement", correction: `$${sci(P, 3)}\\ \\mathrm{W} \\times ${t}\\ \\mathrm{h} = ${sci((P * t) / 1000, 3)}\\ \\mathrm{kWh}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
