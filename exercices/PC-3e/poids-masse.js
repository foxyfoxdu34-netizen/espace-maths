// Banque d'exercices interactifs : physique-chimie 3e, Poids et masse.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  masse: cours("Masse et poids", "1. Masse et poids"),
  distinguer: fiche("Distinguer masse et poids", "Distinguer masse et poids dans une phrase"),
  calculer: fiche("Calculer un poids, une masse ou une intensité de pesanteur", "Calculer un poids, une masse ou une intensité de pesanteur"),
  pesanteur: cours("L'intensité de la pesanteur", "3. L'intensité de la pesanteur"),
  graphique: fiche("Déterminer l'intensité de la pesanteur sur un graphique", "Déterminer l'intensité de la pesanteur sur un graphique"),
  impesanteur: cours("Poids, gravitation et impesanteur", "5. Poids, gravitation et impesanteur"),
};
// [lieu, g en N/kg]
const ASTRES = [["sur la Lune", 1.6], ["sur Mars", 3.7], ["sur Vénus", 8.9], ["sur Jupiter", 24.8], ["sur Mercure", 3.7]];

const automatismes = [
  () => { const m = entier(1, 120); return q(R`Quel est le poids, sur Terre, d'un objet de ${v(m, U.kg)} ? ($g = 9{,}8\ \mathrm{N/kg}$)`, rep(m * 9.8, U.N), "calculer", R`$P = m \times g = ${m} \times 9{,}8 = ${f(m * 9.8)}\ \mathrm{N}$.`); },
  () => { const m = entier(50, 950); return q(R`Quel est le poids, sur Terre, d'un objet de ${v(m, U.g)} ? ($g = 9{,}8\ \mathrm{N/kg}$)`, rep(m / 1000 * 9.8, U.N), "calculer", R`On convertit : $${m}\ \mathrm{g} = ${f(m / 1000)}\ \mathrm{kg}$, puis $P = ${f(m / 1000)} \times 9{,}8 ${eg(m / 1000 * 9.8)}\ \mathrm{N}$.`); },
  () => { const m = entier(2, 100); return q(R`Sur Terre ($g = 9{,}8\ \mathrm{N/kg}$), un objet a un poids de ${v(m * 9.8, U.N)}. Quelle est sa masse ?`, rep(m, U.kg), "calculer", R`$m = \dfrac{P}{g} = \dfrac{${f(m * 9.8)}}{9{,}8} = ${m}\ \mathrm{kg}$.`); },
  () => { const m = entier(2, 90), [a, g] = choix(ASTRES); return q(`Une expérience réalisée ${a} montre qu'un objet de ${v(m, U.kg)} y a un poids de ${v(m * g, U.N)}. Quelle est l'intensité de la pesanteur à cet endroit ?`, rep(g, U.Nkg), "calculer", R`$g = \dfrac{P}{m} = \dfrac{${f(m * g)}}{${m}} = ${f(g)}\ \mathrm{N/kg}$.`); },
  () => { const m = entier(2, 100), [a, g] = choix(ASTRES); return q(`Un objet a une masse de ${v(m, U.kg)} sur Terre. Quelle est sa masse ${a} ?`, rep(m, U.kg), "masse", "La masse ne dépend pas du lieu : elle mesure la quantité de matière."); },
  () => { const x = entier(2, 10), g = choix([1.6, 3.7, 9.8]); return q(`Le graphique du poids en fonction de la masse est une droite passant par l'origine et par le point de coordonnées (${v(x, U.kg)} ; ${v(x * g, U.N)}). Quelle est l'intensité de la pesanteur ?`, rep(g, U.Nkg), "graphique", R`$g = \dfrac{P}{m} = \dfrac{${f(x * g)}}{${x}} = ${f(g)}\ \mathrm{N/kg}$.`); },
  () => { const [t, b] = choix([["Un colis a une ... de $12\\ \\mathrm{kg}$.", "masse"], ["Le ... d'un astronaute diminue quand il va sur la Lune.", "poids"], ["Une balance électronique affiche une ... en grammes.", "masse"], ["La Terre exerce sur ce sac un ... de $50\\ \\mathrm{N}$.", "poids"], ["La ... d'un objet est la même partout dans l'Univers.", "masse"]]); return q(`Quel mot complète la phrase : « ${t} »`, qcmMelange(b, b === "masse" ? "poids" : "masse"), "distinguer", b === "masse" ? "La masse s'exprime en kg (ou g) et ne dépend pas du lieu." : "Le poids est une force, en newtons, qui dépend du lieu."); },
  qcms("masse", [
    ["L'unité du poids est :", "Le poids est une force.", "le newton", "le kilogramme", "le newton par kilogramme"],
    ["Avec quel instrument mesure-t-on un poids ?", "Le dynamomètre mesure une force ; la balance donne une masse.", "un dynamomètre", "une éprouvette graduée", "un chronomètre"],
    ["Le poids d'un objet est dirigé :", "Suivant la verticale du lieu, vers le centre de la Terre.", "verticalement, vers le bas", "verticalement, vers le haut", "horizontalement"],
    ["Quelle relation est correcte ?", R`$P$ en $\mathrm{N}$, $m$ en $\mathrm{kg}$, $g$ en $\mathrm{N/kg}$.`, R`$P = m \times g$`, R`$P = \dfrac{m}{g}$`, R`$m = P \times g$`],
  ]),
  qcms("graphique", [
    ["Le graphique du poids en fonction de la masse est :", "Le poids et la masse sont proportionnels.", "une droite passant par l'origine", "une droite horizontale", "une courbe qui descend"],
    ["Sur un même graphique, la droite obtenue sur la Lune est, par rapport à celle de la Terre :", "L'intensité de la pesanteur est plus petite sur la Lune.", "moins pentue", "plus pentue", "confondue"],
  ]),
  vfs("pesanteur", [
    ["Sur Terre, l'intensité de la pesanteur a exactement la même valeur partout.", false, "elle varie un peu avec la latitude et l'altitude."],
    ["Sur la Lune, un objet pèse environ 6 fois moins que sur Terre.", true, R`$\dfrac{9{,}8}{1{,}6} \approx 6$.`],
    ["L'intensité de la pesanteur s'exprime en N/kg.", true, R`car $g = \dfrac{P}{m}$.`],
  ]),
  vfs("impesanteur", [
    ["Dans la Station spatiale internationale, la masse d'un astronaute est nulle.", false, "sa masse ne change pas ; il flotte car il tombe en même temps que la station."],
    ["Près du sol, le poids d'un objet est pratiquement la force de gravitation exercée par la Terre.", true, "les deux valeurs sont quasiment égales."],
    ["Quand on s'éloigne de la Terre, le poids diminue.", true, "la force de gravitation diminue avec la distance."],
  ]),
];

