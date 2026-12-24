// Banque d'exercices interactifs : Primaire, Le calcul mental.
import { entier, choix } from "../outils.js";
import { q, exo, niv, val, cours, meth, R } from "../primaire.js";

const competences = {
  additions: cours("1. Les tables d'addition et les doubles"), dizaine: meth("Ajouter en passant par la dizaine"), neuf: meth("Ajouter ou enlever 9, 19, 29, 39"), malin: cours("2. Ajouter et enlever malin"),
  tables: cours("3. Les tables de multiplication"), dix: cours("4. Multiplier et diviser par 10, 100, 1 000"), decomposer: meth("Calculer un produit en décomposant"),
  multiplier: cours("5. Multiplier malin"), coeur: cours("6. Des résultats à savoir par cœur"), decimaux: meth("Multiplier ou diviser un décimal par 10, 100 ou 1 000"),
};
const calc = (t, r, c, x) => q(`Calcule $${t}$.`, val(r), c, x);
const trou = (t, r, c, x) => q(`Quel nombre manque : $${t}$ ?`, val(r), c, x);
const table = (max) => { const [a, b] = [entier(2, max), entier(2, 9)], p = a * b; return choix([true, false]) ? calc(`${a} * ${b}`, p, "tables", `$${a} * ${b} = ${p}$.`) : trou(`${a} * ... = ${p}`, b, "tables", `$${a} * ${b} = ${p}$.`); };

const automatismes = [
  niv("CP", () => { const [a, b] = [entier(3, 9), entier(2, 9)]; return choix([true, false]) ? calc(`${a} + ${b}`, a + b, "additions", `$${a} + ${b} = ${a + b}$.`) : trou(`${a} + ... = ${a + b}`, b, "additions", `$${a} + ${b} = ${a + b}$.`); }),
  niv("CP", () => { const [a, b] = [entier(3, 9), entier(2, 9)]; return calc(`${a + b} - ${a}`, b, "additions", `$${a} + ${b} = ${a + b}$, donc $${a + b} - ${a} = ${b}$.`); }),
  niv("CP", () => { const a = choix([entier(1, 10), 20, 30, 40, 50]); return choix([true, false]) ? q(`Quel est le double de $${a}$ ?`, val(2 * a), "additions", `$${a} + ${a} = ${2 * a}$.`) : q(`Quelle est la moitié de $${2 * a}$ ?`, val(a), "additions", `$${a} + ${a} = ${2 * a}$.`); }),
  niv("CP", () => { const d = entier(1, 8), u = entier(3, 9), b = entier(11 - u, 9); return calc(`${10 * d + u} + ${b}`, 10 * d + u + b, "dizaine", `$${10 * d + u} + ${10 - u} = ${10 * d + 10}$, puis on ajoute $${b - 10 + u}$ : $${10 * d + u + b}$.`); }),
  niv("CP", () => { const a = entier(11, 60), b = 10 * entier(1, 3); return choix([true, false]) ? calc(`${a} + ${b}`, a + b, "malin", `On ajoute $${b / 10}$ dizaine${b > 10 ? "s" : ""} : $${a + b}$.`) : calc(`${a + b} - ${b}`, a, "malin", `On enlève $${b / 10}$ dizaine${b > 10 ? "s" : ""} : $${a}$.`); }),
  niv("CP", () => { const d = entier(2, 9), b = entier(2, 9); return calc(`${10 * d} - ${b}`, 10 * d - b, "malin", `On casse une dizaine : $${10 * d - 10} + 10 - ${b} = ${10 * d - b}$.`); }),
  niv("CE1", () => table(5)),
  niv("CE1", () => { const a = entier(21, 460), b = choix([9, 19, 29]); return calc(`${a} + ${b}`, a + b, "neuf", `$${a} + ${b + 1} = ${a + b + 1}$, puis on enlève 1 : $${a + b}$.`); }),
  niv("CE1", () => { const a = entier(31, 460); return calc(`${a} - 9`, a - 9, "neuf", `$${a} - 10 = ${a - 10}$, puis on ajoute 1 : $${a - 9}$.`); }),
  niv("CE1", () => { const a = entier(11, 99); return calc(`${a} * 10`, 10 * a, "dix", `Chaque unité devient une dizaine : $${10 * a}$.`); }),
  niv("CE1", () => { const a = entier(12, 19), b = entier(3, 7); return calc(`${a} * ${b}`, a * b, "decomposer", `$10 * ${b} = ${10 * b}$ et $${a - 10} * ${b} = ${(a - 10) * b}$. En tout : $${a * b}$.`); }),
  niv("CE2", () => table(9)),
  niv("CE2", () => { const a = entier(45, 860), b = choix([19, 29, 38, 39, 18, 28]), r = b % 10 === 9 ? 1 : 2; return calc(`${a} + ${b}`, a + b, "neuf", `$${a} + ${b + r} = ${a + b + r}$, puis on enlève $${r}$ : $${a + b}$.`); }),
  niv("CE2", () => { const a = entier(60, 860), b = choix([19, 29, 39]); return calc(`${a} - ${b}`, a - b, "neuf", `$${a} - ${b + 1} = ${a - b - 1}$, puis on ajoute 1 : $${a - b}$.`); }),
  niv("CE2", () => { const a = entier(11, 45), b = choix([4, 8]); return calc(`${a} * ${b}`, a * b, "multiplier", `On double ${b === 4 ? "deux" : "trois"} fois : $${2 * a}$, $${4 * a}$${b === 8 ? `, $${8 * a}$` : ""}.`); }),
  niv("CE2", () => { const [a, b] = [entier(3, 9), entier(2, 9)]; return calc(`${a} * ${10 * b}`, 10 * a * b, "multiplier", `$${a} * ${b} = ${a * b}$, puis fois 10 : $${10 * a * b}$.`); }),
  niv("CM1", () => { const x = R(entier(11, 990) / choix([10, 100])); return calc(`${x} * 10`, R(10 * x), "decimaux", `Chaque chiffre prend une valeur 10 fois plus grande : $${R(10 * x)}$.`); }),
  niv("CM1", () => { const x = entier(12, 890); return calc(`${x} : 10`, R(x / 10), "decimaux", `Chaque chiffre prend une valeur 10 fois plus petite : $${R(x / 10)}$.`); }),
  niv("CM1", () => { const a = 2 * entier(12, 49); return calc(`${a} * 5`, 5 * a, "multiplier", `$${a} * 10 = ${10 * a}$, puis la moitié : $${5 * a}$.`); }),
  niv("CM1", () => { const [t, r] = choix([["1/2", 0.5], ["1/4", 0.25], ["3/4", 0.75], ["1/10", 0.1], ["3/2", 1.5], ["1/5", 0.2]]); return q(`Écris $${t}$ avec une virgule.`, val(r), "coeur", `$${t} = ${r}$.`); }),
  niv("CM1", () => { const [a, b] = choix([[25, 4], [25, 8], [50, 4], [15, 4], [250, 4], [25, 6], [75, 2], [15, 6]]); return calc(`${a} * ${b}`, a * b, "coeur", `$${a} * ${b} = ${a * b}$.`); }),
  niv("CM1", () => { const e = entier(3, 40), d = entier(5, 8), k = entier(1, d - 1), p = choix([true, false]); return p ? calc(`${R(e + k / 10)} + ${R((9 - k) / 10)}`, R(e + 0.9), "malin", `$${k}$ dixième${k > 1 ? "s" : ""} et $${9 - k}$ dixièmes font 9 dixièmes : $${R(e + 0.9)}$.`) : calc(`${R(e + d / 10)} - ${R(k / 10)}`, R(e + (d - k) / 10), "malin", `$${d}$ dixièmes moins $${k}$ : $${R(e + (d - k) / 10)}$.`); }),
  niv("CM2", () => { const x = R(entier(105, 9800) / choix([10, 100, 1000])), p = choix([100, 1000]); return calc(`${x} * ${p}`, R(x * p), "decimaux", `Chaque chiffre avance de $${p === 100 ? 2 : 3}$ rangs : $${R(x * p)}$.`); }),
  niv("CM2", () => { const x = entier(3, 980), p = choix([100, 1000]); return calc(`${x} : ${p}`, R(x / p), "decimaux", `Chaque chiffre recule de $${p === 100 ? 2 : 3}$ rangs : $${R(x / p)}$.`); }),
  niv("CM2", () => { const [a, b] = [entier(12, 89) / 10, entier(12, 89) / 10]; return calc(`${a} + ${b}`, R(a + b), "malin", `On ajoute les unités, puis les dixièmes. 10 dixièmes font 1 unité. $${R(a + b)}$.`); }),
  niv("CM2", () => { const a = 2 * entier(1, 7) + 1; return q(`Quelle est la moitié de $${a}$ ?`, val(a / 2), "coeur", `La moitié de $${a - 1}$ est $${(a - 1) / 2}$, et la moitié de 1 est $0.5$ : $${a / 2}$.`); }),
  niv("CM2", () => { const r = entier(11, 45), b = choix([4, 8]); return calc(`${r * b} : ${b}`, r, "multiplier", `On prend la moitié ${b === 4 ? "deux" : "trois"} fois : $${(r * b) / 2}$, $${(r * b) / 4}$${b === 8 ? `, $${r}$` : ""}.`); }),
  niv("CM2", () => { const x = R(entier(12, 98) / 10), b = choix([5, 50]); return calc(`${x} * ${b}`, R(x * b), "multiplier", `$${x} * ${2 * b} = ${R(x * 2 * b)}$, puis la moitié : $${R(x * b)}$.`); }),
];

