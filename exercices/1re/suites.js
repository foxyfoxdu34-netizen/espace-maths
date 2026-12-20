// Banque d'exercices interactifs : Première, Suites numériques, modèles discrets.
import { entier, entierNonNul, choix, nb, texFrac, txtFrac, texSomme, txtSomme, texBase, expr, valeur, fraction, qcm, qcmMelange, vraiFaux, par, arrondie, arrondi } from "../outils.js";

const competences = {
  generation: { libelle: "Modes de génération d'une suite", partie: "Cours", titre: "1. Modes de génération d'une suite" },
  termes: { libelle: "Calculer des termes d'une suite", partie: "Cours", titre: "1. Modes de génération d'une suite" },
  arithmetique: { libelle: "Suites arithmétiques", partie: "Cours", titre: "2. Suites arithmétiques" },
  geometrique: { libelle: "Suites géométriques", partie: "Cours", titre: "3. Suites géométriques" },
  sommes: { libelle: "Sommes de termes consécutifs", partie: "Fiches méthodes", titre: "Calculer une somme de termes consécutifs" },
  variation: { libelle: "Sens de variation d'une suite", partie: "Fiches méthodes", titre: "Étudier le sens de variation d'une suite" },
  nature: { libelle: "Reconnaître une suite arithmétique ou géométrique", partie: "Fiches méthodes", titre: "Reconnaître une suite arithmétique ou géométrique" },
  seuil: { libelle: "Déterminer un seuil (algorithme, tableur)", partie: "Fiches méthodes", titre: "Déterminer un seuil avec un algorithme" },
  evolution: { libelle: "Modèles discrets d'évolution", partie: "Cours", titre: "3. Suites géométriques" },
};

const N = ["n"];
const code = (lignes) => "\n\n```python\n" + lignes.join("\n") + "\n```\n\n";
// u0 × q^n en LaTeX
const texGeo = (u0, p, q = 1) => `${u0 === 1 ? "" : u0 === -1 ? "-" : u0 + " \\times "}${texBase(p, q)}^n`;
// Premier n tel que f(n) dépasse S (strictement)
const premierN = (f, S, sens = 1) => { let n = 0; while (sens * (f(n) - S) <= 0) n++; return n; };
const RAISONS = [[2, 1], [3, 1], [-2, 1], [1, 2], [1, 3], [-3, 1], [-1, 2], [3, 2]];

