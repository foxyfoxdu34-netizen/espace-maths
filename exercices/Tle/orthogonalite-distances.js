// Banque d'exercices interactifs : Terminale, Orthogonalité et distances dans l'espace.
import { entier, entierNonNul, choix, nb, texFrac, expr, valeur, fraction, approx, qcm, qcmMelange, par } from "../outils.js";
import { vecteur, vecteurNonNul, plus, moins, fois, scal, norme2, vectoriel, colineaires, col, pt, racine } from "../geometrie.js";

const competences = {
  ps: { libelle: "Produit scalaire dans l'espace", partie: "Cours", titre: "1. Produit scalaire" },
  orthogonalite: { libelle: "Orthogonalité", partie: "Cours", titre: "2. Orthogonalité" },
  bon: { libelle: "Calculs en base orthonormée (normes, distances)", partie: "Cours", titre: "3. Calculs en base" },
  projete: { libelle: "Projeté orthogonal et distances", partie: "Cours", titre: "4. Projeté orthogonal" },
  mediateur: { libelle: "Plan médiateur", partie: "Cours", titre: "5. Plan médiateur" },
  calcPS: { libelle: "Calculer un produit scalaire", partie: "Fiches méthodes", titre: "Calculer un produit scalaire" },
  angle: { libelle: "Calculer un angle", partie: "Fiches méthodes", titre: "Calculer un angle" },
  droitePlan: { libelle: "Droite orthogonale à un plan", partie: "Fiches méthodes", titre: "Montrer qu'une droite est orthogonale" },
};
const vec = (n) => `\\overrightarrow{${n}}`;
const rac = (n) => expr(`sqrt(${n})`, racine(n));
const deg = (r) => (r * 180) / Math.PI;

