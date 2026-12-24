// Banque d'exercices interactifs : Sixième, Les fractions.
import { entier, choix, melanger, nb, valeur, fraction, texFrac, pgcd, qcm, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, partage, droiteGraduee } from "../college-maths.js";

const competences = {
  partie: comp("La fraction, partie d'un tout", "1. La fraction, partie d'un tout"),
  quotient: comp("La fraction, un quotient", "2. La fraction, un quotient"),
  graduee: fiche("Placer une fraction sur une demi-droite graduée", "Placer une fraction sur une demi-droite graduée"),
  egales: comp("Fractions égales", "4. Fractions égales"),
  comparer: fiche("Comparer deux fractions", "Comparer deux fractions"),
  ajouter: fiche("Additionner ou soustraire deux fractions", "Additionner ou soustraire deux fractions"),
  produit: comp("Multiplier une fraction par un entier", "6. Additionner, soustraire, multiplier par un entier"),
  prendre: fiche("Prendre une fraction d'un nombre", "Prendre une fraction d'un nombre"),
  pourcentage: fiche("Calculer avec un pourcentage", "Calculer avec un pourcentage"),
};
const R = (x) => Math.round(x * 1e6) / 1e6, F = (a, b) => `\\dfrac{${a}}{${b}}`;
// Fraction irréductible a/b, a < b
function irred(bs) { let a, b; do { b = choix(bs); a = entier(1, b - 1); } while (pgcd(a, b) > 1); return [a, b]; }
const simplifiee = (a, b) => (pgcd(a, b) > 1 ? ` = ${texFrac(a, b)}` : "");
const CONNUES = [[1, 4], [1, 2], [3, 4], [3, 2], [5, 2], [1, 5], [1, 10], [2, 5], [4, 2]];

