// Banque d'exercices interactifs : Maths expertes, chaînes de Markov.
import { entier, choix, nb, frac, texFrac, expr, valeur, fraction, vraiFaux, qcmMelange } from "../outils.js";
import { texMat, mulM, puissM, net, netM } from "../matrices.js";

const competences = {
  chaine: { libelle: "Chaîne de Markov", partie: "Cours", titre: "1. Chaîne de Markov" },
  transition: { libelle: "Matrice de transition et graphe", partie: "Cours", titre: "2. Matrice de transition" },
  distribution: { libelle: "Distribution après n étapes", partie: "Cours", titre: "3. Distribution" },
  invariante: { libelle: "Distribution invariante", partie: "Cours", titre: "4. Distribution invariante" },
  modeliser: { libelle: "Modéliser par une chaîne de Markov", partie: "Fiches méthodes", titre: "Modéliser" },
  etapeN: { libelle: "Calculer une distribution à l'étape n", partie: "Fiches méthodes", titre: "Calculer une distribution" },
  trouverInv: { libelle: "Trouver une distribution invariante", partie: "Fiches méthodes", titre: "Trouver une distribution invariante" },
  limite: { libelle: "Limite d'une chaîne à deux états", partie: "Fiches méthodes", titre: "Étudier la limite" },
};

const DIX = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// Chaîne à deux états : P = [[1 − p, p], [q, 1 − q]], p et q en dixièmes
const deuxEtats = () => { const p = choix(DIX) / 10, q = choix(DIX) / 10; return [p, q, [[net(1 - p), p], [q, net(1 - q)]]]; };
function troisEtats() {
  const ligne = () => { let a, b; do { a = entier(0, 9); b = entier(0, 9); } while (a + b > 10); return [a / 10, b / 10, net((10 - a - b) / 10)]; };
  return [ligne(), ligne(), ligne()];
}
// Matrices 3 × 3 dont la distribution invariante est simple
const INVARIANTES = [
  { P: [[0.5, 0.5, 0], [0.25, 0.5, 0.25], [0, 0.5, 0.5]], pi: [[1, 4], [1, 2], [1, 4]] },
  { P: [[0.5, 0.25, 0.25], [0.5, 0, 0.5], [0.25, 0.25, 0.5]], pi: [[2, 5], [1, 5], [2, 5]] },
  { P: [[0.8, 0.2, 0], [0.2, 0.6, 0.2], [0, 0.2, 0.8]], pi: [[1, 3], [1, 3], [1, 3]] },
  { P: [[0.6, 0.4, 0], [0.2, 0.6, 0.2], [0, 0.4, 0.6]], pi: [[1, 4], [1, 2], [1, 4]] },
  { P: [[0.7, 0.3, 0], [0.1, 0.8, 0.1], [0, 0.3, 0.7]], pi: [[1, 5], [3, 5], [1, 5]] },
];
const ETATS = ["1", "2", "3"];

