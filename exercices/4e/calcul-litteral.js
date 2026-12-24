// Banque d'exercices interactifs : Quatrième, Calcul littéral et algébrique.
import { entier, entierNonNul, choix, nb, par, valeur, fraction, texFrac, expr, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, tableau, lin, linT, tri, triT, X } from "../college-maths.js";

const competences = {
  formule: comp("Produire et utiliser une formule", "1. Produire et utiliser une formule"),
  reduire: comp("Réduire une expression", "2. Réduire une expression"),
  developper: fiche("Développer et réduire", "Développer et réduire"),
  factoriser: fiche("Factoriser avec un facteur commun", "Factoriser avec un facteur commun"),
  equation: fiche("Résoudre une équation du premier degré", "Résoudre une équation du premier degré"),
  demontrer: fiche("Démontrer une propriété avec des lettres", "Démontrer une propriété avec des lettres"),
  probleme: fiche("Mettre un problème en équation", "Mettre un problème en équation"),
};
const L = (a, b) => expr(linT(a, b), lin(a, b), X);
const T = (a, b, c) => expr(triT(a, b, c), tri(a, b, c), X);
const cx = (a) => lin(a, 0);
const plus = (b, t = Math.abs(b)) => `${b < 0 ? "-" : "+"} ${t}`;

