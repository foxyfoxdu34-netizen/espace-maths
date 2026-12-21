// Banque d'exercices interactifs : Seconde, Multiples, diviseurs et nombres premiers.
import { entier, choix, pgcd, frac, texFrac, valeur, fraction, qcm, qcmMelange, vraiFaux } from "../outils.js";

const competences = {
  multiples: { libelle: "Multiples et diviseurs d'un entier", partie: "Cours", titre: "2. Multiples et diviseurs" },
  criteres: { libelle: "Critères de divisibilité", partie: "Cours", titre: "2. Multiples et diviseurs" },
  pairImpair: { libelle: "Nombres pairs et impairs, démonstrations", partie: "Cours", titre: "3. Nombres pairs et impairs" },
  premiers: { libelle: "Nombres premiers", partie: "Cours", titre: "4. Nombres premiers" },
  decomposer: { libelle: "Décomposer en produit de facteurs premiers", partie: "Cours", titre: "4. Nombres premiers" },
  irreductible: { libelle: "Rendre une fraction irréductible", partie: "Cours", titre: "5. Fractions irréductibles" },
};

const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const estPremier = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const facteurs = (n) => { const r = []; for (let d = 2; n > 1; d++) while (n % d === 0) { r.push(d); n /= d; } return r; };
const texDecomp = (n) => {
  const f = facteurs(n), c = {};
  for (const p of f) c[p] = (c[p] || 0) + 1;
  return Object.entries(c).map(([p, k]) => (k > 1 ? `${p}^{${k}}` : p)).join(" \\times ");
};
const diviseurs = (n) => { const r = []; for (let d = 1; d <= n; d++) if (n % d === 0) r.push(d); return r; };
const produitPremiers = (k = 3, max = 7) => { let n = 1; for (let i = 0; i < k; i++) n *= choix([2, 2, 3, 3, 5, 7].filter((p) => p <= max)); return n; };

