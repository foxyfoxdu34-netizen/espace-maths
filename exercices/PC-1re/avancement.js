// Banque d'exercices interactifs : physique-chimie Première, Avancement d'une réaction.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  evolution: { libelle: "Évolution des quantités de matière", partie: "Cours", titre: "1. Évolution des quantités de matière" },
  tableau: { libelle: "Avancement et tableau d'avancement", partie: "Cours", titre: "2. Avancement et tableau d'avancement" },
  limitant: { libelle: "Avancement maximal et réactif limitant", partie: "Cours", titre: "3. Avancement maximal et réactif limitant" },
  stoechio: { libelle: "Mélange stœchiométrique", partie: "Cours", titre: "5. Mélange stœchiométrique" },
  final: { libelle: "Avancement final, transformation totale ou non totale", partie: "Cours", titre: "4. Transformations totales et non totales" },
  etatFinal: { libelle: "Déterminer la composition de l'état final", partie: "Fiches méthodes", titre: "Déterminer le réactif limitant et l'état final" },
};

const VM = 24.0;
// Réactions à deux réactifs : A, B, produits [[coef, formule]]
const REACTIONS = [
  { A: [1, "CH_4"], B: [2, "O_2"], P: [[1, "CO_2"], [2, "H_2O"]] },
  { A: [1, "C_3H_8"], B: [5, "O_2"], P: [[3, "CO_2"], [4, "H_2O"]] },
  { A: [1, "C_2H_6O"], B: [3, "O_2"], P: [[2, "CO_2"], [3, "H_2O"]] },
  { A: [2, "H_2"], B: [1, "O_2"], P: [[2, "H_2O"]] },
  { A: [4, "Fe"], B: [3, "O_2"], P: [[2, "Fe_2O_3"]] },
  { A: [2, "Al"], B: [6, "H^+"], P: [[2, "Al^{3+}"], [3, "H_2"]] },
  { A: [1, "CaCO_3"], B: [2, "H^+"], P: [[1, "Ca^{2+}"], [1, "CO_2"], [1, "H_2O"]] },
  { A: [1, "Cu^{2+}"], B: [2, "HO^-"], P: [[1, "Cu(OH)_2"]] },
  { A: [1, "Fe^{3+}"], B: [3, "HO^-"], P: [[1, "Fe(OH)_3"]] },
  { A: [2, "I^-"], B: [1, "S_2O_8^{2-}"], P: [[1, "I_2"], [2, "SO_4^{2-}"]] },
];
const terme = ([k, f]) => (k === 1 ? f : `${k}\\,${f}`);
const eq = (r) => `$\\mathrm{${terme(r.A)} + ${terme(r.B)} \\rightarrow ${r.P.map(terme).join(" + ")}}$`;
const sp = (f) => `$\\mathrm{${f}}$`;
// Quantités initiales (mmol) non stœchiométriques
function tirage() {
  const r = choix(REACTIONS);
  let nA, nB;
  do { nA = entier(10, 200) / 10; nB = entier(10, 200) / 10; } while (Math.abs(nA / r.A[0] - nB / r.B[0]) < 0.15 * Math.max(nA / r.A[0], nB / r.B[0]));
  const xA = nA / r.A[0], xB = nB / r.B[0], xmax = Math.min(xA, xB), limA = xA < xB;
  return { r, nA, nB, xA, xB, xmax, limA };
}
const enonceT = (t) => `Réaction ${eq(t.r)} ; état initial : $${sci(t.nA, 3)}\\ \\mathrm{mmol}$ de ${sp(t.r.A[1])} et $${sci(t.nB, 3)}\\ \\mathrm{mmol}$ de ${sp(t.r.B[1])}.`;
const corrXmax = (t) => `Si ${sp(t.r.A[1])} est limitant : $${sci(t.nA, 3)} - ${t.r.A[0] === 1 ? "" : t.r.A[0]}x = 0$, $x = ${sci(t.xA, 3)}$ ; si ${sp(t.r.B[1])} est limitant : $x = ${sci(t.xB, 3)}$. On garde la plus petite valeur : $x_{max} = ${sci(t.xmax, 3)}\\ \\mathrm{mmol}$`;

