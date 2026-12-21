// Banque d'exercices interactifs : Seconde, Vecteurs du plan.
import { entier, entierNonNul, choix, nb, texFrac, valeur, fraction, expr, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  translation: { libelle: "Translation et égalité de vecteurs", partie: "Cours", titre: "1. Translation et vecteur" },
  chasles: { libelle: "Somme de vecteurs, relation de Chasles", partie: "Cours", titre: "3. Somme de vecteurs et relation de Chasles" },
  coordonnees: { libelle: "Coordonnées d'un vecteur", partie: "Cours", titre: "5. Coordonnées d'un vecteur" },
  produitReel: { libelle: "Produit d'un vecteur par un réel", partie: "Cours", titre: "4. Produit d'un vecteur par un réel" },
  norme: { libelle: "Norme d'un vecteur et distance", partie: "Cours", titre: "6. Norme d'un vecteur et distance" },
  colinearite: { libelle: "Colinéarité, déterminant", partie: "Cours", titre: "7. Déterminant et colinéarité" },
  parallelogramme: { libelle: "Parallélogramme, milieu, quatrième point", partie: "Fiches méthodes", titre: "Démontrer qu'un quadrilatère est un parallélogramme" },
  alignement: { libelle: "Démontrer un alignement ou un parallélisme", partie: "Cours", titre: "8. Alignement et parallélisme" },
};

const pt = () => [entier(-8, 8), entier(-8, 8)];
const co = (u) => `\\begin{pmatrix} ${u[0]} \\\\ ${u[1]} \\end{pmatrix}`;
const P = (n, A) => `${n}(${A[0]}\\,;${A[1]})`;
const vec = (s) => `\\overrightarrow{${s}}`;
const det = (u, v) => u[0] * v[1] - u[1] * v[0];

