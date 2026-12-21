// Banque d'exercices interactifs : Seconde, Variables et instructions élémentaires (Python).
import { entier, entierNonNul, choix, nb, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";

const competences = {
  types: { libelle: "Variables et types (int, float, str, bool)", partie: "Cours", titre: "1. Variables et types" },
  affectation: { libelle: "Affectation", partie: "Cours", titre: "2. Affectation" },
  sequence: { libelle: "Séquence d'instructions, tableau de suivi", partie: "Fiches méthodes", titre: "Faire un tableau de suivi" },
  conditionnelle: { libelle: "Instruction conditionnelle if / elif / else", partie: "Cours", titre: "4. Instruction conditionnelle" },
  pour: { libelle: "Boucle bornée for", partie: "Cours", titre: "5. Boucle bornée (for)" },
  tantque: { libelle: "Boucle non bornée while", partie: "Cours", titre: "6. Boucle non bornée (while)" },
  seuil: { libelle: "Programmer une recherche de seuil", partie: "Fiches méthodes", titre: "Programmer une recherche de seuil" },
};

const code = (l) => "\n\n```python\n" + l.join("\n") + "\n```\n\n";
const sg = (b) => (b < 0 ? `- ${-b}` : `+ ${b}`);
const range = (a, b, p = 1) => { const r = []; for (let k = a; p > 0 ? k < b : k > b; k += p) r.push(k); return r; };

const automatismes = [
  () => {
    const a = entier(1, 9), b = entier(1, 9), c = entierNonNul(-5, 5);
    return { texte: `Que vaut \`a\` à la fin ?${code([`a = ${a}`, `b = ${b}`, `a = a + b`, `a = a * 2 ${sg(c)}`])}`, reponse: valeur((a + b) * 2 + c), competence: "affectation", correction: `\`a\` devient $${a} + ${b} = ${a + b}$, puis $${a + b} \\times 2 ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${(a + b) * 2 + c}$.` };
  },
  () => {
    const a = entier(1, 9), b = entier(10, 20);
    return { texte: `Que vaut \`b\` à la fin ?${code([`a = ${a}`, `b = ${b}`, "c = a", "a = b", "b = c"])}`, reponse: valeur(a), competence: "affectation", correction: `Les trois lignes échangent \`a\` et \`b\` : \`b\` vaut $${a}$.` };
  },
  () => {
    const [v, t] = choix([["7", 0], ["7.0", 1], ['"7"', 2], ["3 < 2", 3], ["10 / 2", 1], ["10 // 3", 0], ["2 ** 3", 0], ['"bon" + "jour"', 2], ["4 == 4", 3]]);
    return { texte: `Quel est le type de la valeur \`${v}\` en Python ?`, reponse: qcm(["`int`", "`float`", "`str`", "`bool`"], t), competence: "types", correction: `\`${v}\` est de type \`${["int", "float", "str", "bool"][t]}\`.${v === "10 / 2" ? " La division `/` donne toujours un flottant (`5.0`)." : ""}` };
  },
  () => {
    const a = entier(10, 60), b = entier(2, 9);
    const [op, r, c] = choix([["//", Math.floor(a / b), "quotient entier"], ["%", a % b, "reste de la division euclidienne"]]);
    return { texte: `Que vaut \`${a} ${op} ${b}\` en Python ?`, reponse: valeur(r), competence: "types", correction: `\`${op}\` donne le ${c} : $${a} = ${b} \\times ${Math.floor(a / b)} + ${a % b}$, d'où $${r}$.` };
  },
  () => {
    const x = entier(-10, 10), s = entier(-3, 5);
    const r = x > s ? 2 * x : x < s ? -x : 0;
    return { texte: `Qu'affiche ce programme ?${code([`x = ${x}`, `if x > ${s}:`, "    y = 2 * x", `elif x < ${s}:`, "    y = -x", "else:", "    y = 0", "print(y)"])}`, reponse: valeur(r), competence: "conditionnelle", correction: `$${x} ${x > s ? ">" : x < s ? "<" : "="} ${s}$ : ${x > s ? `$y = 2 \\times ${x} = ${r}$` : x < s ? `$y = -(${x}) = ${r}$` : "$y = 0$"}.` };
  },
  () => {
    const n = entier(3, 8), a = entier(1, 4);
    const s = range(1, n + 1).reduce((t, k) => t + a * k, 0);
    return { texte: `Que vaut \`s\` à la fin ?${code(["s = 0", `for k in range(1, ${n + 1}):`, `    s = s + ${a === 1 ? "" : a + " * "}k`])}`, reponse: valeur(s), competence: "pour", correction: `$k$ va de $1$ à $${n}$ : $s = ${a === 1 ? "" : a + " \\times ("}1 + 2 + \\dots + ${n}${a === 1 ? "" : ")"} = ${s}$.` };
  },
  () => {
    const [a, b, p] = choix([[0, entier(4, 12), 1], [entier(1, 5), entier(10, 20), entier(2, 4)], [entier(10, 20), 0, -choix([2, 3])]]);
    const r = range(a, b, p);
    return { texte: `Combien de fois la boucle \`for i in range(${a}, ${b}${p === 1 ? "" : ", " + p})\` est-elle exécutée ?`, reponse: valeur(r.length), competence: "pour", correction: `Valeurs prises par \`i\` : $${r.join(" ; ") || "aucune"}$ (borne de fin exclue) : $${r.length}$ tours.` };
  },
  () => {
    const u0 = entier(1, 5), q = choix([2, 3]), S = choix([50, 100, 200, 500, 1000]);
    let u = u0, n = 0; while (u < S) { u *= q; n++; }
    return { texte: `Qu'affiche ce programme ?${code([`u = ${u0}`, "n = 0", `while u < ${S}:`, `    u = u * ${q}`, "    n = n + 1", "print(n)"])}`, reponse: valeur(n), competence: "seuil", correction: `\`u\` prend les valeurs $${Array.from({ length: n + 1 }, (_, i) => u0 * q ** i).join(" ; ")}$ ; on s'arrête dès que \`u\` $\\geqslant ${S}$, après $${n}$ tours.` };
  },
  () => {
    const a = entier(50, 200), b = entier(3, 15);
    let x = a, n = 0; while (x > 0) { x -= b; n++; }
    return { texte: `Combien de tours fait la boucle ?${code([`x = ${a}`, "while x > 0:", `    x = x - ${b}`])}`, reponse: valeur(n), competence: "tantque", correction: `On retire $${b}$ tant que \`x\` est strictement positif : $${n}$ tours (\`x\` finit à $${x}$).` };
  },
  () => {
    const x = entier(-10, 20);
    const ok = x % 2 === 0 && x > 0;
    return { texte: `Que vaut la condition \`x % 2 == 0 and x > 0\` pour \`x = ${x}\` ?`, reponse: qcm(["`True`", "`False`"], ok ? 0 : 1), competence: "conditionnelle", correction: `\`${x} % 2\` vaut $${((x % 2) + 2) % 2}$ et $${x} ${x > 0 ? ">" : "\\leqslant"} 0$ : ${ok ? "les deux sont vraies" : "au moins une est fausse"}.` };
  },
  () => {
    const n = entier(3, 6);
    let p = 1; for (let k = 1; k <= n; k++) p *= k;
    return { texte: `Que vaut \`p\` à la fin ?${code(["p = 1", `for k in range(1, ${n + 1}):`, "    p = p * k"])}`, reponse: valeur(p), competence: "pour", correction: `$p = 1 \\times 2 \\times \\dots \\times ${n} = ${p}$.` };
  },
  () => {
    const [e, v, c, comp] = choix([
      ["L'instruction `x = x + 1` est une équation sans solution.", false, "C'est une affectation : on calcule `x + 1` puis on range le résultat dans `x`.", "affectation"],
      ["Une boucle `while` peut ne jamais s'exécuter.", true, "Si la condition est fausse dès le départ, le bloc est sauté.", "tantque"],
      ["`range(5)` contient le nombre 5.", false, "`range(5)` donne 0, 1, 2, 3, 4.", "pour"],
      ["En Python, `=` sert à tester une égalité.", false, "Le test d'égalité s'écrit `==` ; `=` est l'affectation.", "conditionnelle"],
      ["Une boucle `while` dont la condition reste toujours vraie ne s'arrête jamais.", true, "C'est une boucle infinie.", "tantque"],
    ]);
    return { texte: `Vrai ou faux : ${e}`, reponse: vraiFaux(v), competence: comp, correction: c };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entier(2, 9), b = entier(2, 9);
    return {
      titre: "Tableau de suivi",
      enonce: `On exécute :${code([`a = ${a}`, `b = ${b}`, "a = a + b", "b = a - b", "a = a - b"])}`,
      questions: [
        { texte: "Valeur de `a` après la ligne 3 :", reponse: valeur(a + b), competence: "sequence", correction: `$${a} + ${b} = ${a + b}$.` },
        { texte: "Valeur de `b` après la ligne 4 :", reponse: valeur(a), competence: "sequence", correction: `$${a + b} - ${b} = ${a}$.` },
        { texte: "Valeur finale de `a` :", reponse: valeur(b), competence: "sequence", correction: `$${a + b} - ${a} = ${b}$ : le programme a échangé \`a\` et \`b\`.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const p = entier(10, 40);
    const tarif = (age) => (age < 12 ? p / 2 : age >= 65 ? p - 5 : p);
    const ages = [entier(3, 11), entier(12, 64), entier(65, 90)];
    return {
      titre: "Tarifs selon l'âge",
      enonce: `${code(["def prix(age):", "    if age < 12:", `        return ${p} / 2`, "    elif age >= 65:", `        return ${p} - 5`, "    else:", `        return ${p}`])}On appelle cette fonction pour différents âges.`,
      questions: ages.map((a) => ({ texte: `\`prix(${a})\` renvoie :`, reponse: valeur(tarif(a)), competence: "conditionnelle", correction: `$${a}$ ${a < 12 ? "< 12" : a >= 65 ? "\\geqslant 65" : "est entre 12 et 64"} : $${nb(tarif(a))}$.` })),
    };
  } },
  { niveau: 2, creer() {
    const n = entier(4, 8);
    const L = range(0, n).map((k) => 2 * k + 1);
    return {
      titre: "Somme des premiers impairs",
      enonce: `${code(["s = 0", `for k in range(${n}):`, "    s = s + 2 * k + 1", "print(s)"])}`,
      questions: [
        { texte: "Nombre de tours de boucle :", reponse: valeur(n), competence: "pour", correction: `\`k\` va de $0$ à $${n - 1}$.` },
        { texte: "Dernier nombre ajouté à `s` :", reponse: valeur(2 * n - 1), competence: "pour", correction: `Pour $k = ${n - 1}$ : $2 \\times ${n - 1} + 1 = ${2 * n - 1}$.` },
        { texte: "Valeur affichée :", reponse: valeur(n * n), competence: "pour", correction: `$${L.join(" + ")} = ${n * n}$ (la somme des $n$ premiers impairs vaut $n^2$).` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const c = choix([1000, 1500, 2000]), t = choix([2, 3, 4, 5]), cible = c * 2;
    let x = c, n = 0; while (x < cible) { x = x * (1 + t / 100); n++; }
    return {
      titre: "Doubler un capital",
      enonce: `Un capital de $${c}$ € est placé à $${t}\\,\\%$ par an.${code([`c = ${c}`, "n = 0", `while c < ${cible}:`, `    c = c * ${nb(1 + t / 100).replace("{,}", ".")}`, "    n = n + 1", "print(n)"])}`,
      questions: [
        { texte: "Par quel nombre `c` est-il multiplié à chaque tour ?", reponse: valeur(1 + t / 100), competence: "seuil", correction: `Une hausse de $${t}\\,\\%$ : coefficient $${nb(1 + t / 100)}$.` },
        { texte: "Valeur affichée :", reponse: valeur(n), competence: "seuil", correction: `On compte les années jusqu'à dépasser $${cible}$ € : $${n}$ ans.` },
        { texte: "Cette boucle est une boucle :", reponse: qcm(["non bornée", "bornée"], 0), competence: "tantque", correction: "On ne connaît pas à l'avance le nombre de tours : boucle `while`." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entier(20, 99), b = entier(2, 9);
    let q = 0, r = a; while (r >= b) { r -= b; q++; }
    return {
      titre: "Division par soustractions",
      enonce: `${code([`a = ${a}`, `b = ${b}`, "q = 0", "while a >= b:", "    a = a - b", "    q = q + 1", "print(q, a)"])}`,
      questions: [
        { texte: "Première valeur affichée (`q`) :", reponse: valeur(q), competence: "tantque", correction: `On retire $${b}$ autant de fois que possible : $${q}$ fois.` },
        { texte: "Seconde valeur affichée (`a`) :", reponse: valeur(r), competence: "tantque", correction: `Il reste $${r}$ : $${a} = ${b} \\times ${q} + ${r}$.` },
        { texte: "Expression Python donnant directement `q` :", reponse: qcmMelange(`\`${a} // ${b}\``, `\`${a} / ${b}\``, `\`${a} % ${b}\``), competence: "types", correction: "`//` donne le quotient entier." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const f = (n) => (n % 2 === 0 ? n / 2 : 3 * n + 1);
    let x, n, k, v;
    do { x = entier(2, 30); n = x; k = 0; v = [n]; while (n !== 1) { n = f(n); v.push(n); k++; } } while (k > 20);
    return {
      titre: "Suite de Syracuse",
      enonce: `${code([`n = ${x}`, "k = 0", "while n != 1:", "    if n % 2 == 0:", "        n = n // 2", "    else:", "        n = 3 * n + 1", "    k = k + 1", "print(k)"])}`,
      questions: [
        { texte: "Valeur de `n` après le premier tour :", reponse: valeur(x === 1 ? 1 : f(x)), competence: "conditionnelle", correction: x === 1 ? "La boucle ne s'exécute pas." : `$${x}$ est ${x % 2 ? "impair : $3 \\times " + x + " + 1" : "pair : $" + x + " \\div 2"} = ${f(x)}$.` },
        { texte: "Valeur affichée :", reponse: valeur(k), competence: "tantque", correction: `Valeurs successives : $${v.join(" ; ")}$ : $${k}$ tours.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const S = choix([100, 500, 1000, 2000]);
    let s = 0, n = 0; while (s <= S) { n++; s += n; }
    return {
      titre: "Première somme dépassant un seuil",
      enonce: `On cherche le plus petit entier $n$ tel que $1 + 2 + \\dots + n > ${S}$.${code(["s = 0", "n = 0", `while s <= ${S}:`, "    n = n + 1", "    s = s + n", "print(n, s)"])}`,
      questions: [
        { texte: "Valeur de `n` affichée :", reponse: valeur(n), competence: "seuil", correction: `$1 + \\dots + ${n - 1} = ${s - n} \\leqslant ${S}$ et $1 + \\dots + ${n} = ${s} > ${S}$.` },
        { texte: "Valeur de `s` affichée :", reponse: valeur(s), competence: "seuil", correction: `$\\dfrac{${n} \\times ${n + 1}}{2} = ${s}$.` },
        { texte: "Si on remplaçait `<=` par `<`, le résultat pourrait-il changer ?", reponse: qcm(["Oui, si une somme vaut exactement le seuil", "Non, jamais"], 0), competence: "tantque", correction: `Si une somme vaut exactement $${S}$, la boucle s'arrêterait un tour plus tôt.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const n = entier(10, 30);
    const c3 = Math.floor(n / 3), c5 = Math.floor(n / 5), c15 = Math.floor(n / 15);
    return {
      titre: "Compter avec une condition",
      enonce: `${code(["c = 0", `for k in range(1, ${n + 1}):`, "    if k % 3 == 0 or k % 5 == 0:", "        c = c + 1", "print(c)"])}`,
      questions: [
        { texte: "Nombre de multiples de 3 entre 1 et " + n + " :", reponse: valeur(c3), competence: "pour", correction: `$${range(1, n + 1).filter((k) => k % 3 === 0).join(" ; ")}$.` },
        { texte: "Valeur affichée :", reponse: valeur(c3 + c5 - c15), competence: "conditionnelle", correction: `Multiples de 3 ou de 5 : $${c3} + ${c5} - ${c15} = ${c3 + c5 - c15}$ (les multiples de 15 ne sont comptés qu'une fois).` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = entier(2, 5), b = entier(1, 9), S = choix([1000, 5000, 10000]);
    let u = 1, n = 0; while (u <= S) { u = a * u + b; n++; }
    return {
      titre: "Suite définie par récurrence",
      enonce: `On définit $u_0 = 1$ et $u_{n+1} = ${a}u_n + ${b}$.${code(["u = 1", "n = 0", `while u <= ${S}:`, `    u = ${a} * u + ${b}`, "    n = n + 1", "print(n)"])}`,
      questions: [
        { texte: "$u_1 = \\dots$", reponse: valeur(a + b), competence: "sequence", correction: `$${a} \\times 1 + ${b} = ${a + b}$.` },
        { texte: "$u_2 = \\dots$", reponse: valeur(a * (a + b) + b), competence: "sequence", correction: `$${a} \\times ${a + b} + ${b} = ${a * (a + b) + b}$.` },
        { texte: "Valeur affichée :", reponse: valeur(n), competence: "seuil", correction: `C'est le premier rang $n$ tel que $u_n > ${S}$ : $${n}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
