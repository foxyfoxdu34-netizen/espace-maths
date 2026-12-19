// Banque d'exercices interactifs : Terminale, Sommes de variables aléatoires.
import { entier, entierNonNul, choix, melanger, nb, texFrac, frac, expr, valeur, fraction, qcm, qcmMelange, par, arrondie, arrondi } from "../outils.js";

const competences = {
  rappels: { libelle: "Espérance, variance, écart type d'une loi", partie: "Cours", titre: "1. Rappels" },
  affine: { libelle: "Transformation affine aX + b", partie: "Cours", titre: "2. Transformation affine" },
  somme: { libelle: "Somme de deux variables aléatoires", partie: "Cours", titre: "3. Somme de deux" },
  binom: { libelle: "Loi binomiale vue comme une somme", partie: "Cours", titre: "4. Application" },
  echantillon: { libelle: "Échantillon : somme et moyenne", partie: "Cours", titre: "5. Échantillon" },
  linearite: { libelle: "Espérance par linéarité", partie: "Fiches méthodes", titre: "Calculer une espérance" },
  variance: { libelle: "Calculer une variance", partie: "Fiches méthodes", titre: "Calculer une variance" },
  moyenne: { libelle: "Échantillon et moyenne", partie: "Fiches méthodes", titre: "Échantillon et moyenne" },
};
const coefTex = (a) => (a === 1 ? "" : a === -1 ? "-" : String(a));
const affine = (a, b, X = "X") => `${coefTex(a)}${X} ${b < 0 ? "-" : "+"} ${Math.abs(b)}`;

// Loi à 3 valeurs : probabilités en dixièmes
function loiAuHasard() {
  const xs = melanger([-3, -2, -1, 0, 1, 2, 3, 4, 5]).slice(0, 3).sort((a, b) => a - b);
  const p1 = entier(1, 6), p2 = entier(1, 8 - p1), p3 = 10 - p1 - p2;
  const ps = [p1, p2, p3];
  const E10 = xs.reduce((s, x, i) => s + x * ps[i], 0); // 10 E
  const E2_10 = xs.reduce((s, x, i) => s + x * x * ps[i], 0); // 10 E(X²)
  // V = E(X²) − E² = E2_10/10 − E10²/100 = (10 E2_10 − E10²)/100
  return { xs, ps, E: frac(E10, 10), V: frac(10 * E2_10 - E10 * E10, 100), E2: frac(E2_10, 10) };
}
const tableau = (xs, ps) => `\\begin{array}{|c|${"c|".repeat(xs.length)}}\\hline x_i & ${xs.join(" & ")} \\\\ \\hline P(X = x_i) & ${ps.map((p) => nb(p / 10)).join(" & ")} \\\\ \\hline\\end{array}`;

