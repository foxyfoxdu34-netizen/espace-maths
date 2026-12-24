// Banque d'exercices interactifs : Sixième, Les longueurs (conversions, périmètres).
import { entier, choix, nb, valeur, approx, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, schema } from "../college-maths.js";

const competences = {
  unites: comp("Les unités de longueur", "1. Les unités de longueur"),
  convertir: fiche("Convertir une longueur", "Convertir une longueur"),
  perimetre: comp("Le périmètre d'une figure", "2. Le périmètre d'une figure"),
  disque: fiche("Calculer le périmètre d'un disque", "Calculer le périmètre d'un disque"),
  composee: fiche("Calculer le périmètre d'une figure composée", "Calculer le périmètre d'une figure composée"),
};
const R = (x) => Math.round(x * 1e6) / 1e6;
// d × π + s, avec π ≈ 3,14 ou la touche π
const pi = (d, s = 0) => approx(R(3.14 * d + s), 0.0017 * d + 1e-9, nb(R(3.14 * d + s)));
const PI = " Prendre $\\pi \\approx 3{,}14$.";
const U = { km: 1000, hm: 100, dam: 10, m: 1, dm: 0.1, cm: 0.01, mm: 0.001 };
const rect = (L, l) => schema({ points: { A: [0, 0], B: [180, 0], C: [180, 96], D: [0, 96] }, segments: ["AB", "BC", "CD", "DA"], droits: [["D", "A", "B"], ["A", "B", "C"], ["B", "C", "D"], ["C", "D", "A"]], textes: [[90, -8, L], [152, 53, l]], noms: false, alt: "Rectangle" });
const stade = (L, d) => schema({ points: { A: [60, 0], B: [220, 0], C: [220, 100], D: [60, 100] }, segments: ["AB", "CD"], demis: [["B", "C"], ["D", "A"]], pointilles: ["BC", "DA"], textes: [[140, -8, L], [192, 55, d]], noms: false, alt: "Rectangle prolongé par deux demi-disques" });
const arche = (L, d) => schema({ points: { A: [0, 0], B: [170, 0], C: [170, 100], D: [0, 100] }, segments: ["AB", "CD", "DA"], demis: [["B", "C"]], pointilles: ["BC"], textes: [[85, -8, L], [28, 55, d]], noms: false, alt: "Rectangle prolongé par un demi-disque" });