const automatismes = [
  () => {
    const P = troisEtats(), i = entier(0, 2), j = entier(0, 2);
    const affiche = P.map((l, a) => l.map((x, b) => (a === i && b === j ? "x" : nb(x))));
    return { texte: `Matrice de transition $${texMat(affiche, String)}$. Que vaut $x$ ?`, reponse: valeur(P[i][j]), competence: "transition", correction: `La somme de la ligne $${i + 1}$ vaut $1$ : $x = 1 - ${nb(net(1 - P[i][j]))} = ${nb(P[i][j])}$.` };
  },
  () => {
    const s = choix([60, 70, 75, 80, 90]), quoi = entier(0, 1);
    return { texte: `Un client fidèle (état F) reste fidèle le mois suivant dans $${s}\\,\\%$ des cas, sinon il devient infidèle (état N). Probabilité de transition $p_{${quoi ? "FN" : "FF"}}$ ?`, reponse: valeur(quoi ? net(1 - s / 100) : s / 100), competence: "modeliser", correction: `$p_{FF} = ${nb(s / 100)}$ et $p_{FN} = 1 - ${nb(s / 100)} = ${nb(net(1 - s / 100))}$.` };
  },
  () => {
    const [, , P] = deuxEtats(), a = choix(DIX) / 10, pi0 = [[a, net(1 - a)]], pi1 = netM(mulM(pi0, P)), j = entier(0, 1);
    return { texte: `$P = ${texMat(P)}$ et $\\pi_0 = ${texMat(pi0)}$. Coefficient ${j + 1} de $\\pi_1$ ?`, reponse: valeur(pi1[0][j]), competence: "distribution", correction: `$\\pi_1 = \\pi_0P$ : $${nb(a)} \\times ${nb(P[0][j])} + ${nb(net(1 - a))} \\times ${nb(P[1][j])} = ${nb(pi1[0][j])}$.` };
  },
  () => {
    const [, , P] = deuxEtats(), P2 = netM(mulM(P, P)), i = entier(0, 1), j = entier(0, 1);
    return { texte: `$P = ${texMat(P)}$. Probabilité de passer de l'état ${i + 1} à l'état ${j + 1} en deux étapes ?`, reponse: valeur(P2[i][j]), competence: "distribution", correction: `Coefficient $(${i + 1}, ${j + 1})$ de $P^2 = ${texMat(P2)}$ : $${nb(P[i][0])} \\times ${nb(P[0][j])} + ${nb(P[i][1])} \\times ${nb(P[1][j])}$.` };
  },
  () => {
    const [p, q, P] = deuxEtats(), j = entier(0, 1), P10 = Math.round(p * 10), Q10 = Math.round(q * 10);
    return { texte: `$P = ${texMat(P)}$. Coefficient ${j + 1} de la distribution invariante ?`, reponse: fraction(j ? P10 : Q10, P10 + Q10), competence: "invariante", correction: `$\\pi = \\left(\\dfrac{q}{p + q}\\ \\ \\dfrac{p}{p + q}\\right)$ avec $p = ${nb(p)}$, $q = ${nb(q)}$ : $${texFrac(j ? P10 : Q10, P10 + Q10)}$.` };
  },
  () => {
    const C = choix(INVARIANTES), juste = Math.random() < 0.5;
    const pi = juste ? C.pi.map(([a, b]) => a / b) : [1 / 3, 1 / 3, 1 / 3];
    const ok = netM(mulM([pi], C.P))[0].every((x, k) => Math.abs(x - pi[k]) < 1e-9);
    const texPi = juste ? C.pi.map(([a, b]) => texFrac(a, b)) : ["\\dfrac{1}{3}", "\\dfrac{1}{3}", "\\dfrac{1}{3}"];
    return { texte: `$P = ${texMat(C.P)}$. La distribution $\\pi = ${texMat([texPi], String)}$ est invariante ?`, reponse: vraiFaux(ok), competence: "trouverInv", correction: `On calcule $\\pi P$ et on compare à $\\pi$ : ${ok ? "égalité" : "les coefficients diffèrent"}.` };
  },
  () => {
    const p = choix([10, 20, 30, 40]), q = choix([10, 20, 30, 40, 50]);
    const f = frac(q, p + q);
    return { texte: `Chaque jour, $${p}\\,\\%$ des vélos de la station A partent vers B et $${q}\\,\\%$ de ceux de B partent vers A. À long terme, quelle proportion des vélos est en A ?`, reponse: fraction(q, p + q), competence: "limite", correction: `Chaîne à deux états avec $p = ${nb(p / 100)}$ et $q = ${nb(q / 100)}$ : limite $\\dfrac{q}{p + q} = ${texFrac(f.p, f.q)}$.` };
  },
  () => {
    const quoi = entier(0, 2);
    return [
      { texte: "Dans une matrice de transition, la somme de chaque ligne vaut :", reponse: qcmMelange("$1$", "$0$", "le nombre d'états"), competence: "transition", correction: "La ligne $i$ donne les probabilités de partir de l'état $i$ vers chaque état." },
      { texte: "La distribution à l'étape $n$ vérifie :", reponse: qcmMelange("$\\pi_n = \\pi_0P^n$", "$\\pi_n = P^n\\pi_0$", "$\\pi_n = n\\pi_0P$"), competence: "etapeN", correction: "$\\pi_{n+1} = \\pi_nP$ (matrice ligne à gauche)." },
      { texte: "Dans une chaîne de Markov, la probabilité de passer de $i$ à $j$ dépend :", reponse: qcmMelange("seulement de l'état présent $i$", "de tous les états précédents", "de l'étape $n$"), competence: "chaine", correction: "C'est la définition : le futur ne dépend que de l'état présent." },
    ][quoi];
  },
  () => {
    const [, , P] = deuxEtats(), pi0 = [[1, 0]], n = 3, pin = netM(mulM(pi0, puissM(P, n)));
    return { texte: `$P = ${texMat(P)}$ et $\\pi_0 = ${texMat(pi0)}$. Premier coefficient de $\\pi_3$ (valeur exacte) ?`, reponse: valeur(pin[0][0]), competence: "etapeN", correction: `$\\pi_1 = ${texMat(netM(mulM(pi0, P)))}$, $\\pi_2 = ${texMat(netM(mulM(pi0, puissM(P, 2))))}$, $\\pi_3 = ${texMat(pin)}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const [p, q, P] = deuxEtats(), pi1 = [P[0]], pi2 = netM(mulM(pi1, P));
    return {
      titre: "Météo : modélisation",
      enonce: `Un jour ensoleillé (S) est suivi d'un jour pluvieux (R) avec la probabilité $${nb(p)}$ ; un jour pluvieux est suivi d'un jour ensoleillé avec la probabilité $${nb(q)}$. Ordre des états : S, R. Il fait beau aujourd'hui (jour $0$).`,
      questions: [
        { texte: "Coefficient $(1, 1)$ de la matrice de transition $P$ :", reponse: valeur(P[0][0]), competence: "modeliser", correction: `$p_{SS} = 1 - ${nb(p)} = ${nb(P[0][0])}$. $P = ${texMat(P)}$.` },
        { texte: "Coefficient $(2, 2)$ de $P$ :", reponse: valeur(P[1][1]), competence: "transition", correction: `$p_{RR} = 1 - ${nb(q)} = ${nb(P[1][1])}$.` },
        { texte: "Probabilité qu'il fasse beau au jour $1$ :", reponse: valeur(P[0][0]), competence: "distribution", correction: `$\\pi_0 = (1\\ \\ 0)$ et $\\pi_1 = \\pi_0P = ${texMat(pi1)}$.` },
        { texte: "Probabilité qu'il fasse beau au jour $2$ :", reponse: valeur(pi2[0][0]), competence: "etapeN", correction: `$\\pi_2 = \\pi_1P$ : $${nb(P[0][0])} \\times ${nb(P[0][0])} + ${nb(P[0][1])} \\times ${nb(P[1][0])} = ${nb(pi2[0][0])}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const P = troisEtats(), k = entier(0, 2), pi0 = [[0, 0, 0]]; pi0[0][k] = 1;
    const pi1 = netM(mulM(pi0, P)), pi2 = netM(mulM(pi1, P)), j = entier(0, 2);
    return {
      titre: "Chaîne à trois états",
      enonce: `$P = ${texMat(P)}$ est la matrice de transition d'une chaîne d'états $1$, $2$, $3$. Au départ, le système est dans l'état ${ETATS[k]}.`,
      questions: [
        { texte: "Somme des coefficients de la ligne 2 de $P$ :", reponse: valeur(1), competence: "transition", correction: `$${P[1].map(nb).join(" + ")} = 1$.` },
        { texte: `Coefficient ${j + 1} de $\\pi_1$ :`, reponse: valeur(pi1[0][j]), competence: "distribution", correction: `$\\pi_1 = \\pi_0P$ est la ligne ${k + 1} de $P$ : $${texMat(pi1)}$.` },
        { texte: `Coefficient ${j + 1} de $\\pi_2$ :`, reponse: valeur(pi2[0][j]), competence: "etapeN", correction: `$\\pi_2 = \\pi_1P = ${texMat(pi2)}$ : $${pi1[0].map((x, a) => `${nb(x)} \\times ${nb(P[a][j])}`).join(" + ")}$.` },
        { texte: "Somme des coefficients de $\\pi_2$ :", reponse: valeur(1), competence: "distribution", correction: "Une distribution est une loi de probabilité : somme $1$." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [p, q, P] = deuxEtats(), P10 = Math.round(p * 10), Q10 = Math.round(q * 10), f = frac(Q10, P10 + Q10);
    return {
      titre: "Distribution invariante à deux états",
      enonce: `$P = ${texMat(P)}$. On cherche $\\pi = (a\\ \\ b)$ avec $\\pi P = \\pi$ et $a + b = 1$.`,
      questions: [
        { texte: `$\\pi P = \\pi$ donne $a = ${nb(P[0][0])}a + ${nb(q)}b$, soit $${nb(p)}a = kb$ avec $k = \\dots$`, reponse: valeur(q), competence: "trouverInv", correction: `$a - ${nb(P[0][0])}a = ${nb(p)}a$.` },
        { texte: "$a = \\dots$", reponse: fraction(Q10, P10 + Q10), competence: "invariante", correction: `$${nb(p)}a = ${nb(q)}(1 - a)$ donne $a = \\dfrac{${nb(q)}}{${nb(net(p + q))}} = ${texFrac(f.p, f.q)}$.` },
        { texte: "$b = \\dots$", reponse: fraction(P10, P10 + Q10), competence: "invariante", correction: `$b = 1 - a = ${texFrac(P10, P10 + Q10)}$.` },
        { texte: "Quelle que soit la distribution initiale, $\\pi_n$ converge vers $\\pi$ :", reponse: vraiFaux(true), competence: "limite", correction: "Chaîne à deux états avec $0 < p < 1$ et $0 < q < 1$." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const C = choix(INVARIANTES), pi = C.pi.map(([a, b]) => a / b), j = entier(0, 2);
    return {
      titre: "Vérifier une distribution invariante",
      enonce: `$P = ${texMat(C.P)}$ et $\\pi = ${texMat([C.pi.map(([a, b]) => texFrac(a, b))], String)}$.`,
      questions: [
        { texte: "Somme des coefficients de $\\pi$ :", reponse: valeur(1), competence: "invariante", correction: `$${C.pi.map(([a, b]) => texFrac(a, b)).join(" + ")} = 1$.` },
        { texte: `Coefficient ${j + 1} de $\\pi P$ :`, reponse: fraction(C.pi[j][0], C.pi[j][1]), competence: "trouverInv", correction: `$${pi.map((x, a) => `${texFrac(C.pi[a][0], C.pi[a][1])} \\times ${nb(C.P[a][j])}`).join(" + ")} = ${texFrac(C.pi[j][0], C.pi[j][1])}$.` },
        { texte: "$\\pi$ est une distribution invariante :", reponse: vraiFaux(true), competence: "invariante", correction: "$\\pi P = \\pi$ et la somme vaut $1$." },
        { texte: "Si $\\pi_0 = \\pi$, alors $\\pi_5 = \\dots$", reponse: qcmMelange("$\\pi$", "$\\pi P^5 \\neq \\pi$", "$5\\pi$"), competence: "etapeN", correction: "$\\pi_1 = \\pi P = \\pi$, puis de proche en proche $\\pi_n = \\pi$." },
      ],
    };
  } },
  { niveau: 5, creer() {
    let p, q, P; do { [p, q, P] = deuxEtats(); } while (net(p + q) === 1);
    const r = net(1 - p - q), P10 = Math.round(p * 10), Q10 = Math.round(q * 10), L = frac(Q10, P10 + Q10);
    return {
      titre: "Étude de la limite",
      enonce: `$P = ${texMat(P)}$ et $\\pi_0 = (1\\ \\ 0)$. On note $\\pi_n = (a_n\\ \\ 1 - a_n)$.`,
      questions: [
        { texte: "$a_{n+1} = ra_n + c$ avec $r = \\dots$", reponse: valeur(r), competence: "limite", correction: `$a_{n+1} = ${nb(P[0][0])}a_n + ${nb(q)}(1 - a_n) = ${nb(r)}a_n + ${nb(q)}$.` },
        { texte: "Point fixe $L$ de la suite (solution de $L = rL + c$) :", reponse: fraction(Q10, P10 + Q10), competence: "invariante", correction: `$L = \\dfrac{${nb(q)}}{1 - ${r < 0 ? `(${nb(r)})` : nb(r)}} = ${texFrac(L.p, L.q)}$.` },
        { texte: "$a_n$ en fonction de $n$ :", reponse: expr(`(1-${L.p}/${L.q})*(${r})^n+${L.p}/${L.q}`, `${texFrac(L.q - L.p, L.q)}\\times\\left(${nb(r)}\\right)^n + ${texFrac(L.p, L.q)}`, ["n"]), competence: "limite", correction: `$(a_n - L)$ est géométrique de raison $${nb(r)}$ et de premier terme $1 - L = ${texFrac(L.q - L.p, L.q)}$.` },
        { texte: "$\\displaystyle\\lim_{n \\to +\\infty} a_n = \\dots$", reponse: fraction(Q10, P10 + Q10), competence: "limite", correction: `$-1 < ${nb(r)} < 1$, donc $(${nb(r)})^n \\to 0$ et $a_n \\to ${texFrac(L.p, L.q)}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
