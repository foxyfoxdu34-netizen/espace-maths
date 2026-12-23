// Banque d'exercices interactifs : Troisième, Repérage sur une droite et dans le plan.
import { entier, entierNonNul, choix, nb, par, valeur, fraction, expr, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, repere, droiteGraduee } from "../college-maths.js";

const competences = {
  abscisse: fiche("Lire l'abscisse d'un point sur une droite graduée", "Lire l'abscisse d'un point"),
  droite: comp("Distance et milieu sur une droite graduée", "2. Distance et milieu sur une droite graduée"),
  coordonnees: fiche("Lire ou placer un point dans un repère", "Lire ou placer un point dans un repère"),
  repere: comp("Repère du plan et coordonnées", "3. Repère du plan et coordonnées"),
  symetrie: comp("Figures et symétries dans un repère", "4. Figures et symétries dans un repère"),
  longueur: fiche("Calculer une longueur dans un repère avec Pythagore", "Calculer une longueur dans un repère avec Pythagore"),
};

const REP = { x: [-6, 6], y: [-5, 5] };
const pt = (n, [a, b]) => `${n}(${a}\\,;${b})`;
const point = (m = 5, k = 4) => [entierNonNul(-m, m), entierNonNul(-k, k)];
const rac = (n) => { const r = Math.sqrt(n); return Number.isInteger(r) ? valeur(r) : expr(`sqrt(${n})`, `\\sqrt{${n}}`); };
const texRac = (n) => (Number.isInteger(Math.sqrt(n)) ? String(Math.sqrt(n)) : `\\sqrt{${n}}`);
// Droite graduée où l'unité est partagée en d parts ; le point est sur une graduation intermédiaire
function droiteQ(d) {
  const a = choix([-2, -1, 0]), b = a + 3;
  let k; do k = entier(a * d + 1, b * d - 1); while (k % d === 0);
  return { k, fig: droiteGraduee({ a, b, pas: 1 / d, etiquettes: [a, a + 1, a + 2, b], points: [["A", k / d]] }) };
}

