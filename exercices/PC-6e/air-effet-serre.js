// Banque d'exercices interactifs : physique-chimie 6e, L'air et l'effet de serre.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  composition: cours("L'air est un mélange", "1. L'air est un mélange"),
  matiere: cours("L'air a un volume et une masse", "2. L'air occupe de la place"),
  serre: cours("L'effet de serre", "3. L'effet de serre"),
  gaz: cours("Les gaz à effet de serre", "4. Les gaz à effet de serre"),
  climat: cours("Le réchauffement climatique", "5. Le réchauffement climatique"),
  dioxygene: fiche("Calculer un volume de dioxygène", "Calculer un volume de dioxygène"),
  meteo: fiche("Distinguer météo et climat", "Distinguer météo et climat"),
};
const METEO = { "de la météo": ["Il pleuvra demain à Lyon", "Un orage a éclaté hier soir à Nice", "Il fait froid ce matin", "Le vent souffle fort cet après-midi à Brest"], "du climat": ["Les étés sont chauds et secs autour de la Méditerranée", "La température moyenne de la Terre augmente depuis 1900", "Il pleut beaucoup toute l'année près de l'équateur"] };

const automatismes = [
  tri("gaz", (x) => `${x} : est-ce un gaz à effet de serre ?`, { oui: ["Le dioxyde de carbone", "Le méthane", "La vapeur d'eau"], non: ["Le diazote", "Le dioxygène"] }, (x, c) => (c === "oui" ? "Ce gaz retient une partie de la chaleur de la Terre." : "C'est un gaz de l'air, mais pas un gaz à effet de serre.")),
  tri("meteo", (x) => `« ${x}. » Cette phrase parle :`, METEO, (x, c) => (c === "du climat" ? "On parle d'une longue période." : "On parle du temps qu'il fait un jour donné, dans un lieu.")),
  () => { const k = entier(2, 9); return q(`Quel volume de dioxygène contiennent ${v(100 * k, U.L)} d'air ? (21 L pour 100 L d'air)`, rep(21 * k, U.L), "dioxygene", R`$${k} \times 21 = ${21 * k}\ \mathrm{L}$.`); },
  () => { const k = entier(2, 9); return q(`Quel volume de diazote contiennent ${v(100 * k, U.L)} d'air ? (78 L pour 100 L d'air)`, rep(78 * k, U.L), "composition", R`$${k} \times 78 = ${78 * k}\ \mathrm{L}$.`); },
  () => { const x = choix([5, 10, 20, 50, 100, 200]); return q(`${v(1, U.L)} d'air a une masse de ${v(1.2, U.g)}. Quelle est la masse de ${v(x, U.L)} d'air ?`, rep(1.2 * x, U.g), "matiere", R`$${x} \times 1{,}2 = ${f(1.2 * x)}\ \mathrm{g}$.`); },
  () => { const a = entier(4, 30), g = choix([120, 150, 200]); return q(`Une voiture rejette ${v(g, U.g)} de dioxyde de carbone par kilomètre. Quelle masse rejette-t-elle en ${v(a, U.km)} ?`, rep(a * g, U.g, { rel: 0.005 }), "gaz", R`$${a} \times ${g} = ${f(a * g)}\ \mathrm{g}$.`); },
  qcms("composition", [
    ["Le gaz le plus abondant dans l'air est :", "Il représente environ 78 % de l'air.", "le diazote", "le dioxygène", "le dioxyde de carbone"],
    ["La part de dioxygène dans l'air est d'environ :", "C'est environ un cinquième de l'air.", R`$21\ \%$`, R`$78\ \%$`, R`$50\ \%$`],
    ["Le gaz de l'air indispensable à notre respiration est :", "Notre corps en a besoin en permanence.", "le dioxygène", "le diazote", "l'argon"],
  ]),
  qcms("climat", [
    ["Depuis 150 ans, la température moyenne de la Terre a augmenté :", "L'effet de serre est renforcé par les activités humaines.", "de plus de 1 °C", "de 20 °C", "de 100 °C"],
    ["Pour rejeter moins de gaz à effet de serre, on peut :", "Un vélo qui roule ne rejette pas de dioxyde de carbone.", "prendre le vélo", "laisser les lampes allumées", "augmenter le chauffage"],
    ["Quelle est une conséquence du réchauffement climatique ?", "L'eau des glaciers rejoint la mer.", "les glaciers fondent", "le Soleil se rapproche", "les nuits raccourcissent partout"],
  ]),
  vfs("serre", [
    ["L'effet de serre est un phénomène naturel.", true, "il existait avant l'être humain."],
    ["Sans effet de serre, la Terre serait beaucoup plus froide.", true, "la température moyenne serait d'environ −18 °C."],
    ["Les activités humaines renforcent l'effet de serre.", true, "elles ajoutent des gaz à effet de serre dans l'air."],
  ]),
  vfs("matiere", [
    ["Un verre « vide » contient de l'air.", true, "l'air occupe toute la place."],
    ["L'air n'a pas de masse.", false, "un litre d'air a une masse d'environ 1,2 g."],
  ]),
];

