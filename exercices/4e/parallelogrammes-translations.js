// Banque d'exercices interactifs : Quatrième, Parallélogrammes et translations.
import { entier, entierNonNul, choix, melanger, nb, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, repere, schema } from "../college-maths.js";

const competences = {
  parallelogramme: comp("Propriétés du parallélogramme", "1. Rappels sur les parallélogrammes"),
  demontrer: fiche("Démontrer qu'un quadrilatère est un parallélogramme", "Démontrer qu'un quadrilatère est un parallélogramme"),
  image: fiche("Construire l'image d'un point par une translation", "Construire l'image d'un point par une translation"),
  lien: comp("Translation et parallélogramme", "3. Translation et parallélogramme"),
  conserver: fiche("Utiliser la conservation", "Utiliser la conservation"),
  angles: comp("Translation et angles", "5. Translation et angles"),
  frise: comp("Frises et pavages", "6. Frises et pavages"),
  reconnaitre: fiche("Reconnaître une translation", "Reconnaître une translation"),
};
const $ = (t) => `$${t}$`;
const grille = (o) => repere({ x: [0, 14], y: [0, 8], axes: false, alt: "Figure sur quadrillage", ...o });
const plus = (a, b) => [a[0] + b[0], a[1] + b[1]];
const car = (n) => `$${n}$ carreau${n > 1 ? "x" : ""}`;
const decrire = ([x, y]) => `${car(Math.abs(x))} vers la ${x > 0 ? "droite" : "gauche"} et ${car(Math.abs(y))} vers le ${y > 0 ? "haut" : "bas"}`;
// Translation qui transforme A en B, point M et quatre propositions (la bonne et trois erreurs de sens)
function imageDePoint() {
  const u = [choix([-3, -2, 2, 3]), choix([-2, -1, 1, 2])], A = [u[0] > 0 ? 1 : 4, u[1] > 0 ? 1 : 3], M = [9, 4];
  const P = [plus(M, u), plus(M, [-u[0], -u[1]]), plus(M, [u[0], -u[1]]), plus(M, [-u[0], u[1]])], noms = melanger(["P", "R", "S", "T"]), ordre = [...noms].sort();
  return { u, bon: noms[0], rep: qcm(ordre.map($), ordre.indexOf(noms[0])), fig: grille({ vecteurs: [{ de: A, vers: plus(A, u) }], points: [["A", ...A], ["B", ...plus(A, u)], ["M", ...M], ...P.map((p, i) => [noms[i], ...p])] }) };
}
// Pavage : six parallélogrammes identiques, sommets nommés ligne par ligne
const PAVE = ["ABCD", "EFGH", "IJKL"];
const pavage = () => {
  const pts = {}, seg = [];
  PAVE.forEach((l, i) => [...l].forEach((n, j) => { pts[n] = [60 + j * 80 - i * 24, i * 62]; if (j) seg.push(l[j - 1] + n); if (i) seg.push(PAVE[i - 1][j] + n); }));
  return schema({ points: pts, segments: seg, noms: false, textes: Object.entries(pts).map(([n, [x, y]]) => [x - 7, y - 7, n]), alt: "Pavage formé de six parallélogrammes identiques" });
};
// Frise : le motif se répète tous les p carreaux
const frise = (p, d) => grille({ x: [0, 16], y: [0, 4], polygones: [0, 1, 2, 3].map((k) => [[d + k * p, 1], [d + k * p + p - 1, 1], [d + k * p, 3]]).filter((m) => m[1][0] <= 16) });

