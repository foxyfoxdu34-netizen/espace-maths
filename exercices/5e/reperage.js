// Banque d'exercices interactifs : Cinquième, Repérage sur une droite et dans le plan.
import { entier, entierNonNul, choix, nb, valeur, fraction, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, repere, droiteGraduee } from "../college-maths.js";

const competences = {
  droite: fiche("Lire une abscisse sur une droite graduée", "Lire une abscisse sur une droite graduée"),
  fractions: comp("Abscisses fractionnaires", "2. Abscisses fractionnaires"),
  lire: fiche("Lire les coordonnées d'un point", "Lire les coordonnées d'un point"),
  placer: fiche("Placer un point de coordonnées données", "Placer un point de coordonnées données"),
  repere: comp("Repère du plan", "3. Repère du plan"),
  unites: comp("Unités différentes sur les axes", "4. Unités différentes sur les axes"),
  graduer: fiche("Choisir une graduation adaptée", "Choisir une graduation adaptée"),
};
const R = (x) => Math.round(x * 1e6) / 1e6;
const C = (x, y) => `(${nb(x)} \\,;\\, ${nb(y)})`;
const plan = (points, o = {}) => repere({ x: [-6, 6], y: [-4, 4], noms: ["x", "y"], points, alt: "Repère et points à lire", ...o });
const pt = () => [entierNonNul(-5, 5), entierNonNul(-4, 4)];
function points(n) { const vus = new Set(), P = []; while (P.length < n) { const p = pt(); if (!vus.has(String(p))) { vus.add(String(p)); P.push(p); } } return P; }
const ou = (k) => `$${Math.abs(k)}$ graduation${Math.abs(k) > 1 ? "s" : ""} à ${k < 0 ? "gauche" : "droite"} de $0$`;

