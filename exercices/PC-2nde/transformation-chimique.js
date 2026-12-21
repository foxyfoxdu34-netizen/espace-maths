// Banque d'exercices interactifs : physique-chimie Seconde, Transformation chimique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  modeliser: { libelle: "Réactifs, produits, espèce spectatrice", partie: "Cours", titre: "1. Système chimique et transformation" },
  ajuster: { libelle: "Ajuster une équation de réaction", partie: "Fiches méthodes", titre: "Ajuster une équation de réaction" },
  limitant: { libelle: "Stœchiométrie et réactif limitant", partie: "Fiches méthodes", titre: "Identifier le réactif limitant" },
  exemples: { libelle: "Combustions, corrosion, action d'un acide", partie: "Cours", titre: "3. Les réactions à connaître" },
  thermique: { libelle: "Transformation endothermique ou exothermique", partie: "Fiches méthodes", titre: "Exploiter le caractère exo- ou endothermique" },
};

// Équations : réactifs et produits [coefficient, formule]
const EQ = [
  { nom: "combustion du carbone", r: [[1, "C"], [1, "O_2"]], p: [[1, "CO_2"]] },
  { nom: "combustion du méthane", r: [[1, "CH_4"], [2, "O_2"]], p: [[1, "CO_2"], [2, "H_2O"]] },
  { nom: "combustion du propane", r: [[1, "C_3H_8"], [5, "O_2"]], p: [[3, "CO_2"], [4, "H_2O"]] },
  { nom: "combustion de l'éthanol", r: [[1, "C_2H_6O"], [3, "O_2"]], p: [[2, "CO_2"], [3, "H_2O"]] },
  { nom: "action d'un acide sur le fer", r: [[1, "Fe"], [2, "H^+"]], p: [[1, "Fe^{2+}"], [1, "H_2"]] },
  { nom: "action d'un acide sur le zinc", r: [[1, "Zn"], [2, "H^+"]], p: [[1, "Zn^{2+}"], [1, "H_2"]] },
  { nom: "action d'un acide sur l'aluminium", r: [[2, "Al"], [6, "H^+"]], p: [[2, "Al^{3+}"], [3, "H_2"]] },
  { nom: "action d'un acide sur le calcaire", r: [[1, "CaCO_3"], [2, "H^+"]], p: [[1, "Ca^{2+}"], [1, "CO_2"], [1, "H_2O"]] },
  { nom: "réaction entre l'acide chlorhydrique et la soude", r: [[1, "H^+"], [1, "HO^-"]], p: [[1, "H_2O"]] },
  { nom: "synthèse de l'eau", r: [[2, "H_2"], [1, "O_2"]], p: [[2, "H_2O"]] },
  { nom: "formation de la rouille", r: [[4, "Fe"], [3, "O_2"]], p: [[2, "Fe_2O_3"]] },
];
const membre = (l) => l.map(([k, f]) => `${k > 1 ? k + "\\," : ""}\\mathrm{${f}}`).join(" + ");
const ecrire = (e) => `$${membre(e.r)} \\rightarrow ${membre(e.p)}$`;
const trou = (e, i) => {
  const all = [...e.r, ...e.p];
  const m = (l, off) => l.map(([k, f], j) => (j + off === i ? `\\ldots\\,\\mathrm{${f}}` : `${k > 1 ? k + "\\," : ""}\\mathrm{${f}}`)).join(" + ");
  return { tex: `$${m(e.r, 0)} \\rightarrow ${m(e.p, e.r.length)}$`, k: all[i][0], f: all[i][1] };
};

