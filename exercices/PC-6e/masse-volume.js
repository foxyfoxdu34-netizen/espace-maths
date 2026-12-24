// Banque d'exercices interactifs : physique-chimie 6e, Mesurer une masse et un volume.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  masse: cours("La masse", "1. La masse"),
  volume: cours("Le volume", "2. Le volume"),
  solide: cours("Mesurer le volume d'un solide", "4. Mesurer le volume d'un solide"),
  convertir: fiche("Convertir une masse ou un volume", "Convertir une masse ou un volume"),
  lire: fiche("Lire une éprouvette graduée", "Lire une éprouvette graduée"),
  gaz: fiche("Mesurer le volume d'un gaz", "Mesurer le volume d'un gaz"),
};
// [grande unité, petite unité, rapport, valeurs dans la grande unité]
const CONV = [[U.kg, U.g, 1000, [0.25, 0.8, 1.5, 3, 12]], [U.t, U.kg, 1000, [0.5, 2, 3.5, 7]], [U.g, U.mg, 1000, [0.5, 2, 4.5]], [U.q, U.kg, 100, [3, 8, 2.5]], [U.L, U.mL, 1000, [0.25, 0.75, 1.5, 2, 5]], [U.L, U.cL, 100, [0.5, 1.5, 2]], [U.cL, U.mL, 10, [5, 25, 33, 75]], [U.dm3, U.L, 1, [2, 5, 12]], [U.cm3, U.mL, 1, [15, 40, 250]]];

const automatismes = [
  () => { const [a, b, k, xs] = choix(CONV), x = choix(xs); return q(`Convertis ${v(x, a)} en $${b}$.`, rep(x * k, b, { rel: 0.005 }), "convertir", k === 1 ? R`$1\ ${a} = 1\ ${b}$ : la valeur ne change pas.` : R`$${f(x)} \times ${f(k)} = ${f(x * k)}\ ${b}$.`); },
  () => { const [a, b, k, xs] = choix(CONV.filter((c) => c[2] > 1)), x = choix(xs); return q(`Convertis ${v(x * k, b)} en $${a}$.`, rep(x, a, { rel: 0.005 }), "convertir", R`$${f(x * k)} \div ${f(k)} = ${f(x)}\ ${a}$.`); },
  tri("volume", (x) => `${x} : pour mesurer quelle grandeur ?`, { "une masse": ["Le gramme", "La balance", "La tonne", "Le quintal"], "un volume": ["Le litre", "L'éprouvette graduée", "Le centimètre cube", "Le millilitre"] }),
  () => { const a = entier(4, 9) * 10, d = entier(3, 25); return q(`Une éprouvette contient ${v(a, U.mL)} d'eau. On y plonge un caillou : le niveau monte à ${v(a + d, U.mL)}. Quel est le volume du caillou ?`, rep(d, U.mL), "solide", R`$${a + d} - ${a} = ${d}\ \mathrm{mL}$.`); },
  () => { const t = choix([100, 250, 500]), r = entier(2, 8) * t / 10; return q(`Une éprouvette de ${v(t, U.mL)} était pleine d'eau et retournée. On y fait arriver un gaz. Il reste ${v(r, U.mL)} d'eau. Quel est le volume du gaz ?`, rep(t - r, U.mL), "gaz", R`$${t} - ${r} = ${t - r}\ \mathrm{mL}$.`); },
  () => { const s = entier(20, 70) * 10, m = entier(10, 40) * 10; return q(`Un bol vide a une masse de ${v(s, U.g)}. Rempli de riz, il a une masse de ${v(s + m, U.g)}. Quelle est la masse du riz ?`, rep(m, U.g, { rel: 0.01 }), "masse", R`$${s + m} - ${s} = ${m}\ \mathrm{g}$.`); },
  () => { const [e, n] = choix([[10, 5], [10, 10], [20, 10], [50, 5], [100, 10]]); return q(`Entre deux nombres d'une éprouvette, il y a un écart de ${v(e, U.mL)} et ${n} intervalles. Combien vaut un intervalle ?`, rep(e / n, U.mL), "lire", R`$${e} \div ${n} = ${e / n}\ \mathrm{mL}$.`); },
  qcms("masse", [
    ["La masse d'une pomme est d'environ :", "Une pomme pèse bien moins d'un kilogramme.", R`$150\ \mathrm{g}$`, R`$150\ \mathrm{kg}$`, R`$150\ \mathrm{mg}$`],
    ["La touche « tare » d'une balance sert à :", "On enlève ainsi la masse du récipient.", "remettre l'affichage à zéro", "éteindre la balance", "changer d'unité"],
  ]),
  qcms("lire", [
    ["Pour lire le volume d'eau dans une éprouvette, on place l'œil :", "On évite ainsi une erreur de lecture.", "en face du bas du creux", "au-dessus de l'éprouvette", "en dessous de la table"],
  ]),
  vfs("gaz", [
    ["Un gaz occupe de la place.", true, "c'est de la matière, il peut chasser l'eau d'une éprouvette."],
    ["Pour recueillir un gaz, l'éprouvette retournée doit être vide au départ.", false, "elle doit être remplie d'eau, sinon on compterait l'air déjà présent."],
  ]),
  vfs("solide", [
    ["On peut mesurer le volume d'un sucre en le plongeant dans l'eau.", false, "le sucre se dissout dans l'eau."],
    ["Le solide doit être entièrement sous l'eau.", true, "sinon, on ne mesure qu'une partie de son volume."],
  ]),
];

