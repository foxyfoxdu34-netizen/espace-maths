// Banque d'exercices interactifs : Sixième, Algèbre (nombres inconnus, schémas en barres, motifs évolutifs).
import { entier, choix, nb, valeur, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, schemaBarres, carreaux } from "../college-maths.js";

const competences = {
  inconnu: comp("Représenter un nombre inconnu", "1. Représenter un nombre inconnu"),
  barres: fiche("Résoudre un problème avec un schéma en barres", "Résoudre un problème avec un schéma en barres"),
  remonter: fiche("Remonter un programme de calcul", "Remonter un programme de calcul"),
  symboles: comp("Des égalités avec plusieurs symboles", "4. Des égalités avec plusieurs symboles"),
  motif: fiche("Trouver la règle d'un motif évolutif", "Trouver la règle d'un motif évolutif"),
};
const R = (x) => Math.round(x * 1e6) / 1e6;
// Motifs : dessin de l'étape n, nombre fixe f, nombre ajouté p
const MOTIFS = [
  { f: 1, p: 2, d: (n) => [[0, n], ...Array.from({ length: n }, (_, i) => [0, i]), ...Array.from({ length: n }, (_, i) => [i + 1, n])], c: "un carreau dans le coin et deux branches" },
  { f: 1, p: 3, d: (n) => [...Array.from({ length: 2 * n + 1 }, (_, i) => [i, 0]), ...Array.from({ length: n }, (_, i) => [n, i + 1])], c: "un carreau au centre et trois branches" },
  { f: 0, p: 3, d: (n) => Array.from({ length: 3 * n }, (_, i) => [i % 3, Math.floor(i / 3)]), c: "des lignes de trois carreaux" },
  { f: 2, p: 2, d: (n) => [...Array.from({ length: n }, (_, i) => [0, i]), ...Array.from({ length: n }, (_, i) => [2, i]), [0, n], [2, n]].map(([x, y]) => [x, y]), c: "deux colonnes" },
  { f: 1, p: 4, d: (n) => [[n, n], ...Array.from({ length: n }, (_, i) => [[i, n], [n + 1 + i, n], [n, i], [n, n + 1 + i]]).flat()], c: "un carreau au centre et quatre branches" },
];
const dessin = (m, N = 3) => carreaux(Array.from({ length: N }, (_, i) => m.d(i + 1)), Array.from({ length: N }, (_, i) => `Étape ${i + 1}`), { c: 16, alt: "Motif évolutif" });
const nbre = (m, n) => m.f + m.p * n;

