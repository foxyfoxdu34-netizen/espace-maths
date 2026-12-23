// Banque d'exercices interactifs : Troisième, Calcul littéral et algébrique.
import { entier, entierNonNul, choix, nb, par, valeur, fraction, texFrac, expr, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, lin, linT, tri, triT, X } from "../college-maths.js";

const competences = {
  reduire: comp("Réduire et simplifier une expression", "1. Réduire et simplifier une expression"),
  developper: fiche("Développer (simple et double distributivité)", "Développer avec la double distributivité"),
  identites: fiche("Utiliser les identités remarquables", "Reconnaître et utiliser une identité remarquable"),
  factoriser: fiche("Factoriser une expression", "Factoriser une expression"),
  equation: comp("Résoudre une équation du premier degré", "5. Équations du premier degré"),
  produitNul: fiche("Résoudre une équation produit nul", "Résoudre une équation produit nul"),
  inequation: fiche("Résoudre une inéquation", "Résoudre une inéquation"),
  demontrer: comp("Démontrer avec le calcul littéral", "8. Démontrer avec le calcul littéral"),
};

const L = (a, b) => expr(linT(a, b), lin(a, b), X);
const T = (a, b, c) => expr(triT(a, b, c), tri(a, b, c), X);
const cx = (a) => (a === 1 ? "x" : a === -1 ? "-x" : `${a}x`);
const carreX = (a) => (a === 1 ? "x^2" : `(${a}x)^2`);