const exercices = [
  exo(1, () => { const m = entier(3, 15); return {
    titre: "Un sac bien rempli",
    enonce: R`Le sac à dos d'un élève a une masse de ${v(m, U.kg)}. Sur Terre, $g = 9{,}8\ \mathrm{N/kg}$.`,
    questions: [
      q("Poids du sac :", rep(m * 9.8, U.N), "calculer", R`$P = ${m} \times 9{,}8 = ${f(m * 9.8)}\ \mathrm{N}$.`),
      q(`L'élève enlève un livre de ${v(800, U.g)}. Nouvelle masse du sac :`, rep(m - 0.8, U.kg), "masse", R`$${m} - 0{,}8 = ${f(m - 0.8)}\ \mathrm{kg}$.`),
      q("Poids du livre enlevé :", rep(7.84, U.N), "calculer", R`$P = 0{,}8 \times 9{,}8 = 7{,}84\ \mathrm{N}$.`),
    ] }; }),
  exo(2, () => { const m = entier(100, 180); return {
    titre: "Un astronaute sur la Lune",
    enonce: R`Avec son équipement, un astronaute a une masse de ${v(m, U.kg)}. $g_{\text{Terre}} = 9{,}8\ \mathrm{N/kg}$ ; $g_{\text{Lune}} = 1{,}6\ \mathrm{N/kg}$.`,
    questions: [
      q("Son poids sur Terre :", rep(m * 9.8, U.N), "calculer", R`$${m} \times 9{,}8 = ${f(m * 9.8)}\ \mathrm{N}$.`),
      q("Sa masse sur la Lune :", rep(m, U.kg), "masse", "La masse ne change pas."),
      q("Son poids sur la Lune :", rep(m * 1.6, U.N), "calculer", R`$${m} \times 1{,}6 = ${f(m * 1.6)}\ \mathrm{N}$.`),
      q("Combien de fois son poids est-il plus petit sur la Lune ?", rep(9.8 / 1.6), "pesanteur", R`$\dfrac{9{,}8}{1{,}6} = 6{,}125$ : environ $6$ fois.`),
    ] }; }),
  exo(3, () => { const g = choix([9.8, 3.7, 1.6]), M = [0.1, 0.2, 0.5]; const lieu = g === 9.8 ? "la Terre" : g === 3.7 ? "Mars" : "la Lune"; return {
    titre: "Exploiter des mesures",
    enonce: `Un robot mesure le poids de plusieurs masses marquées sur un astre : ${M.map((m) => `${v(m, U.kg)} : ${v(m * g, U.N)}`).join(" ; ")}. Intensités de la pesanteur : Terre $9{,}8$ ; Mars $3{,}7$ ; Lune $1{,}6$ (en N/kg).`,
    questions: [
      q("Le poids et la masse sont :", qcmMelange("proportionnels", "égaux", "sans relation"), "graphique", `Le quotient $\\dfrac{P}{m}$ est toujours égal à $${f(g)}$.`),
      q("Intensité de la pesanteur sur cet astre :", rep(g, U.Nkg), "graphique", R`$g = \dfrac{${f(0.5 * g)}}{0{,}5} = ${f(g)}\ \mathrm{N/kg}$.`),
      q("Cet astre est :", qcmMelange(lieu, ...["la Terre", "Mars", "la Lune"].filter((x) => x !== lieu)), "pesanteur", `$${f(g)}\\ \\mathrm{N/kg}$ correspond à : ${lieu}.`),
      q(`Poids d'une masse de ${v(2, U.kg)} sur cet astre :`, rep(2 * g, U.N), "calculer", R`$2 \times ${f(g)} = ${f(2 * g)}\ \mathrm{N}$.`),
    ] }; }),
  exo(4, () => { const M = choix([500, 600, 700]), p = entier(5, 8), mp = choix([60, 70, 75]); const x = M * 9.8; const t = p * mp; return {
    titre: "La limite d'un ascenseur",
    enonce: R`Le câble d'un ascenseur supporte au maximum, en plus de la cabine, un poids de ${v(x, U.N)}. $g = 9{,}8\ \mathrm{N/kg}$. On compte ${v(mp, U.kg)} par personne.`,
    questions: [
      q("Masse maximale que l'on peut transporter :", rep(M, U.kg), "calculer", R`$m = \dfrac{${f(x)}}{9{,}8} = ${M}\ \mathrm{kg}$.`),
      q("Poids d'une personne :", rep(mp * 9.8, U.N), "calculer", R`$${mp} \times 9{,}8 = ${f(mp * 9.8)}\ \mathrm{N}$.`),
      q("Nombre maximal de personnes :", rep(Math.floor(M / mp), "", { abs: 0.01 }), "calculer", R`$\dfrac{${M}}{${mp}} ${eg(M / mp)}$, donc au plus $${Math.floor(M / mp)}$ personnes.`),
      q("Un panneau indique « poids maximal : 500 kg ». Quel mot faudrait-il écrire à la place de « poids » ?", qcmMelange("masse", "force", "volume"), "distinguer", "Une valeur en kilogrammes est une masse."),
    ] }; }),
  exo(5, () => { const m = entier(5, 20), G = 6.67e-11, M = 6.42e23, r = 3.39e6, F = G * M * m / r ** 2; return {
    titre: "Un robot sur Mars",
    enonce: R`Un robot de ${v(m * 10, U.kg)} explore Mars. Données : $G = 6{,}67 \times 10^{-11}\ \mathrm{N \cdot m^2/kg^2}$ ; masse de Mars $6{,}42 \times 10^{23}\ \mathrm{kg}$ ; rayon de Mars $3{,}39 \times 10^{6}\ \mathrm{m}$ ; $F = G \times \dfrac{m_A \times m_B}{d^2}$ ; sur Terre, $g = 9{,}8\ \mathrm{N/kg}$.`,
    questions: [
      q("Force de gravitation exercée par Mars sur le robot :", rep(10 * F, U.N), "impesanteur", R`$F = 6{,}67 \times 10^{-11} \times \dfrac{6{,}42 \times 10^{23} \times ${m * 10}}{(3{,}39 \times 10^{6})^2} ${eg(10 * F)}\ \mathrm{N}$.`),
      q("Cette force est pratiquement égale au poids du robot sur Mars. En déduire l'intensité de la pesanteur sur Mars :", rep(F / m, U.Nkg), "pesanteur", R`$g = \dfrac{P}{m} = \dfrac{${f(10 * F)}}{${m * 10}} ${eg(F / m)}\ \mathrm{N/kg}$.`),
      q("Poids du robot sur Terre :", rep(98 * m, U.N), "calculer", R`$${m * 10} \times 9{,}8 = ${f(98 * m)}\ \mathrm{N}$.`),
      q("Pendant le voyage, moteurs éteints, le robot flotte dans la fusée. Sa masse est :", qcmMelange("inchangée", "nulle", "plus petite"), "impesanteur", "En impesanteur, la masse ne change pas."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
