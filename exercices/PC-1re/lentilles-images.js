// Banque d'exercices interactifs : physique-chimie Première, Lentilles et images.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  lentille: { libelle: "Lentille mince convergente, distance focale et vergence", partie: "Cours", titre: "1. La lentille mince convergente" },
  conjugaison: { libelle: "Relation de conjugaison", partie: "Cours", titre: "3. Relation de conjugaison" },
  grandissement: { libelle: "Grandissement et taille de l'image", partie: "Cours", titre: "4. Grandissement et caractéristiques de l'image" },
  nature: { libelle: "Caractéristiques de l'image (réelle/virtuelle, droite/renversée)", partie: "Fiches méthodes", titre: "Caractériser une image" },
  oeil: { libelle: "Modèle de l'œil et accommodation", partie: "Cours", titre: "5. L'œil et l'appareil photographique" },
  methode: { libelle: "Déterminer la position et la taille d'une image", partie: "Fiches méthodes", titre: "Appliquer la relation de conjugaison" },
};

// Position de l'image (relation de conjugaison), toutes longueurs dans la même unité.
const conj = (OA, f) => 1 / (1 / f + 1 / OA);
// Objet réel : OA < 0, |OA| entre a·f et b·f (jamais au foyer).
const objet = (f, a, b) => -Math.round(f * (a + Math.random() * (b - a)));
const conjTex = "\\dfrac{1}{\\overline{OA'}} - \\dfrac{1}{\\overline{OA}} = \\dfrac{1}{f'}";

