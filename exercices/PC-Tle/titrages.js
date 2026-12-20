// Banque d'exercices interactifs : physique-chimie Terminale, Titrages.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  titre: { libelle: "Titre massique et densité d'une solution", partie: "Cours", titre: "Titre massique et densité" },
  equivalence: { libelle: "Relation à l'équivalence", partie: "Cours", titre: "Équivalence" },
  composition: { libelle: "Composition du système avant et après l'équivalence", partie: "Fiches méthodes", titre: "Établir la composition du système" },
  ph: { libelle: "Titrage suivi par pH-métrie", partie: "Cours", titre: "Titrage avec suivi pH-métrique" },
  conducti: { libelle: "Titrage suivi par conductimétrie", partie: "Cours", titre: "Titrage avec suivi conductimétrique" },
  exploiter: { libelle: "Exploiter un titrage (concentration, masse, pourcentage)", partie: "Fiches méthodes", titre: "Exploiter un titrage" },
};

const CB = [0.0100, 0.0200, 0.0500, 0.100];
const automatismes = [
  () => {
    const cb = choix(CB), ve = entier(80, 200) / 10, va = choix([10, 20, 25]);
    return { texte: `Titrage d'un acide (une mole pour une mole) : $V_A = ${va}\\ \\mathrm{mL}$, $c_B = ${sci(cb, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$, $V_E = ${sci(ve, 3)}\\ \\mathrm{mL}$. Calculer $c_A$.`, reponse: res((cb * ve) / va, U.molL), competence: "equivalence", correction: `À l'équivalence $c_A V_A = c_B V_E$ donc $c_A = \\dfrac{${sci(cb, 3)} \\times ${sci(ve, 3)}}{${va}} = ${sci((cb * ve) / va, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
  () => {
    const cb = choix(CB), ca = entier(5, 20) / 1000, va = choix([10, 20]);
    return { texte: `On titre $V_A = ${va}\\ \\mathrm{mL}$ d'acide à $c_A = ${sci(ca, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$ par de la soude à $c_B = ${sci(cb, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$. Volume équivalent ?`, reponse: res((ca * va) / cb, U.mL), competence: "equivalence", correction: `$V_E = \\dfrac{c_A V_A}{c_B} = ${sci((ca * va) / cb, 3)}\\ \\mathrm{mL}$.` };
  },
  () => {
    const w = entier(20, 37) / 100, d = 1 + entier(10, 19) / 100, M = 36.5;
    return { texte: `Acide chlorhydrique commercial : titre massique $${Math.round(w * 100)}\\ \\%$, densité $d = ${sci(d, 3)}$, $M(\\mathrm{HCl}) = 36{,}5\\ \\mathrm{g\\cdot mol^{-1}}$. Concentration en soluté apporté ?`, reponse: res((w * d * 1000) / M, U.molL), competence: "titre", correction: `1 L de solution a une masse $d \\times 1000 = ${sci(d * 1000, 4)}\\ \\mathrm{g}$, dont $${Math.round(w * 100)}\\ \\%$ de HCl : $c = \\dfrac{w\\,d\\,\\rho_{eau}}{M} = ${sci((w * d * 1000) / M, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
  () => {
    const d = 1 + entier(5, 30) / 100;
    return { texte: `Une solution a une densité $d = ${sci(d, 3)}$. Quelle est sa masse volumique ?`, reponse: res(d * 1000, U.gL), competence: "titre", correction: `$\\rho = d \\times \\rho_{eau} = ${sci(d * 1000, 4)}\\ \\mathrm{g\\cdot L^{-1}}$.` };
  },
  () => {
    const ve = entier(80, 200) / 10, frac = choix([0.5, 0.25, 0.75]);
    return { texte: `Titrage d'un acide faible par la soude, $V_E = ${sci(ve, 3)}\\ \\mathrm{mL}$. À quel volume versé a-t-on ajouté ${frac === 0.5 ? "la moitié" : frac === 0.25 ? "le quart" : "les trois quarts"} de la quantité équivalente de base ?`, reponse: res(ve * frac, U.mL), competence: "composition", correction: `$V = ${frac} \\times V_E = ${sci(ve * frac, 3)}\\ \\mathrm{mL}$${frac === 0.5 ? " (demi-équivalence : $\\mathrm{pH} = \\mathrm{p}K_A$)" : ""}.` };
  },
  () => {
    const cb = choix(CB), ve = entier(80, 200) / 10, v = entier(2, Math.floor(ve) - 1);
    const n0 = cb * ve, nb = cb * v; // mmol
    return { texte: `Titrage de $\\mathrm{CH_3COOH}$ par $\\mathrm{HO^-}$ à $c_B = ${sci(cb, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$, $V_E = ${sci(ve, 3)}\\ \\mathrm{mL}$. Pour $V = ${v}\\ \\mathrm{mL}$ versés, quelle quantité d'acide reste-t-il (en mmol) ?`, reponse: res(n0 - nb, U.mmol), competence: "composition", correction: `$n_{acide,0} = c_B V_E = ${sci(n0, 3)}$ mmol ; on a versé $c_B V = ${sci(nb, 3)}$ mmol de base (réactif limitant avant l'équivalence) ; il reste $${sci(n0 - nb, 3)}$ mmol.` };
  },
  () => {
    const [t, b] = choix([
      ["Avant l'équivalence, dans le titrage de $\\mathrm{CH_3COOH}$ par la soude, le réactif limitant est :", ["l'ion hydroxyde $\\mathrm{HO^-}$", "l'acide éthanoïque", "l'eau", "l'ion éthanoate"]],
      ["Après l'équivalence, l'espèce titrante est :", ["en excès", "limitante", "totalement consommée et absente", "transformée en eau"]],
      ["Le volume équivalent se repère sur une courbe pH-métrique par :", ["le saut de pH (méthode des tangentes ou maximum de la dérivée)", "le minimum du pH", "le point où pH = 7 dans tous les cas", "le début de la courbe"]],
      ["Sur une courbe de titrage conductimétrique, l'équivalence correspond à :", ["un changement de pente", "un saut brutal de conductivité", "une conductivité nulle", "un maximum de pH"]],
      ["Un indicateur coloré convient si :", ["sa zone de virage contient le pH à l'équivalence", "il est incolore", "sa zone de virage est loin du pH à l'équivalence", "il réagit avec l'espèce titrée"]],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: /conductim/.test(t) ? "conducti" : /pH-m|indicateur/.test(t) ? "ph" : "composition", correction: `Réponse : ${b[0]}.` };
  },
  () => {
    return {
      texte: `Titrage de l'acide chlorhydrique $(\\mathrm{H_3O^+, Cl^-})$ par la soude $(\\mathrm{Na^+, HO^-})$. Avant l'équivalence, les ions $\\mathrm{H_3O^+}$ ($\\lambda$ très grande) sont remplacés par des ions $\\mathrm{Na^+}$ ($\\lambda$ faible). Comment évolue la conductivité ?`,
      reponse: qcmMelange("elle diminue", "elle augmente", "elle reste constante"), competence: "conducti",
      correction: `Avant l'équivalence, $\\sigma$ diminue (on remplace des ions très conducteurs par des ions peu conducteurs) ; après, elle augmente (on ajoute $\\mathrm{Na^+}$ et $\\mathrm{HO^-}$ sans les consommer).`,
    };
  },
  () => {
    const m = entier(300, 600), M = 176.1, cb = 0.1, ve = (m / 1000 / M / cb) * 1000;
    return { texte: `Un comprimé de vitamine C ($M = 176{,}1\\ \\mathrm{g\\cdot mol^{-1}}$, monoacide) est titré par la soude à $0{,}100\\ \\mathrm{mol\\cdot L^{-1}}$ : $V_E = ${sci(ve, 3)}\\ \\mathrm{mL}$. Masse d'acide ascorbique (en mg) ?`, reponse: res(cb * ve * M, U.mg), competence: "exploiter", correction: `$n = c_B V_E = ${sci(cb * ve, 3)}\\ \\mathrm{mmol}$ ; $m = nM = ${sci(cb * ve * M, 3)}\\ \\mathrm{mg}$.` };
  },
  () => {
    const [t, v] = choix([
      ["À l'équivalence, les réactifs ont été introduits dans les proportions stœchiométriques.", true],
      ["À l'équivalence, le pH vaut toujours 7.", false],
      ["La réaction support d'un titrage doit être totale et rapide.", true],
      ["Le titrage est une méthode destructive.", true],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: "equivalence", correction: v ? "Vrai." : "Faux : le pH à l'équivalence vaut 7 seulement pour un acide fort titré par une base forte." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const cb = choix(CB), ve = entier(80, 200) / 10, va = 20;
    const ca = (cb * ve) / va;
    return {
      titre: "Titrage d'un vinaigre dilué",
      enonce: `On titre $V_A = 20{,}0\\ \\mathrm{mL}$ de vinaigre dilué par de la soude à $c_B = ${sci(cb, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$. Le saut de pH donne $V_E = ${sci(ve, 3)}\\ \\mathrm{mL}$.`,
      questions: [
        { texte: "Quantité de soude versée à l'équivalence (mmol) :", reponse: res(cb * ve, U.mmol), competence: "equivalence", correction: `$n = c_B V_E = ${sci(cb * ve, 3)}\\ \\mathrm{mmol}$.` },
        { texte: "Concentration du vinaigre dilué :", reponse: res(ca, U.molL), competence: "equivalence", correction: `$c_A = n / V_A = ${sci(ca, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "Le vinaigre avait été dilué 10 fois. Concentration du vinaigre :", reponse: res(ca * 10, U.molL), competence: "exploiter", correction: `$c = 10\\,c_A = ${sci(ca * 10, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const w = entier(25, 37) / 100, d = 1 + entier(12, 19) / 100, M = 36.5, V = choix([100, 250, 500]), cf = choix([0.1, 0.2, 0.5]);
    const c0 = (w * d * 1000) / M;
    return {
      titre: "Préparer une solution à partir d'une solution commerciale",
      enonce: `Une solution commerciale d'acide chlorhydrique a un titre massique de $${Math.round(w * 100)}\\ \\%$ et une densité $${sci(d, 3)}$ ($M = 36{,}5\\ \\mathrm{g\\cdot mol^{-1}}$). On veut préparer $${V}\\ \\mathrm{mL}$ à $${sci(cf, 1)}\\ \\mathrm{mol\\cdot L^{-1}}$.`,
      questions: [
        { texte: "Masse d'un litre de solution commerciale :", reponse: res(d * 1000, U.g), competence: "titre", correction: `$m = d \\times 1000\\ \\mathrm{g} = ${sci(d * 1000, 4)}\\ \\mathrm{g}$.` },
        { texte: "Concentration de la solution commerciale :", reponse: res(c0, U.molL), competence: "titre", correction: `$c_0 = \\dfrac{${w} \\times ${sci(d * 1000, 4)}}{36{,}5} = ${sci(c0, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "Volume de solution commerciale à prélever :", reponse: res((cf * V) / c0, U.mL), competence: "titre", correction: `$V_0 = \\dfrac{c_f V_f}{c_0} = ${sci((cf * V) / c0, 3)}\\ \\mathrm{mL}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const cb = 0.0100 * choix([1, 2, 5]), ve = entier(100, 180) / 10, v = entier(3, 8);
    return {
      titre: "Composition du système en cours de titrage",
      enonce: `On titre de l'acide éthanoïque par la soude ($c_B = ${sci(cb, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$) ; $V_E = ${sci(ve, 3)}\\ \\mathrm{mL}$. Réaction totale : $\\mathrm{CH_3COOH + HO^- \\rightarrow CH_3COO^- + H_2O}$.`,
      questions: [
        { texte: "Quantité initiale d'acide (mmol) :", reponse: res(cb * ve, U.mmol), competence: "equivalence", correction: `$n_0 = c_B V_E = ${sci(cb * ve, 3)}\\ \\mathrm{mmol}$.` },
        { texte: `Pour $V = ${v}\\ \\mathrm{mL}$ : quantité d'ion éthanoate formé (mmol) :`, reponse: res(cb * v, U.mmol), competence: "composition", correction: `Avant l'équivalence $\\mathrm{HO^-}$ est limitant : $n = c_B V = ${sci(cb * v, 3)}\\ \\mathrm{mmol}$.` },
        { texte: `Pour $V = ${sci(ve + 5, 3)}\\ \\mathrm{mL}$ : quantité d'ion hydroxyde en excès (mmol) :`, reponse: res(cb * 5, U.mmol), competence: "composition", correction: `$n(\\mathrm{HO^-}) = c_B (V - V_E) = ${sci(cb, 3)} \\times 5 = ${sci(cb * 5, 3)}\\ \\mathrm{mmol}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const cb = 0.100, ve = entier(100, 180) / 10, va = 10, pKa = 4.8;
    return {
      titre: "Titrage pH-métrique et demi-équivalence",
      enonce: `On titre $V_A = 10{,}0\\ \\mathrm{mL}$ d'acide éthanoïque par la soude à $0{,}100\\ \\mathrm{mol\\cdot L^{-1}}$. La méthode des tangentes donne $V_E = ${sci(ve, 3)}\\ \\mathrm{mL}$ ; à $V = ${sci(ve / 2, 3)}\\ \\mathrm{mL}$ on lit $\\mathrm{pH} = 4{,}8$.`,
      questions: [
        { texte: "Concentration de l'acide :", reponse: res((cb * ve) / va, U.molL), competence: "equivalence", correction: `$c_A = \\dfrac{c_B V_E}{V_A} = ${sci((cb * ve) / va, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "$\\mathrm{p}K_A$ du couple :", reponse: res(pKa, "", { abs: 0.05 }), competence: "ph", correction: "À la demi-équivalence $[\\mathrm{CH_3COOH}] = [\\mathrm{CH_3COO^-}]$ donc $\\mathrm{pH} = \\mathrm{p}K_A = 4{,}8$." },
        { texte: "Indicateur adapté (pH à l'équivalence ≈ 8,5) :", reponse: qcmMelange("phénolphtaléine (8,2 – 10)", "hélianthine (3,1 – 4,4)", "rouge de méthyle (4,2 – 6,2)"), competence: "ph", correction: "La zone de virage doit contenir le pH à l'équivalence : phénolphtaléine." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const mAnn = choix([500, 1000]), pur = entier(90, 99) / 100, M = 180.2, cb = 0.100, Vfiole = 100, Vpris = 10;
    const nTot = (mAnn * pur) / 1000 / M, ve = (nTot * (Vpris / Vfiole)) / cb * 1000;
    return {
      titre: "Contrôle qualité de l'aspirine",
      enonce: `Un comprimé « aspirine ${mAnn} mg » (acide acétylsalicylique, monoacide, $M = 180{,}2\\ \\mathrm{g\\cdot mol^{-1}}$) est dissous dans une fiole de $100\\ \\mathrm{mL}$. On titre $10{,}0\\ \\mathrm{mL}$ de cette solution par la soude à $0{,}100\\ \\mathrm{mol\\cdot L^{-1}}$ : $V_E = ${sci(ve, 3)}\\ \\mathrm{mL}$.`,
      questions: [
        { texte: "Quantité d'acide dans la prise d'essai (mmol) :", reponse: res(cb * ve, U.mmol), competence: "equivalence", correction: `$n = c_B V_E = ${sci(cb * ve, 3)}\\ \\mathrm{mmol}$.` },
        { texte: "Masse d'acide dans le comprimé (mg) :", reponse: res(cb * ve * 10 * M, U.mg), competence: "exploiter", correction: `La fiole contient 10 prises : $m = 10 \\times ${sci(cb * ve, 3)} \\times 180{,}2 = ${sci(cb * ve * 10 * M, 3)}\\ \\mathrm{mg}$.` },
        { texte: "Écart relatif à la valeur annoncée (en %) :", reponse: res(Math.abs(cb * ve * 10 * M - mAnn) / mAnn * 100, "\\%", { abs: 0.3 }), competence: "exploiter", correction: `$\\dfrac{|${sci(cb * ve * 10 * M, 3)} - ${mAnn}|}{${mAnn}} \\approx ${sci(Math.abs(cb * ve * 10 * M - mAnn) / mAnn * 100, 2)}\\ \\%$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