const automatismes = [
  () => {
    const t = tirage();
    return { texte: `${enonceT(t)} Transformation totale. Avancement maximal ?`, reponse: res(t.xmax, U.mmol), competence: "limitant", correction: `${corrXmax(t)}.` };
  },
  () => {
    const t = tirage(), L = t.limA ? t.r.A[1] : t.r.B[1], E = t.limA ? t.r.B[1] : t.r.A[1];
    return { texte: `${enonceT(t)} Quel est le réactif limitant ?`, reponse: qcmMelange(sp(L), sp(E), "aucun : le mélange est stœchiométrique"), competence: "limitant", correction: `$\\dfrac{n_A}{${t.r.A[0]}} = ${sci(t.xA, 3)}$ et $\\dfrac{n_B}{${t.r.B[0]}} = ${sci(t.xB, 3)}$ : le plus petit rapport désigne le réactif limitant, ${sp(L)}.` };
  },
  () => {
    const t = tirage(), [k, f, n0] = t.limA ? [t.r.B[0], t.r.B[1], t.nB] : [t.r.A[0], t.r.A[1], t.nA];
    return { texte: `${enonceT(t)} Transformation totale. Quantité de réactif en excès restant dans l'état final ?`, reponse: res(n0 - k * t.xmax, U.mmol), competence: "etatFinal", correction: `${corrXmax(t)}. Il reste $${sci(n0, 3)} - ${k === 1 ? "" : k + " \\times "}${sci(t.xmax, 3)} = ${sci(n0 - k * t.xmax, 3)}\\ \\mathrm{mmol}$ de ${sp(f)}.` };
  },
  () => {
    const t = tirage(), [k, f] = choix(t.r.P);
    return { texte: `${enonceT(t)} Transformation totale. Quantité de ${sp(f)} formée ?`, reponse: res(k * t.xmax, U.mmol), competence: "etatFinal", correction: `${corrXmax(t)}. $n(\\mathrm{${f}}) = ${k === 1 ? "" : k}x_{max} = ${sci(k * t.xmax, 3)}\\ \\mathrm{mmol}$.` };
  },
  () => {
    const t = tirage(), x = Math.round(t.xmax * entier(20, 80)) / 100;
    if (x <= 0) return automatismes[4]();
    return { texte: `${enonceT(t)} Quantité de ${sp(t.r.A[1])} restante lorsque l'avancement vaut $x = ${sci(x, 2)}\\ \\mathrm{mmol}$ ?`, reponse: res(t.nA - t.r.A[0] * x, U.mmol), competence: "tableau", correction: `Tableau d'avancement : $n(\\mathrm{${t.r.A[1]}}) = n_0 - ${t.r.A[0] === 1 ? "" : t.r.A[0]}x = ${sci(t.nA, 3)} - ${t.r.A[0] === 1 ? "" : t.r.A[0] + " \\times "}${sci(x, 2)} = ${sci(t.nA - t.r.A[0] * x, 3)}\\ \\mathrm{mmol}$.` };
  },
  () => {
    const r = choix(REACTIONS), nA = entier(10, 200) / 10;
    return { texte: `Réaction ${eq(r)}. Quelle quantité de ${sp(r.B[1])} faut-il pour réaliser un mélange stœchiométrique avec $${sci(nA, 3)}\\ \\mathrm{mmol}$ de ${sp(r.A[1])} ?`, reponse: res((nA * r.B[0]) / r.A[0], U.mmol), competence: "stoechio", correction: `Mélange stœchiométrique : $\\dfrac{n_A}{${r.A[0]}} = \\dfrac{n_B}{${r.B[0]}}$, donc $n_B = ${sci(nA, 3)} \\times \\dfrac{${r.B[0]}}{${r.A[0]}} = ${sci((nA * r.B[0]) / r.A[0], 3)}\\ \\mathrm{mmol}$.` };
  },
  () => {
    const t = tirage(), [k, f] = t.r.P[0], tot = Math.random() < 0.4;
    const xf = tot ? t.xmax : t.xmax * entier(30, 85) / 100, nP = k * xf;
    return { texte: `${enonceT(t)} Dans l'état final, on mesure $${sci(nP, 3)}\\ \\mathrm{mmol}$ de ${sp(f)}. Avancement final ?`, reponse: res(xf, U.mmol), competence: "final", correction: `$x_f = \\dfrac{n(\\mathrm{${f}})}{${k}} = ${sci(xf, 3)}\\ \\mathrm{mmol}$ ($x_{max} = ${sci(t.xmax, 3)}\\ \\mathrm{mmol}$).` };
  },
  () => {
    const xmax = entier(10, 200) / 10, tot = Math.random() < 0.5, xf = tot ? xmax : Math.round(xmax * entier(30, 85)) / 100;
    return { texte: `Une transformation a pour avancement maximal $x_{max} = ${sci(xmax, 3)}\\ \\mathrm{mmol}$ ; on détermine $x_f = ${sci(xf, 3)}\\ \\mathrm{mmol}$. La transformation est :`, reponse: qcmMelange(tot ? "totale" : "non totale", tot ? "non totale" : "totale", "impossible à caractériser"), competence: "final", correction: tot ? "$x_f = x_{max}$ : le réactif limitant est entièrement consommé, la transformation est totale." : "$x_f < x_{max}$ : aucun réactif n'est entièrement consommé, la transformation est non totale." };
  },
  () => {
    const [t, b, c] = choix([
      ["Au cours d'une transformation, la quantité de matière d'un réactif :", ["diminue", "augmente", "reste constante"], "evolution"],
      ["Au cours d'une transformation, la quantité de matière d'un produit :", ["augmente", "diminue", "reste constante"], "evolution"],
      ["Le réactif limitant est :", ["le réactif entièrement consommé lorsque la transformation est totale", "le réactif introduit en plus petite quantité", "le réactif de plus petit coefficient stœchiométrique", "toujours le dioxygène"], "limitant"],
      ["L'avancement d'une réaction s'exprime en :", ["$\\mathrm{mol}$", "$\\mathrm{mol\\cdot L^{-1}}$", "$\\mathrm{g}$", "il est sans unité"], "tableau"],
      ["Dans un mélange stœchiométrique, à la fin d'une transformation totale :", ["tous les réactifs ont été consommés", "il reste du réactif limitant", "il reste les deux réactifs", "les produits ont disparu"], "stoechio"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, comp] = choix([
      ["Le réactif limitant est toujours celui introduit en plus petite quantité de matière.", false, "Faux : il faut tenir compte des coefficients stœchiométriques (comparer $n_i/\\nu_i$).", "limitant"],
      ["Pour une transformation totale, l'avancement final est égal à l'avancement maximal.", true, "Vrai : c'est la définition d'une transformation totale.", "final"],
      ["Pour une transformation non totale, $x_f < x_{max}$.", true, "Vrai : le réactif limitant n'est pas entièrement consommé.", "final"],
      ["Dans un tableau d'avancement, la quantité d'un produit formé vaut son coefficient multiplié par $x$ (s'il est absent au départ).", true, "Vrai : $n = \\nu\\,x$.", "tableau"],
      ["Dans un mélange stœchiométrique, les réactifs sont toujours introduits en quantités égales.", false, "Faux : ils sont introduits dans les proportions des coefficients stœchiométriques.", "stoechio"],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: comp, correction: c };
  },
];

const exercices = [
  { niveau: 1, creer() {
    let n1, n2;
    do { n1 = entier(10, 50) / 100; n2 = entier(20, 120) / 100; } while (Math.abs(n2 / 2 - n1) < 0.15 * Math.max(n1, n2 / 2));
    const xmax = Math.min(n1, n2 / 2), limCH4 = n1 < n2 / 2;
    return {
      titre: "Combustion du méthane dans une gazinière",
      enonce: `Dans un brûleur, $${sci(n1, 2)}\\ \\mathrm{mol}$ de méthane réagissent avec $${sci(n2, 3)}\\ \\mathrm{mol}$ de dioxygène. Transformation totale : $\\mathrm{CH_4 + 2\\,O_2 \\rightarrow CO_2 + 2\\,H_2O}$.`,
      questions: [
        { texte: "Avancement maximal :", reponse: res(xmax, U.mol), competence: "limitant", correction: `$${sci(n1, 2)} - x = 0 \\Rightarrow x = ${sci(n1, 3)}$ ; $${sci(n2, 3)} - 2x = 0 \\Rightarrow x = ${sci(n2 / 2, 3)}$. Donc $x_{max} = ${sci(xmax, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Réactif limitant :", reponse: qcmMelange(limCH4 ? "le méthane" : "le dioxygène", limCH4 ? "le dioxygène" : "le méthane", "aucun"), competence: "limitant", correction: `C'est celui qui donne la plus petite valeur de $x$ : ${limCH4 ? "le méthane" : "le dioxygène"}.` },
        { texte: "Quantité d'eau formée :", reponse: res(2 * xmax, U.mol), competence: "etatFinal", correction: `$n(\\mathrm{H_2O}) = 2x_{max} = ${sci(2 * xmax, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Quantité du réactif en excès restant :", reponse: res(limCH4 ? n2 - 2 * xmax : n1 - xmax, U.mol), competence: "etatFinal", correction: limCH4 ? `$n(\\mathrm{O_2}) = ${sci(n2, 3)} - 2 \\times ${sci(xmax, 3)} = ${sci(n2 - 2 * xmax, 3)}\\ \\mathrm{mol}$.` : `$n(\\mathrm{CH_4}) = ${sci(n1, 2)} - ${sci(xmax, 3)} = ${sci(n1 - xmax, 3)}\\ \\mathrm{mol}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    let m, c, V, nC, nH;
    do { m = entier(10, 40) / 10; c = choix([0.50, 1.0, 2.0]); V = entier(2, 10) * 5; nC = m / 100.1; nH = c * V * 1e-3; }
    while (Math.abs(nH / 2 - nC) < 0.15 * Math.max(nC, nH / 2));
    const xmax = Math.min(nC, nH / 2);
    return {
      titre: "Détartrage d'une bouilloire",
      enonce: `Le tartre d'une bouilloire est du carbonate de calcium $\\mathrm{CaCO_3}$ ($M = 100{,}1\\ \\mathrm{g\\cdot mol^{-1}}$). On verse sur $${sci(m, 2)}\\ \\mathrm{g}$ de tartre $${V}\\ \\mathrm{mL}$ d'une solution acide de concentration en ions $\\mathrm{H^+}$ égale à $${sci(c, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$. Transformation totale : $\\mathrm{CaCO_3 + 2\\,H^+ \\rightarrow Ca^{2+} + CO_2 + H_2O}$. $V_m = 24{,}0\\ \\mathrm{L\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Quantité initiale de carbonate de calcium :", reponse: res(nC, U.mol), competence: "etatFinal", correction: `$n = \\dfrac{m}{M} = ${sci(nC, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Quantité initiale d'ions $\\mathrm{H^+}$ :", reponse: res(nH, U.mol), competence: "etatFinal", correction: `$n = cV = ${sci(c, 2)} \\times ${sci(V * 1e-3, 2)} = ${sci(nH, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Avancement maximal :", reponse: res(xmax, U.mol), competence: "limitant", correction: `$x_{max} = \\min\\left(${sci(nC, 3)} ; \\dfrac{${sci(nH, 3)}}{2}\\right) = ${sci(xmax, 3)}\\ \\mathrm{mol}$ : ${nC < nH / 2 ? "le tartre est entièrement dissous" : "il reste du tartre"}.` },
        { texte: "Volume de dioxyde de carbone dégagé (en L) :", reponse: res(xmax * VM, U.L), competence: "etatFinal", correction: `$n(\\mathrm{CO_2}) = x_{max}$, $V = x_{max} V_m = ${sci(xmax * VM, 3)}\\ \\mathrm{L}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const c1 = choix([0.10, 0.20]), V1 = choix([10, 20]), c2 = choix([0.10, 0.20, 0.50]);
    const n1 = c1 * V1, Vst = (2 * n1) / c2; // mmol, mL
    let V2; do { V2 = entier(2, 40); } while (Math.abs(V2 - Vst) < 0.15 * Vst);
    const n2 = c2 * V2, xmax = Math.min(n1, n2 / 2), M = 97.5;
    return {
      titre: "Précipitation de l'hydroxyde de cuivre",
      enonce: `On mélange $${V1}\\ \\mathrm{mL}$ de sulfate de cuivre à $${sci(c1, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$ (ions $\\mathrm{Cu^{2+}}$) et $${V2}\\ \\mathrm{mL}$ de soude à $${sci(c2, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$ (ions $\\mathrm{HO^-}$). Il se forme un précipité bleu : $\\mathrm{Cu^{2+} + 2\\,HO^- \\rightarrow Cu(OH)_2}$, transformation totale. $M(\\mathrm{Cu(OH)_2}) = 97{,}5\\ \\mathrm{g\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Avancement maximal (mmol) :", reponse: res(xmax, U.mmol), competence: "limitant", correction: `$n(\\mathrm{Cu^{2+}}) = ${sci(n1, 3)}$ mmol, $n(\\mathrm{HO^-}) = ${sci(n2, 3)}$ mmol ; $x_{max} = \\min(${sci(n1, 3)} ; ${sci(n2 / 2, 3)}) = ${sci(xmax, 3)}\\ \\mathrm{mmol}$.` },
        { texte: "Masse de précipité obtenue (en mg) :", reponse: res(xmax * M, U.mg), competence: "etatFinal", correction: `$m = x_{max} \\times M = ${sci(xmax, 3)} \\times 97{,}5 = ${sci(xmax * M, 3)}\\ \\mathrm{mg}$.` },
        { texte: "Après filtration, le filtrat est bleu si :", reponse: qcmMelange("les ions $\\mathrm{Cu^{2+}}$ sont en excès", "les ions $\\mathrm{HO^-}$ sont en excès", "le mélange est stœchiométrique"), competence: "etatFinal", correction: `Les ions $\\mathrm{Cu^{2+}}$ colorent la solution en bleu ; ici ils sont ${n1 > n2 / 2 ? "en excès : le filtrat est bleu" : "limitants : le filtrat est incolore"}.` },
        { texte: "Volume de soude qui donnerait un mélange stœchiométrique (mL) :", reponse: res(Vst, U.mL), competence: "stoechio", correction: `Il faut $n(\\mathrm{HO^-}) = 2\\,n(\\mathrm{Cu^{2+}}) = ${sci(2 * n1, 3)}\\ \\mathrm{mmol}$, soit $V = \\dfrac{${sci(2 * n1, 3)}}{${sci(c2, 2)}} = ${sci(Vst, 3)}\\ \\mathrm{mL}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const n1 = entier(5, 20) / 10, n2 = Math.random() < 0.5 ? n1 : entier(5, 20) / 10;
    const xmax = Math.min(n1, n2), ne = Math.round(xmax * entier(60, 75)) / 100;
    return {
      titre: "Synthèse d'un arôme de poire",
      enonce: `On chauffe longtemps $${sci(n1, 2)}\\ \\mathrm{mol}$ d'acide éthanoïque et $${sci(n2, 2)}\\ \\mathrm{mol}$ d'un alcool. Réaction : $\\mathrm{acide + alcool \\rightarrow ester + eau}$ (tous les coefficients valent 1). Quand le système n'évolue plus, on dose $${sci(ne, 2)}\\ \\mathrm{mol}$ d'ester.`,
      questions: [
        { texte: "Avancement maximal :", reponse: res(xmax, U.mol), competence: "limitant", correction: `$x_{max} = \\min(${sci(n1, 2)} ; ${sci(n2, 2)}) = ${sci(xmax, 2)}\\ \\mathrm{mol}$${n1 === n2 ? " (mélange stœchiométrique)" : ""}.` },
        { texte: "Avancement final :", reponse: res(ne, U.mol), competence: "final", correction: `$n(\\text{ester}) = x_f$, donc $x_f = ${sci(ne, 2)}\\ \\mathrm{mol}$.` },
        { texte: "La transformation est :", reponse: qcmMelange("non totale", "totale", "impossible"), competence: "final", correction: `$x_f = ${sci(ne, 2)} < x_{max} = ${sci(xmax, 2)}\\ \\mathrm{mol}$ : transformation non totale.` },
        { texte: "Quantité d'acide restant dans l'état final :", reponse: res(n1 - ne, U.mol), competence: "etatFinal", correction: `$n = ${sci(n1, 2)} - x_f = ${sci(n1 - ne, 2)}\\ \\mathrm{mol}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const m = entier(20, 90) * 10, M = 44.0, n = m / M, VO2 = 5 * n * VM, Vair = VO2 / 0.21, mEau = 4 * n * 18.0;
    return {
      titre: "Brûleur à propane",
      enonce: `Un brûleur de barbecue consomme $${m}\\ \\mathrm{g}$ de propane $\\mathrm{C_3H_8}$ ($M = 44{,}0\\ \\mathrm{g\\cdot mol^{-1}}$). On veut un mélange stœchiométrique avec le dioxygène de l'air (combustion complète). $V_m = 24{,}0\\ \\mathrm{L\\cdot mol^{-1}}$ ; l'air contient $21\\ \\%$ de dioxygène en volume ; $M(\\mathrm{H_2O}) = 18{,}0\\ \\mathrm{g\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Coefficient de $\\mathrm{O_2}$ dans l'équation $\\mathrm{C_3H_8 + \\ldots\\,O_2 \\rightarrow 3\\,CO_2 + 4\\,H_2O}$ :", reponse: res(5, "", { rel: 0.001 }), competence: "tableau", correction: "Bilan en O : $3 \\times 2 + 4 = 10$ atomes, donc $5\\,\\mathrm{O_2}$." },
        { texte: "Volume de dioxygène nécessaire (en L) :", reponse: res(VO2, U.L), competence: "stoechio", correction: `$n = \\dfrac{${m}}{44{,}0} = ${sci(n, 3)}\\ \\mathrm{mol}$ ; mélange stœchiométrique : $n(\\mathrm{O_2}) = 5n = ${sci(5 * n, 3)}\\ \\mathrm{mol}$, $V = ${sci(VO2, 3)}\\ \\mathrm{L}$.` },
        { texte: "Volume d'air correspondant (en L) :", reponse: res(Vair, U.L), competence: "stoechio", correction: `$V_{air} = \\dfrac{V(\\mathrm{O_2})}{0{,}21} = ${sci(Vair, 3)}\\ \\mathrm{L}$.` },
        { texte: "Masse d'eau formée (en g) :", reponse: res(mEau, U.g), competence: "etatFinal", correction: `$x_{max} = n = ${sci(n, 3)}\\ \\mathrm{mol}$ ; $n(\\mathrm{H_2O}) = 4x_{max}$, $m = 4x_{max} \\times 18{,}0 = ${sci(mEau, 3)}\\ \\mathrm{g}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