const automatismes = [
  () => {
    const C = choix([2, 4, 5, 8, 10, 20, 25, 50]);
    return { texte: `Une lentille convergente a une vergence $C = ${C}\\ \\delta$. Distance focale $f'$ (en cm) ?`, reponse: res(100 / C, U.cm), competence: "lentille", correction: `$f' = \\dfrac{1}{C} = ${sci(1 / C, 3)}\\ \\mathrm{m} = ${sci(100 / C, 3)}\\ \\mathrm{cm}$.` };
  },
  () => {
    const f = choix([2, 4, 5, 8, 10, 12.5, 20, 25, 40, 50]);
    return { texte: `Une lentille convergente a une distance focale $f' = ${sci(f, 3)}\\ \\mathrm{cm}$. Vergence $C$ (en dioptries) ?`, reponse: res(100 / f, "\\delta"), competence: "lentille", correction: `$C = \\dfrac{1}{f'} = \\dfrac{1}{${sci(f / 100, 3)}\\ \\mathrm{m}} = ${sci(100 / f, 3)}\\ \\delta$ ($f'$ en mètres).` };
  },
  () => {
    const f = entier(5, 20), OA = objet(f, 1.4, 4), OAp = conj(OA, f);
    return { texte: `Lentille convergente : $f' = ${f}\\ \\mathrm{cm}$, objet en $\\overline{OA} = ${OA}\\ \\mathrm{cm}$. Position de l'image $\\overline{OA'}$ ? ($${conjTex}$)`, reponse: res(OAp, U.cm), competence: "conjugaison", correction: `$\\dfrac{1}{\\overline{OA'}} = \\dfrac{1}{${f}} + \\dfrac{1}{${OA}}$, d'où $\\overline{OA'} = ${sci(OAp, 3)}\\ \\mathrm{cm}$.` };
  },
  () => {
    const OA = -entier(10, 60), OAp = entier(10, 60);
    return { texte: `Objet en $\\overline{OA} = ${OA}\\ \\mathrm{cm}$, image en $\\overline{OA'} = ${OAp}\\ \\mathrm{cm}$. Grandissement $\\gamma = \\dfrac{\\overline{OA'}}{\\overline{OA}}$ ?`, reponse: res(OAp / OA, ""), competence: "grandissement", correction: `$\\gamma = \\dfrac{${OAp}}{${OA}} = ${sci(OAp / OA, 3)}$ (négatif : image renversée).` };
  },
  () => {
    const AB = entier(1, 5), g = choix([-0.25, -0.5, -2, -3, -1.5, 2.5, 4]);
    return { texte: `Un objet de hauteur $\\overline{AB} = ${AB}\\ \\mathrm{cm}$ donne une image avec un grandissement $\\gamma = ${sci(g, 3)}$. Valeur algébrique $\\overline{A'B'}$ (en cm) ?`, reponse: res(g * AB, U.cm), competence: "grandissement", correction: `$\\overline{A'B'} = \\gamma\\,\\overline{AB} = ${sci(g, 3)} \\times ${AB} = ${sci(g * AB, 3)}\\ \\mathrm{cm}$.` };
  },
  () => {
    const OA = -entier(20, 80), OAp = entier(15, 60), f = 1 / (1 / OAp - 1 / OA);
    return { texte: `Sur un banc d'optique, un objet en $\\overline{OA} = ${OA}\\ \\mathrm{cm}$ donne une image nette sur l'écran en $\\overline{OA'} = ${OAp}\\ \\mathrm{cm}$. Distance focale $f'$ de la lentille ?`, reponse: res(f, U.cm), competence: "conjugaison", correction: `$\\dfrac{1}{f'} = \\dfrac{1}{${OAp}} - \\dfrac{1}{${OA}}$, d'où $f' = ${sci(f, 3)}\\ \\mathrm{cm}$.` };
  },
  () => {
    const dc = entier(25, 500), d = dc / 100, OAp = 1.7; // dc en cm
    const f = 1 / (1 / OAp + 1 / dc);
    return { texte: `Modèle de l'œil : cristallin–rétine $= 1{,}7\\ \\mathrm{cm}$. L'œil regarde un objet à $${sci(d, 3)}\\ \\mathrm{m}$. Distance focale $f'$ du cristallin (en cm) ?`, reponse: res(f, U.cm, { rel: 0.002, n: 4 }), competence: "oeil", correction: `$\\overline{OA'} = 1{,}7\\ \\mathrm{cm}$, $\\overline{OA} = ${-dc}\\ \\mathrm{cm}$ : $\\dfrac{1}{f'} = \\dfrac{1}{1{,}7} + \\dfrac{1}{${dc}}$, $f' = ${sci(f, 4)}\\ \\mathrm{cm}$.`, };
  },
  () => {
    const [t, b, c] = choix([
      ["Un objet réel placé avant le foyer objet $F$ (plus loin de la lentille) donne une image :", ["réelle et renversée", "virtuelle et droite", "réelle et droite"], "nature"],
      ["Un objet réel placé entre le foyer objet $F$ et la lentille donne une image :", ["virtuelle, droite et agrandie", "réelle et renversée", "virtuelle et renversée"], "nature"],
      ["Un grandissement $\\gamma < 0$ signifie que l'image est :", ["renversée", "droite", "virtuelle"], "grandissement"],
      ["Une image virtuelle :", ["ne peut pas être observée sur un écran", "se forme toujours sur un écran", "est toujours renversée"], "nature"],
      ["Dans le modèle de l'œil, l'écran représente :", ["la rétine", "le cristallin", "l'iris"], "oeil"],
      ["Dans le modèle de l'œil, la lentille convergente représente :", ["le cristallin (avec la cornée)", "la rétine", "la pupille"], "oeil"],
      ["Quand l'œil accommode sur un objet proche, la vergence du cristallin :", ["augmente", "diminue", "ne change pas"], "oeil"],
      ["Un objet très éloigné (à l'infini) donne une image située :", ["dans le plan focal image", "sur la lentille", "à l'infini"], "conjugaison"],
      ["Le rayon passant par le centre optique $O$ :", ["n'est pas dévié", "ressort parallèle à l'axe", "passe par le foyer image"], "lentille"],
      ["Un rayon incident parallèle à l'axe optique ressort :", ["en passant par le foyer image $F'$", "sans être dévié", "parallèle à l'axe"], "lentille"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, expl] = choix([
      ["Plus la distance focale d'une lentille est courte, plus sa vergence est grande.", true, "lentille", "$C = 1/f'$."],
      ["Pour un objet réel, $\\overline{OA}$ est négatif.", true, "conjugaison", "L'objet est avant la lentille, dans le sens opposé à la lumière."],
      ["Une image réelle donnée par une lentille convergente d'un objet réel est toujours droite.", false, "nature", "Elle est toujours renversée ($\\gamma < 0$)."],
      ["Si $|\\gamma| > 1$, l'image est plus grande que l'objet.", true, "grandissement", "$|\\overline{A'B'}| = |\\gamma|\\,|\\overline{AB}|$."],
      ["Pour faire la mise au point d'un appareil photo, on peut modifier la distance lentille–capteur.", true, "oeil", "Ou la distance focale (lentille à focale variable)."],
      ["L'œil fait la mise au point en déplaçant le cristallin par rapport à la rétine.", false, "oeil", "La distance cristallin–rétine est fixe : c'est la vergence du cristallin qui change (accommodation)."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: `${v ? "Vrai" : "Faux"} : ${expl}` };
  },
  () => {
    const f = entier(4, 10), OA = objet(f, 0.3, 0.8), OAp = conj(OA, f);
    return { texte: `Loupe : $f' = ${f}\\ \\mathrm{cm}$, objet en $\\overline{OA} = ${OA}\\ \\mathrm{cm}$ (entre $F$ et $O$). Position de l'image $\\overline{OA'}$ ? ($${conjTex}$)`, reponse: res(OAp, U.cm), competence: "conjugaison", correction: `$\\overline{OA'} = \\dfrac{1}{\\frac{1}{${f}} + \\frac{1}{${OA}}} = ${sci(OAp, 3)}\\ \\mathrm{cm}$ : négatif, l'image est virtuelle (du côté de l'objet).` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const f = choix([10, 12.5, 20, 25]), C = 100 / f, OA = -choix([30, 40, 50, 60, 75, 100]);
    const OAp = conj(OA, f);
    return {
      titre: "Image sur un écran",
      enonce: `Une lentille convergente de vergence $C = ${sci(C, 3)}\\ \\delta$ est placée sur un banc d'optique. Un objet lumineux est placé en $\\overline{OA} = ${OA}\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "Distance focale $f'$ (en cm) :", reponse: res(f, U.cm), competence: "lentille", correction: `$f' = 1/C = ${sci(f / 100, 3)}\\ \\mathrm{m} = ${sci(f, 3)}\\ \\mathrm{cm}$.` },
        { texte: `Position $\\overline{OA'}$ de l'écran pour obtenir une image nette ($${conjTex}$) :`, reponse: res(OAp, U.cm), competence: "conjugaison", correction: `$\\dfrac{1}{\\overline{OA'}} = \\dfrac{1}{${sci(f, 3)}} - \\dfrac{1}{${-OA}}$, $\\overline{OA'} = ${sci(OAp, 3)}\\ \\mathrm{cm}$.` },
        { texte: "L'image obtenue sur l'écran est :", reponse: qcmMelange("réelle et renversée", "virtuelle et droite", "réelle et droite"), competence: "nature", correction: "Image sur un écran : réelle ; objet au-delà du foyer : image renversée." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const f = entier(8, 20), OA = objet(f, 1.3, 3), AB = entier(1, 4);
    const OAp = conj(OA, f), g = OAp / OA;
    return {
      titre: "Taille d'une image",
      enonce: `Un objet $AB$ de hauteur $\\overline{AB} = ${AB}\\ \\mathrm{cm}$ est placé à $${-OA}\\ \\mathrm{cm}$ devant une lentille convergente de distance focale $${f}\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "$\\overline{OA'}$ (en cm) :", reponse: res(OAp, U.cm), competence: "conjugaison", correction: `$\\overline{OA} = ${OA}\\ \\mathrm{cm}$ ; $\\overline{OA'} = ${sci(OAp, 3)}\\ \\mathrm{cm}$.` },
        { texte: "Grandissement $\\gamma$ :", reponse: res(g, ""), competence: "grandissement", correction: `$\\gamma = \\dfrac{\\overline{OA'}}{\\overline{OA}} = ${sci(g, 3)}$.` },
        { texte: "$\\overline{A'B'}$ (en cm) :", reponse: res(g * AB, U.cm), competence: "methode", correction: `$\\overline{A'B'} = \\gamma\\,\\overline{AB} = ${sci(g * AB, 3)}\\ \\mathrm{cm}$.` },
        { texte: "L'image est :", reponse: qcmMelange(Math.abs(g) > 1 ? "renversée et agrandie" : "renversée et réduite", Math.abs(g) > 1 ? "renversée et réduite" : "renversée et agrandie", "droite et agrandie", "droite et réduite"), competence: "nature", correction: `$\\gamma = ${sci(g, 3)}$ : négatif donc renversée, $|\\gamma| ${Math.abs(g) > 1 ? ">" : "<"} 1$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const f = entier(5, 10), OA = objet(f, 0.4, 0.8), AB = entier(2, 8); // AB en mm
    const OAp = conj(OA, f), g = OAp / OA;
    return {
      titre: "Observer un timbre à la loupe",
      enonce: `Un philatéliste observe un détail de $${AB}\\ \\mathrm{mm}$ d'un timbre avec une loupe de distance focale $${f}\\ \\mathrm{cm}$. Le timbre est à $${-OA}\\ \\mathrm{cm}$ de la loupe.`,
      questions: [
        { texte: "$\\overline{OA'}$ (en cm) :", reponse: res(OAp, U.cm), competence: "conjugaison", correction: `$\\overline{OA'} = \\dfrac{1}{\\frac{1}{${f}} + \\frac{1}{${OA}}} = ${sci(OAp, 3)}\\ \\mathrm{cm}$.` },
        { texte: "L'image est :", reponse: qcmMelange("virtuelle et droite", "réelle et renversée", "réelle et droite", "virtuelle et renversée"), competence: "nature", correction: "$\\overline{OA'} < 0$ : image du même côté que l'objet, virtuelle ; $\\gamma > 0$ : droite." },
        { texte: "Grandissement $\\gamma$ :", reponse: res(g, ""), competence: "grandissement", correction: `$\\gamma = \\dfrac{${sci(OAp, 3)}}{${OA}} = ${sci(g, 3)}$.` },
        { texte: "Taille de l'image du détail (en mm) :", reponse: res(g * AB, U.mm), competence: "methode", correction: `$${sci(g, 3)} \\times ${AB} = ${sci(g * AB, 3)}\\ \\mathrm{mm}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const d1 = entier(30, 60) / 100; // m
    const C1 = 1 / 0.017 + 1 / d1, Cinf = 1 / 0.017;
    return {
      titre: "Accommodation de l'œil",
      enonce: `On modélise l'œil par une lentille convergente (cristallin) et un écran (rétine) placé à $1{,}7\\ \\mathrm{cm}$ derrière elle. L'œil observe d'abord une étoile, puis lit un livre placé à $${sci(d1 * 100, 2)}\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "Vergence du cristallin pour voir l'étoile nettement (en δ) :", reponse: res(Cinf, "\\delta"), competence: "oeil", correction: `Objet à l'infini : image au foyer, $f' = 1{,}7\\ \\mathrm{cm}$, $C = \\dfrac{1}{0{,}017} = ${sci(Cinf, 3)}\\ \\delta$.` },
        { texte: "Vergence du cristallin pour lire le livre (en δ) :", reponse: res(C1, "\\delta", { rel: 0.005, n: 4 }), competence: "conjugaison", correction: `$C = \\dfrac{1}{\\overline{OA'}} - \\dfrac{1}{\\overline{OA}} = \\dfrac{1}{0{,}017} + \\dfrac{1}{${sci(d1, 2)}} = ${sci(C1, 4)}\\ \\delta$.` },
        { texte: "Variation de vergence nécessaire (en δ) :", reponse: res(C1 - Cinf, "\\delta"), competence: "oeil", correction: `$\\Delta C = \\dfrac{1}{${sci(d1, 2)}} = ${sci(C1 - Cinf, 3)}\\ \\delta$.` },
        { texte: "Pour lire, le cristallin devient :", reponse: qcmMelange("plus bombé (plus convergent)", "plus plat (moins convergent)", "plus éloigné de la rétine"), competence: "oeil", correction: "La vergence augmente : le cristallin se bombe (accommodation)." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const f = choix([35, 50, 85]), D = entier(15, 60) / 10, H = entier(150, 190) / 100; // mm, m, m
    const OA = -D * 1000, OAp = conj(OA, f), g = OAp / OA, hImg = g * H * 1000;
    const capteur = 24;
    return {
      titre: "Mise au point d'un appareil photo",
      enonce: `L'objectif d'un appareil photo est modélisé par une lentille convergente de focale $f' = ${f}\\ \\mathrm{mm}$. On photographie une personne de $${sci(H, 3)}\\ \\mathrm{m}$ placée à $${sci(D, 2)}\\ \\mathrm{m}$. Le capteur mesure $${capteur}\\ \\mathrm{mm}$ de haut.`,
      questions: [
        { texte: "Distance objectif–capteur $\\overline{OA'}$ pour une image nette (en mm) :", reponse: res(OAp, U.mm, { rel: 0.002, n: 4 }), competence: "conjugaison", correction: `$\\overline{OA} = ${OA}\\ \\mathrm{mm}$ : $\\overline{OA'} = \\dfrac{1}{\\frac{1}{${f}} - \\frac{1}{${-OA}}} = ${sci(OAp, 4)}\\ \\mathrm{mm}$.` },
        { texte: "De combien faut-il avancer l'objectif par rapport au réglage « infini » (en mm) ?", reponse: res(OAp - f, U.mm, { rel: 0.03 }), competence: "methode", correction: `Réglage infini : capteur au foyer, à $${f}\\ \\mathrm{mm}$. Déplacement : $${sci(OAp, 4)} - ${f} = ${sci(OAp - f, 3)}\\ \\mathrm{mm}$.` },
        { texte: "Hauteur de l'image de la personne sur le capteur (valeur absolue, en mm) :", reponse: res(Math.abs(hImg), U.mm), competence: "grandissement", correction: `$\\gamma = \\dfrac{\\overline{OA'}}{\\overline{OA}} = ${sci(g, 3)}$ ; $|A'B'| = |\\gamma| \\times ${sci(H * 1000, 4)}\\ \\mathrm{mm} = ${sci(Math.abs(hImg), 3)}\\ \\mathrm{mm}$.` },
        { texte: "Affirmation : la personne entière tient sur la hauteur du capteur.", reponse: vraiFaux(Math.abs(hImg) <= capteur), competence: "methode", correction: `$${sci(Math.abs(hImg), 3)}\\ \\mathrm{mm}$ ${Math.abs(hImg) <= capteur ? "≤" : ">"} $${capteur}\\ \\mathrm{mm}$ : ${Math.abs(hImg) <= capteur ? "oui (Vrai)" : "non (Faux)"}.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
