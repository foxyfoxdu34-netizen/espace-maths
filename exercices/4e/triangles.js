// Banque d'exercices interactifs : Quatrième, Triangles (droite des milieux, Pythagore, cercle).
import { entier, choix, melanger, nb, valeur, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, schema, demiCercle } from "../college-maths.js";

const competences = {
  droites: comp("Droites remarquables", "1. Droites remarquables"),
  milieux: fiche("Choisir le bon théorème des milieux", "Choisir le bon théorème des milieux"),
  pythagore: fiche("Calculer une longueur avec le théorème de Pythagore", "Calculer une longueur avec le théorème de Pythagore"),
  rectangle: fiche("Prouver qu'un triangle est rectangle ou non", "Prouver qu'un triangle est rectangle ou non"),
  logique: comp("Réciproque et contraposée", "4. Réciproque et contraposée"),
  cercle: fiche("Utiliser le cercle circonscrit", "Utiliser le cercle circonscrit"),
};
const BASE = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
const triplet = (max = 3) => { const t = choix(BASE), k = t[2] > 13 ? 1 : entier(1, max), [a, b] = melanger([t[0] * k, t[1] * k]); return [a, b, t[2] * k]; };
const racine = (x) => Math.sqrt(x);
const nonCarre = (a, b, s) => !Number.isInteger(racine(a * a + s * b * b));
const NOTE = "\n\n*Le dessin n'est pas à l'échelle.*";
// Triangle rectangle en A, B en haut, C à droite
const rect = ([A, B, C], ab = "", ac = "", bc = "") => schema({ points: { [A]: [0, 110], [B]: [0, 0], [C]: [170, 110] }, segments: [A + B, A + C, B + C], droits: [[B, A, C]], textes: [[-18, 60, ab], [85, 128, ac], [102, 46, bc]].filter((t) => t[2]), alt: "Triangle rectangle" }) + NOTE;
const milieux = (ij = "", bc = "") => schema({ points: { A: [90, 0], B: [0, 130], C: [220, 130], I: [45, 65], J: [155, 65] }, segments: ["AB", "AC", "BC", "IJ"], textes: [[100, 58, ij], [110, 122, bc]].filter((t) => t[2]), alt: "Triangle ABC avec I sur [AB] et J sur [AC]" }) + NOTE;