const exercices = [
  exo(1, () => { const m = entier(400, 600), d = choix([2, 4, 6]); return {
    titre: "Peser l'air d'un ballon",
    enonce: `Un ballon a une masse de ${v(m, U.g)}. On ajoute de l'air avec une pompe : la balance indique ${v(m + d, U.g)}.`,
    questions: [
      q("Masse d'air ajoutée :", rep(d, U.g), "matiere", R`$${m + d} - ${m} = ${d}\ \mathrm{g}$.`),
      q("Cette expérience montre que l'air :", qcmMelange("a une masse", "est un liquide", "est un corps pur"), "matiere", "La masse augmente quand on ajoute de l'air."),
    ] }; }),
  exo(2, () => { const k = entier(15, 30) / 10 * 100; return {
    titre: "L'air de la classe",
    enonce: `Une salle contient ${v(k, U.m3)} d'air. Dans ${v(100, U.m3)} d'air, il y a ${v(21, U.m3)} de dioxygène et ${v(78, U.m3)} de diazote.`,
    questions: [
      q("Volume de dioxygène :", rep(0.21 * k, U.m3), "dioxygene", R`$${f(k / 100)} \times 21 = ${f(0.21 * k)}\ \mathrm{m^3}$.`),
      q("Volume de diazote :", rep(0.78 * k, U.m3), "composition", R`$${f(k / 100)} \times 78 = ${f(0.78 * k)}\ \mathrm{m^3}$.`),
      q("En respirant, les élèves rejettent dans l'air :", qcmMelange("du dioxyde de carbone", "du dioxygène pur", "du méthane"), "composition", "Il faut aérer pour renouveler l'air."),
    ] }; }),
  exo(3, () => { const d = entier(2, 8), g = choix([150, 200]), n = choix([100, 140]); return {
    titre: "Aller au collège",
    enonce: `Une voiture rejette ${v(g, U.g)} de dioxyde de carbone par kilomètre. Le collège est à ${v(d, U.km)}. On fait un aller et un retour par jour.`,
    questions: [
      q("Distance parcourue par jour :", rep(2 * d, U.km), "climat", R`$2 \times ${d} = ${2 * d}\ \mathrm{km}$.`),
      q("Masse de dioxyde de carbone rejetée par jour :", rep(2 * d * g, U.g, { rel: 0.005 }), "gaz", R`$${2 * d} \times ${g} = ${f(2 * d * g)}\ \mathrm{g}$.`),
      q(`Masse rejetée en ${n} jours, en kilogrammes :`, rep(2 * d * g * n / 1000, U.kg, { rel: 0.01 }), "gaz", R`$${n} \times ${f(2 * d * g)} = ${f(2 * d * g * n)}\ \mathrm{g}$, soit $${f(2 * d * g * n / 1000)}\ \mathrm{kg}$.`),
      q("Le trajet le moins polluant se fait :", qcmMelange("à vélo", "en voiture, seul", "en scooter à essence"), "climat", "Le vélo ne brûle pas de carburant."),
    ] }; }),
  exo(4, () => { const [a, b, c, d] = [285, 317, 354, 414]; const [y1, x1, y2, x2] = choix([[1850, a, 1960, b], [1960, b, 1990, c], [1990, c, 2020, d], [1960, b, 2020, d]]); return {
    titre: "Des données sur le climat",
    enonce: `Quantité de dioxyde de carbone dans l'air, en parties par million (ppm) : ${a} en 1850 ; ${b} en 1960 ; ${c} en 1990 ; ${d} en 2020.`,
    questions: [
      q(`Hausse entre ${y1} et ${y2}, en ppm :`, rep(x2 - x1), "climat", R`$${x2} - ${x1} = ${x2 - x1}$ ppm.`),
      q("La hausse a été la plus rapide :", qcmMelange("entre 1990 et 2020", "entre 1850 et 1960"), "climat", "Elle est de 60 ppm en 30 ans, contre 32 ppm en 110 ans."),
      q("La cause principale de cette hausse est :", qcmMelange("la combustion du charbon, du pétrole et du gaz", "la respiration des poissons", "la rotation de la Terre"), "gaz", "Les énergies fossiles rejettent du dioxyde de carbone en brûlant."),
      q("Conséquence de cette hausse :", qcmMelange("l'effet de serre augmente", "l'effet de serre diminue", "il n'y a plus de dioxygène"), "serre", "L'air retient davantage de chaleur."),
    ] }; }),
  exo(5, () => { const t = choix([20, 21, 22]), e = choix([1, 2]), g = entier(10, 20) * 100; return {
    titre: "Une maison plus sobre",
    enonce: `Une maison rejette ${v(g, U.kg)} de dioxyde de carbone par an pour le chauffage, réglé à ${v(t, U.C)}. Baisser le chauffage de ${v(1, U.C)} évite ${v(7, U.kg)} de rejets pour ${v(100, U.kg)} rejetés.`,
    questions: [
      q(`Le réglage passe à ${v(t - 1, U.C)}. Masse évitée en un an :`, rep(0.07 * g, U.kg), "climat", R`$${g / 100} \times 7 = ${f(0.07 * g)}\ \mathrm{kg}$.`),
      q("Masse encore rejetée en un an :", rep(0.93 * g, U.kg, { rel: 0.01 }), "climat", R`$${f(g)} - ${f(0.07 * g)} = ${f(0.93 * g)}\ \mathrm{kg}$.`),
      q(`Masse évitée en ${10 * e} ans :`, rep(0.7 * e * g, U.kg), "climat", R`$${10 * e} \times ${f(0.07 * g)} = ${f(0.7 * e * g)}\ \mathrm{kg}$.`),
      q("Le dioxyde de carbone rejeté est :", qcmMelange("un gaz à effet de serre", "le gaz le plus abondant de l'air", "un liquide"), "gaz", "Il retient une partie de la chaleur de la Terre."),
      q("« Il a gelé hier, donc le climat ne se réchauffe pas. » Cette phrase confond :", qcmMelange("la météo et le climat", "le diazote et le dioxygène", "la masse et le volume"), "meteo", "Une seule journée, c'est de la météo."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