const automatismes = [
  () => {
    const e = choix(EQ), i = entier(0, e.r.length + e.p.length - 1), t = trou(e, i);
    return { texte: `Compléter le coefficient manquant : ${t.tex}`, reponse: resEntier(t.k), competence: "ajuster", correction: `Conservation des éléments ${e.r.some(([, f]) => f.includes("+")) ? "et des charges " : ""}: ${ecrire(e)}.` };
  },
  () => {
    const e = choix(EQ);
    return { texte: `L'équation de la ${e.nom} est :`, reponse: qcmMelange(ecrire(e), ...[...new Set([`$${membre(e.p)} \\rightarrow ${membre(e.r)}$`, `$${membre(e.r.map(([, f]) => [1, f]))} \\rightarrow ${membre(e.p.map(([, f]) => [1, f]))}$`, `$${membre(e.r.map(([k, f]) => [k + 1, f]))} \\rightarrow ${membre(e.p)}$`])].filter((x) => x !== ecrire(e)).slice(0, 2)), competence: "exemples", correction: `${ecrire(e)}.` };
  },
  () => {
    const e = choix(EQ.filter((x) => x.r.length === 2)), [a, b] = e.r;
    const nA = entier(1, 20) / 10, nB = entier(1, 20) / 10;
    const lim = nA / a[0] < nB / b[0] ? a : nA / a[0] > nB / b[0] ? b : null;
    if (!lim) return automatismes[2]();
    return { texte: `Réaction : ${ecrire(e)}. On mélange $${sci(nA, 2)}\\ \\mathrm{mol}$ de $\\mathrm{${a[1]}}$ et $${sci(nB, 2)}\\ \\mathrm{mol}$ de $\\mathrm{${b[1]}}$. Réactif limitant :`, reponse: qcmMelange(`$\\mathrm{${lim[1]}}$`, `$\\mathrm{${(lim === a ? b : a)[1]}}$`), competence: "limitant", correction: `On compare $\\dfrac{n}{\\text{coefficient}}$ : $\\dfrac{${sci(nA, 2)}}{${a[0]}} = ${sci(nA / a[0], 3)}$ et $\\dfrac{${sci(nB, 2)}}{${b[0]}} = ${sci(nB / b[0], 3)}$. Le plus petit rapport désigne le réactif limitant : $\\mathrm{${lim[1]}}$.` };
  },
  () => {
    const e = choix(EQ.filter((x) => x.r[0][0] === 1)), [a, b] = e.r, n = entier(1, 30) / 10;
    return { texte: `Réaction : ${ecrire(e)}. Quantité de $\\mathrm{${b[1]}}$ nécessaire pour consommer exactement $${sci(n, 2)}\\ \\mathrm{mol}$ de $\\mathrm{${a[1]}}$ ?`, reponse: res(n * b[0], U.mol), competence: "limitant", correction: `Proportions stœchiométriques : $${b[0]}$ mol de $\\mathrm{${b[1]}}$ pour 1 mol de $\\mathrm{${a[1]}}$, donc $${b[0]} \\times ${sci(n, 2)} = ${sci(n * b[0], 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const e = choix(EQ.filter((x) => x.r[0][0] === 1)), [a] = e.r, p = choix(e.p), n = entier(1, 30) / 10;
    return { texte: `Réaction : ${ecrire(e)}. $\\mathrm{${a[1]}}$ est limitant : on en consomme $${sci(n, 2)}\\ \\mathrm{mol}$. Quantité de $\\mathrm{${p[1]}}$ formée ?`, reponse: res(n * p[0], U.mol), competence: "limitant", correction: `$n(\\mathrm{${p[1]}}) = ${p[0]} \\times ${sci(n, 2)} = ${sci(n * p[0], 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Une espèce spectatrice :", ["est présente mais ne réagit pas", "est un produit", "est le réactif limitant"], "modeliser"],
      ["Dans l'action de l'acide chlorhydrique sur le fer, les ions chlorure $\\mathrm{Cl^-}$ sont :", ["spectateurs", "réactifs", "produits"], "modeliser"],
      ["Le réactif limitant est celui qui :", ["est entièrement consommé en premier", "est en plus grande quantité", "n'apparaît pas dans l'équation"], "limitant"],
      ["Les réactifs sont dans les proportions stœchiométriques si :", ["ils sont tous entièrement consommés", "ils ont la même masse", "ils ont la même quantité de matière"], "limitant"],
      ["La combustion complète d'un hydrocarbure produit :", ["du dioxyde de carbone et de l'eau", "du dioxygène et de l'eau", "du carbone et du dihydrogène"], "exemples"],
      ["Un acide sur un métal comme le fer produit un gaz :", ["le dihydrogène", "le dioxygène", "le dioxyde de carbone"], "exemples"],
      ["Un acide sur le calcaire produit un gaz qui trouble l'eau de chaux :", ["le dioxyde de carbone", "le dihydrogène", "le diazote"], "exemples"],
      ["Une transformation chimique qui fait monter la température du milieu est :", ["exothermique", "endothermique", "athermique"], "thermique"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Au cours d'une transformation chimique, les éléments chimiques se conservent.", true, "ajuster", "Vrai : on retrouve les mêmes atomes, réarrangés."],
      ["On ajuste une équation en modifiant les indices des formules.", false, "ajuster", "Faux : on ne change que les coefficients stœchiométriques, jamais les formules."],
      ["Dans l'état final, le réactif limitant est toujours présent.", false, "limitant", "Faux : il a totalement disparu."],
      ["Les charges électriques doivent être conservées dans une équation.", true, "ajuster", "Vrai : même charge totale de chaque côté."],
      ["Une espèce spectatrice figure dans l'équation de réaction.", false, "modeliser", "Faux : elle n'apparaît pas puisqu'elle ne réagit pas."],
      ["L'énergie libérée par une combustion est proportionnelle à la quantité de combustible brûlé.", true, "thermique", "Vrai : doubler la masse de réactif limitant double l'énergie."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
  () => {
    const m = entier(1, 20), E = choix([[50.1, "méthane"], [46.4, "propane"], [29.7, "éthanol"]]);
    return { texte: `La combustion de $1\\ \\mathrm{g}$ de ${E[1]} libère $${sci(E[0], 3)}\\ \\mathrm{kJ}$. Énergie libérée par la combustion de $${m}\\ \\mathrm{g}$ ?`, reponse: res(m * E[0], U.kJ), competence: "thermique", correction: `Proportionnalité : $${m} \\times ${sci(E[0], 3)} = ${sci(m * E[0], 3)}\\ \\mathrm{kJ}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const e = EQ[1], n = entier(2, 20) / 10;
    return {
      titre: "Combustion du méthane",
      enonce: `Le méthane $\\mathrm{CH_4}$ brûle dans le dioxygène en donnant du dioxyde de carbone et de l'eau. On brûle $${sci(n, 2)}\\ \\mathrm{mol}$ de méthane avec du dioxygène en excès.`,
      questions: [
        { texte: "Coefficient devant $\\mathrm{O_2}$ dans l'équation ajustée :", reponse: resEntier(2), competence: "ajuster", correction: `${ecrire(e)} : 4 atomes H donnent 2 $\\mathrm{H_2O}$, il faut alors 4 atomes O, soit 2 $\\mathrm{O_2}$.` },
        { texte: "Réactif limitant :", reponse: qcmMelange("le méthane", "le dioxygène"), competence: "limitant", correction: "Le dioxygène est en excès : le méthane est limitant." },
        { texte: "Quantité de dioxyde de carbone formée :", reponse: res(n, U.mol), competence: "limitant", correction: `$n(\\mathrm{CO_2}) = n(\\mathrm{CH_4}) = ${sci(n, 2)}\\ \\mathrm{mol}$.` },
        { texte: "Quantité d'eau formée :", reponse: res(2 * n, U.mol), competence: "limitant", correction: `$n(\\mathrm{H_2O}) = 2 \\times ${sci(n, 2)} = ${sci(2 * n, 3)}\\ \\mathrm{mol}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const e = choix([EQ[4], EQ[5]]), [a, b] = e.r, nM = entier(5, 40) / 100, nH = entier(5, 60) / 100;
    if (Math.abs(nM - nH / 2) < 1e-9) return this.creer();
    const limM = nM < nH / 2, nH2 = limM ? nM : nH / 2;
    return {
      titre: "Un métal dans l'acide",
      enonce: `On plonge $${sci(nM, 2)}\\ \\mathrm{mol}$ de $\\mathrm{${a[1]}}$ dans une solution d'acide chlorhydrique contenant $${sci(nH, 2)}\\ \\mathrm{mol}$ d'ions $\\mathrm{H^+}$ (et autant d'ions $\\mathrm{Cl^-}$). Équation : ${ecrire(e)}.`,
      questions: [
        { texte: "Les ions $\\mathrm{Cl^-}$ sont :", reponse: qcmMelange("spectateurs", "réactifs", "produits"), competence: "modeliser", correction: "Ils n'apparaissent pas dans l'équation : spectateurs." },
        { texte: "Réactif limitant :", reponse: limM ? qcmMelange(`$\\mathrm{${a[1]}}$`, "$\\mathrm{H^+}$") : qcmMelange("$\\mathrm{H^+}$", `$\\mathrm{${a[1]}}$`), competence: "limitant", correction: `$\\dfrac{${sci(nM, 2)}}{1}$ et $\\dfrac{${sci(nH, 2)}}{2} = ${sci(nH / 2, 3)}$ : le plus petit rapport correspond à ${limM ? `$\\mathrm{${a[1]}}$` : "$\\mathrm{H^+}$"}.` },
        { texte: "Quantité de dihydrogène formée :", reponse: res(nH2, U.mol), competence: "limitant", correction: `$n(\\mathrm{H_2}) = ${sci(nH2, 3)}\\ \\mathrm{mol}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const e = choix(EQ.filter((x) => x.r.length === 2 && x.r.some(([k]) => k > 1)));
    const all = [...e.r, ...e.p];
    return {
      titre: "Ajuster une équation",
      enonce: `On veut ajuster l'équation de la ${e.nom} : $${e.r.map(([, f]) => `\\mathrm{${f}}`).join(" + ")} \\rightarrow ${e.p.map(([, f]) => `\\mathrm{${f}}`).join(" + ")}$ (coefficients entiers les plus petits possibles).`,
      questions: all.map(([k, f], i) => ({ texte: `Coefficient de $\\mathrm{${f}}$${i < e.r.length ? " (réactif)" : " (produit)"} :`, reponse: resEntier(k), competence: "ajuster", correction: `Équation ajustée : ${ecrire(e)}.` })),
    };
  } },
  { niveau: 4, creer() {
    const m = entier(1, 5), T0 = entier(18, 22), dT = 3 * m;
    return {
      titre: "Effet de la masse sur l'énergie libérée",
      enonce: `On verse de la poudre de magnésium (réactif limitant) dans de l'acide chlorhydrique. Avec $0{,}10\\ \\mathrm{g}$ de magnésium, la température passe de $${T0}\\ ^{\\circ}\\mathrm{C}$ à $${T0 + 3}\\ ^{\\circ}\\mathrm{C}$. On recommence avec $${sci(m / 10, 2)}\\ \\mathrm{g}$ de magnésium, dans le même volume d'acide.`,
      questions: [
        { texte: "La transformation est :", reponse: qcmMelange("exothermique", "endothermique"), competence: "thermique", correction: "La température du milieu augmente : la transformation libère de l'énergie." },
        { texte: "Élévation de température attendue (en °C) avec la nouvelle masse :", reponse: res(dT, "^{\\circ}\\mathrm{C}"), competence: "thermique", correction: `L'énergie libérée est proportionnelle à la masse de réactif limitant : $${m} \\times 3 = ${dT}\\ ^{\\circ}\\mathrm{C}$.` },
        { texte: "Gaz formé :", reponse: qcmMelange("le dihydrogène", "le dioxygène", "le dioxyde de carbone"), competence: "exemples", correction: "Acide + métal : dégagement de dihydrogène (détonation à la flamme)." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const e = EQ[7], nC = entier(5, 30) / 100, nH = entier(5, 60) / 100;
    if (Math.abs(nC - nH / 2) < 1e-9) return this.creer();
    const limC = nC < nH / 2, x = limC ? nC : nH / 2;
    return {
      titre: "Détartrer une bouilloire",
      enonce: `Du calcaire $\\mathrm{CaCO_3}$ ($${sci(nC, 2)}\\ \\mathrm{mol}$) réagit avec un détartrant acide contenant $${sci(nH, 2)}\\ \\mathrm{mol}$ d'ions $\\mathrm{H^+}$. On observe une effervescence.`,
      questions: [
        { texte: "Équation de la réaction :", reponse: qcmMelange(ecrire(e), `$\\mathrm{CaCO_3} + \\mathrm{H^+} \\rightarrow \\mathrm{Ca^{2+}} + \\mathrm{CO_2} + \\mathrm{H_2O}$`, `$\\mathrm{CaCO_3} + 2\\,\\mathrm{H^+} \\rightarrow \\mathrm{Ca^{2+}} + \\mathrm{H_2}$`), competence: "exemples", correction: `${ecrire(e)} (conservation de H et des charges).` },
        { texte: "Réactif limitant :", reponse: limC ? qcmMelange("le calcaire", "les ions $\\mathrm{H^+}$") : qcmMelange("les ions $\\mathrm{H^+}$", "le calcaire"), competence: "limitant", correction: `$${sci(nC, 2)}$ contre $\\dfrac{${sci(nH, 2)}}{2} = ${sci(nH / 2, 3)}$.` },
        { texte: "Quantité de dioxyde de carbone dégagée :", reponse: res(x, U.mol), competence: "limitant", correction: `$n(\\mathrm{CO_2}) = ${sci(x, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Le détartrage est complet si :", reponse: qcmMelange("le calcaire est le réactif limitant", "les ions H⁺ sont limitants", "les deux sont en excès"), competence: "limitant", correction: limC ? "Ici le calcaire est limitant : il disparaît entièrement." : "Ici ce sont les ions H⁺ : il restera du calcaire, il faut ajouter du détartrant." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
