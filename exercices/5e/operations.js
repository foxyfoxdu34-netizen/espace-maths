// Banque d'exercices interactifs : Cinquième, Opérations.
import { entier, choix, melanger, nb, valeur, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon } from "../college-maths.js";

const competences = {
  sens: comp("Sens des opérations", "1. Quatre opérations, quatre sens"),
  priorites: comp("Priorités opératoires", "2. Priorités opératoires"),
  nommer: comp("Nommer et écrire une expression", "3. Nommer un calcul, écrire une expression"),
  distribuer: comp("Distributivité", "4. Distributivité"),
  diviser: fiche("Diviser par un nombre décimal", "Diviser par un nombre décimal"),
  multiples: comp("Multiples et diviseurs", "6. Multiples et diviseurs"),
  criteres: fiche("Critères de divisibilité par 3 et par 9", "Savoir si un nombre est divisible par 3 ou par 9"),
};
const R = (x) => Math.round(x * 1e6) / 1e6;
const chiffres = (n) => String(n).split("").map(Number), somme = (n) => chiffres(n).reduce((a, b) => a + b);
const diviseurs = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);

const automatismes = [
  () => { const a = entier(20, 40), b = entier(2, 6), c = entier(2, 6), s = choix([1, -1]); return s > 0 ? q(`Calculer $${a} + ${b} \\times ${c}$.`, valeur(a + b * c), "priorites", `La multiplication est prioritaire : $${a} + ${b * c} = ${a + b * c}$.`) : q(`Calculer $${a + 5} - ${b} \\times ${c}$.`, valeur(a + 5 - b * c), "priorites", `La multiplication est prioritaire : $${a + 5} - ${b * c} = ${a + 5 - b * c}$.`); },
  () => { const a = entier(6, 15), b = entier(1, 5), c = entier(3, 9); return q(`Calculer $(${a} - ${b}) \\times ${c}$.`, valeur((a - b) * c), "priorites", `On commence par la parenthèse : $${a - b} \\times ${c} = ${(a - b) * c}$.`); },
  () => { const a = entier(20, 40), b = entier(3, 9), c = entier(2, 9); return q(`Calculer $${a} - ${b} + ${c}$.`, valeur(a - b + c), "priorites", `On calcule de gauche à droite : $${a - b} + ${c} = ${a - b + c}$.`); },
  () => { const c = entier(2, 6), r = entier(3, 9), a = entier(1, c * r - 1); return q(`Calculer $\\dfrac{${a} + ${c * r - a}}{${c}}$.`, valeur(r), "priorites", `Le trait de fraction joue le rôle de parenthèses : $${c * r} \\div ${c} = ${r}$.`); },
  () => {
    const a = entier(2, 9), b = entier(2, 9), t = choix([0, 1, 2]), x = [R(a * b * 0.1), R(a * b * 0.1), R(a * b * 0.01)][t];
    return q(`Calculer $${[`${nb(a / 10)} \\times ${b}`, `${a * 10} \\times ${nb(b / 100)}`, `${nb(a / 10)} \\times ${nb(b / 10)}`][t]}$.`, valeur(x), "sens", `$${a} \\times ${b} = ${a * b}$, puis on place la virgule : $${nb(x)}$.`);
  },
  () => { const a = entier(12, 95) / 10, b = entier(3, 11) / 10, s = choix([1, -1]); return q(`Calculer $${nb(a)} ${s > 0 ? "+" : "-"} ${nb(b)}$.`, valeur(R(a + s * b)), "sens", `$${nb(R(a + s * b))}$ : on additionne ou soustrait dixièmes avec dixièmes, unités avec unités.`); },
  () => { const a = entier(101, 999) / 100, k = choix([10, 100, 1000]), m = choix([true, false]); return m ? q(`Calculer $${nb(a)} \\times ${k}$.`, valeur(R(a * k)), "sens", `Chaque chiffre prend une valeur $${k}$ fois plus grande : $${nb(R(a * k))}$.`) : q(`Calculer $${nb(R(a * 10))} \\div ${k}$.`, valeur(R((a * 10) / k)), "sens", `Chaque chiffre prend une valeur $${k}$ fois plus petite : $${nb(R((a * 10) / k))}$.`); },
  () => { const d = entier(2, 9), r = entier(3, 12), p = choix([10, 100]); return q(`Calculer $${nb(R((d * r) / p))} \\div ${nb(d / p)}$.`, valeur(r), "diviser", `On multiplie les deux nombres par $${p}$ : $${d * r} \\div ${d} = ${r}$.`); },
  () => { const k = entier(3, 25), n = choix([98, 99, 101, 102]), e = n - 100; return q(`Calculer astucieusement $${k} \\times ${n}$.`, valeur(k * n), "distribuer", `$${k} \\times 100 ${e > 0 ? "+" : "-"} ${k} \\times ${Math.abs(e)} = ${100 * k} ${e > 0 ? "+" : "-"} ${k * Math.abs(e)} = ${k * n}$.`); },
  () => { const k = entier(3, 19), a = entier(11, 89); return q(`Calculer astucieusement $${k} \\times ${a} + ${k} \\times ${100 - a}$.`, valeur(100 * k), "distribuer", `On factorise : $${k} \\times (${a} + ${100 - a}) = ${k} \\times 100 = ${100 * k}$.`); },
  () => { const b = entier(4, 12), c = entier(4, 12), r = entier(0, b - 1), n = b * c + r, t = choix([true, false]); return q(`Quel est le ${t ? "quotient" : "reste"} de la division euclidienne de $${n}$ par $${b}$ ?`, valeur(t ? c : r), "multiples", `$${n} = ${b} \\times ${c} + ${r}$.`); },
  () => {
    const d = choix([3, 9]), n = choix([() => d * entier(20, 900), () => entier(100, 5000)])(), s = somme(n);
    return q(`Le nombre $${n}$ est-il divisible par $${d}$ ?`, ouiNon(n % d === 0), "criteres", `$${chiffres(n).join(" + ")} = ${s}$, qui ${s % d === 0 ? "est" : "n'est pas"} divisible par $${d}$.`);
  },
  () => {
    const d = choix([2, 5, 10]), n = choix([() => d * entier(11, 300), () => entier(101, 999)])();
    return q(`Le nombre $${n}$ est-il divisible par $${d}$ ?`, ouiNon(n % d === 0), "multiples", `Son chiffre des unités est $${n % 10}$. ${{ 2: "Il faut un chiffre pair.", 5: "Il faut $0$ ou $5$.", 10: "Il faut $0$." }[d]}`);
  },
  () => {
    const a = entier(2, 9), b = entier(2, 9), c = entier(2, 9), t = choix([0, 1, 2, 3]);
    return q(`L'expression $${[`${a} + ${b} \\times ${c}`, `(${a} + ${b}) \\times ${c}`, `${a * b * c} \\div (${a} \\times ${b})`, `${a * b + c} - ${a} \\times ${b}`][t]}$ est :`, qcmMelange(...[["une somme", "un produit", "un quotient"], ["un produit", "une somme", "une différence"], ["un quotient", "un produit", "une somme"], ["une différence", "un produit", "une somme"]][t]), "nommer", "C'est la dernière opération effectuée qui donne le nom.");
  },
  () => {
    const [e, v, c, k] = choix([
      ["Si un nombre est divisible par $9$, il est divisible par $3$.", true, "$9 = 3 \\times 3$ : un multiple de $9$ est un multiple de $3$.", "criteres"],
      ["Si un nombre est divisible par $3$, il est divisible par $9$.", false, "Par exemple, $6$ est divisible par $3$, mais pas par $9$.", "criteres"],
      ["Dans une division euclidienne, le reste peut être égal au diviseur.", false, "Le reste est toujours strictement inférieur au diviseur.", "multiples"],
      ["Diviser par $0{,}5$ revient à multiplier par $2$.", true, "$0{,}5$ est contenu $2$ fois dans $1$.", "diviser"],
      ["$20 - 5 + 3 = 20 - 8$.", false, "On calcule de gauche à droite : $15 + 3 = 18$.", "priorites"],
      ["$1$ est un diviseur de tous les entiers.", true, "Tout entier $n$ s'écrit $1 \\times n$.", "multiples"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Avec ou sans parenthèses", () => {
    const a = entier(12, 20), b = entier(2, 5), c = entier(2, 4);
    return ["Calculer en respectant les priorités.", [
      q(`$${a} - ${b} \\times ${c}$`, valeur(a - b * c), "priorites", `$${a} - ${b * c} = ${a - b * c}$.`),
      q(`$(${a} - ${b}) \\times ${c}$`, valeur((a - b) * c), "priorites", `$${a - b} \\times ${c} = ${(a - b) * c}$.`),
      q(`$${a * c} \\div ${c} + ${b}$`, valeur(a + b), "priorites", `$${a} + ${b} = ${a + b}$.`),
    ]];
  }),
  exo(1, "À la boulangerie", () => {
    const n = entier(3, 6), p = entier(9, 14) / 10, m = entier(2, 4), g = entier(20, 35) / 10, t = R(n * p + m * g);
    return [`Paul achète $${n}$ baguettes à $${nb(p)}$ € et $${m}$ gâteaux à $${nb(g)}$ €. Il paie avec un billet de $50$ €.`, [
      q("Quel est le prix des baguettes, en euros ?", valeur(R(n * p)), "sens", `$${n} \\times ${nb(p)} = ${nb(R(n * p))}$.`),
      q("Quelle est la dépense totale, en euros ?", valeur(t), "sens", `$${nb(R(n * p))} + ${nb(R(m * g))} = ${nb(t)}$.`),
      q("Quelle expression donne la monnaie rendue ?", qcmMelange(`$50 - (${n} \\times ${nb(p)} + ${m} \\times ${nb(g)})$`, `$50 - ${n} \\times ${nb(p)} + ${m} \\times ${nb(g)}$`, `$(50 - ${n}) \\times ${nb(p)} + ${m} \\times ${nb(g)}$`), "nommer", "On soustrait toute la dépense : les parenthèses sont nécessaires."),
      q("Combien lui rend-on, en euros ?", valeur(R(50 - t)), "sens", `$50 - ${nb(t)} = ${nb(R(50 - t))}$.`),
    ]];
  }),
  exo(2, "Diviser par un décimal", () => {
    const a = entier(3, 9), r = entier(5, 15), b = choix([25, 75, 15]), s = entier(4, 12);
    return ["Rendre le diviseur entier, puis calculer.", [
      q(`$${nb(R((a * r) / 10))} \\div ${nb(a / 10)}$`, valeur(r), "diviser", `$${a * r} \\div ${a} = ${r}$.`),
      q(`$${nb(R((b * s) / 100))} \\div ${nb(b / 100)}$`, valeur(s), "diviser", `$${b * s} \\div ${b} = ${s}$.`),
      q(`Par quel nombre a-t-on multiplié $${nb(b / 100)}$ pour le rendre entier ?`, valeur(100), "diviser", "Il y a deux chiffres après la virgule : on multiplie par $100$."),
    ]];
  }),
  exo(2, "Une phrase, un calcul", () => {
    const a = entier(3, 9), b = entier(2, 8), c = b + entier(2, 6), d = entier(2, 9);
    return ["Calculer chaque nombre.", [
      q(`Le produit de $${a}$ par la somme de $${b}$ et $${d}$ :`, valeur(a * (b + d)), "nommer", `$${a} \\times (${b} + ${d}) = ${a * (b + d)}$.`),
      q(`La somme de $${a}$ et du produit de $${b}$ par $${d}$ :`, valeur(a + b * d), "nommer", `$${a} + ${b} \\times ${d} = ${a + b * d}$.`),
      q(`Le produit de $${a}$ par la différence entre $${c}$ et $${b}$ :`, valeur(a * (c - b)), "nommer", `$${a} \\times (${c} - ${b}) = ${a * (c - b)}$.`),
    ]];
  }),
  exo(3, "Mise en bouteilles", () => {
    const n = entier(30, 60), c = choix([0.75, 0.5, 0.25]), k = choix([6, 12]);
    return [`On répartit $${nb(R(n * c))}$ L de jus dans des bouteilles de $${nb(c)}$ L, rangées par caisses de $${k}$.`, [
      q("Combien de bouteilles remplit-on ?", valeur(n), "diviser", `$${nb(R(n * c))} \\div ${nb(c)} = ${n}$.`),
      q("Combien de caisses complètes obtient-on ?", valeur(Math.floor(n / k)), "multiples", `$${n} = ${k} \\times ${Math.floor(n / k)} + ${n % k}$.`),
      q("Combien de bouteilles reste-t-il ?", valeur(n % k), "multiples", `C'est le reste : $${n % k}$.`),
    ]];
  }),
  exo(3, "Distributivité", () => {
    const k = entier(6, 25), a = entier(2, 9), b = entier(12, 48), c = entier(3, 9);
    return ["Calculer sans poser d'opération.", [
      q(`$${k} \\times ${100 + a}$`, valeur(k * (100 + a)), "distribuer", `$${100 * k} + ${k * a} = ${k * (100 + a)}$.`),
      q(`$${k} \\times ${b} + ${k} \\times ${50 - b}$`, valeur(50 * k), "distribuer", `$${k} \\times (${b} + ${50 - b}) = ${k} \\times 50 = ${50 * k}$.`),
      q(`$${nb(c + 0.5)} \\times ${100 + b} - ${nb(c + 0.5)} \\times ${b}$`, valeur(R((c + 0.5) * 100)), "distribuer", `$${nb(c + 0.5)} \\times 100 = ${nb(R((c + 0.5) * 100))}$.`),
    ]];
  }),
  exo(3, "Le chiffre caché", () => {
    let a, b; do { a = entier(1, 9); b = entier(0, 9); } while ((a + b) % 9 === 0);
    const x = 9 - ((a + b) % 9), t = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((c) => (a + b + c) % 3 === 0);
    return [`On cache le chiffre des unités d'un nombre à trois chiffres. Les deux premiers sont $${a}$ et $${b}$.`, [
      q("Quel est le chiffre caché si le nombre est divisible par $9$ ?", valeur(x), "criteres", `$${a} + ${b} + ${x} = ${a + b + x}$, qui est un multiple de $9$.`),
      q("Combien de chiffres conviennent si le nombre est divisible par $3$ ?", valeur(t.length), "criteres", `Ce sont $${t.join("$, $")}$.`),
      q("Quel est le chiffre caché si le nombre est divisible par $10$ ?", valeur(0), "multiples", "Un multiple de $10$ se termine par $0$."),
    ]];
  }),
  exo(4, "Des lots identiques", () => {
    const g = choix([6, 8, 12, 15]), [u, v] = melanger([2, 3, 5]), A = g * u, B = g * v, D = diviseurs(A).filter((d) => B % d === 0), non = diviseurs(A).filter((d) => B % d);
    return [`Une association a $${A}$ stylos et $${B}$ carnets. Elle veut faire des lots tous identiques, en utilisant tout.`, [
      q(`Peut-elle faire $${non[0]}$ lots ?`, ouiNon(false), "multiples", `$${non[0]}$ ne divise pas $${B}$.`),
      q("Quel est le plus grand nombre de lots possible ?", valeur(g), "multiples", `Les diviseurs communs sont $${D.join("$, $")}$.`),
      q("Combien chaque lot contient-il alors de stylos ?", valeur(u), "sens", `$${A} \\div ${g} = ${u}$.`),
      q("Et de carnets ?", valeur(v), "sens", `$${B} \\div ${g} = ${v}$.`),
    ]];
  }),
  exo(4, "Où sont les parenthèses ?", () => {
    const d = entier(2, 4), b = d * entier(2, 5), a = b + d * entier(2, 5), c = entier(1, 5);
    return [`On considère le calcul $${a} - ${b} \\div ${d} + ${c}$.`, [
      q("Combien vaut-il sans parenthèses ?", valeur(a - b / d + c), "priorites", `$${a} - ${b / d} + ${c} = ${a - b / d + c}$.`),
      q(`Quel calcul donne $${(a - b) / d + c}$ ?`, qcmMelange(`$(${a} - ${b}) \\div ${d} + ${c}$`, `$${a} - (${b} \\div ${d}) + ${c}$`, `$${a} - (${b} \\div ${d} + ${c})$`), "priorites", `$${a - b} \\div ${d} + ${c} = ${(a - b) / d} + ${c} = ${(a - b) / d + c}$.`),
      q(`Combien vaut $${a} - (${b} \\div ${d} + ${c})$ ?`, valeur(a - b / d - c), "priorites", `$${a} - ${b / d + c} = ${a - b / d - c}$.`),
    ]];
  }),
  exo(5, "Pourquoi le critère par 9 marche", () => {
    const [a, b, c] = [entier(2, 9), entier(1, 9), entier(1, 9)], n = 100 * a + 10 * b + c, s = a + b + c;
    return [`On écrit $${n} = ${a} \\times 99 + ${b} \\times 9 + S$.`, [
      q("Combien vaut $S$ ?", valeur(s), "criteres", `$100 = 99 + 1$ et $10 = 9 + 1$ : il reste $S = ${a} + ${b} + ${c} = ${s}$.`),
      q(`Compléter : $${a} \\times 99 + ${b} \\times 9 = 9 \\times \\dots$`, valeur(11 * a + b), "distribuer", `$9 \\times (${a} \\times 11 + ${b}) = 9 \\times ${11 * a + b}$.`),
      q(`Quel est le reste de la division de $${n}$ par $9$ ?`, valeur(n % 9), "criteres", `C'est le même que celui de $${s}$ : $${s} = 9 \\times ${Math.floor(s / 9)} + ${s % 9}$.`),
      q(`Quel est le plus petit nombre à ajouter à $${n}$ pour obtenir un multiple de $9$ (éventuellement $0$) ?`, valeur((9 - (n % 9)) % 9), "criteres", n % 9 ? `Il manque $9 - ${n % 9} = ${9 - (n % 9)}$.` : "Le nombre est déjà un multiple de $9$."),
    ]];
  }),
];

export default { competences, automatismes, exercices };
