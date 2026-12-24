// Banque d'exercices interactifs : Quatrième, Statistiques (moyenne, médiane, étendue).
import { entier, choix, melanger, nb, valeur, fraction, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, tableau, barres, camembert } from "../college-maths.js";

const competences = {
  frequence: comp("Effectifs et fréquences", "1. Effectifs et fréquences"),
  moyenne: comp("Calculer une moyenne", "2. Moyenne"),
  ponderee: fiche("Calculer une moyenne pondérée", "Calculer une moyenne pondérée"),
  mediane: fiche("Déterminer une médiane", "Déterminer une médiane"),
  etendue: fiche("Calculer une étendue sur un graphique", "Calculer une étendue sur un graphique"),
  extreme: comp("Effet d'une valeur extrême", "5. Effet d'une valeur extrême"),
  comparer: fiche("Comparer deux séries", "Comparer deux séries"),
};
const somme = (t) => t.reduce((a, b) => a + b, 0);
const ranger = (t) => [...t].sort((a, b) => a - b);
const med = (t) => { const s = ranger(t), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const liste = (t) => t.map((x) => `$${nb(x)}$`).join(" ; ");
const serie = (n, a, b) => Array.from({ length: n }, () => entier(a, b));
// Série de n entiers dont la moyenne est entière
function serieM(n, a, b) { let t; do t = serie(n, a, b); while (somme(t) % n || new Set(t).size < 3); return t; }
const expliqueMed = (t) => { const s = ranger(t), n = s.length; return `Série rangée : ${liste(s)}. ` + (n % 2 ? `La médiane est la ${(n + 1) / 2}ᵉ valeur : $${med(t)}$.` : `La médiane est la demi-somme des deux valeurs centrales : $\\dfrac{${s[n / 2 - 1]} + ${s[n / 2]}}{2} = ${nb(med(t))}$.`); };
const etendue = (t) => Math.max(...t) - Math.min(...t);

const automatismes = [
  () => { const t = serieM(choix([4, 5]), 2, 20); return q(`Calculer la moyenne de la série : ${liste(t)}.`, valeur(somme(t) / t.length), "moyenne", `$${somme(t)} \\div ${t.length} = ${somme(t) / t.length}$.`); },
  () => { const t = serie(choix([5, 7]), 1, 20); return q(`Déterminer la médiane de la série : ${liste(t)}.`, valeur(med(t)), "mediane", expliqueMed(t)); },
  () => { const t = serie(choix([4, 6]), 1, 20); return q(`Déterminer la médiane de la série : ${liste(t)}.`, valeur(med(t)), "mediane", expliqueMed(t)); },
  () => { const t = serie(6, -8, 20); return q(`Calculer l'étendue de la série : ${liste(t)}.`, valeur(etendue(t)), "etendue", `$${Math.max(...t)} - ${Math.min(...t) < 0 ? `(${Math.min(...t)})` : Math.min(...t)} = ${etendue(t)}$.`); },
  () => {
    const N = choix([20, 25, 40, 50]), e = entier(2, N / 2), t = choix([true, false]);
    return t ? q(`Dans un groupe de $${N}$ personnes, $${e}$ portent des lunettes. Quelle est la fréquence de cette catégorie (fraction ou décimal) ?`, fraction(e, N), "frequence", `$\\dfrac{${e}}{${N}} = ${nb(e / N)}$.`) : q(`Dans un groupe de $${N}$ personnes, $${e}$ portent des lunettes. Quel pourcentage cela représente-t-il ? (Écrire seulement le nombre.)`, valeur((100 * e) / N), "frequence", `$\\dfrac{${e}}{${N}} \\times 100 = ${nb((100 * e) / N)}$, soit $${nb((100 * e) / N)}$ %.`);
  },
  () => { const N = 20 * entier(5, 20), p = choix([5, 15, 20, 25, 35, 40, 60]); return q(`$${N}$ élèves ont répondu à une enquête et $${p}$ % font du sport. Combien d'élèves cela représente-t-il ?`, valeur((N * p) / 100), "frequence", `$${N} \\times \\dfrac{${p}}{100} = ${(N * p) / 100}$.`); },
  () => {
    const v = [0, 1, 2, 3, 4], e = v.map(() => entier(1, 8)), t = choix([0, 1, 2]), i = entier(0, 4), M = Math.max(...e.map((x, j) => (x ? v[j] : 0)));
    return q([`Quel est l'effectif total ?`, `Quel est l'effectif de la valeur $${i}$ ?`, "Quelle est l'étendue de la série ?"][t] + barres(v, e), valeur([somme(e), e[i], M][t]), t === 2 ? "etendue" : "frequence", [`$${e.join(" + ")} = ${somme(e)}$.`, `On lit la hauteur de la barre : $${e[i]}$.`, "Ce sont les valeurs qui comptent, pas les effectifs : $4 - 0 = 4$."][t]);
  },
  () => {
    let a, b, e, f; do { a = entier(6, 12); b = entier(13, 18); e = entier(2, 6); f = entier(2, 6); } while ((a * e + b * f) % (e + f) || e === f);
    const m = (a * e + b * f) / (e + f);
    return q(`$${e}$ élèves ont eu $${a}$ et $${f}$ élèves ont eu $${b}$. Quelle est la moyenne des notes ?`, valeur(m), "ponderee", `$\\dfrac{${e} \\times ${a} + ${f} \\times ${b}}{${e + f}} = \\dfrac{${a * e + b * f}}{${e + f}} = ${m}$.`);
  },
  () => { const n = entier(4, 12), m = entier(8, 16); return q(`Une série de $${n}$ valeurs a pour moyenne $${m}$. Quelle est la somme de ces valeurs ?`, valeur(n * m), "moyenne", `$${n} \\times ${m} = ${n * m}$.`); },
  () => {
    const [e, r, c] = choix([
      ["On remplace la plus grande valeur d'une série de $5$ valeurs par une valeur encore plus grande. La médiane :", 0, "La valeur centrale ne bouge pas."],
      ["On remplace la plus grande valeur d'une série de $5$ valeurs par une valeur encore plus grande. La moyenne :", 1, "La somme augmente et l'effectif ne change pas."],
      ["On remplace la plus grande valeur d'une série de $5$ valeurs par une valeur encore plus grande. L'étendue :", 1, "Le maximum augmente et le minimum ne change pas."],
      ["On ajoute $2$ à toutes les valeurs d'une série. L'étendue :", 0, "Le maximum et le minimum augmentent tous les deux de $2$."],
      ["On ajoute $2$ à toutes les valeurs d'une série. La moyenne :", 1, "Elle augmente aussi de $2$."],
    ]);
    return q(e, qcm(["ne change pas", "augmente", "diminue"], r), "extreme", c);
  },
  () => {
    const [e, v, c, k] = choix([
      ["La moyenne d'une série est toujours l'une de ses valeurs.", false, "La moyenne de $1$ et $4$ est $2{,}5$.", "moyenne"],
      ["Avant de chercher la médiane, il faut ranger les valeurs.", true, "La médiane partage la série rangée en deux moitiés.", "mediane"],
      ["Deux séries de même moyenne ont toujours la même étendue.", false, "$9$ ; $11$ et $0$ ; $20$ ont la même moyenne et des étendues différentes.", "comparer"],
      ["La somme des fréquences de toutes les valeurs est égale à $1$.", true, "Elle correspond à l'effectif total, soit $100$ %.", "frequence"],
      ["L'étendue mesure la dispersion d'une série.", true, "C'est l'écart entre la plus grande et la plus petite valeur.", "etendue"],
      ["Une seule valeur très grande peut beaucoup augmenter la moyenne.", true, "La moyenne est sensible aux valeurs extrêmes.", "extreme"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Températures de la semaine", () => {
    const t = serieM(7, -4, 12);
    return [`Voici les températures relevées à midi pendant une semaine, en °C : ${liste(t)}.`, [
      q("Étendue, en °C :", valeur(etendue(t)), "etendue", `Maximum $${Math.max(...t)}$, minimum $${Math.min(...t)}$ : l'écart est $${etendue(t)}$.`),
      q("Moyenne, en °C :", valeur(somme(t) / 7), "moyenne", `La somme est $${somme(t)}$ : $${somme(t)} \\div 7 = ${somme(t) / 7}$.`),
      q("Médiane, en °C :", valeur(med(t)), "mediane", expliqueMed(t)),
    ]];
  }),
  exo(1, "Les transports", () => {
    const N = choix([20, 25, 50]), a = entier(4, 8), b = entier(3, 6), c = entier(1, 4), d = N - a - b - c;
    return [`On a demandé à $${N}$ élèves comment ils viennent au collège.${camembert([["Bus", d], ["À pied", a], ["Vélo", b], ["Voiture", c]], (n, e) => (n === "Bus" ? "Bus : ?" : `${n} : ${e}`))}`, [
      q("Combien d'élèves viennent en bus ?", valeur(d), "frequence", `$${N} - ${a} - ${b} - ${c} = ${d}$.`),
      q("Fréquence des élèves qui viennent à pied (fraction ou décimal) :", fraction(a, N), "frequence", `$\\dfrac{${a}}{${N}} = ${nb(a / N)}$.`),
      q("Pourcentage d'élèves qui viennent à vélo (nombre seul) :", valeur((100 * b) / N), "frequence", `$\\dfrac{${b}}{${N}} \\times 100 = ${nb((100 * b) / N)}$.`),
    ]];
  }),
  exo(2, "Nombre de livres lus", () => {
    const v = [0, 1, 2, 3, 4], e = v.map(() => entier(2, 9)), N = somme(e), S = somme(e.map((x, i) => x * v[i]));
    return [`On a demandé à des élèves combien de livres ils ont lus pendant les vacances.${barres(v, e, ["Livres", "Élèves"])}`, [
      q("Combien d'élèves ont été interrogés ?", valeur(N), "frequence", `$${e.join(" + ")} = ${N}$.`),
      q("Combien de livres ont été lus en tout ?", valeur(S), "ponderee", `$${e.map((x, i) => `${x} \\times ${v[i]}`).slice(1).join(" + ")} = ${S}$.`),
      q("Nombre moyen de livres par élève, arrondi au dixième :", arrondie(S / N, 1), "ponderee", `$${S} \\div ${N} \\approx ${arrondi(S / N, 1)}$.`),
      q("Étendue de la série :", valeur(4), "etendue", "$4 - 0 = 4$ livres."),
    ]];
  }),
  exo(2, "Moyenne avec coefficients", () => {
    let c, n, S; do { c = [entier(1, 2), entier(2, 3), entier(3, 5)]; n = serie(3, 6, 18); S = somme(c.map((x, i) => x * n[i])); } while ((S * 10) % somme(c) || new Set(n).size < 3);
    const C = somme(c);
    return [`Un trimestre comporte trois évaluations.${tableau(["", "Interrogation", "Devoir maison", "Contrôle"], ["Note", ...n.map((x) => `$${x}$`)], ["Coefficient", ...c.map((x) => `$${x}$`)])}`, [
      q("Somme des coefficients :", valeur(C), "ponderee", `$${c.join(" + ")} = ${C}$.`),
      q("Somme des notes multipliées par leur coefficient :", valeur(S), "ponderee", `$${n.map((x, i) => `${x} \\times ${c[i]}`).join(" + ")} = ${S}$.`),
      q("Moyenne du trimestre :", valeur(S / C), "ponderee", `$${S} \\div ${C} = ${nb(S / C)}$.`),
    ]];
  }),
  exo(3, "La note manquante", () => {
    const t = serie(4, 8, 16), x = entier(10, 20), S = somme(t) + x, m = S / 5;
    return [`Un élève a eu $4$ notes : ${liste(t)}. Il veut connaître la note à obtenir à la cinquième évaluation (même coefficient) pour avoir $${nb(m)}$ de moyenne.`, [
      q("Somme des quatre premières notes :", valeur(somme(t)), "moyenne", `$${t.join(" + ")} = ${somme(t)}$.`),
      q(`Somme des cinq notes pour une moyenne de $${nb(m)}$ :`, valeur(S), "moyenne", `$5 \\times ${nb(m)} = ${S}$.`),
      q("Note à obtenir :", valeur(x), "moyenne", `$${S} - ${somme(t)} = ${x}$.`),
    ]];
  }),
  exo(3, "Deux archers", () => {
    const m = entier(5, 7), d = entier(2, 3), A = melanger([m - 1, m, m, m, m + 1]), B = melanger([m - d, m - d, m, m + d, m + d]);
    return [`Points marqués par deux archers en cinq tirs. Léo : ${liste(A)}. Inès : ${liste(B)}.`, [
      q("Moyenne de Léo :", valeur(m), "moyenne", `$${5 * m} \\div 5 = ${m}$.`),
      q("Moyenne d'Inès :", valeur(m), "moyenne", `$${5 * m} \\div 5 = ${m}$.`),
      q("Étendue des points d'Inès :", valeur(2 * d), "etendue", `$${m + d} - ${m - d} = ${2 * d}$.`),
      q("Quel archer est le plus régulier ?", qcm(["Léo", "Inès", "Ils sont aussi réguliers l'un que l'autre."], 0), "comparer", `Les moyennes sont égales, mais l'étendue de Léo ($2$) est plus petite que celle d'Inès ($${2 * d}$).`),
    ]];
  }),
  exo(4, "Les salaires d'une petite entreprise", () => {
    const b = 100 * entier(15, 18), P = b + 100 * entier(45, 75), t = [b, b + 100, b + 100, b + 200, P]; t[4] += (500 - ((somme(t)) % 500)) % 500;
    const S = somme(t);
    return [`Les cinq salaires mensuels d'une entreprise, en euros, sont : ${liste(t)}.`, [
      q("Salaire moyen, en euros :", valeur(S / 5), "moyenne", `$${S} \\div 5 = ${S / 5}$.`),
      q("Salaire médian, en euros :", valeur(b + 100), "mediane", `La troisième valeur est $${b + 100}$.`),
      q("Combien de salariés gagnent moins que le salaire moyen ?", valeur(4), "extreme", "Tous sauf celui qui a le salaire le plus élevé."),
      q("Quel indicateur décrit le mieux un salaire habituel dans cette entreprise ?", qcmMelange("la médiane", "la moyenne", "l'étendue"), "extreme", "La moyenne est tirée vers le haut par une seule valeur extrême."),
    ]];
  }),
  exo(4, "Regrouper deux classes", () => {
    let n, p, a, b; do { n = entier(20, 29); p = entier(20, 29); a = entier(9, 12); b = entier(12, 15); } while (n === p || a === b);
    const S = n * a + p * b, m = S / (n + p);
    return [`Une classe de $${n}$ élèves a $${a}$ de moyenne à un devoir. Une autre, de $${p}$ élèves, a $${b}$ de moyenne.`, [
      q("Somme des notes de la première classe :", valeur(n * a), "moyenne", `$${n} \\times ${a} = ${n * a}$.`),
      q("Somme des notes des deux classes réunies :", valeur(S), "ponderee", `$${n * a} + ${p * b} = ${S}$.`),
      q("Moyenne des deux classes réunies, arrondie au centième :", arrondie(m, 2), "ponderee", `$${S} \\div ${n + p} \\approx ${arrondi(m, 2)}$.`),
      q(`Est-elle égale à $${nb((a + b) / 2)}$, la moyenne des deux moyennes ?`, ouiNon(false), "ponderee", "Les effectifs sont différents : il faut en tenir compte."),
    ]];
  }),
  exo(5, "Reconstituer une série", () => {
    let a, m, M, y, S;
    do { a = entier(3, 8); m = a + entier(3, 6); M = a + entier(12, 18); y = entier(m, M - 1); S = 2 * a + m + y + M; } while (S % 5);
    const e = M - a;
    return [`Une série rangée de cinq nombres commence par $${a}$ et $${a}$. Sa médiane est $${m}$, son étendue est $${e}$ et sa moyenne est $${S / 5}$.`, [
      q("Quel est le troisième nombre ?", valeur(m), "mediane", "C'est la médiane."),
      q("Quel est le plus grand nombre ?", valeur(M), "etendue", `$${a} + ${e} = ${M}$.`),
      q("Quelle est la somme des cinq nombres ?", valeur(S), "moyenne", `$5 \\times ${S / 5} = ${S}$.`),
      q("Quel est le quatrième nombre ?", valeur(y), "moyenne", `$${S} - ${a} - ${a} - ${m} - ${M} = ${y}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
