// Banque d'exercices interactifs : Troisième, Fonctions.
import { entier, entierNonNul, choix, nb, par, valeur, fraction, texFrac, expr, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, tableau, repere, lin, linT, COULEURS, X } from "../college-maths.js";

const competences = {
  vocabulaire: comp("Vocabulaire : image, antécédent", "1. Notion de fonction, image et antécédent"),
  calcul: fiche("Calculer une image ou un antécédent", "Calculer une image ou un antécédent"),
  lecture: fiche("Lire une image ou des antécédents sur un graphique", "Lire une image ou des antécédents sur un graphique"),
  lineaire: comp("Fonctions linéaires", "3. Fonctions linéaires"),
  affine: comp("Fonctions affines", "4. Fonctions affines"),
  coefficients: fiche("Lire les coefficients d'une fonction affine", "Déterminer les coefficients d'une fonction affine sur un graphique"),
  carre: comp("Fonction carré", "5. Fonction carré"),
  graphique: fiche("Résoudre graphiquement une équation ou une inéquation", "Résoudre graphiquement une équation ou une inéquation"),
};

const L = (a, b) => expr(linT(a, b), lin(a, b), X);
const REP = { x: [-5, 5], y: [-5, 6] };
// Parabole à points entiers f(x) = s(x − p)² + r, sommet visible
function courbe() {
  const s = choix([1, -1]), p = entier(-2, 2), r = s > 0 ? entier(-4, 0) : entier(1, 5), f = (x) => s * (x - p) ** 2 + r;
  return { s, p, r, f, fig: repere({ ...REP, courbes: [{ f }], alt: "Courbe représentative de la fonction f" }) };
}
// Droite y = ax + b lisible sur le quadrillage
function droite(entiers = false) {
  const a = choix(entiers ? [-2, -1, 1, 2] : [-3, -2, -1, -0.5, 0.5, 1, 2, 3]), b = entierNonNul(-3, 4);
  return { a, b, f: (x) => a * x + b, fig: (plus = {}) => repere({ ...REP, courbes: [{ f: (x) => a * x + b }], alt: "Droite représentant la fonction affine f", ...plus }) };
}
const calc = (a, x, b) => `${a === 1 ? "" : a === -1 ? "-" : nb(a) + " \\times "}${a === 1 ? x : par(x)}${b ? ` ${b < 0 ? "-" : "+"} ${Math.abs(b)}` : ""}`;

