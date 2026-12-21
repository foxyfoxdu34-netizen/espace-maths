// Banque d'exercices interactifs : Seconde, Notion de fonction (programmation Python).
import { entier, entierNonNul, choix, nb, texFrac, valeur, fraction, qcm, qcmMelange, vraiFaux } from "../outils.js";

const competences = {
  definir: { libelle: "Définir une fonction (def, return)", partie: "Cours", titre: "1. Définir une fonction" },
  appel: { libelle: "Calculer la valeur renvoyée par un appel", partie: "Fiches méthodes", titre: "Calculer la valeur renvoyée par un appel" },
  plusieurs: { libelle: "Fonctions à plusieurs arguments", partie: "Cours", titre: "3. Fonctions à plusieurs arguments" },
  imbriquee: { libelle: "Fonction appelée dans une autre fonction", partie: "Cours", titre: "4. Fonction dans une autre fonction" },
  aleatoire: { libelle: "Fonction renvoyant un nombre aléatoire, simulation", partie: "Cours", titre: "5. Fonction renvoyant un nombre aléatoire" },
  ecrire: { libelle: "Écrire une fonction", partie: "Fiches méthodes", titre: "Écrire une fonction" },
  moyenne: { libelle: "Moyenne et écart type par programme", partie: "Fiches méthodes", titre: "Calculer une moyenne et un écart type sans liste" },
};

const code = (l) => "\n\n```python\n" + l.join("\n") + "\n```\n\n";
const sg = (b) => (b < 0 ? `- ${-b}` : `+ ${b}`);
const py = (x) => String(x);

