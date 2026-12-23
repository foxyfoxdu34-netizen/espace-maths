// Banque d'exercices interactifs : Troisième, Puissances.
import { entier, choix, nb, valeur, fraction, texFrac, qcmMelange, qcm, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo } from "../college-maths.js";

const competences = {
  positif: comp("Puissances d'exposant positif", "1. Puissances d'exposant positif"),
  negatif: comp("Puissances d'exposant négatif", "2. Puissances d'exposant négatif"),
  regles: fiche("Multiplier et diviser des puissances", "Calculer avec les règles sur les puissances"),
  dix: comp("Puissances de 10 et préfixes", "4. Puissances de 10 et préfixes"),
  scientifique: fiche("Écrire un nombre en notation scientifique", "Écrire un nombre en notation scientifique"),
  calculSci: fiche("Calculer en notation scientifique", "Calculer un produit ou un quotient en notation scientifique"),
  ordre: fiche("Trouver un ordre de grandeur", "Trouver un ordre de grandeur"),
};

const exposant = (n) => (n < 0 ? `(${n})` : n);
// Écriture décimale exacte de m × 10^e (m a au plus 3 décimales), avec espaces tous les trois chiffres
function decimal(m, e) {
  let chiffres = String(Math.round(m * 1000)), k = e - 3;
  while (k < 0 && chiffres.endsWith("0")) { chiffres = chiffres.slice(0, -1); k++; }
  if (k >= 0) return (chiffres + "0".repeat(k)).replace(/\B(?=(\d{3})+$)/g, "\\,");
  chiffres = chiffres.padStart(1 - k, "0");
  const ent = chiffres.slice(0, k), dec = chiffres.slice(k);
  return `${ent.replace(/\B(?=(\d{3})+$)/g, "\\,")}{,}${dec.replace(/(\d{3})(?=\d)/g, "$1\\,")}`;
}
const mantisse = () => choix([entier(2, 9), entier(11, 99) / 10, entier(101, 999) / 100].filter((x) => x < 10 && x > 1));

