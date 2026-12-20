// Banque d'exercices interactifs : physique-chimie Première, Synthèse d'espèces chimiques organiques.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";
const de = (x) => (/^le /.test(x) ? x.replace(/^le /, "du ") : /^les /.test(x) ? x.replace(/^les /, "des ") : /^(la |l')/.test(x) ? "de " + x : /^[aeiouyéèêh]/i.test(x) ? "d'" + x : "de " + x);

const competences = {
  etapes: { libelle: "Étapes d'un protocole de synthèse", partie: "Cours", titre: "1. Étapes d'un protocole de synthèse" },
  techniques: { libelle: "Choisir une technique d'isolement, de purification ou d'analyse", partie: "Cours", titre: "2. Isoler, purifier et analyser le produit" },
  rendementCours: { libelle: "Réactif limitant et rendement", partie: "Cours", titre: "3. Rendement d'une synthèse" },
  quantites: { libelle: "Calculer les quantités de matière des réactifs", partie: "Fiches méthodes", titre: "Calculer une quantité de matière" },
  rendement: { libelle: "Déterminer le rendement d'une synthèse", partie: "Fiches méthodes", titre: "Déterminer un rendement" },
};

const pct = (r) => `${sci(r * 100, 3)}\\ \\%`;
const ETAPES = ["transformation des réactifs", "isolement du produit", "purification du produit", "analyse du produit"];
const OPERATIONS = [
  ["chauffage à reflux du mélange réactionnel", 0, "On fait réagir les réactifs : transformation."],
  ["ajout d'un catalyseur (acide sulfurique) dans le ballon", 0, "Le catalyseur accélère la transformation."],
  ["filtration sous vide (Büchner) des cristaux formés", 1, "On sépare le solide du milieu réactionnel : isolement."],
  ["extraction par un solvant dans une ampoule à décanter", 1, "On sépare le produit de la phase aqueuse : isolement."],
  ["recristallisation dans un solvant chaud", 2, "On élimine les impuretés d'un solide : purification."],
  ["lavage de la phase organique avec une solution d'hydrogénocarbonate de sodium", 2, "On élimine l'acide restant : purification."],
  ["distillation du liquide obtenu", 2, "On sépare le produit des autres liquides : purification."],
  ["mesure de la température de fusion au banc Kofler", 3, "On identifie le produit et on contrôle sa pureté : analyse."],
  ["chromatographie sur couche mince (CCM)", 3, "On identifie le produit et on contrôle sa pureté : analyse."],
  ["mesure de l'indice de réfraction", 3, "On identifie le liquide obtenu : analyse."],
];
// Réactifs liquides : [nom, M (g/mol), densité]
const LIQ = [["éthanol", 46.0, 0.79], ["acide éthanoïque", 60.0, 1.05], ["anhydride éthanoïque", 102, 1.08], ["3-méthylbutan-1-ol", 88.0, 0.81], ["butan-1-ol", 74.0, 0.81], ["cyclohexanol", 100, 0.96]];
// Solides : [nom, M]
const SOL = [["acide salicylique", 138], ["4-aminophénol", 109], ["acide benzoïque", 122], ["vanilline", 152]];
// Synthèses 1 + 1 → produit : [titre, réactif A (solide ou liquide), réactif B liquide, produit, M produit, Tfus produit ou null]
const SYNTH = [
  ["l'aspirine", ["acide salicylique", 138, null], ["anhydride éthanoïque", 102, 1.08], "aspirine", 180, 135],
  ["le paracétamol", ["4-aminophénol", 109, null], ["anhydride éthanoïque", 102, 1.08], "paracétamol", 151, 169],
  ["l'arôme de banane", ["3-méthylbutan-1-ol", 88.0, 0.81], ["acide éthanoïque", 60.0, 1.05], "éthanoate de 3-méthylbutyle", 130, null],
  ["l'éthanoate d'éthyle", ["éthanol", 46.0, 0.79], ["acide éthanoïque", 60.0, 1.05], "éthanoate d'éthyle", 88.0, null],
  ["l'éthanoate de butyle", ["butan-1-ol", 74.0, 0.81], ["acide éthanoïque", 60.0, 1.05], "éthanoate de butyle", 116, null],
];

const automatismes = [
  () => {
    const [nom, M] = choix(SOL), mm = entier(10, 80) / 10;
    return { texte: `Quantité de matière contenue dans $${sci(mm, 2)}\\ \\mathrm{g}$ ${de(nom)} ($M = ${M}\\ \\mathrm{g\\cdot mol^{-1}}$) ?`, reponse: res(mm / M, U.mol), competence: "quantites", correction: `$n = \\dfrac{m}{M} = \\dfrac{${sci(mm, 2)}}{${M}} = ${sci(mm / M, 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const [nom, M, d] = choix(LIQ), V = entier(5, 40);
    const n = (d * V) / M;
    return { texte: `Quantité de matière dans $V = ${V}\\ \\mathrm{mL}$ ${de(nom)} (densité $${sci(d, 3)}$, $M = ${sci(M, 3)}\\ \\mathrm{g\\cdot mol^{-1}}$) ?`, reponse: res(n, U.mol), competence: "quantites", correction: `$m = d \\times \\rho_{eau} \\times V = ${sci(d, 3)} \\times 1{,}00 \\times ${V} = ${sci(d * V, 3)}\\ \\mathrm{g}$ puis $n = m/M = ${sci(n, 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const [titre, A, B] = choix(SYNTH);
    let nA, nB;
    do { nA = entier(10, 60) / 1000; nB = entier(10, 60) / 1000; } while (Math.abs(nA / nB - 1) < 0.15);
    const lim = nA < nB ? A[0] : B[0];
    return { texte: `Synthèse ${de(titre)} : $${sci(nA, 2)}\\ \\mathrm{mol}$ ${de(A[0])} et $${sci(nB, 2)}\\ \\mathrm{mol}$ ${de(B[0])} réagissent mole à mole. Réactif limitant ?`, reponse: qcmMelange(lim, lim === A[0] ? B[0] : A[0], "aucun (mélange stœchiométrique)"), competence: "rendementCours", correction: `Coefficients égaux : le limitant est celui en plus petite quantité, ${lim}.` };
  },
  () => {
    const [titre, , , P, M] = choix(SYNTH), nmax = entier(20, 80) / 1000, r = entier(40, 92) / 100;
    const mexp = nmax * M * r;
    return { texte: `Synthèse ${de(titre)} : on attend au maximum $${sci(nmax, 2)}\\ \\mathrm{mol}$ ${de(P)} ($M = ${M}\\ \\mathrm{g\\cdot mol^{-1}}$). On obtient $${sci(mexp, 3)}\\ \\mathrm{g}$. Rendement (en %) ?`, reponse: res(r * 100, "\\%"), competence: "rendement", correction: `$m_{max} = n_{max}M = ${sci(nmax * M, 3)}\\ \\mathrm{g}$ ; $\\eta = \\dfrac{m_{exp}}{m_{max}} = ${pct(r)}$.` };
  },
  () => {
    const [titre, , , P, M] = choix(SYNTH), nmax = entier(20, 80) / 1000;
    return { texte: `Synthèse ${de(titre)} : quantité maximale ${de(P)} $n_{max} = ${sci(nmax, 2)}\\ \\mathrm{mol}$ ($M = ${M}\\ \\mathrm{g\\cdot mol^{-1}}$). Masse maximale de produit ?`, reponse: res(nmax * M, U.g), competence: "rendement", correction: `$m_{max} = n_{max} \\times M = ${sci(nmax * M, 3)}\\ \\mathrm{g}$.` };
  },
  () => {
    const [op, k, cor] = choix(OPERATIONS);
    return { texte: `Dans un protocole, à quelle étape correspond : ${op} ?`, reponse: qcmMelange(ETAPES[k], ...ETAPES), competence: "etapes", correction: cor };
  },
  () => {
    const D = entier(60, 90) / 10, d = entier(15, Math.round(D * 10) - 8) / 10;
    return { texte: `Sur une plaque de CCM, le front de l'éluant a parcouru $${sci(D, 2)}\\ \\mathrm{cm}$ et une tache $${sci(d, 2)}\\ \\mathrm{cm}$. Rapport frontal ?`, reponse: res(d / D, ""), competence: "techniques", correction: `$R_f = \\dfrac{d}{D} = ${sci(d / D, 3)}$.` };
  },
  () => {
    const [titre, , , P, , Tf] = choix(SYNTH.filter((s) => s[5]));
    const pur = Math.random() < 0.5, T = pur ? Tf + entier(-1, 1) : Tf - entier(8, 20);
    const le = P === "aspirine" ? "L'aspirine synthétisée" : "Le paracétamol synthétisé", du = P === "aspirine" ? "de l'aspirine" : "du paracétamol";
    return { texte: `${le} fond à $${T}\\ \\mathrm{^{\\circ}C}$ ; la table indique $${Tf}\\ \\mathrm{^{\\circ}C}$ pour le produit pur. Conclusion ?`, reponse: qcmMelange(pur ? "le produit est pur (aux erreurs près)" : "le produit contient des impuretés", pur ? "le produit contient des impuretés" : "le produit est pur (aux erreurs près)", "ce n'est pas " + du), competence: "techniques", correction: pur ? "Température de fusion égale à celle de la table : produit pur." : "Une espèce impure fond à une température plus basse que l'espèce pure." };
  },
  () => {
    const [t, b, c] = choix([
      ["Le chauffage à reflux permet :", ["d'accélérer la transformation sans perte de matière", "d'évaporer le solvant", "de purifier le produit", "d'identifier le produit"], "etapes"],
      ["Pour extraire un produit d'une phase aqueuse, on choisit un solvant :", ["non miscible à l'eau, dans lequel le produit est très soluble", "miscible à l'eau", "dans lequel le produit est peu soluble", "le plus dense possible"], "techniques"],
      ["La recristallisation repose sur :", ["une solubilité du produit plus grande à chaud qu'à froid", "une différence de températures d'ébullition", "une différence de densités", "une réaction acide-base"], "techniques"],
      ["En CCM, le produit synthétisé est pur si :", ["son dépôt ne donne qu'une tache, à la hauteur de celle du produit de référence", "son dépôt donne plusieurs taches", "sa tache reste sur la ligne de dépôt", "sa tache est à la hauteur de celle d'un réactif"], "techniques"],
      ["Dans une ampoule à décanter, la phase située en bas est :", ["la plus dense", "la phase aqueuse dans tous les cas", "la phase organique dans tous les cas", "la moins dense"], "techniques"],
      ["Le rendement d'une synthèse est le rapport :", ["de la quantité de produit obtenue sur la quantité maximale attendue", "de la masse de produit sur la masse de réactifs", "de la quantité de réactif limitant sur celle du réactif en excès", "de la masse obtenue sur la masse molaire"], "rendementCours"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, cor] = choix([
      ["Le rendement d'une synthèse peut dépasser 100 %.", false, "rendementCours", "Faux : au plus 100 % ; un résultat supérieur signale un produit humide ou impur."],
      ["La quantité maximale de produit se calcule à partir du réactif limitant.", true, "rendementCours", "Vrai."],
      ["Un réactif introduit en excès n'est pas entièrement consommé.", true, "rendementCours", "Vrai : il en reste à l'état final."],
      ["Une filtration sous vide est une étape d'analyse.", false, "etapes", "Faux : c'est une étape d'isolement."],
      ["Une CCM permet d'identifier une espèce par comparaison avec une référence.", true, "techniques", "Vrai : même hauteur de migration dans les mêmes conditions."],
      ["Une espèce impure fond à une température plus élevée que l'espèce pure.", false, "techniques", "Faux : elle fond plus bas (et sur un intervalle)."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: cor };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const ops = [...OPERATIONS].sort(() => Math.random() - 0.5).slice(0, 2);
    const nmax = entier(20, 80) / 1000, r = entier(45, 90) / 100;
    return {
      titre: "Lire un protocole",
      enonce: `Un protocole de synthèse comporte notamment : (a) ${ops[0][0]} ; (b) ${ops[1][0]}. On attendait au plus $${sci(nmax, 2)}\\ \\mathrm{mol}$ de produit et on en obtient $${sci(nmax * r, 3)}\\ \\mathrm{mol}$.`,
      questions: [
        { texte: "L'opération (a) correspond à l'étape :", reponse: qcmMelange(ETAPES[ops[0][1]], ...ETAPES), competence: "etapes", correction: ops[0][2] },
        { texte: "L'opération (b) correspond à l'étape :", reponse: qcmMelange(ETAPES[ops[1][1]], ...ETAPES), competence: "etapes", correction: ops[1][2] },
        { texte: "Rendement de la synthèse (en %) :", reponse: res(r * 100, "\\%"), competence: "rendement", correction: `$\\eta = \\dfrac{n_{exp}}{n_{max}} = \\dfrac{${sci(nmax * r, 3)}}{${sci(nmax, 2)}} = ${pct(r)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const mA = entier(20, 60) / 10, M = 138, MP = 180, r = entier(50, 88) / 100;
    const n = mA / M, mmax = n * MP, mexp = mmax * r;
    const pur = Math.random() < 0.5, Tmes = pur ? 135 : 135 - entier(8, 18);
    return {
      titre: "Synthèse de l'aspirine",
      enonce: `On fait réagir $${sci(mA, 2)}\\ \\mathrm{g}$ d'acide salicylique ($M = 138\\ \\mathrm{g\\cdot mol^{-1}}$) avec de l'anhydride éthanoïque en excès ; une mole d'acide salicylique donne une mole d'aspirine ($M = 180\\ \\mathrm{g\\cdot mol^{-1}}$, $T_{fus} = 135\\ \\mathrm{^{\\circ}C}$). Après filtration et séchage, on obtient $${sci(mexp, 3)}\\ \\mathrm{g}$ de cristaux, qui fondent à $${Tmes}\\ \\mathrm{^{\\circ}C}$.`,
      questions: [
        { texte: "Quantité initiale d'acide salicylique :", reponse: res(n, U.mol), competence: "quantites", correction: `$n = m/M = ${sci(n, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Masse maximale d'aspirine :", reponse: res(mmax, U.g), competence: "rendement", correction: `L'acide salicylique est limitant : $m_{max} = ${sci(n, 3)} \\times 180 = ${sci(mmax, 3)}\\ \\mathrm{g}$.` },
        { texte: "Rendement (en %) :", reponse: res(r * 100, "\\%"), competence: "rendement", correction: `$\\eta = ${sci(mexp, 3)}/${sci(mmax, 3)} = ${pct(r)}$.` },
        { texte: "Le produit obtenu :", reponse: qcmMelange(pur ? "est de l'aspirine pure" : "contient des impuretés", pur ? "contient des impuretés" : "est de l'aspirine pure", "n'est pas de l'aspirine"), competence: "techniques", correction: pur ? "Même température de fusion que la table." : `Fusion à $${Tmes}\\ \\mathrm{^{\\circ}C} < 135\\ \\mathrm{^{\\circ}C}$ : produit impur, à recristalliser.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [titre, A, B, P, MP] = choix(SYNTH.filter((s) => !s[5]));
    let VA, VB, nA, nB;
    do { VA = entier(10, 30); VB = entier(10, 30); nA = (A[2] * VA) / A[1]; nB = (B[2] * VB) / B[1]; } while (Math.abs(nA / nB - 1) < 0.15);
    const nmax = Math.min(nA, nB), lim = nA < nB ? A[0] : B[0], r = entier(50, 85) / 100, mexp = nmax * MP * r;
    return {
      titre: `Synthèse ${de(titre)}`,
      enonce: `On chauffe à reflux $${VA}\\ \\mathrm{mL}$ ${de(A[0])} ($M = ${sci(A[1], 3)}\\ \\mathrm{g\\cdot mol^{-1}}$, densité $${sci(A[2], 2)}$) et $${VB}\\ \\mathrm{mL}$ ${de(B[0])} ($M = ${sci(B[1], 3)}\\ \\mathrm{g\\cdot mol^{-1}}$, densité $${sci(B[2], 3)}$) qui réagissent mole à mole pour donner l'${P} ($M = ${MP}\\ \\mathrm{g\\cdot mol^{-1}}$). On recueille $${sci(mexp, 3)}\\ \\mathrm{g}$ d'ester pur.`,
      questions: [
        { texte: `Quantité initiale ${de(A[0])} :`, reponse: res(nA, U.mol), competence: "quantites", correction: `$n = \\dfrac{\\rho V}{M} = \\dfrac{${sci(A[2], 2)} \\times ${VA}}{${sci(A[1], 3)}} = ${sci(nA, 3)}\\ \\mathrm{mol}$.` },
        { texte: `Quantité initiale ${de(B[0])} :`, reponse: res(nB, U.mol), competence: "quantites", correction: `$n = \\dfrac{${sci(B[2], 3)} \\times ${VB}}{${sci(B[1], 3)}} = ${sci(nB, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Réactif limitant :", reponse: qcmMelange(lim, lim === A[0] ? B[0] : A[0]), competence: "rendementCours", correction: `Mole à mole : le limitant est ${lim} ($n_{max} = ${sci(nmax, 3)}\\ \\mathrm{mol}$).` },
        { texte: "Rendement (en %) :", reponse: res(r * 100, "\\%"), competence: "rendement", correction: `$m_{max} = ${sci(nmax, 3)} \\times ${MP} = ${sci(nmax * MP, 3)}\\ \\mathrm{g}$ ; $\\eta = ${pct(r)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const mA = entier(20, 40) / 10, MA = 109, VB = entier(3, 8), MB = 102, dB = 1.08, MP = 151;
    const nA = mA / MA, nB = (dB * VB) / MB;
    if (Math.abs(nA / nB - 1) < 0.15) return this.creer();
    const lim = nA < nB ? "4-aminophénol" : "anhydride éthanoïque", nmax = Math.min(nA, nB);
    const rb = entier(75, 95) / 100, rr = entier(60, 85) / 100;
    const mbrut = nmax * MP * rb, mpur = mbrut * rr;
    return {
      titre: "Paracétamol : synthèse et purification",
      enonce: `On mélange $${sci(mA, 2)}\\ \\mathrm{g}$ de 4-aminophénol ($M = 109\\ \\mathrm{g\\cdot mol^{-1}}$) et $${VB}\\ \\mathrm{mL}$ d'anhydride éthanoïque ($M = 102\\ \\mathrm{g\\cdot mol^{-1}}$, $\\rho = 1{,}08\\ \\mathrm{g\\cdot mL^{-1}}$) ; ils réagissent mole à mole pour donner le paracétamol ($M = 151\\ \\mathrm{g\\cdot mol^{-1}}$). On obtient $${sci(mbrut, 3)}\\ \\mathrm{g}$ de produit brut, puis $${sci(mpur, 3)}\\ \\mathrm{g}$ après recristallisation dans l'eau.`,
      questions: [
        { texte: "Réactif limitant :", reponse: qcmMelange(lim, lim === "4-aminophénol" ? "anhydride éthanoïque" : "4-aminophénol"), competence: "rendementCours", correction: `$n(\\text{aminophénol}) = ${sci(nA, 3)}\\ \\mathrm{mol}$ ; $n(\\text{anhydride}) = ${sci(nB, 3)}\\ \\mathrm{mol}$ : ${lim} limitant.` },
        { texte: "Masse maximale de paracétamol :", reponse: res(nmax * MP, U.g), competence: "rendement", correction: `$m_{max} = ${sci(nmax, 3)} \\times 151 = ${sci(nmax * MP, 3)}\\ \\mathrm{g}$.` },
        { texte: "Rendement de la synthèse après purification (en %) :", reponse: res((mpur / (nmax * MP)) * 100, "\\%"), competence: "rendement", correction: `$\\eta = ${sci(mpur, 3)}/${sci(nmax * MP, 3)} = ${pct(mpur / (nmax * MP))}$.` },
        { texte: "Après recristallisation, la CCM du produit montre une seule tache, à la hauteur du paracétamol commercial. On conclut :", reponse: qcmMelange("le produit est du paracétamol, a priori pur", "le produit contient encore du 4-aminophénol", "le produit n'est pas du paracétamol"), competence: "techniques", correction: "Une seule tache, même rapport frontal que la référence : paracétamol, sans impureté détectable." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const mO = entier(80, 200) / 10, MO = 884, c = choix([2, 3, 4, 5]), V = entier(10, 40), MS = 304;
    let nO = mO / MO, nH = c * V * 1e-3;
    if (Math.abs(nH / (3 * nO) - 1) < 0.15) return this.creer();
    const xmax = Math.min(nO, nH / 3), lim = nO < nH / 3 ? "l'oléine" : "les ions hydroxyde";
    const r = entier(55, 85) / 100, mexp = 3 * xmax * MS * r;
    return {
      titre: "Fabrication d'un savon",
      enonce: `On chauffe à reflux $${sci(mO, 3)}\\ \\mathrm{g}$ d'oléine ($M = 884\\ \\mathrm{g\\cdot mol^{-1}}$) avec $${V}\\ \\mathrm{mL}$ de solution d'hydroxyde de sodium à $${c}\\ \\mathrm{mol\\cdot L^{-1}}$. Équation : $\\text{oléine} + 3\\,\\mathrm{HO^-} \\rightarrow 3\\,\\text{ion oléate} + \\text{glycérol}$. Le savon (oléate de sodium, $M = 304\\ \\mathrm{g\\cdot mol^{-1}}$) est précipité dans l'eau salée, filtré et séché : $${sci(mexp, 3)}\\ \\mathrm{g}$.`,
      questions: [
        { texte: "Quantité d'oléine :", reponse: res(nO, U.mol), competence: "quantites", correction: `$n = ${sci(mO, 3)}/884 = ${sci(nO, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Quantité d'ions hydroxyde :", reponse: res(nH, U.mol), competence: "quantites", correction: `$n = cV = ${c} \\times ${sci(V * 1e-3, 2)} = ${sci(nH, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Réactif limitant :", reponse: qcmMelange(lim, lim === "l'oléine" ? "les ions hydroxyde" : "l'oléine"), competence: "rendementCours", correction: `On compare $n(\\text{oléine})/1 = ${sci(nO, 3)}$ et $n(\\mathrm{HO^-})/3 = ${sci(nH / 3, 3)}$ : limitant ${lim}.` },
        { texte: "Rendement (en %) :", reponse: res(r * 100, "\\%"), competence: "rendement", correction: `$n_{max}(\\text{savon}) = 3x_{max} = ${sci(3 * xmax, 3)}\\ \\mathrm{mol}$, $m_{max} = ${sci(3 * xmax * MS, 3)}\\ \\mathrm{g}$ ; $\\eta = ${pct(r)}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
