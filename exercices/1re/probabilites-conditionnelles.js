// Banque d'exercices interactifs : Première, Probabilités conditionnelles et indépendance.
import { entier, choix, nb, texFrac, frac, valeur, fraction, qcm, qcmMelange, vraiFaux, arrondie, arrondi } from "../outils.js";

const competences = {
  definition: { libelle: "Probabilité conditionnelle P_A(B)", partie: "Cours", titre: "1. Probabilité conditionnelle" },
  arbre: { libelle: "Arbres pondérés : règles de calcul", partie: "Cours", titre: "3. Arbres pondérés" },
  totales: { libelle: "Formule des probabilités totales", partie: "Cours", titre: "4. Partition et formule des probabilités totales" },
  independance: { libelle: "Indépendance de deux événements", partie: "Cours", titre: "5. Indépendance de deux événements" },
  epreuves: { libelle: "Succession de deux épreuves indépendantes", partie: "Cours", titre: "6. Succession de deux épreuves indépendantes" },
  calculCond: { libelle: "Calculer une probabilité conditionnelle", partie: "Cours", titre: "1. Probabilité conditionnelle" },
  construireArbre: { libelle: "Construire et exploiter un arbre pondéré", partie: "Fiches méthodes", titre: "Construire et exploiter un arbre pondéré" },
  inverser: { libelle: "Inverser un conditionnement", partie: "Fiches méthodes", titre: "Calculer une probabilité « inversée »" },
  tableau: { libelle: "Exploiter un tableau croisé d'effectifs", partie: "Fiches méthodes", titre: "Lire une probabilité dans un tableau croisé" },
  montrerIndep: { libelle: "Démontrer que deux événements sont indépendants", partie: "Fiches méthodes", titre: "Démontrer que deux événements sont (ou non) indépendants" },
};

const d = (k) => nb(k / 10); // dixièmes
const c = (k) => nb(k / 100); // centièmes
const Ab = "\\overline{A}", Bb = "\\overline{B}";
const PA = (e) => `P_{A}(${e})`, PAb = (e) => `P_{${Ab}}(${e})`;
const ARR = " (arrondi à $10^{-3}$)";
const ouiNon = (oui) => qcm(["oui", "non"], oui ? 0 : 1);

// Tableau croisé d'effectifs avec totaux.
function tableau(l1, l2, c1, c2, M) {
  const [[a, b], [e, f]] = M;
  return `$\\begin{array}{|l|c|c|c|}\\hline & \\text{${c1}} & \\text{${c2}} & \\text{Total} \\\\ \\hline \\text{${l1}} & ${a} & ${b} & ${a + b} \\\\ \\hline \\text{${l2}} & ${e} & ${f} & ${e + f} \\\\ \\hline \\text{Total} & ${a + e} & ${b + f} & ${a + b + e + f} \\\\ \\hline\\end{array}$`;
}

