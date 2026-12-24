// Banque d'exercices interactifs : Quatrième, Nombres rationnels.
import { entier, choix, pgcd, frac, nb, valeur, fraction, texFrac, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, aireFraction } from "../college-maths.js";

const competences = {
  simplifier: fiche("Simplifier une fraction", "Simplifier une fraction"),
  somme: comp("Additionner et soustraire des fractions", "2. Nombres rationnels"),
  produit: fiche("Multiplier des fractions", "Multiplier des fractions"),
  inverse: comp("Inverse d'un nombre", "4. Inverse d'un nombre"),
  quotient: fiche("Diviser par une fraction", "Diviser par une fraction"),
  enchainer: comp("Enchaîner les opérations", "6. Enchaîner les opérations"),
  probleme: fiche("Fraction d'une fraction et problèmes", "Résoudre un problème de fraction d'une fraction"),
};
// Fraction irréductible non entière [p, q], q entre 2 et max
function tirer(max = 9, propre = false) {
  let p, d;
  do { d = entier(2, max); p = entier(1, propre ? d - 1 : max + 2); } while (pgcd(p, d) > 1);
  return [p, d];
}
const T = (f) => texFrac(...f), brut = (p, d) => `\\dfrac{${p}}{${d}}`;
const suite = (p, d) => { const f = frac(p, d); return f.p === p && f.q === d ? "" : ` = ${texFrac(p, d)}`; };

