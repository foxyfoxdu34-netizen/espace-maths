// Banque d'exercices interactifs : Maths expertes, nombres premiers.
import { entier, choix, valeur, vraiFaux, qcmMelange } from "../outils.js";
import { mod, puissMod, estPremier, PREMIERS, decomposer, texDecomp } from "../arithmetique.js";

const competences = {
  definition: { libelle: "Nombres premiers : définition", partie: "Cours", titre: "1. Définition" },
  reconnaitre: { libelle: "Reconnaître un nombre premier", partie: "Cours", titre: "2. Reconnaître" },
  infinite: { libelle: "Infinité des nombres premiers", partie: "Cours", titre: "3. Infinité" },
  decomposition: { libelle: "Décomposition, diviseurs, PGCD", partie: "Cours", titre: "4. Décomposition" },
  fermat: { libelle: "Petit théorème de Fermat", partie: "Cours", titre: "5. Petit théorème de Fermat" },
  tester: { libelle: "Méthode : tester si un nombre est premier", partie: "Fiches méthodes", titre: "Tester si un nombre" },
  decomposer: { libelle: "Méthode : décomposer en facteurs premiers", partie: "Fiches méthodes", titre: "Décomposer" },
  utiliserFermat: { libelle: "Méthode : utiliser Fermat", partie: "Fiches méthodes", titre: "Utiliser le petit théorème" },
  produit: { libelle: "Divisibilité par un produit", partie: "Fiches méthodes", titre: "Montrer une divisibilité par un produit" },
};

// Composés « piégeux » (sans petit facteur 2, 3, 5) et premiers de même taille
const PIEGES = [49, 77, 91, 119, 121, 133, 143, 161, 169, 187, 203, 209, 217, 221, 247, 253, 259, 287, 289, 299, 323, 341, 361, 377, 391];
const GRANDS = PREMIERS.filter((p) => p > 40).concat([101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397]);
const plusPetitDiv = (n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; };
const premiersJusqua = (r) => PREMIERS.filter((p) => p <= r);
const nbDiviseurs = (n) => decomposer(n).reduce((x, [, e]) => x * (e + 1), 1);
// Entier de la forme 2^a 3^b 5^c 7^d
function produit(maxE = [4, 3, 2, 1]) {
  let n;
  do { n = 2 ** entier(0, maxE[0]) * 3 ** entier(0, maxE[1]) * 5 ** entier(0, maxE[2]) * 7 ** entier(0, maxE[3]); } while (n < 12 || decomposer(n).length < 2);
  return n;
}
const expo = (n, p) => (decomposer(n).find(([q]) => q === p) || [p, 0])[1];
// n écrit en facteurs premiers, suivi de sa valeur si l'écriture est un vrai produit
const texN = (n) => { const t = decomposer(n); return n === 1 ? "1" : t.length === 1 && t[0][1] === 1 ? String(n) : `${texDecomp(t)} = ${n}`; };
const pgcdDecomp = (a, b) => [2, 3, 5, 7].reduce((x, p) => x * p ** Math.min(expo(a, p), expo(b, p)), 1);