const automatismes = [
  () => {
    const n = entier(30, 300);
    return { texte: `Quel est le reste de la division euclidienne de $${n}$ par $${n % 2 ? 3 : 9}$ ?`, reponse: valeur(n % (n % 2 ? 3 : 9)), competence: "criteres", correction: `$${n} = ${n % 2 ? 3 : 9} \\times ${Math.floor(n / (n % 2 ? 3 : 9))} + ${n % (n % 2 ? 3 : 9)}$.` };
  },
  () => {
    const d = choix([2, 3, 5, 9, 10, 4]);
    const n = choix([true, false]) ? d * entier(12, 150) : d * entier(12, 150) + entier(1, d - 1);
    const regle = { 2: "son chiffre des unités est pair", 3: "la somme de ses chiffres est divisible par 3", 5: "il se termine par 0 ou 5", 9: "la somme de ses chiffres est divisible par 9", 10: "il se termine par 0", 4: "le nombre formé par ses deux derniers chiffres est divisible par 4" }[d];
    return { texte: `$${n}$ est-il divisible par $${d}$ ?`, reponse: qcm(["Oui", "Non"], n % d === 0 ? 0 : 1), competence: "criteres", correction: `Un entier est divisible par $${d}$ si ${regle}. ${n % d === 0 ? `C'est le cas : $${n} = ${d} \\times ${n / d}$.` : `Ce n'est pas le cas (reste $${n % d}$).`}` };
  },
  () => {
    const n = choix([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 60, 72, 84, 90, 96, 100]);
    const D = diviseurs(n);
    return { texte: `Combien l'entier $${n}$ a-t-il de diviseurs positifs ?`, reponse: valeur(D.length), competence: "multiples", correction: `Les diviseurs de $${n}$ sont $${D.join(" ; ")}$ : il y en a $${D.length}$.` };
  },
  () => {
    const n = choix([...PREMIERS.slice(4), ...[21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93]]);
    const p = estPremier(n), f = facteurs(n);
    return { texte: `$${n}$ est-il un nombre premier ?`, reponse: qcm(["Oui", "Non"], p ? 0 : 1), competence: "premiers", correction: p ? `$${n}$ n'est divisible par aucun nombre premier inférieur ou égal à $\\sqrt{${n}} \\approx ${Math.sqrt(n).toFixed(1).replace(".", "{,}")}$ : il est premier.` : `$${n} = ${f[0]} \\times ${n / f[0]}$ : il n'est pas premier.` };
  },
  () => {
    const a = entier(10, 60), b = entier(a + 10, a + 40);
    const P = PREMIERS.filter((p) => p >= a && p <= b);
    return { texte: `Combien y a-t-il de nombres premiers entre $${a}$ et $${b}$ (inclus) ?`, reponse: valeur(P.length), competence: "premiers", correction: P.length ? `Ce sont $${P.join(" ; ")}$.` : "Il n'y en a aucun." };
  },
  () => {
    const n = produitPremiers(entier(3, 5));
    const f = facteurs(n);
    return { texte: `Dans la décomposition de $${n}$ en produit de facteurs premiers, quel est le plus grand facteur premier ?`, reponse: valeur(f[f.length - 1]), competence: "decomposer", correction: `$${n} = ${texDecomp(n)}$.` };
  },
  () => {
    const p = choix([2, 3, 5]), k = entier(2, 5), m = choix([1, 3, 5, 7, 9, 11].filter((x) => x % p !== 0));
    const n = p ** k * m;
    return { texte: `$${n} = ${p}^k \\times ${m}$. Que vaut $k$ ?`, reponse: valeur(k), competence: "decomposer", correction: `$${n} = ${texDecomp(n)}$, donc $k = ${k}$.` };
  },
  () => {
    const g = entier(2, 12); let a, b;
    do { a = entier(2, 15); b = entier(2, 15); } while (pgcd(a, b) !== 1 || a === b);
    return { texte: `Écrire $\\dfrac{${g * a}}{${g * b}}$ sous forme irréductible.`, reponse: fraction(a, b), competence: "irreductible", correction: `$${g * a}$ et $${g * b}$ sont divisibles par $${g}$ : $\\dfrac{${g * a}}{${g * b}} = \\dfrac{${g} \\times ${a}}{${g} \\times ${b}} = ${texFrac(a, b)}$.` };
  },
  () => {
    const a = choix([2, 3, 4, 5, 6, 7, 8, 9, 12, 15]);
    const n = entier(20, 200);
    const k = Math.floor(n / a);
    return { texte: `Combien y a-t-il de multiples de $${a}$ compris entre $1$ et $${n}$ ?`, reponse: valeur(k), competence: "multiples", correction: `Ce sont $${a} \\times 1, ${a} \\times 2, \\dots, ${a} \\times ${k}$ (car $${a} \\times ${k + 1} = ${a * (k + 1)} > ${n}$) : il y en a $${k}$.` };
  },
  () => {
    const [enonce, vrai, corr] = choix([
      ["La somme de deux nombres impairs est paire.", true, "$(2k+1) + (2k'+1) = 2(k + k' + 1)$ est pair."],
      ["La somme de deux nombres pairs est impaire.", false, "$2k + 2k' = 2(k + k')$ est pair."],
      ["Le produit de deux nombres impairs est impair.", true, "$(2k+1)(2k'+1) = 2(2kk' + k + k') + 1$ est impair."],
      ["Le carré d'un nombre pair est pair.", true, "$(2k)^2 = 2 \\times 2k^2$ est pair."],
      ["Le carré d'un nombre impair est pair.", false, "$(2k+1)^2 = 2(2k^2 + 2k) + 1$ est impair."],
      ["La somme de deux entiers consécutifs est toujours impaire.", true, "$n + (n + 1) = 2n + 1$ est impair."],
      ["Le produit de deux entiers consécutifs est toujours impair.", false, "Parmi $n$ et $n + 1$, l'un est pair : le produit est pair."],
      ["Tout nombre premier est impair.", false, "$2$ est premier et pair."],
      ["$1$ est un nombre premier.", false, "Un nombre premier a exactement deux diviseurs : $1$ n'en a qu'un."],
      ["Si $a$ divise $b$ et $b$ divise $c$, alors $a$ divise $c$.", true, "$b = ka$ et $c = k'b$ donnent $c = (kk')a$."],
      ["Si $a$ divise $b$ et $a$ divise $c$, alors $a$ divise $b + c$.", true, "$b = ka$ et $c = k'a$ donnent $b + c = (k + k')a$."],
    ]);
    return { texte: `Vrai ou faux : ${enonce}`, reponse: vraiFaux(vrai), competence: "pairImpair", correction: corr };
  },
  () => {
    const n = choix([36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 400]);
    return { texte: `Pour vérifier si un entier $N$ est premier, il suffit de tester les diviseurs premiers jusqu'à $\\sqrt{N}$. Jusqu'à quel entier faut-il tester pour $N = ${n + 1}$ ?`, reponse: valeur(Math.floor(Math.sqrt(n + 1))), competence: "premiers", correction: `$\\sqrt{${n + 1}} \\approx ${Math.sqrt(n + 1).toFixed(2).replace(".", "{,}")}$ : on teste jusqu'à $${Math.floor(Math.sqrt(n + 1))}$.` };
  },
  () => {
    const a = entier(2, 9), k = entier(2, 9);
    return { texte: `$n$ est un multiple de $${a}$. Le nombre $${k}n$ est-il un multiple de $${a}$ ?`, reponse: qcm(["Oui, toujours", "Non, jamais", "Ça dépend de $n$"], 0), competence: "multiples", correction: `$n = ${a}m$ donc $${k}n = ${a} \\times ${k}m$ est un multiple de $${a}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const n = choix([24, 30, 36, 40, 42, 48, 54, 60, 72, 80, 90]);
    const D = diviseurs(n);
    return {
      titre: "Liste des diviseurs",
      enonce: `On cherche les diviseurs positifs de $${n}$.`,
      questions: [
        { texte: `Combien $${n}$ a-t-il de diviseurs positifs ?`, reponse: valeur(D.length), competence: "multiples", correction: `On les cherche par paires : $${D.slice(0, Math.ceil(D.length / 2)).map((d) => `${d} \\times ${n / d}`).join(" ; ")}$. Il y en a $${D.length}$.` },
        { texte: "Somme de tous ces diviseurs :", reponse: valeur(D.reduce((s, d) => s + d, 0)), competence: "multiples", correction: `$${D.join(" + ")} = ${D.reduce((s, d) => s + d, 0)}$.` },
        { texte: `Plus grand diviseur de $${n}$ différent de $${n}$ :`, reponse: valeur(D[D.length - 2]), competence: "multiples", correction: `C'est $${n} \\div ${n / D[D.length - 2]} = ${D[D.length - 2]}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const n = entier(100, 999) * 10 + choix([0, 2, 5, 4, 3, 6]);
    const s = String(n).split("").reduce((t, c) => t + Number(c), 0);
    return {
      titre: "Critères de divisibilité",
      enonce: `On considère l'entier $N = ${n}$.`,
      questions: [
        { texte: "Somme des chiffres de $N$ :", reponse: valeur(s), competence: "criteres", correction: `$${String(n).split("").join(" + ")} = ${s}$.` },
        { texte: "$N$ est-il divisible par $3$ ?", reponse: qcm(["Oui", "Non"], s % 3 === 0 ? 0 : 1), competence: "criteres", correction: `$${s}$ ${s % 3 === 0 ? "est" : "n'est pas"} divisible par $3$.` },
        { texte: "$N$ est-il divisible par $5$ ?", reponse: qcm(["Oui", "Non"], n % 5 === 0 ? 0 : 1), competence: "criteres", correction: `Le chiffre des unités est $${n % 10}$.` },
        { texte: "$N$ est-il divisible par $6$ ?", reponse: qcm(["Oui", "Non"], n % 6 === 0 ? 0 : 1), competence: "criteres", correction: `Divisible par $6$ = divisible par $2$ et par $3$ : ${n % 6 === 0 ? "c'est le cas" : "ce n'est pas le cas"}.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = produitPremiers(entier(4, 6));
    const f = facteurs(n);
    return {
      titre: "Décomposer un entier",
      enonce: `On décompose $${n}$ en produit de facteurs premiers.`,
      questions: [
        { texte: "Combien de fois le facteur $2$ apparaît-il ?", reponse: valeur(f.filter((p) => p === 2).length), competence: "decomposer", correction: `$${n} = ${texDecomp(n)}$.` },
        { texte: "Combien de fois le facteur $3$ apparaît-il ?", reponse: valeur(f.filter((p) => p === 3).length), competence: "decomposer", correction: `$${n} = ${texDecomp(n)}$.` },
        { texte: "Plus grand facteur premier :", reponse: valeur(f[f.length - 1]), competence: "decomposer", correction: `$${n} = ${texDecomp(n)}$.` },
        { texte: `$${n}$ est-il un carré parfait ?`, reponse: qcm(["Oui", "Non"], Number.isInteger(Math.sqrt(n)) ? 0 : 1), competence: "decomposer", correction: `Un entier est un carré parfait si tous les exposants de sa décomposition sont pairs : ${Number.isInteger(Math.sqrt(n)) ? `c'est le cas, $${n} = ${Math.sqrt(n)}^2$` : "ce n'est pas le cas"}.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    let a, b; do { a = produitPremiers(entier(2, 4)); b = produitPremiers(entier(2, 4)); } while (a === b || pgcd(a, b) === 1);
    const g = pgcd(a, b), f = frac(a, b);
    return {
      titre: "Simplifier une fraction",
      enonce: `On veut rendre irréductible $\\dfrac{${a}}{${b}}$. On a $${a} = ${texDecomp(a)}$ et $${b} = ${texDecomp(b)}$.`,
      questions: [
        { texte: "Plus grand diviseur commun de $" + a + "$ et $" + b + "$ :", reponse: valeur(g), competence: "decomposer", correction: `On garde les facteurs communs : $${g}$${g > 1 ? ` $= ${texDecomp(g)}$` : ""}.` },
        { texte: "Fraction irréductible :", reponse: fraction(a, b), competence: "irreductible", correction: `On divise numérateur et dénominateur par $${g}$ : $${texFrac(a, b)}$.` },
        { texte: "Numérateur de la fraction irréductible :", reponse: valeur(f.p), competence: "irreductible", correction: `$${a} \\div ${g} = ${f.p}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = choix([6, 8, 9, 10, 12, 15]), b = choix([4, 6, 10, 14, 15, 21].filter((x) => x !== a));
    const g = pgcd(a, b), m = a * b / g;
    return {
      titre: "Deux phares",
      enonce: `Un phare s'allume toutes les $${a}$ secondes, un autre toutes les $${b}$ secondes. Ils s'allument ensemble à l'instant $0$.`,
      questions: [
        { texte: "Au bout de combien de secondes s'allumeront-ils de nouveau ensemble ?", reponse: valeur(m), competence: "multiples", correction: `On cherche le plus petit multiple commun non nul de $${a}$ et $${b}$ : $${texDecomp(a)}$ et $${texDecomp(b)}$ donnent $${m}$.` },
        { texte: "Combien de fois s'allument-ils ensemble pendant une heure (instant 0 compris) ?", reponse: valeur(Math.floor(3600 / m) + 1), competence: "multiples", correction: `Aux multiples de $${m}$ entre $0$ et $3600$ : $\\left\\lfloor ${3600} / ${m} \\right\\rfloor + 1 = ${Math.floor(3600 / m) + 1}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const n = entier(3, 30);
    return {
      titre: "Somme de trois entiers consécutifs",
      enonce: `On note $S$ la somme de trois entiers consécutifs $n$, $n + 1$, $n + 2$.`,
      questions: [
        { texte: `Pour $n = ${n}$, $S = \\dots$`, reponse: valeur(3 * n + 3), competence: "pairImpair", correction: `$${n} + ${n + 1} + ${n + 2} = ${3 * n + 3}$.` },
        { texte: "En général, $S = 3 \\times (\\dots)$ :", reponse: { type: "expr", attendu: "n+1", tex: "n + 1", lettres: ["n"] }, competence: "pairImpair", correction: "$S = 3n + 3 = 3(n + 1)$." },
        { texte: "Conclusion : $S$ est toujours un multiple de", reponse: valeur(3), competence: "pairImpair", correction: "$S = 3(n + 1)$ avec $n + 1$ entier : $S$ est un multiple de $3$." },
        { texte: "$S$ est-il toujours pair ?", reponse: qcm(["Oui", "Non"], 1), competence: "pairImpair", correction: "Pour $n = 1$, $S = 6$ ; pour $n = 2$, $S = 9$ : pas toujours." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = choix([84, 90, 96, 108, 120, 126, 144, 150, 168, 180]), b = choix([60, 72, 75, 98, 105, 132, 135, 140].filter((x) => pgcd(x, a) > 4));
    const g = pgcd(a, b);
    return {
      titre: "Bouquets identiques",
      enonce: `Un fleuriste a $${a}$ roses et $${b}$ tulipes. Il veut faire le plus grand nombre de bouquets identiques en utilisant toutes les fleurs.`,
      questions: [
        { texte: "Nombre de bouquets :", reponse: valeur(g), competence: "decomposer", correction: `C'est le plus grand diviseur commun : $${a} = ${texDecomp(a)}$, $${b} = ${texDecomp(b)}$, d'où $${g}$.` },
        { texte: "Nombre de roses par bouquet :", reponse: valeur(a / g), competence: "multiples", correction: `$${a} \\div ${g} = ${a / g}$.` },
        { texte: "Nombre de tulipes par bouquet :", reponse: valeur(b / g), competence: "multiples", correction: `$${b} \\div ${g} = ${b / g}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(2, 9);
    return {
      titre: "Carré d'un entier impair",
      enonce: `Soit $n = 2k + 1$ un entier impair ($k$ entier).`,
      questions: [
        { texte: "Développer $n^2$ :", reponse: { type: "expr", attendu: "4*k^2+4*k+1", tex: "4k^2 + 4k + 1", lettres: ["k"] }, competence: "pairImpair", correction: "$(2k + 1)^2 = 4k^2 + 4k + 1$." },
        { texte: "$n^2 - 1 = 4 \\times (\\dots)$ :", reponse: { type: "expr", attendu: "k^2+k", tex: "k^2 + k", lettres: ["k"] }, competence: "pairImpair", correction: "$n^2 - 1 = 4k^2 + 4k = 4(k^2 + k)$." },
        { texte: `Pour $k = ${k}$, $\\dfrac{n^2 - 1}{8} = \\dots$`, reponse: valeur(((2 * k + 1) ** 2 - 1) / 8), competence: "pairImpair", correction: `$n = ${2 * k + 1}$, $n^2 - 1 = ${(2 * k + 1) ** 2 - 1} = 8 \\times ${((2 * k + 1) ** 2 - 1) / 8}$.` },
        { texte: "$k^2 + k = k(k + 1)$ est toujours :", reponse: qcm(["pair", "impair", "premier"], 0), competence: "pairImpair", correction: "Produit de deux entiers consécutifs : l'un est pair. Donc $n^2 - 1$ est un multiple de $8$." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const p = choix([11, 13, 17, 19, 23]), q = choix([29, 31, 37, 41, 43]);
    const n = p * q;
    return {
      titre: "Premier ou pas ?",
      enonce: `On veut savoir si $N = ${n}$ est premier.`,
      questions: [
        { texte: "Partie entière de $\\sqrt{N}$ :", reponse: valeur(Math.floor(Math.sqrt(n))), competence: "premiers", correction: `$\\sqrt{${n}} \\approx ${Math.sqrt(n).toFixed(2).replace(".", "{,}")}$.` },
        { texte: "Plus petit diviseur premier de $N$ :", reponse: valeur(p), competence: "premiers", correction: `On teste $2, 3, 5, 7, \\dots$ : $${n} = ${p} \\times ${q}$.` },
        { texte: `$N$ est-il premier ?`, reponse: qcm(["Oui", "Non"], 1), competence: "premiers", correction: `$${n} = ${p} \\times ${q}$.` },
        { texte: "Nombre de diviseurs positifs de $N$ :", reponse: valeur(4), competence: "decomposer", correction: `$1$, $${p}$, $${q}$ et $${n}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
