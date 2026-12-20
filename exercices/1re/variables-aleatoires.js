// Banque d'exercices interactifs : Première, Variables aléatoires réelles.
import { entier, entierNonNul, choix, melanger, pgcd, nb, texFrac, valeur, fraction, qcm, qcmMelange, vraiFaux, par, arrondie, arrondi } from "../outils.js";

const competences = {
  loi: { libelle: "Variable aléatoire et loi de probabilité", partie: "Cours", titre: "2. Loi de probabilité" },
  esperance: { libelle: "Espérance d'une variable aléatoire", partie: "Cours", titre: "3. Espérance" },
  variance: { libelle: "Variance et écart type", partie: "Cours", titre: "4. Variance et écart type" },
  affine: { libelle: "Espérance et variance de aX + b", partie: "Cours", titre: "5. Transformation affine" },
  determinerLoi: { libelle: "Déterminer la loi d'une variable aléatoire", partie: "Fiches méthodes", titre: "Déterminer la loi d'une variable aléatoire" },
  calculerE: { libelle: "Calculer et interpréter une espérance", partie: "Fiches méthodes", titre: "Calculer espérance, variance et écart type" },
  calculerV: { libelle: "Calculer une variance, un écart type", partie: "Fiches méthodes", titre: "Calculer espérance, variance et écart type" },
  jeu: { libelle: "Gain moyen, jeu équitable", partie: "Fiches méthodes", titre: "Rendre un jeu équitable" },
};

const c = (k) => nb(k / 100);
const d = (k) => nb(k / 10);
const coefTex = (a) => (a === 1 ? "" : a === -1 ? "-" : String(a));
const affine = (a, b, X = "X") => `${coefTex(a)}${X} ${b < 0 ? "-" : "+"} ${Math.abs(b)}`;
// Tableau de loi : xs valeurs, ps probabilités déjà écrites en LaTeX.
const tableau = (xs, ps, X = "X") => `$\\begin{array}{|c|${"c|".repeat(xs.length)}}\\hline x_i & ${xs.join(" & ")} \\\\ \\hline P(${X} = x_i) & ${ps.join(" & ")} \\\\ \\hline\\end{array}$`;
const somme = (t) => t.reduce((s, x) => s + x, 0);
const produits = (xs, ps, f = nb) => xs.map((x, i) => `${f(ps[i])} \\times ${par(x)}`).join(" + ");

// Loi à 3 valeurs, probabilités en dixièmes : E = E10/10, V = V100/100.
function loi3(min = -4, max = 8) {
  const xs = melanger(Array.from({ length: max - min + 1 }, (_, i) => min + i)).slice(0, 3).sort((a, b) => a - b);
  const p1 = entier(1, 6), p2 = entier(1, 8 - p1), ps = [p1, p2, 10 - p1 - p2];
  const E10 = somme(xs.map((x, i) => x * ps[i]));
  const E2_10 = somme(xs.map((x, i) => x * x * ps[i]));
  return { xs, ps, E10, E2_10, V100: 10 * E2_10 - E10 * E10 };
}
// Loi à 4 valeurs, probabilités en centièmes multiples de 5.
function loi4() {
  const xs = melanger([-5, -3, -2, -1, 0, 1, 2, 3, 4, 6, 8, 10]).slice(0, 4).sort((a, b) => a - b);
  let ps;
  do ps = [entier(1, 8), entier(1, 8), entier(1, 8)].map((p) => 5 * p); while (somme(ps) > 95);
  ps.push(100 - somme(ps));
  return { xs, ps };
}

