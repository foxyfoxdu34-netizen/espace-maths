// Banque d'exercices interactifs : Cinquième, Fonctions (dépendance entre deux grandeurs).
import { entier, choix, nb, valeur, expr, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, tableau, repere } from "../college-maths.js";

const competences = {
  dependre: comp("« En fonction de »", "1. « En fonction de »"),
  tableau: fiche("Remplir un tableau de valeurs avec une formule", "Remplir un tableau de valeurs avec une formule"),
  formule: fiche("Produire une formule", "Produire une formule"),
  placer: comp("Du tableau au graphique", "3. Du tableau au graphique"),
  lire: fiche("Lire un graphique", "Lire un graphique"),
  proportion: fiche("Savoir si deux grandeurs sont proportionnelles", "Savoir si deux grandeurs sont proportionnelles"),
};
const BLEU = "#27489b", R = (x) => Math.round(x * 1e6) / 1e6, D = (t) => t.map((x) => (typeof x === "number" ? `$${nb(x)}$` : x));
const brise = (P) => P.slice(1).map((p, i) => [...P[i], ...p, BLEU]);
const F = (a, b, l) => expr(`(${nb(a).replace("{,}", ".")})*${l}+(${b})`, `${b ? `${b} + ` : ""}${a === 1 ? "" : nb(a)}${l}`, [l]);
// Courbe de température : montée puis descente, avec une valeur atteinte deux fois
const TEMP = [[[0, 6], [4, 4], [8, 8], [12, 14], [16, 18], [20, 12], [24, 8]], [[0, 5], [4, 2], [8, 6], [12, 12], [16, 16], [20, 12], [24, 7]], [[0, 9], [4, 5], [8, 10], [12, 16], [16, 19], [20, 14], [24, 10]]];
const meteo = (P) => repere({ x: [0, 24], y: [0, 20], ux: 15, uy: 12, px: 4, py: 2, noms: ["heure", "température (°C)"], segments: brise(P), points: P.map((p) => ["", ...p]), alt: "Température en fonction de l'heure" });

