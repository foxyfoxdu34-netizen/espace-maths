// Banque d'exercices interactifs : physique-chimie Seconde, Circuits électriques et capteurs.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  mesures: { libelle: "Intensité, tension et appareils de mesure", partie: "Cours", titre: "1. Intensité, tension et mesures" },
  noeuds: { libelle: "Loi des nœuds", partie: "Cours", titre: "2. Loi des nœuds" },
  mailles: { libelle: "Loi des mailles", partie: "Cours", titre: "3. Loi des mailles" },
  lois: { libelle: "Appliquer les lois des nœuds et des mailles", partie: "Fiches méthodes", titre: "Appliquer les lois des nœuds et des mailles" },
  caracteristique: { libelle: "Exploiter une caractéristique", partie: "Fiches méthodes", titre: "Exploiter une caractéristique" },
  ohm: { libelle: "Loi d'Ohm", partie: "Cours", titre: "5. Loi d'Ohm" },
  capteurs: { libelle: "Capteurs résistifs et étalonnage", partie: "Fiches méthodes", titre: "Utiliser une courbe d'étalonnage" },
};

const automatismes = [
  () => {
    const R = choix([10, 22, 47, 100, 150, 220, 330, 470, 1000]), I = entier(5, 200);
    return { texte: `Tension aux bornes d'une résistance $R = ${R}\\ \\Omega$ parcourue par $I = ${I}\\ \\mathrm{mA}$ ?`, reponse: res(R * I / 1000, U.V), competence: "ohm", correction: `$U = RI = ${R} \\times ${sci(I / 1000, 3)} = ${sci(R * I / 1000, 3)}\\ \\mathrm{V}$ (intensité en ampères).` };
  },
  () => {
    const U0 = entier(1, 24), R = choix([47, 100, 220, 330, 470, 1000, 2200]);
    return { texte: `Intensité du courant dans une résistance $R = ${R}\\ \\Omega$ soumise à $U = ${U0}\\ \\mathrm{V}$, en mA ?`, reponse: res(U0 / R * 1000, U.mA), competence: "ohm", correction: `$I = \\dfrac{U}{R} = \\dfrac{${U0}}{${R}} = ${sci(U0 / R, 3)}\\ \\mathrm{A} = ${sci(U0 / R * 1000, 3)}\\ \\mathrm{mA}$.` };
  },
  () => {
    const U0 = entier(10, 120) / 10, I = entier(10, 300);
    return { texte: `Un conducteur ohmique est soumis à $${sci(U0, 3)}\\ \\mathrm{V}$ et parcouru par $${I}\\ \\mathrm{mA}$. Sa résistance ?`, reponse: res(U0 / (I / 1000), U.Ohm), competence: "ohm", correction: `$R = \\dfrac{U}{I} = \\dfrac{${sci(U0, 3)}}{${sci(I / 1000, 3)}} = ${sci(U0 / (I / 1000), 3)}\\ \\Omega$.` };
  },
  () => {
    const I1 = entier(10, 300), I2 = entier(10, 300);
    return { texte: `En un nœud arrivent $I_1 = ${I1}\\ \\mathrm{mA}$ et $I_2 = ${I2}\\ \\mathrm{mA}$ ; un seul courant $I_3$ en repart. Valeur de $I_3$ ?`, reponse: res(I1 + I2, U.mA), competence: "noeuds", correction: `Loi des nœuds : $I_3 = I_1 + I_2 = ${I1 + I2}\\ \\mathrm{mA}$.` };
  },
  () => {
    const I = entier(100, 500), I1 = entier(10, I - 10);
    return { texte: `Le courant principal $I = ${I}\\ \\mathrm{mA}$ se partage entre deux branches. Dans la première, $I_1 = ${I1}\\ \\mathrm{mA}$. Intensité dans la seconde ?`, reponse: res(I - I1, U.mA), competence: "noeuds", correction: `$I_2 = I - I_1 = ${I - I1}\\ \\mathrm{mA}$.` };
  },
  () => {
    const E = entier(3, 24), U1 = entier(1, E * 10 - 5) / 10;
    return { texte: `Un générateur de $${E}\\ \\mathrm{V}$ alimente deux dipôles en série. La tension aux bornes du premier est $${sci(U1, 3)}\\ \\mathrm{V}$. Tension aux bornes du second ?`, reponse: res(E - U1, U.V), competence: "mailles", correction: `Loi des mailles : $U_2 = U_G - U_1 = ${E} - ${sci(U1, 3)} = ${sci(E - U1, 3)}\\ \\mathrm{V}$.` };
  },
  () => {
    const E = entier(3, 24);
    return { texte: `Deux lampes sont branchées en dérivation aux bornes d'un générateur de $${E}\\ \\mathrm{V}$. Tension aux bornes de chaque lampe ?`, reponse: res(E, U.V), competence: "mailles", correction: `Dipôles en dérivation : même tension, $${E}\\ \\mathrm{V}$ (loi des mailles appliquée à chaque maille).` };
  },
  () => {
    const [t, b, k] = choix([
      ["Un ampèremètre se branche :", ["en série", "en dérivation", "n'importe comment"], "mesures"],
      ["Un voltmètre se branche :", ["en dérivation", "en série", "à la place du générateur"], "mesures"],
      ["L'unité de la résistance est :", ["l'ohm ($\\Omega$)", "le volt", "l'ampère"], "ohm"],
      ["La caractéristique d'un conducteur ohmique est :", ["une droite passant par l'origine", "une courbe quelconque", "une droite horizontale"], "caracteristique"],
      ["Le point de fonctionnement d'un circuit est :", ["l'intersection des caractéristiques du générateur et du dipôle", "l'origine du graphique", "le maximum de la caractéristique"], "caracteristique"],
      ["La résistance d'une thermistance CTN :", ["diminue quand la température augmente", "augmente quand la température augmente", "ne dépend pas de la température"], "capteurs"],
      ["La résistance d'une photorésistance (LDR) :", ["diminue quand l'éclairement augmente", "augmente quand l'éclairement augmente", "ne dépend pas de la lumière"], "capteurs"],
      ["Dans un circuit en série, l'intensité :", ["est la même en tout point", "diminue après chaque dipôle", "est nulle"], "noeuds"],
      ["Un capteur électrique sert à :", ["convertir une grandeur physique en grandeur électrique", "produire de l'énergie", "stocker des charges"], "capteurs"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: k, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, k, ex] = choix([
      ["La somme des intensités qui arrivent à un nœud est égale à la somme de celles qui en repartent.", true, "noeuds", "Vrai : c'est la loi des nœuds (conservation de la charge)."],
      ["La loi d'Ohm s'applique à tous les dipôles.", false, "ohm", "Faux : seulement aux conducteurs ohmiques (caractéristique linéaire)."],
      ["Dans une maille, la somme algébrique des tensions est nulle.", true, "mailles", "Vrai : c'est la loi des mailles."],
      ["Une diode a un comportement ohmique.", false, "caracteristique", "Faux : sa caractéristique n'est pas une droite passant par l'origine."],
      ["Une courbe d'étalonnage permet de déduire une température à partir d'une résistance mesurée.", true, "capteurs", "Vrai : on lit la température correspondant à la résistance mesurée."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: k, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const R = choix([100, 220, 330, 470]), U0 = entier(2, 12);
    return {
      titre: "Loi d'Ohm",
      enonce: `Une résistance $R = ${R}\\ \\Omega$ est branchée aux bornes d'un générateur de $${U0}\\ \\mathrm{V}$.`,
      questions: [
        { texte: "Intensité du courant, en mA :", reponse: res(U0 / R * 1000, U.mA), competence: "ohm", correction: `$I = \\dfrac{${U0}}{${R}} = ${sci(U0 / R * 1000, 3)}\\ \\mathrm{mA}$.` },
        { texte: "Pour mesurer cette intensité, l'ampèremètre est branché :", reponse: qcmMelange("en série", "en dérivation"), competence: "mesures", correction: "L'ampèremètre se branche en série." },
        { texte: `Intensité si la tension passe à $${2 * U0}\\ \\mathrm{V}$, en mA :`, reponse: res(2 * U0 / R * 1000, U.mA), competence: "ohm", correction: "Proportionnalité : l'intensité double." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const E = entier(6, 12), R1 = choix([100, 220]), R2 = choix([330, 470]);
    const I = E / (R1 + R2), U1 = R1 * I, U2 = R2 * I;
    return {
      titre: "Deux résistances en série",
      enonce: `Un générateur de $${E}\\ \\mathrm{V}$ alimente $R_1 = ${R1}\\ \\Omega$ et $R_2 = ${R2}\\ \\Omega$ en série. On mesure $I = ${sci(I * 1000, 3)}\\ \\mathrm{mA}$.`,
      questions: [
        { texte: "Tension $U_1$ aux bornes de $R_1$ :", reponse: res(U1, U.V), competence: "ohm", correction: `$U_1 = R_1I = ${R1} \\times ${sci(I, 3)} = ${sci(U1, 3)}\\ \\mathrm{V}$.` },
        { texte: "Tension $U_2$ aux bornes de $R_2$ :", reponse: res(U2, U.V), competence: "ohm", correction: `$U_2 = R_2I = ${sci(U2, 3)}\\ \\mathrm{V}$.` },
        { texte: "Somme $U_1 + U_2$ :", reponse: res(E, U.V), competence: "lois", correction: `$${sci(U1, 3)} + ${sci(U2, 3)} = ${E}\\ \\mathrm{V}$ : la loi des mailles est vérifiée.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const E = entier(6, 12), R1 = choix([100, 150, 220]), R2 = choix([330, 470, 680]);
    const I1 = E / R1, I2 = E / R2;
    return {
      titre: "Deux branches en dérivation",
      enonce: `Un générateur de $${E}\\ \\mathrm{V}$ alimente deux résistances en dérivation : $R_1 = ${R1}\\ \\Omega$ et $R_2 = ${R2}\\ \\Omega$.`,
      questions: [
        { texte: "Tension aux bornes de $R_2$ :", reponse: res(E, U.V), competence: "mailles", correction: `En dérivation : $${E}\\ \\mathrm{V}$.` },
        { texte: "Intensité dans $R_1$, en mA :", reponse: res(I1 * 1000, U.mA), competence: "ohm", correction: `$I_1 = \\dfrac{${E}}{${R1}} = ${sci(I1 * 1000, 3)}\\ \\mathrm{mA}$.` },
        { texte: "Intensité dans $R_2$, en mA :", reponse: res(I2 * 1000, U.mA), competence: "ohm", correction: `$I_2 = \\dfrac{${E}}{${R2}} = ${sci(I2 * 1000, 3)}\\ \\mathrm{mA}$.` },
        { texte: "Intensité délivrée par le générateur, en mA :", reponse: res((I1 + I2) * 1000, U.mA), competence: "lois", correction: `Loi des nœuds : $I = I_1 + I_2 = ${sci((I1 + I2) * 1000, 3)}\\ \\mathrm{mA}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const R = choix([47, 68, 100, 150]), pts = [1, 2, 3, 4].map((k) => [k * 2, Math.round(k * 2 / R * 1000 * 10) / 10]);
    const [u, i] = choix(pts);
    return {
      titre: "Tracer et exploiter une caractéristique",
      enonce: `On relève pour un dipôle : ${pts.map(([a, b]) => `$U = ${a}\\ \\mathrm{V}$, $I = ${sci(b, 3)}\\ \\mathrm{mA}$`).join(" ; ")}.`,
      questions: [
        { texte: "Le dipôle est :", reponse: qcmMelange("un conducteur ohmique ($U$ proportionnelle à $I$)", "une diode", "un générateur"), competence: "caracteristique", correction: "Le rapport $U/I$ est constant : caractéristique linéaire passant par l'origine." },
        { texte: "Résistance du dipôle :", reponse: res(u / (i / 1000), U.Ohm), competence: "ohm", correction: `$R = \\dfrac{${u}}{${sci(i / 1000, 3)}} = ${sci(u / (i / 1000), 3)}\\ \\Omega$.` },
        { texte: "Intensité attendue pour $U = 5{,}0\\ \\mathrm{V}$, en mA :", reponse: res(5 / R * 1000, U.mA), competence: "caracteristique", correction: `$I = \\dfrac{5{,}0}{${R}} = ${sci(5 / R * 1000, 3)}\\ \\mathrm{mA}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = -entier(30, 60), R0 = entier(20, 40) * 100, T = entier(5, 35);
    const R = R0 + a * T;
    return {
      titre: "Thermomètre à thermistance",
      enonce: `Entre $0$ et $40\\ ^{\\circ}\\mathrm{C}$, la courbe d'étalonnage d'une thermistance est modélisée par une droite : $R = ${R0} - ${-a}\\,T$ ($R$ en $\\Omega$, $T$ en $^{\\circ}\\mathrm{C}$). On mesure $R = ${R}\\ \\Omega$.`,
      questions: [
        { texte: "Type de thermistance :", reponse: qcmMelange("CTN (la résistance diminue quand $T$ augmente)", "CTP (la résistance augmente quand $T$ augmente)"), competence: "capteurs", correction: "Coefficient négatif : CTN." },
        { texte: "Température mesurée :", reponse: res(T, "^{\\circ}\\mathrm{C}"), competence: "capteurs", correction: `$T = \\dfrac{${R0} - ${R}}{${-a}} = ${T}\\ ^{\\circ}\\mathrm{C}$.` },
        { texte: "Résistance à $20\\ ^{\\circ}\\mathrm{C}$ :", reponse: res(R0 + a * 20, U.Ohm), competence: "capteurs", correction: `$R = ${R0} - ${-a} \\times 20 = ${R0 + a * 20}\\ \\Omega$.` },
        { texte: `Intensité dans la thermistance alimentée sous $5{,}0\\ \\mathrm{V}$ à $${T}\\ ^{\\circ}\\mathrm{C}$, en mA :`, reponse: res(5 / R * 1000, U.mA), competence: "ohm", correction: `$I = \\dfrac{5{,}0}{${R}} = ${sci(5 / R * 1000, 3)}\\ \\mathrm{mA}$ (comportement ohmique à température fixée).` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
