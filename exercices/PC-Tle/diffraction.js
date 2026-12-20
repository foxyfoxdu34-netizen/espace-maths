// Banque d'exercices interactifs : physique-chimie Terminale, Diffraction.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  phenomene: { libelle: "Le phénomène de diffraction, conditions d'observation", partie: "Cours", titre: "1. Le phénomène de diffraction" },
  angle: { libelle: "Angle caractéristique θ = λ/a", partie: "Cours", titre: "2. Angle caractéristique de diffraction" },
  fente: { libelle: "Diffraction de la lumière par une fente", partie: "Cours", titre: "3. Diffraction de la lumière par une fente" },
  figure: { libelle: "Exploiter une figure de diffraction", partie: "Fiches méthodes", titre: "Exploiter une figure de diffraction" },
  prevoir: { libelle: "Prévoir si la diffraction est observable", partie: "Fiches méthodes", titre: "Prévoir si la diffraction est observable" },
};

const LASERS = [[633, "rouge"], [532, "vert"], [405, "violet"], [650, "rouge"]];

const automatismes = [
  () => {
    const [l] = choix(LASERS), a = entier(2, 20) * 10; // nm, µm
    return { texte: `Laser de $\\lambda = ${l}\\ \\mathrm{nm}$, fente de largeur $a = ${a}\\ \\mathrm{\\mu m}$. Angle caractéristique $\\theta = \\lambda/a$ (en rad) ?`, reponse: res((l * 1e-9) / (a * 1e-6), U.rad), competence: "angle", correction: `$\\theta = \\dfrac{${l} \\times 10^{-9}}{${a} \\times 10^{-6}} = ${sci((l * 1e-9) / (a * 1e-6), 3)}\\ \\mathrm{rad}$.` };
  },
  () => {
    const th = entier(5, 40) / 1000, D = entier(10, 30) / 10;
    return { texte: `Angle caractéristique $\\theta = ${sci(th, 2)}\\ \\mathrm{rad}$, écran à $D = ${sci(D, 2)}\\ \\mathrm{m}$. Largeur $L$ de la tache centrale ($\\tan\\theta \\approx \\theta = \\dfrac{L}{2D}$) ?`, reponse: res(2 * D * th, U.m), competence: "figure", correction: `$L = 2D\\theta = 2 \\times ${sci(D, 2)} \\times ${sci(th, 2)} = ${sci(2 * D * th, 3)}\\ \\mathrm{m}$.` };
  },
  () => {
    const Lc = entier(2, 8) / 100, D = entier(10, 30) / 10, a = entier(5, 20) * 10;
    const l = (Lc * a * 1e-6) / (2 * D);
    return { texte: `Fente de $${a}\\ \\mathrm{\\mu m}$, écran à $${sci(D, 2)}\\ \\mathrm{m}$, tache centrale de $${sci(Lc * 100, 2)}\\ \\mathrm{cm}$. Longueur d'onde (en nm) ?`, reponse: res(l * 1e9, U.nm), competence: "figure", correction: `$\\lambda = a\\theta = \\dfrac{aL}{2D} = ${sci(l * 1e9, 3)}\\ \\mathrm{nm}$.` };
  },
  () => {
    const [l] = choix(LASERS), th = entier(5, 40) / 1000;
    return { texte: `Avec $\\lambda = ${l}\\ \\mathrm{nm}$ on mesure $\\theta = ${sci(th, 2)}\\ \\mathrm{rad}$. Largeur de la fente (en µm) ?`, reponse: res((l * 1e-9) / th * 1e6, U.um), competence: "angle", correction: `$a = \\dfrac{\\lambda}{\\theta} = ${sci((l * 1e-9) / th * 1e6, 3)}\\ \\mathrm{\\mu m}$.` };
  },
  () => {
    const f = entier(1, 20) * 100, a = entier(5, 100) / 100, c = 340;
    const l = c / f;
    return { texte: `Un son de $${f}\\ \\mathrm{Hz}$ ($v = 340\\ \\mathrm{m\\cdot s^{-1}}$) passe par une porte de $${sci(a, 2)}\\ \\mathrm{m}$. Rapport $\\lambda/a$ ?`, reponse: res(l / a, ""), competence: "prevoir", correction: `$\\lambda = v/f = ${sci(l, 3)}\\ \\mathrm{m}$ ; $\\lambda/a = ${sci(l / a, 3)}$ : ${l / a > 0.1 ? "diffraction importante" : "diffraction faible"}.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Si on diminue la largeur de la fente, la tache centrale :", ["s'élargit", "rétrécit", "ne change pas"], "fente"],
      ["La diffraction est marquée quand la taille de l'ouverture est :", ["du même ordre de grandeur que λ (ou plus petite)", "très grande devant λ", "nulle"], "phenomene"],
      ["En passant du laser rouge au laser violet, la tache centrale :", ["rétrécit", "s'élargit", "ne change pas"], "angle"],
      ["La diffraction concerne :", ["toutes les ondes (sonores, lumineuses, à la surface de l'eau…)", "seulement la lumière", "seulement le son"], "phenomene"],
      ["La diffraction ne modifie pas :", ["la longueur d'onde", "la direction de propagation", "la forme du faisceau"], "phenomene"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, w] = choix([
      ["On entend quelqu'un parler derrière un mur grâce, en partie, à la diffraction.", true],
      ["L'angle caractéristique de diffraction augmente avec la largeur de la fente.", false],
      ["La diffraction limite la résolution des instruments d'optique.", true],
      ["La tache centrale de diffraction est deux fois plus large que les taches secondaires.", true],
    ]);
    return { texte: t, reponse: vraiFaux(w), competence: /angle/.test(t) ? "angle" : "phenomene", correction: w ? "Vrai." : "Faux : $\\theta = \\lambda/a$ diminue quand $a$ augmente." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const [l, coul] = choix(LASERS), a = entier(5, 20) * 10, D = 2.0;
    const th = (l * 1e-9) / (a * 1e-6);
    return {
      titre: "Diffraction d'un laser",
      enonce: `Un laser ${coul} ($\\lambda = ${l}\\ \\mathrm{nm}$) éclaire une fente de largeur $a = ${a}\\ \\mathrm{\\mu m}$. L'écran est à $D = 2{,}0\\ \\mathrm{m}$.`,
      questions: [
        { texte: "Angle caractéristique (rad) :", reponse: res(th, U.rad), competence: "angle", correction: `$\\theta = \\lambda/a = ${sci(th, 3)}\\ \\mathrm{rad}$.` },
        { texte: "Largeur de la tache centrale (en cm) :", reponse: res(2 * D * th * 100, U.cm), competence: "figure", correction: `$L = 2D\\theta = ${sci(2 * D * th * 100, 3)}\\ \\mathrm{cm}$.` },
        { texte: "La tache est orientée :", reponse: qcmMelange("perpendiculairement à la fente", "parallèlement à la fente"), competence: "fente", correction: "La figure s'étale dans la direction où l'ouverture est étroite, perpendiculairement à la fente." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const D = entier(15, 25) / 10, l = 633;
    const a = choix([40, 60, 80, 100]), L = (2 * D * l * 1e-9) / (a * 1e-6);
    return {
      titre: "Mesurer le diamètre d'un cheveu",
      enonce: `On éclaire un cheveu avec un laser de $633\\ \\mathrm{nm}$ ; un fil diffracte comme une fente de même largeur. Sur un écran à $${sci(D, 2)}\\ \\mathrm{m}$, la tache centrale mesure $${sci(L * 100, 2)}\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "Angle caractéristique :", reponse: res(L / (2 * D), U.rad), competence: "figure", correction: `$\\theta = \\dfrac{L}{2D} = ${sci(L / (2 * D), 3)}\\ \\mathrm{rad}$.` },
        { texte: "Diamètre du cheveu (en µm) :", reponse: res(a, U.um), competence: "angle", correction: `$a = \\lambda/\\theta = ${sci(a, 3)}\\ \\mathrm{\\mu m}$.` },
        { texte: "Avec un laser vert (532 nm), la tache serait :", reponse: qcmMelange("plus petite", "plus grande", "identique"), competence: "angle", correction: "$\\theta$ proportionnel à $\\lambda$ : tache plus petite." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const f = choix([50, 100, 200, 500, 1000, 5000, 10000]), a = 0.9, v = 340;
    const l = v / f;
    return {
      titre: "Le son passe-t-il les portes ?",
      enonce: `Une enceinte émet un son de $${f}\\ \\mathrm{Hz}$ ($v = 340\\ \\mathrm{m\\cdot s^{-1}}$) dans une pièce dont la porte a une largeur de $90\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "Longueur d'onde :", reponse: res(l, U.m), competence: "prevoir", correction: `$\\lambda = v/f = ${sci(l, 3)}\\ \\mathrm{m}$.` },
        { texte: "Rapport $\\lambda/a$ :", reponse: res(l / a, ""), competence: "prevoir", correction: `$${sci(l / a, 3)}$.` },
        { texte: "Dans le couloir, à côté de la porte :", reponse: l / a > 0.3 ? qcmMelange("on entend bien ce son (diffraction marquée)", "on ne l'entend presque pas") : qcmMelange("on l'entend moins bien hors de l'axe (diffraction faible)", "on l'entend aussi bien partout"), competence: "phenomene", correction: l / a > 0.3 ? "$\\lambda$ comparable à $a$ : le son est fortement diffracté." : "$\\lambda \\ll a$ : la diffraction est faible, les aigus restent directionnels." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const D = 1.5 + entier(0, 10) / 10, a = choix([50, 100, 150]);
    const pts = [400, 500, 600, 700];
    const l = choix(pts), L = (2 * D * l * 1e-9) / (a * 1e-6);
    return {
      titre: "Identifier un laser inconnu",
      enonce: `On dispose d'une fente de $${a}\\ \\mathrm{\\mu m}$ et d'un écran à $${sci(D, 2)}\\ \\mathrm{m}$. Avec un laser inconnu, la tache centrale mesure $${sci(L * 1000, 3)}\\ \\mathrm{mm}$.`,
      questions: [
        { texte: "Longueur d'onde (en nm) :", reponse: res(l, U.nm), competence: "figure", correction: `$\\lambda = \\dfrac{aL}{2D} = ${sci(l, 3)}\\ \\mathrm{nm}$.` },
        { texte: "Couleur du laser :", reponse: qcmMelange(...(l === 400 ? ["violet", "vert", "rouge"] : l === 500 ? ["bleu-vert", "violet", "rouge"] : l === 600 ? ["orange", "violet", "bleu-vert"] : ["rouge", "violet", "vert"])), competence: "fente", correction: `${l} nm : ${l === 400 ? "violet" : l === 500 ? "bleu-vert" : l === 600 ? "orange" : "rouge"}.` },
        { texte: "Pour élargir la tache, on peut :", reponse: qcmMelange("prendre une fente plus fine", "prendre une fente plus large", "rapprocher l'écran"), competence: "angle", correction: "$L = 2D\\lambda/a$ augmente si $a$ diminue (ou si $D$ augmente)." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const Dm = choix([0.1, 0.2, 0.5, 2.4]), l = 550e-9;
    const th = (1.22 * l) / Dm;
    return {
      titre: "Diffraction et pouvoir séparateur d'un télescope",
      enonce: `Le miroir d'un télescope a un diamètre $D = ${sci(Dm, 2)}\\ \\mathrm{m}$. Pour une ouverture circulaire, l'angle caractéristique vaut $\\theta = 1{,}22\\,\\lambda/D$. On prend $\\lambda = 550\\ \\mathrm{nm}$.`,
      questions: [
        { texte: "Angle caractéristique (rad) :", reponse: res(th, U.rad), competence: "angle", correction: `$\\theta = 1{,}22 \\times \\dfrac{550 \\times 10^{-9}}{${sci(Dm, 2)}} = ${sci(th, 3)}\\ \\mathrm{rad}$.` },
        { texte: "Distance minimale entre deux détails séparés sur la Lune ($3{,}84 \\times 10^8\\ \\mathrm{m}$), en km :", reponse: res((th * 3.84e8) / 1000, U.km), competence: "figure", correction: `$d = \\theta \\times 3{,}84 \\times 10^8 = ${sci((th * 3.84e8) / 1000, 3)}\\ \\mathrm{km}$.` },
        { texte: "Pour voir des détails plus fins, il faut un miroir :", reponse: qcmMelange("plus grand", "plus petit", "de même taille mais plus loin"), competence: "prevoir", correction: "$\\theta$ diminue quand $D$ augmente : la diffraction gêne moins." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
