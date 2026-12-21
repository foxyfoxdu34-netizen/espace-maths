// Banque d'exercices interactifs : Seconde, Variations et extremums.
import { entier, entierNonNul, choix, nb, texFrac, texSomme, valeur, fraction, expr, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  sens: { libelle: "Fonction croissante, décroissante sur un intervalle", partie: "Cours", titre: "1. Croissance, décroissance, monotonie" },
  tableau: { libelle: "Lire et exploiter un tableau de variations", partie: "Cours", titre: "2. Tableau de variations" },
  extremum: { libelle: "Maximum, minimum", partie: "Cours", titre: "3. Maximum, minimum" },
  signe: { libelle: "Signe d'une fonction affine", partie: "Cours", titre: "4. Fonctions affines : coefficient directeur et variations" },
  comparer: { libelle: "Comparer des images grâce aux variations", partie: "Cours", titre: "2. Tableau de variations" },
  tauxVariation: { libelle: "Taux de variation, pente d'une sécante", partie: "Fiches méthodes", titre: "Démontrer le sens de variation d'une fonction" },
};

const X = ["x"];
const tri = (a, b, c) => texSomme([[a, "x^2"], [b, "x"], [c, ""]]);
// Tableau de variations : xs bornes, ys valeurs, sens entre chaque (+1 croît, -1 décroît)
function tabVar(xs, ys) {
  const n = xs.length;
  const haut = ys.map((y, i) => (i === 0 ? ys[1] < y : i === n - 1 ? ys[n - 2] < y : ys[i - 1] < y));
  const l1 = xs.map((x) => x).join(" & & ");
  const l2 = ys.map((y, i) => (haut[i] ? y : "")).join(" & & ");
  const l3 = ys.map((y, i) => (haut[i] ? "" : y)).join(" & & ");
  const fl = (i) => (ys[i + 1] > ys[i] ? "\\nearrow" : "\\searrow");
  const mid = ys.slice(0, -1).map((_, i) => fl(i));
  const ligne2 = ys.map((y, i) => (haut[i] ? y : "")).flatMap((v, i) => (i < n - 1 ? [v, ""] : [v])).join(" & ");
  const ligneM = ys.flatMap((_, i) => (i < n - 1 ? ["", mid[i]] : [""])).join(" & ");
  const ligne3 = ys.map((y, i) => (haut[i] ? "" : y)).flatMap((v, i) => (i < n - 1 ? [v, ""] : [v])).join(" & ");
  const cols = "c".repeat(2 * n - 1);
  return `$$\\begin{array}{|c|${cols}|} \\hline x & ${xs.flatMap((x, i) => (i < n - 1 ? [x, ""] : [x])).join(" & ")} \\\\ \\hline & ${ligne2} \\\\ f(x) & ${ligneM} \\\\ & ${ligne3} \\\\ \\hline \\end{array}$$`;
}
// Fonction « en zigzag » aléatoire : xs croissants, ys alternés
function zigzag(n = entier(3, 4)) {
  const xs = []; let x = entier(-8, -3);
  for (let i = 0; i < n; i++) { xs.push(x); x += entier(2, 4); }
  const s = choix([1, -1]); const ys = [entier(-5, 5)];
  for (let i = 1; i < n; i++) ys.push(ys[i - 1] + (i % 2 ? s : -s) * entier(2, 6));
  return [xs, ys];
}

