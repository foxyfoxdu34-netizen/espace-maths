// Banque d'exercices interactifs : physique-chimie Première, Composition d'un système chimique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, N_A, touchesPhysique } from "../physique.js";
const de = (x) => (/^le /.test(x) ? x.replace(/^le /, "du ") : /^les /.test(x) ? x.replace(/^les /, "des ") : /^(la |l')/.test(x) ? "de " + x : /^[aeiouyéèêh]/i.test(x) ? "d'" + x : "de " + x);

const competences = {
  masseMolaire: { libelle: "Masse molaire et quantité de matière", partie: "Cours", titre: "1. Masse molaire et quantité de matière" },
  volumeMolaire: { libelle: "Volume molaire d'un gaz", partie: "Cours", titre: "2. Volume molaire d'un gaz" },
  concentration: { libelle: "Concentration en quantité de matière", partie: "Cours", titre: "3. Concentration en quantité de matière" },
  absorbance: { libelle: "Absorbance, couleur et loi de Beer-Lambert", partie: "Cours", titre: "4. Absorbance et loi de Beer-Lambert" },
  quantite: { libelle: "Déterminer une quantité de matière", partie: "Fiches méthodes", titre: "Déterminer une quantité de matière" },
  etalonnage: { libelle: "Doser une espèce par étalonnage", partie: "Fiches méthodes", titre: "Doser une espèce par étalonnage" },
};

const VM = 24.0; // L·mol⁻¹ à 20 °C sous 1 bar
const MA = { H: 1.0, C: 12.0, N: 14.0, O: 16.0, Na: 23.0, S: 32.1, Cl: 35.5, K: 39.1, Ca: 40.1, Mn: 54.9, Cu: 63.5 };

// [formule LaTeX, nom, composition [[élément, nombre]]]
const ESPECES = [
  ["H_2O", "l'eau", [["H", 2], ["O", 1]]],
  ["CO_2", "le dioxyde de carbone", [["C", 1], ["O", 2]]],
  ["NH_3", "l'ammoniac", [["N", 1], ["H", 3]]],
  ["C_6H_{12}O_6", "le glucose", [["C", 6], ["H", 12], ["O", 6]]],
  ["C_2H_6O", "l'éthanol", [["C", 2], ["H", 6], ["O", 1]]],
  ["C_{12}H_{22}O_{11}", "le saccharose", [["C", 12], ["H", 22], ["O", 11]]],
  ["C_9H_8O_4", "l'aspirine", [["C", 9], ["H", 8], ["O", 4]]],
  ["NaCl", "le chlorure de sodium", [["Na", 1], ["Cl", 1]]],
  ["CaCO_3", "le carbonate de calcium", [["Ca", 1], ["C", 1], ["O", 3]]],
  ["CuSO_4", "le sulfate de cuivre anhydre", [["Cu", 1], ["S", 1], ["O", 4]]],
  ["KMnO_4", "le permanganate de potassium", [["K", 1], ["Mn", 1], ["O", 4]]],
];
const masseMol = (comp) => comp.reduce((s, [e, k]) => s + k * MA[e], 0);
const donneesMA = (comp) => comp.map(([e]) => `$M(\\mathrm{${e}}) = ${sci(MA[e], 3)}$`).join(", ");
const detailM = (comp) => comp.map(([e, k]) => (k > 1 ? `${k} \\times ${sci(MA[e], 3)}` : sci(MA[e], 3))).join(" + ");

const automatismes = [
  () => {
    const [f, nom, comp] = choix(ESPECES), M = masseMol(comp);
    return { texte: `Masse molaire ${de(nom)} $\\mathrm{${f}}$ ? Données (en $\\mathrm{g\\cdot mol^{-1}}$) : ${donneesMA(comp)}.`, reponse: res(M, U.gmol), competence: "masseMolaire", correction: `$M = ${detailM(comp)} = ${sci(M, 4)}\\ \\mathrm{g\\cdot mol^{-1}}$.` };
  },
  () => {
    const [f, nom, comp] = choix(ESPECES), M = masseMol(comp), m = entier(5, 200) / 10;
    return { texte: `Quantité de matière contenue dans $m = ${sci(m, 3)}\\ \\mathrm{g}$ ${de(nom)} $\\mathrm{${f}}$ ($M = ${sci(M, 4)}\\ \\mathrm{g\\cdot mol^{-1}}$) ?`, reponse: res(m / M, U.mol), competence: "masseMolaire", correction: `$n = \\dfrac{m}{M} = \\dfrac{${sci(m, 3)}}{${sci(M, 4)}} = ${sci(m / M, 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const [f, nom] = choix([["O_2", "dioxygène"], ["CO_2", "dioxyde de carbone"], ["CH_4", "méthane"], ["H_2", "dihydrogène"], ["N_2", "diazote"]]);
    const V = entier(5, 300) / 10;
    return { texte: `Quantité ${de(nom)} $\\mathrm{${f}}$ dans un volume $V = ${sci(V, 3)}\\ \\mathrm{L}$ de gaz ($V_m = 24{,}0\\ \\mathrm{L\\cdot mol^{-1}}$) ?`, reponse: res(V / VM, U.mol), competence: "volumeMolaire", correction: `$n = \\dfrac{V}{V_m} = \\dfrac{${sci(V, 3)}}{24{,}0} = ${sci(V / VM, 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const c = choix([0.0100, 0.0200, 0.0500, 0.100, 0.200, 0.500]), V = choix([10, 20, 25, 50, 100, 200, 250]);
    return { texte: `Quantité de soluté dans $V = ${V}\\ \\mathrm{mL}$ d'une solution de concentration $c = ${sci(c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$ ?`, reponse: res(c * V * 1e-3, U.mol), competence: "concentration", correction: `$n = c \\times V = ${sci(c, 3)} \\times ${sci(V * 1e-3, 3)} = ${sci(c * V * 1e-3, 3)}\\ \\mathrm{mol}$ (V en L).` };
  },
  () => {
    const [f, nom, comp] = choix(ESPECES.filter((e) => e[0] !== "H_2O" && e[0] !== "CO_2")), M = masseMol(comp), cm = entier(5, 200) / 10;
    return { texte: `Une solution ${de(nom)} $\\mathrm{${f}}$ ($M = ${sci(M, 4)}\\ \\mathrm{g\\cdot mol^{-1}}$) a une concentration en masse $C_m = ${sci(cm, 3)}\\ \\mathrm{g\\cdot L^{-1}}$. Concentration en quantité de matière ?`, reponse: res(cm / M, U.molL), competence: "concentration", correction: `$c = \\dfrac{C_m}{M} = \\dfrac{${sci(cm, 3)}}{${sci(M, 4)}} = ${sci(cm / M, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
  () => {
    const [nom, rho, M] = choix([["d'éthanol", 0.789, 46.0], ["d'acétone", 0.784, 58.0], ["de cyclohexane", 0.779, 84.0], ["d'eau", 1.00, 18.0]]);
    const V = choix([5, 10, 20, 25, 50]);
    return { texte: `Quantité de matière dans $${V}\\ \\mathrm{mL}$ ${nom} liquide ($\\rho = ${sci(rho, 3)}\\ \\mathrm{g\\cdot mL^{-1}}$, $M = ${sci(M, 3)}\\ \\mathrm{g\\cdot mol^{-1}}$) ?`, reponse: res((rho * V) / M, U.mol), competence: "quantite", correction: `$m = \\rho V = ${sci(rho * V, 3)}\\ \\mathrm{g}$ puis $n = \\dfrac{m}{M} = ${sci((rho * V) / M, 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const [f, nom, comp] = choix(ESPECES), M = masseMol(comp);
    return { texte: `Masse d'une entité ${de(nom)} $\\mathrm{${f}}$ ($M = ${sci(M, 4)}\\ \\mathrm{g\\cdot mol^{-1}}$, $N_A = 6{,}02 \\times 10^{23}\\ \\mathrm{mol^{-1}}$) ?`, reponse: res(M / N_A, U.g), competence: "masseMolaire", correction: `$m_{\\text{entité}} = \\dfrac{M}{N_A} = \\dfrac{${sci(M, 4)}}{6{,}02 \\times 10^{23}} = ${sci(M / N_A, 3)}\\ \\mathrm{g}$.` };
  },
  () => {
    const ce = entier(2, 8) * 1e-4, Ae = entier(30, 90) / 100, Ax = Math.round(Ae * entier(30, 180)) / 100;
    const cx = (ce * Ax) / Ae;
    return { texte: `Une solution étalon de concentration $${sci(ce, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$ a une absorbance $${sci(Ae, 2)}$. Une solution de la même espèce a une absorbance $${sci(Ax, 2)}$ (même longueur d'onde, même cuve). Sa concentration ?`, reponse: res(cx, U.molL), competence: "absorbance", correction: `Loi de Beer-Lambert : $A = kc$, donc $c = c_e\\dfrac{A}{A_e} = ${sci(ce, 2)} \\times \\dfrac{${sci(Ax, 2)}}{${sci(Ae, 2)}} = ${sci(cx, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
  () => {
    const ce = entier(2, 10), se = ce * entier(110, 126) / 10, sx = Math.round(se * entier(40, 180) / 10) / 10;
    return { texte: `Dosage par étalonnage conductimétrique (solutions diluées, $\\sigma$ proportionnelle à $c$) : un étalon à $${ce}\\ \\mathrm{mmol\\cdot L^{-1}}$ a une conductivité $${sci(se, 3)}\\ \\mathrm{mS\\cdot m^{-1}}$. La solution inconnue donne $${sci(sx, 3)}\\ \\mathrm{mS\\cdot m^{-1}}$. Sa concentration (en $\\mathrm{mmol\\cdot L^{-1}}$) ?`, reponse: res((ce * sx) / se, "\\mathrm{mmol\\cdot L^{-1}}"), competence: "etalonnage", correction: `$\\sigma = kc$ donc $c = c_e\\dfrac{\\sigma}{\\sigma_e} = ${sci((ce * sx) / se, 3)}\\ \\mathrm{mmol\\cdot L^{-1}}$.` };
  },
  () => {
    const [abs, vue, ex] = choix([["le rouge", "cyan (bleu-vert)", "comme les ions $\\mathrm{Cu^{2+}}$"], ["le vert", "magenta (violet-pourpre)", "comme les ions $\\mathrm{MnO_4^-}$"], ["le bleu", "jaune", "comme le diiode dilué"]]);
    const autres = ["cyan (bleu-vert)", "magenta (violet-pourpre)", "jaune", "rouge", "vert", "bleu"].filter((c) => c !== vue && !abs.endsWith(c));
    return { texte: `Une espèce en solution absorbe principalement dans ${abs}. Quelle est sa couleur ?`, reponse: qcmMelange(vue, abs.replace(/^le /, ""), ...autres.slice(0, 2)), competence: "absorbance", correction: `La couleur perçue est la couleur complémentaire de celle absorbée (diamétralement opposée sur le cercle chromatique) : ${vue}, ${ex}.` };
  },
  () => {
    const [t, v, c] = choix([
      ["La loi de Beer-Lambert $A = kc$ n'est valable que pour des solutions suffisamment diluées.", true, "Vrai : aux fortes concentrations l'absorbance n'est plus proportionnelle à $c$."],
      ["L'absorbance s'exprime en $\\mathrm{mol\\cdot L^{-1}}$.", false, "Faux : l'absorbance est sans unité."],
      ["Pour un dosage spectrophotométrique, on se place en général à la longueur d'onde du maximum d'absorption.", true, "Vrai : la mesure y est la plus sensible et la plus précise."],
      ["Une mole de n'importe quel gaz occupe le même volume, à température et pression données.", true, "Vrai : le volume molaire ne dépend pas de la nature du gaz."],
      ["Le volume molaire d'un liquide vaut aussi environ $24\\ \\mathrm{L\\cdot mol^{-1}}$.", false, "Faux : le volume molaire $V_m$ ne concerne que les gaz."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: /gaz|liquide/.test(t) ? "volumeMolaire" : "absorbance", correction: c };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const m = choix([4, 5, 6]), k = entier(1, 3), V = entier(12, 25) * 10, M = 342.0;
    const n = (k * m) / M, c = n / (V * 1e-3);
    return {
      titre: "Du sucre dans un thé",
      enonce: `On dissout ${k} morceau${k > 1 ? "x" : ""} de sucre de $${m}{,}0\\ \\mathrm{g}$ chacun (saccharose $\\mathrm{C_{12}H_{22}O_{11}}$) dans $${V}\\ \\mathrm{mL}$ de thé. On néglige la variation de volume. Données : $M(\\mathrm{C}) = 12{,}0$ ; $M(\\mathrm{H}) = 1{,}0$ ; $M(\\mathrm{O}) = 16{,}0\\ \\mathrm{g\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Masse molaire du saccharose :", reponse: res(M, U.gmol), competence: "masseMolaire", correction: `$M = 12 \\times 12{,}0 + 22 \\times 1{,}0 + 11 \\times 16{,}0 = 342\\ \\mathrm{g\\cdot mol^{-1}}$.` },
        { texte: "Quantité de saccharose dissoute :", reponse: res(n, U.mol), competence: "masseMolaire", correction: `$n = \\dfrac{m}{M} = \\dfrac{${k * m}{,}0}{342} = ${sci(n, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Concentration en saccharose du thé :", reponse: res(c, U.molL), competence: "concentration", correction: `$c = \\dfrac{n}{V} = \\dfrac{${sci(n, 3)}}{${sci(V * 1e-3, 3)}} = ${sci(c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const m = entier(10, 45) * 10, M = 58.0, n = m / M, V = n * VM;
    return {
      titre: "Cartouche de camping-gaz",
      enonce: `Une cartouche de camping contient $${m}\\ \\mathrm{g}$ de butane $\\mathrm{C_4H_{10}}$ ($M = 58{,}0\\ \\mathrm{g\\cdot mol^{-1}}$), liquéfié sous pression. Dans les conditions de la pièce, $V_m = 24{,}0\\ \\mathrm{L\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Quantité de butane dans la cartouche :", reponse: res(n, U.mol), competence: "masseMolaire", correction: `$n = \\dfrac{m}{M} = \\dfrac{${m}}{58{,}0} = ${sci(n, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Volume qu'occuperait ce butane à l'état gazeux dans la pièce :", reponse: res(V, U.L), competence: "volumeMolaire", correction: `$V = n V_m = ${sci(n, 3)} \\times 24{,}0 = ${sci(V, 3)}\\ \\mathrm{L}$.` },
        { texte: "Nombre de molécules de butane :", reponse: res(n * N_A, ""), competence: "masseMolaire", correction: `$N = n N_A = ${sci(n, 3)} \\times 6{,}02 \\times 10^{23} = ${sci(n * N_A, 3)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const Ve = entier(30, 80), Vw = 100 - Ve, rhoE = 0.789, ME = 46.0, MW = 18.0;
    const nE = (rhoE * Ve) / ME, nW = (1.0 * Vw) / MW;
    return {
      titre: "Préparation d'un mélange eau-éthanol",
      enonce: `Pour fabriquer un gel hydroalcoolique, on mélange $${Ve}\\ \\mathrm{mL}$ d'éthanol $\\mathrm{C_2H_6O}$ ($\\rho = 0{,}789\\ \\mathrm{g\\cdot mL^{-1}}$) et $${Vw}\\ \\mathrm{mL}$ d'eau ($\\rho = 1{,}00\\ \\mathrm{g\\cdot mL^{-1}}$). $M(\\mathrm{C}) = 12{,}0$ ; $M(\\mathrm{H}) = 1{,}0$ ; $M(\\mathrm{O}) = 16{,}0\\ \\mathrm{g\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Masse molaire de l'éthanol :", reponse: res(ME, U.gmol), competence: "masseMolaire", correction: `$M = 2 \\times 12{,}0 + 6 \\times 1{,}0 + 16{,}0 = 46{,}0\\ \\mathrm{g\\cdot mol^{-1}}$.` },
        { texte: "Quantité d'éthanol :", reponse: res(nE, U.mol), competence: "quantite", correction: `$m = \\rho V = ${sci(rhoE * Ve, 3)}\\ \\mathrm{g}$, $n = \\dfrac{m}{M} = ${sci(nE, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Quantité d'eau ($M = 18{,}0\\ \\mathrm{g\\cdot mol^{-1}}$) :", reponse: res(nW, U.mol), competence: "quantite", correction: `$m = ${Vw}\\ \\mathrm{g}$, $n = \\dfrac{${Vw}}{18{,}0} = ${sci(nW, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Espèce présente en plus grande quantité de matière :", reponse: qcmMelange(nW > nE ? "l'eau" : "l'éthanol", nW > nE ? "l'éthanol" : "l'eau", "elles sont en quantités égales"), competence: "quantite", correction: `$n(\\text{eau}) = ${sci(nW, 3)}\\ \\mathrm{mol}$ et $n(\\text{éthanol}) = ${sci(nE, 3)}\\ \\mathrm{mol}$ : c'est ${nW > nE ? "l'eau" : "l'éthanol"}. On compare des quantités de matière, pas des volumes.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(110, 160) * 100; // L·mol⁻¹ (cuve 1 cm)
    const ce = [1, 2, 3, 4, 5].map((i) => i * 1e-5);
    const Ae = ce.map((c) => Math.round(k * c * 100) / 100);
    const cfille = entier(15, 45) * 1e-6, Ax = Math.round(k * cfille * 100) / 100, cx = Ax / k, F = 10, M = 793;
    const tab = `\\begin{array}{|c|c|c|c|c|c|}\\hline c\\ (\\mathrm{\\mu mol\\cdot L^{-1}}) & 10 & 20 & 30 & 40 & 50 \\\\ \\hline A & ${Ae.map((a) => sci(a, 2)).join(" & ")} \\\\ \\hline\\end{array}`;
    return {
      titre: "Colorant bleu dans un sirop",
      enonce: `On dose le colorant bleu patenté (E131, $M = 793\\ \\mathrm{g\\cdot mol^{-1}}$) d'un sirop de menthe. On mesure à $640\\ \\mathrm{nm}$ l'absorbance d'une gamme étalon : $$${tab}$$ Le sirop est dilué $10$ fois ; la solution diluée a une absorbance $A = ${sci(Ax, 2)}$.`,
      questions: [
        { texte: "Coefficient $k$ de la loi $A = kc$ (en $\\mathrm{L\\cdot mol^{-1}}$) :", reponse: res(k, "\\mathrm{L\\cdot mol^{-1}}", { rel: 0.03 }), competence: "absorbance", correction: `Les points sont alignés sur une droite passant par l'origine, de coefficient directeur $k = \\dfrac{${sci(Ae[4], 2)}}{5{,}0 \\times 10^{-5}} \\approx ${sci(k, 3)}\\ \\mathrm{L\\cdot mol^{-1}}$.` },
        { texte: "Concentration en colorant de la solution diluée :", reponse: res(cx, U.molL, { rel: 0.03 }), competence: "etalonnage", correction: `$c = \\dfrac{A}{k} = \\dfrac{${sci(Ax, 2)}}{${sci(k, 3)}} = ${sci(cx, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "Concentration en colorant du sirop :", reponse: res(F * cx, U.molL, { rel: 0.03 }), competence: "etalonnage", correction: `Dilution par 10 : $c_{\\text{sirop}} = 10\\,c = ${sci(F * cx, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "Concentration en masse de colorant dans le sirop (en $\\mathrm{mg\\cdot L^{-1}}$) :", reponse: res(F * cx * M * 1000, "\\mathrm{mg\\cdot L^{-1}}", { rel: 0.03 }), competence: "concentration", correction: `$C_m = c\\,M = ${sci(F * cx, 3)} \\times 793 = ${sci(F * cx * M, 3)}\\ \\mathrm{g\\cdot L^{-1}} = ${sci(F * cx * M * 1000, 3)}\\ \\mathrm{mg\\cdot L^{-1}}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const M = 158.0, k = entier(22, 25) * 100; // L·mol⁻¹ à 530 nm
    const ce = 1.0e-4, Ae = Math.round(k * ce * 1000) / 1000;
    const cmx = entier(90, 110) / 10; // mg/L
    const cx = cmx * 1e-3 / M, Ax = Math.round(k * cx * 1000) / 1000;
    const cCalc = (ce * Ax) / Ae, cmCalc = cCalc * M * 1000;
    return {
      titre: "Contrôle qualité de l'eau de Dakin",
      enonce: `L'étiquette d'une eau de Dakin (antiseptique) indique $10\\ \\mathrm{mg}$ de permanganate de potassium $\\mathrm{KMnO_4}$ ($M = 158\\ \\mathrm{g\\cdot mol^{-1}}$) par litre, ce qui lui donne sa couleur rose. À $530\\ \\mathrm{nm}$, une solution étalon de permanganate à $1{,}0 \\times 10^{-4}\\ \\mathrm{mol\\cdot L^{-1}}$ a une absorbance $${sci(Ae, 3)}$ ; l'eau de Dakin, non diluée, a une absorbance $${sci(Ax, 3)}$.`,
      questions: [
        { texte: "La couleur rose-violet de l'ion permanganate s'explique parce qu'il absorbe surtout :", reponse: qcmMelange("le vert", "le rouge", "le violet", "le bleu"), competence: "absorbance", correction: "Il absorbe vers $530\\ \\mathrm{nm}$ (vert) ; on perçoit la couleur complémentaire, magenta." },
        { texte: "Concentration en permanganate de l'eau de Dakin :", reponse: res(cCalc, U.molL), competence: "etalonnage", correction: `$c = c_e\\dfrac{A}{A_e} = 1{,}0 \\times 10^{-4} \\times \\dfrac{${sci(Ax, 3)}}{${sci(Ae, 3)}} = ${sci(cCalc, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "Concentration en masse correspondante (en $\\mathrm{mg\\cdot L^{-1}}$) :", reponse: res(cmCalc, "\\mathrm{mg\\cdot L^{-1}}"), competence: "concentration", correction: `$C_m = cM = ${sci(cCalc, 3)} \\times 158 = ${sci(cmCalc / 1000, 3)}\\ \\mathrm{g\\cdot L^{-1}} = ${sci(cmCalc, 3)}\\ \\mathrm{mg\\cdot L^{-1}}$.` },
        { texte: "Masse de permanganate dans un flacon de $250\\ \\mathrm{mL}$ (en mg) :", reponse: res(cmCalc * 0.25, U.mg), competence: "concentration", correction: `$m = C_m V = ${sci(cmCalc, 3)} \\times 0{,}250 = ${sci(cmCalc * 0.25, 3)}\\ \\mathrm{mg}$ (proche des $2{,}5\\ \\mathrm{mg}$ attendus).` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
