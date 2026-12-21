// Banque d'exercices interactifs : Seconde, Problèmes de géométrie.
import { entier, entierNonNul, choix, nb, texFrac, valeur, fraction, expr, approx, arrondie, arrondi, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  milieu: { libelle: "Coordonnées du milieu d'un segment", partie: "Cours", titre: "5. Résoudre un problème avec ou sans repère" },
  distance: { libelle: "Distance entre deux points", partie: "Cours", titre: "5. Résoudre un problème avec ou sans repère" },
  pythagore: { libelle: "Théorème de Pythagore et sa réciproque", partie: "Fiches méthodes", titre: "Démontrer qu'un triangle est rectangle" },
  trigo: { libelle: "Trigonométrie dans le triangle rectangle", partie: "Cours", titre: "2. Trigonométrie dans le triangle rectangle" },
  projete: { libelle: "Projeté orthogonal, distance à une droite", partie: "Cours", titre: "1. Projeté orthogonal d'un point sur une droite" },
  nature: { libelle: "Nature d'un triangle ou d'un quadrilatère", partie: "Cours", titre: "4. Configurations du triangle et du cercle" },
  aires: { libelle: "Aires, périmètres, Thalès", partie: "Cours", titre: "3. Longueurs, aires et volumes" },
};

const pt = () => [entier(-8, 8), entier(-8, 8)];
const P = (n, A) => `${n}(${A[0]}\\,;${A[1]})`;
const d2 = (A, B) => (B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2;
const texRac = (n) => (Number.isInteger(Math.sqrt(n)) ? String(Math.sqrt(n)) : `\\sqrt{${n}}`);
const racine = (n) => expr(`sqrt(${n})`, texRac(n));
const TRIPLETS = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20], [20, 21, 29]];
const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;

