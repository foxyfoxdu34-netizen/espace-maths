// Banque d'exercices interactifs : Terminale, Vocabulaire ensembliste et logique.
import { entier, choix, melanger, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";

const competences = {
  ensembles: { libelle: "Ensembles : intersection, réunion, complémentaire", partie: "Cours", titre: "1. Ensembles" },
  connecteurs: { libelle: "Propositions, « et », « ou »", partie: "Cours", titre: "2. Propositions" },
  quantificateurs: { libelle: "Quantificateurs", partie: "Cours", titre: "3. Quantificateurs" },
  implication: { libelle: "Implication, réciproque, contraposée", partie: "Cours", titre: "4. Implication" },
  raisonnements: { libelle: "Types de raisonnement", partie: "Fiches méthodes", titre: "Choisir un type de raisonnement" },
  negation: { libelle: "Écrire une négation", partie: "Fiches méthodes", titre: "Écrire une négation" },
  cns: { libelle: "Condition nécessaire, condition suffisante", partie: "Fiches méthodes", titre: "Distinguer condition" },
  absurde: { libelle: "Raisonnement par l'absurde", partie: "Fiches méthodes", titre: "Rédiger une démonstration par l" },
};
const ens = (t) => (t.length ? `\\{${[...t].sort((a, b) => a - b).join("\\,;")}\\}` : "\\varnothing");
function partie(E) { return E.filter(() => Math.random() < 0.5); }

const automatismes = [
  () => {
    const E = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], A = partie(E), B = partie(E);
    const [op, r, nom] = choix([
      ["A \\cap B", A.filter((x) => B.includes(x)), "les éléments communs"],
      ["A \\cup B", E.filter((x) => A.includes(x) || B.includes(x)), "les éléments de $A$ ou de $B$"],
      ["\\overline{A}", E.filter((x) => !A.includes(x)), "les éléments de $E$ qui ne sont pas dans $A$"],
      ["A \\setminus B", A.filter((x) => !B.includes(x)), "les éléments de $A$ qui ne sont pas dans $B$"],
    ]);
    return {
      texte: `$E = \\{1\\,;2\\,;\\dots\\,;10\\}$, $A = ${ens(A)}$, $B = ${ens(B)}$. Combien d'éléments a $${op}$ ?`,
      reponse: valeur(r.length), competence: "ensembles",
      correction: `$${op}$ contient ${nom} : $${ens(r)}$, soit $${r.length}$ élément${r.length > 1 ? "s" : ""}.`,
    };
  },
  () => {
    const [p, neg, autres] = choix([
      ["Tous les élèves sont présents.", "Au moins un élève est absent.", ["Tous les élèves sont absents.", "Aucun élève n'est présent."]],
      ["Il existe un réel $x$ tel que $x^2 = 2$.", "Pour tout réel $x$, $x^2 \\neq 2$.", ["Il existe un réel $x$ tel que $x^2 \\neq 2$.", "Pour tout réel $x$, $x^2 = 2$."]],
      ["Pour tout $n$, $u_n \\leq 5$.", "Il existe $n$ tel que $u_n > 5$.", ["Pour tout $n$, $u_n > 5$.", "Il existe $n$ tel que $u_n \\leq 5$."]],
      ["$x > 0$ et $y > 0$.", "$x \\leq 0$ ou $y \\leq 0$.", ["$x \\leq 0$ et $y \\leq 0$.", "$x < 0$ ou $y < 0$."]],
      ["$a = 0$ ou $b = 0$.", "$a \\neq 0$ et $b \\neq 0$.", ["$a \\neq 0$ ou $b \\neq 0$.", "$a = 0$ et $b = 0$."]],
      ["La fonction $f$ est croissante sur $\\mathbb{R}$.", "Il existe $a < b$ tels que $f(a) > f(b)$.", ["$f$ est décroissante sur $\\mathbb{R}$.", "Pour tous $a < b$, $f(a) > f(b)$."]],
    ]);
    return { texte: `Négation de : « ${p} »`, reponse: qcmMelange(neg, ...autres), competence: "negation", correction: `On échange « pour tout » et « il existe », « et » et « ou », et on nie la propriété : « ${neg} »` };
  },
  () => {
    const [t, v, c] = choix([
      ["Pour tout réel $x$, $x^2 \\geq 0$.", true, "Un carré est toujours positif ou nul."],
      ["Pour tout réel $x$, $x^2 > x$.", false, "Contre-exemple : $x = \\dfrac{1}{2}$ donne $\\dfrac{1}{4} < \\dfrac{1}{2}$."],
      ["Il existe un entier $n$ tel que $n^2 = 49$.", true, "$n = 7$ convient."],
      ["Il existe un réel $x$ tel que $e^x = 0$.", false, "L'exponentielle est strictement positive."],
      ["Pour tout entier $n$, $n(n + 1)$ est pair.", true, "Parmi deux entiers consécutifs, l'un est pair."],
      ["Pour tout réel $x > 0$, $\\ln x > 0$.", false, "Contre-exemple : $x = \\dfrac{1}{2}$, $\\ln\\dfrac{1}{2} < 0$."],
      ["Il existe un réel $x$ tel que $\\cos x = 2$.", false, "$-1 \\leq \\cos x \\leq 1$."],
      ["Pour tout entier $n \\geq 1$, $2^n \\geq n + 1$.", true, "Se démontre par récurrence."],
    ]);
    return { texte: `Vrai ou faux ? ${t}`, reponse: vraiFaux(v), competence: "quantificateurs", correction: c };
  },
  () => {
    const [p, q, sens, c] = choix([
      ["$x = 2$", "$x^2 = 4$", "⇒", "$x = 2$ implique $x^2 = 4$, mais $x^2 = 4$ n'implique pas $x = 2$ ($x$ peut valoir $-2$)."],
      ["$x^2 = 4$", "$x = 2$", "⇐", "Seule l'implication $x = 2 \\Rightarrow x^2 = 4$ est vraie."],
      ["$x > 3$", "$x > 1$", "⇒", "Si $x > 3$ alors $x > 1$ ; la réciproque est fausse ($x = 2$)."],
      ["$e^x = e^y$", "$x = y$", "⇔", "L'exponentielle est strictement croissante : les deux sont équivalentes."],
      ["$n$ est multiple de $6$", "$n$ est pair", "⇒", "Un multiple de $6$ est pair ; $4$ est pair sans être multiple de $6$."],
      ["$ab = 0$", "$a = 0$", "⇐", "$a = 0 \\Rightarrow ab = 0$, mais $ab = 0$ peut venir de $b = 0$."],
    ]);
    const opts = ["⇒ seulement", "⇐ seulement", "⇔", "aucune"];
    return { texte: `Quel lien entre « ${p} » et « ${q} » (pour des réels ou entiers quelconques) ?`, reponse: qcm(opts, sens === "⇒" ? 0 : sens === "⇐" ? 1 : 2), competence: "implication", correction: c };
  },
  () => {
    const [P, Q, rec, contra] = choix([
      ["$n$ est pair", "$n^2$ est pair", "Si $n^2$ est pair, alors $n$ est pair.", "Si $n^2$ est impair, alors $n$ est impair."],
      ["$f$ est dérivable en $a$", "$f$ est continue en $a$", "Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.", "Si $f$ n'est pas continue en $a$, alors $f$ n'est pas dérivable en $a$."],
      ["$ABCD$ est un carré", "$ABCD$ est un rectangle", "Si $ABCD$ est un rectangle, alors $ABCD$ est un carré.", "Si $ABCD$ n'est pas un rectangle, alors $ABCD$ n'est pas un carré."],
    ]);
    const quoi = choix(["réciproque", "contraposée"]);
    const bonne = quoi === "réciproque" ? rec : contra;
    return {
      texte: `Quelle est la ${quoi} de « Si ${P}, alors ${Q} » ?`,
      reponse: qcmMelange(bonne, quoi === "réciproque" ? contra : rec, `Si ${P}, alors ${Q.replace("est", "n'est pas")}.`),
      competence: "implication",
      correction: quoi === "réciproque" ? "La réciproque de « $P \\Rightarrow Q$ » est « $Q \\Rightarrow P$ »." : "La contraposée de « $P \\Rightarrow Q$ » est « non $Q \\Rightarrow$ non $P$ » ; elle est équivalente à l'implication.",
    };
  },
  () => {
    const [t, bonne, c] = choix([
      ["Montrer que pour tout $n \\in \\mathbb{N}$, $3^n - 1$ est pair.", "par récurrence", "Une propriété sur tous les entiers naturels, qui se transmet de $n$ à $n + 1$."],
      ["Montrer que $\\sqrt{2}$ est irrationnel.", "par l'absurde", "On suppose $\\sqrt{2} = \\dfrac{p}{q}$ irréductible et on aboutit à une contradiction."],
      ["Montrer que « pour tout réel $x$, $x^2 \\geq x$ » est faux.", "par un contre-exemple", "Un seul $x$ qui ne vérifie pas suffit."],
      ["Montrer que si $n^2$ est pair, alors $n$ est pair.", "par contraposée", "On montre plutôt : si $n$ est impair, alors $n^2$ est impair."],
      ["Montrer que $n(n+1)(n+2)$ est divisible par $3$ pour tout entier $n$.", "par disjonction de cas", "On étudie les restes de $n$ modulo $3$ : $0$, $1$ ou $2$."],
    ]);
    const opts = ["par récurrence", "par l'absurde", "par un contre-exemple", "par contraposée", "par disjonction de cas"];
    return { texte: `${t} Quel raisonnement est le plus adapté ?`, reponse: qcmMelange(bonne, ...melanger(opts.filter((o) => o !== bonne)).slice(0, 2)), competence: "raisonnements", correction: c };
  },
  () => {
    const [t, bonne, c] = choix([
      ["Pour que $x^2 = 9$, il suffit que $x = 3$.", "condition suffisante", "$x = 3 \\Rightarrow x^2 = 9$."],
      ["Pour qu'un quadrilatère soit un carré, il faut qu'il soit un losange.", "condition nécessaire", "Tout carré est un losange : « carré $\\Rightarrow$ losange »."],
      ["Être divisible par $4$ pour être pair.", "condition suffisante", "Divisible par $4$ $\\Rightarrow$ pair, mais pas l'inverse."],
      ["$\\Delta \\geq 0$ pour que le trinôme ait une racine réelle.", "condition nécessaire et suffisante", "Un trinôme a une racine réelle si et seulement si $\\Delta \\geq 0$."],
      ["Être continue en $a$ pour être dérivable en $a$.", "condition nécessaire", "Dérivable $\\Rightarrow$ continue."],
    ]);
    return { texte: `« ${t} » La première condition est une :`, reponse: qcm(["condition nécessaire", "condition suffisante", "condition nécessaire et suffisante"], ["condition nécessaire", "condition suffisante", "condition nécessaire et suffisante"].indexOf(bonne)), competence: "cns", correction: c };
  },
  () => {
    const n = entier(2, 4), m = entier(2, 4);
    return {
      texte: `$A$ a $${n}$ éléments et $B$ en a $${m}$. Combien d'éléments a le produit cartésien $A \\times B$ ?`,
      reponse: valeur(n * m), competence: "ensembles",
      correction: `$A \\times B$ est l'ensemble des couples $(a, b)$ : $${n} \\times ${m} = ${n * m}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const E = Array.from({ length: 12 }, (_, i) => i + 1);
    const k = choix([2, 3]), A = E.filter((x) => x % k === 0), B = E.filter((x) => x > entier(4, 8));
    const inter = A.filter((x) => B.includes(x)), union = E.filter((x) => A.includes(x) || B.includes(x));
    return {
      titre: "Opérations sur les ensembles",
      enonce: `$E = \\{1\\,;2\\,;\\dots\\,;12\\}$, $A$ est l'ensemble des multiples de $${k}$ de $E$ et $B = ${ens(B)}$.`,
      questions: [
        { texte: "Nombre d'éléments de $A$ :", reponse: valeur(A.length), competence: "ensembles", correction: `$A = ${ens(A)}$.` },
        { texte: "Nombre d'éléments de $A \\cap B$ :", reponse: valeur(inter.length), competence: "ensembles", correction: `$A \\cap B = ${ens(inter)}$.` },
        { texte: "Nombre d'éléments de $A \\cup B$ :", reponse: valeur(union.length), competence: "ensembles", correction: `$A \\cup B = ${ens(union)}$, ou $${A.length} + ${B.length} - ${inter.length} = ${union.length}$.` },
        { texte: "Nombre d'éléments de $\\overline{A \\cup B}$ :", reponse: valeur(12 - union.length), competence: "ensembles", correction: `$12 - ${union.length} = ${12 - union.length}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(2, 9);
    return {
      titre: "Négations",
      enonce: "Choisir la négation de chaque proposition.",
      questions: [
        { texte: `« Pour tout réel $x$, $f(x) \\leq ${a}$ »`, reponse: qcmMelange(`« Il existe un réel $x$ tel que $f(x) > ${a}$ »`, `« Pour tout réel $x$, $f(x) > ${a}$ »`, `« Il existe un réel $x$ tel que $f(x) \\leq ${a}$ »`), competence: "negation", correction: `On remplace « pour tout » par « il existe » et $\\leq$ par $>$.` },
        { texte: "« $n$ est pair et $n > 10$ »", reponse: qcmMelange("« $n$ est impair ou $n \\leq 10$ »", "« $n$ est impair et $n \\leq 10$ »", "« $n$ est impair ou $n < 10$ »"), competence: "negation", correction: "La négation de « $P$ et $Q$ » est « non $P$ ou non $Q$ »." },
        { texte: "« Il existe un entier $n$ tel que $u_n < 0$ »", reponse: qcmMelange("« Pour tout entier $n$, $u_n \\geq 0$ »", "« Pour tout entier $n$, $u_n > 0$ »", "« Il existe un entier $n$ tel que $u_n \\geq 0$ »"), competence: "quantificateurs", correction: "On remplace « il existe » par « pour tout » et $<$ par $\\geq$." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const k = choix([4, 6, 9, 10]);
    return {
      titre: "Implications et conditions",
      enonce: `On considère, pour un entier $n$, les propositions $P$ : « $n$ est multiple de $${k}$ » et $Q$ : « $n$ est multiple de $${k === 9 ? 3 : 2}$ ».`,
      questions: [
        { texte: "L'implication $P \\Rightarrow Q$ est :", reponse: vraiFaux(true), competence: "implication", correction: `Un multiple de $${k}$ est multiple de $${k === 9 ? 3 : 2}$ car $${k === 9 ? 3 : 2}$ divise $${k}$.` },
        { texte: "La réciproque $Q \\Rightarrow P$ est :", reponse: vraiFaux(false), competence: "implication", correction: `Contre-exemple : $n = ${k === 9 ? 3 : 2}$.` },
        { texte: "$Q$ est pour $P$ une condition :", reponse: qcm(["nécessaire", "suffisante", "nécessaire et suffisante"], 0), competence: "cns", correction: "$P \\Rightarrow Q$ : $Q$ est nécessaire pour $P$." },
        { texte: "La contraposée de $P \\Rightarrow Q$ est :", reponse: qcmMelange(`« si $n$ n'est pas multiple de $${k === 9 ? 3 : 2}$, alors il n'est pas multiple de $${k}$ »`, `« si $n$ est multiple de $${k === 9 ? 3 : 2}$, alors il est multiple de $${k}$ »`, `« si $n$ n'est pas multiple de $${k}$, alors il n'est pas multiple de $${k === 9 ? 3 : 2}$ »`), competence: "implication", correction: "Contraposée : non $Q \\Rightarrow$ non $P$." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const items = melanger([
      { t: "$\\forall x \\in \\mathbb{R},\\ \\exists y \\in \\mathbb{R},\\ y > x$", v: true, c: "Pour chaque $x$, $y = x + 1$ convient." },
      { t: "$\\exists y \\in \\mathbb{R},\\ \\forall x \\in \\mathbb{R},\\ y > x$", v: false, c: "Aucun réel n'est plus grand que tous les réels (il serait plus grand que lui-même)." },
      { t: "$\\forall n \\in \\mathbb{N},\\ \\exists m \\in \\mathbb{N},\\ m = 2n$", v: true, c: "$m = 2n$ convient." },
      { t: "$\\exists n \\in \\mathbb{N},\\ \\forall m \\in \\mathbb{N},\\ n \\leq m$", v: true, c: "$n = 0$ est plus petit que tous les entiers naturels." },
      { t: "$\\forall x \\in \\mathbb{R},\\ \\exists y \\in \\mathbb{R},\\ y^2 = x$", v: false, c: "Pour $x = -1$, aucun réel n'a pour carré $-1$." },
    ]).slice(0, 4);
    return { titre: "L'ordre des quantificateurs", enonce: "Ces propositions sont-elles vraies ou fausses ?", questions: items.map((x) => ({ texte: x.t, reponse: vraiFaux(x.v), competence: "quantificateurs", correction: x.c })) };
  } },
  { niveau: 5, creer() {
    return {
      titre: "Démonstration par l'absurde",
      enonce: "On veut démontrer que $\\sqrt{2}$ est irrationnel. On suppose le contraire : $\\sqrt{2} = \\dfrac{p}{q}$ avec $p$, $q$ entiers naturels non nuls et la fraction irréductible.",
      questions: [
        { texte: "En élevant au carré, on obtient :", reponse: qcmMelange("$p^2 = 2q^2$", "$p = 2q$", "$p^2 = q^2 + 2$"), competence: "absurde", correction: "$2 = \\dfrac{p^2}{q^2}$, donc $p^2 = 2q^2$." },
        { texte: "On en déduit que $p^2$ est pair, donc que $p$ est pair. Ce passage utilise :", reponse: qcmMelange("la contraposée de « $p$ impair $\\Rightarrow$ $p^2$ impair »", "une récurrence", "un contre-exemple"), competence: "raisonnements", correction: "Si $p$ était impair, $p^2$ serait impair : par contraposée, $p^2$ pair entraîne $p$ pair." },
        { texte: "En écrivant $p = 2k$, on obtient $q^2 = \\dots$", reponse: qcmMelange("$2k^2$", "$4k^2$", "$k^2$"), competence: "absurde", correction: "$4k^2 = 2q^2$, donc $q^2 = 2k^2$ : $q$ est pair aussi." },
        { texte: "Où est la contradiction ?", reponse: qcmMelange("$p$ et $q$ sont pairs alors que la fraction est irréductible", "$p$ est négatif", "$q = 0$"), competence: "absurde", correction: "$p$ et $q$ divisibles par $2$ contredit l'irréductibilité : l'hypothèse est fausse, $\\sqrt{2}$ est irrationnel." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