const automatismes = [
  () => { const x = entier(5, 40), a = entier(4, 30), t = choix([0, 1, 2]), k = entier(3, 9); return [() => q(`Je pense à un nombre. Je lui ajoute $${a}$ et je trouve $${x + a}$. Quel est ce nombre ?`, valeur(x), "inconnu", `$${x + a} - ${a} = ${x}$.`), () => q(`Je pense à un nombre. Je lui soustrais $${a}$ et je trouve $${x}$. Quel est ce nombre ?`, valeur(x + a), "inconnu", `$${x} + ${a} = ${x + a}$.`), () => q(`Je pense à un nombre. Je le multiplie par $${k}$ et je trouve $${k * x}$. Quel est ce nombre ?`, valeur(x), "inconnu", `$${k * x} \\div ${k} = ${x}$.`)][t](); },
  () => { const x = entier(3, 15), k = entier(2, 6), b = entier(2, 12); return q(`Je choisis un nombre, je le multiplie par $${k}$, puis j'ajoute $${b}$. J'obtiens $${k * x + b}$. Quel était ce nombre ?`, valeur(x), "remonter", `$${k * x + b} - ${b} = ${k * x}$, puis $${k * x} \\div ${k} = ${x}$.`); },
  () => { const x = entier(3, 15), k = entier(2, 6), b = entier(2, 12); return q(`Je choisis un nombre, je lui ajoute $${b}$, puis je multiplie le résultat par $${k}$. J'obtiens $${k * (x + b)}$. Quel était ce nombre ?`, valeur(x), "remonter", `$${k * (x + b)} \\div ${k} = ${x + b}$, puis $${x + b} - ${b} = ${x}$.`); },
  () => { const a = entier(3, 15), [o, b, f, g] = choix([[`ajouter ${a}`, `soustraire ${a}`, `diviser par ${a}`, `multiplier par ${a}`], [`multiplier par ${a}`, `diviser par ${a}`, `soustraire ${a}`, `ajouter ${a}`], [`diviser par ${a}`, `multiplier par ${a}`, `ajouter ${a}`, `soustraire ${a}`], [`soustraire ${a}`, `ajouter ${a}`, `multiplier par ${a}`, `diviser par ${a}`]]); return q(`Quelle est l'opération contraire de « ${o} » ?`, qcmMelange(b, f, g), "remonter", `« ${b} » annule « ${o} ».`); },
  () => { const n = entier(2, 4), x = entier(5, 25), b = entier(3, 20); return q(`Quel est le nombre inconnu ?${schemaBarres([{ cases: [...Array.from({ length: n }, () => ["?", 2]), [String(b), 2]], total: String(n * x + b) }])}`, valeur(x), "barres", `$${n * x + b} - ${b} = ${n * x}$, puis $${n * x} \\div ${n} = ${x}$.`); },
  () => { const x = entier(5, 30), d = entier(2, 15); return q(`Léa et Tom ont $${2 * x + d}$ cartes à eux deux. Tom en a $${d}$ de plus que Léa. Combien Léa en a-t-elle ?${schemaBarres([{ nom: "Léa", cases: [["?", 3]] }, { nom: "Tom", cases: [["?", 3], [String(d), 1.2]] }])}`, valeur(x), "barres", `$${2 * x + d} - ${d} = ${2 * x}$, puis $${2 * x} \\div 2 = ${x}$.`); },
  () => { const x = entier(4, 20), k = entier(2, 5); return q(`Un livre coûte $${k}$ fois plus cher qu'un carnet. Les deux coûtent ensemble $${(k + 1) * x}$ €. Quel est le prix du carnet, en euros ?`, valeur(x), "barres", `Cela fait $${k + 1}$ parts égales : $${(k + 1) * x} \\div ${k + 1} = ${x}$.`); },
  () => { const s = entier(2, 6), n = entier(2, 5), g = entier(1, 9) / 2; return q(`$${n}$ stylos identiques coûtent $${n * s}$ €. Un stylo et une gomme coûtent $${nb(s + g)}$ €. Quel est le prix de la gomme, en euros ?`, valeur(g), "symboles", `Un stylo : $${n * s} \\div ${n} = ${s}$ €. Gomme : $${nb(s + g)} - ${s} = ${nb(g)}$ €.`); },
  () => { const m = choix(MOTIFS), t = [1, 2, 3].map((n) => nbre(m, n)); return q(`Combien de carreaux ajoute-t-on à chaque étape ?${dessin(m)}`, valeur(m.p), "motif", `On compte $${t[0]}$, $${t[1]}$, puis $${t[2]}$ carreaux : on en ajoute $${m.p}$.`); },
  () => { const m = choix(MOTIFS), n = choix([4, 5]); return q(`Combien de carreaux y aura-t-il à l'étape $${n}$ ?${dessin(m)}`, valeur(nbre(m, n)), "motif", `On ajoute $${m.p}$ carreaux à chaque étape : $${nbre(m, n)}$ à l'étape $${n}$.`); },
  () => { const f = entier(1, 6), p = entier(2, 7), n = choix([10, 20, 50, 100]); return q(`Dans un motif, le nombre de carreaux est égal à $${f} + ${p} \\times$ numéro de l'étape. Combien y a-t-il de carreaux à l'étape $${n}$ ?`, valeur(f + p * n), "motif", `$${f} + ${p} \\times ${n} = ${f + p * n}$.`); },
  () => { const f = entier(1, 6), p = entier(2, 7), n = entier(6, 20); return q(`Dans un motif, le nombre de carreaux est égal à $${f} + ${p} \\times$ numéro de l'étape. À quelle étape y a-t-il $${f + p * n}$ carreaux ?`, valeur(n), "remonter", `$${f + p * n} - ${f} = ${p * n}$, puis $${p * n} \\div ${p} = ${n}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Dans une même égalité, un symbole représente toujours le même nombre.", true, "C'est la règle.", "symboles"],
      ["Pour remonter un programme de calcul, on commence par la dernière opération.", true, "On fait les opérations contraires dans l'ordre inverse.", "remonter"],
      ["Si un motif gagne $3$ carreaux à chaque étape, l'étape $10$ en compte toujours $30$.", false, "Il faut aussi compter la partie fixe.", "motif"],
      ["Dans un schéma en barres, deux barres de même longueur représentent le même nombre.", true, "C'est le principe du schéma.", "barres"],
      ["« Le double d'un nombre est $18$ » : ce nombre est $36$.", false, "$18 \\div 2 = 9$.", "inconnu"],
      ["Une règle vraie pour l'étape $1$ est forcément vraie pour toutes les étapes.", false, "Il faut la tester sur plusieurs étapes et l'expliquer.", "motif"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Trouver le nombre", () => {
    const [x, y, z] = [entier(8, 40), entier(3, 12), entier(5, 30)], a = entier(5, 25), k = entier(3, 9), b = entier(4, 20);
    return ["Trouver le nombre inconnu dans chaque cas.", [
      q(`Je lui ajoute $${a}$ et je trouve $${x + a}$.`, valeur(x), "inconnu", `$${x + a} - ${a} = ${x}$.`),
      q(`Je le multiplie par $${k}$ et je trouve $${k * y}$.`, valeur(y), "inconnu", `$${k * y} \\div ${k} = ${y}$.`),
      q(`Je lui soustrais $${b}$ et je trouve $${z}$.`, valeur(z + b), "inconnu", `$${z} + ${b} = ${z + b}$.`),
    ]];
  }),
  exo(1, "Continuer un motif", () => {
    const m = MOTIFS[2], n = entier(10, 40), t = entier(5, 20);
    return [`Ce motif est formé de lignes de trois carreaux.${dessin(m)}`, [
      q("Combien de carreaux y a-t-il à l'étape $3$ ?", valeur(9), "motif", "$3 \\times 3 = 9$."),
      q(`Combien y en aura-t-il à l'étape $${n}$ ?`, valeur(3 * n), "motif", `$${n} \\times 3 = ${3 * n}$.`),
      q(`À quelle étape y a-t-il $${3 * t}$ carreaux ?`, valeur(t), "motif", `$${3 * t} \\div 3 = ${t}$.`),
    ]];
  }),
  exo(2, "Lire un schéma en barres", () => {
    const n = entier(2, 4), x = entier(6, 20), b = entier(5, 25), T = n * x + b;
    return [`Observer ce schéma.${schemaBarres([{ cases: [...Array.from({ length: n }, () => ["?", 2]), [String(b), 2]], total: String(T) }])}`, [
      q("Quelle égalité correspond au schéma ?", qcmMelange(`$${n} \\times$ nombre $+ ${b} = ${T}$`, `$${n} \\times$ nombre $- ${b} = ${T}$`, `$${b} \\times$ nombre $+ ${n} = ${T}$`), "barres", `Il y a $${n}$ barres « ? » et une barre de $${b}$.`),
      q(`Combien valent les $${n}$ barres « ? » réunies ?`, valeur(n * x), "barres", `$${T} - ${b} = ${n * x}$.`),
      q("Combien vaut une barre « ? » ?", valeur(x), "barres", `$${n * x} \\div ${n} = ${x}$.`),
    ]];
  }),
  exo(2, "Deux programmes à remonter", () => {
    const x = entier(4, 15), y = entier(4, 15), k = entier(3, 7), l = entier(2, 5), a = entier(2, 9), b = entier(2, 9);
    return ["Retrouver chaque nombre de départ.", [
      q(`Multiplier par $${k}$, puis soustraire $${a}$. Résultat : $${k * x + 0 - a}$.`, valeur(x), "remonter", `$${k * x - a} + ${a} = ${k * x}$, puis $${k * x} \\div ${k} = ${x}$.`),
      q(`Ajouter $${b}$, puis multiplier par $${l}$. Résultat : $${l * (y + b)}$.`, valeur(y), "remonter", `$${l * (y + b)} \\div ${l} = ${y + b}$, puis $${y + b} - ${b} = ${y}$.`),
    ]];
  }),
  exo(3, "Au cinéma", () => {
    const A = entier(9, 13), E = entier(4, 8), a = entier(2, 3), e = entier(2, 5);
    return [`$${a}$ places « adulte » et $${e}$ places « enfant » coûtent $${a * A + e * E}$ €. Une place « adulte » coûte $${A}$ €.`, [
      q("Combien coûtent les places « adulte », en euros ?", valeur(a * A), "symboles", `$${a} \\times ${A} = ${a * A}$.`),
      q("Combien coûtent toutes les places « enfant », en euros ?", valeur(e * E), "symboles", `$${a * A + e * E} - ${a * A} = ${e * E}$.`),
      q("Combien coûte une place « enfant », en euros ?", valeur(E), "symboles", `$${e * E} \\div ${e} = ${E}$.`),
    ]];
  }),
  exo(3, "Partager une somme", () => {
    const x = entier(8, 25), d = entier(3, 12);
    return [`Aya, Ben et Cléo se partagent $${3 * x + 3 * d}$ €. Ben reçoit $${d}$ € de plus qu'Aya. Cléo reçoit $${d}$ € de plus que Ben.`, [
      q("Combien Cléo reçoit-elle de plus qu'Aya, en euros ?", valeur(2 * d), "barres", `$${d} + ${d} = ${2 * d}$.`),
      q("Combien reçoit Aya, en euros ?", valeur(x), "barres", `On enlève les sommes en plus : $${3 * x + 3 * d} - ${3 * d} = ${3 * x}$, puis $${3 * x} \\div 3 = ${x}$.`),
      q("Combien reçoit Cléo, en euros ?", valeur(x + 2 * d), "barres", `$${x} + ${2 * d} = ${x + 2 * d}$.`),
    ]];
  }),
  exo(3, "Des allumettes", () => {
    const [f, p, nom, n1] = choix([[1, 3, "carrés", 4], [1, 2, "triangles", 3], [1, 5, "hexagones", 6]]), a = entier(5, 9), n = 10 * entier(2, 6), t = entier(12, 30);
    return [`On forme une rangée de ${nom} accolés avec des allumettes. Il en faut $${f + p}$ pour un seul, $${f + 2 * p}$ pour deux et $${f + 3 * p}$ pour trois.`, [
      q("Combien d'allumettes ajoute-t-on à chaque fois ?", valeur(p), "motif", `$${f + 2 * p} - ${f + p} = ${p}$ : un côté est déjà en place.`),
      q(`Combien d'allumettes faut-il pour $${a}$ ${nom} ?`, valeur(f + p * a), "motif", `$1 + ${p} \\times ${a} = ${f + p * a}$.`),
      q(`Combien d'allumettes faut-il pour $${n}$ ${nom} ?`, valeur(f + p * n), "motif", `$1 + ${p} \\times ${n} = ${f + p * n}$.`),
      q(`Avec $${f + p * t}$ allumettes, combien de ${nom} obtient-on ?`, valeur(t), "remonter", `$${f + p * t} - 1 = ${p * t}$, puis $${p * t} \\div ${p} = ${t}$.`),
    ]];
  }),
  exo(4, "Comparer deux achats", () => {
    const c = entier(1, 5), f = entier(2, 6), a = entier(2, 4), b = entier(1, 3), d = entier(2, 4);
    return [`$${a}$ cahiers et $${b}$ feutre${b > 1 ? "s" : ""} coûtent $${a * c + b * f}$ €. $${a}$ cahiers et $${b + d}$ feutres coûtent $${a * c + (b + d) * f}$ €.`, [
      q("Combien de feutres y a-t-il en plus dans le second achat ?", valeur(d), "symboles", `$${b + d} - ${b} = ${d}$.`),
      q("Quel est le prix d'un feutre, en euros ?", valeur(f), "symboles", `La différence est $${d * f}$ € : $${d * f} \\div ${d} = ${f}$.`),
      q("Quel est le prix d'un cahier, en euros ?", valeur(c), "symboles", `$${a * c + b * f} - ${b * f} = ${a * c}$, puis $${a * c} \\div ${a} = ${c}$.`),
    ]];
  }),
  exo(4, "La structure d'un motif", () => {
    const m = choix([MOTIFS[0], MOTIFS[1], MOTIFS[4]]), n = 10 * entier(1, 5), t = entier(12, 40);
    return [`Observer ce motif : ${m.c}.${dessin(m)}`, [
      q("Combien de carreaux y a-t-il à l'étape $3$ ?", valeur(nbre(m, 3)), "motif", `$1 + ${m.p} \\times 3 = ${nbre(m, 3)}$.`),
      q("Quelle règle donne le nombre de carreaux ?", qcmMelange(`$1 + ${m.p} \\times$ étape`, `$${m.p} \\times$ étape`, `$${m.p} + 1 \\times$ étape`, `$1 + ${m.p + 1} \\times$ étape`), "motif", `Un carreau fixe, et $${m.p}$ branches aussi longues que le numéro de l'étape.`),
      q(`Combien de carreaux y a-t-il à l'étape $${n}$ ?`, valeur(nbre(m, n)), "motif", `$1 + ${m.p} \\times ${n} = ${nbre(m, n)}$.`),
      q(`À quelle étape y a-t-il $${nbre(m, t)}$ carreaux ?`, valeur(t), "remonter", `$${nbre(m, t)} - 1 = ${m.p * t}$, puis $${m.p * t} \\div ${m.p} = ${t}$.`),
    ]];
  }),
  exo(5, "Une histoire d'âges", () => {
    const a = entier(3, 9), b = entier(2, 6), j = a + b;
    return [`Dans $${a}$ ans, Nora aura le double de l'âge qu'elle avait il y a $${b}$ ans.`, [
      q(`Combien d'années s'écoulent entre « il y a $${b}$ ans » et « dans $${a}$ ans » ?`, valeur(j), "barres", `$${b} + ${a} = ${j}$.`),
      q(`Quel âge avait-elle il y a $${b}$ ans ?`, valeur(j), "barres", `Son âge a doublé en $${j}$ ans : il a augmenté de $${j}$, donc elle avait $${j}$ ans.`),
      q("Quel âge a-t-elle aujourd'hui ?", valeur(j + b), "barres", `$${j} + ${b} = ${j + b}$. Vérification : dans $${a}$ ans, elle aura $${2 * j}$ ans.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