const automatismes = [
  () => {
    const n = choix([choix(PIEGES), choix(GRANDS)]), d = plusPetitDiv(n);
    return { texte: `$${n}$ est un nombre premier ?`, reponse: vraiFaux(estPremier(n)), competence: "tester", correction: d === n ? `$\\sqrt{${n}} \\approx ${Math.sqrt(n).toFixed(1).replace(".", "{,}")}$ et aucun premier $\\leq ${Math.floor(Math.sqrt(n))}$ ne divise $${n}$ : premier.` : `$${n} = ${d} \\times ${n / d}$.` };
  },
  () => {
    const n = entier(30, 600), r = Math.floor(Math.sqrt(n)), t = premiersJusqua(r);
    return { texte: `Pour tester si $${n}$ est premier, quel est le plus grand nombre premier qu'il faut essayer comme diviseur ?`, reponse: valeur(t[t.length - 1]), competence: "reconnaitre", correction: `On teste les premiers $p$ tels que $p^2 \\leq ${n}$ : $\\sqrt{${n}} \\approx ${Math.sqrt(n).toFixed(1).replace(".", "{,}")}$, donc jusqu'à $${t[t.length - 1]}$.` };
  },
  () => {
    const n = choix([choix(PIEGES), entier(20, 400)]), d = plusPetitDiv(n);
    return { texte: `Plus petit diviseur premier de $${n}$ ?`, reponse: valeur(d), competence: "reconnaitre", correction: d === n ? `$${n}$ est premier.` : `$${n} = ${d} \\times ${n / d}$, et aucun premier plus petit ne divise $${n}$.` };
  },
  () => {
    const n = produit(), p = choix(decomposer(n))[0];
    return { texte: `Exposant de $${p}$ dans la décomposition en facteurs premiers de $${n}$ ?`, reponse: valeur(expo(n, p)), competence: "decomposer", correction: `$${n} = ${texDecomp(decomposer(n))}$.` };
  },
  () => {
    const n = produit(), t = decomposer(n);
    return { texte: `Nombre de diviseurs positifs de $${n} = ${texDecomp(t)}$ ?`, reponse: valeur(nbDiviseurs(n)), competence: "decomposition", correction: `$${t.map(([, e]) => `(${e} + 1)`).join(" \\times ")} = ${nbDiviseurs(n)}$.` };
  },
  () => {
    const a = produit([3, 2, 1, 1]), b = produit([3, 2, 1, 1]);
    return { texte: `$a = ${texDecomp(decomposer(a))}$ et $b = ${texDecomp(decomposer(b))}$. $\\text{PGCD}(a, b)$ ?`, reponse: valeur(pgcdDecomp(a, b)), competence: "decomposition", correction: `Facteurs communs avec le plus petit exposant : $${texN(pgcdDecomp(a, b))}$.` };
  },
  () => {
    const p = choix([5, 7, 11, 13, 17, 19, 23]), a = entier(2, 40);
    const r = puissMod(a, p - 1, p);
    return { texte: `Reste de $${a}^{${p - 1}}$ modulo $${p}$ ?`, reponse: valeur(r), competence: "fermat", correction: a % p === 0 ? `$${p}$ divise $${a}$, donc le reste est $0$.` : `$${p}$ est premier et ne divise pas $${a}$ : par Fermat, $${a}^{${p - 1}} \\equiv 1\\ [${p}]$.` };
  },
  () => {
    const p = choix([5, 7, 11, 13, 17]), a = entier(2, 60);
    return { texte: `Reste de $${a}^{${p}}$ modulo $${p}$ ?`, reponse: valeur(mod(a, p)), competence: "fermat", correction: `$a^p \\equiv a\\ [p]$ : $${a}^{${p}} \\equiv ${a} \\equiv ${mod(a, p)}\\ [${p}]$.` };
  },
  () => {
    const p = choix([7, 11, 13, 17, 19]), a = entier(2, 10), E = entier(50, 500), r = puissMod(a, E, p);
    return { texte: `Reste de $${a}^{${E}}$ modulo $${p}$ ?`, reponse: valeur(r), competence: "utiliserFermat", correction: `Fermat : $${a}^{${p - 1}} \\equiv 1\\ [${p}]$. $${E} = ${p - 1} \\times ${Math.floor(E / (p - 1))} + ${E % (p - 1)}$, donc $${a}^{${E}} \\equiv ${a}^{${E % (p - 1)}} \\equiv ${r}\\ [${p}]$.` };
  },
  () => {
    const p = choix(GRANDS.filter((x) => x < 200)), autres = PIEGES.filter((x) => x < 250).sort(() => Math.random() - 0.5).slice(0, 2);
    return { texte: "Lequel de ces nombres est premier ?", reponse: qcmMelange(`$${p}$`, ...autres.map((x) => `$${x}$`)), competence: "definition", correction: `${autres.map((x) => `$${x} = ${plusPetitDiv(x)} \\times ${x / plusPetitDiv(x)}$`).join(", ")} ; $${p}$ n'a pas d'autre diviseur que $1$ et lui-même.` };
  },
  () => {
    const [a, b] = choix([[2, 3], [3, 4], [3, 8], [4, 5], [5, 6], [4, 9], [7, 8]]);
    return { texte: `Pour montrer que $${a * b}$ divise $N$, il suffit de montrer que :`, reponse: qcmMelange(`$${a}$ et $${b}$ divisent $N$`, `$${a}$ ou $${b}$ divise $N$`, `$${a * b - 1}$ divise $N - 1$`), competence: "produit", correction: `$${a}$ et $${b}$ sont premiers entre eux : s'ils divisent $N$, leur produit aussi (corollaire de Gauss).` };
  },
  () => {
    const k = choix([2, 3, 4]), t = PREMIERS.slice(0, k), N = t.reduce((x, p) => x * p, 1) + 1, p = choix(t);
    return { texte: `$N = ${t.join(" \\times ")} + 1 = ${N}$. $${p}$ divise $N$ ?`, reponse: vraiFaux(false), competence: "infinite", correction: `$N \\equiv 1\\ [${p}]$ : c'est l'argument de la preuve de l'infinité des nombres premiers.` };
  },
  () => {
    const N = choix([10, 20, 30, 40, 50, 60, 100]);
    return { texte: `Combien y a-t-il de nombres premiers inférieurs ou égaux à $${N}$ ?`, reponse: valeur(premiersJusqua(N).length), competence: "definition", correction: `$${premiersJusqua(N).join(", ")}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const n = choix([choix(PIEGES.filter((x) => x > 120)), choix(GRANDS.filter((x) => x > 120))]), r = Math.floor(Math.sqrt(n)), t = premiersJusqua(r), d = plusPetitDiv(n);
    return {
      titre: "Ce nombre est-il premier ?",
      enonce: `On étudie $n = ${n}$.`,
      questions: [
        { texte: "Partie entière de $\\sqrt{n}$ :", reponse: valeur(r), competence: "tester", correction: `$${r}^2 = ${r * r} \\leq ${n} < ${(r + 1) ** 2} = ${r + 1}^2$.` },
        { texte: "Nombre de nombres premiers à tester :", reponse: valeur(t.length), competence: "reconnaitre", correction: `Les premiers $\\leq ${r}$ : $${t.join(", ")}$.` },
        { texte: "Plus petit diviseur premier de $n$ :", reponse: valeur(d), competence: "reconnaitre", correction: d === n ? `Aucun premier $\\leq ${r}$ ne divise $${n}$ : $${n}$ est premier.` : `$${n} = ${d} \\times ${n / d}$.` },
        { texte: "$n$ est premier :", reponse: vraiFaux(d === n), competence: "definition", correction: d === n ? "Oui." : `Non : $${d}$ divise $${n}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = produit(), t = decomposer(n);
    const k = t.reduce((x, [p, e]) => x * (e % 2 ? p : 1), 1);
    return {
      titre: "Décomposition et diviseurs",
      enonce: `On décompose $n = ${n}$ en produit de facteurs premiers.`,
      questions: [
        { texte: "Exposant de $2$ :", reponse: valeur(expo(n, 2)), competence: "decomposer", correction: `$${n} = ${texDecomp(t)}$.` },
        { texte: "Exposant de $3$ :", reponse: valeur(expo(n, 3)), competence: "decomposer", correction: `$${n} = ${texDecomp(t)}$.` },
        { texte: "Nombre de diviseurs positifs de $n$ :", reponse: valeur(nbDiviseurs(n)), competence: "decomposition", correction: `$${t.map(([, e]) => `(${e} + 1)`).join(" \\times ")} = ${nbDiviseurs(n)}$.` },
        { texte: "Plus petit entier $k \\geq 1$ tel que $kn$ soit un carré parfait :", reponse: valeur(k), competence: "decomposition", correction: `Un carré a tous ses exposants pairs : on complète les exposants impairs, $k = ${texN(k)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    let a, b;
    do { a = produit(); b = produit(); } while (a === b || pgcdDecomp(a, b) === 1);
    const g = pgcdDecomp(a, b);
    return {
      titre: "PGCD par décomposition",
      enonce: `$a = ${a}$ et $b = ${b}$.`,
      questions: [
        { texte: "Nombre de facteurs premiers distincts de $a$ :", reponse: valeur(decomposer(a).length), competence: "decomposer", correction: `$a = ${texDecomp(decomposer(a))}$.` },
        { texte: "$\\text{PGCD}(a, b) = \\dots$", reponse: valeur(g), competence: "decomposition", correction: `$a = ${texDecomp(decomposer(a))}$, $b = ${texDecomp(decomposer(b))}$ : PGCD $= ${texN(g)}$.` },
        { texte: "Nombre de diviseurs positifs communs à $a$ et $b$ :", reponse: valeur(nbDiviseurs(g)), competence: "decomposition", correction: `Ce sont les diviseurs du PGCD : $${nbDiviseurs(g)}$.` },
        { texte: "$\\dfrac{a}{\\text{PGCD}(a, b)}$ et $\\dfrac{b}{\\text{PGCD}(a, b)}$ sont premiers entre eux :", reponse: vraiFaux(true), competence: "decomposition", correction: `$${a / g}$ et $${b / g}$ n'ont plus de facteur premier commun.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const p = choix([11, 13, 17, 19, 23]), a = choix([2, 3, 5, 6, 7, 10].filter((x) => x % p)), m = entier(5, 40), s = entier(1, p - 2), E = (p - 1) * m + s;
    return {
      titre: "Petit théorème de Fermat",
      enonce: `On cherche le reste de $${a}^{${E}}$ modulo $${p}$.`,
      questions: [
        { texte: `$${p}$ est premier et ne divise pas $${a}$. Reste de $${a}^{${p - 1}}$ modulo $${p}$ :`, reponse: valeur(1), competence: "fermat", correction: "Petit théorème de Fermat." },
        { texte: `Reste de la division de $${E}$ par $${p - 1}$ :`, reponse: valeur(s), competence: "utiliserFermat", correction: `$${E} = ${p - 1} \\times ${m} + ${s}$.` },
        { texte: `Reste de $${a}^{${E}}$ modulo $${p}$ :`, reponse: valeur(puissMod(a, s, p)), competence: "utiliserFermat", correction: `$${a}^{${E}} = \\left(${a}^{${p - 1}}\\right)^{${m}} \\times ${a}^{${s}} \\equiv ${a}^{${s}} \\equiv ${puissMod(a, s, p)}\\ [${p}]$.` },
        { texte: `Reste de $${a}^{${E + 1}}$ modulo $${p}$ :`, reponse: valeur(puissMod(a, s + 1, p)), competence: "utiliserFermat", correction: `On multiplie par $${a}$ : $${puissMod(a, s, p)} \\times ${a} = ${puissMod(a, s, p) * a} \\equiv ${puissMod(a, s + 1, p)}\\ [${p}]$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const p = choix([5, 7]), N = 6 * p, m = entier(2, 6);
    return {
      titre: "Divisibilité par un produit",
      enonce: `On veut montrer que, pour tout entier $n$, $${N}$ divise $n^${p} - n$.`,
      questions: [
        { texte: `$${p}$ divise $n^${p} - n$ pour tout $n$ car :`, reponse: qcmMelange("c'est le petit théorème de Fermat", `$n^${p} - n$ est pair`, `$${p}$ divise $n$`), competence: "fermat", correction: `$${p}$ est premier : $n^${p} \\equiv n\\ [${p}]$.` },
        { texte: `$3$ divise $n^${p} - n$ pour tout $n$ :`, reponse: vraiFaux(true), competence: "fermat", correction: `$n^3 \\equiv n\\ [3]$ (Fermat), donc $n^${p} = ${p === 5 ? "n^3 \\times n^2 \\equiv n^3" : "n^3 \\times n^3 \\times n \\equiv n^3"} \\equiv n\\ [3]$.` },
        { texte: `$2$, $3$ et $${p}$ divisent $n^${p} - n$. Le plus grand entier dont on déduit qu'il divise $n^${p} - n$ :`, reponse: valeur(N), competence: "produit", correction: `$2$, $3$, $${p}$ sont premiers deux à deux distincts : leur produit $${N}$ divise $n^${p} - n$.` },
        { texte: `Vérification pour $n = ${m}$ : $\\dfrac{${m}^${p} - ${m}}{${N}} = \\dots$`, reponse: valeur((m ** p - m) / N), competence: "produit", correction: `$${m}^${p} - ${m} = ${m ** p - m} = ${N} \\times ${(m ** p - m) / N}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
