// Banque d'exercices interactifs : physique-chimie Seconde, Solutions aqueuses et concentration en masse.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  solution: { libelle: "Soluté, solvant, solution aqueuse", partie: "Cours", titre: "1. Soluté, solvant, solution" },
  cm: { libelle: "Concentration en masse", partie: "Cours", titre: "2. Concentration en masse" },
  rhocm: { libelle: "Masse volumique et concentration en masse", partie: "Cours", titre: "2. Concentration en masse" },
  saturation: { libelle: "Concentration maximale (solubilité)", partie: "Cours", titre: "3. Concentration maximale" },
  dissolution: { libelle: "Préparer une solution par dissolution", partie: "Fiches méthodes", titre: "Préparer une solution par dissolution" },
  dilution: { libelle: "Préparer une solution par dilution", partie: "Fiches méthodes", titre: "Préparer une solution par dilution" },
  etalonnage: { libelle: "Dosage par étalonnage", partie: "Fiches méthodes", titre: "Exploiter une gamme d'étalonnage" },
};

const gL = U.gL;

const automatismes = [
  () => {
    const m = entier(1, 40), V = choix([50, 100, 200, 250, 500]);
    return { texte: `On dissout $${m}\\ \\mathrm{g}$ de soluté dans de l'eau pour obtenir $${V}\\ \\mathrm{mL}$ de solution. Concentration en masse ?`, reponse: res(m / (V / 1000), gL), competence: "cm", correction: `$C_m = \\dfrac{m}{V} = \\dfrac{${m}}{${sci(V / 1000, 3)}} = ${sci(m / (V / 1000), 3)}\\ \\mathrm{g\\cdot L^{-1}}$ (volume en litres).` };
  },
  () => {
    const C = entier(2, 150), V = choix([50, 100, 200, 250, 500, 1000]);
    return { texte: `Masse de soluté à peser pour préparer $${V}\\ \\mathrm{mL}$ de solution à $C_m = ${C}\\ \\mathrm{g\\cdot L^{-1}}$ ?`, reponse: res(C * V / 1000, U.g), competence: "dissolution", correction: `$m = C_m \\times V = ${C} \\times ${sci(V / 1000, 3)} = ${sci(C * V / 1000, 3)}\\ \\mathrm{g}$.` };
  },
  () => {
    const C = entier(5, 120), m = entier(1, 30);
    return { texte: `Volume de solution à $C_m = ${C}\\ \\mathrm{g\\cdot L^{-1}}$ qui contient $${m}\\ \\mathrm{g}$ de soluté, en mL ?`, reponse: res(1000 * m / C, U.mL), competence: "cm", correction: `$V = \\dfrac{m}{C_m} = \\dfrac{${m}}{${C}} = ${sci(m / C, 3)}\\ \\mathrm{L} = ${sci(1000 * m / C, 3)}\\ \\mathrm{mL}$.` };
  },
  () => {
    const C0 = entier(10, 200), F = choix([2, 4, 5, 10, 20, 25, 50]);
    return { texte: `On dilue $${F}$ fois une solution mère de concentration $${C0}\\ \\mathrm{g\\cdot L^{-1}}$. Concentration de la solution fille ?`, reponse: res(C0 / F, gL), competence: "dilution", correction: `$C_f = \\dfrac{C_0}{F} = \\dfrac{${C0}}{${F}} = ${sci(C0 / F, 3)}\\ \\mathrm{g\\cdot L^{-1}}$.` };
  },
  () => {
    const [Vf, V0] = choix([[100, 10], [100, 20], [50, 5], [50, 10], [200, 20], [250, 25], [100, 5], [250, 10], [500, 50]]);
    return { texte: `On prélève $${V0}\\ \\mathrm{mL}$ de solution mère que l'on complète à $${Vf}\\ \\mathrm{mL}$ avec de l'eau. Facteur de dilution ?`, reponse: res(Vf / V0, ""), competence: "dilution", correction: `$F = \\dfrac{V_f}{V_0} = \\dfrac{${Vf}}{${V0}} = ${Vf / V0}$.` };
  },
  () => {
    const C0 = entier(20, 200), Cf = C0 / choix([2, 4, 5, 10]), Vf = choix([50, 100, 200, 250]);
    return { texte: `Volume de solution mère ($C_0 = ${C0}\\ \\mathrm{g\\cdot L^{-1}}$) à prélever pour préparer $${Vf}\\ \\mathrm{mL}$ de solution fille à $${sci(Cf, 3)}\\ \\mathrm{g\\cdot L^{-1}}$ ?`, reponse: res(Cf * Vf / C0, U.mL), competence: "dilution", correction: `Conservation de la masse de soluté : $C_0V_0 = C_fV_f$ donc $V_0 = \\dfrac{C_fV_f}{C_0} = \\dfrac{${sci(Cf, 3)} \\times ${Vf}}{${C0}} = ${sci(Cf * Vf / C0, 3)}\\ \\mathrm{mL}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Dans l'eau sucrée, le sucre est :", ["le soluté", "le solvant", "la solution"], "solution"],
      ["Dans une solution aqueuse, le solvant est :", ["l'eau", "l'espèce dissoute", "le mélange obtenu"], "solution"],
      ["Pour préparer une solution de volume précis, on utilise :", ["une fiole jaugée", "un bécher", "une éprouvette graduée"], "dissolution"],
      ["Pour prélever précisément $10{,}0\\ \\mathrm{mL}$ de solution mère, on utilise :", ["une pipette jaugée", "un bécher", "une éprouvette graduée"], "dilution"],
      ["Lors d'une dilution, la masse de soluté :", ["se conserve", "augmente", "diminue"], "dilution"],
      ["Lors d'une dilution, la concentration en masse :", ["diminue", "augmente", "reste la même"], "dilution"],
      ["Si l'on ajoute du soluté au-delà de la concentration maximale :", ["il ne se dissout plus (solution saturée)", "la concentration continue d'augmenter", "le solvant s'évapore"], "saturation"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const s = choix([[360, "sel"], [2000, "sucre"]]), V = choix([50, 100, 200, 250]);
    return { texte: `La concentration maximale du ${s[1]} dans l'eau vaut environ $${sci(s[0], 4)}\\ \\mathrm{g\\cdot L^{-1}}$. Masse maximale de ${s[1]} que l'on peut dissoudre dans $${V}\\ \\mathrm{mL}$ de solution ?`, reponse: res(s[0] * V / 1000, U.g), competence: "saturation", correction: `$m_{\\max} = C_{\\max} \\times V = ${sci(s[0], 4)} \\times ${sci(V / 1000, 3)} = ${sci(s[0] * V / 1000, 3)}\\ \\mathrm{g}$.` };
  },
  () => {
    const k = entier(2, 9) * 10, Cm = entier(5, 40) / 10;
    const A = k * Cm / 100;
    return { texte: `Une droite d'étalonnage donne $A = ${sci(k / 100, 2)} \\times C_m$ ($C_m$ en $\\mathrm{g\\cdot L^{-1}}$). Une solution inconnue a pour mesure $A = ${sci(A, 3)}$. Sa concentration ?`, reponse: res(Cm, gL), competence: "etalonnage", correction: `$C_m = \\dfrac{A}{${sci(k / 100, 2)}} = \\dfrac{${sci(A, 3)}}{${sci(k / 100, 2)}} = ${sci(Cm, 3)}\\ \\mathrm{g\\cdot L^{-1}}$.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["La concentration en masse et la masse volumique d'une solution sont deux grandeurs identiques.", false, "rhocm", "Faux : $\\rho = \\dfrac{m_{\\text{solution}}}{V}$ alors que $C_m = \\dfrac{m_{\\text{soluté}}}{V}$."],
      ["La concentration en masse s'exprime en $\\mathrm{g\\cdot L^{-1}}$.", true, "cm", "Vrai : masse de soluté (g) divisée par volume de solution (L)."],
      ["Dans $C_m = \\dfrac{m}{V}$, $V$ est le volume de solvant ajouté.", false, "cm", "Faux : $V$ est le volume de la solution."],
      ["Une solution saturée contient du soluté non dissous.", true, "saturation", "Vrai : le soluté en excès reste au fond."],
      ["Une échelle de teintes permet d'estimer une concentration par comparaison de couleurs.", true, "etalonnage", "Vrai : la couleur est d'autant plus intense que la concentration est grande."],
      ["Diluer 10 fois revient à multiplier le volume par 10.", true, "dilution", "Vrai : $V_f = 10\\,V_0$ et $C_f = C_0 / 10$."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
  () => {
    const ms = entier(5, 50), V = choix([100, 200, 250, 500]), me = Math.round(V * 0.998);
    const rho = (ms + me) / V * 1000;
    return { texte: `On dissout $${ms}\\ \\mathrm{g}$ de sel dans de l'eau : la solution obtenue a un volume de $${V}\\ \\mathrm{mL}$ et une masse de $${ms + me}\\ \\mathrm{g}$. Masse volumique de la solution en $\\mathrm{g\\cdot L^{-1}}$ ?`, reponse: res(rho, gL), competence: "rhocm", correction: `$\\rho = \\dfrac{m_{\\text{solution}}}{V} = \\dfrac{${ms + me}}{${sci(V / 1000, 3)}} = ${sci(rho, 3)}\\ \\mathrm{g\\cdot L^{-1}}$ (à ne pas confondre avec $C_m = ${sci(ms * 1000 / V, 3)}\\ \\mathrm{g\\cdot L^{-1}}$).` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const C = entier(5, 50), V = choix([100, 200, 250]);
    return {
      titre: "Préparer une solution sucrée",
      enonce: `On veut préparer $V = ${V}{,}0\\ \\mathrm{mL}$ d'une solution de glucose de concentration en masse $C_m = ${C}{,}0\\ \\mathrm{g\\cdot L^{-1}}$.`,
      questions: [
        { texte: "Le soluté est :", reponse: qcmMelange("le glucose", "l'eau", "la solution"), competence: "solution", correction: "Le glucose est l'espèce dissoute : c'est le soluté ; l'eau est le solvant." },
        { texte: "Masse de glucose à peser :", reponse: res(C * V / 1000, U.g), competence: "dissolution", correction: `$m = C_m V = ${C} \\times ${sci(V / 1000, 3)} = ${sci(C * V / 1000, 3)}\\ \\mathrm{g}$.` },
        { texte: "Verrerie dans laquelle on prépare la solution :", reponse: qcmMelange(`une fiole jaugée de $${V}\\ \\mathrm{mL}$`, `un bécher de $${V}\\ \\mathrm{mL}$`, "une éprouvette graduée"), competence: "dissolution", correction: "La fiole jaugée donne un volume précis." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const C0 = entier(10, 50) * 2, F = choix([5, 10, 20]), Vf = choix([50, 100]);
    const V0 = Vf / F;
    return {
      titre: "Dilution d'un sirop",
      enonce: `Un sirop de menthe a une concentration en sucre de $C_0 = ${C0}\\ \\mathrm{g\\cdot L^{-1}}$. On prépare $${Vf}{,}0\\ \\mathrm{mL}$ de boisson en diluant le sirop $${F}$ fois.`,
      questions: [
        { texte: "Concentration en sucre de la boisson :", reponse: res(C0 / F, gL), competence: "dilution", correction: `$C_f = \\dfrac{C_0}{F} = ${sci(C0 / F, 3)}\\ \\mathrm{g\\cdot L^{-1}}$.` },
        { texte: "Volume de sirop à prélever en mL :", reponse: res(V0, U.mL), competence: "dilution", correction: `$V_0 = \\dfrac{V_f}{F} = \\dfrac{${Vf}}{${F}} = ${sci(V0, 3)}\\ \\mathrm{mL}$.` },
        { texte: "Masse de sucre dans la boisson :", reponse: res(C0 * V0 / 1000, U.g), competence: "cm", correction: `$m = C_f V_f = ${sci(C0 / F, 3)} \\times ${sci(Vf / 1000, 3)} = ${sci(C0 * V0 / 1000, 3)}\\ \\mathrm{g}$ : c'est aussi la masse contenue dans le sirop prélevé.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const Cmax = 360, V = choix([50, 100]), m = entier(10, 50);
    const C = m / (V / 1000), sature = C > Cmax;
    return {
      titre: "Eau salée saturée ?",
      enonce: `On ajoute $${m}\\ \\mathrm{g}$ de sel dans de l'eau et on complète à $${V}\\ \\mathrm{mL}$. La concentration maximale du sel dans l'eau est $C_{\\max} = 360\\ \\mathrm{g\\cdot L^{-1}}$ à $20\\ ^{\\circ}\\mathrm{C}$.`,
      questions: [
        { texte: "Concentration en masse si tout le sel se dissout :", reponse: res(C, gL), competence: "cm", correction: `$C = \\dfrac{${m}}{${sci(V / 1000, 3)}} = ${sci(C, 3)}\\ \\mathrm{g\\cdot L^{-1}}$.` },
        { texte: "Tout le sel se dissout-il ?", reponse: sature ? qcmMelange("non, la solution est saturée", "oui") : qcmMelange("oui", "non, la solution est saturée"), competence: "saturation", correction: sature ? `$${sci(C, 3)} > 360$ : on dépasse la concentration maximale, une partie du sel reste solide.` : `$${sci(C, 3)} < 360$ : tout le sel se dissout.` },
        { texte: "Masse maximale de sel dissous dans ce volume :", reponse: res(Cmax * V / 1000, U.g), competence: "saturation", correction: `$m_{\\max} = 360 \\times ${sci(V / 1000, 3)} = ${sci(Cmax * V / 1000, 3)}\\ \\mathrm{g}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(30, 45) / 100, Cx = entier(20, 120);
    const rhoX = 998 + k * Cx;
    return {
      titre: "Dosage par masse volumique",
      enonce: `Pour des solutions de sucre, on a mesuré la masse volumique pour plusieurs concentrations : la droite d'étalonnage a pour équation $\\rho = 998 + ${sci(k, 3)} \\times C_m$ ($\\rho$ en $\\mathrm{g\\cdot L^{-1}}$, $C_m$ en $\\mathrm{g\\cdot L^{-1}}$). Un soda a une masse volumique de $${sci(rhoX, 4)}\\ \\mathrm{g\\cdot L^{-1}}$.`,
      questions: [
        { texte: "Masse volumique de l'eau pure d'après le modèle :", reponse: res(998, gL), competence: "etalonnage", correction: "Pour $C_m = 0$ : $\\rho = 998\\ \\mathrm{g\\cdot L^{-1}}$." },
        { texte: "Concentration en sucre du soda :", reponse: res(Cx, gL), competence: "etalonnage", correction: `$C_m = \\dfrac{\\rho - 998}{${sci(k, 3)}} = \\dfrac{${sci(rhoX - 998, 3)}}{${sci(k, 3)}} = ${sci(Cx, 3)}\\ \\mathrm{g\\cdot L^{-1}}$.` },
        { texte: "Masse de sucre dans une canette de $33\\ \\mathrm{cL}$ :", reponse: res(Cx * 0.33, U.g), competence: "cm", correction: `$m = C_m V = ${sci(Cx, 3)} \\times 0{,}33 = ${sci(Cx * 0.33, 3)}\\ \\mathrm{g}$.` },
        { texte: "La masse volumique du soda est supérieure à sa concentration en sucre car :", reponse: qcmMelange("$\\rho$ compte la masse de toute la solution, eau comprise", "le sucre est plus dense que l'eau", "les deux grandeurs n'ont pas la même unité"), competence: "rhocm", correction: "$\\rho$ = masse de solution / volume ; $C_m$ = masse de soluté seul / volume." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const C0 = entier(4, 10) * 10, Ct = [1, 2, 4, 5].map((d) => C0 / (d * 2));
    const i = entier(0, 3), Cf = Ct[i], Vf = 50, V0 = Cf * Vf / C0;
    const mX = entier(15, 35) / 10, VX = choix([100, 200]);
    return {
      titre: "Échelle de teintes",
      enonce: `À partir d'une solution mère de sulfate de cuivre à $C_0 = ${C0}\\ \\mathrm{g\\cdot L^{-1}}$, on prépare une échelle de teintes de $${Vf}{,}0\\ \\mathrm{mL}$ : ${Ct.map((c) => `$${sci(c, 3)}$`).join(", ")} $\\mathrm{g\\cdot L^{-1}}$. Une solution inconnue, obtenue en dissolvant $${sci(mX, 2)}\\ \\mathrm{g}$ dans $${VX}\\ \\mathrm{mL}$, a une teinte comparable à celle de la solution à $${sci(Ct.find((c) => Math.abs(c - mX / (VX / 1000)) === Math.min(...Ct.map((d) => Math.abs(d - mX / (VX / 1000))))), 3)}\\ \\mathrm{g\\cdot L^{-1}}$.`,
      questions: [
        { texte: `Volume de solution mère pour la solution à $${sci(Cf, 3)}\\ \\mathrm{g\\cdot L^{-1}}$, en mL :`, reponse: res(V0, U.mL), competence: "dilution", correction: `$V_0 = \\dfrac{C_fV_f}{C_0} = \\dfrac{${sci(Cf, 3)} \\times 50}{${C0}} = ${sci(V0, 3)}\\ \\mathrm{mL}$.` },
        { texte: "Facteur de dilution correspondant :", reponse: res(C0 / Cf, ""), competence: "dilution", correction: `$F = \\dfrac{C_0}{C_f} = ${sci(C0 / Cf, 3)}$.` },
        { texte: "Concentration réelle de la solution inconnue :", reponse: res(mX / (VX / 1000), gL), competence: "cm", correction: `$C = \\dfrac{${sci(mX, 2)}}{${sci(VX / 1000, 2)}} = ${sci(mX / (VX / 1000), 3)}\\ \\mathrm{g\\cdot L^{-1}}$.` },
        { texte: "Pour affiner le résultat d'une échelle de teintes, on peut :", reponse: qcmMelange("préparer des solutions étalons plus rapprochées", "utiliser des tubes de tailles différentes", "diluer la solution inconnue sans le noter"), competence: "etalonnage", correction: "Des étalons plus rapprochés encadrent plus finement la concentration inconnue." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
