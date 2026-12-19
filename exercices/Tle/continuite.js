// Banque d'exercices interactifs : Terminale, Continuité des fonctions.
import { entier, entierNonNul, choix, nb, texSomme, txtSomme, expr, valeur, approx, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  continuite: { libelle: "Continuité en un point, sur un intervalle", partie: "Cours", titre: "1. Continuité" },
  suite: { libelle: "Image d'une suite convergente", partie: "Cours", titre: "2. Image d'une suite" },
  tvi: { libelle: "Théorème des valeurs intermédiaires", partie: "Cours", titre: "3. Théorème des valeurs" },
  unique: { libelle: "Unique solution (fonction strictement monotone)", partie: "Fiches méthodes", titre: "Prouver qu'une équation" },
  encadrer: { libelle: "Encadrer une solution, dichotomie", partie: "Fiches méthodes", titre: "Encadrer une solution" },
  signe: { libelle: "Utiliser α pour étudier un signe", partie: "Fiches méthodes", titre: "Utiliser" },
  pointfixe: { libelle: "Limite d'une suite récurrente (point fixe)", partie: "Fiches méthodes", titre: "Trouver la limite d'une suite" },
};

// Racine de f sur [a, b] (f change de signe) par dichotomie.
function racine(f, a, b) {
  for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; }
  return (a + b) / 2;
}
const X = ["x"];

// Nombre de solutions de f(x) = k pour une fonction croissante de p à q sur [0;2] puis décroissante de q à r sur [2;5].
function nbSolutions(p, q, r, k) {
  let n = 0;
  if (k >= p && k <= q) n++;
  if (k >= r && k < q) n++;
  return n;
}

