// Banque d'exercices interactifs : Maths expertes, suites de matrices.
import { entier, entierNonNul, choix, nb, expr, valeur, fraction, qcmMelange } from "../outils.js";
import { texMat, mulM, puissM, addM, foisM, identite, net, netM } from "../matrices.js";

const competences = {
  recurrence: { libelle: "Suites de matrices colonnes", partie: "Cours", titre: "1. Suites de matrices colonnes" },
  puissance: { libelle: "Calculer Aⁿ", partie: "Cours", titre: "2. Calculer" },
  affine: { libelle: "Suites Uₙ₊₁ = AUₙ + C", partie: "Cours", titre: "3. Suites" },
  traduire: { libelle: "Traduire des récurrences en matrices", partie: "Fiches méthodes", titre: "Traduire" },
  avecP: { libelle: "Calculer Aⁿ avec P donnée", partie: "Fiches méthodes", titre: "Calculer" },
  etudier: { libelle: "Étudier Uₙ₊₁ = AUₙ + C", partie: "Fiches méthodes", titre: "Étudier" },
};

const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
// a_{n+1} = α a_n + β b_n en LaTeX
const ligne = (g, c1, c2, x = "a", y = "b") => `${g}_{n+1} = ${terme(c1, `${x}_n`, true)} ${terme(c2, `${y}_n`)}`;
function terme(c, v, premier = false) {
  if (c === 0) return "";
  const abs = Math.abs(c) === 1 ? v : `${nb(Math.abs(c))}${v}`;
  return premier ? (c < 0 ? `-${abs}` : abs) : (c < 0 ? `- ${abs}` : `+ ${abs}`);
}
const systeme = (A) => `\\begin{cases} ${ligne("a", A[0][0], A[0][1])} \\\\ ${ligne("b", A[1][0], A[1][1])} \\end{cases}`;
const m2 = () => { let A; do A = [[entier(-3, 3), entier(-3, 3)], [entier(-3, 3), entier(-3, 3)]]; while (A[0][0] === 0 || A[1][0] === 0); return A; };
// Matrices « à dixièmes », coefficients positifs, sommes de colonnes < 1 : Aⁿ tend vers 0
const TRANSFERT = [[[0.5, 0.2], [0.1, 0.6]], [[0.6, 0.2], [0.1, 0.7]], [[0.4, 0.3], [0.2, 0.5]], [[0.5, 0.1], [0.3, 0.5]], [[0.7, 0.1], [0.2, 0.6]], [[0.3, 0.2], [0.4, 0.6]]];

