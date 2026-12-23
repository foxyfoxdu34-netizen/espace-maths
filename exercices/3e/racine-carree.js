// Banque d'exercices interactifs : Troisième, Racine carrée.
import { entier, choix, nb, valeur, expr, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, repere, COULEURS } from "../college-maths.js";

const competences = {
  definition: comp("Racine carrée d'un nombre positif", "1. Racine carrée d'un nombre positif"),
  encadrer: fiche("Encadrer une racine carrée par deux entiers", "Encadrer une racine carrée"),
  equation: fiche("Résoudre une équation x² = a", "Résoudre une équation x² = a"),
  graphique: fiche("Résoudre graphiquement x² = a", "Lire graphiquement les solutions de x² = a"),
  probleme: comp("Problèmes avec des racines carrées", "5. Problèmes avec des racines carrées"),
  aire: fiche("Retrouver une longueur à partir d'une aire", "Retrouver une longueur à partir d'une aire"),
};

const nonCarre = (a, b) => { let n; do n = entier(a, b); while (Number.isInteger(Math.sqrt(n))); return n; };
const rac = (n) => { const r = Math.sqrt(n); return Number.isInteger(r) ? valeur(r) : expr(`sqrt(${n})`, `\\sqrt{${n}}`); };
const texRac = (n) => (Number.isInteger(Math.sqrt(n)) ? String(Math.sqrt(n)) : `\\sqrt{${n}}`);
const carre = (x) => x * x;
const parabole = (a) => repere({ x: [-4, 4], y: [-2, 11], ux: 36, uy: 22, courbes: [{ f: carre, nom: "y = x²", en: 2.6 }, ...(a === undefined ? [] : [{ f: () => a, couleur: COULEURS.rouge }])], alt: "Courbe d'équation y = x²" });

