// Banque d'exercices interactifs : Cinquième, Transformations (demi-tour, symétrie axiale).
import { entier, choix, melanger, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, repere, COULEURS } from "../college-maths.js";

const competences = {
  axiale: comp("Rappel : la symétrie axiale", "1. Rappel : la symétrie axiale"),
  centrale: comp("Le demi-tour ou symétrie centrale", "2. Le demi-tour ou symétrie centrale"),
  construire: fiche("Construire l'image d'un point par un demi-tour", "Construire l'image d'un point par un demi-tour"),
  conserver: comp("Propriétés du demi-tour", "3. Propriétés du demi-tour"),
  figure: comp("Centre et axes de symétrie d'une figure", "4. Centre et axes de symétrie d'une figure"),
  distinguer: fiche("Distinguer symétrie axiale et demi-tour", "Distinguer symétrie axiale et demi-tour"),
  demontrer: fiche("Démontrer avec un demi-tour", "Démontrer avec un demi-tour"),
};
const grille = (o) => repere({ x: [0, 14], y: [0, 8], axes: false, alt: "Figure sur quadrillage", ...o });
const LET = ["E", "F", "G", "H"];
// M, son image par demi-tour de centre O(7 ; 4) ou par symétrie d'axe vertical x = 7, et trois leurres
function image(centre) {
  const M = [entier(2, 5), choix([1, 2, 6, 7])], bon = centre ? [14 - M[0], 8 - M[1]] : [14 - M[0], M[1]];
  const P = [bon, centre ? [14 - M[0], M[1]] : [14 - M[0], 8 - M[1]], [M[0], 8 - M[1]], [bon[0] - 1, bon[1]]], n = melanger(LET);
  return { M, bon: n[0], fig: grille({ segments: centre ? [] : [[7, 0, 7, 8, COULEURS.vert]], points: [["M", ...M], ...P.map((p, i) => [n[i], ...p]), ...(centre ? [["O", 7, 4]] : [["(d)", 7, 0.2]])] }) };
}
const FIG = [["un carré", 4, true], ["un rectangle non carré", 2, true], ["un losange non carré", 2, true], ["un triangle équilatéral", 3, false], ["un triangle isocèle non équilatéral", 1, false]];
const maj = (s) => s[0].toUpperCase() + s.slice(1);
const dep = (x, y) => `$${Math.abs(x)}$ carreau${Math.abs(x) > 1 ? "x" : ""} vers la ${x > 0 ? "droite" : "gauche"} et $${Math.abs(y)}$ vers le ${y > 0 ? "haut" : "bas"}`;

