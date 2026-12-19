// Banque d'exercices interactifs : Maths expertes, PGCD, théorèmes de Bézout et de Gauss.
import { entier, entierNonNul, choix, pgcd, texSomme, valeur, vraiFaux, qcmMelange } from "../outils.js";
import { mod, bezout } from "../arithmetique.js";

const competences = {
  pgcd: { libelle: "PGCD de deux entiers", partie: "Cours", titre: "1. PGCD" },
  euclide: { libelle: "Algorithme d'Euclide", partie: "Cours", titre: "2. Algorithme" },
  bezout: { libelle: "Premiers entre eux, théorème de Bézout", partie: "Cours", titre: "3. Entiers premiers entre eux" },
  gauss: { libelle: "Théorème de Gauss", partie: "Cours", titre: "4. Théorème de Gauss" },
  diophante: { libelle: "Équations diophantiennes", partie: "Cours", titre: "5. Équations diophantiennes" },
  couple: { libelle: "Méthode : PGCD et couple de Bézout", partie: "Fiches méthodes", titre: "Calculer un PGCD" },
  expressions: { libelle: "Méthode : expressions premières entre elles", partie: "Fiches méthodes", titre: "Montrer que deux expressions" },
  resoudre: { libelle: "Méthode : résoudre ax + by = c", partie: "Fiches méthodes", titre: "Résoudre" },
  utiliserGauss: { libelle: "Méthode : utiliser Gauss", partie: "Fiches méthodes", titre: "Utiliser le théorème de Gauss" },
};

// Deux entiers premiers entre eux, p > q ≥ qmin
function premiersEntreEux(qmin = 2, max = 30) {
  let p, q;
  do { p = entier(qmin + 1, max); q = entier(qmin, p - 1); } while (pgcd(p, q) !== 1);
  return [p, q];
}
// Étapes de l'algorithme d'Euclide : [[a, b, q, r], ...]
function etapes(a, b) { const t = []; while (b) { t.push([a, b, Math.floor(a / b), a % b]); [a, b] = [b, a % b]; } return t; }
const texEtapes = (t) => t.map(([a, b, q, r]) => `${a} = ${b} \\times ${q} + ${r}`).join(" ;\\ ");
const par = (x) => (x < 0 ? `(${x})` : `${x}`);