const automatismes = [
  () => {
    const A = pt(), B = pt(), i = entier(0, 1);
    return { texte: `$${P("A", A)}$ et $${P("B", B)}$. ${i ? "Ordonnée" : "Abscisse"} du vecteur $${vec("AB")}$ :`, reponse: valeur(B[i] - A[i]), competence: "coordonnees", correction: `$${vec("AB")}\\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\end{pmatrix} = ${co([B[0] - A[0], B[1] - A[1]])}$.` };
  },
  () => {
    const u = pt(), v = pt(), i = entier(0, 1);
    return { texte: `$\\vec{u}${co(u)}$ et $\\vec{v}${co(v)}$. ${i ? "Ordonnée" : "Abscisse"} de $\\vec{u} + \\vec{v}$ :`, reponse: valeur(u[i] + v[i]), competence: "coordonnees", correction: `$\\vec{u} + \\vec{v}${co([u[0] + v[0], u[1] + v[1]])}$.` };
  },
  () => {
    const u = pt(), k = entierNonNul(-4, 4), m = entierNonNul(-3, 3), v = pt(), i = entier(0, 1);
    return { texte: `$\\vec{u}${co(u)}$ et $\\vec{v}${co(v)}$. ${i ? "Ordonnée" : "Abscisse"} de $${k}\\vec{u} ${m < 0 ? "-" : "+"} ${Math.abs(m) === 1 ? "" : Math.abs(m)}\\vec{v}$ :`, reponse: valeur(k * u[i] + m * v[i]), competence: "produitReel", correction: `$${k} \\times ${par(u[i])} + ${par(m)} \\times ${par(v[i])} = ${k * u[i] + m * v[i]}$.` };
  },
  () => {
    const [x, y] = [entier(-6, 6), entier(-6, 6)];
    return { texte: `$\\vec{u}${co([x, y])}$. Calculer la norme $\\|\\vec{u}\\|$${x * x + y * y === 0 ? "" : ""}.`, reponse: expr(`sqrt(${x * x + y * y})`, Number.isInteger(Math.sqrt(x * x + y * y)) ? String(Math.sqrt(x * x + y * y)) : `\\sqrt{${x * x + y * y}}`), competence: "norme", correction: `$\\|\\vec{u}\\| = \\sqrt{${par(x)}^2 + ${par(y)}^2} = \\sqrt{${x * x + y * y}}$${Number.isInteger(Math.sqrt(x * x + y * y)) ? ` $= ${Math.sqrt(x * x + y * y)}$` : ""}.` };
  },
  () => {
    const u = pt(), k = choix([-3, -2, 2, 3, 4]), estCol = choix([true, false]);
    let v = [k * u[0], k * u[1]];
    if (!estCol) v = [v[0], v[1] + entierNonNul(-3, 3)];
    if (u[0] === 0 && u[1] === 0) u[0] = 1;
    const d = det(u, v);
    return { texte: `$\\vec{u}${co(u)}$ et $\\vec{v}${co(v)}$ sont-ils colinéaires ?`, reponse: qcm(["Oui", "Non"], d === 0 ? 0 : 1), competence: "colinearite", correction: `$\\det(\\vec{u}, \\vec{v}) = ${par(u[0])} \\times ${par(v[1])} - ${par(u[1])} \\times ${par(v[0])} = ${d}$${d === 0 ? " : colinéaires." : " $\\neq 0$ : non colinéaires."}` };
  },
  () => {
    const u = pt(), v = pt();
    return { texte: `Calculer $\\det(\\vec{u}, \\vec{v})$ pour $\\vec{u}${co(u)}$ et $\\vec{v}${co(v)}$.`, reponse: valeur(det(u, v)), competence: "colinearite", correction: `$${par(u[0])} \\times ${par(v[1])} - ${par(u[1])} \\times ${par(v[0])} = ${det(u, v)}$.` };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entierNonNul(-5, 5), k = choix([-3, -2, 2, 3]);
    return { texte: `Pour quelle valeur de $m$ les vecteurs $\\vec{u}${co([a, b])}$ et $\\vec{v}${co([k * a, "m"])}$ sont-ils colinéaires ?`, reponse: valeur(k * b), competence: "colinearite", correction: `$\\det = ${par(a)} \\times m - ${par(b)} \\times ${par(k * a)} = 0 \\iff m = ${k * b}$.` };
  },
  () => {
    const [s, rep] = choix([
      ["\\overrightarrow{AB} + \\overrightarrow{BC}", "$\\overrightarrow{AC}$"],
      ["\\overrightarrow{AB} - \\overrightarrow{AC}", "$\\overrightarrow{CB}$"],
      ["\\overrightarrow{CA} + \\overrightarrow{AB}", "$\\overrightarrow{CB}$"],
      ["\\overrightarrow{BA} + \\overrightarrow{CB}", "$\\overrightarrow{CA}$"],
      ["\\overrightarrow{AB} + \\overrightarrow{BA}", "$\\vec{0}$"],
      ["\\overrightarrow{AC} + \\overrightarrow{CB} + \\overrightarrow{BA}", "$\\vec{0}$"],
    ]);
    return { texte: `Simplifier $${s}$.`, reponse: qcmMelange(rep, "$\\overrightarrow{AC}$", "$\\overrightarrow{CB}$", "$\\overrightarrow{CA}$", "$\\vec{0}$", "$\\overrightarrow{BC}$"), competence: "chasles", correction: `Avec la relation de Chasles ($\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$ et $-\\overrightarrow{AC} = \\overrightarrow{CA}$) : $${s} = ${rep.slice(1, -1)}$.` };
  },
  () => {
    const A = pt(), u = pt(), i = entier(0, 1);
    return { texte: `$${P("A", A)}$ et $\\vec{u}${co(u)}$. Le point $B$ est l'image de $A$ par la translation de vecteur $\\vec{u}$. ${i ? "Ordonnée" : "Abscisse"} de $B$ :`, reponse: valeur(A[i] + u[i]), competence: "translation", correction: `$${vec("AB")} = \\vec{u}$ donc $B(${A[0] + u[0]}\\,;${A[1] + u[1]})$.` };
  },
  () => {
    const A = pt(), B = pt(), C = pt(), i = entier(0, 1);
    const D = [A[i] + C[i] - B[i]];
    return { texte: `$${P("A", A)}$, $${P("B", B)}$, $${P("C", C)}$. $ABCD$ est un parallélogramme. ${i ? "Ordonnée" : "Abscisse"} de $D$ :`, reponse: valeur(D[0]), competence: "parallelogramme", correction: `$ABCD$ parallélogramme $\\iff ${vec("AD")} = ${vec("BC")}$, donc $D(${A[0] + C[0] - B[0]}\\,;${A[1] + C[1] - B[1]})$.` };
  },
  () => {
    const [e, v, c] = choix([
      ["Si $\\overrightarrow{AB} = \\overrightarrow{DC}$, alors $ABCD$ est un parallélogramme (éventuellement aplati).", true, "C'est la caractérisation vectorielle du parallélogramme."],
      ["Si $\\overrightarrow{AB} = \\overrightarrow{CD}$, alors $ABCD$ est un parallélogramme.", false, "Il faut $\\overrightarrow{AB} = \\overrightarrow{DC}$ : avec $\\overrightarrow{CD}$, c'est $ABDC$ qui est un parallélogramme."],
      ["$I$ est le milieu de $[AB]$ si et seulement si $\\overrightarrow{AI} = \\overrightarrow{IB}$.", true, "C'est la caractérisation vectorielle du milieu."],
      ["Deux vecteurs de même norme sont égaux.", false, "Il faut aussi même direction et même sens."],
      ["$\\overrightarrow{AB} = -\\overrightarrow{BA}$.", true, "Ce sont des vecteurs opposés."],
      ["Si $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires, alors $A$, $B$, $C$ sont alignés.", true, "Les droites $(AB)$ et $(AC)$ sont parallèles et ont le point $A$ en commun."],
    ]);
    return { texte: `Vrai ou faux : ${e}`, reponse: vraiFaux(v), competence: v === false && /norme/.test(e) ? "translation" : /aligné/.test(e) ? "alignement" : "parallelogramme", correction: c };
  },
  () => {
    const u = pt(), k = choix([-3, -2, 2, 3, 4, -4]);
    const v = [k * u[0], k * u[1]];
    if (u[0] === 0) { u[0] = 1; v[0] = k; }
    return { texte: `$\\vec{u}${co(u)}$ et $\\vec{v}${co(v)}$. Trouver le réel $k$ tel que $\\vec{v} = k\\vec{u}$.`, reponse: valeur(k), competence: "produitReel", correction: `$${v[0]} = k \\times ${par(u[0])}$ donne $k = ${k}$ (et on vérifie avec l'ordonnée).` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const A = pt(), B = pt(), C = pt();
    const ab = [B[0] - A[0], B[1] - A[1]], bc = [C[0] - B[0], C[1] - B[1]];
    return {
      titre: "Coordonnées de vecteurs",
      enonce: `Dans un repère, $${P("A", A)}$, $${P("B", B)}$ et $${P("C", C)}$.`,
      questions: [
        { texte: `Abscisse de $${vec("AB")}$ :`, reponse: valeur(ab[0]), competence: "coordonnees", correction: `$${B[0]} - ${par(A[0])} = ${ab[0]}$.` },
        { texte: `Ordonnée de $${vec("AB")}$ :`, reponse: valeur(ab[1]), competence: "coordonnees", correction: `$${B[1]} - ${par(A[1])} = ${ab[1]}$.` },
        { texte: `Abscisse de $${vec("AB")} + ${vec("BC")}$ :`, reponse: valeur(C[0] - A[0]), competence: "chasles", correction: `Par Chasles, c'est $${vec("AC")}$ : $${C[0]} - ${par(A[0])} = ${C[0] - A[0]}$.` },
        { texte: `Ordonnée de $${vec("AB")} + ${vec("BC")}$ :`, reponse: valeur(C[1] - A[1]), competence: "chasles", correction: `$${C[1]} - ${par(A[1])} = ${C[1] - A[1]}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const u = pt(), v = pt(), a = entierNonNul(-3, 3), b = entierNonNul(-3, 3);
    const w = [a * u[0] + b * v[0], a * u[1] + b * v[1]];
    return {
      titre: "Combinaison de vecteurs",
      enonce: `$\\vec{u}${co(u)}$, $\\vec{v}${co(v)}$ et $\\vec{w} = ${a}\\vec{u} ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}\\vec{v}$.`,
      questions: [
        { texte: "Abscisse de $\\vec{w}$ :", reponse: valeur(w[0]), competence: "produitReel", correction: `$${a} \\times ${par(u[0])} + ${par(b)} \\times ${par(v[0])} = ${w[0]}$.` },
        { texte: "Ordonnée de $\\vec{w}$ :", reponse: valeur(w[1]), competence: "produitReel", correction: `$${a} \\times ${par(u[1])} + ${par(b)} \\times ${par(v[1])} = ${w[1]}$.` },
        { texte: "$\\|\\vec{w}\\|^2 = \\dots$", reponse: valeur(w[0] ** 2 + w[1] ** 2), competence: "norme", correction: `$${par(w[0])}^2 + ${par(w[1])}^2 = ${w[0] ** 2 + w[1] ** 2}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const A = pt(), B = pt(), C = pt();
    const D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
    return {
      titre: "Quatrième sommet d'un parallélogramme",
      enonce: `$${P("A", A)}$, $${P("B", B)}$ et $${P("C", C)}$. On cherche $D$ tel que $ABCD$ soit un parallélogramme.`,
      questions: [
        { texte: `Abscisse de $${vec("BC")}$ :`, reponse: valeur(C[0] - B[0]), competence: "coordonnees", correction: `$${C[0]} - ${par(B[0])} = ${C[0] - B[0]}$.` },
        { texte: "Abscisse de $D$ :", reponse: valeur(D[0]), competence: "parallelogramme", correction: `$${vec("AD")} = ${vec("BC")}$ : $x_D = ${A[0]} + ${par(C[0] - B[0])} = ${D[0]}$.` },
        { texte: "Ordonnée de $D$ :", reponse: valeur(D[1]), competence: "parallelogramme", correction: `$y_D = ${A[1]} + ${par(C[1] - B[1])} = ${D[1]}$.` },
        { texte: "Abscisse du centre du parallélogramme :", reponse: valeur((A[0] + C[0]) / 2), competence: "parallelogramme", correction: `C'est le milieu de $[AC]$ : $\\dfrac{${A[0]} + ${par(C[0])}}{2} = ${nb((A[0] + C[0]) / 2)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const A = pt(), u = [entierNonNul(-4, 4), entierNonNul(-4, 4)], k = choix([2, 3, -1, -2]), aligne = choix([true, false]);
    const B = [A[0] + u[0], A[1] + u[1]];
    const C = [A[0] + k * u[0], A[1] + k * u[1] + (aligne ? 0 : choix([-1, 1]))];
    const d = det([B[0] - A[0], B[1] - A[1]], [C[0] - A[0], C[1] - A[1]]);
    return {
      titre: "Trois points alignés ?",
      enonce: `$${P("A", A)}$, $${P("B", B)}$ et $${P("C", C)}$.`,
      questions: [
        { texte: `Ordonnée de $${vec("AC")}$ :`, reponse: valeur(C[1] - A[1]), competence: "coordonnees", correction: `$${C[1]} - ${par(A[1])} = ${C[1] - A[1]}$.` },
        { texte: `$\\det(${vec("AB")}, ${vec("AC")}) = \\dots$`, reponse: valeur(d), competence: "colinearite", correction: `$${vec("AB")}${co(u)}$, $${vec("AC")}${co([C[0] - A[0], C[1] - A[1]])}$ : $${par(u[0])} \\times ${par(C[1] - A[1])} - ${par(u[1])} \\times ${par(C[0] - A[0])} = ${d}$.` },
        { texte: "Les points $A$, $B$, $C$ sont-ils alignés ?", reponse: qcm(["Oui", "Non"], d === 0 ? 0 : 1), competence: "alignement", correction: d === 0 ? "Le déterminant est nul : les vecteurs sont colinéaires, les points sont alignés." : "Le déterminant n'est pas nul : les points ne sont pas alignés." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const A = pt(), B = pt(), k = choix([2, 3, -1, -2]);
    const M = [A[0] + k * (B[0] - A[0]), A[1] + k * (B[1] - A[1])];
    return {
      titre: "Point défini par une égalité vectorielle",
      enonce: `$${P("A", A)}$ et $${P("B", B)}$. Le point $M$ vérifie $${vec("AM")} = ${k}${vec("AB")}$.`,
      questions: [
        { texte: "Abscisse de $M$ :", reponse: valeur(M[0]), competence: "produitReel", correction: `$x_M - ${par(A[0])} = ${k} \\times ${par(B[0] - A[0])}$, donc $x_M = ${M[0]}$.` },
        { texte: "Ordonnée de $M$ :", reponse: valeur(M[1]), competence: "produitReel", correction: `$y_M = ${A[1]} + ${k} \\times ${par(B[1] - A[1])} = ${M[1]}$.` },
        { texte: "Les points $A$, $B$, $M$ sont :", reponse: qcm(["alignés", "non alignés", "on ne peut pas savoir"], 0), competence: "alignement", correction: `$${vec("AM")}$ et $${vec("AB")}$ sont colinéaires : $A$, $B$, $M$ sont alignés.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const A = pt(), B = pt(), C = pt();
    const u = [B[0] - A[0], B[1] - A[1]], k = choix([2, -1, 3, -2]), par2 = choix([true, false]);
    const D2 = [C[0] + k * u[0], C[1] + k * u[1] + (par2 ? 0 : choix([-1, 1, 2]))];
    const v = [D2[0] - C[0], D2[1] - C[1]], d = det(u, v);
    return {
      titre: "Droites parallèles ?",
      enonce: `$${P("A", A)}$, $${P("B", B)}$, $${P("C", C)}$, $${P("D", D2)}$.`,
      questions: [
        { texte: `$\\det(${vec("AB")}, ${vec("CD")}) = \\dots$`, reponse: valeur(d), competence: "colinearite", correction: `$${vec("AB")}${co(u)}$, $${vec("CD")}${co(v)}$ : $${par(u[0])} \\times ${par(v[1])} - ${par(u[1])} \\times ${par(v[0])} = ${d}$.` },
        { texte: "Les droites $(AB)$ et $(CD)$ sont-elles parallèles ?", reponse: qcm(["Oui", "Non"], d === 0 ? 0 : 1), competence: "alignement", correction: d === 0 ? "Vecteurs directeurs colinéaires : droites parallèles." : "Vecteurs directeurs non colinéaires : droites sécantes." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = choix([1, 2, 3, 4]), s = choix([1, 4, 9]);
    return {
      titre: "Colinéarité avec paramètre",
      enonce: `$\\vec{u}\\begin{pmatrix} m \\\\ ${s} \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} ${k * k} \\\\ m \\end{pmatrix}$, où $m$ est un réel.`,
      questions: [
        { texte: "$\\det(\\vec{u}, \\vec{v})$ en fonction de $m$ :", reponse: expr(`m^2-${s * k * k}`, `m^2 - ${s * k * k}`, ["m"]), competence: "colinearite", correction: `$m \\times m - ${s} \\times ${k * k} = m^2 - ${s * k * k}$.` },
        { texte: "Valeur positive de $m$ pour laquelle $\\vec{u}$ et $\\vec{v}$ sont colinéaires :", reponse: valeur(Math.sqrt(s) * k), competence: "colinearite", correction: `$m^2 = ${s * k * k}$ : $m = ${Math.sqrt(s) * k}$ ou $m = -${Math.sqrt(s) * k}$.` },
        { texte: "Nombre de valeurs de $m$ qui conviennent :", reponse: valeur(2), competence: "colinearite", correction: `$m = \\pm ${Math.sqrt(s) * k}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const A = [entier(-5, 0), entier(-5, 0)], B = [A[0] + 2 * entier(1, 4), A[1] + 2 * entier(-2, 2)], C = [A[0] + 2 * entier(-2, 2), A[1] + 2 * entier(1, 4)];
    const I = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], J = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    const ij = [J[0] - I[0], J[1] - I[1]], bc = [C[0] - B[0], C[1] - B[1]];
    return {
      titre: "Théorème des milieux",
      enonce: `$${P("A", A)}$, $${P("B", B)}$, $${P("C", C)}$. $I$ est le milieu de $[AB]$ et $J$ celui de $[AC]$.`,
      questions: [
        { texte: `Abscisse de $${vec("IJ")}$ :`, reponse: valeur(ij[0]), competence: "coordonnees", correction: `$I(${I[0]}\\,;${I[1]})$, $J(${J[0]}\\,;${J[1]})$ : $${J[0]} - ${par(I[0])} = ${ij[0]}$.` },
        { texte: `Ordonnée de $${vec("IJ")}$ :`, reponse: valeur(ij[1]), competence: "coordonnees", correction: `$${J[1]} - ${par(I[1])} = ${ij[1]}$.` },
        { texte: `Réel $k$ tel que $${vec("IJ")} = k${vec("BC")}$ :`, reponse: fraction(1, 2), competence: "produitReel", correction: `$${vec("BC")}${co(bc)}$ et $${vec("IJ")}${co(ij)}$ : $k = \\dfrac{1}{2}$.` },
        { texte: "Les droites $(IJ)$ et $(BC)$ sont :", reponse: qcm(["parallèles", "sécantes", "perpendiculaires"], 0), competence: "alignement", correction: "Vecteurs colinéaires : les droites sont parallèles (théorème des milieux)." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const k = choix([3, 4, 5]), aligne = choix([true, false]);
    // P tel que AP = (1/k)AB + t AC ; P est sur (BJ) (J milieu de [AC]) si t = (k - 1)/(2k)
    const tNum = aligne ? k - 1 : k + 1, tDen = 2 * k;
    return {
      titre: "Alignement dans un repère du triangle",
      enonce: `$ABC$ est un triangle, $J$ est le milieu de $[AC]$ et $P$ est défini par $${vec("AP")} = \\dfrac{1}{${k}}${vec("AB")} + ${texFrac(tNum, tDen)}${vec("AC")}$. On travaille dans le repère $(A\\,;${vec("AB")}, ${vec("AC")})$.`,
      questions: [
        { texte: "Ordonnée de $J$ :", reponse: fraction(1, 2), competence: "coordonnees", correction: "$A(0\\,;0)$, $C(0\\,;1)$ donc $J\\left(0\\,;\\dfrac{1}{2}\\right)$." },
        { texte: `Abscisse de $${vec("BP")}$ :`, reponse: fraction(1 - k, k), competence: "coordonnees", correction: `$B(1\\,;0)$ et $P\\left(\\dfrac{1}{${k}}\\,;${texFrac(tNum, tDen)}\\right)$ : $\\dfrac{1}{${k}} - 1 = ${texFrac(1 - k, k)}$.` },
        { texte: `$\\det(${vec("BP")}, ${vec("BJ")}) = \\dots$`, reponse: fraction(1 - k + tNum, 2 * k), competence: "colinearite", correction: `$${vec("BJ")}\\begin{pmatrix} -1 \\\\ \\frac{1}{2} \\end{pmatrix}$ : $${texFrac(1 - k, k)} \\times \\dfrac{1}{2} - ${texFrac(tNum, tDen)} \\times (-1) = ${texFrac(1 - k + tNum, 2 * k)}$.` },
        { texte: "Les points $B$, $P$, $J$ sont-ils alignés ?", reponse: qcm(["Oui", "Non"], aligne ? 0 : 1), competence: "alignement", correction: aligne ? "Le déterminant est nul : $P$ est sur la droite $(BJ)$, la médiane issue de $B$." : "Le déterminant n'est pas nul : les points ne sont pas alignés." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
