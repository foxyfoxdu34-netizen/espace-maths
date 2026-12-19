// Banque d'exercices interactifs : Maths expertes, nombres complexes en géométrie.
import { entier, choix, frac, expr, valeur, vraiFaux, qcm, qcmMelange } from "../outils.js";
import { texC, complexe, complexeExpr, touchesComplexes, mul, module2, texAngle, txtAngle, principal } from "../complexes.js";

const competences = {
  quotient: { libelle: "Le quotient (c − a)/(b − a)", partie: "Cours", titre: "1. Le quotient" },
  applications: { libelle: "Alignement, orthogonalité, nature d'un triangle", partie: "Cours", titre: "2. Applications" },
  racinesN: { libelle: "Racines n-ièmes de l'unité", partie: "Cours", titre: "3. Racines" },
  configuration: { libelle: "Étudier une configuration", partie: "Fiches méthodes", titre: "Étudier une configuration" },
  rotation: { libelle: "Rotation et nombres complexes", partie: "Fiches méthodes", titre: "Construire un point" },
  resoudreZn: { libelle: "Résoudre zⁿ = 1", partie: "Fiches méthodes", titre: "Résoudre" },
  somme: { libelle: "Somme des racines de l'unité", partie: "Fiches méthodes", titre: "Utiliser la somme" },
};

const gauss = () => [entier(-4, 4), entier(-4, 4)];
const nonNul = () => { let w; do w = gauss(); while (w[0] === 0 && w[1] === 0); return w; };
const plus = (a, b) => [a[0] + b[0], a[1] + b[1]];
const moins = (a, b) => [a[0] - b[0], a[1] - b[1]];
const tc = (z) => texC(z[0], z[1]);
const cx = (z) => complexe(z[0], z[1]);
// Quotients « parlants » et la nature du triangle ABC correspondante
const NATURES = ["$A$, $B$, $C$ alignés", "rectangle en $A$ (non isocèle)", "rectangle isocèle en $A$", "isocèle en $A$ (non rectangle)"];
const QUOTIENTS = [
  [[2, 0], 0], [[-1, 0], 0], [[3, 0], 0], [[-2, 0], 0],
  [[0, 2], 1], [[0, -2], 1], [[0, 3], 1], [[0, -3], 1],
  [[0, 1], 2], [[0, -1], 2],
];
// Racines de l'unité en forme algébrique exacte, angle 2kπ/n réduit
const S3 = "\\sqrt{3}", S2 = "\\sqrt{2}";
const ALG = {
  "0/1": "1", "1/1": "-1", "1/2": "i", "-1/2": "-i",
  "1/3": `\\dfrac{1}{2} + \\dfrac{${S3}}{2}i`, "2/3": `-\\dfrac{1}{2} + \\dfrac{${S3}}{2}i`, "-1/3": `\\dfrac{1}{2} - \\dfrac{${S3}}{2}i`, "-2/3": `-\\dfrac{1}{2} - \\dfrac{${S3}}{2}i`,
  "1/4": `\\dfrac{${S2}}{2} + \\dfrac{${S2}}{2}i`, "3/4": `-\\dfrac{${S2}}{2} + \\dfrac{${S2}}{2}i`, "-1/4": `\\dfrac{${S2}}{2} - \\dfrac{${S2}}{2}i`, "-3/4": `-\\dfrac{${S2}}{2} - \\dfrac{${S2}}{2}i`,
};
// e^{2ikπ/n} : clé de ALG (angle réduit dans ]−π ; π])
const cle = (k, n) => { const m = principal(2 * k, n), f = frac(m, n); return `${f.p}/${f.q}`; };

