// Banque d'exercices interactifs : Troisième, Nombres rationnels.
import { entier, choix, nb, pgcd, frac, texFrac, valeur, fraction, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon } from "../college-maths.js";

const competences = {
  egalite: comp("Reconnaître et compléter des fractions égales", "1. Nombres rationnels et égalité de fractions"),
  somme: fiche("Additionner ou soustraire deux fractions", "Additionner ou soustraire deux fractions"),
  produit: comp("Multiplier des fractions", "3. Multiplier et diviser"),
  division: fiche("Diviser par une fraction", "Diviser par une fraction"),
  irreductible: fiche("Rendre une fraction irréductible", "Rendre une fraction irréductible"),
  enchainer: comp("Enchaîner des calculs avec des fractions", "5. Enchaîner des calculs"),
  probleme: fiche("Résoudre un problème de fractions", "Résoudre un problème de fractions en plusieurs étapes"),
};

// Fraction écrite telle quelle (non simplifiée) et fraction irréductible non entière tirée au hasard
const F = (p, d) => `${p < 0 ? "-" : ""}\\dfrac{${Math.abs(p)}}{${d}}`;
const G = (p, d) => (p < 0 ? `\\left(${F(p, d)}\\right)` : F(p, d));
function tirer(max = 9, signe = false) {
  let p, d;
  do { p = entier(1, max); d = entier(2, max); } while (pgcd(p, d) > 1);
  return [signe ? p * choix([1, 1, -1]) : p, d];
}
// Étape « même dénominateur » de a/b ± c/d
function detailSomme(a, b, c, d, s) {
  const m = (b * d) / pgcd(b, d), u = (a * m) / b, v = (c * m) / d;
  return `${F(u, m)} ${s > 0 ? "+" : "-"} ${G(v, m)} = ${F(u + s * v, m)}${texFrac(u + s * v, m) === F(u + s * v, m) ? "" : ` = ${texFrac(u + s * v, m)}`}`;
}
function somme(signe) {
  const [a, b] = tirer(9, signe); let c, d;
  do [c, d] = tirer(9, signe); while (d === b);
  const s = choix([1, -1]), r = frac(a * d + s * b * c, b * d);
  return q(`Calculer $${F(a, b)} ${s > 0 ? "+" : "-"} ${G(c, d)}$.`, fraction(r.p, r.q), "somme", `On écrit les deux fractions avec le même dénominateur : $${detailSomme(a, b, c, d, s)}$.`);
}

