// Banque d'exercices interactifs : Troisième, Translations et vecteurs (sans coordonnées de vecteurs).
import { entier, entierNonNul, choix, melanger, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, repere, schema } from "../college-maths.js";

const competences = {
  translation: comp("Reconnaître et décrire une translation", "1. Translation"),
  image: fiche("Construire l'image d'un point par une translation", "Construire l'image d'un point par une translation"),
  egaux: comp("Vecteurs égaux", "2. Vecteurs et vecteurs égaux"),
  oppose: comp("Vecteur nul et vecteurs opposés", "3. Vecteur nul et vecteurs opposés"),
  chasles: fiche("Utiliser la relation de Chasles", "Utiliser la relation de Chasles"),
  regle: comp("Règle du parallélogramme", "5. Règle du parallélogramme"),
  parallelogramme: fiche("Démontrer un parallélogramme avec des vecteurs", "Démontrer qu'un quadrilatère est un parallélogramme avec des vecteurs"),
};

const V = (a, b) => `\\overrightarrow{${a}${b}}`;
const $ = (s) => `$${s}$`;
const tirerLettres = (n) => melanger(["A", "B", "C", "D", "E", "F", "M", "N", "P", "R", "S", "T"]).slice(0, n);
const grille = (o) => repere({ x: [0, 12], y: [0, 8], axes: false, ...o, alt: "Figure sur quadrillage" });
const plus = (a, b) => [a[0] + b[0], a[1] + b[1]];
const pluriel = (n, m) => `$${n}$ ${m}${n > 1 ? "x" : ""}`;
const decrire = ([x, y]) => [x ? `${pluriel(Math.abs(x), "carreau")} vers la ${x > 0 ? "droite" : "gauche"}` : "", y ? `${pluriel(Math.abs(y), "carreau")} vers le ${y > 0 ? "haut" : "bas"}` : ""].filter(Boolean).join(" et ");
// Un vecteur du quadrillage, un point M et des propositions pour l'image de M (la bonne et des erreurs classiques)
function imageDePoint() {
  const u = [entierNonNul(-3, 3), entierNonNul(-2, 2)];
  const A = [u[0] > 0 ? 1 : 4, u[1] > 0 ? 1 : 3], M = [8, 4];
  const vus = new Set(), P = [plus(M, u), plus(M, [-u[0], -u[1]]), plus(M, [u[0], -u[1]]), plus(M, [-u[0], u[1]])].filter((p) => !vus.has(String(p)) && vus.add(String(p)));
  const noms = melanger(["P", "R", "S", "T"]).slice(0, P.length), ordre = [...noms].sort();
  return { u, bon: noms[0], ordre, fig: grille({ vecteurs: [{ de: A, vers: plus(A, u) }], points: [["A", ...A], ["B", ...plus(A, u)], ["M", ...M], ...P.map((p, i) => [noms[i], ...p])] }) };
}
// Pavage de parallélogrammes identiques : points nommés ligne par ligne
//  A B C D
//  E F G H
//  I J K L
const PAVE = [["A", "B", "C", "D"], ["E", "F", "G", "H"], ["I", "J", "K", "L"]];
const pavage = () => {
  const pts = {}, seg = [];
  PAVE.forEach((l, i) => l.forEach((n, j) => { pts[n] = [60 + j * 80 - i * 24, i * 62]; if (j) seg.push(l[j - 1] + n); if (i) seg.push(PAVE[i - 1][j] + n); }));
  const t = Object.entries(pts).map(([n, [x, y]]) => [x - 7, y - 7, n]);
  return schema({ points: pts, segments: seg, noms: false, textes: t, alt: "Pavage formé de six parallélogrammes identiques" });
};
const nom = (i, j) => PAVE[i][j];

