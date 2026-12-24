// Banque d'exercices interactifs : Primaire, Les aires (CM1, CM2).
import { entier, choix, qcm } from "../outils.js";
import { carreaux } from "../college-maths.js";
import { q, exo, niv, val, cours, meth, rectangle } from "../primaire.js";

const competences = { aire: cours("1. Qu'est-ce que l'aire"), quadrillage: meth("Trouver une aire sur un quadrillage"), calculer: meth("Calculer l'aire d'un rectangle ou d'un carré"), unites: cours("4. Les unités d'aire"), choisir: meth("Aire ou périmètre") };
const CM2 = "cm²", M2 = "m²", DM2 = "dm²";
// Figure de carreaux : lignes de longueurs données, alignées à gauche
const lignes = (t) => t.flatMap((n, y) => Array.from({ length: n }, (_, x) => [x, y]));
const escalier = () => { const h = entier(2, 4); return Array.from({ length: h }, () => entier(2, 6)); };
const tot = (t) => t.reduce((a, b) => a + b, 0);
const demis = (t) => t.join(" + ");

const automatismes = [
  niv("CM1", () => { const t = escalier(); return q(`Un carreau a une aire de 1 cm². Quelle est l'aire de la figure ?${carreaux([lignes(t)])}`, val(tot(t), CM2), "quadrillage", `On compte les carreaux ligne par ligne : $${demis(t)} = ${tot(t)}$.`); }),
  niv("CM1", () => { const [a, b] = [entier(2, 5), entier(3, 8)]; return q(`Un carreau a une aire de 1 cm². Quelle est l'aire du rectangle ?${carreaux([lignes(Array(a).fill(b))])}`, val(a * b, CM2), "quadrillage", `$${a}$ lignes de $${b}$ carreaux : $${a} * ${b} = ${a * b}$.`); }),
  niv("CM1", () => { let [s, t] = [escalier(), escalier()]; while (tot(s) === tot(t)) t = escalier(); return q(`Quelle figure a la plus grande aire ?${carreaux([lignes(s), lignes(t)], ["A", "B"])}`, qcm(["A", "B"], tot(s) > tot(t) ? 0 : 1), "aire", `A : $${tot(s)}$ carreaux. B : $${tot(t)}$ carreaux.`); }),
  niv("CM1", () => { const n = entier(3, 12), d = choix([2, 4, 6]); return q(`Une figure est faite de $${n}$ carreaux entiers et de $${d}$ demi-carreaux. Un carreau a une aire de 1 cm². Quelle est l'aire de la figure ?`, val(n + d / 2, CM2), "quadrillage", `$${d}$ demi-carreaux font $${d / 2}$ carreau${d > 2 ? "x" : ""} : $${n} + ${d / 2} = ${n + d / 2}$.`); }),
  niv("CM1", () => { const [t, i] = choix([["mettre une clôture autour d'un champ", 0], ["peindre un mur", 1], ["poser du carrelage", 1], ["coudre un ruban au bord d'une nappe", 0], ["semer du gazon sur un terrain", 1], ["faire le tour d'un stade en courant", 0]]); return q(`Pour ${t}, faut-il connaitre le périmètre ou l'aire ?`, qcm(["le périmètre", "l'aire"], i), "choisir", i ? "On recouvre toute la surface : c'est l'aire." : "On suit le contour : c'est le périmètre."); }),
  niv("CM2", () => { const [l, L] = [entier(3, 9), entier(10, 25)], u = choix(["cm", "m", "dm"]); return q(`Quelle est l'aire du rectangle ?${rectangle(`${L} ${u}`, `${l} ${u}`)}`, val(l * L, `${u}²`), "calculer", `$${L} * ${l} = ${L * l}$.`); }),
  niv("CM2", () => { const c = entier(3, 15); return q(`Quelle est l'aire d'un carré de côté $${c}$ cm ?`, val(c * c, CM2), "calculer", `$${c} * ${c} = ${c * c}$.`); }),
  niv("CM2", () => { const d = entier(2, 15), [a, b] = choix([[DM2, CM2], [M2, DM2]]); return q(`Convertis : $${d}$ ${a} = … ${b}.`, val(100 * d, b), "unites", `1 ${a} = $100$ ${b}, donc $${d} * 100 = ${100 * d}$.`); }),
  niv("CM2", () => { const l = entier(3, 9), L = entier(5, 15); return q(`Un rectangle a une aire de $${l * L}$ cm² et une largeur de $${l}$ cm. Quelle est sa longueur ?`, val(L, "cm"), "calculer", `$${l * L} : ${l} = ${L}$.`); }),
  niv("CM2", () => { const [t, i] = choix([["une salle de classe", 2], ["un timbre", 0], ["une carte à jouer", 0], ["un terrain de tennis", 2], ["le dessus d'une table d'écolier", 1]]); return q(`Quelle unité convient le mieux pour l'aire suivante : ${t} ?`, qcm(["cm²", "dm²", "m²"], i), "unites", `On choisit : ${["cm²", "dm²", "m²"][i]}.`); }),
];

