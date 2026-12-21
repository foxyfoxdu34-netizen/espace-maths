// Banque d'exercices interactifs : Seconde, Vocabulaire ensembliste et logique.
import { entier, choix, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";

const competences = {
  ensembles: { libelle: "Ensembles et appartenance", partie: "Cours", titre: "1. Ensembles et appartenance" },
  inclusion: { libelle: "Inclusion, sous-ensembles", partie: "Cours", titre: "2. Inclusion et sous-ensembles" },
  operations: { libelle: "Intersection, réunion, complémentaire", partie: "Cours", titre: "3. Intersection, réunion, complémentaire" },
  intervalles: { libelle: "Intersection ou réunion d'intervalles", partie: "Fiches méthodes", titre: "Déterminer une intersection ou une réunion d'intervalles" },
  negation: { libelle: "Écrire la négation d'une proposition", partie: "Fiches méthodes", titre: "Écrire la négation d'une proposition" },
  quantificateurs: { libelle: "Quantificateurs et contre-exemple", partie: "Cours", titre: "5. Quantificateurs et contre-exemple" },
  implication: { libelle: "Implication, réciproque, équivalence", partie: "Cours", titre: "6. Implication, réciproque, équivalence" },
  raisonnement: { libelle: "Disjonction des cas, raisonnement par l'absurde", partie: "Cours", titre: "7. Raisonnements : disjonction des cas et absurde" },
};

const ens = (t) => `\\{${t.join(", ")}\\}`;
const sousEns = (U, k) => { const r = []; while (r.length < k) { const x = U[entier(0, U.length - 1)]; if (!r.includes(x)) r.push(x); } return r.sort((a, b) => a - b); };
const U = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const automatismes = [
  () => {
    const A = sousEns(U, entier(3, 6)), B = sousEns(U, entier(3, 6));
    const I = A.filter((x) => B.includes(x));
    return { texte: `$A = ${ens(A)}$ et $B = ${ens(B)}$. Combien d'éléments contient $A \\cap B$ ?`, reponse: valeur(I.length), competence: "operations", correction: `$A \\cap B = ${I.length ? ens(I) : "\\varnothing"}$ : $${I.length}$ élément${I.length > 1 ? "s" : ""}.` };
  },
  () => {
    const A = sousEns(U, entier(3, 6)), B = sousEns(U, entier(3, 6));
    const R = [...new Set([...A, ...B])].sort((a, b) => a - b);
    return { texte: `$A = ${ens(A)}$ et $B = ${ens(B)}$. Combien d'éléments contient $A \\cup B$ ?`, reponse: valeur(R.length), competence: "operations", correction: `$A \\cup B = ${ens(R)}$ : $${R.length}$ éléments.` };
  },
  () => {
    const A = sousEns(U, entier(3, 7));
    return { texte: `Dans $E = ${ens(U)}$, combien d'éléments contient le complémentaire de $A = ${ens(A)}$ ?`, reponse: valeur(10 - A.length), competence: "operations", correction: `$\\overline{A} = ${ens(U.filter((x) => !A.includes(x)))}$ : $${10 - A.length}$ éléments.` };
  },
  () => {
    const n = entier(1, 4);
    return { texte: `Combien de sous-ensembles possède un ensemble à $${n}$ élément${n > 1 ? "s" : ""} (en comptant $\\varnothing$ et l'ensemble lui-même) ?`, reponse: valeur(2 ** n), competence: "inclusion", correction: `Chaque élément est dans le sous-ensemble ou non : $2^{${n}} = ${2 ** n}$.` };
  },
  () => {
    const [x, e, v] = choix([["\\sqrt{2}", "\\mathbb{Q}", false], ["-3", "\\mathbb{N}", false], ["\\dfrac{4}{2}", "\\mathbb{N}", true], ["0{,}5", "\\mathbb{D}", true], ["\\pi", "\\mathbb{R}", true], ["\\dfrac{1}{3}", "\\mathbb{D}", false], ["-7", "\\mathbb{Z}", true]]);
    return { texte: `Vrai ou faux : $${x} \\in ${e}$.`, reponse: vraiFaux(v), competence: "ensembles", correction: v ? `$${x}$ appartient bien à $${e}$.` : `$${x}$ n'appartient pas à $${e}$.` };
  },
  () => {
    const [a, b, v, c] = choix([
      ["\\mathbb{N}", "\\mathbb{Z}", true, "Tout entier naturel est un entier relatif."],
      ["\\mathbb{Q}", "\\mathbb{D}", false, "$\\dfrac{1}{3} \\in \\mathbb{Q}$ mais $\\dfrac{1}{3} \\notin \\mathbb{D}$."],
      ["[0\\,;1]", "[0\\,;2[", true, "Si $0 \\leqslant x \\leqslant 1$, alors $0 \\leqslant x < 2$."],
      ["]0\\,;3]", "[1\\,;3]", false, "$0{,}5 \\in\\, ]0\\,;3]$ mais $0{,}5 \\notin [1\\,;3]$."],
      ["\\mathbb{D}", "\\mathbb{Q}", true, "Un décimal s'écrit $\\dfrac{a}{10^n}$."],
    ]);
    return { texte: `Vrai ou faux : $${a} \\subset ${b}$.`, reponse: vraiFaux(v), competence: "inclusion", correction: c };
  },
  () => {
    const a = entier(-8, 0), b = entier(2, 8), c = entier(a + 1, b - 1), d = entier(b + 1, 12);
    return { texte: `$[${a}\\,;${b}] \\cap\\, ]${c}\\,;${d}]$ est égal à :`, reponse: qcmMelange(`$]${c}\\,;${b}]$`, `$[${a}\\,;${d}]$`, `$[${c}\\,;${b}]$`, `$]${c}\\,;${b}[$`), competence: "intervalles", correction: `Les réels communs : $]${c}\\,;${b}]$.` };
  },
  () => {
    const [p, n] = choix([
      ["Tous les élèves ont un téléphone.", "Au moins un élève n'a pas de téléphone."],
      ["Il existe un réel $x$ tel que $x^2 < 0$.", "Pour tout réel $x$, $x^2 \\geqslant 0$."],
      ["$x > 2$ et $x < 5$.", "$x \\leqslant 2$ ou $x \\geqslant 5$."],
      ["$x = 0$ ou $y = 0$.", "$x \\neq 0$ et $y \\neq 0$."],
      ["Pour tout entier $n$, $n^2 + n$ est pair.", "Il existe un entier $n$ tel que $n^2 + n$ est impair."],
    ]);
    const faux = { "Au moins un élève n'a pas de téléphone.": "Aucun élève n'a de téléphone.", "Pour tout réel $x$, $x^2 \\geqslant 0$.": "Il existe un réel $x$ tel que $x^2 \\geqslant 0$.", "$x \\leqslant 2$ ou $x \\geqslant 5$.": "$x \\leqslant 2$ et $x \\geqslant 5$.", "$x \\neq 0$ et $y \\neq 0$.": "$x \\neq 0$ ou $y \\neq 0$.", "Il existe un entier $n$ tel que $n^2 + n$ est impair.": "Pour tout entier $n$, $n^2 + n$ est impair." }[n];
    return { texte: `Négation de : « ${p} »`, reponse: qcmMelange(n, faux), competence: "negation", correction: `« pour tout » devient « il existe », « et » devient « ou » (et inversement), et on nie la propriété : « ${n} »` };
  },
  () => {
    const [p, v, c] = choix([
      ["Pour tout réel $x$, $x^2 \\geqslant x$.", false, "Contre-exemple : $x = \\dfrac{1}{2}$, $x^2 = \\dfrac{1}{4} < \\dfrac{1}{2}$."],
      ["Il existe un réel $x$ tel que $x^2 = 2$.", true, "$x = \\sqrt{2}$ convient."],
      ["Pour tout entier $n$, $2n + 1$ est impair.", true, "C'est la définition d'un nombre impair."],
      ["Pour tout réel $x$, $\\sqrt{x^2} = x$.", false, "Contre-exemple : $x = -1$, $\\sqrt{1} = 1 \\neq -1$."],
      ["Pour tout entier $n \\geqslant 2$, $n^2 - 1$ n'est pas premier.", false, "Pour $n = 2$, $n^2 - 1 = 3$ est premier."],
      ["Il existe un entier pair qui est premier.", true, "$2$ est pair et premier."],
    ]);
    return { texte: `Vrai ou faux : ${p}`, reponse: vraiFaux(v), competence: "quantificateurs", correction: c };
  },
  () => {
    const [p, r, vr, c] = choix([
      ["si $x = 2$ alors $x^2 = 4$", "si $x^2 = 4$ alors $x = 2$", false, "$x = -2$ vérifie $x^2 = 4$ : la réciproque est fausse."],
      ["si $ABCD$ est un carré, alors c'est un rectangle", "si $ABCD$ est un rectangle, alors c'est un carré", false, "Un rectangle non carré est un contre-exemple."],
      ["si $n$ est pair, alors $n^2$ est pair", "si $n^2$ est pair, alors $n$ est pair", true, "Si $n$ était impair, $n^2$ serait impair : la réciproque est vraie."],
      ["si $x > 3$ alors $x > 1$", "si $x > 1$ alors $x > 3$", false, "$x = 2$ est un contre-exemple."],
      ["si un triangle est rectangle, alors le carré du plus grand côté est la somme des carrés des deux autres", "si le carré du plus grand côté est la somme des carrés des deux autres, le triangle est rectangle", true, "C'est la réciproque du théorème de Pythagore."],
    ]);
    return { texte: `L'implication « ${p} » est vraie. Sa réciproque « ${r} » est-elle vraie ?`, reponse: qcm(["Oui", "Non"], vr ? 0 : 1), competence: "implication", correction: c };
  },
  () => {
    const [p, q, rep] = choix([
      ["$x^2 = 9$", "$x = 3$", 1], ["$x = 3$", "$x^2 = 9$", 0], ["$x > 0$", "$x^3 > 0$", 2], ["$|x| < 1$", "$-1 < x < 1$", 2], ["$x \\geqslant 2$", "$x > 5$", 1],
    ]);
    return { texte: `Quel symbole relie « ${p} » et « ${q} » (de gauche à droite) ?`, reponse: qcm(["$\\Rightarrow$ seulement", "$\\Leftarrow$ seulement", "$\\iff$"], rep), competence: "implication", correction: ["La première entraîne la seconde, mais pas l'inverse.", "La seconde entraîne la première, mais pas l'inverse.", "Les deux propositions sont équivalentes."][rep] };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const A = sousEns(U, 5), B = sousEns(U, 4);
    const I = A.filter((x) => B.includes(x)), R = [...new Set([...A, ...B])];
    return {
      titre: "Opérations sur des ensembles finis",
      enonce: `Dans $E = ${ens(U)}$, on considère $A = ${ens(A)}$ et $B = ${ens(B)}$.`,
      questions: [
        { texte: "Nombre d'éléments de $A \\cap B$ :", reponse: valeur(I.length), competence: "operations", correction: `$A \\cap B = ${I.length ? ens(I) : "\\varnothing"}$.` },
        { texte: "Nombre d'éléments de $A \\cup B$ :", reponse: valeur(R.length), competence: "operations", correction: `$5 + 4 - ${I.length} = ${R.length}$.` },
        { texte: "Nombre d'éléments de $\\overline{A \\cup B}$ :", reponse: valeur(10 - R.length), competence: "operations", correction: `$10 - ${R.length} = ${10 - R.length}$.` },
        { texte: "A-t-on $A \\cap B \\subset A$ ?", reponse: qcm(["Oui, toujours", "Non"], 0), competence: "inclusion", correction: "Un élément commun à $A$ et $B$ est dans $A$." },
      ],
    };
  } },
  { niveau: 1, creer() {
    const a = entier(-6, 0), b = entier(2, 8), c = entier(a + 1, b - 1), d = entier(b + 1, 12);
    return {
      titre: "Intervalles",
      enonce: `$I = [${a}\\,;${b}[$ et $J = [${c}\\,;${d}]$.`,
      questions: [
        { texte: "$I \\cap J$ est :", reponse: qcmMelange(`$[${c}\\,;${b}[$`, `$[${c}\\,;${b}]$`, `$[${a}\\,;${d}]$`, `$]${c}\\,;${b}[$`), competence: "intervalles", correction: `$[${c}\\,;${b}[$.` },
        { texte: "$I \\cup J$ est :", reponse: qcmMelange(`$[${a}\\,;${d}]$`, `$[${a}\\,;${d}[$`, `$[${c}\\,;${b}[$`, `$]${a}\\,;${d}]$`), competence: "intervalles", correction: `$[${a}\\,;${d}]$.` },
        { texte: `$${b} \\in I$ ?`, reponse: vraiFaux(false), competence: "ensembles", correction: `Le crochet est ouvert en $${b}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    return {
      titre: "Négations",
      enonce: "On écrit la négation de propositions mathématiques.",
      questions: [
        { texte: "Négation de « pour tout réel $x$, $f(x) > 0$ » :", reponse: qcmMelange("il existe un réel $x$ tel que $f(x) \\leqslant 0$", "pour tout réel $x$, $f(x) \\leqslant 0$", "il existe un réel $x$ tel que $f(x) < 0$"), competence: "negation", correction: "« pour tout » devient « il existe » et $>$ devient $\\leqslant$." },
        { texte: "Négation de « $x \\in [1\\,;3]$ », c'est-à-dire « $x \\geqslant 1$ et $x \\leqslant 3$ » :", reponse: qcmMelange("$x < 1$ ou $x > 3$", "$x < 1$ et $x > 3$", "$x \\leqslant 1$ ou $x \\geqslant 3$"), competence: "negation", correction: "« et » devient « ou »." },
        { texte: "Négation de « il existe un entier qui divise tous les entiers » :", reponse: qcmMelange("pour tout entier $d$, il existe un entier que $d$ ne divise pas", "il existe un entier qui ne divise aucun entier", "aucun entier ne divise un autre entier"), competence: "negation", correction: "On nie chaque quantificateur dans l'ordre." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = entier(2, 9);
    return {
      titre: "Contre-exemples",
      enonce: "Chaque affirmation est fausse : on cherche un contre-exemple.",
      questions: [
        { texte: "« Pour tout réel $x$, $x^2 > x$. » Un contre-exemple est :", reponse: qcmMelange("$x = 1$", `$x = ${n}$`, "$x = -1$"), competence: "quantificateurs", correction: "$1^2 = 1$ n'est pas strictement supérieur à $1$." },
        { texte: "« Tout nombre impair est premier. » Plus petit contre-exemple :", reponse: valeur(1), competence: "quantificateurs", correction: "$1$ est impair et n'est pas premier (on accepte aussi $9$ comme exemple classique, mais le plus petit est $1$)." },
        { texte: "« Pour tous réels $a$ et $b$, $\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$. » Avec $a = b = 1$, $\\sqrt{a + b}$ vaut $\\sqrt{2}$ et $\\sqrt{a} + \\sqrt{b}$ vaut :", reponse: valeur(2), competence: "quantificateurs", correction: "$1 + 1 = 2 \\neq \\sqrt{2}$." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const k = entier(1, 9);
    return {
      titre: "Disjonction des cas",
      enonce: "On veut montrer que pour tout entier $n$, $n(n + 1)$ est pair.",
      questions: [
        { texte: "Si $n = 2p$, alors $n(n + 1) = 2 \\times (\\dots)$ :", reponse: { type: "expr", attendu: "p*(2*p+1)", tex: "p(2p + 1)", lettres: ["p"] }, competence: "raisonnement", correction: "$2p(2p + 1) = 2 \\times p(2p + 1)$." },
        { texte: "Si $n = 2p + 1$, alors $n(n + 1) = 2 \\times (\\dots)$ :", reponse: { type: "expr", attendu: "(2*p+1)*(p+1)", tex: "(2p + 1)(p + 1)", lettres: ["p"] }, competence: "raisonnement", correction: "$(2p + 1)(2p + 2) = 2(2p + 1)(p + 1)$." },
        { texte: `Vérification : pour $n = ${2 * k + 1}$, $\\dfrac{n(n + 1)}{2} = \\dots$`, reponse: valeur(((2 * k + 1) * (2 * k + 2)) / 2), competence: "raisonnement", correction: `$\\dfrac{${2 * k + 1} \\times ${2 * k + 2}}{2} = ${((2 * k + 1) * (2 * k + 2)) / 2}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    return {
      titre: "Implication et réciproque",
      enonce: "On considère $P$ : « $x = -3$ » et $Q$ : « $x^2 = 9$ ».",
      questions: [
        { texte: "$P \\Rightarrow Q$ est-elle vraie ?", reponse: vraiFaux(true), competence: "implication", correction: "$(-3)^2 = 9$." },
        { texte: "$Q \\Rightarrow P$ est-elle vraie ?", reponse: vraiFaux(false), competence: "implication", correction: "$x = 3$ vérifie $Q$ mais pas $P$." },
        { texte: "$Q$ est équivalente à :", reponse: qcmMelange("$x = 3$ ou $x = -3$", "$x = 3$ et $x = -3$", "$x = 3$"), competence: "implication", correction: "$x^2 = 9 \\iff x = 3$ ou $x = -3$." },
        { texte: "La contraposée de $P \\Rightarrow Q$ est :", reponse: qcmMelange("$x^2 \\neq 9 \\Rightarrow x \\neq -3$", "$x \\neq -3 \\Rightarrow x^2 \\neq 9$", "$x^2 = 9 \\Rightarrow x = -3$"), competence: "implication", correction: "Contraposée de « $P \\Rightarrow Q$ » : « non $Q \\Rightarrow$ non $P$ »." },
      ],
    };
  } },
  { niveau: 4, creer() {
    return {
      titre: "Raisonnement par l'absurde",
      enonce: "On veut montrer que $\\sqrt{2}$ n'est pas rationnel. On suppose $\\sqrt{2} = \\dfrac{p}{q}$ avec $\\dfrac{p}{q}$ irréductible.",
      questions: [
        { texte: "En élevant au carré : $p^2 = k q^2$ avec $k = \\dots$", reponse: valeur(2), competence: "raisonnement", correction: "$2 = \\dfrac{p^2}{q^2}$ donc $p^2 = 2q^2$." },
        { texte: "On en déduit que $p$ est :", reponse: qcm(["pair", "impair"], 0), competence: "raisonnement", correction: "$p^2$ est pair, donc $p$ est pair (sinon $p^2$ serait impair)." },
        { texte: "En écrivant $p = 2m$, on obtient $q^2 = \\dots \\times m^2$ :", reponse: valeur(2), competence: "raisonnement", correction: "$4m^2 = 2q^2$ donc $q^2 = 2m^2$ : $q$ est pair aussi." },
        { texte: "La contradiction porte sur :", reponse: qcmMelange("le caractère irréductible de $\\dfrac{p}{q}$", "le signe de $p$", "la valeur de $q$"), competence: "raisonnement", correction: "$p$ et $q$ seraient tous deux pairs : la fraction ne serait pas irréductible. Absurde." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entier(2, 6);
    return {
      titre: "Condition nécessaire, condition suffisante",
      enonce: `On considère, pour un réel $x$ : $P$ : « $x > ${a}$ » et $Q$ : « $x^2 > ${a * a}$ ».`,
      questions: [
        { texte: "$P \\Rightarrow Q$ est-elle vraie ?", reponse: vraiFaux(true), competence: "implication", correction: `Si $x > ${a} > 0$, la fonction carré étant croissante sur $[0\\,;+\\infty[$, $x^2 > ${a * a}$.` },
        { texte: "$Q \\Rightarrow P$ est-elle vraie ?", reponse: vraiFaux(false), competence: "implication", correction: `$x = -${a + 1}$ : $x^2 = ${(a + 1) ** 2} > ${a * a}$ mais $x < ${a}$.` },
        { texte: "$P$ est pour $Q$ une condition :", reponse: qcm(["suffisante mais pas nécessaire", "nécessaire mais pas suffisante", "nécessaire et suffisante"], 0), competence: "implication", correction: "$P \\Rightarrow Q$ : $P$ suffit pour avoir $Q$, mais $Q$ peut être vraie sans $P$." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const n = entier(3, 6);
    return {
      titre: "Ensembles et logique",
      enonce: `$A$ est l'ensemble des multiples de $2$ et $B$ celui des multiples de $3$, parmi les entiers de $1$ à $${6 * n}$.`,
      questions: [
        { texte: "Nombre d'éléments de $A \\cap B$ :", reponse: valeur(n), competence: "operations", correction: `Ce sont les multiples de $6$ : $${n}$.` },
        { texte: "Nombre d'éléments de $A \\cup B$ :", reponse: valeur(3 * n + 2 * n - n), competence: "operations", correction: `$${3 * n} + ${2 * n} - ${n} = ${4 * n}$.` },
        { texte: "« $x \\in A$ et $x \\in B$ » équivaut à :", reponse: qcmMelange("$x$ est un multiple de $6$", "$x$ est un multiple de $5$", "$x$ est un multiple de $2$ ou de $3$"), competence: "ensembles", correction: "Multiple de $2$ et de $3$, premiers entre eux : multiple de $6$." },
        { texte: "La négation de « $x \\in A \\cup B$ » est :", reponse: qcmMelange("$x \\notin A$ et $x \\notin B$", "$x \\notin A$ ou $x \\notin B$", "$x \\in A \\cap B$"), competence: "negation", correction: "« ou » devient « et »." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
