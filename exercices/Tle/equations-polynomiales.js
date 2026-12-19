// Banque d'exercices interactifs : Maths expertes, équations polynomiales.
import { entier, entierNonNul, choix, texSomme, texFrac, fraction, valeur, qcm, qcmMelange } from "../outils.js";
import { texC, complexe, complexeExpr, touchesComplexes } from "../complexes.js";

const competences = {
  second: { libelle: "Équation du second degré dans ℂ", partie: "Cours", titre: "1. Équation du second degré" },
  factZn: { libelle: "Factoriser zⁿ − aⁿ", partie: "Cours", titre: "2. Factorisation de" },
  racine: { libelle: "Racine et factorisation d'un polynôme", partie: "Cours", titre: "3. Racine d" },
  degre3: { libelle: "Équation de degré 3 avec une racine connue", partie: "Cours", titre: "4. Équation de degré 3" },
  methode2: { libelle: "Méthode : résoudre az² + bz + c = 0", partie: "Fiches méthodes", titre: "Résoudre" },
  methode3: { libelle: "Méthode : résoudre une équation de degré 3", partie: "Fiches méthodes", titre: "Résoudre une équation de degré 3" },
  bicarree: { libelle: "Équation bicarrée", partie: "Fiches méthodes", titre: "Équation bicarrée" },
  methodeZn: { libelle: "Méthode : factoriser zⁿ − aⁿ", partie: "Fiches méthodes", titre: "Factoriser" },
};

// z² − 2pz + (p² + q²) : racines p ± qi
const trinome = (p, q) => texSomme([[1, "z^2"], [-2 * p, "z"], [p * p + q * q, ""]]);
// Racine (−b ± i√(−Δ))/(2a) écrite simplement quand −Δ est un carré parfait
const racineCarree = (n) => { const r = Math.round(Math.sqrt(n)); return r * r === n ? String(r) : `\\sqrt{${n}}`; };

