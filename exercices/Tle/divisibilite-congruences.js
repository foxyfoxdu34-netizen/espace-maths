// Banque d'exercices interactifs : Maths expertes, divisibilité et congruences.
import { entier, choix, valeur, vraiFaux, qcmMelange } from "../outils.js";
import { mod, puissMod, inverse, ordre, diviseurs } from "../arithmetique.js";

const competences = {
  divisibilite: { libelle: "Divisibilité dans ℤ", partie: "Cours", titre: "1. Divisibilité" },
  division: { libelle: "Division euclidienne", partie: "Cours", titre: "2. Division euclidienne" },
  congruences: { libelle: "Calculer avec les congruences", partie: "Cours", titre: "3. Congruences" },
  tableaux: { libelle: "Tableaux de congruences", partie: "Cours", titre: "4. Tableaux de congruences" },
  resoudre: { libelle: "Résoudre ax ≡ b [n]", partie: "Cours", titre: "5. Résoudre" },
  grandePuiss: { libelle: "Reste d'une grande puissance", partie: "Fiches méthodes", titre: "Trouver le reste" },
  montrerDiv: { libelle: "Montrer une divisibilité", partie: "Fiches méthodes", titre: "Montrer une divisibilité" },
  nPlusA: { libelle: "« n + a divise bn + c »", partie: "Fiches méthodes", titre: "Résoudre «" },
};

const cycle = (b, n) => { const o = ordre(b, n), t = []; for (let k = 1; k <= o; k++) t.push(`${b}^{${k}} \\equiv ${puissMod(b, k, n)}`); return t.join(",\\ "); };
const PAIRES = [[2, 7], [3, 7], [2, 9], [4, 9], [3, 13], [2, 5], [3, 5], [3, 10], [7, 10], [2, 11], [5, 13], [4, 7]];

const automatismes = [
  () => {
    const b = entier(3, 15), a = entier(20, 300);
    return { texte: `Reste de la division euclidienne de $${a}$ par $${b}$ ?`, reponse: valeur(a % b), competence: "division", correction: `$${a} = ${b} \\times ${Math.floor(a / b)} + ${a % b}$ avec $0 \\leq ${a % b} < ${b}$.` };
  },
  () => {
    const b = entier(3, 12), a = -entier(5, 100), q = Math.floor(a / b), r = mod(a, b);
    return { texte: `Reste de la division euclidienne de $${a}$ par $${b}$ ?`, reponse: valeur(r), competence: "division", correction: `$${a} = ${b} \\times (${q}) + ${r}$ : le reste doit vérifier $0 \\leq r < ${b}$.` };
  },
  () => {
    const b = entier(6, 25), a = entier(100, 999);
    return { texte: `Quotient de la division euclidienne de $${a}$ par $${b}$ ?`, reponse: valeur(Math.floor(a / b)), competence: "division", correction: `$${a} = ${b} \\times ${Math.floor(a / b)} + ${a % b}$.` };
  },
  () => {
    const n = entier(5, 13), r1 = entier(1, n - 1), r2 = entier(1, n - 1), op = choix(["+", "\\times"]);
    const v = op === "+" ? mod(r1 + r2, n) : mod(r1 * r2, n);
    return { texte: `$a \\equiv ${r1}\\ [${n}]$ et $b \\equiv ${r2}\\ [${n}]$. Reste de $a ${op} b$ modulo $${n}$ ?`, reponse: valeur(v), competence: "congruences", correction: `$a ${op} b \\equiv ${r1} ${op} ${r2} = ${op === "+" ? r1 + r2 : r1 * r2} \\equiv ${v}\\ [${n}]$.` };
  },
  () => {
    const [b, n] = choix(PAIRES), e = entier(20, 200), r = puissMod(b, e, n), o = ordre(b, n);
    return { texte: `Reste de $${b}^{${e}}$ modulo $${n}$ ?`, reponse: valeur(r), competence: "grandePuiss", correction: `$${cycle(b, n)}\\ [${n}]$. Or $${e} = ${o} \\times ${Math.floor(e / o)} + ${e % o}$, donc $${b}^{${e}} \\equiv ${b}^{${e % o}} \\equiv ${r}\\ [${n}]$.` };
  },
  () => {
    const d = entier(3, 17), a = choix([d * entier(5, 40), d * entier(5, 40) + entier(1, d - 1)]);
    return { texte: `$${d}$ divise $${a}$ ?`, reponse: vraiFaux(a % d === 0), competence: "divisibilite", correction: a % d === 0 ? `$${a} = ${d} \\times ${a / d}$.` : `$${a} = ${d} \\times ${Math.floor(a / d)} + ${a % d}$ : le reste n'est pas nul.` };
  },
  () => {
    const m = entier(4, 12), r = entier(0, m - 1), X = entier(30, 150);
    let n = X + 1; while (mod(n, m) !== r) n++;
    return { texte: `Plus petit entier $n > ${X}$ tel que $n \\equiv ${r}\\ [${m}]$ ?`, reponse: valeur(n), competence: "congruences", correction: `$${X} \\equiv ${mod(X, m)}\\ [${m}]$, on avance jusqu'au reste $${r}$ : $n = ${n}$.` };
  },
  () => {
    const n = choix([5, 7, 11, 13]), a = entier(2, n - 1), ai = inverse(a, n);
    return { texte: `Inverse de $${a}$ modulo $${n}$ (entre $1$ et $${n - 1}$) ?`, reponse: valeur(ai), competence: "resoudre", correction: `$${a} \\times ${ai} = ${a * ai} \\equiv 1\\ [${n}]$.` };
  },
  () => {
    const n = choix([5, 7, 9, 11]), a = choix([2, 3, 4, 5, 7, 8].filter((x) => x % n !== 0 && inverse(x, n))), b = entier(1, n - 1), ai = inverse(a, n), x = mod(ai * b, n);
    return { texte: `Résoudre $${a}x \\equiv ${b}\\ [${n}]$ : $x \\equiv \\dots\\ [${n}]$ (entre $0$ et $${n - 1}$)`, reponse: valeur(x), competence: "resoudre", correction: `$${ai}$ est un inverse de $${a}$ modulo $${n}$ ($${a * ai} \\equiv 1$). On multiplie par $${ai}$ : $x \\equiv ${ai * b} \\equiv ${x}\\ [${n}]$.` };
  },
  () => {
    const m = choix([3, 4, 5, 7, 8, 9]), r = entier(1, m - 1), k = choix([2, 3]);
    return { texte: `$n \\equiv ${r}\\ [${m}]$. Reste de $n^${k}$ modulo $${m}$ ?`, reponse: valeur(puissMod(r, k, m)), competence: "tableaux", correction: `$n^${k} \\equiv ${r}^${k} = ${r ** k} \\equiv ${puissMod(r, k, m)}\\ [${m}]$.` };
  },
  () => {
    const b = choix([3, 7, 9, 13, 17, 19]), e = entier(10, 99), r = puissMod(b, e, 10);
    return { texte: `Chiffre des unités de $${b}^{${e}}$ ?`, reponse: valeur(r), competence: "grandePuiss", correction: `C'est le reste modulo $10$.${b > 10 ? ` $${b} \\equiv ${b % 10}\\ [10]$.` : ""} $${cycle(b % 10, 10)}\\ [10]$, et $${e} = ${ordre(b % 10, 10)}q + ${e % ordre(b % 10, 10)}$ : chiffre $${r}$.` };
  },
  () => {
    const d = choix([3, 9]), N = entier(1000, 99999), s = String(N).split("").reduce((x, c) => x + Number(c), 0);
    return { texte: `$${N}$ est divisible par $${d}$ ?`, reponse: vraiFaux(N % d === 0), competence: "montrerDiv", correction: `$10 \\equiv 1\\ [${d}]$, donc un entier est congru à la somme de ses chiffres : $${s} \\equiv ${s % d}\\ [${d}]$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const b = entier(5, 13), a = entier(50, 400), q = Math.floor(a / b), r = a % b;
    return {
      titre: "Division euclidienne et restes",
      enonce: `On divise $a = ${a}$ par $b = ${b}$.`,
      questions: [
        { texte: "Quotient :", reponse: valeur(q), competence: "division", correction: `$${b} \\times ${q} = ${b * q} \\leq ${a} < ${b * (q + 1)}$.` },
        { texte: "Reste :", reponse: valeur(r), competence: "division", correction: `$${a} - ${b * q} = ${r}$.` },
        { texte: `Reste de $${a} + ${2 * b + 1}$ dans la division par $${b}$ :`, reponse: valeur(mod(r + 1, b)), competence: "congruences", correction: `$${a} + ${2 * b + 1} \\equiv ${r} + 1\\ [${b}]$, donc reste $${mod(r + 1, b)}$.` },
        { texte: `Reste de $${a}^2$ dans la division par $${b}$ :`, reponse: valeur(mod(r * r, b)), competence: "congruences", correction: `$${a}^2 \\equiv ${r}^2 = ${r * r} \\equiv ${mod(r * r, b)}\\ [${b}]$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const [b, n] = choix(PAIRES.filter(([x, y]) => ordre(x, y) >= 3)), o = ordre(b, n), m = entier(10, 60), s = entier(0, o - 1), E = o * m + s;
    return {
      titre: "Reste d'une grande puissance",
      enonce: `On cherche le reste de $${b}^{${E}}$ modulo $${n}$.`,
      questions: [
        { texte: `Plus petit entier $k \\geq 1$ tel que $${b}^k \\equiv 1\\ [${n}]$ :`, reponse: valeur(o), competence: "grandePuiss", correction: `$${cycle(b, n)}\\ [${n}]$.` },
        { texte: `Reste de $${E}$ modulo $${o}$ :`, reponse: valeur(s), competence: "division", correction: `$${E} = ${o} \\times ${m} + ${s}$.` },
        { texte: `Reste de $${b}^{${E}}$ modulo $${n}$ :`, reponse: valeur(puissMod(b, s, n)), competence: "grandePuiss", correction: `$${b}^{${E}} = \\left(${b}^{${o}}\\right)^{${m}} \\times ${b}^{${s}} \\equiv 1 \\times ${b}^{${s}} \\equiv ${puissMod(b, s, n)}\\ [${n}]$.` },
        { texte: `$${n}$ divise $${b}^{${E}} - ${puissMod(b, s, n)}$ :`, reponse: vraiFaux(true), competence: "montrerDiv", correction: `$${b}^{${E}} - ${puissMod(b, s, n)} \\equiv 0\\ [${n}]$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const p = choix([5, 7, 13]), c = choix(p === 5 ? [1, 4] : p === 7 ? [3, 5, 6] : [1, 3, 4, 9, 10, 12]);
    // n² + c ≡ 0 [p]
    const sols = []; for (let r = 0; r < p; r++) if ((r * r + c) % p === 0) sols.push(r);
    const r0 = entier(1, p - 1);
    return {
      titre: "Tableau de congruences",
      enonce: `On cherche les entiers $n$ tels que $${p}$ divise $n^2 + ${c}$.`,
      questions: [
        { texte: `Si $n \\equiv ${r0}\\ [${p}]$, reste de $n^2 + ${c}$ modulo $${p}$ :`, reponse: valeur((r0 * r0 + c) % p), competence: "tableaux", correction: `$${r0}^2 + ${c} = ${r0 * r0 + c} \\equiv ${(r0 * r0 + c) % p}\\ [${p}]$.` },
        { texte: `Nombre de restes $r \\in \\{0, \\dots, ${p - 1}\\}$ pour lesquels $n \\equiv r$ donne $n^2 + ${c} \\equiv 0\\ [${p}]$ :`, reponse: valeur(sols.length), competence: "tableaux", correction: `Le tableau des $${p}$ restes donne $r \\in \\{${sols.join(", ")}\\}$.` },
        { texte: `Plus petit entier naturel $n$ tel que $${p}$ divise $n^2 + ${c}$ :`, reponse: valeur(sols[0]), competence: "montrerDiv", correction: `$n = ${sols[0]}$ : $${sols[0] ** 2 + c} = ${p} \\times ${(sols[0] ** 2 + c) / p}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entier(1, 3), b = entier(2, 4), K = choix([6, 8, 10, 12, 14, 15, 18, 20, 21, 24]), c = K + a * b;
    const ok = diviseurs(K).filter((d) => d >= a), ns = ok.map((d) => d - a);
    return {
      titre: "n + a divise bn + c",
      enonce: `On cherche les entiers naturels $n$ tels que $n + ${a}$ divise $${b}n + ${c}$.`,
      questions: [
        { texte: `$${b}n + ${c} = ${b}(n + ${a}) + k$ avec $k = \\dots$`, reponse: valeur(K), competence: "nPlusA", correction: `$${c} - ${b} \\times ${a} = ${K}$.` },
        { texte: `Si $n + ${a}$ divise $${b}n + ${c}$, il divise aussi :`, reponse: qcmMelange(`$${K}$`, `$${c}$`, `$${b}$`), competence: "divisibilite", correction: `$n + ${a}$ divise $${b}n + ${c}$ et $${b}(n + ${a})$, donc leur différence $${K}$.` },
        { texte: "Nombre d'entiers naturels $n$ solutions :", reponse: valeur(ns.length), competence: "nPlusA", correction: `$n + ${a}$ est un diviseur de $${K}$ supérieur ou égal à $${a}$ : $${ok.join(", ")}$, d'où $n \\in \\{${ns.join(", ")}\\}$.` },
        { texte: "Plus grande solution :", reponse: valeur(K - a), competence: "nPlusA", correction: `$n + ${a} = ${K}$, soit $n = ${K - a}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const n = choix([7, 11, 13, 17]), a = entier(2, n - 1), b = entier(1, n - 1), ai = inverse(a, n), x0 = mod(ai * b, n);
    const N = 100, nb = Math.floor((N - x0) / n) + (x0 === 0 ? 0 : 1);
    return {
      titre: "Équation de congruence",
      enonce: `On résout $${a}x \\equiv ${b}\\ [${n}]$ pour $x$ entier.`,
      questions: [
        { texte: `Inverse $a'$ de $${a}$ modulo $${n}$ (entre $1$ et $${n - 1}$) :`, reponse: valeur(ai), competence: "resoudre", correction: `$${a} \\times ${ai} = ${a * ai} = ${n} \\times ${Math.floor((a * ai) / n)} + 1$.` },
        { texte: `$x \\equiv \\dots\\ [${n}]$ (entre $0$ et $${n - 1}$)`, reponse: valeur(x0), competence: "resoudre", correction: `$x \\equiv ${ai} \\times ${b} = ${ai * b} \\equiv ${x0}\\ [${n}]$ (équivalence : on peut remultiplier par $${a}$).` },
        { texte: `Nombre de solutions entre $1$ et $${N}$ :`, reponse: valeur(nb), competence: "congruences", correction: `Les solutions sont $${x0 === 0 ? n : x0}, ${(x0 === 0 ? n : x0) + n}, \\dots$, de $${n}$ en $${n}$ jusqu'à $${N}$ : $${nb}$ solutions.` },
        { texte: `$${n}$ divise $${a}x - ${b}$ pour $x = ${x0 + n}$ :`, reponse: vraiFaux(true), competence: "montrerDiv", correction: `$${a} \\times ${x0 + n} - ${b} = ${a * (x0 + n) - b} = ${n} \\times ${(a * (x0 + n) - b) / n}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
