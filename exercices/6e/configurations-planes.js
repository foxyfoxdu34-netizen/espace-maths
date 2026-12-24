// Banque d'exercices interactifs : Sixième, Étude de configurations planes (distances, cercles, angles, triangles, symétrie axiale).
import { entier, choix, melanger, nb, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, schema, repere, rapporteur, COULEURS } from "../college-maths.js";

const competences = {
  notations: comp("Points, droites, segments et notations", "1. Points, droites, segments et notations"),
  distance: comp("Distance et milieu", "2. Distance et milieu"),
  cercle: comp("Cercle et disque", "3. Cercle et disque"),
  mediatrice: comp("Médiatrice d'un segment", "4. Médiatrice d'un segment"),
  angles: comp("Angles : vocabulaire et paires d'angles", "5. Angles"),
  mesurer: fiche("Mesurer un angle au rapporteur", "Mesurer un angle au rapporteur"),
  bissectrice: comp("Bissectrice d'un angle", "6. Bissectrice d'un angle"),
  triangle: fiche("Calculer un angle dans un triangle", "Calculer un angle dans un triangle"),
  construire: fiche("Construire un triangle", "Construire un triangle"),
  circonscrit: comp("Triangles particuliers et cercle circonscrit", "7. Triangles"),
  symetrie: comp("Symétrie axiale", "8. Symétrie axiale"),
  symetrique: fiche("Construire le symétrique d'un point", "Construire le symétrique d'un point"),
};
const deg = (x) => `${x}^\\circ`, NATURE = ["aigu", "droit", "obtus", "plat"];
const nature = (x) => (x < 90 ? 0 : x === 90 ? 1 : x < 180 ? 2 : 3);
// Deux droites sécantes en O, angle a entre [OB) et [OC)
const croix = (a, marques) => { const t = (a * Math.PI) / 180, x = 85 * Math.cos(t), y = 85 * Math.sin(t), d = 13 / Math.cos(t / 2); return schema({ points: { A: [15, 90], B: [205, 90], C: [110 + x, 90 - y], D: [110 - x, 90 + y], O: [110, 90] }, segments: ["AB", "CD"], arcs: marques, places: { O: [d * Math.sin(t / 2), d * Math.cos(t / 2)] }, alt: "Deux droites sécantes en O" }); };
// Triangle ABC d'angles a (en A) et b (en B), avec ses mesures écrites
function tri(a, b, tA, tB, tC, codes = []) {
  const A = (a * Math.PI) / 180, B = (b * Math.PI) / 180, L = 200, x = (L * Math.tan(B)) / (Math.tan(A) + Math.tan(B)), h = L * Math.sin(A) * Math.sin(B) / Math.sin(A + B), cx = (h * Math.cos(A)) / Math.sin(A);
  return schema({ points: { A: [0, h], B: [L, h], C: [Number.isFinite(cx) ? cx : x, 0] }, segments: ["AB", "BC", "CA"], codes, arcs: [["B", "A", "C", tA], ["C", "B", "A", tB], ["A", "C", "B", tC]].filter((z) => z[3]), alt: "Triangle ABC, sans respecter les longueurs réelles" });
}
const cercle = () => schema({ points: { O: [100, 100], A: [190, 100], B: [10, 100], C: [55, 22], D: [145, 22], M: [145, 178] }, segments: ["AB", "CD", "OM"], cercles: [["O", 90]], places: { O: [0, -16] }, alt: "Cercle de centre O avec les segments AB, CD et OM" });
const med = () => schema({ points: { A: [0, 90], B: [180, 90], I: [90, 90], M: [90, 0], N: [90, 160] }, segments: ["AB", "MN", "AM", "BM"], codes: [["AI", 1], ["IB", 1]], droits: [["B", "I", "M"]], places: { I: [-12, 14], M: [14, -4], N: [14, 4] }, alt: "Droite perpendiculaire à AB en son milieu I, passant par M" });
const LET = ["E", "F", "G", "H"];
// Point M, son symétrique par rapport à un axe vertical ou horizontal, et trois leurres
function image() {
  const v = choix([true, false]), M = v ? [entier(2, 5), choix([1, 2, 6, 7])] : [choix([2, 3, 11, 12]), entier(1, 3)];
  const S = v ? [14 - M[0], M[1]] : [M[0], 8 - M[1]], P = v ? [S, [14 - M[0], 8 - M[1]], [M[0], 8 - M[1]], [S[0] - 1, S[1]]] : [S, [14 - M[0], 8 - M[1]], [14 - M[0], M[1]], [S[0], S[1] - 1]], n = melanger(LET);
  return { v, d: v ? 7 - M[0] : 4 - M[1], bon: n[0], fig: repere({ x: [0, 14], y: [0, 8], axes: false, segments: [v ? [7, 0, 7, 8, COULEURS.vert] : [0, 4, 14, 4, COULEURS.vert]], points: [["M", ...M], ...P.map((p, i) => [n[i], ...p])], alt: "Points sur un quadrillage et droite verte" }) };
}
const AXES = [["un carré", 4], ["un rectangle non carré", 2], ["un losange non carré", 2], ["un triangle équilatéral", 3], ["un triangle isocèle non équilatéral", 1], ["un parallélogramme quelconque", 0]];