const automatismes = [
  () => { const a = entier(2, 9), b = entier(0, 9), x = entier(2, 10); return q(`$y = ${a}x${b ? ` + ${b}` : ""}$. Que vaut $y$ quand $x = ${x}$ ?`, valeur(a * x + b), "tableau", `$${a} \\times ${x}${b ? ` + ${b}` : ""} = ${a * x + b}$.`); },
  () => { const a = entier(2, 4), c = a * 10 + entier(0, 9), x = entier(2, 9); return q(`$y = ${c} - ${a}x$. Que vaut $y$ quand $x = ${x}$ ?`, valeur(c - a * x), "tableau", `$${c} - ${a * x} = ${c - a * x}$.`); },
  () => { const x = entier(2, 10), b = entier(0, 9); return q(`$y = x^2${b ? ` + ${b}` : ""}$. Que vaut $y$ quand $x = ${x}$ ?`, valeur(x * x + b), "tableau", `$${x}^2${b ? ` + ${b}` : ""} = ${x * x + b}$.`); },
  () => { const a = entier(2, 6), b = entier(1, 9), x = entier(2, 9); return q(`$y = ${a}x + ${b}$. Pour quelle valeur de $x$ obtient-on $y = ${a * x + b}$ ?`, valeur(x), "tableau", `$${a * x + b} - ${b} = ${a * x}$ et $${a * x} \\div ${a} = ${x}$.`); },
  () => {
    const c = entier(2, 9), [e, t, l, v] = choix([
      [`le prix, en euros, de $n$ tickets à $${c}$ €`, `${c}*n`, `${c}n`, "n"],
      ["le périmètre d'un carré de côté $c$", "4*c", "4c", "c"],
      ["l'aire d'un carré de côté $c$", "c^2", "c^2", "c"],
      [`le prix, en euros, de $n$ jeux à $2$ € après une entrée à $${c}$ €`, `${c}+2*n`, `${c} + 2n`, "n"],
      [`l'âge dans $${c}$ ans d'une personne qui a $n$ ans`, `n+${c}`, `n + ${c}`, "n"],
      [`ce qui reste, en euros, de $50$ € après l'achat de $n$ stylos à $${c}$ €`, `50-${c}*n`, `50 - ${c}n`, "n"],
    ]);
    return q(`Écrire une formule qui donne ${e}, en fonction de $${v}$.`, expr(t, l, [v]), "formule", `On obtient $${l}$.`);
  },
  () => { const x = [0, 5, 10, 15, 20], y = [entier(1, 3), entier(4, 6), entier(8, 11), entier(13, 15), entier(17, 19)], i = entier(1, 4), t = choix([true, false]); return q(`Ce tableau donne la taille d'une plante, en cm, en fonction du nombre de jours.${tableau(["Jours", ...D(x)], ["Taille", ...D(y)])}${t ? `Quelle est sa taille au bout de $${x[i]}$ jours, en cm ?` : `Au bout de combien de jours mesure-t-elle $${y[i]}$ cm ?`}`, valeur(t ? y[i] : x[i]), "tableau", `On lit la colonne « $${x[i]}$ jours, $${y[i]}$ cm ».`); },
  () => { const P = choix(TEMP), p = choix(P.slice(1, 6)); return q(`Quelle température fait-il à $${p[0]}$ h, en °C ?${meteo(P)}`, valeur(p[1]), "lire", `On part de $${p[0]}$ sur l'axe horizontal et on lit $${p[1]}$ sur l'axe vertical.`); },
  () => { const P = choix(TEMP), M = P[4][1]; return choix([true, false]) ? q(`Quelle est la température maximale, en °C ?${meteo(P)}`, valeur(M), "lire", `C'est l'ordonnée du point le plus haut : $${M}$.`) : q(`À quelle heure la température est-elle la plus basse ?${meteo(P)}`, valeur(4), "lire", "C'est l'abscisse du point le plus bas."); },
  () => {
    const [a, b, c] = choix([["Le prix d'un trajet en taxi", "la distance", "Quand la distance change, le prix change."], ["La température", "l'heure", "On relève la température à différentes heures."], ["La hauteur d'une bougie allumée", "la durée", "La hauteur diminue quand la durée augmente."], ["Le périmètre d'un cercle", "son rayon", "On calcule le périmètre à partir du rayon."]]);
    return q(`Compléter : « ${a} s'exprime en fonction de… »`, qcmMelange(b, "la couleur", "la date de naissance"), "dependre", c);
  },
  () => { const a = entier(2, 5), b = entier(1, 4), x = entier(1, 5), y = a * x + b; return q(`On représente $y = ${a}x + ${b}$. Quelle est l'ordonnée du point d'abscisse $${x}$ ?`, valeur(y), "placer", `$${a} \\times ${x} + ${b} = ${y}$ : c'est le point $(${x}\\,;\\,${y})$.`); },
  () => { const a = entier(2, 9), b = entier(1, 9), [f, v, c] = choix([[`y = ${a}x`, true, `On multiplie toujours $x$ par $${a}$.`], [`y = ${a}x + ${b}`, false, `Pour $x = 0$, on obtient $${b}$ et non $0$.`], ["y = x^2", false, "Pour $x = 1$ et $x = 2$, les quotients sont $1$ et $2$."], [`y = \\dfrac{x}{${a}}`, true, `On multiplie toujours $x$ par $\\dfrac{1}{${a}}$.`], [`y = x + ${b}`, false, `Pour $x = 0$, on obtient $${b}$ et non $0$.`]]); return q(`$${f}$. La grandeur $y$ est-elle proportionnelle à $x$ ?`, ouiNon(v), "proportion", c); },
  () => {
    const g = choix([0, 0, 1, 2]), f = [(x) => 1.5 * x, (x) => x + 3, (x) => (x * x) / 4][g];
    return q(`Cette courbe représente-t-elle une situation de proportionnalité ?${repere({ x: [0, 6], y: [0, 9], ux: 40, uy: 20, noms: ["x", "y"], courbes: [{ f }], alt: "Courbe dans un repère" })}`, ouiNon(g === 0), "proportion", ["Les points sont alignés avec l'origine.", "Les points sont alignés, mais pas avec l'origine.", "Les points ne sont pas alignés."][g]);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Sur un graphique, la grandeur de départ se place sur l'axe horizontal.", true, "Celle qui en dépend se place sur l'axe vertical.", "placer"],
      ["À une même heure, un thermomètre peut indiquer deux températures différentes.", false, "À chaque heure correspond une seule température.", "dependre"],
      ["Une même température peut être atteinte à deux heures différentes.", true, "Par exemple le matin et le soir.", "lire"],
      ["Un graphique horizontal pendant $5$ min signifie que la grandeur ne change pas.", true, "L'ordonnée reste la même.", "lire"],
      ["Le point $(3\\,;\\,9)$ signifie que $y = 3$ quand $x = 9$.", false, "La première coordonnée est $x$ : $y = 9$ quand $x = 3$.", "placer"],
      ["Le prix d'un taxi avec prise en charge est proportionnel à la distance.", false, "Pour $0$ km, le prix n'est pas nul.", "proportion"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Remplir un tableau de valeurs", () => {
    const a = entier(2, 5), b = entier(1, 9), z = entier(6, 9);
    return [`On donne la formule $y = ${a}x + ${b}$.${tableau(["$x$", "$0$", "$3$", "$10$"], ["$y$", "…", "…", "…"])}`, [
      q("Valeur de $y$ pour $x = 0$ :", valeur(b), "tableau", `$${a} \\times 0 + ${b} = ${b}$.`),
      q("Valeur de $y$ pour $x = 3$ :", valeur(3 * a + b), "tableau", `$${3 * a} + ${b} = ${3 * a + b}$.`),
      q("Valeur de $y$ pour $x = 10$ :", valeur(10 * a + b), "tableau", `$${10 * a} + ${b} = ${10 * a + b}$.`),
      q(`Valeur de $x$ pour laquelle $y = ${a * z + b}$ :`, valeur(z), "tableau", `$${a * z + b} - ${b} = ${a * z}$ et $${a * z} \\div ${a} = ${z}$.`),
    ]];
  }),
  exo(1, "La température du jour", () => {
    const P = choix(TEMP);
    return [`Ce graphique donne la température en fonction de l'heure.${meteo(P)}`, [
      q("Température à $12$ h, en °C :", valeur(P[3][1]), "lire", `$${P[3][1]}$ °C.`),
      q("Heure à laquelle il fait le plus chaud :", valeur(16), "lire", "C'est le point le plus haut."),
      q("Entre $16$ h et $24$ h, la température :", qcm(["augmente", "diminue"], 1), "lire", "La courbe descend."),
    ]];
  }),
  exo(2, "Le taxi", () => {
    const b = entier(2, 5), a = choix([1.5, 2, 2.5]), d = 2 * entier(3, 8), e = 2 * entier(9, 15);
    return [`Un taxi demande $${b}$ € de prise en charge, puis $${nb(a)}$ € par kilomètre. On note $d$ la distance en km.`, [
      q("Écrire le prix, en euros, en fonction de $d$.", F(a, b, "d"), "formule", `$${b} + ${nb(a)}d$.`),
      q(`Prix d'un trajet de $${d}$ km, en euros :`, valeur(b + a * d), "tableau", `$${b} + ${nb(a)} \\times ${d} = ${nb(b + a * d)}$.`),
      q(`Un trajet coûte $${nb(b + a * e)}$ €. Quelle est la distance, en km ?`, valeur(e), "tableau", `$${nb(b + a * e)} - ${b} = ${nb(a * e)}$ et $${nb(a * e)} \\div ${nb(a)} = ${e}$.`),
      q("Le prix est-il proportionnel à la distance ?", ouiNon(false), "proportion", `Pour $0$ km, le prix est $${b}$ € et non $0$.`),
    ]];
  }),
  exo(2, "Le trajet du bus", () => {
    const a = entier(2, 3), h = entier(2, 4), b = entier(1, 2), c = entier(2, 3), P = [[0, 0], [a, h], [a + b, h], [a + b + c, h + 4], [10, h + 4]];
    return [`Ce graphique donne la distance parcourue par un bus en fonction du temps.${repere({ x: [0, 10], y: [0, 9], ux: 34, uy: 22, noms: ["temps (min)", "distance (km)"], segments: brise(P), points: P.slice(1, 4).map((p) => ["", ...p]), alt: "Distance en fonction du temps" })}`, [
      q(`Distance parcourue au bout de $${a}$ min, en km :`, valeur(h), "lire", `Le point a pour ordonnée $${h}$.`),
      q("Durée du premier arrêt, en minutes :", valeur(b), "lire", `La distance ne change pas entre $${a}$ et $${a + b}$ min.`),
      q(`Au bout de combien de minutes a-t-il parcouru $${h + 4}$ km ?`, valeur(a + b + c), "lire", `On lit la première abscisse où l'ordonnée est $${h + 4}$.`),
    ]];
  }),
  exo(3, "La bougie", () => {
    const v = entier(2, 4), n = entier(6, 10), h = v * n, t = entier(2, 5);
    return [`Une bougie mesure $${h}$ cm. Allumée, elle diminue de $${v}$ cm par heure.`, [
      q("Écrire sa hauteur, en cm, en fonction du nombre $t$ d'heures.", expr(`${h}-${v}*t`, `${h} - ${v}t`, ["t"]), "formule", `$${h} - ${v}t$.`),
      q(`Hauteur au bout de $${t}$ h, en cm :`, valeur(h - v * t), "tableau", `$${h} - ${v * t} = ${h - v * t}$.`),
      q("Au bout de combien d'heures est-elle entièrement consumée ?", valeur(n), "tableau", `$${h} \\div ${v} = ${n}$.`),
      q("La hauteur est-elle proportionnelle à la durée ?", ouiNon(false), "proportion", `Pour $t = 0$, la hauteur est $${h}$ cm et non $0$.`),
    ]];
  }),
  exo(3, "Un rectangle de périmètre fixe", () => {
    const s = 2 * entier(4, 9), a = entier(1, s / 2 - 2);
    return [`Un rectangle a un périmètre de $${2 * s}$ cm. On note $x$ sa largeur, en cm.`, [
      q("Exprimer sa longueur en fonction de $x$.", expr(`${s}-x`, `${s} - x`, ["x"]), "formule", `Largeur et longueur font ensemble $${2 * s} \\div 2 = ${s}$ cm.`),
      q(`Aire pour $x = ${a}$, en cm² :`, valeur(a * (s - a)), "tableau", `$${a} \\times ${s - a} = ${a * (s - a)}$.`),
      q(`Aire pour $x = ${s / 2}$, en cm² :`, valeur((s * s) / 4), "tableau", `$${s / 2} \\times ${s / 2} = ${(s * s) / 4}$.`),
      q("Quelle est la nature du rectangle dans ce dernier cas ?", qcmMelange("un carré", "un rectangle non carré", "un losange non carré"), "dependre", "Sa longueur est égale à sa largeur. C'est le rectangle d'aire maximale."),
    ]];
  }),
  exo(3, "Du tableau au graphique", () => {
    const c = choix([2, 3, 4]), g = choix([true, false]), b = g ? 0 : 2, X = [1, 2, 3, 5], Y = X.map((x) => c * x + b);
    return [`Voici un tableau de valeurs.${tableau(["$x$", ...D(X)], ["$y$", ...D(Y)])}`, [
      q("Quelle est l'ordonnée du point d'abscisse $3$ ?", valeur(Y[2]), "placer", `C'est le point $(3\\,;\\,${Y[2]})$.`),
      q("De combien $y$ augmente-t-il quand $x$ augmente de $1$ ?", valeur(c), "tableau", `$${Y[1]} - ${Y[0]} = ${c}$.`),
      q("Quelle est la formule qui donne $y$ ?", qcmMelange(`$y = ${c}x${b ? ` + ${b}` : ""}$`, `$y = ${c}x + ${b + 1}$`, `$y = x + ${Y[0] - 1}$`), "formule", `Pour $x = 5$ : $${c} \\times 5${b ? ` + ${b}` : ""} = ${Y[3]}$.`),
      q("Les points sont-ils alignés avec l'origine ?", ouiNon(g), "proportion", g ? `$y$ est proportionnel à $x$, de coefficient $${c}$.` : `Pour $x = 0$, la formule donne $${b}$ : la droite ne passe pas par l'origine.`),
    ]];
  }),
  exo(4, "Deux boutiques", () => {
    const n = 10 * entier(2, 6), [a, b] = choix([[0.2, 0.1], [0.3, 0.2], [0.5, 0.3], [0.25, 0.15]]), f = R((a - b) * n), m = n + 20;
    return [`Pour imprimer des photos, la boutique A demande $${nb(a)}$ € par photo. La boutique B demande $${nb(f)}$ € de frais, puis $${nb(b)}$ € par photo.`, [
      q(`Prix de $${m}$ photos dans la boutique A, en euros :`, valeur(R(a * m)), "tableau", `$${nb(a)} \\times ${m} = ${nb(R(a * m))}$.`),
      q(`Prix de $${m}$ photos dans la boutique B, en euros :`, valeur(R(f + b * m)), "tableau", `$${nb(f)} + ${nb(b)} \\times ${m} = ${nb(R(f + b * m))}$.`),
      q("Pour combien de photos paie-t-on le même prix ?", valeur(n), "formule", `Chaque photo coûte $${nb(R(a - b))}$ € de moins chez B : $${nb(f)} \\div ${nb(R(a - b))} = ${n}$.`),
      q("Dans quelle boutique le prix est-il proportionnel au nombre de photos ?", qcm(["la boutique A", "la boutique B"], 0), "proportion", "Chez B, on paie des frais même sans photo."),
    ]];
  }),
  exo(4, "Remplir et vider une cuve", () => {
    const r = entier(3, 6), a = entier(4, 6), p = entier(2, 4), v = choix([2, 3]), H = r * a * v, T = a * v, w = 2 * r;
    return [`Une cuve vide se remplit de $${r}$ L par minute pendant $${T}$ min. On attend $${p}$ min, puis on la vide de $${w}$ L par minute.`, [
      q("Volume à la fin du remplissage, en litres :", valeur(H), "tableau", `$${r} \\times ${T} = ${H}$.`),
      q("Écrire le volume, en litres, en fonction du temps $t$ (en minutes) pendant le remplissage.", expr(`${r}*t`, `${r}t`, ["t"]), "formule", `$${r}t$.`),
      q("Durée de la vidange, en minutes :", valeur(H / w), "tableau", `$${H} \\div ${w} = ${nb(H / w)}$.`),
      q("Sur le graphique du volume en fonction du temps, comment est la courbe pendant l'attente ?", qcmMelange("horizontale", "elle monte", "elle descend"), "lire", "Le volume ne change pas."),
    ]];
  }),
  exo(5, "L'enclos contre le mur", () => {
    const k = entier(4, 9), L = 4 * k, a = k - 2;
    return [`On dispose de $${L}$ m de grillage pour faire un enclos rectangulaire contre un mur : le grillage ne sert que pour trois côtés. On note $x$ la longueur, en mètres, de chacun des deux côtés perpendiculaires au mur.`, [
      q("Exprimer la longueur du troisième côté en fonction de $x$.", expr(`${L}-2*x`, `${L} - 2x`, ["x"]), "formule", `On enlève les deux côtés : $${L} - 2x$.`),
      q(`Aire de l'enclos pour $x = ${a}$, en m² :`, valeur(a * (L - 2 * a)), "tableau", `$${a} \\times ${L - 2 * a} = ${a * (L - 2 * a)}$.`),
      q(`Aire de l'enclos pour $x = ${k}$, en m² :`, valeur(2 * k * k), "tableau", `$${k} \\times ${2 * k} = ${2 * k * k}$.`),
      q("En essayant des valeurs entières, quelle valeur de $x$ donne la plus grande aire ?", valeur(k), "tableau", `Pour $x = ${k - 1}$ et $x = ${k + 1}$, l'aire est $${(k - 1) * (2 * k + 2)}$ m² : c'est moins que $${2 * k * k}$ m².`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
