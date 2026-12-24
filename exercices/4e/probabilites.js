// Banque d'exercices interactifs : Quatrième, Probabilités.
import { entier, choix, nb, pgcd, valeur, fraction, texFrac, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, tableau } from "../college-maths.js";

const competences = {
  vocabulaire: comp("Expérience aléatoire et évènement", "1. Expérience aléatoire et évènement"),
  calculer: fiche("Calculer une probabilité", "Calculer une probabilité"),
  ensembles: fiche("Lire une écriture ensembliste", "Lire une écriture ensembliste"),
  contraire: fiche("Utiliser l'évènement contraire", "Utiliser l'évènement contraire"),
  deux: fiche("Traiter une expérience à deux épreuves", "Traiter une expérience à deux épreuves"),
  frequence: comp("Fréquences et probabilités", "6. Fréquences et probabilités"),
};
// a/b puis sa forme simplifiée si elle est différente
const F = (a, b) => (pgcd(a, b) > 1 || b === 1 ? `\\dfrac{${a}}{${b}} = ${texFrac(a, b)}` : `\\dfrac{${a}}{${b}}`);
const EV = [
  ["un nombre pair", (x) => x % 2 === 0], ["un nombre impair", (x) => x % 2 === 1], ["un multiple de $3$", (x) => x % 3 === 0],
  ["un nombre strictement supérieur à $4$", (x) => x > 4], ["un nombre inférieur ou égal à $5$", (x) => x <= 5], ["un nombre premier", (x) => [2, 3, 5, 7, 11, 13, 17, 19].includes(x)],
];
const jusqua = (n) => Array.from({ length: n }, (_, i) => i + 1);
const E = (t) => `\\{${t.join(" \\,;\\, ")}\\}`;
const DE = { 6: "un dé équilibré à $6$ faces", 8: "un dé équilibré à $8$ faces", 10: "un dé équilibré à $10$ faces", 12: "un dé équilibré à $12$ faces" };

