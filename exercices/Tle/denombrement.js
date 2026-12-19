// Banque d'exercices interactifs : Terminale, Combinatoire et dénombrement.
import { entier, choix, expr, valeur, qcm } from "../outils.js";

const competences = {
  cardinal: { libelle: "Cardinal, union, complémentaire", partie: "Cours", titre: "1. Ensembles et cardinal" },
  uplets: { libelle: "k-uplets (produit cartésien)", partie: "Cours", titre: "2. Produit cartésien" },
  arrangements: { libelle: "Arrangements et permutations", partie: "Cours", titre: "3. Arrangements" },
  combinaisons: { libelle: "Combinaisons", partie: "Cours", titre: "4. Combinaisons" },
  binomiaux: { libelle: "Propriétés des coefficients binomiaux", partie: "Cours", titre: "5. Propriétés" },
  modele: { libelle: "Choisir le bon modèle", partie: "Fiches méthodes", titre: "Choisir le bon modèle" },
  auMoins: { libelle: "Compter « au moins un »", partie: "Fiches méthodes", titre: "Compter « au moins un »" },
  etapes: { libelle: "Compter en plusieurs étapes", partie: "Fiches méthodes", titre: "Compter en plusieurs étapes" },
};

const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const A = (n, k) => fact(n) / fact(n - k);
const C = (n, k) => (k < 0 || k > n ? 0 : Math.round(fact(n) / (fact(k) * fact(n - k))));
const binom = (n, k) => `\\dbinom{${n}}{${k}}`;

