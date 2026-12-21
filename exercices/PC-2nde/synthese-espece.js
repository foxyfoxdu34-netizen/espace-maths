// Banque d'exercices interactifs : physique-chimie Seconde, Synthèse d'une espèce chimique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  naturelle: { libelle: "Espèce naturelle, synthétique, artificielle", partie: "Cours", titre: "1. Espèces naturelles et espèces synthétiques" },
  reflux: { libelle: "Montage à reflux", partie: "Fiches méthodes", titre: "Réaliser et légender un montage à reflux" },
  protocole: { libelle: "Étapes d'une synthèse, quantités de réactifs", partie: "Cours", titre: "2. Principe d'une synthèse" },
  identifier: { libelle: "Identifier le produit (CCM, température de fusion)", partie: "Fiches méthodes", titre: "Établir qu'une espèce synthétisée est identique à l'espèce naturelle" },
};

// Arômes et parfums : [nom, odeur, Tfus ou Teb]
const AROMES = [["l'éthanoate d'isoamyle", "banane"], ["l'éthanoate de benzyle", "jasmin"], ["le butanoate d'éthyle", "ananas"], ["la vanilline", "vanille"], ["l'éthanoate d'octyle", "orange"]];
const gmL = "\\mathrm{g\\cdot mL^{-1}}";

