// Banque d'exercices interactifs : Sixième, Les aires.
import { entier, choix, nb, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, schema, carreaux } from "../college-maths.js";

const competences = {
  sens: comp("Aire et périmètre", "1. Aire et périmètre"),
  convertir: fiche("Convertir une aire", "Convertir une aire"),
  rectangle: fiche("Calculer l'aire d'un rectangle ou d'un carré", "Calculer l'aire d'un rectangle ou d'un carré"),
  composee: fiche("Calculer l'aire d'une figure composée", "Calculer l'aire d'une figure composée"),
  comparer: comp("Aire et périmètre sont indépendants", "5. Aire et périmètre sont indépendants"),
};
const R = (x) => Math.round(x * 1e6) / 1e6, gd = (n) => nb(n).replace(/\B(?=(\d{3})+$)/g, "\\,");
// Figure de n carreaux d'un seul tenant, et son périmètre en côtés de carreau
function poly(n) {
  const f = [[2, 1]], a = ([x, y]) => f.some(([u, v]) => u === x && v === y);
  while (f.length < n) { const [x, y] = choix(f), [u, v] = choix([[1, 0], [-1, 0], [0, 1], [0, -1]]), c = [x + u, y + v]; if (c[0] >= 0 && c[0] < 6 && c[1] >= 0 && c[1] < 4 && !a(c)) f.push(c); }
  const p = f.reduce((s, [x, y]) => s + [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([u, v]) => !a([x + u, y + v])).length, 0), mx = Math.min(...f.map((c) => c[0])), my = Math.min(...f.map((c) => c[1]));
  return { f: f.map(([x, y]) => [x - mx, y - my]), p };
}
const rect = (L, l) => schema({ points: { A: [0, 0], B: [180, 0], C: [180, 96], D: [0, 96] }, segments: ["AB", "BC", "CD", "DA"], droits: [["D", "A", "B"], ["A", "B", "C"], ["B", "C", "D"], ["C", "D", "A"]], textes: [[90, -8, L], [148, 53, l]], noms: false, alt: "Rectangle" });
// Figure en L : grand rectangle L × h moins un coin a × b en haut à droite
const enL = (L, h, a, b) => schema({ points: { A: [0, 0], B: [120, 0], C: [120, 60], D: [210, 60], E: [210, 130], F: [0, 130] }, segments: ["AB", "BC", "CD", "DE", "EF", "FA"], textes: [[105, 149, `${L} cm`], [26, 70, `${h} cm`], [166, 52, `${a} cm`], [97, 36, `${b} cm`]], noms: false, alt: "Rectangle dont on a enlevé un coin" });