const automatismes = [
  () => { const u = choix([1, 2, 5, 10, 20]), k = entierNonNul(-5, 5); return q(`Quelle est l'abscisse du point $A$ ?${droiteGraduee({ a: -5 * u, b: 5 * u, pas: u, etiquettes: [-5 * u, 0, 5 * u], points: [["A", k * u]] })}`, valeur(k * u), "droite", `Il y a $5$ intervalles entre $0$ et $${5 * u}$ : une graduation vaut $${u}$. $A$ est à ${ou(k)} : $${k * u}$.`); },
  () => { const n = choix([2, 4, 5, 10]); let k; do k = entierNonNul(-2 * n + 1, 2 * n - 1); while (k % n === 0); return q(`Quelle est l'abscisse du point $B$ ?${droiteGraduee({ a: -2, b: 2, pas: 1 / n, etiquettes: [-2, -1, 0, 1, 2], points: [["B", k / n]] })}`, valeur(R(k / n)), "droite", `Une graduation vaut $1 \\div ${n} = ${nb(1 / n)}$. $B$ est à ${ou(k)} : $${nb(k / n)}$.`); },
  () => { const n = choix([3, 6, 7]), k = choix([1, 2, 4, 5].filter((v) => v % n && v < 2 * n)) * choix([1, 1, -1]); return q(`Quelle est l'abscisse du point $C$, sous forme de fraction ?${droiteGraduee({ a: -2, b: 2, pas: 1 / n, etiquettes: [-2, -1, 0, 1, 2], points: [["C", k / n]] })}`, fraction(k, n), "fractions", `L'unité est partagée en $${n}$ parts égales. $C$ est à ${ou(k)}.`); },
  () => { const n = choix([4, 5, 8, 10]), p = choix([0.1, 0.5, 2, 5, 10, 25]), a = entier(0, 5) * n * p; return q(`Sur une droite graduée, il y a $${n}$ intervalles entre $${nb(R(a))}$ et $${nb(R(a + n * p))}$. Combien vaut une graduation ?`, valeur(p), "droite", `$${nb(R(n * p))} \\div ${n} = ${nb(p)}$.`); },
  () => { const a = entier(2, 12), k = entier(1, 9); return q(`De $${a}$ à $${a + 1}$, il y a $10$ intervalles. Quelle est l'abscisse de la $${k}$${k === 1 ? "ʳᵉ" : "ᵉ"} graduation après $${a}$ ?`, valeur(R(a + k / 10)), "droite", `Une graduation vaut $0{,}1$ : $${a} + ${nb(k / 10)} = ${nb(R(a + k / 10))}$.`); },
  () => { const [p, n] = points(2), t = choix([0, 1]); return q(`Quelle est l'${["abscisse", "ordonnée"][t]} du point $A$ ?${plan([["A", ...p], ["B", ...n]])}`, valeur(p[t]), "lire", `$A${C(...p)}$ : l'abscisse se lit sur l'axe horizontal, l'ordonnée sur l'axe vertical.`); },
  () => { let p; do p = pt(); while (Math.abs(p[0]) === Math.abs(p[1])); return q(`Quelles sont les coordonnées du point $M$ ?${plan([["M", ...p]])}`, qcmMelange(`$${C(...p)}$`, `$${C(p[1], p[0])}$`, `$${C(-p[0], p[1])}$`, `$${C(p[0], -p[1])}$`), "lire", `On lit d'abord l'abscisse $${p[0]}$, puis l'ordonnée $${p[1]}$.`); },
  () => { let [a, b, c] = points(3), P = { A: a, B: b, C: c }, k = choix(["A", "B", "C"]); return q(`Quel point a pour coordonnées $${C(...P[k])}$ ?${plan([["A", ...a], ["B", ...b], ["C", ...c]])}`, qcm(["$A$", "$B$", "$C$"], "ABC".indexOf(k)), "lire", `On va de $${Math.abs(P[k][0])}$ vers la ${P[k][0] > 0 ? "droite" : "gauche"}, puis de $${Math.abs(P[k][1])}$ vers le ${P[k][1] > 0 ? "haut" : "bas"}.`); },
  () => { const v = entierNonNul(-6, 6), [p, r, c] = choix([[[v, 0], 0, "Son ordonnée est nulle."], [[0, v], 1, "Son abscisse est nulle."], [[v, entierNonNul(-6, 6)], 2, "Ses deux coordonnées sont non nulles."]]); return q(`Où se trouve le point de coordonnées $${C(...p)}$ ?`, qcm(["sur l'axe des abscisses", "sur l'axe des ordonnées", "sur aucun des deux axes"], r), "repere", c); },
  () => { const p = pt(), t = choix([true, false]), h = p[1] > 0 ? "au-dessus de" : "au-dessous de", g = p[0] > 0 ? "à droite de" : "à gauche de"; return q(`Le point $M${C(...p)}$ se trouve, par rapport à l'axe des ${t ? "abscisses" : "ordonnées"} :`, qcm(t ? ["au-dessus de l'axe", "au-dessous de l'axe"] : ["à droite de l'axe", "à gauche de l'axe"], (t ? p[1] : p[0]) > 0 ? 0 : 1), "placer", `Son ${t ? "ordonnée" : "abscisse"} est ${(t ? p[1] : p[0]) > 0 ? "positive" : "négative"} : il est ${t ? h : g} cet axe.`); },
  () => { const p = [entier(1, 5), entier(1, 4) * 20], t = choix([0, 1]); return q(`Quelle est l'${["abscisse", "ordonnée"][t]} du point $P$ ?${repere({ x: [0, 6], y: [0, 100], ux: 45, uy: 1.5, py: 20, noms: ["x", "y"], points: [["P", ...p]] })}`, valeur(p[t]), "unites", `$1$ carreau vaut $1$ horizontalement et $20$ verticalement : $P${C(...p)}$.`); },
  () => { const u = choix([5, 10, 20, 25, 50]), n = entier(3, 9), t = choix([true, false]); return t ? q(`Sur un axe, $1$ cm représente $${u}$ unités. Que représentent $${n}$ cm ?`, valeur(n * u), "graduer", `$${n} \\times ${u} = ${n * u}$.`) : q(`Sur un axe, $1$ cm représente $${u}$ unités. À combien de centimètres de l'origine place-t-on $${n * u}$ ?`, valeur(n), "graduer", `$${n * u} \\div ${u} = ${n}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Les points $(2\\,;\\,5)$ et $(5\\,;\\,2)$ sont confondus.", false, "L'ordre des coordonnées compte.", "repere"],
      ["L'axe des ordonnées est l'axe vertical.", true, "L'axe horizontal est celui des abscisses.", "repere"],
      ["L'origine du repère a pour coordonnées $(0\\,;\\,0)$.", true, "Elle est sur les deux axes.", "repere"],
      ["Sur une droite graduée, $-4$ est à droite de $-2$.", false, "$-4 < -2$ : il est à gauche.", "droite"],
      ["L'unité doit être la même sur les deux axes d'un repère orthogonal.", false, "Elle peut être différente : il faut lire les graduations de chaque axe.", "unites"],
      ["Si une unité est partagée en $4$, une graduation vaut $0{,}4$.", false, "$1 \\div 4 = 0{,}25$.", "droite"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Trois abscisses", () => {
    const u = choix([2, 5, 10]), [a, b, c] = [-entier(3, 5), -entier(1, 2), entier(1, 4)];
    return [`Lire l'abscisse de chaque point.${droiteGraduee({ a: -5 * u, b: 5 * u, pas: u, etiquettes: [-5 * u, 0, 5 * u], points: [["A", a * u], ["B", b * u], ["C", c * u]] })}`, [
      q("Valeur d'une graduation :", valeur(u), "droite", `$${5 * u} \\div 5 = ${u}$.`),
      q("Abscisse de $A$ :", valeur(a * u), "droite", `$A$ est à ${ou(a)}.`),
      q("Abscisse de $B$ :", valeur(b * u), "droite", `$B$ est à ${ou(b)}.`),
      q("Abscisse de $C$ :", valeur(c * u), "droite", `$C$ est à ${ou(c)}.`),
    ]];
  }),
  exo(1, "Lire dans un repère", () => {
    const [a, b] = points(2), y = entierNonNul(-3, 3);
    return [`Lire les coordonnées demandées.${plan([["K", ...a], ["L", ...b], ["M", 0, y]])}`, [
      q("Abscisse de $K$ :", valeur(a[0]), "lire", `$K${C(...a)}$.`),
      q("Ordonnée de $K$ :", valeur(a[1]), "lire", `$K${C(...a)}$.`),
      q("Abscisse de $L$ :", valeur(b[0]), "lire", `$L${C(...b)}$.`),
      q("Abscisse de $M$ :", valeur(0), "repere", `$M$ est sur l'axe des ordonnées : $M${C(0, y)}$.`),
    ]];
  }),
  exo(2, "Des dixièmes", () => {
    const a = entier(2, 8), k = entier(1, 4), m = entier(6, 9);
    return [`Une partie d'une droite graduée est dessinée ci-dessous.${droiteGraduee({ a, b: a + 1, pas: 0.1, etiquettes: [a, a + 1], points: [["A", a + k / 10], ["B", a + m / 10]] })}`, [
      q("Valeur d'une graduation :", valeur(0.1), "droite", "Il y a $10$ intervalles entre deux entiers qui se suivent."),
      q("Abscisse de $A$ :", valeur(R(a + k / 10)), "droite", `$${a} + ${k} \\times 0{,}1 = ${nb(R(a + k / 10))}$.`),
      q("Abscisse de $B$ :", valeur(R(a + m / 10)), "droite", `$${a} + ${m} \\times 0{,}1 = ${nb(R(a + m / 10))}$.`),
    ]];
  }),
  exo(2, "Abscisses en fractions", () => {
    const n = choix([3, 4, 5]), [a, b] = [entier(1, n - 1), n + entier(1, n - 1)], c = -entier(1, n - 1);
    return [`Donner les abscisses sous forme de fractions.${droiteGraduee({ a: -1, b: 2, pas: 1 / n, etiquettes: [-1, 0, 1, 2], points: [["A", a / n], ["B", b / n], ["C", c / n]] })}`, [
      q("Abscisse de $A$ :", fraction(a, n), "fractions", `L'unité est partagée en $${n}$ : $\\dfrac{${a}}{${n}}$.`),
      q("Abscisse de $B$ :", fraction(b, n), "fractions", `$\\dfrac{${b}}{${n}}$, soit $1 + \\dfrac{${b - n}}{${n}}$.`),
      q("Abscisse de $C$ :", fraction(c, n), "fractions", `$-\\dfrac{${-c}}{${n}}$, car $C$ est à gauche de $0$.`),
    ]];
  }),
  exo(3, "Compléter un rectangle", () => {
    const [x1, x2, y1, y2] = [-entier(1, 5), entier(1, 5), -entier(1, 3), entier(1, 4)];
    return [`$A${C(x1, y1)}$, $B${C(x2, y1)}$ et $C${C(x2, y2)}$ sont trois sommets d'un rectangle $ABCD$.${plan([["A", x1, y1], ["B", x2, y1], ["C", x2, y2]])}`, [
      q("Abscisse de $D$ :", valeur(x1), "placer", "$D$ est sur la même verticale que $A$."),
      q("Ordonnée de $D$ :", valeur(y2), "placer", "$D$ est sur la même horizontale que $C$."),
      q("Longueur $AB$, en unités :", valeur(x2 - x1), "repere", `$${x2} - (${x1}) = ${x2 - x1}$.`),
      q("Longueur $BC$, en unités :", valeur(y2 - y1), "repere", `$${y2} - (${y1}) = ${y2 - y1}$.`),
    ]];
  }),
  exo(3, "Deux unités différentes", () => {
    const p = choix([10, 20, 50]), [a, b] = [entier(1, 2), entier(3, 5)], [c, d] = [entier(1, 4), entier(1, 4)];
    return [`Le repère donne la masse d'un colis, en grammes, selon le nombre d'objets.${repere({ x: [0, 6], y: [0, 5 * p], ux: 45, uy: 30 / p, py: p, noms: ["objets", "masse (g)"], points: [["P", a, c * p], ["Q", b, d * p]] })}`, [
      q("Que vaut un carreau sur l'axe vertical ?", valeur(p), "unites", `Les graduations vont de $${p}$ en $${p}$.`),
      q("Ordonnée de $P$ :", valeur(c * p), "unites", `$P${C(a, c * p)}$.`),
      q("Abscisse de $Q$ :", valeur(b), "unites", `$Q${C(b, d * p)}$.`),
      q("Ordonnée de $Q$ :", valeur(d * p), "unites", `$Q${C(b, d * p)}$.`),
    ]];
  }),
  exo(3, "Se déplacer dans un repère", () => {
    const [x, y] = pt(), [d, b, g] = [entier(2, 8), entier(2, 8), entier(1, 5)];
    return [`On part du point $D${C(x, y)}$. On se déplace de $${d}$ unités vers la droite, de $${b}$ unités vers le bas, puis de $${g}$ unité${g > 1 ? "s" : ""} vers la gauche.`, [
      q("Abscisse du point d'arrivée :", valeur(x + d - g), "placer", `$${x} + ${d} - ${g} = ${x + d - g}$.`),
      q("Ordonnée du point d'arrivée :", valeur(y - b), "placer", `$${y} - ${b} = ${y - b}$.`),
      q("Quelle coordonnée change quand on se déplace verticalement ?", qcm(["l'abscisse", "l'ordonnée"], 1), "repere", "L'ordonnée se lit sur l'axe vertical."),
    ]];
  }),
  exo(4, "Choisir une échelle", () => {
    const u = choix([50, 100, 200]), [a, b, c] = [-entier(1, 4) * u - u / 2, entier(2, 5) * u, entier(7, 12) * u + u / 2];
    return [`On veut placer sur une droite graduée les altitudes $${a}$ m, $${b}$ m et $${c}$ m, avec $1$ cm pour $${u}$ m.`, [
      q("Quel est l'écart entre la plus petite et la plus grande altitude, en m ?", valeur(c - a), "graduer", `$${c} - (${a}) = ${c - a}$.`),
      q("Quelle longueur de droite faut-il au moins, en cm ?", valeur((c - a) / u), "graduer", `$${c - a} \\div ${u} = ${nb((c - a) / u)}$.`),
      q(`À combien de centimètres à gauche de l'origine place-t-on $${a}$ m ?`, valeur(-a / u), "graduer", `$${-a} \\div ${u} = ${nb(-a / u)}$.`),
      q(`À combien de centimètres à droite de l'origine place-t-on $${c}$ m ?`, valeur(c / u), "graduer", `$${c} \\div ${u} = ${nb(c / u)}$.`),
    ]];
  }),
  exo(4, "Symétriques dans un repère", () => {
    let p; do p = pt(); while (Math.abs(p[0]) === Math.abs(p[1]));
    const [x, y] = p;
    return [`On donne $M${C(x, y)}$. $N$ est son symétrique par rapport à l'axe des ordonnées, $P$ son symétrique par rapport à l'axe des abscisses et $O$ est l'origine.${plan([["M", x, y], ["O", 0, 0]])}`, [
      q("Abscisse de $N$ :", valeur(-x), "repere", `$N${C(-x, y)}$ : l'ordonnée ne change pas.`),
      q("Ordonnée de $P$ :", valeur(-y), "repere", `$P${C(x, -y)}$ : l'abscisse ne change pas.`),
      q("Quelles sont les coordonnées de l'image de $M$ par le demi-tour de centre $O$ ?", qcmMelange(`$${C(-x, -y)}$`, `$${C(-x, y)}$`, `$${C(x, -y)}$`, `$${C(y, x)}$`), "repere", "$O$ est le milieu : les deux coordonnées changent de signe."),
    ]];
  }),
  exo(5, "Des points alignés", () => {
    const m = entier(2, 4), p = entier(1, 5), n = entier(8, 15), k = entier(20, 40);
    return [`On place $A${C(1, m + p)}$, $B${C(2, 2 * m + p)}$, $C${C(3, 3 * m + p)}$ et on continue de la même façon.`, [
      q("De combien l'ordonnée augmente-t-elle quand l'abscisse augmente de $1$ ?", valeur(m), "repere", `$${2 * m + p} - ${m + p} = ${m}$.`),
      q(`Quelle est l'ordonnée du point d'abscisse $${n}$ ?`, valeur(m * n + p), "placer", `$${m + p} + ${n - 1} \\times ${m} = ${m * n + p}$.`),
      q("Quelle est l'ordonnée du point d'abscisse $0$ ?", valeur(p), "placer", `On recule d'un pas : $${m + p} - ${m} = ${p}$.`),
      q(`Quelle est l'abscisse du point d'ordonnée $${m * k + p}$ ?`, valeur(k), "placer", `$${m * k + p} - ${p} = ${m * k}$ et $${m * k} \\div ${m} = ${k}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
