// Banque d'exercices interactifs : Maths expertes, nombres complexes et trigonométrie.
import { entier, choix, frac, expr, valeur, qcm, qcmMelange } from "../outils.js";
import { complexeExpr, touchesComplexes, texAngle, txtAngle, principal } from "../complexes.js";

const competences = {
  addition: { libelle: "Formules d'addition et de duplication", partie: "Cours", titre: "1. Formules d'addition" },
  expImag: { libelle: "Exponentielle imaginaire", partie: "Cours", titre: "2. Exponentielle imaginaire" },
  formeExp: { libelle: "Forme exponentielle", partie: "Cours", titre: "3. Forme exponentielle" },
  euler: { libelle: "Formules d'Euler et de Moivre", partie: "Cours", titre: "4. Formules d'Euler" },
  choisir: { libelle: "Choisir la bonne forme", partie: "Fiches méthodes", titre: "Choisir la bonne forme" },
  lineariser: { libelle: "Linéariser", partie: "Fiches méthodes", titre: "Linéariser" },
  cosN: { libelle: "Exprimer cos(nθ) en fonction de cos θ", partie: "Fiches méthodes", titre: "Exprimer" },
  valeurExacte: { libelle: "Valeur exacte d'un cosinus", partie: "Fiches méthodes", titre: "Obtenir une valeur exacte" },
};
const ANGLES = [[1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [1, 1], [-1, 6], [-1, 4], [-1, 3], [-1, 2], [-2, 3], [-3, 4], [-5, 6]];
const S3 = "\\sqrt{3}", S2 = "\\sqrt{2}";
// e^{ikπ/d} en forme algébrique exacte
const ALG = {
  "1/6": `\\dfrac{${S3}}{2} + \\dfrac{1}{2}i`, "1/4": `\\dfrac{${S2}}{2} + \\dfrac{${S2}}{2}i`, "1/3": `\\dfrac{1}{2} + \\dfrac{${S3}}{2}i`, "1/2": "i",
  "2/3": `-\\dfrac{1}{2} + \\dfrac{${S3}}{2}i`, "3/4": `-\\dfrac{${S2}}{2} + \\dfrac{${S2}}{2}i`, "5/6": `-\\dfrac{${S3}}{2} + \\dfrac{1}{2}i`, "1/1": "-1",
  "-1/6": `\\dfrac{${S3}}{2} - \\dfrac{1}{2}i`, "-1/4": `\\dfrac{${S2}}{2} - \\dfrac{${S2}}{2}i`, "-1/3": `\\dfrac{1}{2} - \\dfrac{${S3}}{2}i`, "-1/2": "-i",
  "-2/3": `-\\dfrac{1}{2} - \\dfrac{${S3}}{2}i`, "-3/4": `-\\dfrac{${S2}}{2} - \\dfrac{${S2}}{2}i`, "-5/6": `-\\dfrac{${S3}}{2} - \\dfrac{1}{2}i`, "0/1": "1",
};
const exp = (k, d) => (k === 0 ? "1" : `e^{i${texAngle(k, d).replace(/^-/, "") === texAngle(k, d) ? texAngle(k, d) : `\\left(${texAngle(k, d)}\\right)`}}`);
const ppcm = (a, b) => (a * b) / (function g(x, y) { return y ? g(y, x % y) : x; })(a, b);

const automatismes = [
  () => {
    const [k, d] = choix(ANGLES);
    return { texte: `Forme algébrique de $${exp(k, d)}$ ?`, reponse: complexeExpr(`cos(${k}*pi/${d})+i*sin(${k}*pi/${d})`, ALG[`${k}/${d}`]), competence: "expImag", correction: `$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ avec $\\theta = ${texAngle(k, d)}$ : $${ALG[`${k}/${d}`]}$.` };
  },
  () => {
    const r1 = entier(1, 5), r2 = entier(1, 5), [k1, d1] = choix(ANGLES), [k2, d2] = choix(ANGLES), quoi = choix(["module", "argument"]);
    const d = ppcm(d1, d2), k = principal(k1 * (d / d1) + k2 * (d / d2), d);
    const f = frac(k, d);
    return quoi === "module"
      ? { texte: `$z_1 = ${r1}${exp(k1, d1)}$ et $z_2 = ${r2}${exp(k2, d2)}$. Module de $z_1 z_2$ ?`, reponse: valeur(r1 * r2), competence: "formeExp", correction: `$z_1 z_2 = ${r1 * r2}e^{i(\\theta_1 + \\theta_2)}$ : module $${r1 * r2}$.` }
      : { texte: `$z_1 = ${r1}${exp(k1, d1)}$ et $z_2 = ${r2}${exp(k2, d2)}$. Argument de $z_1 z_2$ dans $]-\\pi\\,;\\pi]$ ?`, reponse: expr(txtAngle(f.p, f.q), texAngle(f.p, f.q)), competence: "formeExp", correction: `On additionne les arguments : $${texAngle(k1, d1)} + ${texAngle(k2, d2).startsWith("-") ? `\\left(${texAngle(k2, d2)}\\right)` : texAngle(k2, d2)} = ${texAngle(f.p, f.q)}$ à $2\\pi$ près.` };
  },
  () => {
    const [k, d] = choix([[1, 3], [1, 4], [1, 6], [2, 3], [3, 4], [5, 6]]), n = entier(2, 12);
    const m = principal(k * n, d), f = frac(m, d);
    return { texte: `Argument dans $]-\\pi\\,;\\pi]$ de $\\left(${exp(k, d)}\\right)^{${n}}$ ?`, reponse: expr(txtAngle(f.p, f.q), texAngle(f.p, f.q)), competence: "euler", correction: `$\\left(e^{i\\theta}\\right)^n = e^{in\\theta}$ : $${n} \\times ${texAngle(k, d)} = ${texAngle(k * n, d)}$, soit $${texAngle(f.p, f.q)}$.` };
  },
  () => {
    const r = entier(1, 6), [k, d] = choix(ANGLES.filter(([a]) => a !== 1 || true));
    const m = principal(-k, d), f = frac(m, d);
    return { texte: `$z = ${r}${exp(k, d)}$. Argument de $\\overline{z}$ dans $]-\\pi\\,;\\pi]$ ?`, reponse: expr(txtAngle(f.p, f.q), texAngle(f.p, f.q)), competence: "formeExp", correction: `$\\overline{z} = ${r}e^{-i\\theta}$ : argument $${texAngle(f.p, f.q)}$.` };
  },
  () => {
    const [t, v, tex, c] = choix([
      ["\\cos\\dfrac{\\pi}{12}", Math.cos(Math.PI / 12), `\\dfrac{\\sqrt{6} + ${S2}}{4}`, "$\\dfrac{\\pi}{12} = \\dfrac{\\pi}{3} - \\dfrac{\\pi}{4}$ : $\\cos\\dfrac{\\pi}{3}\\cos\\dfrac{\\pi}{4} + \\sin\\dfrac{\\pi}{3}\\sin\\dfrac{\\pi}{4}$."],
      ["\\sin\\dfrac{\\pi}{12}", Math.sin(Math.PI / 12), `\\dfrac{\\sqrt{6} - ${S2}}{4}`, "$\\sin\\left(\\dfrac{\\pi}{3} - \\dfrac{\\pi}{4}\\right) = \\sin\\dfrac{\\pi}{3}\\cos\\dfrac{\\pi}{4} - \\cos\\dfrac{\\pi}{3}\\sin\\dfrac{\\pi}{4}$."],
      ["\\cos\\dfrac{5\\pi}{12}", Math.cos((5 * Math.PI) / 12), `\\dfrac{\\sqrt{6} - ${S2}}{4}`, "$\\dfrac{5\\pi}{12} = \\dfrac{\\pi}{6} + \\dfrac{\\pi}{4}$."],
      ["\\cos\\dfrac{7\\pi}{12}", Math.cos((7 * Math.PI) / 12), `\\dfrac{${S2} - \\sqrt{6}}{4}`, "$\\dfrac{7\\pi}{12} = \\dfrac{\\pi}{3} + \\dfrac{\\pi}{4}$."],
    ]);
    return { texte: `Valeur exacte de $${t}$ ?`, reponse: expr(`${v}`, tex), competence: "valeurExacte", correction: c + ` On obtient $${tex}$.` };
  },
  () => {
    const [p, q] = choix([[3, 5], [4, 5], [5, 13], [12, 13], [1, 3], [2, 3], [1, 4]]), sens = choix(["cos", "sin"]);
    // cos 2x = 2cos²x − 1 ; = 1 − 2sin²x
    const r = sens === "cos" ? frac(2 * p * p - q * q, q * q) : frac(q * q - 2 * p * p, q * q);
    return { texte: `$\\${sens} x = \\dfrac{${p}}{${q}}$. Calculer $\\cos(2x)$.`, reponse: { type: "expr", attendu: `${r.p}/${r.q}`, tex: r.q === 1 ? String(r.p) : `${r.p < 0 ? "-" : ""}\\dfrac{${Math.abs(r.p)}}{${r.q}}`, lettres: [] }, competence: "addition", correction: sens === "cos" ? `$\\cos(2x) = 2\\cos^2 x - 1 = 2 \\times \\dfrac{${p * p}}{${q * q}} - 1$.` : `$\\cos(2x) = 1 - 2\\sin^2 x = 1 - 2 \\times \\dfrac{${p * p}}{${q * q}}$.` };
  },
  () => {
    const [t, bonne, autres, c] = choix([
      ["\\cos x", "\\dfrac{e^{ix} + e^{-ix}}{2}", ["\\dfrac{e^{ix} - e^{-ix}}{2i}", "\\dfrac{e^{ix} - e^{-ix}}{2}"], "Formule d'Euler."],
      ["\\sin x", "\\dfrac{e^{ix} - e^{-ix}}{2i}", ["\\dfrac{e^{ix} + e^{-ix}}{2}", "\\dfrac{e^{ix} - e^{-ix}}{2}"], "Formule d'Euler."],
      ["(\\cos x + i\\sin x)^n", "\\cos(nx) + i\\sin(nx)", ["\\cos^n x + i\\sin^n x", "n\\cos x + in\\sin x"], "Formule de Moivre."],
      ["\\cos^2 x", "\\dfrac{1 + \\cos(2x)}{2}", ["\\dfrac{1 - \\cos(2x)}{2}", "\\cos(2x) + 1"], "Linéarisation : $\\cos(2x) = 2\\cos^2 x - 1$."],
      ["\\sin^2 x", "\\dfrac{1 - \\cos(2x)}{2}", ["\\dfrac{1 + \\cos(2x)}{2}", "1 - \\cos(2x)"], "Linéarisation : $\\cos(2x) = 1 - 2\\sin^2 x$."],
    ]);
    return { texte: `$${t}$ est égal à :`, reponse: qcmMelange(`$${bonne}$`, ...autres.map((a) => `$${a}$`)), competence: t.includes("^2") ? "lineariser" : "euler", correction: c };
  },
  () => {
    const R = choix([
      { tex: "1 + i", m: "\\sqrt{2}", mv: Math.SQRT2, k: 1, d: 4 }, { tex: "1 + i\\sqrt{3}", m: "2", mv: 2, k: 1, d: 3 },
      { tex: "\\sqrt{3} - i", m: "2", mv: 2, k: -1, d: 6 }, { tex: "-1 + i", m: "\\sqrt{2}", mv: Math.SQRT2, k: 3, d: 4 }, { tex: "-2i", m: "2", mv: 2, k: -1, d: 2 },
    ]);
    return { texte: `Forme exponentielle de $${R.tex}$ ?`, reponse: complexeExpr(`${R.mv}*e^(i*${R.k}*pi/${R.d})`, `${R.m}${exp(R.k, R.d)}`), competence: "choisir", correction: `Module $${R.m}$, argument $${texAngle(R.k, R.d)}$ : $${R.m}${exp(R.k, R.d)}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const r1 = entier(1, 4), r2 = entier(1, 4), [k1, d1] = choix(ANGLES.slice(0, 7)), [k2, d2] = choix(ANGLES.slice(0, 7));
    const d = ppcm(d1, d2), ks = principal(k1 * (d / d1) + k2 * (d / d2), d), kq = principal(k1 * (d / d1) - k2 * (d / d2), d);
    const fs = frac(ks, d), fq = frac(kq, d);
    return {
      titre: "Produit et quotient en forme exponentielle",
      enonce: `$z_1 = ${r1}${exp(k1, d1)}$ et $z_2 = ${r2}${exp(k2, d2)}$.`,
      questions: [
        { texte: "Module de $z_1 z_2$ :", reponse: valeur(r1 * r2), competence: "formeExp", correction: `$${r1} \\times ${r2} = ${r1 * r2}$.` },
        { texte: "Argument de $z_1 z_2$ dans $]-\\pi\\,;\\pi]$ :", reponse: expr(txtAngle(fs.p, fs.q), texAngle(fs.p, fs.q)), competence: "formeExp", correction: `Somme des arguments : $${texAngle(fs.p, fs.q)}$.` },
        { texte: "Module de $\\dfrac{z_1}{z_2}$ :", reponse: { type: "expr", attendu: `${r1}/${r2}`, tex: frac(r1, r2).q === 1 ? String(r1 / r2) : `\\dfrac{${frac(r1, r2).p}}{${frac(r1, r2).q}}`, lettres: [] }, competence: "formeExp", correction: `$\\dfrac{${r1}}{${r2}}$.` },
        { texte: "Argument de $\\dfrac{z_1}{z_2}$ dans $]-\\pi\\,;\\pi]$ :", reponse: expr(txtAngle(fq.p, fq.q), texAngle(fq.p, fq.q)), competence: "formeExp", correction: `Différence des arguments : $${texAngle(fq.p, fq.q)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    return {
      titre: "Valeur exacte de cos(π/12)",
      enonce: "On utilise $\\dfrac{\\pi}{12} = \\dfrac{\\pi}{3} - \\dfrac{\\pi}{4}$.",
      questions: [
        { texte: "$\\cos\\dfrac{\\pi}{3}\\cos\\dfrac{\\pi}{4} = \\dots$", reponse: expr("sqrt(2)/4", `\\dfrac{${S2}}{4}`), competence: "addition", correction: "$\\dfrac{1}{2} \\times \\dfrac{\\sqrt{2}}{2} = \\dfrac{\\sqrt{2}}{4}$." },
        { texte: "$\\sin\\dfrac{\\pi}{3}\\sin\\dfrac{\\pi}{4} = \\dots$", reponse: expr("sqrt(6)/4", "\\dfrac{\\sqrt{6}}{4}"), competence: "addition", correction: "$\\dfrac{\\sqrt{3}}{2} \\times \\dfrac{\\sqrt{2}}{2} = \\dfrac{\\sqrt{6}}{4}$." },
        { texte: "$\\cos\\dfrac{\\pi}{12} = \\dots$", reponse: expr(`${Math.cos(Math.PI / 12)}`, `\\dfrac{\\sqrt{6} + ${S2}}{4}`), competence: "valeurExacte", correction: "$\\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b = \\dfrac{\\sqrt{2} + \\sqrt{6}}{4}$." },
        { texte: "$\\cos\\dfrac{\\pi}{6} = 2\\cos^2\\dfrac{\\pi}{12} - 1$ : cette formule est :", reponse: qcm(["vraie (duplication)", "fausse"], 0), competence: "addition", correction: "$\\cos(2a) = 2\\cos^2 a - 1$ avec $a = \\dfrac{\\pi}{12}$." },
      ],
    };
  } },
  { niveau: 3, creer() {
    return {
      titre: "Linéarisation de cos³ x",
      enonce: "On veut écrire $\\cos^3 x$ comme combinaison de $\\cos(3x)$ et $\\cos x$, à l'aide de la formule d'Euler.",
      questions: [
        { texte: "$\\cos^3 x = \\left(\\dfrac{e^{ix} + e^{-ix}}{2}\\right)^3 = \\dfrac{1}{8}\\left(e^{3ix} + a\\,e^{ix} + a\\,e^{-ix} + e^{-3ix}\\right)$ avec $a = \\dots$", reponse: valeur(3), competence: "euler", correction: "Formule du binôme : coefficients $1, 3, 3, 1$." },
        { texte: "$\\cos^3 x = \\dfrac{1}{4}\\cos(3x) + b\\cos x$ avec $b = \\dots$", reponse: { type: "expr", attendu: "3/4", tex: "\\dfrac{3}{4}", lettres: [] }, competence: "lineariser", correction: "$\\dfrac{1}{8}(2\\cos 3x + 6\\cos x) = \\dfrac{1}{4}\\cos 3x + \\dfrac{3}{4}\\cos x$." },
        { texte: "Une primitive de $\\cos^3 x$ est :", reponse: qcmMelange("$\\dfrac{1}{12}\\sin(3x) + \\dfrac{3}{4}\\sin x$", "$\\dfrac{1}{4}\\sin(3x) + \\dfrac{3}{4}\\sin x$", "$\\dfrac{\\cos^4 x}{4}$"), competence: "lineariser", correction: "On intègre terme à terme la forme linéarisée." },
      ],
    };
  } },
  { niveau: 4, creer() {
    return {
      titre: "cos(3θ) en fonction de cos θ",
      enonce: "Par la formule de Moivre, $\\cos(3\\theta) + i\\sin(3\\theta) = (\\cos\\theta + i\\sin\\theta)^3$. On note $c = \\cos\\theta$, $s = \\sin\\theta$.",
      questions: [
        { texte: "La partie réelle de $(c + is)^3$ est $c^3 - k\\,cs^2$ avec $k = \\dots$", reponse: valeur(3), competence: "euler", correction: "$(c + is)^3 = c^3 + 3ic^2s - 3cs^2 - is^3$." },
        { texte: "En remplaçant $s^2$ par $1 - c^2$ : $\\cos(3\\theta) = a\\,c^3 - 3c$ avec $a = \\dots$", reponse: valeur(4), competence: "cosN", correction: "$c^3 - 3c(1 - c^2) = 4c^3 - 3c$." },
        { texte: "En déduire $\\cos(3\\theta)$ pour $\\cos\\theta = \\dfrac{1}{2}$ :", reponse: valeur(-1), competence: "cosN", correction: "$4 \\times \\dfrac{1}{8} - \\dfrac{3}{2} = -1$ (cohérent : $\\theta = \\dfrac{\\pi}{3}$, $3\\theta = \\pi$)." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const R = choix([{ tex: "1 + i\\sqrt{3}", m: 2, k: 1, d: 3 }, { tex: "1 + i", m: Math.SQRT2, k: 1, d: 4 }, { tex: "\\sqrt{3} + i", m: 2, k: 1, d: 6 }]);
    const nReel = R.d, nImag = R.d / 2;
    return {
      titre: "Puissance réelle ou imaginaire pure",
      enonce: `Soit $z = ${R.tex}$.`,
      questions: [
        { texte: "Argument de $z$ :", reponse: expr(txtAngle(R.k, R.d), texAngle(R.k, R.d)), competence: "formeExp", correction: `$z = ${R.m === 2 ? "2" : "\\sqrt{2}"}${exp(R.k, R.d)}$.` },
        { texte: "Plus petit entier $n \\geq 1$ tel que $z^n$ soit un réel :", reponse: valeur(nReel), competence: "choisir", correction: `$z^n$ a pour argument $\\dfrac{n\\pi}{${R.d}}$ ; il est réel quand c'est un multiple de $\\pi$, soit $n$ multiple de $${R.d}$.` },
        { texte: "Plus petit entier $n \\geq 1$ tel que $z^n$ soit imaginaire pur :", reponse: valeur(nImag), competence: "choisir", correction: `Il faut $\\dfrac{n\\pi}{${R.d}} \\equiv \\dfrac{\\pi}{2}\\ [\\pi]$, soit $n = ${nImag}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesComplexes };
