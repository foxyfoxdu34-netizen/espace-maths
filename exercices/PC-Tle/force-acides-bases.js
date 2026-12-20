// Banque d'exercices interactifs : physique-chimie Terminale, Force des acides et des bases.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, resAbs, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  ka: { libelle: "Constante d'acidité KA et pKA", partie: "Cours", titre: "2. Constante d'acidité" },
  ke: { libelle: "Produit ionique de l'eau", partie: "Cours", titre: "1. Produit ionique de l'eau" },
  fort: { libelle: "Acides et bases forts, pH d'une solution", partie: "Cours", titre: "3. Acides et bases forts ou faibles" },
  faible: { libelle: "Acide faible : composition finale, taux d'avancement", partie: "Cours", titre: "4. Composition d'une solution d'acide faible" },
  predominance: { libelle: "Diagramme de prédominance, indicateurs colorés", partie: "Fiches méthodes", titre: "Exploiter un diagramme de prédominance" },
  tampon: { libelle: "Solution tampon", partie: "Cours", titre: "6. Solution tampon" },
};

const PKA = [["CH_3COOH/CH_3COO^-", 4.8, "acide éthanoïque"], ["HCOOH/HCOO^-", 3.8, "acide méthanoïque"], ["NH_4^+/NH_3", 9.2, "ion ammonium"], ["C_6H_5COOH/C_6H_5COO^-", 4.2, "acide benzoïque"], ["HClO/ClO^-", 7.5, "acide hypochloreux"], ["HF/F^-", 3.2, "acide fluorhydrique"]];
const m = (f) => `\\mathrm{${f}}`;
const v = (x, d = 1) => x.toFixed(d).replace(".", "{,}");