const exercices = [
  exo("CP", 1, "Les amis de 10", () => [`Complète.`, [entier(1, 4), entier(6, 9), entier(1, 9)].map((a) => q(`$${a} + ... = 10$`, val(10 - a), "additions", `$${a} + ${10 - a} = 10$.`))]),
  exo("CP", 2, "Le chemin par la dizaine", () => { const d = entier(2, 7), u = entier(5, 9), b = entier(12 - u, 9), n = 10 * d + u; return [`On veut calculer $${n} + ${b}$ en passant par la dizaine.`, [
    q(`Combien faut-il ajouter à $${n}$ pour arriver à $${10 * d + 10}$ ?`, val(10 - u), "dizaine", `$${n} + ${10 - u} = ${10 * d + 10}$.`), q("Combien reste-t-il à ajouter ?", val(b - 10 + u), "dizaine", `$${b} = ${10 - u} + ${b - 10 + u}$.`), q(`Combien font $${n} + ${b}$ ?`, val(n + b), "dizaine", `$${10 * d + 10} + ${b - 10 + u} = ${n + b}$.`)]]; }),
  exo("CE1", 2, "La table à remplir", () => { const a = entier(3, 9), t = [entier(2, 4), entier(5, 7), entier(8, 9)]; return [`On travaille la table de $${a}$.`, [...t.map((b) => q(`$${a} * ${b}$`, val(a * b), "tables", `$${a} * ${b} = ${a * b}$.`)), q(`Dans $${a * t[1]}$, combien de fois y a-t-il $${a}$ ?`, val(t[1]), "tables", `$${a} * ${t[1]} = ${a * t[1]}$.`)]]; }),
  exo("CE1", 3, "Ajoute et enlève malin", () => { const [a, b, c] = [entier(34, 89), entier(120, 460), entier(42, 98)]; return ["Calcule sans poser l'opération.", [
    q(`$${a} + 19$`, val(a + 19), "neuf", `$${a} + 20 - 1 = ${a + 19}$.`), q(`$${b} + 29$`, val(b + 29), "neuf", `$${b} + 30 - 1 = ${b + 29}$.`), q(`$${c} - 9$`, val(c - 9), "neuf", `$${c} - 10 + 1 = ${c - 9}$.`)]]; }),
  exo("CE2", 2, "Décompose le produit", () => { const a = entier(21, 48), b = entier(3, 9), d = Math.floor(a / 10) * 10, u = a % 10 || 1, n = d + u; return [`On calcule $${n} * ${b}$ de tête.`, [
    q(`$${d} * ${b}$`, val(d * b), "decomposer", `$${d * b}$.`), q(`$${u} * ${b}$`, val(u * b), "decomposer", `$${u * b}$.`), q(`$${n} * ${b}$`, val(n * b), "decomposer", `$${d * b} + ${u * b} = ${n * b}$.`)]]; }),
  exo("CE2", 3, "Doubles, doubles de doubles", () => { const a = entier(12, 35); return [`On part de $${a}$.`, [2, 4, 8].map((k) => q(`$${a} * ${k}$`, val(a * k), "multiplier", k === 2 ? `Le double : $${2 * a}$.` : `Le double de $${(a * k) / 2}$ : $${a * k}$.`))]; }),
  exo("CM1", 2, "Fois 10, divisé par 10", () => { const x = R(entier(101, 989) / 100), n = entier(12, 980); return ["Calcule de tête.", [q(`$${x} * 10$`, val(R(10 * x)), "decimaux", `$${R(10 * x)}$.`), q(`$${n} : 10$`, val(R(n / 10)), "decimaux", `$${R(n / 10)}$.`), q(`$${n} * 100$`, val(100 * n), "dix", `$${100 * n}$.`)]]; }),
  exo("CM1", 4, "Le plus malin possible", () => { const a = entier(3, 9), b = 10 - a, c = entier(12, 48), d = entier(13, 39); return ["Regarde bien avant de calculer !", [
    q(`$${a} * ${c} + ${b} * ${c}$`, val(10 * c), "multiplier", `$${a}$ fois $${c}$ et $${b}$ fois $${c}$, c'est 10 fois $${c}$ : $${10 * c}$.`), q(`$25 * ${d} * 4$`, val(100 * d), "coeur", `$25 * 4 = 100$, puis $100 * ${d} = ${100 * d}$.`), q(`$${d} * 9$`, val(9 * d), "decomposer", `$${d} * 10 - ${d} = ${9 * d}$.`)]]; }),
  exo("CM2", 3, "Doubles et moitiés avec une virgule", () => { const a = entier(11, 49) / 10, b = 2 * entier(3, 24) + 1, c = 2 * entier(11, 49) / 10; return ["Calcule.", [q(`Le double de $${a}$`, val(R(2 * a)), "malin", `$${a} + ${a} = ${R(2 * a)}$.`), q(`La moitié de $${b}$`, val(b / 2), "coeur", `La moitié de $${b - 1}$ est $${(b - 1) / 2}$, plus $0.5$ : $${b / 2}$.`), q(`La moitié de $${c}$`, val(R(c / 2)), "malin", `$${R(c / 2)} + ${R(c / 2)} = ${c}$.`)]]; }),
  exo("CM2", 5, "La grande chaine", () => { const a = entier(11, 49), x = R(a / 10); return [`On part de $${x}$ et on suit la chaine de calculs.`, [
    q("On multiplie par 100. Quel nombre obtient-on ?", val(10 * a), "decimaux", `$${x} * 100 = ${10 * a}$.`), q("On divise ce résultat par 4. Quel nombre obtient-on ?", val(R(10 * a / 4)), "multiplier", `La moitié : $${5 * a}$. Encore la moitié : $${R(2.5 * a)}$.`), q("On ajoute 99. Quel nombre obtient-on ?", val(R(2.5 * a + 99)), "neuf", `$${R(2.5 * a)} + 100 - 1 = ${R(2.5 * a + 99)}$.`)]]; }),
];
export default { simple: true, competences, automatismes, exercices };