const automatismes = [
  () => {
    const [a, b] = tirer(9, true), k = entier(2, 9);
    return q(`Compléter : $\\dfrac{${a}}{${b}} = \\dfrac{\\dots}{${b * k}}$.`, valeur(a * k), "simplifier", `$${b} \\times ${k} = ${b * k}$, donc le numérateur est $${a} \\times ${k} = ${a * k}$.`);
  },
  () => {
    const [a, b] = tirer(9), k = entier(2, 9), n = choix([true, false]);
    return q(`On simplifie $\\dfrac{${a * k}}{${b * k}}$ le plus possible. Quel est le ${n ? "numérateur" : "dénominateur"} obtenu ?`, valeur(n ? a : b), "simplifier", `On divise par $${k}$ : $\\dfrac{${a * k}}{${b * k}} = ${T([a, b])}$.`);
  },
  () => {
    const [a, b] = tirer(7), c = entier(1, 5), k = entier(2, 4), s = choix([1, -1]);
    return q(`Calculer $\\dfrac{${a}}{${b}} ${s > 0 ? "+" : "-"} \\dfrac{${c}}{${b * k}}$.`, fraction(a * k + s * c, b * k), "somme", `$\\dfrac{${a * k}}{${b * k}} ${s > 0 ? "+" : "-"} \\dfrac{${c}}{${b * k}} = ${brut(a * k + s * c, b * k)}${suite(a * k + s * c, b * k)}$.`.replace("\\dfrac{-", "-\\dfrac{"));
  },
  () => {
    const f = tirer(9), g = tirer(9), s = choix([1, -1]);
    return q(`Calculer $${s < 0 ? "-" : ""}${T(f)} \\times ${T(g)}$.`, fraction(s * f[0] * g[0], f[1] * g[1]), "produit", `$${s < 0 ? "-" : ""}\\dfrac{${f[0]} \\times ${g[0]}}{${f[1]} \\times ${g[1]}} = ${texFrac(s * f[0] * g[0], f[1] * g[1])}$.`);
  },
  () => {
    const [a, b] = tirer(8, true), n = b * entier(2, 9);
    return q(`Calculer les $\\dfrac{${a}}{${b}}$ de $${n}$.`, valeur((a * n) / b), "produit", `$\\dfrac{${a}}{${b}} \\times ${n} = ${a} \\times ${n / b} = ${(a * n) / b}$.`);
  },
  () => {
    const [a, b] = tirer(5, true), [c, d] = tirer(5, true);
    return q(`Le rectangle représente $1$. Quelle fraction est coloriée en bleu foncé ? Elle représente $${T([a, b])} \\times ${T([c, d])}$.${aireFraction(a, b, c, d)}`, fraction(a * c, b * d), "produit", `$${a * c}$ cases sur $${b * d}$ : $${brut(a * c, b * d)}${suite(a * c, b * d)}$.`);
  },
  () => {
    const f = tirer(9), s = choix([1, -1]);
    return q(`Quel est l'inverse de $${s < 0 ? "-" : ""}${T(f)}$ ?`, fraction(s * f[1], f[0]), "inverse", `On échange le numérateur et le dénominateur, le signe ne change pas : $${texFrac(s * f[1], f[0])}$.`);
  },
  () => {
    const [x, r] = choix([[2, 0.5], [4, 0.25], [5, 0.2], [10, 0.1], [0.5, 2], [0.25, 4], [0.2, 5], [0.1, 10], [100, 0.01], [-2, -0.5], [-10, -0.1]]);
    return q(`Écriture décimale de l'inverse de $${nb(x)}$ :`, valeur(r), "inverse", `$${x < 0 ? `(${nb(x)})` : nb(x)} \\times ${r < 0 ? `(${nb(r)})` : nb(r)} = 1$.`);
  },
  () => {
    const f = tirer(9), g = tirer(9);
    return q(`Calculer $${T(f)} \\div ${T(g)}$.`, fraction(f[0] * g[1], f[1] * g[0]), "quotient", `On multiplie par l'inverse : $${T(f)} \\times ${texFrac(g[1], g[0])} = ${texFrac(f[0] * g[1], f[1] * g[0])}$.`);
  },
  () => {
    const f = tirer(9), n = entier(2, 6), t = choix([true, false]);
    return t ? q(`Calculer $${T(f)} \\div ${n}$.`, fraction(f[0], f[1] * n), "quotient", `$${T(f)} \\times \\dfrac{1}{${n}} = ${texFrac(f[0], f[1] * n)}$.`)
      : q(`Calculer $${n} \\div ${T(f)}$.`, fraction(n * f[1], f[0]), "quotient", `$${n} \\times ${texFrac(f[1], f[0])} = ${texFrac(n * f[1], f[0])}$.`);
  },
  () => {
    const [a, b] = tirer(5), [c, d] = tirer(5), [e, f] = tirer(4);
    return q(`Calculer $${T([a, b])} + ${T([c, d])} \\times ${T([e, f])}$.`, fraction(a * d * f + b * c * e, b * d * f), "enchainer", `On calcule d'abord le produit : $${texFrac(c * e, d * f)}$. Puis $${T([a, b])} + ${texFrac(c * e, d * f)} = ${texFrac(a * d * f + b * c * e, b * d * f)}$.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Un nombre et son inverse ont le même signe.", true, "Leur produit vaut $1$, qui est positif.", "inverse"],
      ["L'inverse de $3$ est $-3$.", false, "$-3$ est l'opposé de $3$ ; son inverse est $\\dfrac{1}{3}$.", "inverse"],
      ["$0{,}75$ est un nombre rationnel.", true, "$0{,}75 = \\dfrac{3}{4}$.", "somme"],
      ["Tout nombre entier est un nombre rationnel.", true, "Par exemple, $5 = \\dfrac{5}{1}$.", "somme"],
      ["$\\dfrac{4 + 3}{5 + 3} = \\dfrac{4}{5}$.", false, "On simplifie par un facteur, jamais par un terme : $\\dfrac{7}{8} \\neq \\dfrac{4}{5}$.", "simplifier"],
      ["$7 \\times \\dfrac{3}{7} = 3$.", true, "$\\dfrac{3}{7}$ est le nombre qui, multiplié par $7$, donne $3$.", "produit"],
      ["Diviser par $\\dfrac{1}{2}$ revient à multiplier par $2$.", true, "L'inverse de $\\dfrac{1}{2}$ est $2$.", "quotient"],
      ["Le nombre $0$ a un inverse.", false, "Aucun nombre multiplié par $0$ ne donne $1$.", "inverse"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Quatre opérations sur deux fractions", () => {
    const f = tirer(6); let g;
    do g = tirer(6); while (g[0] * f[1] === g[1] * f[0]);
    const [a, b] = f, [c, d] = g;
    return [`On donne $A = ${T(f)}$ et $B = ${T(g)}$.`, [
      q("Calculer $A + B$.", fraction(a * d + b * c, b * d), "somme", `On met au même dénominateur : $A + B = ${texFrac(a * d + b * c, b * d)}$.`),
      q("Calculer $A - B$.", fraction(a * d - b * c, b * d), "somme", `$A - B = ${texFrac(a * d - b * c, b * d)}$.`),
      q("Calculer $A \\times B$.", fraction(a * c, b * d), "produit", `$\\dfrac{${a} \\times ${c}}{${b} \\times ${d}} = ${texFrac(a * c, b * d)}$.`),
      q("Calculer $A \\div B$.", fraction(a * d, b * c), "quotient", `$${T(f)} \\times ${texFrac(d, c)} = ${texFrac(a * d, b * c)}$.`),
    ]];
  }),
  exo(1, "Opposé et inverse", () => {
    const f = tirer(9), n = entier(3, 9);
    return [`On donne $C = -${T(f)}$ et $D = ${n}$.`, [
      q("Quel est l'opposé de $C$ ?", fraction(...f), "somme", `L'opposé change le signe : $${T(f)}$.`),
      q("Quel est l'inverse de $C$ ?", fraction(-f[1], f[0]), "inverse", `L'inverse garde le signe : $${texFrac(-f[1], f[0])}$.`),
      q("Quel est l'inverse de $D$ ?", fraction(1, n), "inverse", `$${n} \\times \\dfrac{1}{${n}} = 1$.`),
      q("Calculer $C \\times \\dfrac{1}{D}$.", fraction(-f[0], f[1] * n), "produit", `$${texFrac(-f[0], f[1] * n)}$.`),
    ]];
  }),
  exo(2, "Le club de théâtre", () => {
    const [a, b] = choix([[3, 5], [2, 3], [3, 4], [2, 5]]), [c, d] = choix([[1, 4], [1, 3], [2, 5], [1, 6]]), N = b * d * entier(5, 12);
    return [`Dans un collège de $${N}$ élèves, les $\\dfrac{${a}}{${b}}$ sont demi-pensionnaires. Parmi eux, $\\dfrac{${c}}{${d}}$ font du théâtre.`, [
      q("Quelle fraction des élèves du collège sont demi-pensionnaires et font du théâtre ?", fraction(a * c, b * d), "probleme", `$\\dfrac{${c}}{${d}} \\times \\dfrac{${a}}{${b}} = ${texFrac(a * c, b * d)}$.`),
      q("Combien d'élèves cela représente-t-il ?", valeur((N * a * c) / (b * d)), "produit", `$${texFrac(a * c, b * d)} \\times ${N} = ${(N * a * c) / (b * d)}$.`),
      q("Combien d'élèves ne sont pas demi-pensionnaires ?", valeur((N * (b - a)) / b), "probleme", `$1 - \\dfrac{${a}}{${b}} = ${texFrac(b - a, b)}$ et $${texFrac(b - a, b)} \\times ${N} = ${(N * (b - a)) / b}$.`),
    ]];
  }),
  exo(2, "Remplir des bouteilles", () => {
    const [a, b] = choix([[3, 4], [2, 3], [3, 5], [1, 4]]), n = entier(4, 12) * b, V = n * a / b;
    return [`Un producteur a $${V}$ L de jus. Il remplit des bouteilles de $\\dfrac{${a}}{${b}}$ L.`, [
      q("Quelle opération donne le nombre de bouteilles ?", qcmMelange(`$${V} \\div \\dfrac{${a}}{${b}}$`, `$${V} \\times \\dfrac{${a}}{${b}}$`, `$\\dfrac{${a}}{${b}} \\div ${V}$`), "probleme", "On cherche combien de fois la contenance d'une bouteille est contenue dans le volume total."),
      q("Combien de bouteilles remplit-il ?", valeur(n), "quotient", `$${V} \\times \\dfrac{${b}}{${a}} = ${n}$.`),
      q(`Quel volume de jus, en L, y a-t-il dans $${b * 2}$ bouteilles ?`, valeur(2 * a), "produit", `$${2 * b} \\times \\dfrac{${a}}{${b}} = ${2 * a}$ L.`),
    ]];
  }),
  exo(3, "Étape par étape", () => {
    const [a, b] = tirer(5), [e, f] = tirer(5); let c, d;
    do [c, d] = tirer(5); while (a * d === c * b);
    const n = a * d - c * b, m = b * d;
    return [`On donne $E = \\left(${T([a, b])} - ${T([c, d])}\\right) \\div ${T([e, f])}$.`, [
      q("Calculer la parenthèse.", fraction(n, m), "somme", `$${T([a, b])} - ${T([c, d])} = ${texFrac(n, m)}$.`),
      q(`Quel est l'inverse de $${T([e, f])}$ ?`, fraction(f, e), "inverse", `$${texFrac(f, e)}$.`),
      q("Calculer $E$.", fraction(n * f, m * e), "enchainer", `$${texFrac(n, m)} \\times ${texFrac(f, e)} = ${texFrac(n * f, m * e)}$.`),
    ]];
  }),
  exo(3, "Dépenser une fraction du reste", () => {
    const [a, b] = choix([[1, 3], [1, 4], [2, 5], [1, 2]]), [c, d] = choix([[1, 2], [2, 3], [3, 4], [1, 5]]), S = b * d * entier(2, 6);
    const r = b - a, reste = (S * r * (d - c)) / (b * d);
    return [`Yanis a $${S}$ €. Il dépense $\\dfrac{${a}}{${b}}$ de cette somme pour un livre, puis $\\dfrac{${c}}{${d}}$ **du reste** pour un jeu.`, [
      q("Quelle fraction de la somme lui reste-t-il après l'achat du livre ?", fraction(r, b), "probleme", `$1 - \\dfrac{${a}}{${b}} = ${texFrac(r, b)}$.`),
      q("Quelle fraction de la somme de départ le jeu représente-t-il ?", fraction(c * r, d * b), "probleme", `$\\dfrac{${c}}{${d}} \\times ${texFrac(r, b)} = ${texFrac(c * r, d * b)}$.`),
      q("Combien d'argent lui reste-t-il à la fin, en euros ?", valeur(reste), "probleme", `Il garde $${texFrac(d - c, d)}$ de $${texFrac(r, b)}$, soit $${texFrac((d - c) * r, d * b)}$ de $${S}$ € : $${reste}$ €.`),
    ]];
  }),
  exo(4, "Retrouver la quantité de départ", () => {
    const [a, b] = choix([[1, 3], [1, 4], [2, 5]]), [c, d] = choix([[1, 6], [1, 5], [1, 4]]), n = b * d - a * d - c * b, k = entier(3, 9), g = pgcd(n, b * d), R = (n / g) * k, tot = ((b * d) / g) * k;
    return [`Dans une réserve d'eau, on utilise $\\dfrac{${a}}{${b}}$ du volume le lundi et $\\dfrac{${c}}{${d}}$ du volume **total** le mardi. Il reste $${R}$ m³.`, [
      q("Quelle fraction du volume a été utilisée en tout ?", fraction(a * d + c * b, b * d), "somme", `$\\dfrac{${a}}{${b}} + \\dfrac{${c}}{${d}} = ${texFrac(a * d + c * b, b * d)}$.`),
      q("Quelle fraction reste-t-il ?", fraction(n, b * d), "somme", `$1 - ${texFrac(a * d + c * b, b * d)} = ${texFrac(n, b * d)}$.`),
      q("Quel était le volume au départ, en m³ ?", valeur(tot), "quotient", `$${R} \\div ${texFrac(n, b * d)} = ${R} \\times ${texFrac(b * d, n)} = ${tot}$ m³.`),
    ]];
  }),
  exo(4, "Un quotient de fractions", () => {
    const b = entier(2, 4), d = b + 1, e = entier(2, 5);
    const N = [d + b, b * d], D = [e - 1, e];
    return [`On donne $F = \\dfrac{\\dfrac{1}{${b}} + \\dfrac{1}{${d}}}{1 - \\dfrac{1}{${e}}}$.`, [
      q("Calculer le numérateur de $F$.", fraction(...N), "somme", `$\\dfrac{${d}}{${b * d}} + \\dfrac{${b}}{${b * d}} = ${texFrac(...N)}$.`),
      q("Calculer le dénominateur de $F$.", fraction(...D), "somme", `$\\dfrac{${e}}{${e}} - \\dfrac{1}{${e}} = ${texFrac(...D)}$.`),
      q("Calculer $F$.", fraction(N[0] * D[1], N[1] * D[0]), "quotient", `$${texFrac(...N)} \\div ${texFrac(...D)} = ${texFrac(N[0] * D[1], N[1] * D[0])}$.`),
    ]];
  }),
  exo(5, "Une somme télescopique", () => {
    const n = choix([5, 6, 8, 9]), m = choix([20, 50, 100]);
    return ["On admet que, pour tout entier $n \\geq 1$, $\\dfrac{1}{n(n + 1)} = \\dfrac{1}{n} - \\dfrac{1}{n + 1}$.", [
      q(`Calculer $\\dfrac{1}{${n}} - \\dfrac{1}{${n + 1}}$.`, fraction(1, n * (n + 1)), "somme", `$\\dfrac{1}{${n} \\times ${n + 1}} = \\dfrac{1}{${n * (n + 1)}}$.`),
      q("Calculer $\\dfrac{1}{1 \\times 2} + \\dfrac{1}{2 \\times 3} + \\dfrac{1}{3 \\times 4}$.", fraction(3, 4), "somme", "$\\left(1 - \\dfrac{1}{2}\\right) + \\left(\\dfrac{1}{2} - \\dfrac{1}{3}\\right) + \\left(\\dfrac{1}{3} - \\dfrac{1}{4}\\right) = 1 - \\dfrac{1}{4} = \\dfrac{3}{4}$."),
      q(`On continue jusqu'à $\\dfrac{1}{${m - 1} \\times ${m}}$. Que vaut la somme ?`, fraction(m - 1, m), "enchainer", `Tous les termes se compensent, sauf le premier et le dernier : $1 - \\dfrac{1}{${m}} = \\dfrac{${m - 1}}{${m}}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
