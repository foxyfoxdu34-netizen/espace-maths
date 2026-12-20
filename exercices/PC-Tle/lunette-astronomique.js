// Banque d'exercices interactifs : physique-chimie Terminale, Lunette astronomique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  lentille: { libelle: "Lentille mince convergente (rappels)", partie: "Cours", titre: "1. Rappels sur la lentille mince convergente" },
  modele: { libelle: "Modèle de la lunette afocale (objectif, oculaire)", partie: "Cours", titre: "2. Modèle de la lunette astronomique" },
  grossissement: { libelle: "Grossissement d'une lunette", partie: "Cours", titre: "3. Grossissement" },
  commerciale: { libelle: "Données d'une lunette commerciale", partie: "Cours", titre: "4. Données d'une lunette commerciale" },
  faisceau: { libelle: "Tracer la marche d'un faisceau", partie: "Fiches méthodes", titre: "Tracer la marche d'un faisceau dans une lunette afocale" },
  calcul: { libelle: "Calculer un grossissement ou une taille d'image", partie: "Fiches méthodes", titre: "Calculer un grossissement ou une taille d'image" },
};

const automatismes = [
  () => {
    const f1 = entier(40, 200) * 10, f2 = choix([5, 10, 12.5, 20, 25]);
    return { texte: `Lunette afocale : $f'_1 = ${f1}\\ \\mathrm{mm}$ (objectif), $f'_2 = ${sci(f2, 3)}\\ \\mathrm{mm}$ (oculaire). Grossissement $G = f'_1/f'_2$ ?`, reponse: res(f1 / f2, ""), competence: "grossissement", correction: `$G = \\dfrac{${f1}}{${sci(f2, 3)}} = ${sci(f1 / f2, 3)}$.` };
  },
  () => {
    const f1 = entier(40, 200) * 10, f2 = choix([5, 10, 20, 25]);
    return { texte: `Lunette afocale : $f'_1 = ${f1}\\ \\mathrm{mm}$, $f'_2 = ${f2}\\ \\mathrm{mm}$. Distance entre l'objectif et l'oculaire (en mm) ?`, reponse: res(f1 + f2, U.mm), competence: "modele", correction: `Afocale : $F'_1 = F_2$, donc $O_1O_2 = f'_1 + f'_2 = ${f1 + f2}\\ \\mathrm{mm}$.` };
  },
  () => {
    const C = choix([1, 2, 4, 5, 10, 20]);
    return { texte: `Une lentille a une vergence $C = ${C}\\ \\delta$. Distance focale (en cm) ?`, reponse: res(100 / C, U.cm), competence: "lentille", correction: `$f' = 1/C = ${sci(1 / C, 3)}\\ \\mathrm{m} = ${sci(100 / C, 3)}\\ \\mathrm{cm}$.` };
  },
  () => {
    const G = entier(20, 200), a = entier(1, 30) / 10000;
    return { texte: `Un astre est vu à l'œil nu sous un angle $\\alpha = ${sci(a, 2)}\\ \\mathrm{rad}$. Angle $\\alpha'$ sous lequel on le voit dans une lunette de grossissement $${G}$ ?`, reponse: res(G * a, U.rad), competence: "calcul", correction: `$\\alpha' = G\\alpha = ${sci(G * a, 3)}\\ \\mathrm{rad}$.` };
  },
  () => {
    const f1 = entier(50, 200) / 100, a = entier(10, 90) / 10000;
    return { texte: `Objectif de focale $f'_1 = ${sci(f1, 2)}\\ \\mathrm{m}$, astre vu sous $\\alpha = ${sci(a, 2)}\\ \\mathrm{rad}$. Taille de l'image intermédiaire $A_1B_1 \\approx f'_1\\alpha$ (en mm) ?`, reponse: res(f1 * a * 1000, U.mm), competence: "calcul", correction: `$A_1B_1 = ${sci(f1, 2)} \\times ${sci(a, 2)} = ${sci(f1 * a * 1000, 3)}\\ \\mathrm{mm}$.` };
  },
  () => {
    const OA = -entier(20, 100), f = entier(5, 15);
    const OAp = 1 / (1 / f + 1 / OA);
    return { texte: `Lentille de focale $f' = ${f}\\ \\mathrm{cm}$, objet en $\\overline{OA} = ${OA}\\ \\mathrm{cm}$. Position de l'image $\\overline{OA'}$ ($\\frac{1}{\\overline{OA'}} - \\frac{1}{\\overline{OA}} = \\frac{1}{f'}$) ?`, reponse: res(OAp, U.cm), competence: "lentille", correction: `$\\overline{OA'} = ${sci(OAp, 3)}\\ \\mathrm{cm}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Dans une lunette afocale, le foyer image de l'objectif est confondu avec :", ["le foyer objet de l'oculaire", "le foyer image de l'oculaire", "le centre de l'oculaire"], "modele"],
      ["Un objet à l'infini donne, à travers une lunette afocale, une image :", ["à l'infini", "dans le plan focal de l'oculaire", "sur l'objectif"], "faisceau"],
      ["L'image intermédiaire se forme :", ["dans le plan focal image de l'objectif", "sur l'oculaire", "à l'infini"], "faisceau"],
      ["Pour augmenter le grossissement, on choisit un oculaire de focale :", ["plus courte", "plus longue", "égale à celle de l'objectif"], "grossissement"],
      ["Un oculaire « 10 mm » sur une lunette « 900 mm » donne un grossissement de :", ["90", "9", "900", "10"], "commerciale"],
      ["Un objectif de grand diamètre permet surtout de :", ["recueillir plus de lumière", "grossir davantage", "raccourcir la lunette"], "commerciale"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, w] = choix([
      ["Une lunette astronomique donne une image renversée.", true],
      ["L'objectif d'une lunette a une focale plus courte que l'oculaire.", false],
      ["Le grossissement est le rapport α'/α des angles sous lesquels on voit l'objet avec et sans l'instrument.", true],
    ]);
    return { texte: t, reponse: vraiFaux(w), competence: /grossissement/.test(t) ? "grossissement" : "modele", correction: w ? "Vrai." : "Faux : l'objectif a une grande focale, l'oculaire une petite." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const f1 = choix([700, 900, 1000, 1200]), f2 = choix([6, 10, 20, 25]);
    return {
      titre: "Lunette commerciale",
      enonce: `Une lunette porte les indications « F = ${f1} mm », livrée avec un oculaire « ${f2} mm ».`,
      questions: [
        { texte: "Grossissement :", reponse: res(f1 / f2, ""), competence: "commerciale", correction: `$G = ${f1}/${f2} = ${sci(f1 / f2, 3)}$.` },
        { texte: "Longueur minimale du tube (mm) :", reponse: res(f1 + f2, U.mm), competence: "modele", correction: `$f'_1 + f'_2 = ${f1 + f2}\\ \\mathrm{mm}$.` },
        { texte: "L'image vue dans l'oculaire est :", reponse: qcmMelange("renversée", "droite"), competence: "faisceau", correction: "L'objectif donne une image intermédiaire renversée, que l'oculaire ne retourne pas." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const f1 = entier(60, 120) / 100, f2 = entier(1, 5) / 100, a = 9.3e-3; // Lune
    const G = f1 / f2;
    return {
      titre: "Observer la Lune",
      enonce: `La Lune est vue à l'œil nu sous un angle $\\alpha = 9{,}3 \\times 10^{-3}\\ \\mathrm{rad}$. On l'observe avec une lunette afocale : $f'_1 = ${sci(f1, 2)}\\ \\mathrm{m}$, $f'_2 = ${sci(f2 * 100, 1)}\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "Diamètre de l'image intermédiaire (mm) :", reponse: res(f1 * a * 1000, U.mm), competence: "calcul", correction: `$A_1B_1 = f'_1\\alpha = ${sci(f1 * a * 1000, 3)}\\ \\mathrm{mm}$.` },
        { texte: "Grossissement :", reponse: res(G, ""), competence: "grossissement", correction: `$G = f'_1/f'_2 = ${sci(G, 3)}$.` },
        { texte: "Angle sous lequel on voit la Lune dans la lunette (rad) :", reponse: res(G * a, U.rad), competence: "calcul", correction: `$\\alpha' = G\\alpha = ${sci(G * a, 3)}\\ \\mathrm{rad}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const f1 = choix([500, 800, 1000]), f2 = choix([10, 20, 25]);
    return {
      titre: "Établir le grossissement",
      enonce: `Dans une lunette afocale ($f'_1 = ${f1}\\ \\mathrm{mm}$, $f'_2 = ${f2}\\ \\mathrm{mm}$), l'image intermédiaire $A_1B_1$ se forme dans le plan focal commun. Pour de petits angles : $\\alpha \\approx \\dfrac{A_1B_1}{f'_1}$ et $\\alpha' \\approx \\dfrac{A_1B_1}{f'_2}$.`,
      questions: [
        { texte: "Expression du grossissement :", reponse: qcmMelange("$G = f'_1/f'_2$", "$G = f'_2/f'_1$", "$G = f'_1 f'_2$", "$G = f'_1 + f'_2$"), competence: "grossissement", correction: "$G = \\dfrac{\\alpha'}{\\alpha} = \\dfrac{A_1B_1/f'_2}{A_1B_1/f'_1} = \\dfrac{f'_1}{f'_2}$." },
        { texte: "Valeur de $G$ :", reponse: res(f1 / f2, ""), competence: "grossissement", correction: `$G = ${sci(f1 / f2, 3)}$.` },
        { texte: "Si l'on remplace l'oculaire par un oculaire de focale double, $G$ est :", reponse: qcmMelange("divisé par 2", "multiplié par 2", "inchangé"), competence: "grossissement", correction: "$G$ est inversement proportionnel à $f'_2$." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const f1 = entier(50, 150) / 100, OA = -entier(10, 50);
    const f = f1 * 100;
    return {
      titre: "Rappels : conjugaison avec une lentille",
      enonce: `On teste l'objectif d'une lunette ($f' = ${sci(f, 3)}\\ \\mathrm{cm}$) au laboratoire avec un objet très éloigné puis avec un objet à $${-OA}\\ \\mathrm{m}$.`,
      questions: [
        { texte: "Pour l'objet très éloigné, l'image est à (en cm de la lentille) :", reponse: res(f, U.cm), competence: "lentille", correction: `Objet à l'infini : l'image est dans le plan focal, à $${sci(f, 3)}\\ \\mathrm{cm}$.` },
        { texte: `Pour l'objet à $${-OA}\\ \\mathrm{m}$, $\\overline{OA'}$ (cm) :`, reponse: res(1 / (1 / f + 1 / (OA * 100)), U.cm), competence: "lentille", correction: `$\\dfrac{1}{\\overline{OA'}} = \\dfrac{1}{f'} + \\dfrac{1}{\\overline{OA}}$ avec $\\overline{OA} = ${OA * 100}\\ \\mathrm{cm}$ : $\\overline{OA'} = ${sci(1 / (1 / f + 1 / (OA * 100)), 4)}\\ \\mathrm{cm}$.` },
        { texte: "Pour un astre, on peut considérer l'objet :", reponse: qcmMelange("à l'infini", "dans le plan focal objet", "sur la lentille"), competence: "modele", correction: "Les astres sont si loin que les rayons arrivent parallèles : objet à l'infini." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const f1 = choix([900, 1200, 1500]), D = choix([70, 90, 102, 127]), f2 = choix([6, 9, 12, 25]);
    const G = f1 / f2, d = D / G;
    return {
      titre: "Choisir un oculaire",
      enonce: `Un télescope réfracteur a un objectif de diamètre $${D}\\ \\mathrm{mm}$ et de focale $${f1}\\ \\mathrm{mm}$. On utilise un oculaire de $${f2}\\ \\mathrm{mm}$. Le faisceau qui sort de l'oculaire (pupille de sortie) a un diamètre $d = D/G$.`,
      questions: [
        { texte: "Grossissement :", reponse: res(G, ""), competence: "grossissement", correction: `$G = ${f1}/${f2} = ${sci(G, 3)}$.` },
        { texte: "Diamètre de la pupille de sortie (mm) :", reponse: res(d, U.mm), competence: "commerciale", correction: `$d = ${D}/${sci(G, 3)} = ${sci(d, 3)}\\ \\mathrm{mm}$.` },
        { texte: "Grossissement maximal utile, estimé à $2D$ (D en mm) :", reponse: res(2 * D, ""), competence: "commerciale", correction: `$2 \\times ${D} = ${2 * D}$ ; ${G > 2 * D ? "l'oculaire choisi dépasse cette limite : image floue" : "l'oculaire choisi reste en dessous de cette limite"}.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
