// Banque d'exercices interactifs : Première, Vocabulaire ensembliste et logique.
import { entier, choix, melanger, pgcd, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";

const competences = {
  ensembles: { libelle: "Ensembles de nombres, appartenance, inclusion", partie: "Cours", titre: "1. Ensembles, appartenance, inclusion" },
  operations: { libelle: "Intersection, réunion, complémentaire", partie: "Cours", titre: "2. Intersection, réunion, complémentaire" },
  cardinal: { libelle: "Dénombrer une réunion, une intersection", partie: "Cours", titre: "2. Intersection, réunion, complémentaire" },
  implication: { libelle: "Implication et équivalence", partie: "Cours", titre: "6. Implication, réciproque, contraposée, équivalence" },
  reciproque: { libelle: "Réciproque et contraposée", partie: "Cours", titre: "6. Implication, réciproque, contraposée, équivalence" },
  quantificateurs: { libelle: "Quantificateurs « pour tout », « il existe »", partie: "Cours", titre: "5. Quantificateurs et contre-exemple" },
  negation: { libelle: "Négation d'une proposition", partie: "Fiches méthodes", titre: "Écrire la négation d'une proposition" },
  contreExemple: { libelle: "Contre-exemple", partie: "Fiches méthodes", titre: "Montrer qu'une proposition est fausse" },
  cns: { libelle: "Condition nécessaire, condition suffisante", partie: "Cours", titre: "6. Implication, réciproque, contraposée, équivalence" },
};

const ens = (t) => (t.length ? `\\{${[...t].sort((a, b) => a - b).join("\\,;")}\\}` : "\\varnothing");
const partie = (E) => E.filter(() => Math.random() < 0.5);
const ppcm = (a, b) => (a * b) / pgcd(a, b);
const nbMultiples = (k, N) => Math.floor(N / k);
// Nombre d'entiers dans [a ; b] (bornes fermées si fa / fb)
const entiersDans = (a, fa, b, fb) => { let n = 0; for (let k = Math.ceil(a); k <= Math.floor(b); k++) if ((k > a || fa) && (k < b || fb)) n++; return n; };
const crochetG = (f) => (f ? "[" : "]"), crochetD = (f) => (f ? "]" : "[");
const intervalle = (a, fa, b, fb) => `\\left${crochetG(fa)}${a}\\,;${b}\\right${crochetD(fb)}`;

const automatismes = [
  () => {
    const a = entier(8, 25), b = entier(8, 25), i = entier(1, Math.min(a, b) - 2);
    return {
      texte: `$A$ a $${a}$ éléments, $B$ en a $${b}$ et $A \\cap B$ en a $${i}$. Combien d'éléments a $A \\cup B$ ?`,
      reponse: valeur(a + b - i), competence: "cardinal",
      correction: `Les éléments communs sont comptés deux fois dans $${a} + ${b}$ : $\\mathrm{card}(A \\cup B) = ${a} + ${b} - ${i} = ${a + b - i}$.`,
    };
  },
  () => {
    const a = entier(8, 25), b = entier(8, 25), i = entier(1, Math.min(a, b) - 2), u = a + b - i;
    return {
      texte: `$A$ a $${a}$ éléments, $B$ en a $${b}$ et $A \\cup B$ en a $${u}$. Combien d'éléments a $A \\cap B$ ?`,
      reponse: valeur(i), competence: "cardinal",
      correction: `$\\mathrm{card}(A \\cup B) = \\mathrm{card}(A) + \\mathrm{card}(B) - \\mathrm{card}(A \\cap B)$, donc $\\mathrm{card}(A \\cap B) = ${a} + ${b} - ${u} = ${i}$.`,
    };
  },
  () => {
    const E = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], A = partie(E), B = partie(E);
    const [op, r, nom] = choix([
      ["A \\cap B", A.filter((x) => B.includes(x)), "les éléments communs à $A$ et $B$"],
      ["A \\cup B", E.filter((x) => A.includes(x) || B.includes(x)), "les éléments de $A$ ou de $B$"],
      ["\\overline{A}", E.filter((x) => !A.includes(x)), "les éléments de $E$ qui ne sont pas dans $A$"],
      ["\\overline{A} \\cap B", B.filter((x) => !A.includes(x)), "les éléments de $B$ qui ne sont pas dans $A$"],
    ]);
    return {
      texte: `$E = \\{1\\,;2\\,;\\dots\\,;10\\}$, $A = ${ens(A)}$ et $B = ${ens(B)}$. Combien d'éléments a $${op}$ ?`,
      reponse: valeur(r.length), competence: "operations",
      correction: `$${op}$ contient ${nom} : $${ens(r)}$, soit $${r.length}$ élément${r.length > 1 ? "s" : ""}.`,
    };
  },
  () => {
    const n = entier(2, 9), p = entier(2, 9), q = choix([3, 6, 7, 9, 11]);
    const [t, v, c] = choix([
      [`$-${n} \\in \\mathbb{N}$`, false, `$-${n}$ est négatif : il appartient à $\\mathbb{Z}$, pas à $\\mathbb{N}$.`],
      [`$-${n} \\in \\mathbb{Z}$`, true, `$-${n}$ est un entier relatif.`],
      [`$\\dfrac{${n * p}}{${p}} \\in \\mathbb{N}$`, true, `$\\dfrac{${n * p}}{${p}} = ${n}$, entier naturel.`],
      [`$\\dfrac{1}{${q}} \\in \\mathbb{D}$`, false, `$\\dfrac{1}{${q}}$ n'a pas d'écriture décimale finie (son dénominateur irréductible n'est pas de la forme $2^a5^b$).`],
      [`$\\dfrac{${n}}{4} \\in \\mathbb{D}$`, true, `$\\dfrac{${n}}{4} = ${String(n / 4).replace(".", "{,}")}$ a une écriture décimale finie.`],
      ["$\\sqrt{2} \\in \\mathbb{Q}$", false, "$\\sqrt{2}$ est irrationnel."],
      [`$\\sqrt{${n * n}} \\in \\mathbb{N}$`, true, `$\\sqrt{${n * n}} = ${n}$.`],
      ["$\\pi \\in \\mathbb{R}$", true, "$\\pi$ est un nombre réel (irrationnel)."],
      [`$0{,}${n} \\in \\mathbb{Q}$`, true, `$0{,}${n} = \\dfrac{${n}}{10}$ est un quotient d'entiers.`],
    ]);
    return { texte: `Vrai ou faux ? ${t}`, reponse: vraiFaux(v), competence: "ensembles", correction: c };
  },
  () => {
    const [t, v, c] = choix([
      ["$\\mathbb{N} \\subset \\mathbb{Z}$", true, "Tout entier naturel est un entier relatif."],
      ["$\\mathbb{Q} \\subset \\mathbb{D}$", false, "$\\dfrac{1}{3}$ est rationnel mais n'est pas décimal."],
      ["$\\mathbb{D} \\subset \\mathbb{Q}$", true, "Un décimal s'écrit $\\dfrac{a}{10^n}$ : c'est un rationnel."],
      ["$\\mathbb{R} \\subset \\mathbb{Q}$", false, "$\\sqrt{2}$ est réel mais pas rationnel."],
      ["$\\mathbb{Z} \\subset \\mathbb{N}$", false, "$-1 \\in \\mathbb{Z}$ mais $-1 \\notin \\mathbb{N}$."],
      ["$[1\\,;2] \\subset \\left]0\\,;3\\right[$", true, "Tout réel compris entre $1$ et $2$ est strictement compris entre $0$ et $3$."],
      ["$\\left]0\\,;3\\right[ \\subset [0\\,;2]$", false, "$2{,}5$ appartient au premier intervalle mais pas au second."],
    ]);
    return { texte: `Vrai ou faux ? ${t}`, reponse: vraiFaux(v), competence: "ensembles", correction: c };
  },
  () => {
    const a = entier(-6, 2), b = a + entier(4, 9), c = entier(a + 1, b - 1), d = b + entier(2, 6);
    const fa = choix([true, false]), fb = choix([true, false]), fc = choix([true, false]), fd = choix([true, false]);
    const n = entiersDans(c, fc, b, fb);
    return {
      texte: `$A = ${intervalle(a, fa, b, fb)}$ et $B = ${intervalle(c, fc, d, fd)}$. Combien d'entiers appartiennent à $A \\cap B$ ?`,
      reponse: valeur(n), competence: "operations",
      correction: `$A \\cap B = ${intervalle(c, fc, b, fb)}$ (réels à la fois dans $A$ et dans $B$), qui contient $${n}$ entier${n > 1 ? "s" : ""}.`,
    };
  },
  () => {
    const k = entier(2, 9);
    const [p, neg, autres] = choix([
      ["Tous les élèves de la classe ont réussi.", "Au moins un élève de la classe n'a pas réussi.", ["Aucun élève de la classe n'a réussi.", "Tous les élèves de la classe ont échoué."]],
      [`Il existe un réel $x$ tel que $x^2 = ${k}$.`, `Pour tout réel $x$, $x^2 \\neq ${k}$.`, [`Il existe un réel $x$ tel que $x^2 \\neq ${k}$.`, `Pour tout réel $x$, $x^2 = ${k}$.`]],
      [`Pour tout entier $n$, $u_n \\leq ${k}$.`, `Il existe un entier $n$ tel que $u_n > ${k}$.`, [`Pour tout entier $n$, $u_n > ${k}$.`, `Il existe un entier $n$ tel que $u_n \\leq ${k}$.`]],
      [`Pour tout réel $x$, $f(x) > ${k}$.`, `Il existe un réel $x$ tel que $f(x) \\leq ${k}$.`, [`Pour tout réel $x$, $f(x) \\leq ${k}$.`, `Il existe un réel $x$ tel que $f(x) < ${k}$.`]],
    ]);
    return { texte: `Négation de : « ${p} »`, reponse: qcmMelange(neg, ...autres), competence: "negation", correction: `On échange « pour tout » et « il existe », puis on nie la propriété : « ${neg} »` };
  },
  () => {
    const k = entier(2, 9);
    const [p, neg, autres] = choix([
      [`$x > ${k}$ et $y > ${k}$`, `$x \\leq ${k}$ ou $y \\leq ${k}$`, [`$x \\leq ${k}$ et $y \\leq ${k}$`, `$x < ${k}$ ou $y < ${k}$`]],
      ["$a = 0$ ou $b = 0$", "$a \\neq 0$ et $b \\neq 0$", ["$a \\neq 0$ ou $b \\neq 0$", "$a = 0$ et $b = 0$"]],
      [`$n$ est pair et $n \\geq ${k}$`, `$n$ est impair ou $n < ${k}$`, [`$n$ est impair et $n < ${k}$`, `$n$ est impair ou $n \\leq ${k}$`]],
      [`$x \\in A$ ou $x \\in B$`, `$x \\notin A$ et $x \\notin B$`, [`$x \\notin A$ ou $x \\notin B$`, `$x \\in A$ et $x \\in B$`]],
    ]);
    return { texte: `Négation de : « ${p} »`, reponse: qcmMelange(neg, ...autres), competence: "negation", correction: `La négation de « $P$ et $Q$ » est « non $P$ ou non $Q$ », celle de « $P$ ou $Q$ » est « non $P$ et non $Q$ » : « ${neg} ».` };
  },
  () => {
    const [P, Q, rec, contra] = choix([
      ["$n$ est multiple de $4$", "$n$ est pair", "Si $n$ est pair, alors $n$ est multiple de $4$.", "Si $n$ est impair, alors $n$ n'est pas multiple de $4$."],
      ["$ABCD$ est un carré", "$ABCD$ est un losange", "Si $ABCD$ est un losange, alors $ABCD$ est un carré.", "Si $ABCD$ n'est pas un losange, alors $ABCD$ n'est pas un carré."],
      ["$x = 3$", "$x^2 = 9$", "Si $x^2 = 9$, alors $x = 3$.", "Si $x^2 \\neq 9$, alors $x \\neq 3$."],
      ["$\\Delta > 0$", "le trinôme a deux racines", "Si le trinôme a deux racines, alors $\\Delta > 0$.", "Si le trinôme n'a pas deux racines, alors $\\Delta \\leq 0$."],
      ["un triangle est rectangle", "il vérifie l'égalité de Pythagore", "Si un triangle vérifie l'égalité de Pythagore, alors il est rectangle.", "Si un triangle ne vérifie pas l'égalité de Pythagore, alors il n'est pas rectangle."],
    ]);
    const quoi = choix(["réciproque", "contraposée"]);
    const bonne = quoi === "réciproque" ? rec : contra;
    return {
      texte: `Quelle est la ${quoi} de « Si ${P}, alors ${Q} » ?`,
      reponse: qcmMelange(bonne, quoi === "réciproque" ? contra : rec, `Si ${P}, alors ${Q}.`.replace("Si $", "Si $").replace(/^Si /, "Si non (").replace(", alors", "), alors non (").replace(/\.$/, ").")),
      competence: "reciproque",
      correction: quoi === "réciproque" ? "La réciproque de « $P \\Rightarrow Q$ » est « $Q \\Rightarrow P$ »." : "La contraposée de « $P \\Rightarrow Q$ » est « non $Q \\Rightarrow$ non $P$ » ; elle a la même valeur de vérité que l'implication.",
    };
  },
  () => {
    const k = entier(2, 9);
    const [t, v, c] = choix([
      [`Si $x = ${k}$, alors $x^2 = ${k * k}$.`, true, `$${k}^2 = ${k * k}$.`],
      [`Si $x^2 = ${k * k}$, alors $x = ${k}$.`, false, `Contre-exemple : $x = -${k}$ vérifie $x^2 = ${k * k}$.`],
      [`Si $x > ${k}$, alors $x > ${k - 1}$.`, true, `Un réel plus grand que $${k}$ est plus grand que $${k - 1}$.`],
      [`Si $x > ${k - 1}$, alors $x > ${k}$.`, false, `Contre-exemple : $x = ${k - 1}{,}5$.`],
      [`Si $n$ est multiple de $${2 * k}$, alors $n$ est pair.`, true, `$n = ${2 * k}m = 2 \\times ${k}m$.`],
      [`Si $n$ est pair, alors $n$ est multiple de $${2 * k}$.`, false, `Contre-exemple : $n = 2$.`],
      ["Si $ab = 0$, alors $a = 0$.", false, "Contre-exemple : $a = 1$, $b = 0$."],
      ["Si $x < y$, alors $x^2 < y^2$.", false, "Contre-exemple : $x = -3$, $y = 1$ ; $9 > 1$."],
    ]);
    return { texte: `Pour des réels ou des entiers quelconques, l'implication est-elle vraie ? « ${t} »`, reponse: vraiFaux(v), competence: "implication", correction: c };
  },
  () => {
    const [p, q, sens, c] = choix([
      ["$x = 2$", "$x^2 = 4$", 0, "$x = 2 \\Rightarrow x^2 = 4$, mais $x^2 = 4$ n'implique pas $x = 2$ ($x$ peut valoir $-2$)."],
      ["$x^2 = 4$", "$x = 2$", 1, "Seule l'implication $x = 2 \\Rightarrow x^2 = 4$ est vraie."],
      ["$x > 3$", "$x > 1$", 0, "Si $x > 3$ alors $x > 1$ ; la réciproque est fausse ($x = 2$)."],
      ["$2x + 1 = 7$", "$x = 3$", 2, "$2x + 1 = 7 \\iff 2x = 6 \\iff x = 3$."],
      ["$n$ est multiple de $6$", "$n$ est pair", 0, "Un multiple de $6$ est pair ; $4$ est pair sans être multiple de $6$."],
      ["$ab = 0$", "$a = 0$", 1, "$a = 0 \\Rightarrow ab = 0$, mais $ab = 0$ peut venir de $b = 0$."],
      ["$x^2 = 0$", "$x = 0$", 2, "Un carré est nul si et seulement si le nombre est nul."],
    ]);
    return { texte: `Quel lien logique entre « ${p} » et « ${q} » ?`, reponse: qcm(["$\\Rightarrow$ seulement", "$\\Leftarrow$ seulement", "$\\Leftrightarrow$"], sens), competence: "implication", correction: c };
  },
  () => {
    const [t, bonne, c] = choix([
      ["Pour que $x^2 = 9$, il suffit que $x = 3$.", 1, "« $x = 3 \\Rightarrow x^2 = 9$ » : $x = 3$ est une condition suffisante."],
      ["Pour qu'un quadrilatère soit un carré, il faut qu'il soit un rectangle.", 0, "« carré $\\Rightarrow$ rectangle » : être un rectangle est nécessaire."],
      ["Être divisible par $4$ pour être pair.", 1, "Divisible par $4$ $\\Rightarrow$ pair, mais pas l'inverse : condition suffisante."],
      ["$\\Delta \\geq 0$ pour que le trinôme ait au moins une racine réelle.", 2, "Un trinôme a une racine réelle si et seulement si $\\Delta \\geq 0$."],
      ["Être positif pour être un carré de réel.", 0, "Un carré est positif, mais être positif suffit aussi ici : tout réel positif $a$ s'écrit $(\\sqrt{a})^2$. C'est en fait nécessaire et suffisant."],
      ["$x > 5$ pour que $x > 2$.", 1, "$x > 5 \\Rightarrow x > 2$ : condition suffisante, non nécessaire ($x = 3$)."],
      ["$x > 0$ pour que $x > 2$.", 0, "$x > 2 \\Rightarrow x > 0$ : condition nécessaire, non suffisante ($x = 1$)."],
    ]);
    const vraie = t.startsWith("Être positif") ? 2 : bonne;
    return { texte: `« ${t} » La première condition est une condition :`, reponse: qcm(["nécessaire", "suffisante", "nécessaire et suffisante"], vraie), competence: "cns", correction: c };
  },
  () => {
    const [t, bonne, autres, c] = choix([
      ["Pour tout réel $x$, $x^2 \\geq x$.", "$x = \\dfrac{1}{2}$", ["$x = 2$", "$x = -1$"], "$\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4} < \\dfrac{1}{2}$."],
      ["Pour tout entier $n$, $n^2 + n + 41$ est premier.", "$n = 41$", ["$n = 1$", "$n = 2$"], "$41^2 + 41 + 41 = 41 \\times 43$ n'est pas premier."],
      ["Pour tous réels $a$ et $b$, $(a + b)^2 = a^2 + b^2$.", "$a = b = 1$", ["$a = b = 0$", "$a = 0$, $b = 1$"], "$(1 + 1)^2 = 4$ alors que $1^2 + 1^2 = 2$."],
      ["Pour tout réel $x$, $\\sqrt{x^2} = x$.", "$x = -2$", ["$x = 2$", "$x = 0$"], "$\\sqrt{(-2)^2} = 2 \\neq -2$."],
      ["Pour tout réel $x \\neq 0$, $\\dfrac{1}{x} < x$.", "$x = \\dfrac{1}{3}$", ["$x = 3$", "$x = 10$"], "$\\dfrac{1}{1/3} = 3 > \\dfrac{1}{3}$."],
      ["Tout nombre premier est impair.", "$2$", ["$3$", "$7$"], "$2$ est premier et pair."],
    ]);
    return { texte: `Quel est un contre-exemple à : « ${t} » ?`, reponse: qcmMelange(bonne, ...autres), competence: "contreExemple", correction: c };
  },
  () => {
    const k = entier(2, 9);
    const [t, v, c] = choix([
      ["Pour tout réel $x$, $x^2 \\geq 0$.", true, "Un carré est toujours positif ou nul."],
      [`Il existe un entier $n$ tel que $n^2 = ${k * k}$.`, true, `$n = ${k}$ convient.`],
      [`Il existe un entier $n$ tel que $2n = ${2 * k + 1}$.`, false, `$${2 * k + 1}$ est impair : il n'est pas le double d'un entier.`],
      [`Pour tout réel $x$, $x + ${k} > x$.`, true, `$x + ${k} - x = ${k} > 0$.`],
      ["Pour tout réel $x$, $-x < 0$.", false, "Contre-exemple : $x = -1$ donne $-x = 1 > 0$."],
      ["Il existe un réel $x$ tel que $x^2 = -1$.", false, "Un carré de réel est positif."],
      ["Pour tout entier $n$, $n(n + 1)$ est pair.", true, "Parmi deux entiers consécutifs, l'un est pair."],
      [`Il existe un réel $x$ tel que $x^2 < x$.`, true, "$x = \\dfrac{1}{2}$ convient."],
    ]);
    return { texte: `Vrai ou faux ? ${t}`, reponse: vraiFaux(v), competence: "quantificateurs", correction: c };
  },
  () => {
    const [a, b] = choix([[2, 3], [2, 5], [3, 5], [3, 4], [4, 6], [2, 7], [6, 9], [4, 10]]), Nn = choix([30, 50, 60, 100, 120]);
    const m = ppcm(a, b), na = nbMultiples(a, Nn), nb_ = nbMultiples(b, Nn), nm = nbMultiples(m, Nn);
    return {
      texte: `Combien d'entiers de $1$ à $${Nn}$ sont multiples de $${a}$ ou de $${b}$ ?`,
      reponse: valeur(na + nb_ - nm), competence: "cardinal",
      correction: `Il y a $${na}$ multiples de $${a}$, $${nb_}$ multiples de $${b}$ et $${nm}$ multiples des deux (les multiples de $${m}$). Donc $${na} + ${nb_} - ${nm} = ${na + nb_ - nm}$.`,
    };
  },
  () => {
    const n = entier(15, 40), k = entier(3, n - 3);
    return {
      texte: `Un ensemble $E$ a $${n}$ éléments et $A \\subset E$ en a $${k}$. Combien d'éléments a le complémentaire $\\overline{A}$ de $A$ dans $E$ ?`,
      reponse: valeur(n - k), competence: "operations",
      correction: `$\\overline{A}$ contient les éléments de $E$ qui ne sont pas dans $A$ : $${n} - ${k} = ${n - k}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const E = Array.from({ length: 15 }, (_, i) => i + 1);
    const k = choix([2, 3]), s = entier(5, 10);
    const A = E.filter((x) => x % k === 0), B = E.filter((x) => x > s);
    const inter = A.filter((x) => B.includes(x)), union = E.filter((x) => A.includes(x) || B.includes(x));
    return {
      titre: "Opérations sur les ensembles",
      enonce: `$E = \\{1\\,;2\\,;\\dots\\,;15\\}$, $A$ est l'ensemble des multiples de $${k}$ de $E$ et $B = ${ens(B)}$.`,
      questions: [
        { texte: "Nombre d'éléments de $A$ :", reponse: valeur(A.length), competence: "ensembles", correction: `$A = ${ens(A)}$.` },
        { texte: "Nombre d'éléments de $A \\cap B$ :", reponse: valeur(inter.length), competence: "operations", correction: `$A \\cap B = ${ens(inter)}$.` },
        { texte: "Nombre d'éléments de $A \\cup B$ :", reponse: valeur(union.length), competence: "cardinal", correction: `$\\mathrm{card}(A \\cup B) = ${A.length} + ${B.length} - ${inter.length} = ${union.length}$.` },
        { texte: "Nombre d'éléments de $\\overline{A \\cup B}$ :", reponse: valeur(15 - union.length), competence: "operations", correction: `$15 - ${union.length} = ${15 - union.length}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const n = entier(2, 9), p = choix([3, 7, 9, 11]), d = choix([2, 4, 5, 8]), m = entier(1, d - 1);
    const items = [
      { t: `$-${n} \\in \\mathbb{N}$`, v: false, c: `$-${n} < 0$ : ce n'est pas un entier naturel.` },
      { t: `$\\dfrac{${n * 3}}{3} \\in \\mathbb{Z}$`, v: true, c: `$\\dfrac{${n * 3}}{3} = ${n}$.` },
      { t: `$\\dfrac{${m}}{${d}} \\in \\mathbb{D}$`, v: true, c: `$\\dfrac{${m}}{${d}} = ${String(m / d).replace(".", "{,}")}$ a une écriture décimale finie.` },
      { t: `$\\dfrac{1}{${p}} \\in \\mathbb{D}$`, v: false, c: `$\\dfrac{1}{${p}}$ n'a pas d'écriture décimale finie : il est rationnel mais pas décimal.` },
      { t: `$\\sqrt{${n * n}} \\in \\mathbb{N}$`, v: true, c: `$\\sqrt{${n * n}} = ${n}$.` },
      { t: "$\\sqrt{3} \\in \\mathbb{Q}$", v: false, c: "$\\sqrt{3}$ est irrationnel." },
    ];
    return { titre: "Appartenance à un ensemble de nombres", enonce: "Ces affirmations sont-elles vraies ou fausses ?", questions: melanger(items).slice(0, 4).map((x) => ({ texte: x.t, reponse: vraiFaux(x.v), competence: "ensembles", correction: x.c })) };
  } },
  { niveau: 2, creer() {
    const a = entier(2, 9);
    return {
      titre: "Écrire des négations",
      enonce: "Choisir la négation de chaque proposition.",
      questions: [
        { texte: `« Pour tout réel $x$, $f(x) \\leq ${a}$ »`, reponse: qcmMelange(`« Il existe un réel $x$ tel que $f(x) > ${a}$ »`, `« Pour tout réel $x$, $f(x) > ${a}$ »`, `« Il existe un réel $x$ tel que $f(x) \\leq ${a}$ »`), competence: "negation", correction: "On remplace « pour tout » par « il existe » et $\\leq$ par $>$." },
        { texte: `« $n$ est pair et $n > ${a}$ »`, reponse: qcmMelange(`« $n$ est impair ou $n \\leq ${a}$ »`, `« $n$ est impair et $n \\leq ${a}$ »`, `« $n$ est impair ou $n < ${a}$ »`), competence: "negation", correction: "La négation de « $P$ et $Q$ » est « non $P$ ou non $Q$ »." },
        { texte: "« Il existe un entier $n$ tel que $u_n < 0$ »", reponse: qcmMelange("« Pour tout entier $n$, $u_n \\geq 0$ »", "« Pour tout entier $n$, $u_n > 0$ »", "« Il existe un entier $n$ tel que $u_n \\geq 0$ »"), competence: "quantificateurs", correction: "On remplace « il existe » par « pour tout » et $<$ par $\\geq$." },
        { texte: "« Tous les triangles de la figure sont isocèles »", reponse: qcmMelange("« Au moins un triangle de la figure n'est pas isocèle »", "« Aucun triangle de la figure n'est isocèle »", "« Tous les triangles de la figure sont équilatéraux »"), competence: "negation", correction: "Il suffit d'un triangle non isocèle pour que l'affirmation soit fausse." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const [k, d] = choix([[4, 2], [6, 2], [6, 3], [9, 3], [10, 5], [10, 2], [15, 5]]);
    return {
      titre: "Implication, réciproque, contraposée",
      enonce: `Pour un entier $n$, on considère $P$ : « $n$ est multiple de $${k}$ » et $Q$ : « $n$ est multiple de $${d}$ ».`,
      questions: [
        { texte: "L'implication $P \\Rightarrow Q$ est vraie.", reponse: vraiFaux(true), competence: "implication", correction: `Si $n = ${k}m$, alors $n = ${d} \\times ${k / d}m$ : $n$ est multiple de $${d}$.` },
        { texte: "La réciproque $Q \\Rightarrow P$ est vraie.", reponse: vraiFaux(false), competence: "reciproque", correction: `Contre-exemple : $n = ${d}$ est multiple de $${d}$ mais pas de $${k}$.` },
        { texte: "La contraposée de $P \\Rightarrow Q$ est :", reponse: qcmMelange(`« si $n$ n'est pas multiple de $${d}$, alors $n$ n'est pas multiple de $${k}$ »`, `« si $n$ est multiple de $${d}$, alors $n$ est multiple de $${k}$ »`, `« si $n$ n'est pas multiple de $${k}$, alors $n$ n'est pas multiple de $${d}$ »`), competence: "reciproque", correction: "Contraposée : non $Q \\Rightarrow$ non $P$." },
        { texte: "La contraposée de $P \\Rightarrow Q$ est vraie.", reponse: vraiFaux(true), competence: "reciproque", correction: "Une implication et sa contraposée ont toujours la même valeur de vérité." },
        { texte: "Pour $P$, la proposition $Q$ est une condition :", reponse: qcm(["nécessaire", "suffisante", "nécessaire et suffisante"], 0), competence: "cns", correction: "$P \\Rightarrow Q$ : $Q$ est nécessaire pour $P$ (mais pas suffisante)." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const N = entier(25, 35), a = entier(10, 18), b = entier(8, 15), i = entier(3, Math.min(a, b) - 2);
    const u = a + b - i;
    return {
      titre: "Sondage dans une classe",
      enonce: `Dans une classe de $${N}$ élèves, $${a}$ pratiquent un sport (ensemble $S$), $${b}$ jouent d'un instrument (ensemble $M$) et $${i}$ font les deux.`,
      questions: [
        { texte: "Nombre d'élèves qui pratiquent un sport mais ne jouent pas d'instrument :", reponse: valeur(a - i), competence: "operations", correction: `C'est $S \\cap \\overline{M}$ : $${a} - ${i} = ${a - i}$.` },
        { texte: "Nombre d'élèves de $S \\cup M$ :", reponse: valeur(u), competence: "cardinal", correction: `$\\mathrm{card}(S \\cup M) = ${a} + ${b} - ${i} = ${u}$.` },
        { texte: "Nombre d'élèves qui ne font ni l'un ni l'autre :", reponse: valeur(N - u), competence: "cardinal", correction: `C'est le complémentaire de $S \\cup M$ : $${N} - ${u} = ${N - u}$.` },
        { texte: "Nombre d'élèves qui font exactement une des deux activités :", reponse: valeur(u - i), competence: "cardinal", correction: `$(${a} - ${i}) + (${b} - ${i}) = ${u - i}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const k = entier(2, 6);
    const items = melanger([
      { t: `Pour tout réel $x$, $(x + ${k})^2 = x^2 + ${k * k}$.`, v: false, c: `Contre-exemple : $x = 1$ donne $${(1 + k) ** 2} \\neq ${1 + k * k}$ (il manque le double produit $${2 * k}x$).`, comp: "contreExemple" },
      { t: `Pour tout réel $x$, $(x - ${k})(x + ${k}) = x^2 - ${k * k}$.`, v: true, c: "C'est l'identité remarquable $(a - b)(a + b) = a^2 - b^2$.", comp: "quantificateurs" },
      { t: `Il existe un réel $x$ tel que $x^2 + ${k} = 0$.`, v: false, c: `$x^2 + ${k} \\geq ${k} > 0$ pour tout réel $x$.`, comp: "quantificateurs" },
      { t: "Pour tout entier naturel $n$, $n^2 \\geq n$.", v: true, c: "Si $n = 0$, $0 \\geq 0$ ; si $n \\geq 1$, $n^2 = n \\times n \\geq n$.", comp: "quantificateurs" },
      { t: "Pour tout réel $x$, $x^2 \\geq x$.", v: false, c: "Contre-exemple : $x = \\dfrac{1}{2}$.", comp: "contreExemple" },
      { t: `Pour tout entier $n$, $${k}n + 1$ est impair.`, v: k % 2 === 0, c: k % 2 === 0 ? `$${k}n$ est pair, donc $${k}n + 1$ est impair.` : `Contre-exemple : $n = 1$ donne $${k + 1}$, pair.`, comp: k % 2 === 0 ? "quantificateurs" : "contreExemple" },
      { t: "Pour tout réel $x > 0$, $\\dfrac{1}{x} \\leq 1$.", v: false, c: "Contre-exemple : $x = \\dfrac{1}{2}$ donne $\\dfrac{1}{x} = 2$.", comp: "contreExemple" },
    ]).slice(0, 4);
    return { titre: "Vrai ou faux : quantificateurs et contre-exemples", enonce: "Ces propositions sont-elles vraies ou fausses ? Pour une proposition fausse, chercher un contre-exemple.", questions: items.map((x) => ({ texte: x.t, reponse: vraiFaux(x.v), competence: x.comp, correction: x.c })) };
  } },
  { niveau: 4, creer() {
    const a = entier(-8, -2), b = entier(1, 6), c = entier(a + 1, b - 1), d = b + entier(2, 6);
    const fa = choix([true, false]), fb = choix([true, false]), fc = choix([true, false]), fd = choix([true, false]);
    const nInter = entiersDans(c, fc, b, fb), nUnion = entiersDans(a, fa, d, fd);
    const nA = entiersDans(a, fa, b, fb);
    const dansI = (x) => (x > c || (x === c && fc)) && (x < b || (x === b && fb));
    const x0 = choix([c, b]);
    return {
      titre: "Intersection et réunion d'intervalles",
      enonce: `On considère $I = ${intervalle(a, fa, b, fb)}$ et $J = ${intervalle(c, fc, d, fd)}$.`,
      questions: [
        { texte: "Nombre d'entiers appartenant à $I$ :", reponse: valeur(nA), competence: "ensembles", correction: `Ce sont les entiers de $${Math.ceil(fa ? a : a + 1)}$ à $${fb ? b : b - 1}$ : $${nA}$ entiers.` },
        { texte: "Nombre d'entiers appartenant à $I \\cap J$ :", reponse: valeur(nInter), competence: "operations", correction: `$I \\cap J = ${intervalle(c, fc, b, fb)}$, qui contient $${nInter}$ entier${nInter > 1 ? "s" : ""}.` },
        { texte: "Nombre d'entiers appartenant à $I \\cup J$ :", reponse: valeur(nUnion), competence: "operations", correction: `Les intervalles se chevauchent : $I \\cup J = ${intervalle(a, fa, d, fd)}$, qui contient $${nUnion}$ entiers.` },
        { texte: `$${x0} \\in I \\cap J$`, reponse: vraiFaux(dansI(x0)), competence: "ensembles", correction: `$I \\cap J = ${intervalle(c, fc, b, fb)}$ : le crochet en $${x0}$ est ${dansI(x0) ? "fermé, donc $" + x0 + "$ y appartient" : "ouvert, donc $" + x0 + "$ n'y appartient pas"}.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(2, 6), q = entier(2, 5);
    return {
      titre: "Conditions nécessaires et suffisantes",
      enonce: "Pour chaque énoncé, préciser le rôle de la première condition vis-à-vis de la seconde.",
      questions: melanger([
        { texte: `« $x > ${k + q}$ » pour « $x > ${k}$ »`, reponse: qcm(["nécessaire", "suffisante", "nécessaire et suffisante"], 1), competence: "cns", correction: `$x > ${k + q} \\Rightarrow x > ${k}$, mais pas l'inverse ($x = ${k}{,}5$) : condition suffisante.` },
        { texte: `« $x^2 = ${k * k}$ » pour « $x = ${k}$ »`, reponse: qcm(["nécessaire", "suffisante", "nécessaire et suffisante"], 0), competence: "cns", correction: `$x = ${k} \\Rightarrow x^2 = ${k * k}$ : condition nécessaire, non suffisante ($x = -${k}$).` },
        { texte: `« $${k}x - ${k * q} = 0$ » pour « $x = ${q}$ »`, reponse: qcm(["nécessaire", "suffisante", "nécessaire et suffisante"], 2), competence: "cns", correction: `$${k}x - ${k * q} = 0 \\iff x = ${q}$ : condition nécessaire et suffisante.` },
        { texte: "« $ABCD$ est un parallélogramme » pour « $ABCD$ est un rectangle »", reponse: qcm(["nécessaire", "suffisante", "nécessaire et suffisante"], 0), competence: "cns", correction: "Tout rectangle est un parallélogramme : condition nécessaire, non suffisante." },
      ]).slice(0, 3).concat([
        { texte: "« $P$ est une condition suffisante pour $Q$ » signifie :", reponse: qcmMelange("$P \\Rightarrow Q$", "$Q \\Rightarrow P$", "$P \\Leftrightarrow Q$"), competence: "implication", correction: "Il suffit que $P$ soit vraie pour que $Q$ le soit : $P \\Rightarrow Q$." },
      ]),
    };
  } },
  { niveau: 5, creer() {
    const [a, b] = choix([[2, 3], [3, 4], [4, 6], [6, 8], [2, 5], [6, 9], [4, 10], [3, 5]]), N = choix([60, 100, 120, 200]);
    const m = ppcm(a, b), na = nbMultiples(a, N), nb_ = nbMultiples(b, N), nm = nbMultiples(m, N), u = na + nb_ - nm;
    const premiers = pgcd(a, b) === 1;
    return {
      titre: "Dénombrer des multiples",
      enonce: `On note $E = \\{1\\,;2\\,;\\dots\\,;${N}\\}$, $A$ l'ensemble des multiples de $${a}$ et $B$ l'ensemble des multiples de $${b}$ appartenant à $E$.`,
      questions: [
        { texte: "Nombre d'éléments de $A$ :", reponse: valeur(na), competence: "ensembles", correction: `Les multiples de $${a}$ sont $${a} \\times 1, \\dots, ${a} \\times ${na}$ (car $${a} \\times ${na} \\leq ${N} < ${a} \\times ${na + 1}$).` },
        { texte: "$A \\cap B$ est l'ensemble des multiples de :", reponse: qcmMelange(`$${m}$`, `$${a * b}$`, `$${pgcd(a, b)}$`, `$${a + b}$`), competence: "operations", correction: `Un entier multiple de $${a}$ et de $${b}$ est multiple de leur plus petit multiple commun $${m}$.${premiers ? "" : ` (Attention : ici $${m} \\neq ${a} \\times ${b}$.)`}` },
        { texte: "Nombre d'éléments de $A \\cap B$ :", reponse: valeur(nm), competence: "operations", correction: `Il y a $${nm}$ multiples de $${m}$ entre $1$ et $${N}$.` },
        { texte: "Nombre d'éléments de $A \\cup B$ :", reponse: valeur(u), competence: "cardinal", correction: `$${na} + ${nb_} - ${nm} = ${u}$.` },
        { texte: `Pour tout entier $n$ : « si $n$ est multiple de $${a}$ et de $${b}$, alors $n$ est multiple de $${a * b}$ ».`, reponse: vraiFaux(premiers), competence: premiers ? "implication" : "contreExemple", correction: premiers ? `$${a}$ et $${b}$ n'ont pas de diviseur commun autre que $1$ : le plus petit multiple commun est $${a * b}$.` : `Contre-exemple : $n = ${m}$ est multiple de $${a}$ et de $${b}$ mais pas de $${a * b}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
