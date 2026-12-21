// Banque d'exercices interactifs : Seconde, Manipuler les nombres réels.
import { entier, entierNonNul, choix, nb, texFrac, frac, pgcd, valeur, fraction, expr, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  ensembles: { libelle: "Ensembles de nombres N, Z, D, Q, R", partie: "Cours", titre: "T-ensembles" },
  intervalles: { libelle: "Intervalles, inégalités, valeur absolue", partie: "Cours", titre: "T-intervalles" },
  fractions: { libelle: "Calculer avec des fractions", partie: "Fiches méthodes", titre: "T-fractions" },
  puissances: { libelle: "Règles de calcul sur les puissances", partie: "Cours", titre: "T-puissances" },
  racines: { libelle: "Calculer avec des racines carrées", partie: "Cours", titre: "T-racines" },
  encadrer: { libelle: "Encadrer, arrondir, écriture scientifique", partie: "Fiches méthodes", titre: "T-encadrer" },
};

const ENS = ["$\\mathbb{N}$", "$\\mathbb{Z}$", "$\\mathbb{D}$", "$\\mathbb{Q}$", "$\\mathbb{R}$"];
const NOMS_ENS = ["entiers naturels", "entiers relatifs", "décimaux", "rationnels", "réels"];
// Nombres et plus petit ensemble qui les contient (indice dans ENS)
const NOMBRES = [
  () => { const n = entier(2, 30); return [`${n}`, 0, `$${n}$ est un entier positif.`]; },
  () => { const n = entier(2, 6); return [`\\sqrt{${n * n}}`, 0, `$\\sqrt{${n * n}} = ${n}$ est un entier naturel.`]; },
  () => { const n = entier(2, 30); return [`-${n}`, 1, `$-${n}$ est un entier négatif.`]; },
  () => { const n = entier(2, 6), k = entier(2, 5); return [`-\\dfrac{${n * k}}{${k}}`, 1, `$-\\dfrac{${n * k}}{${k}} = -${n}$ est un entier relatif, pas naturel.`]; },
  () => { const d = choix([2, 4, 5, 8, 20, 25]), p = entier(1, 30); const f = frac(p, d); if (f.q === 1) return [`${p / d}`, 0, `$${p / d}$ est un entier naturel.`]; return [`\\dfrac{${f.p}}{${f.q}}`, 2, `$\\dfrac{${f.p}}{${f.q}} = ${nb(f.p / f.q)}$ est décimal, mais pas entier.`]; },
  () => { const x = entier(11, 999) / choix([10, 100]); return Number.isInteger(x) ? [`${x}`, 0, `$${x}$ est entier.`] : [nb(-x), 2, `$${nb(-x)}$ a un nombre fini de chiffres après la virgule : il est décimal, pas entier.`]; },
  () => { const q = choix([3, 6, 7, 9, 11, 12]), p = entier(1, 20); const f = frac(p, q); if (f.q === 1 || [1, 2, 4, 5, 8].includes(f.q)) return [`\\dfrac{${p}}{${q}}`, f.q === 1 ? 0 : 2, `$\\dfrac{${p}}{${q}} = ${nb(p / q)}$.`]; return [`\\dfrac{${f.p}}{${f.q}}`, 3, `$\\dfrac{${f.p}}{${f.q}}$ est irréductible et son dénominateur a un facteur premier autre que $2$ et $5$ : il n'est pas décimal, il est rationnel.`]; },
  () => { const n = choix([2, 3, 5, 6, 7, 10]); return [`\\sqrt{${n}}`, 4, `$\\sqrt{${n}}$ est irrationnel ($${n}$ n'est pas un carré parfait).`]; },
  () => [`\\pi`, 4, "$\\pi$ est irrationnel."],
];