const automatismes = [
  () => somme(false),
  () => somme(true),
  () => {
    const d = entier(3, 9), k = entier(2, 4); let a, c;
    do { a = entier(1, 8); c = entier(1, 12); } while (pgcd(a, d) > 1 || pgcd(c, d * k) > 1);
    return q(`Calculer $${F(a, d)} + ${F(c, d * k)}$.`, fraction(a * k + c, d * k), "somme", `$${d * k}$ est un multiple de $${d}$ : $${F(a * k, d * k)} + ${F(c, d * k)} = ${texFrac(a * k + c, d * k)}$.`);
  },
  () => {
    const n = entier(1, 5), [a, b] = tirer(9), s = choix([1, -1]);
    return q(`Calculer $${n} ${s > 0 ? "+" : "-"} ${F(a, b)}$.`, fraction(n * b + s * a, b), "somme", `$${n} = ${F(n * b, b)}$, donc le résultat est $${texFrac(n * b + s * a, b)}$.`);
  },
  () => {
    const [a, b] = tirer(9, true), [c, d] = tirer(9, true);
    return q(`Calculer $${F(a, b)} \\times ${G(c, d)}$.`, fraction(a * c, b * d), "produit", `On multiplie les numérateurs entre eux et les dénominateurs entre eux : $\\dfrac{${a < 0 ? `(${a})` : a} \\times ${c < 0 ? `(${c})` : c}}{${b} \\times ${d}} = ${texFrac(a * c, b * d)}$.`);
  },
  () => {
    const [a, b] = tirer(9), k = entier(2, 9);
    return q(`Calculer $${F(a, b)}$ de $${b * k}$.`, valeur(a * k), "produit", `$${F(a, b)} \\times ${b * k} = ${b * k} \\div ${b} \\times ${a} = ${a * k}$.`);
  },
  () => {
    const [a, b] = tirer(9), [c, d] = tirer(9);
    return q(`Calculer $${F(a, b)} \\div ${F(c, d)}$.`, fraction(a * d, b * c), "division", `Diviser par $${F(c, d)}$, c'est multiplier par son inverse $${F(d, c)}$ : $${F(a, b)} \\times ${F(d, c)} = ${texFrac(a * d, b * c)}$.`);
  },
  () => {
    const [a, b] = tirer(9), n = entier(2, 6), sens = choix([true, false]);
    return sens
      ? q(`Calculer $${F(a, b)} \\div ${n}$.`, fraction(a, b * n), "division", `$${F(a, b)} \\times \\dfrac{1}{${n}} = ${texFrac(a, b * n)}$.`)
      : q(`Calculer $${n} \\div ${F(a, b)}$.`, fraction(n * b, a), "division", `$${n} \\times ${F(b, a)} = ${texFrac(n * b, a)}$.`);
  },
  () => {
    const [a, b] = tirer(9, true);
    return q(`Quel est l'inverse de $${F(a, b)}$ ?`, fraction(b, a), "division", `$${G(a, b)} \\times ${a < 0 ? `\\left(${texFrac(b, a)}\\right)` : texFrac(b, a)} = 1$ : l'inverse est $${texFrac(b, a)}$ (même signe).`);
  },
  () => {
    const [a, b] = tirer(9), k = entier(2, 9), n = choix([true, false]);
    return n
      ? q(`Compléter : $${F(a, b)} = \\dfrac{\\dots}{${b * k}}$.`, valeur(a * k), "egalite", `$${b} \\times ${k} = ${b * k}$, donc le numérateur est $${a} \\times ${k} = ${a * k}$.`)
      : q(`Compléter : $${F(a, b)} = \\dfrac{${a * k}}{\\dots}$.`, valeur(b * k), "egalite", `$${a} \\times ${k} = ${a * k}$, donc le dénominateur est $${b} \\times ${k} = ${b * k}$.`);
  },
  () => {
    const [a, b] = tirer(12), k = choix([6, 8, 9, 10, 12, 14, 15]), n = choix([true, false]);
    return q(`On écrit $${F(a * k, b * k)}$ sous forme irréductible. Quel est son ${n ? "numérateur" : "dénominateur"} ?`, valeur(n ? a : b), "irreductible", `Le plus grand diviseur commun de $${a * k}$ et $${b * k}$ est $${k}$ : $${F(a * k, b * k)} = ${F(a, b)}$.`);
  },
  () => {
    let a, b;
    do { a = entier(6, 40); b = entier(6, 40); } while (a === b);
    const g = pgcd(a, b);
    return q(`La fraction $${F(a, b)}$ est-elle irréductible ?`, ouiNon(g === 1), "irreductible", g === 1 ? `$${a}$ et $${b}$ n'ont pas d'autre diviseur positif commun que $1$ : elle est irréductible.` : `$${a}$ et $${b}$ sont tous les deux divisibles par $${g}$ : $${F(a, b)} = ${texFrac(a, b)}$.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Tout nombre décimal est un nombre rationnel.", true, "Un nombre décimal s'écrit comme une fraction, par exemple $0{,}37 = \\dfrac{37}{100}$.", "egalite"],
      ["$\\dfrac{1}{3}$ est un nombre décimal.", false, "$1 \\div 3 = 0{,}333\\dots$ ne se termine jamais.", "egalite"],
      ["$\\dfrac{2}{3} + \\dfrac{1}{4} = \\dfrac{3}{7}$.", false, "On n'additionne pas les dénominateurs : $\\dfrac{8}{12} + \\dfrac{3}{12} = \\dfrac{11}{12}$.", "somme"],
      ["L'inverse de $5$ est $-5$.", false, "$-5$ est l'opposé de $5$ ; son inverse est $\\dfrac{1}{5}$.", "division"],
      ["Diviser par $\\dfrac{1}{2}$ revient à multiplier par $2$.", true, "$2$ est l'inverse de $\\dfrac{1}{2}$.", "division"],
      ["$-\\dfrac{3}{4}$ et $\\dfrac{3}{-4}$ sont égaux.", true, "Le quotient de deux nombres de signes contraires est négatif.", "egalite"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Priorités opératoires", () => {
    const [a, b] = tirer(6), [c, d] = tirer(6), [e, f] = tirer(6);
    const p = frac(c * e, d * f), r = frac(a * p.q + p.p * b, b * p.q);
    return [`On veut calculer $A = ${F(a, b)} + ${F(c, d)} \\times ${F(e, f)}$.`, [
      q("Quelle opération effectue-t-on en premier ?", qcmMelange("la multiplication", "l'addition"), "enchainer", "La multiplication est prioritaire sur l'addition."),
      q(`Calculer $${F(c, d)} \\times ${F(e, f)}$.`, fraction(p.p, p.q), "produit", `$\\dfrac{${c} \\times ${e}}{${d} \\times ${f}} = ${texFrac(p.p, p.q)}$.`),
      q("En déduire $A$.", fraction(r.p, r.q), "enchainer", `$A = ${F(a, b)} + ${texFrac(p.p, p.q)} = ${texFrac(r.p, r.q)}$.`),
    ]];
  }),
  exo(1, "Simplifier étape par étape", () => {
    const [a, b] = tirer(9), k = choix([12, 18, 20, 24, 30]);
    return [`On considère la fraction $${F(a * k, b * k)}$.`, [
      q("Quel est le plus grand diviseur commun de son numérateur et de son dénominateur ?", valeur(k), "irreductible", `$${a * k} = ${k} \\times ${a}$ et $${b * k} = ${k} \\times ${b}$, et $${a}$ et $${b}$ n'ont pas d'autre diviseur commun que $1$.`),
      q("Numérateur de la fraction irréductible :", valeur(a), "irreductible", `$${a * k} \\div ${k} = ${a}$.`),
      q("Dénominateur de la fraction irréductible :", valeur(b), "irreductible", `$${b * k} \\div ${k} = ${b}$. Donc $${F(a * k, b * k)} = ${F(a, b)}$.`),
    ]];
  }),
  exo(2, "Le trajet en trois étapes", () => {
    const [b, d] = choix([[3, 4], [4, 5], [5, 3], [2, 5], [6, 4], [3, 8]]), k = entier(2, 6), D = b * d * k;
    const r = frac(b * d - d - b, b * d);
    return [`Lina parcourt $${D}$ km. Elle fait $\\dfrac{1}{${b}}$ du trajet à vélo, $\\dfrac{1}{${d}}$ du trajet en bus et le reste en train.`, [
      q("Quelle fraction du trajet fait-elle à vélo et en bus ?", fraction(b + d, b * d), "somme", `$\\dfrac{1}{${b}} + \\dfrac{1}{${d}} = ${texFrac(b + d, b * d)}$.`),
      q("Quelle fraction du trajet fait-elle en train ?", fraction(r.p, r.q), "probleme", `$1 - ${texFrac(b + d, b * d)} = ${texFrac(r.p, r.q)}$.`),
      q("Combien de kilomètres fait-elle en train ?", valeur((D * r.p) / r.q), "probleme", `$${texFrac(r.p, r.q)} \\times ${D} = ${(D * r.p) / r.q}$ km.`),
    ]];
  }),
  exo(2, "Remplir des bouteilles", () => {
    const [a, b, nom] = choix([[3, 4, "trois quarts de litre"], [2, 3, "deux tiers de litre"], [3, 5, "trois cinquièmes de litre"], [1, 3, "un tiers de litre"]]), k = entier(4, 12), V = a * k;
    return [`On verse $${V}$ L de jus dans des bouteilles de $${F(a, b)}$ L (${nom}).`, [
      q("Quelle opération donne le nombre de bouteilles ?", qcmMelange(`$${V} \\div ${F(a, b)}$`, `$${V} \\times ${F(a, b)}$`, `$${F(a, b)} \\div ${V}$`), "probleme", `On cherche combien de fois $${F(a, b)}$ est contenu dans $${V}$ : c'est une division.`),
      q("Combien de bouteilles remplit-on ?", valeur(k * b), "division", `$${V} \\div ${F(a, b)} = ${V} \\times ${F(b, a)} = ${k * b}$.`),
      q(`Une bouteille est vendue $${b}$ €. Quel est le prix d'un litre de ce jus, en euros ?`, fraction(b * b, a), "division", `$${b} \\div ${F(a, b)} = ${b} \\times ${F(b, a)} = ${texFrac(b * b, a)}$.`),
    ]];
  }),
  exo(3, "Une fraction du reste", () => {
    const [a, b] = choix([[1, 3], [2, 5], [1, 4], [3, 7], [2, 7]]), [c, d] = choix([[1, 2], [3, 4], [2, 3], [1, 5]]), k = entier(2, 8), S = b * d * k * 2;
    const reste = [b - a, b], dep = frac((b - a) * c, b * d), fin = frac((b - a) * (d - c), b * d);
    return [`Noé dépense $${F(a, b)}$ de ses $${S}$ € d'économies pour un jeu, puis $${F(c, d)}$ de ce qui reste pour un livre.`, [
      q("Après l'achat du jeu, quelle fraction de ses économies reste-t-il ?", fraction(...reste), "probleme", `$1 - ${F(a, b)} = ${F(...reste)}$.`),
      q("Quelle fraction de ses économies le livre représente-t-il ?", fraction(dep.p, dep.q), "produit", `$${F(c, d)}$ de $${F(...reste)}$ : $${F(c, d)} \\times ${F(...reste)} = ${texFrac(dep.p, dep.q)}$.`),
      q("Quelle fraction de ses économies reste-t-il à la fin ?", fraction(fin.p, fin.q), "probleme", `$${F(...reste)} - ${texFrac(dep.p, dep.q)} = ${texFrac(fin.p, fin.q)}$.`),
      q("Quelle somme lui reste-t-il, en euros ?", valeur((S * fin.p) / fin.q), "probleme", `$${texFrac(fin.p, fin.q)} \\times ${S} = ${nb((S * fin.p) / fin.q)}$ €.`),
    ]];
  }),
  exo(3, "Quotient de deux sommes", () => {
    const [a, b] = tirer(5), [c, d] = tirer(5), [e, f] = tirer(5), n = Math.floor(e / f) + entier(1, 2);
    const u = frac(a * d + b * c, b * d), v = frac(n * f - e, f);
    return [`On donne $B = \\left(${F(a, b)} + ${F(c, d)}\\right) \\div \\left(${n} - ${F(e, f)}\\right)$.`, [
      q("Calculer la première parenthèse.", fraction(u.p, u.q), "somme", `$${F(a, b)} + ${F(c, d)} = ${texFrac(u.p, u.q)}$.`),
      q("Calculer la seconde parenthèse.", fraction(v.p, v.q), "somme", `$${F(n * f, f)} - ${F(e, f)} = ${texFrac(v.p, v.q)}$.`),
      q("En déduire $B$.", fraction(u.p * v.q, u.q * v.p), "enchainer", `$${texFrac(u.p, u.q)} \\times ${texFrac(v.q, v.p)} = ${texFrac(u.p * v.q, u.q * v.p)}$.`),
    ]];
  }),
  exo(4, "Retrouver le tout", () => {
    const [a, b] = choix([[2, 5], [3, 8], [1, 6], [3, 10], [2, 9]]), [c, d] = choix([[1, 2], [1, 4], [1, 3]]);
    const r = frac(b * d - a * d - b * c, b * d), T = b * d * entier(8, 20), R = (T * r.p) / r.q;
    return [`Dans un collège, $${F(a, b)}$ des élèves viennent à pied, $${F(c, d)}$ viennent en bus et les $${R}$ autres viennent à vélo.`, [
      q("Quelle fraction des élèves vient à vélo ?", fraction(r.p, r.q), "somme", `$1 - ${F(a, b)} - ${F(c, d)} = ${texFrac(r.p, r.q)}$.`),
      q("Combien y a-t-il d'élèves en tout ?", valeur(T), "probleme", `$${texFrac(r.p, r.q)}$ du total vaut $${R}$, donc le total est $${R} \\div ${texFrac(r.p, r.q)} = ${T}$.`),
      q("Le nombre d'élèves qui viennent à pied représente quelle fraction du nombre d'élèves qui viennent en bus ?", fraction(a * d, b * c), "division", `$${F(a, b)} \\div ${F(c, d)} = ${texFrac(a * d, b * c)}$.`),
    ]];
  }),
  exo(4, "Deux robinets", () => {
    const [a, b] = choix([[2, 3], [3, 6], [4, 12], [2, 6], [3, 4], [4, 6], [5, 20]]);
    return [`Un robinet remplit une cuve en $${a}$ h, un autre remplit la même cuve en $${b}$ h.`, [
      q("Quelle fraction de la cuve le premier robinet remplit-il en une heure ?", fraction(1, a), "probleme", `Il remplit toute la cuve en $${a}$ h, donc $\\dfrac{1}{${a}}$ en $1$ h.`),
      q("Quelle fraction de la cuve les deux robinets ouverts ensemble remplissent-ils en une heure ?", fraction(a + b, a * b), "somme", `$\\dfrac{1}{${a}} + \\dfrac{1}{${b}} = ${texFrac(a + b, a * b)}$.`),
      q("En combien d'heures remplissent-ils la cuve ensemble ?", fraction(a * b, a + b), "division", `$1 \\div ${texFrac(a + b, a * b)} = ${texFrac(a * b, a + b)}$ h.`),
    ]];
  }),
  exo(5, "Des fractions emboîtées", () => {
    const n = entier(2, 5), u = [n + 1, n], v = [n, n + 1], w = [2 * n + 1, n + 1];
    return [`On étudie $C = 1 + \\dfrac{1}{1 + \\dfrac{1}{${n}}}$.`, [
      q(`Calculer $1 + \\dfrac{1}{${n}}$.`, fraction(...u), "somme", `$${F(n, n)} + ${F(1, n)} = ${F(...u)}$.`),
      q("Calculer l'inverse du nombre précédent.", fraction(...v), "division", `L'inverse de $${F(...u)}$ est $${F(...v)}$.`),
      q("En déduire $C$.", fraction(...w), "enchainer", `$C = 1 + ${F(...v)} = ${F(...w)}$.`),
      q("On remplace $C$ par $1 + \\dfrac{1}{C}$. Quel nombre obtient-on ?", fraction(3 * n + 2, 2 * n + 1), "enchainer", `$1 + ${F(n + 1, 2 * n + 1)} = ${F(3 * n + 2, 2 * n + 1)}$.`),
    ]];
  }),
  exo(5, "Somme télescopique", () => {
    const n = entier(5, 12);
    return [`On remarque que $\\dfrac{1}{2 \\times 3} = \\dfrac{1}{2} - \\dfrac{1}{3}$. On pose $S = \\dfrac{1}{1 \\times 2} + \\dfrac{1}{2 \\times 3} + \\dfrac{1}{3 \\times 4} + \\dots + \\dfrac{1}{${n} \\times ${n + 1}}$.`, [
      q(`Calculer $\\dfrac{1}{${n}} - \\dfrac{1}{${n + 1}}$.`, fraction(1, n * (n + 1)), "somme", `$\\dfrac{${n + 1} - ${n}}{${n} \\times ${n + 1}} = \\dfrac{1}{${n * (n + 1)}}$.`),
      q("Calculer la somme des trois premiers termes de $S$.", fraction(3, 4), "somme", "$1 - \\dfrac{1}{2} + \\dfrac{1}{2} - \\dfrac{1}{3} + \\dfrac{1}{3} - \\dfrac{1}{4} = 1 - \\dfrac{1}{4} = \\dfrac{3}{4}$."),
      q("Calculer $S$.", fraction(n, n + 1), "enchainer", `Tous les termes du milieu s'annulent : $S = 1 - \\dfrac{1}{${n + 1}} = \\dfrac{${n}}{${n + 1}}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