const automatismes = [
  () => { const d = choix([3, 4, 5, 6, 8]), n = entier(1, 2 * d - 1), n2 = n === d ? n + 1 : n; return q(`Chaque figure entière représente une unité. Quelle fraction est coloriée ?${partage(n2, d, choix([true, false]))}`, fraction(n2, d), "partie", `L'unité est partagée en $${d}$ parts et $${n2}$ part${n2 > 1 ? "s sont coloriées" : " est coloriée"} : $${F(n2, d)}$.`); },
  () => { const [t, p, k, c] = choix([["\\dfrac{1}{2} + \\dfrac{1}{4}", 3, 4, "\\dfrac{2}{4} + \\dfrac{1}{4}"], ["\\dfrac{1}{4} + \\dfrac{1}{4}", 1, 2, "\\dfrac{2}{4}"], ["1 - \\dfrac{1}{4}", 3, 4, "\\dfrac{4}{4} - \\dfrac{1}{4}"], ["1 - \\dfrac{1}{2}", 1, 2, "\\dfrac{2}{2} - \\dfrac{1}{2}"], ["1 - \\dfrac{3}{4}", 1, 4, "\\dfrac{4}{4} - \\dfrac{3}{4}"], ["\\dfrac{3}{4} - \\dfrac{1}{2}", 1, 4, "\\dfrac{3}{4} - \\dfrac{2}{4}"], ["\\dfrac{3}{4} - \\dfrac{1}{4}", 1, 2, "\\dfrac{2}{4}"], ["\\dfrac{3}{4} + \\dfrac{1}{2}", 5, 4, "\\dfrac{3}{4} + \\dfrac{2}{4}"], ["\\dfrac{3}{4} + \\dfrac{1}{4}", 1, 1, "\\dfrac{4}{4}"]]); return q(`Calculer $${t}$.`, fraction(p, k), "ajouter", `$${c} = ${texFrac(p, k)}$.`); },
  () => { const [a, b] = choix(CONNUES), t = choix([true, false]); return t ? q(`Donner l'écriture décimale de $${F(a, b)}$.`, valeur(a / b), "quotient", `$${a} \\div ${b} = ${nb(a / b)}$.`) : q(`$${nb(a / b)}$ est égal à une fraction de dénominateur $${b}$. Quel est son numérateur ?`, valeur(a), "quotient", `$${nb(a / b)} = ${F(a, b)}$.`); },
  () => { const [a, b] = [entier(2, 12), entier(3, 9)], c = a % b === 0 ? a + 1 : a; return q(`Quel nombre faut-il écrire à la place des pointillés : $${b} \\times \\ldots = ${c}$ ? Répondre par une fraction.`, fraction(c, b), "quotient", `Par définition du quotient, $${b} \\times ${F(c, b)} = ${c}$.`); },
  () => { const [a, b] = irred([2, 3, 4, 5, 6, 7, 8]), k = entier(2, 7), t = choix([0, 1, 2]); return t === 0 ? q(`Compléter le numérateur : $${F(a, b)} = ${F("\\ldots", b * k)}$.`, valeur(a * k), "egales", `On multiplie par $${k}$ : $${a} \\times ${k} = ${a * k}$.`) : t === 1 ? q(`Compléter le dénominateur : $${F(a, b)} = ${F(a * k, "\\ldots")}$.`, valeur(b * k), "egales", `On multiplie par $${k}$ : $${b} \\times ${k} = ${b * k}$.`) : q(`On simplifie $${F(a * k, b * k)}$ en divisant par $${k}$. Quel est le nouveau dénominateur ?`, valeur(b), "egales", `$${F(a * k, b * k)} = ${F(a, b)}$.`); },
  () => { const d = choix([3, 4, 5, 6]), n = entier(1, 2 * d + 1), m = n % d ? n : n + 1; return q(`Quelle est l'abscisse du point $A$ ? Répondre par une fraction.${droiteGraduee({ a: 0, b: 2 + 2 / d, pas: 1 / d, etiquettes: [0, 1, 2], points: [["A", m / d]] })}`, fraction(m, d), "graduee", `L'unité est partagée en $${d}$ et on compte $${m}$ part${m > 1 ? "s" : ""} : $${F(m, d)}$.`); },
  () => {
    const g = choix([0, 1, 2]), [a, b, c, d, t] = [() => { const k = choix([5, 7, 8, 9, 11]), [x, y] = melanger(Array.from({ length: k - 1 }, (_, i) => i + 1)); return [x, k, y, k, `Même dénominateur : on compare les numérateurs.`]; }, () => { const n = entier(2, 7), [x, y] = melanger([3, 4, 5, 6, 7, 8, 9, 10]); return [n, x, n, y, `Même numérateur : les parts les plus grosses sont celles du plus petit dénominateur.`]; }, () => { const k = choix([5, 6, 7, 8]), l = choix([9, 10, 11]); return choix([true, false]) ? [k + 1, k, l - 1, l, "L'une est plus grande que $1$, l'autre plus petite."] : [l - 1, l, k + 1, k, "L'une est plus grande que $1$, l'autre plus petite."]; }][g]();
    return q("Quelle est la plus grande fraction ?", qcm([`$${F(a, b)}$`, `$${F(c, d)}$`], a * d > c * b ? 0 : 1), "comparer", t);
  },
  () => { const [n, d] = [entier(11, 40), entier(3, 9)], m = n % d ? n : n + 1, k = Math.floor(m / d); return q(`$${F(m, d)}$ est compris entre deux entiers qui se suivent. Quel est le plus petit des deux ?`, valeur(k), "comparer", `$${m} = ${d} \\times ${k} + ${m % d}$, donc $${k} < ${F(m, d)} < ${k + 1}$.`); },
  () => { const d = choix([5, 7, 9, 11, 13]), a = entier(1, d - 2), b = entier(1, d - 1 - a), t = choix([true, false]); return t ? q(`Calculer $${F(a, d)} + ${F(b, d)}$.`, fraction(a + b, d), "ajouter", `Même dénominateur : $${F(a + b, d)}${simplifiee(a + b, d)}$.`) : q(`Calculer $${F(a + b, d)} - ${F(b, d)}$.`, fraction(a, d), "ajouter", `Même dénominateur : $${F(a, d)}${simplifiee(a, d)}$.`); },
  () => { const [a, b] = irred([2, 3, 4, 5]), k = entier(2, 4), c = entier(1, b * k - 1); return q(`Calculer $${F(a, b)} + ${F(c, b * k)}$.`, fraction(a * k + c, b * k), "ajouter", `$${F(a * k, b * k)} + ${F(c, b * k)} = ${F(a * k + c, b * k)}${simplifiee(a * k + c, b * k)}$.`); },
  () => { const [a, b] = irred([3, 4, 5, 7, 8]), k = entier(2, 9); return q(`Calculer $${k} \\times ${F(a, b)}$.`, fraction(k * a, b), "produit", `$${F(`${k} \\times ${a}`, b)} = ${F(k * a, b)}${simplifiee(k * a, b)}$.`); },
  () => { const [a, b] = irred([2, 3, 4, 5, 6, 8, 10]), n = b * entier(2, 9), u = choix(["", " €", " L", " m", " kg"]); return q(`Calculer les $${F(a, b)}$ de $${n}$${u}.`, valeur((n / b) * a), "prendre", `$${n} \\div ${b} = ${n / b}$, puis $${n / b} \\times ${a} = ${(n / b) * a}$.`); },
  () => { const [p, t, d] = choix([[50, "la moitié", 2], [25, "le quart", 4], [10, "le dixième", 10], [75, "les trois quarts", 4 / 3], [20, "le cinquième", 5], [100, "la totalité", 1]]), n = 20 * entier(1, 12); return q(`Calculer $${p}\\,\\%$ de $${n}$.`, valeur(R(n / d)), "pourcentage", `$${p}\\,\\%$, c'est ${t} : $${nb(R(n / d))}$.`); },
  () => { const T = choix([10, 20, 25, 50]), n = entier(1, T - 1); return q(`Dans un groupe de $${T}$ personnes, $${n}$ ${n > 1 ? "sont gauchères" : "est gauchère"}. Quel pourcentage du groupe cela représente-t-il ?`, valeur((100 * n) / T), "pourcentage", `$${F(n, T)} = ${F((100 * n) / T, 100)} = ${(100 * n) / T}\\,\\%$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["$\\dfrac{1}{2} + \\dfrac{1}{2} = \\dfrac{2}{4}$.", false, "Deux moitiés font $1$. On n'additionne pas les dénominateurs.", "ajouter"],
      ["$\\dfrac{2}{3}$ est un nombre décimal.", false, "$2 \\div 3 = 0{,}666\\ldots$ ne se termine pas.", "quotient"],
      ["$\\dfrac{12}{4}$ est un nombre entier.", true, "$12 \\div 4 = 3$.", "quotient"],
      ["$\\dfrac{7}{4}$ est égal à $1 + \\dfrac{3}{4}$.", true, "$\\dfrac{4}{4} + \\dfrac{3}{4} = \\dfrac{7}{4}$.", "partie"],
      ["$\\dfrac{1}{8}$ est plus grand que $\\dfrac{1}{5}$.", false, "Des huitièmes sont plus petits que des cinquièmes.", "comparer"],
      ["$3 \\times \\dfrac{5}{3} = 5$.", true, "C'est la définition du quotient de $5$ par $3$.", "quotient"],
      ["Une fraction est toujours plus petite que $1$.", false, "Par exemple $\\dfrac{7}{4} > 1$.", "partie"],
      ["Prendre $10\\,\\%$ d'un nombre revient à le diviser par $10$.", true, "$\\dfrac{10}{100} = \\dfrac{1}{10}$.", "pourcentage"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Lire une fraction", () => {
    const d = choix([4, 5, 6, 8]), n = d + entier(1, d - 1);
    return [`Une bande complète représente une unité.${partage(n, d)}`, [
      q("En combien de parts chaque unité est-elle partagée ?", valeur(d), "partie", `$${d}$ parts : c'est le dénominateur.`),
      q("Quelle fraction est coloriée ?", fraction(n, d), "partie", `$${n}$ parts coloriées : $${F(n, d)}$.`),
      q(`On écrit cette fraction sous la forme $1 + \\dfrac{\\ldots}{${d}}$. Quel est le numérateur manquant ?`, valeur(n - d), "partie", `$${F(n, d)} = ${F(d, d)} + ${F(n - d, d)}$.`),
    ]];
  }),
  exo(1, "Fractions d'une quantité", () => {
    const [a, b] = irred([3, 4, 5]), [c, d] = irred([6, 8, 10]), n = b * entier(3, 9), m = d * entier(2, 9), p = choix([10, 25, 50]), k = 20 * entier(2, 9);
    return ["Calculer.", [
      q(`Les $${F(a, b)}$ de $${n}$ élèves :`, valeur((n / b) * a), "prendre", `$${n} \\div ${b} \\times ${a} = ${(n / b) * a}$.`),
      q(`Les $${F(c, d)}$ de $${m}$ km, en km :`, valeur((m / d) * c), "prendre", `$${m} \\div ${d} \\times ${c} = ${(m / d) * c}$.`),
      q(`$${p}\\,\\%$ de $${k}$ €, en euros :`, valeur((k * p) / 100), "pourcentage", `$${F(p, 100)} \\times ${k} = ${(k * p) / 100}$.`),
    ]];
  }),
  exo(2, "Sur une demi-droite graduée", () => {
    const d = choix([4, 5, 10]), [i, j] = [entier(1, d - 1), d + entier(1, d - 1)];
    return [`Observer la demi-droite graduée.${droiteGraduee({ a: 0, b: 2 + 1 / d, pas: 1 / d, etiquettes: [0, 1, 2], points: [["A", i / d], ["B", j / d]] })}`, [
      q("En combien de parts l'unité est-elle partagée ?", valeur(d), "graduee", `En $${d}$ parts.`),
      q("Quelle est l'abscisse de $A$, sous forme de fraction ?", fraction(i, d), "graduee", `$${F(i, d)}$.`),
      q("Quelle est l'abscisse de $B$, sous forme de fraction ?", fraction(j, d), "graduee", `$${F(j, d)}$.`),
      q("Quelle est l'abscisse de $B$, sous forme de nombre décimal ?", valeur(j / d), "quotient", `$${j} \\div ${d} = ${nb(j / d)}$.`),
    ]];
  }),
  exo(2, "Calculer avec des fractions", () => {
    const d = choix([7, 9, 11]), a = entier(1, 4), b = entier(1, 5), e = choix([3, 4, 5]), k = choix([2, 3]), c = entier(1, e - 1), f = entier(1, c * k - 1 || 1), n = entier(2, 6), m = entier(2, 4), g = entier(1, e - 1);
    return ["Calculer. Une fraction non simplifiée est acceptée.", [
      q(`$${F(a, d)} + ${F(b, d)}$`, fraction(a + b, d), "ajouter", `$${F(a + b, d)}$.`),
      q(`$${F(c, e)} - ${F(f, e * k)}$`, fraction(c * k - f, e * k), "ajouter", `$${F(c * k, e * k)} - ${F(f, e * k)} = ${F(c * k - f, e * k)}$.`),
      q(`$${n} \\times ${F(b, d)}$`, fraction(n * b, d), "produit", `$${F(n * b, d)}$.`),
      q(`$${m} - ${F(g, e)}$`, fraction(m * e - g, e), "ajouter", `$${F(m * e, e)} - ${F(g, e)} = ${F(m * e - g, e)}$.`),
    ]];
  }),
  exo(2, "Le bon quotient", () => {
    const n = choix([3, 6, 7, 9]), a = n * entier(1, 4) + entier(1, n - 1), k = Math.floor(a / n);
    return [`$${n}$ amis partagent équitablement $${a}$ L de jus de fruits.`, [
      q("Quelle est la part exacte de chacun, en litres ? (Répondre par une fraction.)", fraction(a, n), "quotient", `$${a} \\div ${n} = ${F(a, n)}$${pgcd(a, n) > 1 ? ` $= ${texFrac(a, n)}$` : ""}.`),
      q("Combien de litres entiers chacun reçoit-il au moins ?", valeur(k), "comparer", `$${a} = ${n} \\times ${k} + ${a % n}$.`),
      q("Quelle est la valeur arrondie au dixième de cette part, en litres ?", valeur(Math.round(R((a / n) * 10)) / 10), "quotient", `$${a} \\div ${n} \\approx ${nb(Math.round(R((a / n) * 10)) / 10)}$.`),
    ]];
  }),
  exo(3, "Ranger des fractions", () => {
    const d = choix([8, 12]), D = d === 8 ? [2, 4] : [3, 4, 6], b = choix(D), a = entier(1, b - 1), v = (a * d) / b; let x, y; do { x = entier(1, d + 5); y = entier(1, d + 5); } while (new Set([x, y, v]).size < 3 || pgcd(x, d) > 1 || pgcd(y, d) > 1);
    const t = [[F(a, b), v], [F(x, d), x], [F(y, d), y]], o = [...t].sort((p, r) => p[1] - r[1]), opt = t.map((z) => `$${z[0]}$`);
    return [`On veut ranger ${opt.join(" ; ")}.`, [
      q(`Compléter : $${F(a, b)} = ${F("\\ldots", d)}$.`, valeur(v), "egales", `On multiplie par $${d / b}$ : $${a} \\times ${d / b} = ${v}$.`),
      q("Quelle est la plus petite fraction ?", qcm(opt, t.indexOf(o[0])), "comparer", `Avec le dénominateur $${d}$, on compare $${t[0][1]}$, $${x}$ et $${y}$.`),
      q("Quelle est la plus grande fraction ?", qcm(opt, t.indexOf(o[2])), "comparer", `C'est $${o[2][0]}$.`),
    ]];
  }),
  exo(3, "Le gâteau partagé", () => {
    const d = choix([6, 8, 10, 12]), b = d / 2, a = choix([1, 2]), c = entier(1, d - 2 * a - 1), r = d - 2 * a - c, m = d * 10 * entier(5, 9);
    return [`Inès mange $${F(a, b)}$ d'une tarte de $${m}$ g. Paul en mange $${F(c, d)}$.`, [
      q("Quelle fraction de la tarte ont-ils mangée à eux deux ?", fraction(2 * a + c, d), "ajouter", `$${F(2 * a, d)} + ${F(c, d)} = ${F(2 * a + c, d)}${simplifiee(2 * a + c, d)}$.`),
      q("Quelle fraction reste-t-il ?", fraction(r, d), "ajouter", `$1 - ${F(2 * a + c, d)} = ${F(r, d)}${simplifiee(r, d)}$.`),
      q("Quelle masse de tarte reste-t-il, en grammes ?", valeur((m / d) * r), "prendre", `$${m} \\div ${d} \\times ${r} = ${(m / d) * r}$.`),
    ]];
  }),
  exo(3, "Les soldes", () => {
    const P = 20 * entier(2, 9), r = choix([10, 20, 25, 30, 40]), x = (P * r) / 100;
    return [`Un manteau coûte $${P}$ €. Il est soldé avec une réduction de $${r}\\,\\%$.`, [
      q("Quel est le montant de la réduction, en euros ?", valeur(x), "pourcentage", `$${F(r, 100)} \\times ${P} = ${nb(x)}$.`),
      q("Quel est le nouveau prix, en euros ?", valeur(P - x), "pourcentage", `$${P} - ${nb(x)} = ${nb(P - x)}$.`),
      q("Quel pourcentage de l'ancien prix paie-t-on ?", valeur(100 - r), "pourcentage", `$100 - ${r} = ${100 - r}$.`),
    ]];
  }),
  exo(4, "Le trajet", () => {
    const [a, b, c, d] = choix([[1, 3, 4, 9], [1, 4, 5, 8], [1, 2, 3, 10], [2, 5, 3, 10], [1, 3, 1, 6], [1, 4, 5, 12]]), r = d - (a * d) / b - c, u = entier(2, 6), D = pgcd(r, d);
    return [`Un cycliste parcourt $${F(a, b)}$ de son trajet le matin et $${F(c, d)}$ l'après-midi. Il lui reste $${r * u}$ km.`, [
      q("Quelle fraction du trajet a-t-il parcourue ?", fraction(d - r, d), "ajouter", `$${F((a * d) / b, d)} + ${F(c, d)} = ${F(d - r, d)}$.`),
      q("Quelle fraction lui reste-t-il ?", fraction(r, d), "ajouter", `$1 - ${F(d - r, d)} = ${F(r, d)}${D > 1 ? ` = ${texFrac(r, d)}` : ""}$.`),
      q("Quelle est la longueur totale du trajet, en km ?", valeur(d * u), "prendre", `$${F(r, d)}$ du trajet mesurent $${r * u}$ km, donc $${F(1, d)}$ mesure $${u}$ km et le trajet $${d} \\times ${u} = ${d * u}$ km.`),
    ]];
  }),
  exo(4, "Comparer des proportions", () => {
    const [T, U] = choix([[20, 25], [25, 50], [10, 25], [20, 50]]); let a, b; do { a = entier(Math.ceil(T / 4), T - 2); b = entier(Math.ceil(U / 4), U - 2); } while (a * U === b * T);
    const p = (100 * a) / T, r = (100 * b) / U;
    return [`Dans le club A, $${a}$ membres sur $${T}$ sont des filles. Dans le club B, $${b}$ membres sur $${U}$ sont des filles.`, [
      q("Quel est le pourcentage de filles dans le club A ?", valeur(p), "pourcentage", `$${F(a, T)} = ${F(p, 100)}$, soit $${p}\\,\\%$.`),
      q("Quel est le pourcentage de filles dans le club B ?", valeur(r), "pourcentage", `$${F(b, U)} = ${F(r, 100)}$, soit $${r}\\,\\%$.`),
      q("Dans quel club la proportion de filles est-elle la plus grande ?", qcm(["club A", "club B"], p > r ? 0 : 1), "comparer", `$${Math.max(p, r)} > ${Math.min(p, r)}$.`),
    ]];
  }),
  exo(5, "Le sac de billes", () => {
    const k = choix([3, 4, 5]), u = entier(2, 6), reste = (k - 1) * u, av = k * u;
    return [`Léo prend la moitié des billes d'un sac. Zoé prend ensuite $${F(1, k)}$ de ce qui reste. Il reste alors $${reste}$ billes.`, [
      q("Quelle fraction de ce qu'elle a trouvé Zoé a-t-elle laissée ?", fraction(k - 1, k), "ajouter", `$1 - ${F(1, k)} = ${F(k - 1, k)}$.`),
      q("Combien de billes y avait-il avant que Zoé se serve ?", valeur(av), "prendre", `$${F(k - 1, k)}$ correspondent à $${reste}$ billes, donc $${F(1, k)}$ à $${u}$ billes : $${k} \\times ${u} = ${av}$.`),
      q("Combien de billes y avait-il au départ ?", valeur(2 * av), "prendre", `Le double : $${2 * av}$.`),
      q("Quelle fraction du sac de départ Zoé a-t-elle prise ?", fraction(1, 2 * k), "prendre", `$${F(u, 2 * av)} = ${F(1, 2 * k)}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
