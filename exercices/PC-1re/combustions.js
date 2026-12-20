// Banque d'exercices interactifs : physique-chimie Première, Combustions.
import { entier, choix, qcmMelange, vraiFaux, pgcd } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";
const de = (x) => (/^le /.test(x) ? x.replace(/^le /, "du ") : /^les /.test(x) ? x.replace(/^les /, "des ") : /^(la |l')/.test(x) ? "de " + x : /^[aeiouyéèêh]/i.test(x) ? "d'" + x : "de " + x);
const du = (x) => (/^(le |la |les |l')/.test(x) ? de(x) : /^[aeiouyéèêh]/i.test(x) ? "de l'" + x : "du " + x);

const competences = {
  equation: { libelle: "Équation de combustion complète d'un alcane ou d'un alcool", partie: "Cours", titre: "2. Équation d'une combustion complète" },
  energie: { libelle: "Énergie molaire de combustion et pouvoir calorifique", partie: "Cours", titre: "4. Pouvoir calorifique" },
  liaisons: { libelle: "Interprétation microscopique : énergies de liaison", partie: "Cours", titre: "3. Énergie molaire de réaction et énergies de liaison" },
  enjeux: { libelle: "Combustibles usuels et enjeux de société", partie: "Cours", titre: "5. Combustions et enjeux de société" },
  ajuster: { libelle: "Ajuster une équation de combustion", partie: "Fiches méthodes", titre: "Ajuster l'équation d'une combustion complète" },
  estimer: { libelle: "Estimer une énergie de réaction avec les énergies de liaison", partie: "Fiches méthodes", titre: "Estimer une énergie de réaction" },
};

const m = (f) => `\\mathrm{${f}}`;
// Combustibles : [nom, C, H, O, M (g/mol), énergie molaire de combustion |E| (kJ/mol, eau liquide), formule]
const COMB = [
  ["méthane", 1, 4, 0, 16.0, 890, "CH_4"],
  ["éthane", 2, 6, 0, 30.0, 1560, "C_2H_6"],
  ["propane", 3, 8, 0, 44.0, 2220, "C_3H_8"],
  ["butane", 4, 10, 0, 58.0, 2878, "C_4H_{10}"],
  ["octane", 8, 18, 0, 114, 5471, "C_8H_{18}"],
  ["méthanol", 1, 4, 1, 32.0, 726, "CH_4O"],
  ["éthanol", 2, 6, 1, 46.0, 1367, "C_2H_6O"],
  ["propan-1-ol", 3, 8, 1, 60.0, 2021, "C_3H_8O"],
];
// Énergies de liaison (kJ/mol)
const EL = { CH: 413, CC: 348, OO: 498, CO2: 804, OH: 463, CO: 358 };
const DONNEES_EL = "$E(\\mathrm{C{-}H}) = 413$ ; $E(\\mathrm{C{-}C}) = 348$ ; $E(\\mathrm{C{-}O}) = 358$ ; $E(\\mathrm{O{-}H}) = 463$ ; $E(\\mathrm{O{=}O}) = 498$ ; $E(\\mathrm{C{=}O})_{\\mathrm{CO_2}} = 804$ (en $\\mathrm{kJ\\cdot mol^{-1}}$)";
const CONVENTION = "Convention : $E_r = \\sum E(\\text{liaisons rompues}) - \\sum E(\\text{liaisons formées})$ ; $E_r < 0$ pour une réaction qui libère de l'énergie.";

// Coefficients entiers les plus petits : a CxHyOz + b O2 -> c CO2 + d H2O
function coefs([, x, y, z]) {
  // pour a = 4 : b = 4x + y - 2z, c = 4x, d = 2y
  let a = 4, b = 4 * x + y - 2 * z, c = 4 * x, d = 2 * y;
  const g = pgcd(pgcd(a, b), pgcd(c, d));
  return [a / g, b / g, c / g, d / g];
}
const k = (n) => (n === 1 ? "" : `${n}\\,`);
function equation(f) {
  const [a, b, c, d] = coefs(f);
  return `\\mathrm{${k(a)}${f[6]} + ${k(b)}O_2 \\rightarrow ${k(c)}CO_2 + ${k(d)}H_2O}`;
}
// Liaisons d'une molécule (alcane ou alcool linéaire) : [C–H, C–C, C–O, O–H]
const liaisonsMol = ([, x, y, z]) => (z ? [y - 1, x - 1, 1, 1] : [y, x - 1, 0, 0]);
// Énergie de réaction (kJ par mole de combustible, eau gazeuse)
function energieReaction(f) {
  const [nCH, nCC, nCO, nOH] = liaisonsMol(f);
  const [, x, y, z] = f, nO2 = (4 * x + y - 2 * z) / 4;
  const rompues = nCH * EL.CH + nCC * EL.CC + nCO * EL.CO + nOH * EL.OH + nO2 * EL.OO;
  const formees = 2 * x * EL.CO2 + y * EL.OH;
  return { nO2, rompues, formees, Er: rompues - formees };
}
const pc = (f) => f[5] / f[4]; // kJ/g = MJ/kg

const automatismes = [
  () => {
    const f = choix(COMB);
    const [a, b] = coefs(f);
    return { texte: `Combustion complète ${du(f[0])} $${m(f[6])}$ : coefficient de $\\mathrm{O_2}$ dans l'équation ajustée avec les plus petits entiers ?`, reponse: resEntier(b), competence: "ajuster", correction: `$${equation(f)}$ : on ajuste C, puis H, puis O.` };
  },
  () => {
    const f = choix(COMB);
    const [, , , d] = coefs(f);
    return { texte: `Combustion complète ${du(f[0])} $${m(f[6])}$ : coefficient de $\\mathrm{H_2O}$ dans l'équation ajustée avec les plus petits entiers ?`, reponse: resEntier(d), competence: "equation", correction: `$${equation(f)}$.` };
  },
  () => {
    const f = choix(COMB), mm = entier(10, 500);
    const E = (mm / f[4]) * f[5];
    return { texte: `Énergie libérée par la combustion complète de $${mm}\\ \\mathrm{g}$ ${de(f[0])} ($M = ${sci(f[4], 3)}\\ \\mathrm{g\\cdot mol^{-1}}$, énergie molaire de combustion $${f[5]}\\ \\mathrm{kJ\\cdot mol^{-1}}$ libérés) ?`, reponse: res(E, U.kJ), competence: "energie", correction: `$n = m/M = ${sci(mm / f[4], 3)}\\ \\mathrm{mol}$ ; $E = n \\times ${f[5]} = ${sci(E, 3)}\\ \\mathrm{kJ}$.` };
  },
  () => {
    const f = choix(COMB);
    return { texte: `Pouvoir calorifique massique ${du(f[0])} ($M = ${sci(f[4], 3)}\\ \\mathrm{g\\cdot mol^{-1}}$, $${f[5]}\\ \\mathrm{kJ}$ libérés par mole) en $\\mathrm{MJ\\cdot kg^{-1}}$ ?`, reponse: res(pc(f), "\\mathrm{MJ\\cdot kg^{-1}}"), competence: "energie", correction: `$PC = \\dfrac{${f[5]}}{${sci(f[4], 3)}} = ${sci(pc(f), 3)}\\ \\mathrm{kJ\\cdot g^{-1}} = ${sci(pc(f), 3)}\\ \\mathrm{MJ\\cdot kg^{-1}}$.` };
  },
  () => {
    const f = choix(COMB), mm = entier(10, 200) * 10;
    const mCO2 = (mm / f[4]) * f[1] * 44.0;
    return { texte: `Masse de $\\mathrm{CO_2}$ ($M = 44{,}0\\ \\mathrm{g\\cdot mol^{-1}}$) produite par la combustion complète de $${mm}\\ \\mathrm{g}$ ${de(f[0])} $${m(f[6])}$ ($M = ${sci(f[4], 3)}\\ \\mathrm{g\\cdot mol^{-1}}$) ?`, reponse: res(mCO2, U.g), competence: "equation", correction: `Une mole de combustible donne ${f[1]} mol de $\\mathrm{CO_2}$ : $m = \\dfrac{${mm}}{${sci(f[4], 3)}} \\times ${f[1]} \\times 44{,}0 = ${sci(mCO2, 3)}\\ \\mathrm{g}$.` };
  },
  () => {
    const f = choix(COMB.filter((c) => c[1] <= 3));
    const [nCH, nCC, nCO, nOH] = liaisonsMol(f);
    const E = nCH * EL.CH + nCC * EL.CC + nCO * EL.CO + nOH * EL.OH;
    const det = [[nCH, "C{-}H", EL.CH], [nCC, "C{-}C", EL.CC], [nCO, "C{-}O", EL.CO], [nOH, "O{-}H", EL.OH]].filter((t) => t[0]).map((t) => `${t[0]} \\times ${t[2]}`).join(" + ");
    return { texte: `Énergie à fournir pour rompre toutes les liaisons d'une mole ${de(f[0])} gazeux $${m(f[6])}$ ? (${DONNEES_EL})`, reponse: res(E, U.kJ), competence: "liaisons", correction: `$E = ${det} = ${E}\\ \\mathrm{kJ}$.` };
  },
  () => {
    const f = choix(COMB.filter((c) => c[1] <= 3));
    const { Er } = energieReaction(f);
    return { texte: `Estimer l'énergie molaire de la réaction de combustion ${du(f[0])} gazeux (eau formée à l'état gazeux). ${CONVENTION} ${DONNEES_EL}`, reponse: res(Er, "\\mathrm{kJ\\cdot mol^{-1}}"), competence: "estimer", correction: `Avec $${equation(f)}$, ramenée à 1 mol de combustible : $E_r = ${sci(Er, 3)}\\ \\mathrm{kJ\\cdot mol^{-1}}$.` };
  },
  () => {
    const me = entier(100, 400), dT = entier(10, 40);
    const Q = (me * 4.18 * dT) / 1000;
    return { texte: `Une flamme chauffe $${me}\\ \\mathrm{g}$ d'eau de $${dT}\\ \\mathrm{^{\\circ}C}$. Énergie reçue par l'eau ($c = 4{,}18\\ \\mathrm{J\\cdot g^{-1}\\cdot ^{\\circ}C^{-1}}$) en kJ ?`, reponse: res(Q, U.kJ), competence: "energie", correction: `$Q = mc\\Delta\\theta = ${me} \\times 4{,}18 \\times ${dT} = ${sci(Q * 1000, 3)}\\ \\mathrm{J} = ${sci(Q, 3)}\\ \\mathrm{kJ}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Les produits de la combustion complète d'un alcane sont :", ["$\\mathrm{CO_2}$ et $\\mathrm{H_2O}$", "$\\mathrm{CO}$ et $\\mathrm{H_2}$", "$\\mathrm{C}$ et $\\mathrm{H_2O}$", "$\\mathrm{CO_2}$ et $\\mathrm{H_2}$"], "equation"],
      ["Une combustion incomplète (manque de dioxygène) peut produire :", ["du monoxyde de carbone, gaz toxique", "du dioxygène", "de l'ozone", "du diazote"], "enjeux"],
      ["Lors d'une combustion, la rupture des liaisons des réactifs :", ["nécessite de l'énergie", "libère de l'énergie", "ne met pas d'énergie en jeu", "produit du dioxygène"], "liaisons"],
      ["Une combustion est une transformation :", ["exothermique", "endothermique", "athermique", "nucléaire"], "energie"],
      ["Lors d'une combustion, le dioxygène joue le rôle :", ["d'oxydant (comburant)", "de réducteur (combustible)", "de catalyseur", "de solvant"], "equation"],
      ["Un exemple de combustible issu de la biomasse :", ["le bioéthanol", "le gazole", "le charbon", "le gaz naturel"], "enjeux"],
      ["Le principal enjeu environnemental des combustibles fossiles est :", ["l'émission de $\\mathrm{CO_2}$, gaz à effet de serre", "la production d'eau", "la consommation de diazote", "l'émission de dioxygène"], "enjeux"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, cor] = choix([
      ["La formation de liaisons libère de l'énergie.", true, "liaisons", "Vrai : rompre une liaison coûte de l'énergie, la former en libère autant."],
      ["Une combustion est exothermique car l'énergie libérée par la formation des liaisons des produits dépasse celle nécessaire pour rompre les liaisons des réactifs.", true, "liaisons", "Vrai : $E_r < 0$."],
      ["Le pouvoir calorifique massique s'exprime en $\\mathrm{kJ\\cdot mol^{-1}}$.", false, "energie", "Faux : en $\\mathrm{J\\cdot kg^{-1}}$ (souvent $\\mathrm{MJ\\cdot kg^{-1}}$) ; l'énergie molaire s'exprime en $\\mathrm{kJ\\cdot mol^{-1}}$."],
      ["La combustion d'un biocarburant ne rejette pas de $\\mathrm{CO_2}$.", false, "enjeux", "Faux : elle en rejette, mais ce $\\mathrm{CO_2}$ a été prélevé dans l'atmosphère par les plantes pendant leur croissance."],
      ["Dans la combustion complète d'un alcool, il se forme du dioxyde de carbone et de l'eau.", true, "equation", "Vrai."],
      ["L'estimation par les énergies de liaison n'est valable que pour des espèces en phase gazeuse.", true, "estimer", "Vrai : les énergies de liaison sont définies pour des espèces gazeuses."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: cor };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const f = choix(COMB.filter((c) => c[3] === 0 && c[1] <= 4)), mm = entier(5, 50) * 10;
    const [a, b, c, d] = coefs(f), n = mm / f[4];
    return {
      titre: `Combustion ${du(f[0])}`,
      enonce: `Un appareil de chauffage brûle $${mm}\\ \\mathrm{g}$ ${de(f[0])} $${m(f[6])}$ ($M = ${sci(f[4], 3)}\\ \\mathrm{g\\cdot mol^{-1}}$) ; la combustion est complète. Énergie molaire de combustion : $${f[5]}\\ \\mathrm{kJ\\cdot mol^{-1}}$ libérés.`,
      questions: [
        { texte: "Coefficient de $\\mathrm{O_2}$ (plus petits entiers) :", reponse: resEntier(b), competence: "ajuster", correction: `$${equation(f)}$.` },
        { texte: "Coefficient de $\\mathrm{CO_2}$ (plus petits entiers) :", reponse: resEntier(c), competence: "ajuster", correction: `$${equation(f)}$.` },
        { texte: "Quantité de combustible brûlée :", reponse: res(n, U.mol), competence: "energie", correction: `$n = m/M = ${sci(n, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Énergie libérée :", reponse: res(n * f[5], U.kJ), competence: "energie", correction: `$E = n \\times ${f[5]} = ${sci(n * f[5], 3)}\\ \\mathrm{kJ}$.` },
      ],
    };
    void a; void d;
  } },
  { niveau: 2, creer() {
    const f = choix(COMB.filter((c) => c[3] === 1)), mm = entier(20, 120);
    const [, , , d] = coefs(f), n = mm / f[4];
    return {
      titre: "Réchaud à alcool",
      enonce: `Un réchaud de camping brûle $${mm}\\ \\mathrm{g}$ ${de(f[0])} $${m(f[6])}$ ($M = ${sci(f[4], 3)}\\ \\mathrm{g\\cdot mol^{-1}}$, énergie molaire de combustion $${f[5]}\\ \\mathrm{kJ\\cdot mol^{-1}}$ libérés, $M(\\mathrm{CO_2}) = 44{,}0\\ \\mathrm{g\\cdot mol^{-1}}$).`,
      questions: [
        { texte: "Coefficient de $\\mathrm{H_2O}$ dans l'équation ajustée (plus petits entiers) :", reponse: resEntier(d), competence: "ajuster", correction: `$${equation(f)}$.` },
        { texte: "Pouvoir calorifique massique de l'alcool :", reponse: res(pc(f), "\\mathrm{MJ\\cdot kg^{-1}}"), competence: "energie", correction: `$PC = ${f[5]}/${sci(f[4], 3)} = ${sci(pc(f), 3)}\\ \\mathrm{kJ\\cdot g^{-1}} = ${sci(pc(f), 3)}\\ \\mathrm{MJ\\cdot kg^{-1}}$.` },
        { texte: "Énergie libérée :", reponse: res(n * f[5], U.kJ), competence: "energie", correction: `$E = m \\times PC = ${mm} \\times ${sci(pc(f), 3)} = ${sci(n * f[5], 3)}\\ \\mathrm{kJ}$.` },
        { texte: "Masse de $\\mathrm{CO_2}$ rejetée :", reponse: res(n * f[1] * 44.0, U.g), competence: "enjeux", correction: `$n(\\mathrm{CO_2}) = ${f[1]}n = ${sci(n * f[1], 3)}\\ \\mathrm{mol}$ ; $m = ${sci(n * f[1] * 44.0, 3)}\\ \\mathrm{g}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const f = choix(COMB.filter((c) => c[3] === 1));
    const me = entier(150, 300), dT = entier(15, 35), eff = entier(30, 60) / 100;
    const Q = me * 4.18 * dT; // J
    const dm = Q / 1000 / (pc(f) * eff); // g
    const PCexp = Q / 1000 / dm; // kJ/g
    return {
      titre: "Estimer un pouvoir calorifique",
      enonce: `Une lampe à ${f[0]} chauffe une canette contenant $${me}\\ \\mathrm{g}$ d'eau, dont la température s'élève de $${dT}\\ \\mathrm{^{\\circ}C}$. La lampe a perdu $${sci(dm, 3)}\\ \\mathrm{g}$. Donnée : $c_{eau} = 4{,}18\\ \\mathrm{J\\cdot g^{-1}\\cdot ^{\\circ}C^{-1}}$ ; pouvoir calorifique tabulé : $${sci(pc(f), 3)}\\ \\mathrm{MJ\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Énergie reçue par l'eau (en kJ) :", reponse: res(Q / 1000, U.kJ), competence: "energie", correction: `$Q = mc\\Delta\\theta = ${me} \\times 4{,}18 \\times ${dT} = ${sci(Q / 1000, 3)}\\ \\mathrm{kJ}$.` },
        { texte: "Pouvoir calorifique estimé :", reponse: res(PCexp, "\\mathrm{MJ\\cdot kg^{-1}}"), competence: "energie", correction: `$PC = \\dfrac{Q}{\\Delta m} = \\dfrac{${sci(Q / 1000, 3)}}{${sci(dm, 3)}} = ${sci(PCexp, 3)}\\ \\mathrm{kJ\\cdot g^{-1}}$, soit $${sci(PCexp, 3)}\\ \\mathrm{MJ\\cdot kg^{-1}}$.` },
        { texte: "Rapport (en %) entre la valeur estimée et la valeur tabulée :", reponse: res((PCexp / pc(f)) * 100, "\\%"), competence: "energie", correction: `$${sci(PCexp, 3)}/${sci(pc(f), 3)} = ${sci((PCexp / pc(f)) * 100, 3)}\\ \\%$.` },
        { texte: "L'écart s'explique principalement par :", reponse: qcmMelange("les pertes thermiques (air, canette)", "une erreur sur la masse molaire", "l'énergie absorbée par le dioxygène", "la formation de liaisons"), competence: "energie", correction: "Une grande partie de l'énergie libérée chauffe l'air et la canette, pas l'eau." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const f = choix(COMB.filter((c) => c[1] >= 2 && c[1] <= 4 && c[3] === 0));
    const { nO2, rompues, formees, Er } = energieReaction(f);
    const [nCH, nCC] = liaisonsMol(f);
    return {
      titre: "Énergie de réaction et énergies de liaison",
      enonce: `On étudie la combustion complète ${du(f[0])} gazeux $${m(f[6])}$, l'eau étant formée à l'état gazeux ; on raisonne pour une mole ${de(f[0])} (qui réagit avec $${sci(nO2, 2)}$ mol de $\\mathrm{O_2}$). ${CONVENTION} ${DONNEES_EL}`,
      questions: [
        { texte: "Nombre de liaisons C–H dans une molécule :", reponse: resEntier(nCH), competence: "liaisons", correction: `$\\mathrm{C_nH_{2n+2}}$ : ${nCH} liaisons C–H (et ${nCC} liaison${nCC > 1 ? "s" : ""} C–C).` },
        { texte: "Énergie nécessaire pour rompre les liaisons des réactifs :", reponse: res(rompues, U.kJ), competence: "estimer", correction: `$${nCH} \\times 413 + ${nCC} \\times 348 + ${sci(nO2, 2)} \\times 498 = ${sci(rompues, 4)}\\ \\mathrm{kJ}$.` },
        { texte: "Énergie libérée par la formation des liaisons des produits :", reponse: res(formees, U.kJ), competence: "estimer", correction: `${f[1]} $\\mathrm{CO_2}$ et ${f[2] / 2} $\\mathrm{H_2O}$ : $${2 * f[1]} \\times 804 + ${f[2]} \\times 463 = ${sci(formees, 4)}\\ \\mathrm{kJ}$.` },
        { texte: "Énergie molaire de réaction $E_r$ :", reponse: res(Er, "\\mathrm{kJ\\cdot mol^{-1}}"), competence: "estimer", correction: `$E_r = ${sci(rompues, 4)} - ${sci(formees, 4)} = ${sci(Er, 3)}\\ \\mathrm{kJ\\cdot mol^{-1}}$ : négative, la réaction libère de l'énergie.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const fos = COMB[4], bio = COMB[6]; // octane, éthanol
    const E = entier(100, 600); // MJ
    const mF = E / pc(fos), mB = E / pc(bio); // kg
    const co2F = (mF * 1000 / fos[4]) * fos[1] * 44.0 / 1000, co2B = (mB * 1000 / bio[4]) * bio[1] * 44.0 / 1000; // kg
    return {
      titre: "Essence ou bioéthanol ?",
      enonce: `Un trajet nécessite $${E}\\ \\mathrm{MJ}$ d'énergie libérée par combustion. On compare l'octane $\\mathrm{C_8H_{18}}$ (modèle de l'essence, $M = 114\\ \\mathrm{g\\cdot mol^{-1}}$, $5\\,471\\ \\mathrm{kJ\\cdot mol^{-1}}$ libérés) et l'éthanol $\\mathrm{C_2H_6O}$ ($M = 46{,}0\\ \\mathrm{g\\cdot mol^{-1}}$, $1\\,367\\ \\mathrm{kJ\\cdot mol^{-1}}$ libérés). $M(\\mathrm{CO_2}) = 44{,}0\\ \\mathrm{g\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Masse d'octane nécessaire (en kg) :", reponse: res(mF, U.kg), competence: "energie", correction: `$PC = 5\\,471/114 = ${sci(pc(fos), 3)}\\ \\mathrm{MJ\\cdot kg^{-1}}$ ; $m = ${E}/${sci(pc(fos), 3)} = ${sci(mF, 3)}\\ \\mathrm{kg}$.` },
        { texte: "Masse d'éthanol nécessaire (en kg) :", reponse: res(mB, U.kg), competence: "energie", correction: `$PC = 1\\,367/46{,}0 = ${sci(pc(bio), 3)}\\ \\mathrm{MJ\\cdot kg^{-1}}$ ; $m = ${sci(mB, 3)}\\ \\mathrm{kg}$.` },
        { texte: "Masse de $\\mathrm{CO_2}$ rejetée avec l'octane (en kg) :", reponse: res(co2F, U.kg), competence: "equation", correction: `1 mol d'octane donne 8 mol de $\\mathrm{CO_2}$ : $m = \\dfrac{${sci(mF * 1000, 3)}}{114} \\times 8 \\times 44{,}0 = ${sci(co2F * 1000, 3)}\\ \\mathrm{g} = ${sci(co2F, 3)}\\ \\mathrm{kg}$.` },
        { texte: `Avec l'éthanol, on rejette $${sci(co2B, 3)}\\ \\mathrm{kg}$ de $\\mathrm{CO_2}$, presque autant. L'intérêt du bioéthanol est que :`, reponse: qcmMelange("son carbone a été prélevé dans l'atmosphère par les plantes", "il ne produit pas d'eau", "son pouvoir calorifique est plus élevé", "sa combustion n'est pas exothermique"), competence: "enjeux", correction: `Bilan carbone plus favorable : le $\\mathrm{CO_2}$ émis a été capté lors de la photosynthèse (hors coûts de culture et de production).` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