const automatismes = [
  () => {
    const p = entierNonNul(-4, 4), q = entier(1, 4), D = -4 * q * q;
    return { texte: `Discriminant de $${trinome(p, q)}$ ?`, reponse: valeur(D), competence: "second", correction: `$\\Delta = ${4 * p * p} - 4 \\times ${p * p + q * q} = ${D}$.` };
  },
  () => {
    const p = entier(-4, 4), q = entier(1, 4);
    return { texte: `Solution de partie imaginaire positive de $${trinome(p, q)} = 0$ ?`, reponse: complexe(p, q), competence: "methode2", correction: `$\\Delta = ${-4 * q * q} = (${2 * q}i)^2$ : $z = \\dfrac{${2 * p} \\pm ${2 * q}i}{2}$, donc $${texC(p, q)}$.` };
  },
  () => {
    const a = choix([1, 1, 2, 3]), b = entierNonNul(-6, 6), c = entierNonNul(-9, 9), quoi = choix(["somme", "produit"]);
    const P = texSomme([[a, "z^2"], [b, "z"], [c, ""]]);
    return quoi === "somme"
      ? { texte: `Somme des deux solutions (complexes) de $${P} = 0$ ?`, reponse: fraction(-b, a), competence: "second", correction: `$z_1 + z_2 = -\\dfrac{b}{a} = ${texFrac(-b, a)}$.` }
      : { texte: `Produit des deux solutions (complexes) de $${P} = 0$ ?`, reponse: fraction(c, a), competence: "second", correction: `$z_1 z_2 = \\dfrac{c}{a} = ${texFrac(c, a)}$.` };
  },
  () => {
    const k = choix([1, 2, 3, 4, 5, 7, 9, 16, 25]);
    const r = racineCarree(k), tex = r === "1" ? "i" : r.startsWith("\\") ? `i${r}` : `${r}i`;
    return { texte: `Solution de partie imaginaire positive de $z^2 = -${k}$ ?`, reponse: complexeExpr(`i*sqrt(${k})`, tex), competence: "second", correction: `$-${k} = \\left(${tex}\\right)^2$ : solutions $\\pm ${tex}$.` };
  },
  () => {
    const a = entierNonNul(-3, 3), b = entier(-5, 5), c = entier(-5, 5), r = entierNonNul(-2, 2);
    // P(z) = z³ + a z² + b z + c
    const v = r ** 3 + a * r * r + b * r + c;
    return { texte: `$P(z) = ${texSomme([[1, "z^3"], [a, "z^2"], [b, "z"], [c, ""]])}$. Calculer $P(${r})$.`, reponse: valeur(v), competence: "racine", correction: `$P(${r}) = ${r ** 3} + ${a * r * r} + ${b * r} + ${c} = ${v}$.${v === 0 ? ` Donc $${r}$ est racine.` : ""}` };
  },
  () => {
    const a = entier(2, 5), n = choix([3, 3, 4]);
    const termes = [];
    for (let k = n - 1; k >= 0; k--) termes.push([a ** (n - 1 - k), k === 0 ? "" : k === 1 ? "z" : `z^${k}`]);
    const k = entier(1, n - 1), coef = a ** (n - 1 - k);
    const masque = termes.map(([c, m], j) => (j === n - 1 - k ? `\\square\\,${m}` : texSomme([[c, m]]))).join(" + ");
    return { texte: `$z^${n} - ${a ** n} = (z - ${a})\\left(${masque}\\right)$. Coefficient manquant ?`, reponse: valeur(coef), competence: "factZn", correction: `$z^n - a^n = (z - a)(z^{n-1} + az^{n-2} + \\dots + a^{n-1})$ avec $a = ${a}$ : $${texSomme(termes)}$.` };
  },
  () => {
    const p = entier(-5, 5), q = entierNonNul(-5, 5);
    return { texte: `$P$ est à coefficients réels et $${texC(p, q)}$ est racine de $P$. Une autre racine est :`, reponse: complexe(p, -q), competence: "racine", correction: `Les racines non réelles vont par paires conjuguées : $${texC(p, -q)}$.` };
  },
  () => {
    const n = entier(2, 7);
    return { texte: `Un polynôme de degré $${n}$ a au plus combien de racines ?`, reponse: valeur(n), competence: "racine", correction: `Au plus $n = ${n}$ racines.` };
  },
  () => {
    const [m, n] = choix([[1, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 4]]);
    const P = texSomme([[1, "z^4"], [m * m + n * n, "z^2"], [m * m * n * n, ""]]);
    return { texte: `Solution de $${P} = 0$ ayant la plus grande partie imaginaire ?`, reponse: complexe(0, n), competence: "bicarree", correction: `Avec $Z = z^2$ : $Z^2 + ${m * m + n * n}Z + ${m * m * n * n} = 0$, $Z = -${m * m}$ ou $Z = -${n * n}$. Donc $z = \\pm ${m === 1 ? "" : m}i$ ou $z = \\pm ${n}i$.` };
  },
  () => {
    const p = entier(-4, 4), q = entier(1, 5), quoi = choix(["b", "c"]);
    return quoi === "b"
      ? { texte: `$z^2 + bz + c$ a pour racines $${texC(p, q)}$ et $${texC(p, -q)}$. Que vaut $b$ ?`, reponse: valeur(-2 * p), competence: "second", correction: `$b = -(z_1 + z_2) = ${-2 * p}$.` }
      : { texte: `$z^2 + bz + c$ a pour racines $${texC(p, q)}$ et $${texC(p, -q)}$. Que vaut $c$ ?`, reponse: valeur(p * p + q * q), competence: "second", correction: `$c = z_1 z_2 = |z_1|^2 = ${p * p} + ${q * q} = ${p * p + q * q}$.` };
  },
  () => {
    const [D, bonne] = choix([["> 0", 0], ["= 0", 1], ["< 0", 2]]);
    return { texte: `Si $\\Delta ${D}$, l'équation $az^2 + bz + c = 0$ (coefficients réels) a :`, reponse: qcm(["deux solutions réelles distinctes", "une solution réelle", "deux solutions complexes conjuguées"], bonne), competence: "methode2", correction: "Voir le cours, paragraphe 1." };
  },
  () => {
    const a = entier(1, 3);
    return { texte: `$z^3 - ${a ** 3}$ se factorise par :`, reponse: qcmMelange(`$z - ${a}$`, `$z + ${a}$`, `$z - ${a ** 3}$`, `$z^2 - ${a}$`), competence: "methodeZn", correction: `$${a}^3 = ${a ** 3}$, donc $z^3 - ${a}^3 = (z - ${a})(z^2 + ${a === 1 ? "" : a}z + ${a * a})$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const p = entier(-4, 4), q = entier(1, 4);
    return {
      titre: "Second degré à discriminant négatif",
      enonce: `On résout $${trinome(p, q)} = 0$ dans $\\mathbb{C}$.`,
      questions: [
        { texte: "$\\Delta = \\dots$", reponse: valeur(-4 * q * q), competence: "second", correction: `$\\Delta = ${4 * p * p} - ${4 * (p * p + q * q)} = ${-4 * q * q}$.` },
        { texte: "$\\Delta = (ki)^2$ avec $k > 0$ : $k = \\dots$", reponse: valeur(2 * q), competence: "methode2", correction: `$${-4 * q * q} = (${2 * q}i)^2$.` },
        { texte: "Solution de partie imaginaire négative :", reponse: complexe(p, -q), competence: "methode2", correction: `$z_1 = \\dfrac{${2 * p} - ${2 * q}i}{2} = ${texC(p, -q)}$.` },
        { texte: "Solution de partie imaginaire positive :", reponse: complexe(p, q), competence: "methode2", correction: `$z_2 = \\overline{z_1} = ${texC(p, q)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = choix([1, 2, 3]), a3 = a ** 3, s = a === 1 ? "" : a;
    return {
      titre: "Racines cubiques d'un réel",
      enonce: `On résout $z^3 = ${a3}$, c'est-à-dire $z^3 - ${a3} = 0$.`,
      questions: [
        { texte: "Racine réelle évidente :", reponse: valeur(a), competence: "factZn", correction: `$${a}^3 = ${a3}$.` },
        { texte: `$z^3 - ${a3} = (z - ${a})(z^2 + bz + c)$ : $b = \\dots$`, reponse: valeur(a), competence: "methodeZn", correction: `$z^3 - a^3 = (z - a)(z^2 + az + a^2)$ : $b = ${a}$.` },
        { texte: "$c = \\dots$", reponse: valeur(a * a), competence: "methodeZn", correction: `$c = a^2 = ${a * a}$.` },
        { texte: `Discriminant de $z^2 + ${s}z + ${a * a}$ :`, reponse: valeur(-3 * a * a), competence: "second", correction: `$${a * a} - ${4 * a * a} = ${-3 * a * a}$.` },
        { texte: "Solution de partie imaginaire positive :", reponse: complexeExpr(`(-${a}+i*${a}*sqrt(3))/2`, a === 1 ? "-\\dfrac{1}{2} + \\dfrac{\\sqrt{3}}{2}i" : a === 2 ? "-1 + i\\sqrt{3}" : "-\\dfrac{3}{2} + \\dfrac{3\\sqrt{3}}{2}i"), competence: "methode2", correction: `$z = \\dfrac{-${a} + i\\sqrt{${3 * a * a}}}{2}$, avec $\\sqrt{${3 * a * a}} = ${s}\\sqrt{3}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const r = entierNonNul(-3, 3), p = entier(-3, 3), q = entier(1, 3);
    const B = -2 * p, C = p * p + q * q;
    // P = (z − r)(z² + Bz + C) = z³ + (B − r)z² + (C − rB)z − rC
    const P = texSomme([[1, "z^3"], [B - r, "z^2"], [C - r * B, "z"], [-r * C, ""]]);
    return {
      titre: "Degré 3 avec une racine réelle",
      enonce: `$P(z) = ${P}$.`,
      questions: [
        { texte: `$P(${r}) = \\dots$`, reponse: valeur(0), competence: "racine", correction: `Le calcul donne $0$ : $${r}$ est racine de $P$.` },
        { texte: `$P(z) = (z ${r < 0 ? "+" : "-"} ${Math.abs(r)})(z^2 + \\beta z + \\gamma)$ : $\\gamma = \\dots$`, reponse: valeur(C), competence: "degre3", correction: `Termes constants : $${-r} \\times \\gamma = ${-r * C}$, donc $\\gamma = ${C}$.` },
        { texte: "$\\beta = \\dots$", reponse: valeur(B), competence: "degre3", correction: `Coefficients de $z^2$ : $\\beta ${r < 0 ? "+" : "-"} ${Math.abs(r)} = ${B - r}$, donc $\\beta = ${B}$.` },
        { texte: "Solution de partie imaginaire positive de $P(z) = 0$ :", reponse: complexe(p, q), competence: "methode3", correction: `$z^2 ${B < 0 ? "-" : "+"} ${Math.abs(B)}z + ${C}$ a pour discriminant $${-4 * q * q}$ : racines $${texC(p, q)}$ et $${texC(p, -q)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const [m, n] = choix([[1, 1], [1, 2], [2, 1], [1, 3], [2, 3], [3, 2], [3, 1]]);
    // (Z − m²)(Z + n²) = Z² + (n² − m²)Z − m²n²
    const P = texSomme([[1, "z^4"], [n * n - m * m, "z^2"], [-m * m * n * n, ""]]);
    return {
      titre: "Équation bicarrée",
      enonce: `On résout $${P} = 0$ en posant $Z = z^2$.`,
      questions: [
        { texte: "Solution positive de l'équation en $Z$ :", reponse: valeur(m * m), competence: "bicarree", correction: `$${texSomme([[1, "Z^2"], [n * n - m * m, "Z"], [-m * m * n * n, ""]])} = (Z - ${m * m})(Z + ${n * n})$.` },
        { texte: "Solution négative de l'équation en $Z$ :", reponse: valeur(-n * n), competence: "bicarree", correction: `$Z = -${n * n}$.` },
        { texte: "Nombre de solutions réelles de l'équation initiale :", reponse: valeur(2), competence: "bicarree", correction: `$z^2 = ${m * m}$ donne $z = \\pm ${m}$ ; $z^2 = -${n * n}$ ne donne pas de réel.` },
        { texte: "Solution de partie imaginaire positive :", reponse: complexe(0, n), competence: "second", correction: `$z^2 = -${n * n} = (${n === 1 ? "" : n}i)^2$ : $z = \\pm ${n === 1 ? "" : n}i$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const p = entierNonNul(-3, 3), q = entier(1, 3), r = entierNonNul(-4, 4);
    const B = -2 * p, C = p * p + q * q;
    const P = texSomme([[1, "z^3"], [B - r, "z^2"], [C - r * B, "z"], [-r * C, ""]]);
    return {
      titre: "Racine complexe connue",
      enonce: `$P(z) = ${P}$ est à coefficients réels, et on admet que $\\alpha = ${texC(p, q)}$ est racine de $P$.`,
      questions: [
        { texte: "Une autre racine non réelle de $P$ :", reponse: complexe(p, -q), competence: "racine", correction: `$P$ à coefficients réels : $\\overline{\\alpha} = ${texC(p, -q)}$ est aussi racine.` },
        { texte: "$(z - \\alpha)(z - \\overline{\\alpha}) = z^2 + bz + c$ : $b = \\dots$", reponse: valeur(B), competence: "second", correction: `$b = -(\\alpha + \\overline{\\alpha}) = -2\\,\\mathrm{Re}(\\alpha) = ${B}$.` },
        { texte: "$c = \\dots$", reponse: valeur(C), competence: "second", correction: `$c = \\alpha\\overline{\\alpha} = |\\alpha|^2 = ${C}$.` },
        { texte: "Troisième racine (réelle) de $P$ :", reponse: valeur(r), competence: "methode3", correction: `$P(z) = (z^2 ${B < 0 ? "-" : "+"} ${Math.abs(B)}z + ${C})(z - r)$ : le terme constant donne $-${C}r = ${-r * C}$, donc $r = ${r}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesComplexes };
