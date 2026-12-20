// Banque d'exercices interactifs : physique-chimie Terminale, Synthèse organique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  familles: { libelle: "Familles fonctionnelles (esters, amines, amides, halogénoalcanes)", partie: "Cours", titre: "2. Nouvelles familles fonctionnelles" },
  nomenclature: { libelle: "Nommer une espèce, formule topologique", partie: "Cours", titre: "1. Formule topologique, squelettes et isomérie" },
  isomerie: { libelle: "Isomérie de constitution", partie: "Cours", titre: "1. Formule topologique, squelettes et isomérie" },
  polymeres: { libelle: "Polymères", partie: "Cours", titre: "3. Polymères" },
  optimisation: { libelle: "Optimiser vitesse et rendement", partie: "Cours", titre: "4. Optimiser une étape de synthèse" },
  reactions: { libelle: "Catégories de réactions, protection / déprotection", partie: "Fiches méthodes", titre: "Analyser une séquence de synthèse" },
  rendement: { libelle: "Calculer un rendement", partie: "Fiches méthodes", titre: "Calculer un rendement" },
};

const m = (f) => `\\mathrm{${f}}`;
const FAMILLES = [
  ["CH_3-COO-CH_2-CH_3", "ester"], ["H-COO-CH_3", "ester"], ["CH_3-CH_2-NH_2", "amine"], ["(CH_3)_3N", "amine"],
  ["CH_3-CO-NH_2", "amide"], ["CH_3-CO-NH-CH_3", "amide"], ["CH_3-CH_2-Cl", "halogénoalcane"], ["CH_3-CHBr-CH_3", "halogénoalcane"],
  ["CH_3-CH_2-OH", "alcool"], ["CH_3-CO-CH_3", "cétone"], ["CH_3-CHO", "aldéhyde"], ["CH_3-COOH", "acide carboxylique"],
];
const NOMS = [
  ["CH_3-COO-CH_2-CH_3", "éthanoate d'éthyle", ["éthanoate de méthyle", "propanoate d'éthyle", "acide éthanoïque"]],
  ["H-COO-CH_3", "méthanoate de méthyle", ["éthanoate de méthyle", "méthanol", "acide méthanoïque"]],
  ["CH_3-CH_2-NH_2", "éthanamine", ["méthanamine", "éthanamide", "éthanol"]],
  ["CH_3-CO-NH_2", "éthanamide", ["éthanamine", "méthanamide", "propanamide"]],
  ["CH_3-CH_2-CH_2-Cl", "1-chloropropane", ["2-chloropropane", "chloroéthane", "1-chlorobutane"]],
  ["CH_3-CHCl-CH_3", "2-chloropropane", ["1-chloropropane", "chloroéthane", "2-chlorobutane"]],
];
// [formule brute, nombre d'isomères de constitution (squelette + position), description]
const ISOMERES = [["C_4H_{10}", 2, "butane et méthylpropane"], ["C_5H_{12}", 3, "pentane, méthylbutane, diméthylpropane"], ["C_3H_8O", 3, "propan-1-ol, propan-2-ol, méthoxyéthane"], ["C_2H_6O", 2, "éthanol et méthoxyméthane"]];
const REACTIONS = [
  ["$\\mathrm{CH_2{=}CH_2 + H_2O \\rightarrow CH_3-CH_2OH}$", "addition"],
  ["$\\mathrm{CH_3-CH_2OH \\rightarrow CH_2{=}CH_2 + H_2O}$", "élimination"],
  ["$\\mathrm{CH_3-CH_2Br + HO^- \\rightarrow CH_3-CH_2OH + Br^-}$", "substitution"],
  ["$\\mathrm{CH_3-COOH + HO^- \\rightarrow CH_3-COO^- + H_2O}$", "acide-base"],
  ["$\\mathrm{CH_3-CH_2OH \\rightarrow CH_3-CHO}$ (par $\\mathrm{MnO_4^-}$)", "oxydo-réduction"],
  ["$\\mathrm{CH_2{=}CH-CH_3 + HBr \\rightarrow CH_3-CHBr-CH_3}$", "addition"],
];
const CARBONES = { "CH_3-COO-CH_2-CH_3": 4, "H-COO-CH_3": 2, "CH_3-CH_2-NH_2": 2, "(CH_3)_3N": 3, "CH_3-CO-NH_2": 2, "CH_3-CO-NH-CH_3": 3, "CH_3-CH_2-Cl": 2, "CH_3-CHBr-CH_3": 3 };
const CAT = ["addition", "élimination", "substitution", "acide-base", "oxydo-réduction"];