const automatismes = [  () => {
    const [xs, ys] = zigzag();
    return { texte: `Voici le tableau de variations de $f$ sur $[${xs[0]}\\,;${xs[xs.length - 1]}]$ : ${tabVar(xs, ys)} Maximum de $f$ :`, reponse: valeur(Math.max(...ys)), competence: "extremum", correction: `La plus grande valeur du tableau est $${Math.max(...ys)}$, atteinte en $x = ${xs[ys.indexOf(Math.max(...ys))]}$.` };
  },
  () => {
    const [xs, ys] = zigzag();
    return { texte: `Voici le tableau de variations de $f$ : ${tabVar(xs, ys)} En quelle valeur de $x$ le minimum est-il atteint ?`, reponse: valeur(xs[ys.indexOf(Math.min(...ys))]), competence: "extremum", correction: `Le minimum vaut $${Math.min(...ys)}$, atteint en $${xs[ys.indexOf(Math.min(...ys))]}$.` };
  },
  () => {
    const [xs, ys] = zigzag(3), i = entier(0, 1);
    const ok = ys[i + 1] > ys[i];
    return { texte: `Voici le tableau de variations de $f$ : ${tabVar(xs, ys)} Sur $[${xs[i]}\\,;${xs[i + 1]}]$, $f$ est :`, reponse: qcm(["croissante", "décroissante"], ok ? 0 : 1), competence: "tableau", correction: `La flèche monte de $${ys[i]}$ à $${ys[i + 1]}$ : ${ok ? "croissante" : "décroissante"}.`.replace("monte", ok ? "monte" : "descend") };
  },
  () => {
    const m = entierNonNul(-5, 5), p = entier(-9, 9);
    return { texte: `Sur $\\mathbb{R}$, $f(x) = ${texSomme([[m, "x"], [p, ""]])}$ est :`, reponse: qcm(["croissante", "décroissante"], m > 0 ? 0 : 1), competence: "sens", correction: `Fonction affine de coefficient $${m}$.` };
  },
  () => {
    const a = entierNonNul(-3, 3), al = entier(-5, 5), be = entier(-9, 9);
    return { texte: `$f(x) = ${a === 1 ? "" : a === -1 ? "-" : a}(x ${al > 0 ? "-" : "+"} ${Math.abs(al)})^2 ${be < 0 ? "-" : "+"} ${Math.abs(be)}$. ${a > 0 ? "Minimum" : "Maximum"} de $f$ sur $\\mathbb{R}$ :`.replace("(x + 0)", "x").replace("(x - 0)", "x"), reponse: valeur(be), competence: "extremum", correction: `$${a > 0 ? "a > 0" : "a < 0"}$ et un carré est positif : $f(x) ${a > 0 ? "\\geqslant" : "\\leqslant"} ${be}$, avec égalité pour $x = ${al}$.` };
  },
  () => {
    const m = entierNonNul(-5, 5), p = entierNonNul(-9, 9);
    return { texte: `Le signe de $${texSomme([[m, "x"], [p, ""]])}$ est positif pour :`, reponse: qcm([`$x > ${texFrac(-p, m)}$`, `$x < ${texFrac(-p, m)}$`], m > 0 ? 0 : 1), competence: "signe", correction: `Racine $${texFrac(-p, m)}$ ; une fonction affine est du signe de $m = ${m}$ à droite de sa racine.` };
  },
  () => {
    const [xs, ys] = zigzag(3), i = entier(0, 1);
    const a = xs[i] + 0.5, b = xs[i + 1] - 0.5;
    const croit = ys[i + 1] > ys[i];
    return { texte: `Voici le tableau de variations de $f$ : ${tabVar(xs, ys)} Comparer $f(${nb(a)})$ et $f(${nb(b)})$ :`, reponse: qcm([`$f(${nb(a)}) < f(${nb(b)})$`, `$f(${nb(a)}) > f(${nb(b)})$`], croit ? 0 : 1), competence: "comparer", correction: `$${nb(a)}$ et $${nb(b)}$ sont dans $[${xs[i]}\\,;${xs[i + 1]}]$ où $f$ est ${croit ? "croissante (l'ordre est conservé)" : "décroissante (l'ordre est inversé)"}.` };
  },
  () => {
    const a = entierNonNul(-3, 3), b = entier(-5, 5), c = entier(-5, 5), x1 = entier(-4, 2), x2 = x1 + entier(1, 4);
    const f = (x) => a * x * x + b * x + c;
    return { texte: `$f(x) = ${tri(a, b, c)}$. Taux de variation de $f$ entre $${x1}$ et $${x2}$ :`, reponse: fraction(f(x2) - f(x1), x2 - x1), competence: "tauxVariation", correction: `$\\dfrac{f(${x2}) - f(${x1})}{${x2} - ${par(x1)}} = \\dfrac{${f(x2)} - ${par(f(x1))}}{${x2 - x1}} = ${texFrac(f(x2) - f(x1), x2 - x1)}$.` };
  },
  () => {
    const [e, v, c] = choix([
      ["Si $f$ est croissante sur $[0\\,;5]$, alors $f(1) \\leqslant f(4)$.", true, "$1 \\leqslant 4$ et $f$ conserve l'ordre sur cet intervalle."],
      ["Si $f(1) < f(4)$, alors $f$ est croissante sur $[1\\,;4]$.", false, "Deux valeurs ne suffisent pas : $f$ peut descendre puis remonter entre $1$ et $4$."],
      ["Une fonction décroissante sur $[a\\,;b]$ atteint son maximum en $a$.", true, "Pour tout $x \\in [a\\,;b]$, $f(x) \\leqslant f(a)$."],
      ["Si $M$ est le maximum de $f$ sur $I$, alors $f(x) < M$ pour tout $x \\in I$.", false, "$f(x) \\leqslant M$, avec égalité en au moins un point."],
      ["Une fonction peut avoir un maximum atteint en deux valeurs différentes.", true, "Par exemple $x \\mapsto x^2$ sur $[-1\\,;1]$ a pour maximum $1$, atteint en $-1$ et en $1$."],
    ]);
    return { texte: `Vrai ou faux : ${e}`, reponse: vraiFaux(v), competence: "sens", correction: c };
  },

];

