// Banque d'exercices interactifs : Cinquième, Triangles.
import { entier, choix, nb, valeur, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, schema } from "../college-maths.js";

const competences = {
  somme: comp("Somme des angles d'un triangle", "1. Somme des angles d'un triangle"),
  particuliers: comp("Triangles particuliers", "2. Triangles particuliers"),
  construire: comp("Construire un triangle", "3. Construire un triangle"),
  mediatrices: comp("Médiatrices et cercle circonscrit", "4. Médiatrices et cercle circonscrit"),
  hauteurs: comp("Hauteurs et aire", "5. Hauteurs et aire"),
  medianes: comp("Médianes", "6. Médianes"),
  angle: fiche("Calculer un angle dans un triangle", "Calculer un angle dans un triangle"),
  aire: fiche("Calculer l'aire d'un triangle", "Calculer l'aire d'un triangle"),
};
const deg = (x) => `${x}^\\circ`;
const TRI = { A: [80, 0], B: [0, 120], C: [200, 120] };
const triangle = (o = {}) => schema({ points: TRI, segments: ["AB", "BC", "CA"], alt: "Triangle ABC", ...o });
const ISO = { A: [80, 0], B: [15, 130], C: [145, 130] };
const isocele = (arcs) => schema({ points: ISO, segments: ["AB", "BC", "CA"], codes: [["AB", 2], ["AC", 2]], arcs, alt: "Triangle isocèle en A" });
const DROITES = [["passe par un sommet et par le milieu du côté opposé", "une médiane", "medianes"], ["passe par un sommet et est perpendiculaire au côté opposé", "une hauteur", "hauteurs"], ["est perpendiculaire à un côté en son milieu", "une médiatrice", "mediatrices"]];

