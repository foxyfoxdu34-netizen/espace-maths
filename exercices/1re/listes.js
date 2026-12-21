// Banque d'exercices interactifs : Première, Notion de liste (Python).
import { entier, choix, texFrac, valeur, fraction, qcm, qcmMelange } from "../outils.js";

const competences = {
  definition: { libelle: "Éléments, indices et longueur d'une liste", partie: "Cours", titre: "1. Qu'est-ce qu'une liste ?" },
  creation: { libelle: "Créer une liste en extension ou avec range", partie: "Cours", titre: "2. Créer une liste" },
  comprehension: { libelle: "Liste définie en compréhension", partie: "Cours", titre: "2. Créer une liste" },
  ajout: { libelle: "Ajouter des éléments avec append", partie: "Cours", titre: "3. Modifier une liste" },
  parcours: { libelle: "Parcourir une liste (par élément ou par indice)", partie: "Cours", titre: "4. Parcourir une liste" },
  sommeMoyenne: { libelle: "Calculer une somme, une moyenne, un effectif", partie: "Fiches méthodes", titre: "Calculer un indicateur statistique" },
  programme: { libelle: "Déterminer ce qu'affiche un programme", partie: "Cours", titre: "5. Applications" },
};

const liste = (n = entier(4, 7), a = -5, b = 20) => Array.from({ length: n }, () => entier(a, b));
const py = (L) => `[${L.join(", ")}]`;
const code = (lignes) => "\n\n```python\n" + lignes.join("\n") + "\n```\n\n";
const range = (a, b, p = 1) => { const r = []; for (let k = a; p > 0 ? k < b : k > b; k += p) r.push(k); return r; };
const somme = (t) => t.reduce((s, x) => s + x, 0);
const signe = (b) => (b < 0 ? `- ${-b}` : `+ ${b}`);

