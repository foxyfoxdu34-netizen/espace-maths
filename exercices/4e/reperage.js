// Banque d'exercices interactifs : Quatrième, Repérage sur une droite et dans le plan.
import { entier, entierNonNul, choix, melanger, nb, par, valeur, fraction, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, repere, droiteGraduee, COULEURS } from "../college-maths.js";

const competences = {
  droite: fiche("Lire ou placer un point sur une droite graduée", "Lire ou placer un point sur une droite graduée"),
  distance: fiche("Calculer une distance sur un axe", "Calculer une distance sur un axe"),
  milieu: comp("Distance et milieu sur une droite graduée", "2. Distance et milieu sur une droite graduée"),
  lire: fiche("Lire les coordonnées d'un point", "Lire les coordonnées d'un point"),
  placer: fiche("Placer un point de coordonnées données", "Placer un point de coordonnées données"),
  symetrique: comp("Points symétriques dans un repère", "4. Points symétriques dans un repère"),
  echelle: comp("Choisir et utiliser une échelle", "5. Choisir une échelle"),
};
const C = (x, y) => `(${nb(x)} \\,;\\, ${nb(y)})`;
const plan = (points, o = {}) => repere({ x: [-6, 6], y: [-4, 4], noms: ["x", "y"], points, alt: "Repère et points à lire", ...o });
const pt = () => [entierNonNul(-5, 5), entierNonNul(-4, 4)];
// n points distincts
function points(n) { const vus = new Set(), P = []; while (P.length < n) { const p = pt(); if (!vus.has(String(p))) { vus.add(String(p)); P.push(p); } } return P; }

