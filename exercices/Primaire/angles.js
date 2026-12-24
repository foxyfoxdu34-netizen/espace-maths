// Banque d'exercices interactifs : Primaire, Les angles (CM1, CM2).
import { entier, choix, qcm } from "../outils.js";
import { schema } from "../college-maths.js";
import { q, exo, niv, val, cours, meth, angles, distincts } from "../primaire.js";

const competences = { angle: cours("1. Qu'est-ce qu'un angle"), equerre: meth("Reconnaître un angle avec l'équerre"), comparer: meth("Comparer deux angles avec du papier calque"), degre: cours("3. Le degré"), calculer: meth("Calculer la mesure d'un angle") };
const D = "degrés", GENRE = ["aigu", "droit", "obtus"], genre = (m) => (m < 90 ? 0 : m === 90 ? 1 : 2);
const aigu = () => 5 * entier(5, 14), obtus = () => 5 * entier(22, 32), un = () => choix([aigu(), 90, obtus()]), pivot = () => entier(0, 30);
const noms = ["A", "B", "C"];
// Mesures bien différentes les unes des autres
const trois = () => { let t; do t = distincts(3, 5, 32).map((x) => 5 * x); while (Math.min(Math.abs(t[0] - t[1]), Math.abs(t[1] - t[2]), Math.abs(t[0] - t[2])) < 25); return t; };

const automatismes = [
  niv("CM1", () => { const m = un(); return q(`Cet angle est-il aigu, droit ou obtus ?${angles([m], [""], [pivot()])}`, qcm(GENRE, genre(m)), "equerre", `Il est ${["plus petit qu'un", "égal à un", "plus grand qu'un"][genre(m)]} angle droit : il est ${GENRE[genre(m)]}.`); }),
  niv("CM1", () => { const t = trois(), i = t.indexOf(Math.max(...t)); return q(`Quel est le plus grand angle ?${angles(t, noms, t.map(pivot))}`, qcm(noms, i), "comparer", `C'est ${noms[i]} : ses côtés sont les plus écartés.`); }),
  niv("CM1", () => { const t = trois(), i = t.indexOf(Math.min(...t)); return q(`Quel est le plus petit angle ?${angles(t, noms, t.map(pivot))}`, qcm(noms, i), "comparer", `C'est ${noms[i]} : ses côtés sont les moins écartés.`); }),
  niv("CM1", () => { const [a, b, c] = choix(["ABC", "MNP", "RST", "EFG"]); return q(`Quel point est le sommet de l'angle $\\widehat{${a + b + c}}$ ?`, qcm([a, b, c], 1), "angle", `La lettre du sommet est au milieu : ${b}.`); }),
  niv("CM1", () => { const k = choix([2, 3]); return q(`On rallonge les côtés d'un angle : ils sont $${k}$ fois plus longs. L'angle est-il plus grand ?`, qcm(["Oui", "Non"], 1), "angle", "La grandeur d'un angle dépend de l'écartement des côtés, pas de leur longueur."); }),
  niv("CM2", () => { const m = choix([entier(10, 88), 90, entier(92, 175)]); return q(`Un angle mesure $${m}$ degrés. Est-il aigu, droit ou obtus ?`, qcm(GENRE, genre(m)), "degre", `Un angle droit mesure 90 degrés. $${m} ${m < 90 ? "<" : m > 90 ? ">" : "="} 90$ : il est ${GENRE[genre(m)]}.`); }),
  niv("CM2", () => { const [a, b] = [5 * entier(3, 16), 5 * entier(3, 16)]; return q(`On met côte à côte un angle de $${a}$ degrés et un angle de $${b}$ degrés. Quelle est la mesure de l'angle obtenu ?`, val(a + b, D), "calculer", `$${a} + ${b} = ${a + b}$.`); }),
  niv("CM2", () => { const a = 5 * entier(2, 16); return q(`On partage un angle droit en deux angles. L'un mesure $${a}$ degrés. Combien mesure l'autre ?`, val(90 - a, D), "calculer", `$90 - ${a} = ${90 - a}$.`); }),
  niv("CM2", () => { const [t, m, k] = choix([["un angle droit", 90, 2], ["un angle droit", 90, 3], ["un angle plat", 180, 2], ["un angle plat", 180, 3], ["un angle plat", 180, 4], ["un angle de 60 degrés", 60, 2], ["un angle de 120 degrés", 120, 4]]); return q(`On partage ${t} en $${k}$ angles égaux. Combien mesure chacun ?`, val(m / k, D), "calculer", `$${m} : ${k} = ${m / k}$.`); }),
  niv("CM2", () => { const a = 10 * entier(3, 15); return q(`Un angle plat est partagé en deux angles. L'un mesure $${a}$ degrés. Combien mesure l'autre ?`, val(180 - a, D), "calculer", `Un angle plat mesure 180 degrés : $180 - ${a} = ${180 - a}$.`); }),
];