const automatismes = [
  () => {
    const [a, n] = choix([[2, 3], [2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [5, 3], [10, 4], [-2, 3], [-2, 4], [-3, 2], [-1, 7], [-1, 10]]), A = a < 0 ? `(${a})` : a;
    return q(`Calculer $${A}^${n < 10 ? n : `{${n}}`}$.`, valeur(a ** n), "positif", `C'est le produit de $${n}$ facteurs égaux à $${a}$ : $${a ** n}$.`);
  },
  () => {
    const a = entier(2, 7), n = entier(3, 7);
    return q(`$${Array(n).fill(a).join(" \\times ")} = ${a}^n$. Que vaut $n$ ?`, valeur(n), "positif", `Il y a $${n}$ facteurs égaux à $${a}$.`);
  },
  () => {
    const [a, n] = choix([[2, 2], [2, 3], [2, 4], [3, 2], [5, 2], [4, 2], [7, 1], [3, 3], [10, 2], [6, 2], [9, 1]]);
    return q(`$${a}^{-${n}} = \\dfrac{1}{\\dots}$. Écrire le dénominateur sans puissance.`, valeur(a ** n), "negatif", `$${a}^{-${n}} = \\dfrac{1}{${a}^${n}} = \\dfrac{1}{${a ** n}}$.`);
  },
  () => {
    const [a, b, n] = choix([[2, 3, 2], [3, 4, 2], [1, 2, 3], [2, 5, 2], [3, 5, 1], [1, 4, 2], [3, 2, 3], [1, 10, 2]]);
    return q(`Écrire $\\left(\\dfrac{${a}}{${b}}\\right)^{-${n}}$ sous la forme d'une fraction ou d'un entier.`, fraction(b ** n, a ** n), "negatif", `Une puissance d'exposant négatif est l'inverse : $\\left(\\dfrac{${b}}{${a}}\\right)^${n} = ${texFrac(b ** n, a ** n)}$.`);
  },
  () => {
    const a = choix([2, 3, 5, 7, 10]), m = entier(-6, 8), n = entier(-6, 8);
    return q(`$${a}^{${m}} \\times ${a}^{${n}} = ${a}^k$. Que vaut $k$ ?`, valeur(m + n), "regles", `On ajoute les exposants : $${m} + ${exposant(n)} = ${m + n}$.`);
  },
  () => {
    const a = choix([2, 3, 5, 7, 10]), m = entier(-6, 8), n = entier(-6, 8);
    return q(`$\\dfrac{${a}^{${m}}}{${a}^{${n}}} = ${a}^k$. Que vaut $k$ ?`, valeur(m - n), "regles", `On soustrait les exposants : $${m} - ${exposant(n)} = ${m - n}$.`);
  },
  () => {
    const [a, b] = choix([[2, 5], [2, 3], [4, 5], [3, 5], [2, 7], [4, 25]]), n = entier(3, 9);
    return q(`$${a}^${n} \\times ${b}^${n} = c^${n}$ avec $c$ positif. Que vaut $c$ ?`, valeur(a * b), "regles", `Même exposant : on multiplie les nombres, $c = ${a} \\times ${b} = ${a * b}$.`);
  },
  () => {
    const n = entier(1, 6);
    return q(`Écrire $10^{-${n}}$ sous forme décimale.`, valeur(10 ** -n, decimal(1, -n)), "dix", `$10^{-${n}} = ${decimal(1, -n)}$ ($${n}$ zéro${n > 1 ? "s" : ""} en comptant celui avant la virgule).`);
  },
  () => {
    const [p, s, e] = choix([["kilo", "k", 3], ["méga", "M", 6], ["giga", "G", 9], ["milli", "m", -3], ["micro", "µ", -6], ["nano", "n", -9]]);
    return q(`Le préfixe « ${p} » correspond à $10^k$. Que vaut $k$ ?`, valeur(e), "dix", `${p} (symbole ${s}) signifie $\\times 10^{${e}}$.`);
  },
  () => {
    const m = mantisse(), e = choix([-6, -5, -4, -3, -2, 3, 4, 5, 6, 7]);
    return q(`La notation scientifique de $${decimal(m, e)}$ est $a \\times 10^n$. Que vaut $n$ ?`, valeur(e), "scientifique", `$${decimal(m, e)} = ${nb(m)} \\times 10^{${e}}$.`);
  },
  () => {
    const m = mantisse(), e = entier(-4, 5), d = choix([-2, -1, 1, 2]), m2 = Math.round(m * 10 ** d * 1e6) / 1e6;
    return q(`La notation scientifique de $${nb(m2)} \\times 10^{${e}}$ est $a \\times 10^n$. Que vaut $n$ ?`, valeur(e + d), "scientifique", `$${nb(m2)} = ${nb(m)} \\times 10^{${d}}$, donc le nombre vaut $${nb(m)} \\times 10^{${e + d}}$.`);
  },
  () => {
    const m = mantisse(), e = entier(2, 7) * choix([1, -1]), M = nb(m), t = ` \\times 10^{`;
    return q("Lequel de ces nombres est écrit en notation scientifique ?", qcmMelange(`$${M}${t}${e}}$`, `$${nb(Math.round(m * 1e4) / 1e3)}${t}${e - 1}}$`, `$${nb(Math.round(m * 1e4) / 1e5)}${t}${e + 1}}$`, `$${M} \\times ${e < 0 ? `(${e})` : e}^{10}$`), "scientifique", `Il faut un nombre dont la partie entière a un seul chiffre, non nul, multiplié par une puissance de $10$ : $${M}${t}${e}}$.`);
  },
  () => {
    const m = choix([entier(11, 48) / 10, entier(52, 98) / 10]), e = entier(3, 9), r = m < 5 ? e : e + 1;
    return q(`L'ordre de grandeur de $${nb(m)} \\times 10^{${e}}$ est la puissance de $10$ la plus proche, $10^k$. Que vaut $k$ ?`, valeur(r), "ordre", m < 5 ? `$${nb(m)} < 5$ : l'ordre de grandeur est $10^{${e}}$.` : `$${nb(m)} > 5$ : l'ordre de grandeur est $10 \\times 10^{${e}} = 10^{${e + 1}}$.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["$2^{-3}$ est un nombre négatif.", false, "$2^{-3} = \\dfrac{1}{8}$ est positif.", "negatif"],
      ["$5^0 = 1$.", true, "Tout nombre non nul à la puissance $0$ vaut $1$.", "positif"],
      ["$-3^2 = 9$.", false, "La puissance est prioritaire sur le signe : $-3^2 = -9$, alors que $(-3)^2 = 9$.", "positif"],
      ["$2^3 + 2^4 = 2^7$.", false, "$8 + 16 = 24$ alors que $2^7 = 128$ : il n'y a pas de règle pour une somme.", "regles"],
      ["$(2^3)^2 = 2^6$.", true, "$2^3 \\times 2^3 = 2^6$.", "regles"],
      ["$10^{-2} = 0{,}01$.", true, "$\\dfrac{1}{10^2} = \\dfrac{1}{100}$.", "dix"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Règles de calcul", () => {
    const a = choix([2, 3, 5, 7]), m = entier(2, 6), n = entier(-5, -1), p = entier(2, 5);
    return [`Écrire chaque nombre sous la forme $${a}^k$ et donner l'exposant $k$.`, [
      q(`$${a}^{${m}} \\times ${a}^{${n}}$`, valeur(m + n), "regles", `$${m} + (${n}) = ${m + n}$.`),
      q(`$\\dfrac{${a}^{${m}}}{${a}^{${n}}}$`, valeur(m - n), "regles", `$${m} - (${n}) = ${m - n}$.`),
      q(`$(${a}^{${n}})^{${p}}$`, valeur(n * p), "regles", `On multiplie $${p}$ fois $${a}^{${n}}$ : l'exposant est $${p} \\times (${n}) = ${n * p}$.`),
      q(`$${a} \\times ${a}^{${m}}$`, valeur(m + 1), "regles", `$${a} = ${a}^1$, donc $1 + ${m} = ${m + 1}$.`),
    ]];
  }),
  exo(1, "Nombres très grands, très petits", () => {
    const m = mantisse(), e = entier(4, 8), m2 = mantisse(), e2 = -entier(3, 7);
    return [`On écrit $A = ${decimal(m, e)}$ et $B = ${decimal(m2, e2)}$ en notation scientifique, sous la forme $a \\times 10^n$.`, [
      q("Pour $A$, que vaut $a$ ?", valeur(m), "scientifique", `$A = ${nb(m)} \\times 10^{${e}}$.`),
      q("Pour $A$, que vaut $n$ ?", valeur(e), "scientifique", `La virgule se déplace de $${e}$ rangs : $n = ${e}$.`),
      q("Pour $B$, que vaut $a$ ?", valeur(m2), "scientifique", `$B = ${nb(m2)} \\times 10^{${e2}}$.`),
      q("Pour $B$, que vaut $n$ ?", valeur(e2), "scientifique", `$B$ est plus petit que $1$ : l'exposant est négatif, $n = ${e2}$.`),
    ]];
  }),
  exo(2, "Produit en notation scientifique", () => {
    const [a, b] = choix([[2, 3], [4, 2], [1.5, 4], [2.5, 3], [3, 3], [1.2, 6]]), m = entier(3, 9), n = -entier(2, 7);
    return [`On calcule $A = (${nb(a)} \\times 10^{${m}}) \\times (${nb(b)} \\times 10^{${n}})$.`, [
      q(`Calculer $${nb(a)} \\times ${nb(b)}$.`, valeur(a * b), "calculSci", `$${nb(a * b)}$.`),
      q(`$10^{${m}} \\times 10^{${n}} = 10^k$. Que vaut $k$ ?`, valeur(m + n), "calculSci", `$${m} + (${n}) = ${m + n}$.`),
      q("Écrire $A$ en notation scientifique.", valeur(a * b * 10 ** (m + n), `${nb(a * b)} \\times 10^{${m + n}}`), "calculSci", `$A = ${nb(a * b)} \\times 10^{${m + n}}$.`),
    ]];
  }),
  exo(2, "Doublement de bactéries", () => {
    const N = choix([1, 5, 10]), n = entier(4, 7);
    return [`Une population de $${N === 1 ? "1" : N}$ ${N > 1 ? "bactéries" : "bactérie"} double toutes les heures.`, [
      q(`Par combien la population est-elle multipliée en $${n}$ heures ?`, valeur(2 ** n), "positif", `$2^${n} = ${2 ** n}$.`),
      q(`Combien y a-t-il de bactéries au bout de $${n}$ heures ?`, valeur(N * 2 ** n), "positif", `$${N} \\times 2^${n} = ${N * 2 ** n}$.`),
      q("Au bout de combien d'heures la population a-t-elle été multipliée par $1\\,024$ ?", valeur(10), "positif", "$2^{10} = 1\\,024$."),
    ]];
  }),
  exo(3, "Temps de parcours de la lumière", () => {
    const [nom, a, m] = choix([["du Soleil à la Terre", 1.5, 11], ["du Soleil à Jupiter", 7.8, 11], ["du Soleil à Saturne", 1.44, 12], ["du Soleil à Neptune", 4.5, 12]]);
    const t = (a * 10 ** m) / 3e8, e = Math.floor(Math.log10(t)), s = Math.round((t / 10 ** e) * 1000) / 1000;
    return [`La lumière parcourt $3 \\times 10^8$ mètres par seconde. La distance ${nom} est environ $${nb(a)} \\times 10^{${m}}$ m.`, [
      q("Quel calcul donne la durée du trajet de la lumière, en secondes ?", qcmMelange(`$\\dfrac{${nb(a)} \\times 10^{${m}}}{3 \\times 10^8}$`, `$${nb(a)} \\times 10^{${m}} \\times 3 \\times 10^8$`, `$\\dfrac{3 \\times 10^8}{${nb(a)} \\times 10^{${m}}}$`), "calculSci", "Durée = distance ÷ vitesse."),
      q("Calculer cette durée en secondes.", valeur(Math.round(t), `${nb(s)} \\times 10^{${e}}`), "calculSci", `$\\dfrac{${nb(a)}}{3} \\times 10^{${m} - 8} = ${nb(a / 3)} \\times 10^{${m - 8}} = ${nb(s)} \\times 10^{${e}}$ s.`),
      q("Dans la notation scientifique de cette durée, quel est l'exposant de $10$ ?", valeur(e), "scientifique", `$${nb(s)} \\times 10^{${e}}$ : l'exposant est $${e}$.`),
    ]];
  }),
  exo(3, "Stockage numérique", () => {
    const G = choix([32, 64, 128, 256]), M = choix([2, 4, 8]);
    return [`Une carte mémoire a une capacité de $${G}$ Go (gigaoctets). Une photo occupe $${M}$ Mo (mégaoctets).`, [
      q("$1$ Go $= 10^k$ octets. Que vaut $k$ ?", valeur(9), "dix", "Giga signifie $10^9$."),
      q("$1$ Go $= 10^k$ Mo. Que vaut $k$ ?", valeur(3), "regles", "$\\dfrac{10^9}{10^6} = 10^3$."),
      q("Combien de photos peut-on stocker sur la carte ?", valeur((G * 1000) / M), "calculSci", `$\\dfrac{${G} \\times 10^9}{${M} \\times 10^6} = ${G / M} \\times 10^3 = ${nb((G * 1000) / M)}$ photos.`),
      q("Écrire ce nombre en notation scientifique : quel est l'exposant de $10$ ?", valeur(Math.floor(Math.log10((G * 1000) / M))), "scientifique", `Le nombre $${(G * 1000) / M}$ a $${String((G * 1000) / M).length}$ chiffres : l'exposant est $${String((G * 1000) / M).length - 1}$.`),
    ]];
  }),
  exo(4, "Un quotient à simplifier", () => {
    const a = choix([6, 9, 8, 4.8, 7.2]), b = choix([2, 3, 1.5]), c = choix([4, 5]), m = entier(3, 6), n = -entier(3, 7), p = -entier(2, 4);
    const v = (a * c) / b, e0 = m + n - p, d = Math.floor(Math.log10(v)), s = Math.round((v / 10 ** d) * 1e6) / 1e6;
    return [`On donne $A = \\dfrac{${nb(a)} \\times 10^{${m}} \\times ${c} \\times 10^{${n}}}{${nb(b)} \\times 10^{${p}}}$.`, [
      q(`Calculer $\\dfrac{${nb(a)} \\times ${c}}{${nb(b)}}$.`, valeur(v), "calculSci", `$${nb(a * c)} \\div ${nb(b)} = ${nb(v)}$.`),
      q(`$\\dfrac{10^{${m}} \\times 10^{${n}}}{10^{${p}}} = 10^k$. Que vaut $k$ ?`, valeur(e0), "regles", `$${m} + (${n}) - (${p}) = ${e0}$.`),
      q("Dans la notation scientifique de $A$, quel nombre multiplie la puissance de $10$ ?", valeur(s), "scientifique", `$${nb(v)} = ${nb(s)} \\times 10^{${d}}$.`),
      q("Quel est alors l'exposant de $10$ ?", valeur(e0 + d), "scientifique", `$A = ${nb(s)} \\times 10^{${e0 + d}}$.`),
    ]];
  }),
  exo(4, "Le papier plié", () => {
    const n = entier(3, 5);
    return ["Une feuille de papier a une épaisseur de $0{,}1$ mm. À chaque pliage en deux, l'épaisseur double.", [
      q("$0{,}1$ mm $= 10^k$ m. Que vaut $k$ ?", valeur(-4), "dix", "$10^{-1}$ mm $= 10^{-1} \\times 10^{-3}$ m $= 10^{-4}$ m."),
      q(`Épaisseur après $${n}$ pliages, en mm :`, valeur(0.1 * 2 ** n), "positif", `$0{,}1 \\times 2^${n} = ${nb(0.1 * 2 ** n)}$ mm.`),
      q("Au bout de combien de pliages l'épaisseur dépasse-t-elle $1$ m pour la première fois ?", valeur(14), "positif", "Il faut $2^n > 10\\,000$ : $2^{13} = 8\\,192$ et $2^{14} = 16\\,384$, donc $n = 14$."),
      q("En prenant $2^{10} \\approx 10^3$, l'épaisseur après $30$ pliages a pour ordre de grandeur $10^k$ m. Que vaut $k$ ?", valeur(5), "ordre", "$2^{30} \\approx (10^3)^3 = 10^9$, et $10^9 \\times 10^{-4} = 10^5$ m, soit environ $100$ km !"),
    ]];
  }),
  exo(5, "L'échiquier de Sissa", () => {
    const c = entier(5, 9);
    return ["On pose $1$ grain de blé sur la première case d'un échiquier, $2$ sur la deuxième, $4$ sur la troisième, et ainsi de suite en doublant jusqu'à la $64$ᵉ case.", [
      q(`Combien de grains y a-t-il sur la case numéro $${c}$ ?`, valeur(2 ** (c - 1)), "positif", `On a doublé $${c - 1}$ fois : $2^{${c - 1}} = ${2 ** (c - 1)}$.`),
      q("Sur la $64$ᵉ case, il y a $2^k$ grains. Que vaut $k$ ?", valeur(63), "positif", "On a doublé $63$ fois."),
      q(`Combien de grains y a-t-il en tout sur les $${c}$ premières cases ?`, valeur(2 ** c - 1), "positif", `$1 + 2 + 4 + \\dots + 2^{${c - 1}} = 2^{${c}} - 1 = ${2 ** c - 1}$.`),
      q("Le total sur l'échiquier est environ $1{,}8 \\times 10^{19}$ grains. Un grain pèse $5 \\times 10^{-5}$ kg. La masse totale est $a \\times 10^{14}$ kg : que vaut $a$ ?", valeur(9), "calculSci", "$1{,}8 \\times 5 = 9$ et $10^{19} \\times 10^{-5} = 10^{14}$."),
    ]];
  }),
  exo(5, "Exposant inconnu", () => {
    const a = choix([2, 3, 5]), n = entier(3, 6), m = entier(2, 5);
    return ["Trouver l'entier relatif $n$ dans chaque cas.", [
      q(`$${a}^n \\times ${a}^{${m}} = ${a}^{${m - n}}$`, valeur(-n), "regles", `$n + ${m} = ${m - n}$, donc $n = ${-n}$.`),
      q(`$${a}^n = \\dfrac{1}{${a ** 3}}$`, valeur(-3), "negatif", `$${a ** 3} = ${a}^3$, donc $\\dfrac{1}{${a ** 3}} = ${a}^{-3}$.`),
      q(`$\\dfrac{${a}^{${m}}}{${a}^n} = ${a}^{${m + n}}$`, valeur(-n), "regles", `$${m} - n = ${m + n}$, donc $n = ${-n}$.`),
      q("$4^5 = 2^n$", valeur(10), "regles", "$4^5 = (2^2)^5 = 2^{10}$."),
    ]];
  }),
];

export default { competences, automatismes, exercices };
