// Banque d'exercices interactifs : physique-chimie Terminale, Mouvement dans un champ uniforme.
import { entier, choix, qcmMelange, vraiFaux, expr } from "../outils.js";
import { res, sci, U, G_TERRE, E_CHARGE, touchesPhysique } from "../physique.js";

const competences = {
  pesanteur: { libelle: "Mouvement dans le champ de pesanteur", partie: "Cours", titre: "1. Mouvement dans le champ de pesanteur uniforme" },
  horaires: { libelle: "Équations horaires du mouvement", partie: "Fiches méthodes", titre: "Établir les équations horaires dans un champ uniforme" },
  trajectoire: { libelle: "Équation de la trajectoire, portée, flèche", partie: "Fiches méthodes", titre: "Calculer une flèche, une portée, une durée" },
  condensateur: { libelle: "Champ électrique d'un condensateur plan", partie: "Cours", titre: "2. Champ électrique d'un condensateur plan" },
  particule: { libelle: "Particule chargée dans un champ électrique, accélérateur", partie: "Cours", titre: "3. Particule chargée dans un champ électrique uniforme" },
  energie: { libelle: "Aspects énergétiques", partie: "Cours", titre: "5. Aspects énergétiques" },
};

const g = G_TERRE, ME = 9.11e-31, MP = 1.67e-27;
const rad = (d) => (d * Math.PI) / 180;