const automatismes = [
  () => {
    const A = pt(), B = pt(), i = entier(0, 1);
    return { texte: `$${P("A", A)}$ et $${P("B", B)}$. ${i ? "Ordonnée" : "Abscisse"} du milieu $I$ de $[AB]$ :`, reponse: fraction(A[i] + B[i], 2), competence: "milieu", correction: `$\\dfrac{${A[i]} + ${par(B[i])}}{2} = ${texFrac(A[i] + B[i], 2)}$.` };
  },
  () => {
    const A = pt(), I = pt(), i = entier(0, 1);
    return { texte: `$${P("A", A)}$ et $${P("I", I)}$ est le milieu de $[AB]$. ${i ? "Ordonnée" : "Abscisse"} de $B$ :`, reponse: valeur(2 * I[i] - A[i]), competence: "milieu", correction: `$${I[i]} = \\dfrac{${A[i]} + x}{2}$ donne $x = 2 \\times ${par(I[i])} - ${par(A[i])} = ${2 * I[i] - A[i]}$.` };
  },
  () => {
    const A = pt(), B = pt();
    return { texte: `Dans un repère orthonormé, $${P("A", A)}$ et $${P("B", B)}$. Calculer $AB$.`, reponse: racine(d2(A, B)), competence: "distance", correction: `$AB = \\sqrt{${par(B[0] - A[0])}^2 + ${par(B[1] - A[1])}^2} = \\sqrt{${d2(A, B)}}$${Number.isInteger(Math.sqrt(d2(A, B))) ? ` $= ${Math.sqrt(d2(A, B))}$` : ""}.` };
  },
  () => {
    const [a, b, c] = choix(TRIPLETS), k = choix([1, 1, 2]);
    return { texte: `Un triangle est rectangle, ses côtés de l'angle droit mesurent $${a * k}$ et $${b * k}$. Longueur de l'hypoténuse :`, reponse: valeur(c * k), competence: "pythagore", correction: `$\\sqrt{${a * k}^2 + ${b * k}^2} = \\sqrt{${(c * k) ** 2}} = ${c * k}$.` };
  },
  () => {
    const a = entier(2, 9), c = entier(a + 1, 14);
    return { texte: `Dans un triangle rectangle, l'hypoténuse mesure $${c}$ et un côté de l'angle droit mesure $${a}$. Longueur de l'autre côté :`, reponse: racine(c * c - a * a), competence: "pythagore", correction: `$\\sqrt{${c}^2 - ${a}^2} = \\sqrt{${c * c - a * a}}$${Number.isInteger(Math.sqrt(c * c - a * a)) ? ` $= ${Math.sqrt(c * c - a * a)}$` : ""}.` };
  },
  () => {
    const ok = choix([true, false]);
    let [a, b, c] = choix(TRIPLETS);
    if (!ok) c += choix([-1, 1]);
    return { texte: `Un triangle a pour côtés $${a}$, $${b}$ et $${c}$. Est-il rectangle ?`, reponse: qcm(["Oui", "Non"], ok ? 0 : 1), competence: "pythagore", correction: `Plus grand côté au carré : $${c}^2 = ${c * c}$ ; somme des deux autres : $${a * a} + ${b * b} = ${a * a + b * b}$. ${ok ? "Égalité : rectangle (réciproque de Pythagore)." : "Pas d'égalité : il n'est pas rectangle."}` };
  },
  () => {
    const [f, nom] = choix([[Math.cos, "\\cos"], [Math.sin, "\\sin"], [Math.tan, "\\tan"]]), a = entier(15, 75), L = entier(3, 15);
    const cote = nom === "\\cos" ? ["l'hypoténuse", "le côté adjacent"] : nom === "\\sin" ? ["l'hypoténuse", "le côté opposé"] : ["le côté adjacent", "le côté opposé"];
    return { texte: `Dans un triangle rectangle, un angle aigu mesure $${a}^\\circ$ et ${cote[0]} à cet angle mesure $${L}$. Longueur de ${cote[1]} (arrondie au dixième) :`, reponse: arrondie(L * f(rad(a)), 1), competence: "trigo", correction: `$${nom}(${a}^\\circ) = \\dfrac{\\text{${cote[1].replace("le ", "")}}}{\\text{${cote[0].replace("l'", "").replace("le ", "")}}}$, donc la longueur vaut $${L} \\times ${nom}(${a}^\\circ) \\approx ${arrondi(L * f(rad(a)), 1)}$.` };
  },
  () => {
    const [a, b, c] = choix(TRIPLETS);
    return { texte: `Triangle $ABC$ rectangle en $A$ avec $AB = ${a}$, $AC = ${b}$, $BC = ${c}$. Mesure de l'angle $\\widehat{ABC}$ en degrés (arrondie à l'unité) :`, reponse: arrondie(deg(Math.atan(b / a)), 0), competence: "trigo", correction: `$\\cos(\\widehat{ABC}) = \\dfrac{AB}{BC} = \\dfrac{${a}}{${c}}$, donc $\\widehat{ABC} \\approx ${Math.round(deg(Math.atan(b / a)))}^\\circ$.` };
  },
  () => {
    const v = choix([[30, "\\dfrac{\\sqrt{3}}{2}", "sqrt(3)/2", "\\cos"], [60, "\\dfrac{1}{2}", "1/2", "\\cos"], [45, "\\dfrac{\\sqrt{2}}{2}", "sqrt(2)/2", "\\cos"], [30, "\\dfrac{1}{2}", "1/2", "\\sin"], [60, "\\dfrac{\\sqrt{3}}{2}", "sqrt(3)/2", "\\sin"], [45, "1", "1", "\\tan"]]);
    return { texte: `Valeur exacte de $${v[3]}(${v[0]}^\\circ)$ :`, reponse: expr(v[2], v[1]), competence: "trigo", correction: `$${v[3]}(${v[0]}^\\circ) = ${v[1]}$.` };
  },
  () => {
    const a = entier(1, 9), b = entier(-6, 6), x = entier(-6, 6);
    return { texte: `$d$ est la droite horizontale d'équation $y = ${b}$ et $M(${x}\\,;${b + a})$. Distance de $M$ à la droite $d$ :`, reponse: valeur(a), competence: "projete", correction: `Le projeté orthogonal de $M$ sur $d$ est $H(${x}\\,;${b})$, donc $MH = ${a}$.` };
  },
  () => {
    const [a, b] = [entier(2, 12), entier(2, 12)];
    return { texte: `Un triangle rectangle a des côtés de l'angle droit de longueurs $${a}$ et $${b}$. Son aire :`, reponse: valeur(a * b / 2), competence: "aires", correction: `$\\dfrac{${a} \\times ${b}}{2} = ${nb(a * b / 2)}$.` };
  },
  () => {
    const AM = entier(2, 6), AB = AM + entier(1, 6), BC = entier(3, 12);
    return { texte: `Dans le triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. $AM = ${AM}$, $AB = ${AB}$, $BC = ${BC}$. Calculer $MN$.`, reponse: fraction(AM * BC, AB), competence: "aires", correction: `Thalès : $\\dfrac{MN}{BC} = \\dfrac{AM}{AB}$, donc $MN = \\dfrac{${AM} \\times ${BC}}{${AB}} = ${texFrac(AM * BC, AB)}$.` };
  },
  () => {
    const [e, v, c] = choix([
      ["Un parallélogramme dont les diagonales ont la même longueur est un rectangle.", true, "C'est une propriété caractéristique du rectangle."],
      ["Un parallélogramme dont les diagonales sont perpendiculaires est un rectangle.", false, "C'est un losange."],
      ["Un quadrilatère dont les diagonales ont le même milieu est un parallélogramme.", true, "C'est la caractérisation du parallélogramme."],
      ["Un losange qui a un angle droit est un carré.", true, "Un losange rectangle est un carré."],
      ["Un triangle dont deux côtés ont la même longueur est équilatéral.", false, "Il est isocèle ; équilatéral demande trois côtés égaux."],
    ]);
    return { texte: `Vrai ou faux : ${e}`, reponse: vraiFaux(v), competence: "nature", correction: c };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const A = pt(), B = pt();
    return {
      titre: "Milieu et longueur",
      enonce: `Dans un repère orthonormé, $${P("A", A)}$ et $${P("B", B)}$.`,
      questions: [
        { texte: "Abscisse du milieu $I$ de $[AB]$ :", reponse: fraction(A[0] + B[0], 2), competence: "milieu", correction: `$\\dfrac{${A[0]} + ${par(B[0])}}{2} = ${texFrac(A[0] + B[0], 2)}$.` },
        { texte: "Ordonnée de $I$ :", reponse: fraction(A[1] + B[1], 2), competence: "milieu", correction: `$\\dfrac{${A[1]} + ${par(B[1])}}{2} = ${texFrac(A[1] + B[1], 2)}$.` },
        { texte: "$AB^2 = \\dots$", reponse: valeur(d2(A, B)), competence: "distance", correction: `$${par(B[0] - A[0])}^2 + ${par(B[1] - A[1])}^2 = ${d2(A, B)}$.` },
        { texte: "$AB = \\dots$", reponse: racine(d2(A, B)), competence: "distance", correction: `$AB = ${texRac(d2(A, B))}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const [a, b, c] = choix(TRIPLETS), k = choix([1, 2]);
    return {
      titre: "Pythagore dans un rectangle",
      enonce: `Un rectangle mesure $${a * k}$ cm sur $${b * k}$ cm.`,
      questions: [
        { texte: "Longueur d'une diagonale (cm) :", reponse: valeur(c * k), competence: "pythagore", correction: `$\\sqrt{${a * k}^2 + ${b * k}^2} = ${c * k}$.` },
        { texte: "Aire du rectangle (cm²) :", reponse: valeur(a * b * k * k), competence: "aires", correction: `$${a * k} \\times ${b * k} = ${a * b * k * k}$.` },
        { texte: "Périmètre (cm) :", reponse: valeur(2 * (a + b) * k), competence: "aires", correction: `$2 \\times (${a * k} + ${b * k}) = ${2 * (a + b) * k}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const A = [entier(-5, 0), entier(-5, 0)], u = [entier(1, 5), entier(-4, 4)], iso = choix([true, false]);
    const B = [A[0] + u[0], A[1] + u[1]];
    const C = iso ? [A[0] - u[1], A[1] + u[0]] : [A[0] - u[1] + choix([1, 2]), A[1] + u[0]];
    const ab = d2(A, B), ac = d2(A, C), bc = d2(B, C);
    return {
      titre: "Nature d'un triangle",
      enonce: `Dans un repère orthonormé, $${P("A", A)}$, $${P("B", B)}$ et $${P("C", C)}$.`,
      questions: [
        { texte: "$AB^2 = \\dots$", reponse: valeur(ab), competence: "distance", correction: `$${par(u[0])}^2 + ${par(u[1])}^2 = ${ab}$.` },
        { texte: "$AC^2 = \\dots$", reponse: valeur(ac), competence: "distance", correction: `$${par(C[0] - A[0])}^2 + ${par(C[1] - A[1])}^2 = ${ac}$.` },
        { texte: "$BC^2 = \\dots$", reponse: valeur(bc), competence: "distance", correction: `$${par(C[0] - B[0])}^2 + ${par(C[1] - B[1])}^2 = ${bc}$.` },
        { texte: "Le triangle $ABC$ est-il rectangle en $A$ ?", reponse: qcm(["Oui", "Non"], ab + ac === bc ? 0 : 1), competence: "nature", correction: `$AB^2 + AC^2 = ${ab + ac}$ ${ab + ac === bc ? "=" : "\\neq"} $BC^2 = ${bc}$ : ${ab + ac === bc ? "rectangle en $A$ (réciproque de Pythagore)" : "il n'est pas rectangle en $A$"}.` },
        { texte: "Le triangle $ABC$ est-il isocèle en $A$ ?", reponse: qcm(["Oui", "Non"], ab === ac ? 0 : 1), competence: "nature", correction: ab === ac ? "$AB^2 = AC^2$ donc $AB = AC$." : "$AB \\neq AC$." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(20, 70), h = entier(5, 30);
    return {
      titre: "Hauteur d'un arbre",
      enonce: `Depuis un point situé à $${h}$ m du pied d'un arbre (sol horizontal), on voit le sommet de l'arbre sous un angle de $${a}^\\circ$ avec le sol.`,
      questions: [
        { texte: "Le rapport utile est :", reponse: qcmMelange("$\\tan$", "$\\cos$", "$\\sin$"), competence: "trigo", correction: "On connaît le côté adjacent ($" + h + "$ m) et on cherche le côté opposé : tangente." },
        { texte: "Hauteur de l'arbre en m (au dixième) :", reponse: arrondie(h * Math.tan(rad(a)), 1), competence: "trigo", correction: `$${h} \\times \\tan(${a}^\\circ) \\approx ${arrondi(h * Math.tan(rad(a)), 1)}$ m.` },
        { texte: "Distance entre l'observateur et le sommet, en m (au dixième) :", reponse: arrondie(h / Math.cos(rad(a)), 1), competence: "trigo", correction: `$\\dfrac{${h}}{\\cos(${a}^\\circ)} \\approx ${arrondi(h / Math.cos(rad(a)), 1)}$ m (ou Pythagore).` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const A = pt(), u = [entierNonNul(-4, 4), entierNonNul(-4, 4)], m = choix([1, 2, -1]), rect = choix([true, false]);
    const B = [A[0] + u[0], A[1] + u[1]], C = [B[0] - m * u[1] + (rect ? 0 : choix([1, -1])), B[1] + m * u[0]];
    const D2 = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
    const ac = d2(A, C), bd = d2(B, D2);
    return {
      titre: "Diagonales d'un parallélogramme",
      enonce: `$${P("A", A)}$, $${P("B", B)}$, $${P("C", C)}$, $${P("D", D2)}$.`,
      questions: [
        { texte: "Abscisse du milieu de $[AC]$ :", reponse: fraction(A[0] + C[0], 2), competence: "milieu", correction: `$${texFrac(A[0] + C[0], 2)}$.` },
        { texte: "Abscisse du milieu de $[BD]$ :", reponse: fraction(B[0] + D2[0], 2), competence: "milieu", correction: `$${texFrac(B[0] + D2[0], 2)}$, et de même pour les ordonnées : les diagonales ont le même milieu, $ABCD$ est un parallélogramme.` },
        { texte: "$AC^2 = \\dots$", reponse: valeur(ac), competence: "distance", correction: `$AC^2 = ${ac}$.` },
        { texte: "$BD^2 = \\dots$", reponse: valeur(bd), competence: "distance", correction: `$BD^2 = ${bd}$.` },
        { texte: "$ABCD$ est-il un rectangle ?", reponse: qcm(["Oui", "Non"], ac === bd ? 0 : 1), competence: "nature", correction: ac === bd ? "Parallélogramme aux diagonales de même longueur : rectangle." : "Les diagonales n'ont pas la même longueur : ce n'est pas un rectangle." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const xm = entier(-6, 6), ym = entier(-6, 6), r2 = choix([25, 50, 65, 85, 100]);
    const pts = { 25: [3, 4], 50: [1, 7], 65: [4, 7], 85: [2, 9], 100: [6, 8] }[r2];
    const M = [xm + pts[0], ym + pts[1]], dedans = choix([true, false]);
    const N = dedans ? [xm + 1, ym + 2] : [xm + pts[1], ym + pts[0] + 1];
    return {
      titre: "Point sur un cercle ?",
      enonce: `Dans un repère orthonormé, $\\mathcal{C}$ est le cercle de centre $${P("\\Omega", [xm, ym])}$ passant par $${P("M", M)}$.`,
      questions: [
        { texte: "Rayon de $\\mathcal{C}$ :", reponse: racine(r2), competence: "distance", correction: `$\\Omega M = \\sqrt{${pts[0]}^2 + ${pts[1]}^2} = ${texRac(r2)}$.` },
        { texte: `Le point $${P("N", N)}$ est :`, reponse: qcm(["à l'intérieur du cercle", "sur le cercle", "à l'extérieur du cercle"], d2([xm, ym], N) < r2 ? 0 : d2([xm, ym], N) === r2 ? 1 : 2), competence: "distance", correction: `$\\Omega N^2 = ${d2([xm, ym], N)}$ et $r^2 = ${r2}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const [a, b, c] = choix(TRIPLETS);
    const h = (a * b) / c, bh = (a * a) / c;
    return {
      titre: "Projeté orthogonal dans un triangle rectangle",
      enonce: `$ABC$ est rectangle en $A$ avec $AB = ${a}$ et $AC = ${b}$. $H$ est le projeté orthogonal de $A$ sur $(BC)$.`,
      questions: [
        { texte: "$BC = \\dots$", reponse: valeur(c), competence: "pythagore", correction: `$\\sqrt{${a * a} + ${b * b}} = ${c}$.` },
        { texte: "Aire du triangle $ABC$ :", reponse: valeur(a * b / 2), competence: "aires", correction: `$\\dfrac{${a} \\times ${b}}{2} = ${nb(a * b / 2)}$.` },
        { texte: "Distance $AH$ de $A$ à la droite $(BC)$ :", reponse: fraction(a * b, c), competence: "projete", correction: `L'aire vaut aussi $\\dfrac{BC \\times AH}{2}$ : $AH = \\dfrac{${a} \\times ${b}}{${c}} = ${texFrac(a * b, c)}$.` },
        { texte: "$BH = \\dots$", reponse: fraction(a * a, c), competence: "projete", correction: `Pythagore dans $ABH$ : $BH^2 = ${a}^2 - AH^2$, d'où $BH = ${texFrac(a * a, c)}$ (ou $\\cos \\widehat{B} = \\dfrac{BH}{AB} = \\dfrac{AB}{BC}$).` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const c = entier(2, 8);
    return {
      titre: "Triangle équilatéral",
      enonce: `$ABC$ est un triangle équilatéral de côté $${2 * c}$. $H$ est le milieu de $[BC]$.`,
      questions: [
        { texte: "Hauteur $AH$ (valeur exacte) :", reponse: expr(`${c}*sqrt(3)`, `${c}\\sqrt{3}`), competence: "pythagore", correction: `$AH^2 = ${2 * c}^2 - ${c}^2 = ${3 * c * c}$, donc $AH = ${c}\\sqrt{3}$.` },
        { texte: "Aire du triangle (valeur exacte) :", reponse: expr(`${c * c}*sqrt(3)`, `${c * c}\\sqrt{3}`), competence: "aires", correction: `$\\dfrac{${2 * c} \\times ${c}\\sqrt{3}}{2} = ${c * c}\\sqrt{3}$.` },
        { texte: "$\\sin(60^\\circ) = \\dfrac{AH}{AB}$ vaut :", reponse: expr("sqrt(3)/2", "\\dfrac{\\sqrt{3}}{2}"), competence: "trigo", correction: `$\\dfrac{${c}\\sqrt{3}}{${2 * c}} = \\dfrac{\\sqrt{3}}{2}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = entier(2, 6), b = entier(2, 6);
    // A(0;0), B(2a;0), C(0;2b) ; I milieu [BC] ; AI = BC/2
    return {
      titre: "Médiane issue de l'angle droit",
      enonce: `Dans un repère orthonormé, $A(0\\,;0)$, $B(${2 * a}\\,;0)$, $C(0\\,;${2 * b})$. $I$ est le milieu de $[BC]$.`,
      questions: [
        { texte: "Coordonnées de $I$ : abscisse ?", reponse: valeur(a), competence: "milieu", correction: `$I(${a}\\,;${b})$.` },
        { texte: "$AI^2 = \\dots$", reponse: valeur(a * a + b * b), competence: "distance", correction: `$${a}^2 + ${b}^2 = ${a * a + b * b}$.` },
        { texte: "$BC^2 = \\dots$", reponse: valeur(4 * (a * a + b * b)), competence: "distance", correction: `$${2 * a}^2 + ${2 * b}^2 = ${4 * (a * a + b * b)}$.` },
        { texte: "$\\dfrac{AI}{BC} = \\dots$", reponse: fraction(1, 2), competence: "nature", correction: "$BC^2 = 4AI^2$ donc $BC = 2AI$ : $I$ est le centre du cercle circonscrit, de diamètre $[BC]$." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
