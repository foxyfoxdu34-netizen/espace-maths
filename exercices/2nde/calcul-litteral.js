// Banque d'exercices interactifs : Seconde, Calcul littéral.
import { entier, entierNonNul, choix, nb, texFrac, texSomme, txtSomme, expr, valeur, fraction, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  developper: { libelle: "Développer et réduire", partie: "Cours", titre: "T-developper" },
  identites: { libelle: "Identités remarquables", partie: "Cours", titre: "T-identites" },
  factoriser: { libelle: "Factoriser", partie: "Fiches méthodes", titre: "T-factoriser" },
  equations: { libelle: "Résoudre une équation (premier degré, produit nul)", partie: "Cours", titre: "T-equations" },
  inequations: { libelle: "Résoudre une inéquation du premier degré", partie: "Cours", titre: "T-inequations" },
  formules: { libelle: "Transformer une formule, isoler une variable", partie: "Fiches méthodes", titre: "T-formules" },
  quotients: { libelle: "Équations quotient et carré", partie: "Fiches méthodes", titre: "T-quotients" },
};

const X = ["x"];
const lin = (a, b, v = "x") => texSomme([[a, v], [b, ""]]);
const linT = (a, b) => txtSomme([[a, "x"], [b, ""]]);
const tri = (a, b, c) => texSomme([[a, "x^2"], [b, "x"], [c, ""]]);
const triT = (a, b, c) => txtSomme([[a, "x^2"], [b, "x"], [c, ""]]);

