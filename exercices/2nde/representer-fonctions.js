// Banque d'exercices interactifs : Seconde, Représenter algébriquement et graphiquement les fonctions.
import { entier, entierNonNul, choix, nb, texFrac, texSomme, valeur, fraction, expr, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  image: { libelle: "Calculer une image", partie: "Cours", titre: "1. Notion de fonction" },
  antecedent: { libelle: "Rechercher des antécédents", partie: "Fiches méthodes", titre: "Calculer une image, chercher un antécédent" },
  definition: { libelle: "Ensemble de définition", partie: "Cours", titre: "1. Notion de fonction" },
  courbe: { libelle: "Courbe représentative, point sur la courbe", partie: "Cours", titre: "2. Courbe représentative" },
  signe: { libelle: "Tableau de signes (produit, quotient)", partie: "Cours", titre: "4. Tableau de signes" },
  parite: { libelle: "Fonctions paires et impaires", partie: "Cours", titre: "6. Parité" },
  graphique: { libelle: "Résoudre graphiquement f(x) = k, f(x) < g(x)", partie: "Cours", titre: "5. Résoudre f(x) = g(x) et f(x) < g(x)" },
  modeliser: { libelle: "Modéliser une situation par une fonction", partie: "Cours", titre: "7. Modéliser par une fonction" },
};

const X = ["x"];
const tri = (a, b, c) => texSomme([[a, "x^2"], [b, "x"], [c, ""]]);
// Tableau de valeurs en LaTeX
const tableau = (xs, ys) => `$\\begin{array}{|c|${xs.map(() => "c").join("|")}|} \\hline x & ${xs.join(" & ")} \\\\ \\hline f(x) & ${ys.join(" & ")} \\\\ \\hline \\end{array}$`;

