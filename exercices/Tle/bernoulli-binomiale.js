// Banque d'exercices interactifs : Terminale, Succession d'épreuves indépendantes, schéma de Bernoulli.
import { entier, choix, nb, texFrac, expr, valeur, fraction, qcm, qcmMelange, binomial, probaBinom, cumulBinom, arrondie, arrondi } from "../outils.js";

const competences = {
  independantes: { libelle: "Succession d'épreuves indépendantes", partie: "Cours", titre: "1. Succession" },
  bernoulli: { libelle: "Épreuve et loi de Bernoulli", partie: "Cours", titre: "2. Épreuve" },
  binomiale: { libelle: "Loi binomiale : espérance, variance", partie: "Cours", titre: "3. Schéma de Bernoulli" },
  calculs: { libelle: "Calculs pratiques (P(X ≤ k), P(X ≥ k))", partie: "Cours", titre: "4. Calculs pratiques" },
  justifier: { libelle: "Reconnaître une loi binomiale", partie: "Fiches méthodes", titre: "Justifier qu'une variable" },
  calcProba: { libelle: "Calculer une probabilité binomiale", partie: "Fiches méthodes", titre: "Calculer une probabilité binomiale" },
  seuil: { libelle: "Problèmes de seuil", partie: "Fiches méthodes", titre: "Résoudre un problème de seuil" },
};
const P = [0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9];
const loi = (n, p) => `\\mathcal{B}(${n}\\,;${nb(p)})`;
const ARR = " (arrondi à $10^{-3}$)";