const automatismes = [
  () => {
    const a = entierNonNul(-5, 5), b = entier(-9, 9), x = entier(-5, 5);
    return { texte: `Que renvoie \`f(${x})\` ?${code(["def f(x):", `    return ${a} * x ${sg(b)}`])}`, reponse: valeur(a * x + b), competence: "appel", correction: `$${a} \\times ${x < 0 ? `(${x})` : x} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${a * x + b}$.` };
  },
  () => {
    const a = entier(1, 4), b = entier(-5, 5), c = entier(-6, 6), x = entier(-4, 4);
    return { texte: `Que renvoie \`g(${x})\` ?${code(["def g(x):", `    return ${a} * x ** 2 ${sg(b)} * x ${sg(c)}`])}`, reponse: valeur(a * x * x + b * x + c), competence: "appel", correction: `\`**\` est la puissance : $${a} \\times ${x < 0 ? `(${x})` : x}^2 + ${b < 0 ? `(${b})` : b} \\times ${x < 0 ? `(${x})` : x} + ${c < 0 ? `(${c})` : c} = ${a * x * x + b * x + c}$.` };
  },
  () => {
    const a = entier(1, 20), b = entier(1, 20);
    return { texte: `Que renvoie \`m(${a}, ${b})\` ?${code(["def m(a, b):", "    if a > b:", "        return a", "    return b"])}`, reponse: valeur(Math.max(a, b)), competence: "plusieurs", correction: `La fonction renvoie le plus grand des deux nombres : $${Math.max(a, b)}$.` };
  },
  () => {
    const L = entier(2, 15), l = entier(1, 10);
    return { texte: `Que renvoie \`perimetre(${L}, ${l})\` ?${code(["def perimetre(longueur, largeur):", "    return 2 * (longueur + largeur)"])}`, reponse: valeur(2 * (L + l)), competence: "plusieurs", correction: `$2 \\times (${L} + ${l}) = ${2 * (L + l)}$.` };
  },
  () => {
    const a = entier(2, 5), b = entier(-5, 5), x = entier(-4, 4);
    const f = (t) => a * t + b, g = (t) => t * t;
    const [nom, r, c] = choix([["g(f(" + x + "))", g(f(x)), `f(${x}) = ${f(x)}$ puis $g(${f(x)}) = ${g(f(x))}`], ["f(g(" + x + "))", f(g(x)), `g(${x}) = ${g(x)}$ puis $f(${g(x)}) = ${f(g(x))}`]]);
    return { texte: `Que renvoie \`${nom}\` ?${code(["def f(x):", `    return ${a} * x ${sg(b)}`, "", "def g(x):", "    return x * x"])}`, reponse: valeur(r), competence: "imbriquee", correction: `On calcule de l'intérieur vers l'extérieur : $${c}$.` };
  },
  () => {
    const n = entier(2, 6);
    return { texte: `Combien d'arguments la fonction suivante attend-elle ?${code([`def h(${["a", "b", "c", "d", "e", "f"].slice(0, n).join(", ")}):`, `    return ${["a", "b", "c", "d", "e", "f"].slice(0, n).join(" + ")}`])}`, reponse: valeur(n), competence: "definir", correction: `Les arguments sont listés entre parenthèses après le nom : $${n}$.` };
  },
  () => {
    const [ex, rep, c] = choix([
      ["randint(1, 6)", qcm(["un entier entre 1 et 6 (inclus)", "un réel entre 1 et 6", "un entier entre 1 et 5"], 0), "`randint(a, b)` renvoie un entier aléatoire de $a$ à $b$, bornes incluses."],
      ["random()", qcm(["un réel de [0 ; 1[", "un entier 0 ou 1", "un réel de [0 ; 1]"], 0), "`random()` renvoie un réel uniforme dans $[0\\,;1[$."],
      ["randint(0, 1)", qcm(["0 ou 1", "un réel entre 0 et 1", "toujours 0"], 0), "Les deux bornes sont incluses."],
    ]);
    return { texte: `\`${ex}\` (module \`random\`) renvoie :`, reponse: rep, competence: "aleatoire", correction: c };
  },
  () => {
    const s = choix([0.2, 0.3, 0.4, 0.6, 0.75]);
    return { texte: `Probabilité que \`piece()\` renvoie \`1\` :${code(["from random import random", "def piece():", `    if random() < ${s}:`, "        return 1", "    return 0"])}`, reponse: valeur(s), competence: "aleatoire", correction: `$P(\\text{random()} < ${nb(s)}) = ${nb(s)}$.` };
  },
  () => {
    const [e, v, c] = choix([
      ["Une fonction Python peut ne pas avoir d'argument.", true, "Par exemple `def de(): return randint(1, 6)`."],
      ["Les instructions écrites après `return` dans le même bloc sont exécutées.", false, "`return` termine l'exécution de la fonction."],
      ["Définir une fonction avec `def` l'exécute immédiatement.", false, "La définition ne fait rien tant que la fonction n'est pas appelée."],
      ["Une fonction peut appeler une autre fonction.", true, "C'est même conseillé pour découper un programme."],
    ]);
    return { texte: `Vrai ou faux : ${e}`, reponse: vraiFaux(v), competence: "definir", correction: c };
  },
  () => {
    const n = entier(3, 6), a = entier(1, 3);
    let s = 0; for (let k = 1; k <= n; k++) s += k ** a;
    return { texte: `Que renvoie \`somme(${n})\` ?${code(["def somme(n):", "    s = 0", "    for k in range(1, n + 1):", `        s = s + k${a === 1 ? "" : " ** " + a}`, "    return s"])}`, reponse: valeur(s), competence: "appel", correction: `$${Array.from({ length: n }, (_, i) => (a === 1 ? i + 1 : `${i + 1}^${a}`)).join(" + ")} = ${s}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entier(2, 5), b = entier(-6, 6);
    return {
      titre: "Une fonction affine en Python",
      enonce: `${code(["def f(x):", `    return ${a} * x ${sg(b)}`])}`,
      questions: [
        { texte: "`f(0)` renvoie :", reponse: valeur(b), competence: "appel", correction: `$${b}$.` },
        { texte: "`f(-2)` renvoie :", reponse: valeur(-2 * a + b), competence: "appel", correction: `$${a} \\times (-2) ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${-2 * a + b}$.` },
        { texte: "`f(f(1))` renvoie :", reponse: valeur(a * (a + b) + b), competence: "imbriquee", correction: `$f(1) = ${a + b}$ puis $f(${a + b}) = ${a * (a + b) + b}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const t = entier(5, 30);
    return {
      titre: "Conversion de températures",
      enonce: `${code(["def fahrenheit(c):", "    return 1.8 * c + 32"])}`,
      questions: [
        { texte: `\`fahrenheit(${t})\` renvoie :`, reponse: valeur(1.8 * t + 32), competence: "appel", correction: `$1{,}8 \\times ${t} + 32 = ${nb(1.8 * t + 32)}$.` },
        { texte: "`fahrenheit(-40)` renvoie :", reponse: valeur(-40), competence: "appel", correction: "$1{,}8 \\times (-40) + 32 = -40$." },
        { texte: "La fonction réciproque `celsius(f)` doit renvoyer :", reponse: qcmMelange("`(f - 32) / 1.8`", "`f / 1.8 - 32`", "`1.8 * f - 32`"), competence: "ecrire", correction: "$f = 1{,}8c + 32 \\iff c = \\dfrac{f - 32}{1{,}8}$." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(1, 30), b = entier(1, 30), c = entier(1, 30);
    return {
      titre: "Le plus grand de trois nombres",
      enonce: `${code(["def max2(a, b):", "    if a > b:", "        return a", "    return b", "", "def max3(a, b, c):", "    return max2(max2(a, b), c)"])}`,
      questions: [
        { texte: `\`max2(${a}, ${b})\` renvoie :`, reponse: valeur(Math.max(a, b)), competence: "plusieurs", correction: `$${Math.max(a, b)}$.` },
        { texte: `\`max3(${a}, ${b}, ${c})\` renvoie :`, reponse: valeur(Math.max(a, b, c)), competence: "imbriquee", correction: `$\\max(${Math.max(a, b)}\\,;${c}) = ${Math.max(a, b, c)}$.` },
        { texte: "Combien de fois `max2` est-elle appelée lors d'un appel à `max3` ?", reponse: valeur(2), competence: "imbriquee", correction: "Une fois pour `a, b`, une fois pour le résultat et `c`." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const xa = entier(-5, 5), ya = entier(-5, 5), xb = entier(-5, 5), yb = entier(-5, 5);
    return {
      titre: "Milieu et distance",
      enonce: `${code(["from math import sqrt", "def milieu(xa, ya, xb, yb):", "    return (xa + xb) / 2, (ya + yb) / 2", "", "def distance(xa, ya, xb, yb):", "    return sqrt((xb - xa) ** 2 + (yb - ya) ** 2)"])}`,
      questions: [
        { texte: `Première valeur renvoyée par \`milieu(${xa}, ${ya}, ${xb}, ${yb})\` :`, reponse: valeur((xa + xb) / 2), competence: "plusieurs", correction: `$\\dfrac{${xa} + ${xb < 0 ? `(${xb})` : xb}}{2} = ${nb((xa + xb) / 2)}$.` },
        { texte: `Carré de la valeur renvoyée par \`distance(${xa}, ${ya}, ${xb}, ${yb})\` :`, reponse: valeur((xb - xa) ** 2 + (yb - ya) ** 2), competence: "plusieurs", correction: `$${(xb - xa) ** 2} + ${(yb - ya) ** 2} = ${(xb - xa) ** 2 + (yb - ya) ** 2}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const n = entier(3, 7), x = entier(2, 3);
    return {
      titre: "Puissance par une boucle",
      enonce: `${code(["def puissance(x, n):", "    p = 1", "    for i in range(n):", "        p = p * x", "    return p"])}`,
      questions: [
        { texte: `\`puissance(${x}, ${n})\` renvoie :`, reponse: valeur(x ** n), competence: "appel", correction: `On multiplie $${n}$ fois par $${x}$ : $${x}^{${n}} = ${x ** n}$.` },
        { texte: "`puissance(5, 0)` renvoie :", reponse: valeur(1), competence: "appel", correction: "La boucle ne tourne pas : `p` reste égal à $1$." },
        { texte: "Nombre de multiplications effectuées par `puissance(" + x + ", " + n + ")` :", reponse: valeur(n), competence: "definir", correction: `Une par tour de boucle : $${n}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const f = choix([4, 6, 8, 10, 12]), k = entier(1, f);
    return {
      titre: "Simuler un dé",
      enonce: `${code(["from random import randint", "def de():", `    return randint(1, ${f})`, "", "def frequence(n):", "    c = 0", "    for i in range(n):", `        if de() == ${k}:`, "            c = c + 1", "    return c / n"])}`,
      questions: [
        { texte: `Probabilité que \`de()\` renvoie $${k}$ :`, reponse: fraction(1, f), competence: "aleatoire", correction: `Dé équilibré à $${f}$ faces : $\\dfrac{1}{${f}}$.` },
        { texte: "Pour `n` très grand, `frequence(n)` est proche de (au centième) :", reponse: { type: "expr", attendu: `(${1 / f})`, tex: nb(Math.round(100 / f) / 100), tol: 0.0051 / 1 }, competence: "aleatoire", correction: `Loi des grands nombres : environ $\\dfrac{1}{${f}} \\approx ${nb(Math.round(100 / f) / 100)}$.` },
        { texte: "La fonction `frequence` appelle `de` combien de fois ?", reponse: qcmMelange("`n` fois", "une fois", `${f} fois`), competence: "imbriquee", correction: "Une fois par tour de boucle." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const v = [entier(5, 15), entier(5, 15), entier(5, 15), entier(5, 15)];
    const n = v.length, m = v.reduce((a, b) => a + b, 0) / n, s2 = v.reduce((a, b) => a + b * b, 0) / n - m * m;
    return {
      titre: "Moyenne et variance sans liste",
      enonce: `On saisit successivement les valeurs $${v.join("$, $")}$ dans le programme :${code(["def stats(n):", "    s = 0", "    s2 = 0", "    for i in range(n):", "        x = float(input())", "        s = s + x", "        s2 = s2 + x ** 2", "    m = s / n", "    return m, s2 / n - m ** 2", "", `stats(${n})`])}`,
      questions: [
        { texte: "Valeur finale de `s` :", reponse: valeur(v.reduce((a, b) => a + b, 0)), competence: "moyenne", correction: `$${v.join(" + ")} = ${v.reduce((a, b) => a + b, 0)}$.` },
        { texte: "Valeur finale de `s2` :", reponse: valeur(v.reduce((a, b) => a + b * b, 0)), competence: "moyenne", correction: `$${v.map((x) => x + "^2").join(" + ")} = ${v.reduce((a, b) => a + b * b, 0)}$.` },
        { texte: "Moyenne renvoyée :", reponse: valeur(m), competence: "moyenne", correction: `$\\dfrac{${v.reduce((a, b) => a + b, 0)}}{${n}} = ${nb(m)}$.` },
        { texte: "Variance renvoyée :", reponse: valeur(Math.round(s2 * 1e6) / 1e6), competence: "moyenne", correction: `$\\dfrac{${v.reduce((a, b) => a + b * b, 0)}}{${n}} - ${nb(m)}^2 = ${nb(Math.round(s2 * 1e6) / 1e6)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entier(1, 4), b = entier(-5, 5), c = entier(-8, 8);
    const d = b * b - 4 * a * c;
    return {
      titre: "Écrire une fonction : discriminant",
      enonce: `On veut une fonction \`nb_solutions(a, b, c)\` qui renvoie le nombre de solutions réelles de $ax^2 + bx + c = 0$ ($a \\neq 0$).`,
      questions: [
        { texte: "La première instruction du corps doit calculer :", reponse: qcmMelange("`d = b ** 2 - 4 * a * c`", "`d = b ** 2 + 4 * a * c`", "`d = b * 2 - 4 * a * c`"), competence: "ecrire", correction: "Le discriminant $\\Delta = b^2 - 4ac$." },
        { texte: `\`nb_solutions(${a}, ${b}, ${c})\` doit renvoyer :`, reponse: valeur(d > 0 ? 2 : d === 0 ? 1 : 0), competence: "appel", correction: `$\\Delta = ${d}$ ${d > 0 ? "$> 0$ : 2 solutions" : d === 0 ? ": 1 solution" : "$< 0$ : aucune solution"}.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const n = entier(4, 7);
    const fib = [1, 1]; for (let i = 2; i <= n; i++) fib.push(fib[i - 1] + fib[i - 2]);
    return {
      titre: "Fonction et boucle : Fibonacci",
      enonce: `${code(["def fibo(n):", "    a = 1", "    b = 1", "    for i in range(n - 1):", "        a, b = b, a + b", "    return b"])}`,
      questions: [
        { texte: "`fibo(1)` renvoie :", reponse: valeur(1), competence: "appel", correction: "La boucle ne tourne pas." },
        { texte: "`fibo(3)` renvoie :", reponse: valeur(3), competence: "appel", correction: "$(a, b)$ : $(1, 1) \\to (1, 2) \\to (2, 3)$." },
        { texte: `\`fibo(${n})\` renvoie :`, reponse: valeur(fib[n]), competence: "appel", correction: `Suite $1, 1, 2, 3, 5, 8, \\dots$ : $${fib[n]}$.` },
        { texte: "Que fait `a, b = b, a + b` ?", reponse: qcmMelange("met à jour `a` et `b` en même temps", "met d'abord à jour `a`, puis `b` avec le nouveau `a`", "provoque une erreur"), competence: "definir", correction: "Affectation simultanée : les deux valeurs de droite sont calculées avant d'être rangées." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