const automatismes = [
  () => { const { M, bon, fig } = image(true); return q(`Quelle est l'image de $M$ par le demi-tour de centre $O$ ?${fig}`, qcm(LET.map((x) => `$${x}$`), LET.indexOf(bon)), "construire", `De $M$ à $O$ : ${dep(7 - M[0], 4 - M[1])}. On refait ce déplacement à partir de $O$ et on arrive en $${bon}$.`); },
  () => { const { M, bon, fig } = image(false); return q(`Quel est le symétrique de $M$ par rapport à la droite verte $(d)$ ?${fig}`, qcm(LET.map((x) => `$${x}$`), LET.indexOf(bon)), "axiale", `$M$ est à $${7 - M[0]}$ carreaux de la droite. Son symétrique est à la même distance de l'autre côté : $${bon}$.`); },
  () => { const a = entier(2, 12); return choix([true, false]) ? q(`$M'$ est l'image de $M$ par le demi-tour de centre $O$ et $OM = ${a}$ cm. Combien mesure $[MM']$, en cm ?`, valeur(2 * a), "centrale", `$O$ est le milieu de $[MM']$ : $2 \\times ${a} = ${2 * a}$.`) : q(`$M'$ est l'image de $M$ par le demi-tour de centre $O$ et $MM' = ${a}$ cm. Combien mesure $[OM]$, en cm ?`, valeur(a / 2), "centrale", `$O$ est le milieu de $[MM']$ : $${a} \\div 2$.`); },
  () => { const a = entier(2, 15), m = entier(20, 160), t = choix([0, 1, 2]); return q([`$AB = ${a}$ cm. $A'$ et $B'$ sont les images de $A$ et $B$ par un demi-tour. Combien mesure $[A'B']$, en cm ?`, `$\\widehat{ABC} = ${m}^\\circ$. Combien mesure l'image de cet angle par un demi-tour, en degrés ?`, `Un triangle a une aire de $${a}$ cm². Quelle est l'aire de son image par un demi-tour, en cm² ?`][t], valeur([a, m, a][t]), "conserver", `Le demi-tour conserve les ${["longueurs", "mesures d'angles", "aires"][t]}.`); },
  () => q("Quelle est la position d'une droite et de son image par un demi-tour ?", qcmMelange("Elles sont parallèles.", "Elles sont perpendiculaires.", "Elles se coupent toujours au centre."), "conserver", "L'image d'une droite par un demi-tour lui est parallèle (ou confondue avec elle si elle passe par le centre)."),
  () => { const [f, n] = choix(FIG); return q(`Combien d'axes de symétrie possède ${f} ?`, valeur(n), "figure", `Il en possède $${n}$.`); },
  () => { const [f, , c] = choix([...FIG, ["un parallélogramme", 0, true]]); return q(`${maj(f)} a-t-il un centre de symétrie ?`, ouiNon(c), "figure", c ? "C'est le point d'intersection de ses diagonales." : "Un demi-tour ne le superpose pas à lui-même."); },
  () => { const [l, axe, c] = choix([["H", 1, 1], ["N", 0, 1], ["A", 1, 0], ["F", 0, 0], ["S", 0, 1], ["Z", 0, 1], ["T", 1, 0], ["X", 1, 1], ["E", 1, 0], ["L", 0, 0]]), t = choix([true, false]); return q(`La lettre majuscule **${l}** (en caractère bâton) a-t-elle ${t ? "au moins un axe" : "un centre"} de symétrie ?`, ouiNon(t ? axe : c), "figure", t ? (axe ? "On peut la plier pour superposer ses deux moitiés." : "Aucun pliage ne superpose ses deux moitiés.") : c ? "Un demi-tour la laisse inchangée." : "Après un demi-tour, elle apparaît tête en bas."); },
  () => { const x = entier(-6, 6), c = entier(-4, 6); return q(`Sur une droite graduée, $A$ a pour abscisse $${x}$ et $O$ a pour abscisse $${c}$. Quelle est l'abscisse de l'image de $A$ par le demi-tour de centre $O$ ?`, valeur(2 * c - x), "construire", x === c ? "$A$ et $O$ sont confondus : le centre est sa propre image." : `De $A$ à $O$, on ${c > x ? "avance" : "recule"} de $${Math.abs(c - x)}$. On recommence à partir de $O$ : $${2 * c - x}$.`); },
  () => { const t = choix([true, false]); return q(t ? "Les segments $[AA']$ et $[BB']$ ont le même milieu $I$. Quelle transformation envoie $A$ sur $A'$ et $B$ sur $B'$ ?" : "La droite $(d)$ est la médiatrice de $[AA']$ et de $[BB']$. Quelle transformation envoie $A$ sur $A'$ et $B$ sur $B'$ ?", qcmMelange(...(t ? ["le demi-tour de centre $I$", "une symétrie axiale d'axe $(AB)$"] : ["la symétrie d'axe $(d)$", "un demi-tour dont le centre est sur $(d)$"])), "distinguer", t ? "Même milieu : c'est un demi-tour." : "Même médiatrice : c'est une symétrie axiale."); },
  () => q("$O$ est le milieu de $[AC]$ et de $[BD]$. Quelle est l'image du segment $[AB]$ par le demi-tour de centre $O$ ?", qcmMelange("$[CD]$", "$[BC]$", "$[AD]$", "$[AC]$"), "demontrer", "$A$ a pour image $C$ et $B$ a pour image $D$."),
  () => {
    const [e, v, c, k] = choix([
      ["Le centre d'un demi-tour est sa propre image.", true, "C'est le seul point qui ne bouge pas.", "centrale"],
      ["Un demi-tour est une rotation de $90^\\circ$.", false, "C'est une rotation de $180^\\circ$.", "centrale"],
      ["Un demi-tour agrandit les figures.", false, "Il conserve les longueurs et les aires.", "conserver"],
      ["L'image d'un cercle par un demi-tour est un cercle de même rayon.", true, "Le demi-tour conserve les longueurs.", "conserver"],
      ["Une droite et son image par une symétrie axiale sont toujours parallèles.", false, "En général, elles se coupent sur l'axe.", "conserver"],
      ["Un cercle a une infinité d'axes de symétrie.", true, "Toute droite passant par son centre est un axe.", "figure"],
      ["Une figure qui a deux axes de symétrie perpendiculaires a un centre de symétrie.", true, "C'est le point d'intersection des deux axes, comme pour le rectangle.", "figure"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const TRI = [[1, 1], [4, 2], [2, 4]];
const exercices = [
  exo(1, "Images et mesures", () => {
    const a = entier(4, 9), b = entier(4, 9), m = entier(35, 80);
    return [`Le triangle $ABC$ vérifie $AB = ${a}$ cm, $BC = ${b}$ cm et $\\widehat{ABC} = ${m}^\\circ$. $A'B'C'$ est son image par le demi-tour de centre $O$.`, [
      q("Combien mesure $[A'B']$, en cm ?", valeur(a), "conserver", `$A'B' = AB = ${a}$ cm.`),
      q("Combien mesure l'angle $\\widehat{A'B'C'}$, en degrés ?", valeur(m), "conserver", `$\\widehat{A'B'C'} = \\widehat{ABC} = ${m}^\\circ$.`),
      q("Quelle droite est parallèle à $(BC)$ ?", qcmMelange("$(B'C')$", "$(BB')$", "$(CC')$", "$(A'B')$"), "conserver", "L'image d'une droite par un demi-tour lui est parallèle."),
    ]];
  }),
  exo(1, "Milieu et demi-tour", () => {
    const a = entier(3, 9), b = entier(3, 9);
    return [`$O$ est un point tel que $OA = ${a}$ cm et $OB = ${b}$ cm. $A'$ et $B'$ sont les images de $A$ et $B$ par le demi-tour de centre $O$.`, [
      q("Combien mesure $[OA']$, en cm ?", valeur(a), "centrale", "$O$ est le milieu de $[AA']$."),
      q("Combien mesure $[BB']$, en cm ?", valeur(2 * b), "centrale", `$2 \\times ${b} = ${2 * b}$.`),
      q("Quelle est l'image de $A'$ par ce demi-tour ?", qcmMelange("$A$", "$O$", "$B$", "$B'$"), "centrale", "$O$ est aussi le milieu de $[A'A]$."),
    ]];
  }),
  exo(2, "Compter les carreaux", () => {
    const M = [entier(1, 5), entier(5, 7)], N = [entier(3, 6), entier(1, 3)];
    return [`On veut construire les images de $M$ et $N$ par le demi-tour de centre $O$.${grille({ points: [["M", ...M], ["N", ...N], ["O", 7, 4]] })}`, [
      q("De $M$ à $O$, de combien de carreaux se déplace-t-on vers la droite ?", valeur(7 - M[0]), "construire", `$${7 - M[0]}$ carreaux.`),
      q("De $M$ à son image $M'$, de combien de carreaux se déplace-t-on en tout vers la droite ?", valeur(14 - 2 * M[0]), "construire", `On fait deux fois le même déplacement : $2 \\times ${7 - M[0]} = ${14 - 2 * M[0]}$.`),
      q("De $O$ à l'image $N'$ de $N$, de combien de carreaux se déplace-t-on vers le haut ?", valeur(4 - N[1]), "construire", `C'est le même déplacement que de $N$ à $O$ : $${4 - N[1]}$.`),
    ]];
  }),
  exo(2, "Quelle transformation ?", () => {
    const h = choix([0, 2]), c = choix([true, false]), P = TRI.map(([x, y]) => [x + 1, y + h]), im = P.map(([x, y]) => (c ? [14 - x, 8 - y] : [14 - x, y]));
    return [`Le triangle bleu $ABC$ a pour image le triangle rouge.${grille({ polygones: [P], images: [im], points: [...P.map((p, i) => ["ABC"[i], ...p]), ...im.map((p, i) => ["ABC"[i] + "'", ...p])] })}`, [
      q("Quelle est la transformation ?", qcm(["une symétrie axiale", "un demi-tour"], c ? 1 : 0), "distinguer", c ? "Les segments $[AA']$, $[BB']$ et $[CC']$ ont le même milieu." : "Les segments $[AA']$, $[BB']$ et $[CC']$ ont la même médiatrice, verticale."),
      q("Que peut-on dire de $(AB)$ et $(A'B')$ ?", qcm(["Elles sont parallèles.", "Elles ne sont pas parallèles."], c ? 0 : 1), "conserver", c ? "Un demi-tour transforme une droite en une droite parallèle." : "Une symétrie axiale ne conserve pas la direction, en général."),
      q("Que peut-on dire des aires des deux triangles ?", qcmMelange("Elles sont égales.", "Celle de l'image est plus grande.", "Celle de l'image est plus petite."), "conserver", "Une symétrie conserve les aires."),
    ]];
  }),
  exo(2, "Axes et centres", () => {
    const [f, g] = melanger(FIG);
    return ["Répondre pour chaque figure.", [
      q(`Nombre d'axes de symétrie : ${f[0]}.`, valeur(f[1]), "figure", `Il y en a $${f[1]}$.`),
      q(`${maj(f[0])} a-t-il un centre de symétrie ?`, ouiNon(f[2]), "figure", f[2] ? "Oui, le point d'intersection de ses diagonales." : "Non."),
      q(`${maj(g[0])} a-t-il un centre de symétrie ?`, ouiNon(g[2]), "figure", g[2] ? "Oui, le point d'intersection de ses diagonales." : "Non."),
    ]];
  }),
  exo(3, "Sur une droite graduée", () => {
    const a = entier(-5, 0), b = entier(1, 4), c = entier(5, 8), d = entier(-6, -1), m = entier(2, 5);
    return [`Sur une droite graduée, $A$, $B$ et $O$ ont pour abscisses $${a}$, $${b}$ et $${c}$. $A'$ et $B'$ sont leurs images par le demi-tour de centre $O$.`, [
      q("Abscisse de $A'$ :", valeur(2 * c - a), "construire", `De $A$ à $O$, on avance de $${c - a}$ : $${c} + ${c - a} = ${2 * c - a}$.`),
      q("Abscisse de $B'$ :", valeur(2 * c - b), "construire", `$${c} + ${c - b} = ${2 * c - b}$.`),
      q("Longueur $A'B'$, en unités :", valeur(b - a), "conserver", `$A'B' = AB = ${b - a}$.`),
      q(`Un autre demi-tour envoie le point d'abscisse $${d}$ sur le point d'abscisse $${d + 2 * m}$. Quelle est l'abscisse de son centre ?`, valeur(d + m), "centrale", `Le centre est le milieu : $${d} + ${m} = ${d + m}$.`),
    ]];
  }),
  exo(3, "Démontrer un parallélisme", () => {
    const a = entier(4, 12), b = entier(4, 12);
    return [`$ABC$ est un triangle avec $AB = ${a}$ cm et $BC = ${b}$ cm. $I$ est le milieu de $[AC]$ et $D$ est l'image de $B$ par le demi-tour de centre $I$.`, [
      q("Quelle est l'image de $A$ par ce demi-tour ?", qcmMelange("$C$", "$B$", "$D$", "$I$"), "demontrer", "$I$ est le milieu de $[AC]$."),
      q("Quelle droite est parallèle à $(AB)$ ?", qcmMelange("$(CD)$", "$(AD)$", "$(BC)$", "$(BD)$"), "demontrer", "L'image de $(AB)$ est $(CD)$."),
      q("Combien mesure $[CD]$, en cm ?", valeur(a), "demontrer", `$[CD]$ est l'image de $[AB]$ : $${a}$ cm.`),
      q("Combien mesure $[AD]$, en cm ?", valeur(b), "demontrer", `$[AD]$ est l'image de $[CB]$ : $${b}$ cm.`),
    ]];
  }),
  exo(4, "Deux cercles", () => {
    const r = entier(2, 6), d = r + entier(1, 5);
    return [`Un cercle a pour centre $A$ et pour rayon $${r}$ cm. $O$ est un point tel que $OA = ${d}$ cm. On note $A'$ le centre de l'image du cercle par le demi-tour de centre $O$.`, [
      q("Quel est le rayon du cercle image, en cm ?", valeur(r), "conserver", "Le demi-tour conserve les longueurs."),
      q("Combien mesure $[AA']$, en cm ?", valeur(2 * d), "centrale", `$2 \\times ${d} = ${2 * d}$.`),
      q("Les deux cercles se coupent-ils ?", ouiNon(false), "demontrer", `La somme des rayons, $${2 * r}$ cm, est inférieure à $AA' = ${2 * d}$ cm.`),
      q("Quelle devrait être la longueur $OA$, en cm, pour que les deux cercles se touchent en un seul point ?", valeur(r), "demontrer", `Il faut $AA' = ${2 * r}$, donc $OA = ${r}$.`),
    ]];
  }),
  exo(4, "Triangle rectangle et demi-tour", () => {
    const [a, b, c] = choix([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]);
    return [`$ABC$ est rectangle en $A$ avec $AB = ${a}$ cm, $AC = ${b}$ cm et $BC = ${c}$ cm. $I$ est le milieu de $[BC]$ et $D$ est l'image de $A$ par le demi-tour de centre $I$.`, [
      q("Combien mesure l'angle $\\widehat{BDC}$, en degrés ?", valeur(90), "conserver", "C'est l'image de l'angle droit $\\widehat{CAB}$."),
      q("Combien mesure $[BD]$, en cm ?", valeur(b), "demontrer", `$[BD]$ est l'image de $[CA]$ : $${b}$ cm.`),
      q("Quelle est l'aire du quadrilatère $ABDC$, en cm² ?", valeur(a * b), "conserver", `Il est formé du triangle $ABC$ et de son image, de même aire : $2 \\times ${(a * b) / 2} = ${a * b}$.`),
    ]];
  }),
  exo(5, "Deux demi-tours de suite", () => {
    const o = entier(-2, 2), p = o + entier(3, 6), x = entier(-9, -4), y = entier(3, 9), d = 2 * (p - o);
    return [`Sur une droite graduée, $O$ a pour abscisse $${o}$ et $P$ a pour abscisse $${p}$. On applique à un point le demi-tour de centre $O$, puis celui de centre $P$.`, [
      q(`Un point a pour abscisse $${x}$. Quelle est son abscisse après le premier demi-tour ?`, valeur(2 * o - x), "construire", `L'écart avec $O$ est $${o - x}$ : on arrive à $${2 * o - x}$.`),
      q("Et après le second ?", valeur(x + d), "construire", `On part de $${2 * o - x}$ et l'on obtient $${x + d}$.`),
      q("De combien l'abscisse a-t-elle augmenté en tout ?", valeur(d), "demontrer", `C'est le double de la distance $OP = ${p - o}$.`),
      q(`Un autre point a pour abscisse $${y}$. Quelle est son abscisse après les deux demi-tours ?`, valeur(y + d), "demontrer", `Tous les points avancent de $${d}$ : $${y} + ${d} = ${y + d}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
