// Banque d'exercices interactifs : Maths expertes, graphes.
import { entier, choix, valeur, vraiFaux, qcmMelange } from "../outils.js";
import { texMat, mulM, puissM } from "../matrices.js";

const competences = {
  vocabulaire: { libelle: "Vocabulaire des graphes, degrés", partie: "Cours", titre: "1. Vocabulaire" },
  chaines: { libelle: "Chaînes, connexité", partie: "Cours", titre: "2. Chaînes" },
  adjacence: { libelle: "Matrice d'adjacence", partie: "Cours", titre: "3. Matrice d" },
  euler: { libelle: "Chaîne eulérienne", partie: "Cours", titre: "4. Chaîne eulérienne" },
  modeliser: { libelle: "Modéliser par un graphe", partie: "Fiches méthodes", titre: "Modéliser" },
  ecrireMatrice: { libelle: "Écrire la matrice d'adjacence", partie: "Fiches méthodes", titre: "Écrire la matrice" },
  compter: { libelle: "Compter des chaînes de longueur k", partie: "Fiches méthodes", titre: "Compter des chaînes" },
  chercherEuler: { libelle: "Chercher une chaîne eulérienne", partie: "Fiches méthodes", titre: "Chercher une chaîne" },
};

const NOMS = ["A", "B", "C", "D", "E", "F"];
// Graphe connexe non orienté à n sommets : matrice d'adjacence
function graphe(n, p = 0.5) {
  for (;;) {
    const M = Array.from({ length: n }, () => Array(n).fill(0));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.random() < p) M[i][j] = M[j][i] = 1;
    if (connexe(M)) return M;
  }
}
function connexe(M) {
  const vu = new Set([0]), pile = [0];
  while (pile.length) { const i = pile.pop(); M[i].forEach((x, j) => { if (x && !vu.has(j)) { vu.add(j); pile.push(j); } }); }
  return vu.size === M.length;
}
const aretes = (M) => { const t = []; M.forEach((l, i) => l.forEach((x, j) => { if (x && i < j) t.push(NOMS[i] + NOMS[j]); })); return t; };
const texAretes = (M) => aretes(M).map((a) => `$${a}$`).join(", ");
const degres = (M) => M.map((l) => l.reduce((s, x) => s + x, 0));
const sommets = (n) => NOMS.slice(0, n).map((s) => `$${s}$`).join(", ");
const impairs = (M) => degres(M).map((d, i) => [d, NOMS[i]]).filter(([d]) => d % 2).map(([, s]) => s);
// Graphe orienté (pas de boucle)
function oriente(n, p = 0.45) { const M = Array.from({ length: n }, () => Array(n).fill(0)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.random() < p) M[i][j] = 1; return M; }

