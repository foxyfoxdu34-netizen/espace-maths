// Banque d'exercices interactifs : Terminale, Notion de liste (Python).
import { entier, choix, valeur, qcmMelange } from "../outils.js";

const competences = {
  definition: { libelle: "Indices, longueur, éléments d'une liste", partie: "Cours", titre: "1. Qu'est-ce qu'une liste" },
  creer: { libelle: "Créer une liste (range, compréhension)", partie: "Cours", titre: "2. Créer une liste" },
  manipuler: { libelle: "Modifier une liste (append, pop…)", partie: "Cours", titre: "3. Manipuler les éléments" },
  parcourir: { libelle: "Parcourir une liste", partie: "Cours", titre: "4. Parcourir une liste" },
  maths: { libelle: "Listes et suites, fonctions, simulations", partie: "Cours", titre: "5. Listes et mathématiques" },
  accumuler: { libelle: "Accumuler une valeur en parcourant", partie: "Fiches méthodes", titre: "Accumuler une valeur" },
  erreurs: { libelle: "Éviter les erreurs classiques", partie: "Fiches méthodes", titre: "Éviter les erreurs classiques" },
};
const liste = (n = entier(4, 7), a = -5, b = 20) => Array.from({ length: n }, () => entier(a, b));
const py = (L) => `[${L.join(", ")}]`;
const code = (lignes) => "\n\n```python\n" + lignes.join("\n") + "\n```\n\n";
const range = (a, b, p = 1) => { const r = []; for (let k = a; p > 0 ? k < b : k > b; k += p) r.push(k); return r; };