const automatismes = [
  () => {
    const u = vecteur(-5, 5), v = vecteur(-5, 5);
    return {
      texte: `Dans une base orthonormée, $\\vec{u}${col(u)}$ et $\\vec{v}${col(v)}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
      reponse: valeur(scal(u, v)), competence: "calcPS",
      correction: `$\\vec{u} \\cdot \\vec{v} = ${u.map((x, i) => `${par(x)} \\times ${par(v[i])}`).join(" + ")} = ${scal(u, v)}$.`,
    };
  },
  () => {
    const u = vecteurNonNul(-4, 4);
    return {
      texte: `Dans une base orthonormée, $\\vec{u}${col(u)}$. Calculer $\\|\\vec{u}\\|$ (valeur exacte).`,
      reponse: rac(norme2(u)), competence: "bon",
      correction: `$\\|\\vec{u}\\| = \\sqrt{${u.map((x) => `${par(x)}^2`).join(" + ")}} = \\sqrt{${norme2(u)}} = ${racine(norme2(u))}$.`,
    };
  },
  () => {
    const A = vecteur(), B = vecteur();
    if (norme2(moins(B, A)) === 0) return automatismes[2]();
    return {
      texte: `Dans un repère orthonormé, $A${pt(A)}$ et $B${pt(B)}$. Calculer $AB$ (valeur exacte).`,
      reponse: rac(norme2(moins(B, A))), competence: "bon",
      correction: `$${vec("AB")}${col(moins(B, A))}$, donc $AB = \\sqrt{${norme2(moins(B, A))}} = ${racine(norme2(moins(B, A)))}$.`,
    };
  },
  () => {
    const u = vecteur(-4, 4), v = vecteur(-4, 4);
    const i = [0, 1, 2].find((t) => v[t] !== 0);
    if (i === undefined) return automatismes[3]();
    const reste = scal(u, v) - u[i] * v[i];
    const uu = u.map((x, t) => (t === i ? "m" : x));
    return {
      texte: `$\\vec{u}${col(uu)}$ et $\\vec{v}${col(v)}$ dans une base orthonormée. Pour quelle valeur de $m$ sont-ils orthogonaux ?`,
      reponse: fraction(-reste, v[i]), competence: "orthogonalite",
      correction: `$\\vec{u} \\cdot \\vec{v} = ${v[i]}m ${reste < 0 ? "-" : "+"} ${Math.abs(reste)} = 0 \\iff m = ${texFrac(-reste, v[i])}$.`,
    };
  },
  () => {
    const a = entier(1, 6), b = entier(1, 6), [, cos, thTex] = choix([[60, 0.5, "\\dfrac{\\pi}{3}"], [90, 0, "\\dfrac{\\pi}{2}"], [120, -0.5, "\\dfrac{2\\pi}{3}"], [0, 1, "0"], [180, -1, "\\pi"]]);
    return {
      texte: `$\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${b}$ et l'angle entre $\\vec{u}$ et $\\vec{v}$ mesure $${thTex}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
      reponse: valeur(a * b * cos), competence: "ps",
      correction: `$\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(${thTex}) = ${a} \\times ${b} \\times ${nb(cos)} = ${nb(a * b * cos)}$.`,
    };
  },
  () => {
    const [u0, v0, thTex, th] = choix([
      [[1, 0, 0], [1, 1, 0], "\\dfrac{\\pi}{4}", Math.PI / 4], [[1, 0, 0], [0, 0, 1], "\\dfrac{\\pi}{2}", Math.PI / 2],
      [[1, 1, 0], [0, 1, 1], "\\dfrac{\\pi}{3}", Math.PI / 3], [[1, 0, 0], [-1, 1, 0], "\\dfrac{3\\pi}{4}", (3 * Math.PI) / 4],
      [[1, 1, 0], [-1, 0, 1], "\\dfrac{2\\pi}{3}", (2 * Math.PI) / 3],
    ]);
    const k = entier(1, 3), m = entier(1, 3);
    const u = fois(k, u0), v = fois(m, v0);
    return {
      texte: `$\\vec{u}${col(u)}$ et $\\vec{v}${col(v)}$ dans une base orthonormée. Mesure en radians de l'angle entre eux ?`,
      reponse: expr(`${th}`, thTex), competence: "angle",
      correction: `$\\cos\\theta = \\dfrac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\|\\|\\vec{v}\\|} = \\dfrac{${scal(u, v)}}{${racine(norme2(u))} \\times ${racine(norme2(v))}} = ${nb(Math.round(Math.cos(th) * 1e6) / 1e6)}$, d'où $\\theta = ${thTex}$.`,
    };
  },
  () => {
    const a = entier(1, 6), b = entier(1, 6), p = entier(-8, 8);
    const s2 = a * a + 2 * p + b * b;
    if (s2 < 0) return automatismes[6]();
    return {
      texte: `$\\|\\vec{u}\\| = ${a}$, $\\|\\vec{v}\\| = ${b}$ et $\\|\\vec{u} + \\vec{v}\\|^2 = ${s2}$. Calculer $\\vec{u} \\cdot \\vec{v}$.`,
      reponse: valeur(p), competence: "ps",
      correction: `$\\|\\vec{u} + \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$, donc $${s2} = ${a * a} + 2\\vec{u} \\cdot \\vec{v} + ${b * b}$ et $\\vec{u} \\cdot \\vec{v} = ${p}$.`,
    };
  },
  () => {
    const a = entier(1, 5);
    const [prod, v, c] = choix([
      [`${vec("AB")} \\cdot ${vec("AG")}`, a * a, `Le projeté de $G$ sur $(AB)$ est $B$ : $${vec("AB")} \\cdot ${vec("AG")} = AB^2 = ${a * a}$.`],
      [`${vec("AB")} \\cdot ${vec("AE")}`, 0, "Les arêtes $[AB]$ et $[AE]$ sont perpendiculaires."],
      [`${vec("AB")} \\cdot ${vec("HG")}`, a * a, `$${vec("HG")} = ${vec("AB")}$ : produit $AB^2 = ${a * a}$.`],
      [`${vec("AE")} \\cdot ${vec("CG")}`, a * a, `$${vec("CG")} = ${vec("AE")}$ : produit $${a * a}$.`],
      [`${vec("AB")} \\cdot ${vec("CD")}`, -a * a, `$${vec("CD")} = -${vec("AB")}$ : produit $-${a * a}$.`],
      [`${vec("AF")} \\cdot ${vec("AH")}`, a * a, `Dans le repère, $${vec("AF")}(${a}\\,;0\\,;${a})$, $${vec("AH")}(0\\,;${a}\\,;${a})$ : produit $${a * a}$.`],
    ]);
    return {
      texte: `$ABCDEFGH$ est un cube d'arête $${a}$ ($E$, $F$, $G$, $H$ au-dessus de $A$, $B$, $C$, $D$). Calculer $${prod}$.`,
      reponse: valeur(v), competence: "calcPS", correction: c,
    };
  },
  () => {
    const n = vecteurNonNul(-3, 3);
    let u = vecteurNonNul(-3, 3), v = vecteurNonNul(-3, 3);
    // on fabrique u et v orthogonaux à n
    const orth = vectoriel(n, [1, 0, 0]).some((x) => x) ? vectoriel(n, [1, 0, 0]) : vectoriel(n, [0, 1, 0]);
    const ok = choix([true, false]);
    u = orth; v = vectoriel(n, orth);
    if (!ok) v = plus(v, n);
    const s = scal(n, v);
    return {
      texte: `$\\vec{u}${col(u)}$ et $\\vec{v}${col(v)}$ dirigent un plan $\\mathcal{P}$. Le vecteur $\\vec{n}${col(n)}$ est-il normal à $\\mathcal{P}$ ?`,
      reponse: qcm(["oui", "non"], s === 0 && scal(n, u) === 0 ? 0 : 1), competence: "droitePlan",
      correction: `$\\vec{n} \\cdot \\vec{u} = ${scal(n, u)}$ et $\\vec{n} \\cdot \\vec{v} = ${s}$. ${s === 0 ? "Il est orthogonal à deux vecteurs non colinéaires du plan : il est normal au plan." : "Il n'est pas orthogonal à $\\vec{v}$ : il n'est pas normal au plan."}`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const u = vecteurNonNul(-4, 4), v = vecteurNonNul(-4, 4);
    const s = scal(u, v);
    return {
      titre: "Produit scalaire et normes",
      enonce: `Dans une base orthonormée, $\\vec{u}${col(u)}$ et $\\vec{v}${col(v)}$.`,
      questions: [
        { texte: "$\\vec{u} \\cdot \\vec{v} = \\dots$", reponse: valeur(s), competence: "calcPS", correction: `$${u.map((x, i) => `${par(x)} \\times ${par(v[i])}`).join(" + ")} = ${s}$.` },
        { texte: "$\\|\\vec{u}\\| = \\dots$", reponse: rac(norme2(u)), competence: "bon", correction: `$\\sqrt{${norme2(u)}} = ${racine(norme2(u))}$.` },
        { texte: "$\\|\\vec{v}\\| = \\dots$", reponse: rac(norme2(v)), competence: "bon", correction: `$\\sqrt{${norme2(v)}} = ${racine(norme2(v))}$.` },
        { texte: "Les vecteurs sont-ils orthogonaux ?", reponse: qcm(["oui", "non"], s === 0 ? 0 : 1), competence: "orthogonalite", correction: s === 0 ? "Le produit scalaire est nul." : "Le produit scalaire n'est pas nul." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const A = vecteur(-3, 3), u = vecteurNonNul(-3, 3), v = vecteurNonNul(-3, 3);
    if (colineaires(u, v)) return this.creer();
    const B = plus(A, u), C = plus(A, v), s = scal(u, v);
    const th = deg(Math.acos(s / Math.sqrt(norme2(u) * norme2(v))));
    return {
      titre: "Angle dans un triangle",
      enonce: `Dans un repère orthonormé, $A${pt(A)}$, $B${pt(B)}$, $C${pt(C)}$.`,
      questions: [
        { texte: `$${vec("AB")} \\cdot ${vec("AC")} = \\dots$`, reponse: valeur(s), competence: "calcPS", correction: `$${vec("AB")}${col(u)}$, $${vec("AC")}${col(v)}$ : produit $${s}$.` },
        { texte: "$AB = \\dots$", reponse: rac(norme2(u)), competence: "bon", correction: `$AB = ${racine(norme2(u))}$.` },
        { texte: "$AC = \\dots$", reponse: rac(norme2(v)), competence: "bon", correction: `$AC = ${racine(norme2(v))}$.` },
        { texte: "Mesure de l'angle $\\widehat{BAC}$ en degrés, à $0{,}1$ près :", reponse: approx(th, 0.1, nb(Math.round(th * 10) / 10)), competence: "angle", correction: `$\\cos\\widehat{BAC} = \\dfrac{${s}}{${racine(norme2(u))} \\times ${racine(norme2(v))}}$, d'où $\\widehat{BAC} \\approx ${nb(Math.round(th * 10) / 10)}°$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    let n, u, v;
    do {
      n = vecteurNonNul(-3, 3);
      u = vectoriel(n, vecteurNonNul(-2, 2));
      v = vectoriel(n, u);
    } while (u.every((x) => !x) || v.every((x) => !x) || Math.max(...v.map(Math.abs)) > 12);
    const ok = choix([true, false]);
    const w = ok ? n : plus(n, [1, 0, 0]);
    const s1 = scal(w, u), s2 = scal(w, v);
    return {
      titre: "Droite orthogonale à un plan",
      enonce: `Le plan $\\mathcal{P}$ est dirigé par $\\vec{u}${col(u)}$ et $\\vec{v}${col(v)}$. La droite $\\mathcal{D}$ a pour vecteur directeur $\\vec{w}${col(w)}$.`,
      questions: [
        { texte: "$\\vec{w} \\cdot \\vec{u} = \\dots$", reponse: valeur(s1), competence: "calcPS", correction: `$${w.map((x, i) => `${par(x)} \\times ${par(u[i])}`).join(" + ")} = ${s1}$.` },
        { texte: "$\\vec{w} \\cdot \\vec{v} = \\dots$", reponse: valeur(s2), competence: "calcPS", correction: `$${w.map((x, i) => `${par(x)} \\times ${par(v[i])}`).join(" + ")} = ${s2}$.` },
        { texte: "$\\mathcal{D}$ est-elle orthogonale à $\\mathcal{P}$ ?", reponse: qcm(["oui", "non"], s1 === 0 && s2 === 0 ? 0 : 1), competence: "droitePlan", correction: s1 === 0 && s2 === 0 ? "$\\vec{w}$ est orthogonal à deux vecteurs non colinéaires du plan : $\\mathcal{D} \\perp \\mathcal{P}$." : "Un des produits scalaires n'est pas nul : $\\mathcal{D}$ n'est pas orthogonale à $\\mathcal{P}$." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const A = vecteur(-3, 3), u = vecteurNonNul(-2, 2), M = vecteur(-4, 4);
    const AM = moins(M, A);
    const tf = { p: scal(AM, u), q: norme2(u) };
    // MH² = AM² - (AM·u)²/||u||², rationnel
    const num = norme2(AM) * norme2(u) - scal(AM, u) ** 2, den = norme2(u);
    if (num === 0) return this.creer();
    return {
      titre: "Projeté orthogonal sur une droite",
      enonce: `$\\mathcal{D}$ passe par $A${pt(A)}$ et a pour vecteur directeur $\\vec{u}${col(u)}$. Soit $M${pt(M)}$ et $H$ son projeté orthogonal sur $\\mathcal{D}$ : $H = A + t\\vec{u}$.`,
      questions: [
        { texte: `$${vec("AM")} \\cdot \\vec{u} = \\dots$`, reponse: valeur(tf.p), competence: "calcPS", correction: `$${vec("AM")}${col(AM)}$ donc $${vec("AM")} \\cdot \\vec{u} = ${tf.p}$.` },
        { texte: "$t = \\dots$", reponse: fraction(tf.p, tf.q), competence: "projete", correction: `$${vec("MH")} \\cdot \\vec{u} = 0 \\iff ${vec("AM")} \\cdot \\vec{u} = t\\|\\vec{u}\\|^2$, donc $t = \\dfrac{${tf.p}}{${tf.q}}${texFrac(tf.p, tf.q) !== `\\dfrac{${tf.p}}{${tf.q}}` ? ` = ${texFrac(tf.p, tf.q)}` : ""}$.` },
        { texte: "Distance $MH$ (valeur exacte) :", reponse: expr(`sqrt(${num}/${den})`, `\\sqrt{${texFrac(num, den)}}`), competence: "projete", correction: `$MH^2 = AM^2 - AH^2 = ${norme2(AM)} - \\dfrac{(${tf.p})^2}{${tf.q}} = ${texFrac(num, den)}$, donc $MH = \\sqrt{${texFrac(num, den)}}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const A = vecteur(-4, 4), B = vecteur(-4, 4);
    const n = moins(B, A);
    if (n.every((x) => !x)) return this.creer();
    const I2 = plus(A, B); // 2I
    const d2 = -scal(n, I2); // équation : n·X + d = 0 avec d = -n·I, on multiplie par 2 : 2n·X - n·(A+B) = 0
    const P = [entier(-4, 4), entier(-4, 4), entier(-4, 4)];
    const surPlan = 2 * scal(n, P) + d2 === 0;
    return {
      titre: "Plan médiateur",
      enonce: `Dans un repère orthonormé, $A${pt(A)}$ et $B${pt(B)}$. Le plan médiateur de $[AB]$ a une équation de la forme $${n[0]}x ${n[1] < 0 ? "-" : "+"} ${Math.abs(n[1])}y ${n[2] < 0 ? "-" : "+"} ${Math.abs(n[2])}z + d = 0$.`,
      questions: [
        { texte: "Coordonnée en $x$ du milieu $I$ de $[AB]$ :", reponse: fraction(I2[0], 2), competence: "mediateur", correction: `$x_I = \\dfrac{${A[0]} + ${par(B[0])}}{2} = ${texFrac(I2[0], 2)}$.` },
        { texte: "$d = \\dots$", reponse: fraction(d2, 2), competence: "mediateur", correction: `Le plan est orthogonal à $${vec("AB")}${col(n)}$ et passe par $I\\left(${I2.map((x) => texFrac(x, 2)).join("\\,;")}\\right)$ : $d = -${vec("AB")} \\cdot ${vec("OI")} = ${texFrac(d2, 2)}$.` },
        { texte: `Le point $P${pt(P)}$ est-il à égale distance de $A$ et de $B$ ?`, reponse: qcm(["oui", "non"], surPlan ? 0 : 1), competence: "mediateur", correction: `$PA^2 = ${norme2(moins(A, P))}$ et $PB^2 = ${norme2(moins(B, P))}$ : ${surPlan ? "égales, $P$ est sur le plan médiateur." : "différentes, $P$ n'est pas sur le plan médiateur."}` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
