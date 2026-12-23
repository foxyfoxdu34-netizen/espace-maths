// Banque d'exercices interactifs : physique-chimie 3e, Gravitation universelle.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  interaction: cours("La gravitation, une interaction à distance", "1. La gravitation, une interaction à distance"),
  loi: cours("La loi de gravitation universelle", "2. La loi de gravitation universelle"),
  influence: fiche("Prévoir l'effet d'un changement de distance ou de masse", "Prévoir l'effet d'un changement de distance ou de masse"),
  calculer: fiche("Calculer une force de gravitation", "Calculer une force de gravitation"),
  representer: fiche("Représenter les forces de gravitation", "Représenter les forces de gravitation entre deux astres"),
  mouvement: cours("Gravitation et mouvement des astres", "4. Gravitation et mouvement des astres"),
};
const G = 6.67e-11, MT = 5.97e24, RT = 6.37e6, ML = 7.35e22, DTL = 3.84e8, MS = 1.99e30, DTS = 1.5e11;
const DG = R`$G = 6{,}67 \times 10^{-11}\ \mathrm{N \cdot m^2/kg^2}$`;
const LOI = R`$F = G \times \dfrac{m_A \times m_B}{d^2}$`;
const g = (a, b, d) => G * a * b / d ** 2;
const calcul = (a, b, d) => R`6{,}67 \times 10^{-11} \times \dfrac{${/times/.test(f(a)) ? `(${f(a)})` : f(a)} \times ${/times/.test(f(b)) ? `(${f(b)})` : f(b)}}{(${f(d)})^2} ${eg(g(a, b, d))}`;

const automatismes = [
  () => { const a = entier(5, 90) * 10, b = entier(5, 90) * 10, d = entier(1, 10); return q(`Deux objets de ${v(a, U.kg)} et ${v(b, U.kg)} ont leurs centres distants de ${v(d, U.m)}. Valeur de la force de gravitation ? (${LOI}, ${DG})`, rep(g(a, b, d), U.N), "calculer", R`$F = ${calcul(a, b, d)}\ \mathrm{N}$ : cette force est minuscule.`); },
  () => { const m = entier(1, 100); return q(R`Quelle est la force de gravitation exercée par la Terre sur un objet de ${v(m, U.kg)} posé à sa surface ? (${LOI}, ${DG}, $m_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$, $R_T = 6{,}37 \times 10^{6}\ \mathrm{m}$)`, rep(g(MT, m, RT), U.N), "calculer", R`La distance au centre de la Terre est $R_T$ : $F = ${calcul(MT, m, RT)}\ \mathrm{N}$.`); },
  () => { const k = choix([2, 3, 4, 5, 10]); return q(`On multiplie par $${k}$ la distance entre deux astres. Par combien la force de gravitation est-elle divisée ?`, rep(k * k), "influence", R`$d$ est au carré au dénominateur : la force est divisée par $${k}^2 = ${k * k}$.`); },
  () => { const k = choix([2, 3, 4, 5, 10]); return q(`On divise par $${k}$ la distance entre deux astres. Par combien la force de gravitation est-elle multipliée ?`, rep(k * k), "influence", R`La force est multipliée par $${k}^2 = ${k * k}$.`); },
  () => { const k = choix([2, 3, 5, 10]), j = choix([1, 2, 4]); return q(j === 1 ? `La masse de l'un des deux objets est multipliée par $${k}$. Par combien la force de gravitation est-elle multipliée ?` : `La masse d'un objet est multipliée par $${k}$ et celle de l'autre par $${j}$. Par combien la force de gravitation est-elle multipliée ?`, rep(k * j), "influence", j === 1 ? `La force est proportionnelle à chaque masse : elle est multipliée par $${k}$.` : `La force est proportionnelle à chaque masse : $${k} \\times ${j} = ${k * j}$.`); },
  () => { const F = entier(2, 90) * 10, k = choix([2, 10]); return q(`À une certaine distance, deux objets s'attirent avec une force de ${v(F, U.N)}. Quelle est la force si la distance est multipliée par $${k}$ ?`, rep(F / k ** 2, U.N), "influence", R`$\dfrac{${F}}{${k}^2} = ${f(F / k ** 2)}\ \mathrm{N}$.`); },
  qcms("interaction", [
    ["La gravitation est une interaction :", "Deux objets qui ont une masse s'attirent toujours, même sans contact.", "attractive et à distance", "répulsive et à distance", "attractive et de contact"],
    ["La gravitation s'exerce entre :", "C'est pourquoi on l'appelle universelle.", "tous les objets qui ont une masse", "les astres seulement", "les objets aimantés seulement"],
    ["La Terre attire la Lune. La Lune :", "C'est une interaction : les deux forces ont la même valeur.", "attire la Terre avec une force de même valeur", "n'attire pas la Terre", "attire la Terre avec une force plus faible"],
  ]),
  qcms("loi", [
    [`Dans la loi ${LOI}, la lettre $d$ désigne :`, "On mesure la distance entre les centres des deux objets.", "la distance entre les centres des deux objets", "le diamètre du plus gros objet", "la durée"],
    [`Dans la loi ${LOI}, la distance $d$ doit être exprimée en :`, R`Avec $G$ en $\mathrm{N \cdot m^2/kg^2}$, les distances sont en mètres et les masses en kilogrammes.`, "mètres", "kilomètres", "années-lumière"],
    ["Quel savant a énoncé la loi de gravitation universelle ?", "Il l'a publiée en 1687.", "Isaac Newton", "Albert Einstein", "Georg Ohm"],
  ]),
  qcms("representer", [
    ["Les deux flèches représentant les forces de gravitation entre la Terre et la Lune ont :", "Même valeur donc même longueur.", "la même longueur et des sens opposés", "des longueurs différentes", "le même sens"],
    ["La force exercée par la Terre sur la Lune a pour point d'application :", "La force s'applique sur l'objet qui la subit.", "le centre de la Lune", "le centre de la Terre", "le milieu entre la Terre et la Lune"],
    ["La direction de la force de gravitation entre deux astres est :", "Chacun est attiré vers le centre de l'autre.", "la droite passant par leurs centres", "la perpendiculaire à cette droite", "toujours verticale"],
  ]),
  vfs("mouvement", [
    ["La gravitation retient la Lune sur son orbite autour de la Terre.", true, "sans elle, la Lune s'éloignerait en ligne droite."],
    ["Les planètes tournent autour du Soleil grâce à la gravitation.", true, "le Soleil exerce sur elles une force attractive."],
    ["Dans la Station spatiale internationale, la gravitation terrestre est nulle.", false, "elle y vaut encore environ 90 % de sa valeur au sol ; la station tombe sans cesse autour de la Terre."],
    ["Les marées sont dues à l'attraction de la Lune et du Soleil sur les océans.", true, "la Lune a l'effet le plus grand car elle est très proche."],
  ]),
];