const automatismes = [
  () => {
    const { k, fig } = droiteQ(10);
    return q(`Lire l'abscisse du point $A$ (nombre décimal).${fig}`, valeur(k / 10), "abscisse", `Chaque unité est partagée en $10$ : une graduation vaut $0{,}1$ et $A$ a pour abscisse $${nb(k / 10)}$.`);
  },
  () => {
    const d = choix([3, 4, 5]), { k, fig } = droiteQ(d);
    return q(`Lire l'abscisse du point $A$ (fraction ou nombre décimal).${fig}`, fraction(k, d), "abscisse", `Chaque unité est partagée en $${d}$ parts égales : une graduation vaut $\\dfrac{1}{${d}}$. $A$ est à $${Math.abs(k)}$ graduations ${k < 0 ? "à gauche" : "à droite"} de $0$ : son abscisse est $${k < 0 ? "-" : ""}\\dfrac{${Math.abs(k)}}{${d}}$.`);
  },
  () => {
    const a = entier(-9, 9); let b; do b = entier(-9, 9); while (b === a);
    return q(`Sur une droite graduée (en cm), $A$ a pour abscisse $${a}$ et $B$ a pour abscisse $${b}$. Quelle est la distance $AB$, en cm ?`, valeur(Math.abs(a - b)), "droite", `On soustrait la plus petite abscisse à la plus grande : $${Math.max(a, b)} - ${par(Math.min(a, b))} = ${Math.abs(a - b)}$.`);
  },
  () => {
    const a = entier(-9, 9); let b; do b = entier(-9, 9); while (b === a);
    return q(`Sur une droite graduée, $A$ a pour abscisse $${a}$ et $B$ a pour abscisse $${b}$. Quelle est l'abscisse du milieu de $[AB]$ ?`, fraction(a + b, 2), "droite", `$\\dfrac{${a} + ${par(b)}}{2} = ${nb((a + b) / 2)}$.`);
  },
  () => {
    const A = point(), i = entier(0, 1);
    return q(`Lire l'${i ? "ordonnée" : "abscisse"} du point $A$.${repere({ ...REP, points: [["A", ...A]] })}`, valeur(A[i]), "coordonnees", `$A$ a pour coordonnées $(${A[0]}\\,;${A[1]})$ : l'abscisse se lit sur l'axe horizontal, l'ordonnée sur l'axe vertical.`);
  },
  () => {
    let c, noms = ["A", "B", "C", "D"];
    do c = point(4, 3); while (Math.abs(c[0]) === Math.abs(c[1]));
    const P = [c, [c[1], c[0]], [-c[0], c[1]], [c[0], -c[1]]], ordre = noms.map((_, i) => i).sort(() => Math.random() - 0.5);
    const pts = ordre.map((k, i) => [noms[i], ...P[k]]);
    return q(`Quel point a pour coordonnées $(${c[0]}\\,;${c[1]})$ ?${repere({ ...REP, points: pts })}`, qcm(noms.map((n) => `$${n}$`), ordre.indexOf(0)), "coordonnees", `On part de l'origine : $${c[0]}$ sur l'axe horizontal, puis $${c[1]}$ sur l'axe vertical.`);
  },
  () => {
    const t = choix([0, 1, 2]), n = entierNonNul(-6, 6), P = t === 0 ? [n, 0] : t === 1 ? [0, n] : [n, entierNonNul(-6, 6)];
    return q(`Le point $${pt("M", P)}$ est situé :`, qcm(["sur l'axe des abscisses", "sur l'axe des ordonnées", "sur aucun des deux axes"], t), "repere", t === 0 ? "Son ordonnée est nulle : il est sur l'axe des abscisses." : t === 1 ? "Son abscisse est nulle : il est sur l'axe des ordonnées." : "Aucune de ses coordonnées n'est nulle.");
  },
  () => {
    const A = point(8, 8), i = entier(0, 1), t = choix([0, 1, 2]), S = [[A[0], -A[1]], [-A[0], A[1]], [-A[0], -A[1]]][t];
    return q(`Quelle est l'${i ? "ordonnée" : "abscisse"} du symétrique de $${pt("A", A)}$ par rapport à ${["l'axe des abscisses", "l'axe des ordonnées", "l'origine du repère"][t]} (repère orthonormé) ?`, valeur(S[i]), "symetrie", `Le symétrique a pour coordonnées $(${S[0]}\\,;${S[1]})$.`);
  },
  () => {
    const A = point(), h = choix([true, false]), d = entier(2, 8), B = h ? [A[0] + d, A[1]] : [A[0], A[1] - d];
    return q(`Dans un repère orthonormé, $${pt("A", A)}$ et $${pt("B", B)}$. Quelle est la distance $AB$ ?`, valeur(d), "longueur", `Les deux points ont la même ${h ? "ordonnée : on soustrait les abscisses" : "abscisse : on soustrait les ordonnées"}, $AB = ${d}$.`);
  },
  () => {
    const [u, v, h] = choix([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]]), A = [entier(-5, 0), entier(-5, 0)];
    return q(`Dans un repère orthonormé, $${pt("A", A)}$ et $${pt("B", [A[0] + u, A[1] + v])}$. Calculer $AB$.`, valeur(h), "longueur", `$AB$ est l'hypoténuse d'un triangle rectangle de côtés $${u}$ et $${v}$ : $AB^2 = ${u * u} + ${v * v} = ${h * h}$, donc $AB = ${h}$.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Les points $(2\\,;5)$ et $(5\\,;2)$ sont confondus.", false, "La première coordonnée est toujours l'abscisse : ce sont deux points différents.", "repere"],
      ["L'origine du repère a pour coordonnées $(0\\,;0)$.", true, "C'est le point d'intersection des deux axes.", "repere"],
      ["Tous les points d'ordonnée $3$ sont sur une même droite.", true, "C'est la droite parallèle à l'axe des abscisses qui passe par $(0\\,;3)$.", "repere"],
      ["Deux points symétriques par rapport à l'axe des abscisses ont la même abscisse.", true, "Seule l'ordonnée change de signe.", "symetrie"],
      ["Sur une droite graduée, une distance peut être négative.", false, "Une distance est toujours positive ou nulle.", "droite"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Lire des coordonnées", () => {
    const A = point(), B = [entierNonNul(-5, 5), 0]; let C; do C = point(); while (C[0] === A[0] && C[1] === A[1]);
    return [`On a placé trois points dans un repère.${repere({ ...REP, points: [["A", ...A], ["B", ...B], ["C", ...C]] })}`, [
      q("Abscisse de $A$ :", valeur(A[0]), "coordonnees", `$${pt("A", A)}$.`),
      q("Ordonnée de $A$ :", valeur(A[1]), "coordonnees", `$${pt("A", A)}$.`),
      q("Ordonnée de $B$ :", valeur(0), "repere", "$B$ est sur l'axe des abscisses."),
      q("Abscisse de $C$ :", valeur(C[0]), "coordonnees", `$${pt("C", C)}$.`),
    ]];
  }),
  exo(1, "Sur une droite graduée", () => {
    const a = entier(-6, -1), b = entier(1, 8);
    return [`Sur une droite graduée d'origine $O$, $A$ a pour abscisse $${a}$ et $B$ a pour abscisse $${b}$.`, [
      q("Calculer la distance $OA$.", valeur(-a), "droite", `C'est la distance entre $0$ et $${a}$ : $${-a}$.`),
      q("Calculer la distance $AB$.", valeur(b - a), "droite", `$${b} - (${a}) = ${b - a}$.`),
      q("Abscisse du milieu $I$ de $[AB]$ :", fraction(a + b, 2), "droite", `$\\dfrac{${a} + ${b}}{2} = ${nb((a + b) / 2)}$.`),
      q("Abscisse du symétrique de $A$ par rapport à $B$ :", valeur(2 * b - a), "droite", `On ajoute $AB = ${b - a}$ à l'abscisse de $B$ : $${b} + ${b - a} = ${2 * b - a}$.`),
    ]];
  }),
  exo(2, "Compléter un rectangle", () => {
    const x = entier(-5, -1), y = entier(-4, -1), l = entier(3, 6), h = entier(2, 5), A = [x, y], B = [x + l, y], C = [x + l, y + h];
    return [`$A$, $B$ et $C$ sont trois sommets d'un rectangle $ABCD$ dans un repère orthonormé.${repere({ ...REP, points: [["A", ...A], ["B", ...B], ["C", ...C]] })}`, [
      q("Abscisse de $D$ :", valeur(x), "symetrie", `$D$ a la même abscisse que $A$ : $${x}$.`),
      q("Ordonnée de $D$ :", valeur(y + h), "symetrie", `$D$ a la même ordonnée que $C$ : $${y + h}$.`),
      q("Aire du rectangle (en carreaux) :", valeur(l * h), "longueur", `$AB = ${l}$ et $BC = ${h}$ : $${l} \\times ${h} = ${l * h}$.`),
      q("Périmètre du rectangle (en unités) :", valeur(2 * (l + h)), "longueur", `$2 \\times (${l} + ${h}) = ${2 * (l + h)}$.`),
    ]];
  }),
  exo(2, "Symétries", () => {
    const A = point(5, 4);
    return [`Dans un repère orthonormé d'origine $O$, on donne $${pt("A", A)}$. $B$ est le symétrique de $A$ par rapport à l'axe des abscisses, $C$ est le symétrique de $A$ par rapport à $O$.`, [
      q("Ordonnée de $B$ :", valeur(-A[1]), "symetrie", `$${pt("B", [A[0], -A[1]])}$.`),
      q("Abscisse de $C$ :", valeur(-A[0]), "symetrie", `$${pt("C", [-A[0], -A[1]])}$.`),
      q("Le triangle $ABC$ est :", qcmMelange("rectangle en $B$", "rectangle en $A$", "équilatéral"), "symetrie", "$(AB)$ est parallèle à l'axe des ordonnées et $(BC)$ est parallèle à l'axe des abscisses : elles sont perpendiculaires."),
      q("Aire du triangle $ABC$ (en carreaux) :", valeur(2 * Math.abs(A[0] * A[1])), "longueur", `$\\dfrac{AB \\times BC}{2} = \\dfrac{${2 * Math.abs(A[1])} \\times ${2 * Math.abs(A[0])}}{2} = ${2 * Math.abs(A[0] * A[1])}$.`),
    ]];
  }),
  exo(3, "Une longueur dans un repère", () => {
    const u = entier(2, 7), v = entier(2, 6), A = [entier(-5, -2), entier(-4, -2)], B = [A[0] + u, A[1] + v], n = u * u + v * v;
    return [`Dans un repère orthonormé, $${pt("A", A)}$ et $${pt("B", B)}$. On place $${pt("H", [B[0], A[1]])}$.${repere({ x: [-6, 6], y: [-5, 5], points: [["A", ...A], ["B", ...B], ["H", B[0], A[1]]], polygones: [[A, [B[0], A[1]], B]] })}`, [
      q("Calculer $AH$.", valeur(u), "longueur", `$${B[0]} - (${A[0]}) = ${u}$.`),
      q("Calculer $BH$.", valeur(v), "longueur", `$${B[1]} - (${A[1]}) = ${v}$.`),
      q("Valeur exacte de $AB$ :", rac(n), "longueur", `$AHB$ est rectangle en $H$ : $AB^2 = ${u}^2 + ${v}^2 = ${n}$, donc $AB = ${texRac(n)}$.`),
    ]];
  }),
  exo(3, "Lire une carte", () => {
    const A = point(4, 4), B = [A[0] > 0 ? A[0] - entier(5, 7) : A[0] + entier(5, 7), A[1] > 0 ? A[1] - entier(4, 6) : A[1] + entier(4, 6)], e = choix([50, 100, 200]);
    const u = Math.abs(A[0] - B[0]), v = Math.abs(A[1] - B[1]), d = Math.sqrt(u * u + v * v) * e;
    return [`Sur ce plan d'un quartier, un carreau a un côté de $${e}$ m. L'école est en $E$ et la gare en $G$.${repere({ ...REP, points: [["E", ...A], ["G", ...B]] })}`, [
      q("Abscisse de la gare :", valeur(B[0]), "coordonnees", `$${pt("G", B)}$.`),
      q("Longueur, en m, du trajet de l'école à la gare en suivant les lignes du quadrillage :", valeur((u + v) * e), "longueur", `$${u} + ${v} = ${u + v}$ carreaux, soit $${(u + v) * e}$ m.`),
      q("Distance à vol d'oiseau, en m, arrondie à l'unité :", arrondie(d, 0), "longueur", `$\\sqrt{${u}^2 + ${v}^2} \\times ${e} \\approx ${arrondi(d, 0)}$ m.`),
    ]];
  }),
  exo(4, "Nature d'un triangle", () => {
    const u = entier(2, 5), v = entier(1, 4), rect = choix([true, false]), A = [0, 0], B = [u, v], C = rect ? [-v, u] : [-v, u + 1];
    const d = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2, ab = d(A, B), ac = d(A, C), bc = d(B, C);
    return [`Dans un repère orthonormé d'origine $A$, on donne $${pt("B", B)}$ et $${pt("C", C)}$.`, [
      q("Calculer $AB^2$.", valeur(ab), "longueur", `$${u}^2 + ${v}^2 = ${ab}$.`),
      q("Calculer $AC^2$.", valeur(ac), "longueur", `$${v}^2 + ${C[1]}^2 = ${ac}$.`),
      q("Calculer $BC^2$.", valeur(bc), "longueur", `$${u + v}^2 + ${par(C[1] - v)}^2 = ${bc}$.`),
      q("Le triangle $ABC$ est-il rectangle en $A$ ?", qcm(["Oui", "Non"], ab + ac === bc ? 0 : 1), "longueur", `$AB^2 + AC^2 = ${ab + ac}$ et $BC^2 = ${bc}$ : ${ab + ac === bc ? "égalité, il est rectangle en $A$ (réciproque de Pythagore)" : "pas d'égalité, il n'est pas rectangle en $A$ (contraposée de Pythagore)"}.`),
    ]];
  }),
  exo(4, "Aire d'un triangle quelconque", () => {
    const b = entier(5, 9), h = entier(3, 7), x = entier(-4, -1), y = entier(-3, 0), t = entier(1, b - 1), C = [x + t, y + h], n = t * t + h * h;
    return [`Dans un repère orthonormé, $${pt("A", [x, y])}$, $${pt("B", [x + b, y])}$ et $${pt("C", C)}$.`, [
      q("Calculer $AB$.", valeur(b), "longueur", `$${x + b} - (${x}) = ${b}$.`),
      q("Quelle est la longueur de la hauteur issue de $C$ ?", valeur(h), "longueur", `$(AB)$ est parallèle à l'axe des abscisses : la hauteur mesure $${y + h} - ${par(y)} = ${h}$.`),
      q("Aire du triangle $ABC$ (en carreaux) :", valeur((b * h) / 2), "longueur", `$\\dfrac{${b} \\times ${h}}{2} = ${nb((b * h) / 2)}$.`),
      q("Valeur exacte de $AC$ :", rac(n), "longueur", `$AC^2 = ${t}^2 + ${h}^2 = ${n}$, donc $AC = ${texRac(n)}$.`),
    ]];
  }),
  exo(5, "Des points à égale distance de l'origine", () => {
    const [a, b, r] = choix([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), k = entier(1, r - 1), y2 = r * r - k * k;
    return [`Dans un repère orthonormé d'origine $O$, on trace le cercle de centre $O$ qui passe par $A(${a}\\,;${b})$.`, [
      q("Quel est le rayon du cercle ?", valeur(r), "longueur", `$OA^2 = ${a * a} + ${b * b} = ${r * r}$, donc $OA = ${r}$.`),
      q(`Le point $B(-${b}\\,;${a})$ est-il sur ce cercle ?`, qcm(["Oui", "Non"], 0), "longueur", `$OB^2 = ${b * b} + ${a * a} = ${r * r}$ : oui.`),
      q(`Un point du cercle a pour abscisse $${k}$ et une ordonnée positive. Quelle est cette ordonnée (valeur exacte) ?`, rac(y2), "longueur", `$${k}^2 + y^2 = ${r * r}$, donc $y^2 = ${y2}$ et $y = ${texRac(y2)}$.`),
      q("Combien de points du cercle sont situés sur les axes du repère ?", valeur(4), "repere", `$(${r}\\,;0)$, $(-${r}\\,;0)$, $(0\\,;${r})$ et $(0\\,;-${r})$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
