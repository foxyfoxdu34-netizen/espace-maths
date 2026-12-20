// Banque d'exercices interactifs : physique-chimie Terminale, Deuxième loi de Newton.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, G_TERRE, touchesPhysique } from "../physique.js";

const competences = {
  centre: { libelle: "Centre de masse d'un système", partie: "Cours", titre: "1. Système et centre de masse" },
  referentiel: { libelle: "Référentiel galiléen", partie: "Cours", titre: "2. Référentiel galiléen" },
  loi: { libelle: "Deuxième loi de Newton", partie: "Cours", titre: "3. Deuxième loi de Newton" },
  acceleration: { libelle: "Déduire l'accélération des forces", partie: "Fiches méthodes", titre: "Appliquer la deuxième loi de Newton" },
  forces: { libelle: "Déduire la somme des forces du mouvement", partie: "Cours", titre: "4. Forces usuelles" },
  equilibre: { libelle: "Équilibre d'un système", partie: "Cours", titre: "3. Deuxième loi de Newton" },
};

const automatismes = [
  () => {
    const m = entier(1, 20) * 10, F = entier(1, 30) * 100;
    return { texte: `Une force résultante de $${F}\\ \\mathrm{N}$ s'exerce sur un système de $${m}\\ \\mathrm{kg}$. Accélération ?`, reponse: res(F / m, U.ms2), competence: "acceleration", correction: `$a = \\dfrac{F}{m} = \\dfrac{${F}}{${m}} = ${sci(F / m, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` };
  },
  () => {
    const m = entier(50, 2000), a = entier(5, 50) / 10;
    return { texte: `Un véhicule de $${m}\\ \\mathrm{kg}$ accélère à $${sci(a, 2)}\\ \\mathrm{m\\cdot s^{-2}}$. Somme des forces extérieures ?`, reponse: res(m * a, U.N), competence: "forces", correction: `$\\sum F = ma = ${sci(m * a, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const m = entier(1, 100);
    return { texte: `Poids d'un objet de $${m}\\ \\mathrm{kg}$ ($g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}$) ?`, reponse: res(m * G_TERRE, U.N), competence: "loi", correction: `$P = mg = ${sci(m * G_TERRE, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const m = entier(50, 100), T = entier(5, 15) * 100;
    const a = (T - m * G_TERRE) / m;
    return { texte: `Une personne de $${m}\\ \\mathrm{kg}$ est tirée vers le haut par un câble ($T = ${T}\\ \\mathrm{N}$). Accélération verticale (axe vers le haut) ?`, reponse: res(a, U.ms2, { abs: 0.06 }), competence: "acceleration", correction: `$ma_z = T - mg$ donc $a_z = \\dfrac{${T} - ${sci(m * G_TERRE, 3)}}{${m}} = ${sci(a, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` };
  },
  () => {
    const v1 = entier(0, 10), v2 = v1 + entier(5, 20), dt = entier(2, 10), m = entier(5, 20) * 100;
    return { texte: `Une voiture de $${m}\\ \\mathrm{kg}$ passe de $${v1}$ à $${v2}\\ \\mathrm{m\\cdot s^{-1}}$ en $${dt}\\ \\mathrm{s}$ en ligne droite. Force résultante moyenne ?`, reponse: res((m * (v2 - v1)) / dt, U.N), competence: "forces", correction: `$a = \\dfrac{\\Delta v}{\\Delta t} = ${sci((v2 - v1) / dt, 3)}\\ \\mathrm{m\\cdot s^{-2}}$, $F = ma = ${sci((m * (v2 - v1)) / dt, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const m1 = entier(1, 9), m2 = entier(1, 9), d = entier(10, 100) / 100;
    return { texte: `Deux masses ponctuelles $${m1}\\ \\mathrm{kg}$ (en $x = 0$) et $${m2}\\ \\mathrm{kg}$ (en $x = ${sci(d, 2)}\\ \\mathrm{m}$). Abscisse du centre de masse ?`, reponse: res((m2 * d) / (m1 + m2), U.m), competence: "centre", correction: `$x_G = \\dfrac{m_1 x_1 + m_2 x_2}{m_1 + m_2} = \\dfrac{${m2} \\times ${sci(d, 2)}}{${m1 + m2}} = ${sci((m2 * d) / (m1 + m2), 3)}\\ \\mathrm{m}$ (plus près de la masse la plus grande).` };
  },
  () => {
    const [t, b, c] = choix([
      ["Un référentiel galiléen est un référentiel dans lequel :", ["le principe d'inertie est vérifié", "tout est immobile", "la Terre tourne", "la vitesse est constante"], "referentiel"],
      ["Pour étudier une voiture sur quelques minutes, on peut considérer comme galiléen le référentiel :", ["terrestre", "lié à la voiture qui freine", "lié à une roue", "lié au conducteur"], "referentiel"],
      ["Si la somme des forces est nulle, le centre de masse :", ["est immobile ou en mouvement rectiligne uniforme", "accélère", "décrit un cercle", "s'arrête forcément"], "equilibre"],
      ["Le vecteur accélération du centre de masse a même direction et même sens que :", ["la somme des forces extérieures", "la vitesse", "le poids toujours", "la trajectoire"], "loi"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const m = entier(1, 10), ang = choix([20, 30, 45]), rad = (ang * Math.PI) / 180;
    return { texte: `Un palet de $${m}\\ \\mathrm{kg}$ glisse sans frottement sur une pente de $${ang}^{\\circ}$. Valeur de son accélération ? ($g = 9{,}81$)`, reponse: res(G_TERRE * Math.sin(rad), U.ms2), competence: "acceleration", correction: `Selon la pente : $ma = mg\\sin\\alpha$ donc $a = 9{,}81 \\times \\sin ${ang}^{\\circ} = ${sci(G_TERRE * Math.sin(rad), 3)}\\ \\mathrm{m\\cdot s^{-2}}$ (indépendant de la masse).` };
  },
  () => {
    const [t, v] = choix([
      ["L'accélération d'un système ne dépend pas de sa masse, pour une force donnée.", false],
      ["À l'équilibre, la somme des forces extérieures est nulle.", true],
      ["La deuxième loi de Newton s'écrit $\\sum \\vec F = m\\vec a_G$ dans un référentiel galiléen.", true],
      ["Le référentiel géocentrique convient pour étudier un satellite.", true],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: /équilibre/.test(t) ? "equilibre" : /géocentrique/.test(t) ? "referentiel" : "loi", correction: v ? "Vrai." : "Faux : $a = F/m$ ; pour une même force, plus la masse est grande, plus l'accélération est faible." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const m = entier(8, 15) * 100, F = entier(2, 6) * 1000, f = entier(3, 9) * 100;
    return {
      titre: "Accélération d'une voiture",
      enonce: `Une voiture de $${m}\\ \\mathrm{kg}$ roule en ligne droite. Le moteur exerce une force motrice de $${F}\\ \\mathrm{N}$ ; les frottements valent $${f}\\ \\mathrm{N}$.`,
      questions: [
        { texte: "Somme des forces horizontales :", reponse: res(F - f, U.N), competence: "forces", correction: `$${F} - ${f} = ${F - f}\\ \\mathrm{N}$ (poids et réaction de la route se compensent).` },
        { texte: "Accélération :", reponse: res((F - f) / m, U.ms2), competence: "acceleration", correction: `$a = ${sci((F - f) / m, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` },
        { texte: "Vitesse au bout de $5\\ \\mathrm{s}$ (départ arrêté) :", reponse: res(((F - f) / m) * 5, U.ms1), competence: "acceleration", correction: `$v = at = ${sci(((F - f) / m) * 5, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const m = entier(50, 90), a = choix([-2, -1, 1, 2]);
    const R = m * (G_TERRE + a);
    return {
      titre: "Dans un ascenseur",
      enonce: `Une personne de $${m}\\ \\mathrm{kg}$ est debout sur une balance dans un ascenseur dont l'accélération verticale (axe vers le haut) vaut $a_z = ${a}\\ \\mathrm{m\\cdot s^{-2}}$.`,
      questions: [
        { texte: "Poids de la personne :", reponse: res(m * G_TERRE, U.N), competence: "loi", correction: `$P = mg = ${sci(m * G_TERRE, 3)}\\ \\mathrm{N}$.` },
        { texte: "Force exercée par la balance :", reponse: res(R, U.N), competence: "forces", correction: `$R - P = ma_z$ donc $R = m(g + a_z) = ${sci(R, 3)}\\ \\mathrm{N}$.` },
        { texte: "La balance affiche (en kg) $R/g$ :", reponse: res(R / G_TERRE, U.kg), competence: "forces", correction: `$${sci(R / G_TERRE, 3)}\\ \\mathrm{kg}$ : ${a > 0 ? "plus" : "moins"} que la masse réelle.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m = entier(2, 10), ang = choix([15, 20, 25, 30]), rad = (ang * Math.PI) / 180, f = entier(2, 8);
    const a = G_TERRE * Math.sin(rad) - f / m;
    return {
      titre: "Glissade sur un plan incliné",
      enonce: `Un objet de $${m}\\ \\mathrm{kg}$ glisse sur une pente de $${ang}^{\\circ}$ ; une force de frottement constante de $${f}\\ \\mathrm{N}$ s'oppose au mouvement ($g = 9{,}81$).`,
      questions: [
        { texte: "Composante du poids selon la pente :", reponse: res(m * G_TERRE * Math.sin(rad), U.N), competence: "forces", correction: `$mg\\sin\\alpha = ${sci(m * G_TERRE * Math.sin(rad), 3)}\\ \\mathrm{N}$.` },
        { texte: "Accélération selon la pente :", reponse: res(a, U.ms2), competence: "acceleration", correction: `$ma = mg\\sin\\alpha - f$ donc $a = ${sci(a, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` },
        { texte: "Valeur de la réaction normale du support :", reponse: res(m * G_TERRE * Math.cos(rad), U.N), competence: "equilibre", correction: `Pas de mouvement perpendiculaire à la pente : $R_N = mg\\cos\\alpha = ${sci(m * G_TERRE * Math.cos(rad), 3)}\\ \\mathrm{N}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const m1 = entier(2, 6), m2 = entier(1, 4);
    const a = (m2 * G_TERRE) / (m1 + m2), T = m1 * a;
    return {
      titre: "Deux masses reliées par un fil",
      enonce: `Un chariot de $${m1}\\ \\mathrm{kg}$ glisse sans frottement sur une table horizontale ; il est relié par un fil (inextensible, poulie idéale) à une masse de $${m2}\\ \\mathrm{kg}$ qui pend.`,
      questions: [
        { texte: "Accélération commune :", reponse: res(a, U.ms2), competence: "acceleration", correction: `Chariot : $T = m_1 a$ ; masse : $m_2 g - T = m_2 a$. D'où $a = \\dfrac{m_2 g}{m_1 + m_2} = ${sci(a, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` },
        { texte: "Tension du fil :", reponse: res(T, U.N), competence: "forces", correction: `$T = m_1 a = ${sci(T, 3)}\\ \\mathrm{N}$ (inférieure au poids $${sci(m2 * G_TERRE, 3)}\\ \\mathrm{N}$).` },
        { texte: "Le référentiel d'étude est :", reponse: qcmMelange("terrestre, supposé galiléen", "lié au chariot", "lié à la masse qui pend"), competence: "referentiel", correction: "On applique la loi dans le référentiel terrestre, supposé galiléen." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const m = choix([0.1, 0.2, 0.5]), v0 = entier(10, 30), d = entier(5, 30) / 100;
    const a = (v0 * v0) / (2 * d), F = m * a;
    return {
      titre: "Freinage d'un projectile dans un bloc",
      enonce: `Une balle de $${sci(m, 1)}\\ \\mathrm{kg}$ arrive à $${v0}\\ \\mathrm{m\\cdot s^{-1}}$ dans un bloc de mousse et s'arrête après $${sci(d, 2)}\\ \\mathrm{m}$, avec une décélération supposée constante.`,
      questions: [
        { texte: "Valeur de la décélération :", reponse: res(a, U.ms2), competence: "acceleration", correction: `$v^2 - v_0^2 = -2ad$ donc $a = \\dfrac{v_0^2}{2d} = ${sci(a, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` },
        { texte: "Force moyenne exercée par la mousse :", reponse: res(F, U.N), competence: "forces", correction: `$F = ma = ${sci(F, 3)}\\ \\mathrm{N}$.` },
        { texte: "Durée du freinage :", reponse: res(v0 / a, U.s), competence: "acceleration", correction: `$t = v_0/a = ${sci(v0 / a, 3)}\\ \\mathrm{s}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