const automatismes = [
  () => { const n = entier(0, 12); return q(`Calculer $\\sqrt{${n * n}}$.`, valeur(n), "definition", `$${n}$ est positif et $${n}^2 = ${n * n}$.`); },
  () => { const n = entier(2, 12); return q(`Calculer $${n}^2$.`, valeur(n * n), "definition", `$${n} \\times ${n} = ${n * n}$.`); },
  () => {
    const n = nonCarre(2, 60);
    return q(`Calculer $(\\sqrt{${n}})^2$.`, valeur(n), "definition", `Par définition, $\\sqrt{${n}}$ est le nombre positif dont le carré est $${n}$.`);
  },
  () => {
    const n = entier(2, 12);
    return q(`Calculer $\\sqrt{(-${n})^2}$.`, valeur(n), "definition", `$(-${n})^2 = ${n * n}$ et $\\sqrt{${n * n}} = ${n}$ : une racine carrée est toujours positive.`);
  },
  () => {
    const [t, v, c] = choix([["\\sqrt{0{,}25}", 0.5, "$0{,}5^2 = 0{,}25$"], ["\\sqrt{0{,}49}", 0.7, "$0{,}7^2 = 0{,}49$"], ["\\sqrt{0{,}01}", 0.1, "$0{,}1^2 = 0{,}01$"], ["\\sqrt{1{,}44}", 1.2, "$1{,}2^2 = 1{,}44$"], ["\\sqrt{400}", 20, "$20^2 = 400$"], ["\\sqrt{900}", 30, "$30^2 = 900$"], ["\\sqrt{2\\,500}", 50, "$50^2 = 2\\,500$"], ["\\sqrt{10^6}", 1000, "$(10^3)^2 = 10^6$"]]);
    return q(`Calculer $${t}$.`, valeur(v), "definition", `${c}.`);
  },
  () => {
    const [a, b] = choix([[1, 2], [2, 3], [3, 4], [5, 6], [4, 9], [7, 10], [1, 8]]);
    return q(`Calculer $\\sqrt{\\dfrac{${a * a}}{${b * b}}}$.`, expr(`(${a})/(${b})`, `\\dfrac{${a}}{${b}}`), "definition", `$\\left(\\dfrac{${a}}{${b}}\\right)^2 = \\dfrac{${a * a}}{${b * b}}$.`);
  },
  () => {
    const n = nonCarre(3, 140), k = Math.floor(Math.sqrt(n));
    return q(`$\\sqrt{${n}}$ est compris entre deux entiers consécutifs. Quel est le plus petit des deux ?`, valeur(k), "encadrer", `$${k}^2 = ${k * k} < ${n} < ${(k + 1) ** 2} = ${k + 1}^2$, donc $${k} < \\sqrt{${n}} < ${k + 1}$.`);
  },
  () => {
    const k = entier(3, 11), n = k * k + choix([-1, 1]);
    return q(`Quel est l'entier le plus proche de $\\sqrt{${n}}$ ?`, valeur(k), "encadrer", `$${n}$ est très proche de $${k * k} = ${k}^2$.`);
  },
  () => {
    const n = entier(2, 12);
    return q(`Quelle est la solution négative de l'équation $x^2 = ${n * n}$ ?`, valeur(-n), "equation", `Les solutions sont $${n}$ et $-${n}$.`);
  },
  () => {
    const n = nonCarre(2, 50);
    return q(`Quelle est la solution positive de l'équation $x^2 = ${n}$ ? (valeur exacte)`, rac(n), "equation", `Les solutions sont $\\sqrt{${n}}$ et $-\\sqrt{${n}}$.`);
  },
  () => {
    const a = choix([entier(1, 40), 0, -entier(1, 40)]);
    return q(`Combien l'équation $x^2 = ${a}$ a-t-elle de solutions ?`, valeur(a > 0 ? 2 : a === 0 ? 1 : 0), "equation", a > 0 ? `$${a} > 0$ : deux solutions, $${texRac(a)}$ et $-${texRac(a)}$.` : a === 0 ? "Une seule solution : $0$." : "Un carré n'est jamais négatif : aucune solution.");
  },
  () => {
    const c = entier(2, 12);
    return q(`Un carré a pour aire $${c * c}$ cm². Combien mesure son côté, en cm ?`, valeur(c), "aire", `$\\sqrt{${c * c}} = ${c}$ cm.`);
  },
  () => {
    const a = choix([1, 4, 9]), n = Math.sqrt(a);
    return q(`On a tracé la courbe d'équation $y = x^2$ et la droite d'équation $y = ${a}$. Lire la plus petite solution de $x^2 = ${a}$.${parabole(a)}`, valeur(-n), "graphique", `Les points d'intersection ont pour abscisses $-${n}$ et $${n}$ : la plus petite solution est $-${n}$.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["$\\sqrt{9 + 16} = \\sqrt{9} + \\sqrt{16}$.", false, "$\\sqrt{25} = 5$ alors que $3 + 4 = 7$.", "definition"],
      ["$\\sqrt{-4} = -2$.", false, "La racine carrée d'un nombre négatif n'existe pas : aucun carré n'est négatif.", "definition"],
      ["$-\\sqrt{7}$ est une solution de $x^2 = 7$.", true, "$(-\\sqrt{7})^2 = 7$.", "equation"],
      ["$\\sqrt{2}$ est exactement égal à $1{,}414$.", false, "$1{,}414^2 = 1{,}999\\,396$ : c'est une valeur approchée.", "encadrer"],
      ["La droite d'équation $y = -3$ ne coupe pas la courbe d'équation $y = x^2$.", true, "$x^2 \\geqslant 0$ : la courbe est au-dessus de l'axe des abscisses.", "graphique"],
      ["Si on double le côté d'un carré, son aire est doublée.", false, "Elle est multipliée par $2^2 = 4$.", "aire"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Trois équations", () => {
    const n = entier(3, 11), m = nonCarre(2, 40), p = entier(1, 30);
    return ["Résoudre les équations suivantes.", [
      q(`Solution positive de $x^2 = ${n * n}$ :`, valeur(n), "equation", `$x = ${n}$ ou $x = -${n}$.`),
      q(`Solution négative de $x^2 = ${m}$ (valeur exacte) :`, expr(`-sqrt(${m})`, `-\\sqrt{${m}}`), "equation", `$x = \\sqrt{${m}}$ ou $x = -\\sqrt{${m}}$.`),
      q(`Nombre de solutions de $x^2 = -${p}$ :`, valeur(0), "equation", "Un carré n'est jamais négatif."),
    ]];
  }),
  exo(1, "Le jardin carré", () => {
    const c = entier(5, 20), p = choix([3, 4, 5, 8]);
    return [`Un jardin carré a une aire de $${c * c}$ m². On veut l'entourer d'une clôture qui coûte $${p}$ € le mètre.`, [
      q("Quelle est la longueur du côté du jardin, en m ?", valeur(c), "aire", `$\\sqrt{${c * c}} = ${c}$ m.`),
      q("Quelle est la longueur de la clôture, en m ?", valeur(4 * c), "aire", `$4 \\times ${c} = ${4 * c}$ m.`),
      q("Quel est le prix de la clôture, en euros ?", valeur(4 * c * p), "probleme", `$${4 * c} \\times ${p} = ${4 * c * p}$ €.`),
    ]];
  }),
  exo(2, "Encadrer de plus en plus près", () => {
    const n = nonCarre(5, 90), r = Math.sqrt(n), k = Math.floor(r), d = Math.floor(r * 10) / 10, e = Math.round((d + 0.1) * 10) / 10, c = (x) => nb(Math.round(x * x * 100) / 100);
    return [`On cherche une valeur approchée de $\\sqrt{${n}}$. La calculatrice est autorisée pour calculer des carrés.`, [
      q(`Quel est le plus grand entier dont le carré est inférieur à $${n}$ ?`, valeur(k), "encadrer", `$${k}^2 = ${k * k} < ${n}$ et $${k + 1}^2 = ${(k + 1) ** 2} > ${n}$.`),
      q(`Quel est le plus grand nombre à un chiffre après la virgule dont le carré est inférieur à $${n}$ ?`, valeur(d), "encadrer", `$${nb(d)}^2 = ${c(d)} < ${n}$ et $${nb(e)}^2 = ${c(e)} > ${n}$.`),
      q(`Donner l'arrondi au centième de $\\sqrt{${n}}$.`, arrondie(r, 2), "encadrer", `$\\sqrt{${n}} \\approx ${arrondi(r, 2)}$.`),
    ]];
  }),
  exo(2, "Lire sur la parabole", () => {
    const [a, r] = choix([[4, 2], [9, 3], [1, 1]]), b = choix([2, 3, 5, 6, 7]);
    return [`Voici la courbe d'équation $y = x^2$.${parabole()}`, [
      q(`Combien de points de la courbe ont pour ordonnée $${a}$ ?`, valeur(2), "graphique", `Deux points, d'abscisses $-${r}$ et $${r}$.`),
      q(`Quelle est l'abscisse positive du point de la courbe d'ordonnée $${a}$ ?`, valeur(r), "graphique", `$${r}^2 = ${a}$.`),
      q(`La solution positive de $x^2 = ${b}$ est comprise entre deux entiers consécutifs. Quel est le plus petit ?`, valeur(Math.floor(Math.sqrt(b))), "graphique", `$\\sqrt{${b}} \\approx ${arrondi(Math.sqrt(b), 1)}$.`),
      q("Combien de points de la courbe ont pour ordonnée $-1$ ?", valeur(0), "graphique", "La courbe est au-dessus de l'axe des abscisses."),
    ]];
  }),
  exo(3, "Équations à transformer", () => {
    const n = entier(2, 9), a = entier(2, 5), b = entier(1, 20), m = nonCarre(2, 30), c = entier(1, 15);
    return ["Se ramener à une équation de la forme $x^2 = a$, puis donner la solution positive (valeur exacte).", [
      q(`$x^2 + ${b} = ${n * n + b}$`, valeur(n), "equation", `$x^2 = ${n * n}$ : $x = ${n}$ ou $x = -${n}$.`),
      q(`$${a}x^2 = ${a * n * n}$`, valeur(n), "equation", `$x^2 = ${a * n * n} \\div ${a} = ${n * n}$.`),
      q(`$x^2 - ${c} = ${m - c}$`, rac(m), "equation", `$x^2 = ${m}$ : $x = \\sqrt{${m}}$ ou $x = -\\sqrt{${m}}$.`),
    ]];
  }),
  exo(3, "Diagonale d'un écran", () => {
    const [a, b] = choix([[6, 8], [9, 12], [12, 16], [5, 7], [4, 9], [10, 15], [12, 5]]), n = a * a + b * b;
    return [`Un écran rectangulaire mesure $${a}$ dm sur $${b}$ dm. On note $d$ la longueur de sa diagonale, en dm.`, [
      q("Calculer $d^2$.", valeur(n), "probleme", `Théorème de Pythagore : $d^2 = ${a}^2 + ${b}^2 = ${n}$.`),
      q("Donner la valeur exacte de $d$.", rac(n), "probleme", `$d$ est positif, donc $d = ${texRac(n)}$.`),
      q("Donner l'arrondi de $d$ au dixième.", arrondie(Math.sqrt(n), 1), "encadrer", `$d \\approx ${arrondi(Math.sqrt(n), 1)}$ dm.`),
    ]];
  }),
  exo(4, "Aire d'un disque", () => {
    const r = entier(3, 9), A = entier(20, 90), x = Math.sqrt(A / Math.PI);
    return ["On rappelle que l'aire d'un disque de rayon $r$ est $\\pi r^2$.", [
      q(`Un disque a une aire de $${r * r}\\pi$ cm². Quel est son rayon, en cm ?`, valeur(r), "aire", `$\\pi r^2 = ${r * r}\\pi$, donc $r^2 = ${r * r}$ et $r = ${r}$.`),
      q(`Un autre disque a une aire de $${A}$ cm². Calculer l'arrondi de $r^2$ au centième.`, arrondie(A / Math.PI, 2), "aire", `$r^2 = \\dfrac{${A}}{\\pi} \\approx ${arrondi(A / Math.PI, 2)}$.`),
      q("Quel est l'arrondi de son rayon au dixième, en cm ?", arrondie(x, 1), "aire", `$r = \\sqrt{\\dfrac{${A}}{\\pi}} \\approx ${arrondi(x, 1)}$ cm.`),
    ]];
  }),
  exo(4, "Durée d'une chute", () => {
    const t = entier(2, 6), k = choix([1, 2, 3]) * 10 + choix([1, 3, 7]);
    return ["Un objet lâché sans vitesse parcourt en chute libre une distance $d$ (en m) en $t$ secondes, avec $d = 5t^2$.", [
      q(`Quelle distance parcourt-il en $${t}$ secondes ?`, valeur(5 * t * t), "probleme", `$5 \\times ${t}^2 = ${5 * t * t}$ m.`),
      q(`Combien de secondes dure une chute de $${5 * (t + 1) ** 2}$ m ?`, valeur(t + 1), "probleme", `$t^2 = ${(t + 1) ** 2}$ et $t$ est positif : $t = ${t + 1}$ s.`),
      q(`Donner la durée exacte, en secondes, d'une chute de $${5 * k}$ m.`, rac(k), "probleme", `$t^2 = ${k}$, donc $t = ${texRac(k)}$ s.`),
      q("Si la durée de chute double, par combien la distance est-elle multipliée ?", valeur(4), "probleme", "$5 \\times (2t)^2 = 4 \\times 5t^2$."),
    ]];
  }),
  exo(5, "Méthode de Héron", () => {
    const a = choix([2, 3, 5, 6, 7]), u0 = a === 2 ? 1 : a === 3 ? 1 : 2;
    const u1p = u0 * u0 + a, u1q = 2 * u0, u2p = u1p * u1p + a * u1q * u1q, u2q = 2 * u1p * u1q;
    const u2 = u2p / u2q, d = Math.abs(u2 - Math.sqrt(a));
    return [`Pour approcher $\\sqrt{${a}}$, on part de $u = ${u0}$ et on remplace plusieurs fois $u$ par la moyenne de $u$ et de $\\dfrac{${a}}{u}$.`, [
      q("Calculer le premier nombre obtenu.", expr(`(${u1p})/(${u1q})`, nb(u1p / u1q)), "encadrer", `$\\dfrac{1}{2} \\times \\left(${u0} + \\dfrac{${a}}{${u0}}\\right) = ${nb(u1p / u1q)}$.`),
      q("Calculer le nombre suivant (arrondi au millième).", arrondie(u2, 3), "encadrer", `$\\dfrac{1}{2} \\times \\left(${nb(u1p / u1q)} + \\dfrac{${a}}{${nb(u1p / u1q)}}\\right) \\approx ${arrondi(u2, 3)}$.`),
      q(`Donner l'arrondi au millième de $\\sqrt{${a}}$.`, arrondie(Math.sqrt(a), 3), "encadrer", `$\\sqrt{${a}} \\approx ${arrondi(Math.sqrt(a), 3)}$.`),
      q("L'écart entre le deuxième nombre obtenu et la valeur exacte est-il inférieur à $0{,}1$ ?", qcm(["Oui", "Non"], d < 0.1 ? 0 : 1), "encadrer", `L'écart est environ $${arrondi(d, 4)}$.`),
    ]];
  }),
  exo(5, "Agrandir un carré", () => {
    const c = entier(3, 9), k = choix([2, 3, 5]);
    return [`Un carré a un côté de $${c}$ cm. On construit un carré dont l'aire est $${k}$ fois plus grande.`, [
      q("Quelle est l'aire du nouveau carré, en cm² ?", valeur(k * c * c), "aire", `$${k} \\times ${c}^2 = ${k * c * c}$.`),
      q("Quelle est la longueur exacte de son côté, en cm ?", expr(`${c}*sqrt(${k})`, `\\sqrt{${k * c * c}}`), "aire", `C'est le nombre positif dont le carré est $${k * c * c}$ : $\\sqrt{${k * c * c}}$, qui est aussi égal à $${c}\\sqrt{${k}}$.`),
      q("Par quel nombre a-t-on multiplié la longueur du côté ?", qcmMelange(`$\\sqrt{${k}}$`, `$${k}$`, `$${k * k}$`, `$\\dfrac{${k}}{2}$`), "aire", `Multiplier le côté par $\\sqrt{${k}}$ multiplie l'aire par $(\\sqrt{${k}})^2 = ${k}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