const automatismes = [
  () => { const n = entier(5, 9), { f, p } = poly(n), t = choix([true, false]); return q(`Un carreau a un côté de $1$ cm. ${t ? "Quelle est l'aire de la figure, en cm² ?" : "Quel est le périmètre de la figure, en cm ?"}${carreaux([f], [], { alt: "Figure en carreaux" })}`, valeur(t ? n : p), "sens", t ? `On compte $${n}$ carreaux.` : `On compte les côtés du contour : $${p}$.`); },
  () => { const c = entier(3, 12); return choix([true, false]) ? q(`Quelle est l'aire d'un carré de côté $${c}$ cm, en cm² ?`, valeur(c * c), "rectangle", `$${c} \\times ${c} = ${c * c}$.`) : q(`Un carré a une aire de $${c * c}$ cm². Combien mesure son côté, en cm ?`, valeur(c), "rectangle", `$${c} \\times ${c} = ${c * c}$, donc le côté mesure $${c}$ cm.`); },
  () => { const L = entier(5, 12), l = entier(2, 4) + choix([0, 0.5]); return q(`Quelle est l'aire de ce rectangle, en cm² ?${rect(`${L} cm`, `${String(l).replace(".", ",")} cm`)}`, valeur(L * l), "rectangle", `$${L} \\times ${nb(l)} = ${nb(L * l)}$.`); },
  () => { const L = entier(6, 12), l = entier(2, 9); return q(`Un rectangle a une aire de $${L * l}$ cm² et une longueur de $${L}$ cm. Combien mesure sa largeur, en cm ?`, valeur(l), "rectangle", `$${L * l} \\div ${L} = ${l}$.`); },
  () => { const [u, v] = choix([["m²", "dm²"], ["dm²", "cm²"], ["cm²", "mm²"]]), x = choix([entier(2, 40), entier(11, 95) / 10]); return q(`Convertir $${nb(x)}$ ${u} en ${v}.`, valeur(R(x * 100)), "convertir", `$1$ ${u} $= 100$ ${v}, donc $${nb(x)} \\times 100 = ${nb(R(x * 100))}$.`); },
  () => { const [u, v] = choix([["dm²", "m²"], ["cm²", "dm²"], ["mm²", "cm²"]]), x = choix([entier(2, 99), entier(110, 950)]); return q(`Convertir $${x}$ ${u} en ${v}.`, valeur(x / 100), "convertir", `$1$ ${u} $= 0{,}01$ ${v}, donc $${x} \\div 100 = ${nb(x / 100)}$.`); },
  () => { const [e, r, c] = choix([["$1$ m², en cm²", 10000, "$100 \\times 100 = 10\\,000$"], ["$1$ ha, en m²", 10000, "Un carré de $100$ m de côté : $100 \\times 100 = 10\\,000$"], ["$1$ dm², en cm²", 100, "$10 \\times 10 = 100$"], ["$1$ km², en m²", 1000000, "$1\\,000 \\times 1\\,000 = 1\\,000\\,000$"], ["$3$ ha, en m²", 30000, "$3 \\times 10\\,000 = 30\\,000$"]]); return q(`Convertir : ${e}.`, valeur(r, gd(r)), "convertir", `${c}.`); },
  () => { const [s, a] = choix([["acheter du carrelage pour une cuisine", 0], ["poser une clôture autour d'un pré", 1], ["peindre un mur", 0], ["coudre un ruban au bord d'une nappe", 1], ["semer du gazon", 0], ["faire le tour d'un stade", 1]]); return q(`Pour ${s}, faut-il calculer une aire ou un périmètre ?`, qcm(["une aire", "un périmètre"], a), "sens", a ? "On mesure la longueur d'un contour." : "On mesure une surface."); },
  () => { const [o, i] = choix([["d'un timbre", 0], ["d'une chambre", 1], ["d'un pays", 3], ["d'un champ de blé", 2], ["d'une feuille d'arbre", 0], ["d'un terrain de basket", 1], ["d'une forêt", 2], ["d'un continent", 3]]); return q(`Quelle unité est la mieux adaptée pour l'aire ${o} ?`, qcm(["cm²", "m²", "ha", "km²"], i), "convertir", `On utilise ${["le centimètre carré", "le mètre carré", "l'hectare", "le kilomètre carré"][i]}.`); },
  () => { const a = entier(3, 10), b = 2 * entier(2, 5); return q(`Les côtés de l'angle droit d'un triangle rectangle mesurent $${a}$ cm et $${b}$ cm. Quelle est son aire, en cm² ?`, valeur((a * b) / 2), "composee", `C'est la moitié d'un rectangle : $${a} \\times ${b} \\div 2 = ${(a * b) / 2}$.`); },
  () => { const k = entier(2, 5), t = choix([true, false]); return q(`On multiplie par $${k}$ les côtés d'un carré. Par combien son ${t ? "aire est-elle multipliée" : "périmètre est-il multiplié"} ?`, valeur(t ? k * k : k), "comparer", t ? `$${k}$ fois plus de carreaux par rangée et $${k}$ fois plus de rangées : $${k} \\times ${k} = ${k * k}$.` : `Chaque côté est $${k}$ fois plus long.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Deux figures de même périmètre ont toujours la même aire.", false, "Un rectangle de $6$ sur $2$ et un carré de côté $4$ ont le même périmètre, mais pas la même aire.", "comparer"],
      ["Deux figures de même aire ont toujours le même périmètre.", false, "Un rectangle de $6$ sur $2$ et un rectangle de $4$ sur $3$ ont la même aire, mais pas le même périmètre.", "comparer"],
      ["Un découpage suivi d'un recollement ne change pas l'aire.", true, "On retrouve toute la surface.", "sens"],
      ["$1$ m² $= 10$ dm².", false, "$1$ m² $= 100$ dm².", "convertir"],
      ["$1$ cm² $= 0{,}01$ dm².", true, "$1$ dm² $= 100$ cm².", "convertir"],
      ["Pour calculer l'aire d'un rectangle, les deux longueurs doivent être dans la même unité.", true, "Sinon, on convertit d'abord.", "rectangle"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Compter les carreaux", () => {
    const n = entier(5, 7), m = n + 1, a = poly(n), b = poly(m);
    return [`Chaque carreau a un côté de $1$ cm.${carreaux([a.f, b.f], ["Figure A", "Figure B"], { alt: "Deux figures en carreaux" })}`, [
      q("Quelle est l'aire de la figure A, en cm² ?", valeur(n), "sens", `$${n}$ carreaux.`),
      q("Quel est le périmètre de la figure A, en cm ?", valeur(a.p), "sens", `Le contour compte $${a.p}$ côtés de carreau.`),
      q("Quelle figure a la plus grande aire ?", qcm(["A", "B"], 1), "sens", `$${m} > ${n}$.`),
    ]];
  }),
  exo(1, "Aires directes", () => {
    const c = entier(4, 12), L = entier(7, 15), l = entier(3, 6), x = entier(11, 49) / 10, y = entier(3, 9);
    return ["Calculer chaque aire.", [
      q(`Un carré de côté $${c}$ m, en m²`, valeur(c * c), "rectangle", `$${c} \\times ${c} = ${c * c}$.`),
      q(`Un rectangle de $${L}$ cm sur $${l}$ cm, en cm²`, valeur(L * l), "rectangle", `$${L} \\times ${l} = ${L * l}$.`),
      q(`Un rectangle de $${nb(x)}$ cm sur $${y}$ cm, en cm²`, valeur(R(x * y)), "rectangle", `$${nb(x)} \\times ${y} = ${nb(R(x * y))}$.`),
    ]];
  }),
  exo(2, "Convertir des aires", () => {
    const a = entier(2, 30), b = entier(15, 950), c = entier(2, 9), d = entier(2, 9) / 10;
    return ["Effectuer les conversions.", [
      q(`$${a}$ dm² en cm²`, valeur(a * 100), "convertir", `$${a} \\times 100 = ${a * 100}$.`),
      q(`$${b}$ dm² en m²`, valeur(b / 100), "convertir", `$${b} \\div 100 = ${nb(b / 100)}$.`),
      q(`$${c}$ m² en cm²`, valeur(c * 10000, gd(c * 10000)), "convertir", `$${c} \\times 100 \\times 100 = ${gd(c * 10000)}$.`),
      q(`$${nb(d)}$ ha en m²`, valeur(R(d * 10000), gd(R(d * 10000))), "convertir", `$${nb(d)} \\times 10\\,000 = ${gd(R(d * 10000))}$.`),
    ]];
  }),
  exo(2, "Une planche", () => {
    const L = entier(11, 29) / 10, l = 10 * entier(2, 5), A = R((L * l) / 100);
    return [`Une planche rectangulaire mesure $${nb(L)}$ m de long et $${l}$ cm de large.`, [
      q("Quelle est sa largeur, en m ?", valeur(l / 100), "convertir", `$${l} \\div 100 = ${nb(l / 100)}$.`),
      q("Quelle est son aire, en m² ?", valeur(A), "rectangle", `$${nb(L)} \\times ${nb(l / 100)} = ${nb(A)}$.`),
      q("Quelle est son aire, en dm² ?", valeur(R(A * 100)), "convertir", `$${nb(A)} \\times 100 = ${nb(R(A * 100))}$.`),
    ]];
  }),
  exo(3, "Une figure en L", () => {
    const L = entier(9, 14), h = entier(6, 9), a = entier(2, 4), b = entier(2, 4);
    return [`On a enlevé un petit rectangle dans le coin d'un grand rectangle.${enL(L, h, a, b)}`, [
      q("Quelle est l'aire du grand rectangle, en cm² ?", valeur(L * h), "rectangle", `$${L} \\times ${h} = ${L * h}$.`),
      q("Quelle est l'aire du petit rectangle enlevé, en cm² ?", valeur(a * b), "rectangle", `$${a} \\times ${b} = ${a * b}$.`),
      q("Quelle est l'aire de la figure, en cm² ?", valeur(L * h - a * b), "composee", `$${L * h} - ${a * b} = ${L * h - a * b}$.`),
      q("Quel est le périmètre de la figure, en cm ?", valeur(2 * (L + h)), "sens", `Il est égal à celui du grand rectangle : $2 \\times (${L} + ${h}) = ${2 * (L + h)}$.`),
    ]];
  }),
  exo(3, "Repeindre un mur", () => {
    const L = entier(4, 8), h = 2.5, a = entier(11, 15) / 10, c = choix([4, 5, 6]), A = R(L * h - a * 2);
    return [`Un mur mesure $${L}$ m de long et $2{,}5$ m de haut. Il comporte une porte de $${nb(a)}$ m sur $2$ m. Un pot de peinture couvre $${c}$ m².`, [
      q("Quelle est l'aire de la porte, en m² ?", valeur(R(a * 2)), "rectangle", `$${nb(a)} \\times 2 = ${nb(R(a * 2))}$.`),
      q("Quelle est l'aire à peindre, en m² ?", valeur(A), "composee", `$${L} \\times 2{,}5 - ${nb(R(a * 2))} = ${nb(A)}$.`),
      q("Combien de pots faut-il acheter ?", valeur(Math.ceil(A / c)), "composee", `$${nb(A)} \\div ${c} \\approx ${nb(Math.round((A / c) * 100) / 100)}$ : il faut $${Math.ceil(A / c)}$ pot${Math.ceil(A / c) > 1 ? "s" : ""}.`),
    ]];
  }),
  exo(4, "Carreler une pièce", () => {
    const c = choix([20, 30, 40, 50]), m = entier(8, 14), n = entier(6, m - 1), k = choix([10, 12]), p = entier(12, 25), N = m * n, P = Math.ceil(N / k);
    return [`Une pièce rectangulaire mesure $${nb((m * c) / 100)}$ m sur $${nb((n * c) / 100)}$ m. On la recouvre de carreaux carrés de $${c}$ cm de côté.`, [
      q("Combien de carreaux place-t-on dans la longueur ?", valeur(m), "rectangle", `$${m * c} \\div ${c} = ${m}$.`),
      q("Combien de carreaux faut-il en tout ?", valeur(N), "rectangle", `$${m} \\times ${n} = ${N}$.`),
      q(`Les carreaux sont vendus par paquets de $${k}$, à $${p}$ € le paquet. Combien paie-t-on, en euros ?`, valeur(P * p), "composee", `Il faut $${P}$ paquets : $${P} \\times ${p} = ${P * p}$.`),
    ]];
  }),
  exo(4, "Même périmètre, aires différentes", () => {
    const s = 2 * entier(4, 8), a = entier(1, s / 2 - 2);
    return [`On dispose de $${2 * s}$ m de clôture pour faire un enclos rectangulaire.`, [
      q("Que valent ensemble la longueur et la largeur, en m ?", valeur(s), "sens", `$${2 * s} \\div 2 = ${s}$.`),
      q(`Si la largeur est $${a}$ m, quelle est l'aire de l'enclos, en m² ?`, valeur(a * (s - a)), "rectangle", `Longueur : $${s} - ${a} = ${s - a}$. Aire : $${a} \\times ${s - a} = ${a * (s - a)}$.`),
      q("Quelle est l'aire de l'enclos carré, en m² ?", valeur((s * s) / 4), "rectangle", `Côté : $${s / 2}$ m. Aire : $${s / 2} \\times ${s / 2} = ${(s * s) / 4}$.`),
      q("Quel enclos a la plus grande aire ?", qcmMelange("l'enclos carré", "l'autre enclos", "ils ont la même aire"), "comparer", `$${(s * s) / 4} > ${a * (s - a)}$.`),
    ]];
  }),
  exo(5, "L'allée autour du bassin", () => {
    const L = entier(6, 12), l = entier(4, L - 1), w = choix([1, 2]), A = (L + 2 * w) * (l + 2 * w) - L * l;
    return [`Un bassin rectangulaire mesure $${L}$ m sur $${l}$ m. Une allée de $${w}$ m de large en fait le tour.`, [
      q("Quelle est la longueur du grand rectangle (bassin et allée), en m ?", valeur(L + 2 * w), "composee", `$${L} + 2 \\times ${w} = ${L + 2 * w}$.`),
      q("Quelle est sa largeur, en m ?", valeur(l + 2 * w), "composee", `$${l} + 2 \\times ${w} = ${l + 2 * w}$.`),
      q("Quelle est l'aire de l'allée, en m² ?", valeur(A), "composee", `$${L + 2 * w} \\times ${l + 2 * w} - ${L} \\times ${l} = ${(L + 2 * w) * (l + 2 * w)} - ${L * l} = ${A}$.`),
      q(`On recouvre l'allée de dalles carrées de $50$ cm de côté. Combien en faut-il ?`, valeur(4 * A), "convertir", `Il faut $4$ dalles par m² : $4 \\times ${A} = ${4 * A}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