const automatismes = [
  () => {
    const L = liste(), i = entier(0, L.length - 1);
    return { texte: `\`L = ${py(L)}\`. Que vaut \`L[${i}]\` ?`, reponse: valeur(L[i]), competence: "definition", correction: `Les indices commencent à $0$ : \`L[${i}]\` est le ${i + 1}${i === 0 ? "er" : "e"} élément, soit $${L[i]}$.` };
  },
  () => {
    const L = liste(), i = entier(1, 3);
    return { texte: `\`L = ${py(L)}\`. Que vaut \`L[-${i}]\` ?`, reponse: valeur(L[L.length - i]), competence: "definition", correction: `\`L[-1]\` est le dernier élément, \`L[-${i}]\` le ${i === 1 ? "dernier" : i === 2 ? "avant-dernier" : "3e en partant de la fin"} : $${L[L.length - i]}$.` };
  },
  () => {
    const L = liste(entier(3, 9));
    return { texte: `\`L = ${py(L)}\`. Que vaut \`len(L)\` ?`, reponse: valeur(L.length), competence: "definition", correction: `La liste compte $${L.length}$ éléments.` };
  },
  () => {
    const [a, b, p] = choix([[0, entier(5, 12), 1], [entier(1, 5), entier(8, 15), 1], [0, entier(10, 20), choix([2, 3])], [entier(1, 3), entier(15, 25), choix([3, 4, 5])]]);
    const r = range(a, b, p);
    const ecrit = a === 0 && p === 1 ? `range(${b})` : p === 1 ? `range(${a}, ${b})` : `range(${a}, ${b}, ${p})`;
    return { texte: `Combien d'éléments contient \`list(${ecrit})\` ?`, reponse: valeur(r.length), competence: "creer", correction: `\`${ecrit}\` donne ${py(r).replace(/[[\]]/g, "")} (la borne $${b}$ est exclue) : $${r.length}$ éléments.` };
  },
  () => {
    const n = entier(4, 8), f = choix([["k ** 2", (k) => k * k], ["2 * k + 1", (k) => 2 * k + 1], ["3 * k", (k) => 3 * k], ["k * (k + 1)", (k) => k * (k + 1)]]);
    const L = range(0, n).map(f[1]), i = entier(0, n - 1);
    return { texte: `\`L = [${f[0]} for k in range(${n})]\`. Que vaut \`L[${i}]\` ?`, reponse: valeur(L[i]), competence: "creer", correction: `\`L[${i}]\` est obtenu pour $k = ${i}$ : $${L[i]}$. (La liste est \`${py(L)}\`.)` };
  },
  () => {
    const n = entier(15, 30), m = choix([2, 3, 4, 5]);
    const L = range(0, n).filter((k) => k % m === 0);
    return { texte: `Combien d'éléments contient \`[k for k in range(${n}) if k % ${m} == 0]\` ?`, reponse: valeur(L.length), competence: "creer", correction: `Les multiples de $${m}$ entre $0$ et $${n - 1}$ : ${L.join(", ")}, soit $${L.length}$ éléments.` };
  },
  () => {
    const L = liste(entier(3, 5), 0, 9), x = entier(0, 9), op = choix(["append", "insert", "pop", "popi"]);
    let M = [...L], instr, val;
    if (op === "append") { instr = `L.append(${x})`; M.push(x); }
    else if (op === "insert") { const i = entier(0, L.length - 1); instr = `L.insert(${i}, ${x})`; M.splice(i, 0, x); }
    else if (op === "pop") { instr = "L.pop()"; M.pop(); }
    else { const i = entier(0, L.length - 1); instr = `L.pop(${i})`; M.splice(i, 1); }
    val = M.reduce((a, b) => a + b, 0);
    return {
      texte: `\`L = ${py(L)}\` puis on exécute \`${instr}\`. Que vaut \`sum(L)\` ensuite ?`,
      reponse: valeur(val), competence: "manipuler",
      correction: `Après \`${instr}\`, \`L\` vaut \`${py(M)}\`, dont la somme est $${val}$.`,
    };
  },
  () => {
    const L = liste(entier(4, 6), -9, 9);
    const s = L.filter((x) => x > 0).length;
    return {
      texte: `\`L = ${py(L)}\`. Que renvoie ce programme ?${code(["c = 0", "for x in L:", "    if x > 0:", "        c = c + 1", "print(c)"])}`,
      reponse: valeur(s), competence: "accumuler",
      correction: `Le programme compte les éléments strictement positifs : $${s}$.`,
    };
  },
  () => {
    const L = liste(entier(4, 6), 1, 9);
    const s = L.reduce((a, b) => a + b, 0), m = Math.max(...L);
    const [prog, v, c] = choix([
      [["s = 0", "for x in L:", "    s = s + x", "print(s)"], s, `Somme des éléments : $${s}$.`],
      [["m = L[0]", "for x in L:", "    if x > m:", "        m = x", "print(m)"], m, `Le programme cherche le maximum : $${m}$.`],
      [["p = 1", "for x in L:", "    p = p * x", "print(p)"], L.reduce((a, b) => a * b, 1), `Produit des éléments : $${L.reduce((a, b) => a * b, 1)}$.`],
    ]);
    return { texte: `\`L = ${py(L)}\`. Qu'affiche ce programme ?${code(prog)}`, reponse: valeur(v), competence: "accumuler", correction: c };
  },
  () => {
    const n = entier(3, 6), [prog, err, c] = choix([
      [[`L = [0] * ${n}`, `for i in range(${n + 1}):`, "    L[i] = i"], "IndexError (indice hors de la liste)", `Les indices vont de $0$ à $${n - 1}$ : \`L[${n}]\` n'existe pas.`],
      [["L = []", "L[0] = 5"], "IndexError (indice hors de la liste)", "La liste est vide : il faut \`L.append(5)\`."],
      [[`L = [1, 2, 3]`, `print(L[3])`], "IndexError (indice hors de la liste)", "Les indices de cette liste sont $0$, $1$, $2$."],
    ]);
    return { texte: `Que se passe-t-il à l'exécution ?${code(prog)}`, reponse: qcmMelange(err, "le programme fonctionne", "la liste est vidée"), competence: "erreurs", correction: c };
  },
  () => {
    const u0 = entier(1, 5), a = choix([2, 3]), b = entier(-3, 3), n = entier(3, 5);
    const T = [u0]; for (let k = 0; k < n; k++) T.push(a * T[T.length - 1] + b);
    return {
      texte: `Qu'affiche ce programme ?${code([`u = ${u0}`, "T = [u]", `for k in range(${n}):`, `    u = ${a} * u ${b < 0 ? "-" : "+"} ${Math.abs(b)}`, "    T.append(u)", "print(T[-1])"])}`,
      reponse: valeur(T[n]), competence: "maths",
      correction: `\`T\` contient les termes $u_0$ à $u_{${n}}$ de la suite $u_{k+1} = ${a}u_k ${b < 0 ? "-" : "+"} ${Math.abs(b)}$ : \`${py(T)}\`. Le dernier vaut $${T[n]}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const L = liste(entier(5, 7)), i = entier(1, L.length - 2);
    return {
      titre: "Lire une liste",
      enonce: `On considère \`L = ${py(L)}\`.`,
      questions: [
        { texte: "`len(L)` vaut :", reponse: valeur(L.length), competence: "definition", correction: `$${L.length}$ éléments.` },
        { texte: `\`L[${i}]\` vaut :`, reponse: valeur(L[i]), competence: "definition", correction: `Indice $${i}$ (le premier est l'indice $0$) : $${L[i]}$.` },
        { texte: "`L[-1]` vaut :", reponse: valeur(L[L.length - 1]), competence: "definition", correction: `Le dernier élément : $${L[L.length - 1]}$.` },
        { texte: "`max(L) - min(L)` vaut :", reponse: valeur(Math.max(...L) - Math.min(...L)), competence: "manipuler", correction: `$${Math.max(...L)} - ${Math.min(...L) < 0 ? `(${Math.min(...L)})` : Math.min(...L)} = ${Math.max(...L) - Math.min(...L)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = entier(5, 9);
    const L = range(1, n + 1).map((k) => k * k);
    return {
      titre: "Créer une liste de trois façons",
      enonce: `On veut la liste des carrés de $1$ à $${n}$.`,
      questions: [
        { texte: "Quelle instruction convient ?", reponse: qcmMelange(`\`[k ** 2 for k in range(1, ${n + 1})]\``, `\`[k ** 2 for k in range(${n})]\``, `\`[k ** 2 for k in range(1, ${n})]\``), competence: "creer", correction: `\`range(1, ${n + 1})\` donne $1$, …, $${n}$ (la borne est exclue).` },
        { texte: "Combien d'éléments a cette liste ?", reponse: valeur(n), competence: "creer", correction: `$${n}$ carrés.` },
        { texte: "Somme des éléments :", reponse: valeur(L.reduce((a, b) => a + b, 0)), competence: "accumuler", correction: `$${L.join(" + ")} = ${L.reduce((a, b) => a + b, 0)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const L = liste(entier(3, 4), 0, 9), a = entier(0, 9), b = entier(0, 9);
    const etapes = [`L.append(${a})`, `L.insert(0, ${b})`, "L.pop(1)"];
    const M1 = [...L, a], M2 = [b, ...M1], M3 = [...M2]; M3.splice(1, 1);
    return {
      titre: "Suivre les modifications",
      enonce: `On part de \`L = ${py(L)}\` et on exécute dans l'ordre : \`${etapes.join("`, `")}\`.`,
      questions: [
        { texte: "Longueur de la liste à la fin :", reponse: valeur(M3.length), competence: "manipuler", correction: `$${L.length} + 1 + 1 - 1 = ${M3.length}$.` },
        { texte: "Premier élément à la fin :", reponse: valeur(M3[0]), competence: "manipuler", correction: `Après \`insert(0, ${b})\`, le premier élément est $${b}$ ; \`pop(1)\` retire le 2e. Liste finale : \`${py(M3)}\`.` },
        { texte: "Dernier élément à la fin :", reponse: valeur(M3[M3.length - 1]), competence: "manipuler", correction: `Liste finale : \`${py(M3)}\`.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const notes = Array.from({ length: 6 }, () => entier(5, 20));
    const moy = notes.reduce((a, b) => a + b, 0) / notes.length;
    const sup = notes.filter((x) => x >= 10).length;
    return {
      titre: "Statistiques avec une liste",
      enonce: `\`notes = ${py(notes)}\`${code(["s = 0", "c = 0", "for x in notes:", "    s = s + x", "    if x >= 10:", "        c = c + 1", "m = s / len(notes)"])}`,
      questions: [
        { texte: "Valeur finale de `s` :", reponse: valeur(notes.reduce((a, b) => a + b, 0)), competence: "accumuler", correction: `Somme des notes : $${notes.reduce((a, b) => a + b, 0)}$.` },
        { texte: "Valeur finale de `c` :", reponse: valeur(sup), competence: "accumuler", correction: `Nombre de notes supérieures ou égales à $10$ : $${sup}$.` },
        { texte: "Valeur de `m` :", reponse: { type: "expr", attendu: `${notes.reduce((a, b) => a + b, 0)}/6`, tex: (Math.round(moy * 1000) / 1000).toString().replace(".", "{,}"), tol: 0.0006 / Math.max(1, moy), lettres: [] }, competence: "parcourir", correction: `$m = \\dfrac{${notes.reduce((a, b) => a + b, 0)}}{6} \\approx ${(Math.round(moy * 100) / 100).toString().replace(".", "{,}")}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const N = choix([6, 8, 10]), faces = Array.from({ length: N }, () => entier(1, 6));
    const k = entier(1, 6), f = faces.filter((x) => x === k).length;
    return {
      titre: "Simulation et fréquence",
      enonce: `Une simulation de $${N}$ lancers de dé a donné \`R = ${py(faces)}\`.${code([`def frequence(R, k):`, "    c = 0", "    for x in R:", "        if x == k:", "            c = c + 1", "    return c / len(R)"])}`,
      questions: [
        { texte: `Que renvoie \`frequence(R, ${k})\` ? (fraction ou décimal)`, reponse: { type: "expr", attendu: `${f}/${N}`, tex: f === 0 ? "0" : `\\dfrac{${f}}{${N}}`, lettres: [] }, competence: "maths", correction: `$${k}$ apparaît $${f}$ fois sur $${N}$ : $\\dfrac{${f}}{${N}}$.` },
        { texte: "Que contient `[x for x in R if x % 2 == 0]` ?", reponse: qcmMelange(`les lancers pairs (${faces.filter((x) => x % 2 === 0).length} valeurs)`, `les lancers impairs (${faces.filter((x) => x % 2 === 1).length} valeurs)`, "les indices pairs de la liste"), competence: "creer", correction: `On garde les éléments \`x\` pairs : \`${py(faces.filter((x) => x % 2 === 0))}\`.` },
        { texte: "Pour simuler beaucoup plus de lancers, quelle instruction crée la liste de 1000 lancers ?", reponse: qcmMelange("`[randint(1, 6) for i in range(1000)]`", "`[randint(1, 6)] * 1000`", "`randint(1, 6) * 1000`"), competence: "erreurs", correction: "`[randint(1, 6)] * 1000` répète 1000 fois le même tirage ; la compréhension fait 1000 tirages différents." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
