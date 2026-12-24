// Banque d'exercices interactifs : Cinquième, Nombres rationnels.
import { entier, choix, pgcd, frac, nb, valeur, fraction, texFrac, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo } from "../college-maths.js";

const competences = {
  quotient: comp("Fraction et quotient", "1. Fraction et quotient"),
  egales: comp("Fractions égales", "2. Fractions égales"),
  simplifier: fiche("Simplifier une fraction", "Simplifier une fraction"),
  comparer: fiche("Comparer deux fractions", "Comparer deux fractions"),
  denominateur: fiche("Trouver un dénominateur commun", "Trouver un dénominateur commun"),
  additionner: fiche("Additionner ou soustraire des fractions", "Additionner ou soustraire des fractions"),
  prendre: comp("Prendre une fraction d'un nombre", "5. Prendre une fraction d'un nombre"),
};
const D = (a, b) => `\\dfrac{${a}}{${b}}`, T = (f) => texFrac(...f);
const ppcm = (a, b) => (a * b) / pgcd(a, b);
// Fraction irréductible non entière [p, q]
function tirer(max = 9, propre = false) {
  let p, d;
  do { d = entier(2, max); p = entier(1, propre ? d - 1 : max + 2); } while (pgcd(p, d) > 1);
  return [p, d];
}
// Deux fractions de dénominateurs différents, aucun multiple de l'autre si dur ; la première est la plus grande
function paire(max = 9, dur = false) {
  let f, g;
  do { f = tirer(max); g = tirer(max); } while (f[1] === g[1] || (dur && (f[1] % g[1] === 0 || g[1] % f[1] === 0)) || f[0] * g[1] === g[0] * f[1]);
  return f[0] * g[1] > g[0] * f[1] ? [f, g] : [g, f];
}
const fin = (p, d) => { const f = frac(p, d); return f.p === p && f.q === d ? "" : ` = ${texFrac(p, d)}`; };
function detail([a, b], [c, d], s) {
  const m = ppcm(b, d), x = (a * m) / b, y = (c * m) / d;
  return `$${D(x, m)} ${s > 0 ? "+" : "-"} ${D(y, m)} = ${D(x + s * y, m)}${fin(x + s * y, m)}$.`;
}

