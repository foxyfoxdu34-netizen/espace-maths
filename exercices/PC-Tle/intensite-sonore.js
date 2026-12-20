// Banque d'exercices interactifs : physique-chimie Terminale, Intensité sonore.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, resAbs, sci, U, I0, touchesPhysique } from "../physique.js";

const competences = {
  intensite: { libelle: "Intensité sonore", partie: "Cours", titre: "1. Intensité sonore" },
  niveau: { libelle: "Niveau d'intensité sonore (dB)", partie: "Cours", titre: "2. Niveau d'intensité sonore" },
  decibels: { libelle: "Calculer avec les décibels", partie: "Fiches méthodes", titre: "Calculer avec les décibels" },
  attenuation: { libelle: "Atténuation géométrique et par absorption", partie: "Cours", titre: "3. Atténuation" },
  calculAtt: { libelle: "Calculer une atténuation", partie: "Fiches méthodes", titre: "Calculer une atténuation" },
};

const L = (I) => 10 * Math.log10(I / I0);
const v = (x, d = 0) => x.toFixed(d).replace(".", "{,}");

const automatismes = [
  () => {
    const I = entier(11, 99) / 10 * 10 ** -entier(3, 10);
    return { texte: `Intensité sonore $I = ${sci(I, 2)}\\ \\mathrm{W\\cdot m^{-2}}$. Niveau d'intensité sonore ? ($I_0 = 10^{-12}\\ \\mathrm{W\\cdot m^{-2}}$)`, reponse: resAbs(L(I), U.dB, 0.5, 0), competence: "niveau", correction: `$L = 10\\log\\dfrac{I}{I_0} = 10\\log\\dfrac{${sci(I, 2)}}{10^{-12}} = ${v(L(I), 1)}\\ \\mathrm{dB}$.` };
  },
  () => {
    const Lv = entier(20, 120);
    return { texte: `Un son a un niveau de $${Lv}\\ \\mathrm{dB}$. Intensité sonore ?`, reponse: res(I0 * 10 ** (Lv / 10), U.Wm2), competence: "decibels", correction: `$I = I_0 \\times 10^{L/10} = 10^{-12} \\times 10^{${v(Lv / 10, 1)}} = ${sci(I0 * 10 ** (Lv / 10), 3)}\\ \\mathrm{W\\cdot m^{-2}}$.` };
  },
  () => {
    const Lv = entier(40, 90), k = choix([2, 3, 4, 10]);
    return { texte: `Une source produit $${Lv}\\ \\mathrm{dB}$. Niveau produit par $${k}$ sources identiques (intensités qui s'ajoutent) ?`, reponse: resAbs(Lv + 10 * Math.log10(k), U.dB, 0.3, 1), competence: "decibels", correction: `Les intensités s'ajoutent : $L = ${Lv} + 10\\log ${k} = ${v(Lv + 10 * Math.log10(k), 1)}\\ \\mathrm{dB}$.` };
  },
  () => {
    const Lv = entier(40, 100);
    return { texte: `Si l'intensité sonore est multipliée par 10, de combien augmente le niveau (en dB) ?`, reponse: res(10, U.dB, { abs: 0.01 }), competence: "niveau", correction: `$\\Delta L = 10\\log 10 = 10\\ \\mathrm{dB}$ (par exemple de $${Lv}$ à $${Lv + 10}\\ \\mathrm{dB}$).` };
  },
  () => {
    const P = entier(1, 50) / 1000, r = entier(1, 20);
    return { texte: `Une source ponctuelle de puissance $${sci(P, 2)}\\ \\mathrm{W}$ émet dans toutes les directions. Intensité à $${r}\\ \\mathrm{m}$ ? ($I = \\dfrac{P}{4\\pi r^2}$)`, reponse: res(P / (4 * Math.PI * r * r), U.Wm2), competence: "intensite", correction: `$I = \\dfrac{${sci(P, 2)}}{4\\pi \\times ${r}^2} = ${sci(P / (4 * Math.PI * r * r), 3)}\\ \\mathrm{W\\cdot m^{-2}}$.` };
  },
  () => {
    const k = choix([2, 4, 10]);
    return { texte: `Atténuation géométrique : quand on multiplie la distance à une source ponctuelle par $${k}$, de combien de dB le niveau diminue-t-il ?`, reponse: resAbs(20 * Math.log10(k), U.dB, 0.3, 1), competence: "calculAtt", correction: `$I \\propto 1/r^2$ : $I$ est divisée par $${k * k}$, $\\Delta L = 10\\log ${k * k} = ${v(20 * Math.log10(k), 1)}\\ \\mathrm{dB}$.` };
  },
  () => {
    const L1 = entier(70, 110), L2 = L1 - entier(10, 40);
    return { texte: `Un casque antibruit fait passer le niveau de $${L1}$ à $${L2}\\ \\mathrm{dB}$. Atténuation $A = L_1 - L_2$ ?`, reponse: res(L1 - L2, U.dB, { abs: 0.01 }), competence: "calculAtt", correction: `$A = ${L1} - ${L2} = ${L1 - L2}\\ \\mathrm{dB}$ (intensité divisée par $10^{${v((L1 - L2) / 10, 1)}}$).` };
  },
  () => {
    const [t, b, c] = choix([
      ["Le seuil de douleur correspond à environ :", ["120 dB", "0 dB", "60 dB", "20 dB"], "niveau"],
      ["0 dB correspond à :", ["l'intensité de référence I₀ (seuil d'audibilité)", "une intensité nulle", "le seuil de douleur"], "niveau"],
      ["L'atténuation par absorption est due :", ["au milieu traversé qui absorbe une partie de l'énergie", "à l'éloignement de la source", "à la fréquence du son"], "attenuation"],
      ["Doubler l'intensité sonore augmente le niveau d'environ :", ["3 dB", "6 dB", "10 dB", "le double"], "decibels"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, w] = choix([
      ["Deux sons de 60 dB joués ensemble donnent 120 dB.", false],
      ["Le niveau d'intensité sonore s'exprime en décibels.", true],
      ["L'intensité sonore diminue quand on s'éloigne d'une source ponctuelle.", true],
      ["L'intensité sonore s'exprime en $\\mathrm{W\\cdot m^{-2}}$.", true],
    ]);
    return { texte: t, reponse: vraiFaux(w), competence: /120 dB/.test(t) ? "decibels" : "intensite", correction: w ? "Vrai." : "Faux : ce sont les intensités qui s'ajoutent ; deux sons de 60 dB donnent 63 dB." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const I = entier(11, 99) / 10 * 10 ** -entier(4, 7);
    return {
      titre: "Niveau sonore d'une conversation",
      enonce: `Une conversation produit une intensité sonore $I = ${sci(I, 2)}\\ \\mathrm{W\\cdot m^{-2}}$ ($I_0 = 1{,}0 \\times 10^{-12}\\ \\mathrm{W\\cdot m^{-2}}$).`,
      questions: [
        { texte: "Rapport $I/I_0$ :", reponse: res(I / I0, ""), competence: "intensite", correction: `$${sci(I / I0, 2)}$.` },
        { texte: "Niveau d'intensité sonore :", reponse: resAbs(L(I), U.dB, 0.5, 0), competence: "niveau", correction: `$L = 10\\log(I/I_0) = ${v(L(I), 1)}\\ \\mathrm{dB}$.` },
        { texte: "Niveau si deux conversations identiques ont lieu en même temps :", reponse: resAbs(L(2 * I), U.dB, 0.5, 0), competence: "decibels", correction: `$I$ double : $L + 3 = ${v(L(2 * I), 1)}\\ \\mathrm{dB}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const Lv = entier(80, 100), Lmax = 85;
    return {
      titre: "Exposition au bruit",
      enonce: `Une machine produit $${Lv}\\ \\mathrm{dB}$ à un poste de travail. La réglementation impose de ne pas dépasser $85\\ \\mathrm{dB}$.`,
      questions: [
        { texte: "Intensité sonore au poste :", reponse: res(I0 * 10 ** (Lv / 10), U.Wm2), competence: "decibels", correction: `$I = 10^{-12} \\times 10^{${v(Lv / 10, 1)}} = ${sci(I0 * 10 ** (Lv / 10), 3)}\\ \\mathrm{W\\cdot m^{-2}}$.` },
        { texte: "Intensité maximale autorisée :", reponse: res(I0 * 10 ** 8.5, U.Wm2), competence: "decibels", correction: `$10^{-12} \\times 10^{8{,}5} = ${sci(I0 * 10 ** 8.5, 3)}\\ \\mathrm{W\\cdot m^{-2}}$.` },
        { texte: "Atténuation minimale que doit apporter une protection :", reponse: res(Math.max(0, Lv - Lmax), U.dB, { abs: 0.01 }), competence: "calculAtt", correction: `$A = ${Lv} - 85 = ${Math.max(0, Lv - Lmax)}\\ \\mathrm{dB}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const P = entier(1, 10) / 100, r1 = entier(1, 5), k = choix([2, 3, 5]);
    const I1 = P / (4 * Math.PI * r1 * r1);
    return {
      titre: "Atténuation géométrique d'un haut-parleur",
      enonce: `Un haut-parleur assimilé à une source ponctuelle émet une puissance sonore de $${sci(P, 2)}\\ \\mathrm{W}$ dans toutes les directions.`,
      questions: [
        { texte: `Intensité à $${r1}\\ \\mathrm{m}$ :`, reponse: res(I1, U.Wm2), competence: "intensite", correction: `$I = \\dfrac{P}{4\\pi r^2} = ${sci(I1, 3)}\\ \\mathrm{W\\cdot m^{-2}}$.` },
        { texte: "Niveau correspondant :", reponse: resAbs(L(I1), U.dB, 0.5, 0), competence: "niveau", correction: `$L = ${v(L(I1), 1)}\\ \\mathrm{dB}$.` },
        { texte: `Niveau à $${k * r1}\\ \\mathrm{m}$ :`, reponse: resAbs(L(I1 / (k * k)), U.dB, 0.5, 0), competence: "calculAtt", correction: `Distance × ${k} : intensité ÷ ${k * k}, $L = ${v(L(I1), 1)} - 10\\log ${k * k} = ${v(L(I1 / (k * k)), 1)}\\ \\mathrm{dB}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const L1 = entier(70, 90), Lt = L1 + entier(1, 9);
    const I2 = I0 * (10 ** (Lt / 10) - 10 ** (L1 / 10));
    return {
      titre: "Deux sources différentes",
      enonce: `Une première source seule produit $${L1}\\ \\mathrm{dB}$ en un point. Avec une seconde source allumée, on mesure $${Lt}\\ \\mathrm{dB}$.`,
      questions: [
        { texte: "Intensité totale :", reponse: res(I0 * 10 ** (Lt / 10), U.Wm2), competence: "decibels", correction: `$I = ${sci(I0 * 10 ** (Lt / 10), 3)}\\ \\mathrm{W\\cdot m^{-2}}$.` },
        { texte: "Intensité due à la seconde source :", reponse: res(I2, U.Wm2), competence: "decibels", correction: `$I_2 = I - I_1 = ${sci(I2, 3)}\\ \\mathrm{W\\cdot m^{-2}}$.` },
        { texte: "Niveau de la seconde source seule :", reponse: resAbs(L(I2), U.dB, 0.5, 0), competence: "niveau", correction: `$L_2 = 10\\log(I_2/I_0) = ${v(L(I2), 1)}\\ \\mathrm{dB}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const alpha = entier(2, 8) / 10, e = entier(5, 20), L1 = entier(60, 90);
    return {
      titre: "Absorption par une cloison",
      enonce: `Un matériau absorbant atténue le son de $${sci(alpha, 1)}\\ \\mathrm{dB}$ par cm d'épaisseur. On en pose $${e}\\ \\mathrm{cm}$ ; le niveau incident vaut $${L1}\\ \\mathrm{dB}$.`,
      questions: [
        { texte: "Atténuation totale :", reponse: res(alpha * e, U.dB), competence: "calculAtt", correction: `$A = ${sci(alpha, 1)} \\times ${e} = ${sci(alpha * e, 3)}\\ \\mathrm{dB}$.` },
        { texte: "Niveau transmis :", reponse: resAbs(L1 - alpha * e, U.dB, 0.1, 1), competence: "calculAtt", correction: `$${L1} - ${sci(alpha * e, 3)} = ${v(L1 - alpha * e, 1)}\\ \\mathrm{dB}$.` },
        { texte: "Rapport $I_{incidente}/I_{transmise}$ :", reponse: res(10 ** ((alpha * e) / 10), ""), competence: "attenuation", correction: `$10^{A/10} = ${sci(10 ** ((alpha * e) / 10), 3)}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
