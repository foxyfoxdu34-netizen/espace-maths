// Banque d'exercices interactifs : Maths expertes, nombres complexes (point de vue algébrique).
import { entier, entierNonNul, choix, texFrac, valeur, fraction, qcm, qcmMelange, par } from "../outils.js";
import { texC, texCFrac, complexe, complexeExpr, touchesComplexes, mul, conj, module2, puiss } from "../complexes.js";

const competences = {
  ensemble: { libelle: "Forme algébrique, parties réelle et imaginaire", partie: "Cours", titre: "1. L'ensemble" },
  operations: { libelle: "Opérations sur les complexes", partie: "Cours", titre: "2. Opérations" },
  conjugue: { libelle: "Conjugué", partie: "Cours", titre: "3. Conjugué" },
  quotient: { libelle: "Inverse et quotient", partie: "Fiches méthodes", titre: "Mettre un quotient" },
  binome: { libelle: "Formule du binôme, puissances", partie: "Fiches méthodes", titre: "Calculer une puissance" },
  equations: { libelle: "Équations du premier degré", partie: "Cours", titre: "6. Équations" },
  eqConj: { libelle: "Équation contenant le conjugué", partie: "Fiches méthodes", titre: "Résoudre une équation contenant" },
  reelImag: { libelle: "Réel ou imaginaire pur", partie: "Fiches méthodes", titre: "Montrer qu'un complexe" },
};
const z = (a = -6, b = 6) => [entier(a, b), entierNonNul(a, b)];
const tz = (u) => texC(u[0], u[1]);
const pz = (u) => (u[0] !== 0 ? `(${tz(u)})` : u[1] === 1 ? "i" : `(${tz(u)})`);

