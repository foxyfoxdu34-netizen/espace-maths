// Banque d'exercices interactifs : physique-chimie Seconde, Lentilles et vision.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  lentille: { libelle: "Lentille mince convergente", partie: "Cours", titre: "1. Lentilles minces convergentes" },
  foyers: { libelle: "Foyers et distance focale", partie: "Cours", titre: "2. Foyers et distance focale" },
  rayons: { libelle: "Les trois rayons particuliers", partie: "Cours", titre: "3. Les trois rayons particuliers" },
  image: { libelle: "Construire l'image d'un objet", partie: "Fiches méthodes", titre: "Construire l'image d'un objet par une lentille convergente" },
  grandissement: { libelle: "Grandissement et Thalès", partie: "Fiches méthodes", titre: "Calculer un grandissement ou une taille d'image avec Thalès" },
  oeil: { libelle: "Modèle de l'œil réduit", partie: "Fiches méthodes", titre: "Modéliser l'œil par l'œil réduit" },
};
// Position de l'image réelle (distances positives, objet avant F) — sert à générer des données « lues sur la construction »
const image = (OA, f) => (f * OA) / (OA - f);

const automatismes = [
  () => {
    const AB = entier(1, 50) / 10, AB2 = entier(1, 80) / 10;
    return { texte: `Un objet de $${sci(AB, 2)}\\ \\mathrm{cm}$ donne une image de $${sci(AB2, 2)}\\ \\mathrm{cm}$. Grandissement $\\gamma = \\dfrac{A'B'}{AB}$ ?`, reponse: res(AB2 / AB, ""), competence: "grandissement", correction: `$\\gamma = \\dfrac{${sci(AB2, 2)}}{${sci(AB, 2)}} = ${sci(AB2 / AB, 3)}$.` };
  },
  () => {
    const f = entier(2, 10), OA = f + entier(1, 3 * f), OA2 = image(OA, f), AB = entier(1, 4);
    return { texte: `La construction donne $OA = ${OA}\\ \\mathrm{cm}$ et $OA' = ${sci(OA2, 3)}\\ \\mathrm{cm}$ pour un objet $AB = ${AB}{,}0\\ \\mathrm{cm}$. Taille de l'image ?`, reponse: res(AB * OA2 / OA, U.cm), competence: "grandissement", correction: `Thalès : $A'B' = AB \\times \\dfrac{OA'}{OA} = ${AB} \\times \\dfrac{${sci(OA2, 3)}}{${OA}} = ${sci(AB * OA2 / OA, 3)}\\ \\mathrm{cm}$.` };
  },
  () => {
    const f = choix([2, 4, 5, 10, 20, 50]);
    return { texte: `Une lentille convergente a une distance focale $f' = ${f}\\ \\mathrm{cm}$. Distance entre ses deux foyers $F$ et $F'$ ?`, reponse: res(2 * f, U.cm), competence: "foyers", correction: `$F$ et $F'$ sont symétriques par rapport à $O$ : $FF' = 2f' = ${2 * f}\\ \\mathrm{cm}$.` };
  },
  () => {
    const f = choix([2, 4, 5, 10, 20]), OA = choix([1.5, 2, 3]) * f;
    const cas = OA > 2 * f ? "plus petite que l'objet" : OA === 2 * f ? "de même taille que l'objet" : "plus grande que l'objet";
    return { texte: `Un objet est placé à $${sci(OA, 3)}\\ \\mathrm{cm}$ d'une lentille de distance focale $${f}\\ \\mathrm{cm}$. L'image réelle est :`, reponse: qcmMelange(cas, ...["plus petite que l'objet", "de même taille que l'objet", "plus grande que l'objet"].filter((x) => x !== cas)), competence: "image", correction: `$OA ${OA > 2 * f ? ">" : OA === 2 * f ? "=" : "<"} 2f'$ : image ${cas}, renversée.` };
  },
  () => {
    const [t, b, k] = choix([
      ["Un rayon passant par le centre optique $O$ :", ["n'est pas dévié", "ressort parallèle à l'axe", "passe par $F'$"], "rayons"],
      ["Un rayon parallèle à l'axe optique ressort :", ["en passant par le foyer image $F'$", "sans être dévié", "parallèle à l'axe"], "rayons"],
      ["Un rayon passant par le foyer objet $F$ ressort :", ["parallèle à l'axe optique", "en passant par $F'$", "sans être dévié"], "rayons"],
      ["Une lentille convergente se reconnaît car elle est :", ["plus épaisse au centre qu'au bord", "plus mince au centre qu'au bord", "d'épaisseur constante"], "lentille"],
      ["L'image réelle d'un objet réel placé avant $F$ est :", ["renversée", "droite", "toujours plus grande"], "image"],
      ["Dans l'œil réduit, la lentille modélise :", ["le cristallin (avec la cornée)", "la rétine", "la pupille"], "oeil"],
      ["Dans l'œil réduit, l'écran modélise :", ["la rétine", "le cristallin", "l'iris"], "oeil"],
      ["Le diaphragme de l'œil réduit modélise :", ["l'iris", "la rétine", "le nerf optique"], "oeil"],
      ["Le foyer image $F'$ est le point où convergent les rayons :", ["arrivant parallèles à l'axe", "passant par $O$", "issus de $F$"], "foyers"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: k, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const AB = choix([1.7, 1.8, 2, 10, 30]) , d = entier(5, 100), dr = 1.7;
    return { texte: `Un objet de $${sci(AB, 2)}\\ \\mathrm{m}$ est vu à $${d}\\ \\mathrm{m}$. Taille de son image sur la rétine (œil réduit : lentille-rétine $= 1{,}7\\ \\mathrm{cm}$), en mm ?`, reponse: res(AB / d * dr * 10, U.mm), competence: "oeil", correction: `Thalès : $A'B' = AB \\times \\dfrac{OA'}{OA} = ${sci(AB, 2)} \\times \\dfrac{1{,}7 \\times 10^{-2}}{${d}} = ${sci(AB / d * dr / 100, 3, true)}\\ \\mathrm{m} = ${sci(AB / d * dr * 10, 3)}\\ \\mathrm{mm}$.` };
  },
  () => {
    const [t, v, k, ex] = choix([
      ["Le grandissement n'a pas d'unité.", true, "grandissement", "Vrai : c'est le quotient de deux longueurs."],
      ["Un grandissement de $0{,}5$ signifie que l'image est deux fois plus petite que l'objet.", true, "grandissement", "Vrai : $A'B' = 0{,}5 \\times AB$."],
      ["Une image réelle peut être observée sur un écran.", true, "image", "Vrai : les rayons convergent réellement en $A'$."],
      ["Plus la distance focale d'une lentille est petite, moins elle est convergente.", false, "foyers", "Faux : une petite distance focale correspond à une lentille très convergente."],
      ["Pour construire l'image de $B$, deux rayons particuliers suffisent.", true, "rayons", "Vrai : leur intersection donne $B'$ ; le troisième sert de vérification."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: k, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const f = choix([3, 4, 5, 6]), OA = 3 * f, OA2 = image(OA, f), AB = 2;
    return {
      titre: "Image sur un écran",
      enonce: `Un objet $AB = 2{,}0\\ \\mathrm{cm}$ est placé à $${OA}\\ \\mathrm{cm}$ d'une lentille convergente de distance focale $f' = ${f}\\ \\mathrm{cm}$. La construction graphique donne une image nette à $OA' = ${sci(OA2, 3)}\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "Grandissement :", reponse: res(OA2 / OA, ""), competence: "grandissement", correction: `$\\gamma = \\dfrac{OA'}{OA} = \\dfrac{${sci(OA2, 3)}}{${OA}} = ${sci(OA2 / OA, 3)}$.` },
        { texte: "Taille de l'image :", reponse: res(AB * OA2 / OA, U.cm), competence: "grandissement", correction: `$A'B' = \\gamma \\times AB = ${sci(AB * OA2 / OA, 3)}\\ \\mathrm{cm}$.` },
        { texte: "Sens de l'image :", reponse: qcmMelange("renversée", "droite"), competence: "image", correction: "Image réelle d'un objet réel : renversée." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const f = choix([5, 8, 10]), OA = f + entier(2, 2 * f), OA2 = image(OA, f), AB = entier(1, 3);
    return {
      titre: "Utiliser le foyer image",
      enonce: `Une lentille a une distance focale $f' = ${f}\\ \\mathrm{cm}$. Un objet $AB = ${AB}{,}0\\ \\mathrm{cm}$ donne une image réelle située à $OA' = ${sci(OA2, 3)}\\ \\mathrm{cm}$ de la lentille.`,
      questions: [
        { texte: "Distance $F'A'$ :", reponse: res(OA2 - f, U.cm), competence: "foyers", correction: `$F'A' = OA' - OF' = ${sci(OA2, 3)} - ${f} = ${sci(OA2 - f, 3)}\\ \\mathrm{cm}$.` },
        { texte: "Grandissement $\\gamma = \\dfrac{F'A'}{f'}$ :", reponse: res((OA2 - f) / f, ""), competence: "grandissement", correction: `$\\gamma = \\dfrac{${sci(OA2 - f, 3)}}{${f}} = ${sci((OA2 - f) / f, 3)}$.` },
        { texte: "Position de l'objet $OA$ (avec $\\gamma = OA'/OA$) :", reponse: res(OA, U.cm), competence: "grandissement", correction: `$OA = \\dfrac{OA'}{\\gamma} = ${sci(OA, 3)}\\ \\mathrm{cm}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const h = entier(15, 200) / 100, d = entier(2, 50);
    const img = h / d * 0.017;
    return {
      titre: "Voir un camarade",
      enonce: `On regarde une personne de $${sci(h, 3)}\\ \\mathrm{m}$ située à $${d}\\ \\mathrm{m}$. Dans le modèle de l'œil réduit, la rétine est à $17\\ \\mathrm{mm}$ de la lentille.`,
      questions: [
        { texte: "Taille de l'image sur la rétine, en mm :", reponse: res(img * 1000, U.mm), competence: "oeil", correction: `$A'B' = ${sci(h, 3)} \\times \\dfrac{17 \\times 10^{-3}}{${d}} = ${sci(img * 1000, 3)}\\ \\mathrm{mm}$.` },
        { texte: "Grandissement :", reponse: res(0.017 / d, ""), competence: "grandissement", correction: `$\\gamma = \\dfrac{OA'}{OA} = \\dfrac{0{,}017}{${d}} = ${sci(0.017 / d, 3, true)}$.` },
        { texte: "L'image sur la rétine est :", reponse: qcmMelange("renversée et réelle", "droite et réelle", "droite et virtuelle"), competence: "oeil", correction: "C'est le cerveau qui « redresse » l'image." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const f = choix([5, 10]), g = choix([2, 3, 4]), OA = f * (g + 1) / g, OA2 = g * OA, AB = 1;
    return {
      titre: "Projecteur de diapositives",
      enonce: `On veut projeter l'image d'une diapositive de $${AB}{,}0\\ \\mathrm{cm}$ avec une lentille de distance focale $${f}\\ \\mathrm{cm}$ et obtenir une image $${g}$ fois plus grande. La diapositive est placée à $OA = ${sci(OA, 3)}\\ \\mathrm{cm}$ de la lentille.`,
      questions: [
        { texte: "Position $OA'$ de l'écran :", reponse: res(OA2, U.cm), competence: "grandissement", correction: `$OA' = \\gamma \\times OA = ${g} \\times ${sci(OA, 3)} = ${sci(OA2, 3)}\\ \\mathrm{cm}$.` },
        { texte: "Taille de l'image :", reponse: res(g * AB, U.cm), competence: "grandissement", correction: `$${g} \\times ${AB}{,}0 = ${g}\\ \\mathrm{cm}$.` },
        { texte: "Pour que l'image soit à l'endroit sur l'écran, on place la diapositive :", reponse: qcmMelange("à l'envers", "à l'endroit"), competence: "image", correction: "L'image est renversée : on retourne la diapositive." },
        { texte: "Position de l'objet par rapport aux foyers :", reponse: qcmMelange("entre $F$ et $2F$ (car image plus grande)", "au-delà de $2f'$", "entre $O$ et $F$"), competence: "image", correction: `$f' < OA = ${sci(OA, 3)} < 2f'$ : image plus grande que l'objet.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const f = choix([10, 20, 50]) / 10, OA = f + entier(1, 10) / 10 * f, OA2 = image(OA, f), AB = 0.5;
    return {
      titre: "Deux façons de calculer un grandissement",
      enonce: `Un objet $AB = 0{,}50\\ \\mathrm{cm}$ est placé à $${sci(OA, 3)}\\ \\mathrm{cm}$ d'une lentille de distance focale $${sci(f, 2)}\\ \\mathrm{cm}$. On admet que la construction donne l'image à $OA' = ${sci(OA2, 3)}\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "Grandissement $\\dfrac{OA'}{OA}$ :", reponse: res(OA2 / OA, ""), competence: "grandissement", correction: `$${sci(OA2 / OA, 3)}$.` },
        { texte: "Vérification : $\\dfrac{F'A'}{f'}$ :", reponse: res((OA2 - f) / f, ""), competence: "grandissement", correction: `$F'A' = ${sci(OA2 - f, 3)}\\ \\mathrm{cm}$ et $\\dfrac{${sci(OA2 - f, 3)}}{${sci(f, 2)}} = ${sci((OA2 - f) / f, 3)}$ : les deux grandissements concordent.` },
        { texte: "Taille de l'image :", reponse: res(AB * OA2 / OA, U.cm), competence: "grandissement", correction: `$A'B' = ${sci(AB * OA2 / OA, 3)}\\ \\mathrm{cm}$.` },
        { texte: "Si on rapproche l'objet du foyer $F$, l'image :", reponse: qcmMelange("s'éloigne et grandit", "se rapproche et rétrécit", "ne change pas"), competence: "image", correction: "Quand $A$ se rapproche de $F$, $A'$ part vers l'infini et l'image grandit." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