const automatismes = [
  () => {
    const v0 = entier(5, 30), a = choix([30, 45, 60]);
    return { texte: `Projectile lancé à $v_0 = ${v0}\\ \\mathrm{m\\cdot s^{-1}}$ avec un angle de $${a}^{\\circ}$. Coordonnée $v_{0x}$ ?`, reponse: res(v0 * Math.cos(rad(a)), U.ms1), competence: "horaires", correction: `$v_{0x} = v_0\\cos\\alpha = ${v0}\\cos ${a}^{\\circ} = ${sci(v0 * Math.cos(rad(a)), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const v0 = entier(5, 30), a = choix([30, 45, 60]);
    return { texte: `Projectile lancé à $v_0 = ${v0}\\ \\mathrm{m\\cdot s^{-1}}$ avec un angle de $${a}^{\\circ}$ au-dessus de l'horizontale. Coordonnée $v_{0y}$ ?`, reponse: res(v0 * Math.sin(rad(a)), U.ms1), competence: "horaires", correction: `$v_{0y} = v_0\\sin\\alpha = ${sci(v0 * Math.sin(rad(a)), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const h = entier(2, 80);
    return { texte: `Un objet est lâché sans vitesse d'une hauteur $h = ${h}\\ \\mathrm{m}$ (frottements négligés). Durée de chute ?`, reponse: res(Math.sqrt((2 * h) / g), U.s), competence: "pesanteur", correction: `$h = \\dfrac{1}{2}gt^2$ donc $t = \\sqrt{\\dfrac{2h}{g}} = ${sci(Math.sqrt((2 * h) / g), 3)}\\ \\mathrm{s}$.` };
  },
  () => {
    const h = entier(2, 80);
    return { texte: `Vitesse d'arrivée au sol d'un objet lâché de $${h}\\ \\mathrm{m}$ (conservation de l'énergie mécanique) ?`, reponse: res(Math.sqrt(2 * g * h), U.ms1), competence: "energie", correction: `$\\dfrac{1}{2}mv^2 = mgh$ donc $v = \\sqrt{2gh} = ${sci(Math.sqrt(2 * g * h), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const U0 = entier(1, 20) * 100, d = entier(1, 10) / 100;
    return { texte: `Condensateur plan : tension $U = ${U0}\\ \\mathrm{V}$, distance entre les armatures $d = ${sci(d * 100, 2)}\\ \\mathrm{cm}$. Valeur du champ $E = U/d$ ?`, reponse: res(U0 / d, U.Vm), competence: "condensateur", correction: `$E = \\dfrac{${U0}}{${sci(d, 2)}} = ${sci(U0 / d, 3)}\\ \\mathrm{V\\cdot m^{-1}}$.` };
  },
  () => {
    const E = entier(1, 50) * 1000;
    return { texte: `Force électrique sur un électron dans un champ $E = ${sci(E, 2)}\\ \\mathrm{V\\cdot m^{-1}}$ ($e = 1{,}60 \\times 10^{-19}\\ \\mathrm{C}$) ?`, reponse: res(E_CHARGE * E, U.N), competence: "particule", correction: `$F = eE = ${sci(E_CHARGE * E, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const U0 = entier(1, 50) * 100;
    return { texte: `Un électron initialement immobile est accéléré sous $U = ${U0}\\ \\mathrm{V}$. Énergie cinétique acquise (en J) ?`, reponse: res(E_CHARGE * U0, U.J), competence: "particule", correction: `Théorème de l'énergie cinétique : $E_c = eU = ${sci(E_CHARGE * U0, 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const U0 = entier(1, 50) * 100;
    const v = Math.sqrt((2 * E_CHARGE * U0) / ME);
    return { texte: `Vitesse d'un électron accéléré depuis le repos sous $U = ${U0}\\ \\mathrm{V}$ ($m_e = 9{,}11 \\times 10^{-31}\\ \\mathrm{kg}$) ?`, reponse: res(v, U.ms1), competence: "particule", correction: `$\\dfrac{1}{2}m_e v^2 = eU$ donc $v = \\sqrt{\\dfrac{2eU}{m_e}} = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const v0 = entier(3, 15);
    return { texte: `Lancer horizontal à $v_0 = ${v0}\\ \\mathrm{m\\cdot s^{-1}}$ depuis l'origine (axe $y$ vers le haut). Équation de la trajectoire $y(x)$ ?`, reponse: expr(`-${g}/(2*${v0 * v0})*x^2`, `-\\dfrac{${sci(g, 3)}}{${2 * v0 * v0}}x^2`, ["x"]), competence: "trajectoire", correction: `$x = v_0 t$, $y = -\\dfrac{1}{2}gt^2$ ; on élimine $t$ : $y = -\\dfrac{g}{2v_0^2}x^2 = -\\dfrac{9{,}81}{${2 * v0 * v0}}x^2$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Dans le champ de pesanteur, sans frottement, l'accélération d'un projectile est :", ["égale à $\\vec g$, quelle que soit sa masse", "proportionnelle à sa masse", "nulle au sommet", "dirigée selon la vitesse"], "pesanteur"],
      ["Le mouvement dans un champ uniforme est :", ["plan (contenu dans le plan de $\\vec v_0$ et du champ)", "toujours rectiligne", "circulaire", "dans l'espace à trois dimensions"], "horaires"],
      ["Le champ dans un condensateur plan est dirigé :", ["de l'armature + vers l'armature −", "de l'armature − vers l'armature +", "parallèlement aux armatures"], "condensateur"],
      ["Si on double la distance entre les armatures à tension constante, le champ :", ["est divisé par 2", "double", "ne change pas"], "condensateur"],
      ["Au sommet de la trajectoire d'un projectile, la vitesse :", ["est horizontale (v_y = 0)", "est nulle", "est verticale"], "trajectoire"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const h = entier(5, 45);
    return {
      titre: "Chute libre verticale",
      enonce: `On lâche une bille sans vitesse initiale depuis $${h}\\ \\mathrm{m}$ de hauteur ($g = 9{,}81\\ \\mathrm{m\\cdot s^{-2}}$, frottements négligés). Axe $z$ vertical vers le bas, origine au point de départ.`,
      questions: [
        { texte: "Expression de $v_z(t)$ :", reponse: expr(`9.81*t`, `9{,}81t`, ["t"]), competence: "horaires", correction: "$a_z = g$ donc $v_z = gt$ (vitesse initiale nulle)." },
        { texte: "Durée de chute :", reponse: res(Math.sqrt((2 * h) / g), U.s), competence: "pesanteur", correction: `$z = \\dfrac{1}{2}gt^2 = ${h}$ donc $t = ${sci(Math.sqrt((2 * h) / g), 3)}\\ \\mathrm{s}$.` },
        { texte: "Vitesse à l'arrivée :", reponse: res(Math.sqrt(2 * g * h), U.ms1), competence: "pesanteur", correction: `$v = gt = ${sci(Math.sqrt(2 * g * h), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const v0 = entier(8, 20), a = choix([30, 45, 60]);
    const vx = v0 * Math.cos(rad(a)), vy = v0 * Math.sin(rad(a));
    return {
      titre: "Tir d'un ballon",
      enonce: `Un ballon est lancé depuis le sol à $v_0 = ${v0}\\ \\mathrm{m\\cdot s^{-1}}$ sous un angle de $${a}^{\\circ}$ ($g = 9{,}81$, frottements négligés).`,
      questions: [
        { texte: "Date du sommet :", reponse: res(vy / g, U.s), competence: "horaires", correction: `$v_y = v_0\\sin\\alpha - gt = 0 \\iff t = ${sci(vy / g, 3)}\\ \\mathrm{s}$.` },
        { texte: "Hauteur maximale (flèche) :", reponse: res((vy * vy) / (2 * g), U.m), competence: "trajectoire", correction: `$h = \\dfrac{(v_0\\sin\\alpha)^2}{2g} = ${sci((vy * vy) / (2 * g), 3)}\\ \\mathrm{m}$.` },
        { texte: "Portée (retour au sol) :", reponse: res((2 * vx * vy) / g, U.m), competence: "trajectoire", correction: `$x = v_0\\cos\\alpha \\times \\dfrac{2v_0\\sin\\alpha}{g} = ${sci((2 * vx * vy) / g, 3)}\\ \\mathrm{m}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const U0 = entier(2, 20) * 100, d = entier(2, 8) / 100;
    const E = U0 / d;
    return {
      titre: "Électron dans un condensateur",
      enonce: `Un condensateur plan a ses armatures distantes de $${sci(d * 100, 1)}\\ \\mathrm{cm}$, soumises à $U = ${U0}\\ \\mathrm{V}$. $e = 1{,}60 \\times 10^{-19}\\ \\mathrm{C}$, $m_e = 9{,}11 \\times 10^{-31}\\ \\mathrm{kg}$.`,
      questions: [
        { texte: "Valeur du champ électrique :", reponse: res(E, U.Vm), competence: "condensateur", correction: `$E = U/d = ${sci(E, 3)}\\ \\mathrm{V\\cdot m^{-1}}$.` },
        { texte: "Accélération d'un électron (poids négligé) :", reponse: res((E_CHARGE * E) / ME, U.ms2), competence: "particule", correction: `$a = \\dfrac{eE}{m_e} = ${sci((E_CHARGE * E) / ME, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` },
        { texte: "Rapport $eE / (m_e g)$ (comparaison avec le poids) :", reponse: res((E_CHARGE * E) / (ME * g), ""), competence: "particule", correction: `$${sci((E_CHARGE * E) / (ME * g), 2)}$ : le poids est complètement négligeable.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const U0 = entier(5, 50) * 1000;
    const Ec = E_CHARGE * U0, v = Math.sqrt((2 * Ec) / MP);
    return {
      titre: "Accélérateur linéaire de protons",
      enonce: `Des protons ($m_p = 1{,}67 \\times 10^{-27}\\ \\mathrm{kg}$, $q = e$) entrent au repos dans un accélérateur et sont soumis à une tension $U = ${sci(U0, 2)}\\ \\mathrm{V}$.`,
      questions: [
        { texte: "Énergie cinétique gagnée (J) :", reponse: res(Ec, U.J), competence: "energie", correction: `$\\Delta E_c = W(\\vec F) = eU = ${sci(Ec, 3)}\\ \\mathrm{J}$.` },
        { texte: "Vitesse de sortie :", reponse: res(v, U.ms1), competence: "particule", correction: `$v = \\sqrt{2eU/m_p} = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Rapport $v/c$ ($c = 3{,}00 \\times 10^8\\ \\mathrm{m\\cdot s^{-1}}$) :", reponse: res(v / 3e8, ""), competence: "particule", correction: `$${sci(v / 3e8, 3)}$ : vitesse non relativiste, le modèle classique convient.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const v0 = entier(1, 5) * 1e7, U0 = entier(1, 5) * 100, d = 0.02, L = 0.05;
    const a = (E_CHARGE * (U0 / d)) / ME, t = L / v0, y = 0.5 * a * t * t;
    return {
      titre: "Déviation d'un faisceau d'électrons",
      enonce: `Des électrons entrent horizontalement à $v_0 = ${sci(v0, 1)}\\ \\mathrm{m\\cdot s^{-1}}$ entre deux plaques horizontales de longueur $L = 5{,}0\\ \\mathrm{cm}$, distantes de $2{,}0\\ \\mathrm{cm}$, sous $U = ${U0}\\ \\mathrm{V}$. Le champ est vertical.`,
      questions: [
        { texte: "Accélération verticale des électrons :", reponse: res(a, U.ms2), competence: "particule", correction: `$a = \\dfrac{eU}{m_e d} = ${sci(a, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` },
        { texte: "Durée de traversée des plaques :", reponse: res(t, U.s), competence: "horaires", correction: `$v_x = v_0$ constant : $t = L/v_0 = ${sci(t, 3)}\\ \\mathrm{s}$.` },
        { texte: "Déviation verticale à la sortie (en m) :", reponse: res(y, U.m), competence: "trajectoire", correction: `$y = \\dfrac{1}{2}at^2 = ${sci(y, 3)}\\ \\mathrm{m}$${y > 0.01 ? " (supérieure à 1 cm : le faisceau heurte une plaque !)" : ""}.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: [...touchesPhysique, { latex: "x" }] };
