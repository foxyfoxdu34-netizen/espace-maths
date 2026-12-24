// Banque d'exercices interactifs : Cinquième, Statistiques.
import { entier, choix, melanger, nb, valeur, fraction, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, tableau, barres, camembert, repere } from "../college-maths.js";

const competences = {
  organiser: comp("Recueillir et organiser des données", "1. Recueillir et organiser des données"),
  frequence: fiche("Calculer une fréquence", "Calculer une fréquence"),
  representer: comp("Représenter des données", "3. Représenter des données"),
  circulaire: fiche("Tracer un diagramme circulaire", "Tracer un diagramme circulaire"),
  moyenne: fiche("Calculer et interpréter une moyenne", "Calculer et interpréter une moyenne"),
  tableur: comp("Avec un tableur", "5. Avec un tableur"),
};
const R = (x) => Math.round(x * 1e6) / 1e6, som = (t) => t.reduce((a, b) => a + b, 0);
const liste = (t) => t.map((x) => `$${nb(x)}$`).join(" ; ");
// n entiers entre a et b dont la moyenne est entière
function serie(n, a, b) { let t; do t = Array.from({ length: n }, () => entier(a, b)); while (som(t) % n || new Set(t).size < 2); return t; }
const SPORTS = ["Football", "Danse", "Judo", "Natation", "Tennis"], pc = (x) => `${nb(R(x))}\\,\\%`;
// Quatre effectifs de total 20, 25, 40 ou 50
function effectifs(total) { let a, b, c, d; do { a = entier(2, total / 2); b = entier(2, total / 3); c = entier(1, total / 4); d = total - a - b - c; } while (d < 1 || new Set([a, b, c, d]).size < 4); return [a, b, c, d]; }

