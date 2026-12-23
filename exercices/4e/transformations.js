// Banque d'exercices interactifs : Quatrième, Transformations (symétries axiale et centrale).
import { entier, choix, melanger, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, repere, COULEURS } from "../college-maths.js";

const competences = {
  axiale: comp("Symétrie axiale", "1. Symétrie axiale"),
  centrale: comp("Demi-tour ou symétrie centrale", "2. Symétrie centrale ou demi-tour"),
  conserver: comp("Propriétés de conservation", "3. Propriétés de conservation"),
  figure: comp("Axes et centre de symétrie d'une figure", "4. Axes et centre de symétrie d'une figure"),
  reconnaitre: fiche("Reconnaître une symétrie axiale ou un demi-tour", "Reconnaître une symétrie axiale ou un demi-tour"),
  demontrer: fiche("Démontrer avec une symétrie", "Démontrer avec une symétrie"),
};
const grille = (o) => repere({ x: [0, 14], y: [0, 8], axes: false, alt: "Figure sur quadrillage", ...o });
const D = "$(d)$", O = "$O$";
// Point M, son image et trois mauvaises propositions, noms mélangés. axe : droite verticale x = 7 ; centre : (7 ; 4)
function imageDePoint(centre) {
  const M = [entier(2, 5), choix([1, 2, 6, 7])], bon = centre ? [14 - M[0], 8 - M[1]] : [14 - M[0], M[1]];
  const P = [bon, centre ? [14 - M[0], M[1]] : [14 - M[0], 8 - M[1]], [M[0], 8 - M[1]], [bon[0] - 1, bon[1]]];
  const noms = melanger(["P", "R", "S", "T"]);
  return { M, bon: noms[0], fig: grille({ segments: centre ? [] : [[7, 0, 7, 8, COULEURS.vert]], points: [["M", ...M], ...P.map((p, i) => [noms[i], ...p]), ...(centre ? [["O", 7, 4]] : [["(d)", 7, 0.2]])] }) };
}
const FIGURES = [["un carré", 4, true], ["un rectangle non carré", 2, true], ["un losange non carré", 2, true], ["un triangle équilatéral", 3, false], ["un triangle isocèle non équilatéral", 1, false], ["un parallélogramme quelconque (ni rectangle ni losange)", 0, true]];

