// Banque d'exercices interactifs : Quatrième, Opérations sur les nombres relatifs.
import { entier, choix, melanger, nb, par, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo } from "../college-maths.js";

const competences = {
  somme: comp("Additionner et soustraire des nombres relatifs", "1. Rappels : additionner et soustraire"),
  produit: fiche("Multiplier ou diviser deux nombres relatifs", "Multiplier ou diviser deux nombres relatifs"),
  signe: fiche("Trouver le signe d'un produit", "Trouver le signe d'un produit"),
  quotient: comp("Diviser deux nombres relatifs", "4. Diviser deux nombres relatifs"),
  enchainer: fiche("Calculer un enchaînement d'opérations", "Calculer un enchaînement d'opérations"),
  vocabulaire: fiche("Passer d'une phrase à un calcul", "Passer d'une phrase à un calcul"),
};
const rel = (a, b) => entier(a, b) * choix([1, -1]);
// Deux nombres relatifs qui ne sont pas tous les deux positifs
function couple(a, b, c = a, d = b) { let x, y; do { x = rel(a, b); y = rel(c, d); } while (x > 0 && y > 0); return [x, y]; }
const moins = (x) => (x < 0 ? "négatif" : "positif");

const automatismes = [
  () => {
    const [a, b] = couple(2, 15), s = choix([true, false]);
    return q(`Calculer $${par(a)} ${s ? "+" : "-"} ${par(b)}$.`, valeur(s ? a + b : a - b), "somme", s ? `$${par(a)} + ${par(b)} = ${a + b}$.` : `Soustraire $${b}$, c'est ajouter son opposé : $${par(a)} + ${par(-b)} = ${a - b}$.`);
  },
  () => {
    const a = -entier(2, 12), b = entier(2, 12), [x, y] = melanger([a, b]);
    return q(`Calculer $${par(x)} \\times ${par(y)}$.`, valeur(x * y), "produit", `Les facteurs sont de signes contraires : le produit est négatif et vaut $${x * y}$.`);
  },
  () => {
    const a = -entier(2, 12), b = -entier(2, 12);
    return q(`Calculer $${par(a)} \\times ${par(b)}$.`, valeur(a * b), "produit", `Les facteurs sont de même signe : le produit est positif et vaut $${a * b}$.`);
  },
  () => {
    const a = entier(2, 9) / 10, b = entier(2, 9), s = choix([1, -1]);
    return q(`Calculer $(${nb(-a)}) \\times ${par(s * b)}$.`, valeur(Math.round(-a * s * b * 10) / 10), "produit", `$${nb(a)} \\times ${b} = ${nb(a * b)}$ et le produit est ${s > 0 ? "négatif" : "positif"} : $${nb(-a * s * b)}$.`);
  },
  () => {
    const [b, r] = couple(2, 9, 2, 12);
    return q(`Calculer $${par(b * r)} \\div ${par(b)}$.`, valeur(r), "quotient", `$${par(b)} \\times ${par(r)} = ${b * r}$, donc le quotient est $${r}$.`);
  },
  () => {
    const [a, x] = couple(2, 9, 2, 12);
    return q(`Compléter : $${par(a)} \\times \\dots = ${a * x}$.`, valeur(x), "quotient", `On divise : $${par(a * x)} \\div ${par(a)} = ${x}$.`);
  },
  () => {
    const n = entier(3, 9), k = entier(2, n);
    return q(`Un produit de $${n}$ facteurs non nuls contient exactement $${k}$ facteurs négatifs. Il est :`, qcm(["positif", "négatif"], k % 2), "signe", `$${k}$ est un nombre ${k % 2 ? "impair" : "pair"} : le produit est ${k % 2 ? "négatif" : "positif"}.`);
  },
  () => {
    const f = [...couple(1, 4, 2, 5), ...couple(1, 3, 1, 5)], p = f.reduce((a, b) => a * b), k = f.filter((x) => x < 0).length;
    return q(`Calculer $${f.map((x) => par(x)).join(" \\times ")}$.`, valeur(p), "signe", `Il y a $${k}$ facteur${k > 1 ? "s" : ""} négatif${k > 1 ? "s" : ""} : le produit est ${moins(p)}. Il vaut $${p}$.`);
  },
  () => {
    const n = entier(20, 99), p = n % 2;
    return q(`Calculer le produit de $${n}$ facteurs égaux à $-1$.`, valeur(p ? -1 : 1), "signe", `$${n}$ est ${p ? "impair : le produit est $-1$" : "pair : le produit est $1$"}.`);
  },
  () => {
    const a = rel(2, 12), b = rel(2, 6), c = rel(2, 9);
    return q(`Calculer $${a} + ${par(b)} \\times ${par(c)}$.`, valeur(a + b * c), "enchainer", `La multiplication est prioritaire : $${par(b)} \\times ${par(c)} = ${b * c}$, puis $${a} + ${par(b * c)} = ${a + b * c}$.`);
  },
  () => {
    const a = entier(1, 9), b = a + entier(2, 8), c = -entier(2, 6);
    return q(`Calculer $(${a} - ${b}) \\times ${par(c)}$.`, valeur((a - b) * c), "enchainer", `La parenthèse vaut $${a - b}$, puis $${par(a - b)} \\times ${par(c)} = ${(a - b) * c}$.`);
  },
  () => {
    const [e, b, c] = choix([
      ["$-4 \\times (3 + 7)$", "un produit", "La dernière opération est la multiplication."],
      ["$-4 \\times 3 + 7$", "une somme", "La dernière opération est l'addition."],
      ["$(5 - 9) \\div (-2)$", "un quotient", "La dernière opération est la division."],
      ["$6 - 8 \\div (-2)$", "une différence", "La dernière opération est la soustraction."],
    ]);
    return q(`Le calcul ${e} est :`, qcmMelange(b, ...["un produit", "une somme", "un quotient", "une différence"].filter((x) => x !== b)), "vocabulaire", c);
  },
  () => {
    const [e, v, c, k] = choix([
      ["La somme de deux nombres négatifs est positive.", false, "$(-2) + (-3) = -5$. C'est le produit qui est positif.", "somme"],
      ["Le produit de deux nombres négatifs est positif.", true, "Deux facteurs de même signe donnent un produit positif.", "produit"],
      ["Multiplier un nombre par $-1$ donne son opposé.", true, "$(-1) \\times a = -a$.", "produit"],
      ["$\\dfrac{-6}{-2}$ et $\\dfrac{6}{2}$ sont égaux.", true, "Deux nombres de même signe ont un quotient positif : les deux valent $3$.", "quotient"],
      ["$\\dfrac{-8}{2}$ et $\\dfrac{8}{-2}$ sont opposés.", false, "Ils sont égaux : les deux valent $-4$.", "quotient"],
      ["Le carré d'un nombre négatif est négatif.", false, "$(-3) \\times (-3) = 9$.", "signe"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Quatre opérations, deux nombres", () => {
    const [b, r] = couple(2, 6), a = b * r;
    return [`On donne $a = ${a}$ et $b = ${b}$.`, [
      q("Calculer $a + b$.", valeur(a + b), "somme", `$${a} + ${par(b)} = ${a + b}$.`),
      q("Calculer $a - b$.", valeur(a - b), "somme", `$${a} - ${par(b)} = ${a} + ${par(-b)} = ${a - b}$.`),
      q("Calculer $a \\times b$.", valeur(a * b), "produit", `$${par(a)} \\times ${par(b)} = ${a * b}$.`),
      q("Calculer $a \\div b$.", valeur(a / b), "quotient", `$${par(a)} \\div ${par(b)} = ${a / b}$.`),
    ]];
  }),
  exo(1, "Respecter les priorités", () => {
    const a = rel(2, 9), b = entier(2, 6), c = -entier(2, 9), d = entier(2, 6), m = -entier(2, 5);
    return ["Calculer.", [
      q(`$${a} - ${b} \\times ${par(c)}$`, valeur(a - b * c), "enchainer", `$${b} \\times ${par(c)} = ${b * c}$, puis $${a} - ${par(b * c)} = ${a - b * c}$.`),
      q(`$(${c} + ${d}) \\times ${b}$`, valeur((c + d) * b), "enchainer", `$${c} + ${d} = ${c + d}$, puis $${par(c + d)} \\times ${b} = ${(c + d) * b}$.`),
      q(`$${m * d} \\div ${d} + ${par(c)}$`, valeur(m + c), "enchainer", `$${m * d} \\div ${d} = ${m}$, puis $${m} + ${par(c)} = ${m + c}$.`),
    ]];
  }),
  exo(2, "Un programme de calcul", () => {
    const k = -entier(2, 5), b = entier(3, 12), x = entier(2, 7), y = -entier(2, 7), z = rel(1, 6), r = z * k + b;
    return [`Programme : choisir un nombre, le multiplier par $${k}$, puis ajouter $${b}$.`, [
      q(`Quel résultat obtient-on avec $${x}$ ?`, valeur(x * k + b), "enchainer", `$${x} \\times (${k}) + ${b} = ${x * k} + ${b} = ${x * k + b}$.`),
      q(`Quel résultat obtient-on avec $${y}$ ?`, valeur(y * k + b), "enchainer", `$${par(y)} \\times (${k}) + ${b} = ${y * k} + ${b} = ${y * k + b}$.`),
      q(`On obtient $${r}$. Quel était le nombre de départ ?`, valeur(z), "quotient", `On remonte : $${r} - ${b} = ${r - b}$, puis $${par(r - b)} \\div (${k}) = ${z}$.`),
    ]];
  }),
  exo(2, "Traduire une phrase", () => {
    const a = -entier(2, 6), b = entier(1, 6), c = -entier(b + 1, 12);
    return ["Choisir le bon calcul, puis l'effectuer.", [
      q(`Le produit de $${a}$ par la somme de $${b}$ et de $${c}$ s'écrit :`, qcmMelange(`$${a} \\times \\left[${b} + (${c})\\right]$`, `$${a} \\times ${b} + (${c})$`, `$${a} + ${b} \\times (${c})$`), "vocabulaire", "C'est un produit dont l'un des facteurs est une somme : il faut des crochets."),
      q("Calculer sa valeur.", valeur(a * (b + c)), "enchainer", `$${b} + (${c}) = ${b + c}$, puis $${a} \\times (${b + c}) = ${a * (b + c)}$.`),
      q(`Calculer la somme du produit de $${a}$ par $${b}$ et de $${c}$.`, valeur(a * b + c), "vocabulaire", `$${a} \\times ${b} + (${c}) = ${a * b} + (${c}) = ${a * b + c}$.`),
    ]];
  }),
  exo(3, "Températures en altitude", () => {
    const t = entier(6, 18), n = entier(2, 3), d = choix([5, 6, 6.5]), m = entier(n + 1, 5), T = t - m * d;
    return [`Au pied d'une montagne, il fait $${t}$ °C. La température varie de $${nb(-d)}$ °C chaque fois que l'on monte de $1\\,000$ m.`, [
      q(`Variation de température, en °C, si on monte de $${n}\\,000$ m (avec son signe) :`, valeur(-n * d), "produit", `$${n} \\times (${nb(-d)}) = ${nb(-n * d)}$.`),
      q("Quelle température fait-il alors, en °C ?", valeur(t - n * d), "somme", `$${t} + (${nb(-n * d)}) = ${nb(t - n * d)}$.`),
      q(`À quelle hauteur au-dessus du point de départ, en m, fait-il $${nb(T)}$ °C ?`, valeur(m * 1000), "quotient", `La variation est $${nb(T)} - ${t} = ${nb(T - t)}$ et $(${nb(T - t)}) \\div (${nb(-d)}) = ${m}$ : on est monté de $${m} \\times 1\\,000 = ${m}\\,000$ m.`),
    ]];
  }),
  exo(3, "Le questionnaire", () => {
    const g = entier(3, 5), p = entier(1, 2), n = 20, b = entier(8, 13), m = entier(3, 6);
    return [`Un questionnaire a $${n}$ questions. Une bonne réponse rapporte $${g}$ points, une mauvaise compte $-${p}$ point${p > 1 ? "s" : ""} et une absence de réponse $0$.`, [
      q(`Inès a $${b}$ bonnes réponses et $${m}$ mauvaises. Quel est son score ?`, valeur(b * g - m * p), "enchainer", `$${b} \\times ${g} + ${m} \\times (-${p}) = ${b * g} - ${m * p} = ${b * g - m * p}$.`),
      q("Quel est le score le plus bas possible ?", valeur(-n * p), "produit", `Avec $${n}$ mauvaises réponses : $${n} \\times (-${p}) = ${-n * p}$.`),
      q(`Malo a répondu à toutes les questions, avec $${b}$ bonnes réponses. Quel est son score ?`, valeur(b * g - (n - b) * p), "enchainer", `Il a $${n - b}$ mauvaises réponses : $${b * g} - ${(n - b) * p} = ${b * g - (n - b) * p}$.`),
    ]];
  }),
  exo(4, "Un quotient à calculer", () => {
    const d = -entier(2, 5), b = entier(2, 5), e = entier(1, 6);
    let r, a, N, c;
    do { r = rel(2, 7); a = rel(2, 6); N = d * r; c = N - a * b; } while (c === 0);
    return [`On donne $A = \\dfrac{${c} + ${par(a)} \\times ${b}}{${e} - ${e - d}}$.`, [
      q("Calculer le numérateur.", valeur(N), "enchainer", `$${par(a)} \\times ${b} = ${a * b}$, puis $${c} + ${par(a * b)} = ${N}$.`),
      q("Calculer le dénominateur.", valeur(d), "somme", `$${e} - ${e - d} = ${d}$.`),
      q("Calculer $A$.", valeur(r), "quotient", `$\\dfrac{${N}}{${d}} = ${r}$.`),
    ]];
  }),
  exo(4, "Jouer avec les signes", () => {
    const [a, b, c] = choix([[1, -1, -1], [-1, 1, 1], [-1, -1, 1], [1, -1, 1], [1, 1, -1]]), s = (x) => qcm(["positif", "négatif"], x > 0 ? 0 : 1);
    return [`$a$ est ${moins(a)}, $b$ est ${moins(b)} et $c$ est ${moins(c)}. Tous sont non nuls. Donner le signe de chaque nombre.`, [
      q("$a \\times b$", s(a * b), "signe", `${a === b ? "Même signe" : "Signes contraires"} : le produit est ${moins(a * b)}.`),
      q("$a \\times b \\times c$", s(a * b * c), "signe", `$a \\times b$ est ${moins(a * b)} et $c$ est ${moins(c)} : le produit est ${moins(a * b * c)}.`),
      q("$a \\times b \\times b$", s(a), "signe", `$b \\times b$ est toujours positif : le produit a le signe de $a$, il est ${moins(a)}.`),
      q("$\\dfrac{-a}{c}$", s(-a * c), "quotient", `$-a$ est ${moins(-a)} et $c$ est ${moins(c)} : le quotient est ${moins(-a * c)}.`),
    ]];
  }),
  exo(5, "Combien de bonnes réponses ?", () => {
    const g = entier(3, 5), p = entier(1, 3), n = choix([20, 25, 30]), b = entier(5, n - 6), S = b * g - (n - b) * p;
    return [`À un jeu de $${n}$ questions, une bonne réponse rapporte $${g}$ points et une mauvaise compte $-${p}$ point${p > 1 ? "s" : ""}. Zoé a répondu à toutes les questions et a un score de $${S}$.`, [
      q("Quel serait le score avec uniquement des mauvaises réponses ?", valeur(-n * p), "produit", `$${n} \\times (-${p}) = ${-n * p}$.`),
      q("De combien de points le score augmente-t-il quand on remplace une mauvaise réponse par une bonne ?", valeur(g + p), "somme", `$${g} - (-${p}) = ${g + p}$.`),
      q("Combien Zoé a-t-elle de bonnes réponses ?", valeur(b), "enchainer", `L'écart est $${S} - (${-n * p}) = ${S + n * p}$ et $${S + n * p} \\div ${g + p} = ${b}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
