// Banque d'exercices interactifs : Seconde, Manipuler les nombres réels.
import { entier, entierNonNul, choix, nb, texFrac, frac, pgcd, valeur, fraction, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  ensembles: { libelle: "Ensembles de nombres N, Z, D, Q, R", partie: "Cours", titre: "1. Ensembles de nombres" },
  decimaux: { libelle: "Reconnaître un nombre décimal", partie: "Cours", titre: "2. Nombres décimaux" },
  fractions: { libelle: "Calculer avec des fractions, rationnels", partie: "Cours", titre: "3. Rationnels et irrationnels" },
  intervalles: { libelle: "Intervalles, intersection, réunion", partie: "Cours", titre: "4. Intervalles" },
  absolue: { libelle: "Valeur absolue et distance", partie: "Cours", titre: "5. Valeur absolue et distance" },
  encadrer: { libelle: "Encadrer, arrondir", partie: "Fiches méthodes", titre: "Encadrer un réel à 10" },
  irrationnel: { libelle: "Démontrer qu'un nombre est irrationnel", partie: "Fiches méthodes", titre: "Démontrer qu'un nombre est irrationnel" },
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

const automatismes = [  () => {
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
    const a = entier(-9, 5), b = entier(a + 1, 12), fa = choix([0, 1]), fb = choix([0, 1]);
    const ga = fa ? "\\leqslant" : "<", gb = fb ? "\\leqslant" : "<";
    const bon = `$${fa ? "[" : "]"}${a}\\,;${b}${fb ? "]" : "["}$`;
    return { texte: `L'ensemble des réels $x$ tels que $${a} ${ga} x ${gb} ${b}$ est :`, reponse: qcmMelange(bon, `$${fa ? "]" : "["}${a}\\,;${b}${fb ? "]" : "["}$`, `$${fa ? "[" : "]"}${a}\\,;${b}${fb ? "[" : "]"}$`, `$${fa ? "]" : "["}${a}\\,;${b}${fb ? "[" : "]"}$`), competence: "intervalles", correction: `Un crochet tourné vers le nombre l'inclut : ${bon}.` };
  },
  () => {
    const a = entier(-8, 8), r = entier(1, 6);
    return { texte: `$|x - ${par(a)}| \\leqslant ${r}$ équivaut à $x \\in [m\\,;M]$. Que vaut $M$ ?`, reponse: valeur(a + r), competence: "absolue", correction: `La distance entre $x$ et $${a}$ est au plus $${r}$ : $x \\in [${a - r}\\,;${a + r}]$, donc $M = ${a + r}$.` };
  },
  () => {
    const a = entier(-15, 15), b = entier(-15, 15);
    return { texte: `Quelle est la distance entre les réels $${a}$ et $${b}$ ?`, reponse: valeur(Math.abs(a - b)), competence: "absolue", correction: `$|${a} - ${par(b)}| = |${a - b}| = ${Math.abs(a - b)}$.` };
  },
  () => {
    const x = entier(1000, 99999) / 1000, d = choix([1, 2]);
    return { texte: `Arrondir $${nb(x)}$ à $10^{-${d}}$ près.`, reponse: valeur(Math.round(x * 10 ** d) / 10 ** d), competence: "encadrer", correction: `On regarde le chiffre suivant le ${d === 1 ? "dixième" : "centième"} : l'arrondi est $${nb(Math.round(x * 10 ** d) / 10 ** d)}$.` };
  },  () => {
    const a = entier(-9, 5), b = a + 2 * entier(1, 6);
    return { texte: `L'intervalle $[${a}\\,;${b}]$ est l'ensemble des $x$ tels que $|x - c| \\leqslant r$. Que vaut $c$ ?`, reponse: valeur((a + b) / 2), competence: "absolue", correction: `$c$ est le centre : $\\dfrac{${a} + ${par(b)}}{2} = ${(a + b) / 2}$ (et $r = ${(b - a) / 2}$).` };
  },
  () => {
    const q = choix([3, 7, 9, 11, 13]), p = entier(1, 3 * q); const d = choix([1, 2]);
    const inf = Math.floor((p / q) * 10 ** d) / 10 ** d;
    return { texte: `Encadrement de $\\dfrac{${p}}{${q}}$ à $10^{-${d}}$ près : $a \\leqslant \\dfrac{${p}}{${q}} < a + 10^{-${d}}$, avec $a$ décimal à ${d} chiffre${d > 1 ? "s" : ""} après la virgule. Que vaut $a$ ?`, reponse: valeur(inf), competence: "encadrer", correction: `$\\dfrac{${p}}{${q}} \\approx ${nb(Math.round((p / q) * 1e5) / 1e5)}$, donc $${nb(inf)} \\leqslant \\dfrac{${p}}{${q}} < ${nb(Math.round((inf + 10 ** -d) * 100) / 100)}$.` };
  },
  () => {
    const [e, v, c] = choix([
      ["La somme de deux nombres rationnels est rationnelle.", true, "$\\dfrac{a}{b} + \\dfrac{c}{d} = \\dfrac{ad + bc}{bd}$."],
      ["$\\sqrt{2}$ est un nombre rationnel.", false, "On démontre par l'absurde que $\\sqrt{2}$ ne peut pas s'écrire $\\dfrac{p}{q}$."],
      ["$\\dfrac{1}{3}$ est un nombre décimal.", false, "$\\dfrac{1}{3} = 0{,}333\\dots$ n'a pas un nombre fini de décimales."],
      ["Tout nombre décimal est rationnel.", true, "Un décimal s'écrit $\\dfrac{a}{10^n}$."],
      ["$\\sqrt{16}$ est irrationnel.", false, "$\\sqrt{16} = 4$ est entier."],
      ["Le produit d'un rationnel non nul et d'un irrationnel est irrationnel.", true, "Sinon, en divisant par le rationnel, l'irrationnel serait rationnel."],
    ]);
    return { texte: `Vrai ou faux : ${e}`, reponse: vraiFaux(v), competence: "irrationnel", correction: c };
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
        { texte: "Plus petite solution de $|x - " + par(a) + "| = " + r + "$ :", reponse: valeur(a - r), competence: "absolue", correction: `$x$ est à distance $${r}$ de $${a}$ : $x = ${a} - ${r} = ${a - r}$ ou $x = ${a + r}$.` },
        { texte: "Plus grande solution :", reponse: valeur(a + r), competence: "absolue", correction: `$x = ${a} + ${r} = ${a + r}$.` },
        { texte: `L'ensemble des $x$ tels que $|x - ${par(a)}| < ${r}$ est :`, reponse: qcmMelange(`$]${a - r}\\,;${a + r}[$`, `$[${a - r}\\,;${a + r}]$`, `$]-\\infty\\,;${a - r}[ \\cup ]${a + r}\\,;+\\infty[$`, `$]${-r}\\,;${r}[$`), competence: "absolue", correction: `Les réels à distance strictement inférieure à $${r}$ de $${a}$ : $]${a - r}\\,;${a + r}[$.` },
        { texte: "Centre de cet intervalle :", reponse: valeur(a), competence: "absolue", correction: `Le centre est $${a}$ et le rayon $${r}$.` },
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
        { texte: "Le plus petit ensemble contenant $q$ est :", reponse: qcm(ENS, den[1] ? 2 : 3), competence: "decimaux", correction: den[1] ? `Le dénominateur ne contient que les facteurs $2$ et $5$ : $q = ${nb(p / den[0])}$ est décimal.` : `Le dénominateur contient le facteur $${fq.find((x) => x !== 2 && x !== 5)}$ : $q$ n'est pas décimal, il est rationnel.` },
        { texte: "$q \\times " + den[0] + " = \\dots$", reponse: valeur(p), competence: "fractions", correction: `$\\dfrac{${p}}{${den[0]}} \\times ${den[0]} = ${p}$.` },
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