const automatismes = [  () => {
    const a = entierNonNul(-3, 3), b = entier(-6, 6), c = entier(-9, 9), x = entier(-4, 4);
    return { texte: `$f(x) = ${tri(a, b, c)}$. Calculer $f(${x})$.`, reponse: valeur(a * x * x + b * x + c), competence: "image", correction: `$f(${x}) = ${par(a)} \\times ${par(x)}^2 + ${par(b)} \\times ${par(x)} + ${par(c)} = ${a * x * x + b * x + c}$.` };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-9, 9), y = entier(-12, 12);
    return { texte: `$f(x) = ${texSomme([[a, "x"], [b, ""]])}$. Antécédent de $${y}$ par $f$ :`, reponse: fraction(y - b, a), competence: "antecedent", correction: `$${texSomme([[a, "x"], [b, ""]])} = ${y} \\iff x = ${texFrac(y - b, a)}$.` };
  },
  () => {
    const k = entier(1, 9) ** 2 * choix([1, 1, 0, -1]);
    const n = k > 0 ? 2 : k === 0 ? 1 : 0;
    return { texte: `$f(x) = x^2$. Combien le nombre $${k}$ a-t-il d'antécédents par $f$ ?`, reponse: valeur(n), competence: "antecedent", correction: k > 0 ? `$\\pm ${Math.sqrt(k)}$.` : k === 0 ? "Seulement $0$." : "Un carré est positif : aucun." };
  },
  () => {
    const k = entierNonNul(-8, 8);
    return { texte: `Quelle valeur est interdite pour $f(x) = \\dfrac{3}{x ${k > 0 ? "-" : "+"} ${Math.abs(k)}}$ ?`, reponse: valeur(k), competence: "definition", correction: `Le dénominateur s'annule pour $x = ${k}$ : $f$ est définie sur $\\mathbb{R} \\setminus \\{${k}\\}$.` };
  },
  () => {
    const k = entier(-8, 8);
    return { texte: `$f(x) = \\sqrt{x ${k > 0 ? "-" : "+"} ${Math.abs(k)}}$ est définie sur $[a\\,;+\\infty[$. Que vaut $a$ ?`, reponse: valeur(k), competence: "definition", correction: `Il faut $x ${k > 0 ? "-" : "+"} ${Math.abs(k)} \\geqslant 0$, soit $x \\geqslant ${k}$.` };
  },
  () => {
    const a = entierNonNul(-3, 3), b = entier(-5, 5), c = entier(-6, 6), x = entier(-3, 3), ok = choix([true, false]);
    const y = a * x * x + b * x + c + (ok ? 0 : entierNonNul(-2, 2));
    return { texte: `Le point $A(${x}\\,;${y})$ appartient-il à la courbe de $f(x) = ${tri(a, b, c)}$ ?`, reponse: qcm(["Oui", "Non"], ok ? 0 : 1), competence: "courbe", correction: `$f(${x}) = ${a * x * x + b * x + c}$ ${ok ? "=" : "\\neq"} $${y}$.` };
  },
  () => {
    const xs = [-2, -1, 0, 1, 2, 3], ys = xs.map(() => entier(-5, 5)), i = entier(0, 5);
    return { texte: `On donne le tableau de valeurs : ${tableau(xs, ys)} Image de $${xs[i]}$ par $f$ :`, reponse: valeur(ys[i]), competence: "image", correction: `On lit sous $${xs[i]}$ : $f(${xs[i]}) = ${ys[i]}$.` };
  },
  () => {
    const xs = [-2, -1, 0, 1, 2, 3], ys = xs.map(() => entier(-4, 4)), y = choix(ys);
    const n = ys.filter((v) => v === y).length;
    return { texte: `On donne le tableau de valeurs complet de $f$ sur $\\{-2, -1, 0, 1, 2, 3\\}$ : ${tableau(xs, ys)} Combien $${y}$ a-t-il d'antécédents ?`, reponse: valeur(n), competence: "antecedent", correction: `$${y}$ apparaît $${n}$ fois dans la ligne des images.` };
  },
  () => {
    const [f, rep, c] = choix([
      ["x^2 + 1", 0, "$f(-x) = (-x)^2 + 1 = f(x)$ : paire."],
      ["x^3 - x", 1, "$f(-x) = -x^3 + x = -f(x)$ : impaire."],
      ["\\dfrac{1}{x}", 1, "$f(-x) = -\\dfrac{1}{x} = -f(x)$ : impaire."],
      ["x^2 + x", 2, "$f(-1) = 0$ et $f(1) = 2$ : ni paire ni impaire."],
      ["|x|", 0, "$|-x| = |x|$ : paire."],
      ["2x + 1", 2, "$f(-1) = -1$, $f(1) = 3$ : ni paire ni impaire."],
      ["x^4 - 3x^2", 0, "Que des puissances paires : paire."],
      ["5x", 1, "$f(-x) = -5x = -f(x)$ : impaire."],
    ]);
    return { texte: `La fonction $f : x \\mapsto ${f}$ est :`, reponse: qcm(["paire", "impaire", "ni paire ni impaire"], rep), competence: "parite", correction: c };
  },
  () => {
    const a = entierNonNul(-3, 3), b = entier(-5, 5), x = entier(-4, 4);
    return { texte: `$f$ est paire et $f(${x === 0 ? 1 : x}) = ${a * 7 + b}$. Que vaut $f(${x === 0 ? -1 : -x})$ ?`, reponse: valeur(a * 7 + b), competence: "parite", correction: "Pour une fonction paire, $f(-x) = f(x)$." };
  },
  () => {
    const x = entier(1, 6), y = entierNonNul(-9, 9);
    return { texte: `$f$ est impaire et $f(${x}) = ${y}$. Que vaut $f(-${x})$ ?`, reponse: valeur(-y), competence: "parite", correction: `Pour une fonction impaire, $f(-x) = -f(x)$ : $f(-${x}) = ${-y}$.` };
  },
  () => {
    const c = entier(1, 5), p = entier(2, 9);
    return { texte: `Un taxi facture $${c}$ € de prise en charge puis $${nb(p / 2)}$ € par kilomètre. Prix en euros pour $x$ km :`, reponse: expr(`${c}+${p / 2}*x`, `${c} + ${nb(p / 2)}x`, X), competence: "modeliser", correction: `$f(x) = ${c} + ${nb(p / 2)}x$.` };
  },
  () => {
    const a = entier(1, 3), b = entier(-4, 4), m = entier(-3, 3), p = entier(-4, 4);
    // x tel que f(x) = g(x) avec f(x) = x² et g affine : sol entières
    const x1 = entier(-4, 0), x2 = entier(1, 4);
    return { texte: `Les courbes de $f(x) = x^2$ et $g(x) = ${texSomme([[x1 + x2, "x"], [-x1 * x2, ""]])}$ se coupent en deux points. Abscisse la plus grande :`, reponse: valeur(x2), competence: "graphique", correction: `$x^2 = ${texSomme([[x1 + x2, "x"], [-x1 * x2, ""]])} \\iff ${texSomme([[1, "x^2"], [-(x1 + x2), "x"], [x1 * x2, ""]])} = 0 \\iff (x - ${par(x1)})(x - ${x2}) = 0$ : $x = ${x1}$ ou $x = ${x2}$.`.replace("(x - 0)", "x") };
  },  () => {
    const x1 = entier(-6, 0), x2 = entier(1, 6), s = choix([1, -1]);
    return { texte: `Signe de $${s < 0 ? "-" : ""}(x - ${par(x1)})(x - ${x2})$ sur $]${x1}\\,;${x2}[$ :`.replace("(x - 0)", "x"), reponse: qcm(["positif", "négatif"], s > 0 ? 1 : 0), competence: "signe", correction: `Entre les racines, $x - ${par(x1)} > 0$ et $x - ${x2} < 0$ : le produit est négatif${s < 0 ? ", et le signe moins le rend positif" : ""}.`.replace("x - (0)", "x").replace("x - 0", "x") };
  },
  () => {
    const a = entier(1, 5), b = entierNonNul(-6, 6), c = entier(1, 5), d = entierNonNul(-6, 6);
    if (-b * c === -d * a) return automatismes[14]();
    return { texte: `Sur combien d'intervalles (parmi les trois délimités par les racines) le produit $(${texSomme([[a, "x"], [b, ""]])})(${texSomme([[c, "x"], [d, ""]])})$ est-il positif ?`, reponse: valeur(2), competence: "signe", correction: `Racines $${texFrac(-b, a)}$ et $${texFrac(-d, c)}$. Les deux coefficients de $x$ sont positifs : le produit est positif à l'extérieur des racines (deux intervalles) et négatif entre elles.` };
  },
];

