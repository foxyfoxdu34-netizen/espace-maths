// Banque d'exercices interactifs : physique-chimie Terminale, Mouvement dans un champ de gravitation.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, G_GRAV, touchesPhysique } from "../physique.js";

const competences = {
  force: { libelle: "Force et champ de gravitation", partie: "Cours", titre: "1. Force et champ de gravitation" },
  circulaire: { libelle: "Vitesse et accélération d'un satellite en orbite circulaire", partie: "Fiches méthodes", titre: "Étudier un satellite en orbite circulaire" },
  periode: { libelle: "Période de révolution", partie: "Cours", titre: "2. Mouvement circulaire d'un satellite" },
  kepler: { libelle: "Lois de Kepler", partie: "Fiches méthodes", titre: "Utiliser la troisième loi de Kepler" },
  geostationnaire: { libelle: "Satellite géostationnaire", partie: "Cours", titre: "4. Satellite géostationnaire" },
};

const MT = 5.97e24, RT = 6.37e6, MS = 1.99e30, UA = 1.50e11;
const DONNEES = "$G = 6{,}67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^2\\cdot kg^{-2}}$, $M_T = 5{,}97 \\times 10^{24}\\ \\mathrm{kg}$, $R_T = 6\\,370\\ \\mathrm{km}$";
const vOrb = (M, r) => Math.sqrt((G_GRAV * M) / r);
const TOrb = (M, r) => 2 * Math.PI * Math.sqrt(r ** 3 / (G_GRAV * M));

