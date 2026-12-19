// Banque d'exercices interactifs : Terminale, Vecteurs, droites et plans de l'espace.
import { entier, entierNonNul, choix, melanger, texFrac, valeur, fraction, qcm, qcmMelange, par } from "../outils.js";
import { vecteur, vecteurNonNul, plus, moins, fois, colineaires, det, col, pt, NOMS } from "../geometrie.js";

const competences = {
  vecteurs: { libelle: "Vecteurs et coordonnées", partie: "Cours", titre: "1. Vecteurs de l'espace" },
  droites: { libelle: "Droites de l'espace", partie: "Cours", titre: "2. Droites de l'espace" },
  plans: { libelle: "Plans de l'espace", partie: "Cours", titre: "3. Plans de l'espace" },
  bases: { libelle: "Bases et repères", partie: "Cours", titre: "4. Bases et repères" },
  positions: { libelle: "Positions relatives", partie: "Cours", titre: "5. Positions relatives" },
  exprimer: { libelle: "Exprimer un vecteur sur une figure", partie: "Fiches méthodes", titre: "Exprimer un vecteur" },
  alignes: { libelle: "Alignement, parallélisme (colinéarité)", partie: "Fiches méthodes", titre: "Montrer que trois points" },
  coplanaires: { libelle: "Vecteurs coplanaires", partie: "Fiches méthodes", titre: "Montrer que trois vecteurs" },
  parallelePlan: { libelle: "Droite parallèle à un plan", partie: "Fiches méthodes", titre: "Montrer qu'une droite est parallèle" },
};
const vec = (n) => `\\overrightarrow{${n}}`;

// Cube ABCDEFGH : ABCD en bas, E au-dessus de A, F de B, G de C, H de D.
const CUBE = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
const ENONCE_CUBE = "$ABCDEFGH$ est un cube ($ABCD$ est la face du bas, $E$, $F$, $G$, $H$ sont au-dessus de $A$, $B$, $C$, $D$).";