const automatismes = [
  () => {
    const a = gauss(), w = nonNul(), [q] = choix(QUOTIENTS), b = plus(a, w), c = plus(a, mul(q, w));
    return { texte: `$a = ${tc(a)}$, $b = ${tc(b)}$, $c = ${tc(c)}$. Calculer $\\dfrac{c - a}{b - a}$.`, reponse: cx(q), competence: "quotient", correction: `$\\dfrac{${tc(mul(q, w))}}{${tc(w)}} = ${tc(q)}$ (multiplier par le conjugué du dénominateur).` };
  },
  () => {
    const [q, n] = choix(QUOTIENTS);
    return { texte: `$\\dfrac{c - a}{b - a} = ${tc(q)}$. Le triangle $ABC$ est :`, reponse: qcm(NATURES, n), competence: "applications", correction: ["Quotient réel : $A$, $B$, $C$ alignés.", "Quotient imaginaire pur de module différent de $1$ : angle droit en $A$, mais $AC \\neq AB$.", "Quotient $\\pm i$ : angle droit en $A$ et $AC = AB$."][n] };
  },
  () => {
    const [p, q, r] = choix([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [4, 3, 5], [12, 5, 13]]);
    const a = gauss(), s1 = choix([1, -1]), s2 = choix([1, -1]), b = plus(a, [s1 * p, s2 * q]);
    return { texte: `$A(${tc(a)})$ et $B(${tc(b)})$. Distance $AB$ ?`, reponse: valeur(r), competence: "configuration", correction: `$AB = |b - a| = |${tc(moins(b, a))}| = \\sqrt{${p * p} + ${q * q}} = ${r}$.` };
  },
  () => {
    const a = gauss(), w = nonNul(), [r, ang] = choix([[[0, 1], "\\dfrac{\\pi}{2}"], [[0, -1], "-\\dfrac{\\pi}{2}"], [[-1, 0], "\\pi"]]);
    const b = plus(a, w), c = plus(a, mul(r, w));
    return { texte: `$C$ est l'image de $B(${tc(b)})$ par la rotation de centre $A(${tc(a)})$ et d'angle $${ang}$. Affixe de $C$ ?`, reponse: cx(c), competence: "rotation", correction: `$c - a = e^{i${ang}}(b - a) = ${tc(r)} \\times (${tc(w)}) = ${tc(mul(r, w))}$, donc $c = ${tc(c)}$.` };
  },
  () => {
    const n = choix([3, 4, 5, 6, 8, 12]), k = entier(1, n - 1), m = principal(2 * k, n), f = frac(m, n);
    return { texte: `Argument dans $]-\\pi\\,;\\pi]$ de $e^{2i\\times${k}\\pi/${n}}$, racine ${n}-ième de l'unité ?`, reponse: expr(txtAngle(f.p, f.q), texAngle(f.p, f.q)), competence: "racinesN", correction: `$\\dfrac{${2 * k}\\pi}{${n}} = ${texAngle(2 * k, n)}$, ramené dans $]-\\pi\\,;\\pi]$ : $${texAngle(f.p, f.q)}$.` };
  },
  () => {
    const n = entier(2, 12);
    return { texte: `Somme des ${n} racines ${n}-ièmes de l'unité ?`, reponse: valeur(0), competence: "somme", correction: `Pour $n \\geq 2$, $1 + \\omega + \\dots + \\omega^{n-1} = \\dfrac{1 - \\omega^n}{1 - \\omega} = 0$.` };
  },
  () => {
    const m = entier(2, 20), r = m % 3;
    const tex = ["1", `-\\dfrac{1}{2} + \\dfrac{${S3}}{2}i`, `-\\dfrac{1}{2} - \\dfrac{${S3}}{2}i`][r];
    return { texte: `$j = e^{2i\\pi/3}$. Forme algébrique de $j^{${m}}$ ?`, reponse: complexeExpr(`e^(2*i*pi*${r}/3)`, tex), competence: "racinesN", correction: `$j^3 = 1$ et $${m} = 3 \\times ${Math.floor(m / 3)} + ${r}$, donc $j^{${m}} = ${["1", "j", "j^2"][r]} = ${tex}$.` };
  },
  () => {
    const [tz, ordre] = choix([["i", 4], ["-1", 2], ["-i", 4]]), n = entier(2, 12);
    return { texte: `$${tz}$ est-il une racine ${n}-ième de l'unité ?`, reponse: vraiFaux(n % ordre === 0), competence: "resoudreZn", correction: `$${tz}$ a pour puissances successives ${ordre === 4 ? `$${tz}, -1, ${tz === "i" ? "-i" : "i"}, 1$` : "$-1, 1$"} : $(${tz})^n = 1$ si et seulement si $n$ est multiple de $${ordre}$.` };
  },
  () => {
    const n = choix([3, 4, 5, 6, 8]);
    return { texte: `Les points images des racines ${n}-ièmes de l'unité forment :`, reponse: qcmMelange(`un polygone régulier à ${n} côtés`, `un polygone régulier à ${n - 1} côtés`, `un polygone régulier à ${2 * n} côtés`), competence: "resoudreZn", correction: `Les $${n}$ racines sont réparties régulièrement sur le cercle unité, avec un sommet en $1$.` };
  },
  () => {
    const [ang, tex] = choix([["\\dfrac{\\pi}{2}", "i"], ["-\\dfrac{\\pi}{2}", "-i"], ["\\dfrac{\\pi}{3}", "e^{i\\pi/3}"], ["\\pi", "-1"]]);
    return { texte: `$c - a = ${tex}\\,(b - a)$. Alors $C$ est l'image de $B$ par la rotation de centre $A$ et d'angle :`, reponse: qcmMelange(`$${ang}$`, ...["$\\dfrac{\\pi}{2}$", "$-\\dfrac{\\pi}{2}$", "$\\dfrac{\\pi}{3}$", "$\\pi$", "$\\dfrac{\\pi}{6}$"].filter((o) => o !== `$${ang}$`).slice(0, 2)), competence: "rotation", correction: `$${tex} = e^{i${ang}}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = gauss(), w = nonNul(), [q, n] = choix(QUOTIENTS), b = plus(a, w), c = plus(a, mul(q, w));
    return {
      titre: "Nature d'un triangle",
      enonce: `$A(${tc(a)})$, $B(${tc(b)})$, $C(${tc(c)})$.`,
      questions: [
        { texte: "$b - a = \\dots$", reponse: cx(w), competence: "configuration", correction: `$${tc(w)}$.` },
        { texte: "$c - a = \\dots$", reponse: cx(mul(q, w)), competence: "configuration", correction: `$${tc(mul(q, w))}$.` },
        { texte: "$\\dfrac{c - a}{b - a} = \\dots$", reponse: cx(q), competence: "quotient", correction: `On multiplie par $\\overline{b - a}$ : $\\dfrac{(${tc(mul(q, w))})(${tc([w[0], -w[1]])})}{${module2(w)}} = ${tc(q)}$.` },
        { texte: "Le triangle $ABC$ est :", reponse: qcm(NATURES, n), competence: "applications", correction: ["Quotient réel : points alignés.", "Quotient imaginaire pur, de module différent de 1 : rectangle en $A$.", "Quotient $\\pm i$ : rectangle isocèle en $A$."][n] },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = gauss(), w = nonNul(), b = plus(a, w), d = plus(a, mul([0, 1], w));
    return {
      titre: "Construire un carré",
      enonce: `$A(${tc(a)})$ et $B(${tc(b)})$. On construit le carré direct $ABCD$ : $D$ est l'image de $B$ par la rotation de centre $A$ et d'angle $\\dfrac{\\pi}{2}$.`,
      questions: [
        { texte: "$d - a = \\dots$", reponse: cx(mul([0, 1], w)), competence: "rotation", correction: `$d - a = i(b - a) = i(${tc(w)}) = ${tc(mul([0, 1], w))}$.` },
        { texte: "Affixe de $D$ :", reponse: cx(d), competence: "rotation", correction: `$d = ${tc(d)}$.` },
        { texte: "Affixe de $C$ (on a $\\overrightarrow{DC} = \\overrightarrow{AB}$) :", reponse: cx(plus(d, w)), competence: "configuration", correction: `$c = d + (b - a) = ${tc(plus(d, w))}$.` },
        { texte: "Aire du carré :", reponse: valeur(module2(w)), competence: "configuration", correction: `$AB^2 = |b - a|^2 = ${module2(w)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const n = choix([3, 4, 6, 8]);
    const m = cle(1, n);
    return {
      titre: "Racines n-ièmes de l'unité",
      enonce: `On résout $z^{${n}} = 1$ dans $\\mathbb{C}$ et on note $\\omega = e^{2i\\pi/${n}}$.`,
      questions: [
        { texte: "Nombre de solutions :", reponse: valeur(n), competence: "resoudreZn", correction: `$z = e^{2ik\\pi/${n}}$ pour $k = 0, \\dots, ${n - 1}$ : $${n}$ solutions.` },
        { texte: "Module de chaque solution :", reponse: valeur(1), competence: "resoudreZn", correction: "$|z|^n = 1$ donc $|z| = 1$." },
        { texte: "Forme algébrique de $\\omega$ :", reponse: complexeExpr(`e^(2*i*pi/${n})`, ALG[m]), competence: "racinesN", correction: `$\\omega = e^{i${texAngle(2, n)}} = ${ALG[m]}$.` },
        { texte: `$1 + \\omega + \\dots + \\omega^{${n - 1}} = \\dots$`, reponse: valeur(0), competence: "somme", correction: "Somme des racines de l'unité : $0$." },
        { texte: `$\\omega^{${n + 1}} = \\dots$`, reponse: complexeExpr(`e^(2*i*pi/${n})`, ALG[m]), competence: "racinesN", correction: `$\\omega^{${n}} = 1$ donc $\\omega^{${n + 1}} = \\omega$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const [p, q] = nonNul();
    // c = e^{iπ/3} b = (p − q√3)/2 + i(q + p√3)/2
    const re = `(${p}-${q}*sqrt(3))/2`, im = `(${q}+${p}*sqrt(3))/2`;
    const t = (x, y) => (y === 0 ? `${x}` : x === 0 ? `${y}\\sqrt{3}` : `${x} ${y < 0 ? "-" : "+"} ${Math.abs(y) === 1 ? "" : Math.abs(y)}\\sqrt{3}`).replace(/^1\\sqrt/, "\\sqrt").replace(/^-1\\sqrt/, "-\\sqrt");
    const texRe = `\\dfrac{${t(p, -q)}}{2}`, texIm = `\\dfrac{${t(q, p)}}{2}`;
    return {
      titre: "Triangle équilatéral",
      enonce: `$O$ est l'origine, $B(${texC(p, q)})$ et $C$ est l'image de $B$ par la rotation de centre $O$ et d'angle $\\dfrac{\\pi}{3}$.`,
      questions: [
        { texte: "$c = k\\,b$ avec $k = \\dots$ (forme algébrique)", reponse: complexeExpr("1/2+i*sqrt(3)/2", `\\dfrac{1}{2} + \\dfrac{${S3}}{2}i`), competence: "rotation", correction: `$k = e^{i\\pi/3} = \\dfrac{1}{2} + \\dfrac{\\sqrt{3}}{2}i$.` },
        { texte: "Partie réelle de $c$ :", reponse: expr(re, texRe), competence: "rotation", correction: `$c = (${texC(p, q)})\\left(\\dfrac{1}{2} + \\dfrac{\\sqrt{3}}{2}i\\right)$ : partie réelle $${texRe}$.` },
        { texte: "Partie imaginaire de $c$ :", reponse: expr(im, texIm), competence: "rotation", correction: `Partie imaginaire $${texIm}$.` },
        { texte: "$BC^2 = \\dots$", reponse: valeur(p * p + q * q), competence: "configuration", correction: `Le triangle $OBC$ est équilatéral : $BC^2 = OB^2 = ${p * p + q * q}$.` },
        { texte: "$\\dfrac{c - 0}{b - 0}$ est égal à :", reponse: qcmMelange("$e^{i\\pi/3}$", "$i$", "$e^{i\\pi/6}$"), competence: "applications", correction: "Quotient $e^{i\\pi/3}$ : triangle équilatéral." },
      ],
    };
  } },
  { niveau: 5, creer() {
    return {
      titre: "Valeur exacte de cos(2π/5)",
      enonce: "On note $\\omega = e^{2i\\pi/5}$ et $X = \\omega + \\omega^4$.",
      questions: [
        { texte: "$1 + \\omega + \\omega^2 + \\omega^3 + \\omega^4 = \\dots$", reponse: valeur(0), competence: "somme", correction: "Somme des racines cinquièmes de l'unité." },
        { texte: "$\\omega^4$ est égal à :", reponse: qcmMelange("$\\overline{\\omega}$", "$-\\omega$", "$\\omega^{-4}$"), competence: "somme", correction: "$\\omega^4 = \\omega^{-1} = \\overline{\\omega}$ car $|\\omega| = 1$." },
        { texte: "$X = k\\cos\\dfrac{2\\pi}{5}$ avec $k = \\dots$", reponse: valeur(2), competence: "somme", correction: "$\\omega + \\overline{\\omega} = 2\\,\\mathrm{Re}(\\omega)$." },
        { texte: "$X^2 = \\omega^2 + 2 + \\omega^3$. En utilisant la somme nulle, $X^2 + X = \\dots$", reponse: valeur(1), competence: "somme", correction: "$X^2 + X = 2 + \\omega + \\omega^2 + \\omega^3 + \\omega^4 = 2 - 1 = 1$." },
        { texte: "$X > 0$. En déduire $\\cos\\dfrac{2\\pi}{5}$ :", reponse: expr("(sqrt(5)-1)/4", "\\dfrac{\\sqrt{5} - 1}{4}"), competence: "racinesN", correction: "$X^2 + X - 1 = 0$ donne $X = \\dfrac{-1 + \\sqrt{5}}{2}$, donc $\\cos\\dfrac{2\\pi}{5} = \\dfrac{\\sqrt{5} - 1}{4}$." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesComplexes };
