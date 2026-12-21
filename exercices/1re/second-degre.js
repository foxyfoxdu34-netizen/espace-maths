// Banque d'exercices interactifs : Première, Équations, fonctions polynômes du second degré.
import { entier, entierNonNul, choix, nb, texFrac, txtFrac, texSomme, txtSomme, expr, valeur, fraction, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  formes: { libelle: "Formes développée, canonique, factorisée", partie: "Cours", titre: "1. Fonction polynôme du second degré" },
  canonique: { libelle: "Déterminer la forme canonique", partie: "Fiches méthodes", titre: "Obtenir la forme canonique par complétion du carré" },
  parabole: { libelle: "Sommet et allure de la parabole", partie: "Cours", titre: "6. Parabole, sommet, variations" },
  discriminant: { libelle: "Discriminant et nombre de racines", partie: "Cours", titre: "4. Discriminant et résolution de" },
  resoudre: { libelle: "Résoudre une équation du second degré", partie: "Fiches méthodes", titre: "Résoudre une équation du second degré" },
  sommeProduit: { libelle: "Somme et produit des racines", partie: "Cours", titre: "2. Forme factorisée : racines, signe, somme et produit" },
  factoriser: { libelle: "Factoriser un trinôme", partie: "Fiches méthodes", titre: "Choisir la bonne forme" },
  signe: { libelle: "Signe d'un trinôme", partie: "Cours", titre: "5. Signe d'un trinôme" },
  inequation: { libelle: "Résoudre une inéquation du second degré", partie: "Fiches méthodes", titre: "Étudier le signe d'un trinôme ou résoudre une inéquation" },
};

const X = ["x"];
const tri = (a, b, c, v = "x") => texSomme([[a, `${v}^2`], [b, v], [c, ""]]);
const triTxt = (a, b, c) => txtSomme([[a, "x^2"], [b, "x"], [c, ""]]);
const lin = (r) => texSomme([[1, "x"], [-r, ""]]); // x - r
const coefTex = (a) => (a === 1 ? "" : a === -1 ? "-" : String(a));
// a(x - x1)(x - x2) en LaTeX
const texFact = (a, x1, x2) => (x1 === x2 ? `${coefTex(a)}(${lin(x1)})^2` : `${coefTex(a)}(${lin(x1)})(${lin(x2)})`);
// a(x - α)² + β en LaTeX
const texCan = (a, al, be) => `${coefTex(a)}${al === 0 ? "x^2" : `(${lin(al)})^2`}${be === 0 ? "" : ` ${be < 0 ? "-" : "+"} ${Math.abs(be)}`}`;
// Deux racines entières distinctes x1 < x2
function racines(min = -6, max = 6) {
  let x1, x2;
  do { x1 = entier(min, max); x2 = entier(min, max); } while (x1 >= x2);
  return [x1, x2];
}
const ens = (x1, x2) => `\\left]-\\infty\\,;${x1}\\right[ \\cup \\left]${x2}\\,;+\\infty\\right[`;