const automatismes = [
  () => { const a = entier(25, 100), b = entier(20, 150 - a); return q(`Combien mesure l'angle marqué $x$, en degrés ?${triangle({ arcs: [["A", "B", "C", `${a}°`], ["B", "C", "A", `${b}°`], ["B", "A", "C", "x"]] })}`, valeur(180 - a - b), "somme", `$180 - (${a} + ${b}) = ${180 - a - b}$.`); },
  () => { const a = entier(12, 78); return q(`Un triangle rectangle a un angle aigu de $${deg(a)}$. Combien mesure l'autre angle aigu, en degrés ?`, valeur(90 - a), "particuliers", `Les deux angles aigus sont complémentaires : $90 - ${a} = ${90 - a}$.`); },
  () => { const b = entier(35, 80), t = choix([true, false]); return t ? q(`$AB = AC$. Combien mesure l'angle marqué $x$, en degrés ?${isocele([["A", "B", "C", `${b}°`], ["B", "C", "A", "x"]])}`, valeur(b), "particuliers", "Dans un triangle isocèle, les angles à la base sont égaux.") : q(`$AB = AC$. Combien mesure l'angle marqué $x$, en degrés ?${isocele([["A", "B", "C", `${b}°`], ["B", "A", "C", "x"]])}`, valeur(180 - 2 * b), "angle", `$180 - 2 \\times ${b} = ${180 - 2 * b}$.`); },
  () => { const s = 2 * entier(10, 75); return q(`$ABC$ est isocèle en $A$ et $\\widehat{BAC} = ${deg(s)}$. Combien mesure $\\widehat{ABC}$, en degrés ?`, valeur((180 - s) / 2), "angle", `$(180 - ${s}) \\div 2 = ${(180 - s) / 2}$.`); },
  () => { const a = entier(3, 8), b = entier(3, 8), c = choix([a + b - entier(1, 2), a + b + entier(1, 5)]); return q(`Peut-on construire un triangle de côtés $${a}$ cm, $${b}$ cm et $${c}$ cm ?`, ouiNon(Math.max(a, b, c) < a + b + c - Math.max(a, b, c)), "construire", `On compare le plus grand côté à la somme des deux autres : $${Math.max(a, b, c)}$ et $${a + b + c - Math.max(a, b, c)}$.`); },
  () => { const b = entier(4, 14), h = entier(3, 9); return q(`Quelle est l'aire de ce triangle, en cm² ?${schema({ points: { A: [70, 0], B: [0, 120], C: [200, 120], H: [70, 120] }, segments: ["AB", "BC", "CA", "AH"], droits: [["A", "H", "C"]], textes: [[95, 62, `${h} cm`], [125, 138, `BC = ${b} cm`]], alt: "Triangle ABC et sa hauteur [AH]" })}`, valeur((b * h) / 2), "aire", `$${b} \\times ${h} \\div 2 = ${nb((b * h) / 2)}$.`); },
  () => { const a = entier(3, 12), b = entier(3, 12); return q(`Les côtés de l'angle droit d'un triangle rectangle mesurent $${a}$ cm et $${b}$ cm. Quelle est son aire, en cm² ?`, valeur((a * b) / 2), "aire", `$${a} \\times ${b} \\div 2 = ${nb((a * b) / 2)}$.`); },
  () => { const [d, n, k] = choix(DROITES); return q(`Dans un triangle, comment appelle-t-on une droite qui ${d} ?`, qcmMelange(n, ...DROITES.map((x) => x[1]).filter((x) => x !== n)), k, `C'est ${n}.`); },
  () => {
    const [d, n, k] = choix(DROITES), P = { A: [60, 0], B: [0, 120], C: [200, 120] };
    const o = { "une médiane": { points: { ...P, I: [100, 120] }, segments: ["AB", "BC", "CA", "AI"], codes: [["BI", 1], ["IC", 1]] }, "une hauteur": { points: { ...P, I: [60, 120] }, segments: ["AB", "BC", "CA", "AI"], droits: [["A", "I", "C"]] }, "une médiatrice": { points: { ...P, I: [100, 120], J: [100, 5] }, segments: ["AB", "BC", "CA", "JI"], droits: [["J", "I", "C"]], codes: [["BI", 1], ["IC", 1]] } }[n];
    return q(`Que représente le segment tracé à partir de $I$ ?${schema({ ...o, alt: "Triangle ABC et une droite remarquable" })}`, qcmMelange(n, ...DROITES.map((x) => x[1]).filter((x) => x !== n)), k, `Cette droite ${d}.`);
  },
  () => { const a = entier(3, 15); return q(`$M$ est sur la médiatrice de $[AB]$ et $MA = ${a}$ cm. Combien mesure $[MB]$, en cm ?`, valeur(a), "mediatrices", "Tout point de la médiatrice est à égale distance des extrémités."); },
  () => { const a = 2 * entier(3, 13); return q(`$ABC$ est rectangle en $A$ et $BC = ${a}$ cm. Quel est le rayon de son cercle circonscrit, en cm ?`, valeur(a / 2), "mediatrices", `Le centre est le milieu de l'hypoténuse $[BC]$ : $${a} \\div 2 = ${a / 2}$.`); },
  () => { const a = 2 * entier(4, 40); return q(`L'aire du triangle $ABC$ est $${a}$ cm² et $M$ est le milieu de $[BC]$. Quelle est l'aire du triangle $ABM$, en cm² ?`, valeur(a / 2), "medianes", "La médiane $[AM]$ partage le triangle en deux triangles de même aire."); },
  () => {
    const [e, v, c, k] = choix([
      ["Un triangle peut avoir deux angles obtus.", false, "Leur somme dépasserait $180^\\circ$.", "somme"],
      ["Les trois hauteurs d'un triangle se coupent en un même point.", true, "Ce point s'appelle l'orthocentre.", "hauteurs"],
      ["Le centre du cercle circonscrit est le point d'intersection des hauteurs.", false, "C'est le point d'intersection des médiatrices.", "mediatrices"],
      ["Chaque angle d'un triangle équilatéral mesure $60^\\circ$.", true, "$180 \\div 3 = 60$.", "particuliers"],
      ["Un triangle qui a deux angles égaux est isocèle.", true, "C'est la réciproque de la propriété des angles à la base.", "particuliers"],
      ["Une hauteur est toujours à l'intérieur du triangle.", false, "Si un angle est obtus, deux hauteurs sont à l'extérieur.", "hauteurs"],
      ["Un triangle peut être à la fois rectangle et isocèle.", true, "Ses angles mesurent $90^\\circ$, $45^\\circ$ et $45^\\circ$.", "particuliers"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Le troisième angle", () => {
    const a = entier(30, 70), b = entier(40, 90), c = entier(15, 75), d = entier(95, 130), e = entier(15, 45);
    return ["Calculer le troisième angle de chaque triangle, en degrés.", [
      q(`Angles de $${deg(a)}$ et $${deg(b)}$ :`, valeur(180 - a - b), "somme", `$180 - ${a + b} = ${180 - a - b}$.`),
      q(`Un angle droit et un angle de $${deg(c)}$ :`, valeur(90 - c), "somme", `$180 - ${90 + c} = ${90 - c}$.`),
      q(`Angles de $${deg(d)}$ et $${deg(e)}$ :`, valeur(180 - d - e), "somme", `$180 - ${d + e} = ${180 - d - e}$.`),
    ]];
  }),
  exo(1, "Aires de triangles", () => {
    const [b, h, c, d] = [entier(6, 15), entier(3, 9), entier(3, 9), entier(4, 10)], e = entier(3, 8);
    return ["Calculer chaque aire, en cm².", [
      q(`Base $${b}$ cm et hauteur relative $${h}$ cm :`, valeur((b * h) / 2), "aire", `$${b} \\times ${h} \\div 2 = ${nb((b * h) / 2)}$.`),
      q(`Triangle rectangle, côtés de l'angle droit de $${c}$ cm et $${d}$ cm :`, valeur((c * d) / 2), "aire", `$${c} \\times ${d} \\div 2 = ${nb((c * d) / 2)}$.`),
      q(`Base $${e}$ dm et hauteur relative $${h}$ cm :`, valeur((10 * e * h) / 2), "aire", `$${e}$ dm $= ${10 * e}$ cm : $${10 * e} \\times ${h} \\div 2 = ${5 * e * h}$.`),
    ]];
  }),
  exo(2, "Triangle isocèle", () => {
    const s = 2 * entier(15, 65), b = entier(35, 75);
    return ["Deux triangles isocèles.", [
      q(`$ABC$ est isocèle en $A$ et $\\widehat{BAC} = ${deg(s)}$. Combien mesure $\\widehat{ACB}$, en degrés ?`, valeur((180 - s) / 2), "angle", `$(180 - ${s}) \\div 2 = ${(180 - s) / 2}$.`),
      q(`$EFG$ est isocèle en $E$ et $\\widehat{EFG} = ${deg(b)}$. Combien mesure $\\widehat{EGF}$, en degrés ?`, valeur(b), "particuliers", "Les angles à la base sont égaux."),
      q("Combien mesure $\\widehat{FEG}$, en degrés ?", valeur(180 - 2 * b), "angle", `$180 - 2 \\times ${b} = ${180 - 2 * b}$.`),
    ]];
  }),
  exo(2, "Constructible ou non ?", () => {
    const [a, b] = [entier(4, 8), entier(4, 8)], m = Math.abs(a - b);
    return [`Deux côtés d'un triangle mesurent $${a}$ cm et $${b}$ cm. Le troisième mesure un nombre entier de centimètres.`, [
      q("Quelle est la plus grande longueur possible, en cm ?", valeur(a + b - 1), "construire", `Il doit être plus petit que $${a} + ${b} = ${a + b}$.`),
      q("Quelle est la plus petite longueur possible, en cm ?", valeur(m + 1), "construire", m ? `$${Math.max(a, b)}$ doit être plus petit que $${Math.min(a, b)} + c$ : $c$ est plus grand que $${m}$.` : "Les deux premiers côtés sont égaux : le troisième mesure au moins $1$ cm."),
      q(`Que se passe-t-il si le troisième côté mesure $${a + b}$ cm ?`, qcmMelange("Les trois points sont alignés.", "Le triangle est rectangle.", "Le triangle est isocèle."), "construire", "Le plus grand côté est égal à la somme des deux autres."),
    ]];
  }),
  exo(3, "Un angle extérieur", () => {
    const b = entier(40, 70), c = entier(100, 135);
    return [`$B$, $C$ et $D$ sont alignés.${schema({ points: { A: [80, 0], B: [0, 120], C: [150, 120], D: [250, 120] }, segments: ["AB", "BD", "AC"], arcs: [["A", "B", "C", `${b}°`], ["D", "C", "A", `${c}°`]], alt: "Triangle ABC, côté [BC] prolongé jusqu'à D" })}`, [
      q("Combien mesure $\\widehat{ACB}$, en degrés ?", valeur(180 - c), "angle", `Angle plat : $180 - ${c} = ${180 - c}$.`),
      q("Combien mesure $\\widehat{BAC}$, en degrés ?", valeur(c - b), "angle", `$180 - (${b} + ${180 - c}) = ${c - b}$.`),
      q("Combien vaut $\\widehat{ABC} + \\widehat{BAC}$, en degrés ?", valeur(c), "somme", `$${b} + ${c - b} = ${c}$ : c'est la mesure de l'angle extérieur $\\widehat{ACD}$.`),
    ]];
  }),
  exo(3, "Retrouver une hauteur", () => {
    const b = 2 * entier(3, 8), h = entier(3, 10), [c, d, e] = choix([[3, 4, 5], [6, 8, 10], [15, 20, 25], [9, 12, 15]]);
    return ["Utiliser la formule de l'aire.", [
      q(`Un triangle a une aire de $${(b * h) / 2}$ cm² et une base de $${b}$ cm. Quelle est la hauteur relative, en cm ?`, valeur(h), "aire", `$${b} \\times h \\div 2 = ${(b * h) / 2}$, soit $${b / 2}h = ${(b * h) / 2}$, donc $h = ${h}$.`),
      q(`Un triangle rectangle a des côtés de $${c}$ cm, $${d}$ cm et $${e}$ cm. Quelle est son aire, en cm² ?`, valeur((c * d) / 2), "aire", `L'angle droit est entre les deux plus petits côtés : $${c} \\times ${d} \\div 2 = ${(c * d) / 2}$.`),
      q(`Quelle est sa hauteur relative au côté de $${e}$ cm, en cm ?`, valeur((c * d) / e), "hauteurs", `$${e} \\times h \\div 2 = ${(c * d) / 2}$, donc $h = ${c * d} \\div ${e} = ${nb((c * d) / e)}$.`),
    ]];
  }),
  exo(3, "Médianes et aires", () => {
    const A = 8 * entier(2, 12);
    return [`L'aire de $ABC$ est $${A}$ cm². $M$ est le milieu de $[BC]$ et $N$ est le milieu de $[AM]$.${schema({ points: { A: [70, 0], B: [0, 130], C: [220, 130], M: [110, 130], N: [90, 65] }, segments: ["AB", "BC", "CA", "AM", "BN"], codes: [["BM", 1], ["MC", 1], ["AN", 2], ["NM", 2]], places: { N: [15, 0] }, alt: "Triangle ABC, médiane [AM] et milieu N de [AM]" })}`, [
      q("Aire du triangle $ABM$, en cm² :", valeur(A / 2), "medianes", `$[AM]$ est une médiane de $ABC$ : $${A} \\div 2 = ${A / 2}$.`),
      q("Aire du triangle $ABN$, en cm² :", valeur(A / 4), "medianes", `$[BN]$ est une médiane de $ABM$ : $${A / 2} \\div 2 = ${A / 4}$.`),
      q("Aire du triangle $BNC$, en cm² :", valeur(A / 2), "medianes", `$BNM$ et $CNM$ ont chacun pour aire $${A / 4}$ cm².`),
    ]];
  }),
  exo(4, "Des angles en chaîne", () => {
    const b = entier(62, 82);
    return [`$ABC$ est isocèle en $A$ et $\\widehat{ABC} = ${deg(b)}$. $D$ est un point de $[AC]$ tel que $BD = BC$.${schema({ points: { A: [75, 0], B: [15, 165], C: [135, 165], D: [121, 126] }, segments: ["AB", "BC", "CA", "BD"], alt: "Triangle isocèle ABC et point D de [AC]" })}`, [
      q("Combien mesure $\\widehat{BAC}$, en degrés ?", valeur(180 - 2 * b), "particuliers", `$180 - 2 \\times ${b} = ${180 - 2 * b}$.`),
      q("Combien mesure $\\widehat{BDC}$, en degrés ?", valeur(b), "particuliers", "$BCD$ est isocèle en $B$ : $\\widehat{BDC} = \\widehat{BCD}$."),
      q("Combien mesure $\\widehat{DBC}$, en degrés ?", valeur(180 - 2 * b), "angle", `$180 - 2 \\times ${b} = ${180 - 2 * b}$.`),
      q("Combien mesure $\\widehat{ABD}$, en degrés ?", valeur(3 * b - 180), "angle", `$${b} - ${180 - 2 * b} = ${3 * b - 180}$.`),
    ]];
  }),
  exo(4, "L'antenne", () => {
    const c = 2 * entier(5, 20);
    return [`Trois villages $A$, $B$ et $C$ forment un triangle rectangle en $A$, avec $BC = ${c}$ km. On veut placer une antenne à égale distance des trois villages.`, [
      q("Quelles droites faut-il tracer pour trouver sa position ?", qcmMelange("les médiatrices", "les médianes", "les hauteurs"), "mediatrices", "Un point de la médiatrice de $[AB]$ est à égale distance de $A$ et de $B$."),
      q("Où se trouve l'antenne ?", qcmMelange("au milieu de $[BC]$", "au point $A$", "au milieu de $[AB]$"), "mediatrices", "Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l'hypoténuse."),
      q("À quelle distance de chaque village se trouve-t-elle, en km ?", valeur(c / 2), "mediatrices", `$${c} \\div 2 = ${c / 2}$.`),
    ]];
  }),
  exo(5, "Angles d'un polygone", () => {
    const n = choix([5, 6, 8, 9, 10, 12]);
    return [`On considère un polygone régulier à $${n}$ côtés. On trace toutes les diagonales issues d'un même sommet.`, [
      q("En combien de triangles le polygone est-il partagé ?", valeur(n - 2), "somme", `$${n} - 2 = ${n - 2}$.`),
      q("Quelle est la somme de ses angles, en degrés ?", valeur(180 * (n - 2)), "somme", `$${n - 2} \\times 180 = ${180 * (n - 2)}$.`),
      q("Combien mesure chacun de ses angles, en degrés ?", valeur((180 * (n - 2)) / n), "angle", `$${180 * (n - 2)} \\div ${n} = ${(180 * (n - 2)) / n}$.`),
      q("On joint le centre à deux sommets qui se suivent. Combien mesure l'angle au centre, en degrés ?", valeur(360 / n), "particuliers", `$360 \\div ${n} = ${360 / n}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
