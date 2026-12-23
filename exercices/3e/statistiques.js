// Banque d'exercices interactifs : Troisième, Statistiques.
// Q1 (Q3) : plus petite valeur telle qu'au moins 25 % (75 %) des données lui soient inférieures ou égales.
import { entier, choix, melanger, nb, valeur, fraction, texFrac, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, tableau, barres, boites } from "../college-maths.js";

const competences = {
  effectifs: comp("Effectifs, fréquences, effectifs cumulés croissants", "1. Effectifs, fréquences et effectifs cumulés croissants"),
  moyenne: comp("Moyenne et étendue", "2. Moyenne et étendue"),
  mediane: comp("Médiane d'une série", "3. Médiane"),
  medianeCumul: fiche("Médiane avec les effectifs cumulés", "Déterminer la médiane avec les effectifs cumulés"),
  quartiles: fiche("Déterminer les quartiles", "Déterminer les quartiles"),
  boite: comp("Lire et utiliser une boîte à moustaches", "5. Boîte à moustaches"),
  comparer: fiche("Comparer deux séries", "Comparer deux séries"),
  tableur: comp("Interpréter et utiliser un tableur", "6. Interpréter, comparer et utiliser un tableur"),
};

const somme = (t) => t.reduce((a, b) => a + b, 0);
const trier = (t) => [...t].sort((a, b) => a - b);
const mediane = (t) => { const s = trier(t), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const rang = (n, p) => Math.ceil((n * p) / 4);
const quartile = (t, p) => trier(t)[rang(t.length, p) - 1];
const liste = (t) => t.map((x) => `$${nb(x)}$`).join(" ; ");
const tirage = (n, a, b) => Array.from({ length: n }, () => entier(a, b));
const deplier = (v, e) => v.flatMap((x, i) => Array(e[i]).fill(x));
const cumuls = (e) => e.map((_, i) => somme(e.slice(0, i + 1)));
const m$ = (t) => t.map((x) => `$${nb(x)}$`);
const expliMediane = (t) => { const s = trier(t), n = s.length; return n % 2 ? `Il y a $${n}$ valeurs : la médiane est la $${(n + 1) / 2}$ᵉ valeur de la série rangée, $${mediane(t)}$.` : `Il y a $${n}$ valeurs : la médiane est la moyenne de la $${n / 2}$ᵉ et de la $${n / 2 + 1}$ᵉ valeur de la série rangée, $\\dfrac{${s[n / 2 - 1]} + ${s[n / 2]}}{2} = ${nb(mediane(t))}$.`; };
const ordinal = (r) => (r === 1 ? "$1$ʳᵉ" : `$${r}$ᵉ`);
const expliQ = (t, p) => { const n = t.length; return `$${p === 1 ? "\\dfrac{1}{4}" : "\\dfrac{3}{4}"} \\times ${n} = ${nb((n * p) / 4)}$ : $Q_${p}$ est la ${ordinal(rang(n, p))} valeur de la série rangée, $${nb(quartile(t, p))}$.`; };
// Notes et effectifs pour un tableau, effectif total N
function serieEffectifs(N, v) {
  let e; do e = v.map(() => entier(1, Math.ceil((2 * N) / v.length))); while (somme(e) !== N);
  return e;
}
const boiteAlea = () => { const v = [entier(1, 4)]; for (const [a, b] of [[2, 4], [1, 4], [1, 4], [2, 4]]) v.push(v[v.length - 1] + entier(a, b)); return v; };
const lireBoite = (series) => boites({ a: 0, b: 20, pas: 1, series });

const automatismes = [
  () => {
    const n = choix([4, 5]); let t; do t = tirage(n, 5, 19); while (somme(t) % n);
    return q(`Moyenne de la série : ${liste(t)}`, valeur(somme(t) / n), "moyenne", `$\\dfrac{${t.join(" + ")}}{${n}} = \\dfrac{${somme(t)}}{${n}} = ${somme(t) / n}$.`);
  },
  () => {
    const t = tirage(entier(5, 7), 2, 40);
    return q(`Étendue de la série : ${liste(t)}`, valeur(Math.max(...t) - Math.min(...t)), "moyenne", `Plus grande valeur moins plus petite valeur : $${Math.max(...t)} - ${Math.min(...t)} = ${Math.max(...t) - Math.min(...t)}$.`);
  },
  () => { const t = tirage(choix([5, 7, 9]), 1, 30); return q(`Médiane de la série : ${liste(t)}`, valeur(mediane(t)), "mediane", `On range : ${liste(trier(t))}. ${expliMediane(t)}`); },
  () => { const t = tirage(choix([4, 6, 8]), 1, 30); return q(`Médiane de la série : ${liste(t)}`, valeur(mediane(t)), "mediane", `On range : ${liste(trier(t))}. ${expliMediane(t)}`); },
  () => {
    const n = choix([8, 10, 11, 12, 13, 15]), t = trier(tirage(n, 1, 30)), p = choix([1, 3]);
    return q(`La série suivante est rangée dans l'ordre croissant. ${p === 1 ? "Premier" : "Troisième"} quartile $Q_${p}$ :\n\n${liste(t)}`, valeur(quartile(t, p)), "quartiles", expliQ(t, p));
  },
  () => {
    const N = choix([20, 25, 40, 50]), e = entier(2, N - 2), p = choix([true, false]);
    return q(`Dans un groupe de $${N}$ personnes, $${e}$ portent des lunettes. Quelle est la fréquence de ces personnes, ${p ? "en pourcentage (écrire le nombre sans le signe %)" : "en écriture décimale"} ?`, valeur((e / N) * (p ? 100 : 1)), "effectifs", `$\\dfrac{${e}}{${N}} = ${nb(e / N)} = ${nb((100 * e) / N)}\\,\\%$.`);
  },
  () => {
    const v = [0, 1, 2, 3, 4], e = v.map(() => entier(1, 9)), i = entier(1, 3);
    return q(`Nombre de frères et sœurs dans une classe :${tableau(["Valeur", ...m$(v)], ["Effectif", ...m$(e)])}Effectif cumulé croissant de la valeur $${v[i]}$ :`, valeur(cumuls(e)[i]), "effectifs", `$${e.slice(0, i + 1).join(" + ")} = ${cumuls(e)[i]}$ élèves ont au plus $${v[i]}$ ${v[i] > 1 ? "frères et sœurs" : "frère ou sœur"}.`);
  },
  () => {
    const v = [8, 10, 12, 15], e = v.map(() => entier(1, 6)), d = deplier(v, e), m = somme(d) / d.length;
    return q(`Moyenne des notes, arrondie au dixième :${tableau(["Note", ...m$(v)], ["Effectif", ...m$(e)])}`, arrondie(m, 1), "moyenne", `Somme des notes : $${v.map((x, i) => `${x} \\times ${e[i]}`).join(" + ")} = ${somme(d)}$. Moyenne : $\\dfrac{${somme(d)}}{${d.length}} \\approx ${arrondi(m, 1)}$.`);
  },
  () => {
    const v = boiteAlea(), i = entier(0, 4), noms = ["le minimum", "le premier quartile", "la médiane", "le troisième quartile", "le maximum"];
    return q(`Lire ${noms[i]} sur cette boîte à moustaches.${lireBoite([{ nom: "Série", v }])}`, valeur(v[i]), "boite", `Minimum $${v[0]}$, $Q_1 = ${v[1]}$, médiane $${v[2]}$, $Q_3 = ${v[3]}$, maximum $${v[4]}$.`);
  },
  () => {
    const [e, r, c] = choix([
      ["Environ quelle proportion des données est comprise entre $Q_1$ et $Q_3$ ?", 1, "La boîte contient environ la moitié des données."],
      ["Environ quelle proportion des données est inférieure ou égale à $Q_1$ ?", 0, "Au moins un quart des données est inférieur ou égal à $Q_1$."],
      ["Environ quelle proportion des données est inférieure ou égale à $Q_3$ ?", 2, "Au moins trois quarts des données sont inférieures ou égales à $Q_3$."],
      ["Environ quelle proportion des données est supérieure ou égale à la médiane ?", 1, "La médiane partage la série rangée en deux moitiés."],
    ]);
    return q(e, qcm(["$25\\,\\%$", "$50\\,\\%$", "$75\\,\\%$"], r), "boite", c);
  },
  () => {
    const n = entier(5, 30), [e, f, c] = choix([["la moyenne", "MOYENNE", "`MOYENNE` calcule la moyenne des nombres de la plage."], ["la médiane", "MEDIANE", "`MEDIANE` calcule la médiane des nombres de la plage."], ["l'étendue", "", "L'étendue est la différence entre le maximum et le minimum."]]);
    const F = (g) => `\`=${g}(A1:A${n})\``, et = `\`=MAX(A1:A${n})-MIN(A1:A${n})\``;
    return q(`Des données sont saisies dans les cellules A1 à A${n} d'un tableur. Quelle formule calcule ${e} ?`, qcmMelange(f ? F(f) : et, F("SOMME"), f === "MOYENNE" ? F("MEDIANE") : F("MOYENNE"), f ? et : F("MAX")), "tableur", c);
  },
  () => {
    const [e, v, c, k] = choix([
      ["La médiane d'une série est toujours une des valeurs de la série.", false, "Si l'effectif est pair, c'est la moyenne des deux valeurs centrales.", "mediane"],
      ["Si on remplace la plus grande valeur d'une série par une valeur dix fois plus grande, la moyenne augmente mais la médiane ne change pas.", true, "La médiane ne dépend que du rang des valeurs (série d'au moins trois valeurs positives).", "comparer"],
      ["Deux séries de même moyenne ont forcément la même étendue.", false, "Contre-exemple : $9 ; 10 ; 11$ et $0 ; 10 ; 20$.", "comparer"],
      ["Le dernier effectif cumulé croissant est égal à l'effectif total.", true, "On a ajouté tous les effectifs.", "effectifs"],
      ["Dans une boîte à moustaches, une boîte plus longue veut dire qu'elle contient plus de données.", false, "Chaque partie contient environ un quart des données ; une boîte longue indique des données plus dispersées.", "boite"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Les indicateurs d'une petite série", () => {
    let t; do t = tirage(7, 4, 19); while (somme(t) % 7);
    const r = trier(t);
    return [`Voici les notes d'un élève : ${liste(t)}`, [
      q("Moyenne :", valeur(somme(t) / 7), "moyenne", `$\\dfrac{${somme(t)}}{7} = ${somme(t) / 7}$.`),
      q("Étendue :", valeur(r[6] - r[0]), "moyenne", `$${r[6]} - ${r[0]} = ${r[6] - r[0]}$.`),
      q("Médiane :", valeur(r[3]), "mediane", `On range : ${liste(r)}. La $4$ᵉ valeur est $${r[3]}$.`),
    ]];
  }),
  exo(1, "Tableau d'effectifs", () => {
    const v = [0, 1, 2, 3, 4], N = choix([20, 25]), e = serieEffectifs(N, v), c = cumuls(e);
    return [`On a demandé à $${N}$ élèves combien de livres ils ont lus ce mois-ci.${tableau(["Nombre de livres", ...m$(v)], ["Effectif", ...m$(e.slice(0, 4)), "?"])}`, [
      q("Quel est l'effectif manquant ?", valeur(e[4]), "effectifs", `$${N} - (${e.slice(0, 4).join(" + ")}) = ${e[4]}$.`),
      q("Combien d'élèves ont lu au plus $2$ livres ?", valeur(c[2]), "effectifs", `C'est l'effectif cumulé croissant : $${e.slice(0, 3).join(" + ")} = ${c[2]}$.`),
      q("Quelle est la fréquence, en pourcentage (sans le signe %), des élèves qui n'ont lu aucun livre ?", valeur((100 * e[0]) / N), "effectifs", `$\\dfrac{${e[0]}}{${N}} = ${(100 * e[0]) / N}\\,\\%$.`),
    ]];
  }),
  exo(2, "Médiane et quartiles d'un tableau", () => {
    const v = [8, 9, 10, 11, 12, 13], N = choix([25, 27, 29, 31]), e = serieEffectifs(N, v), c = cumuls(e), d = deplier(v, e);
    const ou = (r) => `la ${ordinal(r)} valeur est $${d[r - 1]}$`;
    return [`Notes obtenues à un devoir :${tableau(["Note", ...m$(v)], ["Effectif", ...m$(e)])}`, [
      q("Quel est l'effectif total ?", valeur(N), "effectifs", `$${e.join(" + ")} = ${N}$.`),
      q("Quel est l'effectif cumulé croissant de la note $10$ ?", valeur(c[2]), "effectifs", `$${e.slice(0, 3).join(" + ")} = ${c[2]}$. Les effectifs cumulés croissants sont ${liste(c)}.`),
      q("Médiane :", valeur(mediane(d)), "medianeCumul", `C'est la $${(N + 1) / 2}$ᵉ valeur ; d'après les effectifs cumulés, ${ou((N + 1) / 2)}.`),
      q("Premier quartile $Q_1$ :", valeur(quartile(d, 1)), "quartiles", `$${N} \\div 4 = ${nb(N / 4)}$ : ${ou(rang(N, 1))}.`),
      q("Troisième quartile $Q_3$ :", valeur(quartile(d, 3)), "quartiles", `$${N} \\times \\dfrac{3}{4} = ${nb((3 * N) / 4)}$ : ${ou(rang(N, 3))}.`),
    ]];
  }),
  exo(2, "Lire un diagramme en barres", () => {
    const v = [10, 11, 12, 13, 14], e = v.map(() => entier(1, 7)), d = deplier(v, e), N = d.length, m = somme(d) / N;
    return [`Le diagramme donne l'âge des membres d'un club.${barres(v, e, ["Âge", "Effectif"])}`, [
      q("Combien le club a-t-il de membres ?", valeur(N), "effectifs", `$${e.join(" + ")} = ${N}$.`),
      q("Âge moyen, arrondi au dixième :", arrondie(m, 1), "moyenne", `$\\dfrac{${somme(d)}}{${N}} \\approx ${arrondi(m, 1)}$.`),
      q("Âge médian :", valeur(mediane(d)), "medianeCumul", expliMediane(d)),
      q("Étendue :", valeur(4), "moyenne", "$14 - 10 = 4$."),
    ]];
  }),
  exo(3, "Exploiter une boîte à moustaches", () => {
    const v = boiteAlea();
    return [`Cette boîte à moustaches représente les notes de $80$ élèves.${lireBoite([{ nom: "Notes", v }])}`, [
      q("Étendue de la série :", valeur(v[4] - v[0]), "boite", `$${v[4]} - ${v[0]} = ${v[4] - v[0]}$.`),
      q("Médiane :", valeur(v[2]), "boite", `Le trait dans la boîte : $${v[2]}$.`),
      q("Calculer $Q_3 - Q_1$.", valeur(v[3] - v[1]), "boite", `$${v[3]} - ${v[1]} = ${v[3] - v[1]}$ : c'est la longueur de la boîte.`),
      q(`Au moins combien d'élèves ont une note inférieure ou égale à $${v[3]}$ ?`, valeur(60), "quartiles", `$${v[3]} = Q_3$ : au moins $75\\,\\%$ de $80$, soit $60$ élèves.`),
    ]];
  }),
  exo(3, "Comparer deux classes", () => {
    let a, b; do { a = boiteAlea(); b = boiteAlea(); } while (a[2] === b[2] || a[3] - a[1] === b[3] - b[1] || a[4] - a[0] === b[4] - b[0]);
    const A = "la 3e A", B = "la 3e B";
    return [`Les notes de deux classes sont représentées ci-dessous.${lireBoite([{ nom: "3e A", v: a }, { nom: "3e B", v: b }])}`, [
      q("Quelle classe a la médiane la plus élevée ?", qcm([A, B], a[2] > b[2] ? 0 : 1), "comparer", `Médianes : $${a[2]}$ pour la 3e A et $${b[2]}$ pour la 3e B.`),
      q("Quelle classe a la plus petite étendue ?", qcm([A, B], a[4] - a[0] < b[4] - b[0] ? 0 : 1), "comparer", `Étendues : $${a[4] - a[0]}$ pour la 3e A et $${b[4] - b[0]}$ pour la 3e B.`),
      q("Pour quelle classe les notes du milieu (entre $Q_1$ et $Q_3$) sont-elles les plus resserrées ?", qcm([A, B], a[3] - a[1] < b[3] - b[1] ? 0 : 1), "comparer", `$Q_3 - Q_1$ vaut $${a[3] - a[1]}$ pour la 3e A et $${b[3] - b[1]}$ pour la 3e B.`),
      q("Quelle note partage les élèves de la 3e A en deux groupes de même effectif environ ?", valeur(a[2]), "comparer", `C'est la médiane de la 3e A : $${a[2]}$.`),
    ]];
  }),
  exo(4, "La note manquante", () => {
    const n = 5, m = entier(11, 14); let t; do t = tirage(n - 1, 8, 16); while (n * m - somme(t) < 5 || n * m - somme(t) > 20);
    const x = n * m - somme(t);
    return [`Sur $5$ contrôles, Inès a déjà obtenu ${liste(t)}. Elle veut avoir exactement $${m}$ de moyenne.`, [
      q("Quelle doit être la somme de ses $5$ notes ?", valeur(n * m), "moyenne", `$5 \\times ${m} = ${n * m}$.`),
      q("Quelle note doit-elle obtenir au dernier contrôle ?", valeur(x), "moyenne", `$${n * m} - ${somme(t)} = ${x}$.`),
      q("Quelle sera alors la médiane de ses notes ?", valeur(mediane([...t, x])), "mediane", `Série rangée : ${liste(trier([...t, x]))}. La $3$ᵉ valeur est $${mediane([...t, x])}$.`),
    ]];
  }),
  exo(4, "Moyenne et médiane des salaires", () => {
    const s = choix([1600, 1700, 1800]), e = [entier(5, 7), entier(4, 6) * 1, 2], v = [s, s + 300, s + 900], P = choix([9000, 12000, 15000]), d = [...deplier(v, e), P], N = d.length, m = somme(d) / N, md = mediane(d);
    return [`Salaires mensuels, en euros, dans une petite entreprise :${tableau(["Salaire", ...m$([...v, P])], ["Effectif", ...m$([...e, 1])])}`, [
      q("Combien de personnes travaillent dans cette entreprise ?", valeur(N), "effectifs", `$${[...e, 1].join(" + ")} = ${N}$.`),
      q("Salaire moyen, arrondi à l'euro :", arrondie(m, 0), "moyenne", `$\\dfrac{${somme(d)}}{${N}} \\approx ${arrondi(m, 0)}$ €.`),
      q("Salaire médian, en euros :", valeur(md), "medianeCumul", expliMediane(d)),
      q("Pourquoi la moyenne est-elle bien plus grande que la médiane ?", qcmMelange("un salaire très élevé tire la moyenne vers le haut", "il y a beaucoup de salaires très élevés", "la médiane est mal calculée"), "comparer", "La moyenne est sensible aux valeurs extrêmes, pas la médiane."),
    ]];
  }),
  exo(5, "Regrouper deux classes", () => {
    const n1 = choix([20, 24, 25]), n2 = choix([26, 28, 30]), m1 = entier(9, 14); let m2; do m2 = entier(9, 14); while (m2 === m1);
    const S = n1 * m1 + n2 * m2;
    return [`La 3e A a $${n1}$ élèves et $${m1}$ de moyenne. La 3e B a $${n2}$ élèves et $${m2}$ de moyenne.`, [
      q("Quelle est la somme des notes de la 3e A ?", valeur(n1 * m1), "moyenne", `$${n1} \\times ${m1} = ${n1 * m1}$.`),
      q("Quelle est la somme des notes des deux classes réunies ?", valeur(S), "moyenne", `$${n1 * m1} + ${n2 * m2} = ${S}$.`),
      q("Quelle est la moyenne des deux classes réunies, arrondie au centième ?", arrondie(S / (n1 + n2), 2), "moyenne", `$\\dfrac{${S}}{${n1 + n2}} \\approx ${arrondi(S / (n1 + n2), 2)}$.`),
      q(`Pourquoi n'est-ce pas exactement $${nb((m1 + m2) / 2)}$ ?`, qcmMelange("les deux classes n'ont pas le même effectif", "les deux classes n'ont pas la même étendue", "les moyennes sont arrondies"), "moyenne", "Il faut tenir compte des effectifs : c'est une moyenne pondérée."),
    ]];
  }),
  exo(5, "Construire une série", () => {
    let a, M, E, max, m, x;
    do { a = entier(2, 5); M = a + entier(4, 6); E = entier(10, 14); max = a + E; m = M + entier(0, 1); x = 5 * m - a - M - max; } while (x < a + M || x > M + max);
    return [`Une série de $5$ nombres entiers, rangés dans l'ordre croissant, a pour minimum $${a}$, pour étendue $${E}$ et pour médiane $${M}$. Sa moyenne est $${m}$.`, [
      q("Quel est son maximum ?", valeur(max), "moyenne", `$${a} + ${E} = ${max}$.`),
      q("Quel est le troisième nombre de la série ?", valeur(M), "mediane", "Avec $5$ valeurs, la médiane est la $3$ᵉ."),
      q("Quelle est la somme des $5$ nombres ?", valeur(5 * m), "moyenne", `$5 \\times ${m} = ${5 * m}$.`),
      q("Quelle est la somme du deuxième et du quatrième nombre ?", valeur(x), "moyenne", `$${5 * m} - ${a} - ${M} - ${max} = ${x}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
