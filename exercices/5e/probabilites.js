// Banque d'exercices interactifs : Cinquième, Probabilités.
import { entier, choix, nb, valeur, fraction, texFrac, qcm, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, tableau, droiteGraduee } from "../college-maths.js";

const competences = {
  vocabulaire: comp("Expérience aléatoire", "1. Expérience aléatoire"),
  echelle: comp("Probabilité d'un évènement", "2. Probabilité d'un évènement"),
  calculer: fiche("Calculer une probabilité", "Calculer une probabilité"),
  formes: fiche("Écrire une probabilité sous plusieurs formes", "Écrire une probabilité sous plusieurs formes"),
  contraire: fiche("Utiliser l'évènement contraire", "Utiliser l'évènement contraire"),
  frequences: fiche("Comparer fréquence et probabilité", "Comparer fréquence et probabilité"),
};
const R = (x) => Math.round(x * 1e6) / 1e6, fr = (p, n) => `\\dfrac{${p}}{${n}}`;
const red = (p, n) => (texFrac(p, n) === fr(p, n) ? "" : ` = ${texFrac(p, n)}`);
const COUL = [["rouge", "rouges"], ["verte", "vertes"], ["bleue", "bleues"]];
const urne = (e) => `Une urne contient ${e.map((n, i) => `$${n}$ boule${n > 1 ? "s" : ""} ${COUL[i][n > 1 ? 1 : 0]}`).join(", ").replace(/, ([^,]*)$/, " et $1")}, indiscernables au toucher. On tire une boule au hasard.`;
const MOTS = ["BANANE", "ANANAS", "COLLEGE", "PROBABILITE", "MATHEMATIQUES", "VACANCES", "ORDINATEUR", "PAPILLON"];