const automatismes = [
  () => {
    const a = entier(2, 9), c = entierNonNul(-8, 8);
    if (a + c === 0) return automatismes[0]();
    return q(`Réduire $${cx(a)} ${plus(c, cx(Math.abs(c)))}$.`, L(a + c, 0), "reduire", `$(${a} ${plus(c)})x = ${cx(a + c)}$.`);
  },
  () => {
    const a = entierNonNul(-6, 6), b = entier(2, 7);
    return q(`Simplifier $${cx(a)} \\times ${b}x$.`, T(a * b, 0, 0), "reduire", `$${par(a)} \\times ${b} \\times x \\times x = ${a * b}x^2$.`);
  },
  () => {
    const a = entierNonNul(-6, 6), b = entierNonNul(-9, 9), c = entierNonNul(-6, 6), d = entierNonNul(-9, 9);
    return q(`Réduire $${lin(a, b)} ${plus(c, cx(Math.abs(c)))} ${plus(d)}$.`, L(a + c, b + d), "reduire", `On regroupe les termes en $x$ et les nombres : $${lin(a + c, b + d)}$.`);
  },
  () => {
    const n = entier(3, 9), a = entier(2, 6), b = entierNonNul(-9, 9);
    return q(`Supprimer les parenthèses et réduire : $${n} - (${lin(a, b)})$.`, L(-a, n - b), "reduire", `On change tous les signes de la parenthèse : $${n} - ${cx(a)} ${plus(-b)} = ${lin(-a, n - b)}$.`);
  },
  () => {
    const a = entierNonNul(-5, 5), b = entierNonNul(-7, 7), x = choix([-3, -2, -1, 2, 3, 4]);
    return q(`Calculer $${tri(1, a, b)}$ pour $x = ${x}$.`, valeur(x * x + a * x + b), "formule", `$${par(x)}^2 = ${x * x}$ et $${par(a)} \\times ${par(x)} = ${a * x}$. Le résultat est $${x * x + a * x + b}$.`);
  },
  () => {
    const [e, t, l] = choix([["le double du successeur de $x$", "2*(x+1)", "2(x + 1)"], ["le triple de $x$, diminué de $4$", "3*x-4", "3x - 4"], ["le carré du prédécesseur de $x$", "(x-1)^2", "(x - 1)^2"], ["la moitié de $x$, augmentée de $5$", "x/2+5", "\\dfrac{x}{2} + 5"], ["la somme de $x$ et de son double", "3*x", "3x"]]);
    return q(`Écrire en fonction de $x$ : ${e}.`, expr(t, l, X), "formule", `On obtient $${l}$ (le successeur de $x$ est $x + 1$, son prédécesseur est $x - 1$).`);
  },
  () => {
    const k = choix([-7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]), a = entier(1, 5), b = entierNonNul(-9, 9);
    return q(`Développer $${k}(${lin(a, b)})$.`, L(k * a, k * b), "developper", `On multiplie chaque terme par $${k}$ : $${lin(k * a, k * b)}$.`);
  },
  () => {
    const a = entier(1, 5), b = entierNonNul(-9, 9);
    return q(`Développer $${cx(a)}(x ${plus(b)})$.`, T(a, a * b, 0), "developper", `$${cx(a)} \\times x = ${tri(a, 0, 0)}$ et $${cx(a)} \\times ${par(b)} = ${cx(a * b)}$.`);
  },
  () => {
    const k = entier(2, 9), a = entier(1, 5); let b; do b = entierNonNul(-7, 7); while (a > 1 && b % a === 0);
    return q(`Compléter : $${lin(k * a, k * b)} = ${k}(\\dots)$.`, L(a, b), "factoriser", `$${k * a}x = ${k} \\times ${cx(a)}$ et $${k * b} = ${k} \\times ${par(b)}$.`);
  },
  () => {
    const a = entier(1, 6), b = entierNonNul(-9, 9);
    return q(`Compléter : $${tri(a, b, 0)} = x(\\dots)$.`, L(a, b), "factoriser", `$x$ est un facteur commun : $x(${lin(a, b)})$.`);
  },
  () => {
    const a = choix([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), b = entierNonNul(-9, 9), x = entier(-7, 7), c = a * x + b;
    return q(`Résoudre $${lin(a, b)} = ${c}$.`, valeur(x), "equation", `$${cx(a)} = ${c} ${plus(-b)} = ${c - b}$, donc $x = ${x}$.`);
  },
  () => {
    const t = choix([true, false]), a = entier(2, 9), b = entierNonNul(-9, 9), x = entierNonNul(-9, 9);
    return t ? q(`Résoudre $x ${plus(b)} = ${x + b}$.`, valeur(x), "equation", `$x = ${x + b} ${plus(-b)} = ${x}$.`) : q(`Résoudre $${a}x = ${b}$.`, fraction(b, a), "equation", `On divise par $${a}$ : $x = ${texFrac(b, a)}$.`);
  },
  () => {
    const a = entier(3, 7), c = entier(1, a - 1), x = entier(-5, 5), b = entierNonNul(-9, 9), ok = choix([true, false]), d = (a - c) * x + b + (ok ? 0 : choix([-1, 1, 2]));
    return q(`$${x}$ est-il solution de l'équation $${lin(a, b)} = ${lin(c, d)}$ ?`, ouiNon(ok), "equation", `Pour $x = ${x}$, le membre de gauche vaut $${a * x + b}$ et celui de droite $${c * x + d}$.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["$3x + 2 = 5x$ pour tout nombre $x$.", false, "Contre-exemple : pour $x = 0$, on trouve $2$ et $0$.", "reduire"],
      ["$x + x = x^2$ pour tout nombre $x$.", false, "$x + x = 2x$. Pour $x = 3$ : $6$ et $9$.", "reduire"],
      ["Si $n$ est un entier, $2n + 1$ est impair.", true, "$2n$ est pair, donc le suivant est impair.", "demontrer"],
      ["Trois exemples suffisent pour démontrer une propriété générale.", false, "Il faut un raisonnement valable pour tous les nombres.", "demontrer"],
      ["Un seul contre-exemple suffit pour montrer qu'une affirmation est fausse.", true, "Une propriété générale doit être vraie dans tous les cas.", "demontrer"],
      ["$4(x + 3)$ est un produit.", true, "La dernière opération est la multiplication.", "factoriser"],
      ["Si $n$ est un entier, $6n + 3$ est un multiple de $3$.", true, "$6n + 3 = 3(2n + 1)$.", "demontrer"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Développer, puis réduire", () => {
    const a = entier(2, 6), b = entierNonNul(-6, 6), c = entier(2, 7), x = choix([-2, -1, 1, 2, 3]);
    return [`On donne $A = ${a}(x ${plus(b)}) + ${cx(c)}$.`, [
      q(`Développer $${a}(x ${plus(b)})$.`, L(a, a * b), "developper", `$${lin(a, a * b)}$.`),
      q("Réduire $A$.", L(a + c, a * b), "reduire", `$${lin(a, a * b)} + ${cx(c)} = ${lin(a + c, a * b)}$.`),
      q(`Calculer $A$ pour $x = ${x}$.`, valeur((a + c) * x + a * b), "formule", `$${a + c} \\times ${par(x)} ${plus(a * b)} = ${(a + c) * x + a * b}$.`),
    ]];
  }),
  exo(1, "Trois équations", () => {
    const x = entier(-6, 6), y = entier(-6, 6), z = entier(-6, 6), a = entier(2, 7), b = entierNonNul(-9, 9), c = entier(2, 6), d = entier(1, 9), k = entier(2, 5), m = entierNonNul(-5, 5);
    return ["Résoudre chaque équation.", [
      q(`$${lin(a, b)} = ${a * x + b}$`, valeur(x), "equation", `$${a}x = ${a * x}$, donc $x = ${x}$.`),
      q(`$${d} - ${c}x = ${d - c * y}$`, valeur(y), "equation", `$-${c}x = ${-c * y}$, donc $x = ${y}$.`),
      q(`$${k}(x ${plus(m)}) = ${k * (z + m)}$`, valeur(z), "equation", `On divise par $${k}$ : $x ${plus(m)} = ${z + m}$, donc $x = ${z}$.`),
    ]];
  }),
  exo(2, "Le périmètre d'un rectangle", () => {
    const e = entier(2, 9), x = entier(3, 12), P = 4 * x + 2 * e;
    return [`Un rectangle a pour largeur $x$ cm et pour longueur $x + ${e}$ cm.`, [
      q("Exprimer son périmètre, en cm, en fonction de $x$.", L(4, 2 * e), "formule", `$2 \\times (x + x + ${e}) = 2(2x + ${e}) = 4x + ${2 * e}$.`),
      q("Exprimer son aire, en cm², en fonction de $x$.", T(1, e, 0), "formule", `$x(x + ${e}) = x^2 + ${e}x$.`),
      q(`Pour quelle valeur de $x$ le périmètre est-il égal à $${P}$ cm ?`, valeur(x), "probleme", `$4x + ${2 * e} = ${P}$ donne $4x = ${4 * x}$, donc $x = ${x}$.`),
    ]];
  }),
  exo(2, "Des x dans les deux membres", () => {
    const x = entierNonNul(-7, 7), a = entier(5, 9), c = entier(1, 4), b = entierNonNul(-9, 9), d = (a - c) * x + b;
    return [`On veut résoudre $${lin(a, b)} = ${lin(c, d)}$.`, [
      q(`On soustrait $${cx(c)}$ aux deux membres. Que devient le membre de gauche ?`, L(a - c, b), "equation", `$${lin(a, b)} - ${cx(c)} = ${lin(a - c, b)}$.`),
      q("Quelle est la solution ?", valeur(x), "equation", `$${lin(a - c, b)} = ${d}$, puis $${cx(a - c)} = ${d - b}$ et $x = ${x}$.`),
      q("Vérification : que vaut le membre de gauche de départ pour cette valeur ?", valeur(a * x + b), "equation", `$${a} \\times ${par(x)} ${plus(b)} = ${a * x + b}$ ; à droite : $${c} \\times ${par(x)} ${plus(d)} = ${c * x + d}$.`),
    ]];
  }),
  exo(3, "Les âges", () => {
    const k = choix([2, 3]), y = entier(3, 12), e = entier(8, 14), p = k * (e + y) - y;
    return [`Aujourd'hui, un enfant a $${e}$ ans et son père a $${p}$ ans. On cherche dans combien d'années le père aura ${k === 2 ? "le double" : "le triple"} de l'âge de l'enfant. On note $x$ ce nombre d'années.`, [
      q("Âge de l'enfant dans $x$ années :", L(1, e), "formule", `$x + ${e}$.`),
      q("Quelle équation traduit le problème ?", qcmMelange(`$${p} + x = ${k}(${e} + x)$`, `$${p} + x = ${k} \\times ${e} + x$`, `$${k}(${p} + x) = ${e} + x$`), "probleme", `Dans $x$ années, le père aura $${p} + x$ ans.`),
      q("Quelle est la solution ?", valeur(y), "probleme", `$${p} + x = ${k * e} + ${k}x$, donc ${k === 2 ? `$x = ${p - k * e}$` : `$${p - k * e} = 2x$ et $x = ${y}$`}.`),
    ]];
  }),
  exo(3, "Un tour de magie", () => {
    const a = entier(2, 9), k = entier(2, 5), t = entier(3, 9), n = entier(-6, 6);
    return [`Programme : choisir un nombre, ajouter $${a}$, multiplier par $${k}$, puis soustraire $${k}$ fois le nombre de départ.`, [
      q(`Quel résultat obtient-on avec $${t}$ ?`, valeur(a * k), "formule", `$${t} + ${a} = ${t + a}$, puis $${(t + a) * k}$, puis $${(t + a) * k} - ${k * t} = ${a * k}$.`),
      q("Quelle expression traduit le programme pour un nombre $x$ ?", qcmMelange(`$${k}(x + ${a}) - ${k}x$`, `$${k}x + ${a} - ${k}x$`, `$${k}(x + ${a}) - ${k}$`), "formule", "La somme est calculée avant la multiplication : il faut des parenthèses."),
      q("Développer et réduire cette expression.", valeur(a * k), "demontrer", `$${k}x + ${a * k} - ${k}x = ${a * k}$ : le résultat est toujours le même.`),
      q(`Quel résultat obtient-on avec $${n * 100}$ ?`, valeur(a * k), "demontrer", `Le résultat ne dépend pas du nombre choisi : $${a * k}$.`),
    ]];
  }),
  exo(4, "Entiers consécutifs", () => {
    const n = entier(12, 60), S = 3 * n + 3;
    return ["On considère trois entiers consécutifs. On note $x$ le plus petit.", [
      q("Exprimer le plus grand en fonction de $x$.", L(1, 2), "formule", "Les trois entiers sont $x$, $x + 1$ et $x + 2$."),
      q("Exprimer leur somme sous forme réduite.", L(3, 3), "reduire", "$x + (x + 1) + (x + 2) = 3x + 3$."),
      q("Compléter : la somme est égale à $3(\\dots)$.", L(1, 1), "demontrer", "$3x + 3 = 3(x + 1)$ : la somme est un multiple de $3$."),
      q(`La somme est $${S}$. Quel est le plus petit des trois entiers ?`, valeur(n), "probleme", `$3x + 3 = ${S}$ donne $3x = ${S - 3}$, donc $x = ${n}$.`),
    ]];
  }),
  exo(4, "Chercher avec un tableur", () => {
    const a = entier(3, 6), x = a + choix([0.3, 0.4, 0.6, 0.7]), k = entier(2, 4), S = a * a + k * a + entier(3, 2 * a + k - 2), f = (t) => t * t + k * t;
    return [`On cherche une solution positive de l'équation $x^2 + ${k}x = ${S}$ en calculant le membre de gauche.${tableau(["$x$", ...[a - 1, a, a + 1, a + 2].map((t) => `$${t}$`)], ["$x^2 + " + k + "x$", `$${f(a - 1)}$`, `$${f(a)}$`, `$${f(a + 1)}$`, `$${f(a + 2)}$`])}`, [
      q("Entre deux entiers consécutifs du tableau se trouve une solution. Donner le plus petit.", valeur(a), "equation", `$${f(a)} < ${S} < ${f(a + 1)}$ : entre $${a}$ et $${a + 1}$.`),
      q(`Calculer $x^2 + ${k}x$ pour $x = ${nb(x)}$.`, valeur(Math.round(f(x) * 100) / 100), "formule", `$${nb(x)}^2 + ${k} \\times ${nb(x)} = ${nb(x * x)} + ${nb(k * x)} = ${nb(f(x))}$.`),
      q(`La solution est-elle plus grande que $${nb(x)}$ ?`, ouiNon(S > f(x)), "equation", `$${nb(f(x))}$ est ${f(x) < S ? "inférieur" : "supérieur"} à $${S}$ et, pour les nombres positifs, le membre de gauche augmente avec $x$.`),
    ]];
  }),
  exo(5, "Retourner un nombre à deux chiffres", () => {
    const d = entier(4, 9), u = entier(1, d - 1);
    return ["On choisit un nombre à deux chiffres, puis on échange ses chiffres.", [
      q(`Calculer la somme de $${10 * d + u}$ et du nombre obtenu en échangeant ses chiffres.`, valeur(11 * (d + u)), "formule", `$${10 * d + u} + ${10 * u + d} = ${11 * (d + u)}$.`),
      q("Un nombre a pour chiffre des dizaines $x$ et pour chiffre des unités $n$. Il s'écrit :", qcmMelange("$10x + n$", "$xn$", "$x + n$"), "formule", "Par exemple, $73 = 10 \\times 7 + 3$."),
      q("La somme des deux nombres est égale à :", qcmMelange("$11(x + n)$", "$10(x + n)$", "$11xn$"), "demontrer", "$10x + n + 10n + x = 11x + 11n = 11(x + n)$ : c'est un multiple de $11$."),
      q("Leur différence, si $x$ est plus grand que $n$, est un multiple de quel nombre ?", qcm(["$9$", "$10$", "$11$"], 0), "demontrer", "$(10x + n) - (10n + x) = 9x - 9n = 9(x - n)$."),
    ]];
  }),
];

export default { competences, automatismes, exercices };