const automatismes = [
  () => {
    const A = vecteur(), B = vecteur(), i = entier(0, 2);
    return {
      texte: `$A${pt(A)}$ et $B${pt(B)}$. Quelle est la coordonnée en $${NOMS[i]}$ du vecteur $${vec("AB")}$ ?`,
      reponse: valeur(B[i] - A[i]), competence: "vecteurs",
      correction: `$${NOMS[i]}_B - ${NOMS[i]}_A = ${B[i]} - ${par(A[i])} = ${B[i] - A[i]}$. $${vec("AB")}${col(moins(B, A))}$.`,
    };
  },
  () => {
    const A = vecteur(), B = vecteur(), i = entier(0, 2);
    return {
      texte: `$A${pt(A)}$ et $B${pt(B)}$. Coordonnée en $${NOMS[i]}$ du milieu $I$ de $[AB]$ ?`,
      reponse: fraction(A[i] + B[i], 2), competence: "vecteurs",
      correction: `$${NOMS[i]}_I = \\dfrac{${A[i]} + ${par(B[i])}}{2} = ${texFrac(A[i] + B[i], 2)}$.`,
    };
  },
  () => {
    const u = vecteurNonNul(-4, 4), k = choix([-3, -2, 2, 3, -1]), j = u.findIndex((x) => x !== 0);
    const v = fois(k, u), i = [0, 1, 2].find((t) => t !== j);
    const shown = v.map((x, t) => (t === i ? "m" : x));
    return {
      texte: `$\\vec{u}${col(u)}$ et $\\vec{v}${col(shown)}$. Pour quelle valeur de $m$ ces vecteurs sont-ils colinéaires ?`,
      reponse: valeur(v[i]), competence: "alignes",
      correction: `Coordonnée en $${NOMS[j]}$ : $${v[j]} = ${k} \\times ${par(u[j])}$, donc $\\vec{v} = ${k}\\vec{u}$ et $m = ${k} \\times ${par(u[i])} = ${v[i]}$.`,
    };
  },
  () => {
    const u = vecteurNonNul(-4, 4), col_ = choix([true, false]);
    let v = fois(choix([-2, 2, 3, -1]), u);
    if (!col_) { v = [...v]; v[entier(0, 2)] += choix([-1, 1]); }
    const c = colineaires(u, v);
    return {
      texte: `Les vecteurs $\\vec{u}${col(u)}$ et $\\vec{v}${col(v)}$ sont-ils colinéaires ?`,
      reponse: qcm(["oui", "non"], c ? 0 : 1), competence: "alignes",
      correction: c ? "Les coordonnées sont proportionnelles : $\\vec{v} = k\\vec{u}$." : "Les rapports des coordonnées ne sont pas tous égaux : pas de réel $k$ tel que $\\vec{v} = k\\vec{u}$.",
    };
  },
  () => {
    const u = vecteur(-4, 4), v = vecteur(-4, 4), a = entierNonNul(-3, 3), b = entierNonNul(-3, 3), i = entier(0, 2);
    const w = plus(fois(a, u), fois(b, v));
    return {
      texte: `$\\vec{u}${col(u)}$, $\\vec{v}${col(v)}$. Coordonnée en $${NOMS[i]}$ de $${a === 1 ? "" : a === -1 ? "-" : a}\\vec{u} ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}\\vec{v}$ ?`,
      reponse: valeur(w[i]), competence: "vecteurs",
      correction: `$${a} \\times ${par(u[i])} + ${par(b)} \\times ${par(v[i])} = ${w[i]}$.`,
    };
  },
  () => {
    const [s, bonne] = choix([
      [`${vec("AB")} + ${vec("AD")} + ${vec("AE")}`, "AG"], [`${vec("AB")} + ${vec("BF")}`, "AF"], [`${vec("AD")} + ${vec("AE")}`, "AH"],
      [`${vec("EF")} + ${vec("FG")}`, "EG"], [`${vec("AB")} + ${vec("CG")}`, "AF"], [`${vec("HG")} + ${vec("HE")}`, "HF"], [`${vec("DC")} + ${vec("BF")}`, "DG"],
    ]);
    const autres = ["AG", "AF", "AH", "EG", "HF", "DG", "AC", "EC"].filter((x) => x !== bonne);
    return {
      texte: `${ENONCE_CUBE} Simplifier $${s}$.`,
      reponse: qcmMelange(`$${vec(bonne)}$`, ...melanger(autres).slice(0, 3).map((x) => `$${vec(x)}$`)), competence: "exprimer",
      correction: `On remplace des vecteurs par des vecteurs égaux pour appliquer la relation de Chasles : on obtient $${vec(bonne)}$.`,
    };
  },
  () => {
    const p = choix(Object.keys(CUBE).filter((x) => x !== "A")), i = entier(0, 2);
    return {
      texte: `${ENONCE_CUBE} Dans le repère $(A\\,;${vec("AB")}, ${vec("AD")}, ${vec("AE")})$, coordonnée en $${NOMS[i]}$ du point $${p}$ ?`,
      reponse: valeur(CUBE[p][i]), competence: "bases",
      correction: `$${p}${pt(CUBE[p])}$ car $${vec("A" + p)} = ${CUBE[p].map((c, t) => (c ? vec(["AB", "AD", "AE"][t]) : "")).filter(Boolean).join(" + ")}$.`,
    };
  },
  () => {
    const A = vecteur(), u = vecteurNonNul(-3, 3), t = entierNonNul(-3, 3);
    const B = plus(A, u), C = plus(A, fois(t, u));
    return {
      texte: `$A${pt(A)}$, $B${pt(B)}$ et $C${pt(C)}$. Trouver le réel $k$ tel que $${vec("AC")} = k\\,${vec("AB")}$.`,
      reponse: valeur(t), competence: "alignes",
      correction: `$${vec("AB")}${col(u)}$ et $${vec("AC")}${col(fois(t, u))}$ : $k = ${t}$, donc $A$, $B$, $C$ sont alignés.`,
    };
  },
  () => {
    const u = vecteurNonNul(-3, 3), v = vecteurNonNul(-3, 3);
    if (colineaires(u, v)) return automatismes[8]();
    const cop = choix([true, false]);
    let w = plus(fois(entierNonNul(-2, 2), u), fois(entierNonNul(-2, 2), v));
    if (!cop) w = plus(w, [0, 0, 0].map((_, i) => (i === entier(0, 2) ? 1 : 0)));
    const d = det(u, v, w);
    return {
      texte: `$\\vec{u}${col(u)}$, $\\vec{v}${col(v)}$, $\\vec{w}${col(w)}$. Ces trois vecteurs sont-ils coplanaires ?`,
      reponse: qcm(["oui", "non"], d === 0 ? 0 : 1), competence: "coplanaires",
      correction: d === 0 ? "On trouve des réels $a$, $b$ tels que $\\vec{w} = a\\vec{u} + b\\vec{v}$ : ils sont coplanaires." : "Le système $\\vec{w} = a\\vec{u} + b\\vec{v}$ n'a pas de solution : ils ne sont pas coplanaires (ils forment une base).",
    };
  },
  () => {
    const [t, bonne, c] = choix([
      ["Deux droites de l'espace qui ne sont pas parallèles sont sécantes.", false, "Elles peuvent être non coplanaires."],
      ["Deux plans distincts non parallèles se coupent selon une droite.", true, "C'est une propriété du cours."],
      ["Si une droite est parallèle à une droite d'un plan, elle est parallèle à ce plan.", true, "C'est le critère de parallélisme droite-plan."],
      ["Trois points distincts définissent toujours un plan.", false, "Seulement s'ils ne sont pas alignés."],
      ["Deux vecteurs non colinéaires et un point définissent un plan.", true, "C'est la caractérisation vectorielle d'un plan."],
    ]);
    return { texte: `Vrai ou faux ? ${t}`, reponse: qcm(["Vrai", "Faux"], bonne ? 0 : 1), competence: "positions", correction: c };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const A = vecteur(), B = vecteur();
    return {
      titre: "Coordonnées d'un vecteur et d'un milieu",
      enonce: `Dans un repère de l'espace, $A${pt(A)}$ et $B${pt(B)}$.`,
      questions: [
        ...[0, 1, 2].map((i) => ({ texte: `Coordonnée en $${NOMS[i]}$ de $${vec("AB")}$ :`, reponse: valeur(B[i] - A[i]), competence: "vecteurs", correction: `$${B[i]} - ${par(A[i])} = ${B[i] - A[i]}$.` })),
        { texte: "Coordonnée en $z$ du milieu $I$ de $[AB]$ :", reponse: fraction(A[2] + B[2], 2), competence: "vecteurs", correction: `$\\dfrac{${A[2]} + ${par(B[2])}}{2} = ${texFrac(A[2] + B[2], 2)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const A = vecteur(), u = vecteurNonNul(-3, 3), t = choix([-2, 2, 3, -1]);
    const B = plus(A, u), al = choix([true, false]);
    let C = plus(A, fois(t, u));
    if (!al) { C = [...C]; C[entier(0, 2)] += choix([-1, 1]); }
    const AC = moins(C, A);
    return {
      titre: "Points alignés ?",
      enonce: `$A${pt(A)}$, $B${pt(B)}$ et $C${pt(C)}$.`,
      questions: [
        { texte: `Coordonnée en $x$ de $${vec("AB")}$ :`, reponse: valeur(u[0]), competence: "vecteurs", correction: `$${vec("AB")}${col(u)}$.` },
        { texte: `Coordonnée en $z$ de $${vec("AC")}$ :`, reponse: valeur(AC[2]), competence: "vecteurs", correction: `$${vec("AC")}${col(AC)}$.` },
        { texte: "Les points $A$, $B$, $C$ sont-ils alignés ?", reponse: qcm(["oui", "non"], colineaires(u, AC) ? 0 : 1), competence: "alignes", correction: colineaires(u, AC) ? `$${vec("AC")} = ${t}\\,${vec("AB")}$ : les vecteurs sont colinéaires, les points sont alignés.` : "Les coordonnées ne sont pas proportionnelles : les vecteurs ne sont pas colinéaires, les points ne sont pas alignés." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [p, q] = melanger(["C", "F", "G", "H"]).slice(0, 2);
    const I = [0.5, 1, 1]; // milieu de [GH]
    return {
      titre: "Repère dans un cube",
      enonce: `${ENONCE_CUBE} On se place dans le repère $(A\\,;${vec("AB")}, ${vec("AD")}, ${vec("AE")})$ et on note $I$ le milieu de $[GH]$.`,
      questions: [
        { texte: `Coordonnée en $z$ de $${p}$ :`, reponse: valeur(CUBE[p][2]), competence: "bases", correction: `$${p}${pt(CUBE[p])}$.` },
        { texte: `Coordonnée en $y$ de $${q}$ :`, reponse: valeur(CUBE[q][1]), competence: "bases", correction: `$${q}${pt(CUBE[q])}$.` },
        { texte: "Coordonnée en $x$ de $I$ :", reponse: fraction(1, 2), competence: "bases", correction: "$G(1\\,;1\\,;1)$ et $H(0\\,;1\\,;1)$, donc $I\\left(\\dfrac{1}{2}\\,;1\\,;1\\right)$." },
        { texte: `$${vec("AI")}$ est égal à :`, reponse: qcmMelange(`$\\dfrac{1}{2}${vec("AB")} + ${vec("AD")} + ${vec("AE")}$`, `$${vec("AB")} + \\dfrac{1}{2}${vec("AD")} + ${vec("AE")}$`, `$\\dfrac{1}{2}${vec("AB")} + ${vec("AE")}$`), competence: "exprimer", correction: `On lit les coordonnées de $I$ : $${vec("AI")} = \\dfrac{1}{2}${vec("AB")} + ${vec("AD")} + ${vec("AE")}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    let u, v;
    do { u = vecteurNonNul(-3, 3); v = vecteurNonNul(-3, 3); } while (colineaires(u, v) || u[0] * v[1] - u[1] * v[0] === 0);
    const a = entierNonNul(-3, 3), b = entierNonNul(-3, 3), w = plus(fois(a, u), fois(b, v));
    return {
      titre: "Vecteurs coplanaires",
      enonce: `$\\vec{u}${col(u)}$, $\\vec{v}${col(v)}$ et $\\vec{w}${col(w)}$. On cherche des réels $a$ et $b$ tels que $\\vec{w} = a\\vec{u} + b\\vec{v}$.`,
      questions: [
        { texte: "$a = \\dots$", reponse: valeur(a), competence: "coplanaires", correction: `Les deux premières coordonnées donnent le système $\\begin{cases} ${u[0]}a + ${par(v[0])}b = ${w[0]} \\\\ ${u[1]}a + ${par(v[1])}b = ${w[1]} \\end{cases}$, dont la solution est $a = ${a}$, $b = ${b}$.` },
        { texte: "$b = \\dots$", reponse: valeur(b), competence: "coplanaires", correction: `$b = ${b}$ ; on vérifie la troisième coordonnée : $${u[2]} \\times ${par(a)} + ${par(v[2])} \\times ${par(b)} = ${w[2]}$.` },
        { texte: "Les vecteurs $\\vec{u}$, $\\vec{v}$, $\\vec{w}$ :", reponse: qcmMelange("sont coplanaires", "forment une base de l'espace", "sont colinéaires"), competence: "coplanaires", correction: "$\\vec{w}$ s'écrit comme combinaison de $\\vec{u}$ et $\\vec{v}$ : ils sont coplanaires." },
      ],
    };
  } },
  { niveau: 5, creer() {
    let u, v;
    do { u = vecteurNonNul(-3, 3); v = vecteurNonNul(-3, 3); } while (colineaires(u, v) || u[0] * v[1] - u[1] * v[0] === 0);
    const par_ = choix([true, false]), a = entierNonNul(-2, 2), b = entierNonNul(-2, 2);
    let w = plus(fois(a, u), fois(b, v));
    if (!par_) w = plus(w, [0, 0, 1]);
    const d = det(u, v, w);
    const A = vecteur(-3, 3), M = vecteur(-3, 3);
    return {
      titre: "Droite parallèle à un plan ?",
      enonce: `$\\mathcal{P}$ est le plan passant par $A${pt(A)}$ dirigé par $\\vec{u}${col(u)}$ et $\\vec{v}${col(v)}$. $\\mathcal{D}$ est la droite passant par $M${pt(M)}$ de vecteur directeur $\\vec{w}${col(w)}$.`,
      questions: [
        { texte: "Valeur de $a$ telle que les deux premières coordonnées de $\\vec{w}$ et $a\\vec{u} + b\\vec{v}$ coïncident :", reponse: fraction((w[0] * v[1] - w[1] * v[0]), (u[0] * v[1] - u[1] * v[0])), competence: "coplanaires", correction: `On résout $\\begin{cases} ${u[0]}a + ${par(v[0])}b = ${w[0]} \\\\ ${u[1]}a + ${par(v[1])}b = ${w[1]} \\end{cases}$.` },
        { texte: "La troisième coordonnée est-elle aussi vérifiée ?", reponse: qcm(["oui", "non"], d === 0 ? 0 : 1), competence: "coplanaires", correction: d === 0 ? "Oui : $\\vec{w}$ est combinaison linéaire de $\\vec{u}$ et $\\vec{v}$." : "Non : $\\vec{w}$ n'est pas combinaison linéaire de $\\vec{u}$ et $\\vec{v}$." },
        { texte: "La droite $\\mathcal{D}$ est :", reponse: qcm(["parallèle à $\\mathcal{P}$", "sécante à $\\mathcal{P}$"], d === 0 ? 0 : 1), competence: "parallelePlan", correction: d === 0 ? "Son vecteur directeur est coplanaire aux vecteurs directeurs du plan : $\\mathcal{D}$ est parallèle à $\\mathcal{P}$ (incluse ou strictement parallèle)." : "Son vecteur directeur n'est pas dans la direction du plan : $\\mathcal{D}$ coupe $\\mathcal{P}$ en un point." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