const automatismes = [
  () => {
    const p = entier(-6, 0), q = entier(2, 8), r = entier(-4, 1), k = entier(-5, 7);
    const n = nbSolutions(p, q, r, k);
    return {
      texte: `$f$ est continue sur $[0\\,;5]$, strictement croissante sur $[0\\,;2]$ et strictement décroissante sur $[2\\,;5]$, avec $f(0) = ${p}$, $f(2) = ${q}$, $f(5) = ${r}$. Combien de solutions l'équation $f(x) = ${k}$ a-t-elle sur $[0\\,;5]$ ?`,
      reponse: qcm(["0", "1", "2", "3"], n), competence: "unique",
      correction: `Sur $[0\\,;2]$, $f$ prend chaque valeur de $[${p}\\,;${q}]$ une seule fois ; sur $]2\\,;5]$, chaque valeur de $[${r}\\,;${q}[$ une seule fois. $${k}$ ${k >= p && k <= q ? "est" : "n'est pas"} dans le premier intervalle et ${k >= r && k < q ? "est" : "n'est pas"} dans le second : ${n} solution${n > 1 ? "s" : ""}.`,
    };
  },
  () => {
    const m = entier(2, 6), c = m * (m - 1);
    return {
      texte: `$(u_n)$ est définie par $u_0 = 1$ et $u_{n+1} = \\sqrt{u_n + ${c}}$. On admet qu'elle converge vers $\\ell > 0$. Que vaut $\\ell$ ?`,
      reponse: valeur(m), competence: "pointfixe",
      correction: `$f(x) = \\sqrt{x + ${c}}$ est continue, donc $\\ell = f(\\ell)$ : $\\ell^2 = \\ell + ${c}$, soit $\\ell^2 - \\ell - ${c} = 0$, dont la solution positive est $${m}$.`,
    };
  },
  () => {
    const a = choix([0.5, 0.2, 0.8, 0.25, 0.75]), L = entier(1, 10) * 4, b = Math.round(L * (1 - a) * 1e9) / 1e9;
    return {
      texte: `$(u_n)$ converge et vérifie $u_{n+1} = ${nb(a)}\\,u_n + ${nb(b)}$. Quelle est sa limite ?`,
      reponse: valeur(L), competence: "pointfixe",
      correction: `$x \\mapsto ${nb(a)}x + ${nb(b)}$ est continue, donc la limite $\\ell$ vérifie $\\ell = ${nb(a)}\\ell + ${nb(b)}$, d'où $\\ell = \\dfrac{${nb(b)}}{${nb(1 - a)}} = ${L}$.`,
    };
  },
  () => {
    const L = entier(-4, 4), b = entier(-5, 5), c = entier(-5, 5);
    const v = L * L + b * L + c;
    return {
      texte: `$(u_n)$ converge vers $${L}$ et $f(x) = ${texSomme([[1, "x^2"], [b, "x"], [c, ""]])}$. Que vaut $\\lim f(u_n)$ ?`,
      reponse: valeur(v), competence: "suite",
      correction: `$f$ est continue en $${L}$ (polynôme), donc $f(u_n) \\to f(${L}) = ${v}$.`,
    };
  },
  () => {
    const a = entier(-3, 3), b = entier(-4, 4), c = entier(-5, 5), x0 = entier(-2, 2);
    const m = x0 * x0 * 0 + (a * x0 + b) - (x0 * x0 + c);
    return {
      texte: `$f(x) = x^2 + ${par(c)} + m$ si $x < ${x0}$ et $f(x) = ${texSomme([[a, "x"], [b, ""]])}$ si $x \\geq ${x0}$. Pour quelle valeur de $m$ la fonction $f$ est-elle continue en $${x0}$ ?`.replace(`x^2 + ${par(c)} + m`, texSomme([[1, "x^2"], [c, ""]]) + " + m"),
      reponse: valeur(m), competence: "continuite",
      correction: `Il faut que les deux expressions donnent la même valeur en $${x0}$ : $${x0 * x0 + c} + m = ${a * x0 + b}$, soit $m = ${m}$.`,
    };
  },
  () => {
    const [t, v, c] = choix([
      ["Toute fonction dérivable sur $I$ est continue sur $I$.", true, "C'est un théorème du cours."],
      ["Toute fonction continue sur $I$ est dérivable sur $I$.", false, "Contre-exemple : $x \\mapsto |x|$ est continue en $0$ mais pas dérivable en $0$."],
      ["La fonction partie entière est continue en $1$.", false, "Elle « saute » de $0$ à $1$ en $x = 1$."],
      ["Une fonction polynôme est continue sur $\\mathbb{R}$.", true, "Les polynômes sont dérivables, donc continus."],
      ["Si $f$ est continue sur $[a\\,;b]$ et $f(a)f(b) < 0$, alors $f$ s'annule sur $[a\\,;b]$.", true, "C'est le théorème des valeurs intermédiaires avec $k = 0$."],
      ["Si $f$ est continue sur $[a\\,;b]$ et $f(a)f(b) < 0$, alors $f$ s'annule une seule fois.", false, "Il faut en plus que $f$ soit strictement monotone pour l'unicité."],
      ["La fonction inverse est continue sur $\\mathbb{R}$.", false, "Elle n'est même pas définie en $0$ : elle est continue sur $]-\\infty\\,;0[$ et sur $]0\\,;+\\infty[$."],
    ]);
    return { texte: `Vrai ou faux ? ${t}`, reponse: vraiFaux(v), competence: "continuite", correction: c };
  },
  () => {
    const N = choix([2, 3, 5, 6, 7]), a = Math.floor(Math.sqrt(N)), m = a + 0.5;
    const bon = m * m > N ? `$[${a}\\,;${nb(m)}]$` : `$[${nb(m)}\\,;${a + 1}]$`;
    return {
      texte: `On cherche $\\alpha$ tel que $\\alpha^2 = ${N}$, avec $\\alpha \\in [${a}\\,;${a + 1}]$. On calcule $${nb(m)}^2 = ${nb(m * m)}$. Dans quel intervalle est $\\alpha$ ?`,
      reponse: qcmMelange(bon, `$[${a}\\,;${nb(m)}]$`, `$[${nb(m)}\\,;${a + 1}]$`),
      competence: "encadrer",
      correction: `$${nb(m)}^2 ${m * m > N ? ">" : "<"} ${N}$, donc $\\alpha$ est ${m * m > N ? "avant" : "après"} $${nb(m)}$ : $\\alpha \\in ${bon.slice(1, -1)}$. C'est une étape de la dichotomie.`,
    };
  },
  () => {
    const k = entier(2, 20), a = entier(1, 3);
    const f = (x) => x ** 3 + a * x - k;
    const lo = Math.floor(racine(f, 0, 5));
    return {
      texte: `$f(x) = x^3 + ${a === 1 ? "" : a}x - ${k}$. Sachant que $f(${lo}) = ${f(lo)}$ et $f(${lo + 1}) = ${f(lo + 1)}$, l'équation $f(x) = 0$ a-t-elle une solution dans $[${lo}\\,;${lo + 1}]$ ?`,
      reponse: qcm(["oui, et une seule", "oui, au moins deux", "non"], 0), competence: "unique",
      correction: `$f$ est continue et strictement croissante ($f'(x) = 3x^2 + ${a} > 0$), et $0$ est entre $f(${lo})$ et $f(${lo + 1})$ : une unique solution.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const p = entier(-8, -1), q = entier(4, 9), r = entier(-3, 1), k1 = entier(q + 1, q + 5), k2 = entier(Math.max(p, r) + 1, q - 1);
    return {
      titre: "Lire un tableau de variations",
      enonce: `$f$ est continue sur $[-2\\,;4]$, strictement croissante sur $[-2\\,;1]$ de $f(-2) = ${p}$ à $f(1) = ${q}$, puis strictement décroissante sur $[1\\,;4]$ jusqu'à $f(4) = ${r}$.`,
      questions: [
        { texte: `Nombre de solutions de $f(x) = ${k1}$ :`, reponse: qcm(["0", "1", "2"], 0), competence: "tvi", correction: `Le maximum de $f$ est $${q} < ${k1}$ : aucune solution.` },
        { texte: `Nombre de solutions de $f(x) = ${k2}$ :`, reponse: qcm(["0", "1", "2"], 2), competence: "unique", correction: `$${k2}$ est atteint une fois sur $[-2\\,;1]$ (entre $${p}$ et $${q}$) et une fois sur $[1\\,;4]$ (entre $${r}$ et $${q}$) : 2 solutions.` },
        { texte: `Nombre de solutions de $f(x) = ${q}$ :`, reponse: qcm(["0", "1", "2"], 1), competence: "unique", correction: `$${q}$ est le maximum, atteint seulement en $x = 1$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(1, 4), k = entier(3, 30);
    const f = (x) => x ** 3 + a * x - k;
    const al = racine(f, 0, 5), lo = Math.floor(al);
    if (f(lo) === 0) return this.creer();
    const at = `x^3 + ${a === 1 ? "" : a}x - ${k}`;
    return {
      titre: "Théorème des valeurs intermédiaires",
      enonce: `Soit $f(x) = ${at}$ sur $\\mathbb{R}$.`,
      questions: [
        { texte: "$f'(x) = \\dots$", reponse: expr(`3x^2+${a}`, `3x^2 + ${a}`, X), competence: "unique", correction: `$f'(x) = 3x^2 + ${a} > 0$ : $f$ est strictement croissante sur $\\mathbb{R}$.` },
        { texte: `$f(${lo}) = \\dots$`, reponse: valeur(f(lo)), competence: "tvi", correction: `$f(${lo}) = ${lo ** 3} + ${a * lo} - ${k} = ${f(lo)}$.` },
        { texte: `$f(${lo + 1}) = \\dots$`, reponse: valeur(f(lo + 1)), competence: "tvi", correction: `$f(${lo + 1}) = ${(lo + 1) ** 3} + ${a * (lo + 1)} - ${k} = ${f(lo + 1)}$.` },
        { texte: "Nombre de solutions de $f(x) = 0$ sur $\\mathbb{R}$ :", reponse: qcm(["0", "1", "2", "3"], 1), competence: "unique", correction: `$f$ est continue, strictement croissante, et change de signe entre $${lo}$ et $${lo + 1}$ : une unique solution $\\alpha$.` },
        { texte: "Valeur approchée de $\\alpha$ à $0{,}01$ près :", reponse: approx(al, 0.01, nb(Math.round(al * 100) / 100)), competence: "encadrer", correction: `Par balayage ou dichotomie à la calculatrice : $\\alpha \\approx ${nb(Math.round(al * 1000) / 1000)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m = entier(2, 5), c = m * (m - 1);
    return {
      titre: "Suite récurrente et point fixe",
      enonce: `Soit $f(x) = \\sqrt{x + ${c}}$ et $(u_n)$ définie par $u_0 = 0$, $u_{n+1} = f(u_n)$. On admet que $(u_n)$ est croissante et majorée par $${m}$.`,
      questions: [
        { texte: "$u_1 = \\dots$ (valeur exacte)", reponse: expr(`sqrt(${c})`, `\\sqrt{${c}}`), competence: "pointfixe", correction: `$u_1 = \\sqrt{0 + ${c}} = \\sqrt{${c}}$.` },
        { texte: "Pourquoi $(u_n)$ converge-t-elle ?", reponse: qcmMelange("elle est croissante et majorée", "elle est positive", "$f$ est continue"), competence: "pointfixe", correction: "Toute suite croissante et majorée converge." },
        { texte: "Pourquoi sa limite $\\ell$ vérifie-t-elle $f(\\ell) = \\ell$ ?", reponse: qcmMelange("$f$ est continue en $\\ell$", "$f$ est croissante", "$u_0 = 0$"), competence: "suite", correction: "$u_{n+1} = f(u_n)$ : $u_{n+1} \\to \\ell$ et, $f$ étant continue, $f(u_n) \\to f(\\ell)$. Par unicité de la limite, $\\ell = f(\\ell)$." },
        { texte: "$\\ell = \\dots$", reponse: valeur(m), competence: "pointfixe", correction: `$\\sqrt{\\ell + ${c}} = \\ell \\iff \\ell^2 - \\ell - ${c} = 0$ avec $\\ell \\geq 0$, donc $\\ell = ${m}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const x0 = entier(1, 3), a = entierNonNul(-3, 3), b = entier(-4, 4);
    const m = a * x0 + b - x0 * x0;
    return {
      titre: "Fonction définie par morceaux",
      enonce: `$f(x) = x^2 + m$ si $x < ${x0}$, et $f(x) = ${texSomme([[a, "x"], [b, ""]])}$ si $x \\geq ${x0}$, où $m$ est un réel.`,
      questions: [
        { texte: `Limite de $f(x)$ quand $x \\to ${x0}$ avec $x < ${x0}$ (en fonction de $m$) :`, reponse: expr(`${x0 * x0}+m`, `${x0 * x0} + m`, ["m"]), competence: "continuite", correction: `$x^2 + m \\to ${x0 * x0} + m$.` },
        { texte: `$f(${x0}) = \\dots$`, reponse: valeur(a * x0 + b), competence: "continuite", correction: `$f(${x0}) = ${a} \\times ${x0} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${a * x0 + b}$.` },
        { texte: "Valeur de $m$ pour que $f$ soit continue sur $\\mathbb{R}$ :", reponse: valeur(m), competence: "continuite", correction: `Il faut $${x0 * x0} + m = ${a * x0 + b}$, soit $m = ${m}$ (ailleurs, $f$ est polynomiale donc continue).` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(2, 9);
    const f = (x) => Math.exp(x) + x - k;
    const al = racine(f, -5, 5), lo = Math.floor(al);
    return {
      titre: "Signe d'une fonction grâce à α",
      enonce: `Soit $g(x) = e^x + x - ${k}$ sur $\\mathbb{R}$.`,
      questions: [
        { texte: "$g$ est sur $\\mathbb{R}$ :", reponse: qcmMelange("strictement croissante", "strictement décroissante", "ni l'un ni l'autre"), competence: "unique", correction: "$g'(x) = e^x + 1 > 0$." },
        { texte: "Limite de $g$ en $-\\infty$ :", reponse: expr("-oo", "-\\infty"), competence: "tvi", correction: "$e^x \\to 0$ et $x - " + k + " \\to -\\infty$." },
        { texte: "Valeur approchée à $0{,}01$ près de l'unique $\\alpha$ tel que $g(\\alpha) = 0$ :", reponse: approx(al, 0.01, nb(Math.round(al * 100) / 100)), competence: "encadrer", correction: `$g$ est continue, strictement croissante, $g(${lo}) < 0 < g(${lo + 1})$. À la calculatrice : $\\alpha \\approx ${nb(Math.round(al * 1000) / 1000)}$.` },
        { texte: "Signe de $g(x)$ pour $x < \\alpha$ :", reponse: qcm(["négatif", "positif"], 0), competence: "signe", correction: "$g$ est croissante et $g(\\alpha) = 0$ : $g(x) < 0$ pour $x < \\alpha$." },
        { texte: "Exprimer $e^{\\alpha}$ en fonction de $\\alpha$ :", reponse: expr(`${k}-x`, `${k} - \\alpha`.replace("\\alpha", "x"), X), competence: "signe", correction: `$g(\\alpha) = 0 \\iff e^{\\alpha} = ${k} - \\alpha$. (Écris ta réponse avec $x$ à la place de $\\alpha$.)` },
      ].map((q, i) => (i === 4 ? { ...q, texte: "Exprimer $e^{\\alpha}$ en fonction de $\\alpha$ (écrire $x$ à la place de $\\alpha$) :" } : q)),
    };
  } },
  { niveau: 5, creer() {
    const a = choix([2, 3, 5, 6, 7]);
    return {
      titre: "Méthode de Héron",
      enonce: `Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = \\dfrac{1}{2}\\left(u_n + \\dfrac{${a}}{u_n}\\right)$. On admet que $(u_n)$ converge vers un réel $\\ell > 0$.`,
      questions: [
        { texte: "$u_1 = \\dots$", reponse: valeur((1 + a) / 2), competence: "pointfixe", correction: `$u_1 = \\dfrac{1}{2}(1 + ${a}) = ${nb((1 + a) / 2)}$.` },
        { texte: "$u_2 = \\dots$ (valeur exacte)", reponse: expr(`(${(1 + a) / 2}+${a}/${(1 + a) / 2})/2`, (() => { const p = (1 + a) ** 2 + 4 * a, q = 4 * (1 + a); const g = gcd(p, q); return `\\dfrac{${p / g}}{${q / g}}`; })()), competence: "pointfixe", correction: `$u_2 = \\dfrac{1}{2}\\left(u_1 + \\dfrac{${a}}{u_1}\\right) = ${(() => { const p = (1 + a) ** 2 + 4 * a, q = 4 * (1 + a); const g = gcd(p, q); return `\\dfrac{${p / g}}{${q / g}}`; })()}$.` },
        { texte: "$\\ell$ vérifie $\\ell = \\dfrac{1}{2}\\left(\\ell + \\dfrac{" + a + "}{\\ell}\\right)$ parce que :", reponse: qcmMelange("la fonction $x \\mapsto \\frac{1}{2}\\left(x + \\frac{" + a + "}{x}\\right)$ est continue en $\\ell$", "la suite est croissante", "$u_0 = 1$"), competence: "suite", correction: "On passe à la limite dans la relation de récurrence, ce qui est permis car la fonction est continue en $\\ell$." },
        { texte: "$\\ell = \\dots$ (valeur exacte)", reponse: expr(`sqrt(${a})`, `\\sqrt{${a}}`), competence: "pointfixe", correction: `$2\\ell = \\ell + \\dfrac{${a}}{\\ell} \\iff \\ell^2 = ${a}$, et $\\ell > 0$ : $\\ell = \\sqrt{${a}}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const k = entier(1, 6);
    const f = (x) => x * Math.exp(x) - k;
    const al = racine(f, 0, 3);
    return {
      titre: "Équation x eˣ = k",
      enonce: `Soit $h(x) = xe^x$ sur $[0\\,;+\\infty[$ et l'équation $h(x) = ${k}$.`,
      questions: [
        { texte: "$h'(x) = \\dots$", reponse: expr("(x+1)*e^x", "(x + 1)e^x", X), competence: "unique", correction: "$h'(x) = e^x + xe^x = (x + 1)e^x > 0$ sur $[0\\,;+\\infty[$." },
        { texte: "$h(0) = \\dots$", reponse: valeur(0), competence: "tvi", correction: "$h(0) = 0$." },
        { texte: "Limite de $h$ en $+\\infty$ :", reponse: expr("+oo", "+\\infty"), competence: "tvi", correction: "Produit de deux quantités qui tendent vers $+\\infty$." },
        { texte: `Nombre de solutions de $h(x) = ${k}$ sur $[0\\,;+\\infty[$ :`, reponse: qcm(["0", "1", "2"], 1), competence: "unique", correction: `$h$ est continue, strictement croissante de $0$ à $+\\infty$, et $${k} \\in [0\\,;+\\infty[$ : une unique solution.` },
        { texte: "Valeur approchée de cette solution à $0{,}01$ près :", reponse: approx(al, 0.01, nb(Math.round(al * 100) / 100)), competence: "encadrer", correction: `À la calculatrice : $\\alpha \\approx ${nb(Math.round(al * 1000) / 1000)}$.` },
      ],
    };
  } },
];

function gcd(a, b) { while (b) [a, b] = [b, a % b]; return a; }

const touches = [{ latex: "m" }];

export default { competences, automatismes, exercices, touches };