const automatismes = [
  () => { const [o, b, ...f] = choix([["la droite passant par $A$ et $B$", "$(AB)$", "$[AB]$", "$AB$", "$[AB)$"], ["le segment d'extrémités $A$ et $B$", "$[AB]$", "$(AB)$", "$AB$", "$[AB)$"], ["la longueur du segment d'extrémités $A$ et $B$", "$AB$", "$[AB]$", "$(AB)$", "$[AB)$"], ["la demi-droite d'origine $A$ passant par $B$", "$[AB)$", "$[BA)$", "$[AB]$", "$(AB)$"]]); return q(`Comment note-t-on ${o} ?`, qcmMelange(b, ...f), "notations", `On écrit ${b}.`); },
  () => { const a = choix([entier(4, 20), entier(5, 19) / 2]), t = choix([true, false]); return t ? q(`$I$ est le milieu de $[AB]$ et $AB = ${nb(a)}$ cm. Combien mesure $[AI]$, en cm ?`, valeur(a / 2), "distance", `$${nb(a)} \\div 2 = ${nb(a / 2)}$.`) : q(`$I$ est le milieu de $[AB]$ et $AI = ${nb(a)}$ cm. Combien mesure $[AB]$, en cm ?`, valeur(2 * a), "distance", `$2 \\times ${nb(a)} = ${nb(2 * a)}$.`); },
  () => { const [s, i] = choix([["[AB]", 1], ["[CD]", 2], ["[OM]", 0], ["[OA]", 0]]); return q(`$O$ est le centre du cercle. Que représente le segment $${s}$ ?${cercle()}`, qcm(["un rayon", "un diamètre", "une corde qui n'est pas un diamètre"], i), "cercle", ["Il joint le centre à un point du cercle.", "C'est une corde qui passe par le centre.", "Il joint deux points du cercle sans passer par le centre."][i]); },
  () => { const r = entier(3, 9), e = choix([-1, 0, 1]), d = r + e / 2; return q(`Un cercle a pour centre $O$ et pour rayon $${r}$ cm. Le point $M$ vérifie $OM = ${nb(d)}$ cm. Où se trouve $M$ ?`, qcm(["à l'intérieur du cercle", "sur le cercle", "à l'extérieur du cercle"], e + 1), "cercle", `On compare $${nb(d)}$ et $${r}$.`); },
  () => { const a = entier(3, 15); return choix([true, false]) ? q(`$M$ est sur la médiatrice de $[AB]$ et $MA = ${a}$ cm. Combien mesure $[MB]$, en cm ?`, valeur(a), "mediatrice", "Un point de la médiatrice est à égale distance de $A$ et de $B$.") : q(`$MA = ${a}$ cm et $MB = ${a}$ cm. Où se trouve forcément le point $M$ ?`, qcmMelange("sur la médiatrice de $[AB]$", "au milieu de $[AB]$", "sur la droite $(AB)$"), "mediatrice", "Il est à égale distance de $A$ et de $B$."); },
  () => { const x = choix([entier(5, 88), 90, entier(92, 175), 180]); return q(`Un angle de $${deg(x)}$ est un angle :`, qcm(NATURE, nature(x)), "angles", "Aigu : moins de $90^\\circ$ ; droit : $90^\\circ$ ; obtus : entre $90^\\circ$ et $180^\\circ$ ; plat : $180^\\circ$."); },
  () => { const x = 5 * choix([entier(4, 16), entier(20, 32)]), g = choix([true, false]); return q(`Combien mesure l'angle $\\widehat{AOB}$, en degrés ?${rapporteur(x, g)}`, valeur(x), "mesurer", `L'angle est ${NATURE[nature(x)]}. On lit la graduation dont le zéro est sur $[OA)$ : $${deg(x)}$.`); },
  () => { const x = entier(12, 168); return q(`Deux angles sont supplémentaires et l'un mesure $${deg(x)}$. Combien mesure l'autre, en degrés ?`, valeur(180 - x), "angles", `$180 - ${x} = ${180 - x}$.`); },
  () => { const a = choix([entier(40, 78), entier(102, 140)]), o = choix([true, false]); return q(`Combien mesure l'angle marqué $x$, en degrés ?${croix(a, [["B", "O", "C", `${a}°`], o ? ["A", "O", "D", "x"] : ["C", "O", "A", "x"]])}`, valeur(o ? a : 180 - a), "angles", o ? "Deux angles opposés par le sommet ont la même mesure." : `Les deux angles forment un angle plat : $180 - ${a} = ${180 - a}$.`); },
  () => { const x = entier(10, 85), t = choix([true, false]); return t ? q(`La bissectrice d'un angle le partage en deux angles de $${deg(x)}$. Combien mesure l'angle de départ, en degrés ?`, valeur(2 * x), "bissectrice", `$2 \\times ${x} = ${2 * x}$.`) : q(`Un angle de $${deg(2 * x)}$ est partagé par sa bissectrice. Combien mesure chaque moitié, en degrés ?`, valeur(x), "bissectrice", `$${2 * x} \\div 2 = ${x}$.`); },
  () => { const a = entier(35, 80), b = entier(35, 80); return q(`Combien mesure l'angle marqué $x$, en degrés ?${tri(a, b, `${a}°`, `${b}°`, "x")}`, valeur(180 - a - b), "triangle", `$180 - (${a} + ${b}) = ${180 - a - b}$.`); },
  () => { const x = entier(12, 78); return q(`Un triangle rectangle a un angle de $${deg(x)}$. Combien mesure l'autre angle aigu, en degrés ?`, valeur(90 - x), "triangle", `Leur somme est $90^\\circ$ : $90 - ${x} = ${90 - x}$.`); },
  () => { const b = entier(25, 80), t = choix([true, false]); return t ? q(`Dans un triangle isocèle, un angle à la base mesure $${deg(b)}$. Combien mesure l'angle au sommet principal, en degrés ?`, valeur(180 - 2 * b), "triangle", `Les deux angles à la base sont égaux : $180 - 2 \\times ${b} = ${180 - 2 * b}$.`) : q(`Dans un triangle isocèle, l'angle au sommet principal mesure $${deg(180 - 2 * b)}$. Combien mesure un angle à la base, en degrés ?`, valeur(b), "triangle", `$(180 - ${180 - 2 * b}) \\div 2 = ${b}$.`); },
  () => { const a = entier(2, 6), b = entier(3, 7), c = Math.max(a, b) + choix([1, Math.min(a, b) - 1, Math.min(a, b) + 1, Math.min(a, b) + 2]), ok = a + b > c; return q(`Peut-on construire un triangle dont les côtés mesurent $${a}$ cm, $${b}$ cm et $${c}$ cm ?`, ouiNon(ok), "construire", `$${a} + ${b} = ${a + b}$, ${ok ? "c'est plus grand" : "c'est plus petit"} que $${c}$.`); },
  () => { const { d, v, bon, fig } = image(); return q(`Quel est le symétrique de $M$ par rapport à la droite verte ?${fig}`, qcm(LET.map((x) => `$${x}$`), LET.indexOf(bon)), "symetrique", `$M$ est à $${d}$ carreau${d > 1 ? "x" : ""} de l'axe ${v ? "vertical" : "horizontal"}. Son symétrique est à la même distance de l'autre côté : $${bon}$.`); },
  () => { const [f, n] = choix(AXES); return q(`Combien d'axes de symétrie possède ${f} ?`, valeur(n), "symetrie", n ? `Il en possède $${n}$.` : "Aucun pliage ne superpose ses deux moitiés."); },
  () => {
    const [e, v, c, k] = choix([
      ["Si $IA = IB$, alors $I$ est toujours le milieu de $[AB]$.", false, "Il faut aussi que $I$ soit sur le segment $[AB]$.", "distance"],
      ["La médiatrice d'un segment est perpendiculaire à ce segment.", true, "Et elle passe par son milieu.", "mediatrice"],
      ["Deux droites parallèles se coupent en un point.", false, "Elles ne se coupent pas.", "notations"],
      ["Les trois médiatrices d'un triangle se coupent en un même point.", true, "C'est le centre du cercle circonscrit.", "circonscrit"],
      ["Un triangle peut avoir deux angles obtus.", false, "La somme des trois angles dépasserait $180^\\circ$.", "triangle"],
      ["La symétrie axiale conserve les longueurs.", true, "Elle conserve aussi les angles et les aires.", "symetrie"],
      ["Le centre d'un cercle appartient au cercle.", false, "Il appartient au disque, mais pas au cercle.", "cercle"],
      ["Les trois angles d'un triangle équilatéral mesurent $60^\\circ$.", true, "$180 \\div 3 = 60$.", "circonscrit"],
      ["Un diamètre est une corde.", true, "C'est une corde qui passe par le centre.", "cercle"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Autour d'un cercle", () => {
    const r = entier(3, 12);
    return [`Un cercle de centre $O$ a un rayon de $${r}$ cm.${cercle()}`, [
      q("Combien mesure $[OM]$, en cm ?", valeur(r), "cercle", "$[OM]$ est un rayon."),
      q("Combien mesure $[AB]$, en cm ?", valeur(2 * r), "cercle", `$[AB]$ est un diamètre : $2 \\times ${r} = ${2 * r}$.`),
      q("Que représente $O$ pour le segment $[AB]$ ?", qcmMelange("son milieu", "une extrémité", "sa médiatrice"), "distance", "$OA = OB$ et $O$ est sur $[AB]$."),
      q("Le segment $[CD]$ est :", qcmMelange("une corde", "un rayon", "un diamètre"), "cercle", "Il joint deux points du cercle, sans passer par le centre."),
    ]];
  }),
  exo(1, "Mesurer un angle", () => {
    const x = 5 * choix([entier(4, 16), entier(20, 32)]), g = choix([true, false]);
    return [`Observer le rapporteur.${rapporteur(x, g)}`, [
      q("Quel est le sommet de l'angle ?", qcm(["$A$", "$O$", "$B$"], 1), "mesurer", "Le centre du rapporteur est placé sur le sommet."),
      q("L'angle est-il aigu ou obtus ?", qcm(["aigu", "obtus"], x < 90 ? 0 : 1), "angles", `Il est ${x < 90 ? "moins" : "plus"} ouvert qu'un angle droit.`),
      q("Quelle est sa mesure, en degrés ?", valeur(x), "mesurer", `On utilise la graduation qui part de zéro sur $[OA)$ : $${deg(x)}$.`),
    ]];
  }),
  exo(2, "Deux droites sécantes", () => {
    const a = choix([entier(40, 78), entier(102, 140)]);
    return [`Deux droites se coupent en $O$ et $\\widehat{BOC} = ${deg(a)}$.${croix(a, [["B", "O", "C", `${a}°`]])}`, [
      q("Combien mesure $\\widehat{AOD}$, en degrés ?", valeur(a), "angles", "Il est opposé par le sommet à $\\widehat{BOC}$."),
      q("Combien mesure $\\widehat{AOC}$, en degrés ?", valeur(180 - a), "angles", `Angle plat : $180 - ${a} = ${180 - a}$.`),
      q("Les angles $\\widehat{BOC}$ et $\\widehat{AOC}$ sont :", qcmMelange("adjacents et supplémentaires", "opposés par le sommet", "égaux et adjacents"), "angles", "Ils ont le même sommet, un côté commun, et leur somme est $180^\\circ$."),
    ]];
  }),
  exo(2, "Le troisième angle", () => {
    const a = entier(30, 75), b = entier(40, 95), c = entier(15, 75), d = entier(25, 80);
    return ["Calculer chaque angle, en degrés.", [
      q(`Un triangle a deux angles de $${deg(a)}$ et $${deg(b)}$. Le troisième angle :`, valeur(180 - a - b), "triangle", `$180 - (${a} + ${b}) = ${180 - a - b}$.`),
      q(`Un triangle rectangle a un angle de $${deg(c)}$. L'autre angle aigu :`, valeur(90 - c), "triangle", `$90 - ${c} = ${90 - c}$.`),
      q(`Un triangle isocèle a des angles à la base de $${deg(d)}$. L'angle au sommet principal :`, valeur(180 - 2 * d), "triangle", `$180 - 2 \\times ${d} = ${180 - 2 * d}$.`),
    ]];
  }),
  exo(2, "Sur la médiatrice", () => {
    const a = entier(3, 7), m = a + entier(2, 6);
    return [`La droite $(MN)$ est la médiatrice de $[AB]$. Elle coupe $[AB]$ en $I$. On donne $AI = ${a}$ cm et $AM = ${m}$ cm.${med()}`, [
      q("Combien mesure $[AB]$, en cm ?", valeur(2 * a), "distance", `$I$ est le milieu de $[AB]$ : $2 \\times ${a} = ${2 * a}$.`),
      q("Combien mesure $[BM]$, en cm ?", valeur(m), "mediatrice", "$M$ est sur la médiatrice, donc $MB = MA$."),
      q("Combien mesure $\\widehat{MIB}$, en degrés ?", valeur(90), "mediatrice", "La médiatrice est perpendiculaire au segment."),
      q("Quelle est la nature du triangle $ABM$ ?", qcmMelange("isocèle en $M$", "rectangle en $M$", "équilatéral"), "circonscrit", `Ses côtés $[MA]$ et $[MB]$ sont égaux, mais $AB ${2 * a === m ? "=" : "\\neq"} ${m}$ cm.`),
    ]];
  }),
  exo(3, "Symétrie et mesures", () => {
    const [a, b] = [entier(3, 9), entier(20, 49) / 10], m = entier(35, 140), s = entier(8, 30);
    return [`$ABCD$ est un quadrilatère avec $AB = ${a}$ cm, $BC = ${nb(b)}$ cm, $\\widehat{ABC} = ${deg(m)}$ et une aire de $${s}$ cm². $A'B'C'D'$ est son symétrique par rapport à une droite $(d)$.`, [
      q("Combien mesure $[B'C']$, en cm ?", valeur(b), "symetrie", "La symétrie axiale conserve les longueurs."),
      q("Combien mesure $\\widehat{A'B'C'}$, en degrés ?", valeur(m), "symetrie", "La symétrie axiale conserve les angles."),
      q("Quelle est l'aire de $A'B'C'D'$, en cm² ?", valeur(s), "symetrie", "La symétrie axiale conserve les aires."),
      q("Que représente la droite $(d)$ pour le segment $[AA']$ ?", qcmMelange("sa médiatrice", "sa bissectrice", "une parallèle"), "symetrique", "C'est la définition du symétrique d'un point."),
    ]];
  }),
  exo(3, "Dans un triangle isocèle", () => {
    const b = 2 * entier(25, 40), d = 180 - b - b / 2;
    return [`$ABC$ est un triangle isocèle en $A$ et $\\widehat{ABC} = ${deg(b)}$. La bissectrice de l'angle $\\widehat{ABC}$ coupe $[AC]$ en $D$.`, [
      q("Combien mesure $\\widehat{ACB}$, en degrés ?", valeur(b), "triangle", "Les angles à la base d'un triangle isocèle sont égaux."),
      q("Combien mesure $\\widehat{BAC}$, en degrés ?", valeur(180 - 2 * b), "triangle", `$180 - 2 \\times ${b} = ${180 - 2 * b}$.`),
      q("Combien mesure $\\widehat{DBC}$, en degrés ?", valeur(b / 2), "bissectrice", `$${b} \\div 2 = ${b / 2}$.`),
      q("Combien mesure $\\widehat{BDC}$, en degrés ?", valeur(d), "triangle", `Dans le triangle $BDC$ : $180 - (${b / 2} + ${b}) = ${d}$.`),
    ]];
  }),
  exo(3, "Construire ou non", () => {
    const a = entier(3, 6), b = entier(4, 8), M = Math.max(a, b), m = Math.min(a, b);
    return [`On veut construire un triangle avec un côté de $${a}$ cm et un côté de $${b}$ cm.`, [
      q(`Est-ce possible avec un troisième côté de $${a + b + 2}$ cm ?`, ouiNon(false), "construire", `$${a} + ${b} = ${a + b}$, c'est plus petit que $${a + b + 2}$.`),
      q(`Est-ce possible avec un troisième côté de $${M}$ cm ?`, ouiNon(true), "construire", `Le plus grand côté, $${M}$ cm, est plus petit que $${M} + ${m}$.`),
      q("Le troisième côté est un nombre entier de centimètres. Quelle est sa plus grande longueur possible, en cm ?", valeur(a + b - 1), "construire", `Il doit être plus petit que $${a} + ${b} = ${a + b}$ : au plus $${a + b - 1}$.`),
    ]];
  }),
  exo(4, "À égale distance", () => {
    const r = entier(4, 12);
    return [`Trois villages $A$, $B$ et $C$ ne sont pas alignés. On construit une antenne $O$ à égale distance des trois villages, avec $OA = ${r}$ km.`, [
      q("Combien mesure $OC$, en km ?", valeur(r), "circonscrit", "$OA = OB = OC$."),
      q("Sur quelle droite le point $O$ se trouve-t-il ?", qcmMelange("la médiatrice de $[AB]$", "la droite $(AB)$", "la bissectrice de $\\widehat{ABC}$"), "mediatrice", "Il est à égale distance de $A$ et de $B$."),
      q("Que représente $O$ pour le triangle $ABC$ ?", qcmMelange("le centre de son cercle circonscrit", "le milieu d'un côté", "un sommet"), "circonscrit", "Le cercle de centre $O$ passant par $A$ passe aussi par $B$ et $C$."),
      q("Quel est le diamètre de ce cercle, en km ?", valeur(2 * r), "cercle", `$2 \\times ${r} = ${2 * r}$.`),
    ]];
  }),
  exo(4, "Un angle au centre", () => {
    const r = entier(3, 9), c = entier(35, 140), a = c === 60 ? 62 : c, p = a % 2 ? a + 1 : a;
    return [`$A$ et $B$ sont deux points d'un cercle de centre $O$ et de rayon $${r}$ cm, avec $\\widehat{AOB} = ${deg(p)}$.`, [
      q("Quelle est la nature du triangle $AOB$ ?", qcmMelange("isocèle en $O$", "équilatéral", "isocèle en $A$"), "circonscrit", `$OA = OB = ${r}$ cm, et l'angle $\\widehat{AOB}$ ne mesure pas $60^\\circ$.`),
      q("Combien mesure $\\widehat{OAB}$, en degrés ?", valeur((180 - p) / 2), "triangle", `$(180 - ${p}) \\div 2 = ${(180 - p) / 2}$.`),
      q("$C$ est un autre point du cercle tel que $OBC$ soit équilatéral. Combien mesure $[BC]$, en cm ?", valeur(r), "circonscrit", `$BC = OB = ${r}$ cm.`),
    ]];
  }),
  exo(5, "Deux bissectrices", () => {
    const a = 2 * entier(15, 70);
    return [`$A$, $O$ et $B$ sont alignés dans cet ordre et $\\widehat{AOC} = ${deg(a)}$. $[OM)$ est la bissectrice de $\\widehat{AOC}$ et $[ON)$ celle de $\\widehat{COB}$.`, [
      q("Combien mesure $\\widehat{COM}$, en degrés ?", valeur(a / 2), "bissectrice", `$${a} \\div 2 = ${a / 2}$.`),
      q("Combien mesure $\\widehat{COB}$, en degrés ?", valeur(180 - a), "angles", `$180 - ${a} = ${180 - a}$.`),
      q("Combien mesure $\\widehat{MON}$, en degrés ?", valeur(90), "bissectrice", `$${a / 2} + ${(180 - a) / 2} = 90$.`),
      q("Si l'on change la mesure de $\\widehat{AOC}$, l'angle $\\widehat{MON}$ :", qcmMelange("ne change pas", "augmente aussi", "diminue"), "bissectrice", "C'est toujours la moitié d'un angle plat."),
    ]];
  }),
];

export default { competences, automatismes, exercices };
