// Banque d'exercices interactifs : physique-chimie Première, Titrage colorimétrique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  reaction: { libelle: "Réaction support d'un titrage", partie: "Cours", titre: "1. Principe d'un titrage direct" },
  equivalence: { libelle: "Équivalence et changement de réactif limitant", partie: "Cours", titre: "2. Équivalence et changement de réactif limitant" },
  reperage: { libelle: "Repérer l'équivalence par un changement de couleur", partie: "Cours", titre: "4. Repérage colorimétrique de l'équivalence" },
  relation: { libelle: "Établir la relation à l'équivalence", partie: "Fiches méthodes", titre: "Établir la relation à l'équivalence" },
  exploiter: { libelle: "Déterminer une concentration ou une masse par titrage", partie: "Fiches méthodes", titre: "Exploiter un titrage avec dilution" },
};

const MN = "\\mathrm{MnO_4^-}", FE2 = "\\mathrm{Fe^{2+}}", I2 = "\\mathrm{I_2}", THIO = "\\mathrm{S_2O_3^{2-}}", H2O2 = "\\mathrm{H_2O_2}";
const EQ_FE = `$${MN} + 5\\,${FE2} + 8\\,\\mathrm{H^+} \\rightarrow \\mathrm{Mn^{2+}} + 5\\,\\mathrm{Fe^{3+}} + 4\\,\\mathrm{H_2O}$`;
const EQ_I2 = `$${I2} + 2\\,${THIO} \\rightarrow 2\\,\\mathrm{I^-} + \\mathrm{S_4O_6^{2-}}$`;
const EQ_H2O2 = `$2\\,${MN} + 5\\,${H2O2} + 6\\,\\mathrm{H^+} \\rightarrow 2\\,\\mathrm{Mn^{2+}} + 5\\,\\mathrm{O_2} + 8\\,\\mathrm{H_2O}$`;
const CT = [0.0100, 0.0200, 0.0500];
const ve = () => entier(80, 190) / 10;