const automatismes = [
  () => {
    const k = entierNonNul(-6, 6), a = entierNonNul(-5, 5), b = entierNonNul(-9, 9);
    return { texte: `Développer $${k}(${lin(a, b)})$.`, reponse: expr(linT(k * a, k * b), lin(k * a, k * b), X), competence: "developper", correction: `$${k} \\times ${par(a)}x + ${par(k)} \\times ${par(b)} = ${lin(k * a, k * b)}$.` };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entierNonNul(-6, 6), c = entierNonNul(-4, 4), d = entierNonNul(-6, 6);
    return { texte: `Développer et réduire $(${lin(a, b)})(${lin(c, d)})$.`, reponse: expr(triT(a * c, a * d + b * c, b * d), tri(a * c, a * d + b * c, b * d), X), competence: "developper", correction: `$${par(a)}x \\times ${par(c)}x + ${par(a)}x \\times ${par(d)} + ${par(b)} \\times ${par(c)}x + ${par(b)} \\times ${par(d)} = ${tri(a * c, a * d + b * c, b * d)}$.` };
  },
  () => {
    const a = entier(1, 5), b = entier(1, 9), s = choix([1, -1]);
    return { texte: `Développer $(${lin(a, s * b)})^2$.`, reponse: expr(triT(a * a, 2 * a * s * b, b * b), tri(a * a, 2 * a * s * b, b * b), X), competence: "identites", correction: `$(a ${s > 0 ? "+" : "-"} b)^2 = a^2 ${s > 0 ? "+" : "-"} 2ab + b^2$ : $${tri(a * a, 2 * a * s * b, b * b)}$.` };
  },
  () => {
    const a = entier(1, 6), b = entier(1, 9);
    return { texte: `Développer $(${lin(a, b)})(${lin(a, -b)})$.`, reponse: expr(triT(a * a, 0, -b * b), tri(a * a, 0, -b * b), X), competence: "identites", correction: `$(a + b)(a - b) = a^2 - b^2$ : $${a === 1 ? "" : a * a}x^2 - ${b * b}$.` };
  },
  () => {
    const a = entier(1, 6), b = entier(1, 9);
    return { texte: `Factoriser $${tri(a * a, 0, -b * b)}$.`, reponse: expr(`(${a}*x+${b})*(${a}*x-${b})`, `(${lin(a, b)})(${lin(a, -b)})`, X), competence: "factoriser", correction: `$${tri(a * a, 0, -b * b)} = (${a === 1 ? "" : a}x)^2 - ${b}^2 = (${lin(a, b)})(${lin(a, -b)})$.` };
  },
  () => {
    const a = entier(1, 4), b = entier(1, 7), s = choix([1, -1]);
    return { texte: `Factoriser $${tri(a * a, 2 * a * b * s, b * b)}$.`, reponse: expr(`(${a}*x+(${s * b}))^2`, `(${lin(a, s * b)})^2`, X), competence: "factoriser", correction: `On reconnaît $a^2 ${s > 0 ? "+" : "-"} 2ab + b^2$ avec $a = ${a === 1 ? "" : a}x$ et $b = ${b}$ : $(${lin(a, s * b)})^2$.` };
  },
  () => {
    const k = entier(2, 7), a = entierNonNul(-5, 5), b = entierNonNul(-6, 6);
    return { texte: `Factoriser $${tri(k * a, k * b, 0)}$ par $x$ : $${tri(k * a, k * b, 0)} = x(\\dots)$.`, reponse: expr(linT(k * a, k * b), lin(k * a, k * b), X), competence: "factoriser", correction: `$${tri(k * a, k * b, 0)} = x(${lin(k * a, k * b)})$.` };
  },
  () => {
    const a = entierNonNul(-6, 6), b = entier(-9, 9), c = entier(-9, 9);
    return { texte: `Résoudre $${lin(a, b)} = ${c}$.`, reponse: fraction(c - b, a), competence: "equations", correction: `$${a === 1 ? "" : a === -1 ? "-" : a}x = ${c} - ${par(b)} = ${c - b}$, donc $x = ${texFrac(c - b, a)}$.` };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-9, 9); let c; do c = entierNonNul(-5, 5); while (c === a);
    const d = entier(-9, 9);
    return { texte: `Résoudre $${lin(a, b)} = ${lin(c, d)}$.`, reponse: fraction(d - b, a - c), competence: "equations", correction: `$${par(a)}x - ${par(c)}x = ${d} - ${par(b)}$, soit $${a - c}x = ${d - b}$ et $x = ${texFrac(d - b, a - c)}$.` };
  },
  () => {
    const x1 = entier(-9, 9), x2 = entier(-9, 9), a = choix([1, 2, 3]);
    return { texte: `Donner la plus grande solution de $(${lin(1, -x1)})(${lin(a, -a * x2)}) = 0$.`, reponse: valeur(Math.max(x1, x2)), competence: "equations", correction: `Un produit est nul si l'un des facteurs est nul : $x = ${x1}$ ou $x = ${x2}$. La plus grande est $${Math.max(x1, x2)}$.` };
  },
  () => {
    const a = entierNonNul(-6, 6), b = entier(-9, 9), c = entier(-9, 9);
    const s = fraction(c - b, a), sens = a > 0 ? "<" : ">";
    return { texte: `L'ensemble des solutions de $${lin(a, b)} < ${c}$ est :`, reponse: qcmMelange(a > 0 ? `$\\left]-\\infty\\,;${texFrac(c - b, a)}\\right[$` : `$\\left]${texFrac(c - b, a)}\\,;+\\infty\\right[$`, a > 0 ? `$\\left]${texFrac(c - b, a)}\\,;+\\infty\\right[$` : `$\\left]-\\infty\\,;${texFrac(c - b, a)}\\right[$`, a > 0 ? `$\\left]-\\infty\\,;${texFrac(c - b, a)}\\right]$` : `$\\left[${texFrac(c - b, a)}\\,;+\\infty\\right[$`), competence: "inequations", correction: `$${a === 1 ? "" : a === -1 ? "-" : a}x < ${c - b}$. ${a > 0 ? `On divise par $${a} > 0$ : $x < ${s.tex}$.` : `On divise par $${a} < 0$, le sens change : $x ${sens} ${s.tex}$.`}` };
  },
  () => {
    const k = choix([4, 9, 16, 25, 36, 49, 64, 81, 100]);
    return { texte: `Donner la solution positive de $x^2 = ${k}$.`, reponse: valeur(Math.sqrt(k)), competence: "quotients", correction: `$x^2 = ${k}$ a deux solutions : $-${Math.sqrt(k)}$ et $${Math.sqrt(k)}$.` };
  },
  () => {
    const k = entierNonNul(-9, 9), a = entier(1, 5); let b; do b = entierNonNul(-9, 9); while (-b === a * k);
    return { texte: `Résoudre $\\dfrac{${lin(a, b)}}{${lin(1, -k)}} = 0$.`, reponse: fraction(-b, a), competence: "quotients", correction: `Valeur interdite : $${k}$. Un quotient est nul si son numérateur est nul et son dénominateur non nul : $${lin(a, b)} = 0$, $x = ${texFrac(-b, a)}$, qui n'est pas interdite.` };
  },
  () => {
    const [f, v, rep, tex, c] = choix([
      ["P = 2(a + b)", "a", "P/2-b", "\\dfrac{P}{2} - b", "$a + b = \\dfrac{P}{2}$ donc $a = \\dfrac{P}{2} - b$."],
      ["v = \\dfrac{d}{t}", "t", "d/v", "\\dfrac{d}{v}", "$vt = d$ donc $t = \\dfrac{d}{v}$."],
      ["A = \\dfrac{bh}{2}", "h", "2A/b", "\\dfrac{2A}{b}", "$2A = bh$ donc $h = \\dfrac{2A}{b}$."],
      ["y = ax + b", "x", "(y-b)/a", "\\dfrac{y - b}{a}", "$ax = y - b$ donc $x = \\dfrac{y - b}{a}$."],
      ["E = mc^2", "m", "E/c^2", "\\dfrac{E}{c^2}", "$m = \\dfrac{E}{c^2}$."],
    ]);
    const lettres = rep.match(/[a-zA-Z]/g).filter((l, i, t) => t.indexOf(l) === i);
    return { texte: `Dans la formule $${f}$, exprimer $${v}$ en fonction des autres lettres.`, reponse: { type: "expr", attendu: rep, tex, lettres }, competence: "formules", correction: c };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-9, 9), x = entier(-5, 5);
    return { texte: `Calculer $${tri(a, b, 0)}$ pour $x = ${x}$.`, reponse: valeur(a * x * x + b * x), competence: "developper", correction: `$${par(a)} \\times ${par(x)}^2 + ${par(b)} \\times ${par(x)} = ${a * x * x + b * x}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entier(1, 5), b = entierNonNul(-7, 7), c = entier(1, 4), d = entierNonNul(-7, 7);
    return {
      titre: "Développer puis réduire",
      enonce: `Soit $A = (${lin(a, b)})(${lin(c, d)}) - ${a * c}x^2$.`,
      questions: [
        { texte: "Développer $(" + lin(a, b) + ")(" + lin(c, d) + ")$ :", reponse: expr(triT(a * c, a * d + b * c, b * d), tri(a * c, a * d + b * c, b * d), X), competence: "developper", correction: `$${tri(a * c, a * d + b * c, b * d)}$.` },
        { texte: "Réduire $A$ :", reponse: expr(linT(a * d + b * c, b * d), lin(a * d + b * c, b * d), X), competence: "developper", correction: `$A = ${lin(a * d + b * c, b * d)}$.` },
        { texte: "Valeur de $A$ pour $x = 0$ :", reponse: valeur(b * d), competence: "developper", correction: `$A = ${b} \\times ${par(d)} = ${b * d}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const a = entierNonNul(-6, 6), b = entier(-9, 9), c = entier(-9, 9); let d; do d = entierNonNul(-6, 6); while (d === a);
    return {
      titre: "Équations du premier degré",
      enonce: `On résout successivement deux équations.`,
      questions: [
        { texte: `Solution de $${lin(a, b)} = 0$ :`, reponse: fraction(-b, a), competence: "equations", correction: `$x = ${texFrac(-b, a)}$.` },
        { texte: `Solution de $${lin(a, b)} = ${lin(d, c)}$ :`, reponse: fraction(c - b, a - d), competence: "equations", correction: `$(${a} - ${par(d)})x = ${c} - ${par(b)}$ : $x = ${texFrac(c - b, a - d)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(1, 4), b = choix([-6, -5, -4, -3, -2, 1, 2, 3, 4, 5, 6]), c = entier(1, 4), d = entierNonNul(-6, 6), e = entierNonNul(-3, 3);
    return {
      titre: "Factoriser avec un facteur commun",
      enonce: `Soit $B = (${lin(a, b)})(${lin(c, d)}) + (${lin(c, d)})(${lin(e, 1)})$.`,
      questions: [
        { texte: "Facteur commun :", reponse: qcmMelange(`$${lin(c, d)}$`, `$${lin(a, b)}$`, `$${lin(e, 1)}$`, "$x$"), competence: "factoriser", correction: `$${lin(c, d)}$ apparaît dans les deux termes.` },
        { texte: `$B = (${lin(c, d)})(\\dots)$ :`, reponse: expr(linT(a + e, b + 1), lin(a + e, b + 1), X), competence: "factoriser", correction: `$B = (${lin(c, d)})\\left[(${lin(a, b)}) + (${lin(e, 1)})\\right] = (${lin(c, d)})(${lin(a + e, b + 1)})$.` },
        { texte: "Plus petite solution de $B = 0$ :", reponse: a + e === 0 ? fraction(-d, c) : valeur(Math.min(-d / c, -(b + 1) / (a + e))), competence: "equations", correction: a + e === 0 ? `$B = ${b + 1}(${lin(c, d)})$ : seule solution $${texFrac(-d, c)}$.` : `Produit nul : $x = ${texFrac(-d, c)}$ ou $x = ${texFrac(-(b + 1), a + e)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(2, 5), b = entier(1, 7);
    return {
      titre: "Identités remarquables",
      enonce: `Soit $C = (${lin(a, b)})^2 - (${lin(a, -b)})^2$.`,
      questions: [
        { texte: `Développer $(${lin(a, b)})^2$ :`, reponse: expr(triT(a * a, 2 * a * b, b * b), tri(a * a, 2 * a * b, b * b), X), competence: "identites", correction: `$${tri(a * a, 2 * a * b, b * b)}$.` },
        { texte: `Développer $(${lin(a, -b)})^2$ :`, reponse: expr(triT(a * a, -2 * a * b, b * b), tri(a * a, -2 * a * b, b * b), X), competence: "identites", correction: `$${tri(a * a, -2 * a * b, b * b)}$.` },
        { texte: "Réduire $C$ :", reponse: expr(`${4 * a * b}*x`, `${4 * a * b}x`, X), competence: "developper", correction: `$C = ${4 * a * b}x$.` },
        { texte: "Calculer astucieusement $C$ pour $x = 100$ :", reponse: valeur(400 * a * b), competence: "developper", correction: `$C = ${4 * a * b} \\times 100 = ${400 * a * b}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entier(1, 4), b = entierNonNul(-6, 6), k = entier(1, 7);
    const x1 = (-b - k) / a, x2 = (-b + k) / a;
    return {
      titre: "Différence de deux carrés",
      enonce: `On veut résoudre $(${lin(a, b)})^2 = ${k * k}$.`,
      questions: [
        { texte: `$(${lin(a, b)})^2 - ${k * k} = (${lin(a, b)} - ${k})(\\dots)$ :`, reponse: expr(linT(a, b + k), lin(a, b + k), X), competence: "factoriser", correction: `$A^2 - B^2 = (A - B)(A + B)$ avec $B = ${k}$ : $(${lin(a, b - k)})(${lin(a, b + k)})$.` },
        { texte: "Plus petite solution :", reponse: fraction(-b - k, a), competence: "equations", correction: `$x = ${texFrac(-b - k, a)}$ ou $x = ${texFrac(-b + k, a)}$.` },
        { texte: "Plus grande solution :", reponse: fraction(-b + k, a), competence: "equations", correction: `$x = ${texFrac(-b + k, a)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const p = entier(8, 15), q = entier(3, 6), n0 = entier(20, 40);
    return {
      titre: "Comparer deux tarifs",
      enonce: `Tarif A : $${p}$ € par séance. Tarif B : abonnement de $${n0 * (p - q)}$ € puis $${q}$ € par séance. On note $x$ le nombre de séances.`,
      questions: [
        { texte: "Prix avec le tarif A :", reponse: expr(`${p}*x`, `${p}x`, X), competence: "formules", correction: `$${p}x$.` },
        { texte: "Prix avec le tarif B :", reponse: expr(`${n0 * (p - q)}+${q}*x`, `${n0 * (p - q)} + ${q}x`, X), competence: "formules", correction: `$${n0 * (p - q)} + ${q}x$.` },
        { texte: "Nombre de séances pour lequel les deux tarifs sont égaux :", reponse: valeur(n0), competence: "equations", correction: `$${p}x = ${n0 * (p - q)} + ${q}x$ donne $${p - q}x = ${n0 * (p - q)}$, $x = ${n0}$.` },
        { texte: "Le tarif B est strictement plus avantageux pour :", reponse: qcmMelange(`$x > ${n0}$`, `$x < ${n0}$`, `$x \\geqslant ${n0}$`, "toujours"), competence: "inequations", correction: `$${n0 * (p - q)} + ${q}x < ${p}x \\iff ${p - q}x > ${n0 * (p - q)} \\iff x > ${n0}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entierNonNul(-5, 5), b = entierNonNul(-6, 6), c = entier(1, 4); let d; do d = entierNonNul(-6, 6); while (a * d === b * c);
    return {
      titre: "Équation quotient",
      enonce: `On résout $\\dfrac{${lin(a, b)}}{${lin(c, d)}} = 2$.`,
      questions: [
        { texte: "Valeur interdite :", reponse: fraction(-d, c), competence: "quotients", correction: `Le dénominateur s'annule pour $x = ${texFrac(-d, c)}$.` },
        { texte: "L'équation équivaut à $" + lin(a, b) + " = 2(" + lin(c, d) + ")$. Solution :", reponse: a - 2 * c === 0 ? valeur(0) : fraction(2 * d - b, a - 2 * c), competence: "quotients", correction: a - 2 * c === 0 ? "Pas de solution : on obtient une égalité fausse." : `$${lin(a - 2 * c, 0)} = ${2 * d - b}$ : $x = ${texFrac(2 * d - b, a - 2 * c)}$ (différent de la valeur interdite).` },
      ].slice(0, a - 2 * c === 0 || (2 * d - b) * c === -d * (a - 2 * c) ? 1 : 2),
    };
  } },
  { niveau: 4, creer() {
    const a = entier(1, 3), b = entier(1, 5), c = entier(1, 3);
    return {
      titre: "Factoriser une expression plus complexe",
      enonce: `Soit $D = (${lin(a, b)})^2 - ${c * c}x^2$.`,
      questions: [
        { texte: "$D$ est de la forme :", reponse: qcmMelange("$A^2 - B^2$", "$(A + B)^2$", "$(A - B)^2$", "$A^2 + B^2$"), competence: "identites", correction: `$D = (${lin(a, b)})^2 - (${c === 1 ? "" : c}x)^2$.` },
        { texte: `$D = (${lin(a - c, b)})(\\dots)$ :`, reponse: expr(linT(a + c, b), lin(a + c, b), X), competence: "factoriser", correction: `$D = (${lin(a, b)} - ${c === 1 ? "" : c}x)(${lin(a, b)} + ${c === 1 ? "" : c}x) = (${lin(a - c, b)})(${lin(a + c, b)})$.` },
        { texte: "Développer $D$ :", reponse: expr(triT(a * a - c * c, 2 * a * b, b * b), tri(a * a - c * c, 2 * a * b, b * b), X), competence: "developper", correction: `$D = ${tri(a * a, 2 * a * b, b * b)} - ${c * c}x^2 = ${tri(a * a - c * c, 2 * a * b, b * b)}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const n = entier(2, 9);
    return {
      titre: "Un tour de magie algébrique",
      enonce: `Choisir un nombre $x$, lui ajouter $${n}$, élever au carré, soustraire le carré du nombre de départ, puis soustraire $${n * n}$ et diviser par $${2 * n}$.`,
      questions: [
        { texte: "Expression obtenue avant la division (développée) :", reponse: expr(`${2 * n}*x`, `${2 * n}x`, X), competence: "identites", correction: `$(x + ${n})^2 - x^2 - ${n * n} = x^2 + ${2 * n}x + ${n * n} - x^2 - ${n * n} = ${2 * n}x$.` },
        { texte: "Résultat final :", reponse: expr("x", "x", X), competence: "developper", correction: `$\\dfrac{${2 * n}x}{${2 * n}} = x$ : on retrouve toujours le nombre de départ.` },
        { texte: `Avec $x = ${nb(n + 0.5)}$, que vaut $(x + ${n})^2 - x^2$ ?`, reponse: valeur(2 * n * (n + 0.5) + n * n), competence: "developper", correction: `$${2 * n}x + ${n * n} = ${2 * n} \\times ${nb(n + 0.5)} + ${n * n} = ${nb(2 * n * (n + 0.5) + n * n)}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
