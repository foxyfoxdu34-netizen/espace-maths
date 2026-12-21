// Banque d'exercices interactifs : physique-chimie Seconde, Corps purs et mélanges.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  melanges: { libelle: "Corps pur, mélange homogène ou hétérogène", partie: "Cours", titre: "1. Espèce chimique, corps pur et mélange" },
  identifier: { libelle: "Identifier une espèce par ses propriétés physiques", partie: "Cours", titre: "2. Températures de changement d'état" },
  tests: { libelle: "Tests chimiques courants", partie: "Cours", titre: "5. Tests chimiques courants" },
  rho: { libelle: "Masse volumique", partie: "Fiches méthodes", titre: "Identifier une espèce par sa masse volumique" },
  air: { libelle: "Composition de l'air", partie: "Cours", titre: "6. Composition d'un mélange et composition de l'air" },
  composition: { libelle: "Composition massique d'un mélange", partie: "Fiches méthodes", titre: "Déterminer la composition d'un mélange" },
  ccm: { libelle: "Chromatographie sur couche mince", partie: "Cours", titre: "4. Chromatographie sur couche mince" },
};

const pct = "\\%";
const de = (n) => (n.startsWith("l'") ? "d'" + n.slice(2) : n.replace(/^le /, "de "));
const gmL = "\\mathrm{g\\cdot mL^{-1}}";
const gcm3 = "\\mathrm{g\\cdot cm^{-3}}";

// [nom, masse volumique en g/mL, T fusion °C, T ébullition °C]
const ESPECES = [
  ["l'eau", 1.00, 0, 100],
  ["l'éthanol", 0.79, -114, 78],
  ["l'acétone", 0.79, -95, 56],
  ["le cyclohexane", 0.78, 6.5, 81],
  ["l'acide éthanoïque", 1.05, 17, 118],
  ["le glycérol", 1.26, 18, 290],
];
const METAUX = [["l'aluminium", 2.70], ["le fer", 7.87], ["le cuivre", 8.96], ["le plomb", 11.3], ["l'or", 19.3], ["le zinc", 7.14]];