const automatismes = [
  () => {
    const a = entierNonNul(-3, 3), b = entier(-6, 6), c = entier(-9, 9), k = entier(2, 6);
    const v = a * k * k + b * k + c;
    return {
      texte: `Pour tout $n \\in \\mathbb{N}$, $u_n = ${texSomme([[a, "n^2"], [b, "n"], [c, ""]])}$. Calculer $u_{${k}}$.`,
      reponse: valeur(v), competence: "termes",
      correction: `On remplace $n$ par $${k}$ : $u_{${k}} = ${a} \\times ${k}^2 ${b < 0 ? "-" : "+"} ${Math.abs(b)} \\times ${k} ${c < 0 ? "-" : "+"} ${Math.abs(c)} = ${v}$.`,
    };
  },
  () => {
    const u0 = entier(-4, 6), a = entierNonNul(-3, 3), b = entier(-5, 5);
    const u1 = a * u0 + b, u2 = a * u1 + b;
    return {
      texte: `On pose $u_0 = ${u0}$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = ${texSomme([[a, "u_n"], [b, ""]])}$. Calculer $u_2$.`,
      reponse: valeur(u2), competence: "termes",
      correction: `$u_1 = ${a} \\times ${par(u0)} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${u1}$, puis $u_2 = ${a} \\times ${par(u1)} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${u2}$.`,
    };
  },
  () => {
    const u0 = entier(-9, 9), r = entierNonNul(-6, 6);
    return {
      texte: `$(u_n)$ est arithmétique de premier terme $u_0 = ${u0}$ et de raison $${r}$. Exprimer $u_n$ en fonction de $n$.`,
      reponse: expr(txtSomme([[r, "n"], [u0, ""]]), texSomme([[r, "n"], [u0, ""]]), N), competence: "arithmetique",
      correction: `Pour une suite arithmétique, $u_n = u_0 + nr = ${texSomme([[r, "n"], [u0, ""]])}$.`,
    };
  },
  () => {
    const u0 = entierNonNul(-5, 5), [p, q] = choix(RAISONS);
    return {
      texte: `$(u_n)$ est géométrique de premier terme $u_0 = ${u0}$ et de raison $${texFrac(p, q)}$. Exprimer $u_n$ en fonction de $n$.`,
      reponse: expr(`(${u0})*(${txtFrac(p, q)})^n`, texGeo(u0, p, q), N), competence: "geometrique",
      correction: `Pour une suite géométrique, $u_n = u_0 \\times q^n = ${texGeo(u0, p, q)}$.`,
    };
  },
  () => {
    const a = entier(-20, 20), r = entierNonNul(-5, 5), k = entier(1, 5), M = k + entier(6, 15);
    const v = a + (M - k) * r;
    return {
      texte: `$(u_n)$ est arithmétique de raison $${r}$ et $u_{${k}} = ${a}$. Calculer $u_{${M}}$.`,
      reponse: valeur(v), competence: "arithmetique",
      correction: `$u_{${M}} = u_{${k}} + (${M} - ${k}) \\times ${par(r)} = ${a} + ${M - k} \\times ${par(r)} = ${v}$.`,
    };
  },
  () => {
    const a = entier(-10, 10), r = entierNonNul(-5, 5), i = entier(0, 4), j = i + entier(2, 6);
    const b = a + (j - i) * r;
    return {
      texte: `$(u_n)$ est arithmétique avec $u_{${i}} = ${a}$ et $u_{${j}} = ${b}$. Quelle est sa raison ?`,
      reponse: valeur(r), competence: "arithmetique",
      correction: `$u_{${j}} - u_{${i}} = (${j} - ${i})r$, donc $r = \\dfrac{${b} - ${par(a)}}{${j - i}} = ${r}$.`,
    };
  },
  () => {
    const [p, q] = choix([[2, 1], [3, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [5, 1]]);
    const u1 = entierNonNul(-6, 6) * q, u2 = (u1 * p) / q;
    return {
      texte: `$(u_n)$ est géométrique avec $u_1 = ${u1}$ et $u_2 = ${u2}$. Quelle est sa raison ?`,
      reponse: fraction(p, q), competence: "geometrique",
      correction: `$q = \\dfrac{u_2}{u_1} = \\dfrac{${u2}}{${u1}} = ${texFrac(p, q)}$.`,
    };
  },
  () => {
    const M = choix([10, 20, 30, 40, 50, 100, 200]);
    return {
      texte: `Calculer $1 + 2 + 3 + \\dots + ${M}$.`,
      reponse: valeur((M * (M + 1)) / 2), competence: "sommes",
      correction: `$1 + 2 + \\dots + n = \\dfrac{n(n+1)}{2}$, donc la somme vaut $\\dfrac{${M} \\times ${M + 1}}{2} = ${(M * (M + 1)) / 2}$.`,
    };
  },
  () => {
    const q = choix([2, 3]), M = entier(4, 8), S = (q ** (M + 1) - 1) / (q - 1);
    return {
      texte: `Calculer $1 + ${q} + ${q}^2 + \\dots + ${q}^{${M}}$.`,
      reponse: valeur(S), competence: "sommes",
      correction: `Pour $q \\neq 1$, $1 + q + \\dots + q^n = \\dfrac{1 - q^{n+1}}{1 - q}$ : $\\dfrac{1 - ${q}^{${M + 1}}}{1 - ${q}} = ${S}$.`,
    };
  },
  () => {
    const t = choix([1, 2, 3, 4, 5, 8, 10, 12, 15, 20, 25, 30]), hausse = choix([true, false]);
    const c = hausse ? 1 + t / 100 : 1 - t / 100;
    return {
      texte: `Une quantité ${hausse ? "augmente" : "diminue"} de $${t}\\,\\%$ chaque année. Par quel nombre est-elle multipliée chaque année ?`,
      reponse: valeur(c), competence: "evolution",
      correction: `${hausse ? "Augmenter" : "Diminuer"} de $${t}\\,\\%$, c'est multiplier par $1 ${hausse ? "+" : "-"} \\dfrac{${t}}{100} = ${nb(c)}$.`,
    };
  },
  () => {
    const k = entier(2, 9);
    const [rel, bonne, c] = choix([
      [`u_{n+1} = u_n + ${k}`, 0, `On ajoute $${k}$ à chaque étape : suite arithmétique de raison $${k}$.`],
      [`u_{n+1} = u_n - ${k}`, 0, `On ajoute $-${k}$ à chaque étape : suite arithmétique de raison $-${k}$.`],
      [`u_{n+1} = ${k}u_n`, 1, `On multiplie par $${k}$ à chaque étape : suite géométrique de raison $${k}$.`],
      [`u_{n+1} = \\dfrac{u_n}{${k}}`, 1, `On multiplie par $\\dfrac{1}{${k}}$ : suite géométrique de raison $\\dfrac{1}{${k}}$.`],
      [`u_{n+1} = ${k}u_n + 1`, 2, `Par exemple avec $u_0 = 0$ : $u_1 = 1$, $u_2 = ${k + 1}$ ; les différences $1$ et $${k}$ ne sont pas égales et $u_0 = 0$ empêche un quotient constant : ni arithmétique, ni géométrique en général.`],
      [`u_{n+1} = u_n + ${k}n`, 2, `La différence $u_{n+1} - u_n = ${k}n$ n'est pas constante : la suite n'est pas arithmétique, ni géométrique en général.`],
    ]);
    return {
      texte: `Une suite vérifie $${rel}$ pour tout $n \\in \\mathbb{N}$. Elle est :`,
      reponse: qcm(["arithmétique", "géométrique", "ni l'un ni l'autre en général"], bonne), competence: "nature", correction: c,
    };
  },
  () => {
    const u0 = entier(-10, 10), r = entierNonNul(-6, 6);
    return {
      texte: `$(u_n)$ est arithmétique de premier terme $${u0}$ et de raison $${r}$. Elle est :`,
      reponse: qcm(["croissante", "décroissante", "ni croissante ni décroissante"], r > 0 ? 0 : 1), competence: "variation",
      correction: `$u_{n+1} - u_n = r = ${r} ${r > 0 ? "> 0" : "< 0"}$ : la suite est ${r > 0 ? "croissante" : "décroissante"}.`,
    };
  },
  () => {
    const u0 = entier(1, 9), [q, b, c] = choix([
      [1.5, 0, "$u_0 > 0$ et $q > 1$ : la suite est croissante."],
      [3, 0, "$u_0 > 0$ et $q > 1$ : la suite est croissante."],
      [0.5, 1, "$u_0 > 0$ et $0 < q < 1$ : la suite est décroissante."],
      [0.8, 1, "$u_0 > 0$ et $0 < q < 1$ : la suite est décroissante."],
      [-2, 2, "$q < 0$ : les termes changent de signe à chaque rang, la suite n'est pas monotone."],
      [-0.5, 2, "$q < 0$ : les termes changent de signe à chaque rang, la suite n'est pas monotone."],
    ]);
    return {
      texte: `$(u_n)$ est géométrique de premier terme $u_0 = ${u0}$ et de raison $${nb(q)}$. Elle est :`,
      reponse: qcm(["croissante", "décroissante", "ni croissante ni décroissante"], b), competence: "variation", correction: c,
    };
  },
  () => {
    const u0 = entier(0, 50), r = entier(3, 12), S = u0 + r * entier(5, 20) + entier(1, r - 1);
    const n = Math.floor((S - u0) / r) + 1;
    return {
      texte: `Pour tout $n \\in \\mathbb{N}$, $u_n = ${u0} + ${r}n$. Quel est le plus petit entier $n$ tel que $u_n > ${S}$ ?`,
      reponse: valeur(n), competence: "seuil",
      correction: `$${u0} + ${r}n > ${S} \\iff n > \\dfrac{${S - u0}}{${r}} \\approx ${arrondi((S - u0) / r, 2)}$. Le plus petit entier est $${n}$.`,
    };
  },
  () => {
    const u0 = entier(-10, 20), r = entierNonNul(-4, 6), M = entier(9, 20), uM = u0 + M * r;
    const S = ((M + 1) * (u0 + uM)) / 2;
    return {
      texte: `$(u_n)$ est arithmétique, $u_0 = ${u0}$, raison $${r}$. Calculer $u_0 + u_1 + \\dots + u_{${M}}$.`,
      reponse: valeur(S), competence: "sommes",
      correction: `$u_{${M}} = ${u0} + ${M} \\times ${par(r)} = ${uM}$. La somme de $${M + 1}$ termes vaut $${M + 1} \\times \\dfrac{u_0 + u_{${M}}}{2} = ${M + 1} \\times \\dfrac{${u0} + ${par(uM)}}{2} = ${S}$.`,
    };
  },
  () => {
    const a = entierNonNul(-3, 3), b = entier(-6, 6), c = entier(-9, 9);
    const d = texSomme([[2 * a, "n"], [a + b, ""]]);
    return {
      texte: `$u_n = ${texSomme([[a, "n^2"], [b, "n"], [c, ""]])}$. Exprimer $u_{n+1} - u_n$ en fonction de $n$.`,
      reponse: expr(txtSomme([[2 * a, "n"], [a + b, ""]]), d, N), competence: "variation",
      correction: `$u_{n+1} - u_n = ${par(a)}\\left((n+1)^2 - n^2\\right) + ${par(b)}\\left((n+1) - n\\right) = ${par(a)}(2n + 1) + ${par(b)} = ${d}$.`,
    };
  },
  () => {
    const [f, r, c] = choix([
      ["u_n = 3n + 2", "arithmétique de raison $3$", "$u_{n+1} - u_n = 3$."],
      ["u_n = 5 - 2n", "arithmétique de raison $-2$", "$u_{n+1} - u_n = -2$."],
      ["u_n = 4 \\times 3^n", "géométrique de raison $3$", "$\\dfrac{u_{n+1}}{u_n} = 3$."],
      ["u_n = \\dfrac{7}{2^n}", "géométrique de raison $\\dfrac{1}{2}$", "$u_n = 7 \\times \\left(\\dfrac{1}{2}\\right)^n$."],
      ["u_n = n^2 + 1", "ni arithmétique ni géométrique", "$u_0 = 1$, $u_1 = 2$, $u_2 = 5$ : ni différence ni quotient constants."],
    ]);
    return {
      texte: `La suite définie par $${f}$ est :`,
      reponse: qcmMelange(r, ...["arithmétique de raison $3$", "géométrique de raison $3$", "ni arithmétique ni géométrique", "arithmétique de raison $-2$"].filter((o) => o !== r).slice(0, 3)),
      competence: "nature", correction: c,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const u0 = entier(5, 30) * 10, r = entier(2, 8) * 5, M = entier(10, 24);
    return {
      titre: "Épargne mensuelle",
      enonce: `Léa possède $${u0}$ € ; chaque mois, elle ajoute $${r}$ € à son épargne. On note $u_n$ la somme dont elle dispose au bout de $n$ mois, avec $u_0 = ${u0}$.`,
      questions: [
        { texte: "Calculer $u_1$.", reponse: valeur(u0 + r), competence: "termes", correction: `$u_1 = ${u0} + ${r} = ${u0 + r}$.` },
        { texte: "La suite $(u_n)$ est :", reponse: qcm(["arithmétique", "géométrique", "ni l'un ni l'autre"], 0), competence: "nature", correction: `$u_{n+1} = u_n + ${r}$ : suite arithmétique de raison $${r}$.` },
        { texte: "Exprimer $u_n$ en fonction de $n$.", reponse: expr(`${u0}+${r}*n`, `${u0} + ${r}n`, N), competence: "arithmetique", correction: `$u_n = u_0 + nr = ${u0} + ${r}n$.` },
        { texte: `Combien possède-t-elle au bout de $${M}$ mois ?`, reponse: valeur(u0 + r * M), competence: "arithmetique", correction: `$u_{${M}} = ${u0} + ${r} \\times ${M} = ${u0 + r * M}$ €.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const a = entier(1, 4), b = entier(-5, 5), u0 = entier(-3, 5), k = entier(-3, 4);
    const v = (n) => n * n + k * n;
    const u1 = a * u0 + b, u2 = a * u1 + b;
    return {
      titre: "Deux modes de génération",
      enonce: `On définit $(u_n)$ par $u_0 = ${u0}$ et $u_{n+1} = ${texSomme([[a, "u_n"], [b, ""]])}$, et $(v_n)$ par $v_n = ${texSomme([[1, "n^2"], [k, "n"]])}$ pour tout $n \\in \\mathbb{N}$.`,
      questions: [
        { texte: "$(u_n)$ est définie :", reponse: qcm(["par récurrence", "de façon explicite"], 0), competence: "generation", correction: "Chaque terme est calculé à partir du précédent : c'est une définition par récurrence." },
        { texte: "Calculer $u_2$.", reponse: valeur(u2), competence: "termes", correction: `$u_1 = ${a} \\times ${par(u0)} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${u1}$, puis $u_2 = ${a} \\times ${par(u1)} ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${u2}$.` },
        { texte: "Calculer $v_{10}$.", reponse: valeur(v(10)), competence: "termes", correction: `Définition explicite : on remplace $n$ par $10$, $v_{10} = 10^2${k === 0 ? "" : ` ${k < 0 ? "-" : "+"} ${Math.abs(k)} \\times 10`} = ${v(10)}$.` },
        { texte: "Exprimer $v_{n+1}$ en fonction de $n$ (forme développée).", reponse: expr(`n^2+${2 + k}*n+${1 + k}`, texSomme([[1, "n^2"], [2 + k, "n"], [1 + k, ""]]), N), competence: "generation", correction: `$v_{n+1} = ${texSomme([[1, "(n+1)^2"], [k, "(n+1)"]])} = ${texSomme([[1, "n^2"], [2 + k, "n"], [1 + k, ""]])}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const t = choix([2, 3, 4, 5, 6, 8]), P0 = entier(2, 9) * 1000, M = entier(5, 12), q = 1 + t / 100;
    const PM = P0 * q ** M;
    return {
      titre: "Croissance d'une population",
      enonce: `Une ville compte $${P0}$ habitants en 2025 et sa population augmente de $${t}\\,\\%$ par an. On note $P_n$ la population en $2025 + n$.`,
      questions: [
        { texte: "Calculer $P_1$.", reponse: valeur(P0 * q), competence: "evolution", correction: `$P_1 = ${P0} \\times ${nb(q)} = ${nb(P0 * q)}$.` },
        { texte: "La suite $(P_n)$ est géométrique. Quelle est sa raison ?", reponse: valeur(q), competence: "geometrique", correction: `Augmenter de $${t}\\,\\%$ revient à multiplier par $${nb(q)}$ : $P_{n+1} = ${nb(q)}P_n$.` },
        { texte: "Exprimer $P_n$ en fonction de $n$.", reponse: expr(`${P0}*${q}^n`, `${P0} \\times ${nb(q)}^n`, N), competence: "geometrique", correction: `$P_n = P_0 \\times q^n = ${P0} \\times ${nb(q)}^n$.` },
        { texte: `Population en $${2025 + M}$, arrondie à l'unité :`, reponse: arrondie(PM, 0), competence: "evolution", correction: `$P_{${M}} = ${P0} \\times ${nb(q)}^{${M}} \\approx ${Math.round(PM)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = choix([1, -1, 2, -2]), x0 = entier(2, 6);
    const b = -a * (2 * x0 + 1), c = entier(-9, 9);
    // u_{n+1} - u_n = 2an + a + b = a(2n + 1 - 2x0 - 1) = 2a(n - x0) : change de signe en x0
    const d = (n) => 2 * a * n + a + b;
    return {
      titre: "Sens de variation par la différence",
      enonce: `Pour tout $n \\in \\mathbb{N}$, $u_n = ${texSomme([[a, "n^2"], [b, "n"], [c, ""]])}$.`,
      questions: [
        { texte: "Exprimer $u_{n+1} - u_n$ en fonction de $n$.", reponse: expr(txtSomme([[2 * a, "n"], [a + b, ""]]), texSomme([[2 * a, "n"], [a + b, ""]]), N), competence: "variation", correction: `$u_{n+1} - u_n = ${par(a)}\\left((n+1)^2 - n^2\\right) ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${par(a)}(2n + 1) ${b < 0 ? "-" : "+"} ${Math.abs(b)} = ${texSomme([[2 * a, "n"], [a + b, ""]])}$.` },
        { texte: `Valeur de $n$ pour laquelle $u_{n+1} - u_n = 0$ :`, reponse: valeur(x0), competence: "variation", correction: `$${texSomme([[2 * a, "n"], [a + b, ""]])} = 0 \\iff n = ${x0}$.` },
        { texte: `À partir du rang $${x0}$, la suite $(u_n)$ est :`, reponse: qcm(["croissante", "décroissante"], d(x0 + 1) > 0 ? 0 : 1), competence: "variation", correction: `Pour $n \\geq ${x0}$, $u_{n+1} - u_n ${a > 0 ? "\\geq" : "\\leq"} 0$ : la suite est ${a > 0 ? "croissante" : "décroissante"} à partir du rang $${x0}$.` },
        { texte: `${a > 0 ? "Plus petit" : "Plus grand"} terme de la suite :`, reponse: valeur(a * x0 * x0 + b * x0 + c), competence: "termes", correction: `La suite est ${a > 0 ? "décroissante" : "croissante"} jusqu'au rang $${x0}$ puis ${a > 0 ? "croissante" : "décroissante"} ($u_{${x0 + 1}} = u_{${x0}}$) : ce terme est $u_{${x0}} = ${a * x0 * x0 + b * x0 + c}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const s0 = entier(18, 26) * 1000, r = entier(4, 12) * 50, M = entier(8, 15);
    const sM = s0 + (M - 1) * r, tot = (M * (s0 + sM)) / 2;
    return {
      titre: "Salaire et somme des termes",
      enonce: `Un salarié est embauché avec un salaire annuel de $${s0}$ € la première année ; son salaire augmente ensuite de $${r}$ € par an. On note $s_1 = ${s0}$ le salaire de la première année et $s_n$ celui de la $n$-ième année.`,
      questions: [
        { texte: "Exprimer $s_n$ en fonction de $n$.", reponse: expr(`${s0}+${r}*(n-1)`, `${s0} + ${r}(n - 1)`, N), competence: "arithmetique", correction: `$(s_n)$ est arithmétique de raison $${r}$ et de premier terme $s_1$ : $s_n = s_1 + (n - 1)r = ${s0} + ${r}(n - 1)$.` },
        { texte: `Salaire de la $${M}$-ième année :`, reponse: valeur(sM), competence: "arithmetique", correction: `$s_{${M}} = ${s0} + ${r} \\times ${M - 1} = ${sM}$ €.` },
        { texte: `Somme totale perçue sur les $${M}$ premières années :`, reponse: valeur(tot), competence: "sommes", correction: `$s_1 + \\dots + s_{${M}} = ${M} \\times \\dfrac{s_1 + s_{${M}}}{2} = ${M} \\times \\dfrac{${s0} + ${sM}}{2} = ${tot}$ €.` },
        { texte: `En quelle année (valeur de $n$) le salaire dépasse-t-il pour la première fois $${s0 + r * (M + 3) - r / 2}$ € ?`, reponse: valeur(M + 4), competence: "seuil", correction: `$${s0} + ${r}(n - 1) > ${s0 + r * (M + 3) - r / 2} \\iff ${r}(n - 1) > ${r * (M + 3) - r / 2} \\iff n - 1 > ${nb(M + 2.5)}$, donc $n > ${nb(M + 3.5)}$ et $n = ${M + 4}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [t, q] = choix([[5, 1.05], [4, 1.04], [8, 1.08], [10, 1.1], [3, 1.03], [6, 1.06]]);
    const C0 = entier(2, 9) * 500, k = choix([1.5, 2]);
    const n = premierN((m) => C0 * q ** m, k * C0);
    return {
      titre: "Seuil par un algorithme",
      enonce: `Un capital de $${C0}$ € est placé à intérêts composés au taux annuel de $${t}\\,\\%$. On note $C_n$ le capital au bout de $n$ années. On considère le programme :${code([`C = ${C0}`, "n = 0", `while C <= ${nb(k * C0).replace("{,}", ".")}:`, `    C = C * ${q}`, "    n = n + 1", "print(n)"])}`,
      questions: [
        { texte: "Exprimer $C_n$ en fonction de $n$.", reponse: expr(`${C0}*${q}^n`, `${C0} \\times ${nb(q)}^n`, N), competence: "geometrique", correction: `$(C_n)$ est géométrique de raison $${nb(q)}$ : $C_n = ${C0} \\times ${nb(q)}^n$.` },
        { texte: "Capital au bout de $3$ ans, arrondi au centime :", reponse: arrondie(C0 * q ** 3, 2), competence: "evolution", correction: `$C_3 = ${C0} \\times ${nb(q)}^3 \\approx ${arrondi(C0 * q ** 3, 2)}$ €.` },
        { texte: "Que représente la valeur affichée par le programme ?", reponse: qcmMelange(`le nombre d'années nécessaires pour que le capital dépasse $${nb(k * C0)}$ €`, `le capital au bout de $${nb(k * C0)}$ ans`, "le capital au bout de $n$ années"), competence: "seuil", correction: `La boucle s'arrête dès que $C > ${nb(k * C0)}$ : $n$ est le premier rang où le capital dépasse $${nb(k * C0)}$ €.` },
        { texte: "Valeur affichée :", reponse: valeur(n), competence: "seuil", correction: `À la calculatrice : $C_{${n - 1}} \\approx ${arrondi(C0 * q ** (n - 1), 2)} \\leq ${nb(k * C0)}$ et $C_{${n}} \\approx ${arrondi(C0 * q ** n, 2)} > ${nb(k * C0)}$. Le programme affiche $${n}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const [a, at] = choix([[0.5, "0{,}5"], [0.8, "0{,}8"], [0.9, "0{,}9"], [0.6, "0{,}6"], [0.75, "0{,}75"]]);
    const L = entier(4, 20) * 20, b = Math.round(L * (1 - a) * 1e9) / 1e9;
    let u0 = entier(0, 10) * 20; if (u0 === L) u0 += 20;
    const v0 = u0 - L, u1 = a * u0 + b;
    return {
      titre: "Un modèle discret avec suite auxiliaire",
      enonce: `Un lac contient $${u0}$ tonnes d'algues. Chaque année, $${nb(Math.round((1 - a) * 100))}\\,\\%$ des algues disparaissent, puis $${nb(b)}$ tonnes nouvelles apparaissent. On note $u_n$ la masse d'algues (en tonnes) au bout de $n$ années, donc $u_{n+1} = ${at}u_n + ${nb(b)}$. On pose $v_n = u_n - ${L}$.`,
      questions: [
        { texte: "Calculer $u_1$.", reponse: valeur(u1), competence: "termes", correction: `$u_1 = ${at} \\times ${u0} + ${nb(b)} = ${nb(u1)}$.` },
        { texte: "Calculer $v_0$.", reponse: valeur(v0), competence: "termes", correction: `$v_0 = u_0 - ${L} = ${v0}$.` },
        { texte: "$(v_n)$ est géométrique. Quelle est sa raison ?", reponse: valeur(a), competence: "nature", correction: `$v_{n+1} = u_{n+1} - ${L} = ${at}u_n + ${nb(b)} - ${L} = ${at}u_n - ${nb(a * L)} = ${at}(u_n - ${L}) = ${at}v_n$.` },
        { texte: "Exprimer $u_n$ en fonction de $n$.", reponse: expr(`${L}+(${v0})*${a}^n`, `${L} ${v0 < 0 ? "-" : "+"} ${Math.abs(v0)} \\times ${at}^n`, N), competence: "geometrique", correction: `$v_n = ${v0} \\times ${at}^n$ et $u_n = v_n + ${L} = ${L} ${v0 < 0 ? "-" : "+"} ${Math.abs(v0)} \\times ${at}^n$.` },
        { texte: "La suite $(u_n)$ est :", reponse: qcm(["croissante", "décroissante"], v0 < 0 ? 0 : 1), competence: "variation", correction: `$${at}^n$ décroît, ${v0 < 0 ? `et on le multiplie par $${v0} < 0$ : $v_n$ croît` : `et on le multiplie par $${v0} > 0$ : $v_n$ décroît`}, donc $(u_n)$ est ${v0 < 0 ? "croissante" : "décroissante"}.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    let A0, t, q, r, a, g, n;
    const M = 10;
    do {
      A0 = entier(20, 30) * 1000; t = choix([2, 3, 4]); q = 1 + t / 100;
      r = Math.ceil((A0 * t) / 10000) * 100 + entier(1, 3) * 100;
      a = (k) => A0 + k * r; g = (k) => A0 * q ** k;
      n = premierN((m) => g(m) - a(m), 0);
    } while (n < 6 || n > 30);
    const B0 = A0;
    const SA = ((M + 1) * (a(0) + a(M))) / 2, SB = (B0 * (q ** (M + 1) - 1)) / (q - 1);
    return {
      titre: "Comparer deux contrats",
      enonce: `Deux contrats de travail sont proposés, avec le même salaire annuel initial de $${A0}$ € l'année $0$. Contrat A : augmentation de $${r}$ € par an. Contrat B : augmentation de $${t}\\,\\%$ par an. On note $a_n$ et $b_n$ les salaires de l'année $n$.`,
      questions: [
        { texte: "Exprimer $a_n$ en fonction de $n$.", reponse: expr(`${A0}+${r}*n`, `${A0} + ${r}n`, N), competence: "arithmetique", correction: `$(a_n)$ est arithmétique de raison $${r}$ : $a_n = ${A0} + ${r}n$.` },
        { texte: "Exprimer $b_n$ en fonction de $n$.", reponse: expr(`${B0}*${q}^n`, `${B0} \\times ${nb(q)}^n`, N), competence: "geometrique", correction: `$(b_n)$ est géométrique de raison $${nb(q)}$ : $b_n = ${B0} \\times ${nb(q)}^n$.` },
        { texte: `Total perçu avec le contrat A de l'année $0$ à l'année $${M}$ incluse :`, reponse: valeur(SA), competence: "sommes", correction: `$a_0 + \\dots + a_{${M}} = ${M + 1} \\times \\dfrac{${a(0)} + ${a(M)}}{2} = ${SA}$ €.` },
        { texte: `Total perçu avec le contrat B sur la même période, arrondi à l'euro :`, reponse: arrondie(SB, 0), competence: "sommes", correction: `$b_0 + \\dots + b_{${M}} = ${B0} \\times \\dfrac{1 - ${nb(q)}^{${M + 1}}}{1 - ${nb(q)}} \\approx ${Math.round(SB)}$ €.` },
        { texte: "À partir de quelle année $n \\geq 1$ le salaire du contrat B dépasse-t-il celui du contrat A ?", reponse: valeur(n), competence: "seuil", correction: `On calcule $b_n - a_n$ (tableur ou algorithme) : $b_{${n - 1}} - a_{${n - 1}} \\approx ${arrondi(g(n - 1) - a(n - 1), 0)} \\leq 0$ et $b_{${n}} - a_{${n}} \\approx ${arrondi(g(n) - a(n), 0)} > 0$. Réponse : $n = ${n}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