const automatismes = [
  () => { const [f, x] = choix([[[1, 2], 0.5], [[1, 4], 0.25], [[3, 4], 0.75], [[3, 2], 1.5], [[4, 2], 2], [[5, 2], 2.5], [[1, 10], 0.1], [[7, 100], 0.07], [[1, 5], 0.2], [[3, 5], 0.6]]); return q(`Donner l'écriture décimale de $${D(...f)}$.`, valeur(x), "quotient", `$${f[0]} \\div ${f[1]} = ${nb(x)}$.`); },
  () => { const [a, b] = tirer(9); return choix([true, false]) ? q(`Calculer $${b} \\times ${D(a, b)}$.`, valeur(a), "quotient", `$${D(a, b)}$ est le nombre qui, multiplié par $${b}$, donne $${a}$.`) : q(`Compléter par une fraction : $${b} \\times \\dots = ${a}$.`, fraction(a, b), "quotient", `C'est la définition du quotient : $${D(a, b)}$.`); },
  () => { const [a, b] = tirer(9), k = entier(2, 7); return choix([true, false]) ? q(`Compléter : $${D(a, b)} = ${D("\\dots", b * k)}$.`, valeur(a * k), "egales", `On multiplie par $${k}$ : $${a} \\times ${k} = ${a * k}$.`) : q(`Compléter : $${D(a, b)} = ${D(a * k, "\\dots")}$.`, valeur(b * k), "egales", `On multiplie par $${k}$ : $${b} \\times ${k} = ${b * k}$.`); },
  () => { const [a, b] = tirer(9), k = entier(2, 8), n = choix([true, false]); return q(`On simplifie $${D(a * k, b * k)}$ le plus possible. Quel est le ${n ? "numérateur" : "dénominateur"} obtenu ?`, valeur(n ? a : b), "simplifier", `On divise par $${k}$ : $${D(a * k, b * k)} = ${D(a, b)}$.`); },
  () => {
    const t = choix([0, 1, 2]); let f, g;
    if (t === 0) { const a = entier(2, 9); let b, c; do { b = entier(3, 12); c = entier(3, 12); } while (b === c); [f, g] = [[a, b], [a, c]]; }
    else if (t === 1) { const b = entier(4, 9); [f, g] = [[b + entier(1, 3), b], [entier(5, 11), 12]]; }
    else { const [a, b] = tirer(6), k = entier(2, 4); [f, g] = [[a, b], [a * k + choix([-1, 1]), b * k]]; }
    const x = f[0] * g[1] - g[0] * f[1];
    return q(`Quelle est la plus grande de ces deux fractions : $${D(...f)}$ ou $${D(...g)}$ ?`, qcm([`$${D(...f)}$`, `$${D(...g)}$`], x > 0 ? 0 : 1), "comparer", ["Même numérateur : la plus grande a le plus petit dénominateur.", `$${D(...f)} > 1$ et $${D(...g)} < 1$.`, `$${D(...f)} = ${D(f[0] * (g[1] / f[1]), g[1])}$ : on compare ensuite les numérateurs.`][t]);
  },
  () => { const b = entier(3, 9), n = entier(2, 7), r = entier(1, b - 1), e = choix([true, false]), a = b * n + r; return e ? q(`$${D(a, b)}$ est la somme d'un entier et d'une fraction inférieure à $1$. Quel est cet entier ?`, valeur(n), "quotient", `$${a} = ${b} \\times ${n} + ${r}$, donc $${D(a, b)} = ${n} + ${D(r, b)}$.`) : q(`Compléter par une fraction : $${D(a, b)} = ${n} + \\dots$`, fraction(r, b), "quotient", `$${a} = ${b} \\times ${n} + ${r}$.`); },
  () => { const d = entier(5, 13), a = entier(1, d), b = entier(1, d); return q(`Calculer $${D(a, d)} + ${D(b, d)}$.`, fraction(a + b, d), "additionner", `On additionne les numérateurs : $${D(a + b, d)}${fin(a + b, d)}$.`); },
  () => { const [a, b] = tirer(11, true); return q(`Calculer $1 - ${D(a, b)}$.`, fraction(b - a, b), "additionner", `$${D(b, b)} - ${D(a, b)} = ${D(b - a, b)}$.`); },
  () => { const [a, b] = tirer(7, true), n = entier(2, 6); return q(`Écrire $${n} + ${D(a, b)}$ sous forme d'une seule fraction.`, fraction(n * b + a, b), "additionner", `$${D(n * b, b)} + ${D(a, b)} = ${D(n * b + a, b)}$.`); },
  () => { const [a, b] = tirer(7), k = entier(2, 4), c = entier(1, 5), s = a * k > c ? choix([1, -1]) : 1; return q(`Calculer $${D(a, b)} ${s > 0 ? "+" : "-"} ${D(c, b * k)}$.`, fraction(a * k + s * c, b * k), "additionner", detail([a, b], [c, b * k], s)); },
  () => { let a, b; do { a = entier(3, 12); b = entier(3, 12); } while (a >= b || b % a === 0); return q(`Quel est le plus petit multiple commun non nul de $${a}$ et $${b}$ ?`, valeur(ppcm(a, b)), "denominateur", `Multiples de $${b}$ : $${Array.from({ length: ppcm(a, b) / b }, (_, i) => b * (i + 1)).join("$, $")}$. $${ppcm(a, b)}$ est le premier multiple de $${a}$.`); },
  () => { const [a, b] = tirer(6, true), n = b * entier(2, 9); return q(`Calculer ${a > 1 ? "les" : "le"} $${D(a, b)}$ de $${n}$.`, valeur((a * n) / b), "prendre", `$${n} \\div ${b} = ${n / b}$, puis $${n / b} \\times ${a} = ${(a * n) / b}$.`); },
  () => { const p = choix([1, 10, 25, 50]), n = { 1: 100, 10: 10, 25: 4, 50: 2 }[p] * entier(2, 30); return q(`Calculer $${p}\\,\\%$ de $${n}$.`, valeur((n * p) / 100), "prendre", `${{ 1: "C'est le centième", 10: "C'est le dixième", 25: "C'est le quart", 50: "C'est la moitié" }[p]} : $${nb((n * p) / 100)}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["$\\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{2}{5}$.", false, "On réduit au même dénominateur : $\\dfrac{3}{6} + \\dfrac{2}{6} = \\dfrac{5}{6}$.", "additionner"],
      ["$1{,}2 = \\dfrac{6}{5}$.", true, "$\\dfrac{6}{5} = \\dfrac{12}{10} = 1{,}2$.", "quotient"],
      ["$\\dfrac{2 + 3}{5 + 3} = \\dfrac{2}{5}$.", false, "On peut multiplier ou diviser en haut et en bas, pas ajouter.", "egales"],
      ["$\\dfrac{7}{3} = 2{,}33$.", false, "$2{,}33$ est une valeur approchée : $3 \\times 2{,}33 = 6{,}99$.", "quotient"],
      ["Une fraction dont le numérateur est plus grand que le dénominateur est supérieure à $1$.", true, "Par exemple, $\\dfrac{5}{4} = 1 + \\dfrac{1}{4}$.", "comparer"],
      ["$\\dfrac{3}{8} > \\dfrac{3}{5}$.", false, "Même numérateur : la plus grande a le plus petit dénominateur.", "comparer"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Fractions égales", () => {
    const [a, b] = tirer(8), k = entier(2, 6), m = entier(3, 9);
    return [`On donne la fraction $${D(a, b)}$.`, [
      q(`Compléter : $${D(a, b)} = ${D("\\dots", b * k)}$.`, valeur(a * k), "egales", `On multiplie par $${k}$.`),
      q(`Compléter : $${D(a, b)} = ${D(a * m, "\\dots")}$.`, valeur(b * m), "egales", `On multiplie par $${m}$.`),
      q(`Laquelle de ces fractions n'est pas égale à $${D(a, b)}$ ?`, qcmMelange(`$${D(a + 7, b + 7)}$`, `$${D(a * 7, b * 7)}$`, `$${D(a * 10, b * 10)}$`), "egales", "Ajouter un même nombre en haut et en bas change la fraction."),
    ]];
  }),
  exo(1, "Même dénominateur", () => {
    const d = choix([7, 9, 11, 13]), a = entier(4, d - 1), b = entier(1, a - 1), n = entier(2, 4);
    return ["Calculer.", [
      q(`$${D(a, d)} + ${D(b, d)}$`, fraction(a + b, d), "additionner", `$${D(a + b, d)}${fin(a + b, d)}$.`),
      q(`$${D(a, d)} - ${D(b, d)}$`, fraction(a - b, d), "additionner", `$${D(a - b, d)}${fin(a - b, d)}$.`),
      q(`$${n} - ${D(a, d)}$`, fraction(n * d - a, d), "additionner", `$${D(n * d, d)} - ${D(a, d)} = ${D(n * d - a, d)}$.`),
    ]];
  }),
  exo(2, "Dénominateurs différents", () => {
    const [f, g] = paire(9, true), m = ppcm(f[1], g[1]);
    return [`On veut additionner et soustraire $${D(...f)}$ et $${D(...g)}$.`, [
      q("Quel est le plus petit dénominateur commun ?", valeur(m), "denominateur", `$${m}$ est le plus petit multiple commun de $${f[1]}$ et $${g[1]}$.`),
      q(`Calculer $${D(...f)} + ${D(...g)}$.`, fraction(f[0] * g[1] + g[0] * f[1], f[1] * g[1]), "additionner", detail(f, g, 1)),
      q(`Calculer $${D(...f)} - ${D(...g)}$.`, fraction(f[0] * g[1] - g[0] * f[1], f[1] * g[1]), "additionner", detail(f, g, -1)),
    ]];
  }),
  exo(2, "Comparer", () => {
    const [f, g] = paire(9, true), m = ppcm(f[1], g[1]), x = (f[0] * m) / f[1], y = (g[0] * m) / g[1];
    return [`On veut comparer $${D(...g)}$ et $${D(...f)}$.`, [
      q(`Compléter : $${D(...g)} = ${D("\\dots", m)}$.`, valeur(y), "egales", `On multiplie par $${m / g[1]}$.`),
      q(`Compléter : $${D(...f)} = ${D("\\dots", m)}$.`, valeur(x), "egales", `On multiplie par $${m / f[1]}$.`),
      q("Quelle est la plus grande fraction ?", qcmMelange(`$${D(...f)}$`, `$${D(...g)}$`), "comparer", `$${x} > ${y}$.`),
    ]];
  }),
  exo(3, "Partager un gâteau", () => {
    const [a, b, c] = choix([[4, 3, 6], [3, 6, 12], [4, 8, 2], [5, 10, 2], [3, 9, 6], [4, 6, 12]]), m = ppcm(ppcm(a, b), c), s = m / a + m / b + m / c;
    return [`Trois amis mangent respectivement $${D(1, a)}$, $${D(1, b)}$ et $${D(1, c)}$ d'un gâteau.`, [
      q("Quelle fraction du gâteau ont-ils mangée ?", fraction(s, m), "additionner", `$${D(m / a, m)} + ${D(m / b, m)} + ${D(m / c, m)} = ${D(s, m)}${fin(s, m)}$.`),
      q("Quelle fraction reste-t-il ?", fraction(m - s, m), "additionner", `$1 - ${D(s, m)} = ${D(m - s, m)}${fin(m - s, m)}$.`),
      q("Quelle est la plus grande part mangée ?", qcmMelange(...[a, b, c].sort((x, y) => x - y).map((x) => `$${D(1, x)}$`)), "comparer", "Même numérateur : la plus grande a le plus petit dénominateur."),
    ]];
  }),
  exo(3, "Le budget du club", () => {
    const [a, b, c, d] = choix([[2, 5, 1, 3], [1, 4, 2, 5], [1, 3, 1, 4], [3, 8, 1, 3], [1, 6, 3, 4]]), m = b * d, u = 5 * entier(2, 8), B = m * u, r = m - a * d - c * b;
    return [`Un club a un budget de $${B}$ €. Il dépense $${D(a, b)}$ du budget en matériel et $${D(c, d)}$ en déplacements.`, [
      q("Dépense en matériel, en euros :", valeur((B * a) / b), "prendre", `$${B} \\div ${b} \\times ${a} = ${(B * a) / b}$.`),
      q("Dépense en déplacements, en euros :", valeur((B * c) / d), "prendre", `$${B} \\div ${d} \\times ${c} = ${(B * c) / d}$.`),
      q("Quelle fraction du budget reste-t-il ?", fraction(r, m), "additionner", `$1 - ${D(a, b)} - ${D(c, d)} = ${D(r, m)}${fin(r, m)}$.`),
    ]];
  }),
  exo(3, "Enchaîner", () => {
    const b = entier(2, 5), a = entier(1, b - 1), k = entier(2, 3), c = entier(1, 5), n = entier(3, 5), d = b * k;
    return ["Calculer.", [
      q(`$${D(a, b)} + ${D(c, d)}$`, fraction(a * k + c, d), "additionner", detail([a, b], [c, d], 1)),
      q(`$${n} - \\left(${D(a, b)} + ${D(c, d)}\\right)$`, fraction(n * d - a * k - c, d), "additionner", `$${D(n * d, d)} - ${D(a * k + c, d)} = ${D(n * d - a * k - c, d)}${fin(n * d - a * k - c, d)}$.`),
      q(`$${n} - ${D(a, b)} + ${D(c, d)}$`, fraction(n * d - a * k + c, d), "additionner", `De gauche à droite : $${D(n * d - a * k, d)} + ${D(c, d)} = ${D(n * d - a * k + c, d)}${fin(n * d - a * k + c, d)}$.`),
    ]];
  }),
  exo(4, "Le réservoir", () => {
    const [a, b, c, d] = choix([[5, 8, 1, 3], [3, 4, 2, 5], [5, 6, 1, 4], [4, 5, 1, 2], [2, 3, 1, 8]]), m = ppcm(b, d), n = (a * m) / b - (c * m) / d, u = entier(2, 12);
    return [`L'eau d'un réservoir occupe $${D(a, b)}$ de sa contenance. Après avoir utilisé $${n * u}$ L, elle n'en occupe plus que $${D(c, d)}$.`, [
      q("Quelle fraction du réservoir a-t-on utilisée ?", fraction(n, m), "additionner", detail([a, b], [c, d], -1)),
      q(`Combien de litres représente $${D(1, m)}$ du réservoir ?`, valeur(u), "prendre", `$${n * u} \\div ${n} = ${u}$.`),
      q("Quelle est la contenance du réservoir, en litres ?", valeur(m * u), "prendre", `$${m} \\times ${u} = ${m * u}$.`),
    ]];
  }),
  exo(4, "Entre deux fractions", () => {
    const n = entier(2, 7), m = 2 * n * (n + 1);
    return [`On cherche une fraction comprise entre $${D(1, n + 1)}$ et $${D(1, n)}$.`, [
      q(`Compléter : $${D(1, n + 1)} = ${D("\\dots", m)}$.`, valeur(2 * n), "egales", `$${m} = ${n + 1} \\times ${2 * n}$.`),
      q(`Compléter : $${D(1, n)} = ${D("\\dots", m)}$.`, valeur(2 * n + 2), "egales", `$${m} = ${n} \\times ${2 * n + 2}$.`),
      q(`Quel entier peut-on placer au numérateur de $${D("\\dots", m)}$ pour obtenir une fraction strictement entre les deux ?`, valeur(2 * n + 1), "comparer", `$${2 * n} < ${2 * n + 1} < ${2 * n + 2}$.`),
    ]];
  }),
  exo(5, "Fractions égyptiennes", () => {
    const n = entier(3, 9), [p, d, a, b] = choix([[4, 5, 2, 4], [5, 7, 2, 5], [7, 10, 2, 6], [5, 8, 2, 9], [7, 9, 2, 4]]), x = frac(p * a - d, d * a), y = frac(x.p * b - x.q, x.q * b);
    return ["Une fraction égyptienne est une somme de fractions de numérateur $1$, toutes différentes.", [
      q(`Calculer $${D(1, n)} - ${D(1, n + 1)}$.`, fraction(1, n * (n + 1)), "additionner", detail([1, n], [1, n + 1], -1)),
      q(`Calculer $${D(p, d)} - ${D(1, a)}$.`, fraction(x.p, x.q), "additionner", detail([p, d], [1, a], -1)),
      q(`On trouve $${T([x.p, x.q])}$. Calculer $${T([x.p, x.q])} - ${D(1, b)}$.`, fraction(y.p, y.q), "additionner", detail([x.p, x.q], [1, b], -1)),
      q(`En déduire le dénominateur manquant : $${D(p, d)} = ${D(1, a)} + ${D(1, b)} + ${D(1, "\\dots")}$.`, valeur(y.q / y.p), "additionner", `Il reste $${T([y.p, y.q])}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
