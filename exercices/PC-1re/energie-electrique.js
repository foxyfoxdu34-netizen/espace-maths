// Banque d'exercices interactifs : physique-chimie Première, Énergie électrique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, E_CHARGE, touchesPhysique } from "../physique.js";

const competences = {
  charges: { libelle: "Porteurs de charge, intensité et débit de charges", partie: "Cours", titre: "1. Porteurs de charge et intensité du courant" },
  source: { libelle: "Modèle d'une source réelle de tension", partie: "Cours", titre: "2. Source réelle de tension continue" },
  puissance: { libelle: "Puissance et énergie électriques", partie: "Cours", titre: "3. Puissance et énergie électriques" },
  joule: { libelle: "Effet Joule dans un dipôle ohmique", partie: "Cours", titre: "4. Effet Joule" },
  rendement: { libelle: "Rendement d'un convertisseur", partie: "Cours", titre: "5. Rendement d'un convertisseur" },
  bilan: { libelle: "Faire un bilan de puissance", partie: "Fiches méthodes", titre: "Faire un bilan de puissance" },
};

const e = E_CHARGE;

const automatismes = [
  () => {
    const Q = entier(5, 200), dt = entier(2, 60);
    return { texte: `Une charge $Q = ${Q}\\ \\mathrm{C}$ traverse une section d'un fil en $\\Delta t = ${dt}\\ \\mathrm{s}$. Intensité du courant ?`, reponse: res(Q / dt, U.A), competence: "charges", correction: `$I = \\dfrac{Q}{\\Delta t} = \\dfrac{${Q}}{${dt}} = ${sci(Q / dt, 3)}\\ \\mathrm{A}$.` };
  },
  () => {
    const I = entier(1, 50) / 10, dt = entier(1, 60);
    const N = (I * dt) / e;
    return { texte: `Un courant de $${sci(I, 2)}\\ \\mathrm{A}$ circule pendant $${dt}\\ \\mathrm{s}$. Nombre d'électrons ayant traversé une section du fil ? ($e = 1{,}60 \\times 10^{-19}\\ \\mathrm{C}$)`, reponse: res(N, ""), competence: "charges", correction: `$Q = I\\Delta t = ${sci(I * dt, 3)}\\ \\mathrm{C}$ et $N = \\dfrac{Q}{e} = ${sci(N, 3)}$.` };
  },
  () => {
    const E = choix([4.5, 6, 9, 12]), r = entier(5, 30) / 10, I = entier(2, 15) / 10;
    return { texte: `Une pile ($E = ${sci(E, 2)}\\ \\mathrm{V}$, $r = ${sci(r, 2)}\\ \\Omega$) débite $I = ${sci(I, 2)}\\ \\mathrm{A}$. Tension $U$ à ses bornes ?`, reponse: res(E - r * I, U.V), competence: "source", correction: `$U = E - rI = ${sci(E, 2)} - ${sci(r, 2)} \\times ${sci(I, 2)} = ${sci(E - r * I, 3)}\\ \\mathrm{V}$.` };
  },
  () => {
    const E = choix([4.5, 6, 9, 12]), r = entier(5, 30) / 10, I1 = entier(1, 4) / 10, I2 = I1 + entier(2, 6) / 10;
    const U1 = E - r * I1, U2 = E - r * I2;
    return { texte: `Caractéristique d'une source réelle : $U = ${sci(U1, 3)}\\ \\mathrm{V}$ pour $I = ${sci(I1, 2)}\\ \\mathrm{A}$ et $U = ${sci(U2, 3)}\\ \\mathrm{V}$ pour $I = ${sci(I2, 2)}\\ \\mathrm{A}$. Résistance interne $r$ ?`, reponse: res(r, U.Ohm), competence: "source", correction: `$r = -\\dfrac{\\Delta U}{\\Delta I} = \\dfrac{${sci(U1, 3)} - ${sci(U2, 3)}}{${sci(I2, 2)} - ${sci(I1, 2)}} = ${sci(r, 3)}\\ \\Omega$.` };
  },
  () => {
    const Uv = choix([5, 12, 24, 230]), I = entier(1, 80) / 10;
    return { texte: `Un appareil alimenté sous $${Uv}\\ \\mathrm{V}$ est traversé par $${sci(I, 2)}\\ \\mathrm{A}$. Puissance électrique reçue ?`, reponse: res(Uv * I, U.W), competence: "puissance", correction: `$P = UI = ${Uv} \\times ${sci(I, 2)} = ${sci(Uv * I, 3)}\\ \\mathrm{W}$.` };
  },
  () => {
    const R = entier(2, 100), I = entier(1, 30) / 10;
    return { texte: `Un conducteur ohmique $R = ${R}\\ \\Omega$ est traversé par $I = ${sci(I, 2)}\\ \\mathrm{A}$. Puissance dissipée par effet Joule ?`, reponse: res(R * I * I, U.W), competence: "joule", correction: `$P_J = RI^2 = ${R} \\times ${sci(I, 2)}^2 = ${sci(R * I * I, 3)}\\ \\mathrm{W}$.` };
  },
  () => {
    const P = entier(5, 250) * 10, h = entier(1, 12) / 2;
    return { texte: `Un appareil de $${P}\\ \\mathrm{W}$ fonctionne pendant $${sci(h, 2)}\\ \\mathrm{h}$. Énergie consommée en kWh ?`, reponse: res((P / 1000) * h, "\\mathrm{kWh}"), competence: "puissance", correction: `$E = P\\Delta t = ${sci(P / 1000, 3)}\\ \\mathrm{kW} \\times ${sci(h, 2)}\\ \\mathrm{h} = ${sci((P / 1000) * h, 3)}\\ \\mathrm{kWh}$.` };
  },
  () => {
    const k = entier(1, 50) / 10;
    return { texte: `Convertir $${sci(k, 2)}\\ \\mathrm{kWh}$ en joules.`, reponse: res(k * 3.6e6, U.J), competence: "puissance", correction: `$1\\ \\mathrm{kWh} = 1000\\ \\mathrm{W} \\times 3600\\ \\mathrm{s} = 3{,}6 \\times 10^6\\ \\mathrm{J}$, donc $${sci(k * 3.6e6, 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const Pa = entier(20, 200) * 10, eta = entier(40, 95);
    const Pu = (Pa * eta) / 100;
    return { texte: `Un moteur reçoit $${Pa}\\ \\mathrm{W}$ et fournit une puissance mécanique de $${sci(Pu, 3)}\\ \\mathrm{W}$. Rendement (en %) ?`, reponse: res(eta, "\\%"), competence: "rendement", correction: `$\\eta = \\dfrac{P_u}{P_a} = \\dfrac{${sci(Pu, 3)}}{${Pa}} = ${sci(eta / 100, 2)}$, soit $${eta}\\ \\%$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Dans un métal, les porteurs de charge mobiles sont :", ["les électrons libres", "les ions positifs", "les protons"], "charges"],
      ["Dans une solution ionique, le courant est dû au déplacement :", ["des ions", "des électrons libres", "des neutrons"], "charges"],
      ["Quand l'intensité débitée par une source réelle augmente, la tension à ses bornes :", ["diminue", "augmente", "reste égale à E"], "source"],
      ["L'effet Joule correspond à la conversion d'énergie électrique en :", ["énergie thermique", "énergie chimique", "énergie lumineuse uniquement"], "joule"],
      ["Ordre de grandeur de la puissance d'une bouilloire :", ["2 kW", "2 W", "2 MW"], "puissance"],
      ["Ordre de grandeur de la puissance d'un chargeur de smartphone :", ["10 W", "10 kW", "0,01 W"], "puissance"],
      ["Le rendement d'un convertisseur est toujours :", ["inférieur à 1", "supérieur à 1", "égal à 1"], "rendement"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, cor] = choix([
      ["Une source idéale de tension a une résistance interne nulle.", true, "source", "Vrai : $U = E$ quelle que soit l'intensité."],
      ["La tension aux bornes d'une source réelle en circuit ouvert ($I = 0$) vaut $E$.", true, "source", "Vrai : $U = E - r \\times 0 = E$."],
      ["Le kilowattheure est une unité de puissance.", false, "puissance", "Faux : c'est une unité d'énergie ($3{,}6 \\times 10^6\\ \\mathrm{J}$)."],
      ["Si l'intensité double dans un conducteur ohmique, la puissance Joule double.", false, "joule", "Faux : $P_J = RI^2$ est multipliée par 4."],
      ["La puissance reçue par un circuit est égale à la somme des puissances utile et dissipée.", true, "bilan", "Vrai : c'est la conservation de l'énergie."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: cor };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const P = entier(18, 24) * 100, min = entier(2, 6), Uv = 230;
    const I = P / Uv, E = P * min * 60;
    return {
      titre: "Bouilloire électrique",
      enonce: `Une bouilloire de puissance $P = ${P}\\ \\mathrm{W}$ est branchée sur le secteur ($U = 230\\ \\mathrm{V}$). Elle fonctionne pendant $${min}\\ \\mathrm{min}$.`,
      questions: [
        { texte: "Intensité du courant qui la traverse :", reponse: res(I, U.A), competence: "puissance", correction: `$I = \\dfrac{P}{U} = \\dfrac{${P}}{230} = ${sci(I, 3)}\\ \\mathrm{A}$.` },
        { texte: "Énergie électrique consommée (en J) :", reponse: res(E, U.J), competence: "puissance", correction: `$E = P\\Delta t = ${P} \\times ${min * 60} = ${sci(E, 3)}\\ \\mathrm{J}$.` },
        { texte: "Cette énergie en kWh :", reponse: res(E / 3.6e6, "\\mathrm{kWh}"), competence: "puissance", correction: `$E = \\dfrac{${sci(E, 3)}}{3{,}6 \\times 10^6} = ${sci(E / 3.6e6, 3)}\\ \\mathrm{kWh}$.` },
        { texte: "Conversion réalisée dans la résistance chauffante :", reponse: qcmMelange("électrique → thermique (effet Joule)", "thermique → électrique", "électrique → chimique"), competence: "joule", correction: "La résistance convertit l'énergie électrique en énergie thermique par effet Joule." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const E = choix([4.5, 6, 9]), r = entier(5, 25) / 10, R = entier(5, 30);
    const I = E / (R + r), Ub = E - r * I;
    return {
      titre: "Pile alimentant une résistance",
      enonce: `Une pile, modélisée par une source idéale $E = ${sci(E, 2)}\\ \\mathrm{V}$ en série avec $r = ${sci(r, 2)}\\ \\Omega$, alimente un conducteur ohmique $R = ${R}\\ \\Omega$. On a donc $E - rI = RI$.`,
      questions: [
        { texte: "Intensité du courant :", reponse: res(I, U.A), competence: "source", correction: `$I = \\dfrac{E}{R + r} = \\dfrac{${sci(E, 2)}}{${sci(R + r, 3)}} = ${sci(I, 3)}\\ \\mathrm{A}$.` },
        { texte: "Tension aux bornes de la pile :", reponse: res(Ub, U.V), competence: "source", correction: `$U = E - rI = ${sci(Ub, 3)}\\ \\mathrm{V}$ (inférieure à $E$).` },
        { texte: "Puissance dissipée par effet Joule dans la pile :", reponse: res(r * I * I, U.W), competence: "joule", correction: `$P_J = rI^2 = ${sci(r, 2)} \\times ${sci(I, 3)}^2 = ${sci(r * I * I, 3)}\\ \\mathrm{W}$.` },
        { texte: "Puissance reçue par le conducteur ohmique $R$ :", reponse: res(R * I * I, U.W), competence: "bilan", correction: `$P = RI^2 = ${sci(R * I * I, 3)}\\ \\mathrm{W}$ ; on vérifie $EI = rI^2 + RI^2 = ${sci(E * I, 3)}\\ \\mathrm{W}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const Uv = choix([12, 24, 48]), I = entier(10, 60) / 10, eta = entier(60, 90);
    const Pa = Uv * I, Pu = (Pa * eta) / 100, Pd = Pa - Pu;
    return {
      titre: "Moteur d'un vélo électrique",
      enonce: `Le moteur d'un vélo électrique est alimenté sous $${Uv}\\ \\mathrm{V}$ et parcouru par un courant de $${sci(I, 2)}\\ \\mathrm{A}$. Son rendement vaut $${eta}\\ \\%$ ; on suppose que toutes les pertes sont dues à l'effet Joule dans ses bobinages.`,
      questions: [
        { texte: "Puissance électrique reçue par le moteur :", reponse: res(Pa, U.W), competence: "puissance", correction: `$P_a = UI = ${Uv} \\times ${sci(I, 2)} = ${sci(Pa, 3)}\\ \\mathrm{W}$.` },
        { texte: "Puissance mécanique utile :", reponse: res(Pu, U.W), competence: "rendement", correction: `$P_u = \\eta P_a = ${sci(eta / 100, 2)} \\times ${sci(Pa, 3)} = ${sci(Pu, 3)}\\ \\mathrm{W}$.` },
        { texte: "Puissance dissipée :", reponse: res(Pd, U.W), competence: "bilan", correction: `$P_d = P_a - P_u = ${sci(Pd, 3)}\\ \\mathrm{W}$.` },
        { texte: "Résistance des bobinages :", reponse: res(Pd / (I * I), U.Ohm), competence: "joule", correction: `$P_d = rI^2 \\Rightarrow r = \\dfrac{${sci(Pd, 3)}}{${sci(I, 2)}^2} = ${sci(Pd / (I * I), 3)}\\ \\Omega$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const C = entier(30, 50) * 100, Uv = 3.85, P = entier(5, 30) / 10; // mAh, V, W
    const Q = C * 1e-3 * 3600, E = Q * Uv, I = P / Uv;
    return {
      titre: "Batterie de smartphone",
      enonce: `Une batterie de smartphone porte les indications $${C}\\ \\mathrm{mA\\cdot h}$ et $3{,}85\\ \\mathrm{V}$. En usage courant, le téléphone consomme une puissance moyenne de $${sci(P, 2)}\\ \\mathrm{W}$. On suppose la tension constante.`,
      questions: [
        { texte: "Charge électrique stockée (en C) :", reponse: res(Q, U.Cb), competence: "charges", correction: `$Q = I\\Delta t = ${sci(C * 1e-3, 2)}\\ \\mathrm{A} \\times 3600\\ \\mathrm{s} = ${sci(Q, 3)}\\ \\mathrm{C}$.` },
        { texte: "Énergie stockée (en J) :", reponse: res(E, U.J), competence: "puissance", correction: `$E = QU = ${sci(Q, 3)} \\times 3{,}85 = ${sci(E, 3)}\\ \\mathrm{J}$.` },
        { texte: "Intensité moyenne débitée en usage courant :", reponse: res(I, U.A), competence: "puissance", correction: `$I = \\dfrac{P}{U} = ${sci(I, 3)}\\ \\mathrm{A}$.` },
        { texte: "Autonomie (en h) :", reponse: res(E / P / 3600, U.h), competence: "puissance", correction: `$\\Delta t = \\dfrac{E}{P} = ${sci(E / P, 3)}\\ \\mathrm{s} = ${sci(E / P / 3600, 3)}\\ \\mathrm{h}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const E = choix([300, 350, 400]), r = entier(5, 20) / 100, I = entier(50, 150), eta = entier(85, 95);
    const Ub = E - r * I, Pf = Ub * I, Pj = r * I * I, Pm = (Pf * eta) / 100;
    const glob = Pm / (E * I);
    return {
      titre: "Chaîne énergétique d'une voiture électrique",
      enonce: `La batterie d'une voiture électrique est modélisée par une source idéale $E = ${E}\\ \\mathrm{V}$ en série avec $r = ${sci(r, 2)}\\ \\Omega$. Elle débite $I = ${I}\\ \\mathrm{A}$ dans le moteur, dont le rendement vaut $${eta}\\ \\%$.`,
      questions: [
        { texte: "Tension aux bornes de la batterie :", reponse: res(Ub, U.V), competence: "source", correction: `$U = E - rI = ${E} - ${sci(r, 2)} \\times ${I} = ${sci(Ub, 3)}\\ \\mathrm{V}$.` },
        { texte: "Puissance perdue par effet Joule dans la batterie (en W) :", reponse: res(Pj, U.W), competence: "joule", correction: `$P_J = rI^2 = ${sci(Pj, 3)}\\ \\mathrm{W}$.` },
        { texte: "Puissance mécanique fournie par le moteur (en kW) :", reponse: res(Pm / 1000, "\\mathrm{kW}"), competence: "rendement", correction: `$P_m = \\eta UI = ${sci(eta / 100, 2)} \\times ${sci(Ub, 3)} \\times ${I} = ${sci(Pm / 1000, 3)}\\ \\mathrm{kW}$.` },
        { texte: "Rendement global (en %), en prenant comme puissance absorbée $EI$ :", reponse: res(glob * 100, "\\%"), competence: "bilan", correction: `$\\eta_g = \\dfrac{P_m}{EI} = \\dfrac{${sci(Pm, 3)}}{${sci(E * I, 3)}} = ${sci(glob * 100, 3)}\\ \\%$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
