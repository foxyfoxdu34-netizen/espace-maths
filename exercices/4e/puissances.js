// Banque d'exercices interactifs : Quatrième, Puissances (exposants entiers naturels).
import { entier, choix, nb, par, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo } from "../college-maths.js";

const competences = {
  definition: comp("Puissance d'un nombre", "1. Puissance d'un nombre"),
  signes: fiche("Calculer une puissance, signe compris", "Calculer une puissance"),
  dix: comp("Puissances de 10", "3. Puissances de 10"),
  multiplier: fiche("Multiplier des puissances", "Multiplier des puissances"),
  expression: fiche("Calculer une expression avec des puissances", "Calculer une expression avec des puissances"),
  probleme: fiche("Multiplications répétées", "Résoudre un problème avec des multiplications répétées"),
};
const PETITES = [[2, 3], [2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [4, 3], [5, 3], [10, 3], [6, 2], [7, 2], [8, 2], [9, 2], [11, 2], [12, 2]];
const grand = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\\,");

const automatismes = [
  () => { const [a, n] = choix(PETITES); return q(`Calculer $${a}^${n}$.`, valeur(a ** n, grand(a ** n)), "definition", `$${Array(n).fill(a).join(" \\times ")} = ${grand(a ** n)}$.`); },
  () => {
    const a = entier(2, 9), n = entier(4, 9);
    return q(`On écrit $${Array(n).fill(a).join(" \\times ")}$ sous la forme $${a}^n$. Que vaut $n$ ?`, valeur(n), "definition", `Il y a $${n}$ facteurs égaux à $${a}$ : $${a}^${n}$.`);
  },
  () => {
    const [a, n] = choix([[2, 2], [2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [5, 2], [5, 3], [10, 2], [10, 3], [1, 8], [1, 13]]), r = (-a) ** n;
    return q(`Calculer $(-${a})^{${n}}$.`, valeur(r, grand(r)), "signes", `$${n}$ facteurs négatifs, nombre ${n % 2 ? "impair : le résultat est négatif" : "pair : le résultat est positif"}. On trouve $${grand(r)}$.`);
  },
  () => { const a = entier(2, 11); return q(`Calculer $-${a}^2$.`, valeur(-a * a), "signes", `Sans parenthèses, le carré ne porte que sur $${a}$ : $-(${a} \\times ${a}) = ${-a * a}$.`); },
  () => { const n = entier(2, 9); return q(`Compléter : $${grand(10 ** n)} = 10^{\\dots}$. Quel est l'exposant ?`, valeur(n), "dix", `Il y a $${n}$ zéros : $10^${n}$.`); },
  () => {
    const n = entier(2, 5), a = entier(11, 99) / 10, r = Math.round(a * 10 ** n);
    return q(`Calculer $${nb(a)} \\times 10^${n}$.`, valeur(r, grand(r)), "dix", `$10^${n} = ${grand(10 ** n)}$, donc on trouve $${grand(r)}$.`);
  },
  () => {
    const n = entier(2, 6), a = entier(11, 99) / 10, r = Math.round(a * 10 ** n);
    return q(`Compléter : $${grand(r)} = ${nb(a)} \\times 10^{\\dots}$. Quel est l'exposant ?`, valeur(n), "dix", `Pour passer de $${nb(a)}$ à $${grand(r)}$, on multiplie par $${grand(10 ** n)} = 10^${n}$.`);
  },
  () => {
    const a = choix([2, 3, 5, 7, 10, -2, -3]), m = entier(2, 8), n = entier(1, 7);
    return q(`$${par(a)}^{${m}} \\times ${n === 1 ? par(a) : `${par(a)}^{${n}}`}$ s'écrit sous la forme $${par(a)}^n$. Que vaut $n$ ?`, valeur(m + n), "multiplier", `On additionne les exposants${n === 1 ? ` (le second est $1$)` : ""} : $${m} + ${n} = ${m + n}$.`);
  },
  () => {
    const n = entier(3, 9), [a, b] = choix([[2, 3], [2, 5], [4, 5], [3, 5], [2, 7], [3, 4]]);
    return q(`$${a}^${n} \\times ${b}^${n}$ s'écrit sous la forme $a^${n}$. Que vaut $a$ ?`, valeur(a * b), "multiplier", `Même exposant : on multiplie les nombres, $(${a} \\times ${b})^${n} = ${a * b}^${n}$.`);
  },
  () => { const n = entier(2, 5); return q(`Calculer astucieusement $2^${n} \\times 5^${n}$.`, valeur(10 ** n, grand(10 ** n)), "multiplier", `$(2 \\times 5)^${n} = 10^${n} = ${grand(10 ** n)}$.`); },
  () => {
    const a = entier(2, 9), b = entier(2, 5), c = entier(2, 6), s = choix([1, -1]);
    return q(`Calculer $${a} ${s > 0 ? "+" : "-"} ${b} \\times ${c}^2$.`, valeur(a + s * b * c * c), "expression", `$${c}^2 = ${c * c}$, puis $${b} \\times ${c * c} = ${b * c * c}$, puis $${a} ${s > 0 ? "+" : "-"} ${b * c * c} = ${a + s * b * c * c}$.`);
  },
  () => { const a = entier(2, 5), b = entier(2, 4); return q(`Calculer $(${a} \\times ${b})^2$.`, valeur((a * b) ** 2), "expression", `La parenthèse d'abord : $${a * b}^2 = ${(a * b) ** 2}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["$2^3 = 6$.", false, "$2^3 = 2 \\times 2 \\times 2 = 8$.", "definition"],
      ["$3^2 \\times 3^4 = 3^8$.", false, "On additionne les exposants : $3^6$.", "multiplier"],
      ["$2^5 + 2^5 = 2^6$.", true, "$2 \\times 2^5 = 2^6$.", "multiplier"],
      ["$(-4)^2 = -4^2$.", false, "$(-4)^2 = 16$ et $-4^2 = -16$.", "signes"],
      ["$7^0 = 1$.", true, "C'est une convention pour tout nombre non nul.", "definition"],
      ["Un milliard est égal à $10^9$.", true, "$1$ suivi de $9$ zéros.", "dix"],
      ["$(3x)^2 = 3x^2$ pour tout nombre $x$.", false, "$(3x)^2 = 3^2 \\times x^2 = 9x^2$.", "multiplier"],
      ["$5^2 + 5^3 = 5^5$.", false, "$25 + 125 = 150$. La règle ne concerne que les produits.", "multiplier"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Calculer des puissances", () => {
    const [a, n] = choix(PETITES), b = entier(2, 9), k = entier(5, 20);
    return ["Calculer.", [
      q(`$${a}^${n}$`, valeur(a ** n, grand(a ** n)), "definition", `$${Array(n).fill(a).join(" \\times ")} = ${grand(a ** n)}$.`),
      q(`$(-${b})^2$`, valeur(b * b), "signes", `$(-${b}) \\times (-${b}) = ${b * b}$.`),
      q(`$-${b}^2$`, valeur(-b * b), "signes", `$-(${b} \\times ${b}) = ${-b * b}$.`),
      q(`$(-1)^{${k}}$`, valeur(k % 2 ? -1 : 1), "signes", `L'exposant $${k}$ est ${k % 2 ? "impair" : "pair"}.`),
    ]];
  }),
  exo(1, "Le bon exposant", () => {
    const a = entier(2, 9), m = entier(2, 6), n = entier(2, 6), p = entier(2, 5);
    return ["Donner l'exposant manquant.", [
      q(`$${a}^${m} \\times ${a}^${n} = ${a}^{\\dots}$`, valeur(m + n), "multiplier", `$${m} + ${n} = ${m + n}$.`),
      q(`$${a}^${m} \\times ${a}^{\\dots} = ${a}^{${m + p}}$`, valeur(p), "multiplier", `$${m + p} - ${m} = ${p}$.`),
      q(`$${a} \\times ${a}^${n} \\times ${a}^${p} = ${a}^{\\dots}$`, valeur(1 + n + p), "multiplier", `$1 + ${n} + ${p} = ${1 + n + p}$.`),
    ]];
  }),
  exo(2, "Priorités et puissances", () => {
    const a = entier(2, 5), b = entier(2, 5), c = entier(5, 15), d = entier(2, 4);
    return ["Calculer.", [
      q(`$${a} \\times ${b}^2$`, valeur(a * b * b), "expression", `$${a} \\times ${b * b} = ${a * b * b}$.`),
      q(`$(${a} \\times ${b})^2$`, valeur((a * b) ** 2), "expression", `$${a * b}^2 = ${(a * b) ** 2}$.`),
      q(`$${c} - ${b}^2 + ${d}^3$`, valeur(c - b * b + d ** 3), "expression", `$${c} - ${b * b} + ${d ** 3} = ${c - b * b + d ** 3}$.`),
      q(`$2 \\times (${d} - ${d + b})^2$`, valeur(2 * b * b), "expression", `La parenthèse vaut $-${b}$ et $(-${b})^2 = ${b * b}$ : on trouve $${2 * b * b}$.`),
    ]];
  }),
  exo(2, "Des bactéries qui se multiplient", () => {
    const N = choix([10, 50, 100, 200]), k = choix([2, 3]), n = entier(3, 4), m = entier(5, 9);
    return [`Une population de $${N}$ bactéries est multipliée par $${k}$ chaque heure.`, [
      q("Combien y en a-t-il après une heure ?", valeur(N * k), "probleme", `$${N} \\times ${k} = ${N * k}$.`),
      q(`Combien y en a-t-il après $${n}$ heures ?`, valeur(N * k ** n, grand(N * k ** n)), "probleme", `$${N} \\times ${k}^${n} = ${N} \\times ${k ** n} = ${grand(N * k ** n)}$.`),
      q(`Quelle expression donne leur nombre après $${m}$ heures ?`, qcmMelange(`$${N} \\times ${k}^${m}$`, `$${N} \\times ${k} \\times ${m}$`, `$(${N} \\times ${k})^${m}$`), "probleme", `On multiplie $${m}$ fois de suite par $${k}$.`),
    ]];
  }),
  exo(3, "Calculer astucieusement", () => {
    const n = entier(3, 5), k = entier(1, 3), m = entier(2, 3);
    return ["Regrouper les facteurs pour faire apparaître une puissance de $10$ ou de $100$.", [
      q(`$2^${n} \\times 5^${n}$`, valeur(10 ** n, grand(10 ** n)), "multiplier", `$10^${n} = ${grand(10 ** n)}$.`),
      q(`$2^${n + k} \\times 5^${n}$`, valeur(2 ** k * 10 ** n, grand(2 ** k * 10 ** n)), "multiplier", `$${k === 1 ? "2" : `2^${k}`} \\times 2^${n} \\times 5^${n} = ${2 ** k} \\times 10^${n} = ${grand(2 ** k * 10 ** n)}$.`),
      q(`$25^${m} \\times 4^${m}$`, valeur(100 ** m, grand(100 ** m)), "multiplier", `$(25 \\times 4)^${m} = 100^${m} = ${grand(100 ** m)}$.`),
    ]];
  }),
  exo(3, "La chaîne de messages", () => {
    const k = choix([3, 4, 5]), n = 3;
    return [`Une élève envoie un message à $${k}$ amis le premier jour. Le lendemain, chacun de ces amis l'envoie à $${k}$ nouvelles personnes, et ainsi de suite.`, [
      q("Combien de nouvelles personnes reçoivent le message le deuxième jour ?", valeur(k * k), "probleme", `$${k} \\times ${k} = ${k * k}$.`),
      q("Le nombre de nouvelles personnes le cinquième jour est :", qcmMelange(`$${k}^5$`, `$${k} \\times 5$`, `$5^${k}$`), "definition", `On multiplie $5$ facteurs égaux à $${k}$.`),
      q(`Combien de personnes en tout ont reçu le message au bout de $${n}$ jours ?`, valeur(k + k * k + k ** 3), "probleme", `$${k} + ${k * k} + ${k ** 3} = ${k + k * k + k ** 3}$.`),
    ]];
  }),
  exo(4, "Agrandir un cube", () => {
    const k = choix([2, 3, 4, 5, 10]), a = entier(2, 5);
    return [`Un cube a une arête de $${a}$ cm. On multiplie son arête par $${k}$.`, [
      q("Volume du cube de départ, en cm³ :", valeur(a ** 3), "definition", `$${a}^3 = ${a ** 3}$ cm³.`),
      q("Par combien l'aire d'une face est-elle multipliée ?", valeur(k * k), "multiplier", `$(${k}a)^2 = ${k}^2 \\times a^2$ : par $${k * k}$.`),
      q("Par combien le volume est-il multiplié ?", valeur(k ** 3), "multiplier", `$(${k}a)^3 = ${k}^3 \\times a^3$ : par $${k ** 3}$.`),
      q("Volume du nouveau cube, en cm³ :", valeur((a * k) ** 3, grand((a * k) ** 3)), "expression", `$${a ** 3} \\times ${k ** 3} = ${grand((a * k) ** 3)}$ cm³.`),
    ]];
  }),
  exo(4, "Plier une feuille", () => {
    const e = choix([0.1, 0.2]), n = entier(3, 6);
    return [`Une feuille a une épaisseur de $${nb(e)}$ mm. À chaque pliage en deux, l'épaisseur double.`, [
      q(`Épaisseur après $${n}$ pliages, en mm :`, valeur(Math.round(e * 2 ** n * 10) / 10), "probleme", `$${nb(e)} \\times 2^${n} = ${nb(e)} \\times ${2 ** n} = ${nb(e * 2 ** n)}$ mm.`),
      q("$2^{10} = 1\\,024$. Épaisseur après $10$ pliages, en mm :", valeur(Math.round(e * 10240) / 10), "probleme", `$${nb(e)} \\times 1\\,024 = ${nb(e * 1024)}$ mm.`),
      q("$2^{20}$ est égal à :", qcmMelange("$2^{10} \\times 2^{10}$", "$2^{10} + 2^{10}$", "$2 \\times 2^{10}$"), "multiplier", "$10 + 10 = 20$ : on additionne les exposants d'un produit."),
      q("L'ordre de grandeur de $2^{20}$ est :", qcm(["mille", "un million", "un milliard"], 1), "dix", "$2^{10} \\approx 10^3$, donc $2^{20} \\approx 10^3 \\times 10^3 = 10^6$."),
    ]];
  }),
  exo(5, "Le dernier chiffre", () => {
    const a = choix([2, 3, 7]), k = entier(20, 200), r = entier(1, 3), n = 4 * k + r, u = (m) => Number(BigInt(a) ** BigInt(m) % 10n);
    return [`On s'intéresse au chiffre des unités de $${a}^n$.`, [
      q(`Calculer $${a}^4$.`, valeur(a ** 4, grand(a ** 4)), "definition", `$${a}^2 = ${a * a}$ et $${a}^4 = ${a * a} \\times ${a * a} = ${grand(a ** 4)}$.`),
      q(`Quel est le chiffre des unités de $${a}^5$ ?`, valeur(a), "multiplier", `$${a}^5 = ${a} \\times ${grand(a ** 4)} = ${grand(a ** 5)}$.`),
      q("Au bout de combien d'exposants les chiffres des unités se répètent-ils ?", valeur(4), "expression", `Les chiffres des unités sont $${u(1)}$, $${u(2)}$, $${u(3)}$, $${u(4)}$, puis de nouveau $${u(5)}$, $${u(6)}$…`),
      q(`Quel est le chiffre des unités de $${a}^{${n}}$ ?`, valeur(u(n)), "multiplier", `$${n} = 4 \\times ${k} + ${r}$ : c'est le même que celui de $${a}${r > 1 ? `^${r}` : ""}$, c'est-à-dire $${u(r)}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
