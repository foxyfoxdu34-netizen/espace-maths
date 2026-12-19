// Banque d'exercices interactifs : Terminale, Suites.
// Chaque générateur tire des valeurs au hasard : les questions changent à chaque fois.
// Réponse : { type: "expr", attendu (texte calculable), tex (affichage), lettres, tol }
//        ou { type: "choix", options, bonne }.
import { entier, entierNonNul, choix, melanger, frac, nb, texFrac, txtFrac, texSomme, txtSomme, texBase, texBaseDec } from "../outils.js";

const competences = {
  termes: { libelle: "Calculer des termes d'une suite", partie: "Cours", titre: "1." },
  arithmetique: { libelle: "Suites arithmétiques", partie: "Cours", titre: "1." },
  geometrique: { libelle: "Suites géométriques", partie: "Cours", titre: "1." },
  sommes: { libelle: "Sommes de termes", partie: "Cours", titre: "1." },
  variation: { libelle: "Sens de variation", partie: "Fiches méthodes", titre: "Étudier le sens de variation" },
  operations: { libelle: "Opérations sur les limites", partie: "Cours", titre: "6." },
  fi: { libelle: "Lever une forme indéterminée", partie: "Fiches méthodes", titre: "Lever une forme indéterminée" },
  qn: { libelle: "Limite d'une suite géométrique", partie: "Cours", titre: "8." },
  comparaison: { libelle: "Théorèmes de comparaison et des gendarmes", partie: "Fiches méthodes", titre: "Utiliser un théorème de comparaison" },
  auxiliaire: { libelle: "Suite auxiliaire géométrique", partie: "Fiches méthodes", titre: "Montrer qu'une suite converge" },
  seuil: { libelle: "Déterminer un seuil", partie: "Cours", titre: "8." },
  recurrence: { libelle: "Raisonnement par récurrence", partie: "Cours", titre: "2." },
  monotone: { libelle: "Convergence des suites monotones", partie: "Cours", titre: "9." },
};

// Raccourcis pour écrire les réponses
const expr = (attendu, tex, lettres = []) => ({ type: "expr", attendu, tex, lettres });
const valeur = (x, tex = nb(x)) => expr(`(${x})`, tex);
const fraction = (p, q) => expr(txtFrac(p, q), texFrac(p, q));
const approx = (x, tol, tex) => ({ type: "expr", attendu: `(${x})`, tex, tol: tol / Math.max(1, Math.abs(x)) });
const qcm = (options, bonne) => ({ type: "choix", options, bonne });
const PLUS_INF = expr("+oo", "+\\infty"), MOINS_INF = expr("-oo", "-\\infty");
const lim = (L) => (L === Infinity ? PLUS_INF : L === -Infinity ? MOINS_INF : valeur(L));
const limFrac = (p, q) => fraction(p, q);

// Raison géométrique « simple » : [p, q] pour p/q
const RAISONS = [[2, 1], [3, 1], [-2, 1], [1, 2], [1, 3], [3, 2], [-1, 2], [2, 3]];

// ---------- Automatismes : une question courte ----------
const automatismes = [
  () => {
    const u0 = entier(-9, 9), r = entierNonNul(-6, 6);
    return {
      texte: `$(u_n)$ est arithmétique, de premier terme $u_0 = ${u0}$ et de raison $${r}$. Exprimer $u_n$ en fonction de $n$.`,
      reponse: expr(txtSomme([[r, "n"], [u0, ""]]), texSomme([[r, "n"], [u0, ""]]), ["n"]),
      competence: "arithmetique",
      correction: `Pour une suite arithmétique, $u_n = u_0 + nr = ${texSomme([[r, "n"], [u0, ""]])}$.`,
    };
  },
  () => {
    const u0 = entierNonNul(-5, 5), [p, q] = choix(RAISONS);
    const tex = `${u0 === 1 ? "" : u0 === -1 ? "-" : u0 + " \\times "}${texBase(p, q)}^n`;
    return {
      texte: `$(u_n)$ est géométrique, de premier terme $u_0 = ${u0}$ et de raison $${texFrac(p, q)}$. Exprimer $u_n$ en fonction de $n$.`,
      reponse: expr(`(${u0})*(${txtFrac(p, q)})^n`, tex, ["n"]),
      competence: "geometrique",
      correction: `Pour une suite géométrique, $u_n = u_0 \\times q^n = ${tex}$.`,
    };
  },
  () => {
    const a = entier(-20, 20), r = entierNonNul(-5, 5), k = entier(2, 6), N = k + entier(8, 15);
    const v = a + (N - k) * r;
    return {
      texte: `$(u_n)$ est arithmétique de raison $${r}$ et $u_{${k}} = ${a}$. Calculer $u_{${N}}$.`,
      reponse: valeur(v),
      competence: "arithmetique",
      correction: `$u_{${N}} = u_{${k}} + (${N} - ${k}) \\times ${r < 0 ? `(${r})` : r} = ${a} + ${N - k} \\times ${r < 0 ? `(${r})` : r} = ${v}$.`,
    };
  },
  () => {
    const a = entier(-10, 10), r = entierNonNul(-5, 5), i = entier(1, 4), j = i + entier(3, 6);
    return {
      texte: `$(u_n)$ est arithmétique avec $u_{${i}} = ${a}$ et $u_{${j}} = ${a + (j - i) * r}$. Quelle est sa raison ?`,
      reponse: valeur(r),
      competence: "arithmetique",
      correction: `$u_{${j}} - u_{${i}} = (${j} - ${i})r$, donc $r = \\dfrac{${a + (j - i) * r} - ${a < 0 ? `(${a})` : a}}{${j - i}} = ${r}$.`,
    };
  },
  () => {
    const u1 = entierNonNul(-6, 6) * choix([1, 2, 3]), [p, q] = choix([[2, 1], [3, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2]]);
    const u2 = (u1 * p) / q;
    if (!Number.isInteger(u2)) return automatismes[4]();
    return {
      texte: `$(u_n)$ est géométrique avec $u_1 = ${u1}$ et $u_2 = ${u2}$. Quelle est sa raison ?`,
      reponse: fraction(p, q),
      competence: "geometrique",
      correction: `$q = \\dfrac{u_2}{u_1} = \\dfrac{${u2}}{${u1}} = ${texFrac(p, q)}$.`,
    };
  },
  () => {
    const u0 = entier(-4, 6), a = entierNonNul(-3, 3), b = entier(-5, 5);
    const u1 = a * u0 + b, u2 = a * u1 + b;
    const rec = texSomme([[a, "u_n"], [b, ""]]);
    return {
      texte: `On pose $u_0 = ${u0}$ et $u_{n+1} = ${rec}$. Calculer $u_2$.`,
      reponse: valeur(u2),
      competence: "termes",
      correction: `$u_1 = ${a} \\times ${u0 < 0 ? `(${u0})` : u0} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${u1}$, puis $u_2 = ${a} \\times ${u1 < 0 ? `(${u1})` : u1} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${u2}$.`,
    };
  },
  () => {
    const N = choix([10, 20, 30, 50, 100]);
    return {
      texte: `Calculer $1 + 2 + 3 + \\dots + ${N}$.`,
      reponse: valeur((N * (N + 1)) / 2),
      competence: "sommes",
      correction: `$1 + 2 + \\dots + n = \\dfrac{n(n+1)}{2}$, donc la somme vaut $\\dfrac{${N} \\times ${N + 1}}{2} = ${(N * (N + 1)) / 2}$.`,
    };
  },
  () => {
    const q = choix([2, 3]), N = entier(4, 7), S = (q ** (N + 1) - 1) / (q - 1);
    return {
      texte: `Calculer $1 + ${q} + ${q}^2 + \\dots + ${q}^{${N}}$.`,
      reponse: valeur(S),
      competence: "sommes",
      correction: `$1 + q + \\dots + q^n = \\dfrac{1 - q^{n+1}}{1 - q}$, donc $\\dfrac{1 - ${q}^{${N + 1}}}{1 - ${q}} = ${S}$.`,
    };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-9, 9), c = entier(-9, 9), d = choix([2, 3]);
    const t = texSomme([[a, `n^${d}`], [b, "n"], [c, ""]]);
    return {
      texte: `Déterminer la limite de $u_n = ${t}$.`,
      reponse: lim(a > 0 ? Infinity : -Infinity),
      competence: "fi",
      correction: `Forme indéterminée si les signes diffèrent : on factorise par le terme de plus haut degré, $u_n = n^${d}\\left(${a} + \\dots\\right)$. La limite est celle de $${a}n^${d}$, soit $${a > 0 ? "+" : "-"}\\infty$.`,
    };
  },
  () => {
    const a = entierNonNul(-6, 6), b = entier(-9, 9), c = entier(1, 6), d = entier(-9, 9);
    return {
      texte: `Déterminer la limite de $u_n = \\dfrac{${texSomme([[a, "n"], [b, ""]])}}{${texSomme([[c, "n"], [d, ""]])}}$.`,
      reponse: limFrac(a, c),
      competence: "fi",
      correction: `On factorise par $n$ en haut et en bas : $u_n = \\dfrac{${a} + \\frac{${b}}{n}}{${c} + \\frac{${d}}{n}}$, qui tend vers $${texFrac(a, c)}$.`,
    };
  },
  () => {
    const [q, L] = choix([[0.5, 0], [0.9, 0], [-0.4, 0], [1.2, Infinity], [3, Infinity], [0.99, 0]]);
    const c = entier(-5, 5);
    const total = L === Infinity ? Infinity : c;
    return {
      texte: `Déterminer la limite de $u_n = ${texBaseDec(q)}^n ${c < 0 ? "-" : "+"} ${Math.abs(c)}$.`,
      reponse: lim(total),
      competence: "qn",
      correction: L === 0
        ? `$-1 < ${nb(q)} < 1$ donc $${texBaseDec(q)}^n \\to 0$ et $u_n \\to ${c}$.`
        : `$${nb(q)} > 1$ donc $${texBaseDec(q)}^n \\to +\\infty$ et $u_n \\to +\\infty$.`,
    };
  },
  () => {
    const c = entier(-9, 9), a = entierNonNul(-5, 5), k = choix([1, 2, 3]);
    return {
      texte: `Déterminer la limite de $u_n = ${c} ${a < 0 ? "-" : "+"} \\dfrac{${Math.abs(a)}}{n${k > 1 ? "^" + k : ""}}$.`,
      reponse: valeur(c),
      competence: "operations",
      correction: `$\\dfrac{${Math.abs(a)}}{n${k > 1 ? "^" + k : ""}} \\to 0$, donc par somme $u_n \\to ${c}$.`,
    };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entier(1, 9), c = entier(1, 5), d = entier(0, 9);
    return {
      texte: `Déterminer la limite de $u_n = \\dfrac{${texSomme([[a, "n^2"], [b, ""]])}}{${texSomme([[c, "n"], [d, ""]])}}$.`,
      reponse: lim(a > 0 ? Infinity : -Infinity),
      competence: "fi",
      correction: `On factorise par $n$ : $u_n = \\dfrac{n\\left(${a}n + \\frac{${b}}{n}\\right)}{n\\left(${c} + \\frac{${d}}{n}\\right)} = \\dfrac{${a}n + \\frac{${b}}{n}}{${c} + \\frac{${d}}{n}}$. Le numérateur tend vers $${a > 0 ? "+" : "-"}\\infty$, le dénominateur vers $${c}$ : la limite est $${a > 0 ? "+" : "-"}\\infty$.`,
    };
  },
  () => {
    const [diff, croit, why] = choix([
      ["2n + 3", true, "$2n + 3 > 0$ pour tout $n \\geq 0$"],
      ["-n^2 - 1", false, "$-n^2 - 1 < 0$"],
      ["\\dfrac{1}{n + 1}", true, "un quotient de nombres positifs est positif"],
      ["-\\dfrac{3}{(n + 1)(n + 2)}", false, "le quotient est négatif"],
      ["e^{-n}", true, "une exponentielle est strictement positive"],
      ["(n - 1)^2 + 1", true, "un carré plus $1$ est strictement positif"],
    ]);
    return {
      texte: `Pour tout $n$, $u_{n+1} - u_n = ${diff}$. La suite $(u_n)$ est :`,
      reponse: qcm(["croissante", "décroissante"], croit ? 0 : 1),
      competence: "variation",
      correction: `${why}, donc $u_{n+1} - u_n ${croit ? ">" : "<"} 0$ : la suite est ${croit ? "croissante" : "décroissante"}.`,
    };
  },
  () => {
    const [t, L, why] = choix([
      ["\\dfrac{(-1)^n}{n}", 0, "$-\\dfrac{1}{n} \\leq u_n \\leq \\dfrac{1}{n}$ et les deux bornes tendent vers $0$ (gendarmes)"],
      ["\\dfrac{\\cos n}{n^2}", 0, "$-\\dfrac{1}{n^2} \\leq u_n \\leq \\dfrac{1}{n^2}$ (gendarmes)"],
      ["n + (-1)^n", Infinity, "$u_n \\geq n - 1$ et $n - 1 \\to +\\infty$ (comparaison)"],
      ["n^2 + \\sin n", Infinity, "$u_n \\geq n^2 - 1 \\to +\\infty$ (comparaison)"],
      ["-n + \\cos n", -Infinity, "$u_n \\leq -n + 1 \\to -\\infty$ (comparaison)"],
      ["\\dfrac{5 + (-1)^n}{\\sqrt{n}}", 0, "$\\dfrac{4}{\\sqrt{n}} \\leq u_n \\leq \\dfrac{6}{\\sqrt{n}}$ (gendarmes)"],
    ]);
    return {
      texte: `Déterminer la limite de $u_n = ${t}$.`,
      reponse: lim(L),
      competence: "comparaison",
      correction: `${why}. Donc $u_n \\to ${L === Infinity ? "+\\infty" : L === -Infinity ? "-\\infty" : "0"}$.`,
    };
  },
  () => {
    const a = entier(1, 5), b = entier(2, 6);
    return {
      texte: `Déterminer la limite de $u_n = \\left(${a} + \\dfrac{1}{n}\\right)\\left(${b} - \\dfrac{2}{n^2}\\right)$.`,
      reponse: valeur(a * b),
      competence: "operations",
      correction: `Le premier facteur tend vers $${a}$, le second vers $${b}$ : par produit, $u_n \\to ${a * b}$.`,
    };
  },
  () => {
    const [t, opts, bonne, expl] = choix([
      ["Dans une démonstration par récurrence, vérifier que $P(0)$ est vraie s'appelle :", ["l'initialisation", "l'hérédité", "la conclusion"], 0, "C'est l'initialisation."],
      ["Pour démontrer l'hérédité, on suppose $P(n)$ vraie pour un entier $n$ fixé et on démontre :", ["$P(n + 1)$", "$P(0)$", "$P(n)$ pour tout $n$"], 0, "On démontre que $P(n + 1)$ est vraie."],
      ["Si $P(0)$ est vraie et si $P(n)$ implique $P(n + 1)$ pour tout $n$, alors :", ["$P(n)$ est vraie pour tout $n \\in \\mathbb{N}$", "$P(n)$ est vraie seulement pour $n = 0$ et $n = 1$", "on ne peut rien conclure"], 0, "C'est le principe de récurrence."],
    ]);
    return { texte: t, reponse: qcm(opts, bonne), competence: "recurrence", correction: expl };
  },
  () => {
    const [t, bonne, expl] = choix([
      ["Une suite croissante et majorée :", 0, "Toute suite croissante et majorée converge."],
      ["Une suite décroissante et minorée :", 0, "Toute suite décroissante et minorée converge."],
      ["Une suite croissante et non majorée :", 1, "Elle tend vers $+\\infty$."],
    ]);
    return {
      texte: t,
      reponse: qcm(["converge", "tend vers $+\\infty$", "on ne peut rien dire"], bonne),
      competence: "monotone",
      correction: expl,
    };
  },
];

// ---------- Exercices : plusieurs questions enchaînées ----------
const exercices = [
  { niveau: 1, creer() {
    const u0 = entier(50, 300), r = entier(5, 40), N = entier(10, 24);
    return {
      titre: "Épargne mensuelle",
      enonce: `Léa possède $${u0}$ € ; chaque mois elle ajoute $${r}$ €. On note $u_n$ la somme dont elle dispose au bout de $n$ mois ($u_0 = ${u0}$).`,
      questions: [
        { texte: "Quelle est la nature de la suite $(u_n)$ ?", reponse: qcm(["arithmétique", "géométrique", "ni l'un ni l'autre"], 0), competence: "arithmetique", correction: `On ajoute $${r}$ chaque mois : $u_{n+1} = u_n + ${r}$, suite arithmétique de raison $${r}$.` },
        { texte: "Exprimer $u_n$ en fonction de $n$.", reponse: expr(`${u0}+${r}*n`, `${u0} + ${r}n`, ["n"]), competence: "arithmetique", correction: `$u_n = u_0 + nr = ${u0} + ${r}n$.` },
        { texte: `Combien possède-t-elle au bout de $${N}$ mois ?`, reponse: valeur(u0 + r * N), competence: "arithmetique", correction: `$u_{${N}} = ${u0} + ${r} \\times ${N} = ${u0 + r * N}$ €.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const t = choix([2, 3, 4, 5, 10]), P0 = entier(2, 9) * 1000, N = entier(5, 12), q = 1 + t / 100;
    const PN = P0 * q ** N;
    return {
      titre: "Croissance d'une population",
      enonce: `Une ville compte $${P0}$ habitants en 2025 ; sa population augmente de $${t}\\,\\%$ par an. On note $P_n$ la population en $2025 + n$.`,
      questions: [
        { texte: "Par quel nombre multiplie-t-on la population chaque année ?", reponse: valeur(q), competence: "geometrique", correction: `Augmenter de $${t}\\,\\%$, c'est multiplier par $1 + \\dfrac{${t}}{100} = ${nb(q)}$.` },
        { texte: "Exprimer $P_n$ en fonction de $n$.", reponse: expr(`${P0}*${q}^n`, `${P0} \\times ${nb(q)}^n`, ["n"]), competence: "geometrique", correction: `$(P_n)$ est géométrique de raison $${nb(q)}$ : $P_n = ${P0} \\times ${nb(q)}^n$.` },
        { texte: `Calculer $P_{${N}}$ arrondi à l'unité.`, reponse: approx(PN, 0.5 + 1e-6, String(Math.round(PN))), competence: "geometrique", correction: `$P_{${N}} = ${P0} \\times ${nb(q)}^{${N}} \\approx ${Math.round(PN)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const u0 = entier(1, 9) * choix([1, 2, 4]), [p, q] = choix([[1, 2], [1, 3], [2, 3], [1, 4]]);
    const texSn = `${u0} \\times \\dfrac{1 - \\left(${texFrac(p, q)}\\right)^{n+1}}{1 - ${texFrac(p, q)}}`;
    return {
      titre: "Somme de termes géométriques",
      enonce: `$(u_n)$ est géométrique de premier terme $u_0 = ${u0}$ et de raison $q = ${texFrac(p, q)}$. On pose $S_n = u_0 + u_1 + \\dots + u_n$.`,
      questions: [
        { texte: "Calculer $u_2$.", reponse: fraction(u0 * p * p, q * q), competence: "geometrique", correction: `$u_2 = u_0 q^2 = ${u0} \\times ${texFrac(p * p, q * q)} = ${texFrac(u0 * p * p, q * q)}$.` },
        { texte: "Exprimer $S_n$ en fonction de $n$.", reponse: expr(`${u0}*(1-(${p}/${q})^(n+1))/(1-${p}/${q})`, texSn, ["n"]), competence: "sommes", correction: `$S_n = u_0 \\times \\dfrac{1 - q^{n+1}}{1 - q} = ${texSn}$.` },
        { texte: "Déterminer la limite de $S_n$.", reponse: fraction(u0 * q, q - p), competence: "qn", correction: `$0 < ${texFrac(p, q)} < 1$ donc $\\left(${texFrac(p, q)}\\right)^{n+1} \\to 0$ et $S_n \\to \\dfrac{${u0}}{1 - ${texFrac(p, q)}} = ${texFrac(u0 * q, q - p)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const u0 = entier(-5, 5), b = entier(1, 6);
    const u1 = u0 + b, u2 = u1 + 2 + b;
    return {
      titre: "Suite définie par récurrence",
      enonce: `On pose $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = u_n + 2n + ${b}$.`,
      questions: [
        { texte: "Calculer $u_1$.", reponse: valeur(u1), competence: "termes", correction: `$u_1 = u_0 + 2 \\times 0 + ${b} = ${u1}$.` },
        { texte: "Calculer $u_2$.", reponse: valeur(u2), competence: "termes", correction: `$u_2 = u_1 + 2 \\times 1 + ${b} = ${u2}$.` },
        { texte: "Exprimer $u_{n+1} - u_n$ en fonction de $n$.", reponse: expr(`2n+${b}`, `2n + ${b}`, ["n"]), competence: "variation", correction: `Par définition, $u_{n+1} - u_n = 2n + ${b}$.` },
        { texte: "La suite $(u_n)$ est :", reponse: qcm(["croissante", "décroissante", "ni l'un ni l'autre"], 0), competence: "variation", correction: `$2n + ${b} > 0$ pour tout $n \\geq 0$, donc la suite est croissante.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(2, 6), b = choix([2, 3, 5]), k = entier(1, 3);
    return {
      titre: "Reconnaître une suite géométrique",
      enonce: `Pour tout $n \\in \\mathbb{N}$, on pose $v_n = ${a} \\times ${b}^{n + ${k}}$.`,
      questions: [
        { texte: "Calculer $v_0$.", reponse: valeur(a * b ** k), competence: "termes", correction: `$v_0 = ${a} \\times ${b}^{${k}} = ${a * b ** k}$.` },
        { texte: "Simplifier $\\dfrac{v_{n+1}}{v_n}$.", reponse: valeur(b), competence: "geometrique", correction: `$\\dfrac{v_{n+1}}{v_n} = \\dfrac{${a} \\times ${b}^{n + ${k + 1}}}{${a} \\times ${b}^{n + ${k}}} = ${b}$.` },
        { texte: "La suite $(v_n)$ est :", reponse: qcm(["géométrique", "arithmétique", "ni l'un ni l'autre"], 0), competence: "geometrique", correction: `Le quotient est constant : $(v_n)$ est géométrique de raison $${b}$.` },
        { texte: "Limite de $(v_n)$ :", reponse: PLUS_INF, competence: "qn", correction: `$${b} > 1$ et $v_0 > 0$ donc $v_n \\to +\\infty$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [a, at] = choix([[0.5, "0{,}5"], [0.8, "0{,}8"], [0.2, "0{,}2"], [0.6, "0{,}6"], [0.9, "0{,}9"]]);
    const L = entier(2, 12) * 5, b = Math.round(L * (1 - a) * 1e9) / 1e9;
    let u0 = entier(0, 20) * 5; if (u0 === L) u0 += 5;
    const v0 = u0 - L, u1 = Math.round((a * u0 + b) * 1e9) / 1e9;
    return {
      titre: "Suite arithmético-géométrique",
      enonce: `On pose $u_0 = ${u0}$ et $u_{n+1} = ${at}\\,u_n + ${nb(b)}$. On définit $v_n = u_n - \\ell$, où $\\ell$ est le réel tel que $\\ell = ${at}\\,\\ell + ${nb(b)}$.`,
      questions: [
        { texte: "Calculer $u_1$.", reponse: valeur(u1), competence: "termes", correction: `$u_1 = ${at} \\times ${u0} + ${nb(b)} = ${nb(u1)}$.` },
        { texte: "Calculer $\\ell$.", reponse: valeur(L), competence: "auxiliaire", correction: `$\\ell(1 - ${at}) = ${nb(b)}$, donc $\\ell = \\dfrac{${nb(b)}}{${nb(1 - a)}} = ${L}$.` },
        { texte: "La suite $(v_n)$ est géométrique. Quelle est sa raison ?", reponse: valeur(a), competence: "auxiliaire", correction: `$v_{n+1} = u_{n+1} - \\ell = ${at}u_n + ${nb(b)} - (${at}\\ell + ${nb(b)}) = ${at}(u_n - \\ell) = ${at}\\,v_n$.` },
        { texte: "Exprimer $u_n$ en fonction de $n$.", reponse: expr(`${L}+(${v0})*${a}^n`, `${L} ${v0 < 0 ? "-" : "+"} ${Math.abs(v0)} \\times ${at}^n`, ["n"]), competence: "auxiliaire", correction: `$v_0 = ${u0} - ${L} = ${v0}$, $v_n = ${v0} \\times ${at}^n$ et $u_n = v_n + \\ell = ${L} ${v0 < 0 ? "-" : "+"} ${Math.abs(v0)} \\times ${at}^n$.` },
        { texte: "Déterminer la limite de $(u_n)$.", reponse: valeur(L), competence: "qn", correction: `$0 < ${at} < 1$ donc $${at}^n \\to 0$ et $u_n \\to ${L}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entierNonNul(-5, 5), b = entier(-9, 9), d = entier(1, 6), e = entier(1, 9);
    const k = entier(2, 6), m = choix([2, 3]), s = choix([3, 4, 5]);
    const items = melanger([
      { t: `\\dfrac{${texSomme([[a, "n^2"], [b, "n"]])}}{${texSomme([[d, "n^2"], [e, ""]])}}`, r: fraction(a, d), c: `On factorise par $n^2$ : la limite est $${texFrac(a, d)}$.` },
      { t: `n^2 - ${k}n^3`, r: MOINS_INF, c: `$n^2 - ${k}n^3 = n^3\\left(\\frac{1}{n} - ${k}\\right)$, qui tend vers $-\\infty$.` },
      { t: `${m}^n - ${s}^n`, r: MOINS_INF, c: `$${m}^n - ${s}^n = ${s}^n\\left(\\left(\\frac{${m}}{${s}}\\right)^n - 1\\right)$ ; $\\left(\\frac{${m}}{${s}}\\right)^n \\to 0$ donc la limite est $-\\infty$.` },
      { t: `\\dfrac{${k}n + 1}{n^2 + 1}`, r: valeur(0), c: `On factorise par $n^2$ : $\\dfrac{\\frac{${k}}{n} + \\frac{1}{n^2}}{1 + \\frac{1}{n^2}} \\to 0$.` },
    ]).slice(0, 3);
    return {
      titre: "Formes indéterminées",
      enonce: "Déterminer la limite de chacune des suites suivantes.",
      questions: items.map((x) => ({ texte: `$u_n = ${x.t}$`, reponse: x.r, competence: "fi", correction: x.c })),
    };
  } },
  { niveau: 4, creer() {
    const [q, qt] = choix([[0.5, "0{,}5"], [0.8, "0{,}8"], [0.9, "0{,}9"]]);
    const c = entier(2, 10) * 10, d = entier(2, 9) * 5, eps = choix([0.1, 0.01]);
    let n = 0; while (d * q ** n >= eps) n++;
    return {
      titre: "Seuil",
      enonce: `Pour tout $n \\in \\mathbb{N}$, $u_n = ${c} - ${d} \\times ${qt}^n$.`,
      questions: [
        { texte: "Déterminer la limite de $(u_n)$.", reponse: valeur(c), competence: "qn", correction: `$0 < ${qt} < 1$ donc $${qt}^n \\to 0$ et $u_n \\to ${c}$.` },
        { texte: "La suite $(u_n)$ est :", reponse: qcm(["croissante", "décroissante"], 0), competence: "variation", correction: `$u_{n+1} - u_n = ${d} \\times ${qt}^n(1 - ${qt}) > 0$ : la suite est croissante.` },
        { texte: `Déterminer le plus petit entier $n$ tel que $u_n > ${nb(c - eps)}$.`, reponse: valeur(n), competence: "seuil", correction: `$u_n > ${nb(c - eps)} \\iff ${d} \\times ${qt}^n < ${nb(eps)} \\iff n > \\dfrac{\\ln(${nb(eps / d)})}{\\ln(${qt})} \\approx ${nb(Math.round((Math.log(eps / d) / Math.log(q)) * 100) / 100)}$ (on divise par $\\ln(${qt}) < 0$). Donc $n = ${n}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entier(2, 6);
    if (Math.random() < 0.5) {
      return {
        titre: "Théorème des gendarmes",
        enonce: `Pour tout $n \\geq 1$, $u_n = \\dfrac{${a} + (-1)^n}{n}$.`,
        questions: [
          { texte: "Donner le minorant $m_n$ tel que $m_n \\leq u_n$ obtenu avec $(-1)^n \\geq -1$.", reponse: expr(`(${a - 1})/n`, `\\dfrac{${a - 1}}{n}`, ["n"]), competence: "comparaison", correction: `$(-1)^n \\geq -1$ donc $u_n \\geq \\dfrac{${a - 1}}{n}$.` },
          { texte: "Donner le majorant $M_n$ tel que $u_n \\leq M_n$ obtenu avec $(-1)^n \\leq 1$.", reponse: expr(`(${a + 1})/n`, `\\dfrac{${a + 1}}{n}`, ["n"]), competence: "comparaison", correction: `$(-1)^n \\leq 1$ donc $u_n \\leq \\dfrac{${a + 1}}{n}$.` },
          { texte: "En déduire la limite de $(u_n)$.", reponse: valeur(0), competence: "comparaison", correction: "Les deux bornes tendent vers $0$ : d'après le théorème des gendarmes, $u_n \\to 0$." },
        ],
      };
    }
    return {
      titre: "Théorème de comparaison",
      enonce: `Pour tout $n \\in \\mathbb{N}$, $u_n = n^2 + ${a}(-1)^n\\,n$.`,
      questions: [
        { texte: "Donner le minorant $m_n$ tel que $m_n \\leq u_n$ obtenu avec $(-1)^n \\geq -1$.", reponse: expr(`n^2-${a}n`, `n^2 - ${a}n`, ["n"]), competence: "comparaison", correction: `$${a}(-1)^n n \\geq -${a}n$ donc $u_n \\geq n^2 - ${a}n$.` },
        { texte: "Quelle est la limite de ce minorant ?", reponse: PLUS_INF, competence: "fi", correction: `$n^2 - ${a}n = n(n - ${a}) \\to +\\infty$.` },
        { texte: "En déduire la limite de $(u_n)$.", reponse: PLUS_INF, competence: "comparaison", correction: "$u_n$ est supérieure à une suite qui tend vers $+\\infty$ : par comparaison, $u_n \\to +\\infty$." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const t = choix([2, 4, 5]), C0 = entier(1, 5) * 1000, D = choix([100, 200, 300, 500]);
    const q = 1 + t / 100, L = (-100 * D) / t, V0 = C0 - L; // t divise 100 : ℓ entier
    const cible = C0 * 3;
    let n = 0, C = C0; while (C < cible) { C = q * C + D; n++; }
    return {
      titre: "Placement avec versements",
      enonce: `On place $${C0}$ € à $${t}\\,\\%$ par an ; à la fin de chaque année, après les intérêts, on ajoute $${D}$ €. On note $C_n$ le capital au bout de $n$ années : $C_0 = ${C0}$ et $C_{n+1} = ${nb(q)}\\,C_n + ${D}$.`,
      questions: [
        { texte: "Calculer $C_1$.", reponse: valeur(q * C0 + D), competence: "termes", correction: `$C_1 = ${nb(q)} \\times ${C0} + ${D} = ${nb(q * C0 + D)}$.` },
        { texte: `Déterminer le réel $\\ell$ tel que $\\ell = ${nb(q)}\\,\\ell + ${D}$.`, reponse: valeur(L), competence: "auxiliaire", correction: `$-${nb(t / 100)}\\,\\ell = ${D}$ donc $\\ell = ${nb(L)}$.` },
        { texte: "La suite $V_n = C_n - \\ell$ est géométrique. Quelle est sa raison ?", reponse: valeur(q), competence: "auxiliaire", correction: `$V_{n+1} = ${nb(q)}C_n + ${D} - (${nb(q)}\\ell + ${D}) = ${nb(q)}V_n$.` },
        { texte: "Exprimer $C_n$ en fonction de $n$.", reponse: expr(`${V0}*${q}^n+(${L})`, `${nb(V0)} \\times ${nb(q)}^n - ${nb(-L)}`, ["n"]), competence: "auxiliaire", correction: `$V_0 = ${C0} - (${nb(L)}) = ${nb(V0)}$, donc $C_n = V_n + \\ell = ${nb(V0)} \\times ${nb(q)}^n - ${nb(-L)}$.` },
        { texte: `Au bout de combien d'années le capital dépasse-t-il $${cible}$ € pour la première fois ?`, reponse: valeur(n), competence: "seuil", correction: `On calcule les termes (tableur ou boucle) : $C_{${n - 1}} < ${cible} \\leq C_{${n}}$. Il faut $${n}$ ans.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const k = entier(1, 5);
    return {
      titre: "Conjecturer puis démontrer",
      enonce: `On pose $u_0 = ${texFrac(1, k)}$ et, pour tout $n$, $u_{n+1} = \\dfrac{u_n}{1 + u_n}$.`,
      questions: [
        { texte: "Calculer $u_1$.", reponse: fraction(1, k + 1), competence: "termes", correction: `$u_1 = \\dfrac{${texFrac(1, k)}}{1 + ${texFrac(1, k)}} = ${texFrac(1, k + 1)}$.` },
        { texte: "Calculer $u_2$.", reponse: fraction(1, k + 2), competence: "termes", correction: `$u_2 = \\dfrac{${texFrac(1, k + 1)}}{1 + ${texFrac(1, k + 1)}} = ${texFrac(1, k + 2)}$.` },
        { texte: "Conjecturer l'expression de $u_n$ en fonction de $n$.", reponse: expr(`1/(n+${k})`, `\\dfrac{1}{n + ${k}}`, ["n"]), competence: "termes", correction: `On conjecture $u_n = \\dfrac{1}{n + ${k}}$.` },
        { texte: "Quelle méthode permet de démontrer cette conjecture ?", reponse: qcm(["un raisonnement par récurrence", "un contre-exemple", "calculer $u_3$"], 0), competence: "recurrence", correction: `Récurrence : si $u_n = \\dfrac{1}{n + ${k}}$, alors $u_{n+1} = \\dfrac{\\frac{1}{n + ${k}}}{1 + \\frac{1}{n + ${k}}} = \\dfrac{1}{n + ${k + 1}}$.` },
        { texte: "Déterminer la limite de $(u_n)$.", reponse: valeur(0), competence: "operations", correction: `$n + ${k} \\to +\\infty$ donc $u_n \\to 0$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
