// Banque d'exercices interactifs : Sixième, Les probabilités.
import { entier, choix, nb, valeur, fraction, texFrac, pgcd, qcm, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, tableau, camembert, COULEURS } from "../college-maths.js";

const competences = {
  hasard: comp("Expériences liées au hasard", "1. Expériences liées au hasard"),
  nombre: comp("La probabilité est un nombre", "2. La probabilité est un nombre"),
  calculer: fiche("Calculer une probabilité simple", "Calculer une probabilité simple"),
  comparer: fiche("Comparer deux probabilités", "Comparer deux probabilités"),
  deux: fiche("Trouver toutes les issues de deux épreuves", "Trouver toutes les issues de deux épreuves"),
  repeter: fiche("Comparer une expérience répétée à une probabilité", "Comparer une expérience répétée à une probabilité"),
};
const F = (a, b) => `\\dfrac{${a}}{${b}}`, S = (a, b) => (pgcd(a, b) > 1 && a ? ` = ${texFrac(a, b)}` : "");
const DE = [["un nombre pair", [2, 4, 6]], ["un nombre impair", [1, 3, 5]], ["un multiple de $3$", [3, 6]], ["un nombre plus grand que $4$", [5, 6]], ["un nombre plus petit que $4$", [1, 2, 3]], ["un $6$", [6]], ["un nombre différent de $1$", [2, 3, 4, 5, 6]], ["un $1$ ou un $2$", [1, 2]]];
const MOTS = [["BANANE", "N", 2], ["BANANE", "A", 2], ["CERISE", "E", 2], ["MATHS", "T", 1], ["ANANAS", "A", 3], ["TOMATE", "T", 2], ["COLLEGE", "E", 2], ["COLLEGE", "L", 2], ["ORANGE", "O", 1], ["PAPAYE", "P", 2]];