const automatismes = [
  () => {
    const a = entier(2, 9), b = entierNonNul(-9, 9), c = entierNonNul(-6, 6), d = entierNonNul(-9, 9);
    return q(`Réduire $${lin(a, b)} ${c < 0 ? "-" : "+"} ${cx(Math.abs(c))} ${d < 0 ? "-" : "+"} ${Math.abs(d)}$.`, L(a + c, b + d), "reduire", `On regroupe les termes en $x$ et les nombres : $${lin(a + c, b + d)}$.`);
  },
  () => {
    const a = entierNonNul(-6, 6), b = entier(2, 7);
    return q(`Simplifier $${cx(a)} \\times ${b}x$.`, expr(`(${a * b})*x^2`, `${a * b}x^2`, X), "reduire", `$${a} \\times ${b} \\times x \\times x = ${a * b}x^2$.`);
  },
  () => {
    const a = entierNonNul(-7, 7), b = entierNonNul(-9, 9);
    return q(`Supprimer les parenthèses : $-(${lin(a, b)})$.`, L(-a, -b), "reduire", `L'opposé d'une somme est la somme des opposés : $${lin(-a, -b)}$.`);
  },
  () => {
    const a = entier(2, 6), b = entierNonNul(-7, 7), x = choix([-3, -2, -1, 2, 3]);
    return q(`Calculer $x^2 ${b < 0 ? "-" : "+"} ${cx(Math.abs(b))} + ${a}$ pour $x = ${x}$.`, valeur(x * x + b * x + a), "reduire", `$${par(x)}^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)} \\times ${par(x)} + ${a} = ${x * x + b * x + a}$.`);
  },
  () => {
    const k = entierNonNul(-6, 6) || 2, a = entierNonNul(-5, 5), b = entierNonNul(-9, 9), K = Math.abs(k) === 1 ? 3 * k : k;
    return q(`Développer $${K}(${lin(a, b)})$.`, L(K * a, K * b), "developper", `$${K} \\times ${a === 1 ? "x" : par(a) + "x"} + ${par(K)} \\times ${par(b)} = ${lin(K * a, K * b)}$.`.replace(`(${a})x`, `(${cx(a)})`));
  },
  () => {
    const a = entier(1, 4), b = entierNonNul(-6, 6), c = entier(1, 4), d = entierNonNul(-6, 6);
    if (a === c && Math.abs(b) === Math.abs(d)) return automatismes[5]();
    return q(`Développer et réduire $(${lin(a, b)})(${lin(c, d)})$.`, T(a * c, a * d + b * c, b * d), "developper", `Les quatre produits sont $${tri(a * c, 0, 0)}$, $${lin(a * d, 0)}$, $${lin(b * c, 0)}$ et $${b * d}$. Leur somme est $${tri(a * c, a * d + b * c, b * d)}$.`);
  },
  () => {
    const a = entier(1, 5), b = entier(1, 9), s = choix([1, -1]);
    return q(`Développer $(${lin(a, s * b)})^2$.`, T(a * a, 2 * a * b * s, b * b), "identites", `$(a ${s > 0 ? "+" : "-"} b)^2 = a^2 ${s > 0 ? "+" : "-"} 2ab + b^2$ : $${carreX(a)} ${s > 0 ? "+" : "-"} 2 \\times ${cx(a)} \\times ${b} + ${b}^2 = ${tri(a * a, 2 * a * b * s, b * b)}$.`);
  },
  () => {
    const a = entier(1, 6), b = entier(1, 9);
    return q(`Développer $(${lin(a, b)})(${lin(a, -b)})$.`, T(a * a, 0, -b * b), "identites", `$(a + b)(a - b) = a^2 - b^2$ : $${carreX(a)} - ${b}^2 = ${tri(a * a, 0, -b * b)}$.`);
  },
  () => {
    const a = entier(1, 6), b = entier(2, 9);
    return q(`Compléter : $${tri(a * a, 0, -b * b)} = (${lin(a, -b)})(\\dots)$.`, L(a, b), "factoriser", `$${tri(a * a, 0, -b * b)} = ${carreX(a)} - ${b}^2 = (${lin(a, -b)})(${lin(a, b)})$.`);
  },
  () => {
    const a = entier(1, 4), b = entier(1, 8), s = choix([1, -1]);
    return q(`Compléter : $${tri(a * a, 2 * a * b * s, b * b)} = (\\dots)^2$, avec dans la parenthèse une expression qui commence par $${cx(a)}$.`, L(a, s * b), "factoriser", `$${tri(a * a, 2 * a * b * s, b * b)} = ${carreX(a)} ${s > 0 ? "+" : "-"} 2 \\times ${cx(a)} \\times ${b} + ${b}^2 = (${lin(a, s * b)})^2$.`);
  },
  () => {
    const k = entier(2, 9), a = entier(1, 5); let b; do b = entierNonNul(-7, 7); while (a > 1 && b % a === 0);
    return q(`Compléter : $${lin(k * a, k * b)} = ${k}(\\dots)$.`, L(a, b), "factoriser", `$${k * a}x = ${k} \\times ${cx(a)}$ et $${k * b} = ${k} \\times ${par(b)}$ : $${k}(${lin(a, b)})$.`);
  },
  () => {
    const a = entierNonNul(-7, 7), b = entierNonNul(-9, 9), x = choix([entier(-6, 6), entier(-6, 6), entier(-9, 9) / 2]), A = x % 1 ? 2 * a : a, c = A * x + b;
    return q(`Résoudre $${lin(A, b)} = ${c}$.`, valeur(x), "equation", `$${cx(A)} = ${c} ${b < 0 ? "+" : "-"} ${Math.abs(b)} = ${c - b}$, donc $x = ${texFrac(c - b, A)}$.`);
  },
  () => {
    const a = entierNonNul(-9, 9), b = entierNonNul(-9, 9);
    if (a === b) return automatismes[12]();
    const g = choix([true, false]), r = g ? Math.max(-a, -b) : Math.min(-a, -b);
    return q(`L'équation $(${lin(1, a)})(${lin(1, b)}) = 0$ a deux solutions. Donner la plus ${g ? "grande" : "petite"}.`, valeur(r), "produitNul", `Un produit est nul si et seulement si l'un de ses facteurs est nul : $${lin(1, a)} = 0$ ou $${lin(1, b)} = 0$. Les solutions sont $${-a}$ et $${-b}$.`);
  },
  () => {
    const a = entierNonNul(-6, 6), x = entier(-7, 7), s = choix([">", "\\geqslant", "<", "\\leqslant"]), inv = { ">": "<", "<": ">", "\\geqslant": "\\leqslant", "\\leqslant": "\\geqslant" };
    const A = Math.abs(a) === 1 ? 3 * a : a, b = A * x, r = A > 0 ? s : inv[s];
    return q(`Résoudre l'inéquation $${A}x ${s} ${b}$.`, qcmMelange(`$x ${r} ${x}$`, `$x ${inv[r]} ${x}$`, `$x ${r} ${b - A}$`), "inequation", A > 0 ? `On divise par $${A}$, qui est positif : le sens ne change pas, $x ${r} ${x}$.` : `On divise par $${A}$, qui est négatif : le sens de l'inégalité change, $x ${r} ${x}$.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["$(x + 3)^2 = x^2 + 9$ pour tout nombre $x$.", false, "$(x + 3)^2 = x^2 + 6x + 9$ : il ne faut pas oublier le double produit.", "identites"],
      ["$5(x + 4)$ est une somme.", false, "La dernière opération est la multiplication : c'est un produit.", "reduire"],
      ["$3x + 2$ est égal à $5x$ pour tout nombre $x$.", false, "Contre-exemple : pour $x = 0$, $3x + 2 = 2$ et $5x = 0$.", "reduire"],
      ["Si $n$ est un entier, $2n + 1$ est impair.", true, "$2n$ est pair, donc $2n + 1$ est impair.", "demontrer"],
      ["Le carré d'un nombre impair est impair.", true, "$(2n + 1)^2 = 4n^2 + 4n + 1 = 2(2n^2 + 2n) + 1$.", "demontrer"],
      ["Si $x(x - 2) = 6$, alors $x = 6$ ou $x - 2 = 6$.", false, "La règle ne marche que pour un produit égal à $0$.", "produitNul"],
      ["Quand on multiplie les deux membres d'une inégalité par $-2$, le sens de l'inégalité change.", true, "Multiplier par un nombre négatif inverse l'ordre.", "inequation"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Développer et réduire", () => {
    const a = entier(2, 6), b = entierNonNul(-6, 6), c = entier(2, 5), d = entierNonNul(-6, 6), x = choix([-2, -1, 1, 2]);
    const r = [a - c, a * b - c * d];
    return [`On donne $A = ${a}(${lin(1, b)}) - ${c}(${lin(1, d)})$.`, [
      q(`Développer $${a}(${lin(1, b)})$.`, L(a, a * b), "developper", `$${lin(a, a * b)}$.`),
      q(`Développer $-${c}(${lin(1, d)})$.`, L(-c, -c * d), "developper", `$-${c} \\times x + (-${c}) \\times ${par(d)} = ${lin(-c, -c * d)}$.`),
      q("Réduire $A$.", L(...r), "reduire", `$${lin(a, a * b)} ${lin(-c, -c * d).replace("-", "- ")} = ${lin(...r)}$.`),
      q(`Calculer $A$ pour $x = ${x}$.`, valeur(r[0] * x + r[1]), "reduire", `On remplace $x$ par $${x}$ dans la forme réduite : $${r[0] * x + r[1]}$.`),
    ]];
  }),
  exo(1, "Équations du premier degré", () => {
    const x1 = entier(-6, 6), a = entier(2, 7), b = entierNonNul(-9, 9), x2 = entier(-6, 6), c = entier(5, 9), d = entier(2, 4), e = entierNonNul(-9, 9), f = (c - d) * x2 + e;
    return ["Résoudre chaque équation.", [
      q(`$${lin(a, b)} = ${a * x1 + b}$`, valeur(x1), "equation", `$${a}x = ${a * x1}$, donc $x = ${x1}$.`),
      q(`$${lin(c, e)} = ${lin(d, f)}$`, valeur(x2), "equation", `$${c}x - ${d}x = ${f} - ${par(e)}$, soit $${cx(c - d)} = ${f - e}$ et $x = ${x2}$.`),
    ]];
  }),
  exo(2, "Reconnaître une identité remarquable", () => {
    const a = entier(2, 5), b = entier(2, 9), s = choix([1, -1]);
    return [`On donne $E = ${tri(a * a, 2 * a * b * s, b * b)}$.`, [
      q("$E$ est de la forme :", qcm(["$a^2 + 2ab + b^2$", "$a^2 - 2ab + b^2$", "$a^2 - b^2$"], s > 0 ? 0 : 1), "identites", `$${a * a}x^2 = (${a}x)^2$, $${b * b} = ${b}^2$ et $2 \\times ${a}x \\times ${b} = ${2 * a * b}x$.`),
      q(`$E = (\\dots)^2$. Écrire l'expression entre parenthèses, en commençant par $${a}x$.`, L(a, s * b), "factoriser", `$E = (${lin(a, s * b)})^2$.`),
      q("Quelle est la solution de l'équation $E = 0$ ?", fraction(-s * b, a), "produitNul", `$(${lin(a, s * b)})^2 = 0$ équivaut à $${lin(a, s * b)} = 0$, donc $x = ${texFrac(-s * b, a)}$.`),
    ]];
  }),
  exo(2, "Calcul mental avec les identités", () => {
    const n = choix([20, 30, 50, 100]), k = entier(1, 3);
    return ["Utiliser les identités remarquables pour calculer sans poser d'opération.", [
      q(`$${n + k}^2 = (${n} + ${k})^2$`, valeur((n + k) ** 2), "identites", `$${n}^2 + 2 \\times ${n} \\times ${k} + ${k}^2 = ${n * n} + ${2 * n * k} + ${k * k} = ${(n + k) ** 2}$.`),
      q(`$${n - k}^2 = (${n} - ${k})^2$`, valeur((n - k) ** 2), "identites", `$${n * n} - ${2 * n * k} + ${k * k} = ${(n - k) ** 2}$.`),
      q(`$${n + k} \\times ${n - k}$`, valeur(n * n - k * k), "identites", `$(${n} + ${k})(${n} - ${k}) = ${n * n} - ${k * k} = ${n * n - k * k}$.`),
    ]];
  }),
  exo(3, "Facteur commun apparent", () => {
    const a = entier(1, 4), b = entierNonNul(-7, 7), c = entier(1, 4), d = entierNonNul(-6, 6), e = entier(1, 4), f = entierNonNul(-6, 6), s = [c + e, d + f];
    if (d + f === 0) s[1] = 0;
    return [`On donne $F = (${lin(a, b)})(${lin(c, d)}) + (${lin(a, b)})(${lin(e, f)})$.`, [
      q("Quel est le facteur commun aux deux termes ?", qcmMelange(`$${lin(a, b)}$`, `$${lin(c, d)}$`, `$${lin(e, f)}$`), "factoriser", `$${lin(a, b)}$ apparaît dans les deux produits.`),
      q(`Compléter : $F = (${lin(a, b)})(\\dots)$. Réduire l'expression.`, L(...s), "factoriser", `$(${lin(c, d)}) + (${lin(e, f)}) = ${lin(...s)}$.`),
      q("Développer et réduire $F$.", T(a * s[0], a * s[1] + b * s[0], b * s[1]), "developper", `$(${lin(a, b)})(${lin(...s)}) = ${tri(a * s[0], a * s[1] + b * s[0], b * s[1])}$.`),
    ]];
  }),
  exo(3, "Équation produit nul", () => {
    const a = entier(2, 5), x1 = entier(1, 6), c = entier(2, 5), n = entier(1, 9);
    return [`On veut résoudre $(${lin(a, -a * x1)})(${lin(c, n)}) = 0$.`, [
      q("Quelle est la solution positive ?", valeur(x1), "produitNul", `$${lin(a, -a * x1)} = 0$ donne $x = ${x1}$.`),
      q("Quelle est la solution négative ?", fraction(-n, c), "produitNul", `$${lin(c, n)} = 0$ donne $x = ${texFrac(-n, c)}$.`),
      q(`Combien l'équation $(${lin(1, -x1)})^2 = 0$ a-t-elle de solutions ?`, valeur(1), "produitNul", `Les deux facteurs sont les mêmes : la seule solution est $${x1}$.`),
    ]];
  }),
  exo(3, "Comparer deux tarifs", () => {
    const p = entier(6, 10), r = entier(2, 4), n = entier(6, 12), A = n * r;
    return [`À la piscine, l'entrée coûte $${p}$ €. Avec un abonnement de $${A}$ €, l'entrée coûte $${p - r}$ €. On note $x$ le nombre d'entrées dans l'année.`, [
      q("Exprimer en fonction de $x$ le prix total avec l'abonnement.", L(p - r, A), "reduire", `$${lin(p - r, A)}$.`),
      q("L'abonnement est moins cher quand :", qcmMelange(`$${lin(p - r, A)} < ${p}x$`, `$${lin(p - r, A)} > ${p}x$`, `$${lin(p - r, A)} = ${p}x$`), "inequation", "Le prix avec abonnement doit être inférieur au prix sans abonnement."),
      q("Pour quel nombre d'entrées les deux tarifs sont-ils égaux ?", valeur(n), "equation", `$${A} = ${p}x - ${p - r}x = ${r}x$, donc $x = ${n}$.`),
      q("À partir de combien d'entrées l'abonnement est-il strictement moins cher ?", valeur(n + 1), "inequation", `$${r}x > ${A}$, soit $x > ${n}$ : à partir de $${n + 1}$ entrées.`),
    ]];
  }),
  exo(4, "Différence de deux carrés", () => {
    const a = entier(2, 4), b = entierNonNul(-6, 6), c = entier(2, 7);
    const s1 = [a, b - c], s2 = [a, b + c];
    return [`On donne $G = (${lin(a, b)})^2 - ${c * c}$.`, [
      q("Développer et réduire $G$.", T(a * a, 2 * a * b, b * b - c * c), "identites", `$${tri(a * a, 2 * a * b, b * b)} - ${c * c} = ${tri(a * a, 2 * a * b, b * b - c * c)}$.`),
      q(`$G$ est de la forme $a^2 - b^2$ : $G = (${lin(a, b)} - ${c})(\\dots)$. Réduire le second facteur.`, L(...s2), "factoriser", `$G = (${lin(a, b)} - ${c})(${lin(a, b)} + ${c}) = (${lin(...s1)})(${lin(...s2)})$.`),
      q("Quelle est la plus grande solution de $G = 0$ ?", fraction(c - b, a), "produitNul", `$${lin(...s1)} = 0$ donne $x = ${texFrac(c - b, a)}$, et $${lin(...s2)} = 0$ donne $x = ${texFrac(-b - c, a)}$.`),
      q("Quelle est la plus petite solution ?", fraction(-b - c, a), "produitNul", `C'est $${texFrac(-b - c, a)}$.`),
    ]];
  }),
  exo(4, "Programme de calcul", () => {
    const a = entier(2, 6), n = entier(2, 5);
    return [`Programme : choisir un nombre ; ajouter $${a}$ ; élever au carré ; soustraire le carré du nombre de départ.`, [
      q(`Quel résultat obtient-on en choisissant $${n}$ ?`, valeur((n + a) ** 2 - n * n), "reduire", `$(${n} + ${a})^2 - ${n}^2 = ${(n + a) ** 2} - ${n * n} = ${(n + a) ** 2 - n * n}$.`),
      q("On choisit $x$. Exprimer le résultat sous forme développée et réduite.", L(2 * a, a * a), "identites", `$(x + ${a})^2 - x^2 = x^2 + ${2 * a}x + ${a * a} - x^2 = ${lin(2 * a, a * a)}$.`),
      q("Quel nombre faut-il choisir pour obtenir $0$ ?", fraction(-a, 2), "equation", `$${2 * a}x + ${a * a} = 0$ donne $x = ${texFrac(-a, 2)}$.`),
      q(`Le résultat est-il un multiple de $${a}$ pour tout entier $x$ ?`, qcm(["Oui", "Non"], 0), "demontrer", `$${lin(2 * a, a * a)} = ${a}(2x + ${a})$ et $2x + ${a}$ est un entier.`),
    ]];
  }),
  exo(5, "Trois entiers consécutifs", () => {
    const n = entier(4, 15);
    return ["On note $x$ un entier. On étudie les trois entiers consécutifs $x - 1$, $x$ et $x + 1$.", [
      q("Réduire la somme $(x - 1) + x + (x + 1)$.", L(3, 0), "demontrer", "$3x$ : la somme de trois entiers consécutifs est toujours un multiple de $3$."),
      q("Compléter : $x^2 - (x - 1)(x + 1) = \\dots$", valeur(1), "demontrer", "$x^2 - (x^2 - 1) = 1$ : le carré du nombre du milieu dépasse toujours de $1$ le produit des deux autres."),
      q("Développer et réduire $(x - 1)^2 + x^2 + (x + 1)^2$.", T(3, 0, 2), "identites", "$x^2 - 2x + 1 + x^2 + x^2 + 2x + 1 = 3x^2 + 2$."),
      q(`La somme des carrés de trois entiers positifs consécutifs vaut $${3 * n * n + 2}$. Quel est celui du milieu ?`, valeur(n), "equation", `$3x^2 + 2 = ${3 * n * n + 2}$ donne $x^2 = ${n * n}$ et $x$ est positif : $x = ${n}$.`),
    ]];
  }),
  exo(5, "Aire d'une allée", () => {
    const c = entier(6, 12), l = entier(1, 3), k = c + 2 * l;
    return [`Un bassin carré de côté $${c}$ m est entouré d'une allée de largeur $x$ m, si bien que l'ensemble forme un carré plus grand.`, [
      q("Exprimer en fonction de $x$ le côté du grand carré.", L(2, c), "reduire", `L'allée ajoute $x$ de chaque côté : $${c} + 2x$.`),
      q("Exprimer l'aire de l'allée sous forme développée et réduite.", T(4, 4 * c, 0), "identites", `$(2x + ${c})^2 - ${c * c} = 4x^2 + ${4 * c}x$.`),
      q("Factoriser cette aire : elle est égale à $4x(\\dots)$. Quelle est l'expression entre parenthèses ?", L(1, c), "factoriser", `$4x^2 + ${4 * c}x = 4x(x + ${c})$.`),
      q(`L'aire du grand carré vaut $${k * k}$ m². Quelle est la largeur de l'allée, en m ?`, valeur(l), "equation", `$2x + ${c}$ est positif et son carré vaut $${k * k}$, donc $2x + ${c} = ${k}$ et $x = ${nb(l)}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