const automatismes = [
  () => {
    const n = entier(3, 7);
    return { texte: `Calculer $${n}!$.`, reponse: valeur(fact(n)), competence: "arrangements", correction: `$${n}! = ${[...Array(n).keys()].map((i) => n - i).join(" \\times ")} = ${fact(n)}$.` };
  },
  () => {
    const n = entier(4, 10), k = entier(2, Math.min(4, n - 1));
    return {
      texte: `Calculer $${binom(n, k)}$.`, reponse: valeur(C(n, k)), competence: "combinaisons",
      correction: `$${binom(n, k)} = \\dfrac{${[...Array(k).keys()].map((i) => n - i).join(" \\times ")}}{${k}!} = ${C(n, k)}$.`,
    };
  },
  () => {
    const n = entier(5, 30), k = choix([0, 1, n - 1, n]);
    return {
      texte: `Valeur de $${binom(n, k)}$ ?`, reponse: valeur(C(n, k)), competence: "binomiaux",
      correction: k === 0 || k === n ? `Il y a une seule façon de choisir ${k === 0 ? "aucun" : "tous les"} éléments : $1$.` : `Choisir ${k === 1 ? "un élément" : "tous sauf un"} parmi $${n}$ : $${n}$ façons.`,
    };
  },
  () => {
    const n = entier(6, 20), k = entier(2, 4);
    return {
      texte: `On sait que $${binom(n, k)} = ${C(n, k)}$. Que vaut $${binom(n, n - k)}$ ?`, reponse: valeur(C(n, k)), competence: "binomiaux",
      correction: `Symétrie : $${binom(n, n - k)} = ${binom(n, k)} = ${C(n, k)}$ (choisir les $${n - k}$ retenus revient à choisir les $${k}$ exclus).`,
    };
  },
  () => {
    const n = entier(4, 9), k = entier(1, 3);
    return {
      texte: `Sachant $${binom(n, k)} = ${C(n, k)}$ et $${binom(n, k + 1)} = ${C(n, k + 1)}$, calculer $${binom(n + 1, k + 1)}$.`,
      reponse: valeur(C(n + 1, k + 1)), competence: "binomiaux",
      correction: `Relation de Pascal : $${binom(n + 1, k + 1)} = ${binom(n, k)} + ${binom(n, k + 1)} = ${C(n + 1, k + 1)}$.`,
    };
  },
  () => {
    const n = entier(3, 8);
    return {
      texte: `Combien de parties a un ensemble à $${n}$ éléments ?`, reponse: valeur(2 ** n), competence: "binomiaux",
      correction: `Chaque élément est pris ou non : $2^{${n}} = ${2 ** n}$ parties.`,
    };
  },
  () => {
    const k = entier(3, 5);
    const [ctx, n] = choix([[`un code de ${k} chiffres`, 10], [`un mot de ${k - 1} lettres`, 26], [`une suite de ${k + 3} lancers de pièce (pile ou face)`, 2]]);
    const kk = n === 26 ? k - 1 : n === 2 ? k + 3 : k;
    return {
      texte: `Combien y a-t-il de possibilités pour ${ctx} (répétitions permises) ?`, reponse: valeur(n ** kk), competence: "uplets",
      correction: `Ce sont des $${kk}$-uplets d'un ensemble à $${n}$ éléments : $${n}^{${kk}} = ${n ** kk}$.`,
    };
  },
  () => {
    const n = entier(5, 12), k = entier(2, 4);
    return {
      texte: `Une course a $${n}$ coureurs. Combien de podiums possibles pour les $${k}$ premières places (ordonnées) ?`, reponse: valeur(A(n, k)), competence: "arrangements",
      correction: `Arrangement (ordre, sans répétition) : $${[...Array(k).keys()].map((i) => n - i).join(" \\times ")} = ${A(n, k)}$.`,
    };
  },
  () => {
    const n = entier(4, 7);
    return {
      texte: `De combien de façons peut-on ranger $${n}$ livres différents sur une étagère ?`, reponse: valeur(fact(n)), competence: "arrangements",
      correction: `Ce sont les permutations de $${n}$ éléments : $${n}! = ${fact(n)}$.`,
    };
  },
  () => {
    const a = entier(10, 30), b = entier(10, 30), i = entier(2, 9);
    return {
      texte: `$\\mathrm{Card}(A) = ${a}$, $\\mathrm{Card}(B) = ${b}$ et $\\mathrm{Card}(A \\cap B) = ${i}$. Que vaut $\\mathrm{Card}(A \\cup B)$ ?`, reponse: valeur(a + b - i), competence: "cardinal",
      correction: `$\\mathrm{Card}(A \\cup B) = ${a} + ${b} - ${i} = ${a + b - i}$.`,
    };
  },
  () => {
    const [t, bonne] = choix([
      ["Nombre de mains de 5 cartes dans un jeu de 32 cartes", "combinaisons"],
      ["Nombre de codes à 4 chiffres", "k-uplets"],
      ["Nombre de façons d'attribuer or, argent, bronze à 3 des 8 finalistes", "arrangements"],
      ["Nombre de délégations de 3 élèves dans une classe de 30", "combinaisons"],
      ["Nombre de résultats de 6 lancers de dé successifs", "k-uplets"],
      ["Nombre de façons d'asseoir 5 personnes sur 5 chaises", "arrangements"],
    ]);
    return { texte: `${t} : quel modèle utiliser ?`, reponse: qcm(["k-uplets", "arrangements", "combinaisons"], ["k-uplets", "arrangements", "combinaisons"].indexOf(bonne)), competence: "modele", correction: bonne === "combinaisons" ? "On choisit sans ordre et sans répétition : combinaisons." : bonne === "arrangements" ? "L'ordre compte et il n'y a pas de répétition : arrangements (ou permutations)." : "L'ordre compte et les répétitions sont permises : $k$-uplets." };
  },
  () => {
    const k = entier(2, 4);
    return {
      texte: `Codes de $${k}$ chiffres (de 0 à 9) contenant au moins un $7$ ?`, reponse: valeur(10 ** k - 9 ** k), competence: "auMoins",
      correction: `On passe par le contraire : $10^{${k}} - 9^{${k}} = ${10 ** k} - ${9 ** k} = ${10 ** k - 9 ** k}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const n = entier(20, 32), k = entier(2, 3);
    return {
      titre: "Élire un bureau",
      enonce: `Une classe compte $${n}$ élèves.`,
      questions: [
        { texte: "Nombre de façons d'élire un délégué et un suppléant (rôles différents) :", reponse: valeur(n * (n - 1)), competence: "arrangements", correction: `$${n} \\times ${n - 1} = ${n * (n - 1)}$.` },
        { texte: `Nombre de façons de choisir un groupe de $${k}$ élèves (sans rôle) :`, reponse: valeur(C(n, k)), competence: "combinaisons", correction: `$${binom(n, k)} = ${C(n, k)}$.` },
        { texte: "Nombre de façons de distribuer un prix (or) à un élève, puis un autre prix à n'importe quel élève (le même peut gagner deux fois) :", reponse: valeur(n * n), competence: "uplets", correction: `Couples avec répétition : $${n}^2 = ${n * n}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const l = choix([26]), c = 10, kl = entier(2, 3), kc = entier(2, 4);
    return {
      titre: "Plaques et codes",
      enonce: `Un identifiant est formé de $${kl}$ lettres (parmi 26) suivies de $${kc}$ chiffres (parmi 10), répétitions permises.`,
      questions: [
        { texte: "Nombre d'identifiants possibles :", reponse: valeur(l ** kl * c ** kc), competence: "etapes", correction: `Principe multiplicatif : $26^{${kl}} \\times 10^{${kc}} = ${l ** kl * c ** kc}$.` },
        { texte: "Nombre d'identifiants dont les lettres sont toutes différentes :", reponse: valeur(A(26, kl) * c ** kc), competence: "etapes", correction: `$${[...Array(kl).keys()].map((i) => 26 - i).join(" \\times ")} \\times 10^{${kc}} = ${A(26, kl) * c ** kc}$.` },
        { texte: "Nombre d'identifiants dont la partie chiffrée contient au moins un $0$ :", reponse: valeur(l ** kl * (c ** kc - 9 ** kc)), competence: "auMoins", correction: `$26^{${kl}} \\times (10^{${kc}} - 9^{${kc}}) = ${l ** kl * (c ** kc - 9 ** kc)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const r = entier(4, 8), v = entier(3, 7), k = 3;
    const N = r + v;
    return {
      titre: "Tirage simultané",
      enonce: `Une urne contient $${r}$ boules rouges et $${v}$ boules vertes. On tire simultanément $${k}$ boules.`,
      questions: [
        { texte: "Nombre de tirages possibles :", reponse: valeur(C(N, k)), competence: "combinaisons", correction: `$${binom(N, k)} = ${C(N, k)}$.` },
        { texte: "Nombre de tirages avec exactement 2 boules rouges :", reponse: valeur(C(r, 2) * C(v, 1)), competence: "etapes", correction: `$${binom(r, 2)} \\times ${binom(v, 1)} = ${C(r, 2)} \\times ${v} = ${C(r, 2) * v}$.` },
        { texte: "Nombre de tirages avec au moins une boule verte :", reponse: valeur(C(N, k) - C(r, k)), competence: "auMoins", correction: `Contraire : aucune verte, soit $${binom(r, k)} = ${C(r, k)}$ tirages. $${C(N, k)} - ${C(r, k)} = ${C(N, k) - C(r, k)}$.` },
        { texte: "Probabilité d'avoir 3 boules de la même couleur (fraction) :", reponse: expr(`(${C(r, 3) + C(v, 3)})/(${C(N, 3)})`, `\\dfrac{${C(r, 3) + C(v, 3)}}{${C(N, 3)}}`), competence: "etapes", correction: `$\\dfrac{${binom(r, 3)} + ${binom(v, 3)}}{${binom(N, 3)}} = \\dfrac{${C(r, 3) + C(v, 3)}}{${C(N, 3)}}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const mot = choix(["MATHS", "CODER", "PLAGE", "LYCEE", "RADAR", "ANANAS"]);
    const n = mot.length, comptes = {};
    for (const c of mot) comptes[c] = (comptes[c] || 0) + 1;
    const anag = fact(n) / Object.values(comptes).reduce((p, x) => p * fact(x), 1);
    const distinct = Object.values(comptes).every((x) => x === 1);
    return {
      titre: "Anagrammes",
      enonce: `On s'intéresse aux anagrammes du mot ${mot} (mots de ${n} lettres, avec ou sans sens).`,
      questions: [
        { texte: `Si les ${n} lettres étaient toutes différentes, combien d'anagrammes y aurait-il ?`, reponse: valeur(fact(n)), competence: "arrangements", correction: `Permutations : $${n}! = ${fact(n)}$.` },
        { texte: `Nombre réel d'anagrammes de ${mot} :`, reponse: valeur(anag), competence: "etapes", correction: distinct ? `Toutes les lettres sont distinctes : $${n}! = ${anag}$.` : `On divise par les permutations des lettres répétées : $\\dfrac{${n}!}{${Object.values(comptes).filter((x) => x > 1).map((x) => `${x}!`).join(" \\times ")}} = ${anag}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const n = entier(5, 9);
    return {
      titre: "Coefficients binomiaux et parties",
      enonce: `Soit $E$ un ensemble à $${n}$ éléments.`,
      questions: [
        { texte: "Nombre de parties de $E$ à 2 éléments :", reponse: valeur(C(n, 2)), competence: "combinaisons", correction: `$${binom(n, 2)} = \\dfrac{${n} \\times ${n - 1}}{2} = ${C(n, 2)}$.` },
        { texte: `Nombre de parties à $${n - 2}$ éléments :`, reponse: valeur(C(n, 2)), competence: "binomiaux", correction: `Symétrie : $${binom(n, n - 2)} = ${binom(n, 2)}$.` },
        { texte: `Valeur de $\\displaystyle\\sum_{k=0}^{${n}} ${binom(n, "k")}$ :`, reponse: valeur(2 ** n), competence: "binomiaux", correction: `C'est le nombre total de parties : $2^{${n}} = ${2 ** n}$.` },
        { texte: "Nombre de parties ayant au moins 2 éléments :", reponse: valeur(2 ** n - 1 - n), competence: "auMoins", correction: `On retire la partie vide et les $${n}$ singletons : $2^{${n}} - 1 - ${n} = ${2 ** n - 1 - n}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const f = entier(4, 7), g = entier(4, 7), k = 4;
    return {
      titre: "Former un comité",
      enonce: `Un club compte $${f}$ filles et $${g}$ garçons. On forme un comité de $${k}$ personnes.`,
      questions: [
        { texte: "Nombre de comités possibles :", reponse: valeur(C(f + g, k)), competence: "combinaisons", correction: `$${binom(f + g, k)} = ${C(f + g, k)}$.` },
        { texte: "Nombre de comités paritaires (2 filles, 2 garçons) :", reponse: valeur(C(f, 2) * C(g, 2)), competence: "etapes", correction: `$${binom(f, 2)} \\times ${binom(g, 2)} = ${C(f, 2) * C(g, 2)}$.` },
        { texte: "Nombre de comités avec au moins une fille :", reponse: valeur(C(f + g, k) - C(g, k)), competence: "auMoins", correction: `$${C(f + g, k)} - ${binom(g, k)} = ${C(f + g, k) - C(g, k)}$.` },
        { texte: "Nombre de comités avec un président, un trésorier (rôles distincts) et deux membres sans rôle :", reponse: valeur((f + g) * (f + g - 1) * C(f + g - 2, 2)), competence: "etapes", correction: `On choisit le président, puis le trésorier, puis les 2 autres : $${f + g} \\times ${f + g - 1} \\times ${binom(f + g - 2, 2)} = ${(f + g) * (f + g - 1) * C(f + g - 2, 2)}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