const automatismes = [
  () => {
    const [f, fam] = choix(FAMILLES);
    return { texte: `Famille fonctionnelle de $${m(f)}$ ?`, reponse: qcmMelange(fam, ...[...new Set(FAMILLES.map((x) => x[1]))].filter((x) => x !== fam).sort(() => Math.random() - 0.5).slice(0, 3)), competence: "familles", correction: `$${m(f)}$ : ${fam}.` };
  },
  () => {
    const [f, nom, autres] = choix(NOMS);
    return { texte: `Nom de $${m(f)}$ ?`, reponse: qcmMelange(nom, ...autres), competence: "nomenclature", correction: `$${m(f)}$ : ${nom}.` };
  },
  () => {
    const [f, n, d] = choix(ISOMERES);
    return { texte: `Combien d'isomères de constitution correspondent à la formule brute $${m(f)}$ ?`, reponse: resEntier(n), competence: "isomerie", correction: `${n} isomères : ${d}.` };
  },
  () => {
    const [r, c] = choix(REACTIONS);
    return { texte: `Catégorie de la réaction ${r} ?`, reponse: qcmMelange(c, ...CAT.filter((x) => x !== c).slice(0, 3)), competence: "reactions", correction: `C'est une ${c}.` };
  },
  () => {
    const nth = entier(10, 50) / 100, r = entier(40, 95) / 100;
    return { texte: `Quantité maximale de produit attendue : $${sci(nth, 2)}\\ \\mathrm{mol}$ ; quantité obtenue : $${sci(nth * r, 3)}\\ \\mathrm{mol}$. Rendement (en %) ?`, reponse: res(r * 100, "\\%", { abs: 0.6 }), competence: "rendement", correction: `$\\eta = \\dfrac{n_{exp}}{n_{max}} = ${Math.round(r * 100)}\\ \\%$.` };
  },
  () => {
    const [p, motif, n] = choix([["polyéthylène", "-CH_2-CH_2-", "éthène"], ["polychlorure de vinyle (PVC)", "-CH_2-CHCl-", "chloroéthène"], ["polypropylène", "-CH_2-CH(CH_3)-", "propène"], ["polystyrène", "-CH_2-CH(C_6H_5)-", "styrène"]]);
    return { texte: `Le motif du ${p} est $${m(motif)}$. Quel est le monomère ?`, reponse: qcmMelange(n, ...["éthène", "chloroéthène", "propène", "styrène"].filter((x) => x !== n)), competence: "polymeres", correction: `Monomère : ${n} (la double liaison C=C s'ouvre lors de la polyaddition).` };
  },
  () => {
    const [t, b, c] = choix([
      ["Pour augmenter le rendement d'une estérification, on peut :", ["mettre un réactif en excès ou éliminer l'eau formée", "diminuer la température", "ajouter un catalyseur", "diluer le mélange"], "optimisation"],
      ["Un catalyseur permet :", ["d'augmenter la vitesse de formation du produit", "d'augmenter le rendement final", "de changer le produit obtenu", "de consommer moins de réactifs"], "optimisation"],
      ["Le chauffage à reflux permet :", ["d'accélérer la réaction sans perte de matière", "d'éliminer le produit", "de refroidir le mélange", "d'augmenter la quantité de réactif"], "optimisation"],
      ["Une étape de protection sert à :", ["empêcher un groupe caractéristique de réagir", "accélérer la réaction", "purifier le produit", "augmenter la température"], "reactions"],
      ["Une synthèse écoresponsable cherche à :", ["limiter l'énergie, les déchets et les solvants toxiques", "utiliser plus de solvant", "multiplier les étapes", "travailler à haute température"], "reactions"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const mexp = entier(30, 90) / 10, M = 88.0, n0 = entier(80, 150) / 1000;
    return { texte: `On attend au plus $${sci(n0, 2)}\\ \\mathrm{mol}$ d'éthanoate d'éthyle ($M = 88{,}0\\ \\mathrm{g\\cdot mol^{-1}}$). On en obtient $${sci(mexp, 2)}\\ \\mathrm{g}$. Rendement (en %) ?`, reponse: res((mexp / M / n0) * 100, "\\%", { rel: 0.02 }), competence: "rendement", correction: `$n = ${sci(mexp, 2)}/88{,}0 = ${sci(mexp / M, 3)}\\ \\mathrm{mol}$ ; $\\eta = ${sci((mexp / M / n0) * 100, 3)}\\ \\%$.` };
  },
  () => {
    const [t, v] = choix([
      ["Deux isomères de constitution ont la même formule brute.", true],
      ["Deux isomères de constitution ont la même formule semi-développée.", false],
      ["Le coton (cellulose) est un polymère naturel.", true],
      ["Un amide contient un atome d'azote lié à un groupe carbonyle.", true],
      ["Un ester contient un groupe $\\mathrm{-NH_2}$.", false],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: /isom/.test(t) ? "isomerie" : /polym|coton/.test(t) ? "polymeres" : "familles", correction: v ? "Vrai." : "Faux : des isomères ont même formule brute mais des formules développées différentes ; un ester contient le groupe $\\mathrm{-COO-}$." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const [f, fam] = choix(FAMILLES.filter((x) => ["ester", "amide", "amine", "halogénoalcane"].includes(x[1])));
    return {
      titre: "Reconnaître une famille",
      enonce: `On considère l'espèce $${m(f)}$.`,
      questions: [
        { texte: "Famille :", reponse: qcmMelange(fam, ...["ester", "amide", "amine", "halogénoalcane"].filter((x) => x !== fam)), competence: "familles", correction: `${fam}.` },
        { texte: "Nombre d'atomes de carbone :", reponse: resEntier(CARBONES[f]), competence: "nomenclature", correction: "On compte les atomes de carbone de la formule semi-développée." },
        { texte: "Cette espèce contient une double liaison C=O :", reponse: qcmMelange(fam === "ester" || fam === "amide" ? "Vrai" : "Faux", fam === "ester" || fam === "amide" ? "Faux" : "Vrai"), competence: "familles", correction: fam === "ester" || fam === "amide" ? "Oui : groupe carbonyle dans $\\mathrm{-COO-}$ ou $\\mathrm{-CO-N}$." : "Non : pas de groupe carbonyle." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const [f, n, d] = choix(ISOMERES);
    return {
      titre: "Isomères de constitution",
      enonce: `On cherche les isomères de formule brute $${m(f)}$.`,
      questions: [
        { texte: "Nombre d'isomères de constitution :", reponse: resEntier(n), competence: "isomerie", correction: `${d}.` },
        { texte: "Ces isomères ont :", reponse: qcmMelange("la même formule brute et des enchaînements d'atomes différents", "la même formule semi-développée", "des masses molaires différentes"), competence: "isomerie", correction: "Même formule brute, enchaînements différents (donc même masse molaire)." },
        { texte: "Leurs températures d'ébullition sont :", reponse: qcmMelange("en général différentes", "toujours identiques"), competence: "isomerie", correction: "Ce sont des espèces différentes : propriétés physiques différentes." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const na = entier(10, 30) / 100, nb = na + entier(0, 20) / 100, r = entier(55, 85) / 100;
    const nmax = Math.min(na, nb);
    return {
      titre: "Estérification et rendement",
      enonce: `On fait réagir $${sci(na, 2)}\\ \\mathrm{mol}$ d'acide éthanoïque et $${sci(nb, 2)}\\ \\mathrm{mol}$ d'éthanol (une mole pour une mole). On obtient $${sci(nmax * r, 3)}\\ \\mathrm{mol}$ d'éthanoate d'éthyle.`,
      questions: [
        { texte: "Quantité maximale d'ester :", reponse: res(nmax, U.mol), competence: "rendement", correction: `$n_{max} = \\min(${sci(na, 2)}\\,;${sci(nb, 2)}) = ${sci(nmax, 2)}\\ \\mathrm{mol}$.` },
        { texte: "Rendement (en %) :", reponse: res(r * 100, "\\%", { abs: 0.6 }), competence: "rendement", correction: `$\\eta = ${Math.round(r * 100)}\\ \\%$.` },
        { texte: "Pour améliorer le rendement on peut :", reponse: qcmMelange("éliminer l'eau au fur et à mesure (Dean-Stark)", "ajouter un catalyseur", "refroidir le mélange", "ajouter de l'eau"), competence: "optimisation", correction: "Éliminer un produit déplace l'équilibre ; le catalyseur ne change que la vitesse." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const Mm = choix([[28.0, "éthène", "polyéthylène"], [42.0, "propène", "polypropylène"], [62.5, "chloroéthène", "PVC"]]), Mp = entier(50, 300) * 1000;
    return {
      titre: "Degré de polymérisation",
      enonce: `Un échantillon de ${Mm[2]} a une masse molaire moyenne $M = ${sci(Mp, 3)}\\ \\mathrm{g\\cdot mol^{-1}}$. Le monomère (${Mm[1]}) a une masse molaire de $${sci(Mm[0], 3)}\\ \\mathrm{g\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Degré de polymérisation moyen $n = M_{\\text{polymère}}/M_{\\text{motif}}$ :", reponse: res(Mp / Mm[0], ""), competence: "polymeres", correction: `$n = ${sci(Mp, 3)}/${sci(Mm[0], 3)} = ${sci(Mp / Mm[0], 3)}$.` },
        { texte: "Type de réaction de formation :", reponse: qcmMelange("polyaddition (addition répétée)", "substitution", "élimination", "acide-base"), competence: "reactions", correction: "La double liaison C=C du monomère s'ouvre : addition répétée." },
        { texte: "Ce polymère est :", reponse: qcmMelange("synthétique", "naturel"), competence: "polymeres", correction: "Il est fabriqué industriellement : synthétique." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const r1 = entier(70, 95) / 100, r2 = entier(60, 90) / 100, r3 = entier(50, 90) / 100;
    return {
      titre: "Synthèse multi-étapes",
      enonce: `Une synthèse comporte trois étapes : protection d'un groupe hydroxyle (rendement $${Math.round(r1 * 100)}\\ \\%$), modification d'un autre groupe ($${Math.round(r2 * 100)}\\ \\%$), déprotection ($${Math.round(r3 * 100)}\\ \\%$).`,
      questions: [
        { texte: "Rendement global (en %) :", reponse: res(r1 * r2 * r3 * 100, "\\%", { abs: 0.6 }), competence: "rendement", correction: `$\\eta = ${r1} \\times ${r2} \\times ${r3} = ${sci(r1 * r2 * r3 * 100, 3)}\\ \\%$.` },
        { texte: "Rôle de la première étape :", reponse: qcmMelange("empêcher le groupe hydroxyle de réagir à l'étape 2", "augmenter la vitesse", "purifier le produit", "former le produit final"), competence: "reactions", correction: "Protection : on bloque un groupe qui réagirait sinon." },
        { texte: "D'un point de vue écoresponsable, ces étapes supplémentaires :", reponse: qcmMelange("augmentent les déchets et la consommation", "n'ont aucun impact", "améliorent toujours le rendement"), competence: "reactions", correction: "Chaque étape consomme réactifs, solvants et énergie et baisse le rendement global." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