const automatismes = [
  () => {
    const E = entier(-9, 9), a = entierNonNul(-5, 5), b = entier(-9, 9);
    return { texte: `$E(X) = ${E}$. Calculer $E(${affine(a, b)})$.`, reponse: valeur(a * E + b), competence: "affine", correction: `$E(aX + b) = aE(X) + b = ${a} \\times ${par(E)} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${a * E + b}$.` };
  },
  () => {
    const V = entier(1, 12), a = entierNonNul(-5, 5), b = entier(-9, 9);
    return { texte: `$V(X) = ${V}$. Calculer $V(${affine(a, b)})$.`, reponse: valeur(a * a * V), competence: "affine", correction: `$V(aX + b) = a^2V(X) = ${a * a} \\times ${V} = ${a * a * V}$ (la constante $b$ ne change pas la dispersion).` };
  },
  () => {
    const s = entier(1, 9), a = entierNonNul(-5, 5), b = entier(-9, 9);
    return { texte: `$\\sigma(X) = ${s}$. Calculer $\\sigma(${affine(a, b)})$.`, reponse: valeur(Math.abs(a) * s), competence: "affine", correction: `$\\sigma(aX + b) = |a|\\sigma(X) = ${Math.abs(a)} \\times ${s} = ${Math.abs(a) * s}$.` };
  },
  () => {
    const e1 = entier(-9, 9), e2 = entier(-9, 9), a = entierNonNul(-3, 3), b = entierNonNul(-3, 3);
    return { texte: `$E(X) = ${e1}$ et $E(Y) = ${e2}$. Calculer $E(${coefTex(a)}X ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}Y)$.`, reponse: valeur(a * e1 + b * e2), competence: "linearite", correction: `Linéarité de l'espérance (toujours vraie) : $${a} \\times ${par(e1)} + ${par(b)} \\times ${par(e2)} = ${a * e1 + b * e2}$.` };
  },
  () => {
    const v1 = entier(1, 9), v2 = entier(1, 9), a = entierNonNul(-3, 3), b = entierNonNul(-3, 3);
    return { texte: `$X$ et $Y$ sont indépendantes, $V(X) = ${v1}$, $V(Y) = ${v2}$. Calculer $V(${coefTex(a)}X ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}Y)$.`, reponse: valeur(a * a * v1 + b * b * v2), competence: "somme", correction: `Variables indépendantes : $V(aX + bY) = a^2V(X) + b^2V(Y) = ${a * a} \\times ${v1} + ${b * b} \\times ${v2} = ${a * a * v1 + b * b * v2}$.` };
  },
  () => {
    const m = entier(-5, 10), v = entier(1, 9), n = choix([10, 20, 25, 50, 100]);
    return choix([
      { texte: `$(X_1, \\dots, X_{${n}})$ est un échantillon d'une loi d'espérance $${m}$ et de variance $${v}$. $E(S_n) = \\dots$ où $S_n = X_1 + \\dots + X_{${n}}$.`, reponse: valeur(n * m), competence: "echantillon", correction: `$E(S_n) = nE(X) = ${n} \\times ${par(m)} = ${n * m}$.` },
      { texte: `$(X_1, \\dots, X_{${n}})$ est un échantillon d'une loi d'espérance $${m}$ et de variance $${v}$. $V(S_n) = \\dots$ où $S_n = X_1 + \\dots + X_{${n}}$.`, reponse: valeur(n * v), competence: "echantillon", correction: `$V(S_n) = nV(X) = ${n} \\times ${v} = ${n * v}$.` },
      { texte: `$(X_1, \\dots, X_{${n}})$ est un échantillon d'une loi d'espérance $${m}$ et de variance $${v}$. $E(M_n) = \\dots$ où $M_n$ est la moyenne.`, reponse: valeur(m), competence: "moyenne", correction: `$E(M_n) = E(X) = ${m}$.` },
      { texte: `$(X_1, \\dots, X_{${n}})$ est un échantillon d'une loi d'espérance $${m}$ et de variance $${v}$. $V(M_n) = \\dots$ où $M_n$ est la moyenne.`, reponse: fraction(v, n), competence: "moyenne", correction: `$V(M_n) = \\dfrac{V(X)}{n} = \\dfrac{${v}}{${n}}${frac(v, n).q !== n ? ` = ${texFrac(v, n)}` : ""}$.` },
    ]);
  },
  () => {
    const L = loiAuHasard();
    return { texte: `Loi de $X$ : $${tableau(L.xs, L.ps)}$. Calculer $E(X)$.`, reponse: fraction(L.E.p, L.E.q), competence: "rappels", correction: `$E(X) = ${L.xs.map((x, i) => `${par(x)} \\times ${nb(L.ps[i] / 10)}`).join(" + ")} = ${texFrac(L.E.p, L.E.q)}$.` };
  },
  () => {
    const L = loiAuHasard();
    return { texte: `Loi de $X$ : $${tableau(L.xs, L.ps)}$. Calculer $V(X)$.`, reponse: fraction(L.V.p, L.V.q), competence: "variance", correction: `$E(X) = ${texFrac(L.E.p, L.E.q)}$ et $E(X^2) = ${texFrac(L.E2.p, L.E2.q)}$, donc $V(X) = E(X^2) - E(X)^2 = ${texFrac(L.V.p, L.V.q)}$.` };
  },
  () => {
    const n = entier(5, 100), p = choix([0.1, 0.2, 0.25, 0.5, 0.4]);
    return { texte: `$X = X_1 + \\dots + X_{${n}}$ où les $X_i$ sont des variables de Bernoulli indépendantes de paramètre $${nb(p)}$. $V(X) = \\dots$`, reponse: valeur(n * p * (1 - p)), competence: "binom", correction: `Somme de variables indépendantes : $V(X) = ${n} \\times ${nb(p)} \\times ${nb(1 - p)} = ${nb(n * p * (1 - p))}$.` };
  },
  () => {
    const s = entier(2, 12), n = choix([4, 9, 16, 25, 36, 100]);
    return { texte: `$\\sigma(X) = ${s}$. Écart type de la moyenne $M_n$ d'un échantillon de taille $${n}$ ?`, reponse: fraction(s, Math.sqrt(n)), competence: "moyenne", correction: `$\\sigma(M_n) = \\dfrac{\\sigma(X)}{\\sqrt{n}} = \\dfrac{${s}}{${Math.sqrt(n)}} = ${texFrac(s, Math.sqrt(n))}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const L = loiAuHasard(), a = entierNonNul(-3, 3), b = entier(-5, 5);
    return {
      titre: "Loi donnée par un tableau",
      enonce: `La loi de $X$ est : $${tableau(L.xs, L.ps)}$`,
      questions: [
        { texte: "$E(X) = \\dots$", reponse: fraction(L.E.p, L.E.q), competence: "rappels", correction: `$${L.xs.map((x, i) => `${par(x)} \\times ${nb(L.ps[i] / 10)}`).join(" + ")} = ${texFrac(L.E.p, L.E.q)}$.` },
        { texte: "$V(X) = \\dots$", reponse: fraction(L.V.p, L.V.q), competence: "variance", correction: `$E(X^2) = ${texFrac(L.E2.p, L.E2.q)}$, $V(X) = E(X^2) - E(X)^2 = ${texFrac(L.V.p, L.V.q)}$.` },
        { texte: `$E(${affine(a, b)}) = \\dots$`, reponse: fraction(a * L.E.p + b * L.E.q, L.E.q), competence: "affine", correction: `$${a}E(X) ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${texFrac(a * L.E.p + b * L.E.q, L.E.q)}$.` },
        { texte: `$V(${affine(a, b)}) = \\dots$`, reponse: fraction(a * a * L.V.p, L.V.q), competence: "affine", correction: `$${a * a}V(X) = ${texFrac(a * a * L.V.p, L.V.q)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = choix([10, 20]), p = choix([0.2, 0.25, 0.5]), g = entier(2, 6), m = entier(5, 15);
    const E = n * p, V = n * p * (1 - p);
    return {
      titre: "Jeu de hasard",
      enonce: `On joue $${n}$ parties indépendantes, chacune gagnée avec la probabilité $${nb(p)}$. Chaque partie gagnée rapporte $${g}$ € ; la participation totale coûte $${m}$ €. $X$ est le nombre de parties gagnées et $G = ${g}X - ${m}$ le gain.`,
      questions: [
        { texte: "$E(X) = \\dots$", reponse: valeur(E), competence: "binom", correction: `$X \\sim \\mathcal{B}(${n}\\,;${nb(p)})$, $E(X) = ${nb(E)}$.` },
        { texte: "$E(G) = \\dots$", reponse: valeur(g * E - m), competence: "affine", correction: `$E(G) = ${g}E(X) - ${m} = ${nb(g * E - m)}$.` },
        { texte: "$V(G) = \\dots$", reponse: valeur(g * g * V), competence: "affine", correction: `$V(G) = ${g * g}V(X) = ${g * g} \\times ${nb(V)} = ${nb(g * g * V)}$.` },
        { texte: "Le jeu est-il favorable au joueur ?", reponse: qcm(["oui", "non", "il est équitable"], g * E - m > 0 ? 0 : g * E - m < 0 ? 1 : 2), competence: "linearite", correction: `$E(G) = ${nb(g * E - m)}$ : ${g * E - m > 0 ? "positif, favorable." : g * E - m < 0 ? "négatif, défavorable." : "nul, jeu équitable."}` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const k = choix([2, 3, 4]);
    return {
      titre: "Somme de dés",
      enonce: `On lance $${k}$ dés équilibrés à 6 faces, indépendamment. $S$ est la somme des faces.`,
      questions: [
        { texte: "Espérance d'un dé :", reponse: fraction(7, 2), competence: "rappels", correction: "$\\dfrac{1 + 2 + \\dots + 6}{6} = \\dfrac{7}{2}$." },
        { texte: "Variance d'un dé :", reponse: fraction(35, 12), competence: "variance", correction: "$E(X^2) = \\dfrac{91}{6}$, $V(X) = \\dfrac{91}{6} - \\dfrac{49}{4} = \\dfrac{35}{12}$." },
        { texte: "$E(S) = \\dots$", reponse: fraction(7 * k, 2), competence: "linearite", correction: `$E(S) = ${k} \\times \\dfrac{7}{2} = ${texFrac(7 * k, 2)}$.` },
        { texte: "$V(S) = \\dots$", reponse: fraction(35 * k, 12), competence: "somme", correction: `Dés indépendants : $V(S) = ${k} \\times \\dfrac{35}{12} = ${texFrac(35 * k, 12)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const m = entier(10, 60), s = entier(2, 9), n = choix([25, 49, 100, 64]);
    return {
      titre: "Échantillon de mesures",
      enonce: `La masse d'un objet est une variable aléatoire d'espérance $${m}$ g et d'écart type $${s}$ g. On pèse un lot de $${n}$ objets indépendants ; $S$ est la masse totale et $M$ la masse moyenne.`,
      questions: [
        { texte: "$E(S) = \\dots$", reponse: valeur(n * m), competence: "echantillon", correction: `$E(S) = ${n} \\times ${m} = ${n * m}$.` },
        { texte: "$V(S) = \\dots$", reponse: valeur(n * s * s), competence: "echantillon", correction: `$V(S) = ${n} \\times ${s * s} = ${n * s * s}$.` },
        { texte: "$\\sigma(S) = \\dots$", reponse: valeur(Math.sqrt(n) * s), competence: "echantillon", correction: `$\\sigma(S) = \\sqrt{${n * s * s}} = ${Math.sqrt(n) * s}$.` },
        { texte: "$\\sigma(M) = \\dots$", reponse: fraction(s, Math.sqrt(n)), competence: "moyenne", correction: `$\\sigma(M) = \\dfrac{${s}}{\\sqrt{${n}}} = ${texFrac(s, Math.sqrt(n))}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const e1 = entier(-5, 5), e2 = entier(-5, 5), v1 = entier(1, 6), v2 = entier(1, 6), a = entierNonNul(-3, 3), b = entierNonNul(-3, 3);
    const VZ = a * a * v1 + b * b * v2;
    return {
      titre: "Combinaison de deux variables",
      enonce: `$X$ et $Y$ sont indépendantes avec $E(X) = ${e1}$, $V(X) = ${v1}$, $E(Y) = ${e2}$, $V(Y) = ${v2}$. On pose $Z = ${coefTex(a)}X ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}Y$.`,
      questions: [
        { texte: "$E(Z) = \\dots$", reponse: valeur(a * e1 + b * e2), competence: "linearite", correction: `$${a}E(X) + ${par(b)}E(Y) = ${a * e1 + b * e2}$.` },
        { texte: "$V(Z) = \\dots$", reponse: valeur(VZ), competence: "somme", correction: `$${a * a}V(X) + ${b * b}V(Y) = ${VZ}$ (les coefficients sont élevés au carré, même s'ils sont négatifs).` },
        { texte: `$\\sigma(Z)$${" (arrondi à $10^{-2}$)"} :`, reponse: arrondie(Math.sqrt(VZ), 2), competence: "variance", correction: `$\\sqrt{${VZ}} \\approx ${arrondi(Math.sqrt(VZ), 2)}$.` },
        { texte: "Si $X$ et $Y$ n'étaient pas indépendantes, laquelle de ces formules resterait vraie ?", reponse: qcmMelange("$E(Z) = " + `${a}E(X) + ${par(b)}E(Y)` + "$", "$V(Z) = " + `${a * a}V(X) + ${b * b}V(Y)` + "$"), competence: "linearite", correction: "La linéarité de l'espérance est toujours vraie ; l'additivité des variances demande l'indépendance." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