const automatismes = [
  () => {
    const [t, i, c] = choix(NOMBRES)();
    return { texte: `Quel est le plus petit ensemble de nombres qui contient $${t}$ ?`, reponse: qcm(ENS, i), competence: "ensembles", correction: `${c} Il appartient à ${ENS[i]}, l'ensemble des ${NOMS_ENS[i]}.` };
  },
  () => {
    const b = entier(2, 9), d = entier(2, 9), a = entierNonNul(-9, 9), c = entierNonNul(-9, 9);
    return { texte: `Calculer $\\dfrac{${a}}{${b}} + \\dfrac{${c}}{${d}}$ (résultat sous forme irréductible).`, reponse: fraction(a * d + c * b, b * d), competence: "fractions", correction: `$\\dfrac{${a} \\times ${d} + ${par(c)} \\times ${b}}{${b} \\times ${d}} = \\dfrac{${a * d + c * b}}{${b * d}} = ${texFrac(a * d + c * b, b * d)}$.` };
  },
  () => {
    const a = entierNonNul(-9, 9), b = entier(2, 9), c = entierNonNul(-9, 9), d = entier(2, 9);
    return { texte: `Calculer $\\dfrac{${a}}{${b}} \\times \\dfrac{${c}}{${d}}$.`, reponse: fraction(a * c, b * d), competence: "fractions", correction: `On multiplie numérateurs et dénominateurs : $\\dfrac{${a * c}}{${b * d}} = ${texFrac(a * c, b * d)}$.` };
  },
  () => {
    const a = entierNonNul(-9, 9), b = entier(2, 9), c = entier(1, 9), d = choix([2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== c));
    return { texte: `Calculer $\\dfrac{${a}}{${b}} \\div \\dfrac{${c}}{${d}}$.`, reponse: fraction(a * d, b * c), competence: "fractions", correction: `Diviser, c'est multiplier par l'inverse : $\\dfrac{${a}}{${b}} \\times \\dfrac{${d}}{${c}} = \\dfrac{${a * d}}{${b * c}} = ${texFrac(a * d, b * c)}$.` };
  },
  () => {
    const a = choix([2, 3, 5, 7]), m = entierNonNul(-6, 9), n = entierNonNul(-6, 9), p = entierNonNul(-5, 5);
    return { texte: `Écrire $\\dfrac{${a}^{${m}} \\times ${a}^{${n}}}{${a}^{${p}}}$ sous la forme $${a}^k$. Que vaut $k$ ?`, reponse: valeur(m + n - p), competence: "puissances", correction: `$a^m \\times a^n = a^{m+n}$ et $\\dfrac{a^m}{a^p} = a^{m-p}$ : $k = ${m} + ${par(n)} - ${par(p)} = ${m + n - p}$.` };
  },
  () => {
    const a = choix([2, 3, 10]), m = choix([-4, -3, -2, 2, 3, 4, 5]), n = choix([-3, -2, 2, 3, 4]);
    return { texte: `Écrire $\\left(${a}^{${m}}\\right)^{${n}}$ sous la forme $${a}^k$. Que vaut $k$ ?`, reponse: valeur(m * n), competence: "puissances", correction: `$(a^m)^n = a^{m \\times n}$ : $k = ${m} \\times ${par(n)} = ${m * n}$.` };
  },
  () => {
    const a = entier(2, 5), b = entier(2, 5), n = entier(2, 4);
    return { texte: `Calculer $${a}^{${n}} \\times ${b}^{${n}}$ sans calculatrice.`, reponse: valeur((a * b) ** n), competence: "puissances", correction: `$a^n \\times b^n = (ab)^n = ${a * b}^{${n}} = ${(a * b) ** n}$.` };
  },
  () => {
    const m = entier(100, 999), e = entier(-7, 8);
    const x = (m / 100) * 10 ** e;
    const ecrit = e >= 0 ? nb(Math.round(x)) : nb(Number(x.toFixed(9 - e > 20 ? 20 : -e + 2)));
    return { texte: `L'écriture scientifique de $${ecrit.replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1\\,")}$ est $${nb(m / 100)} \\times 10^n$. Que vaut $n$ ?`, reponse: valeur(e), competence: "encadrer", correction: `On décale la virgule pour avoir un seul chiffre non nul avant elle : $${nb(m / 100)} \\times 10^{${e}}$.` };
  },
  () => {
    const a = choix([2, 3, 5, 6, 7]), k = entier(2, 6);
    return { texte: `Écrire $\\sqrt{${k * k * a}}$ sous la forme $a\\sqrt{${a}}$. Que vaut $a$ ?`, reponse: valeur(k), competence: "racines", correction: `$\\sqrt{${k * k * a}} = \\sqrt{${k * k} \\times ${a}} = \\sqrt{${k * k}} \\times \\sqrt{${a}} = ${k}\\sqrt{${a}}$.` };
  },
  () => {
    const a = choix([2, 3, 5, 6, 7]), k = entier(2, 5);
    return { texte: `Calculer $\\sqrt{${a}} \\times \\sqrt{${a * k * k}}$.`, reponse: valeur(a * k), competence: "racines", correction: `$\\sqrt{${a}} \\times \\sqrt{${a * k * k}} = \\sqrt{${a * a * k * k}} = ${a * k}$.` };
  },
  () => {
    const a = entier(1, 9), b = choix([2, 3, 5, 6, 7, 10, 11]);
    return { texte: `Calculer $\\left(${a} + \\sqrt{${b}}\\right)\\left(${a} - \\sqrt{${b}}\\right)$.`, reponse: valeur(a * a - b), competence: "racines", correction: `$(a + b)(a - b) = a^2 - b^2$ : $${a}^2 - \\sqrt{${b}}^2 = ${a * a} - ${b} = ${a * a - b}$.` };
  },
  () => {
    const a = choix([4, 9, 16, 25]), b = choix([9, 16, 36, 64].filter((v) => v !== a));
    return { texte: `Vrai ou faux : $\\sqrt{${a} + ${b}} = \\sqrt{${a}} + \\sqrt{${b}}$.`, reponse: vraiFaux(false), competence: "racines", correction: `$\\sqrt{${a + b}} ${Number.isInteger(Math.sqrt(a + b)) ? `= ${Math.sqrt(a + b)}` : ""}$ alors que $\\sqrt{${a}} + \\sqrt{${b}} = ${Math.sqrt(a) + Math.sqrt(b)}$ : la racine d'une somme n'est pas la somme des racines.` };
  },
  () => {
    const a = entier(-9, 5), b = entier(a + 1, 12), fa = choix([0, 1]), fb = choix([0, 1]);
    const ga = fa ? "\\leqslant" : "<", gb = fb ? "\\leqslant" : "<";
    const bon = `$${fa ? "[" : "]"}${a}\\,;${b}${fb ? "]" : "["}$`;
    return { texte: `L'ensemble des réels $x$ tels que $${a} ${ga} x ${gb} ${b}$ est :`, reponse: qcmMelange(bon, `$${fa ? "]" : "["}${a}\\,;${b}${fb ? "]" : "["}$`, `$${fa ? "[" : "]"}${a}\\,;${b}${fb ? "[" : "]"}$`, `$${fa ? "]" : "["}${a}\\,;${b}${fb ? "[" : "]"}$`), competence: "intervalles", correction: `Un crochet tourné vers le nombre l'inclut : ${bon}.` };
  },
  () => {
    const a = entier(-8, 8), r = entier(1, 6);
    return { texte: `$|x - ${par(a)}| \\leqslant ${r}$ équivaut à $x \\in [m\\,;M]$. Que vaut $M$ ?`, reponse: valeur(a + r), competence: "intervalles", correction: `La distance entre $x$ et $${a}$ est au plus $${r}$ : $x \\in [${a - r}\\,;${a + r}]$, donc $M = ${a + r}$.` };
  },
  () => {
    const a = entier(-15, 15), b = entier(-15, 15);
    return { texte: `Quelle est la distance entre les réels $${a}$ et $${b}$ ?`, reponse: valeur(Math.abs(a - b)), competence: "intervalles", correction: `$|${a} - ${par(b)}| = |${a - b}| = ${Math.abs(a - b)}$.` };
  },
  () => {
    const x = entier(1000, 99999) / 1000, d = choix([1, 2]);
    return { texte: `Arrondir $${nb(x)}$ à $10^{-${d}}$ près.`, reponse: valeur(Math.round(x * 10 ** d) / 10 ** d), competence: "encadrer", correction: `On regarde le chiffre suivant le ${d === 1 ? "dixième" : "centième"} : l'arrondi est $${nb(Math.round(x * 10 ** d) / 10 ** d)}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const b = entier(2, 6), d = b * entier(2, 3), a = entier(1, 9), c = entier(1, 9), e = entier(2, 5);
    return {
      titre: "Calculs avec des fractions",
      enonce: `On pose $A = \\dfrac{${a}}{${b}} + \\dfrac{${c}}{${d}}$ et $B = \\dfrac{${a}}{${b}} - \\dfrac{${c}}{${d}}$.`,
      questions: [
        { texte: "$A = \\dots$ (forme irréductible)", reponse: fraction(a * d / b + c, d), competence: "fractions", correction: `Dénominateur commun $${d}$ : $A = \\dfrac{${a * d / b}}{${d}} + \\dfrac{${c}}{${d}} = ${texFrac(a * d / b + c, d)}$.` },
        { texte: "$B = \\dots$", reponse: fraction(a * d / b - c, d), competence: "fractions", correction: `$B = \\dfrac{${a * d / b} - ${c}}{${d}} = ${texFrac(a * d / b - c, d)}$.` },
        { texte: `$${e} \\times A = \\dots$`, reponse: fraction(e * (a * d / b + c), d), competence: "fractions", correction: `$${e} \\times ${texFrac(a * d / b + c, d)} = ${texFrac(e * (a * d / b + c), d)}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const a = choix([2, 3, 5]), m = entier(2, 6), n = entier(-4, 4), p = entier(1, 4);
    return {
      titre: "Puissances d'un même nombre",
      enonce: `On écrit chaque nombre sous la forme $${a}^k$.`,
      questions: [
        { texte: `$${a}^{${m}} \\times ${a}^{${n}} = ${a}^k$ : $k = \\dots$`, reponse: valeur(m + n), competence: "puissances", correction: `$k = ${m} + ${par(n)} = ${m + n}$.` },
        { texte: `$\\dfrac{${a}^{${m}}}{${a}^{${n}}} = ${a}^k$ : $k = \\dots$`, reponse: valeur(m - n), competence: "puissances", correction: `$k = ${m} - ${par(n)} = ${m - n}$.` },
        { texte: `$\\left(${a}^{${m}}\\right)^{${p}} = ${a}^k$ : $k = \\dots$`, reponse: valeur(m * p), competence: "puissances", correction: `$k = ${m} \\times ${p} = ${m * p}$.` },
        { texte: `$\\dfrac{1}{${a}^{${p}}} = ${a}^k$ : $k = \\dots$`, reponse: valeur(-p), competence: "puissances", correction: `$\\dfrac{1}{a^p} = a^{-p}$ : $k = ${-p}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const r = choix([2, 3, 5]), a = entier(2, 4), b = entier(2, 5), c = entier(2, 4);
    const A = a * a * r, B = b * b * r, C = c * c * r;
    return {
      titre: "Simplifier des racines carrées",
      enonce: `On pose $E = \\sqrt{${A}} + \\sqrt{${B}} - \\sqrt{${C}}$.`,
      questions: [
        { texte: `$\\sqrt{${A}} = a\\sqrt{${r}}$ avec $a = \\dots$`, reponse: valeur(a), competence: "racines", correction: `$\\sqrt{${A}} = \\sqrt{${a * a}}\\sqrt{${r}} = ${a}\\sqrt{${r}}$.` },
        { texte: `$\\sqrt{${B}} = b\\sqrt{${r}}$ avec $b = \\dots$`, reponse: valeur(b), competence: "racines", correction: `$\\sqrt{${B}} = \\sqrt{${b * b}}\\sqrt{${r}} = ${b}\\sqrt{${r}}$.` },
        { texte: `$E = k\\sqrt{${r}}$ avec $k = \\dots$`, reponse: valeur(a + b - c), competence: "racines", correction: `$\\sqrt{${C}} = ${c}\\sqrt{${r}}$, donc $E = (${a} + ${b} - ${c})\\sqrt{${r}} = ${a + b - c}\\sqrt{${r}}$.` },
        { texte: "$E^2 = \\dots$", reponse: valeur((a + b - c) ** 2 * r), competence: "racines", correction: `$E^2 = ${par(a + b - c)}^2 \\times ${r} = ${(a + b - c) ** 2 * r}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(-8, 0), b = entier(2, 9), c = entier(a + 1, b - 1), d = entier(b + 1, 14);
    return {
      titre: "Intersection et réunion d'intervalles",
      enonce: `On considère $I = [${a}\\,;${b}]$ et $J = ]${c}\\,;${d}]$.`,
      questions: [
        { texte: "$I \\cap J$ est :", reponse: qcmMelange(`$]${c}\\,;${b}]$`, `$[${c}\\,;${b}]$`, `$[${a}\\,;${d}]$`, `$]${c}\\,;${b}[$`), competence: "intervalles", correction: `Les réels communs aux deux intervalles : $I \\cap J = ]${c}\\,;${b}]$.` },
        { texte: "$I \\cup J$ est :", reponse: qcmMelange(`$[${a}\\,;${d}]$`, `$]${c}\\,;${b}]$`, `$[${a}\\,;${d}[$`, `$]${a}\\,;${d}]$`), competence: "intervalles", correction: `Les deux intervalles se chevauchent : $I \\cup J = [${a}\\,;${d}]$.` },
        { texte: `Combien d'entiers relatifs appartiennent à $I \\cap J$ ?`, reponse: valeur(b - c), competence: "ensembles", correction: `Ce sont les entiers de $${c + 1}$ à $${b}$ : il y en a $${b - c}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entier(-6, 6), r = entier(1, 7);
    return {
      titre: "Valeur absolue et distance",
      enonce: `On cherche les réels $x$ tels que $|x - ${par(a)}| = ${r}$, puis tels que $|x - ${par(a)}| < ${r}$.`,
      questions: [
        { texte: "Plus petite solution de $|x - " + par(a) + "| = " + r + "$ :", reponse: valeur(a - r), competence: "intervalles", correction: `$x$ est à distance $${r}$ de $${a}$ : $x = ${a} - ${r} = ${a - r}$ ou $x = ${a + r}$.` },
        { texte: "Plus grande solution :", reponse: valeur(a + r), competence: "intervalles", correction: `$x = ${a} + ${r} = ${a + r}$.` },
        { texte: `L'ensemble des $x$ tels que $|x - ${par(a)}| < ${r}$ est :`, reponse: qcmMelange(`$]${a - r}\\,;${a + r}[$`, `$[${a - r}\\,;${a + r}]$`, `$]-\\infty\\,;${a - r}[ \\cup ]${a + r}\\,;+\\infty[$`, `$]${-r}\\,;${r}[$`), competence: "intervalles", correction: `Les réels à distance strictement inférieure à $${r}$ de $${a}$ : $]${a - r}\\,;${a + r}[$.` },
        { texte: "Centre de cet intervalle :", reponse: valeur(a), competence: "intervalles", correction: `Le centre est $${a}$ et le rayon $${r}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m1 = entier(11, 99) / 10, e1 = entier(3, 9), m2 = entier(11, 99) / 10, e2 = entier(-9, -2);
    const p = m1 * m2, sh = p >= 10 ? 1 : 0;
    return {
      titre: "Écriture scientifique d'un produit",
      enonce: `On pose $A = ${nb(m1)} \\times 10^{${e1}}$ et $B = ${nb(m2)} \\times 10^{${e2}}$.`,
      questions: [
        { texte: "$A \\times B = c \\times 10^n$ avec $1 \\leqslant c < 10$. Que vaut $c$ ?", reponse: valeur(Math.round(p / 10 ** sh * 1e6) / 1e6), competence: "encadrer", correction: `$${nb(m1)} \\times ${nb(m2)} = ${nb(p)}$${sh ? ` $= ${nb(p / 10)} \\times 10$` : ""}.` },
        { texte: "Que vaut $n$ ?", reponse: valeur(e1 + e2 + sh), competence: "puissances", correction: `$10^{${e1}} \\times 10^{${e2}}${sh ? " \\times 10" : ""} = 10^{${e1 + e2 + sh}}$.` },
        { texte: "Ordre de grandeur de $A$ : $10^k$ avec $k = \\dots$", reponse: valeur(m1 >= 5 ? e1 + 1 : e1), competence: "encadrer", correction: `$${nb(m1)}$ ${m1 >= 5 ? "est plus proche de $10$ que de $1$" : "est plus proche de $1$ que de $10$"} : $A \\approx 10^{${m1 >= 5 ? e1 + 1 : e1}}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const den = choix([[8, true], [20, true], [40, true], [12, false], [15, false], [14, false], [25, true], [30, false]]);
    let p; do p = entier(1, den[0] * 2); while (pgcd(p, den[0]) !== 1);
    const f = frac(p, den[0]);
    const facteurs = (n) => { const r = []; for (let d = 2; n > 1; d++) while (n % d === 0) { r.push(d); n /= d; } return r; };
    const fq = facteurs(f.q);
    return {
      titre: "Décimal ou non ?",
      enonce: `On considère le nombre $q = \\dfrac{${p}}{${den[0]}}$.`,
      questions: [
        { texte: "$q$ est-il irréductible ?", reponse: vraiFaux(true), competence: "fractions", correction: `$\\mathrm{PGCD}(${p}\\,;${den[0]}) = 1$ : la fraction est irréductible.` },
        { texte: "Plus grand facteur premier du dénominateur :", reponse: valeur(Math.max(...fq)), competence: "ensembles", correction: `$${f.q} = ${fq.join(" \\times ")}$.` },
        { texte: "Le plus petit ensemble contenant $q$ est :", reponse: qcm(ENS, den[1] ? 2 : 3), competence: "ensembles", correction: den[1] ? `Le dénominateur ne contient que les facteurs $2$ et $5$ : $q = ${nb(p / den[0])}$ est décimal.` : `Le dénominateur contient le facteur $${fq.find((x) => x !== 2 && x !== 5)}$ : $q$ n'est pas décimal, il est rationnel.` },
        { texte: "$q \\times " + den[0] + " = \\dots$", reponse: valeur(p), competence: "fractions", correction: `$\\dfrac{${p}}{${den[0]}} \\times ${den[0]} = ${p}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = choix([2, 3, 5]), b = entier(1, 5);
    return {
      titre: "Quotient avec une racine au dénominateur",
      enonce: `On veut écrire $\\dfrac{${b}}{\\sqrt{${a}}}$ et $\\dfrac{1}{\\sqrt{${a}} + 1}$ sans racine au dénominateur.`,
      questions: [
        { texte: `$\\dfrac{${b}}{\\sqrt{${a}}} = \\dfrac{${b}\\sqrt{${a}}}{d}$ avec $d = \\dots$`, reponse: valeur(a), competence: "racines", correction: `On multiplie en haut et en bas par $\\sqrt{${a}}$ : $\\sqrt{${a}}^2 = ${a}$.` },
        { texte: `$\\left(\\sqrt{${a}} + 1\\right)\\left(\\sqrt{${a}} - 1\\right) = \\dots$`, reponse: valeur(a - 1), competence: "racines", correction: `$\\sqrt{${a}}^2 - 1^2 = ${a - 1}$.` },
        { texte: `$\\dfrac{1}{\\sqrt{${a}} + 1} = \\dots$`, reponse: expr(`(sqrt(${a})-1)/${a - 1}`, a - 1 === 1 ? `\\sqrt{${a}} - 1` : `\\dfrac{\\sqrt{${a}} - 1}{${a - 1}}`), competence: "racines", correction: `On multiplie par $\\sqrt{${a}} - 1$ : $\\dfrac{\\sqrt{${a}} - 1}{${a - 1}}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const k = entier(2, 5), c = entier(1, 9);
    return {
      titre: "Encadrer à partir d'un encadrement",
      enonce: `On sait que $1{,}414 < \\sqrt{2} < 1{,}415$. On pose $A = ${k}\\sqrt{2} - ${c}$ et $B = \\dfrac{1}{\\sqrt{2}}$.`,
      questions: [
        { texte: "Borne inférieure de l'encadrement obtenu pour $A$ :", reponse: valeur(Math.round((k * 1.414 - c) * 1000) / 1000), competence: "encadrer", correction: `On multiplie par $${k} > 0$ puis on retranche $${c}$ : $${nb(k * 1.414 - c)} < A$.` },
        { texte: "Borne supérieure pour $A$ :", reponse: valeur(Math.round((k * 1.415 - c) * 1000) / 1000), competence: "encadrer", correction: `$A < ${k} \\times 1{,}415 - ${c} = ${nb(k * 1.415 - c)}$.` },
        { texte: "Amplitude de cet encadrement de $A$ :", reponse: valeur(k / 1000), competence: "encadrer", correction: `$${nb(k * 1.415 - c)} - ${par(k * 1.414 - c)} = ${nb(k / 1000)}$ : l'amplitude est multipliée par $${k}$.` },
        { texte: "En passant à l'inverse, on obtient $B$ :", reponse: qcmMelange("$\\dfrac{1}{1{,}415} < B < \\dfrac{1}{1{,}414}$", "$\\dfrac{1}{1{,}414} < B < \\dfrac{1}{1{,}415}$", "$1{,}414 < B < 1{,}415$", "$-1{,}415 < B < -1{,}414$"), competence: "intervalles", correction: "La fonction inverse est décroissante sur $]0\\,;+\\infty[$ : elle renverse l'ordre." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