const automatismes = [
  () => {
    const [t, b, c] = choix([
      ["L'eau du robinet est :", ["un mélange homogène", "un corps pur", "un mélange hétérogène"], "melanges"],
      ["L'eau distillée est :", ["un corps pur", "un mélange homogène", "un mélange hétérogène"], "melanges"],
      ["Un mélange d'eau et d'huile est :", ["un mélange hétérogène", "un mélange homogène", "un corps pur"], "melanges"],
      ["L'air filtré est :", ["un mélange homogène", "un corps pur", "un mélange hétérogène"], "melanges"],
      ["Le jus d'orange avec pulpe est :", ["un mélange hétérogène", "un mélange homogène", "un corps pur"], "melanges"],
      ["Le dioxygène d'une bouteille de plongée pure est :", ["un corps pur", "un mélange homogène", "un mélange hétérogène"], "melanges"],
      ["Un corps pur est constitué :", ["d'une seule espèce chimique", "de plusieurs espèces chimiques", "d'un seul atome"], "melanges"],
      ["Dans un mélange homogène, on distingue à l'œil nu :", ["un seul constituant apparent", "plusieurs phases", "des particules en suspension"], "melanges"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, b] = choix([
      ["Test de présence d'eau :", ["le sulfate de cuivre anhydre blanc devient bleu", "l'eau de chaux se trouble", "une bûchette incandescente se rallume"]],
      ["Test du dioxyde de carbone :", ["l'eau de chaux se trouble", "le sulfate de cuivre anhydre bleuit", "une petite détonation à l'approche d'une flamme"]],
      ["Test du dioxygène :", ["une bûchette incandescente se rallume", "l'eau de chaux se trouble", "une petite détonation à l'approche d'une flamme"]],
      ["Test du dihydrogène :", ["une petite détonation à l'approche d'une flamme", "une bûchette incandescente se rallume", "le sulfate de cuivre anhydre bleuit"]],
      ["Le sulfate de cuivre anhydre blanc bleuit au contact d'un liquide. Ce liquide contient :", ["de l'eau", "du dioxyde de carbone", "du dioxygène"]],
      ["Un gaz trouble l'eau de chaux. C'est :", ["du dioxyde de carbone", "du dioxygène", "du dihydrogène"]],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: "tests", correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const m = entier(20, 400), V = entier(20, 400);
    return { texte: `Un échantillon de masse $m = ${m}\\ \\mathrm{g}$ occupe un volume $V = ${V}\\ \\mathrm{mL}$. Sa masse volumique en $\\mathrm{g\\cdot mL^{-1}}$ ?`, reponse: res(m / V, gmL), competence: "rho", correction: `$\\rho = \\dfrac{m}{V} = \\dfrac{${m}}{${V}} = ${sci(m / V, 3)}\\ \\mathrm{g\\cdot mL^{-1}}$.` };
  },
  () => {
    const [nom, r] = choix(ESPECES), V = entier(10, 250);
    return { texte: `Masse de $${V}\\ \\mathrm{mL}$ ${de(nom)} ($\\rho = ${sci(r, 3)}\\ \\mathrm{g\\cdot mL^{-1}}$) ?`, reponse: res(r * V, U.g), competence: "rho", correction: `$m = \\rho \\times V = ${sci(r, 3)} \\times ${V} = ${sci(r * V, 3)}\\ \\mathrm{g}$.` };
  },
  () => {
    const [nom, r] = choix(METAUX), m = entier(20, 500);
    return { texte: `Volume d'un bloc ${de(nom)} de masse $${m}\\ \\mathrm{g}$ ($\\rho = ${sci(r, 3)}\\ \\mathrm{g\\cdot cm^{-3}}$) ?`, reponse: res(m / r, "\\mathrm{cm^3}"), competence: "rho", correction: `$V = \\dfrac{m}{\\rho} = \\dfrac{${m}}{${sci(r, 3)}} = ${sci(m / r, 3)}\\ \\mathrm{cm^3}$.` };
  },
  () => {
    const [x, de, vers, f] = choix([
      [entier(70, 200) / 100, "\\mathrm{g\\cdot mL^{-1}}", "\\mathrm{kg\\cdot m^{-3}}", 1000],
      [entier(500, 2000), "\\mathrm{kg\\cdot m^{-3}}", "\\mathrm{g\\cdot cm^{-3}}", 0.001],
      [entier(70, 200) / 100, "\\mathrm{kg\\cdot L^{-1}}", "\\mathrm{g\\cdot L^{-1}}", 1000],
    ]);
    return { texte: `Convertir $\\rho = ${sci(x, 3)}\\ ${de}$ en $${vers}$.`, reponse: res(x * f, vers), competence: "rho", correction: `$\\rho = ${sci(x * f, 3)}\\ ${vers}$ (rappel : $1\\ \\mathrm{g\\cdot mL^{-1}} = 1\\ \\mathrm{g\\cdot cm^{-3}} = 1\\ \\mathrm{kg\\cdot L^{-1}} = 1\\,000\\ \\mathrm{kg\\cdot m^{-3}}$).` };
  },
  () => {
    const [t, b] = choix([
      ["Proportion (en volume) de diazote dans l'air :", ["environ 78 %", "environ 21 %", "environ 50 %"]],
      ["Proportion (en volume) de dioxygène dans l'air :", ["environ 21 %", "environ 78 %", "environ 1 %"]],
      ["Ordre de grandeur de la masse volumique de l'air :", ["$1\\ \\mathrm{g\\cdot L^{-1}}$", "$1\\ \\mathrm{kg\\cdot L^{-1}}$", "$1\\ \\mathrm{mg\\cdot L^{-1}}$"]],
      ["Masse volumique de l'eau liquide :", ["$1{,}0\\ \\mathrm{g\\cdot mL^{-1}}$", "$1{,}0\\ \\mathrm{g\\cdot L^{-1}}$", "$10\\ \\mathrm{g\\cdot mL^{-1}}$"]],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: t.includes("eau") ? "rho" : "air", correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const V = entier(5, 50) * 10;
    const [g, p] = choix([["dioxygène", 21], ["diazote", 78]]);
    return { texte: `Volume de ${g} contenu dans $${V}\\ \\mathrm{L}$ d'air ? (${g} : ${p} % du volume)`, reponse: res(V * p / 100, U.L), competence: "air", correction: `$V = ${p} \\% \\times ${V} = \\dfrac{${p}}{100} \\times ${V} = ${sci(V * p / 100, 3)}\\ \\mathrm{L}$.` };
  },
  () => {
    const mt = entier(100, 500), ms = entier(5, Math.floor(mt / 3));
    return { texte: `Un mélange de masse $${mt}\\ \\mathrm{g}$ contient $${ms}\\ \\mathrm{g}$ de sucre. Pourcentage massique de sucre ?`, reponse: res(100 * ms / mt, pct), competence: "composition", correction: `$\\dfrac{m_{\\text{sucre}}}{m_{\\text{totale}}} \\times 100 = \\dfrac{${ms}}{${mt}} \\times 100 = ${sci(100 * ms / mt, 3)}\\ \\%$.` };
  },
  () => {
    const i = entier(0, ESPECES.length - 1), [nom, , tf, te] = ESPECES[i];
    const autres = ESPECES.filter((_, j) => j !== i).slice(0, 2).map((e) => e[0]);
    return { texte: `Un liquide pur bout à $${sci(te, 3)}\\ ^{\\circ}\\mathrm{C}$ et se solidifie à $${String(tf).replace(".", "{,}")}\\ ^{\\circ}\\mathrm{C}$ (sous pression normale). Il s'agit de :`, reponse: qcmMelange(nom, ...autres), competence: "identifier", correction: `On compare aux valeurs de référence : c'est ${nom} ($T_{\\text{fus}} = ${String(tf).replace(".", "{,}")}\\ ^{\\circ}\\mathrm{C}$, $T_{\\text{éb}} = ${te}\\ ^{\\circ}\\mathrm{C}$).` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Lors du changement d'état d'un corps pur, la température reste constante.", true, "identifier", "Vrai : on observe un palier de température."],
      ["Un mélange se solidifie à température constante.", false, "identifier", "Faux : pour un mélange, la température varie en général pendant le changement d'état (pas de palier net)."],
      ["Un mélange homogène ne contient qu'une seule espèce chimique.", false, "melanges", "Faux : il en contient plusieurs, mais on ne peut pas les distinguer à l'œil nu."],
      ["La masse volumique d'un corps pur permet de l'identifier.", true, "rho", "Vrai : c'est une caractéristique de l'espèce (à température donnée)."],
      ["Sur une chromatographie, deux taches à la même hauteur correspondent à la même espèce chimique.", true, "ccm", "Vrai (pour un même éluant et une même plaque)."],
      ["Un échantillon qui donne plusieurs taches en chromatographie est un corps pur.", false, "ccm", "Faux : plusieurs taches signalent plusieurs espèces, donc un mélange."],
      ["Le dioxygène est le constituant majoritaire de l'air.", false, "air", "Faux : c'est le diazote (environ 78 %)."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
  () => {
    const H = entier(40, 80) / 10, h = entier(8, Math.round(H * 10) - 5) / 10;
    return { texte: `Sur une plaque de chromatographie, le front de l'éluant est monté à $${sci(H, 2)}\\ \\mathrm{cm}$ de la ligne de dépôt et une tache à $${sci(h, 2)}\\ \\mathrm{cm}$. Rapport frontal $R_f = \\dfrac{h}{H}$ ?`, reponse: res(h / H, "", { rel: 0.02 }), competence: "ccm", correction: `$R_f = \\dfrac{${sci(h, 2)}}{${sci(H, 2)}} = ${sci(h / H, 2)}$ (sans unité, toujours entre 0 et 1).` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const i = entier(0, METAUX.length - 1), [nom, r] = METAUX[i];
    const V = entier(5, 40), m = Math.round(r * V * 10) / 10;
    return {
      titre: "Identifier un métal",
      enonce: `On plonge un petit objet métallique dans une éprouvette graduée : le niveau de l'eau passe de $50{,}0\\ \\mathrm{mL}$ à $${sci(50 + V, 3)}\\ \\mathrm{mL}$. La balance indique $m = ${sci(m, 3)}\\ \\mathrm{g}$. Données (en $\\mathrm{g\\cdot cm^{-3}}$) : ${METAUX.map(([n, x]) => `${n.replace(/^l'|^le /, "")} $${sci(x, 3)}$`).join(" ; ")}.`,
      questions: [
        { texte: "Volume de l'objet en $\\mathrm{cm^3}$ :", reponse: res(V, "\\mathrm{cm^3}"), competence: "rho", correction: `$V = ${sci(50 + V, 3)} - 50{,}0 = ${V}\\ \\mathrm{mL} = ${V}\\ \\mathrm{cm^3}$.` },
        { texte: "Masse volumique de l'objet :", reponse: res(m / V, gcm3), competence: "rho", correction: `$\\rho = \\dfrac{m}{V} = \\dfrac{${sci(m, 3)}}{${V}} = ${sci(m / V, 3)}\\ \\mathrm{g\\cdot cm^{-3}}$.` },
        { texte: "Le métal est probablement :", reponse: qcmMelange(nom, ...METAUX.filter((_, j) => j !== i).slice(0, 3).map((e) => e[0])), competence: "identifier", correction: `La valeur la plus proche des données est celle de ${nom} ($${sci(r, 3)}\\ \\mathrm{g\\cdot cm^{-3}}$).` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const V = entier(20, 60) * 10, rhoAir = 1.2;
    return {
      titre: "L'air d'une pièce",
      enonce: `Une salle de classe a un volume de $${V}\\ \\mathrm{m^3}$. On prend $\\rho_{\\text{air}} = 1{,}2\\ \\mathrm{kg\\cdot m^{-3}}$ ; l'air contient en volume 78 % de diazote et 21 % de dioxygène.`,
      questions: [
        { texte: "Masse de l'air de la salle :", reponse: res(rhoAir * V, U.kg), competence: "rho", correction: `$m = \\rho V = 1{,}2 \\times ${V} = ${sci(rhoAir * V, 3)}\\ \\mathrm{kg}$.` },
        { texte: "Volume de dioxygène dans la salle :", reponse: res(0.21 * V, U.m3), competence: "air", correction: `$V_{\\mathrm{O_2}} = 0{,}21 \\times ${V} = ${sci(0.21 * V, 3)}\\ \\mathrm{m^3}$.` },
        { texte: "Volume de diazote dans la salle :", reponse: res(0.78 * V, U.m3), competence: "air", correction: `$V_{\\mathrm{N_2}} = 0{,}78 \\times ${V} = ${sci(0.78 * V, 3)}\\ \\mathrm{m^3}$.` },
        { texte: "L'air de la salle est :", reponse: qcmMelange("un mélange homogène", "un corps pur", "un mélange hétérogène"), competence: "melanges", correction: "Plusieurs espèces (diazote, dioxygène, argon…) indiscernables à l'œil nu : mélange homogène." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const me = entier(80, 200), ms = entier(5, 30), mc = entier(5, 30);
    const mt = me + ms + mc;
    return {
      titre: "Composition d'une boisson",
      enonce: `Une boisson de masse $${mt}\\ \\mathrm{g}$ contient $${ms}\\ \\mathrm{g}$ de sucre, $${mc}\\ \\mathrm{g}$ d'autres espèces dissoutes et le reste est de l'eau.`,
      questions: [
        { texte: "Masse d'eau :", reponse: res(me, U.g), competence: "composition", correction: `$m_{\\text{eau}} = ${mt} - ${ms} - ${mc} = ${me}\\ \\mathrm{g}$.` },
        { texte: "Pourcentage massique de sucre :", reponse: res(100 * ms / mt, pct), competence: "composition", correction: `$\\dfrac{${ms}}{${mt}} \\times 100 = ${sci(100 * ms / mt, 3)}\\ \\%$.` },
        { texte: "Pourcentage massique d'eau :", reponse: res(100 * me / mt, pct), competence: "composition", correction: `$\\dfrac{${me}}{${mt}} \\times 100 = ${sci(100 * me / mt, 3)}\\ \\%$.` },
        { texte: "On approche une coupelle de sulfate de cuivre anhydre de la boisson. On observe :", reponse: qcmMelange("une coloration bleue", "un trouble blanc", "aucun changement"), competence: "tests", correction: "La boisson contient de l'eau : le sulfate de cuivre anhydre blanc devient bleu." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(0, 2), [nom, r, , te] = [ESPECES[1], ESPECES[3], ESPECES[2]][k];
    const V = entier(10, 50), m = Math.round(r * V * 100) / 100;
    return {
      titre: "Liquide inconnu",
      enonce: `Un flacon contient un liquide incolore. On en prélève $V = ${V}{,}0\\ \\mathrm{mL}$ dont la masse vaut $m = ${sci(m, 3)}\\ \\mathrm{g}$. Chauffé, il bout à $${te}\\ ^{\\circ}\\mathrm{C}$ et la température reste constante pendant l'ébullition. Données : éthanol ($0{,}79\\ \\mathrm{g\\cdot mL^{-1}}$ ; $78\\ ^{\\circ}\\mathrm{C}$), cyclohexane ($0{,}78\\ \\mathrm{g\\cdot mL^{-1}}$ ; $81\\ ^{\\circ}\\mathrm{C}$), acétone ($0{,}79\\ \\mathrm{g\\cdot mL^{-1}}$ ; $56\\ ^{\\circ}\\mathrm{C}$), eau ($1{,}00\\ \\mathrm{g\\cdot mL^{-1}}$ ; $100\\ ^{\\circ}\\mathrm{C}$).`,
      questions: [
        { texte: "Masse volumique du liquide en $\\mathrm{g\\cdot mL^{-1}}$ :", reponse: res(m / V, gmL), competence: "rho", correction: `$\\rho = \\dfrac{${sci(m, 3)}}{${V}} = ${sci(m / V, 2)}\\ \\mathrm{g\\cdot mL^{-1}}$.` },
        { texte: "Le palier de température indique que le liquide est :", reponse: qcmMelange("un corps pur", "un mélange"), competence: "identifier", correction: "La température reste constante pendant le changement d'état : c'est un corps pur." },
        { texte: "La masse volumique seule suffit-elle à l'identifier ?", reponse: qcmMelange("non, trois espèces ont une masse volumique proche", "oui, elle est unique"), competence: "identifier", correction: "Éthanol, cyclohexane et acétone ont des masses volumiques presque égales : il faut une autre propriété." },
        { texte: "Le liquide est :", reponse: qcmMelange(nom, ...["l'éthanol", "le cyclohexane", "l'acétone", "l'eau"].filter((x) => x !== nom)), competence: "identifier", correction: `La température d'ébullition $${te}\\ ^{\\circ}\\mathrm{C}$ correspond à ${nom}.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const H = entier(50, 70) / 10, hA = entier(10, 20) / 10, hB = entier(28, 40) / 10;
    const contient = choix(["A", "B", "AB"]);
    const tachesM = contient === "AB" ? "deux taches, à $" + sci(hA, 2) + "\\ \\mathrm{cm}$ et à $" + sci(hB, 2) + "\\ \\mathrm{cm}$" : "une seule tache, à $" + sci(contient === "A" ? hA : hB, 2) + "\\ \\mathrm{cm}$";
    return {
      titre: "Chromatographie d'un arôme",
      enonce: `On réalise une chromatographie sur couche mince. Dépôts : espèce de référence $A$, espèce de référence $B$, et un arôme $M$. Le front de l'éluant est à $${sci(H, 2)}\\ \\mathrm{cm}$ de la ligne de dépôt. $A$ donne une tache à $${sci(hA, 2)}\\ \\mathrm{cm}$, $B$ une tache à $${sci(hB, 2)}\\ \\mathrm{cm}$ ; $M$ donne ${tachesM}.`,
      questions: [
        { texte: "Rapport frontal de $A$ :", reponse: res(hA / H, ""), competence: "ccm", correction: `$R_f(A) = \\dfrac{${sci(hA, 2)}}{${sci(H, 2)}} = ${sci(hA / H, 2)}$.` },
        { texte: "Rapport frontal de $B$ :", reponse: res(hB / H, ""), competence: "ccm", correction: `$R_f(B) = \\dfrac{${sci(hB, 2)}}{${sci(H, 2)}} = ${sci(hB / H, 2)}$.` },
        { texte: "L'arôme $M$ contient :", reponse: qcmMelange(...{ A: ["seulement $A$", "seulement $B$", "$A$ et $B$"], B: ["seulement $B$", "seulement $A$", "$A$ et $B$"], AB: ["$A$ et $B$", "seulement $A$", "seulement $B$"] }[contient]), competence: "ccm", correction: "Une tache de $M$ à la même hauteur qu'une référence signale la même espèce." },
        { texte: "L'arôme $M$ est :", reponse: contient === "AB" ? qcmMelange("un mélange", "un corps pur", "on ne peut rien dire") : qcmMelange("peut-être un corps pur (une seule tache)", "forcément un mélange"), competence: "melanges", correction: contient === "AB" ? "Deux taches : au moins deux espèces, c'est un mélange." : "Une seule tache : cohérent avec un corps pur (d'autres espèces pourraient cependant ne pas être révélées)." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