const automatismes = [
  () => { const t = serie(choix([3, 4, 5]), 4, 18); return q(`Calculer la moyenne de la série : ${liste(t)}.`, valeur(som(t) / t.length), "moyenne", `Somme : $${som(t)}$. Moyenne : $${som(t)} \\div ${t.length} = ${som(t) / t.length}$.`); },
  () => { const T = choix([10, 20, 25, 50]), e = entier(1, T - 1); return q(`Une valeur a pour effectif $${e}$ sur un effectif total de $${T}$. Quelle est sa fréquence, en pourcentage ?`, valeur(R((100 * e) / T)), "frequence", `$${e} \\div ${T} = ${nb(e / T)}$, soit $${pc((100 * e) / T)}$.`); },
  () => { const T = choix([12, 15, 18, 24, 30]), e = entier(1, T - 1); return q(`Dans un groupe de $${T}$ personnes, $${e}$ ${e > 1 ? "portent" : "porte"} des lunettes. Quelle est la fréquence correspondante, sous forme de fraction ?`, fraction(e, T), "frequence", `Effectif divisé par effectif total : $\\dfrac{${e}}{${T}}$ (à simplifier si possible).`); },
  () => { const v = [10, 11, 12, 13, 14], e = v.map(() => entier(1, 9)), i = entier(0, 4), t = choix([true, false]); return q(`${t ? `Combien de membres du club ont $${v[i]}$ ans ?` : "Combien de membres le club compte-t-il en tout ?"}${barres(v, e, ["Âge", "Effectif"])}`, valeur(t ? e[i] : som(e)), "representer", t ? `La hauteur de la barre « $${v[i]}$ » est $${e[i]}$.` : `$${e.join(" + ")} = ${som(e)}$.`); },
  () => { const f = choix([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 75]); return q(`Dans un diagramme circulaire, quel angle correspond à une fréquence de $${pc(f)}$, en degrés ?`, valeur(R(3.6 * f)), "circulaire", `$${nb(f / 100)} \\times 360 = ${nb(R(3.6 * f))}$.`); },
  () => { const a = choix([36, 72, 90, 108, 144, 180, 270, 54]); return q(`Dans un diagramme circulaire, un secteur a un angle de $${a}^\\circ$. Quelle est la fréquence correspondante, en pourcentage ?`, valeur(R(a / 3.6)), "circulaire", `$${a} \\div 360 = ${nb(a / 360)}$, soit $${pc(a / 3.6)}$.`); },
  () => { const [a, b] = [5 * entier(3, 8), 5 * entier(2, 7)], c = 100 - a - b; return q(`Dans une série, trois valeurs ont des fréquences qui totalisent $100\\,\\%$. Deux d'entre elles sont $${pc(a)}$ et $${pc(b)}$. Quelle est la troisième, en pourcentage ?`, valeur(c), "frequence", `$100 - ${a} - ${b} = ${c}$.`); },
  () => { const n = entier(3, 8), m = entier(6, 18); return q(`Une série de $${n}$ données a pour moyenne $${m}$. Quelle est la somme des données ?`, valeur(n * m), "moyenne", `$${n} \\times ${m} = ${n * m}$.`); },
  () => {
    const [s, r, c] = choix([["l'évolution de la température au cours d'une journée", 2, "On montre une évolution dans le temps."], ["la part de chaque matière dans un emploi du temps", 1, "On montre des parts d'un total."], ["la répartition d'un budget", 1, "On montre des parts d'un total."], ["le nombre de médailles de cinq pays, pour les comparer", 0, "On compare des effectifs."], ["la taille d'un enfant de sa naissance à ses 12 ans", 2, "On montre une évolution dans le temps."]]);
    return q(`Quelle représentation est la mieux adaptée pour montrer ${s} ?`, qcm(["un diagramme en barres", "un diagramme circulaire", "un graphique cartésien"], r), "representer", c);
  },
  () => { const [c, t] = choix([["l'âge", 0], ["la couleur des yeux", 1], ["la taille", 0], ["le sport préféré", 1], ["le nombre de frères et sœurs", 0], ["le moyen de transport", 1]]); return q(`Dans une enquête, ${c} est un caractère :`, qcm(["quantitatif", "qualitatif"], t), "organiser", t ? "Les réponses ne sont pas des nombres." : "Les réponses sont des nombres."); },
  () => { const v = entier(2, 5), t = melanger([v, v, v, ...Array.from({ length: 6 }, () => entier(1, 6))]), e = t.filter((x) => x === v).length; return q(`Dans la série ${liste(t)}, quel est l'effectif de la valeur $${v}$ ?`, valeur(e), "organiser", `Elle apparaît $${e}$ fois.`); },
  () => { const n = entier(5, 30), [d, b, f1, f2] = choix([["la moyenne", `=MOYENNE(B1:B${n})`, `=SOMME(B1:B${n})`, `MOYENNE(B1:B${n})`], ["la somme", `=SOMME(B1:B${n})`, `=MOYENNE(B1:B${n})`, `=B1+B${n}`]]); return q(`Les données sont dans les cellules B1 à B$${n}$ d'un tableur. Quelle formule donne ${d} ?`, qcmMelange(b, f1, f2), "tableur", `On écrit ${b}. Une formule commence par le signe égal.`); },
  () => {
    const [e, v, c, k] = choix([
      ["La moyenne d'une série est toujours une des données.", false, "La moyenne de $1$ et $2$ est $1{,}5$.", "moyenne"],
      ["La moyenne est comprise entre la plus petite et la plus grande donnée.", true, "C'est la valeur du partage équitable.", "moyenne"],
      ["Une donnée égale à $0$ ne change pas la moyenne.", false, "Elle augmente l'effectif total : la moyenne baisse si les autres données sont positives.", "moyenne"],
      ["La somme des fréquences est égale à $1$.", true, "Ou à $100\\,\\%$.", "frequence"],
      ["Un graphique dont l'axe vertical ne commence pas à $0$ peut tromper.", true, "Il exagère les différences.", "representer"],
      ["Une fréquence peut être supérieure à $1$.", false, "L'effectif d'une valeur ne dépasse pas l'effectif total.", "frequence"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Compter les données", () => {
    const t = melanger([36, 37, 37, 38, 38, 38, 39, ...Array.from({ length: 5 }, () => entier(36, 40))]), e = (v) => t.filter((x) => x === v).length;
    return [`Voici les pointures de $${t.length}$ élèves : ${liste(t)}.`, [
      q("Quel est l'effectif de la pointure $38$ ?", valeur(e(38)), "organiser", `Elle apparaît $${e(38)}$ fois.`),
      q("Combien d'élèves chaussent au moins du $39$ ?", valeur(e(39) + e(40)), "organiser", `$${e(39)} + ${e(40)} = ${e(39) + e(40)}$.`),
      q("Quelle est la fréquence de la pointure $37$, sous forme de fraction ?", fraction(e(37), t.length), "frequence", `$\\dfrac{${e(37)}}{${t.length}}$.`),
    ]];
  }),
  exo(1, "Trois moyennes", () => {
    const a = serie(3, 5, 19), b = [0, ...serie(3, 4, 12)], c = [entier(1, 5) + 0.5, entier(1, 5) + 0.5, entier(2, 6), entier(2, 6)];
    return ["Calculer la moyenne de chaque série.", [a, b, c].map((t) => q(liste(t), valeur(R(som(t) / t.length)), "moyenne", `$${nb(R(som(t)))} \\div ${t.length} = ${nb(R(som(t) / t.length))}$.${t[0] === 0 ? " La donnée $0$ compte dans l'effectif." : ""}`))];
  }),
  exo(2, "Lire un diagramme en barres", () => {
    const T = choix([20, 25]), e = effectifs(T), v = [0, 1, 2, 3], M = Math.max(...e);
    return [`Ce diagramme donne le nombre d'animaux de compagnie de plusieurs familles.${barres(v, e, ["Nombre d'animaux", "Effectif"])}`, [
      q("Combien de familles ont exactement $2$ animaux ?", valeur(e[2]), "representer", `La barre « $2$ » a pour hauteur $${e[2]}$.`),
      q("Combien de familles ont été interrogées ?", valeur(T), "representer", `$${e.join(" + ")} = ${T}$.`),
      q("Quelle est la fréquence des familles sans animal, en pourcentage ?", valeur(R((100 * e[0]) / T)), "frequence", `$${e[0]} \\div ${T} = ${nb(e[0] / T)}$, soit $${pc((100 * e[0]) / T)}$.`),
      q("Quel nombre d'animaux est le plus fréquent ?", valeur(v[e.indexOf(M)]), "organiser", `C'est la barre la plus haute, d'effectif $${M}$.`),
    ]];
  }),
  exo(2, "Fréquences en pourcentage", () => {
    const T = choix([20, 25, 40, 50]), e = effectifs(T), n = melanger(SPORTS).slice(0, 4), f = e.map((x) => R((100 * x) / T));
    return [`Voici les sports pratiqués par $${T}$ élèves.${tableau(["Sport", ...n], ["Effectif", ...e.map((x) => `$${x}$`)])}`, [
      q(`Fréquence de « ${n[0]} », en pourcentage :`, valeur(f[0]), "frequence", `$${e[0]} \\div ${T} = ${nb(e[0] / T)}$, soit $${pc(f[0])}$.`),
      q(`Fréquence de « ${n[1]} », en pourcentage :`, valeur(f[1]), "frequence", `$${e[1]} \\div ${T} = ${nb(e[1] / T)}$, soit $${pc(f[1])}$.`),
      q("Somme des fréquences des deux autres sports, en pourcentage :", valeur(R(100 - f[0] - f[1])), "frequence", `Le total est $100\\,\\%$ : $100 - ${nb(f[0])} - ${nb(f[1])} = ${nb(R(100 - f[0] - f[1]))}$.`),
    ]];
  }),
  exo(3, "Construire un diagramme circulaire", () => {
    const T = choix([20, 24, 30, 36]), e = effectifs(T), n = ["Escalade", "Théâtre", "Échecs", "Chorale"], u = 360 / T;
    return [`$${T}$ élèves ont choisi une activité.${tableau(["Activité", ...n], ["Effectif", ...e.map((x) => `$${x}$`)])}`, [
      q("Quel angle représente un élève, en degrés ?", valeur(u), "circulaire", `$360 \\div ${T} = ${u}$.`),
      q("Angle du secteur « Escalade », en degrés :", valeur(u * e[0]), "circulaire", `$${e[0]} \\times ${u} = ${u * e[0]}$.`),
      q("Angle du secteur « Échecs », en degrés :", valeur(u * e[2]), "circulaire", `$${e[2]} \\times ${u} = ${u * e[2]}$.`),
      q("Somme des angles de tous les secteurs, en degrés :", valeur(360), "circulaire", "Un tour complet."),
    ]];
  }),
  exo(3, "Lire un diagramme circulaire", () => {
    const f = choix([[40, 30, 20, 10], [50, 25, 15, 10], [45, 25, 20, 10], [35, 30, 25, 10]]), n = ["Bus", "À pied", "Voiture", "Vélo"], T = 20 * entier(3, 12);
    return [`On a demandé à $${T}$ élèves comment ils viennent au collège.${camembert(n.map((x, i) => [x, f[i]]), (x, e) => `${x} : ${e} %`)}`, [
      q("Combien d'élèves viennent en bus ?", valeur((T * f[0]) / 100), "representer", `$${nb(f[0] / 100)} \\times ${T} = ${(T * f[0]) / 100}$.`),
      q("Combien d'élèves viennent à vélo ?", valeur(T / 10), "representer", `$0{,}1 \\times ${T} = ${T / 10}$.`),
      q("Quel est l'angle du secteur « À pied », en degrés ?", valeur(R(3.6 * f[1])), "circulaire", `$${nb(f[1] / 100)} \\times 360 = ${nb(R(3.6 * f[1]))}$.`),
    ]];
  }),
  exo(3, "La note manquante", () => {
    let t, m, x; do { t = [entier(8, 16), entier(8, 16), entier(8, 16)]; m = entier(10, 14); x = 4 * m - som(t); } while (x < 5 || x > 20);
    return [`Sami a eu $${t[0]}$, $${t[1]}$ et $${t[2]}$ à ses trois premiers contrôles. Il veut avoir $${m}$ de moyenne après le quatrième.`, [
      q("Quelle est la somme de ses trois notes ?", valeur(som(t)), "moyenne", `$${t.join(" + ")} = ${som(t)}$.`),
      q("Quelle doit être la somme des quatre notes ?", valeur(4 * m), "moyenne", `$4 \\times ${m} = ${4 * m}$.`),
      q("Quelle note doit-il obtenir au quatrième contrôle ?", valeur(x), "moyenne", `$${4 * m} - ${som(t)} = ${x}$.`),
    ]];
  }),
  exo(4, "Comparer deux groupes", () => {
    let a, b; do { a = entier(6, 14); b = entier(6, 14); } while (a >= b || a / 20 <= b / 30 + 0.02);
    return [`En 5eA, $${a}$ élèves sur $20$ font de la musique. Au club, $${b}$ élèves sur $30$ en font.`, [
      q("Où y a-t-il le plus grand nombre de musiciens ?", qcm(["en 5eA", "au club"], 1), "organiser", `$${b} > ${a}$.`),
      q("Quelle est la fréquence des musiciens en 5eA, en pourcentage ?", valeur(5 * a), "frequence", `$${a} \\div 20 = ${nb(a / 20)}$, soit $${pc(5 * a)}$.`),
      q("Où la proportion de musiciens est-elle la plus grande ?", qcm(["en 5eA", "au club"], 0), "frequence", `Au club, la fréquence est environ $${Math.round((100 * b) / 30)}\\,\\%$, contre $${pc(5 * a)}$ en 5eA.`),
    ]];
  }),
  exo(4, "Un graphique trompeur", () => {
    const b = 100 * entier(8, 20), d = 10 * entier(1, 3), k = choix([3, 4, 5]), base = b - d;
    return [`Une entreprise vend $${b}$ jeux en janvier et $${b + (k - 1) * d}$ en février. Dans son diagramme en barres, l'axe vertical commence à $${base}$.`, [
      q("Quelle est la hauteur de la barre de janvier, en nombre de jeux ?", valeur(d), "representer", `$${b} - ${base} = ${d}$.`),
      q("Combien de fois la barre de février est-elle plus haute que celle de janvier ?", valeur(k), "representer", `$${b + (k - 1) * d} - ${base} = ${k * d}$ et $${k * d} \\div ${d} = ${k}$.`),
      q("De combien de jeux les ventes ont-elles réellement augmenté ?", valeur((k - 1) * d), "organiser", `$${b + (k - 1) * d} - ${b} = ${(k - 1) * d}$, ce qui est peu par rapport à $${b}$.`),
      q("Comment rendre le diagramme honnête ?", qcmMelange("Faire commencer l'axe à 0", "Changer la couleur des barres", "Élargir les barres"), "representer", "Les hauteurs sont alors proportionnelles aux ventes."),
    ]];
  }),
  exo(5, "Réunir deux groupes", () => {
    const n = choix([5, 10]), k = choix([2, 3]), m = entier(8, 12), d = k + 1, a = m + d * choix([1, 2]), M = (n * a + k * n * m) / (n + k * n);
    return [`Un groupe de $${n}$ élèves a $${a}$ de moyenne. Un autre groupe de $${k * n}$ élèves a $${m}$ de moyenne.`, [
      q("Somme des notes du premier groupe :", valeur(n * a), "moyenne", `$${n} \\times ${a} = ${n * a}$.`),
      q("Somme des notes du second groupe :", valeur(k * n * m), "moyenne", `$${k * n} \\times ${m} = ${k * n * m}$.`),
      q("Moyenne de l'ensemble des élèves :", valeur(M), "moyenne", `$(${n * a} + ${k * n * m}) \\div ${n + k * n} = ${M}$.`),
      q(`Pourquoi n'obtient-on pas la moyenne de $${a}$ et de $${m}$ ?`, qcmMelange("Les groupes n'ont pas le même effectif.", "Les notes ne sont pas entières.", "Il manque des notes."), "moyenne", "Le second groupe est plus nombreux : il compte davantage."),
    ]];
  }),
  exo(2, "Lire une évolution", () => {
    const T = [entier(2, 5), entier(0, 1), entier(6, 9), entier(12, 15), entier(16, 19), entier(10, 14), entier(6, 9)], h = [0, 4, 8, 12, 16, 20, 24], i = choix([2, 3, 5]);
    return [`Ce graphique donne la température au cours d'une journée.${repere({ x: [0, 24], y: [0, 20], ux: 15, uy: 11, px: 4, py: 5, noms: ["heure", "température (°C)"], segments: h.slice(1).map((x, j) => [h[j], T[j], x, T[j + 1], "#27489b"]), points: h.map((x, j) => ["", x, T[j]]) })}`, [
      q("À quelle heure fait-il le plus chaud ?", valeur(16), "representer", "C'est le point le plus haut de la courbe."),
      q("À quelle heure fait-il le plus froid ?", valeur(4), "representer", "C'est le point le plus bas de la courbe."),
      q(`Entre $${h[i]}$ h et $${h[i + 1]}$ h, la température :`, qcm(["augmente", "diminue"], T[i + 1] > T[i] ? 0 : 1), "representer", T[i + 1] > T[i] ? "La courbe monte." : "La courbe descend."),
    ]];
  }),
];

export default { competences, automatismes, exercices };
