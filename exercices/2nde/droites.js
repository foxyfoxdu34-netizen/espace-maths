// Banque d'exercices interactifs : Seconde, Droites du plan.
import { entier, entierNonNul, choix, nb, texFrac, texSomme, txtSomme, frac, valeur, fraction, expr, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  cartesienne: { libelle: "Équation cartésienne, vecteur directeur", partie: "Cours", titre: "2. Équation cartésienne" },
  reduite: { libelle: "Équation réduite, pente, ordonnée à l'origine", partie: "Cours", titre: "3. Équation réduite et pente" },
  pente: { libelle: "Coefficient directeur à partir de deux points", partie: "Fiches méthodes", titre: "Déterminer une équation de droite" },
  appartenance: { libelle: "Point sur une droite, tracer une droite", partie: "Cours", titre: "4. Tracer une droite" },
  parallelisme: { libelle: "Droites parallèles ou sécantes", partie: "Cours", titre: "5. Parallélisme et alignement" },
  systemes: { libelle: "Systèmes de deux équations à deux inconnues", partie: "Cours", titre: "6. Systèmes de deux équations à deux inconnues" },
};

const X = ["x"];
const pt = () => [entier(-8, 8), entier(-8, 8)];
const P = (n, A) => `${n}(${A[0]}\\,;${A[1]})`;
const co = (u) => `\\begin{pmatrix} ${u[0]} \\\\ ${u[1]} \\end{pmatrix}`;
const red = (m, p) => `y = ${texSomme([[m, "x"], [p, ""]])}`;
const cart = (a, b, c) => `${texSomme([[a, "x"], [b, "y"], [c, ""]])} = 0`;