const automatismes = [
  () => {
    const A = m2(), i = entier(0, 1), j = entier(0, 1);
    return { texte: `$${systeme(A)}$ s'écrit $U_{n+1} = AU_n$ avec $U_n = ${texMat([["a_n"], ["b_n"]], String)}$. Coefficient $(${i + 1}, ${j + 1})$ de $A$ ?`, reponse: valeur(A[i][j]), competence: "traduire", correction: `$A = ${texMat(A)}$ : la ligne $${i + 1}$ contient les coefficients de l'équation de $${"ab"[i]}_{n+1}$.` };
  },
  () => {
    const A = m2(), U0 = [[entier(-5, 5)], [entier(-5, 5)]], U1 = mulM(A, U0), i = entier(0, 1);
    return { texte: `$U_{n+1} = AU_n$ avec $A = ${texMat(A)}$ et $U_0 = ${texMat(U0)}$. ${i ? "Seconde" : "Première"} coordonnée de $U_1$ ?`, reponse: valeur(U1[i][0]), competence: "recurrence", correction: `$U_1 = AU_0 = ${texMat(U1)}$.` };
  },
  () => {
    const A = m2(), U0 = [[entier(-3, 3)], [entier(-3, 3)]], U2 = mulM(mulM(A, A), U0);
    return { texte: `$U_{n+1} = AU_n$ avec $A = ${texMat(A)}$ et $U_0 = ${texMat(U0)}$. Première coordonnée de $U_2$ ?`, reponse: valeur(U2[0][0]), competence: "recurrence", correction: `$U_1 = ${texMat(mulM(A, U0))}$ puis $U_2 = AU_1 = ${texMat(U2)}$.` };
  },
  () => {
    const l = choix([2, 3, 4, 5, -2, -3, 0.5]), m = choix([1, 2, 3, -1, 0.5]), i = entier(0, 1), v = [l, m][i];
    const texV = v === 0.5 ? "\\left(\\dfrac{1}{2}\\right)" : v < 0 ? `(${v})` : `${v}`;
    return { texte: `$D = ${texMat([[l, 0], [0, m]])}$. Coefficient $(${i + 1}, ${i + 1})$ de $D^n$ en fonction de $n$ ?`, reponse: expr(`(${v})^n`, `${texV}^n`, ["n"]), competence: "puissance", correction: `Matrice diagonale : on élève chaque coefficient diagonal à la puissance $n$.` };
  },
  () => {
    const p = entier(3, 9), q = entier(0, p - 1);
    return { texte: `$U_{n+1} = AU_n$. On a $U_{${p}} = A^kU_{${q}}$ avec $k = \\dots$`, reponse: valeur(p - q), competence: "recurrence", correction: `On applique $${p - q}$ fois la relation : $U_{${p}} = A^{${p - q}}U_{${q}}$.` };
  },
  () => ({ texte: "Si $A = PDP^{-1}$, alors $A^n = \\dots$", reponse: qcmMelange("$PD^nP^{-1}$", "$P^nD^nP^{-n}$", "$P^{-1}D^nP$"), competence: "avecP", correction: "Dans $(PDP^{-1})(PDP^{-1})\\cdots$, les produits $P^{-1}P = I$ se simplifient." }),
  () => {
    const a = choix([0.5, 0.2, 0.4, 0.6, 0.8]), b = choix([0.5, 0.75, 0.9]), s1 = choix([10, 20, 30, 40, 50]), s2 = choix([12, 20, 40, 60]), i = entier(0, 1);
    const C = [net(s1 * (1 - a)), net(s2 * (1 - b))];
    return { texte: `$U_{n+1} = AU_n + C$ avec $A = ${texMat([[a, 0], [0, b]])}$ et $C = ${texMat([[C[0]], [C[1]]])}$. ${i ? "Seconde" : "Première"} coordonnée de la colonne $S$ telle que $S = AS + C$ ?`, reponse: valeur([s1, s2][i]), competence: "affine", correction: `$s = ${nb([a, b][i])}s + ${nb(C[i])}$ donne $${nb(net(1 - [a, b][i]))}s = ${nb(C[i])}$, soit $s = ${[s1, s2][i]}$.` };
  },
  () => ({ texte: "$U_{n+1} = AU_n + C$, $S = AS + C$, et tous les coefficients de $A^n$ tendent vers $0$. Alors $(U_n)$ :", reponse: qcmMelange("converge vers $S$", "converge vers $C$", "tend vers $0$"), competence: "etudier", correction: "$U_n = A^n(U_0 - S) + S$ et $A^n(U_0 - S)$ tend vers la colonne nulle." }),
  () => {
    const k = entierNonNul(-4, 4), n = entier(2, 12);
    return { texte: `$A = ${texMat([[1, k], [0, 1]])}$. Coefficient $(1, 2)$ de $A^{${n}}$ ?`, reponse: valeur(n * k), competence: "puissance", correction: `$A^2 = ${texMat([[1, 2 * k], [0, 1]])}$ : on conjecture puis on démontre par récurrence que $A^n = ${texMat([[1, "nk"], [0, 1]], (x) => (x === "nk" ? `${k === 1 ? "" : k === -1 ? "-" : k}n` : nb(x)))}$, soit $${n * k}$.` };
  },
  () => {
    const a = choix([2, 3, -2, 0.5]), u0 = entierNonNul(-5, 5);
    const texA = a === 0.5 ? "\\left(\\dfrac{1}{2}\\right)" : a < 0 ? `(${a})` : `${a}`;
    return { texte: `$U_{n+1} = ${texMat([[a, 0], [0, 1]])}U_n$ et $U_0 = ${texMat([[u0], [1]])}$. Première coordonnée de $U_n$ en fonction de $n$ ?`, reponse: expr(`${u0}*(${a})^n`, `${u0 === 1 ? "" : u0 === -1 ? "-" : `${u0} \\times `}${texA}^n`, ["n"]), competence: "recurrence", correction: `$U_n = A^nU_0$ et $A^n = ${texMat([[`${texA}^n`, 0], [0, 1]], String)}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const A = choix(TRANSFERT), a0 = 10 * entier(5, 30), b0 = 10 * entier(5, 30), U1 = netM(mulM(A, [[a0], [b0]]));
    return {
      titre: "Traduire en matrices",
      enonce: `Deux populations évoluent selon $${systeme(A)}$ avec $a_0 = ${a0}$ et $b_0 = ${b0}$. On pose $U_n = ${texMat([["a_n"], ["b_n"]], String)}$.`,
      questions: [
        { texte: "$U_{n+1} = AU_n$ : coefficient $(1, 2)$ de $A$ :", reponse: valeur(A[0][1]), competence: "traduire", correction: `$A = ${texMat(A)}$.` },
        { texte: "Coefficient $(2, 1)$ de $A$ :", reponse: valeur(A[1][0]), competence: "traduire", correction: `Coefficient de $a_n$ dans l'équation de $b_{n+1}$ : $${nb(A[1][0])}$.` },
        { texte: "$a_1 = \\dots$", reponse: valeur(U1[0][0]), competence: "recurrence", correction: `$${nb(A[0][0])} \\times ${a0} + ${nb(A[0][1])} \\times ${b0} = ${nb(U1[0][0])}$.` },
        { texte: "$b_1 = \\dots$", reponse: valeur(U1[1][0]), competence: "recurrence", correction: `$${nb(A[1][0])} \\times ${a0} + ${nb(A[1][1])} \\times ${b0} = ${nb(U1[1][0])}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    let l, m; do { l = entier(-3, 5); m = entier(-3, 5); } while (l === m || (l - m) % 2 !== 0 || l === 0 || m === 0);
    const P = [[1, 1], [1, -1]], D = [[l, 0], [0, m]], A = foisM(0.5, mulM(mulM(P, D), P)), n = 3, An = puissM(A, n);
    return {
      titre: "Puissances par diagonalisation",
      enonce: `$A = ${texMat(A)}$, $P = ${texMat(P)}$ et $D = ${texMat(D)}$. On admet que $A = PDP^{-1}$.`,
      questions: [
        { texte: "Coefficient $(1, 1)$ de $P^{-1}$ :", reponse: fraction(1, 2), competence: "avecP", correction: `$ad - bc = -2$ et $P^{-1} = -\\dfrac{1}{2}${texMat([[-1, -1], [-1, 1]])} = \\dfrac{1}{2}P$.` },
        { texte: "Coefficient $(2, 2)$ de $D^n$ :", reponse: expr(`(${m})^n`, `${m < 0 ? `(${m})` : m}^n`, ["n"]), competence: "puissance", correction: `$D^n = ${texMat([[`${par(l)}^n`, 0], [0, `${par(m)}^n`]], String)}$.` },
        { texte: "Coefficient $(1, 1)$ de $A^n = PD^nP^{-1}$, en fonction de $n$ :", reponse: expr(`((${l})^n+(${m})^n)/2`, `\\dfrac{${par(l)}^n + ${par(m)}^n}{2}`, ["n"]), competence: "avecP", correction: `$PD^nP^{-1} = \\dfrac{1}{2}${texMat([[`${par(l)}^n + ${par(m)}^n`, `${par(l)}^n - ${par(m)}^n`], [`${par(l)}^n - ${par(m)}^n`, `${par(l)}^n + ${par(m)}^n`]], String)}$.` },
        { texte: `Coefficient $(1, 2)$ de $A^{${n}}$ :`, reponse: valeur(An[0][1]), competence: "avecP", correction: `$\\dfrac{${par(l)}^3 - ${par(m)}^3}{2} = \\dfrac{${l ** 3} - ${par(m ** 3)}}{2} = ${An[0][1]}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const k = entierNonNul(-3, 3), a0 = entier(-5, 5), b0 = entierNonNul(-4, 4), A = [[1, k], [0, 1]];
    return {
      titre: "Conjecture et récurrence",
      enonce: `$A = ${texMat(A)}$ et $U_{n+1} = AU_n$ avec $U_0 = ${texMat([[a0], [b0]])}$.`,
      questions: [
        { texte: "Coefficient $(1, 2)$ de $A^2$ :", reponse: valeur(2 * k), competence: "puissance", correction: `$A^2 = ${texMat(mulM(A, A))}$.` },
        { texte: "Coefficient $(1, 2)$ de $A^3$ :", reponse: valeur(3 * k), competence: "puissance", correction: `$A^3 = ${texMat(puissM(A, 3))}$.` },
        { texte: "Coefficient $(1, 2)$ de $A^n$ (conjecture, démontrée par récurrence) :", reponse: expr(`${k}*n`, `${k === 1 ? "" : k === -1 ? "-" : k}n`, ["n"]), competence: "puissance", correction: `Si $A^n = ${texMat([[1, "nk"], [0, 1]], String)}$, alors $A^{n+1} = A^nA = ${texMat([[1, "(n+1)k"], [0, 1]], String)}$ avec $k = ${k}$.` },
        { texte: "Première coordonnée de $U_n$ en fonction de $n$ :", reponse: expr(`${a0}+${k * b0}*n`, `${a0 === 0 ? "" : `${a0} ${k * b0 < 0 ? "-" : "+"} `}${a0 === 0 && k * b0 < 0 ? "-" : ""}${Math.abs(k * b0) === 1 ? "" : Math.abs(k * b0)}n`, ["n"]), competence: "recurrence", correction: `$U_n = A^nU_0$ : $a_n = ${a0} + ${par(k)}n \\times ${par(b0)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const A = choix(TRANSFERT), S = [[10 * entier(1, 9)], [10 * entier(1, 9)]], C = netM(addM(S, foisM(-1, mulM(A, S)))), U0 = [[0], [0]];
    const IA = netM(addM(identite(2), foisM(-1, A)));
    return {
      titre: "Suite arithmético-géométrique matricielle",
      enonce: `$U_{n+1} = AU_n + C$ avec $A = ${texMat(A)}$, $C = ${texMat(C)}$ et $U_0 = ${texMat(U0)}$.`,
      questions: [
        { texte: "Coefficient $(1, 2)$ de $I_2 - A$ :", reponse: valeur(IA[0][1]), competence: "affine", correction: `$I_2 - A = ${texMat(IA)}$.` },
        { texte: "Première coordonnée de $S$ telle que $S = AS + C$ :", reponse: valeur(S[0][0]), competence: "etudier", correction: `On résout $(I_2 - A)S = C$ : $S = ${texMat(S)}$. Vérification : $AS + C = ${texMat(netM(addM(mulM(A, S), C)))}$.` },
        { texte: "Seconde coordonnée de $S$ :", reponse: valeur(S[1][0]), competence: "etudier", correction: `$S = ${texMat(S)}$.` },
        { texte: "$U_n = A^n(U_0 - S) + S$. Première coordonnée de $U_0 - S$ :", reponse: valeur(-S[0][0]), competence: "affine", correction: `$U_0 - S = ${texMat(foisM(-1, S))}$.` },
        { texte: "Les coefficients de $A^n$ tendent vers $0$. Limite de la première coordonnée de $U_n$ :", reponse: valeur(S[0][0]), competence: "etudier", correction: `$U_n$ converge vers $S$, donc vers $${S[0][0]}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const p = entierNonNul(-2, 3), q = entierNonNul(-2, 3), u0 = entier(-3, 3), u1 = entier(-3, 3), A = [[p, q], [1, 0]];
    const u = [u0, u1]; for (let k = 2; k <= 4; k++) u.push(p * u[k - 1] + q * u[k - 2]);
    const A2 = mulM(A, A);
    return {
      titre: "Récurrence d'ordre 2",
      enonce: `$u_0 = ${u0}$, $u_1 = ${u1}$ et $u_{n+2} = ${terme(p, "u_{n+1}", true)} ${terme(q, "u_n")}$. On pose $X_n = ${texMat([["u_{n+1}"], ["u_n"]], String)}$.`,
      questions: [
        { texte: "$X_{n+1} = AX_n$ : coefficient $(1, 2)$ de $A$ :", reponse: valeur(q), competence: "traduire", correction: `$u_{n+2} = ${par(p)}u_{n+1} + ${par(q)}u_n$ et $u_{n+1} = 1 \\times u_{n+1} + 0 \\times u_n$ : $A = ${texMat(A)}$.` },
        { texte: "Coefficient $(2, 1)$ de $A$ :", reponse: valeur(1), competence: "traduire", correction: "Deuxième ligne : $u_{n+1} = u_{n+1}$." },
        { texte: "Coefficient $(1, 1)$ de $A^2$ :", reponse: valeur(A2[0][0]), competence: "puissance", correction: `$A^2 = ${texMat(A2)}$.` },
        { texte: "$u_4 = \\dots$ (première coordonnée de $X_3 = A^3X_0$)", reponse: valeur(u[4]), competence: "recurrence", correction: `$u_2 = ${u[2]}$, $u_3 = ${u[3]}$, $u_4 = ${u[4]}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