const automatismes = [
  () => {
    const n = choix([2, 4, 5, 10]), k = entierNonNul(-2 * n + 1, 2 * n - 1), x = Math.round((k / n) * 100) / 100;
    if (k % n === 0) return automatismes[0]();
    return q(`Quelle est l'abscisse du point $A$ ?${droiteGraduee({ a: -2, b: 2, pas: 1 / n, etiquettes: [-2, -1, 0, 1, 2], points: [["A", x]] })}`, valeur(x), "droite", `Il y a $${n}$ intervalles entre $0$ et $1$ : une graduation vaut $${nb(1 / n)}$. $A$ est à $${Math.abs(k)}$ graduation${Math.abs(k) > 1 ? "s" : ""} à ${k < 0 ? "gauche" : "droite"} de $0$ : $${nb(x)}$.`);
  },
  () => {
    const n = choix([3, 6, 7]), k = choix([-1, 1]) * choix([1, 2, 4, 5].filter((v) => v % n && v < 2 * n));
    return q(`Quelle est l'abscisse du point $B$ (fraction) ?${droiteGraduee({ a: -2, b: 2, pas: 1 / n, etiquettes: [-2, -1, 0, 1, 2], points: [["B", k / n]] })}`, fraction(k, n), "droite", `L'unité est partagée en $${n}$ et $B$ est à la $${Math.abs(k)}$${Math.abs(k) === 1 ? "ʳᵉ" : "ᵉ"} graduation à ${k < 0 ? "gauche" : "droite"} de $0$.`);
  },
  () => {
    const p = choix([2, 5, 10, 0.5]), n = choix([4, 5, 6]), a = entier(-3, 3) * n * p, k = entier(1, 5), g = choix([true, false]);
    return q(`Sur une droite graduée, $${n}$ intervalles séparent $${nb(a)}$ et $${nb(a + n * p)}$. Un point est situé $${k}$ graduation${k > 1 ? "s" : ""} à ${g ? "gauche" : "droite"} de $${nb(a)}$. Quelle est son abscisse ?`, valeur(a + (g ? -1 : 1) * k * p), "droite", `Une graduation vaut $${nb(n * p)} \\div ${n} = ${nb(p)}$. $${nb(a)} ${g ? "-" : "+"} ${k} \\times ${nb(p)} = ${nb(a + (g ? -1 : 1) * k * p)}$.`);
  },
  () => {
    const a = entier(-12, 5), b = a + entier(3, 14), [x, y] = melanger([a, b]);
    return q(`On donne $A(${x})$ et $B(${y})$ sur une droite graduée. Calculer la distance $AB$.`, valeur(b - a), "distance", `$${b} - ${par(a)} = ${b - a}$.`);
  },
  () => { const a = entier(-9, 4), b = a + entier(2, 11); return q(`On donne $A(${a})$ et $B(${b})$. Quelle est l'abscisse du milieu de $[AB]$ ?`, valeur((a + b) / 2), "milieu", `$\\dfrac{${a} + ${par(b)}}{2} = ${nb((a + b) / 2)}$.`); },
  () => {
    const [p, n] = points(2), t = choix([0, 1]);
    return q(`Quelle est l'${["abscisse", "ordonnée"][t]} du point $A$ ?${plan([["A", ...p], ["B", ...n]])}`, valeur(p[t]), "lire", `$A${C(...p)}$ : l'abscisse se lit sur l'axe horizontal, l'ordonnée sur l'axe vertical.`);
  },
  () => {
    let p; do p = pt(); while (Math.abs(p[0]) === Math.abs(p[1]));
    return q(`Quelles sont les coordonnées du point $M$ ?${plan([["M", ...p]])}`, qcmMelange(`$${C(...p)}$`, `$${C(p[1], p[0])}$`, `$${C(-p[0], p[1])}$`, `$${C(p[0], -p[1])}$`), "lire", `On lit d'abord l'abscisse $${p[0]}$, puis l'ordonnée $${p[1]}$.`);
  },
  () => {
    const v = entierNonNul(-6, 6), [p, r, c] = choix([[[v, 0], 0, "Son ordonnée est nulle."], [[0, v], 1, "Son abscisse est nulle."], [[v, entierNonNul(-6, 6)], 2, "Ses deux coordonnées sont non nulles."]]);
    return q(`Où se trouve le point de coordonnées $${C(...p)}$ ?`, qcm(["sur l'axe des abscisses", "sur l'axe des ordonnées", "sur aucun des deux axes"], r), "placer", c);
  },
  () => {
    const p = [entierNonNul(-9, 9), entierNonNul(-9, 9)], t = choix([0, 1, 2]), im = [[p[0], -p[1]], [-p[0], p[1]], [-p[0], -p[1]]], k = choix([0, 1]);
    return q(`$M$ a pour coordonnées $${C(...p)}$. Quelle est l'${["abscisse", "ordonnée"][k]} de son symétrique par rapport ${["à l'axe des abscisses", "à l'axe des ordonnées", "à l'origine"][t]} ?`, valeur(im[t][k]), "symetrique", `Le symétrique a pour coordonnées $${C(...im[t])}$.`);
  },
  () => {
    const u = choix([5, 10, 20, 25, 50]), n = entier(3, 9);
    return q(`Sur un axe, $1$ carreau représente $${u}$ unités. Que représentent $${n}$ carreaux ?`, valeur(n * u), "echelle", `$${n} \\times ${u} = ${n * u}$.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Les points de coordonnées $(3 \\,;\\, 5)$ et $(5 \\,;\\, 3)$ sont confondus.", false, "L'ordre des coordonnées compte.", "lire"],
      ["Tous les points d'ordonnée $0$ sont sur l'axe des abscisses.", true, "L'axe des abscisses est l'ensemble des points d'ordonnée nulle.", "placer"],
      ["$-3{,}5$ est à gauche de $-3{,}2$ sur une droite graduée vers la droite.", true, "$-3{,}5 < -3{,}2$.", "droite"],
      ["Une distance peut être négative.", false, "On soustrait toujours la plus petite abscisse à la plus grande.", "distance"],
      ["Le point d'abscisse $\\dfrac{-5}{2}$ est situé entre $-3$ et $-2$.", true, "$\\dfrac{-5}{2} = -2{,}5$.", "droite"],
      ["Les deux axes d'un repère ont toujours la même unité.", false, "On choisit l'échelle de chaque axe selon les grandeurs.", "echelle"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Lire des coordonnées", () => {
    const [a, b, c] = points(3);
    return [`On lit les coordonnées des points du repère.${plan([["A", ...a], ["B", ...b], ["C", ...c]])}`, [
      q("Abscisse de $A$ :", valeur(a[0]), "lire", `$A${C(...a)}$.`),
      q("Ordonnée de $A$ :", valeur(a[1]), "lire", `$A${C(...a)}$.`),
      q("Ordonnée de $B$ :", valeur(b[1]), "lire", `$B${C(...b)}$.`),
      q("Abscisse de $C$ :", valeur(c[0]), "lire", `$C${C(...c)}$.`),
    ]];
  }),
  exo(1, "Trois points sur une droite", () => {
    const a = entier(-8, -2), b = entier(-1, 3), c = entier(5, 9);
    return [`On donne $A(${a})$, $B(${b})$ et $C(${c})$ sur une droite graduée.`, [
      q("Calculer $AB$.", valeur(b - a), "distance", `$${b} - (${a}) = ${b - a}$.`),
      q("Calculer $AC$.", valeur(c - a), "distance", `$${c} - (${a}) = ${c - a}$.`),
      q("Abscisse du milieu de $[AC]$ :", valeur((a + c) / 2), "milieu", `$\\dfrac{${a} + ${c}}{2} = ${nb((a + c) / 2)}$.`),
      q("$B$ est-il le milieu de $[AC]$ ?", ouiNon(2 * b === a + c), "milieu", `On compare $${b}$ et $${nb((a + c) / 2)}$.`),
    ]];
  }),
  exo(2, "Compléter un rectangle", () => {
    const x = entier(-5, -1), X = entier(1, 5), y = entier(-4, -1), Y = entier(1, 4);
    return [`Dans un repère d'unité $1$ cm, on donne $A${C(x, Y)}$, $B${C(X, Y)}$ et $C${C(X, y)}$. $ABCD$ est un rectangle.${plan([["A", x, Y], ["B", X, Y], ["C", X, y]])}`, [
      q("Abscisse de $D$ :", valeur(x), "placer", "$D$ a la même abscisse que $A$."),
      q("Ordonnée de $D$ :", valeur(y), "placer", "$D$ a la même ordonnée que $C$."),
      q("Longueur $AB$, en cm :", valeur(X - x), "distance", `$${X} - (${x}) = ${X - x}$.`),
      q("Aire du rectangle, en cm² :", valeur((X - x) * (Y - y)), "distance", `$BC = ${Y} - (${y}) = ${Y - y}$ et $${X - x} \\times ${Y - y} = ${(X - x) * (Y - y)}$.`),
    ]];
  }),
  exo(2, "Trouver la graduation", () => {
    const p = choix([0.2, 0.5, 2, 5, 20]), n = choix([4, 5, 8]), a = -entier(1, 2) * n * p, k = entier(1, 3), m = entier(1, 3);
    return [`Sur une droite graduée, on lit $${nb(a)}$ et $${nb(a + n * p)}$, séparés par $${n}$ intervalles.`, [
      q("Que vaut un intervalle ?", valeur(p), "droite", `$${nb(n * p)} \\div ${n} = ${nb(p)}$.`),
      q(`Abscisse du point situé $${k}$ graduation${k > 1 ? "s" : ""} à droite de $${nb(a)}$ :`, valeur(a + k * p), "droite", `$${nb(a)} + ${k} \\times ${nb(p)} = ${nb(a + k * p)}$.`),
      q(`Abscisse du point situé $${m}$ graduation${m > 1 ? "s" : ""} à gauche de $${nb(a)}$ :`, valeur(a - m * p), "droite", `$${nb(a)} - ${m} \\times ${nb(p)} = ${nb(a - m * p)}$.`),
    ]];
  }),
  exo(3, "Symétriques dans un repère", () => {
    let e, f; do { e = pt(); f = pt(); } while (e[0] * f[1] === e[1] * f[0]);
    return [`On donne $E${C(...e)}$ et $F${C(...f)}$. $E'$ et $F'$ sont leurs symétriques par rapport à l'origine $O$.`, [
      q("Abscisse de $E'$ :", valeur(-e[0]), "symetrique", `$E'${C(-e[0], -e[1])}$.`),
      q("Ordonnée de $F'$ :", valeur(-f[1]), "symetrique", `$F'${C(-f[0], -f[1])}$.`),
      q("Ordonnée du symétrique de $E$ par rapport à l'axe des abscisses :", valeur(-e[1]), "symetrique", `Il a pour coordonnées $${C(e[0], -e[1])}$.`),
      q("Que peut-on toujours dire du quadrilatère $EFE'F'$ ?", qcmMelange("C'est un parallélogramme.", "C'est un rectangle.", "C'est un losange."), "symetrique", "$O$ est le milieu des diagonales $[EE']$ et $[FF']$."),
    ]];
  }),
  exo(3, "La température d'une chambre froide", () => {
    const t = [entier(1, 4), entier(-2, 0), entier(-5, -3)], u = entier(-2, 1), v = [t[0], t[1], t[2], t[2], u];
    return [`On a relevé la température (en °C) toutes les deux heures.${repere({ x: [0, 8], y: [-5, 4], ux: 42, noms: ["heures", "°C"], segments: v.slice(1).map((w, i) => [2 * i, v[i], 2 * i + 2, w, COULEURS.bleu]), points: v.map((w, i) => ["", 2 * i, w]), alt: "Température en fonction du temps" })}`, [
      q("Température au départ, en °C :", valeur(v[0]), "lire", `Pour l'abscisse $0$, on lit $${v[0]}$.`),
      q("Température au bout de $2$ heures, en °C :", valeur(v[1]), "lire", `Pour l'abscisse $2$, on lit $${v[1]}$.`),
      q("Quelle est la température la plus basse, en °C ?", valeur(t[2]), "lire", `C'est la plus petite ordonnée : $${t[2]}$.`),
      q("De combien de degrés la température augmente-t-elle entre $6$ h et $8$ h ?", valeur(u - t[2]), "distance", `$${u} - (${t[2]}) = ${u - t[2]}$.`),
    ]];
  }),
  exo(4, "Aire d'un triangle", () => {
    const x = entier(-5, -1), X = entier(1, 5), y = entier(-4, -1), h = entier(2, 6), c = entier(x, X);
    return [`L'unité est $1$ cm sur chaque axe. On donne $A${C(x, y)}$, $B${C(X, y)}$ et $C${C(c, y + h)}$.`, [
      q("Longueur $AB$, en cm :", valeur(X - x), "distance", `$A$ et $B$ ont la même ordonnée : $${X} - (${x}) = ${X - x}$.`),
      q("Longueur de la hauteur issue de $C$, en cm :", valeur(h), "distance", `$[AB]$ est horizontal, la hauteur est verticale : $${y + h} - (${y}) = ${h}$.`),
      q("Aire du triangle $ABC$, en cm² :", valeur(((X - x) * h) / 2), "distance", `$\\dfrac{${X - x} \\times ${h}}{2} = ${nb(((X - x) * h) / 2)}$.`),
    ]];
  }),
  exo(4, "Suivre un parcours", () => {
    const e = entier(3, 6), n = entier(4, 7), o = entier(e + 1, 10), s = entier(n + 1, 11);
    return [`L'unité est $10$ m sur chaque axe. On part de l'origine. On avance de $${10 * e}$ m vers la droite, de $${10 * n}$ m vers le haut, de $${10 * o}$ m vers la gauche, puis de $${10 * s}$ m vers le bas.`, [
      q("Quelles sont les coordonnées après les deux premiers déplacements ?", qcmMelange(`$${C(e, n)}$`, `$${C(n, e)}$`, `$${C(10 * e, 10 * n)}$`), "echelle", `$${10 * e}$ m correspondent à $${e}$ unités.`),
      q("Abscisse du point d'arrivée :", valeur(e - o), "placer", `$${e} - ${o} = ${e - o}$.`),
      q("Ordonnée du point d'arrivée :", valeur(n - s), "placer", `$${n} - ${s} = ${n - s}$.`),
      q("De combien de mètres faut-il ensuite avancer vers la droite pour revenir sur l'axe des ordonnées ?", valeur(10 * (o - e)), "echelle", `$${o - e}$ unités, soit $${10 * (o - e)}$ m.`),
    ]];
  }),
  exo(5, "Une suite de points", () => {
    const a = entier(1, 3), r = entier(2, 4), h = entier(1, 4), k = choix([20, 30, 50]), m = 2 * entier(15, 30) + 1;
    return [`On place $P_1${C(a, h)}$, $P_2${C(a + r, -h)}$, $P_3${C(a + 2 * r, h)}$, $P_4${C(a + 3 * r, -h)}$, et on continue de la même façon.`, [
      q("Abscisse de $P_5$ :", valeur(a + 4 * r), "placer", `On ajoute $${r}$ à chaque étape : $${a + 4 * r}$.`),
      q(`Abscisse de $P_{${k}}$ :`, valeur(a + (k - 1) * r), "placer", `On ajoute $${k - 1}$ fois $${r}$ à $${a}$ : $${a + (k - 1) * r}$.`),
      q(`Ordonnée de $P_{${k}}$ :`, valeur(-h), "symetrique", `$${k}$ est pair : l'ordonnée est $-${h}$.`),
      q(`Quel est le numéro du point d'abscisse $${a + (m - 1) * r}$ ?`, valeur(m), "placer", `$${a + (m - 1) * r} - ${a} = ${(m - 1) * r}$ et $${(m - 1) * r} \\div ${r} = ${m - 1}$ étapes après $P_1$ : c'est $P_{${m}}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