const automatismes = [
  () => { const [a, b, c] = triplet(); return q(`Calculer $BC$, en cm.${rect("ABC", `${a} cm`, `${b} cm`)}`, valeur(c), "pythagore", `$BC^2 = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${c * c}$, donc $BC = ${c}$ cm.`); },
  () => { const [a, b, c] = triplet(); return q(`Calculer $AC$, en cm.${rect("ABC", `${a} cm`, "", `${c} cm`)}`, valeur(b), "pythagore", `$AC^2 = ${c}^2 - ${a}^2 = ${c * c} - ${a * a} = ${b * b}$, donc $AC = ${b}$ cm.`); },
  () => { let a, b; do { a = entier(2, 9); b = entier(2, 9); } while (!nonCarre(a, b, 1)); return q(`$EFG$ est rectangle en $E$, avec $EF = ${a}$ cm et $EG = ${b}$ cm. Calculer $FG$, en cm, arrondi au dixième.`, arrondie(racine(a * a + b * b), 1), "pythagore", `$FG^2 = ${a * a} + ${b * b} = ${a * a + b * b}$, donc $FG = \\sqrt{${a * a + b * b}} \\approx ${arrondi(racine(a * a + b * b), 1)}$ cm.`); },
  () => { let a, c; do { a = entier(2, 8); c = entier(a + 1, 12); } while (!nonCarre(c, a, -1)); return q(`$RST$ est rectangle en $R$, avec $ST = ${c}$ cm et $RS = ${a}$ cm. Calculer $RT$, en cm, arrondi au dixième.`, arrondie(racine(c * c - a * a), 1), "pythagore", `$RT^2 = ${c * c} - ${a * a} = ${c * c - a * a}$, donc $RT = \\sqrt{${c * c - a * a}} \\approx ${arrondi(racine(c * c - a * a), 1)}$ cm.`); },
  () => {
    const [A, B, C] = melanger([...choix(["ABC", "KLM", "RST", "DEF"])]);
    return choix([true, false]) ? q(`$${A}${B}${C}$ est rectangle en $${B}$. Quelle est son hypoténuse ?`, qcmMelange(`$[${A}${C}]$`, `$[${A}${B}]$`, `$[${B}${C}]$`), "pythagore", `C'est le côté opposé à l'angle droit : $[${A}${C}]$.`)
      : q(`$${A}${B}${C}$ est rectangle en $${B}$. Quelle égalité est vraie ?`, qcmMelange(`$${A}${C}^2 = ${A}${B}^2 + ${B}${C}^2$`, `$${A}${B}^2 = ${A}${C}^2 + ${B}${C}^2$`, `$${B}${C}^2 = ${A}${B}^2 + ${A}${C}^2$`), "pythagore", `L'hypoténuse est $[${A}${C}]$.`);
  },
  () => {
    const [a, b, c] = triplet(2), d = c + choix([-1, 0, 0, 1]), ok = d === c, L = melanger([a, b, d]);
    if (d <= Math.max(a, b)) return automatismes[5]();
    return q(`Un triangle a pour côtés $${L[0]}$ cm, $${L[1]}$ cm et $${L[2]}$ cm. Est-il rectangle ?`, ouiNon(ok), "rectangle", `Le plus long côté mesure $${d}$ cm : $${d}^2 = ${d * d}$ et $${a}^2 + ${b}^2 = ${a * a + b * b}$. ${ok ? "Les deux résultats sont égaux." : "Les deux résultats sont différents."}`);
  },
  () => { const x = entier(5, 19), t = choix([true, false]); return q(`$I$ est le milieu de $[AB]$ et $J$ celui de $[AC]$. ${t ? `$BC = ${x}$ cm. Calculer $IJ$` : `$IJ = ${x}$ cm. Calculer $BC$`}, en cm.${t ? milieux("", `${x} cm`) : milieux(`${x} cm`)}`, valeur(t ? x / 2 : 2 * x), "milieux", t ? `$IJ = \\dfrac{BC}{2} = ${nb(x / 2)}$ cm.` : `$BC = 2 \\times IJ = ${2 * x}$ cm.`); },
  () => { const x = entier(3, 12); return q(`$I$ est le milieu de $[AB]$. La parallèle à $(BC)$ passant par $I$ coupe $[AC]$ en $J$, et $AC = ${x}$ cm. Combien mesure $[AJ]$, en cm ?${milieux()}`, valeur(x / 2), "milieux", `$J$ est le milieu de $[AC]$ : $AJ = ${x} \\div 2 = ${nb(x / 2)}$ cm.`); },
  () => {
    const D = ["une médiatrice", "une médiane", "une hauteur", "une bissectrice"], [t, i] = choix([["passe par le milieu d'un côté et lui est perpendiculaire", 0], ["passe par un sommet et par le milieu du côté opposé", 1], ["passe par un sommet et est perpendiculaire au côté opposé", 2], ["partage un angle en deux angles égaux", 3]]);
    return q(`Dans un triangle, une droite qui ${t} est :`, qcm(D, i), "droites", `C'est la définition d'${D[i]}.`);
  },
  () => { const x = entier(5, 21), t = choix([true, false]); return q(`$ABC$ est rectangle en $C$ et $O$ est le milieu de $[AB]$. ${t ? `$AB = ${x}$ cm. Calculer $OC$` : `$OC = ${x}$ cm. Calculer $AB$`}, en cm.${demiCercle()}`, valeur(t ? x / 2 : 2 * x), "cercle", t ? `$O$ est le centre du cercle circonscrit : $OC = \\dfrac{AB}{2} = ${nb(x / 2)}$ cm.` : `$AB = 2 \\times OC = ${2 * x}$ cm.`); },
  () => { const m = entier(20, 70); return q(`$C$ est un point du cercle de diamètre $[AB]$ et $\\widehat{CAB} = ${m}^\\circ$. Combien mesure $\\widehat{CBA}$, en degrés ?${demiCercle()}`, valeur(90 - m), "cercle", `$[AB]$ est un diamètre, donc $ABC$ est rectangle en $C$ : $90 - ${m} = ${90 - m}$.`); },
  () => {
    const [e, r, c] = choix([
      ["On sait que $BC^2 = AB^2 + AC^2$ et on conclut que $ABC$ est rectangle en $A$.", 1, "On part de l'égalité pour obtenir l'angle droit."],
      ["On sait que $[BC]$ est le plus long côté, que $BC^2 \\neq AB^2 + AC^2$, et on conclut que $ABC$ n'est pas rectangle.", 2, "L'égalité est fausse, donc le triangle n'est pas rectangle."],
      ["On sait que $ABC$ est rectangle en $A$ et on calcule $BC$.", 0, "On part de l'angle droit pour obtenir l'égalité."],
    ]);
    return q(`Que faut-il utiliser ? ${e}`, qcm(["le théorème de Pythagore", "sa réciproque", "sa contraposée"], r), "logique", c);
  },
  () => {
    const [e, v, c, k] = choix([
      ["La réciproque d'un théorème est toujours vraie.", false, "« Tout carré a quatre angles droits » est vrai, sa réciproque est fausse.", "logique"],
      ["La contraposée d'un théorème est toujours vraie.", true, "Elle dit la même chose sous une autre forme.", "logique"],
      ["L'hypoténuse est le plus long côté d'un triangle rectangle.", true, "Elle est opposée au plus grand angle.", "pythagore"],
      ["Dans un triangle isocèle, la médiane issue du sommet principal est aussi une hauteur.", true, "Elle est portée par l'axe de symétrie.", "droites"],
      ["Le centre du cercle circonscrit est le point de concours des médianes.", false, "C'est le point de concours des médiatrices.", "droites"],
      ["La droite qui passe par les milieux de deux côtés d'un triangle est parallèle au troisième côté.", true, "C'est le premier théorème de la droite des milieux.", "milieux"],
      ["Le centre du cercle circonscrit à un triangle rectangle est le milieu de l'hypoténuse.", true, "L'hypoténuse est un diamètre.", "cercle"],
      ["Un triangle de côtés $2$ cm, $3$ cm et $4$ cm est rectangle.", false, "$4^2 = 16$ et $2^2 + 3^2 = 13$.", "rectangle"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Deux triangles rectangles", () => {
    const [a, b, c] = triplet(2), [d, e, f] = triplet(2);
    return ["Calculer une longueur dans chaque triangle.", [
      q(`$ABC$ est rectangle en $A$, $AB = ${a}$ cm et $AC = ${b}$ cm. Calculer $BC^2$.`, valeur(c * c), "pythagore", `$${a}^2 + ${b}^2 = ${c * c}$.`),
      q("En déduire $BC$, en cm.", valeur(c), "pythagore", `$\\sqrt{${c * c}} = ${c}$.`),
      q(`$MNP$ est rectangle en $M$, $NP = ${f}$ cm et $MN = ${d}$ cm. Calculer $MP^2$.`, valeur(e * e), "pythagore", `$${f}^2 - ${d}^2 = ${f * f} - ${d * d} = ${e * e}$.`),
      q("En déduire $MP$, en cm.", valeur(e), "pythagore", `$\\sqrt{${e * e}} = ${e}$.`),
    ]];
  }),
  exo(1, "Le triangle des milieux", () => {
    const a = entier(5, 14), b = entier(5, 14), c = entier(Math.abs(a - b) + 1, a + b - 1);
    return [`$ABC$ est un triangle avec $AB = ${a}$ cm, $AC = ${b}$ cm et $BC = ${c}$ cm. $I$, $J$ et $K$ sont les milieux de $[AB]$, $[AC]$ et $[BC]$.`, [
      q("Calculer $IJ$, en cm.", valeur(c / 2), "milieux", `$IJ = BC \\div 2 = ${nb(c / 2)}$ cm.`),
      q("Calculer $JK$, en cm.", valeur(a / 2), "milieux", `$JK = AB \\div 2 = ${nb(a / 2)}$ cm.`),
      q("Calculer le périmètre de $IJK$, en cm.", valeur((a + b + c) / 2), "milieux", `C'est la moitié de $${a} + ${b} + ${c} = ${a + b + c}$, soit $${nb((a + b + c) / 2)}$ cm.`),
    ]];
  }),
  exo(2, "Rectangle ou non ?", () => {
    const [a, b, c] = triplet(3), ok = choix([true, false]), d = ok ? c : c + 1;
    return [`Le triangle $KLM$ vérifie $KL = ${a}$ cm, $KM = ${b}$ cm et $LM = ${d}$ cm.`, [
      q("Calculer $LM^2$.", valeur(d * d), "rectangle", `$${d}^2 = ${d * d}$.`),
      q("Calculer $KL^2 + KM^2$.", valeur(a * a + b * b), "rectangle", `$${a * a} + ${b * b} = ${a * a + b * b}$.`),
      q("Quelle est la conclusion ?", qcm(["$KLM$ est rectangle en $K$.", "$KLM$ est rectangle en $L$.", "$KLM$ n'est pas rectangle."], ok ? 0 : 2), "rectangle", ok ? "L'égalité est vraie : l'angle droit est opposé à $[LM]$." : "$[LM]$ est le plus long côté et l'égalité est fausse."),
      q("Quelle propriété utilise-t-on ?", qcm(["la réciproque du théorème de Pythagore", "la contraposée du théorème de Pythagore"], ok ? 0 : 1), "logique", ok ? "On démontre qu'il y a un angle droit : réciproque." : "On démontre qu'il n'y a pas d'angle droit : contraposée."),
    ]];
  }),
  exo(2, "L'échelle contre le mur", () => {
    const p = entier(10, 18) / 10, L = entier(4, 7), h = racine(L * L - p * p), ok = choix([true, false]), H = Math.round((h + (ok ? -0.2 : 0.3)) * 10) / 10;
    return [`Une échelle de $${L}$ m est posée contre un mur vertical. Son pied est à $${nb(p)}$ m du mur, sur un sol horizontal.`, [
      q("Calculer le carré de la hauteur atteinte, en m².", valeur(Math.round((L * L - p * p) * 100) / 100), "pythagore", `$${L}^2 - ${nb(p)}^2 = ${L * L} - ${nb(p * p)} = ${nb(L * L - p * p)}$.`),
      q("Hauteur atteinte, en m, arrondie au centième :", arrondie(h, 2), "pythagore", `$\\sqrt{${nb(L * L - p * p)}} \\approx ${arrondi(h, 2)}$ m.`),
      q(`L'échelle atteint-elle une fenêtre située à $${nb(H)}$ m de haut ?`, ouiNon(ok), "pythagore", `$${arrondi(h, 2)} ${ok ? ">" : "<"} ${nb(H)}$.`),
    ]];
  }),
  exo(3, "La diagonale d'un écran", () => {
    const [l, h] = choix([[60, 34], [89, 50], [111, 62], [122, 69], [145, 82]]), d = racine(l * l + h * h);
    return [`Un écran rectangulaire mesure $${l}$ cm de large et $${h}$ cm de haut. On rappelle que $1$ pouce vaut $2{,}54$ cm.`, [
      q("Longueur de la diagonale, en cm, arrondie au dixième :", arrondie(d, 1), "pythagore", `$\\sqrt{${l * l} + ${h * h}} = \\sqrt{${l * l + h * h}} \\approx ${arrondi(d, 1)}$ cm.`),
      q("Longueur de la diagonale, en pouces, arrondie à l'unité :", arrondie(d / 2.54, 0), "pythagore", `$${arrondi(d, 1)} \\div 2{,}54 \\approx ${arrondi(d / 2.54, 0)}$ pouces.`),
      q("Distance entre le centre de l'écran et un coin, en cm, arrondie au dixième :", arrondie(d / 2, 1), "cercle", `C'est la moitié de la diagonale : environ $${arrondi(d / 2, 1)}$ cm.`),
    ]];
  }),
  exo(3, "Un point sur un cercle", () => {
    const [a, b, c] = triplet(2), m = entier(20, 70);
    return [`$C$ est un point du cercle de diamètre $[AB]$. On donne $AB = ${c}$ cm et $AC = ${a}$ cm.${demiCercle()}`, [
      q("Quelle est la nature du triangle $ABC$ ?", qcmMelange("rectangle en $C$", "rectangle en $A$", "isocèle en $C$"), "cercle", "Il est inscrit dans un cercle dont $[AB]$ est un diamètre."),
      q("Calculer $BC$, en cm.", valeur(b), "pythagore", `$BC^2 = ${c * c} - ${a * a} = ${b * b}$, donc $BC = ${b}$ cm.`),
      q("Rayon du cercle, en cm :", valeur(c / 2), "cercle", `$${c} \\div 2 = ${nb(c / 2)}$ cm.`),
      q(`$D$ est un autre point du cercle tel que $\\widehat{DAB} = ${m}^\\circ$. Combien mesure $\\widehat{ABD}$, en degrés ?`, valeur(90 - m), "cercle", `$ABD$ est rectangle en $D$ : $90 - ${m} = ${90 - m}$.`),
    ]];
  }),
  exo(4, "Triangle isocèle et aire", () => {
    const [a, h, c] = triplet(2);
    return [`$ABC$ est isocèle en $A$, avec $AB = AC = ${c}$ cm et $BC = ${2 * a}$ cm. $H$ est le pied de la hauteur issue de $A$.`, [
      q("Combien mesure $[BH]$, en cm ?", valeur(a), "droites", `La hauteur issue de $A$ est aussi la médiane : $BH = ${a}$ cm.`),
      q("Calculer $AH$, en cm.", valeur(h), "pythagore", `$AH^2 = ${c * c} - ${a * a} = ${h * h}$, donc $AH = ${h}$ cm.`),
      q("Aire de $ABC$, en cm² :", valeur(a * h), "pythagore", `$\\dfrac{${2 * a} \\times ${h}}{2} = ${a * h}$ cm².`),
    ]];
  }),
  exo(4, "Le quadrilatère des milieux", () => {
    const a = entier(6, 20), b = entier(6, 20);
    return [`$ABCD$ est un quadrilatère avec $AC = ${a}$ cm et $BD = ${b}$ cm. $I$, $J$, $K$ et $L$ sont les milieux de $[AB]$, $[BC]$, $[CD]$ et $[DA]$.`, [
      q("Calculer $IJ$, en cm.", valeur(a / 2), "milieux", `Dans $ABC$, $IJ = AC \\div 2 = ${nb(a / 2)}$ cm.`),
      q("Quelle droite, autre que $(AC)$, est parallèle à $(IJ)$ ?", qcmMelange("$(LK)$", "$(IL)$", "$(BD)$"), "milieux", "Dans $ACD$, $(LK)$ est aussi parallèle à $(AC)$."),
      q("Calculer le périmètre de $IJKL$, en cm.", valeur(a + b), "milieux", `$IJ = LK = ${nb(a / 2)}$ et $JK = IL = ${nb(b / 2)}$ : le périmètre est $${a} + ${b} = ${a + b}$ cm.`),
      q("Quelle est la nature de $IJKL$ ?", qcmMelange("un parallélogramme", "toujours un rectangle", "toujours un carré"), "milieux", "$[IJ]$ et $[LK]$ sont parallèles et de même longueur."),
    ]];
  }),
  exo(5, "La diagonale d'un pavé droit", () => {
    const [a, b, c, d] = choix([[3, 4, 12, 13], [6, 8, 24, 26], [9, 12, 8, 17], [9, 12, 20, 25], [12, 16, 15, 25]]), e = racine(a * a + b * b), k = d + choix([-1, 1]);
    return [`Un carton a la forme d'un pavé droit de longueur $${b}$ cm, de largeur $${a}$ cm et de hauteur $${c}$ cm.`, [
      q("Longueur d'une diagonale du fond, en cm :", valeur(e), "pythagore", `$\\sqrt{${a * a} + ${b * b}} = \\sqrt{${e * e}} = ${e}$ cm.`),
      q("Longueur de la grande diagonale, qui joint deux sommets opposés du carton, en cm :", valeur(d), "pythagore", `Le triangle formé par la diagonale du fond et une arête verticale est rectangle : $\\sqrt{${e * e} + ${c * c}} = \\sqrt{${d * d}} = ${d}$ cm.`),
      q(`Une tige fine de $${k}$ cm peut-elle entrer entièrement dans le carton ?`, ouiNon(k < d), "pythagore", `La plus grande longueur disponible est $${d}$ cm.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