const automatismes = [
  () => { const e = [entier(1, 7), entier(1, 7), entier(1, 7)], T = e[0] + e[1] + e[2], i = entier(0, 2); return q(`${urne(e)} Quelle est la probabilité de tirer une boule ${COUL[i][0]} ?`, fraction(e[i], T), "calculer", `$${e[i]}$ issues favorables sur $${T}$ : $${fr(e[i], T)}${red(e[i], T)}$.`); },
  () => {
    const [d, f] = choix([["$5$", 1], ["un nombre pair", 3], ["un nombre strictement supérieur à $4$", 2], ["un multiple de $3$", 2], ["un nombre inférieur ou égal à $5$", 5], ["$7$", 0], ["un nombre inférieur à $10$", 6]]);
    return q(`On lance un dé équilibré à six faces numérotées de $1$ à $6$. Quelle est la probabilité d'obtenir ${d} ?`, fraction(f, 6), "calculer", `$${f}$ issue${f > 1 ? "s" : ""} favorable${f > 1 ? "s" : ""} sur $6$ : $${fr(f, 6)}${red(f, 6)}$.`);
  },
  () => { const [p, n] = choix([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 10], [7, 10], [3, 20], [1, 20], [9, 25]]), t = choix([true, false]); return q(`Une probabilité vaut $${fr(p, n)}$. L'écrire ${t ? "sous forme décimale" : "en pourcentage (nombre seul)"}.`, valeur(t ? p / n : R((100 * p) / n)), "formes", `$${p} \\div ${n} = ${nb(p / n)}$, soit $${nb(R((100 * p) / n))}\\,\\%$.`); },
  () => { const n = entier(3, 12), a = entier(1, n - 1); return q(`« $${a}$ chance${a > 1 ? "s" : ""} sur $${n}$ » : quelle est la probabilité correspondante, sous forme de fraction ?`, fraction(a, n), "formes", `$${fr(a, n)}${red(a, n)}$.`); },
  () => { const n = entier(5, 12), a = entier(1, n - 1); return choix([true, false]) ? q(`La probabilité d'un évènement est $${fr(a, n)}$. Quelle est celle de l'évènement contraire ?`, fraction(n - a, n), "contraire", `$1 - ${fr(a, n)} = ${fr(n - a, n)}$.`) : q(`La probabilité qu'il pleuve demain est $${nb((5 * a) / 100)}$. Quelle est la probabilité qu'il ne pleuve pas ?`, valeur(R(1 - (5 * a) / 100)), "contraire", `$1 - ${nb((5 * a) / 100)} = ${nb(R(1 - (5 * a) / 100))}$.`); },
  () => { const [e, r, c] = choix([["obtenir $8$ avec un dé à six faces", 0, "Aucune face ne porte $8$."], ["obtenir un nombre inférieur à $7$ avec un dé à six faces", 2, "Toutes les faces conviennent."], ["obtenir « pile » avec une pièce équilibrée", 1, "Sa probabilité est $\\dfrac{1}{2}$."], ["tirer une boule rouge dans une urne qui ne contient que des boules vertes", 0, "Il n'y a pas de boule rouge."], ["obtenir un nombre pair ou impair avec un dé", 2, "Tout entier est pair ou impair."]]); return q(`L'évènement « ${e} » est :`, qcm(["impossible", "possible, mais pas certain", "certain"], r), "echelle", c); },
  () => { const k = entier(1, 9) / 10; return q(`Quelle probabilité est repérée par le point $A$ ?${droiteGraduee({ a: 0, b: 1, pas: 0.1, etiquettes: [0, 0.5, 1], points: [["A", k]], alt: "Échelle de probabilité" })}`, valeur(k), "echelle", `Une graduation vaut $0{,}1$ : $${nb(k)}$.`); },
  () => { const n = choix([8, 10, 12, 20]), m = choix([2, 3, 4, 5]), f = Math.floor(n / m); return q(`Une roue est partagée en $${n}$ secteurs égaux numérotés de $1$ à $${n}$. Quelle est la probabilité d'obtenir un multiple de $${m}$ ?`, fraction(f, n), "calculer", `Il y a $${f}$ multiple${f > 1 ? "s" : ""} de $${m}$ : $${Array.from({ length: f }, (_, i) => m * (i + 1)).join("$, $")}$. Probabilité : $${fr(f, n)}${red(f, n)}$.`); },
  () => { const n = choix([20, 25, 40, 50, 100]), f = entier(Math.ceil(n * 0.35), Math.floor(n * 0.65)); return q(`On lance $${n}$ fois une pièce et on obtient $${f}$ fois « pile ». Quelle est la fréquence de « pile », sous forme décimale ?`, valeur(R(f / n)), "frequences", `$${f} \\div ${n} = ${nb(R(f / n))}$.`); },
  () => { const M = choix(MOTS), L = choix([...new Set(M)]), e = [...M].filter((x) => x === L).length; return q(`On choisit au hasard une lettre du mot ${M}. Quelle est la probabilité d'obtenir la lettre ${L} ?`, fraction(e, M.length), "calculer", `La lettre ${L} apparaît $${e}$ fois sur $${M.length}$ lettres.`); },
  () => { const [a, b, c, d] = choix([[3, 8, 4, 12], [2, 5, 3, 10], [1, 4, 2, 10], [5, 8, 6, 12], [3, 4, 7, 10]]); return q(`On gagne en tirant une boule rouge. L'urne A contient $${a}$ rouges sur $${b}$ boules, l'urne B $${c}$ rouges sur $${d}$ boules. Quelle urne faut-il choisir ?`, qcm(["l'urne A", "l'urne B"], a / b > c / d ? 0 : 1), "calculer", `Urne A : $${fr(a, b)} = ${nb(R(a / b))}$. Urne B : $${fr(c, d)} \\approx ${nb(Math.round((1000 * c) / d) / 1000)}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Une probabilité peut être égale à $1{,}5$.", false, "Une probabilité est comprise entre $0$ et $1$.", "echelle"],
      ["Après cinq « pile » de suite, « face » est plus probable au lancer suivant.", false, "Le hasard n'a pas de mémoire : la probabilité reste $\\dfrac{1}{2}$.", "frequences"],
      ["« Obtenir un nombre pair » avec un dé est un évènement formé de trois issues.", true, "Les issues $2$, $4$ et $6$.", "vocabulaire"],
      ["Une issue est un résultat possible d'une expérience aléatoire.", true, "C'est la définition.", "vocabulaire"],
      ["Si une urne contient des boules de $3$ couleurs, chaque couleur a une probabilité de $\\dfrac{1}{3}$.", false, "Cela dépend du nombre de boules de chaque couleur.", "calculer"],
      ["Avec $20$ lancers d'une pièce équilibrée, on obtient toujours $10$ fois « pile ».", false, "La fréquence observée varie d'une série à l'autre.", "frequences"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "La roue", () => {
    const n = choix([8, 10, 12]), s = entier(4, n - 2);
    return [`On fait tourner une roue partagée en $${n}$ secteurs égaux, numérotés de $1$ à $${n}$.`, [
      q("Combien d'issues cette expérience a-t-elle ?", valeur(n), "vocabulaire", `Une issue par secteur : $${n}$.`),
      q("Combien d'issues réalisent l'évènement « obtenir un nombre pair » ?", valeur(n / 2), "vocabulaire", `Un numéro sur deux est pair : $${n / 2}$.`),
      q(`Quelle est la probabilité d'obtenir un nombre strictement supérieur à $${s}$ ?`, fraction(n - s, n), "calculer", `$${n - s}$ issues favorables : $${fr(n - s, n)}${red(n - s, n)}$.`),
    ]];
  }),
  exo(1, "Plus ou moins probable", () => {
    const n = choix([4, 5, 8, 10]);
    return ["Donner la probabilité de chaque évènement.", [
      q("Obtenir « face » avec une pièce équilibrée :", fraction(1, 2), "echelle", "Une chance sur deux."),
      q("Obtenir $9$ avec un dé à six faces :", valeur(0), "echelle", "C'est impossible."),
      q(`Tirer l'as rouge parmi $${n}$ cartes différentes dont il fait partie :`, fraction(1, n), "calculer", `Une chance sur $${n}$.`),
      q("Obtenir un nombre positif avec un dé :", valeur(1), "echelle", "C'est certain."),
    ]];
  }),
  exo(2, "Tirage dans une urne", () => {
    const T = choix([10, 20, 25]); let a, b, c; do { a = entier(2, T / 2); b = entier(2, T / 2); c = T - a - b; } while (c < 1);
    return [urne([a, b, c]), [
      q("Combien de boules l'urne contient-elle ?", valeur(T), "vocabulaire", `$${a} + ${b} + ${c} = ${T}$.`),
      q("Quelle est la probabilité de tirer une boule rouge, sous forme décimale ?", valeur(R(a / T)), "formes", `$${fr(a, T)} = ${nb(R(a / T))}$.`),
      q("Quelle est la probabilité de tirer une boule verte, en pourcentage (nombre seul) ?", valeur(R((100 * b) / T)), "formes", `$${fr(b, T)} = ${nb(R(b / T))}$, soit $${nb(R((100 * b) / T))}\\,\\%$.`),
      q("Quelle est la probabilité de ne pas tirer une boule bleue, sous forme de fraction ?", fraction(T - c, T), "contraire", `$1 - ${fr(c, T)} = ${fr(T - c, T)}${red(T - c, T)}$.`),
    ]];
  }),
  exo(2, "Un jeu de 32 cartes", () => {
    const [c, r] = [choix(["cœur", "carreau", "trèfle", "pique"]), choix(["roi", "valet", "dix", "sept"])];
    return ["On tire au hasard une carte dans un jeu de $32$ cartes : $8$ cartes par couleur (cœur, carreau, trèfle, pique) et $4$ cartes de chaque valeur.", [
      q(`Probabilité de tirer un ${c} :`, fraction(1, 4), "calculer", "$\\dfrac{8}{32} = \\dfrac{1}{4}$."),
      q(`Probabilité de tirer un ${r} :`, fraction(1, 8), "calculer", "$\\dfrac{4}{32} = \\dfrac{1}{8}$."),
      q(`Probabilité de tirer le ${r} de ${c} :`, fraction(1, 32), "calculer", "Une seule carte convient."),
    ]];
  }),
  exo(3, "Composer une urne", () => {
    const [p, n] = choix([[3, 8], [2, 5], [1, 4], [5, 6], [3, 10], [4, 9]]), k = entier(2, 5), T = n * k;
    return [`Une urne contient $${T}$ boules, rouges ou bleues. La probabilité de tirer une rouge est $${fr(p, n)}$.`, [
      q("Combien y a-t-il de boules rouges ?", valeur(p * k), "calculer", `$${T} \\div ${n} \\times ${p} = ${p * k}$.`),
      q("Combien y a-t-il de boules bleues ?", valeur(T - p * k), "calculer", `$${T} - ${p * k} = ${T - p * k}$.`),
      q("Quelle est la probabilité de tirer une bleue ?", fraction(n - p, n), "contraire", `$1 - ${fr(p, n)} = ${fr(n - p, n)}$.`),
      q("On ajoute une boule rouge. Quelle est la nouvelle probabilité de tirer une rouge ?", fraction(p * k + 1, T + 1), "calculer", `$${p * k + 1}$ rouges sur $${T + 1}$ boules.`),
    ]];
  }),
  exo(3, "Lancers d'un dé", () => {
    const N = 200, e = Array.from({ length: 5 }, () => entier(26, 38)), d = N - e.reduce((a, b) => a + b); e.push(d);
    const P = e[1] + e[3] + e[5];
    return [`On a lancé $${N}$ fois un dé.${tableau(["Face", ...[1, 2, 3, 4, 5, 6].map((x) => `$${x}$`)], ["Effectif", ...e.map((x) => `$${x}$`)])}`, [
      q("Fréquence de la face $1$, sous forme décimale :", valeur(R(e[0] / N)), "frequences", `$${e[0]} \\div ${N} = ${nb(R(e[0] / N))}$.`),
      q("Combien de fois a-t-on obtenu un nombre pair ?", valeur(P), "vocabulaire", `$${e[1]} + ${e[3]} + ${e[5]} = ${P}$.`),
      q("Fréquence de l'évènement « nombre pair », sous forme décimale :", valeur(R(P / N)), "frequences", `$${P} \\div ${N} = ${nb(R(P / N))}$.`),
      q("Probabilité d'obtenir un nombre pair avec un dé équilibré :", fraction(1, 2), "calculer", "$\\dfrac{3}{6} = \\dfrac{1}{2}$ : la fréquence observée est voisine, mais pas forcément égale."),
    ]];
  }),
  exo(3, "Choisir la meilleure urne", () => {
    const [a, b, c, d] = choix([[3, 5, 4, 8], [2, 3, 5, 10], [4, 4, 5, 7], [1, 3, 2, 8], [3, 2, 6, 6]]);
    return [`On gagne en tirant une boule rouge. L'urne A contient $${a}$ rouge${a > 1 ? "s" : ""} et $${b}$ noires. L'urne B contient $${c}$ rouges et $${d}$ noires.`, [
      q("Probabilité de gagner avec l'urne A :", fraction(a, a + b), "calculer", `$${a} + ${b} = ${a + b}$ boules : $${fr(a, a + b)}${red(a, a + b)}$.`),
      q("Probabilité de gagner avec l'urne B :", fraction(c, c + d), "calculer", `$${c} + ${d} = ${c + d}$ boules : $${fr(c, c + d)}${red(c, c + d)}$.`),
      q("Quelle urne faut-il choisir ?", qcm(["l'urne A", "l'urne B"], a / (a + b) > c / (c + d) ? 0 : 1), "calculer", `$${nb(Math.round((1000 * a) / (a + b)) / 1000)}$ environ pour A et $${nb(Math.round((1000 * c) / (c + d)) / 1000)}$ environ pour B.`),
    ]];
  }),
  exo(4, "Deux pièces", () => {
    const N = 100 * entier(2, 9) * 4;
    return ["On lance deux pièces équilibrées, une rouge et une bleue. Une issue s'écrit par exemple (pile, face).", [
      q("Combien d'issues y a-t-il ?", valeur(4), "vocabulaire", "(pile, pile), (pile, face), (face, pile) et (face, face)."),
      q("Quelle est la probabilité d'obtenir deux fois « pile » ?", fraction(1, 4), "calculer", "Une issue sur quatre."),
      q("Quelle est la probabilité d'obtenir un « pile » et un « face », dans n'importe quel ordre ?", fraction(1, 2), "calculer", "Deux issues sur quatre : (pile, face) et (face, pile)."),
      q(`On recommence $${N}$ fois. Environ combien de fois peut-on s'attendre à obtenir deux « pile » ?`, valeur(N / 4), "frequences", `La fréquence est en général proche de $\\dfrac{1}{4}$ : $${N} \\div 4 = ${N / 4}$.`),
    ]];
  }),
  exo(4, "Des jetons numérotés", () => {
    const n = choix([20, 30, 40]), b = n / 10, D = Math.floor(n / 3);
    return [`Un sac contient $${n}$ jetons numérotés de $1$ à $${n}$. On tire un jeton au hasard.`, [
      q("Probabilité que le numéro soit un multiple de $10$ :", fraction(b, n), "calculer", `$${b}$ multiples de $10$ : $${fr(b, n)} = \\dfrac{1}{10}$.`),
      q("Probabilité que le numéro soit un multiple de $3$ :", fraction(D, n), "calculer", `$${D}$ multiples de $3$, car $3 \\times ${D} = ${3 * D}$.`),
      q("Probabilité que le numéro ne soit pas un multiple de $3$ :", fraction(n - D, n), "contraire", `$1 - ${fr(D, n)}$.`),
      q("Probabilité que le numéro s'écrive avec un seul chiffre :", fraction(9, n), "calculer", "Les numéros de $1$ à $9$."),
    ]];
  }),
  exo(5, "La somme de deux dés", () => {
    const s = choix([4, 5, 6, 8, 9, 10]), c = (x) => 6 - Math.abs(7 - x), g = choix([9, 10, 11]), G = [9, 10, 11, 12].filter((x) => x >= g).reduce((a, x) => a + c(x), 0);
    return ["On lance deux dés équilibrés à six faces, un rouge et un vert, et on additionne les nombres obtenus. On présente les sommes dans un tableau à double entrée.", [
      q("Combien de cases le tableau contient-il ?", valeur(36), "vocabulaire", "$6 \\times 6 = 36$."),
      q(`Quelle est la probabilité d'obtenir la somme $${s}$ ?`, fraction(c(s), 36), "calculer", `$${c(s)}$ cases donnent $${s}$ : $${fr(c(s), 36)}${red(c(s), 36)}$.`),
      q("Quelle somme est la plus probable ?", valeur(7), "calculer", "Elle apparaît dans $6$ cases, une par ligne."),
      q(`Quelle est la probabilité d'obtenir une somme supérieure ou égale à $${g}$ ?`, fraction(G, 36), "calculer", `$${G}$ cases conviennent : $${fr(G, 36)}${red(G, 36)}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