const automatismes = [
  () => {
    const n = entier(4, 6), M = graphe(n), i = entier(0, n - 1);
    return { texte: `Graphe de sommets ${sommets(n)} et d'arêtes ${texAretes(M)}. Degré de $${NOMS[i]}$ ?`, reponse: valeur(degres(M)[i]), competence: "vocabulaire", correction: `Arêtes contenant $${NOMS[i]}$ : ${aretes(M).filter((a) => a.includes(NOMS[i])).map((a) => `$${a}$`).join(", ") || "aucune"}.` };
  },
  () => {
    const n = entier(4, 6), M = graphe(n), d = degres(M), m = aretes(M).length;
    return { texte: `Un graphe a des sommets de degrés $${d.join(", ")}$. Nombre d'arêtes ?`, reponse: valeur(m), competence: "vocabulaire", correction: `Somme des degrés $= ${d.reduce((s, x) => s + x, 0)} = 2 \\times$ nombre d'arêtes, donc $${m}$.` };
  },
  () => {
    const n = entier(3, 12);
    return { texte: `Nombre d'arêtes du graphe complet $K_{${n}}$ ?`, reponse: valeur((n * (n - 1)) / 2), competence: "vocabulaire", correction: `$\\dbinom{${n}}{2} = \\dfrac{${n} \\times ${n - 1}}{2} = ${(n * (n - 1)) / 2}$.` };
  },
  () => {
    const k = entier(1, 5);
    return { texte: `Un graphe peut-il avoir exactement $${k}$ sommet(s) de degré impair ?`, reponse: vraiFaux(k % 2 === 0), competence: "vocabulaire", correction: `La somme des degrés est paire (double du nombre d'arêtes), donc le nombre de sommets de degré impair est pair.` };
  },
  () => {
    const n = entier(4, 5), M = graphe(n), i = entier(0, n - 1);
    return { texte: `$M = ${texMat(M)}$ est la matrice d'adjacence d'un graphe (sommets ${sommets(n)}). Coefficient $(${i + 1}, ${i + 1})$ de $M^2$ ?`, reponse: valeur(degres(M)[i]), competence: "compter", correction: `C'est le nombre de chaînes de longueur $2$ de $${NOMS[i]}$ à $${NOMS[i]}$ : un aller-retour par voisin, soit le degré $${degres(M)[i]}$.` };
  },
  () => {
    const n = 4, M = graphe(n), i = entier(0, n - 1); let j = entier(0, n - 1); if (j === i) j = (i + 1) % n;
    const M2 = mulM(M, M);
    return { texte: `$M = ${texMat(M)}$. Coefficient $(${i + 1}, ${j + 1})$ de $M^2$ ?`, reponse: valeur(M2[i][j]), competence: "adjacence", correction: `Ligne $${i + 1}$ fois colonne $${j + 1}$ : $${M[i].map((x, k) => `${x} \\times ${M[k][j]}`).join(" + ")} = ${M2[i][j]}$.` };
  },
  () => {
    const n = entier(4, 6), M = graphe(n, 0.6), d = degres(M), k = impairs(M).length;
    return { texte: `Graphe connexe dont les sommets ont pour degrés $${d.join(", ")}$. Admet-il une chaîne eulérienne ?`, reponse: vraiFaux(k === 0 || k === 2), competence: "euler", correction: `${k} sommet(s) de degré impair : il en faut $0$ ou $2$.` };
  },
  () => {
    const n = entier(4, 6), M = graphe(n), k = impairs(M).length;
    return { texte: `Sommets ${sommets(n)}, arêtes ${texAretes(M)}. Nombre de sommets de degré impair ?`, reponse: valeur(k), competence: "chercherEuler", correction: `Degrés : $${degres(M).map((d, i) => `${NOMS[i]} : ${d}`).join(",\\ ")}$.` };
  },
  () => {
    const n = entier(3, 5), M = oriente(n), i = entier(0, n - 1), j = entier(0, n - 1), M2 = mulM(M, M);
    return { texte: `$M = ${texMat(M)}$ est la matrice d'adjacence d'un graphe orienté. Nombre de chemins de longueur $2$ du sommet $${i + 1}$ au sommet $${j + 1}$ ?`, reponse: valeur(M2[i][j]), competence: "compter", correction: `Coefficient $(${i + 1}, ${j + 1})$ de $M^2$ : $${M[i].map((x, k) => `${x} \\times ${M[k][j]}`).join(" + ")} = ${M2[i][j]}$.` };
  },
  () => {
    const quoi = choix([0, 1, 2]);
    return [
      { texte: "La matrice d'adjacence d'un graphe non orienté est toujours :", reponse: qcmMelange("symétrique", "inversible", "diagonale"), competence: "ecrireMatrice", correction: "$i$ relié à $j$ équivaut à $j$ relié à $i$ : $m_{ij} = m_{ji}$." },
      { texte: "La longueur d'une chaîne est :", reponse: qcmMelange("son nombre d'arêtes", "son nombre de sommets", "la somme des degrés"), competence: "chaines", correction: "Par exemple $A - C - D - E$ est de longueur $3$." },
      { texte: "Un graphe est connexe lorsque :", reponse: qcmMelange("deux sommets quelconques sont reliés par une chaîne", "deux sommets quelconques sont adjacents", "tous les sommets ont le même degré"), competence: "chaines", correction: "Adjacents deux à deux, c'est un graphe complet (plus fort)." },
    ][quoi];
  },
  () => {
    const n = entier(4, 10);
    return { texte: `$${n}$ personnes se serrent toutes la main une fois. Combien de poignées de main ?`, reponse: valeur((n * (n - 1)) / 2), competence: "modeliser", correction: `Graphe complet $K_{${n}}$ : $\\dfrac{${n} \\times ${n - 1}}{2} = ${(n * (n - 1)) / 2}$ arêtes.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const n = 5, M = graphe(n), d = degres(M), i = entier(0, n - 1);
    return {
      titre: "Vocabulaire d'un graphe",
      enonce: `Le graphe $G$ a pour sommets ${sommets(n)} et pour arêtes ${texAretes(M)}.`,
      questions: [
        { texte: "Ordre de $G$ :", reponse: valeur(n), competence: "vocabulaire", correction: "Nombre de sommets." },
        { texte: "Nombre d'arêtes :", reponse: valeur(aretes(M).length), competence: "vocabulaire", correction: `${texAretes(M)}.` },
        { texte: `Degré de $${NOMS[i]}$ :`, reponse: valeur(d[i]), competence: "vocabulaire", correction: `Degrés : $${d.map((x, k) => `${NOMS[k]} : ${x}`).join(",\\ ")}$.` },
        { texte: "Somme des degrés :", reponse: valeur(2 * aretes(M).length), competence: "vocabulaire", correction: `Lemme des poignées de main : $2 \\times ${aretes(M).length}$.` },
        { texte: "$G$ est connexe :", reponse: vraiFaux(true), competence: "chaines", correction: "On peut relier deux sommets quelconques par une chaîne." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = 4, M = graphe(n), i = entier(0, 3); let j = entier(0, 3); if (j === i) j = (i + 2) % 4;
    return {
      titre: "Matrice d'adjacence",
      enonce: `Graphe de sommets $A, B, C, D$ (dans cet ordre) et d'arêtes ${texAretes(M)}. On note $M$ sa matrice d'adjacence.`,
      questions: [
        { texte: `Coefficient $m_{${i + 1}${j + 1}}$ :`, reponse: valeur(M[i][j]), competence: "ecrireMatrice", correction: `$${NOMS[i]}$ et $${NOMS[j]}$ ${M[i][j] ? "sont" : "ne sont pas"} reliés. $M = ${texMat(M)}$.` },
        { texte: "Nombre de coefficients égaux à $1$ dans $M$ :", reponse: valeur(2 * aretes(M).length), competence: "ecrireMatrice", correction: "Chaque arête donne deux coefficients (matrice symétrique)." },
        { texte: `Coefficient $(${i + 1}, ${i + 1})$ de $M^2$ :`, reponse: valeur(degres(M)[i]), competence: "adjacence", correction: `Chaînes de longueur 2 de $${NOMS[i]}$ à $${NOMS[i]}$ : le degré de $${NOMS[i]}$.` },
        { texte: `Coefficient $(${i + 1}, ${j + 1})$ de $M^2$ :`, reponse: valeur(mulM(M, M)[i][j]), competence: "compter", correction: `Voisins communs à $${NOMS[i]}$ et $${NOMS[j]}$ : $${mulM(M, M)[i][j]}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const n = 4, M = graphe(n, 0.6), M2 = mulM(M, M), M3 = puissM(M, 3), i = entier(0, 3), j = entier(0, 3);
    return {
      titre: "Compter des chaînes",
      enonce: `$M = ${texMat(M)}$ est la matrice d'adjacence d'un graphe de sommets $A, B, C, D$.`,
      questions: [
        { texte: `Nombre de chaînes de longueur $2$ de $${NOMS[i]}$ à $${NOMS[j]}$ :`, reponse: valeur(M2[i][j]), competence: "compter", correction: `Coefficient $(${i + 1}, ${j + 1})$ de $M^2 = ${texMat(M2)}$.` },
        { texte: `Nombre de chaînes de longueur $3$ de $${NOMS[i]}$ à $${NOMS[j]}$ :`, reponse: valeur(M3[i][j]), competence: "adjacence", correction: `$M^3 = M^2 \\times M$ : ligne $${i + 1}$ de $M^2$ fois colonne $${j + 1}$ de $M$, soit $${M2[i].map((x, k) => `${x} \\times ${M[k][j]}`).join(" + ")} = ${M3[i][j]}$.` },
        { texte: "Somme des coefficients diagonaux de $M^2$ :", reponse: valeur(2 * aretes(M).length), competence: "adjacence", correction: "C'est la somme des degrés, soit deux fois le nombre d'arêtes." },
      ],
    };
  } },
  { niveau: 4, creer() {
    let M, k;
    do { M = graphe(5, 0.6); k = impairs(M); } while (k.length !== 2);
    return {
      titre: "Chaîne eulérienne",
      enonce: `Le graphe a pour sommets ${sommets(5)} et pour arêtes ${texAretes(M)}.`,
      questions: [
        { texte: "Nombre de sommets de degré impair :", reponse: valeur(2), competence: "chercherEuler", correction: `Degrés : $${degres(M).map((d, i) => `${NOMS[i]} : ${d}`).join(",\\ ")}$.` },
        { texte: "Le graphe admet une chaîne eulérienne :", reponse: vraiFaux(true), competence: "euler", correction: "Il est connexe avec exactement deux sommets de degré impair (théorème d'Euler)." },
        { texte: "Une chaîne eulérienne relie :", reponse: qcmMelange(`$${k[0]}$ et $${k[1]}$`, ...NOMS.slice(0, 5).filter((s) => !k.includes(s)).slice(0, 2).map((s) => `$${k[0]}$ et $${s}$`)), competence: "chercherEuler", correction: "Elle commence et finit aux deux sommets de degré impair." },
        { texte: "Longueur d'une chaîne eulérienne :", reponse: valeur(aretes(M).length), competence: "chaines", correction: "Elle passe une fois par chaque arête." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const n = entier(4, 9);
    return {
      titre: "Tournoi : graphe complet",
      enonce: `Dans un tournoi, chacune des $${n}$ équipes rencontre une fois chacune des autres. On modélise par un graphe : un sommet par équipe, une arête par match.`,
      questions: [
        { texte: "Degré de chaque sommet :", reponse: valeur(n - 1), competence: "modeliser", correction: `Chaque équipe joue contre les $${n - 1}$ autres.` },
        { texte: "Nombre de matchs :", reponse: valeur((n * (n - 1)) / 2), competence: "vocabulaire", correction: `Somme des degrés $${n} \\times ${n - 1}$, divisée par $2$.` },
        { texte: "Peut-on ordonner tous les matchs, chacun une seule fois, pour que deux matchs consécutifs aient toujours une équipe en commun (chaîne eulérienne) ?", reponse: vraiFaux(n % 2 === 1), competence: "euler", correction: n % 2 ? `Tous les degrés valent $${n - 1}$, pair : $0$ sommet de degré impair.` : `Les $${n}$ sommets sont de degré $${n - 1}$, impair : il en faudrait $0$ ou $2$.` },
        { texte: "Matrice d'adjacence : nombre de coefficients nuls :", reponse: valeur(n), competence: "ecrireMatrice", correction: "Seuls les coefficients diagonaux sont nuls (pas de boucle)." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
