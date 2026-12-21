// Banque d'exercices interactifs : Seconde, Modéliser le hasard, calculer des probabilités.
import { entier, choix, nb, texFrac, pgcd, valeur, fraction, qcm, qcmMelange, vraiFaux } from "../outils.js";

const competences = {
  univers: { libelle: "Expérience aléatoire, univers, issues", partie: "Cours", titre: "1. Expérience aléatoire et univers" },
  evenements: { libelle: "Événements : réunion, intersection, contraire", partie: "Cours", titre: "2. Événements : réunion, intersection, contraire" },
  loi: { libelle: "Loi de probabilité", partie: "Cours", titre: "3. Loi de probabilité" },
  equiprobabilite: { libelle: "Situation d'équiprobabilité", partie: "Cours", titre: "4. Équiprobabilité" },
  formules: { libelle: "Probabilité du contraire, d'une réunion", partie: "Cours", titre: "5. Contraire et réunion : formules" },
  tableau: { libelle: "Dénombrer avec un tableau", partie: "Cours", titre: "6. Dénombrer avec un tableau" },
  arbre: { libelle: "Dénombrer avec un arbre", partie: "Cours", titre: "7. Dénombrer avec un arbre" },
};

const automatismes = [
  () => {
    const n = choix([6, 8, 10, 12, 20]), [nom, A, k] = choix([["un multiple de 3", (x) => x % 3 === 0], ["un nombre pair", (x) => x % 2 === 0], ["un nombre premier", (x) => [2, 3, 5, 7, 11, 13, 17, 19].includes(x)], ["un nombre supérieur ou égal à 5", (x) => x >= 5]].map((t) => [t[0], t[1], 0]));
    const c = Array.from({ length: n }, (_, i) => i + 1).filter(A).length;
    return { texte: `On lance un dé équilibré à $${n}$ faces numérotées de $1$ à $${n}$. Probabilité d'obtenir ${nom} :`, reponse: fraction(c, n), competence: "equiprobabilite", correction: `$${c}$ issues favorables sur $${n}$ : $\\dfrac{${c}}{${n}} = ${texFrac(c, n)}$.` };
  },
  () => {
    const r = entier(1, 8), v = entier(1, 8), b = entier(1, 8);
    return { texte: `Une urne contient $${r}$ boules rouges, $${v}$ vertes et $${b}$ bleues. On tire une boule au hasard. Probabilité qu'elle ne soit pas rouge :`, reponse: fraction(v + b, r + v + b), competence: "formules", correction: `$1 - \\dfrac{${r}}{${r + v + b}} = ${texFrac(v + b, r + v + b)}$.` };
  },
  () => {
    const pa = entier(1, 6) / 10, pb = entier(1, 5) / 10, pab = Math.min(pa, pb) - entier(0, Math.round(Math.min(pa, pb) * 10)) / 10;
    const pabR = Math.round(pab * 10) / 10;
    return { texte: `$P(A) = ${nb(pa)}$, $P(B) = ${nb(pb)}$ et $P(A \\cap B) = ${nb(pabR)}$. Calculer $P(A \\cup B)$.`, reponse: valeur(Math.round((pa + pb - pabR) * 10) / 10), competence: "formules", correction: `$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = ${nb(Math.round((pa + pb - pabR) * 10) / 10)}$.` };
  },
  () => {
    const p = entier(1, 99) / 100;
    return { texte: `$P(A) = ${nb(p)}$. Que vaut $P(\\overline{A})$ ?`, reponse: valeur(Math.round((1 - p) * 100) / 100), competence: "formules", correction: `$1 - ${nb(p)} = ${nb(Math.round((1 - p) * 100) / 100)}$.` };
  },
  () => {
    const ps = [entier(1, 3), entier(1, 3), entier(1, 3)].map((x) => x / 10); const s = ps.reduce((a, b) => a + b, 0);
    return { texte: `Une loi de probabilité sur $\\{1, 2, 3, 4\\}$ donne $P(1) = ${nb(ps[0])}$, $P(2) = ${nb(ps[1])}$, $P(3) = ${nb(ps[2])}$. Que vaut $P(4)$ ?`, reponse: valeur(Math.round((1 - s) * 10) / 10), competence: "loi", correction: `La somme des probabilités vaut $1$ : $P(4) = 1 - ${nb(Math.round(s * 10) / 10)} = ${nb(Math.round((1 - s) * 10) / 10)}$.` };
  },
  () => {
    const n = choix([2, 3]), f = choix([2, 4, 6]);
    return { texte: n === 2 ? `On lance deux dés à $${f}$ faces. Combien l'univers contient-il d'issues ?` : `On lance $3$ fois une pièce. Combien l'univers contient-il d'issues ?`, reponse: valeur(n === 2 ? f * f : 8), competence: "univers", correction: n === 2 ? `$${f} \\times ${f} = ${f * f}$ couples.` : "$2 \\times 2 \\times 2 = 8$ issues (PPP, PPF, …)." };
  },
  () => {
    const s = entier(3, 11);
    const c = [1, 2, 3, 4, 5, 6].flatMap((a) => [1, 2, 3, 4, 5, 6].map((b) => a + b)).filter((x) => x === s).length;
    return { texte: `On lance deux dés équilibrés à six faces. Probabilité que la somme vaille $${s}$ :`, reponse: fraction(c, 36), competence: "tableau", correction: `Dans le tableau $6 \\times 6$, la somme $${s}$ apparaît $${c}$ fois : $\\dfrac{${c}}{36} = ${texFrac(c, 36)}$.` };
  },
  () => {
    const k = entier(0, 3);
    const c = [1, 3, 3, 1][k];
    return { texte: `On lance trois fois une pièce équilibrée. Probabilité d'obtenir exactement $${k}$ fois « pile » :`, reponse: fraction(c, 8), competence: "arbre", correction: `L'arbre a $8$ branches équiprobables, dont $${c}$ avec exactement $${k}$ pile : $${texFrac(c, 8)}$.` };
  },
  () => {
    const [e, v, c, comp] = choix([
      ["Deux événements contraires sont incompatibles.", true, "$A \\cap \\overline{A} = \\varnothing$.", "evenements"],
      ["Deux événements incompatibles sont contraires.", false, "« Obtenir 1 » et « obtenir 2 » sont incompatibles sans être contraires.", "evenements"],
      ["$P(A \\cup B) = P(A) + P(B)$ pour tous événements $A$ et $B$.", false, "Seulement si $A$ et $B$ sont incompatibles ; sinon on retranche $P(A \\cap B)$.", "formules"],
      ["Une probabilité peut valoir $1{,}2$.", false, "Une probabilité est comprise entre $0$ et $1$.", "loi"],
      ["$P(\\varnothing) = 0$.", true, "L'événement impossible a une probabilité nulle.", "loi"],
      ["$A \\cap B$ est réalisé lorsque $A$ ou $B$ est réalisé.", false, "C'est $A \\cup B$ ; $A \\cap B$ demande que les deux soient réalisés.", "evenements"],
    ]);
    return { texte: `Vrai ou faux : ${e}`, reponse: vraiFaux(v), competence: comp, correction: c };
  },
  () => {
    const n = entier(3, 6), m = entier(2, 4);
    return { texte: `Un menu propose $${n}$ entrées et $${m}$ desserts. Combien de menus « entrée + dessert » différents ?`, reponse: valeur(n * m), competence: "arbre", correction: `Arbre à deux niveaux : $${n} \\times ${m} = ${n * m}$.` };
  },
  () => {
    const t = 52, [nom, c] = choix([["un cœur", 13], ["un roi", 4], ["une figure (valet, dame, roi)", 12], ["un as rouge", 2], ["un cœur ou un roi", 16]]);
    return { texte: `On tire une carte au hasard dans un jeu de $52$ cartes. Probabilité de tirer ${nom} :`, reponse: fraction(c, t), competence: "equiprobabilite", correction: `$${c}$ cartes favorables${c === 16 ? " ($13 + 4 - 1$, le roi de cœur compté une fois)" : ""} : $\\dfrac{${c}}{52} = ${texFrac(c, 52)}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const r = entier(2, 7), v = entier(2, 7), j = entier(1, 5), n = r + v + j;
    return {
      titre: "Tirage dans une urne",
      enonce: `Une urne contient $${r}$ boules rouges, $${v}$ vertes et $${j}$ jaunes indiscernables au toucher. On en tire une au hasard.`,
      questions: [
        { texte: "Probabilité de tirer une boule rouge :", reponse: fraction(r, n), competence: "equiprobabilite", correction: `$\\dfrac{${r}}{${n}}$${pgcd(r, n) > 1 ? ` $= ${texFrac(r, n)}$` : ""}.` },
        { texte: "Probabilité de ne pas tirer de boule verte :", reponse: fraction(n - v, n), competence: "formules", correction: `$1 - \\dfrac{${v}}{${n}} = ${texFrac(n - v, n)}$.` },
        { texte: "Probabilité de tirer une boule rouge ou jaune :", reponse: fraction(r + j, n), competence: "formules", correction: `Événements incompatibles : $\\dfrac{${r} + ${j}}{${n}} = ${texFrac(r + j, n)}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const p = [entier(1, 3), entier(1, 3), entier(1, 3), entier(1, 3)].map((x) => x / 20);
    const s = p.reduce((a, b) => a + b, 0), p6 = Math.round((1 - s) * 100) / 100 - 0.1, p5 = 0.1;
    return {
      titre: "Dé truqué",
      enonce: `Un dé truqué a la loi suivante : $P(1) = ${nb(p[0])}$, $P(2) = ${nb(p[1])}$, $P(3) = ${nb(p[2])}$, $P(4) = ${nb(p[3])}$, $P(5) = ${nb(p5)}$ et $P(6) = p$.`,
      questions: [
        { texte: "Valeur de $p$ :", reponse: valeur(Math.round(p6 * 100) / 100), competence: "loi", correction: `$p = 1 - ${nb(Math.round((s + 0.1) * 100) / 100)} = ${nb(Math.round(p6 * 100) / 100)}$.` },
        { texte: "Probabilité d'obtenir un nombre pair :", reponse: valeur(Math.round((p[1] + p[3] + p6) * 100) / 100), competence: "loi", correction: `$P(2) + P(4) + P(6) = ${nb(Math.round((p[1] + p[3] + p6) * 100) / 100)}$.` },
        { texte: "Ce dé est-il équilibré ?", reponse: qcm(["Oui", "Non"], 1), competence: "equiprobabilite", correction: "Les six probabilités ne sont pas toutes égales à $\\dfrac{1}{6}$." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = entier(20, 40), a = entier(5, 15), b = entier(5, 15), ab = entier(1, Math.min(a, b) - 1);
    if (a + b - ab > n) return this.creer();
    return {
      titre: "Langues vivantes",
      enonce: `Dans une classe de $${n}$ élèves, $${a}$ font de l'espagnol, $${b}$ de l'allemand, et $${ab}$ font les deux. On choisit un élève au hasard. $E$ : « il fait de l'espagnol », $A$ : « il fait de l'allemand ».`,
      questions: [
        { texte: "$P(E \\cap A) = \\dots$", reponse: fraction(ab, n), competence: "evenements", correction: `$\\dfrac{${ab}}{${n}}$.` },
        { texte: "$P(E \\cup A) = \\dots$", reponse: fraction(a + b - ab, n), competence: "formules", correction: `$\\dfrac{${a} + ${b} - ${ab}}{${n}} = ${texFrac(a + b - ab, n)}$.` },
        { texte: "Probabilité qu'il ne fasse aucune des deux langues :", reponse: fraction(n - (a + b - ab), n), competence: "formules", correction: `$1 - P(E \\cup A) = ${texFrac(n - (a + b - ab), n)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const s = entier(4, 10);
    const cs = [1, 2, 3, 4, 5, 6].flatMap((a) => [1, 2, 3, 4, 5, 6].map((b) => [a, b]));
    const eg = cs.filter(([a, b]) => a + b === s).length, sup = cs.filter(([a, b]) => a + b > s).length, dbl = 6;
    return {
      titre: "Somme de deux dés",
      enonce: `On lance deux dés équilibrés à six faces et on s'intéresse à la somme des résultats.`,
      questions: [
        { texte: "Nombre d'issues :", reponse: valeur(36), competence: "tableau", correction: "Tableau à double entrée : $6 \\times 6 = 36$." },
        { texte: `Probabilité que la somme vaille $${s}$ :`, reponse: fraction(eg, 36), competence: "tableau", correction: `$${eg}$ cases : $${texFrac(eg, 36)}$.` },
        { texte: `Probabilité que la somme soit strictement supérieure à $${s}$ :`, reponse: fraction(sup, 36), competence: "tableau", correction: `$${sup}$ cases : $${texFrac(sup, 36)}$.` },
        { texte: "Probabilité d'obtenir un double :", reponse: fraction(dbl, 36), competence: "tableau", correction: "$6$ cases sur la diagonale : $\\dfrac{1}{6}$." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const n = choix([3, 4]);
    const tot = 2 ** n, k = entier(1, n - 1);
    const C = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = (r * (a - b + i)) / i; return r; };
    return {
      titre: "Pile ou face répété",
      enonce: `On lance $${n}$ fois une pièce équilibrée et on note la suite des résultats.`,
      questions: [
        { texte: "Nombre d'issues (branches de l'arbre) :", reponse: valeur(tot), competence: "arbre", correction: `$2^{${n}} = ${tot}$.` },
        { texte: "Probabilité de n'obtenir que des « face » :", reponse: fraction(1, tot), competence: "arbre", correction: `Une seule branche : $\\dfrac{1}{${tot}}$.` },
        { texte: "Probabilité d'obtenir au moins un « pile » :", reponse: fraction(tot - 1, tot), competence: "formules", correction: `Contraire de « que des face » : $1 - \\dfrac{1}{${tot}} = ${texFrac(tot - 1, tot)}$.` },
        { texte: `Probabilité d'obtenir exactement $${k}$ « pile » :`, reponse: fraction(C(n, k), tot), competence: "arbre", correction: `$${C(n, k)}$ branches : $${texFrac(C(n, k), tot)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const lettres = choix([["A", "B", "C"], ["R", "V", "B"]]);
    return {
      titre: "Tirages successifs sans remise",
      enonce: `Une urne contient trois jetons ${lettres.map((l) => `$${l}$`).join(", ")}. On tire successivement deux jetons sans remise.`,
      questions: [
        { texte: "Nombre d'issues :", reponse: valeur(6), competence: "arbre", correction: "$3$ choix puis $2$ : $6$ couples." },
        { texte: `Probabilité que $${lettres[0]}$ soit tiré en premier :`, reponse: fraction(1, 3), competence: "arbre", correction: "$2$ issues sur $6$." },
        { texte: `Probabilité que $${lettres[0]}$ soit tiré (à un des deux tirages) :`, reponse: fraction(2, 3), competence: "arbre", correction: `$4$ issues sur $6$ contiennent $${lettres[0]}$ (ou : contraire de « tirer les deux autres », $1 - \\dfrac{2}{6}$).` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const pa = entier(3, 6) / 10, pb = entier(2, 5) / 10, pu = Math.round((Math.max(pa, pb) + entier(1, 2) / 10) * 10) / 10;
    const pi = Math.round((pa + pb - pu) * 10) / 10;
    if (pi < 0 || pu > 1) return this.creer();
    return {
      titre: "Formule de la réunion",
      enonce: `$A$ et $B$ sont deux événements avec $P(A) = ${nb(pa)}$, $P(B) = ${nb(pb)}$ et $P(A \\cup B) = ${nb(pu)}$.`,
      questions: [
        { texte: "$P(A \\cap B) = \\dots$", reponse: valeur(pi), competence: "formules", correction: `$P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = ${nb(pi)}$.` },
        { texte: "$A$ et $B$ sont-ils incompatibles ?", reponse: qcm(["Oui", "Non"], pi === 0 ? 0 : 1), competence: "evenements", correction: pi === 0 ? "$P(A \\cap B) = 0$." : "$P(A \\cap B) \\neq 0$." },
        { texte: "$P(\\overline{A \\cup B}) = \\dots$", reponse: valeur(Math.round((1 - pu) * 10) / 10), competence: "formules", correction: `$1 - ${nb(pu)} = ${nb(Math.round((1 - pu) * 10) / 10)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const n = entier(3, 5);
    return {
      titre: "Codes à chiffres",
      enonce: `Un cadenas a un code de $${n}$ chiffres (de $0$ à $9$). On choisit un code au hasard.`,
      questions: [
        { texte: "Nombre de codes possibles :", reponse: valeur(10 ** n), competence: "arbre", correction: `$10^{${n}} = ${10 ** n}$.` },
        { texte: "Nombre de codes sans le chiffre $0$ :", reponse: valeur(9 ** n), competence: "arbre", correction: `$9^{${n}} = ${9 ** n}$.` },
        { texte: "Probabilité que le code contienne au moins un $0$ (valeur exacte, en écriture décimale) :", reponse: valeur(1 - 9 ** n / 10 ** n), competence: "formules", correction: `$1 - \\dfrac{${9 ** n}}{${10 ** n}} = ${nb(1 - 9 ** n / 10 ** n)}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const n = choix([4, 5, 6]);
    return {
      titre: "Deux dés et le maximum",
      enonce: `On lance deux dés équilibrés à $${n}$ faces (numérotées de $1$ à $${n}$) et on note $M$ le plus grand des deux résultats.`,
      questions: [
        { texte: "Probabilité que $M = 1$ :", reponse: fraction(1, n * n), competence: "tableau", correction: `Seule l'issue $(1\\,;1)$ : $\\dfrac{1}{${n * n}}$.` },
        { texte: "Probabilité que $M \\leqslant 2$ :", reponse: fraction(4, n * n), competence: "tableau", correction: `Les deux dés montrent $1$ ou $2$ : $\\dfrac{4}{${n * n}} = ${texFrac(4, n * n)}$.` },
        { texte: `Probabilité que $M = ${n}$ :`, reponse: fraction(2 * n - 1, n * n), competence: "tableau", correction: `$P(M \\leqslant ${n}) - P(M \\leqslant ${n - 1}) = \\dfrac{${n * n} - ${(n - 1) ** 2}}{${n * n}} = ${texFrac(2 * n - 1, n * n)}$.` },
        { texte: "Valeur la plus probable de $M$ :", reponse: valeur(n), competence: "loi", correction: `$P(M = k) = \\dfrac{2k - 1}{${n * n}}$ croît avec $k$ : c'est $${n}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