const automatismes = [
  () => {
    const d = entier(2, 15), [p, q] = premiersEntreEux(2, 12);
    return { texte: `$\\text{PGCD}(${d * p}, ${d * q})$ ?`, reponse: valeur(d), competence: "pgcd", correction: `$${d * p} = ${d} \\times ${p}$ et $${d * q} = ${d} \\times ${q}$ avec $${p}$ et $${q}$ premiers entre eux : PGCD $= ${d}$.` };
  },
  () => {
    const b = entier(10, 60), a = b * entier(1, 5) + entier(1, b - 1);
    return { texte: `$\\text{PGCD}(${a}, ${b}) = \\text{PGCD}(${b}, r)$ où $r$ est le reste de la division de $${a}$ par $${b}$. $r = \\dots$`, reponse: valeur(a % b), competence: "euclide", correction: `$${a} = ${b} \\times ${Math.floor(a / b)} + ${a % b}$.` };
  },
  () => {
    const a = entier(6, 60), b = entier(6, 60);
    return { texte: `$${a}$ et $${b}$ sont premiers entre eux ?`, reponse: vraiFaux(pgcd(a, b) === 1), competence: "bezout", correction: pgcd(a, b) === 1 ? "Leur seul diviseur commun positif est $1$." : `$${pgcd(a, b)}$ divise $${a}$ et $${b}$.` };
  },
  () => {
    const [a, b] = premiersEntreEux(2, 20), [, u0] = bezout(a, b), k = entier(-1, 1), u = u0 + b * k, v = (1 - a * u) / b;
    return { texte: `$${a}u + ${b}v = 1$ avec $u = ${u}$. Que vaut $v$ ?`, reponse: valeur(v), competence: "bezout", correction: `$${b}v = 1 - ${a} \\times ${par(u)} = ${1 - a * u}$, donc $v = ${v}$.` };
  },
  () => {
    const d = entier(2, 6), [p, q] = premiersEntreEux(2, 10), c = entier(5, 60);
    return { texte: `L'équation $${d * p}x + ${d * q}y = ${c}$ a des solutions entières ?`, reponse: vraiFaux(c % d === 0), competence: "diophante", correction: `$\\text{PGCD}(${d * p}, ${d * q}) = ${d}$, qui ${c % d === 0 ? "divise" : "ne divise pas"} $${c}$.` };
  },
  () => {
    const [a, b] = premiersEntreEux(2, 15);
    return { texte: `$${a}$ divise $${b}n$ (avec $n$ entier). Alors :`, reponse: qcmMelange(`$${a}$ divise $n$`, `$${b}$ divise $n$`, `$${a * b}$ divise $n$`), competence: "gauss", correction: `$${a}$ et $${b}$ sont premiers entre eux : par le théorème de Gauss, $${a}$ divise $n$.` };
  },
  () => {
    const [a, b] = premiersEntreEux(2, 12), [, u, v] = bezout(a, b), c = entier(1, 9), quoi = choix(["x", "y"]);
    const x0 = c * u, y0 = c * v;
    return quoi === "x"
      ? { texte: `$(${x0}, ${y0})$ est solution de $${a}x + ${b}y = ${c}$. Les solutions sont $x = ${x0} + mk$, $y = \\dots$ ($k \\in \\mathbb{Z}$). $m = \\dots$`, reponse: valeur(b), competence: "resoudre", correction: `$${a}(x - ${par(x0)}) = -${b}(y - ${par(y0)})$ et Gauss : $${b}$ divise $x - ${par(x0)}$, donc $m = ${b}$.` }
      : { texte: `$(${x0}, ${y0})$ est solution de $${a}x + ${b}y = ${c}$. Les solutions sont $x = ${x0} + ${b}k$, $y = ${y0} + mk$ ($k \\in \\mathbb{Z}$). $m = \\dots$`, reponse: valeur(-a), competence: "resoudre", correction: `En reportant : $${a}(${x0} + ${b}k) + ${b}y = ${c}$ donne $y = ${y0} - ${a}k$, donc $m = ${-a}$.` };
  },
  () => {
    const k = choix([2, 3, 4, 6]);
    const div = []; for (let d = 1; d <= k; d++) if (k % d === 0) div.push(d);
    return { texte: `$\\text{PGCD}(n, n + ${k})$ divise toujours :`, reponse: qcmMelange(`$${k}$`, `$n + 1$`, `$${k + 1}$`), competence: "expressions", correction: `Un diviseur commun à $n$ et $n + ${k}$ divise leur différence $${k}$ : le PGCD vaut ${div.map((d) => `$${d}$`).join(" ou ")} selon $n$.` };
  },
  () => {
    const a = entierNonNul(-60, 60), quoi = choix(["zero", "neg"]), b = entier(2, 40);
    return quoi === "zero"
      ? { texte: `$\\text{PGCD}(${a}, 0)$ ?`, reponse: valeur(Math.abs(a)), competence: "pgcd", correction: `$\\text{PGCD}(a, 0) = |a| = ${Math.abs(a)}$.` }
      : { texte: `$\\text{PGCD}(${-Math.abs(a)}, ${b})$ ?`, reponse: valeur(pgcd(Math.abs(a), b)), competence: "pgcd", correction: `$\\text{PGCD}(${-Math.abs(a)}, ${b}) = \\text{PGCD}(${Math.abs(a)}, ${b}) = ${pgcd(Math.abs(a), b)}$.` };
  },
  () => {
    const [a, b] = premiersEntreEux(2, 11);
    return { texte: `$${a}$ et $${b}$ divisent $n$. Quel est le plus grand entier dont on est sûr qu'il divise $n$ ?`, reponse: valeur(a * b), competence: "utiliserGauss", correction: `$${a}$ et $${b}$ sont premiers entre eux : leur produit $${a * b}$ divise $n$.` };
  },
  () => {
    const d = entier(2, 9), [p, q] = premiersEntreEux(3, 15), t = etapes(d * p, d * q);
    return { texte: `Nombre de divisions effectuées par l'algorithme d'Euclide pour $\\text{PGCD}(${d * p}, ${d * q})$ (jusqu'au reste nul) ?`, reponse: valeur(t.length), competence: "euclide", correction: `$${texEtapes(t)}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    let d, p, q, t;
    do { d = entier(2, 12); [p, q] = premiersEntreEux(4, 25); t = etapes(d * p, d * q); } while (t.length < 3);
    const a = d * p, b = d * q;
    return {
      titre: "Algorithme d'Euclide",
      enonce: `On calcule $\\text{PGCD}(${a}, ${b})$ par l'algorithme d'Euclide.`,
      questions: [
        { texte: `Premier reste (division de $${a}$ par $${b}$) :`, reponse: valeur(t[0][3]), competence: "euclide", correction: `$${a} = ${b} \\times ${t[0][2]} + ${t[0][3]}$.` },
        { texte: `Deuxième reste (division de $${b}$ par $${t[0][3]}$) :`, reponse: valeur(t[1][3]), competence: "euclide", correction: `$${b} = ${t[0][3]} \\times ${t[1][2]} + ${t[1][3]}$.` },
        { texte: `$\\text{PGCD}(${a}, ${b}) = \\dots$`, reponse: valeur(d), competence: "pgcd", correction: `$${texEtapes(t)}$. Le dernier reste non nul est $${d}$.` },
        { texte: `$${p}$ et $${q}$ sont premiers entre eux :`, reponse: vraiFaux(true), competence: "bezout", correction: `En divisant $${a}$ et $${b}$ par leur PGCD, on obtient deux entiers premiers entre eux.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const [a, b] = premiersEntreEux(5, 40), [, u, v] = bezout(a, b);
    return {
      titre: "Couple de Bézout",
      enonce: `On cherche des entiers $u$, $v$ tels que $${a}u + ${b}v = 1$.`,
      questions: [
        { texte: `$\\text{PGCD}(${a}, ${b}) = \\dots$`, reponse: valeur(1), competence: "couple", correction: `$${texEtapes(etapes(a, b))}$ : le dernier reste non nul est $1$.` },
        { texte: `En remontant l'algorithme, on trouve $u = ${u}$. Alors $v = \\dots$`, reponse: valeur(v), competence: "couple", correction: `$${a} \\times ${par(u)} + ${b} \\times ${par(v)} = 1$.` },
        { texte: `Autre couple : $u' = ${u + b}$, $v' = \\dots$`, reponse: valeur(v - a), competence: "bezout", correction: `$${a}(u + ${b}) + ${b}(v - ${a}) = ${a}u + ${b}v = 1$ : $v' = ${v - a}$.` },
        { texte: `Inverse de $${a}$ modulo $${b}$ (entre $1$ et $${b - 1}$) :`, reponse: valeur(mod(u, b)), competence: "bezout", correction: `$${a} \\times ${par(u)} \\equiv 1\\ [${b}]$, et $${u} \\equiv ${mod(u, b)}\\ [${b}]$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const d = entier(2, 5), [a, b] = premiersEntreEux(2, 9), [, u, v] = bezout(a, b), c = entierNonNul(-5, 9);
    const x0 = c * u, y0 = c * v, xm = mod(x0, b) || b;
    return {
      titre: "Équation diophantienne",
      enonce: `On résout dans $\\mathbb{Z}^2$ l'équation $${d * a}x + ${d * b}y = ${d * c}$.`,
      questions: [
        { texte: "En divisant par le PGCD des coefficients, on obtient $" + a + "x + " + b + "y = k$ avec $k = \\dots$", reponse: valeur(c), competence: "diophante", correction: `$\\text{PGCD}(${d * a}, ${d * b}) = ${d}$, et $${d * c} \\div ${d} = ${c}$.` },
        { texte: `$x_0 = ${x0}$ donne une solution particulière $(x_0, y_0)$ : $y_0 = \\dots$`, reponse: valeur(y0), competence: "resoudre", correction: `$${b}y_0 = ${c} - ${a} \\times ${par(x0)} = ${c - a * x0}$, donc $y_0 = ${y0}$.` },
        { texte: `Les solutions s'écrivent $x = ${x0} + mk$ : $m = \\dots$`, reponse: valeur(b), competence: "resoudre", correction: `$${a}(x - ${par(x0)}) = -${b}(y - ${par(y0)})$ ; $${b}$ est premier avec $${a}$, donc divise $x - ${par(x0)}$ (Gauss).` },
        { texte: "Plus petite solution $x$ strictement positive :", reponse: valeur(xm), competence: "diophante", correction: `$x = ${x0} + ${b}k > 0$ : la plus petite valeur est $${xm}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    let a, b, c, e;
    do { a = entier(1, 4); c = entier(1, 5); b = entier(1, 9); e = entier(1, 9); } while (b * c - a * e !== 1 || a === c);
    const A = texSomme([[a, "n"], [b, ""]]), B = texSomme([[c, "n"], [e, ""]]), n0 = entier(5, 40);
    return {
      titre: "Expressions premières entre elles",
      enonce: `Pour $n$ entier naturel, on pose $A = ${A}$ et $B = ${B}$.`,
      questions: [
        { texte: `$${c}A - ${a}B = \\dots$`, reponse: valeur(b * c - a * e), competence: "expressions", correction: `$${c}(${A}) - ${a}(${B}) = ${b * c} - ${a * e} = 1$ : les termes en $n$ s'éliminent.` },
        { texte: "$\\text{PGCD}(A, B) = \\dots$", reponse: valeur(1), competence: "bezout", correction: "Un diviseur commun divise $1$ : par Bézout, $A$ et $B$ sont premiers entre eux." },
        { texte: `Vérification pour $n = ${n0}$ : $A = \\dots$`, reponse: valeur(a * n0 + b), competence: "expressions", correction: `$A = ${a * n0 + b}$ et $B = ${c * n0 + e}$, et $\\text{PGCD}(${a * n0 + b}, ${c * n0 + e}) = 1$.` },
        { texte: `Si $A$ divise $B \\times m$ pour un entier $m$, alors :`, reponse: qcmMelange("$A$ divise $m$", "$B$ divise $m$", "$A$ divise $B$"), competence: "utiliserGauss", correction: "$A$ est premier avec $B$ : théorème de Gauss." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const [a, b] = premiersEntreEux(3, 17), [, u, v] = bezout(a, b), c = entier(20, 120);
    const x0 = c * u, y0 = c * v;
    return {
      titre: "Résolution complète de ax + by = c",
      enonce: `On résout $${a}x + ${b}y = ${c}$ dans $\\mathbb{Z}^2$.`,
      questions: [
        { texte: `Couple de Bézout : $${a} \\times ${par(u)} + ${b} \\times v = 1$ avec $v = \\dots$`, reponse: valeur(v), competence: "couple", correction: `$${texEtapes(etapes(a, b))}$, puis on remonte : $v = ${v}$.` },
        { texte: "Solution particulière $(x_0, y_0)$ obtenue en multipliant par $" + c + "$ : $x_0 = \\dots$", reponse: valeur(x0), competence: "resoudre", correction: `$x_0 = ${c} \\times ${par(u)} = ${x0}$ et $y_0 = ${c} \\times ${par(v)} = ${y0}$.` },
        { texte: `Par soustraction, $${a}(x - x_0) = ${-b}(y - y_0)$. Le théorème de Gauss donne :`, reponse: qcmMelange(`$${b}$ divise $x - x_0$`, `$${a}$ divise $x - x_0$`, `$${a * b}$ divise $y - y_0$`), competence: "gauss", correction: `$${b}$ divise $${a}(x - x_0)$ et est premier avec $${a}$.` },
        { texte: `Les solutions sont $(${x0} + ${b}k\\,;\\ ${y0} + mk)$ avec $m = \\dots$`, reponse: valeur(-a), competence: "diophante", correction: `$x = x_0 + ${b}k$ et, en reportant, $y = y_0 - ${a}k$.` },
        { texte: "Nombre de solutions avec $x$ et $y$ entiers naturels :", reponse: valeur(nbNaturels(a, b, c)), competence: "diophante", correction: `On cherche $k$ tel que $${x0} + ${b}k \\geq 0$ et $${y0} - ${a}k \\geq 0$  : $${nbNaturels(a, b, c)}$ valeur(s) de $k$.` },
      ],
    };
  } },
];
function nbNaturels(a, b, c) { let n = 0; for (let x = 0; a * x <= c; x++) if ((c - a * x) % b === 0) n++; return n; }

export default { competences, automatismes, exercices };