const automatismes = [
  () => {
    const u = z(), v = z(), s = choix(["+", "-"]);
    const r = s === "+" ? [u[0] + v[0], u[1] + v[1]] : [u[0] - v[0], u[1] - v[1]];
    return { texte: `Calculer $(${tz(u)}) ${s} (${tz(v)})$ sous forme algébrique.`, reponse: complexe(...r), competence: "operations", correction: `On regroupe parties réelles et imaginaires : $${tz(r)}$.` };
  },
  () => {
    const u = z(-5, 5), v = z(-5, 5), r = mul(u, v);
    return { texte: `Calculer $${pz(u)}${pz(v)}$ sous forme algébrique.`, reponse: complexe(...r), competence: "operations", correction: `On développe avec $i^2 = -1$ : $${u[0]} \\times ${par(v[0])} - ${par(u[1])} \\times ${par(v[1])} + (${u[0]} \\times ${par(v[1])} + ${par(u[1])} \\times ${par(v[0])})i = ${tz(r)}$.` };
  },
  () => {
    const u = z(-9, 9);
    return choix([
      { texte: `Conjugué de $z = ${tz(u)}$ ?`, reponse: complexe(u[0], -u[1]), competence: "conjugue", correction: `$\\overline{z} = ${tz(conj(u))}$ : on change le signe de la partie imaginaire.` },
      { texte: `$z = ${tz(u)}$. Calculer $z\\overline{z}$.`, reponse: valeur(module2(u)), competence: "conjugue", correction: `$z\\overline{z} = a^2 + b^2 = ${u[0] * u[0]} + ${u[1] * u[1]} = ${module2(u)}$.` },
    ]);
  },
  () => {
    const u = z(-5, 5), v = z(-5, 5), r = mul(u, v), quoi = choix(["réelle", "imaginaire"]);
    return { texte: `Partie ${quoi} de $${pz(u)}${pz(v)}$ ?`, reponse: valeur(quoi === "réelle" ? r[0] : r[1]), competence: "ensemble", correction: `$${pz(u)}${pz(v)} = ${tz(r)}$.` };
  },
  () => {
    const n = entier(2, 40), r = [[1, 0], [0, 1], [-1, 0], [0, -1]][n % 4];
    return { texte: `Calculer $i^{${n}}$.`, reponse: complexe(...r), competence: "binome", correction: `$i^4 = 1$ et $${n} = 4 \\times ${Math.floor(n / 4)} + ${n % 4}$, donc $i^{${n}} = i^{${n % 4}} = ${tz(r)}$.` };
  },
  () => {
    const u = z(-5, 5), m = module2(u);
    return { texte: `Forme algébrique de $\\dfrac{1}{${tz(u)}}$ ?`, reponse: complexeExpr(`(${u[0]}-(${u[1]})*i)/${m}`, texCFrac(u[0], m, -u[1], m)), competence: "quotient", correction: `On multiplie par le conjugué : $\\dfrac{${tz(conj(u))}}{${m}} = ${texCFrac(u[0], m, -u[1], m)}$.` };
  },
  () => {
    const w = z(-4, 4), d = z(-3, 3), n = mul(w, d);
    return { texte: `Forme algébrique de $\\dfrac{${tz(n)}}{${tz(d)}}$ ?`, reponse: complexe(...w), competence: "quotient", correction: `On multiplie numérateur et dénominateur par $${tz(conj(d))}$ : $\\dfrac{(${tz(n)})(${tz(conj(d))})}{${module2(d)}} = ${tz(w)}$.` };
  },
  () => {
    const u = z(-5, 5), r = mul(u, u);
    return { texte: `Calculer $(${tz(u)})^2$.`, reponse: complexe(...r), competence: "operations", correction: `$(a + bi)^2 = a^2 - b^2 + 2abi = ${tz(r)}$.` };
  },
  () => {
    const sol = z(-5, 5), a = z(-3, 3), b = z(-5, 5), c = [mul(a, sol)[0] + b[0], mul(a, sol)[1] + b[1]];
    return { texte: `Résoudre dans $\\mathbb{C}$ : $${pz(a)}z + ${pz(b)} = ${tz(c)}$.`, reponse: complexe(...sol), competence: "equations", correction: `$z = \\dfrac{${tz(c)} - ${pz(b)}}{${tz(a)}} = \\dfrac{${tz([c[0] - b[0], c[1] - b[1]])}}{${tz(a)}} = ${tz(sol)}$.` };
  },
  () => {
    const x = entier(-5, 5), y = entierNonNul(-5, 5), k = choix([2, 3, -1, -2]);
    const A = (1 + k) * x, B = (1 - k) * y;
    return { texte: `Résoudre $z ${k < 0 ? "-" : "+"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}\\overline{z} = ${texC(A, B)}$ (on pose $z = x + iy$).`, reponse: complexe(x, y), competence: "eqConj", correction: `$z ${k < 0 ? "-" : "+"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}\\overline{z} = ${1 + k}x + ${par(1 - k)}iy$. Par identification : $x = ${x}$, $y = ${y}$, donc $z = ${texC(x, y)}$.` };
  },
  () => {
    const [t, bonne, c] = choix([
      ["(1 + i)^2", "imaginaire pur", "$(1 + i)^2 = 1 + 2i - 1 = 2i$."],
      ["(1 + i)(1 - i)", "réel", "$= 1 - i^2 = 2$."],
      ["(2 + i)^2 - (2 - i)^2", "imaginaire pur", "$= (4 + 4i - 1) - (4 - 4i - 1) = 8i$."],
      ["z + \\overline{z} \\ (z \\in \\mathbb{C})", "réel", "$z + \\overline{z} = 2\\,\\mathrm{Re}(z)$."],
      ["z - \\overline{z} \\ (z \\in \\mathbb{C})", "imaginaire pur", "$z - \\overline{z} = 2i\\,\\mathrm{Im}(z)$."],
      ["(3 + 2i)(1 + i)", "ni l'un ni l'autre", "$= 3 + 3i + 2i - 2 = 1 + 5i$."],
    ]);
    return { texte: `Le nombre $${t}$ est :`, reponse: qcm(["réel", "imaginaire pur", "ni l'un ni l'autre"], ["réel", "imaginaire pur", "ni l'un ni l'autre"].indexOf(bonne)), competence: "reelImag", correction: c };
  },
  () => {
    const n = choix([3, 4, 5, 6, 8]), r = puiss([1, 1], n);
    return { texte: `Calculer $(1 + i)^{${n}}$.`, reponse: complexe(...r), competence: "binome", correction: `$(1 + i)^2 = 2i$, donc $(1 + i)^{${n}} = ${n % 2 ? `(2i)^{${(n - 1) / 2}}(1 + i)` : `(2i)^{${n / 2}}`} = ${tz(r)}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const u = z(), v = z();
    return {
      titre: "Calculs avec deux complexes",
      enonce: `$z_1 = ${tz(u)}$ et $z_2 = ${tz(v)}$.`,
      questions: [
        { texte: "$z_1 + z_2 = \\dots$", reponse: complexe(u[0] + v[0], u[1] + v[1]), competence: "operations", correction: `$${texC(u[0] + v[0], u[1] + v[1])}$.` },
        { texte: "$z_1 z_2 = \\dots$", reponse: complexe(...mul(u, v)), competence: "operations", correction: `$${tz(mul(u, v))}$ (avec $i^2 = -1$).` },
        { texte: "$\\overline{z_1} = \\dots$", reponse: complexe(...conj(u)), competence: "conjugue", correction: `$${tz(conj(u))}$.` },
        { texte: "$\\mathrm{Im}(z_1 z_2) = \\dots$", reponse: valeur(mul(u, v)[1]), competence: "ensemble", correction: `Partie imaginaire de $${tz(mul(u, v))}$ : $${mul(u, v)[1]}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const u = z(-6, 6), v = z(-4, 4), m = module2(v), n = mul(u, conj(v));
    return {
      titre: "Quotient sous forme algébrique",
      enonce: `On veut écrire $Z = \\dfrac{${tz(u)}}{${tz(v)}}$ sous forme algébrique.`,
      questions: [
        { texte: "On multiplie numérateur et dénominateur par :", reponse: qcmMelange(`$${tz(conj(v))}$`, `$${tz(v)}$`, `$${tz(conj(u))}$`), competence: "quotient", correction: "Par le conjugué du dénominateur, pour le rendre réel." },
        { texte: "Le dénominateur devient :", reponse: valeur(m), competence: "conjugue", correction: `$(${tz(v)})(${tz(conj(v))}) = ${m}$.` },
        { texte: "$Z = \\dots$", reponse: complexeExpr(`(${n[0]}+(${n[1]})*i)/${m}`, texCFrac(n[0], m, n[1], m)), competence: "quotient", correction: `$Z = \\dfrac{${tz(n)}}{${m}} = ${texCFrac(n[0], m, n[1], m)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const k = choix([2, 3, -2, -3]);
    const x = entier(-6, 6), y = entierNonNul(-6, 6), A = (1 + k) * x, B = (1 - k) * y;
    return {
      titre: "Équation avec le conjugué",
      enonce: `On résout $z ${k < 0 ? "-" : "+"} ${Math.abs(k)}\\overline{z} = ${texC(A, B)}$ en posant $z = x + iy$ ($x$, $y$ réels).`,
      questions: [
        { texte: "Partie réelle du membre de gauche, en fonction de $x$ :", reponse: { type: "expr", attendu: `${1 + k}*x`, tex: `${1 + k}x`, lettres: ["x"] }, competence: "eqConj", correction: `$x + iy ${k < 0 ? "-" : "+"} ${Math.abs(k)}(x - iy) = ${1 + k}x + ${par(1 - k)}iy$.` },
        { texte: "$x = \\dots$", reponse: valeur(x), competence: "eqConj", correction: `$${1 + k}x = ${A}$.` },
        { texte: "$y = \\dots$", reponse: valeur(y), competence: "eqConj", correction: `$${1 - k}y = ${B}$.` },
        { texte: "$z = \\dots$", reponse: complexe(x, y), competence: "equations", correction: `$z = ${texC(x, y)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const n = choix([10, 12, 20]), p = entier(5, 30);
    return {
      titre: "Puissances de 1 + i et de i",
      enonce: "On utilise $(1 + i)^2 = 2i$.",
      questions: [
        { texte: "$(1 + i)^4 = \\dots$", reponse: complexe(-4, 0), competence: "binome", correction: "$(2i)^2 = -4$." },
        { texte: `$(1 + i)^{${n}} = \\dots$`, reponse: complexe(...puiss([1, 1], n)), competence: "binome", correction: `$(1 + i)^{${n}} = (2i)^{${n / 2}} = 2^{${n / 2}}i^{${n / 2}} = ${tz(puiss([1, 1], n))}$.` },
        { texte: `$i^{${p}} + i^{${p + 1}} + i^{${p + 2}} + i^{${p + 3}} = \\dots$`, reponse: complexe(0, 0), competence: "binome", correction: `On factorise : $i^{${p}}(1 + i + i^2 + i^3) = i^{${p}}(1 + i - 1 - i) = 0$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = entierNonNul(-5, 5), b = entier(1, 5), c = entierNonNul(-4, 4);
    // Z = (m + a i)(b - c i) = mb + ac + i(ab - mc)
    return {
      titre: "Réel ou imaginaire pur selon un paramètre",
      enonce: `Pour un réel $m$, on pose $Z = (m ${a < 0 ? "-" : "+"} ${Math.abs(a) === 1 ? "" : Math.abs(a)}i)(${texC(b, -c)})$.`,
      questions: [
        { texte: "Partie réelle de $Z$ en fonction de $m$ :", reponse: { type: "expr", attendu: `${b}*m+${a * c}`, tex: `${b === 1 ? "" : b}m ${a * c < 0 ? "-" : "+"} ${Math.abs(a * c)}`, lettres: ["m"] }, competence: "operations", correction: `$Z = ${b}m ${-c < 0 ? "-" : "+"} ${Math.abs(c)}mi ${a < 0 ? "-" : "+"} ${Math.abs(a * b)}i + ${par(a * c)}$, donc $\\mathrm{Re}(Z) = ${b}m ${a * c < 0 ? "-" : "+"} ${Math.abs(a * c)}$.` },
        { texte: "Valeur de $m$ pour laquelle $Z$ est réel :", reponse: fraction(a * b, c), competence: "reelImag", correction: `$\\mathrm{Im}(Z) = ${a * b} - ${par(c)}m = 0 \\iff m = ${texFrac(a * b, c)}$.` },
        { texte: "Valeur de $m$ pour laquelle $Z$ est imaginaire pur :", reponse: fraction(-a * c, b), competence: "reelImag", correction: `$\\mathrm{Re}(Z) = ${b}m + ${par(a * c)} = 0 \\iff m = ${texFrac(-a * c, b)}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: [...touchesComplexes, { latex: "m" }] };