const automatismes = [
  () => {
    const a = entierNonNul(-6, 6), b = entier(-9, 9), x = entier(-5, 5);
    return q(`$f(x) = ${lin(a, b)}$. Calculer $f(${x})$.`, valeur(a * x + b), "calcul", `$f(${x}) = ${calc(a, x, b)} = ${a * x + b}$.`);
  },
  () => {
    const a = entierNonNul(-6, 6), b = entierNonNul(-9, 9), x = entier(-6, 6), y = a * x + b;
    return q(`$f(x) = ${lin(a, b)}$. Quel est l'antécédent de $${y}$ par $f$ ?`, valeur(x), "calcul", `On résout $${lin(a, b)} = ${y}$ : $${lin(a, 0)} = ${y - b}$, donc $x = ${x}$.`);
  },
  () => {
    const x = entier(-8, 8), y = entier(-20, 20), t = choix([true, false]);
    return q(`On sait que $f(${x}) = ${y}$. Compléter : « ${t ? `$${y}$ est … de $${x}$` : `$${x}$ est … de $${y}$`} par $f$ ».`, qcm(["l'image", "un antécédent"], t ? 0 : 1), "vocabulaire", `$f(${x}) = ${y}$ signifie que l'image de $${x}$ est $${y}$ et que $${x}$ est un antécédent de $${y}$.`);
  },
  () => {
    const c = courbe(); let x; do x = c.p + entier(-2, 2); while (c.f(x) < -5 || c.f(x) > 6);
    return q(`Lire l'image de $${x}$ par la fonction $f$.${c.fig}`, valeur(c.f(x)), "lecture", `Le point de la courbe d'abscisse $${x}$ a pour ordonnée $${c.f(x)}$.`);
  },
  () => {
    const c = courbe(), k = c.r + c.s * choix([1, 4]), n = Math.sqrt(Math.abs(k - c.r)), g = choix([true, false]);
    return q(`$${k}$ a deux antécédents par $f$. Lire le plus ${g ? "grand" : "petit"}.${c.fig}`, valeur(c.p + (g ? n : -n)), "lecture", `La droite horizontale passant par l'ordonnée $${k}$ coupe la courbe aux points d'abscisses $${c.p - n}$ et $${c.p + n}$.`);
  },
  () => {
    const v = [-2, -1, 0, 1, 3], a = choix([-3, -2, 2, 3]), b = entierNonNul(-5, 5), i = entier(0, 4), t = choix([true, false]), w = v.map((x) => a * x + b);
    return q(`Voici un tableau de valeurs d'une fonction $f$ :${tableau(["$x$", ...v.map((x) => `$${x}$`)], ["$f(x)$", ...w.map((x) => `$${x}$`)])}${t ? `Quelle est l'image de $${v[i]}$ ?` : `Lire un antécédent de $${w[i]}$.`}`, valeur(t ? w[i] : v[i]), "vocabulaire", `D'après le tableau, $f(${v[i]}) = ${w[i]}$.`);
  },
  () => {
    const a = entierNonNul(-7, 7), b = entierNonNul(-9, 9), t = entier(0, 3), F = [[lin(a, 0), 0], [lin(a, b), 1], [`${a}x^2`.replace(/^1x/, "x").replace(/^-1x/, "-x"), 2], [lin(a, 0) + ` + ${Math.abs(b)} - ${Math.abs(b)}`, 0]][t];
    return q(`La fonction $f : x \\mapsto ${F[0]}$ est :`, qcm(["linéaire", "affine mais pas linéaire", "ni linéaire ni affine"], F[1]), "affine", ["Elle est de la forme $x \\mapsto ax$ : linéaire (et donc aussi affine).", "Elle est de la forme $x \\mapsto ax + b$ avec $b \\neq 0$ : affine mais pas linéaire.", "Elle contient $x^2$ : elle n'est ni linéaire ni affine."][F[1]]);
  },
  () => {
    const d = droite(), t = choix([true, false]);
    return t
      ? q(`$f(x) = ax + b$ est représentée par cette droite. Lire $b$.${d.fig()}`, valeur(d.b), "coefficients", `$b$ est l'ordonnée du point où la droite coupe l'axe des ordonnées : $b = ${d.b}$.`)
      : q(`$f(x) = ax + b$ est représentée par cette droite. Déterminer $a$.${d.fig()}`, valeur(d.a), "coefficients", `Quand on avance de $1$ vers la droite, on ${d.a > 0 ? "monte" : "descend"} de $${nb(Math.abs(d.a))}$ : $a = ${nb(d.a)}$.`);
  },
  () => {
    const x = entierNonNul(-9, 9), t = choix([true, false]);
    return t
      ? q(`$f$ est la fonction carré. Calculer $f(${x})$.`, valeur(x * x), "carre", `$${par(x)}^2 = ${x * x}$.`)
      : q(`$f$ est la fonction carré. Quel est l'antécédent négatif de $${x * x}$ ?`, valeur(-Math.abs(x)), "carre", `Les antécédents de $${x * x}$ sont $-${Math.abs(x)}$ et $${Math.abs(x)}$.`);
  },
  () => {
    const x1 = entier(1, 6), x = x1 * choix([1, -1]), a = entierNonNul(-6, 6);
    return q(`$f$ est une fonction linéaire et $f(${x}) = ${a * x}$. Quel est son coefficient ?`, valeur(a), "lineaire", `$a = \\dfrac{f(${x})}{${x}} = \\dfrac{${a * x}}{${x}} = ${a}$.`);
  },
  () => {
    const d = droite(true), x = entier(-1, 1), k = d.f(x);
    return q(`Résoudre graphiquement $f(x) = ${k}$.${d.fig({ courbes: [{ f: d.f }, { f: () => k, couleur: COULEURS.rouge }] })}`, valeur(x), "graphique", `La droite représentant $f$ coupe la droite horizontale d'équation $y = ${k}$ au point d'abscisse $${x}$.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Un nombre peut avoir plusieurs images par une fonction.", false, "Un nombre a au plus une image ; c'est un nombre d'arrivée qui peut avoir plusieurs antécédents.", "vocabulaire"],
      ["Par la fonction carré, $-4$ a deux antécédents.", false, "Un carré n'est jamais négatif : $-4$ n'a aucun antécédent.", "carre"],
      ["Une fonction linéaire est représentée par une droite passant par l'origine.", true, "$f(0) = a \\times 0 = 0$.", "lineaire"],
      ["Une fonction affine est toujours représentée par une droite.", true, "C'est une propriété des fonctions affines.", "affine"],
      ["La représentation graphique de la fonction carré est une droite.", false, "C'est une parabole.", "carre"],
      ["Le point $(2\\,;5)$ est sur la courbe de $f$ signifie que $f(2) = 5$.", true, "L'abscisse est le nombre de départ, l'ordonnée est son image.", "lecture"],
      ["Le point $(3\\,;0)$ est sur la courbe de $f$ signifie que $f(0) = 3$.", false, "Cela signifie que $f(3) = 0$.", "lecture"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Images et antécédents par le calcul", () => {
    const a = entier(2, 6), b = entierNonNul(-9, 9), x = -entier(1, 5), y = entier(2, 6);
    return [`$f$ est la fonction définie par $f(x) = ${lin(a, b)}$.`, [
      q(`Image de $${x}$ :`, valeur(a * x + b), "calcul", `$${calc(a, x, b)} = ${a * x + b}$.`),
      q("Image de $0$ :", valeur(b), "calcul", `$f(0) = ${b}$.`),
      q(`Antécédent de $${a * y + b}$ :`, valeur(y), "calcul", `$${lin(a, b)} = ${a * y + b}$ donne $${a}x = ${a * y}$, donc $x = ${y}$.`),
      q("La fonction $f$ est :", qcm(["linéaire", "affine mais pas linéaire"], 1), "affine", `$b = ${b} \\neq 0$.`),
    ]];
  }),
  exo(1, "Lire une courbe", () => {
    const c = courbe(), k = c.r + c.s * 4, z = c.p + 1;
    return [`Voici la courbe représentative d'une fonction $f$.${c.fig}`, [
      q(`Image de $${c.p}$ :`, valeur(c.r), "lecture", `Le point d'abscisse $${c.p}$ a pour ordonnée $${c.r}$.`),
      q(`$f(${z}) = \\dots$`, valeur(c.f(z)), "lecture", `Le point d'abscisse $${z}$ a pour ordonnée $${c.f(z)}$.`),
      q(`Combien $${k}$ a-t-il d'antécédents, d'après le graphique ?`, valeur(2), "lecture", `La droite horizontale d'ordonnée $${k}$ coupe la courbe en deux points, d'abscisses $${c.p - 2}$ et $${c.p + 2}$.`),
      q(`Combien $${c.r - c.s}$ a-t-il d'antécédents, d'après le graphique ?`, valeur(0), "lecture", `Aucun point de la courbe n'a pour ordonnée $${c.r - c.s}$.`),
    ]];
  }),
  exo(2, "Déterminer une fonction affine sur un graphique", () => {
    const d = droite(), X0 = 2;
    return [`La droite représente une fonction affine $f(x) = ax + b$.${d.fig()}`, [
      q("Lire $b$.", valeur(d.b), "coefficients", `La droite coupe l'axe des ordonnées en $${d.b}$.`),
      q("Déterminer $a$.", valeur(d.a), "coefficients", `Pour $1$ unité vers la droite, on ${d.a > 0 ? "monte" : "descend"} de $${nb(Math.abs(d.a))}$.`),
      q("Écrire l'expression de $f(x)$.", L(d.a, d.b), "affine", `$f(x) = ${lin(d.a, d.b)}$.`),
      q("Calculer l'image de $10$.", valeur(10 * d.a + d.b), "calcul", `$${calc(d.a, 10, d.b)} = ${nb(10 * d.a + d.b)}$.`),
    ]];
  }),
  exo(2, "La fonction carré", () => {
    const x = entier(2, 7), k = choix([2, 3, 5, 6, 7, 10]);
    return ["$f$ est la fonction carré : $f(x) = x^2$.", [
      q(`$f(-${x}) = \\dots$`, valeur(x * x), "carre", `$(-${x})^2 = ${x * x}$.`),
      q(`Combien $${x * x}$ a-t-il d'antécédents ?`, valeur(2), "carre", `$-${x}$ et $${x}$.`),
      q(`Quel est l'antécédent positif de $${k}$ (valeur exacte) ?`, expr(`sqrt(${k})`, `\\sqrt{${k}}`), "carre", `$x^2 = ${k}$ a pour solutions $\\sqrt{${k}}$ et $-\\sqrt{${k}}$.`),
      q("Quand on multiplie $x$ par $3$, par combien $f(x)$ est-il multiplié ?", valeur(9), "carre", "$(3x)^2 = 9x^2$."),
    ]];
  }),
  exo(3, "Deux forfaits", () => {
    const p1 = choix([4, 5, 6]), r = choix([2, 3]), p2 = p1 - r, x0 = entier(3, 6), F = r * x0, yM = p1 * (x0 + 2), py = yM > 40 ? 10 : 5, Y = Math.ceil(yM / py) * py;
    return [`Location de vélos : le tarif A est $${p1}$ € par heure ; le tarif B est un forfait de $${F}$ € plus $${p2}$ € par heure. Les prix sont représentés en fonction de la durée $x$, en heures.${repere({ x: [0, 9], y: [0, Y], ux: 42, uy: 240 / Y, py, courbes: [{ f: (x) => p1 * x, nom: "A", en: 1 }, { f: (x) => p2 * x + F, couleur: COULEURS.rouge, nom: "B", en: 7.5 }], noms: ["durée (h)", "prix (€)"] })}`, [
      q("Quelle fonction est linéaire ?", qcm(["celle du tarif A", "celle du tarif B"], 0), "lineaire", `Tarif A : $x \\mapsto ${p1}x$. Sa représentation passe par l'origine.`),
      q("Exprimer le prix du tarif B en fonction de $x$.", L(p2, F), "affine", `$${lin(p2, F)}$.`),
      q("Pour quelle durée, en heures, les deux tarifs sont-ils égaux ?", valeur(x0), "graphique", `Les droites se coupent au point d'abscisse $${x0}$ : $${p1} \\times ${x0} = ${p1 * x0}$ et $${p2} \\times ${x0} + ${F} = ${p2 * x0 + F}$.`),
      q(`Pour une durée supérieure à $${x0}$ h, quel est le tarif le moins cher ?`, qcm(["le tarif A", "le tarif B"], 1), "graphique", `Après $${x0}$ h, la droite du tarif B est en dessous de celle du tarif A.`),
    ]];
  }),
  exo(3, "Fonction affine à partir de deux images", () => {
    const a = entierNonNul(-5, 5), b = entierNonNul(-8, 8), x = entier(1, 5), y0 = entier(2, 5);
    return [`$f$ est une fonction affine telle que $f(0) = ${b}$ et $f(${x}) = ${a * x + b}$. On note $f(x) = ax + b$.`, [
      q("Que vaut $b$ ?", valeur(b), "affine", "$b = f(0)$."),
      q("Que vaut $a$ ?", valeur(a), "affine", `$${x}a + ${par(b)} = ${a * x + b}$, donc $${x === 1 ? "" : x}a = ${a * x}$ et $a = ${a}$.`),
      q(`Calculer $f(-${y0})$.`, valeur(-a * y0 + b), "calcul", `$${calc(a, -y0, b)} = ${-a * y0 + b}$.`),
      q("Quel est l'antécédent de $0$ ?", fraction(-b, a), "calcul", `$${lin(a, b)} = 0$ donne $x = ${texFrac(-b, a)}$.`),
    ]];
  }),
  exo(3, "Équation et inéquation sur un graphique", () => {
    const d = droite(true), x0 = entier(-1, 1), k = d.f(x0), s = d.a > 0 ? 0 : 1;
    return [`La droite bleue représente la fonction affine $f$. La droite rouge a pour équation $y = ${k}$.${d.fig({ courbes: [{ f: d.f }, { f: () => k, couleur: COULEURS.rouge }] })}`, [
      q(`Solution de $f(x) = ${k}$ :`, valeur(x0), "graphique", `Les deux droites se coupent au point d'abscisse $${x0}$.`),
      q(`Les solutions de $f(x) > ${k}$ sont les nombres $x$ tels que :`, qcm([`$x > ${x0}$`, `$x < ${x0}$`], s), "graphique", `La droite bleue est au-dessus de la rouge ${s ? "à gauche" : "à droite"} de $${x0}$.`),
      q("Déterminer l'expression de $f(x)$.", L(d.a, d.b), "coefficients", `$b = ${d.b}$ et $a = ${d.a}$ : $f(x) = ${lin(d.a, d.b)}$.`),
      q("Calculer $f(20)$.", valeur(20 * d.a + d.b), "calcul", `$${calc(d.a, 20, d.b)} = ${20 * d.a + d.b}$.`),
    ]];
  }),
  exo(4, "Programme de calcul et fonction", () => {
    const m = entier(2, 5), p = entier(1, 6), s = entier(1, 5), x = entier(2, 6), A = m - 1, B = m * p;
    return [`Programme : choisir un nombre ; ajouter $${p}$ ; multiplier par $${m}$ ; soustraire le nombre de départ. On note $f(x)$ le résultat obtenu avec le nombre $x$.`, [
      q(`Calculer $f(${x})$.`, valeur(A * x + B), "calcul", `$(${x} + ${p}) \\times ${m} - ${x} = ${A * x + B}$.`),
      q("Donner la forme réduite de $f(x)$.", L(A, B), "affine", `$${m}(x + ${p}) - x = ${m}x + ${B} - x = ${lin(A, B)}$.`),
      q("Quel nombre faut-il choisir pour obtenir $0$ ?", fraction(-B, A), "calcul", `$${lin(A, B)} = 0$ donne $x = ${texFrac(-B, A)}$.`),
      q(`De combien le résultat augmente-t-il quand le nombre choisi augmente de $${s}$ ?`, valeur(A * s), "affine", `L'accroissement est proportionnel : $${A} \\times ${s} = ${A * s}$.`),
    ]];
  }),
  exo(4, "Parabole et droite", () => {
    const [a, b, x1, x2] = choix([[1, 2, -1, 2], [-1, 2, -2, 1], [2, 3, -1, 3], [-2, 3, -3, 1], [1, 6, -2, 3], [-1, 6, -3, 2]]);
    return [`On a tracé la courbe de la fonction carré $f$ (en bleu) et celle de la fonction affine $g$ définie par $g(x) = ${lin(a, b)}$ (en rouge).${repere({ x: [-4, 4], y: [-2, 10], ux: 38, uy: 26, courbes: [{ f: (x) => x * x }, { f: (x) => a * x + b, couleur: COULEURS.rouge }] })}`, [
      q("Combien l'équation $f(x) = g(x)$ a-t-elle de solutions ?", valeur(2), "graphique", "Les deux courbes ont deux points communs."),
      q("Lire la plus petite solution.", valeur(x1), "graphique", `Au point d'abscisse $${x1}$ : $${par(x1)}^2 = ${x1 * x1}$ et $g(${x1}) = ${a * x1 + b}$.`),
      q("Lire la plus grande solution.", valeur(x2), "graphique", `Au point d'abscisse $${x2}$ : $${x2}^2 = ${x2 * x2}$ et $g(${x2}) = ${a * x2 + b}$.`),
      q("Entre ces deux solutions, on a :", qcm(["$f(x) < g(x)$", "$f(x) > g(x)$"], 0), "graphique", "La parabole est en dessous de la droite entre les deux points d'intersection."),
    ]];
  }),
  exo(5, "Aire maximale d'un enclos", () => {
    const m = choix([4, 5, 6]), P = 4 * m, x = entier(1, m - 1);
    return [`Un enclos rectangulaire a un périmètre de $${P}$ m. On note $x$ la longueur d'un côté, en m, et $A(x)$ son aire, en m².${repere({ x: [0, 2 * m], y: [0, m * m], ux: 360 / (2 * m), uy: 260 / (m * m), py: m > 4 ? 5 : 2, courbes: [{ f: (t) => t * (2 * m - t) }], noms: ["x", "A(x)"] })}`, [
      q("Exprimer la longueur de l'autre côté en fonction de $x$.", L(-1, 2 * m), "affine", `Le demi-périmètre vaut $${2 * m}$ : l'autre côté mesure $${2 * m} - x$.`),
      q(`Calculer $A(${x})$.`, valeur(x * (2 * m - x)), "calcul", `$${x} \\times ${2 * m - x} = ${x * (2 * m - x)}$ m².`),
      q("Lire la valeur de $x$ pour laquelle l'aire est maximale.", valeur(m), "lecture", `Le point le plus haut de la courbe a pour abscisse $${m}$.`),
      q("Quelle est alors l'aire, en m² ?", valeur(m * m), "calcul", `$${m} \\times ${m} = ${m * m}$ : l'enclos est un carré.`),
    ]];
  }),
  exo(5, "Celsius et Fahrenheit", () => {
    const c = 5 * entier(1, 8), k = 5 * entier(9, 14), F = (x) => 1.8 * x + 32;
    return ["La température en degrés Fahrenheit est une fonction affine $f$ de la température $x$ en degrés Celsius. On sait que $f(0) = 32$ et $f(100) = 212$.", [
      q("Quel est le coefficient $a$ de cette fonction ?", valeur(1.8), "affine", "$100a + 32 = 212$ donne $a = 1{,}8$."),
      q(`Convertir $${c}$ °C en degrés Fahrenheit.`, valeur(F(c)), "calcul", `$1{,}8 \\times ${c} + 32 = ${nb(F(c))}$ °F.`),
      q(`Convertir $${nb(F(k))}$ °F en degrés Celsius.`, valeur(k), "calcul", `$1{,}8x + 32 = ${nb(F(k))}$ donne $x = ${nb(F(k) - 32)} \\div 1{,}8 = ${k}$ °C.`),
      q("Pour quelle température les deux échelles donnent-elles le même nombre ?", valeur(-40), "calcul", "$1{,}8x + 32 = x$ donne $0{,}8x = -32$, donc $x = -40$."),
    ]];
  }),
];

export default { competences, automatismes, exercices };
