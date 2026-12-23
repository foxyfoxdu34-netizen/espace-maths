// Banque d'exercices interactifs : Troisième, Probabilités.
import { entier, choix, melanger, nb, valeur, fraction, texFrac, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, tableau } from "../college-maths.js";

const competences = {
  equiprobabilite: fiche("Calculer une probabilité en situation d'équiprobabilité", "Calculer une probabilité en situation d'équiprobabilité"),
  vocabulaire: comp("Vocabulaire des probabilités", "1. Vocabulaire et équiprobabilité"),
  contraire: comp("Événement contraire", "2. Événement contraire"),
  union: fiche("Utiliser la relation entre réunion et intersection", "Utiliser P(A ∪ B) + P(A ∩ B) = P(A) + P(B)"),
  deux: fiche("Expériences à deux épreuves, tableau à double entrée", "Dresser un tableau à double entrée"),
  frequences: fiche("Simulation et fréquences", "Simuler une expérience et interpréter les fréquences"),
};

const d2 = (x) => Math.round(x * 100) / 100;
const diviseurs = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
const PREM = [2, 3, 5, 7, 11, 13, 17, 19];
const acc = (l) => `$\\{${l.join("\\,;")}\\}$`;
// Événements sur les entiers de 1 à n
const evenements = (n) => {
  const t = Array.from({ length: n }, (_, i) => i + 1), k = entier(2, n - 2);
  return [["un nombre pair", t.filter((x) => x % 2 === 0)], ["un nombre impair", t.filter((x) => x % 2)], ["un multiple de $3$", t.filter((x) => x % 3 === 0)], [`un nombre strictement supérieur à $${k}$`, t.filter((x) => x > k)], ["un nombre premier", t.filter((x) => PREM.includes(x))], [`un diviseur de $${n}$`, diviseurs(n)]];
};
const sommes = (s) => { let c = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) c++; return c; };
const tableDes = tableau(["$+$", ...[1, 2, 3, 4, 5, 6].map((j) => `$${j}$`)], ...[1, 2, 3, 4, 5, 6].map((i) => [`$${i}$`, ...[1, 2, 3, 4, 5, 6].map((j) => `$${i + j}$`)]));