const exercices = [
  exo("CM1", 1, "Compter les carreaux", () => { const t = [entier(4, 6), entier(3, 6), entier(1, 3)]; return [`Un carreau a une aire de 1 cm².${carreaux([lignes(t)])}`, [q("Combien de carreaux y a-t-il sur la première ligne ?", val(t[0]), "quadrillage", `$${t[0]}$.`), q("Quelle est l'aire de la figure ?", val(tot(t), CM2), "quadrillage", `$${demis(t)} = ${tot(t)}$.`)]]; }),
  exo("CM1", 3, "Même aire, périmètres différents", () => { const n = choix([2, 3, 4]); return [`Le côté d'un carreau mesure 1 cm.${carreaux([lignes([n, n]), lignes([2 * n])], ["A", "B"])}`, [q("Quelle est l'aire de A ?", val(2 * n, CM2), "quadrillage", `$2 * ${n} = ${2 * n}$ carreaux. B a la même aire.`), q("Quel est le périmètre de A ?", val(2 * (n + 2), "cm"), "choisir", `$${n} + 2 + ${n} + 2 = ${2 * (n + 2)}$.`), q("Quel est le périmètre de B ?", val(2 * (2 * n + 1), "cm"), "choisir", `$${2 * n} + 1 + ${2 * n} + 1 = ${2 * (2 * n + 1)}$.`)]]; }),
  exo("CM2", 2, "La chambre", () => { const [a, b, p] = [entier(3, 5), entier(3, 5) + 1, entier(12, 30)]; return [`Une chambre rectangulaire mesure $${b}$ m sur $${a}$ m.${rectangle(`${b} m`, `${a} m`)}`, [q("Quelle est son aire ?", val(a * b, M2), "calculer", `$${b} * ${a} = ${a * b}$.`), q(`La moquette coûte $${p}$ € par m². Combien paie-t-on ?`, val(a * b * p, "€"), "calculer", `$${a * b} * ${p} = ${a * b * p}$.`), q("Quel est le périmètre de la chambre ?", val(2 * (a + b), "m"), "choisir", `$2 * (${b} + ${a}) = ${2 * (a + b)}$.`)]]; }),
  exo("CM2", 4, "Le jardin et la piscine", () => { const [L, l, a, b] = [entier(15, 25), entier(10, 14), entier(6, 9), entier(3, 5)]; return [`Un jardin rectangulaire mesure $${L}$ m sur $${l}$ m. On y creuse une piscine rectangulaire de $${a}$ m sur $${b}$ m.`, [q("Quelle est l'aire du jardin entier ?", val(L * l, M2), "calculer", `$${L} * ${l} = ${L * l}$.`), q("Quelle est l'aire de la piscine ?", val(a * b, M2), "calculer", `$${a} * ${b} = ${a * b}$.`), q("Quelle aire reste-t-il autour de la piscine ?", val(L * l - a * b, M2), "calculer", `$${L * l} - ${a * b} = ${L * l - a * b}$.`)]]; }),
  exo("CM2", 5, "Le carrelage", () => { const [a, b] = [entier(2, 4), entier(3, 6)], c = choix([2, 5]); const parM = (10 / c) ** 2; return [`On carrelle une pièce de $${b}$ m sur $${a}$ m avec des carreaux de $${c}$ dm de côté.`, [q("Quelle est l'aire de la pièce, en m² ?", val(a * b, M2), "calculer", `$${b} * ${a} = ${a * b}$.`), q("Combien de carreaux faut-il pour recouvrir 1 m² ?", val(parM), "unites", `1 m = 10 dm : on met $${10 / c}$ carreaux par côté, donc $${10 / c} * ${10 / c} = ${parM}$.`), q("Combien de carreaux faut-il pour toute la pièce ?", val(parM * a * b), "unites", `$${a * b} * ${parM} = ${parM * a * b}$.`)]]; }),
];
export default { simple: true, competences, automatismes, exercices };
