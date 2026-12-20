// Banque d'exercices interactifs : physique-chimie Terminale, Analyse d'un système par des méthodes physiques.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, resAbs, sci, U, R_GAZ, touchesPhysique } from "../physique.js";

const competences = {
  ph: { libelle: "pH et concentration en ion oxonium", partie: "Cours", titre: "1. Principe : relier une grandeur mesurée à une concentration" },
  beer: { libelle: "Loi de Beer-Lambert", partie: "Cours", titre: "2. Absorbance et loi de Beer-Lambert" },
  kohlrausch: { libelle: "Conductivité, loi de Kohlrausch", partie: "Cours", titre: "3. Conductance, conductivité et loi de Kohlrausch" },
  gaz: { libelle: "Quantité de matière d'un gaz (gaz parfait)", partie: "Cours", titre: "4. Équation d'état du gaz parfait" },
  etalonnage: { libelle: "Exploiter une courbe d'étalonnage", partie: "Fiches méthodes", titre: "Exploiter une droite d'étalonnage" },
  spectre: { libelle: "Exploiter un spectre IR ou UV-visible", partie: "Cours", titre: "5. Spectroscopies infrarouge et UV-visible" },
};

const IR = [
  ["O–H d'un alcool (bande large, vers 3200–3400 cm⁻¹)", "alcool"],
  ["C=O (vers 1700–1750 cm⁻¹) et O–H très large (2500–3200 cm⁻¹)", "acide carboxylique"],
  ["C=O (vers 1735–1750 cm⁻¹) sans bande O–H", "ester"],
  ["N–H (vers 3300–3500 cm⁻¹) sans bande C=O", "amine"],
  ["C=O (vers 1650–1700 cm⁻¹) et N–H (vers 3100–3500 cm⁻¹)", "amide"],
];
const COULEURS = [[400, 480, "violet / bleu", "jaune-orangé"], [480, 560, "vert", "magenta (pourpre)"], [560, 600, "jaune", "bleu"], [600, 700, "orange / rouge", "bleu-vert (cyan)"]];