const exercices = [  { niveau: 1, creer() {
    const [xs, ys] = zigzag(4);
    return {
      titre: "Lire un tableau de variations",
      enonce: `Voici le tableau de variations d'une fonction $f$ définie sur $[${xs[0]}\\,;${xs[3]}]$ : ${tabVar(xs, ys)}`,
      questions: [
        { texte: "Maximum de $f$ :", reponse: valeur(Math.max(...ys)), competence: "extremum", correction: `$${Math.max(...ys)}$.` },
        { texte: "Minimum de $f$ :", reponse: valeur(Math.min(...ys)), competence: "extremum", correction: `$${Math.min(...ys)}$.` },
        { texte: `Sur $[${xs[1]}\\,;${xs[2]}]$, $f$ est :`, reponse: qcm(["croissante", "décroissante"], ys[2] > ys[1] ? 0 : 1), competence: "tableau", correction: `De $${ys[1]}$ à $${ys[2]}$.` },
        { texte: "Nombre de changements de sens de variation :", reponse: valeur(2), competence: "tableau", correction: "Trois flèches alternées : deux changements." },
      ],
    };
  } },
  { niveau: 1, creer() {
    const m = entierNonNul(-5, 5), p = entierNonNul(-9, 9), a = entier(-6, 0), b = entier(1, 6);
    return {
      titre: "Variations et signe d'une fonction affine",
      enonce: `$f(x) = ${texSomme([[m, "x"], [p, ""]])}$ sur $[${a}\\,;${b}]$.`,
      questions: [
        { texte: "$f$ est :", reponse: qcm(["croissante", "décroissante"], m > 0 ? 0 : 1), competence: "sens", correction: `$m = ${m}$.` },
        { texte: "Maximum de $f$ sur cet intervalle :", reponse: valeur(Math.max(m * a + p, m * b + p)), competence: "extremum", correction: `Atteint en $${m > 0 ? b : a}$ : $${Math.max(m * a + p, m * b + p)}$.` },
        { texte: "Valeur où $f$ s'annule :", reponse: fraction(-p, m), competence: "signe", correction: `$x = ${texFrac(-p, m)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = choix([1, -1, 2, -2]), al = entier(-4, 4), be = entier(-8, 8);
    const b = -2 * a * al, c = a * al * al + be;
    return {
      titre: "Extremum d'un trinôme",
      enonce: `$f(x) = ${tri(a, b, c)}$. On admet que $f(x) = ${a === 1 ? "" : a === -1 ? "-" : a}(x - ${par(al)})^2 + ${par(be)}$.`.replace("(x - 0)", "x"),
      questions: [
        { texte: `Vérifier : $f(${al}) = \\dots$`, reponse: valeur(be), competence: "extremum", correction: `$f(${al}) = ${be}$.` },
        { texte: `$f$ admet sur $\\mathbb{R}$ un :`, reponse: qcm(["minimum", "maximum"], a > 0 ? 0 : 1), competence: "extremum", correction: `$${a}(x - ${par(al)})^2$ est ${a > 0 ? "positif" : "négatif"} : $f(x) ${a > 0 ? "\\geqslant" : "\\leqslant"} ${be}$.` },
        { texte: `Sur $[${al}\\,;+\\infty[$, $f$ est :`, reponse: qcm(["croissante", "décroissante"], a > 0 ? 0 : 1), competence: "sens", correction: `Parabole ${a > 0 ? "tournée vers le haut" : "tournée vers le bas"} de sommet d'abscisse $${al}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entier(1, 3), al = entier(-3, 3), be = entier(-5, 5);
    const f = (x) => a * (x - al) ** 2 + be;
    const u = al + entier(1, 3), v = u + entier(1, 3);
    return {
      titre: "Comparer des images",
      enonce: `$f(x) = ${a === 1 ? "" : a}(x - ${par(al)})^2 ${be < 0 ? "-" : "+"} ${Math.abs(be)}$ est décroissante sur $]-\\infty\\,;${al}]$ et croissante sur $[${al}\\,;+\\infty[$.`.replace("(x - 0)", "x"),
      questions: [
        { texte: `Comparer $f(${u})$ et $f(${v})$ :`, reponse: qcm([`$f(${u}) < f(${v})$`, `$f(${u}) > f(${v})$`], 0), competence: "comparer", correction: `$${al} \\leqslant ${u} < ${v}$ et $f$ croissante sur $[${al}\\,;+\\infty[$.` },
        { texte: `Comparer $f(${2 * al - u})$ et $f(${u})$ :`, reponse: qcm(["égales", `$f(${2 * al - u}) < f(${u})$`, `$f(${2 * al - u}) > f(${u})$`], 0), competence: "comparer", correction: `$${2 * al - u}$ et $${u}$ sont symétriques par rapport à $${al}$ : mêmes images (${f(u)}).` },
        { texte: `Minimum de $f$ sur $[${u}\\,;${v}]$ :`, reponse: valeur(f(u)), competence: "extremum", correction: `$f$ est croissante sur cet intervalle : minimum $f(${u}) = ${f(u)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const L = 2 * entier(5, 15);
    return {
      titre: "Optimiser une aire",
      enonce: `On dispose de $${2 * L}$ m de clôture pour faire un enclos rectangulaire. On note $x$ la largeur et $A(x) = x(${L} - x)$ l'aire.`,
      questions: [
        { texte: "Forme canonique : $A(x) = -(x - \\alpha)^2 + \\beta$. $\\alpha = \\dots$", reponse: valeur(L / 2), competence: "extremum", correction: `$x(${L} - x) = -x^2 + ${L}x = -(x - ${L / 2})^2 + ${L * L / 4}$.` },
        { texte: "Aire maximale (m²) :", reponse: valeur(L * L / 4), competence: "extremum", correction: `$\\beta = ${L * L / 4}$, atteint pour un carré de côté $${L / 2}$ m.` },
        { texte: `Sur $[0\\,;${L / 2}]$, $A$ est :`, reponse: qcm(["croissante", "décroissante"], 0), competence: "sens", correction: "La parabole est tournée vers le bas." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const x1 = entier(-3, 0), h = entier(1, 4);
    return {
      titre: "Démontrer un sens de variation",
      enonce: `On veut montrer que $f(x) = x^2$ est croissante sur $[0\\,;+\\infty[$. Soit $0 \\leqslant a < b$.`,
      questions: [
        { texte: "$f(b) - f(a)$ se factorise en $(b - a)(\\dots)$ :", reponse: { type: "expr", attendu: "b+a", tex: "b + a", lettres: ["a", "b"] }, competence: "sens", correction: "$b^2 - a^2 = (b - a)(b + a)$." },
        { texte: "Signe de $f(b) - f(a)$ :", reponse: qcm(["positif", "négatif"], 0), competence: "sens", correction: "$b - a > 0$ et $b + a > 0$." },
        { texte: `Application : pour $a = ${h}$ et $b = ${h + 2}$, $f(b) - f(a) = \\dots$`, reponse: valeur((h + 2) ** 2 - h * h), competence: "tauxVariation", correction: `$2 \\times ${2 * h + 2} = ${(h + 2) ** 2 - h * h}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const k = entier(2, 5);
    return {
      titre: "Variations de la fonction inverse décalée",
      enonce: `$g(x) = \\dfrac{1}{x - ${k}}$ sur $]${k}\\,;+\\infty[$. Soit $${k} < a < b$.`,
      questions: [
        { texte: "$g(b) - g(a) = \\dfrac{\\dots}{(a - " + k + ")(b - " + k + ")}$ : numérateur ?", reponse: { type: "expr", attendu: "a-b", tex: "a - b", lettres: ["a", "b"] }, competence: "sens", correction: `$\\dfrac{(a - ${k}) - (b - ${k})}{(a - ${k})(b - ${k})} = \\dfrac{a - b}{(a - ${k})(b - ${k})}$.` },
        { texte: "Signe de $g(b) - g(a)$ :", reponse: qcm(["positif", "négatif"], 1), competence: "sens", correction: "$a - b < 0$ et le dénominateur est positif." },
        { texte: "$g$ est sur $]" + k + "\\,;+\\infty[$ :", reponse: qcm(["croissante", "décroissante"], 1), competence: "sens", correction: "$a < b \\Rightarrow g(a) > g(b)$ : décroissante." },
        { texte: `Maximum de $g$ sur $[${k + 1}\\,;${k + 4}]$ :`, reponse: valeur(1), competence: "extremum", correction: `Décroissante : maximum en $${k + 1}$, $g(${k + 1}) = 1$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