const automatismes = [
  () => {
    const { xs, ps } = loi4(), i = entier(0, 3);
    return {
      texte: `Voici la loi de $X$ (une probabilité manque) :\n\n${tableau(xs, ps.map((p, j) => (j === i ? "p" : c(p))))}\n\nCalculer $p$.`,
      reponse: valeur(ps[i] / 100), competence: "loi",
      correction: `La somme des probabilités vaut $1$ : $p = 1 - (${ps.filter((_, j) => j !== i).map(c).join(" + ")}) = ${c(ps[i])}$.`,
    };
  },
  () => {
    const { xs, ps, E10 } = loi3();
    return { texte: `Calculer $E(X)$ :\n\n${tableau(xs, ps.map(d))}`, reponse: valeur(E10 / 10), competence: "esperance", correction: `$E(X) = ${produits(xs, ps, d)} = ${d(E10)}$.` };
  },
  () => {
    const { xs, ps } = loi4(), k = entier(1, 3), sens = choix(["ge", "lt"]);
    const v = sens === "ge" ? somme(ps.slice(k)) : somme(ps.slice(0, k));
    const ecrit = sens === "ge" ? `P(X \\geq ${xs[k]})` : `P(X < ${xs[k]})`;
    return {
      texte: `Calculer $${ecrit}$ :\n\n${tableau(xs, ps.map(c))}`,
      reponse: valeur(v / 100), competence: "loi",
      correction: `On additionne les probabilités des valeurs ${sens === "ge" ? `supérieures ou égales à $${xs[k]}$` : `strictement inférieures à $${xs[k]}$`} : $${(sens === "ge" ? ps.slice(k) : ps.slice(0, k)).map(c).join(" + ")} = ${c(v)}$.`,
    };
  },
  () => {
    const E = entier(-4, 4), V = entier(1, 12);
    return { texte: `$E(X) = ${E}$ et $E(X^2) = ${V + E * E}$. Calculer $V(X)$.`, reponse: valeur(V), competence: "variance", correction: `Formule de König-Huygens : $V(X) = E(X^2) - E(X)^2 = ${V + E * E} - ${par(E)}^2 = ${V}$.` };
  },
  () => {
    const s = choix([1, 2, 3, 4, 5, 6, 7, 8, 0.5, 1.5, 2.5, 0.2, 0.3, 1.2]);
    return { texte: `$V(X) = ${nb(s * s)}$. Calculer l'écart type $\\sigma(X)$.`, reponse: valeur(s), competence: "variance", correction: `$\\sigma(X) = \\sqrt{V(X)} = \\sqrt{${nb(s * s)}} = ${nb(s)}$.` };
  },
  () => {
    const E = entier(-6, 9), a = entierNonNul(-4, 6), b = entierNonNul(-9, 9);
    return { texte: `$E(X) = ${E}$ et $Y = ${affine(a, b)}$. Calculer $E(Y)$.`, reponse: valeur(a * E + b), competence: "affine", correction: `$E(Y) = ${a === 1 ? "" : `${a}`}E(X) ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${a === 1 ? "" : `${a} \\times `}${par(E)} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${a * E + b}$.` };
  },
  () => {
    const V = entier(1, 10), a = entierNonNul(-4, 5), b = entierNonNul(-9, 9);
    return { texte: `$V(X) = ${V}$ et $Y = ${affine(a, b)}$. Calculer $V(Y)$.`, reponse: valeur(a * a * V), competence: "affine", correction: `$V(aX + b) = a^2 V(X) = ${par(a)}^2 \\times ${V} = ${a * a * V}$ : ajouter $${b}$ ne change pas la dispersion.` };
  },
  () => {
    const E = choix([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6]), m = choix([1, 2, 3, 4, 5]);
    return { texte: `À un jeu, le gain brut $X$ (en euros) vérifie $E(X) = ${nb(E)}$. La partie coûte $${m}$ €. Quelle est l'espérance du gain net $G = X - ${m}$ ?`, reponse: valeur(E - m), competence: "jeu", correction: `$E(G) = E(X) - ${m} = ${nb(E)} - ${m} = ${nb(E - m)}$.` };
  },
  () => {
    const n = choix([4, 6, 8, 10, 12, 20]), k = entier(1, 3), g = (n * entier(1, 4)) / pgcd(n, k);
    const m = (g * k) / n;
    return {
      texte: `On lance un dé équilibré à $${n}$ faces. On gagne $${g}$ € si on obtient ${k === 1 ? `la face $${n}$` : `l'une des faces $${Array.from({ length: k }, (_, i) => n - k + 1 + i).join("$, $")}$`}, rien sinon. Quelle mise rend le jeu équitable ?`,
      reponse: valeur(m), competence: "jeu",
      correction: `Le gain brut moyen est $${g} \\times \\dfrac{${k}}{${n}} = ${nb(m)}$ € : le jeu est équitable si la mise vaut $${nb(m)}$ €.`,
    };
  },
  () => ({
    texte: "À un jeu, le gain $G$ vérifie $E(G) = -0{,}5$. Que signifie ce résultat ?",
    reponse: qcmMelange("Sur un grand nombre de parties, on perd en moyenne 0,50 € par partie.", "On perd 0,50 € à chaque partie.", "On a une chance sur deux de perdre.", "Le jeu est équitable."),
    competence: "calculerE", correction: "L'espérance est la moyenne des gains sur un très grand nombre de parties : en moyenne on perd $0{,}50$ € par partie (le jeu est défavorable).",
  }),
  () => {
    const [t, v, corr] = choix([
      ["Une variance est toujours positive ou nulle.", true, "C'est une somme de termes $p_i(x_i - E(X))^2$ positifs."],
      ["$V(X + 3) = V(X) + 3$.", false, "$V(X + 3) = V(X)$ : une translation ne change pas la dispersion."],
      ["$E(X)$ est forcément une des valeurs prises par $X$.", false, "Par exemple pour un dé, $E(X) = 3{,}5$."],
      ["$V(2X) = 2V(X)$.", false, "$V(2X) = 2^2V(X) = 4V(X)$."],
      ["$\\sigma(-X) = \\sigma(X)$.", true, "$V(-X) = (-1)^2V(X) = V(X)$, donc les écarts types sont égaux."],
      ["$E(2X + 1) = 2E(X) + 1$.", true, "Linéarité de l'espérance : $E(aX + b) = aE(X) + b$."],
    ]);
    return { texte: `Vrai ou faux ? ${t}`, reponse: vraiFaux(v), competence: choix(["variance", "affine"]), correction: corr };
  },
  () => {
    const n = choix([4, 6, 8, 10, 12, 20]);
    return { texte: `$X$ est le résultat d'un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$. Calculer $E(X)$.`, reponse: fraction(n + 1, 2), competence: "calculerE", correction: `Chaque face a la probabilité $\\dfrac{1}{${n}}$ : $E(X) = \\dfrac{1 + 2 + \\dots + ${n}}{${n}} = \\dfrac{${(n * (n + 1)) / 2}}{${n}} = ${nb((n + 1) / 2)}$.` };
  },
  () => {
    const s = entier(2, 12), k = 6 - Math.abs(s - 7);
    return { texte: `On lance deux dés équilibrés et $S$ est la somme des faces. Calculer $P(S = ${s})$.`, reponse: fraction(k, 36), competence: "determinerLoi", correction: `Il y a $36$ couples équiprobables, dont $${k}$ de somme $${s}$ : $P(S = ${s}) = \\dfrac{${k}}{36}${texFrac(k, 36) !== `\\dfrac{${k}}{36}` ? ` = ${texFrac(k, 36)}` : ""}$.` };
  },
  () => {
    const a = entier(-10, 5), b = a + entier(1, 15), p = entier(1, 9);
    const E10 = a * p + b * (10 - p);
    return { texte: `$X$ prend la valeur $${a}$ avec la probabilité $${d(p)}$ et la valeur $${b}$ sinon. Calculer $E(X)$.`, reponse: valeur(E10 / 10), competence: "esperance", correction: `$P(X = ${b}) = ${d(10 - p)}$, donc $E(X) = ${d(p)} \\times ${par(a)} + ${d(10 - p)} \\times ${par(b)} = ${d(E10)}$.` };
  },
  () => {
    const { xs, ps, E10 } = loi3(-4, 6);
    return {
      texte: `La loi de $X$ est donnée ci-dessous et $E(X) = ${d(E10)}$. Calculer $x$.\n\n${tableau([xs[0], xs[1], "x"], ps.map(d))}`,
      reponse: valeur(xs[2]), competence: "calculerE",
      correction: `$${d(ps[0])} \\times ${par(xs[0])} + ${d(ps[1])} \\times ${par(xs[1])} + ${d(ps[2])}x = ${d(E10)}$, donc $${d(ps[2])}x = ${d(E10 - xs[0] * ps[0] - xs[1] * ps[1])}$ et $x = ${xs[2]}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const { xs, ps } = loi4(), i = entier(0, 3);
    const pos = somme(ps.filter((_, j) => xs[j] >= 0)), E100 = somme(xs.map((x, j) => x * ps[j]));
    return {
      titre: "Compléter une loi",
      enonce: `Une variable aléatoire $X$ a pour loi :\n\n${tableau(xs, ps.map((p, j) => (j === i ? "p" : c(p))))}`,
      questions: [
        { texte: "$p = \\dots$", reponse: valeur(ps[i] / 100), competence: "loi", correction: `La somme des probabilités vaut $1$ : $p = ${c(ps[i])}$.` },
        { texte: "$P(X \\geq 0) = \\dots$", reponse: valeur(pos / 100), competence: "loi", correction: `On additionne les probabilités des valeurs positives ou nulles : $${c(pos)}$.` },
        { texte: "$E(X) = \\dots$", reponse: valeur(E100 / 100), competence: "esperance", correction: `$E(X) = ${produits(xs, ps, c)} = ${c(E100)}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const n = choix([10, 12, 20]), k1 = entier(1, 3), k2 = entier(2, 5), g1 = choix([10, 20, 50]), g2 = choix([2, 5]);
    const k0 = n - k1 - k2;
    return {
      titre: "Roue de loterie",
      enonce: `Une roue équilibrée comporte $${n}$ secteurs de même taille : $${k1}$ rapportent $${g1}$ €, $${k2}$ rapportent $${g2}$ € et les autres ne rapportent rien. On note $X$ le gain obtenu en tournant la roue une fois.`,
      questions: [
        { texte: `$P(X = ${g1}) = \\dots$`, reponse: fraction(k1, n), competence: "determinerLoi", correction: `$${k1}$ secteurs sur $${n}$ : $${texFrac(k1, n)}$.` },
        { texte: "$P(X = 0) = \\dots$", reponse: fraction(k0, n), competence: "determinerLoi", correction: `$${n} - ${k1} - ${k2} = ${k0}$ secteurs : $${texFrac(k0, n)}$.` },
        { texte: "$E(X) = \\dots$", reponse: fraction(k1 * g1 + k2 * g2, n), competence: "esperance", correction: `$E(X) = ${g1} \\times \\dfrac{${k1}}{${n}} + ${g2} \\times \\dfrac{${k2}}{${n}} + 0 = \\dfrac{${k1 * g1 + k2 * g2}}{${n}} = ${nb((k1 * g1 + k2 * g2) / n)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    let a, b, m;
    do { a = entier(4, 15); b = entier(1, a - 1); m = entier(1, 4); } while (b === m || a === m);
    const E6 = a + 2 * b - 6 * m;
    return {
      titre: "Un jeu de dé",
      enonce: `Pour une mise de $${m}$ €, on lance un dé équilibré. Avec un $6$ on reçoit $${a}$ €, avec un $4$ ou un $5$ on reçoit $${b}$ €, sinon on ne reçoit rien. On note $G$ le gain net (gain reçu moins la mise).`,
      questions: [
        { texte: "Combien de valeurs différentes prend $G$ ?", reponse: valeur(3), competence: "determinerLoi", correction: `$G$ prend les valeurs $${a - m}$, $${b - m}$ et $${-m}$.` },
        { texte: `$P(G = ${b - m}) = \\dots$`, reponse: fraction(1, 3), competence: "determinerLoi", correction: "Deux faces sur six : $\\dfrac{2}{6} = \\dfrac{1}{3}$." },
        { texte: "$E(G) = \\dots$ (fraction)", reponse: fraction(E6, 6), competence: "jeu", correction: `$E(G) = ${par(a - m)} \\times \\dfrac{1}{6} + ${par(b - m)} \\times \\dfrac{2}{6} + (${-m}) \\times \\dfrac{3}{6} = \\dfrac{${E6}}{6}${texFrac(E6, 6) !== `\\dfrac{${E6}}{6}` ? ` = ${texFrac(E6, 6)}` : ""}$.` },
        { texte: "Pour le joueur, ce jeu est :", reponse: qcm(["favorable", "équitable", "défavorable"], E6 > 0 ? 0 : E6 === 0 ? 1 : 2), competence: "jeu", correction: `$E(G) ${E6 > 0 ? ">" : E6 === 0 ? "=" : "<"} 0$ : le jeu est ${E6 > 0 ? "favorable" : E6 === 0 ? "équitable" : "défavorable"} au joueur.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const { xs, ps, E10, E2_10, V100 } = loi3(-3, 6);
    const E = E10 / 10;
    return {
      titre: "Variance et écart type",
      enonce: `La loi de $X$ est :\n\n${tableau(xs, ps.map(d))}`,
      questions: [
        { texte: "$E(X) = \\dots$", reponse: valeur(E), competence: "esperance", correction: `$E(X) = ${produits(xs, ps, d)} = ${d(E10)}$.` },
        { texte: "$V(X) = \\dots$", reponse: valeur(V100 / 100), competence: "calculerV", correction: `$V(X) = ${xs.map((x, i) => `${d(ps[i])}(${x} - ${par(E)})^2`).join(" + ")} = ${c(V100)}$ (ou $E(X^2) - E(X)^2 = ${d(E2_10)} - ${par(E)}^2$).` },
        { texte: `$\\sigma(X)$ (arrondi à $10^{-2}$) :`, reponse: arrondie(Math.sqrt(V100) / 10, 2), competence: "calculerV", correction: `$\\sigma(X) = \\sqrt{${c(V100)}} \\approx ${arrondi(Math.sqrt(V100) / 10, 2)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const r = entier(2, 5), b = entier(2, 5), n = r + b, D = n * (n - 1);
    return {
      titre: "Deux tirages sans remise",
      enonce: `Une urne contient $${r}$ boules rouges et $${b}$ boules bleues. On tire successivement et sans remise deux boules. $X$ est le nombre de boules rouges obtenues.`,
      questions: [
        { texte: "$P(X = 2) = \\dots$", reponse: fraction(r * (r - 1), D), competence: "determinerLoi", correction: `$\\dfrac{${r}}{${n}} \\times \\dfrac{${r - 1}}{${n - 1}} = ${texFrac(r * (r - 1), D)}$ (au second tirage il reste $${n - 1}$ boules dont $${r - 1}$ rouges).` },
        { texte: "$P(X = 0) = \\dots$", reponse: fraction(b * (b - 1), D), competence: "determinerLoi", correction: `$\\dfrac{${b}}{${n}} \\times \\dfrac{${b - 1}}{${n - 1}} = ${texFrac(b * (b - 1), D)}$.` },
        { texte: "$P(X = 1) = \\dots$", reponse: fraction(2 * r * b, D), competence: "loi", correction: `Deux chemins (RB et BR) : $2 \\times \\dfrac{${r}}{${n}} \\times \\dfrac{${b}}{${n - 1}} = ${texFrac(2 * r * b, D)}$ ; on vérifie que la somme des trois probabilités vaut $1$.` },
        { texte: "$E(X) = \\dots$", reponse: fraction(2 * r, n), competence: "esperance", correction: `$E(X) = 1 \\times ${texFrac(2 * r * b, D)} + 2 \\times ${texFrac(r * (r - 1), D)} = \\dfrac{${2 * r * b + 2 * r * (r - 1)}}{${D}} = ${texFrac(2 * r, n)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const xs = [0, 1, 2, 3];
    let ps; do ps = [entier(2, 6), entier(1, 4), entier(1, 3)]; while (somme(ps) > 9);
    ps.push(10 - somme(ps));
    const E10 = somme(xs.map((x, i) => x * ps[i])), E2_10 = somme(xs.map((x, i) => x * x * ps[i])), V100 = 10 * E2_10 - E10 * E10;
    const a = choix([40, 50, 60, 80, 100]), b = choix([20, 30, 50, 100]);
    return {
      titre: "Coût des réparations",
      enonce: `$X$ est le nombre de pannes d'une machine en un mois, de loi :\n\n${tableau(xs, ps.map(d))}\n\nLe coût mensuel d'entretien (en euros) est $C = ${a}X + ${b}$.`,
      questions: [
        { texte: "$E(X) = \\dots$", reponse: valeur(E10 / 10), competence: "esperance", correction: `$E(X) = ${produits(xs, ps, d)} = ${d(E10)}$.` },
        { texte: "$V(X) = \\dots$", reponse: valeur(V100 / 100), competence: "calculerV", correction: `$E(X^2) = ${d(E2_10)}$, donc $V(X) = ${d(E2_10)} - ${d(E10)}^2 = ${c(V100)}$.` },
        { texte: "$E(C) = \\dots$", reponse: valeur((a * E10) / 10 + b), competence: "affine", correction: `$E(C) = ${a}E(X) + ${b} = ${a} \\times ${d(E10)} + ${b} = ${nb((a * E10) / 10 + b)}$ € : c'est le coût moyen mensuel.` },
        { texte: "$V(C) = \\dots$", reponse: valeur((a * a * V100) / 100), competence: "affine", correction: `$V(C) = ${a}^2 V(X) = ${a * a} \\times ${c(V100)} = ${nb((a * a * V100) / 100)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const n = entier(5, 10), k = entier(1, 4), t = entier(1, 3), m = k * t, aEq = n * t;
    let a0; do a0 = aEq + choix([-1, 1]) * 2 * entier(1, 3); while (a0 <= m);
    const E0 = texFrac(k * a0 - m * n, n);
    return {
      titre: "Rendre un jeu équitable",
      enonce: `Une urne contient $${n}$ jetons dont $${k}$ gagnant${k > 1 ? "s" : ""}. Un joueur mise $${m}$ € puis tire un jeton : s'il est gagnant, il reçoit $a$ euros, sinon rien. On note $G$ son gain net.`,
      questions: [
        { texte: "Probabilité de tirer un jeton gagnant :", reponse: fraction(k, n), competence: "determinerLoi", correction: `$P = \\dfrac{${k}}{${n}}$.` },
        { texte: `Pour $a = ${a0}$, calculer $E(G)$ (fraction) :`, reponse: fraction(k * a0 - m * n, n), competence: "jeu", correction: `$G$ vaut $${a0 - m}$ avec la probabilité $\\dfrac{${k}}{${n}}$ et $${-m}$ sinon : $E(G) = ${par(a0 - m)} \\times \\dfrac{${k}}{${n}} + (${-m}) \\times \\dfrac{${n - k}}{${n}} = ${E0}$.` },
        { texte: "Valeur de $a$ rendant le jeu équitable :", reponse: valeur(aEq), competence: "jeu", correction: `$E(G) = \\dfrac{${k}a}{${n}} - ${m} = 0 \\iff a = \\dfrac{${m} \\times ${n}}{${k}} = ${aEq}$.` },
        { texte: `Avec $a = ${a0}$, gain net total moyen attendu sur $${n * 10}$ parties :`, reponse: valeur((n * 10 * (k * a0 - m * n)) / n), competence: "calculerE", correction: `En moyenne $${n * 10} \\times E(G) = ${n * 10} \\times ${E0} = ${10 * (k * a0 - m * n)}$ €.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const E = entier(3, 8), p = entier(1, 4), d1 = entier(1, 4);
    let d2; do d2 = entier(1, 5); while (d2 * d2 * 10 === 2 * p * d1 * d1);
    const VA10 = 2 * p * d1 * d1, VB = d2 * d2;
    const plusRisque = VA10 > 10 * VB ? 0 : 1;
    return {
      titre: "Comparer deux placements",
      enonce: `Le gain annuel (en centaines d'euros) de deux placements est modélisé par deux variables aléatoires $A$ et $B$ :\n\n${tableau([E - d1, E, E + d1], [d(p), d(10 - 2 * p), d(p)], "A")}\n\n${tableau([E - d2, E + d2], ["0{,}5", "0{,}5"], "B")}`,
      questions: [
        { texte: "$E(A) = \\dots$", reponse: valeur(E), competence: "esperance", correction: `$E(A) = ${d(p)} \\times ${E - d1} + ${d(10 - 2 * p)} \\times ${E} + ${d(p)} \\times ${E + d1} = ${E}$.` },
        { texte: "$E(B) = \\dots$", reponse: valeur(E), competence: "esperance", correction: `$E(B) = 0{,}5 \\times ${E - d2} + 0{,}5 \\times ${E + d2} = ${E}$ : même gain moyen.` },
        { texte: "$V(A) = \\dots$", reponse: valeur(VA10 / 10), competence: "calculerV", correction: `$V(A) = ${d(p)} \\times ${par(-d1)}^2 + ${d(10 - 2 * p)} \\times 0^2 + ${d(p)} \\times ${d1}^2 = ${d(VA10)}$.` },
        { texte: "$V(B) = \\dots$", reponse: valeur(VB), competence: "calculerV", correction: `$V(B) = 0{,}5 \\times ${par(-d2)}^2 + 0{,}5 \\times ${d2}^2 = ${VB}$.` },
        { texte: "Quel placement est le plus risqué ?", reponse: qcm(["le placement A", "le placement B"], plusRisque), competence: "variance", correction: `À espérance égale, le plus risqué est celui dont la variance (la dispersion) est la plus grande : ${plusRisque === 0 ? "$A$" : "$B$"}.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    let cc, a, b;
    do { cc = entier(1, 3); a = entier(1, Math.floor((9 * cc - 1) / 2)); b = 9 * cc - 2 * a; } while (b === a);
    const c0 = cc + 1, E36 = 6 * a + 3 * b - 27 * c0, V36 = 6 * a * a + 3 * b * b + 27 * cc * cc;
    return {
      titre: "Jeu à deux dés",
      enonce: `On lance deux dés équilibrés et on note $S$ la somme. Si $S = 7$, on gagne $${a}$ € ; si $S \\geq 11$, on gagne $${b}$ € ; sinon on perd $c$ euros. On note $G$ le gain algébrique.`,
      questions: [
        { texte: "$P(S = 7) = \\dots$", reponse: fraction(1, 6), competence: "determinerLoi", correction: "$6$ couples sur $36$ : $(1,6), (2,5), \\dots, (6,1)$, d'où $\\dfrac{6}{36} = \\dfrac{1}{6}$." },
        { texte: "$P(S \\geq 11) = \\dots$", reponse: fraction(1, 12), competence: "determinerLoi", correction: "$(5,6)$, $(6,5)$, $(6,6)$ : $\\dfrac{3}{36} = \\dfrac{1}{12}$." },
        { texte: `Pour $c = ${c0}$, calculer $E(G)$ (fraction) :`, reponse: fraction(E36, 36), competence: "jeu", correction: `$P(\\text{perdre}) = 1 - \\dfrac{1}{6} - \\dfrac{1}{12} = \\dfrac{3}{4}$, donc $E(G) = ${a} \\times \\dfrac{1}{6} + ${b} \\times \\dfrac{1}{12} - ${c0} \\times \\dfrac{3}{4} = ${texFrac(E36, 36)}$.` },
        { texte: "Valeur de $c$ rendant le jeu équitable :", reponse: valeur(cc), competence: "jeu", correction: `$E(G) = \\dfrac{${a}}{6} + \\dfrac{${b}}{12} - \\dfrac{3c}{4} = \\dfrac{${2 * a + b} - 9c}{12} = 0 \\iff c = ${cc}$.` },
        { texte: `Pour cette valeur de $c$, calculer $V(G)$ (fraction) :`, reponse: fraction(V36, 36), competence: "calculerV", correction: `$E(G) = 0$, donc $V(G) = E(G^2) = ${a}^2 \\times \\dfrac{1}{6} + ${b}^2 \\times \\dfrac{1}{12} + ${cc}^2 \\times \\dfrac{3}{4} = ${texFrac(V36, 36)}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