const automatismes = [
  () => {
    const { u, bon, ordre, fig } = imageDePoint();
    return q(`Quelle est l'image du point $M$ par la translation qui transforme $A$ en $B$ ?${fig}`, qcm(ordre.map($), ordre.indexOf(bon)), "image", `De $A$ à $B$, on se déplace de ${decrire(u)}. On fait le même déplacement à partir de $M$ : on arrive en $${bon}$.`);
  },
  () => {
    const x = entierNonNul(-5, 5), y = entierNonNul(-3, 3), A = [x > 0 ? 3 : 9, y > 0 ? 2 : 6], h = choix([true, false]);
    return q(`Pour aller de $A$ à $B$, de combien de carreaux ${h ? `vers la ${x > 0 ? "droite" : "gauche"}` : `vers le ${y > 0 ? "haut" : "bas"}`} se déplace-t-on ?${grille({ vecteurs: [{ de: A, vers: plus(A, [x, y]) }], points: [["A", ...A], ["B", ...plus(A, [x, y])]] })}`, valeur(Math.abs(h ? x : y)), "translation", `Le déplacement est de ${decrire([x, y])}.`);
  },
  () => {
    const [a, b, c, d] = tirerLettres(4);
    return q(`$${a}${b}${c}${d}$ est un parallélogramme. Quel vecteur est égal à $${V(a, b)}$ ?`, qcmMelange($(V(d, c)), $(V(c, d)), $(V(b, c)), $(V(a, c))), "egaux", `$${a}${b}${c}${d}$ est un parallélogramme si et seulement si $${V(a, b)} = ${V(d, c)}$ (attention à l'ordre des lettres).`);
  },
  () => {
    const [a, b, c, d] = tirerLettres(4);
    return q(`On sait que $${V(a, b)} = ${V(c, d)}$. Quel quadrilatère est alors un parallélogramme (éventuellement aplati) ?`, qcmMelange($(a + b + d + c), $(a + b + c + d), $(a + c + b + d)), "parallelogramme", `$${V(a, b)} = ${V(c, d)}$ signifie que $${a}${b}${d}${c}$ est un parallélogramme : on tourne autour de la figure en passant de $${b}$ à $${d}$.`);
  },
  () => {
    const [a, b, c] = tirerLettres(3);
    return q(`$${V(a, b)} + ${V(b, c)} = \\dots$`, qcmMelange($(V(a, c)), $(V(c, a)), $(V(b, b)), $(V(b, a))), "chasles", `Relation de Chasles : on va de $${a}$ à $${b}$ puis de $${b}$ à $${c}$, donc de $${a}$ à $${c}$.`);
  },
  () => {
    const [a, b, c] = tirerLettres(3), t = choix([true, false]);
    return q(`Quelle lettre manque ? $${t ? `\\overrightarrow{${a}\\,\\square} + ${V(b, c)}` : `${V(a, b)} + \\overrightarrow{\\square\\,${c}}`} = ${V(a, c)}$`, qcmMelange($(b), $(a), $(c)), "chasles", `Relation de Chasles : l'extrémité du premier vecteur doit être l'origine du second, $${V(a, b)} + ${V(b, c)} = ${V(a, c)}$.`);
  },
  () => {
    const [a, b, c] = tirerLettres(3), t = choix([0, 1]);
    return t
      ? q(`$${V(a, b)} + ${V(b, a)} = \\dots$`, qcmMelange("$\\overrightarrow{0}$", $(V(a, b)), `$2${V(a, b)}$`), "oppose", `On revient au point de départ : $${V(a, a)} = \\overrightarrow{0}$.`)
      : q(`Quel est l'opposé du vecteur $${V(a, b)}$ ?`, qcmMelange($(V(b, a)), $(V(a, b)), $(V(b, c)), $(V(a, c))), "oppose", `$-${V(a, b)} = ${V(b, a)}$ : même direction, même longueur, sens contraire.`);
  },
  () => {
    const [a, b, i] = tirerLettres(3);
    return q(`$${i}$ est le milieu de $[${a}${b}]$. Quelle égalité est vraie ?`, qcmMelange(`$${V(a, i)} = ${V(i, b)}$`, `$${V(a, i)} = ${V(b, i)}$`, `$${V(a, b)} = ${V(i, b)}$`), "egaux", `De $${a}$ à $${i}$ et de $${i}$ à $${b}$ : même direction, même sens, même longueur.`);
  },
  () => {
    const [a, b, c, d] = tirerLettres(4);
    return q(`$${a}${b}${c}${d}$ est un parallélogramme. $${V(a, b)} + ${V(a, d)} = \\dots$`, qcmMelange($(V(a, c)), $(V(b, d)), $(V(c, a)), $(V(d, b))), "regle", `Règle du parallélogramme : la somme est le vecteur porté par la diagonale issue de $${a}$, c'est-à-dire $${V(a, c)}$.`);
  },
  () => {
    const i = entier(0, 1), j = entier(0, 2), k = entier(0, 2), l = choix([0, 1].filter((x) => x !== i)), de = nom(i, j), vers = nom(i + 1, j + 1), p = nom(l, k), r = nom(l + 1, k + 1);
    return q(`Tous les petits parallélogrammes sont identiques. Quelle est l'image de $${p}$ par la translation de vecteur $${V(de, vers)}$ ?${pavage()}`, qcmMelange($(r), $(nom(l + 1, k)), $(nom(l, k + 1))), "image", `De $${de}$ à $${vers}$ : un pas vers la droite et un pas vers le bas. À partir de $${p}$, on arrive en $${r}$.`);
  },
  () => {
    const [t, v, u, w] = choix([["un segment de $5$ cm", 5, "longueur, en cm, du segment image", "les longueurs"], ["un angle de $40^\\circ$", 40, "mesure, en degrés, de l'angle image", "les angles"], ["un triangle d'aire $12$ cm²", 12, "aire, en cm², du triangle image", "les aires"], ["un cercle de rayon $3$ cm", 3, "longueur, en cm, du rayon du cercle image", "les longueurs"]]);
    return q(`On transforme ${t} par une translation. Quelle est la ${u} ?`.replace("la aire", "l'aire"), valeur(v), "translation", `Une translation conserve ${w}.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Une translation transforme une droite en une droite parallèle.", true, "C'est une propriété des translations.", "translation"],
      ["Deux vecteurs de même longueur sont toujours égaux.", false, "Ils doivent aussi avoir la même direction et le même sens.", "egaux"],
      ["Si $\\overrightarrow{AB} = \\overrightarrow{AC}$, alors $B = C$.", true, "La translation transforme $A$ en un seul point.", "egaux"],
      ["$\\overrightarrow{AB}$ et $\\overrightarrow{BA}$ ont la même direction.", true, "Ils ont la même direction et la même longueur, mais des sens contraires.", "oppose"],
      ["$\\overrightarrow{AA}$ est le vecteur nul.", true, "Son origine et son extrémité sont confondues.", "oppose"],
      ["Pour tous points, $AB + BC = AC$.", false, "L'égalité est vraie pour les vecteurs ; pour les longueurs, elle ne l'est que si $B$ est sur $[AC]$.", "chasles"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Décrire une translation", () => {
    const x = entierNonNul(-4, 4), y = entierNonNul(-3, 3), A = [x > 0 ? 1 : 5, y > 0 ? 1 : 4], T = [[8, 4], [9, 4], [8, 5]];
    return [`On considère la translation qui transforme $A$ en $B$.${grille({ vecteurs: [{ de: A, vers: plus(A, [x, y]) }], points: [["A", ...A], ["B", ...plus(A, [x, y])]], polygones: [T] })}`, [
      q("Le déplacement horizontal se fait vers :", qcm(["la droite", "la gauche"], x > 0 ? 0 : 1), "translation", `Le déplacement est de ${decrire([x, y])}.`),
      q("De combien de carreaux ?", valeur(Math.abs(x)), "translation", `Le déplacement est de ${decrire([x, y])}.`),
      q("Le déplacement vertical se fait vers :", qcm(["le haut", "le bas"], y > 0 ? 0 : 1), "translation", `Le déplacement est de ${decrire([x, y])}.`),
      q("De combien de carreaux ?", valeur(Math.abs(y)), "translation", `Le déplacement est de ${decrire([x, y])}.`),
      q("Le triangle dessiné a une aire de $0{,}5$ carreau. Quelle est l'aire de son image par cette translation, en carreaux ?", valeur(0.5), "translation", "Une translation conserve les aires."),
    ]];
  }),
  exo(1, "Dans un pavage", () => [`Tous les petits parallélogrammes sont identiques.${pavage()}`, [
    ...melanger([
      q(`Quelle est l'image de $E$ par la translation de vecteur $${V("A", "B")}$ ?`, qcmMelange("$F$", "$A$", "$I$", "$J$"), "image", "Un pas vers la droite : on arrive en $F$."),
      q(`Quelle est l'image de $B$ par la translation de vecteur $${V("E", "I")}$ ?`, qcmMelange("$F$", "$C$", "$E$", "$G$"), "image", "On descend d'une ligne : on arrive en $F$."),
      q(`Quelle est l'image de $G$ par la translation de vecteur $${V("C", "B")}$ ?`, qcmMelange("$F$", "$H$", "$K$", "$B$"), "image", "Un pas vers la gauche : on arrive en $F$."),
      q(`Quel vecteur est égal à $${V("A", "F")}$ ?`, qcmMelange($(V("G", "L")), $(V("F", "A")), $(V("B", "E")), $(V("C", "F"))), "egaux", "De $A$ à $F$ : un pas à droite, un pas en bas. C'est aussi le déplacement de $G$ à $L$."),
      q(`Quel vecteur est égal à $${V("H", "F")}$ ?`, qcmMelange($(V("C", "A")), $(V("A", "C")), $(V("F", "H")), $(V("H", "G"))), "egaux", "De $H$ à $F$ : deux pas à gauche. C'est aussi le déplacement de $C$ à $A$."),
    ]).slice(0, 4),
  ]]),
  exo(2, "Sommes de vecteurs dans un pavage", () => [`Tous les petits parallélogrammes sont identiques.${pavage()}`, melanger([
    q(`$${V("A", "B")} + ${V("B", "F")} = \\dots$`, qcmMelange($(V("A", "F")), $(V("F", "A")), $(V("A", "E"))), "chasles", `Relation de Chasles : $${V("A", "F")}$.`),
    q(`$${V("E", "F")} + ${V("E", "I")} = \\dots$`, qcmMelange($(V("E", "J")), $(V("I", "F")), $(V("F", "I"))), "regle", `$EFJI$ est un parallélogramme : la somme est portée par la diagonale issue de $E$, $${V("E", "J")}$.`),
    q(`$${V("A", "B")} + ${V("G", "K")} = \\dots$`, qcmMelange($(V("A", "F")), $(V("A", "K")), $(V("B", "G"))), "chasles", `$${V("G", "K")} = ${V("B", "F")}$, donc la somme vaut $${V("A", "B")} + ${V("B", "F")} = ${V("A", "F")}$.`),
    q(`$${V("C", "G")} + ${V("G", "C")} = \\dots$`, qcmMelange("$\\overrightarrow{0}$", $(V("C", "G")), $(V("C", "K"))), "oppose", "Ces deux vecteurs sont opposés : leur somme est le vecteur nul."),
    q(`$${V("B", "D")} + ${V("D", "L")} + ${V("L", "J")} = \\dots$`, qcmMelange($(V("B", "J")), $(V("J", "B")), $(V("B", "L"))), "chasles", `On part de $B$ et on arrive en $J$ : $${V("B", "J")}$.`),
  ]).slice(0, 4)]),
  exo(2, "Compléter avec Chasles", () => {
    const [a, b, c, d] = tirerLettres(4);
    return ["Compléter chaque égalité par la bonne lettre ou le bon vecteur.", [
      q(`$${V(a, b)} + \\overrightarrow{\\square\\,${c}} = ${V(a, c)}$. Lettre manquante :`, qcmMelange($(b), $(a), $(c)), "chasles", `$${V(a, b)} + ${V(b, c)} = ${V(a, c)}$.`),
      q(`$${V(a, d)} = ${V(a, c)} + \\dots$`, qcmMelange($(V(c, d)), $(V(d, c)), $(V(a, c))), "chasles", `On passe par $${c}$ : $${V(a, d)} = ${V(a, c)} + ${V(c, d)}$.`),
      q(`$${V(a, b)} + ${V(b, c)} + ${V(c, a)} = \\dots$`, qcmMelange("$\\overrightarrow{0}$", $(V(a, c)), $(V(a, b))), "chasles", `On revient au point de départ : $${V(a, a)} = \\overrightarrow{0}$.`),
      q(`$${V(a, c)} - ${V(b, c)} = \\dots$`, qcmMelange($(V(a, b)), $(V(b, a)), $(V(a, c))), "oppose", `Soustraire $${V(b, c)}$, c'est ajouter $${V(c, b)}$ : $${V(a, c)} + ${V(c, b)} = ${V(a, b)}$.`),
    ]];
  }),
  exo(3, "Construire un parallélogramme", () => {
    const u = [entier(3, 5), entier(1, 2)], w = [0, entier(1, 3)], A = [3, 2], B = plus(A, u), D = plus(A, w), C = plus(B, w);
    return [`On a placé $A$, $B$ et $C$ sur un quadrillage. On cherche le point $D$ tel que $ABCD$ soit un parallélogramme.${grille({ points: [["A", ...A], ["B", ...B], ["C", ...C]] })}`, [
      q("Quelle égalité de vecteurs traduit que $ABCD$ est un parallélogramme ?", qcmMelange(`$${V("A", "B")} = ${V("D", "C")}$`, `$${V("A", "B")} = ${V("C", "D")}$`, `$${V("A", "C")} = ${V("B", "D")}$`), "parallelogramme", "On parcourt les côtés opposés dans le même sens : de $A$ vers $B$ et de $D$ vers $C$."),
      q("$D$ est aussi l'image de $A$ par la translation de vecteur :", qcmMelange($(V("B", "C")), $(V("C", "B")), $(V("A", "C"))), "image", `$${V("A", "D")} = ${V("B", "C")}$.`),
      q("À partir de $A$, de combien de carreaux vers le haut se trouve $D$ ?", valeur(D[1] - A[1]), "image", `De $B$ à $C$, le déplacement est de ${decrire(w)}.`),
      q("Que peut-on dire des segments $[AC]$ et $[BD]$ ?", qcmMelange("ils ont le même milieu", "ils ont la même longueur", "ils sont perpendiculaires"), "parallelogramme", "Les diagonales d'un parallélogramme se coupent en leur milieu."),
    ]];
  }),
  exo(3, "Enchaîner deux translations", () => {
    const u = [entier(1, 4), entier(-3, 3)], w = [entierNonNul(-4, 4), entier(1, 3)], s = plus(u, w), d = (x, a, b) => (x > 0 ? a : x < 0 ? b : null);
    return [`Une translation $T$ déplace les points de ${decrire(u)}. Une translation $T'$ les déplace de ${decrire(w)}. On applique $T$ puis $T'$.`, [
      q("De combien de carreaux se déplace-t-on horizontalement en tout ? (nombre négatif si c'est vers la gauche)", valeur(s[0]), "translation", `$${u[0]} + (${w[0]}) = ${s[0]}$${s[0] ? ` : vers la ${d(s[0], "droite", "gauche")}` : ""}.`),
      q("De combien de carreaux se déplace-t-on verticalement en tout ? (nombre négatif si c'est vers le bas)", valeur(s[1]), "translation", `$${u[1]} + ${w[1]} = ${s[1]}$${s[1] ? ` : vers le ${d(s[1], "haut", "bas")}` : ""}.`),
      q("L'enchaînement des deux translations est :", qcmMelange("une translation dont le vecteur est la somme des deux vecteurs", "une symétrie centrale", "une symétrie axiale"), "chasles", "C'est la définition de la somme de deux vecteurs."),
      q("Si on applique $T'$ puis $T$, obtient-on le même résultat ?", qcm(["Oui", "Non"], 0), "chasles", "L'ordre ne change pas la somme de deux vecteurs."),
    ]];
  }),
  exo(4, "Deux parallélogrammes accolés", () => {
    const [a, b, c, d, e, f] = tirerLettres(6);
    return [`$${a}${b}${c}${d}$ et $${d}${c}${e}${f}$ sont deux parallélogrammes. On veut étudier le quadrilatère $${a}${b}${e}${f}$.`, [
      q(`Dans $${a}${b}${c}${d}$, $${V(a, b)} = \\dots$`, qcmMelange($(V(d, c)), $(V(c, d)), $(V(b, c))), "egaux", `$${a}${b}${c}${d}$ est un parallélogramme : $${V(a, b)} = ${V(d, c)}$.`),
      q(`Dans $${d}${c}${e}${f}$, $${V(d, c)} = \\dots$`, qcmMelange($(V(f, e)), $(V(e, f)), $(V(c, e))), "egaux", `$${d}${c}${e}${f}$ est un parallélogramme : $${V(d, c)} = ${V(f, e)}$.`),
      q(`On en déduit que $${V(a, b)} = \\dots$`, qcmMelange($(V(f, e)), $(V(e, f)), $(V(b, e))), "parallelogramme", `$${V(a, b)} = ${V(d, c)} = ${V(f, e)}$.`),
      q(`Le quadrilatère $${a}${b}${e}${f}$ est donc :`, qcmMelange("un parallélogramme", "toujours un rectangle", "toujours un losange"), "parallelogramme", `$${V(a, b)} = ${V(f, e)}$ : c'est un parallélogramme.`),
    ]];
  }),
  exo(4, "Milieu et vecteurs", () => {
    const l = entier(3, 9), k = entier(2, 7);
    return [`$I$ est le milieu de $[AB]$ et $C$ est un point tel que $IC = ${k}$ cm. $D$ est l'image de $C$ par la translation de vecteur $${V("A", "I")}$. On donne $AB = ${2 * l}$ cm.`, [
      q(`$${V("A", "I")} = \\dots$`, qcmMelange($(V("I", "B")), $(V("B", "I")), $(V("A", "B"))), "egaux", "$I$ est le milieu de $[AB]$."),
      q(`Quelle est la longueur $CD$, en cm ?`, valeur(l), "translation", `$${V("C", "D")} = ${V("A", "I")}$, donc $CD = AI = ${l}$ cm.`),
      q(`$${V("C", "D")} = ${V("I", "B")}$. Quel quadrilatère est un parallélogramme ?`, qcmMelange("$CDBI$", "$CDIB$", "$CIDB$"), "parallelogramme", `$${V("C", "D")} = ${V("I", "B")}$ signifie que $CDBI$ est un parallélogramme.`),
      q("Quelle est la longueur $BD$, en cm ?", valeur(k), "parallelogramme", `Dans le parallélogramme $CDBI$, les côtés opposés $[DB]$ et $[CI]$ ont la même longueur : $${k}$ cm.`),
    ]];
  }),
  exo(5, "Simplifier des sommes", () => {
    const [a, b, c, d] = tirerLettres(4);
    return ["Simplifier chaque somme de vecteurs en utilisant la relation de Chasles.", [
      q(`$${V(b, c)} + ${V(a, b)} = \\dots$`, qcmMelange($(V(a, c)), $(V(c, a)), $(V(b, b))), "chasles", `On change l'ordre : $${V(a, b)} + ${V(b, c)} = ${V(a, c)}$.`),
      q(`$${V(a, b)} + ${V(c, d)} + ${V(b, c)} = \\dots$`, qcmMelange($(V(a, d)), $(V(d, a)), $(V(a, c))), "chasles", `$${V(a, b)} + ${V(b, c)} + ${V(c, d)} = ${V(a, d)}$.`),
      q(`$${V(a, b)} - ${V(a, c)} = \\dots$`, qcmMelange($(V(c, b)), $(V(b, c)), $(V(a, b))), "oppose", `$${V(a, b)} + ${V(c, a)} = ${V(c, a)} + ${V(a, b)} = ${V(c, b)}$.`),
      q(`$${V(a, b)} + ${V(c, d)} + ${V(b, a)} + ${V(d, c)} = \\dots$`, qcmMelange("$\\overrightarrow{0}$", $(V(a, d)), $(V(a, c))), "oppose", "Chaque vecteur est ajouté à son opposé : la somme est nulle."),
    ]];
  }),
  exo(5, "Démontrer avec des vecteurs", () => {
    const l = entier(4, 9);
    return [`$ABCD$ est un parallélogramme. $E$ est l'image de $B$ par la translation de vecteur $${V("A", "B")}$. $AB = ${l}$ cm.`, [
      q("Que représente $B$ pour le segment $[AE]$ ?", qcmMelange("son milieu", "une extrémité", "un point quelconque"), "egaux", `$${V("A", "B")} = ${V("B", "E")}$ : $B$ est le milieu de $[AE]$.`),
      q("Quelle est la longueur $AE$, en cm ?", valeur(2 * l), "translation", `$AE = 2 \\times AB = ${2 * l}$ cm.`),
      q(`$${V("B", "E")} = \\dots$`, qcmMelange($(V("D", "C")), $(V("C", "D")), $(V("A", "D"))), "egaux", `$${V("B", "E")} = ${V("A", "B")} = ${V("D", "C")}$.`),
      q("Quel quadrilatère est donc un parallélogramme ?", qcmMelange("$BECD$", "$BEDC$", "$BCED$"), "parallelogramme", `$${V("B", "E")} = ${V("D", "C")}$ signifie que $BECD$ est un parallélogramme.`),
      q(`$${V("B", "D")} = \\dots$`, qcmMelange($(V("E", "C")), $(V("C", "E")), $(V("D", "B"))), "parallelogramme", `Dans le parallélogramme $BECD$, $${V("B", "D")} = ${V("E", "C")}$ : les droites $(BD)$ et $(EC)$ sont parallèles.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