const automatismes = [
  () => { const [u, v] = choix([["km", "m"], ["m", "cm"], ["m", "mm"], ["cm", "mm"], ["m", "dm"], ["dm", "cm"]]), k = R(U[u] / U[v]), x = entier(11, 95) / 10; return q(`Convertir $${nb(x)}$ ${u} en ${v}.`, valeur(R(x * k)), "convertir", `$1$ ${u} $= ${k}$ ${v}, donc $${nb(x)} \\times ${k} = ${nb(R(x * k))}$.`); },
  () => { const [u, v] = choix([["m", "km"], ["cm", "m"], ["mm", "cm"], ["dm", "m"], ["mm", "m"], ["cm", "dm"]]), k = R(U[v] / U[u]), x = k === 1000 ? 10 * entier(5, 400) : entier(12, 950); return q(`Convertir $${x}$ ${u} en ${v}.`, valeur(R(x / k)), "convertir", `$1$ ${v} $= ${k}$ ${u}, donc $${x} \\div ${k} = ${nb(R(x / k))}$.`); },
  () => { const [o, i] = choix([["la longueur d'un stylo", 1], ["la distance entre deux villes", 3], ["l'épaisseur d'une pièce de monnaie", 0], ["la hauteur d'un immeuble", 2], ["la longueur d'une piscine", 2], ["la largeur d'un cahier", 1], ["la longueur d'un grain de riz", 0], ["la longueur d'un fleuve", 3]]); return q(`Quelle unité est la mieux adaptée pour exprimer ${o} ?`, qcm(["mm", "cm", "m", "km"], i), "unites", `On choisit ${["le millimètre", "le centimètre", "le mètre", "le kilomètre"][i]} pour obtenir un nombre facile à lire.`); },
  () => { const [p, b, f1, f2] = choix([["kilo", "mille", "cent", "un millième"], ["centi", "un centième", "cent", "un dixième"], ["milli", "un millième", "mille", "un centième"], ["déci", "un dixième", "dix", "un centième"], ["hecto", "cent", "mille", "dix"], ["déca", "dix", "un dixième", "cent"]]); return q(`Que signifie le préfixe « ${p} » ?`, qcmMelange(b, f1, f2), "unites", `« ${p} » signifie « ${b} ».`); },
  () => { const c = choix([entier(3, 15), entier(3, 12) + 0.5]), t = choix([true, false]); return t ? q(`Quel est le périmètre d'un carré de côté $${nb(c)}$ cm, en cm ?`, valeur(4 * c), "perimetre", `$4 \\times ${nb(c)} = ${nb(4 * c)}$.`) : q(`Un carré a un périmètre de $${nb(4 * c)}$ cm. Combien mesure son côté, en cm ?`, valeur(c), "perimetre", `$${nb(4 * c)} \\div 4 = ${nb(c)}$.`); },
  () => { const L = entier(6, 15), l = entier(2, 5) + choix([0, 0.5]); return q(`Quel est le périmètre de ce rectangle, en cm ?${rect(`${L} cm`, `${String(l).replace(".", ",")} cm`)}`, valeur(2 * (L + l)), "perimetre", `$2 \\times (${L} + ${nb(l)}) = ${nb(2 * (L + l))}$.`); },
  () => { const L = entier(7, 15), l = entier(2, 6); return q(`Un rectangle a un périmètre de $${2 * (L + l)}$ cm et une longueur de $${L}$ cm. Combien mesure sa largeur, en cm ?`, valeur(l), "perimetre", `$${2 * (L + l)} \\div 2 = ${L + l}$, puis $${L + l} - ${L} = ${l}$.`); },
  () => { const [n, k] = choix([["triangle équilatéral", 3], ["losange", 4], ["hexagone dont tous les côtés sont égaux,", 6], ["pentagone dont tous les côtés sont égaux,", 5]]), c = entier(3, 14); return q(`Quel est le périmètre d'un ${n} de côté $${c}$ cm, en cm ?`, valeur(k * c), "perimetre", `$${k} \\times ${c} = ${k * c}$.`); },
  () => { const r = entier(2, 30) / 2, t = choix([true, false]); return q(t ? `Un cercle a un rayon de $${nb(r)}$ cm. Combien mesure son diamètre, en cm ?` : `Un cercle a un diamètre de $${nb(2 * r)}$ cm. Combien mesure son rayon, en cm ?`, valeur(t ? 2 * r : r), "disque", t ? `$2 \\times ${nb(r)} = ${nb(2 * r)}$.` : `$${nb(2 * r)} \\div 2 = ${nb(r)}$.`); },
  () => { const d = choix([1, 2, 3, 5, 10, 20, 100]); return q(`Quel est le périmètre d'un disque de diamètre $${d}$ cm, en cm ?${PI}`, pi(d), "disque", `$3{,}14 \\times ${d} = ${nb(R(3.14 * d))}$.`); },
  () => { const r = choix([1, 2, 3, 4, 5, 10, 50]); return q(`Quel est le périmètre d'un disque de rayon $${r}$ m, en m ?${PI}`, pi(2 * r), "disque", `Le diamètre est $${2 * r}$ m : $3{,}14 \\times ${2 * r} = ${nb(R(6.28 * r))}$.`); },
  () => { const k = entier(2, 6); return q(`Le diamètre d'un disque est multiplié par $${k}$. Par combien son périmètre est-il multiplié ?`, valeur(k), "disque", `Le périmètre est proportionnel au diamètre : il est aussi multiplié par $${k}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Le périmètre d'un disque est proportionnel à son diamètre.", true, "On multiplie toujours le diamètre par $\\pi$.", "disque"],
      ["$\\pi$ est exactement égal à $3{,}14$.", false, "$3{,}14$ est une valeur approchée : $\\pi = 3{,}14159\\ldots$", "disque"],
      ["Le périmètre d'une figure est la longueur de son contour.", true, "C'est la définition.", "perimetre"],
      ["$1$ m $= 1\\,000$ cm.", false, "$1$ m $= 100$ cm.", "unites"],
      ["$0{,}5$ km $= 500$ m.", true, "$0{,}5 \\times 1\\,000 = 500$.", "convertir"],
      ["Pour le périmètre d'une figure composée, on compte aussi les traits intérieurs.", false, "On compte seulement le contour.", "composee"],
      ["Le rayon d'un cercle est le double de son diamètre.", false, "C'est le contraire.", "disque"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Convertir des longueurs", () => {
    const a = entier(12, 89) / 10, b = entier(15, 950), c = entier(11, 99), d = 10 * entier(12, 95);
    return ["Effectuer les conversions.", [
      q(`$${nb(a)}$ km en mètres`, valeur(R(a * 1000)), "convertir", `$${nb(a)} \\times 1\\,000 = ${R(a * 1000)}$.`),
      q(`$${b}$ cm en mètres`, valeur(b / 100), "convertir", `$${b} \\div 100 = ${nb(b / 100)}$.`),
      q(`$${c}$ mm en centimètres`, valeur(c / 10), "convertir", `$${c} \\div 10 = ${nb(c / 10)}$.`),
      q(`$${d}$ m en kilomètres`, valeur(d / 1000), "convertir", `$${d} \\div 1\\,000 = ${nb(d / 1000)}$.`),
    ]];
  }),
  exo(1, "Périmètres directs", () => {
    const c = entier(3, 9) + 0.5, L = entier(7, 14), l = entier(2, 6), [x, y, z] = [entier(5, 8), entier(5, 8), entier(5, 8)];
    return ["Calculer chaque périmètre, en cm.", [
      q(`Un carré de côté $${nb(c)}$ cm`, valeur(4 * c), "perimetre", `$4 \\times ${nb(c)} = ${4 * c}$.`),
      q(`Un rectangle de $${L}$ cm sur $${l}$ cm`, valeur(2 * (L + l)), "perimetre", `$2 \\times (${L} + ${l}) = ${2 * (L + l)}$.`),
      q(`Un triangle de côtés $${x}$ cm, $${y}$ cm et $${z}$ cm`, valeur(x + y + z), "perimetre", `$${x} + ${y} + ${z} = ${x + y + z}$.`),
    ]];
  }),
  exo(2, "Attention aux unités", () => {
    const L = entier(11, 25) / 10, l = 5 * entier(6, 19), P = 2 * (R(L * 100) + l);
    return [`Un rectangle a une longueur de $${nb(L)}$ m et une largeur de $${l}$ cm.`, [
      q("Quelle est sa longueur en cm ?", valeur(R(L * 100)), "convertir", `$${nb(L)} \\times 100 = ${R(L * 100)}$.`),
      q("Quel est son périmètre, en cm ?", valeur(P), "perimetre", `$2 \\times (${R(L * 100)} + ${l}) = ${P}$.`),
      q("Quel est son périmètre, en m ?", valeur(P / 100), "convertir", `$${P} \\div 100 = ${nb(P / 100)}$.`),
    ]];
  }),
  exo(2, "Des disques", () => {
    const d = entier(4, 30), r = entier(3, 15), s = entier(3, 9) / 2;
    return [`Calculer une valeur approchée de chaque périmètre.${PI}`, [
      q(`Un disque de diamètre $${d}$ cm, en cm`, pi(d), "disque", `$3{,}14 \\times ${d} = ${nb(R(3.14 * d))}$.`),
      q(`Un disque de rayon $${r}$ m, en m`, pi(2 * r), "disque", `Diamètre : $${2 * r}$ m. $3{,}14 \\times ${2 * r} = ${nb(R(6.28 * r))}$.`),
      q(`Un disque de rayon $${nb(s)}$ cm, en cm`, pi(2 * s), "disque", `Diamètre : $${2 * s}$ cm. $3{,}14 \\times ${2 * s} = ${nb(R(6.28 * s))}$.`),
    ]];
  }),
  exo(3, "Une figure composée", () => {
    const L = entier(6, 15), d = choix([2, 4, 6, 8, 10]);
    return [`Un rectangle est prolongé par un demi-disque de diamètre $${d}$ cm.${PI}${arche(`${L} cm`, `${d} cm`)}`, [
      q("Quelle est la longueur du demi-cercle, en cm ?", pi(d / 2), "disque", `$3{,}14 \\times ${d} \\div 2 = ${nb(R((3.14 * d) / 2))}$.`),
      q("Le segment en pointillés fait-il partie du contour ?", qcm(["Oui", "Non"], 1), "composee", "Il est à l'intérieur de la figure."),
      q("Quel est le périmètre de la figure, en cm ?", pi(d / 2, 2 * L + d), "composee", `$${L} + ${L} + ${d} + ${nb(R((3.14 * d) / 2))} = ${nb(R((3.14 * d) / 2 + 2 * L + d))}$.`),
    ]];
  }),
  exo(3, "La roue du vélo", () => {
    const d = choix([40, 50, 60, 65, 70]), n = 10 * entier(2, 9), T = R(3.14 * d);
    return [`Une roue de vélo a un diamètre de $${d}$ cm.${PI}`, [
      q("Quelle distance le vélo parcourt-il en un tour de roue, en cm ?", pi(d), "disque", `$3{,}14 \\times ${d} = ${nb(T)}$.`),
      q(`Quelle distance parcourt-il en $${n}$ tours, en mètres ?`, pi((d * n) / 100), "convertir", `$${n} \\times ${nb(T)} = ${nb(R(n * T))}$ cm, soit $${nb(R((n * T) / 100))}$ m.`),
      q("Combien de tours complets la roue fait-elle sur $100$ m ?", valeur(Math.floor(10000 / T)), "composee", `$10\\,000 \\div ${nb(T)} \\approx ${nb(Math.round((10000 / T) * 100) / 100)}$ : $${Math.floor(10000 / T)}$ tours complets.`),
    ]];
  }),
  exo(3, "Clôturer un terrain", () => {
    const L = entier(18, 40), l = entier(10, 17), o = entier(2, 4), p = entier(4, 12) + 0.5, g = 2 * (L + l) - o;
    return [`Un terrain rectangulaire mesure $${L}$ m sur $${l}$ m. On l'entoure d'un grillage en laissant une ouverture de $${o}$ m. Le grillage coûte $${nb(p)}$ € le mètre.`, [
      q("Quel est le périmètre du terrain, en m ?", valeur(g + o), "perimetre", `$2 \\times (${L} + ${l}) = ${g + o}$.`),
      q("Quelle longueur de grillage faut-il, en m ?", valeur(g), "composee", `$${g + o} - ${o} = ${g}$.`),
      q("Quel est le prix du grillage, en euros ?", valeur(g * p), "perimetre", `$${g} \\times ${nb(p)} = ${nb(g * p)}$.`),
    ]];
  }),
  exo(4, "La piste d'athlétisme", () => {
    const L = 5 * entier(12, 20), d = 10 * entier(4, 7), P = R(2 * L + 3.14 * d), t = entier(3, 8);
    return [`Une piste est formée de deux lignes droites de $${L}$ m et de deux demi-cercles de diamètre $${d}$ m.${PI}${stade(`${L} m`, `${d} m`)}`, [
      q("Quelle est la longueur totale des deux demi-cercles, en m ?", pi(d), "disque", `Ils forment un cercle entier : $3{,}14 \\times ${d} = ${nb(R(3.14 * d))}$.`),
      q("Quelle est la longueur d'un tour de piste, en m ?", pi(d, 2 * L), "composee", `$2 \\times ${L} + ${nb(R(3.14 * d))} = ${nb(P)}$.`),
      q(`Quelle distance parcourt-on en $${t}$ tours, en km ?`, pi((d * t) / 1000, (2 * L * t) / 1000), "convertir", `$${t} \\times ${nb(P)} = ${nb(R(t * P))}$ m, soit $${nb(R((t * P) / 1000))}$ km.`),
    ]];
  }),
  exo(4, "Un rectangle entaillé", () => {
    const L = entier(9, 14), l = entier(6, 8), a = entier(2, 4), b = entier(2, 4);
    return [`On enlève, dans un coin d'un rectangle de $${L}$ cm sur $${l}$ cm, un petit rectangle de $${a}$ cm sur $${b}$ cm ($${a}$ cm dans le sens de la longueur).${schema({ points: { A: [0, 0], B: [140, 0], C: [140, 40], D: [210, 40], E: [210, 125], F: [0, 125] }, segments: ["AB", "BC", "CD", "DE", "EF", "FA"], textes: [[105, 144, `${L} cm`], [26, 66, `${l} cm`], [172, 32, `${a} cm`], [118, 26, `${b} cm`]], noms: false, alt: "Rectangle dont on a enlevé un coin" })}`, [
      q("Combien mesure le côté du haut, en cm ?", valeur(L - a), "composee", `$${L} - ${a} = ${L - a}$.`),
      q("Combien mesure le côté de droite, en cm ?", valeur(l - b), "composee", `$${l} - ${b} = ${l - b}$.`),
      q("Quel est le périmètre de la figure, en cm ?", valeur(2 * (L + l)), "composee", `$${L} + ${l - b} + ${a} + ${b} + ${L - a} + ${l} = ${2 * (L + l)}$.`),
      q("Par rapport au rectangle de départ, le périmètre :", qcmMelange("est le même", "est plus petit", "est plus grand"), "composee", "Les deux nouveaux côtés remplacent exactement les deux morceaux enlevés."),
    ]];
  }),
  exo(5, "Deux chemins en demi-cercles", () => {
    const a = 2 * entier(2, 6), b = 2 * entier(1, 4);
    return [`$A$, $B$ et $C$ sont alignés dans cet ordre, avec $AB = ${a}$ cm et $BC = ${b}$ cm. Le chemin 1 est un demi-cercle de diamètre $[AC]$. Le chemin 2 suit un demi-cercle de diamètre $[AB]$, puis un autre de diamètre $[BC]$.${PI}${schema({ points: { A: [0, 80], B: [(220 * a) / (a + b), 80], C: [220, 80] }, segments: ["AC"], demis: [["A", "C"], ["A", "B"], ["B", "C"]], places: { A: [0, 16], B: [0, 16], C: [0, 16] }, alt: "Trois demi-cercles de diamètres AC, AB et BC" })}`, [
      q("Quelle est la longueur du chemin 1, en cm ?", pi((a + b) / 2), "disque", `$3{,}14 \\times ${a + b} \\div 2 = ${nb(R(1.57 * (a + b)))}$.`),
      q("Quelle est la longueur du chemin 2, en cm ?", pi((a + b) / 2), "composee", `$${nb(R(1.57 * a))} + ${nb(R(1.57 * b))} = ${nb(R(1.57 * (a + b)))}$.`),
      q("Que peut-on dire des deux chemins ?", qcmMelange("Ils ont la même longueur.", "Le chemin 1 est plus long.", "Le chemin 2 est plus long."), "disque", "Le périmètre est proportionnel au diamètre et $AB + BC = AC$."),
    ]];
  }),
];

export default { competences, automatismes, exercices };
