// Banque d'exercices interactifs : physique-chimie Terminale, Décrire un mouvement.
import { entier, entierNonNul, choix, qcmMelange, vraiFaux, expr, texSomme, txtSomme } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  vitesse: { libelle: "Vecteur vitesse, dérivée du vecteur position", partie: "Cours", titre: "1. Vecteur position, vitesse, accélération" },
  acceleration: { libelle: "Vecteur accélération, dérivée du vecteur vitesse", partie: "Cours", titre: "1. Vecteur position, vitesse, accélération" },
  coordonnees: { libelle: "Coordonnées des vecteurs vitesse et accélération", partie: "Fiches méthodes", titre: "Passer de la position à l'accélération" },
  rectiligne: { libelle: "Mouvements rectilignes (uniforme, uniformément accéléré)", partie: "Cours", titre: "3. Mouvements rectilignes" },
  circulaire: { libelle: "Mouvement circulaire, repère de Frenet", partie: "Cours", titre: "4. Mouvement circulaire et repère de Frenet" },
  chrono: { libelle: "Exploiter une chronophotographie", partie: "Fiches méthodes", titre: "Exploiter une chronophotographie" },
};

const automatismes = [
  () => {
    const a = entierNonNul(-5, 5), b = entier(-9, 9), c = entier(-9, 9);
    return { texte: `$x(t) = ${texSomme([[a, "t^2"], [b, "t"], [c, ""]])}$ (SI). Exprimer $v_x(t)$.`, reponse: expr(txtSomme([[2 * a, "t"], [b, ""]]), texSomme([[2 * a, "t"], [b, ""]]), ["t"]), competence: "coordonnees", correction: `$v_x = \\dfrac{\\mathrm{d}x}{\\mathrm{d}t} = ${texSomme([[2 * a, "t"], [b, ""]])}$.` };
  },
  () => {
    const a = entierNonNul(-5, 5), b = entier(-9, 9);
    return { texte: `$v_y(t) = ${texSomme([[a, "t"], [b, ""]])}$ (SI). Coordonnée $a_y$ de l'accélération ?`, reponse: resEntier(a, U.ms2), competence: "acceleration", correction: `$a_y = \\dfrac{\\mathrm{d}v_y}{\\mathrm{d}t} = ${a}\\ \\mathrm{m\\cdot s^{-2}}$.` };
  },
  () => {
    const a = entierNonNul(-4, 4), b = entier(-6, 6), t = entier(1, 5);
    return { texte: `$x(t) = ${texSomme([[a, "t^2"], [b, "t"]])}$ (SI). Calculer $v_x$ à $t = ${t}\\ \\mathrm{s}$.`, reponse: resEntier(2 * a * t + b, U.ms1), competence: "vitesse", correction: `$v_x = ${texSomme([[2 * a, "t"], [b, ""]])}$ donc $v_x(${t}) = ${2 * a * t + b}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const vx = entier(-8, 8), vy = entier(1, 8);
    return { texte: `$v_x = ${vx}\\ \\mathrm{m\\cdot s^{-1}}$ et $v_y = ${vy}\\ \\mathrm{m\\cdot s^{-1}}$. Norme du vecteur vitesse ?`, reponse: res(Math.hypot(vx, vy), U.ms1), competence: "vitesse", correction: `$v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{${vx * vx + vy * vy}} = ${sci(Math.hypot(vx, vy), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const v = entier(5, 40), R = entier(10, 200);
    return { texte: `Mouvement circulaire uniforme, $v = ${v}\\ \\mathrm{m\\cdot s^{-1}}$, $R = ${R}\\ \\mathrm{m}$. Valeur de l'accélération ?`, reponse: res((v * v) / R, U.ms2), competence: "circulaire", correction: `Accélération centripète : $a = \\dfrac{v^2}{R} = \\dfrac{${v * v}}{${R}} = ${sci((v * v) / R, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` };
  },
  () => {
    const kmh = choix([36, 54, 72, 90, 108, 126]);
    return { texte: `Convertir $${kmh}\\ \\mathrm{km\\cdot h^{-1}}$ en $\\mathrm{m\\cdot s^{-1}}$.`, reponse: res(kmh / 3.6, U.ms1), competence: "vitesse", correction: `On divise par 3,6 : $${sci(kmh / 3.6, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const v0 = entier(0, 10), a = entier(1, 5), t = entier(2, 8);
    return { texte: `Mouvement rectiligne uniformément accéléré : $v_0 = ${v0}\\ \\mathrm{m\\cdot s^{-1}}$, $a = ${a}\\ \\mathrm{m\\cdot s^{-2}}$. Vitesse à $t = ${t}\\ \\mathrm{s}$ ?`, reponse: resEntier(v0 + a * t, U.ms1), competence: "rectiligne", correction: `$v = v_0 + at = ${v0} + ${a} \\times ${t} = ${v0 + a * t}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const d1 = entier(10, 40) / 100, d2 = d1 + entier(2, 10) / 100, tau = choix([0.04, 0.05, 0.1]);
    return { texte: `Chronophotographie (intervalle $\\tau = ${sci(tau, 1)}\\ \\mathrm{s}$) : le point parcourt $M_2M_4 = ${sci(d1 + d2, 2)}\\ \\mathrm{m}$ entre les positions 2 et 4. Vitesse approchée en $M_3$ ?`, reponse: res((d1 + d2) / (2 * tau), U.ms1), competence: "chrono", correction: `$v_3 \\approx \\dfrac{M_2M_4}{2\\tau} = \\dfrac{${sci(d1 + d2, 2)}}{${sci(2 * tau, 2)}} = ${sci((d1 + d2) / (2 * tau), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Dans un mouvement rectiligne uniforme, le vecteur accélération est :", ["nul", "constant non nul", "centripète"], "rectiligne"],
      ["Dans un mouvement circulaire uniforme, le vecteur accélération est :", ["centripète, de valeur v²/R", "nul", "tangent à la trajectoire"], "circulaire"],
      ["Dans le repère de Frenet, la composante tangentielle de l'accélération vaut :", ["dv/dt", "v²/R", "0 toujours"], "circulaire"],
      ["Dans un mouvement rectiligne uniformément accéléré, le vecteur accélération est :", ["constant et colinéaire à la trajectoire", "nul", "perpendiculaire à la vitesse"], "rectiligne"],
      ["Le vecteur vitesse est toujours :", ["tangent à la trajectoire", "dirigé vers le centre", "vertical"], "vitesse"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v] = choix([
      ["Un mouvement circulaire uniforme est un mouvement accéléré.", true],
      ["Si la vitesse est constante en valeur, l'accélération est nulle.", false],
      ["Le vecteur accélération est la dérivée du vecteur vitesse par rapport au temps.", true],
      ["Dans un freinage rectiligne, $\\vec a$ et $\\vec v$ sont de même sens.", false],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: /circulaire/.test(t) ? "circulaire" : "acceleration", correction: v ? "Vrai." : "Faux : $\\vec a$ peut être non nul si la direction de $\\vec v$ change ; au freinage $\\vec a$ est opposé à $\\vec v$." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const v0 = entier(0, 5), a = entier(1, 4), t = entier(2, 6);
    return {
      titre: "Démarrage d'une voiture",
      enonce: `Une voiture démarre en ligne droite : $x(t) = ${texSomme([[a / 2, "t^2"], [v0, "t"]])}$ (SI).`,
      questions: [
        { texte: "Expression de $v_x(t)$ :", reponse: expr(txtSomme([[a, "t"], [v0, ""]]), texSomme([[a, "t"], [v0, ""]]), ["t"]), competence: "coordonnees", correction: `$v_x = ${texSomme([[a, "t"], [v0, ""]])}$.` },
        { texte: "Accélération :", reponse: resEntier(a, U.ms2), competence: "acceleration", correction: `$a_x = ${a}\\ \\mathrm{m\\cdot s^{-2}}$ : mouvement rectiligne uniformément accéléré.` },
        { texte: `Vitesse à $t = ${t}\\ \\mathrm{s}$ :`, reponse: resEntier(a * t + v0, U.ms1), competence: "vitesse", correction: `$v = ${a} \\times ${t} + ${v0} = ${a * t + v0}\\ \\mathrm{m\\cdot s^{-1}}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const vx = entier(2, 8), g = 10, vy0 = entier(5, 15);
    return {
      titre: "Coordonnées d'un projectile",
      enonce: `$x(t) = ${vx}t$ et $y(t) = -5t^2 + ${vy0}t$ (SI).`,
      questions: [
        { texte: "$v_y(t)$ :", reponse: expr(`-10*t+${vy0}`, `-10t + ${vy0}`, ["t"]), competence: "coordonnees", correction: `$v_y = -10t + ${vy0}$.` },
        { texte: "$a_y$ :", reponse: resEntier(-g, U.ms2), competence: "acceleration", correction: "$a_y = -10\\ \\mathrm{m\\cdot s^{-2}}$ et $a_x = 0$." },
        { texte: "Date à laquelle $v_y = 0$ (sommet) :", reponse: res(vy0 / 10, U.s), competence: "vitesse", correction: `$-10t + ${vy0} = 0 \\iff t = ${sci(vy0 / 10, 2)}\\ \\mathrm{s}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const R = entier(20, 100), v = entier(10, 30);
    const T = (2 * Math.PI * R) / v;
    return {
      titre: "Virage circulaire",
      enonce: `Une moto parcourt un virage circulaire de rayon $R = ${R}\\ \\mathrm{m}$ à vitesse constante $v = ${v}\\ \\mathrm{m\\cdot s^{-1}}$.`,
      questions: [
        { texte: "Composante tangentielle $a_t$ :", reponse: res(0, U.ms2, { abs: 1e-6 }), competence: "circulaire", correction: "$a_t = \\dfrac{\\mathrm{d}v}{\\mathrm{d}t} = 0$ (vitesse constante)." },
        { texte: "Composante normale $a_n$ :", reponse: res((v * v) / R, U.ms2), competence: "circulaire", correction: `$a_n = v^2/R = ${sci((v * v) / R, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` },
        { texte: "Durée d'un tour complet (si le cercle était complet) :", reponse: res(T, U.s), competence: "circulaire", correction: `$T = \\dfrac{2\\pi R}{v} = ${sci(T, 3)}\\ \\mathrm{s}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const tau = 0.040, s12 = 0.12, s23 = 0.16, s34 = 0.20, s45 = 0.24;
    const vA = (s12 + s23) / (2 * tau), vB = (s34 + s45) / (2 * tau);
    return {
      titre: "Chronophotographie d'une chute",
      enonce: `Une bille est photographiée toutes les $\\tau = 40\\ \\mathrm{ms}$. Distances entre positions successives : $M_1M_2 = 12\\ \\mathrm{cm}$, $M_2M_3 = 16\\ \\mathrm{cm}$, $M_3M_4 = 20\\ \\mathrm{cm}$, $M_4M_5 = 24\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "Vitesse en $M_2$ :", reponse: res(vA, U.ms1), competence: "chrono", correction: `$v_2 = \\dfrac{M_1M_3}{2\\tau} = \\dfrac{0{,}28}{0{,}080} = ${sci(vA, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Vitesse en $M_4$ :", reponse: res(vB, U.ms1), competence: "chrono", correction: `$v_4 = \\dfrac{M_3M_5}{2\\tau} = \\dfrac{0{,}44}{0{,}080} = ${sci(vB, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Accélération approchée en $M_3$ :", reponse: res((vB - vA) / (2 * tau), U.ms2), competence: "acceleration", correction: `$a_3 \\approx \\dfrac{v_4 - v_2}{2\\tau} = ${sci((vB - vA) / (2 * tau), 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const R = entier(2, 6), w = entier(1, 4);
    return {
      titre: "Mouvement circulaire en coordonnées cartésiennes",
      enonce: `$x(t) = ${R}\\cos(${w}t)$ et $y(t) = ${R}\\sin(${w}t)$ (SI).`,
      questions: [
        { texte: "$v_x(t)$ :", reponse: expr(`-${R * w}*sin(${w}*t)`, `-${R * w}\\sin(${w}t)`, ["t"]), competence: "coordonnees", correction: `$v_x = -${R * w}\\sin(${w}t)$.` },
        { texte: "Norme de la vitesse :", reponse: res(R * w, U.ms1, { abs: 1e-6 }), competence: "vitesse", correction: `$v = \\sqrt{v_x^2 + v_y^2} = ${R} \\times ${w} = ${R * w}\\ \\mathrm{m\\cdot s^{-1}}$ : mouvement uniforme.` },
        { texte: "Norme de l'accélération :", reponse: res(R * w * w, U.ms2, { abs: 1e-6 }), competence: "circulaire", correction: `$a = R\\omega^2 = \\dfrac{v^2}{R} = ${R * w * w}\\ \\mathrm{m\\cdot s^{-2}}$, dirigée vers le centre.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: [...touchesPhysique, { label: "cos", insert: "\\cos\\left(#0\\right)" }, { label: "sin", insert: "\\sin\\left(#0\\right)" }] };