const automatismes = [
  () => {
    const pka = entier(20, 110) / 10;
    return { texte: `Un couple a un $\\mathrm{p}K_A = ${v(pka)}$. Calculer $K_A$.`, reponse: res(10 ** -pka, "", { rel: 0.05 }), competence: "ka", correction: `$K_A = 10^{-\\mathrm{p}K_A} = 10^{-${v(pka)}} = ${sci(10 ** -pka, 2)}$.` };
  },
  () => {
    const ka = entier(11, 99) / 10 * 10 ** -entier(3, 10);
    return { texte: `$K_A = ${sci(ka, 2)}$. Calculer le $\\mathrm{p}K_A$.`, reponse: resAbs(-Math.log10(ka), "", 0.05, 2), competence: "ka", correction: `$\\mathrm{p}K_A = -\\log K_A = ${v(-Math.log10(ka), 2)}$.` };
  },
  () => {
    const c = 10 ** -entier(1, 4) * choix([1, 2, 5]);
    return { texte: `Solution d'acide chlorhydrique (acide fort) à $c = ${sci(c, 1)}\\ \\mathrm{mol\\cdot L^{-1}}$. pH ?`, reponse: resAbs(-Math.log10(c), "", 0.05, 2), competence: "fort", correction: `Acide fort : $[\\mathrm{H_3O^+}] = c$, pH $= -\\log(${sci(c, 1)}) = ${v(-Math.log10(c), 2)}$.` };
  },
  () => {
    const c = 10 ** -entier(1, 4) * choix([1, 2, 5]);
    return { texte: `Solution d'hydroxyde de sodium (base forte) à $c = ${sci(c, 1)}\\ \\mathrm{mol\\cdot L^{-1}}$. pH ? ($K_e = 10^{-14}$)`, reponse: resAbs(14 + Math.log10(c), "", 0.05, 2), competence: "ke", correction: `$[\\mathrm{HO^-}] = c$ ; $[\\mathrm{H_3O^+}] = K_e / c$ ; pH $= 14 + \\log c = ${v(14 + Math.log10(c), 2)}$.` };
  },
  () => {
    const pH = entier(80, 130) / 10;
    return { texte: `Une solution a un pH de $${v(pH)}$ à 25 °C. Calculer $[\\mathrm{HO^-}]$.`, reponse: res(10 ** (pH - 14), U.molL, { rel: 0.05 }), competence: "ke", correction: `$[\\mathrm{HO^-}] = \\dfrac{K_e}{[\\mathrm{H_3O^+}]} = 10^{${v(pH)} - 14} = ${sci(10 ** (pH - 14), 2)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
  () => {
    const c = choix(PKA), pH = entier(10, 130) / 10;
    const s = pH < c[1] ? 0 : 1;
    const [a, b] = c[0].split("/");
    return { texte: `Couple $${m(c[0])}$ ($\\mathrm{p}K_A = ${v(c[1])}$), solution de pH $${v(pH)}$. Espèce prédominante ?`, reponse: qcmMelange(`$${m(s ? b : a)}$`, `$${m(s ? a : b)}$`), competence: "predominance", correction: `${s ? `pH $> \\mathrm{p}K_A$ : la base $${m(b)}$ prédomine.` : `pH $< \\mathrm{p}K_A$ : l'acide $${m(a)}$ prédomine.`}` };
  },
  () => {
    const pka = entier(30, 100) / 10, r = choix([0.1, 10, 1, 100]);
    return { texte: `$\\mathrm{p}K_A = ${v(pka)}$ et $\\dfrac{[\\mathrm{A^-}]}{[\\mathrm{AH}]} = ${sci(r, 1)}$. pH de la solution ?`, reponse: resAbs(pka + Math.log10(r), "", 0.05, 1), competence: "predominance", correction: `$\\mathrm{pH} = \\mathrm{p}K_A + \\log\\dfrac{[\\mathrm{A^-}]}{[\\mathrm{AH}]} = ${v(pka)} + ${Math.log10(r)} = ${v(pka + Math.log10(r))}$.` };
  },
  () => {
    const [x, y] = [choix(PKA), choix(PKA)];
    if (x[1] === y[1]) return { texte: `Le $\\mathrm{p}K_A$ de ${x[2]} vaut $${v(x[1])}$. Plus le $\\mathrm{p}K_A$ est petit, l'acide est :`, reponse: qcmMelange("plus fort", "plus faible"), competence: "ka", correction: "Un acide est d'autant plus fort que son $K_A$ est grand, donc son $\\mathrm{p}K_A$ petit." };
    const fort = x[1] < y[1] ? x : y;
    return { texte: `Quel est l'acide le plus fort : $${m(x[0].split("/")[0])}$ ($\\mathrm{p}K_A = ${v(x[1])}$) ou $${m(y[0].split("/")[0])}$ ($\\mathrm{p}K_A = ${v(y[1])}$) ?`, reponse: qcmMelange(`$${m(fort[0].split("/")[0])}$`, `$${m((fort === x ? y : x)[0].split("/")[0])}$`), competence: "ka", correction: "Le plus fort a le plus petit $\\mathrm{p}K_A$ (le plus grand $K_A$)." };
  },
  () => {
    const [ind, a, b, pe] = choix([["la phénolphtaléine", 8.2, 10, 8.7], ["le bleu de bromothymol", 6.0, 7.6, 7.0], ["l'hélianthine", 3.1, 4.4, 3.7]]);
    return { texte: `Zone de virage de ${ind} : $${v(a)}$ – $${v(b)}$. Convient-il pour un titrage dont le pH à l'équivalence vaut $${v(pe)}$ ?`, reponse: qcmMelange("Oui", "Non"), competence: "predominance", correction: `Oui : le pH à l'équivalence est dans la zone de virage.` };
  },
  () => {
    const [t, w] = choix([
      ["Une solution tampon a un pH qui varie peu par ajout modéré d'acide, de base ou par dilution.", true],
      ["Un acide fort réagit de façon quasi totale avec l'eau.", true],
      ["L'acide éthanoïque est un acide fort.", false],
      ["L'ammoniac est une base forte.", false],
      ["$K_e = [\\mathrm{H_3O^+}][\\mathrm{HO^-}] = 10^{-14}$ à 25 °C.", true],
      ["Plus le $\\mathrm{p}K_A$ est grand, plus l'acide est fort.", false],
    ]);
    return { texte: t, reponse: vraiFaux(w), competence: /tampon/.test(t) ? "tampon" : /K_e/.test(t) ? "ke" : /p}K_A/.test(t) ? "ka" : "fort", correction: w ? "Vrai." : "Faux : l'acide éthanoïque et l'ammoniac sont faibles ; un acide est d'autant plus fort que son pKA est petit." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const c = choix(PKA);
    const [a, b] = c[0].split("/");
    return {
      titre: "Diagramme de prédominance",
      enonce: `Couple $${m(c[0])}$, $\\mathrm{p}K_A = ${v(c[1])}$.`,
      questions: [
        { texte: "Valeur de $K_A$ :", reponse: res(10 ** -c[1], "", { rel: 0.05 }), competence: "ka", correction: `$K_A = 10^{-${v(c[1])}} = ${sci(10 ** -c[1], 2)}$.` },
        { texte: `À pH $= ${v(c[1] - 2)}$, l'espèce prédominante est :`, reponse: qcmMelange(`$${m(a)}$`, `$${m(b)}$`), competence: "predominance", correction: `pH $< \\mathrm{p}K_A$ : l'acide prédomine.` },
        { texte: "À quel pH a-t-on $[\\text{acide}] = [\\text{base}]$ ?", reponse: resAbs(c[1], "", 0.05, 1), competence: "predominance", correction: `pH $= \\mathrm{p}K_A = ${v(c[1])}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const c = choix([0.01, 0.02, 0.05, 0.001]);
    return {
      titre: "Acide fort ou faible ?",
      enonce: `Deux solutions de même concentration $c = ${sci(c, 1)}\\ \\mathrm{mol\\cdot L^{-1}}$ : acide chlorhydrique (pH $${v(-Math.log10(c), 2)}$) et acide éthanoïque (pH $${v(0.5 * (4.8 - Math.log10(c)), 2)}$).`,
      questions: [
        { texte: "$[\\mathrm{H_3O^+}]$ dans l'acide éthanoïque :", reponse: res(10 ** (-0.5 * (4.8 - Math.log10(c))), U.molL, { rel: 0.05 }), competence: "faible", correction: `$10^{-\\mathrm{pH}} = ${sci(10 ** (-0.5 * (4.8 - Math.log10(c))), 2)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "Taux d'avancement de la réaction de l'acide éthanoïque avec l'eau :", reponse: res(10 ** (-0.5 * (4.8 - Math.log10(c))) / c, "", { rel: 0.05 }), competence: "faible", correction: `$\\tau = [\\mathrm{H_3O^+}]/c = ${sci(10 ** (-0.5 * (4.8 - Math.log10(c))) / c, 2)}$.` },
        { texte: "Quel acide est fort ?", reponse: qcmMelange("l'acide chlorhydrique", "l'acide éthanoïque", "les deux"), competence: "fort", correction: "Pour HCl, pH $= -\\log c$ : la réaction avec l'eau est totale, c'est un acide fort." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const pH = entier(28, 34) / 10, c = 0.1;
    const h = 10 ** -pH, ka = (h * h) / (c - h);
    return {
      titre: "Estimer un KA à partir d'un pH",
      enonce: `Une solution d'acide AH à $c = 0{,}10\\ \\mathrm{mol\\cdot L^{-1}}$ a un pH de $${v(pH)}$.`,
      questions: [
        { texte: "$[\\mathrm{A^-}]_{\\text{éq}} = [\\mathrm{H_3O^+}]_{\\text{éq}}$ :", reponse: res(h, U.molL, { rel: 0.05 }), competence: "faible", correction: `$10^{-${v(pH)}} = ${sci(h, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "$[\\mathrm{AH}]_{\\text{éq}}$ :", reponse: res(c - h, U.molL), competence: "faible", correction: `$c - [\\mathrm{A^-}] = ${sci(c - h, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "$K_A$ :", reponse: res(ka, "", { rel: 0.08 }), competence: "ka", correction: `$K_A = \\dfrac{[\\mathrm{A^-}][\\mathrm{H_3O^+}]}{[\\mathrm{AH}]} = ${sci(ka, 2)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const ka = 10 ** -4.8, c = choix([0.1, 0.05, 0.01]);
    const x = (-ka + Math.sqrt(ka * ka + 4 * ka * c)) / 2;
    return {
      titre: "Composition finale d'une solution d'acide faible",
      enonce: `Acide éthanoïque à $c = ${sci(c, 1)}\\ \\mathrm{mol\\cdot L^{-1}}$, $K_A = 10^{-4{,}8}$. On note $x = [\\mathrm{H_3O^+}]_{\\text{éq}}$ : $\\dfrac{x^2}{c - x} = K_A$.`,
      questions: [
        { texte: "Solution positive $x$ de l'équation du second degré :", reponse: res(x, U.molL), competence: "faible", correction: `$x^2 + K_A x - K_A c = 0$ donne $x = ${sci(x, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "pH :", reponse: resAbs(-Math.log10(x), "", 0.05, 2), competence: "faible", correction: `pH $= ${v(-Math.log10(x), 2)}$.` },
        { texte: "Taux d'avancement final :", reponse: res(x / c, ""), competence: "faible", correction: `$\\tau = x/c = ${sci(x / c, 3)}$ : réaction très peu avancée.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const pka = 2.3, pkb = 9.6, pH = choix([1.0, 6.0, 11.0]);
    const forme = pH < pka ? "cationique (deux groupes protonés)" : pH < pkb ? "zwitterion (amphion)" : "anionique";
    return {
      titre: "Acide α-aminé : la glycine",
      enonce: "La glycine possède deux couples : $\\mathrm{p}K_{A1} = 2{,}3$ (groupe carboxyle) et $\\mathrm{p}K_{A2} = 9{,}6$ (groupe ammonium).",
      questions: [
        { texte: `Forme prédominante à pH $${v(pH)}$ :`, reponse: qcmMelange(forme, ...["cationique (deux groupes protonés)", "zwitterion (amphion)", "anionique"].filter((f) => f !== forme)), competence: "predominance", correction: `On place le pH sur le diagramme : ${forme}.` },
        { texte: "pH où les formes cationique et zwitterion sont en même quantité :", reponse: resAbs(pka, "", 0.05, 1), competence: "predominance", correction: "pH $= \\mathrm{p}K_{A1} = 2{,}3$." },
        { texte: "Rapport $[\\text{zwitterion}]/[\\text{cation}]$ à pH $= 4{,}3$ :", reponse: res(100, ""), competence: "predominance", correction: "$10^{\\mathrm{pH} - \\mathrm{p}K_{A1}} = 10^{2} = 100$." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