const exercices = [
  exo(1, () => { const a = choix([1.5, 2, 2.5, 4]), b = choix([250, 500, 750]); return {
    titre: "La liste de courses",
    enonce: `Un panier contient ${v(a, U.kg)} de pommes de terre et une bouteille de ${v(b, U.mL)} d'huile.`,
    questions: [
      q("Masse des pommes de terre, en grammes :", rep(a * 1000, U.g, { rel: 0.005 }), "convertir", R`$${f(a)} \times 1\,000 = ${f(a * 1000)}\ \mathrm{g}$.`),
      q("Volume d'huile, en litres :", rep(b / 1000, U.L, { rel: 0.005 }), "convertir", R`$${b} \div 1\,000 = ${f(b / 1000)}\ \mathrm{L}$.`),
      q("Volume d'huile, en centimètres cubes :", rep(b, U.cm3, { rel: 0.005 }), "volume", R`$1\ \mathrm{mL} = 1\ \mathrm{cm^3}$.`),
    ] }; }),
  exo(2, () => { const s = entier(30, 60) * 10, m = entier(10, 35) * 10; return {
    titre: "Peser la farine",
    enonce: `Un saladier vide a une masse de ${v(s, U.g)}. Une recette demande ${v(m, U.g)} de farine.`,
    questions: [
      q("Sans la touche « tare », la balance doit indiquer :", rep(s + m, U.g, { rel: 0.005 }), "masse", R`$${s} + ${m} = ${s + m}\ \mathrm{g}$.`),
      q("Avec « tare » appuyée quand le saladier est vide, elle doit indiquer :", rep(m, U.g, { rel: 0.005 }), "masse", "La balance ne compte plus le saladier."),
      q("Masse de farine en kilogrammes :", rep(m / 1000, U.kg, { rel: 0.005 }), "convertir", R`$${m} \div 1\,000 = ${f(m / 1000)}\ \mathrm{kg}$.`),
    ] }; }),
  exo(3, () => { const n = choix([5, 10, 20]), V = choix([2, 3, 4]), a = entier(5, 9) * 10; return {
    titre: "Des billes identiques",
    enonce: `On plonge ${n} billes identiques dans ${v(a, U.mL)} d'eau. Le niveau monte à ${v(a + n * V, U.mL)}.`,
    questions: [
      q("Volume de toutes les billes :", rep(n * V, U.mL), "solide", R`$${a + n * V} - ${a} = ${n * V}\ \mathrm{mL}$.`),
      q("Volume d'une bille :", rep(V, U.mL), "solide", R`$${n * V} \div ${n} = ${V}\ \mathrm{mL}$.`),
      q("Volume d'une bille, en centimètres cubes :", rep(V, U.cm3), "volume", R`$1\ \mathrm{mL} = 1\ \mathrm{cm^3}$.`),
      q("Pourquoi utiliser plusieurs billes ?", qcmMelange("la mesure est plus précise", "les billes flottent mieux", "l'eau est plus froide"), "solide", "Une petite erreur est partagée entre toutes les billes."),
    ] }; }),
  exo(4, () => { const t = choix([4, 5, 6]), r = entier(15, 28) / 10, x = Math.round((t - r) * 10) / 10; return {
    titre: "L'air des poumons",
    enonce: `Une bouteille de ${v(t, U.L)} remplie d'eau est retournée dans une bassine. Un élève y souffle à fond. Il reste ${v(r, U.L)} d'eau.`,
    questions: [
      q("L'eau est sortie de la bouteille parce que :", qcmMelange("l'air a pris sa place", "l'eau s'est évaporée", "l'eau est devenue de l'air"), "gaz", "L'air occupe un volume : il chasse l'eau."),
      q("Volume d'air soufflé :", rep(x, U.L), "gaz", R`$${t} - ${f(r)} = ${f(x)}\ \mathrm{L}$.`),
      q("Ce volume en millilitres :", rep(Math.round(x * 1000), U.mL), "convertir", R`$${f(x)} \times 1\,000 = ${f(Math.round(x * 1000))}\ \mathrm{mL}$.`),
      q("S'il restait de l'air dans la bouteille au départ, le volume mesuré serait :", qcmMelange("trop grand", "trop petit", "exact"), "gaz", "On compterait l'air déjà présent."),
    ] }; }),
  exo(5, () => { const g = choix([0.05, 0.1]), n = choix([20, 30, 60]), h = 60 * n * g; return {
    titre: "Le robinet qui fuit",
    enonce: `On recueille $100$ gouttes d'un robinet : elles occupent ${v(100 * g, U.mL)}. Le robinet perd ${n} gouttes par minute.`,
    questions: [
      q("Volume d'une goutte :", rep(g, U.mL), "lire", R`$${f(100 * g)} \div 100 = ${f(g)}\ \mathrm{mL}$.`),
      q("Nombre de gouttes perdues en une heure :", rep(60 * n), "convertir", R`$60 \times ${n} = ${f(60 * n)}$ gouttes.`),
      q("Volume perdu en une heure :", rep(h, U.mL), "volume", R`$${f(60 * n)} \times ${f(g)} = ${f(h)}\ \mathrm{mL}$.`),
      q("Volume perdu en un jour, en litres :", rep(24 * h / 1000, U.L), "convertir", R`$24 \times ${f(h)} = ${f(24 * h)}\ \mathrm{mL}$, soit $${f(24 * h / 1000)}\ \mathrm{L}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