const automatismes = [
  () => {
    const p = entier(10, 60) / 10, c = 10 ** -p;
    return { texte: `Une solution a une concentration $[\\mathrm{H_3O^+}] = ${sci(c, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$. Calculer son pH.`, reponse: resAbs(-Math.log10(Number(c.toPrecision(2))), "", 0.05, 2), competence: "ph", correction: `$\\mathrm{pH} = -\\log\\dfrac{[\\mathrm{H_3O^+}]}{c^\\circ} = -\\log(${sci(c, 2)}) \\approx ${(-Math.log10(Number(c.toPrecision(2)))).toFixed(2).replace(".", "{,}")}$.` };
  },
  () => {
    const p = entier(15, 120) / 10, c = 10 ** -p;
    return { texte: `Une solution a un pH de $${p.toFixed(1).replace(".", "{,}")}$. Calculer $[\\mathrm{H_3O^+}]$.`, reponse: res(c, U.molL, { rel: 0.05 }), competence: "ph", correction: `$[\\mathrm{H_3O^+}] = c^\\circ \\times 10^{-\\mathrm{pH}} = 10^{-${p.toFixed(1).replace(".", "{,}")}} \\approx ${sci(c, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
  () => {
    const p = entier(2, 5), k = choix([10, 100]);
    return { texte: `On dilue $${k}$ fois une solution d'acide chlorhydrique de pH $${p}$. Quel est le nouveau pH ?`, reponse: resAbs(p + Math.log10(k), "", 0.05, 0), competence: "ph", correction: `$[\\mathrm{H_3O^+}]$ est divisée par $${k}$ : le pH augmente de $\\log ${k} = ${Math.log10(k)}$ ; pH $= ${p + Math.log10(k)}$.` };
  },
  () => {
    const eps = entier(10, 60) * 100, l = 1, c = entier(10, 90) * 1e-5;
    return { texte: `Avec $\\varepsilon = ${eps}\\ \\mathrm{L\\cdot mol^{-1}\\cdot cm^{-1}}$, $\\ell = ${l}\\ \\mathrm{cm}$ et $c = ${sci(c, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$, calculer l'absorbance $A$.`, reponse: res(eps * l * c, ""), competence: "beer", correction: `$A = \\varepsilon \\ell c = ${eps} \\times ${l} \\times ${sci(c, 2)} = ${sci(eps * l * c, 3)}$.` };
  },
  () => {
    const k = entier(50, 400), A = entier(10, 150) / 100;
    return { texte: `La loi de Beer-Lambert s'écrit ici $A = k\\,c$ avec $k = ${k}\\ \\mathrm{L\\cdot mol^{-1}}$. On mesure $A = ${sci(A, 2)}$. Calculer $c$.`, reponse: res(A / k, U.molL), competence: "beer", correction: `$c = \\dfrac{A}{k} = \\dfrac{${sci(A, 2)}}{${k}} = ${sci(A / k, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
  () => {
    const lam = entier(41, 69) * 10, z = COULEURS.find(([a, b]) => lam >= a && lam < b);
    return { texte: `Une espèce absorbe surtout vers $\\lambda = ${lam}\\ \\mathrm{nm}$ (couleur ${z[2]}). Quelle est la couleur de sa solution ?`, reponse: qcmMelange(z[3], ...COULEURS.filter((x) => x !== z).map((x) => x[3])), competence: "spectre", correction: `La solution a la couleur complémentaire de celle absorbée : ${z[3]}.` };
  },
  () => {
    const c = entier(10, 90) / 10; // KCl : λ(K+)=7,35 ; λ(Cl−)=7,63 mS·m²/mol
    const l = 7.35e-3 + 7.63e-3, cs = c * 1; // c en mol/m3
    return { texte: `Solution de chlorure de potassium à $c = ${sci(c, 2)}\\ \\mathrm{mol\\cdot m^{-3}}$. Avec $\\lambda(\\mathrm{K^+}) = 7{,}35\\ \\mathrm{mS\\cdot m^2\\cdot mol^{-1}}$ et $\\lambda(\\mathrm{Cl^-}) = 7{,}63\\ \\mathrm{mS\\cdot m^2\\cdot mol^{-1}}$, calculer $\\sigma$.`, reponse: res(l * cs * 1000, U.mSm), competence: "kohlrausch", correction: `$\\sigma = \\lambda(\\mathrm{K^+})c + \\lambda(\\mathrm{Cl^-})c = 14{,}98 \\times ${sci(c, 2)} = ${sci(l * cs * 1000, 3)}\\ \\mathrm{mS\\cdot m^{-1}}$ (concentrations en $\\mathrm{mol\\cdot m^{-3}}$ !).` };
  },
  () => {
    const c = entier(2, 50) / 10;
    return { texte: `Convertir $c = ${sci(c, 2)}\\ \\mathrm{mmol\\cdot L^{-1}}$ en $\\mathrm{mol\\cdot m^{-3}}$.`, reponse: res(c, "\\mathrm{mol\\cdot m^{-3}}"), competence: "kohlrausch", correction: "$1\\ \\mathrm{mmol\\cdot L^{-1}} = 10^{-3}\\ \\mathrm{mol} / 10^{-3}\\ \\mathrm{m^3} = 1\\ \\mathrm{mol\\cdot m^{-3}}$ : même valeur, $" + sci(c, 2) + "\\ \\mathrm{mol\\cdot m^{-3}}$." };
  },
  () => {
    const P = entier(95, 105) * 1000, V = entier(10, 50) / 100, T = entier(283, 303);
    const n = (P * V * 1e-3) / (R_GAZ * T);
    return { texte: `Un gaz occupe $V = ${sci(V, 2)}\\ \\mathrm{L}$ sous $P = ${sci(P, 3)}\\ \\mathrm{Pa}$ à $T = ${T}\\ \\mathrm{K}$. Quantité de matière ? ($R = 8{,}314$ SI)`, reponse: res(n, U.mol), competence: "gaz", correction: `$n = \\dfrac{PV}{RT} = \\dfrac{${sci(P, 3)} \\times ${sci(V * 1e-3, 2)}}{8{,}314 \\times ${T}} = ${sci(n, 3)}\\ \\mathrm{mol}$ (V en $\\mathrm{m^3}$).` };
  },
  () => {
    const [t, f] = choix(IR);
    return { texte: `Un spectre IR présente : ${t}. Quelle famille ?`, reponse: qcmMelange(f, ...IR.map((x) => x[1]).filter((x) => x !== f).slice(0, 3)), competence: "spectre", correction: `Ces bandes caractérisent un(e) ${f}.` };
  },
  () => {
    const [t, v] = choix([
      ["La loi de Beer-Lambert n'est valable que pour des solutions assez diluées.", true],
      ["La loi de Kohlrausch s'applique aux solutions concentrées.", false],
      ["Le pH d'une solution augmente quand $[\\mathrm{H_3O^+}]$ augmente.", false],
      ["L'absorbance est proportionnelle à la concentration de l'espèce colorée (solutions diluées).", true],
      ["Diviser $[\\mathrm{H_3O^+}]$ par 10 augmente le pH d'une unité.", true],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: choix(["beer", "kohlrausch", "ph"]), correction: v ? "Vrai." : "Faux : $\\mathrm{pH} = -\\log[\\mathrm{H_3O^+}]$ diminue quand la concentration augmente ; Beer-Lambert et Kohlrausch ne valent que pour des solutions diluées." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const p = entier(20, 40) / 10, c = 10 ** -p;
    return {
      titre: "Dilutions successives d'acide chlorhydrique",
      enonce: `Une solution d'acide chlorhydrique a un pH de $${sci(p, 2)}$.`,
      questions: [
        { texte: "Concentration en ion oxonium :", reponse: res(c, U.molL, { rel: 0.05 }), competence: "ph", correction: `$[\\mathrm{H_3O^+}] = 10^{-${sci(p, 2)}} = ${sci(c, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "On la dilue 10 fois. Nouveau pH :", reponse: resAbs(p + 1, "", 0.05, 1), competence: "ph", correction: `pH $= ${sci(p, 2)} + 1 = ${sci(p + 1, 2)}$.` },
        { texte: "On la dilue encore 10 fois. Nouveau pH :", reponse: resAbs(p + 2, "", 0.05, 1), competence: "ph", correction: `pH $= ${sci(p + 2, 2)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const k = entier(100, 400), c1 = entier(10, 50) * 1e-4, Am = entier(20, 120) / 100;
    return {
      titre: "Dosage par étalonnage spectrophotométrique",
      enonce: `Les solutions étalons donnent une droite $A = k\\,c$. La solution étalon $c_1 = ${sci(c1, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$ a une absorbance $A_1 = ${sci(k * c1, 3)}$.`,
      questions: [
        { texte: "Coefficient $k$ :", reponse: res(k, "\\mathrm{L\\cdot mol^{-1}}"), competence: "etalonnage", correction: `$k = A_1 / c_1 = ${k}\\ \\mathrm{L\\cdot mol^{-1}}$.` },
        { texte: `La solution inconnue a $A = ${sci(Am, 2)}$. Sa concentration :`, reponse: res(Am / k, U.molL), competence: "beer", correction: `$c = A / k = ${sci(Am / k, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "La mesure est fiable si la solution est :", reponse: qcmMelange("assez diluée (A dans le domaine des étalons)", "très concentrée", "incolore", "chauffée"), competence: "beer", correction: "La loi de Beer-Lambert n'est valable que pour des solutions diluées : la valeur doit être dans le domaine de la droite d'étalonnage." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const G = entier(20, 80) / 10, k = entier(15, 30) / 10; // G = k c, mS ; c en mmol/L
    const d = choix([10, 20, 50]);
    return {
      titre: "Conductimétrie : sérum physiologique",
      enonce: `Une courbe d'étalonnage donne $\\sigma = a\\,c$ avec $a = ${sci(k, 2)}\\ \\mathrm{mS\\cdot m^{-1}}$ par $\\mathrm{mmol\\cdot L^{-1}}$. Un sérum dilué ${d} fois a une conductivité $\\sigma = ${sci(G * 10, 2)}\\ \\mathrm{mS\\cdot m^{-1}}$.`,
      questions: [
        { texte: "Concentration de la solution diluée :", reponse: res(G * 10 / k, "\\mathrm{mmol\\cdot L^{-1}}"), competence: "etalonnage", correction: `$c_d = \\sigma / a = ${sci(G * 10 / k, 3)}\\ \\mathrm{mmol\\cdot L^{-1}}$.` },
        { texte: "Concentration du sérum :", reponse: res(G * 10 / k * d, "\\mathrm{mmol\\cdot L^{-1}}"), competence: "etalonnage", correction: `On multiplie par le facteur de dilution : $${sci(G * 10 / k * d, 3)}\\ \\mathrm{mmol\\cdot L^{-1}}$.` },
        { texte: "Pourquoi dilue-t-on le sérum avant la mesure ?", reponse: qcmMelange("La loi de Kohlrausch n'est valable que pour des solutions diluées", "Pour augmenter sa conductivité", "Pour changer sa couleur", "Pour éliminer les ions"), competence: "kohlrausch", correction: "La proportionnalité entre $\\sigma$ et $c$ n'est valable que pour des solutions diluées." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const V = entier(20, 60) / 10, T = entier(288, 300), P = 1.013e5; // V en L
    const n = (P * V * 1e-3) / (R_GAZ * T);
    const M = 44.0;
    return {
      titre: "Dioxyde de carbone dégagé",
      enonce: `Une réaction libère un volume $V = ${sci(V, 2)}\\ \\mathrm{L}$ de $\\mathrm{CO_2}$ (gaz parfait) à $T = ${T}\\ \\mathrm{K}$ sous $P = 1{,}013 \\times 10^5\\ \\mathrm{Pa}$. $R = 8{,}314\\ \\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}$, $M(\\mathrm{CO_2}) = 44{,}0\\ \\mathrm{g\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Volume en $\\mathrm{m^3}$ :", reponse: res(V * 1e-3, U.m3), competence: "gaz", correction: `$V = ${sci(V * 1e-3, 2)}\\ \\mathrm{m^3}$.` },
        { texte: "Quantité de $\\mathrm{CO_2}$ :", reponse: res(n, U.mol), competence: "gaz", correction: `$n = \\dfrac{PV}{RT} = ${sci(n, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Masse de $\\mathrm{CO_2}$ :", reponse: res(n * M, U.g), competence: "gaz", correction: `$m = nM = ${sci(n * M, 3)}\\ \\mathrm{g}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const pH = entier(25, 35) / 10, c0 = choix([1e-2, 5e-2, 1e-1]);
    const h = 10 ** -pH, tau = h / c0;
    return {
      titre: "Un acide est-il totalement dissocié ?",
      enonce: `Une solution d'acide éthanoïque de concentration apportée $c = ${sci(c0, 1)}\\ \\mathrm{mol\\cdot L^{-1}}$ a un pH de $${sci(pH, 2)}$.`,
      questions: [
        { texte: "$[\\mathrm{H_3O^+}]$ à l'équilibre :", reponse: res(h, U.molL, { rel: 0.05 }), competence: "ph", correction: `$10^{-${sci(pH, 2)}} = ${sci(h, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "Taux d'avancement final $\\tau = [\\mathrm{H_3O^+}]/c$ :", reponse: res(tau, "", { rel: 0.05 }), competence: "ph", correction: `$\\tau = ${sci(h, 2)} / ${sci(c0, 1)} = ${sci(tau, 2)}$.` },
        { texte: "La transformation est :", reponse: qcmMelange("non totale", "totale"), competence: "ph", correction: `$\\tau < 1$ : la transformation n'est pas totale.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