const automatismes = [
  () => {
    const n = entier(5, 50), p = choix(P);
    return { texte: `$X$ suit la loi $${loi(n, p)}$. Calculer $E(X)$.`, reponse: valeur(n * p), competence: "binomiale", correction: `$E(X) = np = ${n} \\times ${nb(p)} = ${nb(n * p)}$.` };
  },
  () => {
    const n = entier(5, 50), p = choix(P);
    return { texte: `$X$ suit la loi $${loi(n, p)}$. Calculer $V(X)$.`, reponse: valeur(n * p * (1 - p)), competence: "binomiale", correction: `$V(X) = np(1 - p) = ${n} \\times ${nb(p)} \\times ${nb(1 - p)} = ${nb(n * p * (1 - p))}$.` };
  },
  () => {
    const n = entier(3, 12), p = choix(P);
    if ((1 - p) ** n < 0.001) return automatismes[2]();
    return { texte: `$X$ suit la loi $${loi(n, p)}$. Calculer $P(X = 0)$${ARR}.`, reponse: arrondie((1 - p) ** n), competence: "calcProba", correction: `$P(X = 0) = (1 - p)^n = ${nb(1 - p)}^{${n}} \\approx ${arrondi((1 - p) ** n)}$.` };
  },
  () => {
    const n = entier(3, 12), p = choix(P);
    if ((1 - p) ** n < 0.001) return automatismes[3]();
    return { texte: `$X$ suit la loi $${loi(n, p)}$. Calculer $P(X \\geq 1)$${ARR}.`, reponse: arrondie(1 - (1 - p) ** n), competence: "calculs", correction: `$P(X \\geq 1) = 1 - P(X = 0) = 1 - ${nb(1 - p)}^{${n}} \\approx ${arrondi(1 - (1 - p) ** n)}$.` };
  },
  () => {
    const n = entier(4, 10), p = choix(P), k = entier(1, n - 1);
    const v = probaBinom(n, p, k);
    if (v < 0.001) return automatismes[4]();
    return { texte: `$X$ suit la loi $${loi(n, p)}$. Calculer $P(X = ${k})$${ARR}.`, reponse: arrondie(v), competence: "calcProba", correction: `$P(X = ${k}) = \\dbinom{${n}}{${k}} \\times ${nb(p)}^{${k}} \\times ${nb(1 - p)}^{${n - k}} = ${binomial(n, k)} \\times ${nb(p)}^{${k}} \\times ${nb(1 - p)}^{${n - k}} \\approx ${arrondi(v)}$.` };
  },
  () => {
    const p = choix(P);
    return choix([
      { texte: `$X$ suit une loi de Bernoulli de paramètre $${nb(p)}$. $E(X) = \\dots$`, reponse: valeur(p), competence: "bernoulli", correction: `$E(X) = p = ${nb(p)}$.` },
      { texte: `$X$ suit une loi de Bernoulli de paramètre $${nb(p)}$. $V(X) = \\dots$`, reponse: valeur(p * (1 - p)), competence: "bernoulli", correction: `$V(X) = p(1 - p) = ${nb(p * (1 - p))}$.` },
    ]);
  },
  () => {
    const p = choix([0.2, 0.3, 0.4, 0.5, 0.6]), mot = choix(["SSE", "SES", "ESS", "SEE", "EEE", "SSS"]);
    const s = [...mot].filter((c) => c === "S").length;
    const v = p ** s * (1 - p) ** (3 - s);
    return { texte: `On répète 3 fois de façon indépendante une épreuve de succès $S$ de probabilité $${nb(p)}$. Probabilité de l'issue $${mot.split("").join("\\,")}$ ?`, reponse: valeur(v), competence: "independantes", correction: `Épreuves indépendantes : on multiplie, $${[...mot].map((c) => nb(c === "S" ? p : 1 - p)).join(" \\times ")} = ${nb(v)}$.` };
  },
  () => {
    const n = entier(3, 8), k = entier(1, n - 1);
    return { texte: `Dans un arbre de $${n}$ épreuves de Bernoulli, combien de chemins comportent exactement $${k}$ succès ?`, reponse: valeur(binomial(n, k)), competence: "binomiale", correction: `$\\dbinom{${n}}{${k}} = ${binomial(n, k)}$.` };
  },
  () => {
    const q = choix([0.9, 0.8, 0.95, 0.7]), c = choix([0.99, 0.95, 0.9]);
    const n = Math.ceil(Math.log(1 - c) / Math.log(q) - 1e-12);
    return {
      texte: `On répète une épreuve dont le succès a une probabilité $${nb(1 - q)}$. Nombre minimal d'épreuves pour que la probabilité d'au moins un succès soit au moins $${nb(c)}$ ?`,
      reponse: valeur(n), competence: "seuil",
      correction: `$1 - ${nb(q)}^n \\geq ${nb(c)} \\iff ${nb(q)}^n \\leq ${nb(1 - c)} \\iff n \\geq \\dfrac{\\ln ${nb(1 - c)}}{\\ln ${nb(q)}} \\approx ${nb(Math.round((Math.log(1 - c) / Math.log(q)) * 100) / 100)}$. Donc $n = ${n}$.`,
    };
  },
  () => {
    const [t, bon, c] = choix([
      ["On tire 5 cartes successivement avec remise et $X$ compte les as.", true, "Épreuves identiques et indépendantes (avec remise), succès « as » : loi binomiale."],
      ["On tire 5 boules simultanément dans une urne de 10 boules et $X$ compte les rouges.", false, "Tirage sans remise : les épreuves ne sont pas indépendantes."],
      ["On lance 10 fois une pièce et $X$ compte les « pile ».", true, "10 épreuves de Bernoulli identiques et indépendantes : $\\mathcal{B}(10\\,;0{,}5)$."],
      ["On lance un dé jusqu'à obtenir 6 et $X$ compte les lancers.", false, "Le nombre d'épreuves n'est pas fixé à l'avance."],
      ["Un QCM de 20 questions à 4 réponses, on répond au hasard, $X$ compte les bonnes réponses.", true, "$\\mathcal{B}(20\\,;0{,}25)$."],
    ]);
    return { texte: `${t} $X$ suit-elle une loi binomiale ?`, reponse: qcm(["oui", "non"], bon ? 0 : 1), competence: "justifier", correction: c };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const n = entier(5, 10), p = choix([0.6, 0.7, 0.8, 0.9]);
    return {
      titre: "Lancers francs",
      enonce: `Un joueur réussit un lancer franc avec la probabilité $${nb(p)}$, de façon indépendante d'un lancer à l'autre. Il en tire $${n}$. On note $X$ le nombre de réussites.`,
      questions: [
        { texte: "La loi de $X$ est :", reponse: qcmMelange(`$${loi(n, p)}$`, `$${loi(n, 1 - p)}$`, `$${loi(n + 1, p)}$`), competence: "justifier", correction: `$${n}$ épreuves de Bernoulli identiques et indépendantes, succès de probabilité $${nb(p)}$ : $X \\sim ${loi(n, p)}$.` },
        { texte: "$E(X) = \\dots$", reponse: valeur(n * p), competence: "binomiale", correction: `$E(X) = ${n} \\times ${nb(p)} = ${nb(n * p)}$.` },
        { texte: `Probabilité qu'il réussisse tous ses lancers${ARR} :`, reponse: arrondie(p ** n), competence: "calcProba", correction: `$P(X = ${n}) = ${nb(p)}^{${n}} \\approx ${arrondi(p ** n)}$.` },
        { texte: `Probabilité qu'il en rate au moins un${ARR} :`, reponse: arrondie(1 - p ** n), competence: "calculs", correction: `$1 - P(X = ${n}) \\approx ${arrondi(1 - p ** n)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = choix([5, 8, 10, 12]), k = entier(1, 4), r = choix([3, 4, 5]);
    const p = 1 / r;
    return {
      titre: "QCM au hasard",
      enonce: `Un QCM comporte $${n}$ questions, chacune avec $${r}$ réponses dont une seule juste. Un élève répond au hasard. $X$ est le nombre de bonnes réponses.`,
      questions: [
        { texte: "Probabilité de succès à une question :", reponse: fraction(1, r), competence: "bernoulli", correction: `Une réponse juste parmi $${r}$ : $\\dfrac{1}{${r}}$.` },
        { texte: "$E(X) = \\dots$", reponse: fraction(n, r), competence: "binomiale", correction: `$E(X) = ${n} \\times \\dfrac{1}{${r}} = ${texFrac(n, r)}$.` },
        { texte: `$P(X = ${k})$${ARR} :`, reponse: arrondie(probaBinom(n, p, k)), competence: "calcProba", correction: `$\\dbinom{${n}}{${k}}\\left(\\dfrac{1}{${r}}\\right)^{${k}}\\left(\\dfrac{${r - 1}}{${r}}\\right)^{${n - k}} \\approx ${arrondi(probaBinom(n, p, k))}$.` },
        { texte: `$P(X \\geq 1)$${ARR} :`, reponse: arrondie(1 - (1 - p) ** n), competence: "calculs", correction: `$1 - \\left(\\dfrac{${r - 1}}{${r}}\\right)^{${n}} \\approx ${arrondi(1 - (1 - p) ** n)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const n = choix([10, 15, 20, 25]), p = choix([0.02, 0.05, 0.1]);
    const p0 = probaBinom(n, p, 0), p1 = probaBinom(n, p, 1);
    return {
      titre: "Contrôle qualité",
      enonce: `Une machine produit une pièce défectueuse avec la probabilité $${nb(p)}$, indépendamment. On prélève $${n}$ pièces ; $X$ compte les pièces défectueuses.`,
      questions: [
        { texte: `$P(X = 0)$${ARR} :`, reponse: arrondie(p0), competence: "calcProba", correction: `$${nb(1 - p)}^{${n}} \\approx ${arrondi(p0)}$.` },
        { texte: `$P(X = 1)$${ARR} :`, reponse: arrondie(p1), competence: "calcProba", correction: `$${n} \\times ${nb(p)} \\times ${nb(1 - p)}^{${n - 1}} \\approx ${arrondi(p1)}$.` },
        { texte: `$P(X \\leq 1)$${ARR} :`, reponse: arrondie(p0 + p1), competence: "calculs", correction: `$P(X = 0) + P(X = 1) \\approx ${arrondi(p0 + p1)}$.` },
        { texte: `$P(X \\geq 2)$${ARR} :`, reponse: arrondie(1 - p0 - p1), competence: "calculs", correction: `$1 - P(X \\leq 1) \\approx ${arrondi(1 - p0 - p1)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const p = choix([0.05, 0.1, 0.15, 0.2]), c = choix([0.9, 0.95, 0.99]);
    const x = Math.log(1 - c) / Math.log(1 - p), n = Math.ceil(x - 1e-12);
    return {
      titre: "Combien d'essais ?",
      enonce: `À chaque essai, indépendamment, un événement se produit avec la probabilité $${nb(p)}$. On fait $n$ essais.`,
      questions: [
        { texte: "Probabilité qu'il ne se produise jamais, en fonction de $n$ :", reponse: expr(`${1 - p}^n`, `${nb(1 - p)}^n`, ["n"]), competence: "independantes", correction: `$(1 - ${nb(p)})^n = ${nb(1 - p)}^n$.` },
        { texte: `On veut $1 - ${nb(1 - p)}^n \\geq ${nb(c)}$, c'est-à-dire $n \\geq \\dots$ (valeur exacte)`, reponse: expr(`ln(${nb(1 - c).replace("{,}", ".")})/ln(${1 - p})`, `\\dfrac{\\ln ${nb(1 - c)}}{\\ln ${nb(1 - p)}}`), competence: "seuil", correction: `$${nb(1 - p)}^n \\leq ${nb(1 - c)} \\iff n\\ln ${nb(1 - p)} \\leq \\ln ${nb(1 - c)} \\iff n \\geq \\dfrac{\\ln ${nb(1 - c)}}{\\ln ${nb(1 - p)}}$ (on divise par un nombre négatif).` },
        { texte: "Nombre minimal d'essais :", reponse: valeur(n), competence: "seuil", correction: `$\\dfrac{\\ln ${nb(1 - c)}}{\\ln ${nb(1 - p)}} \\approx ${nb(Math.round(x * 100) / 100)}$, donc $n = ${n}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const n = choix([20, 30, 40, 50]), p = choix([0.3, 0.4, 0.5]);
    let a = 0; while (cumulBinom(n, p, a) < 0.95) a++;
    let b = 0; while (cumulBinom(n, p, b) <= 0.025) b++;
    return {
      titre: "Seuils à la calculatrice",
      enonce: `$X$ suit la loi $${loi(n, p)}$. On utilise la calculatrice (fonction de répartition binomiale).`,
      questions: [
        { texte: `$P(X \\leq ${Math.round(n * p)})$${ARR} :`, reponse: arrondie(cumulBinom(n, p, Math.round(n * p))), competence: "calculs", correction: `À la calculatrice : $\\approx ${arrondi(cumulBinom(n, p, Math.round(n * p)))}$.` },
        { texte: "Plus petit entier $a$ tel que $P(X \\leq a) \\geq 0{,}95$ :", reponse: valeur(a), competence: "seuil", correction: `$P(X \\leq ${a - 1}) \\approx ${arrondi(cumulBinom(n, p, a - 1))} < 0{,}95$ et $P(X \\leq ${a}) \\approx ${arrondi(cumulBinom(n, p, a))} \\geq 0{,}95$.` },
        { texte: "Plus petit entier $b$ tel que $P(X \\leq b) > 0{,}025$ :", reponse: valeur(b), competence: "seuil", correction: `$P(X \\leq ${b - 1}) \\approx ${arrondi(cumulBinom(n, p, b - 1))}$ et $P(X \\leq ${b}) \\approx ${arrondi(cumulBinom(n, p, b))}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