const automatismes = [
  () => { const { M, bon, fig } = imageDePoint(false), n = ["P", "R", "S", "T"]; return q(`Quel est le symétrique de $M$ par rapport à la droite verte ${D} ?${fig}`, qcm(n.map((x) => `$${x}$`), n.indexOf(bon)), "axiale", `$M$ est à $${7 - M[0]}$ carreaux de la droite : son symétrique est à la même distance, de l'autre côté, sur la même ligne horizontale. C'est $${bon}$.`); },
  () => { const { bon, fig } = imageDePoint(true), n = ["P", "R", "S", "T"]; return q(`Quelle est l'image de $M$ par le demi-tour de centre ${O} ?${fig}`, qcm(n.map((x) => `$${x}$`), n.indexOf(bon)), "centrale", `$O$ doit être le milieu du segment qui joint $M$ à son image : c'est $${bon}$.`); },
  () => {
    const t = choix([true, false]);
    return q(t ? "$M'$ est le symétrique de $M$ par rapport à la droite $(d)$. La droite $(d)$ est alors, pour le segment $[MM']$ :" : "$M'$ est l'image de $M$ par le demi-tour de centre $O$. Le point $O$ est alors, pour le segment $[MM']$ :", t ? qcmMelange("la médiatrice", "une médiane", "une parallèle") : qcmMelange("le milieu", "une extrémité", "un point quelconque"), t ? "axiale" : "centrale", t ? "$(d)$ coupe $[MM']$ en son milieu et lui est perpendiculaire." : "$O$ est sur $[MM']$ et $OM = OM'$.");
  },
  () => {
    const a = entier(2, 12), t = choix([0, 1, 2]), m = entier(20, 85), s = choix(["une symétrie axiale", "un demi-tour"]);
    return q([`$AB = ${a}$ cm. $A'$ et $B'$ sont les images de $A$ et $B$ par ${s}. Combien mesure $[A'B']$, en cm ?`, `$\\widehat{ABC} = ${m}^\\circ$. Quelle est la mesure, en degrés, de l'image de cet angle par ${s} ?`, `Un triangle a une aire de $${a}$ cm². Quelle est l'aire, en cm², de son image par ${s} ?`][t], valeur([a, m, a][t]), "conserver", ["Une symétrie conserve les longueurs.", "Une symétrie conserve les mesures d'angles.", "Une symétrie conserve les aires."][t]);
  },
  () => { const [f, n] = choix(FIGURES); return q(`Combien d'axes de symétrie possède ${f} ?`, valeur(n), "figure", n ? `On en compte $${n}$.` : "Aucun : quand on plie le long d'une diagonale ou d'une médiane, les parties ne se superposent pas."); },
  () => { const [f, , c] = choix(FIGURES); return q(`${f[0].toUpperCase() + f.slice(1)} possède-t-il un centre de symétrie ?`, ouiNon(c), "figure", c ? "C'est le point d'intersection de ses diagonales." : "Un demi-tour ne le superpose pas à lui-même."); },
  () => {
    const [l, axe, c] = choix([["H", true, true], ["N", false, true], ["A", true, false], ["F", false, false], ["S", false, true], ["Z", false, true], ["T", true, false], ["X", true, true], ["R", false, false]]);
    const t = choix([true, false]);
    return q(`La lettre majuscule **${l}** (en caractère bâton) a-t-elle ${t ? "au moins un axe" : "un centre"} de symétrie ?`, ouiNon(t ? axe : c), "figure", t ? (axe ? "On peut la plier pour superposer ses deux moitiés." : "Aucun pliage ne superpose ses deux moitiés.") : (c ? "Un demi-tour la laisse inchangée." : "Après un demi-tour, elle apparaît tête en bas."));
  },
  () => {
    const x = entier(-6, 6), c = entier(-4, 6);
    return q(`Sur une droite graduée, $A$ a pour abscisse $${x}$ et $O$ a pour abscisse $${c}$. Quelle est l'abscisse de l'image de $A$ par le demi-tour de centre $O$ ?`, valeur(2 * c - x), "centrale", `De $A$ à $O$, on ajoute $${c - x}$. On refait le même déplacement à partir de $O$ : $${2 * c - x}$.`);
  },
  () => q("$ABCD$ est un parallélogramme de centre $O$. Quelle est l'image du segment $[AB]$ par le demi-tour de centre $O$ ?", qcmMelange("$[CD]$", "$[BC]$", "$[AD]$", "$[AC]$"), "demontrer", "$O$ est le milieu de $[AC]$ et de $[BD]$ : $A$ a pour image $C$ et $B$ a pour image $D$."),
  () => {
    const [e, v, c, k] = choix([
      ["L'image d'une droite par un demi-tour est une droite parallèle.", true, "C'est une propriété du demi-tour.", "conserver"],
      ["L'image d'une droite par une symétrie axiale lui est toujours parallèle.", false, "Si la droite coupe l'axe sans lui être perpendiculaire, les deux droites se coupent sur l'axe.", "conserver"],
      ["Un point situé sur l'axe d'une symétrie axiale est sa propre image.", true, "Sa distance à l'axe est nulle.", "axiale"],
      ["Le centre d'un demi-tour est le seul point qui ne bouge pas.", true, "Tout autre point tourne autour du centre.", "centrale"],
      ["Une symétrie axiale peut changer la longueur d'un segment.", false, "Elle conserve les longueurs.", "conserver"],
      ["Un cercle a une infinité d'axes de symétrie.", true, "Toute droite passant par son centre est un axe.", "figure"],
      ["Si $O$ est le milieu de $[MM']$ et de $[NN']$, alors $MN = M'N'$.", true, "$[M'N']$ est l'image de $[MN]$ par le demi-tour de centre $O$.", "demontrer"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const TRI = [[1, 1], [4, 2], [2, 4]];
const exercices = [
  exo(1, "Images et mesures", () => {
    const a = entier(4, 9), b = entier(4, 9), m = entier(35, 80), s = choix(["la symétrie d'axe $(d)$", "le demi-tour de centre $O$"]);
    return [`Le triangle $ABC$ vérifie $AB = ${a}$ cm, $BC = ${b}$ cm et $\\widehat{ABC} = ${m}^\\circ$. $A'B'C'$ est son image par ${s}.`, [
      q("Combien mesure $[A'B']$, en cm ?", valeur(a), "conserver", `$A'B' = AB = ${a}$ cm.`),
      q("Combien mesure $[C'B']$, en cm ?", valeur(b), "conserver", `$C'B' = CB = ${b}$ cm.`),
      q("Combien mesure l'angle $\\widehat{A'B'C'}$, en degrés ?", valeur(m), "conserver", `$\\widehat{A'B'C'} = \\widehat{ABC} = ${m}^\\circ$.`),
    ]];
  }),
  exo(1, "Axes et centres", () => {
    const [f, g] = melanger(FIGURES);
    return ["Répondre pour chaque figure.", [
      q(`Nombre d'axes de symétrie : ${f[0]}.`, valeur(f[1]), "figure", `Il y en a $${f[1]}$.`),
      q(`${f[0][0].toUpperCase() + f[0].slice(1)} a-t-il un centre de symétrie ?`, ouiNon(f[2]), "figure", f[2] ? "Oui, le point d'intersection de ses diagonales." : "Non."),
      q(`Nombre d'axes de symétrie : ${g[0]}.`, valeur(g[1]), "figure", `Il y en a $${g[1]}$.`),
    ]];
  }),
  exo(2, "Quelle transformation ?", () => {
    const h = choix([0, 2]), c = choix([true, false]), P = TRI.map(([x, y]) => [x + 1, y + h]), im = P.map(([x, y]) => (c ? [14 - x, 8 - y] : [14 - x, y]));
    return [`Le triangle bleu $ABC$ a pour image le triangle rouge.${grille({ polygones: [P], images: [im], points: [...P.map((p, i) => ["ABC"[i], ...p]), ...im.map((p, i) => ["A'B'C'".match(/.'/g)[i], ...p])] })}`, [
      q("Quelle est la transformation ?", qcm(["une symétrie axiale", "un demi-tour"], c ? 1 : 0), "reconnaitre", c ? "Les segments $[AA']$, $[BB']$ et $[CC']$ ont le même milieu." : "Les segments $[AA']$, $[BB']$ et $[CC']$ ont la même médiatrice."),
      q("Combien de carreaux sépare $A$ de l'axe ou de la verticale du centre ?", valeur(7 - P[0][0]), "reconnaitre", `$A$ et $A'$ sont écartés de $${im[0][0] - P[0][0]}$ carreaux à l'horizontale : la moitié est $${7 - P[0][0]}$.`),
      q("Que peut-on dire des aires des deux triangles ?", qcmMelange("Elles sont égales.", "Celle de l'image est plus grande.", "Celle de l'image est plus petite."), "conserver", "Une symétrie conserve les aires."),
    ]];
  }),
  exo(2, "Sur une droite graduée", () => {
    const a = entier(-5, 0), b = entier(1, 4), c = entier(5, 8);
    return [`Sur une droite graduée, $A$, $B$ et $O$ ont pour abscisses $${a}$, $${b}$ et $${c}$. $A'$ et $B'$ sont leurs images par le demi-tour de centre $O$.`, [
      q("Abscisse de $A'$ :", valeur(2 * c - a), "centrale", `$${c} - ${a < 0 ? `(${a})` : a} = ${c - a}$, puis $${c} + ${c - a} = ${2 * c - a}$.`),
      q("Abscisse de $B'$ :", valeur(2 * c - b), "centrale", `$${c} - ${b} = ${c - b}$, puis $${c} + ${c - b} = ${2 * c - b}$.`),
      q("Longueur $A'B'$, en unités :", valeur(b - a), "conserver", `$A'B' = AB = ${b - a}$.`),
    ]];
  }),
  exo(3, "Nature d'un quadrilatère", () => {
    const r = entier(3, 9), eg = choix([true, false]), s = eg ? r : r + entier(1, 3);
    return [`$A$, $B$ et $O$ ne sont pas alignés, $OA = ${r}$ cm et $OB = ${s}$ cm. $C$ et $D$ sont les images de $A$ et $B$ par le demi-tour de centre $O$.`, [
      q("Combien mesure $[AC]$, en cm ?", valeur(2 * r), "centrale", `$O$ est le milieu de $[AC]$ : $AC = 2 \\times ${r} = ${2 * r}$ cm.`),
      q("Combien mesure $[BD]$, en cm ?", valeur(2 * s), "centrale", `$BD = 2 \\times ${s} = ${2 * s}$ cm.`),
      q("Que peut-on affirmer pour $ABCD$ ?", qcm(["C'est un rectangle.", "C'est un parallélogramme, mais pas un rectangle.", "Ce n'est pas un parallélogramme."], eg ? 0 : 1), "demontrer", eg ? "Ses diagonales ont le même milieu et la même longueur." : "Ses diagonales ont le même milieu, mais des longueurs différentes."),
    ]];
  }),
  exo(3, "Démontrer un parallélisme", () => {
    const a = entier(4, 12), b = entier(4, 12);
    return [`$ABC$ est un triangle avec $AB = ${a}$ cm et $AC = ${b}$ cm. $I$ est le milieu de $[BC]$ et $D$ est l'image de $A$ par le demi-tour de centre $I$.`, [
      q("Quelle est l'image de $B$ par ce demi-tour ?", qcmMelange("$C$", "$A$", "$D$", "$I$"), "centrale", "$I$ est le milieu de $[BC]$."),
      q("Quelle droite est parallèle à $(AB)$ ?", qcmMelange("$(CD)$", "$(BD)$", "$(AC)$", "$(AD)$"), "demontrer", "L'image de $(AB)$ est $(DC)$, et un demi-tour transforme une droite en une droite parallèle."),
      q("Combien mesure $[BD]$, en cm ?", valeur(b), "demontrer", `$[BD]$ est l'image de $[CA]$ : $BD = CA = ${b}$ cm.`),
    ]];
  }),
  exo(4, "Deux demi-tours de suite", () => {
    const o = entier(-2, 2), p = o + entier(3, 6), x = entier(-9, -4), y = entier(3, 9), d = 2 * (p - o);
    return [`Sur une droite graduée, $O$ a pour abscisse $${o}$ et $P$ a pour abscisse $${p}$. On applique à un point le demi-tour de centre $O$, puis celui de centre $P$.`, [
      q(`Un point a pour abscisse $${x}$. Quelle est son abscisse après le premier demi-tour ?`, valeur(2 * o - x), "centrale", `L'écart avec $O$ est $${o - x}$ : on arrive à $${2 * o - x}$.`),
      q("Et après le second ?", valeur(x + d), "centrale", `On part de $${2 * o - x}$ et l'on obtient $${x + d}$.`),
      q("De combien l'abscisse a-t-elle augmenté en tout ?", valeur(d), "reconnaitre", `C'est le double de la distance $OP = ${p - o}$.`),
      q(`Un autre point a pour abscisse $${y}$. Quelle est son abscisse après les deux demi-tours ?`, valeur(y + d), "reconnaitre", `Tous les points avancent de $${d}$ : $${y} + ${d} = ${y + d}$. C'est une translation.`),
    ]];
  }),
  exo(4, "Le plus court chemin", () => {
    const [a, b, L] = choix([[1, 2, 4], [1, 3, 3], [2, 4, 8], [2, 3, 12], [3, 5, 6], [1, 4, 12]]), h = a + b, c = Math.sqrt(h * h + L * L);
    return [`Deux maisons $A$ et $B$ sont du même côté d'une rivière droite, à $${a}$ km et $${b}$ km de la rive. On va de $A$ à $B$ en passant par un point $M$ de la rive. $B'$ est le symétrique de $B$ par rapport à la rive.`, [
      q("À quelle distance de la rive se trouve $B'$, en km ?", valeur(b), "axiale", "Une symétrie axiale conserve les distances à l'axe."),
      q("Quelle longueur est toujours égale à $MB$ ?", qcmMelange("$MB'$", "$MA$", "$AB$", "$BB'$"), "axiale", "$M$ est sur la médiatrice de $[BB']$."),
      q("Le trajet est le plus court quand $M$ est :", qcmMelange("sur le segment $[AB']$", "en face de $A$", "en face de $B$"), "demontrer", "$AM + MB = AM + MB'$ est minimal quand $A$, $M$ et $B'$ sont alignés."),
      ...(Number.isInteger(c) ? [q(`On donne $AB' = ${c}$ km. Quelle est la longueur du plus court trajet, en km ?`, valeur(c), "demontrer", `Elle est égale à $AB' = ${c}$ km.`)] : []),
    ]];
  }),
  exo(5, "Partager un parallélogramme", () => {
    const A = 2 * entier(10, 30), m = entier(2, 5), n = entier(6, 9);
    return [`$ABCD$ est un parallélogramme de centre $O$ et d'aire $${A}$ cm², avec $AB = ${m + n}$ cm. Une droite passant par $O$ coupe $[AB]$ en $M$ et $[CD]$ en $N$, avec $AM = ${m}$ cm.`, [
      q("Quelle est l'image de $M$ par le demi-tour de centre $O$ ?", qcmMelange("$N$", "$B$", "$C$", "$D$"), "demontrer", "L'image de $M$ est sur $(CD)$, image de $(AB)$, et sur la droite $(MO)$, qui est sa propre image."),
      q("Combien mesure $[CN]$, en cm ?", valeur(m), "conserver", `$[CN]$ est l'image de $[AM]$ : $CN = ${m}$ cm.`),
      q("Combien mesure $[DN]$, en cm ?", valeur(n), "conserver", `$DN = DC - CN = ${m + n} - ${m} = ${n}$ cm.`),
      q("Quelle est l'aire du quadrilatère $AMND$, en cm² ?", valeur(A / 2), "demontrer", `Son image est $CNMB$ : les deux parties ont la même aire, $${A} \\div 2 = ${A / 2}$ cm².`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