const automatismes = [
  () => {
    const n = choix([6, 8, 10, 12, 20]), [e, l] = choix(evenements(n));
    return q(`On lance un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$. Probabilité d'obtenir ${e} :`, fraction(l.length, n), "equiprobabilite", `Issues favorables : ${acc(l)}, soit $${l.length}$ sur $${n}$. La probabilité est $${texFrac(l.length, n)}$.`);
  },
  () => {
    const [r, v, b] = [entier(2, 9), entier(1, 9), entier(1, 9)], n = r + v + b, [c, k] = choix([["rouge", r], ["verte", v], ["bleue", b]]);
    return q(`Une urne contient $${r}$ boules rouges, $${v}$ boule${v > 1 ? "s" : ""} verte${v > 1 ? "s" : ""} et $${b}$ boule${b > 1 ? "s" : ""} bleue${b > 1 ? "s" : ""}, indiscernables au toucher. On tire une boule au hasard. Probabilité qu'elle soit ${c} :`, fraction(k, n), "equiprobabilite", `$${k}$ boule${k > 1 ? "s" : ""} favorable${k > 1 ? "s" : ""} sur $${n}$ : $${texFrac(k, n)}$.`);
  },
  () => {
    const p = choix([entier(1, 19) / 20, entier(1, 99) / 100]);
    return q(`$P(A) = ${nb(p)}$. Probabilité de l'événement contraire $\\overline{A}$ :`, valeur(d2(1 - p)), "contraire", `$P(\\overline{A}) = 1 - ${nb(p)} = ${nb(d2(1 - p))}$.`);
  },
  () => {
    const [e, b, f1, f2] = choix([
      ["obtenir un nombre pair avec un dé à six faces", "obtenir un nombre impair", "obtenir $1$", "obtenir un multiple de $3$"],
      ["obtenir au moins un « pile » en lançant deux pièces", "n'obtenir aucun « pile »", "obtenir deux « pile »", "obtenir exactement un « face »"],
      ["obtenir un nombre supérieur ou égal à $5$ avec un dé à six faces", "obtenir un nombre inférieur ou égal à $4$", "obtenir un nombre inférieur ou égal à $5$", "obtenir $6$"],
      ["tirer une boule rouge dans une urne de boules rouges, vertes et bleues", "tirer une boule verte ou bleue", "tirer une boule verte", "tirer une boule bleue"],
    ]);
    return q(`Quel est l'événement contraire de « ${e} » ?`, qcmMelange(b, f1, f2), "contraire", `L'événement contraire contient toutes les issues qui ne réalisent pas l'événement : ${b}.`);
  },
  () => {
    const a = entier(30, 60), b = entier(20, 50), i = entier(5, 18), u = a + b - i;
    if (u > 100) return automatismes[4]();
    const t = choix([true, false]), f = (x) => nb(x / 100);
    return t
      ? q(`$P(A) = ${f(a)}$, $P(B) = ${f(b)}$ et $P(A \\cap B) = ${f(i)}$. Calculer $P(A \\cup B)$.`, valeur(u / 100), "union", `$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = ${f(a)} + ${f(b)} - ${f(i)} = ${f(u)}$.`)
      : q(`$P(A) = ${f(a)}$, $P(B) = ${f(b)}$ et $P(A \\cup B) = ${f(u)}$. Calculer $P(A \\cap B)$.`, valeur(i / 100), "union", `$P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = ${f(a)} + ${f(b)} - ${f(u)} = ${f(i)}$.`);
  },
  () => {
    const n = 12, ev = evenements(n), [[e1, A], [e2, B]] = melanger(ev).slice(0, 2), inter = choix([true, false]), r = inter ? A.filter((x) => B.includes(x)) : [...new Set([...A, ...B])].sort((x, y) => x - y);
    return q(`On tire au hasard un nombre entier de $1$ à $12$. $A$ : « obtenir ${e1} », $B$ : « obtenir ${e2} ». Combien d'issues réalisent $A ${inter ? "\\cap" : "\\cup"} B$ ?`, valeur(r.length), "vocabulaire", `$A = $ ${acc(A)} et $B = $ ${acc(B)}. ${inter ? "L'intersection contient les issues communes" : "La réunion contient les issues de $A$, de $B$ ou des deux"} : ${r.length ? acc(r) : "aucune issue"}, soit $${r.length}$.`);
  },
  () => {
    const s = entier(2, 12), c = sommes(s);
    return q(`On lance deux dés équilibrés à six faces. Probabilité que la somme soit égale à $${s}$ :`, fraction(c, 36), "deux", `Parmi les $36$ issues du tableau à double entrée, $${c}$ ${c > 1 ? "donnent" : "donne"} la somme $${s}$ : $\\dfrac{${c}}{36}$${texFrac(c, 36) === `\\dfrac{${c}}{36}` ? "" : ` $= ${texFrac(c, 36)}$`}.`);
  },
  () => {
    const [e, p, c] = choix([["deux fois « pile »", 1, "PP"], ["exactement un « pile »", 2, "PF et FP"], ["au moins un « pile »", 3, "PP, PF et FP"], ["deux résultats identiques", 2, "PP et FF"]]);
    return q(`On lance deux pièces équilibrées. Probabilité d'obtenir ${e} :`, fraction(p, 4), "deux", `Les $4$ issues équiprobables sont PP, PF, FP et FF. Issues favorables : ${c}. La probabilité est $${texFrac(p, 4)}$.`);
  },
  () => {
    const m = entier(2, 6), n = choix([2, 3, 4, 6]);
    return q(`On tire une carte parmi $${m}$ cartes différentes, puis on lance ${n === 2 ? "une pièce" : `un dé à $${n}$ faces`}. Combien y a-t-il d'issues possibles pour cette expérience à deux épreuves ?`, valeur(m * n), "deux", `Un tableau à double entrée a $${m}$ lignes et $${n}$ colonnes : $${m} \\times ${n} = ${m * n}$ issues.`);
  },
  () => {
    const N = choix([50, 200, 500, 1000]), k = entier(Math.round(N * 0.1), Math.round(N * 0.9));
    return q(`On a répété $${N}$ fois une expérience ; un événement s'est produit $${k}$ fois. Quelle est sa fréquence, en écriture décimale ?`, valeur(k / N), "frequences", `$\\dfrac{${k}}{${N}} = ${nb(k / N)}$.`);
  },
  () => {
    const [e, r] = choix([["un lancer de dé équilibré à six faces", "ALEA.ENTRE.BORNES(1;6)"], ["un lancer de pièce (0 pour face, 1 pour pile)", "ALEA.ENTRE.BORNES(0;1)"], ["le tirage au hasard d'un entier de 1 à 20", "ALEA.ENTRE.BORNES(1;20)"]]);
    const c = (x) => `\`=${x}\``, autres = ["ALEA.ENTRE.BORNES(1;6)", "ALEA.ENTRE.BORNES(0;1)", "ALEA.ENTRE.BORNES(1;20)", "MOYENNE(1;6)"].filter((x) => x !== r).slice(0, 2);
    return q(`Quelle formule de tableur simule ${e} ?`, qcmMelange(c(r), ...autres.map(c)), "frequences", "`ALEA.ENTRE.BORNES(a;b)` donne au hasard un entier compris entre a et b (compris).");
  },
  () => {
    const [e, v, c, k] = choix([
      ["Une probabilité peut être égale à $1{,}2$.", false, "Une probabilité est toujours comprise entre $0$ et $1$.", "vocabulaire"],
      ["Après cinq « pile » de suite avec une pièce équilibrée, « face » est plus probable au lancer suivant.", false, "Les lancers sont indépendants : la probabilité reste $\\dfrac{1}{2}$.", "frequences"],
      ["Quand on répète un très grand nombre de fois une expérience, la fréquence d'un événement se rapproche de sa probabilité.", true, "C'est la stabilisation des fréquences.", "frequences"],
      ["Si $A$ et $B$ n'ont aucune issue commune, alors $P(A \\cup B) = P(A) + P(B)$.", true, "Dans ce cas, $P(A \\cap B) = 0$.", "union"],
      ["Avec deux dés, les sommes $2$ et $7$ ont la même probabilité.", false, "$\\dfrac{1}{36}$ pour $2$ et $\\dfrac{6}{36}$ pour $7$.", "deux"],
      ["Un événement impossible a pour probabilité $0$.", true, "Aucune issue ne le réalise.", "vocabulaire"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Une roue de loterie", () => {
    const n = choix([8, 10, 12]), g = entier(1, 2), l = entier(2, 3), p = n - g - l;
    return [`Une roue équilibrée est partagée en $${n}$ secteurs identiques : $${g}$ secteur${g > 1 ? "s" : ""} « gros lot », $${l}$ secteurs « petit lot » et $${p}$ secteurs « perdu ».`, [
      q("Probabilité de gagner le gros lot :", fraction(g, n), "equiprobabilite", `$${texFrac(g, n)}$.`),
      q("Probabilité de perdre :", fraction(p, n), "equiprobabilite", `$${texFrac(p, n)}$.`),
      q("Probabilité de gagner un lot (gros ou petit) :", fraction(g + l, n), "contraire", `C'est le contraire de « perdre » : $1 - ${texFrac(p, n)} = ${texFrac(g + l, n)}$.`),
    ]];
  }),
  exo(1, "Tirer un jeton", () => {
    const n = choix([15, 20, 30]), t = Array.from({ length: n }, (_, i) => i + 1), m5 = t.filter((x) => x % 5 === 0).length, p = t.filter((x) => x % 2 === 0).length;
    return [`Un sac contient $${n}$ jetons numérotés de $1$ à $${n}$. On en tire un au hasard.`, [
      q("Combien y a-t-il d'issues possibles ?", valeur(n), "vocabulaire", `Il y a $${n}$ jetons, donc $${n}$ issues équiprobables.`),
      q("Probabilité d'obtenir un multiple de $5$ :", fraction(m5, n), "equiprobabilite", `$${m5}$ multiples de $5$ : $${texFrac(m5, n)}$.`),
      q("Probabilité de ne pas obtenir un nombre pair :", fraction(n - p, n), "contraire", `$1 - ${texFrac(p, n)} = ${texFrac(n - p, n)}$.`),
    ]];
  }),
  exo(2, "Réunion et intersection", () => {
    const N = choix([25, 30, 40]), i = entier(3, 6), a = i + entier(5, 9), b = i + entier(3, 6), u = a + b - i;
    return [`Dans un groupe de $${N}$ élèves, $${a}$ font de la musique, $${b}$ font du sport et $${i}$ font les deux. On choisit un élève au hasard. $M$ : « il fait de la musique », $S$ : « il fait du sport ».`, [
      q("$P(M \\cap S) = \\dots$", fraction(i, N), "vocabulaire", `$M \\cap S$ : l'élève fait les deux, $${texFrac(i, N)}$.`),
      q("$P(M \\cup S) = \\dots$", fraction(u, N), "union", `$P(M) + P(S) - P(M \\cap S) = \\dfrac{${a} + ${b} - ${i}}{${N}} = ${texFrac(u, N)}$.`),
      q("Probabilité que l'élève ne fasse ni musique ni sport :", fraction(N - u, N), "contraire", `C'est le contraire de $M \\cup S$ : $1 - ${texFrac(u, N)} = ${texFrac(N - u, N)}$.`),
    ]];
  }),
  exo(2, "Somme de deux dés", () => {
    const s = entier(5, 9), k = entier(9, 11); let sup = 0; for (let x = k + 1; x <= 12; x++) sup += sommes(x);
    return [`On lance deux dés équilibrés à six faces et on calcule la somme.${tableDes}`, [
      q("Combien y a-t-il d'issues dans ce tableau ?", valeur(36), "deux", "$6 \\times 6 = 36$."),
      q(`Probabilité d'obtenir la somme $${s}$ :`, fraction(sommes(s), 36), "deux", `$${sommes(s)}$ cases sur $36$ : $${texFrac(sommes(s), 36)}$.`),
      q("Quelle est la somme la plus probable ?", valeur(7), "deux", "La somme $7$ apparaît dans $6$ cases, c'est le maximum."),
      q(`Probabilité d'obtenir une somme strictement supérieure à $${k}$ :`, fraction(sup, 36), "deux", `$${sup}$ case${sup > 1 ? "s" : ""} sur $36$ : $${texFrac(sup, 36)}$.`),
    ]];
  }),
  exo(3, "Deux urnes", () => {
    const r1 = entier(1, 3), n1 = entier(1, 3), r2 = entier(1, 3), n2 = entier(1, 3), a = r1 + n1, b = r2 + n2, T = a * b, B = (k) => `$${k}$ boule${k > 1 ? "s" : ""}`, ac = (k, c) => `${c}${k > 1 ? "s" : ""}`;
    return [`L'urne 1 contient ${B(r1)} ${ac(r1, "rouge")} et ${B(n1)} ${ac(n1, "noire")}. L'urne 2 contient ${B(r2)} ${ac(r2, "rouge")} et ${B(n2)} ${ac(n2, "noire")}. On tire une boule au hasard dans chaque urne.`, [
      q("Combien de cases a le tableau à double entrée des issues équiprobables (une ligne par boule de l'urne 1, une colonne par boule de l'urne 2) ?", valeur(T), "deux", `$${a} \\times ${b} = ${T}$.`),
      q("Probabilité de tirer deux boules rouges :", fraction(r1 * r2, T), "deux", `$${r1} \\times ${r2} = ${r1 * r2}$ case${r1 * r2 > 1 ? "s" : ""} favorable${r1 * r2 > 1 ? "s" : ""} : $${texFrac(r1 * r2, T)}$.`),
      q("Probabilité de tirer deux boules de la même couleur :", fraction(r1 * r2 + n1 * n2, T), "deux", `$${r1 * r2} + ${n1 * n2} = ${r1 * r2 + n1 * n2}$ cases : $${texFrac(r1 * r2 + n1 * n2, T)}$.`),
      q("Probabilité de tirer deux boules de couleurs différentes :", fraction(T - r1 * r2 - n1 * n2, T), "contraire", `$1 - ${texFrac(r1 * r2 + n1 * n2, T)} = ${texFrac(T - r1 * r2 - n1 * n2, T)}$.`),
    ]];
  }),
  exo(3, "Fréquences et probabilité", () => {
    const f = [entier(10, 26) / 100, entier(150, 185) / 1000], n = [100, 1000, 100000], e3 = entier(16600, 16740);
    return [`On simule avec un tableur des lancers d'un dé équilibré à six faces et on compte le nombre de « $6$ ».${tableau(["Nombre de lancers", "$100$", "$1\\,000$", "$100\\,000$"], ["Nombre de « $6$ »", `$${Math.round(f[0] * n[0])}$`, `$${Math.round(f[1] * n[1])}$`, `$${e3}$`])}`, [
      q("Fréquence du « $6$ » pour $100$ lancers (nombre décimal) :", valeur(f[0]), "frequences", `$\\dfrac{${Math.round(f[0] * 100)}}{100} = ${nb(f[0])}$.`),
      q("Fréquence du « $6$ » pour $100\\,000$ lancers, arrondie au millième :", arrondie(e3 / 1e5, 3), "frequences", `$\\dfrac{${e3}}{100\\,000} \\approx ${arrondi(e3 / 1e5, 3)}$.`),
      q("Probabilité d'obtenir « $6$ » (fraction) :", fraction(1, 6), "equiprobabilite", "$\\dfrac{1}{6} \\approx 0{,}167$."),
      q("Quand le nombre de lancers augmente, la fréquence :", qcmMelange("se rapproche de la probabilité", "devient exactement égale à la probabilité", "s'éloigne de la probabilité"), "frequences", "Elle se stabilise autour de la probabilité, sans lui être forcément égale."),
    ]];
  }),
  exo(4, "Contenu inconnu", () => {
    const k = entier(2, 5), [p, d] = choix([[1, 4], [2, 5], [1, 3], [3, 8], [3, 10]]), r = p * k, n = d * k;
    return [`Une urne contient $${r}$ boules rouges et des boules vertes. La probabilité de tirer une boule rouge est $${texFrac(p, d)}$.`, [
      q("Combien y a-t-il de boules dans l'urne ?", valeur(n), "equiprobabilite", `$\\dfrac{${r}}{n} = \\dfrac{${p}}{${d}}$, donc $n = \\dfrac{${r} \\times ${d}}{${p}} = ${n}$.`),
      q("Combien y a-t-il de boules vertes ?", valeur(n - r), "contraire", `$${n} - ${r} = ${n - r}$.`),
      q("Combien faut-il ajouter de boules rouges pour que la probabilité de tirer une boule rouge devienne $\\dfrac{1}{2}$ ?", valeur(n - 2 * r), "equiprobabilite", `Il faut autant de rouges que de vertes : $${n - r} - ${r} = ${n - 2 * r}$.`),
    ]];
  }),
  exo(4, "Transports", () => {
    const u = entier(70, 90), a = entier(40, 60); let b; do b = entier(35, 65); while (a + b <= u || a + b - u > 30 || b > u); const i = a + b - u, f = (x) => nb(x / 100);
    return [`Dans une ville, on choisit un habitant au hasard. $B$ : « il prend le bus », $V$ : « il utilise un vélo ». On sait que $P(B) = ${f(a)}$, $P(V) = ${f(b)}$ et que la probabilité qu'il n'utilise ni l'un ni l'autre est $${f(100 - u)}$.`, [
      q("$P(B \\cup V) = \\dots$", valeur(u / 100), "contraire", `C'est le contraire de « ni l'un ni l'autre » : $1 - ${f(100 - u)} = ${f(u)}$.`),
      q("$P(B \\cap V) = \\dots$", valeur(i / 100), "union", `$${f(a)} + ${f(b)} - ${f(u)} = ${f(i)}$.`),
      q("Probabilité qu'il prenne le bus mais n'utilise pas de vélo :", valeur((a - i) / 100), "union", `$P(B) - P(B \\cap V) = ${f(a)} - ${f(i)} = ${f(a - i)}$.`),
    ]];
  }),
  exo(5, "Le jeu est-il équitable ?", () => {
    const m = choix([2, 3]), f = m === 2 ? 27 : 20;
    return [`On lance deux dés équilibrés à six faces et on multiplie les deux nombres obtenus. Anna gagne si le produit est un multiple de $${m}$, Bilal gagne sinon.`, [
      q("Combien y a-t-il d'issues équiprobables ?", valeur(36), "deux", "$6 \\times 6 = 36$."),
      q("Probabilité que Bilal gagne :", fraction(36 - f, 36), "deux", m === 2 ? "Le produit est impair si les deux nombres sont impairs : $3 \\times 3 = 9$ issues, soit $\\dfrac{1}{4}$." : "Le produit n'est pas un multiple de $3$ si aucun des deux nombres n'est $3$ ou $6$ : $4 \\times 4 = 16$ issues, soit $\\dfrac{4}{9}$."),
      q("Probabilité qu'Anna gagne :", fraction(f, 36), "contraire", `$1 - ${texFrac(36 - f, 36)} = ${texFrac(f, 36)}$.`),
      q("Le jeu est-il équitable ?", qcm(["Oui", "Non"], 1), "vocabulaire", "Les deux joueurs n'ont pas la même probabilité de gagner."),
      q("Sur $900$ parties, combien de victoires d'Anna peut-on espérer environ ?", valeur((900 * f) / 36), "frequences", `$900 \\times ${texFrac(f, 36)} = ${(900 * f) / 36}$.`),
    ]];
  }),
  exo(5, "L'erreur de D'Alembert", () => {
    const N = choix([400, 800, 1200]);
    return ["On lance une pièce équilibrée deux fois. D'Alembert pensait que les trois résultats « $0$ pile », « $1$ pile » et « $2$ piles » avaient la même probabilité.", [
      q("Quelle est en réalité la probabilité de « $1$ pile » ?", fraction(1, 2), "deux", "PF et FP : $2$ issues sur $4$."),
      q("Quelle est la probabilité de « $0$ pile » ?", fraction(1, 4), "deux", "FF : $1$ issue sur $4$."),
      q(`Sur $${N}$ répétitions, combien de fois peut-on espérer environ obtenir « $2$ piles » ?`, valeur(N / 4), "frequences", `$${N} \\times \\dfrac{1}{4} = ${N / 4}$.`),
      q("Quelle est l'erreur de D'Alembert ?", qcmMelange("il a supposé équiprobables des issues qui ne le sont pas", "il a oublié une issue impossible", "il a utilisé une pièce truquée"), "vocabulaire", "« $1$ pile » peut se produire de deux façons différentes, PF et FP."),
    ]];
  }),
];

export default { competences, automatismes, exercices };