const automatismes = [
  () => { const [e, i, c] = choix([["obtenir $7$ avec un dé ordinaire", 0, "Le dé va de $1$ à $6$."], ["obtenir un nombre inférieur à $10$ avec un dé ordinaire", 2, "Tous les résultats conviennent."], ["obtenir pile avec une pièce", 1, "On peut obtenir pile ou face."], ["tirer une bille verte dans un sac de billes rouges", 0, "Il n'y a pas de bille verte."], ["tirer une bille rouge dans un sac de billes rouges", 2, "Toutes les billes sont rouges."], ["obtenir $6$ avec un dé ordinaire", 1, "C'est possible, mais pas certain."]]); return q(`L'évènement « ${e} » est :`, qcm(["impossible", "possible, mais pas certain", "certain"], i), "hasard", c); },
  () => { const [a, b] = choix([[1, 2], [1, 4], [3, 4], [1, 10], [3, 10], [7, 10], [1, 5], [2, 5], [4, 5]]), t = choix([0, 1, 2]), T = ["une", "deux", "trois", "quatre", "cinq", "six", "sept"][a - 1]; return q(`« ${T[0].toUpperCase() + T.slice(1)} chance${a > 1 ? "s" : ""} sur $${b}$ » : écrire cette probabilité sous forme ${["de fraction", "de nombre décimal", "de pourcentage (combien de % ?)"][t]}.`, t === 0 ? fraction(a, b) : valeur(t === 1 ? a / b : (100 * a) / b), "nombre", `$${F(a, b)} = ${nb(a / b)} = ${(100 * a) / b}\\,\\%$.`); },
  () => { const [v, ok] = choix([["$0{,}3$", true], ["$1{,}2$", false], ["$\\dfrac{5}{4}$", false], ["$\\dfrac{2}{7}$", true], ["$0$", true], ["$1$", true], ["$150\\,\\%$", false], ["$45\\,\\%$", true], ["$3$", false]]); return q(`Le nombre ${v} peut-il être une probabilité ?`, ouiNon(ok), "nombre", `Une probabilité est comprise entre $0$ et $1$.`); },
  () => { const [t, l] = choix(DE); return q(`On lance un dé équilibré à $6$ faces. Quelle est la probabilité d'obtenir ${t} ?`, fraction(l.length, 6), "calculer", `$${l.length}$ issue${l.length > 1 ? "s favorables" : " favorable"} sur $6$ : $${F(l.length, 6)}${S(l.length, 6)}$.`); },
  () => { const r = entier(1, 8), b = entier(1, 8), v = entier(1, 5), T = r + b + v, [n, c] = choix([["rouge", r], ["bleue", b], ["verte", v]]); return q(`Un sac contient $${r}$ bille${r > 1 ? "s" : ""} rouge${r > 1 ? "s" : ""}, $${b}$ bleue${b > 1 ? "s" : ""} et $${v}$ verte${v > 1 ? "s" : ""}. On tire une bille au hasard. Quelle est la probabilité de tirer une ${n} ?`, fraction(c, T), "calculer", `$${c}$ bille${c > 1 ? "s" : ""} sur $${T}$ : $${F(c, T)}${S(c, T)}$.`); },
  () => { const [m, l, n] = choix(MOTS); return q(`On écrit chaque lettre du mot ${m} sur un papier et on tire un papier au hasard. Quelle est la probabilité de tirer la lettre ${l} ?`, fraction(n, m.length), "calculer", `La lettre ${l} apparaît $${n}$ fois sur $${m.length}$ lettres : $${F(n, m.length)}${S(n, m.length)}$.`); },
  () => { const n = choix([8, 10, 12, 20]), k = entier(1, n - 1); return q(`Une loterie compte $${n}$ billets, dont $${k}$ gagnant${k > 1 ? "s" : ""}. Quelle est la probabilité de tirer un billet perdant ?`, fraction(n - k, n), "calculer", `Il y a $${n} - ${k} = ${n - k}$ billets perdants : $${F(n - k, n)}${S(n - k, n)}$.`); },
  () => { let a, b, c, d; do { b = choix([10, 20]); d = choix([5, 10, 4, 20]); a = entier(1, b - 1); c = entier(1, d - 1); } while (b === d || a * d === c * b); return q(`Le sac A contient $${a}$ boule${a > 1 ? "s" : ""} gagnante${a > 1 ? "s" : ""} sur $${b}$. Le sac B en contient $${c}$ sur $${d}$. Dans quel sac a-t-on le plus de chances de gagner ?`, qcm(["sac A", "sac B"], a / b > c / d ? 0 : 1), "comparer", `$${F(a, b)} = ${nb(a / b)}$ et $${F(c, d)} = ${nb(c / d)}$.`); },
  () => { const [t, n, c] = choix([["on lance deux fois une pièce", 4, "PP, PF, FP et FF."], ["on lance une pièce, puis un dé à $6$ faces", 12, "$2 \\times 6 = 12$."], ["on lance deux fois un dé à $4$ faces", 16, "$4 \\times 4 = 16$ cases dans le tableau."], ["on choisit une entrée parmi $3$, puis un plat parmi $4$", 12, "$3 \\times 4 = 12$."], ["on choisit un tee-shirt parmi $5$, puis un pantalon parmi $2$", 10, "$5 \\times 2 = 10$."]]); return q(`Combien y a-t-il d'issues possibles si ${t} ?`, valeur(n), "deux", c); },
  () => { const [t, a, b, n] = choix([["une pièce équilibrée. Combien de fois peut-on s'attendre à obtenir pile", 1, 2, 10 * entier(4, 60)], ["un dé équilibré à $6$ faces. Combien de fois peut-on s'attendre à obtenir $5$", 1, 6, 60 * entier(1, 10)], ["un dé équilibré à $6$ faces. Combien de fois peut-on s'attendre à obtenir un nombre plus grand que $4$", 1, 3, 60 * entier(1, 10)]]); return q(`On lance $${n}$ fois ${t}, environ ?`, valeur((n * a) / b), "repeter", `$${F(a, b)} \\times ${n} = ${(n * a) / b}$. Le résultat observé peut être un peu différent.`); },
  () => { const k = entier(3, 8), f = choix(["pile", "face"]); return q(`On a obtenu ${f} $${k}$ fois de suite avec une pièce équilibrée. Quelle est la probabilité d'obtenir ${f} au lancer suivant ?`, fraction(1, 2), "repeter", "Le hasard n'a pas de mémoire : la probabilité ne change pas."); },
  () => { const n = choix([50, 100, 200, 1000]), k = Math.round(n * (0.4 + entier(0, 20) / 100)); return q(`On lance $${n}$ fois une pièce et on obtient $${k}$ fois pile. Quelle est la proportion de piles, sous forme décimale ?`, valeur(k / n), "repeter", `$${k} \\div ${n} = ${nb(k / n)}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Une probabilité peut être égale à $0$.", true, "C'est le cas d'un évènement impossible.", "nombre"],
      ["Un sac contient des billes de deux couleurs. On a forcément une chance sur deux de tirer chaque couleur.", false, "Cela dépend du nombre de billes de chaque couleur.", "calculer"],
      ["Plus on répète une expérience, plus la proportion observée s'approche en général de la probabilité.", true, "On le constate avec un grand nombre d'essais.", "repeter"],
      ["En lançant $6$ fois un dé, on obtient toujours une fois chaque face.", false, "Le hasard ne se répartit pas aussi régulièrement.", "repeter"],
      ["Un évènement de probabilité $0{,}9$ est certain.", false, "Un évènement certain a pour probabilité $1$.", "nombre"],
      ["Une probabilité de $25\\,\\%$ correspond à une chance sur quatre.", true, "$\\dfrac{1}{4} = 0{,}25$.", "nombre"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Lancer un dé", () => {
    const [a, b] = [choix(DE.slice(0, 3)), choix(DE.slice(3))];
    return ["On lance un dé équilibré à $6$ faces.", [
      q("Combien y a-t-il d'issues possibles ?", valeur(6), "hasard", "$1$, $2$, $3$, $4$, $5$ et $6$."),
      q(`Quelle est la probabilité d'obtenir ${a[0]} ?`, fraction(a[1].length, 6), "calculer", `$${F(a[1].length, 6)}${S(a[1].length, 6)}$.`),
      q(`Quelle est la probabilité d'obtenir ${b[0]} ?`, fraction(b[1].length, 6), "calculer", `$${F(b[1].length, 6)}${S(b[1].length, 6)}$.`),
      q("Quelle est la probabilité d'obtenir $8$ ?", valeur(0), "nombre", "C'est impossible."),
    ]];
  }),
  exo(2, "La roue de la fortune", () => {
    const n = choix([8, 10, 12]), r = entier(2, n / 2 - 1), v = entier(1, 2), b = n - r - v;
    return [`Une roue est partagée en $${n}$ secteurs égaux : des rouges, des bleus et des verts.${camembert([["Bleu", b, COULEURS.bleu], ["Vert", v, COULEURS.vert], ["Rouge", r, COULEURS.rouge]], (c, e) => `${c} : ${e} secteur${e > 1 ? "s" : ""}`)}`, [
      q("Quelle est la probabilité d'obtenir le rouge ?", fraction(r, n), "calculer", `$${F(r, n)}${S(r, n)}$.`),
      q("Quelle est la probabilité de ne pas obtenir le vert ?", fraction(n - v, n), "calculer", `$${b} + ${r} = ${n - v}$ secteurs conviennent : $${F(n - v, n)}${S(n - v, n)}$.`),
      q("Quelle couleur a la plus grande probabilité de sortir ?", qcm(["rouge", "bleu", "vert"], [r, b, v].indexOf(Math.max(r, b, v))), "comparer", `Elle occupe le plus de secteurs : $${Math.max(r, b, v)}$ sur $${n}$.`),
    ]];
  }),
  exo(2, "Trois écritures", () => {
    const T = choix([10, 20, 50]), k = entier(1, T - 1);
    return [`Un sac contient $${T}$ jetons, dont $${k}$ doré${k > 1 ? "s" : ""}. On tire un jeton au hasard. Donner la probabilité de tirer un jeton doré.`, [
      q("Sous forme de fraction :", fraction(k, T), "calculer", `$${F(k, T)}${S(k, T)}$.`),
      q("Sous forme de nombre décimal :", valeur(k / T), "nombre", `$${k} \\div ${T} = ${nb(k / T)}$.`),
      q("Sous forme de pourcentage (combien de % ?) :", valeur((100 * k) / T), "nombre", `$${nb(k / T)} = ${(100 * k) / T}\\,\\%$.`),
      q("Quelle est la probabilité de ne pas tirer un jeton doré, sous forme de nombre décimal ?", valeur(Math.round(((T - k) / T) * 1e6) / 1e6), "calculer", `$${T - k}$ jetons sur $${T}$ : $${nb((T - k) / T)}$.`),
    ]];
  }),
  exo(3, "Quel sac choisir ?", () => {
    let a, b; do { a = entier(2, 7); b = entier(4, 14); } while (a / 10 === b / 20 || b <= a);
    return [`On gagne en tirant une boule dorée. Le sac A contient $${a}$ dorées sur $10$ boules. Le sac B contient $${b}$ dorées sur $20$ boules.`, [
      q("Quelle est la probabilité de gagner avec le sac A ?", fraction(a, 10), "calculer", `$${F(a, 10)} = ${nb(a / 10)}$.`),
      q("Quelle est la probabilité de gagner avec le sac B ?", fraction(b, 20), "calculer", `$${F(b, 20)} = ${nb(b / 20)}$.`),
      q("Quel sac faut-il choisir ?", qcm(["sac A", "sac B"], a / 10 > b / 20 ? 0 : 1), "comparer", `$${nb(Math.max(a / 10, b / 20))} > ${nb(Math.min(a / 10, b / 20))}$.`),
    ]];
  }),
  exo(3, "Pile, puis pile ?", () => ["On lance deux fois de suite une pièce équilibrée.", [
    q("Combien y a-t-il d'issues possibles ?", valeur(4), "deux", "PP, PF, FP et FF."),
    q("Quelle est la probabilité d'obtenir deux fois pile ?", fraction(1, 4), "deux", "Une issue sur quatre : PP."),
    ...choix([[q("Quelle est la probabilité d'obtenir une fois pile et une fois face, dans n'importe quel ordre ?", fraction(1, 2), "deux", "PF et FP : $\\dfrac{2}{4} = \\dfrac{1}{2}$.")], [q("Quelle est la probabilité d'obtenir au moins une fois face ?", fraction(3, 4), "deux", "PF, FP et FF : $\\dfrac{3}{4}$.")], [q("Quelle est la probabilité d'obtenir deux fois le même côté ?", fraction(1, 2), "deux", "PP et FF : $\\dfrac{2}{4} = \\dfrac{1}{2}$.")]]),
  ]]),
  exo(3, "Des lancers de dé", () => {
    const n = 60 * entier(1, 5), m = n / 6; let e; do { e = Array.from({ length: 5 }, () => m + entier(-4, 4)); e.push(n - e.reduce((a, b) => a + b)); } while (e[5] < 3 || Math.abs(e[5] - m) > 8);
    return [`Mia a lancé un dé $${n}$ fois.${tableau(["Face", ...[1, 2, 3, 4, 5, 6].map((x) => `$${x}$`)], ["Effectif", ...e.map((x) => `$${x}$`)])}`, [
      q("Si le dé est équilibré, combien de fois peut-on s'attendre à obtenir chaque face, environ ?", valeur(m), "repeter", `$${F(1, 6)} \\times ${n} = ${m}$.`),
      q("Combien de fois Mia a-t-elle obtenu un nombre pair ?", valeur(e[1] + e[3] + e[5]), "repeter", `$${e[1]} + ${e[3]} + ${e[5]} = ${e[1] + e[3] + e[5]}$.`),
      q("Combien de nombres pairs pouvait-on attendre, environ ?", valeur(n / 2), "repeter", `La probabilité est $\\dfrac{1}{2}$ : $${n / 2}$.`),
      q("Ces résultats prouvent-ils que le dé est truqué ?", ouiNon(false), "repeter", "Non : de petits écarts sont normaux."),
    ]];
  }),
  exo(4, "Remplir un sac", () => {
    const T = choix([20, 40]), [a, b] = choix([[1, 4], [1, 5], [1, 10]]), d = choix([0.3, 0.4, 0.5]), r = (T * a) / b, v = Math.round(T * d), j = T - r - v;
    return [`Un sac contient $${T}$ jetons rouges, verts ou jaunes. La probabilité de tirer un rouge est $${F(a, b)}$ et celle de tirer un vert est $${nb(d)}$.`, [
      q("Combien y a-t-il de jetons rouges ?", valeur(r), "calculer", `$${F(a, b)} \\times ${T} = ${r}$.`),
      q("Combien y a-t-il de jetons verts ?", valeur(v), "calculer", `$${nb(d)} \\times ${T} = ${v}$.`),
      q("Combien y a-t-il de jetons jaunes ?", valeur(j), "calculer", `$${T} - ${r} - ${v} = ${j}$.`),
      q("Quelle est la probabilité de tirer un jaune, sous forme de fraction ?", fraction(j, T), "calculer", `$${F(j, T)}${S(j, T)}$.`),
    ]];
  }),
  exo(5, "La somme de deux dés", () => {
    const n = choix([4, 6]), N = n * n, s = entier(3, 2 * n - 1), k = s <= n + 1 ? s - 1 : 2 * n + 1 - s;
    return [`On lance deux dés équilibrés à $${n}$ faces, numérotées de $1$ à $${n}$, et on ajoute les deux nombres. On peut faire un tableau à double entrée au brouillon.`, [
      q("Combien de cases contient le tableau de toutes les issues ?", valeur(N), "deux", `$${n} \\times ${n} = ${N}$.`),
      q(`Dans combien de cases lit-on la somme $${s}$ ?`, valeur(k), "deux", `$${k}$ case${k > 1 ? "s" : ""}.`),
      q(`Quelle est la probabilité d'obtenir la somme $${s}$ ?`, fraction(k, N), "calculer", `$${F(k, N)}${S(k, N)}$.`),
      q("Quelle somme a la plus grande probabilité ?", valeur(n + 1), "comparer", `La somme $${n + 1}$ apparaît sur toute une diagonale : $${n}$ fois.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