const automatismes = [
  () => {
    const a = entierNonNul(-5, 5), b = entierNonNul(-9, 9), c = entierNonNul(-9, 9);
    const d = b * b - 4 * a * c;
    return {
      texte: `Calculer le discriminant de $${tri(a, b, c)}$.`,
      reponse: valeur(d), competence: "discriminant",
      correction: `$\\Delta = b^2 - 4ac = ${par(b)}^2 - 4 \\times ${par(a)} \\times ${par(c)} = ${d}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entierNonNul(-8, 8), c = entierNonNul(-8, 8);
    const d = b * b - 4 * a * c;
    return {
      texte: `Combien de racines réelles l'équation $${tri(a, b, c)} = 0$ possède-t-elle ?`,
      reponse: valeur(d > 0 ? 2 : d === 0 ? 1 : 0), competence: "discriminant",
      correction: `$\\Delta = ${par(b)}^2 - 4 \\times ${par(a)} \\times ${par(c)} = ${d}$ ${d > 0 ? "$> 0$ : deux racines" : d === 0 ? ": une racine double" : "$< 0$ : aucune racine réelle"}.`,
    };
  },
  () => {
    const a = choix([1, 1, -1, 2, -2, 3]), [x1, x2] = racines();
    const b = -a * (x1 + x2), c = a * x1 * x2, d = b * b - 4 * a * c;
    return {
      texte: `Donner la plus petite solution de $${tri(a, b, c)} = 0$.`,
      reponse: valeur(x1), competence: "resoudre",
      correction: `$\\Delta = ${d} = ${Math.sqrt(d)}^2$. Les racines sont $\\dfrac{${-b} \\pm ${Math.sqrt(d)}}{${2 * a}}$, soit $${x1}$ et $${x2}$. La plus petite est $${x1}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entier(-9, 9), c = entier(-9, 9);
    return {
      texte: `Abscisse du sommet de la parabole d'équation $y = ${tri(a, b, c)}$ :`,
      reponse: fraction(-b, 2 * a), competence: "parabole",
      correction: `$\\alpha = -\\dfrac{b}{2a} = \\dfrac{${-b}}{${2 * a}} = ${texFrac(-b, 2 * a)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-3, 3), al = entier(-5, 5), be = entier(-9, 9);
    const opt = a > 0 ? "minimum" : "maximum";
    return {
      texte: `$f(x) = ${texCan(a, al, be)}$. Quel est le ${opt} de $f$ sur $\\mathbb{R}$ ?`,
      reponse: valeur(be), competence: "parabole",
      correction: `Forme canonique $a(x - \\alpha)^2 + \\beta$ avec $a ${a > 0 ? "> 0" : "< 0"}$ : $f$ admet un ${opt} égal à $\\beta = ${be}$, atteint en $${al}$.`,
    };
  },
  () => {
    const h = entierNonNul(-5, 5), c = entier(-9, 9), b = 2 * h, be = c - h * h;
    return {
      texte: `Écrire $${tri(1, b, c)}$ sous forme canonique.`,
      reponse: expr(`(x+(${h}))^2+(${be})`, texCan(1, -h, be), X), competence: "canonique",
      correction: `$x^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)}x = (${lin(-h)})^2 - ${h * h}$, donc $${tri(1, b, c)} = (${lin(-h)})^2 - ${h * h} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${texCan(1, -h, be)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-3, 3), al = entierNonNul(-4, 4), be = entier(-6, 6);
    const b = -2 * a * al, c = a * al * al + be;
    return {
      texte: `Développer $f(x) = ${texCan(a, al, be)}$.`,
      reponse: expr(triTxt(a, b, c), tri(a, b, c), X), competence: "formes",
      correction: `$f(x) = ${par(a)}(x^2 ${al > 0 ? "-" : "+"} ${Math.abs(2 * al)}x + ${al * al}) ${be < 0 ? "-" : "+"} ${Math.abs(be)} = ${tri(a, b, c)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-9, 9), c = entierNonNul(-9, 9);
    return {
      texte: `On suppose que $${tri(a, b, c)} = 0$ a deux racines $x_1$ et $x_2$. Que vaut $x_1 + x_2$ ?`,
      reponse: fraction(-b, a), competence: "sommeProduit",
      correction: `$x_1 + x_2 = -\\dfrac{b}{a} = \\dfrac{${-b}}{${a}} = ${texFrac(-b, a)}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-9, 9), c = entierNonNul(-9, 9);
    return {
      texte: `On suppose que $${tri(a, b, c)} = 0$ a deux racines $x_1$ et $x_2$. Que vaut $x_1 x_2$ ?`,
      reponse: fraction(c, a), competence: "sommeProduit",
      correction: `$x_1 x_2 = \\dfrac{c}{a} = \\dfrac{${c}}{${a}} = ${texFrac(c, a)}$.`,
    };
  },
  () => {
    const a = choix([1, 1, 2, -1, 3]), [x1, x2] = racines(-6, 6);
    const b = -a * (x1 + x2), c = a * x1 * x2;
    const [r, autre] = x1 !== 0 ? [x1, x2] : [x2, x1];
    return {
      texte: `$${r}$ est une racine de $${tri(a, b, c)}$. Quelle est l'autre racine ?`,
      reponse: valeur(autre), competence: "sommeProduit",
      correction: `La somme des racines vaut $-\\dfrac{b}{a} = ${x1 + x2}$, donc l'autre racine est $${x1 + x2} - ${par(r)} = ${autre}$.`,
    };
  },
  () => {
    const a = choix([1, -1, 2, -2, 3]), [x1, x2] = racines();
    const b = -a * (x1 + x2), c = a * x1 * x2;
    return {
      texte: `Factoriser $${tri(a, b, c)}$ (ses racines sont $${x1}$ et $${x2}$).`,
      reponse: expr(`${a}*(x-(${x1}))*(x-(${x2}))`, texFact(a, x1, x2), X), competence: "factoriser",
      correction: `Si le trinôme a deux racines $x_1$ et $x_2$, il s'écrit $a(x - x_1)(x - x_2)$ : $${texFact(a, x1, x2)}$.`,
    };
  },
  () => {
    const k = entierNonNul(-7, 7), a = choix([1, 1, 2, -1, 3]);
    return {
      texte: `Résoudre $${tri(a, -2 * a * k, a * k * k)} = 0$ (unique solution).`,
      reponse: valeur(k), competence: "resoudre",
      correction: `$\\Delta = ${4 * a * a * k * k} - ${4 * a * a * k * k} = 0$ : racine double $-\\dfrac{b}{2a} = ${k}$. En effet, $${tri(a, -2 * a * k, a * k * k)} = ${texFact(a, k, k)}$.`,
    };
  },
  () => {
    const a = choix([1, -1, 2, -2, 3, -3]), [x1, x2] = racines();
    const b = -a * (x1 + x2), c = a * x1 * x2;
    const dedans = `$\\left]${x1}\\,;${x2}\\right[$`, dehors = `$${ens(x1, x2)}$`;
    return {
      texte: `L'ensemble des solutions de $${tri(a, b, c)} > 0$ est :`,
      reponse: qcmMelange(a > 0 ? dehors : dedans, a > 0 ? dedans : dehors, "$\\mathbb{R}$", "$\\varnothing$"), competence: "inequation",
      correction: `Racines $${x1}$ et $${x2}$ ; le trinôme est du signe de $a = ${a}$ à l'extérieur des racines et du signe contraire entre elles. ${a > 0 ? "Il est positif à l'extérieur" : "Il est positif entre les racines"}.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entier(-6, 6), c = entier(-6, 6);
    return {
      texte: `La parabole d'équation $y = ${tri(a, b, c)}$ est tournée vers le haut (« en U »).`,
      reponse: vraiFaux(a > 0), competence: "parabole",
      correction: `Le coefficient de $x^2$ est $${a}$, ${a > 0 ? "positif : la parabole est tournée vers le haut" : "négatif : la parabole est tournée vers le bas"}.`,
    };
  },
  () => {
    const a = choix([1, 2, 3]), b = entier(-4, 4), c0 = Math.floor((b * b) / (4 * a)) + entier(1, 5), s = choix([1, -1]);
    const d = b * b - 4 * a * c0;
    return {
      texte: `Signe de $${tri(s * a, s * b, s * c0)}$ pour tout réel $x$ :`,
      reponse: qcm(["toujours strictement positif", "toujours strictement négatif", "change de signe"], s > 0 ? 0 : 1), competence: "signe",
      correction: `$\\Delta = ${d} < 0$ : le trinôme ne s'annule pas et garde le signe de $a = ${s * a}$.`,
    };
  },
  () => {
    const a = choix([1, -1, 2]), [x1, x2] = racines(-5, 5);
    const b = -a * (x1 + x2), c = a * x1 * x2;
    const n = a > 0 ? x2 - x1 + 1 : x2 - x1 - 1;
    return {
      texte: `Combien d'entiers $x$ vérifient $${tri(a, b, c)} ${a > 0 ? "\\leq" : ">"} 0$ ?`,
      reponse: valeur(n), competence: "inequation",
      correction: `Les racines sont $${x1}$ et $${x2}$. ${a > 0 ? `$a > 0$ : le trinôme est négatif ou nul sur $[${x1}\\,;${x2}]$, qui contient $${n}$ entiers.` : `$a < 0$ : le trinôme est strictement positif sur $]${x1}\\,;${x2}[$, qui contient $${n}$ entier${n > 1 ? "s" : ""}.`}`,
    };
  },
  () => {
    const [x1, x2] = racines(-5, 5), a = choix([1, -1, 2]);
    const f = `${coefTex(a)}(${lin(x1)})(${lin(x2)})`;
    return {
      texte: `$f(x) = ${f}$. Abscisse du sommet de la parabole :`,
      reponse: fraction(x1 + x2, 2), competence: "parabole",
      correction: `La parabole est symétrique par rapport à la droite $x = \\alpha$, milieu des racines : $\\alpha = \\dfrac{${x1} + ${par(x2)}}{2} = ${texFrac(x1 + x2, 2)}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = choix([1, 1, 2, -1]), [x1, x2] = racines();
    const b = -a * (x1 + x2), c = a * x1 * x2, d = b * b - 4 * a * c;
    return {
      titre: "Résoudre une équation du second degré",
      enonce: `On considère l'équation $${tri(a, b, c)} = 0$.`,
      questions: [
        { texte: "Calculer le discriminant $\\Delta$.", reponse: valeur(d), competence: "discriminant", correction: `$\\Delta = ${par(b)}^2 - 4 \\times ${par(a)} \\times ${par(c)} = ${d}$.` },
        { texte: "Nombre de solutions réelles :", reponse: valeur(2), competence: "discriminant", correction: "$\\Delta > 0$ : l'équation a deux solutions." },
        { texte: "Plus petite solution :", reponse: valeur(x1), competence: "resoudre", correction: `$x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a} = \\dfrac{${-b} \\pm ${Math.sqrt(d)}}{${2 * a}}$ : les solutions sont $${x1}$ et $${x2}$.` },
        { texte: "Plus grande solution :", reponse: valeur(x2), competence: "resoudre", correction: `La plus grande est $${x2}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const a = entierNonNul(-3, 3), al = entierNonNul(-5, 5), be = entier(-8, 8);
    const b = -2 * a * al, c = a * al * al + be;
    return {
      titre: "Lire une forme canonique",
      enonce: `Soit $f(x) = ${texCan(a, al, be)}$ pour tout réel $x$.`,
      questions: [
        { texte: "Abscisse du sommet de la parabole :", reponse: valeur(al), competence: "parabole", correction: `$f(x) = a(x - \\alpha)^2 + \\beta$ avec $\\alpha = ${al}$.` },
        { texte: "Ordonnée du sommet :", reponse: valeur(be), competence: "parabole", correction: `$\\beta = f(\\alpha) = ${be}$.` },
        { texte: `Sur $\\left]-\\infty\\,;${al}\\right]$, $f$ est :`, reponse: qcm(["croissante", "décroissante"], a > 0 ? 1 : 0), competence: "parabole", correction: `$a = ${a} ${a > 0 ? "> 0" : "< 0"}$ : $f$ est ${a > 0 ? "décroissante puis croissante" : "croissante puis décroissante"}, de sommet d'abscisse $${al}$.` },
        { texte: "Forme développée de $f(x)$ :", reponse: expr(triTxt(a, b, c), tri(a, b, c), X), competence: "formes", correction: `$f(x) = ${par(a)}(x^2 ${-2 * al < 0 ? "-" : "+"} ${Math.abs(2 * al)}x + ${al * al}) ${be < 0 ? "-" : "+"} ${Math.abs(be)} = ${tri(a, b, c)}$.`.replace(" + 0x", "").replace(" - 0x", "") },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = choix([1, 2, -1, -2, 3]), al = entier(-4, 4), be = entierNonNul(-8, 8);
    const b = -2 * a * al, c = a * al * al + be;
    const opt = a > 0 ? "minimum" : "maximum";
    return {
      titre: "De la forme développée à la forme canonique",
      enonce: `Soit $f(x) = ${tri(a, b, c)}$.`,
      questions: [
        { texte: "Abscisse $\\alpha$ du sommet :", reponse: valeur(al), competence: "parabole", correction: `$\\alpha = -\\dfrac{b}{2a} = \\dfrac{${-b}}{${2 * a}} = ${al}$.` },
        { texte: "$\\beta = f(\\alpha) = \\dots$", reponse: valeur(be), competence: "canonique", correction: `$f(${al}) = ${par(a)} \\times ${par(al)}^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)} \\times ${par(al)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${be}$.` },
        { texte: "Forme canonique de $f(x)$ :", reponse: expr(`${a}*(x-(${al}))^2+(${be})`, texCan(a, al, be), X), competence: "canonique", correction: `$f(x) = a(x - \\alpha)^2 + \\beta = ${texCan(a, al, be)}$.` },
        { texte: `$f$ admet sur $\\mathbb{R}$ un :`, reponse: qcm(["minimum", "maximum"], a > 0 ? 0 : 1), competence: "parabole", correction: `$a = ${a} ${a > 0 ? "> 0" : "< 0"}$ : $f$ admet un ${opt}, égal à $${be}$, atteint en $${al}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = choix([1, 2, 3, -1]), [x1, x2] = racines(-7, 7);
    const r = x1 !== 0 ? x1 : x2, autre = r === x1 ? x2 : x1;
    const b = -a * (x1 + x2), c = a * x1 * x2;
    return {
      titre: "Racine évidente, somme et produit",
      enonce: `Soit $P(x) = ${tri(a, b, c)}$.`,
      questions: [
        { texte: `Calculer $P(${r})$.`, reponse: valeur(0), competence: "resoudre", correction: `$P(${r}) = ${par(a)} \\times ${par(r)}^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)} \\times ${par(r)} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = 0$ : $${r}$ est une racine évidente.` },
        { texte: "Produit des racines de $P$ :", reponse: fraction(c, a), competence: "sommeProduit", correction: `$x_1 x_2 = \\dfrac{c}{a} = \\dfrac{${c}}{${a}} = ${texFrac(c, a)}$.` },
        { texte: "Autre racine de $P$ :", reponse: valeur(autre), competence: "sommeProduit", correction: `${c === 0 ? `Le produit est nul et $${r} \\neq 0$, donc l'autre racine est $0$.` : `$${r} \\times x_2 = ${texFrac(c, a)}$, donc $x_2 = ${autre}$.`} On peut vérifier avec la somme : $${r} + ${par(autre)} = ${x1 + x2} = -\\dfrac{b}{a}$.` },
        { texte: "Forme factorisée de $P(x)$ :", reponse: expr(`${a}*(x-(${x1}))*(x-(${x2}))`, texFact(a, x1, x2), X), competence: "factoriser", correction: `$P(x) = a(x - x_1)(x - x_2) = ${texFact(a, x1, x2)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [x1, x2] = racines(-5, 6);
    const m = entier(-3, 3), p = entier(-5, 5);
    // f(x) = x² + (m - S)x + (p + P) et g(x) = mx + p, de sorte que f - g = (x - x1)(x - x2)
    const S = x1 + x2, P = x1 * x2;
    const b = m - S, c = p + P;
    const n = x2 - x1 + 1;
    return {
      titre: "Position d'une parabole et d'une droite",
      enonce: `Soit $\\mathscr{P}$ la parabole d'équation $y = ${tri(1, b, c)}$ et $D$ la droite d'équation $y = ${texSomme([[m, "x"], [p, ""]])}$. On étudie l'inéquation $${tri(1, b, c)} \\leq ${texSomme([[m, "x"], [p, ""]])}$.`,
      questions: [
        { texte: "Elle équivaut à $h(x) \\leq 0$ avec $h(x) = \\dots$ (forme développée)", reponse: expr(triTxt(1, -S, P), tri(1, -S, P), X), competence: "inequation", correction: `On passe tout à gauche : $h(x) = ${tri(1, b, c)} - (${texSomme([[m, "x"], [p, ""]])}) = ${tri(1, -S, P)}$.` },
        { texte: "Discriminant de $h$ :", reponse: valeur(S * S - 4 * P), competence: "discriminant", correction: `$\\Delta = ${par(-S)}^2 - 4 \\times ${par(P)} = ${S * S - 4 * P}$.` },
        { texte: "Plus petite racine de $h$ :", reponse: valeur(x1), competence: "resoudre", correction: `$x = \\dfrac{${S} \\pm ${x2 - x1}}{2}$ : racines $${x1}$ et $${x2}$.` },
        { texte: "Plus grande racine de $h$ :", reponse: valeur(x2), competence: "resoudre", correction: `La plus grande racine est $${x2}$.` },
        { texte: "Combien d'entiers $x$ vérifient l'inéquation ?", reponse: valeur(n), competence: "inequation", correction: `$a = 1 > 0$ : $h(x) \\leq 0$ entre les racines, sur $[${x1}\\,;${x2}]$ ; $\\mathscr{P}$ est sous $D$ sur cet intervalle, qui contient $${n}$ entiers.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const k = entier(2, 6), v = 10 * k, h0 = choix([0, 0, 5, 10, 15, 20]);
    // h(t) = -5t² + vt + h0, sommet en t = k
    const hmax = -5 * k * k + v * k + h0;
    const tsol = (v + Math.sqrt(v * v + 20 * h0)) / 10;
    return {
      titre: "Trajectoire d'un projectile",
      enonce: `Une balle est lancée verticalement. Sa hauteur (en m) au bout de $t$ secondes est $h(t) = ${tri(-5, v, h0, "t")}$.`,
      questions: [
        { texte: "À quel instant $t$ la hauteur est-elle maximale ?", reponse: valeur(k), competence: "parabole", correction: `$a = -5 < 0$ : le maximum est atteint en $-\\dfrac{b}{2a} = -\\dfrac{${v}}{-10} = ${k}$ s.` },
        { texte: "Hauteur maximale atteinte (en m) :", reponse: valeur(hmax), competence: "parabole", correction: `$h(${k}) = -5 \\times ${k * k} + ${v} \\times ${k}${h0 ? ` + ${h0}` : ""} = ${hmax}$ m.` },
        { texte: "Discriminant de $h(t) = 0$ :", reponse: valeur(v * v + 20 * h0), competence: "discriminant", correction: `$\\Delta = ${v}^2 - 4 \\times (-5) \\times ${h0} = ${v * v + 20 * h0}$.` },
        { texte: "À quel instant $t > 0$ la balle touche-t-elle le sol ? (arrondi au dixième si besoin)", reponse: { type: "expr", attendu: `(${tsol})`, tex: nb(Math.round(tsol * 10) / 10), tol: 0.051 / Math.max(1, tsol) }, competence: "resoudre", correction: `$h(t) = 0$ : $t = \\dfrac{-${v} \\pm \\sqrt{${v * v + 20 * h0}}}{-10}$. La solution positive est $${h0 ? `\\dfrac{${v} + \\sqrt{${v * v + 20 * h0}}}{10} \\approx ${nb(Math.round(tsol * 10) / 10)}` : `${nb(tsol)}`}$ s.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(2, 7), s = choix([1, -1]);
    // x² + mx + k² admet une racine double ⇔ m² = 4k² ⇔ m = ±2k
    return {
      titre: "Équation avec paramètre",
      enonce: `Pour un réel $m$, on considère l'équation $(E_m)$ : $x^2 + mx + ${k * k} = 0$.`,
      questions: [
        { texte: "Discriminant de $(E_m)$ en fonction de $m$ :", reponse: expr(`m^2-${4 * k * k}`, `m^2 - ${4 * k * k}`, ["m"]), competence: "discriminant", correction: `$\\Delta = m^2 - 4 \\times 1 \\times ${k * k} = m^2 - ${4 * k * k}$.` },
        { texte: `Valeur ${s > 0 ? "positive" : "négative"} de $m$ pour laquelle $(E_m)$ a une solution unique :`, reponse: valeur(2 * k * s), competence: "discriminant", correction: `$\\Delta = 0 \\iff m^2 = ${4 * k * k} \\iff m = ${2 * k}$ ou $m = -${2 * k}$.` },
        { texte: "Pour cette valeur de $m$, la solution unique est :", reponse: valeur(-k * s), competence: "resoudre", correction: `$x_0 = -\\dfrac{m}{2} = ${-k * s}$ ; en effet $x^2 ${s > 0 ? "+" : "-"} ${2 * k}x + ${k * k} = (x ${s > 0 ? "+" : "-"} ${k})^2$.` },
        { texte: "Pour $m = 0$, combien de solutions réelles $(E_m)$ a-t-elle ?", reponse: valeur(0), competence: "discriminant", correction: `$\\Delta = -${4 * k * k} < 0$ : aucune solution ($x^2 + ${k * k} > 0$).` },
        { texte: `Plus grand entier $m$ tel que $(E_m)$ n'ait aucune solution :`, reponse: valeur(2 * k - 1), competence: "inequation", correction: `Aucune solution $\\iff m^2 - ${4 * k * k} < 0 \\iff -${2 * k} < m < ${2 * k}$. Le plus grand entier est $${2 * k - 1}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    let p, q;
    do { p = entier(1, 4); q = entier(1, 5); } while (p >= q);
    const S = p * p + q * q, P = p * p * q * q;
    return {
      titre: "Équation bicarrée",
      enonce: `On veut résoudre $(E)$ : $x^4 - ${S}x^2 + ${P} = 0$. On pose $X = x^2$.`,
      questions: [
        { texte: "L'équation devient :", reponse: qcmMelange(`$X^2 - ${S}X + ${P} = 0$`, `$X^4 - ${S}X^2 + ${P} = 0$`, `$X^2 - ${S}X^4 + ${P} = 0$`, `$X - ${S}\\sqrt{X} + ${P} = 0$`), competence: "resoudre", correction: `$x^4 = (x^2)^2 = X^2$ : $X^2 - ${S}X + ${P} = 0$.` },
        { texte: "Discriminant de cette équation en $X$ :", reponse: valeur(S * S - 4 * P), competence: "discriminant", correction: `$\\Delta = ${S}^2 - 4 \\times ${P} = ${S * S - 4 * P} = ${q * q - p * p}^2$.` },
        { texte: "Plus grande solution $X$ :", reponse: valeur(q * q), competence: "resoudre", correction: `$X = \\dfrac{${S} \\pm ${q * q - p * p}}{2}$ : $X = ${p * p}$ ou $X = ${q * q}$.` },
        { texte: "Nombre de solutions réelles de $(E)$ :", reponse: valeur(4), competence: "resoudre", correction: `$x^2 = ${p * p}$ donne $x = \\pm ${p}$ et $x^2 = ${q * q}$ donne $x = \\pm ${q}$ : quatre solutions.` },
        { texte: "Plus petite solution de $(E)$ :", reponse: valeur(-q), competence: "resoudre", correction: `Les solutions sont $-${q}$, $-${p}$, $${p}$, $${q}$ ; la plus petite est $-${q}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = choix([1, 2]), x1 = entier(1, 4) * 5, x2 = x1 + 2 * entier(3, 8) * 5;
    // B(x) = -a(x - x1)(x - x2) = R(x) - C(x), R(x) = px, C(x) = ax² + (p - a(x1+x2))x + a x1 x2
    const S = x1 + x2, P = x1 * x2;
    const p = a * S + entier(2, 8) * 5, cb = p - a * S, cc = a * P;
    const al = S / 2, Bmax = a * ((x2 - x1) / 2) ** 2;
    return {
      titre: "Optimiser un bénéfice",
      enonce: `Une entreprise fabrique $x$ centaines d'objets par jour, avec $0 \\leq x \\leq ${x2 + 10}$. Le coût de production est $C(x) = ${tri(a, cb, cc)}$ et la recette $R(x) = ${p}x$ (en euros).`,
      questions: [
        { texte: "Bénéfice $B(x) = R(x) - C(x)$, forme développée :", reponse: expr(triTxt(-a, a * S, -cc), tri(-a, a * S, -cc), X), competence: "formes", correction: `$B(x) = ${p}x - (${tri(a, cb, cc)}) = ${tri(-a, a * S, -cc)}$.` },
        { texte: "Plus petite racine de $B$ :", reponse: valeur(x1), competence: "resoudre", correction: `$\\Delta = ${(a * S) ** 2} - 4 \\times ${par(-a)} \\times ${par(-cc)} = ${(a * S) ** 2 - 4 * a * cc}$, $\\sqrt{\\Delta} = ${a * (x2 - x1)}$ : racines $\\dfrac{-${a * S} \\pm ${a * (x2 - x1)}}{${-2 * a}}$, soit $${x1}$ et $${x2}$.` },
        { texte: "Plus grande quantité $x$ pour laquelle l'entreprise ne perd pas d'argent :", reponse: valeur(x2), competence: "inequation", correction: `$a = ${-a} < 0$ : $B(x) \\geq 0$ entre les racines, sur $[${x1}\\,;${x2}]$. La plus grande valeur est $${x2}$.` },
        { texte: "Quantité $x$ qui rend le bénéfice maximal :", reponse: valeur(al), competence: "parabole", correction: `Le maximum est atteint au sommet : $\\alpha = -\\dfrac{b}{2a} = \\dfrac{${a * S}}{${2 * a}} = ${al}$ (milieu des racines).` },
        { texte: "Bénéfice maximal (en euros) :", reponse: valeur(Bmax), competence: "parabole", correction: `$B(${al}) = ${par(-a)}(${al} - ${x1})(${al} - ${x2}) = ${Bmax}$ €.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