const automatismes = [
  () => {
    const L = liste(entier(5, 8)), i = entier(0, L.length - 1);
    let j; do j = entier(0, L.length - 1); while (j === i);
    return { texte: `\`L = ${py(L)}\`. Que vaut \`L[${i}] + L[${j}]\` ?`, reponse: valeur(L[i] + L[j]), competence: "definition", correction: `Les indices commencent à $0$ : \`L[${i}]\` vaut $${L[i]}$ et \`L[${j}]\` vaut $${L[j]}$, d'où $${L[i] + L[j]}$.` };
  },
  () => {
    const L = liste(entier(4, 8)), n = L.length;
    return { texte: `\`L = ${py(L)}\`. Quel est l'indice du dernier élément de \`L\` ?`, reponse: valeur(n - 1), competence: "definition", correction: `La liste a $${n}$ éléments, indicés de $0$ à $${n - 1}$.` };
  },
  () => {
    const [a, b, p] = choix([[entier(0, 4), entier(10, 20), 1], [entier(0, 3), entier(15, 30), choix([2, 3, 4, 5])], [entier(20, 30), entier(0, 5), choix([-1, -2, -3])]]);
    const r = range(a, b, p);
    const ecrit = p === 1 ? `range(${a}, ${b})` : `range(${a}, ${b}, ${p})`;
    return { texte: `Quel est le dernier élément de \`list(${ecrit})\` ?`, reponse: valeur(r[r.length - 1]), competence: "creation", correction: `On part de $${a}$ avec un pas de $${p}$ et on s'arrête avant $${b}$ (exclu) : \`${py(r)}\`. Le dernier élément est $${r[r.length - 1]}$.` };
  },
  () => {
    const n = entier(4, 9), a = entier(2, 5), b = entier(-4, 6);
    const L = range(0, n).map((k) => a * k + b);
    return { texte: `\`L = [${a} * k ${signe(b)} for k in range(${n})]\`. Que vaut \`L[-1]\` ?`, reponse: valeur(L[n - 1]), competence: "comprehension", correction: `Le dernier élément est obtenu pour $k = ${n - 1}$ : $${a} \\times ${n - 1} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${L[n - 1]}$.` };
  },
  () => {
    const L = liste(entier(6, 9), 0, 20), s = entier(5, 15);
    const M = L.filter((x) => x > s);
    return { texte: `\`L = ${py(L)}\`. Combien d'éléments contient \`[x for x in L if x > ${s}]\` ?`, reponse: valeur(M.length), competence: "comprehension", correction: `On garde les éléments strictement supérieurs à $${s}$ : \`${py(M)}\`, soit $${M.length}$ élément${M.length > 1 ? "s" : ""}.` };
  },
  () => {
    const a = entier(1, 4), n = entier(4, 8);
    const L = range(a, n + 1).map((k) => k * k);
    return {
      texte: `Que vaut \`len(L)\` à la fin ?${code(["L = []", `for k in range(${a}, ${n + 1}):`, "    L.append(k ** 2)"])}`,
      reponse: valeur(L.length), competence: "ajout",
      correction: `La boucle tourne pour $k$ allant de $${a}$ à $${n}$ : $${L.length}$ tours, donc $${L.length}$ éléments ajoutés (\`${py(L)}\`).`,
    };
  },
  () => {
    const x = entier(0, 9), n = entier(3, 8);
    const [q, v, corr] = choix([
      ["len(L)", n, `\`[${x}] * ${n}\` est la liste formée de $${n}$ fois l'élément $${x}$.`],
      ["sum(L)", x * n, `\`L\` contient $${n}$ fois $${x}$ : la somme vaut $${x * n}$.`],
    ]);
    return { texte: `\`L = [${x}] * ${n}\`. Que vaut \`${q}\` ?`, reponse: valeur(v), competence: "creation", correction: corr };
  },
  () => {
    const A = liste(entier(2, 4), 0, 9), B = liste(entier(2, 4), 0, 9), C = [...A, ...B];
    const i = entier(0, C.length - 1);
    return { texte: `\`A = ${py(A)}\` et \`B = ${py(B)}\`. Que vaut \`(A + B)[${i}]\` ?`, reponse: valeur(C[i]), competence: "definition", correction: `\`A + B\` met les deux listes bout à bout : \`${py(C)}\`. L'élément d'indice $${i}$ est $${C[i]}$.` };
  },
  () => {
    let L; do L = liste(entier(4, 6), 0, 20); while (somme(L) % L.length !== 0);
    return { texte: `\`L = ${py(L)}\`. Que vaut \`sum(L) / len(L)\` ?`, reponse: valeur(somme(L) / L.length), competence: "sommeMoyenne", correction: `Somme $${somme(L)}$, longueur $${L.length}$ : la moyenne vaut $\\dfrac{${somme(L)}}{${L.length}} = ${somme(L) / L.length}$.` };
  },
  () => {
    const L = liste(entier(4, 6), 0, 9), i = entier(0, L.length - 1), x = entier(10, 20);
    const M = [...L]; M[i] = x;
    return { texte: `\`L = ${py(L)}\` puis on exécute \`L[${i}] = ${x}\`. Que vaut \`sum(L)\` ?`, reponse: valeur(somme(M)), competence: "definition", correction: `L'élément d'indice $${i}$ ($${L[i]}$) est remplacé par $${x}$ : \`L\` vaut \`${py(M)}\`, de somme $${somme(M)}$.` };
  },
  () => {
    const L = liste(entier(3, 5), -3, 6);
    const s = somme(L.map((x, i) => i * x));
    return {
      texte: `\`L = ${py(L)}\`. Qu'affiche ce programme ?${code(["s = 0", "for i in range(len(L)):", "    s = s + i * L[i]", "print(s)"])}`,
      reponse: valeur(s), competence: "parcours",
      correction: `On parcourt les indices $0$ à $${L.length - 1}$ : $${L.map((x, i) => `${i} \\times ${x < 0 ? `(${x})` : x}`).join(" + ")} = ${s}$.`,
    };
  },
  () => {
    const n = entier(4, 9), p = choix([2, 3, 5]);
    const L = range(0, n + 1).map((k) => p * k);
    return {
      texte: `Quelle instruction crée la liste \`${py(L)}\` ?`,
      reponse: qcmMelange(`\`[${p} * k for k in range(${n + 1})]\``, `\`[${p} * k for k in range(${n})]\``, `\`list(range(0, ${p * n}, ${p}))\``, `\`[k for k in range(${p * n})]\``),
      competence: "comprehension", correction: `Il faut $k$ de $0$ à $${n}$ : \`range(${n + 1})\` ; \`range(0, ${p * n}, ${p})\` s'arrête avant $${p * n}$. On peut aussi écrire \`list(range(0, ${p * n + 1}, ${p}))\`.`,
    };
  },
  () => {
    const [t, bonne, autres, comp, corr] = choix([
      ["`L.append(7)` :", "ajoute 7 à la fin de L", ["ajoute 7 au début de L", "remplace le dernier élément de L par 7", "ajoute 7 à chaque élément de L"], "ajout", "`append` ajoute un élément à la fin de la liste."],
      ["Pour une liste `L` non vide, le dernier élément est :", "`L[len(L) - 1]`", ["`L[len(L)]`", "`L[1]`", "`L[0]`"], "definition", "Les indices vont de $0$ à `len(L) - 1`."],
      ["`list(range(5))` vaut :", "`[0, 1, 2, 3, 4]`", ["`[1, 2, 3, 4, 5]`", "`[0, 1, 2, 3, 4, 5]`", "`[5]`"], "creation", "`range(5)` part de $0$ et s'arrête avant $5$."],
    ]);
    return { texte: t, reponse: qcmMelange(bonne, ...autres), competence: comp, correction: corr };
  },
  () => {
    const u0 = entier(-5, 10), r = choix([-4, -3, -2, 2, 3, 4, 5]), n = entier(4, 8);
    const T = range(0, n).map((k) => u0 + k * r);
    return {
      texte: `Qu'affiche ce programme ?${code([`u = ${u0}`, "L = []", `for i in range(${n}):`, "    L.append(u)", `    u = u ${signe(r)}`, "print(L[-1])"])}`,
      reponse: valeur(T[n - 1]), competence: "programme",
      correction: `On ajoute $${n}$ termes d'une suite arithmétique de premier terme $${u0}$ et de raison $${r}$ ; \`L\` vaut \`${py(T)}\`. Le dernier ajouté est $${u0} ${r < 0 ? "-" : "+"} ${n - 1} \\times ${Math.abs(r)} = ${T[n - 1]}$ (la dernière mise à jour de \`u\` n'est pas ajoutée).`,
    };
  },
  () => {
    const L = liste(entier(6, 9), 1, 6), x = entier(1, 6);
    const n = L.filter((y) => y === x).length;
    return {
      texte: `\`L = ${py(L)}\`. Qu'affiche ce programme ?${code(["n = 0", "for y in L:", `    if y == ${x}:`, "        n = n + 1", "print(n)"])}`,
      reponse: valeur(n), competence: "sommeMoyenne",
      correction: `Le programme compte les occurrences de $${x}$ dans \`L\` : $${n}$.`,
    };
  },
  () => {
    const L = liste(entier(4, 6), 0, 15), x = entier(0, 15), dedans = L.includes(x);
    return { texte: `\`L = ${py(L)}\`. Qu'affiche \`print(${x} in L)\` ?`, reponse: qcm(["True", "False"], dedans ? 0 : 1), competence: "parcours", correction: `$${x}$ ${dedans ? "figure" : "ne figure pas"} dans la liste : \`${dedans ? "True" : "False"}\`.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const L = liste(entier(5, 7), 0, 30), x = entier(0, 30);
    return {
      titre: "Lire et compléter une liste",
      enonce: `On considère \`L = ${py(L)}\`.`,
      questions: [
        { texte: "`len(L)` vaut :", reponse: valeur(L.length), competence: "definition", correction: `\`L\` contient $${L.length}$ éléments.` },
        { texte: "`L[0] + L[-1]` vaut :", reponse: valeur(L[0] + L[L.length - 1]), competence: "definition", correction: `Premier élément $${L[0]}$, dernier $${L[L.length - 1]}$ : $${L[0] + L[L.length - 1]}$.` },
        { texte: `On exécute \`L.append(${x})\`. Que vaut alors \`len(L)\` ?`, reponse: valeur(L.length + 1), competence: "ajout", correction: `Un élément de plus : $${L.length + 1}$.` },
        { texte: `Après cet ajout, quel est l'indice de l'élément $${x}$ ajouté ?`, reponse: valeur(L.length), competence: "ajout", correction: `Il est ajouté à la fin, à l'indice \`len(L) - 1\` $= ${L.length}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const a = entier(1, 6), b = a + entier(5, 10), L = range(a, b);
    return {
      titre: "Une liste avec range",
      enonce: `On pose \`L = list(range(${a}, ${b}))\`.`,
      questions: [
        { texte: "Premier élément de `L` :", reponse: valeur(a), competence: "creation", correction: `\`range\` commence à $${a}$.` },
        { texte: "Dernier élément de `L` :", reponse: valeur(b - 1), competence: "creation", correction: `La borne $${b}$ est exclue : le dernier élément est $${b - 1}$.` },
        { texte: "`len(L)` vaut :", reponse: valeur(b - a), competence: "creation", correction: `$${b} - ${a} = ${b - a}$ éléments.` },
        { texte: "`sum(L)` vaut :", reponse: valeur(somme(L)), competence: "sommeMoyenne", correction: `$${L.join(" + ")} = ${somme(L)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = entier(5, 8), a = entier(1, 3), i = entier(1, n - 1);
    const f = (k) => k * k - a * k, L = range(0, n).map(f);
    return {
      titre: "Liste en compréhension",
      enonce: `\`L = [k ** 2 - ${a} * k for k in range(${n})]\``,
      questions: [
        { texte: "`len(L)` vaut :", reponse: valeur(n), competence: "comprehension", correction: `\`range(${n})\` fournit $${n}$ valeurs de $k$ : $${n}$ éléments.` },
        { texte: `\`L[${i}]\` vaut :`, reponse: valeur(L[i]), competence: "comprehension", correction: `Pour $k = ${i}$ : $${i}^2 - ${a} \\times ${i} = ${L[i]}$.` },
        { texte: "Combien d'éléments de `L` sont strictement négatifs ?", reponse: valeur(L.filter((x) => x < 0).length), competence: "parcours", correction: `\`L = ${py(L)}\`.` },
        { texte: "Quel programme construit la même liste ?", reponse: qcmMelange(
          `\`L = []\` puis \`for k in range(${n}): L.append(k ** 2 - ${a} * k)\``,
          `\`L = []\` puis \`for k in range(1, ${n}): L.append(k ** 2 - ${a} * k)\``,
          `\`L = []\` puis \`for k in range(${n}): L = k ** 2 - ${a} * k\``,
        ), competence: "ajout", correction: `On ajoute un à un les termes pour $k$ de $0$ à $${n - 1}$ avec \`append\` ; \`L = ...\` dans la boucle écraserait la liste.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = entier(10, 20), m = choix([3, 4, 5, 7]);
    const L = range(1, n + 1).filter((k) => k % m === 0);
    return {
      titre: "Construire avec append",
      enonce: `${code(["L = []", `for k in range(1, ${n + 1}):`, `    if k % ${m} == 0:`, "        L.append(k)"])}`,
      questions: [
        { texte: "Premier élément de `L` :", reponse: valeur(m), competence: "programme", correction: `$${m}$ est le plus petit multiple de $${m}$ entre $1$ et $${n}$.` },
        { texte: "`len(L)` vaut :", reponse: valeur(L.length), competence: "ajout", correction: `\`L\` contient les multiples de $${m}$ entre $1$ et $${n}$ : \`${py(L)}\`, soit $${L.length}$ éléments.` },
        { texte: "`L[-1]` vaut :", reponse: valeur(L[L.length - 1]), competence: "definition", correction: `Le dernier multiple de $${m}$ inférieur ou égal à $${n}$ : $${L[L.length - 1]}$.` },
        { texte: "Quelle compréhension donne la même liste ?", reponse: qcmMelange(`\`[k for k in range(1, ${n + 1}) if k % ${m} == 0]\``, `\`[k % ${m} for k in range(1, ${n + 1})]\``, `\`[${m} * k for k in range(1, ${n + 1})]\``), competence: "comprehension", correction: "On garde les $k$ qui vérifient la condition, dans le même ordre." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const T = liste(7, -3, 12), s = somme(T), moy = s / 7;
    const sup = T.filter((x) => x > moy).length;
    return {
      titre: "Températures de la semaine",
      enonce: `Les températures (en °C) d'une semaine sont stockées dans \`T = ${py(T)}\`.${code(["s = 0", "for t in T:", "    s = s + t", "m = s / len(T)", "c = 0", "for t in T:", "    if t > m:", "        c = c + 1"])}`,
      questions: [
        { texte: "Valeur finale de `s` :", reponse: valeur(s), competence: "sommeMoyenne", correction: `Somme des températures : $${s}$.` },
        { texte: "Valeur de `m` (fraction ou décimal) :", reponse: fraction(s, 7), competence: "sommeMoyenne", correction: `$m = \\dfrac{${s}}{7}${texFrac(s, 7) !== `\\dfrac{${s}}{7}` ? ` = ${texFrac(s, 7)}` : ""}$.` },
        { texte: "Valeur finale de `c` :", reponse: valeur(sup), competence: "parcours", correction: `Nombre de jours où la température dépasse strictement la moyenne : $${sup}$.` },
        { texte: "Que contient `[t for t in T if t < 0]` ?", reponse: qcmMelange(`les températures négatives (${T.filter((x) => x < 0).length} valeur${T.filter((x) => x < 0).length > 1 ? "s" : ""})`, `les températures positives (${T.filter((x) => x >= 0).length} valeur${T.filter((x) => x >= 0).length > 1 ? "s" : ""})`, "les indices des jours de gel"), competence: "comprehension", correction: `On garde les éléments strictement négatifs : \`${py(T.filter((x) => x < 0))}\`.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const u0 = entier(1, 5), q = choix([2, 3]), n = entier(5, 7), i = entier(2, n - 1);
    const L = range(0, n).map((k) => u0 * q ** k);
    return {
      titre: "Termes d'une suite géométrique",
      enonce: `\`U = [${u0} * ${q} ** k for k in range(${n})]\``,
      questions: [
        { texte: `\`U[${i}]\` vaut :`, reponse: valeur(L[i]), competence: "comprehension", correction: `$${u0} \\times ${q}^{${i}} = ${L[i]}$.` },
        { texte: "`sum(U)` vaut :", reponse: valeur(somme(L)), competence: "sommeMoyenne", correction: `\`U = ${py(L)}\` : la somme vaut $${somme(L)}$.` },
        { texte: "`U[-1] // U[-2]` vaut :", reponse: valeur(q), competence: "definition", correction: `Le quotient de deux termes consécutifs est la raison $${q}$.` },
        { texte: `Que vaut \`len([x for x in U if x > ${10 * u0}])\` ?`, reponse: valeur(L.filter((x) => x > 10 * u0).length), competence: "comprehension", correction: `Termes strictement supérieurs à $${10 * u0}$ : \`${py(L.filter((x) => x > 10 * u0))}\`.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entier(2, 5), n = 2 * a + entier(2, 4);
    const X = range(0, n + 1), Y = X.map((x) => x * x - 2 * a * x);
    const neg = Y.filter((y) => y < 0).length, mini = Math.min(...Y);
    const i = entier(0, n);
    return {
      titre: "Tableau de valeurs d'une fonction",
      enonce: `On étudie $f(x) = x^2 - ${2 * a}x$.${code([`X = list(range(${n + 1}))`, "Y = [x ** 2 - " + 2 * a + " * x for x in X]"])}`,
      questions: [
        { texte: `\`Y[${i}]\` vaut :`, reponse: valeur(Y[i]), competence: "comprehension", correction: `\`Y[${i}]\` $= f(${i}) = ${i}^2 - ${2 * a} \\times ${i} = ${Y[i]}$.` },
        { texte: "`min(Y)` vaut :", reponse: valeur(mini), competence: "parcours", correction: `\`Y = ${py(Y)}\` ; le minimum est $${mini}$, atteint pour $x = ${a}$.` },
        { texte: "Combien d'éléments de `Y` sont strictement négatifs ?", reponse: valeur(neg), competence: "parcours", correction: `$f(x) < 0$ pour $x$ entier entre $1$ et $${2 * a - 1}$ : $${neg}$ valeurs.` },
        { texte: "Que vaut `X[Y.index(min(Y))]` ? (`Y.index(v)` donne l'indice de la première occurrence de `v`)", reponse: valeur(a), competence: "programme", correction: `Le minimum est à l'indice $${a}$, et \`X[${a}]\` $= ${a}$ : c'est l'abscisse du minimum.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const L = liste(entier(5, 7), 1, 9);
    const P = [L[0]]; for (let k = 1; k < L.length; k++) P.push(P[k - 1] + L[k]);
    const i = entier(1, L.length - 2);
    return {
      titre: "Sommes cumulées",
      enonce: `\`L = ${py(L)}\`${code(["S = [L[0]]", "for i in range(1, len(L)):", "    S.append(S[i - 1] + L[i])"])}`,
      questions: [
        { texte: "`len(S)` vaut :", reponse: valeur(L.length), competence: "ajout", correction: `\`S\` part avec $1$ élément et la boucle en ajoute $${L.length - 1}$ : $${L.length}$.` },
        { texte: `\`S[${i}]\` vaut :`, reponse: valeur(P[i]), competence: "programme", correction: `\`S[${i}]\` est la somme des éléments d'indice $0$ à $${i}$ : $${L.slice(0, i + 1).join(" + ")} = ${P[i]}$.` },
        { texte: "`S[-1]` vaut :", reponse: valeur(P[P.length - 1]), competence: "sommeMoyenne", correction: `C'est la somme de tous les éléments : \`sum(L)\` $= ${somme(L)}$.` },
        { texte: "`S[-1] / len(L)` vaut (fraction ou décimal) :", reponse: fraction(somme(L), L.length), competence: "sommeMoyenne", correction: `C'est la moyenne : $\\dfrac{${somme(L)}}{${L.length}}${texFrac(somme(L), L.length) !== `\\dfrac{${somme(L)}}{${L.length}}` ? ` = ${texFrac(somme(L), L.length)}` : ""}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const notes = liste(8, 4, 20), seuil = choix([10, 12, 14]);
    const R = notes.filter((x) => x >= seuil);
    if (R.length === 0) return this.creer();
    const ecarts = notes.map((x) => x - seuil);
    return {
      titre: "Fonction qui renvoie une liste",
      enonce: `\`notes = ${py(notes)}\`${code(["def admis(L, s):", "    R = []", "    for x in L:", "        if x >= s:", "            R.append(x)", "    return R"])}`,
      questions: [
        { texte: `\`len(admis(notes, ${seuil}))\` vaut :`, reponse: valeur(R.length), competence: "programme", correction: `Notes supérieures ou égales à $${seuil}$ : \`${py(R)}\`, soit $${R.length}$ notes.` },
        { texte: `Moyenne des notes de \`admis(notes, ${seuil})\` (fraction ou décimal) :`, reponse: fraction(somme(R), R.length), competence: "sommeMoyenne", correction: `$\\dfrac{${somme(R)}}{${R.length}}${texFrac(somme(R), R.length) !== `\\dfrac{${somme(R)}}{${R.length}}` ? ` = ${texFrac(somme(R), R.length)}` : ""}$.` },
        { texte: `\`E = [x - ${seuil} for x in notes]\`. Que vaut \`sum(E)\` ?`, reponse: valeur(somme(ecarts)), competence: "comprehension", correction: `\`sum(E)\` $=$ \`sum(notes)\` $- 8 \\times ${seuil} = ${somme(notes)} - ${8 * seuil} = ${somme(ecarts)}$.` },
        { texte: "Que vaut `admis(notes, 21)` ?", reponse: qcmMelange("`[]` (liste vide)", "`None`", "une erreur", "`notes`"), competence: "ajout", correction: "Aucune note n'atteint $21$ : rien n'est ajouté et la fonction renvoie la liste vide `[]`." },
        { texte: `Fréquence des notes admises au seuil $${seuil}$ :`, reponse: fraction(R.length, 8), competence: "sommeMoyenne", correction: `$\\dfrac{${R.length}}{8}${texFrac(R.length, 8) !== `\\dfrac{${R.length}}{8}` ? ` = ${texFrac(R.length, 8)}` : ""}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