const exercices = [
  exo("CM1", 1, "Aigu, droit ou obtus", () => { const t = [un(), un(), un()]; return [`Observe ces trois angles.${angles(t, noms, t.map(pivot))}`, t.map((m, i) => q(`L'angle ${noms[i]} est :`, qcm(GENRE, genre(m)), "equerre", `${noms[i]} est ${["plus petit qu'un", "égal à un", "plus grand qu'un"][genre(m)]} angle droit.`))]; }),
  exo("CM1", 3, "Les angles d'une figure", () => [`Observe ce trapèze rectangle.${schema({ points: { A: [0, 0], B: [90, 0], C: [150, 80], D: [0, 80] }, segments: ["AB", "BC", "CD", "DA"], droits: [["D", "A", "B"], ["C", "D", "A"]], alt: "Trapèze rectangle ABCD" })}`, [q("Combien a-t-il d'angles droits ?", val(2), "equerre", "Il y en a deux : en A et en D."), q("L'angle de sommet B est :", qcm(GENRE, 2), "equerre", "Il est plus grand qu'un angle droit : obtus."), q("L'angle de sommet C est :", qcm(GENRE, 0), "equerre", "Il est plus petit qu'un angle droit : aigu."), q("Comment peut-on aussi nommer l'angle de sommet C ?", qcm(["$\\widehat{BCD}$", "$\\widehat{CBD}$", "$\\widehat{BDC}$"], 0), "angle", "La lettre du sommet est au milieu.")]]),
  exo("CM2", 2, "Côte à côte", () => { const [a, b] = [5 * entier(4, 8), 5 * entier(3, 8)]; return [`On place côte à côte un angle de $${a}$ degrés et un angle de $${b}$ degrés.`, [q("Quelle est la mesure de l'angle obtenu ?", val(a + b, D), "calculer", `$${a} + ${b} = ${a + b}$.`), q("Combien manque-t-il pour obtenir un angle droit ?", val(90 - a - b, D), "calculer", `$90 - ${a + b} = ${90 - a - b}$.`)]]; }),
  exo("CM2", 4, "Les parts de tarte", () => { const k = choix([4, 6, 8, 12]); return [`Une tarte ronde est coupée en $${k}$ parts égales. Au centre, le tour complet mesure 360 degrés.`, [q("Combien mesure l'angle d'une part ?", val(360 / k, D), "calculer", `$360 : ${k} = ${360 / k}$.`), q("Combien mesure l'angle de trois parts mises côte à côte ?", val(1080 / k, D), "calculer", `$3 * ${360 / k} = ${1080 / k}$.`), q("Combien de parts faut-il pour faire un angle plat ?", val(k / 2), "degre", `$180 : ${360 / k} = ${k / 2}$.`)]]; }),
  exo("CM2", 5, "Les aiguilles de l'horloge", () => { const h = choix([1, 2, 4, 5]); return ["Sur une horloge, entre deux nombres qui se suivent, l'angle mesure 30 degrés.", [q("À 3 heures, combien mesure l'angle entre les deux aiguilles ?", val(90, D), "calculer", "$3 * 30 = 90$ : c'est un angle droit."), q(`À $${h}$ heure${h > 1 ? "s" : ""}, combien mesure cet angle ?`, val(30 * h, D), "calculer", `$${h} * 30 = ${30 * h}$.`), q("Cet angle est-il aigu, droit ou obtus ?", qcm(GENRE, genre(30 * h)), "degre", `$${30 * h} ${h < 3 ? "<" : ">"} 90$ : il est ${GENRE[genre(30 * h)]}.`)]]; }),
];
export default { simple: true, competences, automatismes, exercices };