const automatismes = [
  () => { const n = choix([6, 8, 10, 12]), [t, f] = choix(EV), L = jusqua(n).filter(f); return q(`On lance ${DE[n]} numérotées de $1$ à $${n}$. Quelle est la probabilité d'obtenir ${t} ?`, fraction(L.length, n), "calculer", `Issues favorables : ${L.map((x) => `$${x}$`).join(" ; ")}. La probabilité est $${F(L.length, n)}$.`); },
  () => { const r = entier(2, 7), b = entier(2, 7), v = entier(2, 6), N = r + b + v; return q(`Un sac contient $${r}$ boules rouges, $${b}$ bleues et $${v}$ vertes, indiscernables au toucher. Quelle est la probabilité de tirer une boule rouge ?`, fraction(r, N), "calculer", `Il y a $${N}$ boules : $${F(r, N)}$.`); },
  () => { const d = choix([5, 6, 8, 9, 12]), a = entier(1, d - 1); return q(`$P(A) = ${texFrac(a, d)}$. Calculer la probabilité de l'évènement contraire $\\overline{A}$.`, fraction(d - a, d), "contraire", `$1 - ${texFrac(a, d)} = ${texFrac(d - a, d)}$.`); },
  () => { const p = entier(5, 95); return q(`La probabilité qu'il pleuve demain est $${nb(p / 100)}$. Quelle est la probabilité qu'il ne pleuve pas ?`, valeur((100 - p) / 100), "contraire", `$1 - ${nb(p / 100)} = ${nb((100 - p) / 100)}$.`); },
  () => {
    const [e, b, f1, f2] = choix([["obtenir un nombre pair (dé à $6$ faces)", "obtenir un nombre impair", "obtenir un multiple de $3$", "obtenir $1$"], ["obtenir au moins un « pile » en deux lancers", "obtenir deux fois « face »", "obtenir deux fois « pile »", "obtenir exactement un « face »"], ["obtenir un nombre supérieur ou égal à $4$ (dé à $6$ faces)", "obtenir un nombre strictement inférieur à $4$", "obtenir un nombre inférieur ou égal à $4$", "obtenir $4$"], ["tirer une boule rouge", "tirer une boule qui n'est pas rouge", "tirer une boule bleue", "ne rien tirer"]]);
    return q(`Quel est l'évènement contraire de « ${e} » ?`, qcmMelange(b, f1, f2), "contraire", `Il se réalise exactement quand l'autre ne se réalise pas : « ${b} ».`);
  },
  () => {
    const n = 8, i = entier(0, 5); let j; do j = entier(0, 5); while (j === i || (i < 2 && j < 2));
    const [t, f] = EV[i], [u, g] = EV[j], inter = choix([true, false]), L = jusqua(n).filter((x) => (inter ? f(x) && g(x) : f(x) || g(x)));
    return q(`On lance un dé à $8$ faces. $A$ : « obtenir ${t} ». $B$ : « obtenir ${u} ». Combien d'issues contient $A ${inter ? "\\cap" : "\\cup"} B$ ?`, valeur(L.length), "ensembles", `$A = ${E(jusqua(n).filter(f))}$ et $B = ${E(jusqua(n).filter(g))}$. ${inter ? "L'intersection contient les issues communes" : "La réunion contient les issues de l'un ou de l'autre"} : ${L.length ? `$${E(L)}$` : "aucune"}, soit $${L.length}$.`);
  },
  () => {
    const [t, r, c] = choix([["obtenir $7$ avec un dé à $6$ faces", 0, "Aucune issue ne convient."], ["obtenir un nombre inférieur à $10$ avec un dé à $6$ faces", 1, "Toutes les issues conviennent."], ["obtenir « pile » avec une pièce équilibrée", 2, "$P = \\dfrac{1}{2}$."], ["tirer une boule verte dans un sac de boules rouges et bleues", 0, "Il n'y a pas de boule verte."], ["obtenir un nombre pair avec un dé à $6$ faces", 2, "$P = \\dfrac{1}{2}$."]]);
    return q(`L'évènement « ${t} » est :`, qcm(["impossible", "certain", "possible, mais pas certain"], r), "vocabulaire", c);
  },
  () => {
    const [a, b, c, n] = choix([["deux fois de suite une pièce", 2, 2, 4], ["une pièce, puis un dé à $6$ faces", 2, 6, 12], ["deux fois de suite un dé à $6$ faces", 6, 6, 36], ["un dé à $4$ faces, puis un dé à $6$ faces", 4, 6, 24]]);
    return q(`On lance ${a}. Combien y a-t-il d'issues, en tenant compte de l'ordre ?`, valeur(n), "deux", `$${b} \\times ${c} = ${n}$ cases dans le tableau à double entrée.`);
  },
  () => {
    const [t, k, c] = choix([["deux fois « pile »", 1, "Une issue favorable sur quatre : PP."], ["exactement un « pile »", 2, "Deux issues favorables sur quatre : PF et FP."], ["au moins un « pile »", 3, "Trois issues favorables sur quatre : PP, PF et FP."]]);
    return q(`On lance deux fois une pièce équilibrée. Quelle est la probabilité d'obtenir ${t} ?`, fraction(k, 4), "deux", c);
  },
  () => { const s = entier(3, 11), k = 6 - Math.abs(7 - s); return q(`On lance deux dés équilibrés à $6$ faces. Quelle est la probabilité que la somme soit égale à $${s}$ ?`, fraction(k, 36), "deux", `$${k}$ cases du tableau sur $36$ donnent $${s}$ : $${F(k, 36)}$.`); },
  () => { const N = choix([200, 500, 1000, 2000]), p = choix([5, 10, 15, 20, 25, 30, 40]); return q(`Un évènement a pour probabilité $${nb(p / 100)}$. On répète l'expérience $${N}$ fois. Combien de réalisations peut-on prévoir environ ?`, valeur((N * p) / 100), "frequence", `$${N} \\times ${nb(p / 100)} = ${(N * p) / 100}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Une probabilité peut être égale à $1{,}2$.", false, "Une probabilité est comprise entre $0$ et $1$.", "vocabulaire"],
      ["Après cinq « face » de suite, « pile » est plus probable au lancer suivant.", false, "La pièce n'a pas de mémoire : la probabilité reste $\\dfrac{1}{2}$.", "frequence"],
      ["Quand on répète un grand nombre de fois l'expérience, la fréquence se rapproche de la probabilité.", true, "C'est ce qu'on observe en simulant l'expérience.", "frequence"],
      ["$A \\cap B$ se lit « $A$ inter $B$ ».", true, "Il est réalisé quand $A$ et $B$ sont réalisés en même temps.", "ensembles"],
      ["La somme des probabilités de toutes les issues est égale à $1$.", true, "Une des issues se produit forcément.", "calculer"],
      ["Les sommes de deux dés, de $2$ à $12$, ont toutes la même probabilité.", false, "$7$ apparaît six fois dans le tableau, $2$ une seule fois.", "deux"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Une roue de loterie", () => {
    const n = choix([8, 10, 12]), r = entier(2, 4), b = entier(2, 3), v = n - r - b;
    return [`Une roue est partagée en $${n}$ secteurs identiques : $${r}$ rouges, $${b}$ bleus et $${v}$ verts.`, [
      q("Probabilité d'obtenir le rouge :", fraction(r, n), "calculer", `$${F(r, n)}$.`),
      q("Probabilité d'obtenir le vert :", fraction(v, n), "calculer", `$${F(v, n)}$.`),
      q("Probabilité de ne pas obtenir le rouge :", fraction(n - r, n), "contraire", `$1 - ${texFrac(r, n)} = ${texFrac(n - r, n)}$.`),
    ]];
  }),
  exo(1, "Des jetons numérotés", () => {
    const n = choix([15, 20, 25, 30]), m = choix([4, 6, 7]), k = Math.floor(n / m), s = entier(5, 12);
    return [`Des jetons indiscernables sont numérotés de $1$ à $${n}$. On en tire un au hasard.`, [
      q("Probabilité de tirer le numéro $7$ :", fraction(1, n), "calculer", `Une issue sur $${n}$.`),
      q(`Probabilité de tirer un multiple de $${m}$ :`, fraction(k, n), "calculer", `Il y a $${k}$ multiple${k > 1 ? "s" : ""} de $${m}$ : $${F(k, n)}$.`),
      q(`Probabilité de tirer un numéro strictement supérieur à $${s}$ :`, fraction(n - s, n), "calculer", `$${n} - ${s} = ${n - s}$ issues favorables : $${F(n - s, n)}$.`),
    ]];
  }),
  exo(2, "Intersection et réunion", () => {
    const n = choix([10, 12]), m = entier(5, 8), A = jusqua(n).filter((x) => x % 2 === 0), B = jusqua(n).filter((x) => x > m), I = A.filter((x) => x > m), U = jusqua(n).filter((x) => x % 2 === 0 || x > m);
    return [`On lance ${DE[n]}. $A$ : « obtenir un nombre pair ». $B$ : « obtenir un nombre strictement supérieur à $${m}$ ».`, [
      q("$P(B)$ :", fraction(B.length, n), "calculer", `$B = ${E(B)}$ : $${F(B.length, n)}$.`),
      q("$P(A \\cap B)$ :", fraction(I.length, n), "ensembles", `$A \\cap B = ${E(I)}$ : $${F(I.length, n)}$.`),
      q("$P(A \\cup B)$ :", fraction(U.length, n), "ensembles", `$A \\cup B = ${E(U)}$ : $${F(U.length, n)}$.`),
      q("$P(\\overline{B})$ :", fraction(m, n), "contraire", `$1 - ${texFrac(B.length, n)} = ${texFrac(m, n)}$.`),
    ]];
  }),
  exo(2, "Filles, garçons et cantine", () => {
    const a = entier(6, 12), b = entier(2, 6), c = entier(5, 11), d = entier(2, 6), N = a + b + c + d;
    return [`On choisit au hasard un élève d'une classe.${tableau(["", "Demi-pensionnaire", "Externe"], ["Filles", `$${a}$`, `$${b}$`], ["Garçons", `$${c}$`, `$${d}$`])}`, [
      q("Combien y a-t-il d'élèves dans la classe ?", valeur(N), "calculer", `$${a} + ${b} + ${c} + ${d} = ${N}$.`),
      q("Probabilité que ce soit une fille :", fraction(a + b, N), "calculer", `$${F(a + b, N)}$.`),
      q("Probabilité que ce soit une fille **et** qu'elle soit externe :", fraction(b, N), "ensembles", `$${F(b, N)}$.`),
      q("Probabilité que l'élève ne soit pas externe :", fraction(a + c, N), "contraire", `$1 - \\dfrac{${b + d}}{${N}} = ${texFrac(a + c, N)}$.`),
    ]];
  }),
  exo(3, "Deux tirages avec remise", () => {
    const r = entier(1, 3), b = entier(1, 3) + (r === 2 ? 1 : 0), n = r + b;
    return [`Un sac contient $${r}$ boule${r > 1 ? "s" : ""} rouge${r > 1 ? "s" : ""} et $${b}$ boule${b > 1 ? "s" : ""} bleue${b > 1 ? "s" : ""}. On tire une boule, on note sa couleur, on la remet, puis on tire de nouveau. On construit un tableau à double entrée avec toutes les boules.`, [
      q("Combien de cases le tableau contient-il ?", valeur(n * n), "deux", `$${n} \\times ${n} = ${n * n}$.`),
      q("Probabilité de tirer deux boules rouges :", fraction(r * r, n * n), "deux", `$${r} \\times ${r} = ${r * r}$ case${r > 1 ? "s" : ""} : $${F(r * r, n * n)}$.`),
      q("Probabilité de tirer au moins une boule bleue :", fraction(n * n - r * r, n * n), "contraire", `C'est le contraire de « deux rouges » : $1 - ${texFrac(r * r, n * n)} = ${texFrac(n * n - r * r, n * n)}$.`),
      q("Probabilité de tirer deux boules de couleurs différentes :", fraction(2 * r * b, n * n), "deux", `$${r} \\times ${b} + ${b} \\times ${r} = ${2 * r * b}$ cases : $${F(2 * r * b, n * n)}$.`),
    ]];
  }),
  exo(3, "Le dé est-il équilibré ?", () => {
    const N = choix([100, 200, 500, 1000]), th = N / 6, s = Math.round(th * choix([1.7, 2, 2.2])), eq = choix([true, false]), k = eq ? Math.round(th) : s;
    return [`Un dé à $6$ faces est lancé $${N}$ fois. La face $6$ apparaît $${k}$ fois.`, [
      q("Fréquence d'apparition du $6$, en décimal ou en fraction :", fraction(k, N), "frequence", `$\\dfrac{${k}}{${N}} = ${nb(k / N)}$.`),
      q("Probabilité d'obtenir $6$ avec un dé équilibré :", fraction(1, 6), "calculer", "$\\dfrac{1}{6} \\approx 0{,}167$."),
      q("Ces résultats font-ils penser que le dé est truqué ?", ouiNon(!eq), "frequence", eq ? `$${nb(k / N)}$ est très proche de $0{,}167$ : rien ne le laisse penser.` : `$${nb(k / N)}$ est très éloigné de $0{,}167$ pour $${N}$ lancers. Ce n'est pas une preuve, mais un indice fort.`),
    ]];
  }),
  exo(4, "La somme de deux dés", () => {
    const s = choix([9, 10]), k = s === 9 ? 10 : 6;
    return ["On lance deux dés équilibrés à $6$ faces et on ajoute les deux nombres obtenus.", [
      q("Quelle est la somme la plus probable ?", valeur(7), "deux", "$7$ apparaît dans $6$ cases du tableau sur $36$."),
      q("Probabilité d'obtenir une somme égale à $12$ :", fraction(1, 36), "deux", "Une seule case : $6 + 6$."),
      q(`Probabilité d'obtenir une somme supérieure ou égale à $${s}$ :`, fraction(k, 36), "deux", s === 9 ? "$4 + 3 + 2 + 1 = 10$ cases : $\\dfrac{10}{36} = \\dfrac{5}{18}$." : "$3 + 2 + 1 = 6$ cases : $\\dfrac{6}{36} = \\dfrac{1}{6}$."),
      q("Probabilité d'obtenir deux nombres différents :", fraction(5, 6), "contraire", "Il y a $6$ doubles : $1 - \\dfrac{6}{36} = \\dfrac{5}{6}$."),
    ]];
  }),
  exo(4, "Ajouter ou enlever des boules", () => {
    const [d, r] = choix([[3, 2], [3, 4], [4, 2], [4, 3], [5, 2]]), b = entier(1, 2) + r * (d - 1), m = b - r * (d - 1);
    return [`Un sac contient $${r}$ boules rouges et $${b}$ boules noires.`, [
      q("Probabilité de tirer une boule rouge :", fraction(r, r + b), "calculer", `$${F(r, r + b)}$.`),
      q(`Combien de boules noires faut-il enlever pour que cette probabilité soit $\\dfrac{1}{${d}}$ ?`, valeur(m), "calculer", `Il faut $${d} \\times ${r} = ${d * r}$ boules en tout, dont $${d * r - r}$ noires : on en enlève $${b} - ${d * r - r} = ${m}$.`),
      q("En repartant du sac de départ, combien de boules rouges faut-il ajouter pour que la probabilité soit $\\dfrac{1}{2}$ ?", valeur(b - r), "calculer", `Il faut autant de rouges que de noires : $${b} - ${r} = ${b - r}$.`),
    ]];
  }),
  exo(5, "Un jeu à la kermesse", () => {
    const g = choix([5, 6, 8]), N = 36 * entier(5, 10);
    return [`Pour $1$ €, on lance deux dés équilibrés à $6$ faces. Si l'on fait un double, on reçoit $${g}$ €. Sinon, on ne reçoit rien.`, [
      q("Probabilité de faire un double :", fraction(1, 6), "deux", "$6$ cases sur $36$ : $\\dfrac{1}{6}$."),
      q(`Sur $${N}$ parties, combien de doubles peut-on prévoir ?`, valeur(N / 6), "frequence", `$${N} \\times \\dfrac{1}{6} = ${N / 6}$.`),
      q(`Quelle somme, en euros, l'organisateur doit-il prévoir de verser pour ces $${N}$ parties ?`, valeur((N / 6) * g), "frequence", `$${N / 6} \\times ${g} = ${(N / 6) * g}$ €.`),
      q("Sur un grand nombre de parties, qui est avantagé ?", qcm(["l'organisateur", "les joueurs", "personne"], g < 6 ? 0 : g > 6 ? 1 : 2), "frequence", `L'organisateur encaisse $${N}$ € et verse environ $${(N / 6) * g}$ €.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