const automatismes = [
  () => {
    const [t, b, c] = choix([
      ["Une espèce chimique synthétique identique à une espèce naturelle :", ["a exactement les mêmes propriétés", "est moins pure par nature", "a une formule différente"], "naturelle"],
      ["Une espèce artificielle est une espèce :", ["synthétisée qui n'existe pas dans la nature", "extraite d'une plante", "naturelle purifiée"], "naturelle"],
      ["Le chauffage dans un montage à reflux sert à :", ["accélérer la transformation", "séparer les produits", "refroidir le mélange"], "reflux"],
      ["Le réfrigérant à boules d'un montage à reflux sert à :", ["condenser les vapeurs pour qu'elles retombent dans le ballon", "accélérer la réaction", "filtrer le mélange"], "reflux"],
      ["Dans le réfrigérant, l'eau froide entre :", ["par le bas", "par le haut", "par le côté du ballon"], "reflux"],
      ["Les grains de pierre ponce dans le ballon servent à :", ["régulariser l'ébullition", "catalyser la réaction", "colorer le mélange"], "reflux"],
      ["Pour comparer l'espèce synthétisée à l'espèce naturelle, on peut réaliser :", ["une chromatographie sur couche mince", "une dilution", "une combustion"], "identifier"],
      ["Avantage d'une synthèse par rapport à une extraction :", ["produire en grande quantité à moindre coût", "obtenir une espèce différente", "ne jamais utiliser de réactifs"], "naturelle"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [nom, od] = choix(AROMES);
    return { texte: `${nom[0].toUpperCase() + nom.slice(1)}, à odeur de ${od}, est fabriqué au laboratoire. Si on le compare à celui extrait du fruit (ou de la fleur) :`, reponse: qcmMelange("c'est la même espèce chimique", "c'est une espèce différente", "l'espèce synthétique est toxique par nature"), competence: "naturelle", correction: "Une espèce synthétique identique à l'espèce naturelle a la même formule et les mêmes propriétés." };
  },
  () => {
    const V = entier(5, 30), [nom, r] = choix([["d'acide éthanoïque", 1.05], ["d'alcool isoamylique", 0.81], ["d'éthanol", 0.79], ["d'alcool benzylique", 1.04]]);
    return { texte: `On prélève $${V}{,}0\\ \\mathrm{mL}$ ${nom} ($\\rho = ${sci(r, 3)}\\ \\mathrm{g\\cdot mL^{-1}}$). Masse prélevée ?`, reponse: res(r * V, U.g), competence: "protocole", correction: `$m = \\rho V = ${sci(r, 3)} \\times ${V} = ${sci(r * V, 3)}\\ \\mathrm{g}$.` };
  },
  () => {
    const m = entier(5, 30), r = choix([0.81, 0.87, 1.04, 1.05]);
    return { texte: `Volume à prélever pour obtenir $${m}\\ \\mathrm{g}$ d'un liquide de masse volumique $${sci(r, 3)}\\ \\mathrm{g\\cdot mL^{-1}}$ ?`, reponse: res(m / r, U.mL), competence: "protocole", correction: `$V = \\dfrac{m}{\\rho} = \\dfrac{${m}}{${sci(r, 3)}} = ${sci(m / r, 3)}\\ \\mathrm{mL}$.` };
  },
  () => {
    const H = entier(50, 80) / 10, h = entier(10, Math.round(H * 10) - 5) / 10;
    return { texte: `Sur une CCM, le front de l'éluant est à $${sci(H, 2)}\\ \\mathrm{cm}$ et la tache du produit à $${sci(h, 2)}\\ \\mathrm{cm}$ de la ligne de dépôt. Rapport frontal ?`, reponse: res(h / H, ""), competence: "identifier", correction: `$R_f = \\dfrac{${sci(h, 2)}}{${sci(H, 2)}} = ${sci(h / H, 2)}$.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Un montage à reflux permet de chauffer sans perte de matière.", true, "reflux", "Vrai : les vapeurs sont condensées et retombent dans le ballon."],
      ["Une espèce synthétisée est toujours différente de l'espèce naturelle.", false, "naturelle", "Faux : elle peut être identique (même formule, mêmes propriétés)."],
      ["Si le produit synthétisé et l'espèce naturelle donnent des taches à la même hauteur en CCM, ils sont sans doute identiques.", true, "identifier", "Vrai (même éluant, même plaque)."],
      ["Un produit pur fond à une température bien précise.", true, "identifier", "Vrai : la mesure de la température de fusion (banc Kofler) permet de l'identifier."],
      ["On bouche le haut du réfrigérant pendant le chauffage à reflux.", false, "reflux", "Faux : il doit rester ouvert pour éviter une surpression."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
  () => {
    const [t, b] = choix([
      ["Première étape d'une synthèse :", ["la transformation (réaction) des réactifs", "l'identification du produit", "la purification"]],
      ["Dernière étape d'une synthèse :", ["l'identification (analyse) du produit", "le chauffage", "le mélange des réactifs"]],
      ["Pour manipuler un acide concentré, on porte :", ["des lunettes, une blouse et des gants", "seulement une blouse", "aucune protection"]],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: "protocole", correction: `Réponse : ${b[0]}.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    return {
      titre: "Le montage à reflux",
      enonce: "On synthétise un arôme en chauffant un mélange de réactifs dans un ballon surmonté d'un réfrigérant à boules (montage à reflux).",
      questions: [
        { texte: "Rôle du chauffage :", reponse: qcmMelange("accélérer la transformation", "évaporer le produit", "refroidir le mélange"), competence: "reflux", correction: "La température élevée rend la transformation plus rapide." },
        { texte: "Rôle du réfrigérant :", reponse: qcmMelange("condenser les vapeurs (pas de perte de matière)", "chauffer le mélange", "mesurer la température"), competence: "reflux", correction: "Les vapeurs se liquéfient au contact des parois froides et retombent dans le ballon." },
        { texte: "L'eau froide circule dans le réfrigérant :", reponse: qcmMelange("du bas vers le haut", "du haut vers le bas"), competence: "reflux", correction: "Entrée en bas pour que le réfrigérant reste plein d'eau." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const V1 = entier(10, 20), V2 = entier(15, 25), r1 = 0.81, r2 = 1.05;
    return {
      titre: "Synthèse de l'arôme de banane",
      enonce: `On mélange $${V1}{,}0\\ \\mathrm{mL}$ d'alcool isoamylique ($\\rho = 0{,}81\\ \\mathrm{g\\cdot mL^{-1}}$) et $${V2}{,}0\\ \\mathrm{mL}$ d'acide éthanoïque ($\\rho = 1{,}05\\ \\mathrm{g\\cdot mL^{-1}}$), puis on chauffe à reflux.`,
      questions: [
        { texte: "Masse d'alcool isoamylique :", reponse: res(V1 * r1, U.g), competence: "protocole", correction: `$m = 0{,}81 \\times ${V1} = ${sci(V1 * r1, 3)}\\ \\mathrm{g}$.` },
        { texte: "Masse d'acide éthanoïque :", reponse: res(V2 * r2, U.g), competence: "protocole", correction: `$m = 1{,}05 \\times ${V2} = ${sci(V2 * r2, 3)}\\ \\mathrm{g}$.` },
        { texte: "L'arôme obtenu, s'il est pur, comparé à celui de la banane :", reponse: qcmMelange("est la même espèce chimique", "est une espèce artificielle", "est un mélange"), competence: "naturelle", correction: "L'éthanoate d'isoamyle existe dans la banane : l'espèce synthétisée lui est identique." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const H = entier(50, 70) / 10, hP = entier(25, 40) / 10, hR = entier(8, 15) / 10;
    const pur = choix([true, false]);
    return {
      titre: "Analyser le produit par CCM",
      enonce: `On dépose sur une plaque : le produit synthétisé $P$, l'arôme naturel $N$ et un réactif $R$. Après élution (front à $${sci(H, 2)}\\ \\mathrm{cm}$), $N$ donne une tache à $${sci(hP, 2)}\\ \\mathrm{cm}$, $R$ une tache à $${sci(hR, 2)}\\ \\mathrm{cm}$, et $P$ ${pur ? "une seule tache" : "deux taches"}, à $${sci(hP, 2)}\\ \\mathrm{cm}$${pur ? "" : ` et à $${sci(hR, 2)}\\ \\mathrm{cm}$`}.`,
      questions: [
        { texte: "Rapport frontal de l'arôme naturel :", reponse: res(hP / H, ""), competence: "identifier", correction: `$R_f = \\dfrac{${sci(hP, 2)}}{${sci(H, 2)}} = ${sci(hP / H, 2)}$.` },
        { texte: "Le produit contient l'espèce de l'arôme naturel :", reponse: qcmMelange("oui", "non"), competence: "identifier", correction: "Une tache de $P$ est à la même hauteur que celle de $N$." },
        { texte: "Le produit est :", reponse: pur ? qcmMelange("pur (une seule tache)", "un mélange contenant encore le réactif") : qcmMelange("un mélange contenant encore le réactif", "pur (une seule tache)"), competence: "identifier", correction: pur ? "Une seule tache : pas de réactif détecté." : "La seconde tache est à la hauteur de $R$ : il reste du réactif, le produit doit être purifié." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const Tf = choix([[81, "vanilline"], [122, "acide benzoïque"], [136, "aspirine"]]), dT = choix([0, 0, -8, -12]);
    return {
      titre: "Banc Kofler",
      enonce: `On synthétise de la ${Tf[1]} (température de fusion tabulée $${Tf[0]}\\ ^{\\circ}\\mathrm{C}$). Sur le banc Kofler, le solide obtenu fond à $${Tf[0] + dT}\\ ^{\\circ}\\mathrm{C}$.`,
      questions: [
        { texte: "Écart entre la valeur mesurée et la valeur tabulée (en °C) :", reponse: res(Math.abs(dT), "^{\\circ}\\mathrm{C}", { abs: 0.5 }), competence: "identifier", correction: `$|${Tf[0] + dT} - ${Tf[0]}| = ${Math.abs(dT)}\\ ^{\\circ}\\mathrm{C}$.` },
        { texte: "Conclusion :", reponse: dT === 0 ? qcmMelange("le solide est probablement pur", "le solide contient des impuretés") : qcmMelange("le solide contient des impuretés", "le solide est probablement pur"), competence: "identifier", correction: dT === 0 ? "La température mesurée correspond à la valeur tabulée." : "Les impuretés abaissent la température de fusion : il faut purifier le produit." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const mN = entier(2, 6), mP = entier(20, 60), prixN = entier(10, 40) * 100, prixS = entier(5, 30);
    return {
      titre: "Extraire ou synthétiser ?",
      enonce: `Pour obtenir $1\\ \\mathrm{g}$ de vanilline naturelle, il faut environ $${mN * 10}\\ \\mathrm{g}$ de gousses de vanille ; la vanilline naturelle coûte environ $${prixN}$ € le kilogramme, la vanilline de synthèse environ $${prixS}$ € le kilogramme. Une usine a besoin de $${mP}$ tonnes de vanilline par an.`,
      questions: [
        { texte: "Masse de gousses nécessaire pour cette production, en tonnes :", reponse: res(mP * mN * 10, "\\text{t}"), competence: "naturelle", correction: `$${mP} \\times ${mN * 10} = ${mP * mN * 10}\\ \\text{t}$ de gousses.` },
        { texte: "Rapport entre le prix de la vanilline naturelle et celui de la synthétique :", reponse: res(prixN / prixS, ""), competence: "naturelle", correction: `$\\dfrac{${prixN}}{${prixS}} = ${sci(prixN / prixS, 3)}$.` },
        { texte: "La vanilline de synthèse est :", reponse: qcmMelange("la même espèce chimique que la vanilline naturelle", "une espèce artificielle", "un mélange de plusieurs espèces"), competence: "naturelle", correction: "Même formule, mêmes propriétés : c'est une espèce synthétique identique à l'espèce naturelle." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