const exercices = [
  exo(1, () => { const a = entier(50, 90), b = entier(50, 90), d = choix([1, 2]); return {
    titre: "Deux élèves s'attirent",
    enonce: `Deux élèves de ${v(a, U.kg)} et ${v(b, U.kg)} sont à ${v(d, U.m)} l'un de l'autre. ${LOI} avec ${DG}.`,
    questions: [
      q("Valeur de la force de gravitation :", rep(g(a, b, d), U.N), "calculer", R`$F = ${calcul(a, b, d)}\ \mathrm{N}$.`),
      q("Cette interaction est :", qcmMelange("à distance", "de contact"), "interaction", "Les deux élèves ne se touchent pas."),
      q("Pourquoi ne la ressentent-ils pas ?", qcmMelange("la force est beaucoup trop faible", "la gravitation n'existe qu'entre les astres", "les forces se compensent avec l'air"), "loi", "La gravitation n'est importante que si au moins une des masses est très grande."),
    ] }; }),
  exo(2, () => { const F = g(MT, ML, DTL); return {
    titre: "La Terre et la Lune",
    enonce: R`Données : $m_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$ ; $m_L = 7{,}35 \times 10^{22}\ \mathrm{kg}$ ; distance entre les centres : $384\,000\ \mathrm{km}$ ; ${LOI} avec ${DG}.`,
    questions: [
      q("Distance entre les centres, en m :", rep(DTL, U.m), "calculer", R`$384\,000\ \mathrm{km} = 384\,000 \times 1\,000 = 3{,}84 \times 10^{8}\ \mathrm{m}$.`),
      q("Force exercée par la Terre sur la Lune :", rep(F, U.N), "calculer", R`$F = ${calcul(MT, ML, DTL)}\ \mathrm{N}$.`),
      q("Force exercée par la Lune sur la Terre :", rep(F, U.N), "representer", "Même valeur, sens opposé."),
      q("Cette force a pour effet :", qcmMelange("de maintenir la Lune en orbite autour de la Terre", "d'éloigner la Lune", "de faire tourner la Terre sur elle-même"), "mouvement", "La Lune est retenue par l'attraction terrestre."),
    ] }; }),
  exo(3, () => { const e = choix([1e20, 5e19]), F = g(MT, ML, DTL), i = choix([2, 3]); return {
    titre: "Représenter des forces entre astres",
    enonce: R`La Terre et la Lune s'attirent avec des forces de $2 \times 10^{20}\ \mathrm{N}$. On les représente par des flèches à l'échelle : $1\ \mathrm{cm}$ pour $${f(e)}\ \mathrm{N}$.`,
    questions: [
      q("Longueur de la flèche représentant la force exercée par la Terre sur la Lune :", rep(2e20 / e, U.cm), "representer", R`$\dfrac{2 \times 10^{20}}{${f(e)}} = ${f(2e20 / e)}\ \mathrm{cm}$.`),
      q("Longueur de la flèche représentant la force exercée par la Lune sur la Terre :", rep(2e20 / e, U.cm), "representer", "Les deux forces ont la même valeur."),
      q("La flèche partant du centre de la Lune est dirigée :", qcmMelange("vers la Terre", "à l'opposé de la Terre", "vers le Soleil"), "representer", "La force est attractive."),
      q(`Si la Lune était $${i}$ fois plus loin, la force serait divisée par :`, rep(i * i), "influence", R`$${i}^2 = ${i * i}$.`),
    ] }; }),
  exo(4, () => { const m = entier(3, 9) * 100, h = choix([400, 800, 20200, 35800]), d = RT + h * 1000, F0 = g(MT, m, RT), F = g(MT, m, d); return {
    titre: "Un satellite en orbite",
    enonce: R`Un satellite de ${v(m, U.kg)} tourne autour de la Terre à une altitude de ${v(h, U.km)}. Données : $m_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$ ; rayon de la Terre : $6\,370\ \mathrm{km}$ ; ${LOI} avec ${DG}.`,
    questions: [
      q("Distance entre le satellite et le centre de la Terre, en km :", rep(6370 + h, U.km), "calculer", R`$6\,370 + ${f(h)} = ${f(6370 + h)}\ \mathrm{km}$.`),
      q("Force exercée par la Terre sur le satellite en orbite :", rep(F, U.N), "calculer", R`$d = ${f(d)}\ \mathrm{m}$, donc $F = ${calcul(MT, m, d)}\ \mathrm{N}$.`),
      q("Force exercée par la Terre sur le satellite au sol :", rep(F0, U.N), "calculer", R`$F_0 = ${calcul(MT, m, RT)}\ \mathrm{N}$.`),
      q("Quand le satellite s'éloigne de la Terre, la force de gravitation :", qcmMelange("diminue", "augmente", "ne change pas"), "influence", "La distance est au dénominateur."),
    ] }; }),
  exo(5, () => { const FT = g(MT, ML, DTL), FS = g(MS, ML, DTS); return {
    titre: "La Lune, attirée par la Terre ou par le Soleil ?",
    enonce: R`Données : $m_S = 1{,}99 \times 10^{30}\ \mathrm{kg}$ ; $m_T = 5{,}97 \times 10^{24}\ \mathrm{kg}$ ; $m_L = 7{,}35 \times 10^{22}\ \mathrm{kg}$ ; distance Soleil-Lune : $1{,}5 \times 10^{11}\ \mathrm{m}$ ; distance Terre-Lune : $3{,}84 \times 10^{8}\ \mathrm{m}$ ; ${LOI} avec ${DG}.`,
    questions: [
      q("Force exercée par la Terre sur la Lune :", rep(FT, U.N), "calculer", R`$F_T = ${calcul(MT, ML, DTL)}\ \mathrm{N}$.`),
      q("Force exercée par le Soleil sur la Lune :", rep(FS, U.N), "calculer", R`$F_S = ${calcul(MS, ML, DTS)}\ \mathrm{N}$.`),
      q("Combien de fois la force du Soleil est-elle plus grande que celle de la Terre ?", rep(FS / FT, "", { rel: 0.03 }), "influence", R`$\dfrac{F_S}{F_T} ${eg(FS / FT)}$ : le Soleil attire davantage la Lune que la Terre !`),
      q("La Terre et la Lune restent pourtant ensemble parce que :", qcmMelange("elles tournent toutes les deux autour du Soleil", "le Soleil n'attire pas la Terre", "la Lune est attachée à la Terre"), "mouvement", "Le Soleil attire à la fois la Terre et la Lune, qui parcourent ensemble leur orbite."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