const automatismes = [
  () => { const { u, bon, rep, fig } = imageDePoint(); return q(`Quelle est l'image de $M$ par la translation qui transforme $A$ en $B$ ?${fig}`, rep, "image", `De $A$ à $B$ : ${decrire(u)}. Le même déplacement à partir de $M$ mène en $${bon}$.`); },
  () => {
    const [i, j] = choix([[0, 1], [1, 0], [1, 1]]), t = choix([0, 1, 2]), d = [[0, 1], [1, 0], [1, 1]][t], p = PAVE[i][j], r = PAVE[i + d[0]][j + d[1]], v = "ABCDEFGHIJKL"[4 * d[0] + d[1]];
    return q(`Tous les petits parallélogrammes sont identiques. Quelle est l'image de $${p}$ par la translation qui transforme $A$ en $${v}$ ?${pavage()}`, qcmMelange($(r), ...[[0, 1], [1, 0], [1, 1]].filter((e) => e !== d && String(e) !== String(d)).map((e) => $(PAVE[i + e[0]][j + e[1]]))), "frise", `On refait à partir de $${p}$ le déplacement de $A$ à $${v}$ : on arrive en $${r}$.`);
  },
  () => {
    const [a, b, c, d] = choix(["ABCD", "MNPQ", "EFGH", "RSTU"]);
    return q(`La translation qui transforme $${a}$ en $${b}$ transforme $${d}$ en $${c}$ (points non alignés). Quel quadrilatère est un parallélogramme ?`, qcmMelange($(a + b + c + d), $(a + b + d + c), $(a + c + b + d)), "lien", `$[${a}${b}]$ et $[${d}${c}]$ sont parallèles, de même longueur et de même sens : on tourne dans l'ordre $${a}${b}${c}${d}$.`);
  },
  () => q("$ABCD$ est un parallélogramme. Quelle est l'image de $D$ par la translation qui transforme $A$ en $B$ ?", qcmMelange("$C$", "$A$", "$B$", "un autre point"), "lien", "$(DC)$ est parallèle à $(AB)$, avec la même longueur et le même sens : $D$ a pour image $C$."),
  () => {
    const a = entier(3, 12), b = entier(3, 12), t = choix([0, 1, 2]);
    return q([`$ABCD$ est un parallélogramme avec $AB = ${a}$ cm. Combien mesure $[CD]$, en cm ?`, `$ABCD$ est un parallélogramme avec $AB = ${a}$ cm et $BC = ${b}$ cm. Quel est son périmètre, en cm ?`, `$ABCD$ est un parallélogramme de centre $O$ avec $AC = ${a}$ cm. Combien mesure $[OA]$, en cm ?`][t], valeur([a, 2 * (a + b), a / 2][t]), "parallelogramme", [`Les côtés opposés ont la même longueur : $${a}$ cm.`, `$2 \\times (${a} + ${b}) = ${2 * (a + b)}$ cm.`, `Les diagonales se coupent en leur milieu : $${a} \\div 2 = ${nb(a / 2)}$ cm.`][t]);
  },
  () => {
    const m = entier(35, 85), op = choix([true, false]);
    return q(`$ABCD$ est un parallélogramme et $\\widehat{ABC} = ${m}^\\circ$. Combien mesure $${op ? "\\widehat{CDA}" : "\\widehat{BCD}"}$, en degrés ?`, valeur(op ? m : 180 - m), "parallelogramme", op ? "Les angles opposés d'un parallélogramme sont égaux." : `Deux angles consécutifs ont pour somme $180^\\circ$ : $180 - ${m} = ${180 - m}$.`);
  },
  () => {
    const v = entier(3, 25), t = choix([0, 1, 2]);
    return q([`Une translation transforme $[EF]$ en $[E'F']$ et $EF = ${v}$ cm. Combien mesure $[E'F']$, en cm ?`, `Une figure a une aire de $${v}$ cm². Quelle est l'aire, en cm², de son image par une translation ?`, `Un angle mesure $${v + 20}^\\circ$. Combien mesure, en degrés, son image par une translation ?`][t], valeur([v, v, v + 20][t]), "conserver", `Une translation conserve les ${["longueurs", "aires", "angles"][t]}.`);
  },
  () => {
    const m = entier(25, 85), al = choix([true, false]);
    return q(`Deux droites parallèles sont coupées par une sécante. Un des angles aigus formés avec la première droite mesure $${m}^\\circ$. Combien mesure, en degrés, un angle ${al ? "alterne-interne avec lui" : "correspondant"} ?`, valeur(m), "angles", `Les droites sont parallèles, donc ces deux angles sont égaux : $${m}^\\circ$.`);
  },
  () => {
    const a = entier(35, 80), eg = choix([true, false]), b = eg ? a : a + choix([-2, -1, 1, 2]);
    return q(`Deux droites sont coupées par une sécante et forment deux angles correspondants de $${a}^\\circ$ et $${b}^\\circ$. Les deux droites sont-elles parallèles ?`, ouiNon(eg), "angles", eg ? "Les angles correspondants sont égaux, donc les droites sont parallèles." : "Si les droites étaient parallèles, les angles seraient égaux.");
  },
  () => { const p = choix([3, 4, 5]), d = entier(0, 1); return q(`Cette frise se répète. De combien de carreaux vers la droite faut-il décaler un motif pour obtenir le motif suivant ?${frise(p, d)}`, valeur(p), "frise", `On compare deux sommets qui se correspondent : ils sont écartés de $${p}$ carreaux.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Un quadrilatère dont les diagonales ont le même milieu est un parallélogramme.", true, "C'est une propriété caractéristique.", "demontrer"],
      ["Un quadrilatère qui a deux côtés opposés parallèles est toujours un parallélogramme.", false, "Un trapèze a deux côtés opposés parallèles : il manque une information.", "demontrer"],
      ["Un quadrilatère non croisé ayant deux côtés opposés parallèles et de même longueur est un parallélogramme.", true, "C'est une propriété caractéristique.", "demontrer"],
      ["Une translation transforme une droite en une droite parallèle.", true, "C'est une propriété de la translation.", "conserver"],
      ["La translation qui transforme $A$ en $B$ transforme aussi $B$ en $A$.", false, "Elle transforme $B$ en un point situé une fois plus loin.", "reconnaitre"],
      ["Une translation retourne la figure, comme un miroir.", false, "La figure glisse sans tourner ni se retourner.", "reconnaitre"],
      ["Les diagonales d'un parallélogramme ont toujours la même longueur.", false, "C'est vrai seulement pour les rectangles.", "parallelogramme"],
      ["Tout losange est un parallélogramme.", true, "Ses côtés opposés sont parallèles.", "parallelogramme"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
  () => {
    const [d, n] = choix([["La figure glisse sans tourner ni se retourner.", "une translation"], ["Les segments qui joignent chaque point à son image ont tous la même médiatrice.", "une symétrie axiale"], ["Les segments qui joignent chaque point à son image ont tous le même milieu.", "un demi-tour"], ["Tous les points se déplacent de la même longueur, dans la même direction et le même sens.", "une translation"]]);
    return q(`Quelle est la transformation ? ${d}`, qcm(["une translation", "une symétrie axiale", "un demi-tour"], ["une translation", "une symétrie axiale", "un demi-tour"].indexOf(n)), "reconnaitre", `C'est ${n}.`);
  },
];

const T0 = [[1, 1], [4, 1], [1, 3]];
const exercices = [
  exo(1, "Dans un pavage", () => [`Tous les petits parallélogrammes sont identiques.${pavage()}`, [
    ...melanger([
      q("Image de $E$ par la translation qui transforme $A$ en $B$ :", qcmMelange("$F$", "$A$", "$I$", "$J$"), "image", "Un pas vers la droite : $F$."),
      q("Image de $C$ par la translation qui transforme $E$ en $I$ :", qcmMelange("$G$", "$B$", "$D$", "$H$"), "image", "On descend d'une ligne : $G$."),
      q("Image de $K$ par la translation qui transforme $C$ en $B$ :", qcmMelange("$J$", "$L$", "$G$", "$F$"), "image", "Un pas vers la gauche : $J$."),
      q("Image de $B$ par la translation qui transforme $A$ en $F$ :", qcmMelange("$G$", "$F$", "$C$", "$J$"), "image", "Un pas vers la droite et une ligne plus bas : $G$."),
    ]).slice(0, 3),
    q("La translation qui transforme $A$ en $F$ transforme $E$ en $J$. Quel quadrilatère est donc un parallélogramme ?", qcmMelange("$AFJE$", "$AFEJ$", "$AEFJ$"), "lien", "$[AF]$ et $[EJ]$ sont parallèles, de même longueur et de même sens."),
  ]]),
  exo(1, "Mesures dans un parallélogramme", () => {
    const a = entier(5, 12), b = entier(3, 9), c = 2 * entier(3, 7), m = entier(40, 85);
    return [`$ABCD$ est un parallélogramme de centre $O$. $AB = ${a}$ cm, $AD = ${b}$ cm et $\\widehat{DAB} = ${m}^\\circ$.`, [
      q("Combien mesure $[DC]$, en cm ?", valeur(a), "parallelogramme", `$DC = AB = ${a}$ cm.`),
      q("Périmètre de $ABCD$, en cm :", valeur(2 * (a + b)), "parallelogramme", `$2 \\times (${a} + ${b}) = ${2 * (a + b)}$ cm.`),
      q("Combien mesure $\\widehat{BCD}$, en degrés ?", valeur(m), "parallelogramme", "Les angles opposés sont égaux."),
      q("Combien mesure $\\widehat{ABC}$, en degrés ?", valeur(180 - m), "parallelogramme", `$180 - ${m} = ${180 - m}$.`),
    ]];
  }),
  exo(2, "Décrire une translation", () => {
    const u = [entier(5, 8), entierNonNul(-2, 3)], h = u[1] < 0 ? 3 : 0, P = T0.map(([x, y]) => [x, y + h]), im = P.map((p) => plus(p, u));
    return [`Le triangle bleu a pour image le triangle rouge par une translation. Un carreau mesure $1$ cm.${grille({ polygones: [P], images: [im], points: [...P.map((p, i) => ["ABC"[i], ...p]), ...im.map((p, i) => [["A'", "B'", "C'"][i], ...p])] })}`, [
      q("De combien de carreaux se déplace-t-on vers la droite ?", valeur(u[0]), "image", `De $A$ à $A'$ : $${u[0]}$ carreaux.`),
      q(`De combien de carreaux se déplace-t-on vers le ${u[1] > 0 ? "haut" : "bas"} ?`, valeur(Math.abs(u[1])), "image", `De $A$ à $A'$ : ${car(Math.abs(u[1]))}.`),
      q("Aire du triangle rouge, en cm² :", valeur(3), "conserver", "$\\dfrac{3 \\times 2}{2} = 3$ cm² pour le triangle bleu, et une translation conserve les aires."),
    ]];
  }),
  exo(2, "Image d'un triangle", () => {
    const a = entier(4, 9), b = entier(4, 9), m = entier(40, 80), d = entier(10, 20);
    return [`$EFG$ est un triangle avec $EF = ${a}$ cm, $FG = ${b}$ cm et $\\widehat{EFG} = ${m}^\\circ$. Une translation le transforme en $E'F'G'$, avec $EE' = ${d}$ cm.`, [
      q("Combien mesure $[F'G']$, en cm ?", valeur(b), "conserver", `$F'G' = FG = ${b}$ cm.`),
      q("Combien mesure $\\widehat{E'F'G'}$, en degrés ?", valeur(m), "conserver", "Une translation conserve les angles."),
      q("Combien mesure $[GG']$, en cm ?", valeur(d), "lien", `Tous les points se déplacent de la même longueur : $GG' = EE' = ${d}$ cm.`),
      q("Quelle droite est parallèle à $(EF)$ ?", qcmMelange("$(E'F')$", "$(E'G')$", "$(EE')$"), "conserver", "L'image d'une droite par une translation est une droite parallèle."),
    ]];
  }),
  exo(3, "Deux parallélogrammes accolés", () => {
    const a = entier(4, 12), b = entier(3, 9);
    return [`$ABCD$ et $ABEF$ sont deux parallélogrammes, avec $AB = ${a}$ cm et $DF = ${b}$ cm. Les points $D$, $C$, $E$ et $F$ ne sont pas alignés.`, [
      q("Quelle est l'image de $D$ par la translation qui transforme $A$ en $B$ ?", qcmMelange("$C$", "$E$", "$F$", "$B$"), "lien", "$ABCD$ est un parallélogramme."),
      q("Quelle est l'image de $F$ par cette translation ?", qcmMelange("$E$", "$C$", "$D$", "$B$"), "lien", "$ABEF$ est un parallélogramme."),
      q("Quelle est la nature de $DCEF$ ?", qcmMelange("un parallélogramme", "toujours un rectangle", "toujours un losange"), "demontrer", "La même translation transforme $D$ en $C$ et $F$ en $E$."),
      q("Combien mesure $[CE]$, en cm ?", valeur(b), "conserver", `$[CE]$ est l'image de $[DF]$ : $CE = ${b}$ cm.`),
    ]];
  }),
  exo(3, "Angles et parallèles", () => {
    const a = entier(35, 75), b = entier(40, 180 - a - 30);
    return [`$ABC$ est un triangle avec $\\widehat{ABC} = ${a}^\\circ$ et $\\widehat{ACB} = ${b}^\\circ$. On trace la droite parallèle à $(BC)$ passant par $A$. $M$ et $N$ sont deux points de cette droite, de part et d'autre de $A$, $M$ étant du côté de $B$.`, [
      q("Combien mesure $\\widehat{MAB}$, en degrés ?", valeur(a), "angles", "Les angles $\\widehat{MAB}$ et $\\widehat{ABC}$ sont alternes-internes et $(MN) \\parallel (BC)$."),
      q("Combien mesure $\\widehat{NAC}$, en degrés ?", valeur(b), "angles", "Les angles $\\widehat{NAC}$ et $\\widehat{ACB}$ sont alternes-internes."),
      q("Combien mesure $\\widehat{BAC}$, en degrés ?", valeur(180 - a - b), "angles", `$\\widehat{MAN}$ est plat : $180 - ${a} - ${b} = ${180 - a - b}$.`),
    ]];
  }),
  exo(4, "Déplacements successifs", () => {
    const u = [entier(2, 6), entier(1, 5)], v = [entier(1, 5), entier(6, 9)], n = entier(5, 12);
    return [`Sur un quadrillage, une translation déplace chaque point de ${car(u[0])} vers la droite et ${car(u[1])} vers le haut. Une autre déplace chaque point de ${car(v[0])} vers la droite et ${car(v[1])} vers le bas. On applique la première, puis la seconde.`, [
      q("De combien de carreaux se déplace-t-on en tout vers la droite ?", valeur(u[0] + v[0]), "reconnaitre", `$${u[0]} + ${v[0]} = ${u[0] + v[0]}$.`),
      q("De combien de carreaux se déplace-t-on en tout vers le bas ?", valeur(v[1] - u[1]), "reconnaitre", `$${v[1]} - ${u[1]} = ${v[1] - u[1]}$.`),
      q("Quelle transformation donne directement le résultat ?", qcmMelange("une translation", "une symétrie axiale", "un demi-tour"), "reconnaitre", "Tous les points ont le même déplacement."),
      q(`On applique $${n}$ fois de suite la première translation. De combien de carreaux monte-t-on ?`, valeur(n * u[1]), "image", `$${n} \\times ${u[1]} = ${n * u[1]}$.`),
    ]];
  }),
  exo(4, "Une frise de carrelage", () => {
    const p = choix([12, 15, 18, 24]), n = entier(6, 14), k = entier(4, 9), r = entier(1, p - 1);
    return [`Une frise est formée d'un motif de longueur $${p}$ cm, répété sans espace. Le bord gauche du premier motif est à $0$ cm.`, [
      q("De combien de cm faut-il translater un motif pour obtenir le suivant ?", valeur(p), "frise", `La période est $${p}$ cm.`),
      q(`Combien de motifs faut-il pour une frise de $${p * n}$ cm ?`, valeur(n), "frise", `$${p * n} \\div ${p} = ${n}$.`),
      q(`Un point du premier motif est à $${r}$ cm du début. À combien de cm du début se trouve son image dans le motif numéro $${k}$ ?`, valeur(r + (k - 1) * p), "frise", `On avance de $${k - 1}$ périodes : $${r} + ${k - 1} \\times ${p} = ${r + (k - 1) * p}$ cm.`),
    ]];
  }),
  exo(5, "Le pont sur la rivière", () => {
    const [a, b, c] = choix([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), l = entier(1, 4) * 10, L = 10 * c;
    return [`Une rivière droite de largeur $${l}$ m sépare deux villages $A$ et $B$. On construit un pont $[MN]$ perpendiculaire aux rives, $M$ du côté de $A$ et $N$ du côté de $B$. $A'$ est l'image de $A$ par la translation qui transforme $M$ en $N$. On donne $A'B = ${L}$ m.`, [
      q("Combien mesure $[AA']$, en m ?", valeur(l), "lien", `$AA' = MN = ${l}$ m.`),
      q("Quelle longueur est toujours égale à $AM$ ?", qcmMelange("$A'N$", "$A'M$", "$NB$", "$AN$"), "conserver", "$[A'N]$ est l'image de $[AM]$ par la translation."),
      q("Le trajet $AM + MN + NB$ est le plus court quand $N$ est :", qcmMelange("sur le segment $[A'B]$", "en face de $A$", "en face de $B$"), "conserver", "Il vaut $A'N + NB$ plus la longueur du pont, et $A'N + NB$ est minimal quand $N$ est sur $[A'B]$."),
      q("Quelle est la longueur du plus court trajet, en m ?", valeur(L + l), "conserver", `$A'B + MN = ${L} + ${l} = ${L + l}$ m.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
