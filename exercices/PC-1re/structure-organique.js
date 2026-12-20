// Banque d'exercices interactifs : physique-chimie Première, Structure des entités organiques.
import { entier, choix, qcmMelange, vraiFaux, melanger } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";
const de = (x) => (/^le /.test(x) ? x.replace(/^le /, "du ") : /^les /.test(x) ? x.replace(/^les /, "des ") : /^(la |l')/.test(x) ? "de " + x : /^[aeiouyéèêh]/i.test(x) ? "d'" + x : "de " + x);
const du = (x) => (/^(le |la |les |l')/.test(x) ? de(x) : /^[aeiouyéèêh]/i.test(x) ? "de l'" + x : "du " + x);

const competences = {
  formules: { libelle: "Formules brutes, développées, semi-développées et squelettes", partie: "Cours", titre: "1. Formules et squelettes carbonés" },
  familles: { libelle: "Groupes caractéristiques et familles fonctionnelles", partie: "Cours", titre: "2. Groupes caractéristiques et familles fonctionnelles" },
  nomenclature: { libelle: "Lien entre nom et formule semi-développée", partie: "Cours", titre: "3. Nomenclature" },
  ir: { libelle: "Spectroscopie infrarouge", partie: "Cours", titre: "4. Spectroscopie infrarouge" },
  nommer: { libelle: "Nommer une molécule à un groupe caractéristique", partie: "Fiches méthodes", titre: "Nommer une molécule" },
  spectre: { libelle: "Exploiter un spectre infrarouge", partie: "Fiches méthodes", titre: "Exploiter un spectre infrarouge" },
};

const m = (f) => `\\mathrm{${f}}`;
// [nom, formule semi-développée, nC, nH, nO, famille, longueur de la chaîne principale, position du groupe (0 : sans objet)]
const MOL = [
  ["méthanol", "CH_3{-}OH", 1, 4, 1, "alcool", 1, 0],
  ["éthanol", "CH_3{-}CH_2{-}OH", 2, 6, 1, "alcool", 2, 0],
  ["propan-1-ol", "CH_3{-}CH_2{-}CH_2{-}OH", 3, 8, 1, "alcool", 3, 1],
  ["propan-2-ol", "CH_3{-}CH(OH){-}CH_3", 3, 8, 1, "alcool", 3, 2],
  ["butan-1-ol", "CH_3{-}CH_2{-}CH_2{-}CH_2{-}OH", 4, 10, 1, "alcool", 4, 1],
  ["butan-2-ol", "CH_3{-}CH(OH){-}CH_2{-}CH_3", 4, 10, 1, "alcool", 4, 2],
  ["2-méthylpropan-2-ol", "CH_3{-}C(CH_3)(OH){-}CH_3", 4, 10, 1, "alcool", 3, 2],
  ["pentan-1-ol", "CH_3{-}CH_2{-}CH_2{-}CH_2{-}CH_2{-}OH", 5, 12, 1, "alcool", 5, 1],
  ["méthanal", "H{-}CHO", 1, 2, 1, "aldéhyde", 1, 0],
  ["éthanal", "CH_3{-}CHO", 2, 4, 1, "aldéhyde", 2, 0],
  ["propanal", "CH_3{-}CH_2{-}CHO", 3, 6, 1, "aldéhyde", 3, 0],
  ["butanal", "CH_3{-}CH_2{-}CH_2{-}CHO", 4, 8, 1, "aldéhyde", 4, 0],
  ["2-méthylpropanal", "CH_3{-}CH(CH_3){-}CHO", 4, 8, 1, "aldéhyde", 3, 0],
  ["propanone", "CH_3{-}CO{-}CH_3", 3, 6, 1, "cétone", 3, 0],
  ["butanone", "CH_3{-}CO{-}CH_2{-}CH_3", 4, 8, 1, "cétone", 4, 0],
  ["pentan-2-one", "CH_3{-}CO{-}CH_2{-}CH_2{-}CH_3", 5, 10, 1, "cétone", 5, 2],
  ["pentan-3-one", "CH_3{-}CH_2{-}CO{-}CH_2{-}CH_3", 5, 10, 1, "cétone", 5, 3],
  ["acide méthanoïque", "H{-}COOH", 1, 2, 2, "acide carboxylique", 1, 0],
  ["acide éthanoïque", "CH_3{-}COOH", 2, 4, 2, "acide carboxylique", 2, 0],
  ["acide propanoïque", "CH_3{-}CH_2{-}COOH", 3, 6, 2, "acide carboxylique", 3, 0],
  ["acide butanoïque", "CH_3{-}CH_2{-}CH_2{-}COOH", 4, 8, 2, "acide carboxylique", 4, 0],
  ["acide 2-méthylpropanoïque", "CH_3{-}CH(CH_3){-}COOH", 4, 8, 2, "acide carboxylique", 3, 0],
];
const FAM = ["alcool", "aldéhyde", "cétone", "acide carboxylique"];
const GROUPE = { alcool: "hydroxyle $\\mathrm{-OH}$", aldéhyde: "carbonyle $\\mathrm{-CHO}$ en bout de chaîne", cétone: "carbonyle $\\mathrm{C{=}O}$ dans la chaîne", "acide carboxylique": "carboxyle $\\mathrm{-COOH}$" };
const IR = {
  alcool: "une bande large et forte vers $3\\,200$–$3\\,400\\ \\mathrm{cm^{-1}}$ (O–H lié) et pas de bande vers $1\\,700\\ \\mathrm{cm^{-1}}$",
  aldéhyde: "une bande fine et forte vers $1\\,720\\ \\mathrm{cm^{-1}}$ (C=O) et une bande vers $2\\,750\\ \\mathrm{cm^{-1}}$ (C–H de CHO), pas de bande O–H",
  cétone: "une bande fine et forte vers $1\\,715\\ \\mathrm{cm^{-1}}$ (C=O), sans bande O–H ni bande C–H de CHO",
  "acide carboxylique": "une bande très large entre $2\\,500$ et $3\\,200\\ \\mathrm{cm^{-1}}$ (O–H acide) et une bande forte vers $1\\,710\\ \\mathrm{cm^{-1}}$ (C=O)",
};
const brute = (c, h, o) => `C${c > 1 ? `_{${c}}` : ""}H_{${h}}O${o > 1 ? `_{${o}}` : ""}`;
const masse = (c, h, o) => 12.0 * c + 1.0 * h + 16.0 * o;
const DONNEES = "$M(\\mathrm{C}) = 12{,}0$ ; $M(\\mathrm{H}) = 1{,}0$ ; $M(\\mathrm{O}) = 16{,}0\\ \\mathrm{g\\cdot mol^{-1}}$";
// Trois noms pièges : mêmes nombres de carbones d'abord, puis même famille.
function pieges(mol) {
  const proches = melanger(MOL.filter((x) => x !== mol && x[2] === mol[2]).map((x) => x[0]));
  const famille = melanger(MOL.filter((x) => x !== mol && x[5] === mol[5]).map((x) => x[0]));
  return [...new Set([...proches, ...famille])].slice(0, 3);
}
const ALCANES = [["méthane", 1], ["éthane", 2], ["propane", 3], ["butane", 4], ["pentane", 5], ["hexane", 6], ["heptane", 7], ["octane", 8]];

const automatismes = [
  () => {
    const x = choix(MOL);
    return { texte: `À quelle famille appartient $${m(x[1])}$ ?`, reponse: qcmMelange(x[5], ...FAM), competence: "familles", correction: `Groupe ${GROUPE[x[5]]} : ${x[5]} (${x[0]}).` };
  },
  () => {
    const x = choix(MOL);
    return { texte: `Combien d'atomes d'hydrogène dans la formule brute de $${m(x[1])}$ ?`, reponse: resEntier(x[3]), competence: "formules", correction: `Formule brute $${m(brute(x[2], x[3], x[4]))}$ : ${x[3]} atomes H.` };
  },
  () => {
    const x = choix(MOL);
    const M = masse(x[2], x[3], x[4]);
    return { texte: `Masse molaire ${de(x[0])} $${m(brute(x[2], x[3], x[4]))}$ ? (${DONNEES})`, reponse: res(M, U.gmol), competence: "formules", correction: `$M = ${x[2]} \\times 12{,}0 + ${x[3]} \\times 1{,}0 + ${x[4]} \\times 16{,}0 = ${sci(M, 3)}\\ \\mathrm{g\\cdot mol^{-1}}$.` };
  },
  () => {
    const x = choix(MOL);
    return { texte: `Nom de $${m(x[1])}$ ?`, reponse: qcmMelange(x[0], ...pieges(x)), competence: "nommer", correction: `$${m(x[1])}$ : ${x[0]}.` };
  },
  () => {
    const x = choix(MOL.filter((y) => y[6] >= 3));
    return { texte: `Nombre d'atomes de carbone de la chaîne principale de $${m(x[1])}$ ?`, reponse: resEntier(x[6]), competence: "nomenclature", correction: `La chaîne la plus longue contenant le groupe caractéristique compte ${x[6]} carbones : ${x[0]}.` };
  },
  () => {
    const [nom, n] = choix(ALCANES);
    return { texte: `Combien d'atomes d'hydrogène dans une molécule ${de(nom)} (alcane à ${n} carbone${n > 1 ? "s" : ""}) ?`, reponse: resEntier(2 * n + 2), competence: "formules", correction: `Alcane : $\\mathrm{C_nH_{2n+2}}$, soit $2 \\times ${n} + 2 = ${2 * n + 2}$.` };
  },
  () => {
    const f = choix(FAM);
    const noms = { alcool: "hydroxyle", aldéhyde: "carbonyle", cétone: "carbonyle", "acide carboxylique": "carboxyle" };
    return { texte: `Nom du groupe caractéristique d'un(e) ${f} ?`, reponse: qcmMelange(noms[f], ...["hydroxyle", "carbonyle", "carboxyle", "amine"]), competence: "familles", correction: `${f} : groupe ${GROUPE[f]}.` };
  },
  () => {
    const f = choix(FAM);
    return { texte: `Le spectre IR d'une espèce (C, H, O, un seul groupe caractéristique) présente ${IR[f]}. Famille ?`, reponse: qcmMelange(f, ...FAM), competence: "spectre", correction: `Ces bandes signent la famille ${f}.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Une bande forte vers $1\\,700\\ \\mathrm{cm^{-1}}$ est caractéristique de la liaison :", ["C=O", "O–H", "C–H", "C–C"], "ir"],
      ["Une bande large vers $3\\,300\\ \\mathrm{cm^{-1}}$ est caractéristique de la liaison :", ["O–H (alcool, liaisons hydrogène)", "C=O", "C–C", "C–O"], "ir"],
      ["En spectroscopie IR, on porte en abscisse :", ["le nombre d'onde $\\sigma = 1/\\lambda$ en $\\mathrm{cm^{-1}}$", "la longueur d'onde en nm", "la transmittance", "l'absorbance"], "ir"],
      ["La formule semi-développée :", ["montre toutes les liaisons sauf celles avec les atomes H", "ne donne que le nombre de chaque atome", "montre toutes les liaisons", "ne montre que le squelette carboné"], "formules"],
      ["Dans une formule topologique, chaque extrémité ou sommet de la ligne brisée représente :", ["un atome de carbone (avec ses H)", "un atome d'hydrogène", "un atome d'oxygène", "une double liaison"], "formules"],
      ["Le suffixe « -one » désigne :", ["une cétone", "un aldéhyde", "un alcool", "un acide carboxylique"], "nomenclature"],
      ["Le suffixe « -al » désigne :", ["un aldéhyde", "une cétone", "un alcool", "un alcane"], "nomenclature"],
      ["Un squelette carboné saturé ne contient :", ["que des liaisons simples C–C", "que des liaisons doubles", "aucun atome d'hydrogène", "aucune ramification"], "formules"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, cor] = choix([
      ["Le propanal et la propanone ont la même formule brute $\\mathrm{C_3H_6O}$.", true, "formules", "Vrai : seuls les enchaînements diffèrent (isomères)."],
      ["Dans un aldéhyde, le groupe carbonyle est situé en bout de chaîne.", true, "familles", "Vrai : $\\mathrm{-CHO}$ est en bout de chaîne."],
      ["Le groupe carboxyle contient deux atomes d'oxygène.", true, "familles", "Vrai : $\\mathrm{-COOH}$."],
      ["La butanone et le butanal appartiennent à la même famille.", false, "familles", "Faux : cétone et aldéhyde."],
      ["Le spectre IR d'un alcool présente une bande forte vers $1\\,700\\ \\mathrm{cm^{-1}}$.", false, "ir", "Faux : pas de C=O dans un alcool ; on observe la bande O–H vers $3\\,300\\ \\mathrm{cm^{-1}}$."],
      ["Le spectre IR d'un acide carboxylique présente à la fois une bande O–H et une bande C=O.", true, "ir", "Vrai : bande O–H très large ($2\\,500$–$3\\,200\\ \\mathrm{cm^{-1}}$) et bande C=O vers $1\\,710\\ \\mathrm{cm^{-1}}$."],
      ["Dans le nom « propan-2-ol », le chiffre 2 indique la position du groupe hydroxyle.", true, "nomenclature", "Vrai : le groupe $\\mathrm{-OH}$ porte sur le carbone 2."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: cor };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const x = choix(MOL);
    const M = masse(x[2], x[3], x[4]);
    return {
      titre: "Identifier une molécule",
      enonce: `On étudie l'espèce de formule semi-développée $${m(x[1])}$. Données : ${DONNEES}.`,
      questions: [
        { texte: "Famille de cette espèce :", reponse: qcmMelange(x[5], ...FAM), competence: "familles", correction: `Groupe ${GROUPE[x[5]]} : ${x[5]}.` },
        { texte: "Nombre d'atomes de carbone :", reponse: resEntier(x[2]), competence: "formules", correction: `Formule brute $${m(brute(x[2], x[3], x[4]))}$.` },
        { texte: "Nombre d'atomes d'hydrogène :", reponse: resEntier(x[3]), competence: "formules", correction: `$${m(brute(x[2], x[3], x[4]))}$ : ${x[3]} atomes H.` },
        { texte: "Masse molaire :", reponse: res(M, U.gmol), competence: "formules", correction: `$M = ${x[2]} \\times 12{,}0 + ${x[3]} \\times 1{,}0 + ${x[4]} \\times 16{,}0 = ${sci(M, 3)}\\ \\mathrm{g\\cdot mol^{-1}}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const x = choix(MOL.filter((y) => y[2] >= 2));
    const autres = melanger(MOL.filter((y) => y !== x && (y[2] === x[2] || y[5] === x[5]))).slice(0, 3);
    const M = masse(x[2], x[3], x[4]);
    return {
      titre: "Du nom à la formule",
      enonce: `Un flacon porte l'étiquette « ${x[0]} ». Données : ${DONNEES}.`,
      questions: [
        { texte: "Formule semi-développée :", reponse: qcmMelange(`$${m(x[1])}$`, ...autres.map((y) => `$${m(y[1])}$`)), competence: "nommer", correction: `${x[0]} : $${m(x[1])}$.` },
        { texte: "Famille :", reponse: qcmMelange(x[5], ...FAM), competence: "familles", correction: `${x[5]} (groupe ${GROUPE[x[5]]}).` },
        { texte: "Masse molaire :", reponse: res(M, U.gmol), competence: "formules", correction: `$${m(brute(x[2], x[3], x[4]))}$ : $M = ${sci(M, 3)}\\ \\mathrm{g\\cdot mol^{-1}}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const x = choix(MOL.filter((y) => y[7] > 0 || y[0].includes("méthyl")));
    const qs = [
      { texte: "Nombre d'atomes de carbone de la chaîne principale :", reponse: resEntier(x[6]), competence: "nomenclature", correction: `Chaîne la plus longue contenant le groupe : ${x[6]} carbones.` },
    ];
    if (x[7] > 0) qs.push({ texte: "Numéro du carbone portant le groupe caractéristique (le plus petit possible) :", reponse: resEntier(x[7]), competence: "nommer", correction: `On numérote pour donner l'indice le plus petit au groupe : ${x[7]}.` });
    else qs.push({ texte: "Nombre total d'atomes de carbone :", reponse: resEntier(x[2]), competence: "formules", correction: `${x[2]} carbones (dont un dans la ramification méthyle).` });
    qs.push({ texte: "Nom de l'espèce :", reponse: qcmMelange(x[0], ...pieges(x)), competence: "nommer", correction: `${x[0]}.` });
    qs.push({ texte: "Famille :", reponse: qcmMelange(x[5], ...FAM), competence: "familles", correction: `${x[5]}.` });
    return { titre: "Nommer une espèce", enonce: `On considère l'espèce $${m(x[1])}$.`, questions: qs };
  } },
  { niveau: 4, creer() {
    const x = choix(MOL.filter((y) => y[2] >= 2 && y[6] === y[2] && (y[5] !== "cétone" || y[2] === 3 || y[2] === 4) && (y[5] !== "alcool" || y[7] <= 1)));
    const M = masse(x[2], x[3], x[4]);
    const formuleGen = { alcool: "C_nH_{2n+2}O", aldéhyde: "C_nH_{2n}O", cétone: "C_nH_{2n}O", "acide carboxylique": "C_nH_{2n}O_2" }[x[5]];
    return {
      titre: "Espèce inconnue : spectre IR et masse molaire",
      enonce: `Une espèce inconnue, à chaîne linéaire, ne contient que C, H et O et un seul groupe caractéristique${x[5] === "alcool" ? " (en bout de chaîne)" : ""}. Son spectre IR présente ${IR[x[5]]}. Sa masse molaire vaut $${sci(M, 3)}\\ \\mathrm{g\\cdot mol^{-1}}$. ${DONNEES}.`,
      questions: [
        { texte: "Famille de l'espèce :", reponse: qcmMelange(x[5], ...FAM), competence: "spectre", correction: `Les bandes observées indiquent un(e) ${x[5]}.` },
        { texte: `La formule brute est du type $\\mathrm{${formuleGen}}$. Valeur de $n$ :`, reponse: resEntier(x[2]), competence: "formules", correction: `$M = 14n + ${M - 14 * x[2]}$ donc $n = ${x[2]}$.` },
        { texte: "Nombre d'atomes d'hydrogène :", reponse: resEntier(x[3]), competence: "formules", correction: `$${m(brute(x[2], x[3], x[4]))}$.` },
        { texte: "Nom de l'espèce :", reponse: qcmMelange(x[0], ...pieges(x)), competence: "nommer", correction: `${x[0]} : $${m(x[1])}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const [a, b] = choix([
      [MOL[1], MOL[18]], [MOL[2], MOL[19]], [MOL[4], MOL[20]], [MOL[3], MOL[13]], [MOL[5], MOL[14]], [MOL[1], MOL[9]], [MOL[2], MOL[10]],
    ]);
    const ma = entier(20, 80) / 10, Ma = masse(a[2], a[3], a[4]), Mb = masse(b[2], b[3], b[4]);
    const nouvelle = b[5] === "acide carboxylique" ? "C=O vers $1\\,710\\ \\mathrm{cm^{-1}}$ (la bande O–H devient très large, $2\\,500$–$3\\,200\\ \\mathrm{cm^{-1}}$)" : "C=O vers $1\\,715\\ \\mathrm{cm^{-1}}$ (la bande O–H disparaît)";
    return {
      titre: "Suivre une oxydation par spectroscopie IR",
      enonce: `On oxyde $${sci(ma, 2)}\\ \\mathrm{g}$ ${de(a[0])} $${m(a[1])}$ ; on obtient $${m(b[1])}$ (une mole de produit pour une mole de réactif). ${DONNEES}.`,
      questions: [
        { texte: "Famille du produit :", reponse: qcmMelange(b[5], ...FAM), competence: "familles", correction: `$${m(b[1])}$ : ${b[5]} (${b[0]}).` },
        { texte: "Bande d'absorption qui apparaît au cours de la transformation :", reponse: qcmMelange("C=O vers 1 700 cm⁻¹", "O–H vers 3 300 cm⁻¹", "C–H vers 2 900 cm⁻¹"), competence: "spectre", correction: `Apparition de la bande ${nouvelle}.` },
        { texte: "Quantité de réactif :", reponse: res(ma / Ma, U.mol), competence: "formules", correction: `$M = ${sci(Ma, 3)}\\ \\mathrm{g\\cdot mol^{-1}}$ ; $n = m/M = ${sci(ma / Ma, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Masse maximale de produit :", reponse: res((ma / Ma) * Mb, U.g), competence: "formules", correction: `$M(\\text{produit}) = ${sci(Mb, 3)}\\ \\mathrm{g\\cdot mol^{-1}}$ ; $m = nM = ${sci((ma / Ma) * Mb, 3)}\\ \\mathrm{g}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