const automatismes = [
  () => {
    const h = entier(3, 40) * 100;
    const r = RT + h * 1000;
    return { texte: `Un satellite est à l'altitude $h = ${h}\\ \\mathrm{km}$. Rayon de son orbite (en m) ? ($R_T = 6\\,370\\ \\mathrm{km}$)`, reponse: res(r, U.m), competence: "circulaire", correction: `$r = R_T + h = ${sci(r / 1000, 4)}\\ \\mathrm{km} = ${sci(r, 3)}\\ \\mathrm{m}$.` };
  },
  () => {
    const h = entier(3, 40) * 100, r = RT + h * 1000;
    return { texte: `Satellite en orbite circulaire à $h = ${h}\\ \\mathrm{km}$. Vitesse ? (${DONNEES})`, reponse: res(vOrb(MT, r), U.ms1), competence: "circulaire", correction: `$v = \\sqrt{\\dfrac{GM_T}{R_T + h}} = ${sci(vOrb(MT, r), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const h = entier(3, 40) * 100, r = RT + h * 1000;
    return { texte: `Valeur du champ de gravitation terrestre à l'altitude $${h}\\ \\mathrm{km}$ ? (${DONNEES})`, reponse: res((G_GRAV * MT) / r ** 2, U.ms2), competence: "force", correction: `$g(h) = \\dfrac{GM_T}{(R_T + h)^2} = ${sci((G_GRAV * MT) / r ** 2, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` };
  },
  () => {
    const m = entier(1, 20) * 100, h = entier(3, 40) * 100, r = RT + h * 1000;
    return { texte: `Force exercée par la Terre sur un satellite de $${m}\\ \\mathrm{kg}$ à $${h}\\ \\mathrm{km}$ d'altitude ? (${DONNEES})`, reponse: res((G_GRAV * MT * m) / r ** 2, U.N), competence: "force", correction: `$F = \\dfrac{GM_Tm}{(R_T + h)^2} = ${sci((G_GRAV * MT * m) / r ** 2, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const v = entier(30, 78) / 10 * 1000, r = entier(66, 200) / 10 * 1e6;
    return { texte: `Un satellite parcourt une orbite circulaire de rayon $${sci(r, 3)}\\ \\mathrm{m}$ à $${sci(v, 2)}\\ \\mathrm{m\\cdot s^{-1}}$. Période (en h) ?`, reponse: res((2 * Math.PI * r) / v / 3600, U.h), competence: "periode", correction: `$T = \\dfrac{2\\pi r}{v} = ${sci((2 * Math.PI * r) / v, 3)}\\ \\mathrm{s} = ${sci((2 * Math.PI * r) / v / 3600, 3)}\\ \\mathrm{h}$.` };
  },
  () => {
    const a = entier(5, 50) / 10;
    return { texte: `Une planète tourne autour du Soleil à $${sci(a, 2)}$ UA. Période en années (3e loi de Kepler, la Terre : 1 UA, 1 an) ?`, reponse: res(a ** 1.5, U.ans), competence: "kepler", correction: `$\\dfrac{T^2}{a^3}$ est le même pour toutes les planètes : $T = a^{3/2} = ${sci(a ** 1.5, 3)}$ ans.` };
  },
  () => {
    return { texte: `Calculer $\\dfrac{T^2}{r^3} = \\dfrac{4\\pi^2}{GM_T}$ pour les satellites de la Terre (en $\\mathrm{s^2\\cdot m^{-3}}$). (${DONNEES})`, reponse: res((4 * Math.PI ** 2) / (G_GRAV * MT), "\\mathrm{s^2\\cdot m^{-3}}"), competence: "kepler", correction: `$\\dfrac{4\\pi^2}{GM_T} = ${sci((4 * Math.PI ** 2) / (G_GRAV * MT), 3)}\\ \\mathrm{s^2\\cdot m^{-3}}$, identique pour tous les satellites de la Terre.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Un satellite géostationnaire a une période de :", ["un jour sidéral (environ 23 h 56 min)", "12 heures", "une heure", "un an"], "geostationnaire"],
      ["Un satellite géostationnaire est situé dans le plan :", ["de l'équateur", "d'un méridien", "de l'écliptique", "quelconque"], "geostationnaire"],
      ["Première loi de Kepler : les orbites des planètes sont :", ["des ellipses dont le Soleil occupe un foyer", "des cercles centrés sur la Terre", "des paraboles", "des droites"], "kepler"],
      ["Deuxième loi de Kepler : une planète va :", ["plus vite près du Soleil", "plus vite loin du Soleil", "à vitesse constante sur une ellipse"], "kepler"],
      ["Pour un satellite en orbite circulaire, l'accélération est :", ["centripète, égale au champ de gravitation", "nulle", "tangente à l'orbite"], "circulaire"],
      ["La vitesse d'un satellite en orbite circulaire dépend :", ["du rayon de l'orbite, pas de sa masse", "de sa masse", "de sa forme"], "circulaire"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v] = choix([
      ["Plus un satellite est haut, plus sa vitesse est grande.", false],
      ["Plus un satellite est haut, plus sa période est grande.", true],
      ["Le mouvement circulaire d'un satellite est uniforme.", true],
      ["Un satellite en orbite n'est soumis à aucune force.", false],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: /période/.test(t) ? "periode" : /force/.test(t) ? "force" : "circulaire", correction: v ? "Vrai." : "Faux : $v = \\sqrt{GM/r}$ diminue quand $r$ augmente ; le satellite est soumis à la force de gravitation." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const h = entier(4, 9) * 100, r = RT + h * 1000;
    return {
      titre: "Station spatiale en orbite basse",
      enonce: `Une station orbite à $h = ${h}\\ \\mathrm{km}$ d'altitude (orbite circulaire). ${DONNEES}.`,
      questions: [
        { texte: "Rayon de l'orbite (m) :", reponse: res(r, U.m), competence: "circulaire", correction: `$r = R_T + h = ${sci(r, 3)}\\ \\mathrm{m}$.` },
        { texte: "Vitesse :", reponse: res(vOrb(MT, r), U.ms1), competence: "circulaire", correction: `$v = \\sqrt{GM_T/r} = ${sci(vOrb(MT, r), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Période (en min) :", reponse: res(TOrb(MT, r) / 60, U.min), competence: "periode", correction: `$T = 2\\pi r/v = ${sci(TOrb(MT, r) / 60, 3)}\\ \\mathrm{min}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const m = entier(5, 30) * 100, h = entier(10, 300) * 100, r = RT + h * 1000;
    const a = (G_GRAV * MT) / r ** 2;
    return {
      titre: "Accélération d'un satellite",
      enonce: `Un satellite de $${m}\\ \\mathrm{kg}$ décrit une orbite circulaire à $${h}\\ \\mathrm{km}$ d'altitude. ${DONNEES}.`,
      questions: [
        { texte: "Valeur de son accélération :", reponse: res(a, U.ms2), competence: "circulaire", correction: `Deuxième loi de Newton : $a = \\dfrac{GM_T}{r^2} = ${sci(a, 3)}\\ \\mathrm{m\\cdot s^{-2}}$.` },
        { texte: "Direction de l'accélération :", reponse: qcmMelange("vers le centre de la Terre", "tangente à l'orbite", "vers l'extérieur"), competence: "circulaire", correction: "Elle est centripète (repère de Frenet : $a_t = 0$, $a_n = v^2/r$)." },
        { texte: "Vitesse, à partir de $a = v^2/r$ :", reponse: res(Math.sqrt(a * r), U.ms1), competence: "circulaire", correction: `$v = \\sqrt{ar} = ${sci(Math.sqrt(a * r), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const T = 86164, r = Math.cbrt((G_GRAV * MT * T * T) / (4 * Math.PI ** 2));
    return {
      titre: "Le satellite géostationnaire",
      enonce: `Un satellite géostationnaire a une période $T = 86\\,164\\ \\mathrm{s}$. ${DONNEES}.`,
      questions: [
        { texte: "Rayon de l'orbite (3e loi de Kepler) :", reponse: res(r, U.m), competence: "geostationnaire", correction: `$r = \\left(\\dfrac{GM_T T^2}{4\\pi^2}\\right)^{1/3} = ${sci(r, 3)}\\ \\mathrm{m}$.` },
        { texte: "Altitude (en km) :", reponse: res((r - RT) / 1000, U.km), competence: "geostationnaire", correction: `$h = r - R_T = ${sci((r - RT) / 1000, 3)}\\ \\mathrm{km}$ (environ 36 000 km).` },
        { texte: "Vitesse :", reponse: res((2 * Math.PI * r) / T, U.ms1), competence: "circulaire", correction: `$v = 2\\pi r/T = ${sci((2 * Math.PI * r) / T, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const [nom, a] = choix([["Mars", 1.52], ["Jupiter", 5.20], ["Vénus", 0.723], ["Saturne", 9.54]]);
    const T = a ** 1.5;
    return {
      titre: "Troisième loi de Kepler dans le système solaire",
      enonce: `${nom} décrit une orbite quasi circulaire de rayon $${sci(a, 3)}$ UA ($1\\ \\text{UA} = 1{,}50 \\times 10^{11}\\ \\mathrm{m}$). La Terre : 1 UA, 1 an. $M_S = 1{,}99 \\times 10^{30}\\ \\mathrm{kg}$.`,
      questions: [
        { texte: "Période de révolution (en années) :", reponse: res(T, U.ans), competence: "kepler", correction: `$T^2/a^3$ constant : $T = ${sci(a, 3)}^{3/2} = ${sci(T, 3)}$ ans.` },
        { texte: "Vitesse orbitale (en $\\mathrm{m\\cdot s^{-1}}$) :", reponse: res(vOrb(MS, a * UA), U.ms1), competence: "circulaire", correction: `$v = \\sqrt{GM_S/r} = ${sci(vOrb(MS, a * UA), 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: `${nom} va-t-elle plus vite que la Terre ?`, reponse: qcmMelange(a < 1 ? "Oui" : "Non", a < 1 ? "Non" : "Oui"), competence: "circulaire", correction: `$v$ diminue quand $r$ augmente : ${a < 1 ? "plus proche du Soleil, elle va plus vite" : "plus éloignée, elle va moins vite"}.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const [lune, Td, rkm] = choix([["Io", 1.769, 421700], ["Europe", 3.551, 671100], ["Ganymède", 7.155, 1070400], ["Callisto", 16.69, 1882700]]);
    const T = Td * 86400, r = rkm * 1000, M = (4 * Math.PI ** 2 * r ** 3) / (G_GRAV * T * T);
    return {
      titre: "Peser Jupiter grâce à ses lunes",
      enonce: `${lune}, satellite de Jupiter, a une orbite quasi circulaire de rayon $${sci(r, 3)}\\ \\mathrm{m}$ et une période de $${sci(Td, 4)}$ jours. $G = 6{,}67 \\times 10^{-11}$ SI.`,
      questions: [
        { texte: "Période en secondes :", reponse: res(T, U.s), competence: "periode", correction: `$T = ${sci(Td, 4)} \\times 86\\,400 = ${sci(T, 4)}\\ \\mathrm{s}$.` },
        { texte: "Masse de Jupiter :", reponse: res(M, U.kg), competence: "kepler", correction: `$\\dfrac{T^2}{r^3} = \\dfrac{4\\pi^2}{GM_J}$ donc $M_J = \\dfrac{4\\pi^2 r^3}{GT^2} = ${sci(M, 3)}\\ \\mathrm{kg}$.` },
        { texte: "Vitesse orbitale de la lune :", reponse: res((2 * Math.PI * r) / T, U.ms1), competence: "circulaire", correction: `$v = 2\\pi r/T = ${sci((2 * Math.PI * r) / T, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