const automatismes = [
  () => {
    const m = entierNonNul(-6, 6), p = entier(-9, 9);
    return { texte: `Coefficient directeur de la droite d'équation $${red(m, p)}$ :`, reponse: valeur(m), competence: "reduite", correction: `$y = mx + p$ avec $m = ${m}$.` };
  },
  () => {
    const A = pt(); let B; do B = pt(); while (B[0] === A[0]);
    return { texte: `Coefficient directeur de la droite $(AB)$ avec $${P("A", A)}$ et $${P("B", B)}$ :`, reponse: fraction(B[1] - A[1], B[0] - A[0]), competence: "pente", correction: `$m = \\dfrac{y_B - y_A}{x_B - x_A} = \\dfrac{${B[1] - A[1]}}{${B[0] - A[0]}} = ${texFrac(B[1] - A[1], B[0] - A[0])}$.` };
  },
  () => {
    const a = entierNonNul(-6, 6), b = entierNonNul(-6, 6), c = entier(-9, 9), i = entier(0, 1);
    return { texte: `Donner ${i ? "l'ordonnée" : "l'abscisse"} du vecteur directeur $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$ de la droite d'équation $${cart(a, b, c)}$.`, reponse: valeur(i ? a : -b), competence: "cartesienne", correction: `Pour $ax + by + c = 0$, $\\vec{u}${co([-b, a])}$ est un vecteur directeur.` };
  },
  () => {
    const a = entierNonNul(-6, 6), b = entierNonNul(-6, 6), c = entier(-9, 9);
    const yx = `${texFrac(-a, b) === "1" ? "" : texFrac(-a, b) === "-1" ? "-" : texFrac(-a, b)}x${c === 0 ? "" : ` ${-c / b < 0 ? "-" : "+"} ${texFrac(Math.abs(c), Math.abs(b))}`}`;
    return { texte: `Équation réduite de la droite $${cart(a, b, c)}$ : $y = \\dots$`, reponse: expr(`(${-a})/(${b})*x+(${-c})/(${b})`, yx, X), competence: "reduite", correction: `$${texSomme([[b, "y"]])} = ${texSomme([[-a, "x"], [-c, ""]])}$, donc $y = ${yx}$.` };
  },
  () => {
    const m = entierNonNul(-5, 5), p = entier(-9, 9), x = entier(-6, 6), ok = choix([true, false]);
    const y = m * x + p + (ok ? 0 : entierNonNul(-3, 3));
    return { texte: `Le point $${P("M", [x, y])}$ appartient-il à la droite d'équation $${red(m, p)}$ ?`, reponse: qcm(["Oui", "Non"], ok ? 0 : 1), competence: "appartenance", correction: `$${m} \\times ${par(x)} ${p < 0 ? "-" : "+"} ${Math.abs(p)} = ${m * x + p}$ ${ok ? "=" : "\\neq"} $${y}$.` };
  },
  () => {
    const m = entierNonNul(-5, 5), A = pt();
    const p = A[1] - m * A[0];
    return { texte: `Ordonnée à l'origine de la droite de coefficient directeur $${m}$ passant par $${P("A", A)}$ :`, reponse: valeur(p), competence: "reduite", correction: `$${A[1]} = ${m} \\times ${par(A[0])} + p$, donc $p = ${p}$.` };
  },
  () => {
    const m1 = entierNonNul(-5, 5), p1 = entier(-9, 9), para = choix([true, false]);
    const m2 = para ? m1 : m1 + entierNonNul(-2, 2), p2 = entier(-9, 9);
    return { texte: `Les droites $${red(m1, p1)}$ et $${red(m2, p2)}$ sont-elles parallèles ?`, reponse: qcm(["Oui", "Non"], m1 === m2 ? 0 : 1), competence: "parallelisme", correction: m1 === m2 ? "Même coefficient directeur : parallèles." : "Coefficients directeurs différents : sécantes." };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entierNonNul(-5, 5), k = choix([-2, 2, 3, -1]), para = choix([true, false]);
    const a2 = k * a, b2 = para ? k * b : k * b + entierNonNul(-2, 2);
    const d = a * b2 - a2 * b;
    return { texte: `Les droites $${cart(a, b, entier(-9, 9))}$ et $${cart(a2, b2, entier(-9, 9))}$ sont-elles parallèles ?`, reponse: qcm(["Oui", "Non"], d === 0 ? 0 : 1), competence: "parallelisme", correction: `Vecteurs directeurs $${co([-b, a])}$ et $${co([-b2, a2])}$ : déterminant $${-b} \\times ${par(a2)} - ${par(a)} \\times ${par(-b2)} = ${-b * a2 + a * b2}$ ${d === 0 ? ": parallèles." : "$\\neq 0$ : sécantes."}` };
  },
  () => {
    const x = entier(-6, 6), y = entier(-6, 6), a = entierNonNul(-3, 3), b = entierNonNul(-3, 3), c = entierNonNul(-3, 3), d = entierNonNul(-3, 3);
    if (a * d - b * c === 0) return automatismes[8]();
    const i = entier(0, 1);
    return { texte: `Résoudre $\\begin{cases} ${texSomme([[a, "x"], [b, "y"]])} = ${a * x + b * y} \\\\ ${texSomme([[c, "x"], [d, "y"]])} = ${c * x + d * y} \\end{cases}$. Que vaut $${i ? "y" : "x"}$ ?`, reponse: valeur(i ? y : x), competence: "systemes", correction: `Par substitution ou combinaison : $x = ${x}$ et $y = ${y}$ (on vérifie dans les deux équations).` };
  },
  () => {
    const k = entier(-8, 8);
    return { texte: `Une droite parallèle à l'axe des ordonnées passe par $A(${k}\\,;${entier(-8, 8)})$. Son équation est $x = \\dots$`, reponse: valeur(k), competence: "cartesienne", correction: `Droite verticale : $x = ${k}$ (pas d'équation réduite de la forme $y = mx + p$).` };
  },
  () => {
    const m = entierNonNul(-4, 4), p = entier(-6, 6);
    return { texte: `Abscisse du point d'intersection de la droite $${red(m, p)}$ avec l'axe des abscisses :`, reponse: fraction(-p, m), competence: "appartenance", correction: `$${m === 1 ? "" : m === -1 ? "-" : m}x ${p < 0 ? "-" : "+"} ${Math.abs(p)} = 0 \\iff x = ${texFrac(-p, m)}$.` };
  },
  () => {
    const u = [entierNonNul(-5, 5), entierNonNul(-5, 5)];
    return { texte: `Une droite a pour vecteur directeur $\\vec{u}${co(u)}$. Son coefficient directeur est :`, reponse: fraction(u[1], u[0]), competence: "pente", correction: `$m = \\dfrac{${u[1]}}{${u[0]}} = ${texFrac(u[1], u[0])}$ (un vecteur directeur est $\\begin{pmatrix} 1 \\\\ m \\end{pmatrix}$).` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const A = pt(); let B; do B = pt(); while (B[0] === A[0]);
    const m = frac(B[1] - A[1], B[0] - A[0]);
    return {
      titre: "Équation d'une droite passant par deux points",
      enonce: `$${P("A", A)}$ et $${P("B", B)}$.`,
      questions: [
        { texte: "Coefficient directeur de $(AB)$ :", reponse: fraction(B[1] - A[1], B[0] - A[0]), competence: "pente", correction: `$\\dfrac{${B[1]} - ${par(A[1])}}{${B[0]} - ${par(A[0])}} = ${texFrac(m.p, m.q)}$.` },
        { texte: "Ordonnée à l'origine :", reponse: fraction(A[1] * m.q - m.p * A[0], m.q), competence: "reduite", correction: `$p = y_A - m x_A = ${A[1]} - ${par(texFrac(m.p, m.q))} \\times ${par(A[0])} = ${texFrac(A[1] * m.q - m.p * A[0], m.q)}$.` },
        { texte: "Équation réduite : $y = \\dots$", reponse: expr(`(${m.p})/(${m.q})*x+(${A[1] * m.q - m.p * A[0]})/(${m.q})`, `${texFrac(m.p, m.q)}x + ${par(texFrac(A[1] * m.q - m.p * A[0], m.q))}`, X), competence: "reduite", correction: `$y = ${texFrac(m.p, m.q)}x + ${par(texFrac(A[1] * m.q - m.p * A[0], m.q))}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const a = entierNonNul(-5, 5), b = entierNonNul(-5, 5), c = entier(-9, 9);
    return {
      titre: "Lire une équation cartésienne",
      enonce: `$d$ a pour équation $${cart(a, b, c)}$.`,
      questions: [
        { texte: "Abscisse d'un vecteur directeur $\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$ :", reponse: valeur(-b), competence: "cartesienne", correction: `$\\vec{u}${co([-b, a])}$.` },
        { texte: "Ordonnée du point de $d$ d'abscisse $0$ :", reponse: fraction(-c, b), competence: "appartenance", correction: `$${b === 1 ? "" : b === -1 ? "-" : b}y ${c < 0 ? "-" : "+"} ${Math.abs(c)} = 0$ : $y = ${texFrac(-c, b)}$.` },
        { texte: "Coefficient directeur de $d$ :", reponse: fraction(-a, b), competence: "reduite", correction: `$m = -\\dfrac{a}{b} = ${texFrac(-a, b)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const A = pt(), u = [entierNonNul(-5, 5), entierNonNul(-5, 5)];
    const c = -(u[1] * A[0] - u[0] * A[1]);
    return {
      titre: "Équation cartésienne à partir d'un point et d'un vecteur",
      enonce: `$d$ passe par $${P("A", A)}$ et a pour vecteur directeur $\\vec{u}${co(u)}$. On cherche une équation de la forme $${u[1] === 1 ? "" : u[1] === -1 ? "-" : u[1]}x ${-u[0] < 0 ? "-" : "+"} ${Math.abs(u[0]) === 1 ? "" : Math.abs(u[0])}y + c = 0$.`,
      questions: [
        { texte: "Valeur de $c$ :", reponse: valeur(c), competence: "cartesienne", correction: `$M(x\\,;y) \\in d \\iff \\det(\\overrightarrow{AM}, \\vec{u}) = 0 \\iff ${par(u[1])}(x - ${par(A[0])}) - ${par(u[0])}(y - ${par(A[1])}) = 0$, d'où $c = ${c}$.` },
        { texte: `Le point $${P("B", [A[0] + 2 * u[0], A[1] + 2 * u[1]])}$ appartient-il à $d$ ?`, reponse: qcm(["Oui", "Non"], 0), competence: "appartenance", correction: `$\\overrightarrow{AB} = 2\\vec{u}$ : oui.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const x = entier(-5, 5), y = entier(-5, 5), a = entier(1, 4), b = entierNonNul(-4, 4), c = entierNonNul(-4, 4); let d; do d = entierNonNul(-4, 4); while (a * d - b * c === 0);
    return {
      titre: "Résoudre un système",
      enonce: `On résout $\\begin{cases} ${texSomme([[a, "x"], [b, "y"]])} = ${a * x + b * y} \\\\ ${texSomme([[c, "x"], [d, "y"]])} = ${c * x + d * y} \\end{cases}$.`,
      questions: [
        { texte: "Déterminant $ad - bc$ du système :", reponse: valeur(a * d - b * c), competence: "systemes", correction: `$${a} \\times ${par(d)} - ${par(b)} \\times ${par(c)} = ${a * d - b * c} \\neq 0$ : une unique solution.` },
        { texte: "$x = \\dots$", reponse: valeur(x), competence: "systemes", correction: `On élimine $y$ : $(${a * d - b * c})x = ${(a * x + b * y) * d - (c * x + d * y) * b}$, $x = ${x}$.` },
        { texte: "$y = \\dots$", reponse: valeur(y), competence: "systemes", correction: `On remplace : $y = ${y}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m1 = entierNonNul(-4, 4), m2 = m1 + entierNonNul(-3, 3), x = entier(-5, 5);
    const p1 = entier(-6, 6), p2 = (m1 - m2) * x + p1;
    return {
      titre: "Intersection de deux droites",
      enonce: `$d_1 : ${red(m1, p1)}$ et $d_2 : ${red(m2, p2)}$.`,
      questions: [
        { texte: "Les droites sont :", reponse: qcm(["sécantes", "parallèles", "confondues"], 0), competence: "parallelisme", correction: `$${m1} \\neq ${m2}$ : sécantes.` },
        { texte: "Abscisse du point d'intersection :", reponse: valeur(x), competence: "systemes", correction: `$${texSomme([[m1, "x"], [p1, ""]])} = ${texSomme([[m2, "x"], [p2, ""]])} \\iff ${m1 - m2}x = ${p2 - p1} \\iff x = ${x}$.` },
        { texte: "Ordonnée du point d'intersection :", reponse: valeur(m1 * x + p1), competence: "systemes", correction: `$y = ${m1} \\times ${par(x)} ${p1 < 0 ? "-" : "+"} ${Math.abs(p1)} = ${m1 * x + p1}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m = entierNonNul(-4, 4), p = entier(-6, 6), A = pt();
    const p2 = A[1] - m * A[0];
    return {
      titre: "Parallèle passant par un point",
      enonce: `$d : ${red(m, p)}$ et $${P("A", A)}$. $d'$ est la parallèle à $d$ passant par $A$.`,
      questions: [
        { texte: "Coefficient directeur de $d'$ :", reponse: valeur(m), competence: "parallelisme", correction: `Droites parallèles : même coefficient directeur $${m}$.` },
        { texte: "Ordonnée à l'origine de $d'$ :", reponse: valeur(p2), competence: "reduite", correction: `$${A[1]} = ${m} \\times ${par(A[0])} + p'$ donc $p' = ${p2}$.` },
        { texte: "Les droites $d$ et $d'$ sont-elles confondues ?", reponse: qcm(["Oui", "Non"], p2 === p ? 0 : 1), competence: "parallelisme", correction: p2 === p ? "Même ordonnée à l'origine : confondues ($A \\in d$)." : "Ordonnées à l'origine différentes : strictement parallèles." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const pa = entier(2, 6), pb = entier(pa + 2, 12), n = entier(10, 30), na = entier(1, n - 1);
    return {
      titre: "Problème : billets d'entrée",
      enonce: `Un groupe de $${n}$ personnes paie $${na * pa + (n - na) * pb}$ € au total. Un billet enfant coûte $${pa}$ € et un billet adulte $${pb}$ €. On note $e$ le nombre d'enfants et $a$ le nombre d'adultes.`,
      questions: [
        { texte: "Le système qui modélise la situation est :", reponse: qcmMelange(`$\\begin{cases} e + a = ${n} \\\\ ${pa}e + ${pb}a = ${na * pa + (n - na) * pb} \\end{cases}$`, `$\\begin{cases} e + a = ${na * pa + (n - na) * pb} \\\\ ${pa}e + ${pb}a = ${n} \\end{cases}$`, `$\\begin{cases} e + a = ${n} \\\\ ${pb}e + ${pa}a = ${na * pa + (n - na) * pb} \\end{cases}$`), competence: "systemes", correction: "Une équation pour le nombre de personnes, une pour le prix." },
        { texte: "Nombre d'enfants :", reponse: valeur(na), competence: "systemes", correction: `$a = ${n} - e$ donc $${pa}e + ${pb}(${n} - e) = ${na * pa + (n - na) * pb}$, $${pa - pb}e = ${na * pa + (n - na) * pb - pb * n}$, $e = ${na}$.` },
        { texte: "Nombre d'adultes :", reponse: valeur(n - na), competence: "systemes", correction: `$${n} - ${na} = ${n - na}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = entier(1, 4), b = entierNonNul(-4, 4), k0 = 0;
    return {
      titre: "Droites parallèles avec paramètre",
      enonce: `$d_1 : ${cart(a, b, 3)}$ et $d_2 : kx + 2y - 1 = 0$, où $k$ est un réel.`,
      questions: [
        { texte: "Déterminant d'un vecteur directeur de $d_1$ et d'un vecteur directeur de $d_2$, en fonction de $k$ :", reponse: expr(`${-b}*k+${2 * a}`, texSomme([[-b, "k"], [2 * a, ""]]), ["k"]), competence: "parallelisme", correction: `$${co([-b, a])}$ et $\\begin{pmatrix} -2 \\\\ k \\end{pmatrix}$ : $${par(-b)} \\times k - ${a} \\times (-2) = ${texSomme([[-b, "k"], [2 * a, ""]])}$.` },
        { texte: "Valeur de $k$ pour laquelle $d_1$ et $d_2$ sont parallèles :", reponse: fraction(2 * a, b), competence: "parallelisme", correction: `$${texSomme([[-b, "k"], [2 * a, ""]])} = 0 \\iff k = ${texFrac(2 * a, b)}$.` },
        { texte: `Pour $k = ${k0}$, les droites sont :`, reponse: qcm(["sécantes", "parallèles"], 0), competence: "parallelisme", correction: "Le déterminant n'est pas nul : sécantes." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const A = [entier(-4, 0), entier(-4, 0)], B = [A[0] + 2 * entier(2, 4), A[1] + 2 * entier(-1, 2)], C = [A[0] + 2 * entier(0, 3), A[1] + 2 * entier(3, 5)];
    const I = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], J = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    // médianes (AI) et (BJ) : intersection = centre de gravité
    const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    return {
      titre: "Centre de gravité par les droites",
      enonce: `$${P("A", A)}$, $${P("B", B)}$, $${P("C", C)}$. $I$ est le milieu de $[BC]$, $J$ celui de $[AC]$. On cherche le point d'intersection $G$ des médianes $(AI)$ et $(BJ)$.`,
      questions: [
        { texte: "Abscisse de $I$ :", reponse: valeur(I[0]), competence: "appartenance", correction: `$I(${I[0]}\\,;${I[1]})$.` },
        { texte: "Abscisse de $G$ :", reponse: fraction(A[0] + B[0] + C[0], 3), competence: "systemes", correction: `On résout le système formé par les équations de $(AI)$ et $(BJ)$ : $G\\left(${texFrac(A[0] + B[0] + C[0], 3)}\\,;${texFrac(A[1] + B[1] + C[1], 3)}\\right)$, soit la moyenne des coordonnées des sommets.` },
        { texte: "Ordonnée de $G$ :", reponse: fraction(A[1] + B[1] + C[1], 3), competence: "systemes", correction: `$y_G = \\dfrac{${A[1]} + ${par(B[1])} + ${par(C[1])}}{3} = ${texFrac(A[1] + B[1] + C[1], 3)}$.` },
        { texte: `$G$ est-il sur la droite $(CK)$, $K$ milieu de $[AB]$ ?`, reponse: qcm(["Oui", "Non"], 0), competence: "appartenance", correction: "Les trois médianes sont concourantes en $G$." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