const automatismes = [
  () => {
    const a = entier(1, 9), b = entier(1, 9);
    return { texte: `$P(A) = ${d(a)}$ et $P(A \\cap B) = ${c(a * b)}$. Calculer $${PA("B")}$.`, reponse: valeur(b / 10), competence: "definition", correction: `$${PA("B")} = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{${c(a * b)}}{${d(a)}} = ${d(b)}$.` };
  },
  () => {
    const a = entier(1, 9), b = entier(1, 9);
    return { texte: `$P(A) = ${d(a)}$ et $${PA("B")} = ${d(b)}$. Calculer $P(A \\cap B)$.`, reponse: valeur((a * b) / 100), competence: "arbre", correction: `On multiplie les probabilités le long du chemin : $P(A \\cap B) = P(A) \\times ${PA("B")} = ${d(a)} \\times ${d(b)} = ${c(a * b)}$.` };
  },
  () => {
    const b = entier(1, 99);
    return { texte: `$${PA("B")} = ${c(b)}$. Que vaut $${PA(Bb)}$ ?`, reponse: valeur((100 - b) / 100), competence: "arbre", correction: `Les branches issues d'un même nœud ont une somme égale à $1$ : $${PA(Bb)} = 1 - ${c(b)} = ${c(100 - b)}$.` };
  },
  () => {
    const a = entier(1, 9), b = entier(1, 9), k = entier(1, 9);
    const pB = a * b + (10 - a) * k;
    return {
      texte: `$P(A) = ${d(a)}$, $${PA("B")} = ${d(b)}$ et $${PAb("B")} = ${d(k)}$. Calculer $P(B)$.`,
      reponse: valeur(pB / 100), competence: "totales",
      correction: `Probabilités totales ($A$ et $${Ab}$ forment une partition) : $P(B) = ${d(a)} \\times ${d(b)} + ${d(10 - a)} \\times ${d(k)} = ${c(a * b)} + ${c((10 - a) * k)} = ${c(pB)}$.`,
    };
  },
  () => {
    const a = entier(1, 9), k = entier(1, 9);
    return { texte: `$P(A) = ${d(a)}$ et $${PAb("B")} = ${d(k)}$. Calculer $P(${Ab} \\cap B)$.`, reponse: valeur(((10 - a) * k) / 100), competence: "arbre", correction: `$P(${Ab}) = 1 - ${d(a)} = ${d(10 - a)}$, donc $P(${Ab} \\cap B) = ${d(10 - a)} \\times ${d(k)} = ${c((10 - a) * k)}$.` };
  },
  () => {
    const a = entier(1, 9), b = entier(1, 9);
    return { texte: `$A$ et $B$ sont indépendants, $P(A) = ${d(a)}$ et $P(B) = ${d(b)}$. Calculer $P(A \\cap B)$.`, reponse: valeur((a * b) / 100), competence: "independance", correction: `Par indépendance, $P(A \\cap B) = P(A) \\times P(B) = ${d(a)} \\times ${d(b)} = ${c(a * b)}$.` };
  },
  () => {
    const a = entier(2, 8), b = entier(2, 8), ind = choix([true, false]);
    const pAB = ind ? a * b : a * b + choix([-1, 1]) * entier(1, 4);
    return {
      texte: `$P(A) = ${d(a)}$, $P(B) = ${d(b)}$ et $P(A \\cap B) = ${c(pAB)}$. Les événements $A$ et $B$ sont-ils indépendants ?`,
      reponse: ouiNon(ind), competence: "montrerIndep",
      correction: `$P(A) \\times P(B) = ${c(a * b)}$ ${ind ? "$=$" : "$\\neq$"} $P(A \\cap B)$ : ${ind ? "ils sont indépendants" : "ils ne sont pas indépendants"}.`,
    };
  },
  () => {
    const a = entier(1, 9), b = entier(1, 9);
    return { texte: `$A$ et $B$ sont indépendants, $P(A) = ${d(a)}$ et $P(A \\cap B) = ${c(a * b)}$. Calculer $P(B)$.`, reponse: valeur(b / 10), competence: "independance", correction: `$P(A \\cap B) = P(A)P(B)$, donc $P(B) = \\dfrac{${c(a * b)}}{${d(a)}} = ${d(b)}$.` };
  },
  () => {
    const a = entier(1, 9), b = entier(1, 9), u = a * 10 + b * 10 - a * b;
    return { texte: `$A$ et $B$ sont indépendants, $P(A) = ${d(a)}$ et $P(B) = ${d(b)}$. Calculer $P(A \\cup B)$.`, reponse: valeur(u / 100), competence: "independance", correction: `$P(A \\cup B) = P(A) + P(B) - P(A)P(B) = ${d(a)} + ${d(b)} - ${c(a * b)} = ${c(u)}$.` };
  },
  () => {
    const M = [[entier(5, 30), entier(5, 30)], [entier(5, 30), entier(5, 30)]];
    const [quoi, p, q, corr] = choix([
      ["$P_F(D)$", M[0][0], M[0][0] + M[0][1], "on se restreint aux filles"],
      ["$P_D(F)$", M[0][0], M[0][0] + M[1][0], "on se restreint aux demi-pensionnaires"],
      ["$P_G(E)$", M[1][1], M[1][0] + M[1][1], "on se restreint aux garçons"],
    ]);
    return {
      texte: `Répartition des élèves d'une classe (F : fille, G : garçon, D : demi-pensionnaire, E : externe) :\n\n${tableau("F", "G", "D", "E", M)}\n\nOn choisit un élève au hasard. Calculer ${quoi} (fraction).`,
      reponse: fraction(p, q), competence: "tableau",
      correction: `${quoi.slice(0, -1)} = \\dfrac{${p}}{${q}}${texFrac(p, q) !== `\\dfrac{${p}}{${q}}` ? ` = ${texFrac(p, q)}` : ""}$ : ${corr}.`,
    };
  },
  () => {
    const r = entier(1, 6), v = entier(1, 6), n = r + v;
    return { texte: `Une urne contient $${r}$ boules rouges et $${v}$ vertes. On tire deux boules successivement avec remise. Probabilité d'obtenir deux boules rouges ?`, reponse: fraction(r * r, n * n), competence: "epreuves", correction: `Les deux tirages sont indépendants : $\\dfrac{${r}}{${n}} \\times \\dfrac{${r}}{${n}} = ${texFrac(r * r, n * n)}$.` };
  },
  () => {
    const k = entier(1, 5), cote = choix(["pile", "face"]);
    return { texte: `On lance un dé équilibré à six faces puis une pièce équilibrée. Probabilité d'obtenir un résultat inférieur ou égal à $${k}$ et « ${cote} » ?`, reponse: fraction(k, 12), competence: "epreuves", correction: `Épreuves indépendantes : $\\dfrac{${k}}{6} \\times \\dfrac{1}{2} = ${texFrac(k, 12)}$.` };
  },
  () => {
    const [bon, f1, f2] = choix([
      ["$\\dfrac{P(A \\cap B)}{P(A)}$", "$\\dfrac{P(A \\cap B)}{P(B)}$", "$P(A) \\times P(B)$"],
    ]);
    return { texte: `Pour $P(A) \\neq 0$, $${PA("B")}$ est égal à :`, reponse: qcmMelange(bon, f1, f2, "$\\dfrac{P(A)}{P(B)}$"), competence: "definition", correction: `Par définition, $${PA("B")} = \\dfrac{P(A \\cap B)}{P(A)}$.` };
  },
  () => {
    const [t, v, corr] = choix([
      [`Si $A$ et $B$ sont indépendants, alors $${Ab}$ et $B$ sont indépendants.`, true, "C'est une propriété du cours : on peut remplacer un événement par son contraire."],
      ["Deux événements incompatibles de probabilités non nulles sont indépendants.", false, "$P(A \\cap B) = 0$ alors que $P(A)P(B) \\neq 0$ : ils ne sont pas indépendants."],
      [`On a toujours $${PA("B")} = P_B(A)$.`, false, "En général non : les dénominateurs $P(A)$ et $P(B)$ diffèrent."],
      [`On a toujours $${PA("B")} + ${PA(Bb)} = 1$.`, true, "Ce sont les deux branches issues du nœud $A$."],
      [`On a toujours $${PA("B")} + ${PAb("B")} = 1$.`, false, "Ces deux branches ne partent pas du même nœud ; leur somme n'a aucune raison de valoir $1$."],
      [`Si $A$ et $B$ sont indépendants et $P(A) \\neq 0$, alors $${PA("B")} = P(B)$.`, true, "$P_A(B) = \\dfrac{P(A)P(B)}{P(A)} = P(B)$ : savoir que $A$ est réalisé ne change pas la probabilité de $B$."],
    ]);
    return { texte: `Vrai ou faux ? ${t}`, reponse: vraiFaux(v), competence: choix(["definition", "independance"]), correction: corr };
  },
  () => {
    const a = entier(1, 9), b = entier(1, 9), q = entier(Math.max(a * b, 10), Math.min(99, a * b + (10 - a) * 10 - 1));
    return {
      texte: `$P(A) = ${d(a)}$, $${PA("B")} = ${d(b)}$ et $P(B) = ${c(q)}$. Calculer $P_B(A)$ (fraction).`,
      reponse: fraction(a * b, q), competence: "inverser",
      correction: `$P_B(A) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{${d(a)} \\times ${d(b)}}{${c(q)}} = \\dfrac{${c(a * b)}}{${c(q)}} = ${texFrac(a * b, q)}$.`,
    };
  },
  () => {
    const a = entier(1, 9), b = entier(1, 9);
    return { texte: `$P(A) = ${d(a)}$ et $P(A \\cap ${Bb}) = ${c(a * (10 - b))}$. Calculer $${PA("B")}$.`, reponse: valeur(b / 10), competence: "calculCond", correction: `$${PA(Bb)} = \\dfrac{${c(a * (10 - b))}}{${d(a)}} = ${d(10 - b)}$, donc $${PA("B")} = 1 - ${d(10 - b)} = ${d(b)}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entier(2, 8), b = entier(1, 9), k = entier(1, 9);
    const pB = a * b + (10 - a) * k;
    return {
      titre: "Lire un arbre pondéré",
      enonce: `On considère un arbre pondéré : au premier niveau, $P(A) = ${d(a)}$ ; au second niveau, $${PA("B")} = ${d(b)}$ et $${PAb("B")} = ${d(k)}$.`,
      questions: [
        { texte: `$P(${Ab}) = \\dots$`, reponse: valeur((10 - a) / 10), competence: "arbre", correction: `$P(${Ab}) = 1 - ${d(a)} = ${d(10 - a)}$.` },
        { texte: `$${PA(Bb)} = \\dots$`, reponse: valeur((10 - b) / 10), competence: "arbre", correction: `$${PA(Bb)} = 1 - ${d(b)} = ${d(10 - b)}$.` },
        { texte: "$P(A \\cap B) = \\dots$", reponse: valeur((a * b) / 100), competence: "construireArbre", correction: `$P(A \\cap B) = ${d(a)} \\times ${d(b)} = ${c(a * b)}$.` },
        { texte: "$P(B) = \\dots$", reponse: valeur(pB / 100), competence: "totales", correction: `$P(B) = P(A \\cap B) + P(${Ab} \\cap B) = ${c(a * b)} + ${d(10 - a)} \\times ${d(k)} = ${c(pB)}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const M = [[entier(4, 20), entier(4, 20)], [entier(4, 20), entier(4, 20)]];
    const [[a, b], [e, f]] = M, N = a + b + e + f;
    return {
      titre: "Tableau croisé",
      enonce: `Dans un club, on a relevé le sexe des adhérents (F : femme, H : homme) et leur pratique (T : tennis, N : natation) :\n\n${tableau("F", "H", "T", "N", M)}\n\nOn choisit un adhérent au hasard.`,
      questions: [
        { texte: "$P(F)$ (fraction) :", reponse: fraction(a + b, N), competence: "tableau", correction: `$P(F) = \\dfrac{${a + b}}{${N}} = ${texFrac(a + b, N)}$.` },
        { texte: "$P(F \\cap T)$ (fraction) :", reponse: fraction(a, N), competence: "tableau", correction: `$P(F \\cap T) = \\dfrac{${a}}{${N}} = ${texFrac(a, N)}$.` },
        { texte: "$P_F(T)$ (fraction) :", reponse: fraction(a, a + b), competence: "calculCond", correction: `Parmi les $${a + b}$ femmes, $${a}$ font du tennis : $P_F(T) = \\dfrac{${a}}{${a + b}} = ${texFrac(a, a + b)}$.` },
        { texte: "$P_T(F)$ (fraction) :", reponse: fraction(a, a + e), competence: "calculCond", correction: `Parmi les $${a + e}$ joueurs de tennis, $${a}$ sont des femmes : $P_T(F) = \\dfrac{${a}}{${a + e}} = ${texFrac(a, a + e)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(1, 9), b = entier(1, 9);
    const u = 10 * a + 10 * b - a * b, nn = (10 - a) * (10 - b);
    return {
      titre: "Deux événements indépendants",
      enonce: `$A$ et $B$ sont deux événements indépendants avec $P(A) = ${d(a)}$ et $P(B) = ${d(b)}$.`,
      questions: [
        { texte: "$P(A \\cap B) = \\dots$", reponse: valeur((a * b) / 100), competence: "independance", correction: `$P(A \\cap B) = P(A)P(B) = ${c(a * b)}$.` },
        { texte: "$P(A \\cup B) = \\dots$", reponse: valeur(u / 100), competence: "independance", correction: `$P(A \\cup B) = ${d(a)} + ${d(b)} - ${c(a * b)} = ${c(u)}$.` },
        { texte: `$P(${Ab} \\cap ${Bb}) = \\dots$`, reponse: valeur(nn / 100), competence: "independance", correction: `$${Ab}$ et $${Bb}$ sont aussi indépendants : $${d(10 - a)} \\times ${d(10 - b)} = ${c(nn)}$ (on retrouve $1 - P(A \\cup B)$).` },
        { texte: `$${PA("B")} = \\dots$`, reponse: valeur(b / 10), competence: "calculCond", correction: `Par indépendance, $${PA("B")} = P(B) = ${d(b)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const r = entier(2, 6), v = entier(2, 6), n = r + v;
    const meme = r * r + v * v;
    return {
      titre: "Deux tirages avec remise",
      enonce: `Une urne contient $${r}$ boules rouges et $${v}$ boules vertes indiscernables au toucher. On tire une boule, on note sa couleur, on la remet, puis on tire une seconde boule.`,
      questions: [
        { texte: "Probabilité d'obtenir deux boules vertes (fraction) :", reponse: fraction(v * v, n * n), competence: "epreuves", correction: `Les deux tirages sont indépendants : $\\left(\\dfrac{${v}}{${n}}\\right)^2 = ${texFrac(v * v, n * n)}$.` },
        { texte: "Probabilité d'obtenir deux boules de même couleur :", reponse: fraction(meme, n * n), competence: "construireArbre", correction: `Deux chemins : $\\dfrac{${r}}{${n}} \\times \\dfrac{${r}}{${n}} + \\dfrac{${v}}{${n}} \\times \\dfrac{${v}}{${n}} = \\dfrac{${meme}}{${n * n}}${texFrac(meme, n * n) !== `\\dfrac{${meme}}{${n * n}}` ? ` = ${texFrac(meme, n * n)}` : ""}$.` },
        { texte: "Probabilité d'obtenir au moins une boule rouge :", reponse: fraction(n * n - v * v, n * n), competence: "epreuves", correction: `Contraire de « deux vertes » : $1 - ${texFrac(v * v, n * n)} = ${texFrac(n * n - v * v, n * n)}$.` },
        { texte: "Probabilité que la seconde boule soit rouge sachant que la première est verte :", reponse: fraction(r, n), competence: "calculCond", correction: `Avec remise, l'urne est la même au second tirage : $\\dfrac{${r}}{${n}}${texFrac(r, n) !== `\\dfrac{${r}}{${n}}` ? ` = ${texFrac(r, n)}` : ""}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m = choix([1, 2, 4, 5, 10]), s = choix([90, 95, 98, 99]), f = choix([2, 3, 5, 10]);
    const mt = m * s, t = m * s + (100 - m) * f, nn = (100 - m) * (100 - f), nt = 10000 - t;
    return {
      titre: "Test de dépistage",
      enonce: `Une maladie touche $${m}\\,\\%$ d'une population. Un test est positif chez $${s}\\,\\%$ des malades et chez $${f}\\,\\%$ des personnes saines. On choisit une personne au hasard ; on note $M$ : « elle est malade » et $T$ : « son test est positif ».`,
      questions: [
        { texte: "$P(M \\cap T) = \\dots$", reponse: valeur(mt / 10000), competence: "construireArbre", correction: `$P(M \\cap T) = ${c(m)} \\times ${c(s)} = ${nb(mt / 10000)}$.` },
        { texte: "$P(T) = \\dots$", reponse: valeur(t / 10000), competence: "totales", correction: `$P(T) = ${c(m)} \\times ${c(s)} + ${c(100 - m)} \\times ${c(f)} = ${nb(mt / 10000)} + ${nb(((100 - m) * f) / 10000)} = ${nb(t / 10000)}$.` },
        { texte: `Probabilité qu'une personne au test positif soit malade${ARR} :`, reponse: arrondie(mt / t), competence: "inverser", correction: `$P_T(M) = \\dfrac{P(M \\cap T)}{P(T)} = \\dfrac{${nb(mt / 10000)}}{${nb(t / 10000)}} \\approx ${arrondi(mt / t)}$.` },
        { texte: `Probabilité qu'une personne au test négatif soit saine${ARR} :`, reponse: arrondie(nn / nt), competence: "inverser", correction: `$P_{\\overline{T}}(\\overline{M}) = \\dfrac{${c(100 - m)} \\times ${c(100 - f)}}{1 - ${nb(t / 10000)}} = \\dfrac{${nb(nn / 10000)}}{${nb(nt / 10000)}} \\approx ${arrondi(nn / nt)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const k = entier(2, 5), ind = k % 2 === 0, inter = Math.floor(k / 2);
    return {
      titre: "Indépendance avec un dé",
      enonce: `On lance un dé équilibré à six faces. On note $A$ : « le résultat est pair » et $B$ : « le résultat est inférieur ou égal à $${k}$ ».`,
      questions: [
        { texte: "$P(A) = \\dots$", reponse: fraction(1, 2), competence: "definition", correction: "Trois faces paires sur six : $P(A) = \\dfrac{1}{2}$." },
        { texte: "$P(B) = \\dots$", reponse: fraction(k, 6), competence: "definition", correction: `$P(B) = \\dfrac{${k}}{6}${texFrac(k, 6) !== `\\dfrac{${k}}{6}` ? ` = ${texFrac(k, 6)}` : ""}$.` },
        { texte: "$P(A \\cap B) = \\dots$", reponse: fraction(inter, 6), competence: "calculCond", correction: `$A \\cap B = \\{${[2, 4].filter((x) => x <= k).join("\\,;")}\\}$ : $P(A \\cap B) = ${texFrac(inter, 6)}$.` },
        { texte: "$A$ et $B$ sont-ils indépendants ?", reponse: ouiNon(ind), competence: "montrerIndep", correction: `$P(A) \\times P(B) = \\dfrac{1}{2} \\times \\dfrac{${k}}{6} = ${texFrac(k, 12)}$ ${ind ? "$=$" : "$\\neq$"} $${texFrac(inter, 6)}$ : ${ind ? "indépendants" : "non indépendants"}.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entier(2, 8), b = entier(1, 9), k = entier(1, 9);
    const ab = a * b, aBk = (10 - a) * k, pB = ab + aBk;
    return {
      titre: "Compléter un arbre à rebours",
      enonce: `Dans une entreprise, $${10 * a}\\,\\%$ des salariés travaillent sur le site $A$, les autres sur le site $\\overline{A}$. $${10 * k}\\,\\%$ des salariés du site $\\overline{A}$ viennent en bus. Au total, $${pB}\\,\\%$ des salariés viennent en bus. On choisit un salarié au hasard et on note $B$ : « il vient en bus ».`,
      questions: [
        { texte: `$P(${Ab} \\cap B) = \\dots$`, reponse: valeur(aBk / 100), competence: "construireArbre", correction: `$P(${Ab} \\cap B) = ${d(10 - a)} \\times ${d(k)} = ${c(aBk)}$.` },
        { texte: "$P(A \\cap B) = \\dots$", reponse: valeur(ab / 100), competence: "totales", correction: `D'après la formule des probabilités totales, $P(A \\cap B) = P(B) - P(${Ab} \\cap B) = ${c(pB)} - ${c(aBk)} = ${c(ab)}$.` },
        { texte: `$${PA("B")} = \\dots$`, reponse: valeur(b / 10), competence: "calculCond", correction: `$${PA("B")} = \\dfrac{${c(ab)}}{${d(a)}} = ${d(b)}$.` },
        { texte: "Probabilité qu'un salarié venant en bus travaille sur le site $A$ (fraction) :", reponse: fraction(ab, pB), competence: "inverser", correction: `$P_B(A) = \\dfrac{${c(ab)}}{${c(pB)}} = ${texFrac(ab, pB)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    let a, b, e, f;
    do { [a, b, e, f] = [entier(2, 9), entier(2, 9), entier(2, 9), entier(2, 9)]; } while (a * f === b * e);
    const k = choix([2, 3, 4, 5]), M = [[k * a, k * b], [k * e, k * f]];
    const N = k * (a + b + e + f);
    return {
      titre: "Tableau croisé et indépendance",
      enonce: `On a interrogé $${N}$ lycéens sur leur moyen de transport (V : vélo, C : car) et leur niveau (P : première, T : terminale) :\n\n${tableau("P", "T", "V", "C", M)}\n\nOn choisit un lycéen au hasard.`,
      questions: [
        { texte: "$P_P(V)$ (fraction) :", reponse: fraction(a, a + b), competence: "tableau", correction: `$P_P(V) = \\dfrac{${k * a}}{${k * (a + b)}} = ${texFrac(a, a + b)}$.` },
        { texte: "$P(V)$ (fraction) :", reponse: fraction(a + e, a + b + e + f), competence: "tableau", correction: `$P(V) = \\dfrac{${k * (a + e)}}{${N}} = ${texFrac(a + e, a + b + e + f)}$.` },
        { texte: "Les événements $P$ et $V$ sont-ils indépendants ?", reponse: ouiNon(false), competence: "montrerIndep", correction: `$P_P(V) \\neq P(V)$ (ou $P(P \\cap V) \\neq P(P)P(V)$) : ils ne sont pas indépendants.` },
        { texte: "$P_V(T)$ (fraction) :", reponse: fraction(e, a + e), competence: "calculCond", correction: `Parmi les $${k * (a + e)}$ cyclistes, $${k * e}$ sont en terminale : $${texFrac(e, a + e)}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const k = entier(1, 5);
    let n1, r1, n2, r2;
    do { n1 = entier(3, 8); r1 = entier(1, n1 - 1); n2 = entier(3, 8); r2 = entier(1, n2 - 1); } while (r1 * n2 === r2 * n1);
    const num = k * r1 * n2 + (6 - k) * r2 * n1, den = 6 * n1 * n2;
    const pR = frac(num, den);
    return {
      titre: "Un dé, deux urnes",
      enonce: `L'urne $U_1$ contient $${r1}$ boules rouges et $${n1 - r1}$ noires ; l'urne $U_2$ contient $${r2}$ rouges et $${n2 - r2}$ noires. On lance un dé équilibré : si le résultat est inférieur ou égal à $${k}$, on tire une boule dans $U_1$, sinon dans $U_2$. On note $U$ : « on tire dans $U_1$ » et $R$ : « la boule est rouge ».`,
      questions: [
        { texte: "$P(U \\cap R)$ (fraction) :", reponse: fraction(k * r1, 6 * n1), competence: "construireArbre", correction: `$P(U \\cap R) = \\dfrac{${k}}{6} \\times \\dfrac{${r1}}{${n1}} = ${texFrac(k * r1, 6 * n1)}$.` },
        { texte: "$P(R)$ (fraction) :", reponse: fraction(num, den), competence: "totales", correction: `$P(R) = \\dfrac{${k}}{6} \\times \\dfrac{${r1}}{${n1}} + \\dfrac{${6 - k}}{6} \\times \\dfrac{${r2}}{${n2}} = ${texFrac(num, den)}$.` },
        { texte: "La boule est rouge. Probabilité qu'elle vienne de $U_1$ (fraction) :", reponse: fraction(k * r1 * n2, num), competence: "inverser", correction: `$P_R(U) = \\dfrac{P(U \\cap R)}{P(R)} = \\dfrac{${texFrac(k * r1, 6 * n1)}}{${texFrac(num, den)}} = ${texFrac(k * r1 * n2, num)}$.` },
        { texte: "Les événements $U$ et $R$ sont-ils indépendants ?", reponse: ouiNon(false), competence: "montrerIndep", correction: `$P_U(R) = ${texFrac(r1, n1)} \\neq P(R) = ${texFrac(num, den)}$ : ils ne sont pas indépendants.` },
        { texte: "On refait l'expérience complète une seconde fois, de façon indépendante (avec remise). Probabilité d'obtenir deux boules rouges (fraction) :", reponse: fraction(pR.p * pR.p, pR.q * pR.q), competence: "epreuves", correction: `Épreuves indépendantes : $P(R)^2 = \\left(${texFrac(num, den)}\\right)^2 = ${texFrac(pR.p * pR.p, pR.q * pR.q)}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