const automatismes = [
  () => {
    const c2 = choix([0.0100, 0.0200]), V = ve(), V1 = choix([10, 20]), c1 = (5 * c2 * V) / V1;
    return { texte: `On titre $V_1 = ${V1}{,}0\\ \\mathrm{mL}$ d'une solution d'ions ${"$" + FE2 + "$"} par une solution de permanganate de potassium à $c_2 = ${sci(c2, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$ : $V_E = ${sci(V, 3)}\\ \\mathrm{mL}$. Réaction : ${EQ_FE}. Concentration $c_1$ en ions ${"$" + FE2 + "$"} ?`, reponse: res(c1, U.molL), competence: "exploiter", correction: `À l'équivalence $\\dfrac{n(${FE2})}{5} = n(${MN})$ donc $c_1 = \\dfrac{5\\,c_2 V_E}{V_1} = \\dfrac{5 \\times ${sci(c2, 3)} \\times ${sci(V, 3)}}{${V1}} = ${sci(c1, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
  () => {
    const c2 = choix([0.0100, 0.0200, 0.0500]), V = ve(), V1 = choix([10, 20, 25]), c1 = (c2 * V) / (2 * V1);
    return { texte: `On titre $V_1 = ${V1}{,}0\\ \\mathrm{mL}$ d'une solution de diiode par du thiosulfate de sodium à $c_2 = ${sci(c2, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$ : $V_E = ${sci(V, 3)}\\ \\mathrm{mL}$. Réaction : ${EQ_I2}. Concentration en diiode ?`, reponse: res(c1, U.molL), competence: "exploiter", correction: `À l'équivalence $n(${I2}) = \\dfrac{n(${THIO})}{2}$ donc $c_1 = \\dfrac{c_2 V_E}{2 V_1} = ${sci(c1, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
  () => {
    const c1 = entier(20, 80) / 1000, V1 = 10, c2 = 0.0200, V = (2 * c1 * V1) / (5 * c2);
    return { texte: `On titre $V_1 = 10{,}0\\ \\mathrm{mL}$ d'eau oxygénée à $c_1 = ${sci(c1, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$ par du permanganate à $c_2 = 0{,}0200\\ \\mathrm{mol\\cdot L^{-1}}$. Réaction : ${EQ_H2O2}. Volume équivalent attendu ?`, reponse: res(V, U.mL), competence: "relation", correction: `À l'équivalence $\\dfrac{n(${MN})}{2} = \\dfrac{n(${H2O2})}{5}$ donc $V_E = \\dfrac{2\\,c_1 V_1}{5\\,c_2} = ${sci(V, 3)}\\ \\mathrm{mL}$.` };
  },
  () => {
    const c2 = choix(CT), V = ve();
    return { texte: `Une solution titrante à $c = ${sci(c2, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$ est versée jusqu'à l'équivalence, $V_E = ${sci(V, 3)}\\ \\mathrm{mL}$. Quantité de réactif titrant versée (en mmol) ?`, reponse: res(c2 * V, U.mmol), competence: "equivalence", correction: `$n = c\\,V_E = ${sci(c2, 3)} \\times ${sci(V, 3)} = ${sci(c2 * V, 3)}\\ \\mathrm{mmol}$ (mL × mol/L = mmol).` };
  },
  () => {
    // a A + b B : relation à l'équivalence (B titrant)
    const [eq, a, b, nomA, nomB] = choix([
      [EQ_FE, 5, 1, FE2, MN],
      [EQ_I2, 1, 2, I2, THIO],
      [EQ_H2O2, 5, 2, H2O2, MN],
      [`$2\\,${MN} + 5\\,\\mathrm{H_2C_2O_4} + 6\\,\\mathrm{H^+} \\rightarrow 2\\,\\mathrm{Mn^{2+}} + 10\\,\\mathrm{CO_2} + 8\\,\\mathrm{H_2O}$`, 5, 2, "\\mathrm{H_2C_2O_4}", MN],
    ]);
    const nB = entier(5, 40) / 100;
    return { texte: `Réaction support : ${eq}. À l'équivalence, on a versé $${sci(nB, 2)}\\ \\mathrm{mmol}$ de $${nomB}$. Quantité de $${nomA}$ titrée (en mmol) ?`, reponse: res((a / b) * nB, U.mmol), competence: "relation", correction: `$\\dfrac{n(${nomA})}{${a}} = \\dfrac{n(${nomB})}{${b}}$ donc $n(${nomA}) = \\dfrac{${a}}{${b}} \\times ${sci(nB, 2)} = ${sci((a / b) * nB, 3)}\\ \\mathrm{mmol}$.` };
  },
  () => {
    const c2 = 0.0200, V = ve(), V1 = 10, M = 55.8, c1 = (5 * c2 * V) / V1;
    return { texte: `Titrage de $V_1 = 10{,}0\\ \\mathrm{mL}$ d'une solution de sel de fer(II) par le permanganate à $0{,}0200\\ \\mathrm{mol\\cdot L^{-1}}$ : $V_E = ${sci(V, 3)}\\ \\mathrm{mL}$ (${EQ_FE}). Concentration massique en fer, $M(\\mathrm{Fe}) = 55{,}8\\ \\mathrm{g\\cdot mol^{-1}}$ ?`, reponse: res(c1 * M, U.gL), competence: "exploiter", correction: `$c_1 = \\dfrac{5 c_2 V_E}{V_1} = ${sci(c1, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$ puis $c_m = c_1 M = ${sci(c1 * M, 3)}\\ \\mathrm{g\\cdot L^{-1}}$.` };
  },
  () => {
    const [t, b, c] = choix([
      [`Titrage des ions ${"$" + FE2 + "$"} (quasi incolores) par ${"$" + MN + "$"} (violet). L'équivalence est repérée quand :`, ["une teinte violette persiste dans le bécher", "la solution devient incolore", "la solution devient bleue", "un précipité apparaît"], "reperage"],
      [`Titrage du diiode (jaune-brun) par le thiosulfate (incolore). L'équivalence est repérée quand :`, ["la solution se décolore", "la solution devient violette", "la solution devient jaune-brun", "la couleur ne change pas"], "reperage"],
      ["Avant l'équivalence, le réactif limitant est :", ["le réactif titrant", "le réactif titré", "l'eau", "aucun des réactifs"], "equivalence"],
      ["Après l'équivalence, le réactif limitant est :", ["le réactif titré", "le réactif titrant", "l'eau", "le produit formé"], "equivalence"],
      ["À l'équivalence :", ["les réactifs ont été introduits dans les proportions stœchiométriques", "le réactif titrant est en excès", "le réactif titré est en excès", "la réaction s'arrête avant d'être totale"], "equivalence"],
      ["La réaction support d'un titrage doit être :", ["totale, rapide et unique", "lente et limitée", "réversible et lente", "endothermique"], "reaction"],
      ["Pour mieux voir la décoloration du diiode à l'équivalence, on ajoute :", ["de l'empois d'amidon (ou du thiodène)", "de la phénolphtaléine", "du sulfate de cuivre", "de l'eau distillée"], "reperage"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, cor] = choix([
      ["Au cours d'un titrage, on change de réactif limitant à l'équivalence.", true, "equivalence", "Vrai : avant, le titrant est limitant ; après, c'est le titré."],
      ["Avant l'équivalence, l'espèce titrante s'accumule dans le bécher.", false, "equivalence", "Faux : elle est entièrement consommée au fur et à mesure (réactif limitant)."],
      ["Après l'équivalence, l'espèce titrée a totalement disparu du bécher.", true, "equivalence", "Vrai : elle a été entièrement consommée à l'équivalence."],
      ["La solution titrante est placée dans la burette graduée.", true, "reaction", "Vrai : on y lit le volume versé."],
      ["Le volume équivalent dépend du volume d'eau ajouté dans le bécher pour immerger les électrodes ou faciliter l'agitation.", false, "relation", "Faux : il ne dépend que de la quantité d'espèce titrée introduite."],
      ["Si l'on titre un volume deux fois plus grand de la même solution, le volume équivalent double.", true, "relation", "Vrai : la quantité titrée double, donc $V_E$ aussi."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: cor };
  },
  () => {
    const c2 = 0.0200, Ve = ve(), V = entier(2, Math.floor(Ve) - 2), nFe0 = 5 * c2 * Ve, nFe = nFe0 - 5 * c2 * V;
    return { texte: `Titrage d'ions ${"$" + FE2 + "$"} par ${"$" + MN + "$"} à $0{,}0200\\ \\mathrm{mol\\cdot L^{-1}}$ (${EQ_FE}), $V_E = ${sci(Ve, 3)}\\ \\mathrm{mL}$. Quantité d'ions ${"$" + FE2 + "$"} restant dans le bécher après $${V}\\ \\mathrm{mL}$ versés (en mmol) ?`, reponse: res(nFe, U.mmol), competence: "equivalence", correction: `$n_0(${FE2}) = 5 c_2 V_E = ${sci(nFe0, 3)}$ mmol ; $${MN}$ versé (limitant) : $${sci(c2 * V, 3)}$ mmol consomme $5 \\times ${sci(c2 * V, 3)} = ${sci(5 * c2 * V, 3)}$ mmol de $${FE2}$. Il reste $${sci(nFe, 3)}\\ \\mathrm{mmol}$.` };
  },
  () => {
    const c2 = choix([0.0100, 0.0200]), Ve = ve(), x = entier(2, 8), nMn = c2 * x;
    return { texte: `Titrage d'ions ${"$" + FE2 + "$"} par ${"$" + MN + "$"} à $${sci(c2, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$, $V_E = ${sci(Ve, 3)}\\ \\mathrm{mL}$. Quantité d'ions ${"$" + MN + "$"} en excès dans le bécher quand on a versé $${sci(Ve + x, 3)}\\ \\mathrm{mL}$ (en mmol) ?`, reponse: res(nMn, U.mmol), competence: "equivalence", correction: `Après l'équivalence, $${MN}$ n'est plus consommé : $n = c_2 (V - V_E) = ${sci(c2, 3)} \\times ${x} = ${sci(nMn, 3)}\\ \\mathrm{mmol}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const c2 = choix([0.0100, 0.0200]), V = ve(), V1 = 20, n2 = c2 * V, n1 = 5 * n2;
    return {
      titre: "Dosage d'une solution de sel de Mohr",
      enonce: `On titre $V_1 = 20{,}0\\ \\mathrm{mL}$ d'une solution contenant des ions fer(II) ${"$" + FE2 + "$"} par une solution acidifiée de permanganate de potassium à $c_2 = ${sci(c2, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$. Réaction support : ${EQ_FE}. Une teinte violette persiste à partir de $V_E = ${sci(V, 3)}\\ \\mathrm{mL}$.`,
      questions: [
        { texte: `Quantité d'ions ${"$" + MN + "$"} versée à l'équivalence (en mmol) :`, reponse: res(n2, U.mmol), competence: "equivalence", correction: `$n_2 = c_2 V_E = ${sci(n2, 3)}\\ \\mathrm{mmol}$.` },
        { texte: `Quantité d'ions ${"$" + FE2 + "$"} titrée (en mmol) :`, reponse: res(n1, U.mmol), competence: "relation", correction: `$n_1 = 5\\,n_2 = ${sci(n1, 3)}\\ \\mathrm{mmol}$.` },
        { texte: `Concentration en ions ${"$" + FE2 + "$"} :`, reponse: res(n1 / V1, U.molL), competence: "exploiter", correction: `$c_1 = \\dfrac{n_1}{V_1} = \\dfrac{${sci(n1, 3)}}{20{,}0} = ${sci(n1 / V1, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "La teinte violette persistante s'explique par :", reponse: qcmMelange(`la présence d'ions ${"$" + MN + "$"} en excès`, `la formation d'ions ${"$\\mathrm{Mn^{2+}}$"}`, `la présence d'ions ${"$" + FE2 + "$"} en excès`), competence: "reperage", correction: `Après l'équivalence, $${FE2}$ a disparu : $${MN}$ (violet) n'est plus consommé.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const c2 = choix([0.0500, 0.100]), V = ve(), V1 = 10, M = 253.8, Vfl = choix([100, 125, 200]);
    const n1 = (c2 * V) / 2, c1 = n1 / V1;
    return {
      titre: "Teneur en diiode d'une solution antiseptique",
      enonce: `Une solution antiseptique contient du diiode (couleur jaune-brun). On en titre $V_1 = 10{,}0\\ \\mathrm{mL}$ par du thiosulfate de sodium à $c_2 = ${sci(c2, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$ ; la décoloration a lieu pour $V_E = ${sci(V, 3)}\\ \\mathrm{mL}$. Réaction support : ${EQ_I2}. $M(${I2}) = 253{,}8\\ \\mathrm{g\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Quantité de diiode titrée (en mmol) :", reponse: res(n1, U.mmol), competence: "relation", correction: `$n(${I2}) = \\dfrac{c_2 V_E}{2} = \\dfrac{${sci(c2 * V, 3)}}{2} = ${sci(n1, 3)}\\ \\mathrm{mmol}$.` },
        { texte: "Concentration en diiode :", reponse: res(c1, U.molL), competence: "exploiter", correction: `$c_1 = \\dfrac{n}{V_1} = ${sci(c1, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: `Masse de diiode dans un flacon de $${Vfl}\\ \\mathrm{mL}$ :`, reponse: res(c1 * M * Vfl / 1000, U.g), competence: "exploiter", correction: `$m = c_1 M V = ${sci(c1, 3)} \\times 253{,}8 \\times ${sci(Vfl / 1000, 3)} = ${sci(c1 * M * Vfl / 1000, 3)}\\ \\mathrm{g}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const c2 = 0.0200, V1 = 10, F = choix([10, 20]), cdil = entier(25, 70) / 1000, V = (2 * cdil * V1) / (5 * c2);
    const n2 = c2 * V, n1 = 2.5 * n2;
    return {
      titre: "Contrôle d'une eau oxygénée",
      enonce: `Une eau oxygénée commerciale est diluée $${F}$ fois. On titre $V_1 = 10{,}0\\ \\mathrm{mL}$ de la solution diluée par le permanganate de potassium acidifié à $c_2 = 0{,}0200\\ \\mathrm{mol\\cdot L^{-1}}$ : $V_E = ${sci(V, 3)}\\ \\mathrm{mL}$. Réaction support : ${EQ_H2O2}.`,
      questions: [
        { texte: `Quantité d'ions ${"$" + MN + "$"} versée à l'équivalence (en mmol) :`, reponse: res(n2, U.mmol), competence: "equivalence", correction: `$n_2 = c_2 V_E = ${sci(n2, 3)}\\ \\mathrm{mmol}$.` },
        { texte: `Quantité de ${"$" + H2O2 + "$"} titrée (en mmol) :`, reponse: res(n1, U.mmol), competence: "relation", correction: `$\\dfrac{n_1}{5} = \\dfrac{n_2}{2}$ donc $n_1 = \\dfrac{5}{2} n_2 = ${sci(n1, 3)}\\ \\mathrm{mmol}$.` },
        { texte: "Concentration de la solution diluée :", reponse: res(n1 / V1, U.molL), competence: "exploiter", correction: `$c = \\dfrac{n_1}{V_1} = ${sci(n1 / V1, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "Concentration de l'eau oxygénée commerciale :", reponse: res((n1 / V1) * F, U.molL), competence: "exploiter", correction: `$c_0 = ${F} \\times c = ${sci((n1 / V1) * F, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const c2 = 0.0200, Ve = entier(120, 180) / 10, V = entier(3, 9), x = entier(2, 5);
    const nFe0 = 5 * c2 * Ve;
    return {
      titre: "Évolution des quantités au cours du titrage",
      enonce: `On titre une solution d'ions ${"$" + FE2 + "$"} par du permanganate à $c_2 = 0{,}0200\\ \\mathrm{mol\\cdot L^{-1}}$ (${EQ_FE}). L'équivalence est obtenue pour $V_E = ${sci(Ve, 3)}\\ \\mathrm{mL}$.`,
      questions: [
        { texte: `Quantité initiale d'ions ${"$" + FE2 + "$"} (en mmol) :`, reponse: res(nFe0, U.mmol), competence: "relation", correction: `$n_0 = 5\\,c_2 V_E = ${sci(nFe0, 3)}\\ \\mathrm{mmol}$.` },
        { texte: `Pour $V = ${V}\\ \\mathrm{mL}$ versés : quantité d'ions $\\mathrm{Fe^{3+}}$ formés (en mmol) :`, reponse: res(5 * c2 * V, U.mmol), competence: "equivalence", correction: `Avant l'équivalence $${MN}$ est limitant : $x = c_2 V = ${sci(c2 * V, 3)}$ mmol et $n(\\mathrm{Fe^{3+}}) = 5x = ${sci(5 * c2 * V, 3)}\\ \\mathrm{mmol}$.` },
        { texte: `Pour $V = ${V}\\ \\mathrm{mL}$ versés, la solution dans le bécher est :`, reponse: qcmMelange("quasi incolore (pas d'ion permanganate)", "violette", "jaune-brun"), competence: "reperage", correction: `Les ions $${MN}$ versés sont aussitôt consommés : il n'y en a pas dans le bécher.` },
        { texte: `Pour $V = ${sci(Ve + x, 3)}\\ \\mathrm{mL}$ versés : quantité d'ions ${"$\\mathrm{Mn^{2+}}$"} présents (en mmol) :`, reponse: res(c2 * Ve, U.mmol), competence: "equivalence", correction: `Après l'équivalence, la réaction s'est arrêtée à $x_{max} = c_2 V_E$ : $n(\\mathrm{Mn^{2+}}) = ${sci(c2 * Ve, 3)}\\ \\mathrm{mmol}$ (l'excès de $${MN}$ ne réagit plus).` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const mAnn = 500, Mv = 176.1, mReel = choix([entier(465, 490), entier(510, 530)]), Vfiole = 200, Vp = 10, c2 = 0.0100;
    const nP = (mReel / 1000 / Mv) * (Vp / Vfiole) * 1000, V = nP / c2; // mmol, mL
    const Vr = Number(V.toFixed(1)), n = c2 * Vr, m = n * (Vfiole / Vp) * Mv;
    return {
      titre: "Dosage de la vitamine C d'un comprimé",
      enonce: `Un comprimé « vitamine C 500 » est dissous dans une fiole jaugée de $200{,}0\\ \\mathrm{mL}$. On prélève $10{,}0\\ \\mathrm{mL}$ de cette solution, on ajoute de l'empois d'amidon et on titre par une solution de diiode à $c = 0{,}0100\\ \\mathrm{mol\\cdot L^{-1}}$. Réaction support : $\\mathrm{C_6H_8O_6} + ${I2} \\rightarrow \\mathrm{C_6H_6O_6} + 2\\,\\mathrm{I^-} + 2\\,\\mathrm{H^+}$. Une coloration bleue persistante apparaît pour $V_E = ${sci(Vr, 3)}\\ \\mathrm{mL}$. $M(\\mathrm{C_6H_8O_6}) = 176{,}1\\ \\mathrm{g\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "La coloration bleue persistante indique :", reponse: qcmMelange("un excès de diiode : l'équivalence est dépassée", "un excès de vitamine C", "la formation d'ions iodure"), competence: "reperage", correction: "L'empois d'amidon bleuit en présence de diiode ; le diiode n'est plus consommé dès que la vitamine C a disparu." },
        { texte: "Quantité de vitamine C dans le prélèvement (en mmol) :", reponse: res(n, U.mmol), competence: "relation", correction: `Coefficients 1 et 1 : $n = c V_E = ${sci(n, 3)}\\ \\mathrm{mmol}$.` },
        { texte: "Masse de vitamine C dans le comprimé (en mg) :", reponse: res(m, U.mg), competence: "exploiter", correction: `La fiole contient $200/10 = 20$ prélèvements : $m = 20 \\times ${sci(n, 3)} \\times 176{,}1 = ${sci(m, 3)}\\ \\mathrm{mg}$.` },
        { texte: "Écart relatif à la valeur annoncée (en %) :", reponse: res(Math.abs(m - mAnn) / mAnn * 100, "\\%", { abs: 0.15 }), competence: "exploiter", correction: `$\\dfrac{|${sci(m, 3)} - 500|}{500} \\approx ${sci(Math.abs(m - mAnn) / mAnn * 100, 2)}\\ \\%$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