const exercices = [  { niveau: 1, creer() {
    const a = entierNonNul(-3, 3), b = entier(-5, 5), c = entier(-6, 6);
    return {
      titre: "Images par une fonction polynôme",
      enonce: `$f(x) = ${tri(a, b, c)}$.`,
      questions: [
        { texte: "$f(0) = \\dots$", reponse: valeur(c), competence: "image", correction: `$f(0) = ${c}$.` },
        { texte: "$f(1) = \\dots$", reponse: valeur(a + b + c), competence: "image", correction: `$${a} + ${par(b)} + ${par(c)} = ${a + b + c}$.` },
        { texte: "$f(-2) = \\dots$", reponse: valeur(4 * a - 2 * b + c), competence: "image", correction: `$${par(a)} \\times 4 + ${par(b)} \\times (-2) + ${par(c)} = ${4 * a - 2 * b + c}$.` },
        { texte: "$f\\left(\\dfrac{1}{2}\\right) = \\dots$", reponse: fraction(a + 2 * b + 4 * c, 4), competence: "image", correction: `$\\dfrac{${a}}{4} + \\dfrac{${b}}{2} + ${par(c)} = ${texFrac(a + 2 * b + 4 * c, 4)}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const xs = [-3, -2, -1, 0, 1, 2, 3], ys = xs.map(() => entier(-3, 3));
    const max = Math.max(...ys), y0 = ys[3];
    return {
      titre: "Lire un tableau de valeurs",
      enonce: `Voici le tableau de valeurs de $f$ sur $\\{-3, \\dots, 3\\}$ : ${tableau(xs, ys)}`,
      questions: [
        { texte: "Image de $0$ :", reponse: valeur(y0), competence: "image", correction: `$f(0) = ${y0}$.` },
        { texte: `Nombre d'antécédents de $${max}$ :`, reponse: valeur(ys.filter((v) => v === max).length), competence: "antecedent", correction: `On compte les $${max}$ dans la ligne des images.` },
        { texte: "Nombre de valeurs de $x$ telles que $f(x) < 0$ :", reponse: valeur(ys.filter((v) => v < 0).length), competence: "graphique", correction: `Les images strictement négatives : $${ys.filter((v) => v < 0).length}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const k = entierNonNul(-5, 5), a = entier(1, 5);
    return {
      titre: "Ensemble de définition",
      enonce: `$f(x) = \\dfrac{${a}x}{x ${k > 0 ? "-" : "+"} ${Math.abs(k)}}$ et $g(x) = \\sqrt{${a}x ${k > 0 ? "-" : "+"} ${Math.abs(a * k)}}$.`,
      questions: [
        { texte: "Valeur interdite pour $f$ :", reponse: valeur(k), competence: "definition", correction: `$x - ${par(k)} = 0 \\iff x = ${k}$.` },
        { texte: "$g$ est définie sur $[a\\,;+\\infty[$ avec $a = \\dots$", reponse: valeur(k), competence: "definition", correction: `$${a}x - ${par(a * k)} \\geqslant 0 \\iff x \\geqslant ${k}$.` },
        { texte: `$f(${k + 1}) = \\dots$`, reponse: valeur(a * (k + 1)), competence: "image", correction: `$\\dfrac{${a} \\times ${par(k + 1)}}{1} = ${a * (k + 1)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const m = entierNonNul(-3, 3), p = entier(-5, 5);
    const x1 = entier(-4, 0), x2 = entier(1, 4);
    return {
      titre: "Antécédents par une fonction du second degré",
      enonce: `$f(x) = (x - ${par(x1)})(x - ${x2})$.`.replace("(x - 0)", "x"),
      questions: [
        { texte: "Plus petit antécédent de $0$ :", reponse: valeur(x1), competence: "antecedent", correction: `Produit nul : $x = ${x1}$ ou $x = ${x2}$.` },
        { texte: "Plus grand antécédent de $0$ :", reponse: valeur(x2), competence: "antecedent", correction: `$x = ${x2}$.` },
        { texte: "Image de $0$ :", reponse: valeur(x1 * x2), competence: "image", correction: `$f(0) = ${par(-x1)} \\times ${par(-x2)} = ${x1 * x2}$.`.replace("(-0)", "0").replace("-0 ", "0 ") },
        { texte: `Antécédent de $${x1 * x2}$ autre que $0$ :`, reponse: valeur(x1 + x2), competence: "antecedent", correction: `$f(x) = x^2 - ${par(x1 + x2)}x + ${par(x1 * x2)} = ${x1 * x2} \\iff x(x - ${par(x1 + x2)}) = 0$ : $x = ${x1 + x2}$.` },
      ].filter((q, i) => i < 3 || x1 + x2 !== 0),
    };
  } },
  { niveau: 3, creer() {
    const L = entier(10, 30);
    return {
      titre: "Aire d'un rectangle de périmètre fixé",
      enonce: `Un rectangle a un périmètre de $${2 * L}$ cm. On note $x$ sa largeur (en cm) et $A(x)$ son aire.`,
      questions: [
        { texte: "Longueur en fonction de $x$ :", reponse: expr(`${L}-x`, `${L} - x`, X), competence: "modeliser", correction: `$2(x + \\ell) = ${2 * L}$ donc $\\ell = ${L} - x$.` },
        { texte: "$A(x) = \\dots$", reponse: expr(`x*(${L}-x)`, `x(${L} - x)`, X), competence: "modeliser", correction: `$A(x) = x(${L} - x)$.` },
        { texte: "Ensemble de définition $]0\\,;b[$ : $b = \\dots$", reponse: valeur(L), competence: "definition", correction: `Il faut $x > 0$ et $${L} - x > 0$.` },
        { texte: `$A(${Math.floor(L / 2)}) = \\dots$`, reponse: valeur(Math.floor(L / 2) * (L - Math.floor(L / 2))), competence: "image", correction: `$${Math.floor(L / 2)} \\times ${L - Math.floor(L / 2)} = ${Math.floor(L / 2) * (L - Math.floor(L / 2))}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const x1 = entier(-4, -1), x2 = entier(1, 4);
    const m = x1 + x2, p = -x1 * x2;
    return {
      titre: "Résoudre graphiquement f(x) > g(x)",
      enonce: `$f(x) = x^2$ et $g(x) = ${texSomme([[m, "x"], [p, ""]])}$. Les courbes se coupent aux points d'abscisses $${x1}$ et $${x2}$.`,
      questions: [
        { texte: `Vérifier : $f(${x2}) = g(${x2}) = \\dots$`, reponse: valeur(x2 * x2), competence: "courbe", correction: `$${x2}^2 = ${x2 * x2}$ et $${m} \\times ${x2} + ${p} = ${m * x2 + p}$.` },
        { texte: "Sur quel ensemble la parabole est-elle au-dessus de la droite ($f(x) > g(x)$) ?", reponse: qcmMelange(`$]-\\infty\\,;${x1}[ \\cup ]${x2}\\,;+\\infty[$`, `$]${x1}\\,;${x2}[$`, `$]${x2}\\,;+\\infty[$`, `$[${x1}\\,;${x2}]$`), competence: "graphique", correction: `Pour $x = 0$ : $f(0) = 0 < g(0) = ${p}$ ; la parabole est sous la droite entre les points d'intersection, au-dessus à l'extérieur.` },
        { texte: "Nombre d'entiers $n$ tels que $f(n) \\leqslant g(n)$ :", reponse: valeur(x2 - x1 + 1), competence: "graphique", correction: `Les entiers de $${x1}$ à $${x2}$ : $${x2 - x1 + 1}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entier(1, 4), b = entier(1, 6);
    return {
      titre: "Étudier la parité",
      enonce: `$f(x) = ${a}x^3 - ${b}x$ et $g(x) = ${a}x^2 + ${b}$.`,
      questions: [
        { texte: "$f(-x)$ en fonction de $x$ :", reponse: expr(`-${a}*x^3+${b}*x`, `-${a === 1 ? "" : a}x^3 + ${b === 1 ? "" : b}x`, X), competence: "parite", correction: `$${a}(-x)^3 - ${b}(-x) = -${a}x^3 + ${b}x = -f(x)$.` },
        { texte: "$f$ est :", reponse: qcm(["paire", "impaire", "ni l'un ni l'autre"], 1), competence: "parite", correction: "$f(-x) = -f(x)$ : impaire ; sa courbe est symétrique par rapport à l'origine." },
        { texte: "$g$ est :", reponse: qcm(["paire", "impaire", "ni l'un ni l'autre"], 0), competence: "parite", correction: "$g(-x) = g(x)$ : paire ; symétrie par rapport à l'axe des ordonnées." },
        { texte: "$(f \\times g)$ est :", reponse: qcm(["paire", "impaire", "ni l'un ni l'autre"], 1), competence: "parite", correction: "$f(-x)g(-x) = -f(x)g(x)$ : impaire." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const v = entier(40, 90), t = entier(2, 5);
    return {
      titre: "Modéliser un trajet",
      enonce: `Une voiture part d'une ville à $${v}$ km/h. Un cycliste est parti $1$ h plus tôt, du même endroit, à $${Math.round(v / 3)}$ km/h. On note $t$ le temps (en h) depuis le départ de la voiture.`,
      questions: [
        { texte: "Distance parcourue par la voiture :", reponse: { type: "expr", attendu: `${v}*t`, tex: `${v}t`, lettres: ["t"] }, competence: "modeliser", correction: `$d_V(t) = ${v}t$.` },
        { texte: "Distance parcourue par le cycliste :", reponse: { type: "expr", attendu: `${Math.round(v / 3)}*(t+1)`, tex: `${Math.round(v / 3)}(t + 1)`, lettres: ["t"] }, competence: "modeliser", correction: `Il roule depuis $t + 1$ heures : $${Math.round(v / 3)}(t + 1)$.` },
        { texte: "Temps (h) au bout duquel la voiture rattrape le cycliste :", reponse: fraction(Math.round(v / 3), v - Math.round(v / 3)), competence: "graphique", correction: `$${v}t = ${Math.round(v / 3)}t + ${Math.round(v / 3)} \\iff t = ${texFrac(Math.round(v / 3), v - Math.round(v / 3))}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = entier(2, 5);
    return {
      titre: "Fonction définie par morceaux",
      enonce: `$f(x) = x^2$ si $x \\leqslant ${a}$, et $f(x) = ${2 * a}x - ${a * a}$ si $x > ${a}$.`,
      questions: [
        { texte: `$f(${a}) = \\dots$`, reponse: valeur(a * a), competence: "image", correction: `$${a} \\leqslant ${a}$ : $f(${a}) = ${a * a}$.` },
        { texte: `$f(${a + 2}) = \\dots$`, reponse: valeur(2 * a * (a + 2) - a * a), competence: "image", correction: `$${2 * a} \\times ${a + 2} - ${a * a} = ${2 * a * (a + 2) - a * a}$.` },
        { texte: `Antécédent positif de $${3 * a * a}$ :`, reponse: valeur(2 * a), competence: "antecedent", correction: `Sur $]-\\infty\\,;${a}]$, $x^2 \\leqslant ${a * a}$ sauf pour $x \\leqslant -${a}$ : $x^2 = ${3 * a * a}$ donne $x = -${a}\\sqrt{3}$ (qui convient). Sur $]${a}\\,;+\\infty[$ : $${2 * a}x - ${a * a} = ${3 * a * a} \\iff x = ${2 * a}$. On demande la solution positive : $${2 * a}$.` },
        { texte: "Nombre total d'antécédents de $" + 3 * a * a + "$ :", reponse: valeur(2), competence: "antecedent", correction: `$-${a}\\sqrt{3}$ et $${2 * a}$.` },
      ],
    };
  } },  { niveau: 2, creer() {
    const x1 = entier(-6, -1), x2 = entier(1, 6);
    return {
      titre: "Tableau de signes d'un produit",
      enonce: `$P(x) = (x - ${par(x1)})(${x2} - x)$.`,
      questions: [
        { texte: "Plus petite valeur qui annule $P$ :", reponse: valeur(x1), competence: "signe", correction: `$x = ${x1}$.` },
        { texte: `Signe de $P(x)$ sur $]${x1}\\,;${x2}[$ :`, reponse: qcm(["positif", "négatif"], 0), competence: "signe", correction: `$x - ${par(x1)} > 0$ et $${x2} - x > 0$ : positif.` },
        { texte: `Signe de $P(x)$ pour $x > ${x2}$ :`, reponse: qcm(["positif", "négatif"], 1), competence: "signe", correction: `$${x2} - x < 0$ : négatif.` },
        { texte: "Nombre d'entiers $n$ tels que $P(n) > 0$ :", reponse: valeur(x2 - x1 - 1), competence: "signe", correction: `Les entiers strictement entre $${x1}$ et $${x2}$ : $${x2 - x1 - 1}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entier(1, 4), b = entierNonNul(-6, 6), k = entierNonNul(-5, 5);
    return {
      titre: "Signe d'un quotient",
      enonce: `$Q(x) = \\dfrac{${texSomme([[a, "x"], [b, ""]])}}{x - ${par(k)}}$.`,
      questions: [
        { texte: "Valeur interdite :", reponse: valeur(k), competence: "signe", correction: `$x = ${k}$.` },
        { texte: "Valeur qui annule $Q$ :", reponse: fraction(-b, a), competence: "signe", correction: `$x = ${texFrac(-b, a)}$.` },
        { texte: `Signe de $Q(x)$ pour $x$ très grand :`, reponse: qcm(["positif", "négatif"], 0), competence: "signe", correction: "Numérateur et dénominateur sont positifs." },
        { texte: "$Q(x) < 0$ sur :", reponse: -b / a === k ? qcm(["aucun intervalle", "un intervalle"], 0) : qcm(["l'intervalle compris entre les deux valeurs", "l'extérieur des deux valeurs"], 0), competence: "signe", correction: -b / a === k ? "Le quotient se simplifie en une constante positive." : `Entre $${texFrac(-b, a)}$ et $${k}$, numérateur et dénominateur sont de signes contraires.` },
      ],
    };
  } },

];

export default { competences, automatismes, exercices };
