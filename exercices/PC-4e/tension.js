// Banque d'exercices interactifs : physique-chimie 4e, Tension électrique.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, ent, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  tension: cours("La tension électrique", "1. La tension électrique"),
  mesurer: fiche("Brancher un voltmètre", "Brancher un voltmètre"),
  points: cours("Mesurer une tension", "2. Mesurer une tension"),
  serie: cours("Circuit en série : les tensions s'ajoutent", "3. Circuit en série : les tensions s'ajoutent"),
  derivation: cours("Circuit en dérivation : la même tension", "4. Circuit en dérivation : la même tension"),
  calculer: fiche("Calculer une tension dans un circuit", "Calculer une tension dans un circuit"),
  adapter: cours("Adapter un récepteur au générateur", "5. Adapter un récepteur au générateur"),
  generateur: fiche("Choisir un générateur adapté", "Choisir un générateur adapté"),
};
const mV = R`\mathrm{mV}`, kV = R`\mathrm{kV}`;
const G = [4.5, 6, 9, 12];
const dix = (a, b) => entier(a, b) / 10;

const automatismes = [
  () => { const x = choix([0.2, 0.35, 0.5, 1.2, 1.5, 2.4]); return q(`Convertis ${v(x, U.V)} en millivolts.`, rep(1000 * x, mV), "tension", R`$${f(x)} \times 1\,000 = ${f(1000 * x)}\ \mathrm{mV}$.`); },
  () => { const x = choix([1.5, 20, 63, 90, 225, 400]); return q(`Convertis ${v(x, kV)} en volts.`, rep(1000 * x, U.V), "tension", R`$${f(x)} \times 1\,000 = ${f(1000 * x)}\ \mathrm{V}$.`); },
  () => { const g = choix(G), a = dix(10, 10 * g - 10); return q(`Une pile de ${v(g, U.V)} alimente deux lampes en série. La tension aux bornes de la première est ${v(a, U.V)}. Quelle est la tension aux bornes de la seconde ?`, rep(g - a, U.V), "calculer", R`$U_2 = ${f(g)} - ${f(a)} = ${f(g - a)}\ \mathrm{V}$.`); },
  () => { const a = dix(12, 60), b = dix(12, 60); return q(`Dans un circuit en série, les tensions aux bornes des deux récepteurs sont ${v(a, U.V)} et ${v(b, U.V)}. Quelle est la tension aux bornes du générateur ?`, rep(a + b, U.V, { rel: 0.005 }), "calculer", R`$${f(a)} + ${f(b)} = ${f(a + b)}\ \mathrm{V}$.`); },
  () => { const g = choix(G); return q(`Deux lampes sont en dérivation sur un générateur de ${v(g, U.V)}. Quelle est la tension aux bornes de chacune ?`, rep(g, U.V), "calculer", "En dérivation, les tensions sont égales."); },
  () => { const n = entier(2, 6), u = choix([1.5, 2, 3]); return q(`$${n}$ lampes identiques en série sont alimentées par ${v(n * u, U.V)}. Quelle est la tension aux bornes de chaque lampe ?`, rep(u, U.V), "calculer", R`$${f(n * u)} \div ${n} = ${f(u)}\ \mathrm{V}$.`); },
  () => { const n = entier(2, 8); return q(`Combien de piles de ${v(1.5, U.V)} faut-il placer en série pour obtenir ${v(1.5 * n, U.V)} ?`, ent(n), "generateur", R`$${f(1.5 * n)} \div 1{,}5 = ${n}$.`); },
  () => { const [n, g, r] = choix([[6, 6, 0], [6, 1.5, 1], [6, 12, 2], [12, 12, 0], [12, 4.5, 1], [3.5, 9, 2], [3.5, 1.5, 1]]), T = ["normalement", "faiblement (sous-tension)", "trop fort, puis elle grille (surtension)"]; return q(`Une lampe marquée ${v(n, U.V)} est branchée sur un générateur de ${v(g, U.V)}. Elle brille :`, qcmMelange(T[r], ...T.filter((_, i) => i !== r)), "adapter", R`On compare $${f(g)}\ \mathrm{V}$ à la tension nominale, $${f(n)}\ \mathrm{V}$.`); },
  qcms("mesurer", [
    ["La tension se mesure avec :", "Son symbole est un V dans un cercle.", "un voltmètre", "un ampèremètre", "un ohmmètre"],
    ["Un voltmètre se branche :", "On relie ses bornes à celles du dipôle, sans ouvrir le circuit.", "en dérivation", "en série"],
    [R`On lit $3{,}6\ \mathrm{V}$. Le meilleur calibre est :`, "C'est le plus petit calibre supérieur à la valeur lue.", R`$20\ \mathrm{V}$`, R`$2\ \mathrm{V}$`, R`$200\ \mathrm{V}$`],
    ["L'unité de tension est :", "Du nom d'Alessandro Volta.", "le volt", "l'ampère", "le watt"],
  ]),
  vfs("points", [
    ["La tension aux bornes d'une pile qui n'est branchée à rien est nulle.", false, "elle existe même sans courant."],
    ["La tension aux bornes d'un interrupteur fermé est presque nulle.", true, "il se comporte comme un fil."],
    ["Dans un circuit à une boucle, la tension aux bornes d'un interrupteur ouvert est celle du générateur.", true, "c'est là que le circuit est coupé."],
    ["Il peut y avoir une tension sans courant.", true, "par exemple aux bornes d'une pile seule."],
  ]),
  qcms("adapter", [
    ["La tension d'une prise de courant en France est :", "Elle est mortelle.", R`$230\ \mathrm{V}$`, R`$24\ \mathrm{V}$`, R`$12\ \mathrm{V}$`],
    ["Une tension devient dangereuse pour le corps humain à partir d'environ :", "Le danger augmente encore si la peau est mouillée.", R`$24\ \mathrm{V}$`, R`$2\ \mathrm{V}$`, R`$400\ \mathrm{V}$`],
    ["La tension nominale d'une lampe est :", "Elle est inscrite sur le culot.", "celle pour laquelle elle fonctionne normalement", "la plus petite tension qui l'allume", "celle qui la fait griller"],
  ]),
];

const exercices = [
  exo(1, () => { const g = choix(G), a = dix(10, 10 * g - 10); return {
    titre: "Deux lampes en série",
    enonce: R`Un générateur de ${v(g, U.V)} alimente deux lampes $L_1$ et $L_2$ en série. On mesure $U_1 = ${f(a)}\ \mathrm{V}$.`,
    questions: [
      q("Le voltmètre qui mesure $U_1$ est branché :", qcmMelange("en dérivation aux bornes de $L_1$", "en série avec $L_1$"), "mesurer", "Un voltmètre se branche toujours en dérivation."),
      q("Tension $U_2$ :", rep(g - a, U.V), "calculer", R`$${f(g)} - ${f(a)} = ${f(g - a)}\ \mathrm{V}$.`),
      q("La loi utilisée est :", qcmMelange("l'additivité des tensions", "l'unicité des tensions", "l'additivité des intensités"), "serie", "En série, les tensions s'ajoutent."),
    ] }; }),
  exo(2, () => { const g = choix([3, 4.5, 6, 9]), n = g / 1.5; return {
    titre: "Alimenter un jouet",
    enonce: `Un jouet fonctionne normalement avec ${v(g, U.V)}. On dispose de piles de ${v(1.5, U.V)}.`,
    questions: [
      q("Nombre de piles à placer en série, dans le même sens :", ent(n), "generateur", R`$${f(g)} \div 1{,}5 = ${n}$.`),
      q("Avec une pile de moins, le jouet est :", qcmMelange("en sous-tension", "en surtension", "alimenté normalement"), "adapter", R`Il ne reçoit que $${f(g - 1.5)}\ \mathrm{V}$.`),
      q(`Avec un générateur de ${v(24, U.V)}, le jouet risque :`, qcmMelange("d'être abîmé", "de mal fonctionner car la tension est trop faible", "de ne rien subir"), "adapter", "Il est en forte surtension."),
    ] }; }),
  exo(3, () => { const n = choix([10, 20, 23, 46]); return {
    titre: "Une guirlande",
    enonce: `Une guirlande comporte $${n}$ lampes identiques en série, alimentées par ${v(230, U.V)}.`,
    questions: [
      q("Tension aux bornes de chaque lampe :", rep(230 / n, U.V), "calculer", R`$230 \div ${n} = ${f(230 / n)}\ \mathrm{V}$.`),
      q("Une lampe grille. Les autres :", qcmMelange("s'éteignent", "restent allumées"), "serie", "Il n'y a qu'une boucle, elle est ouverte."),
      q("On branche maintenant des lampes en dérivation sur la prise. Tension aux bornes de chacune :", rep(230, U.V), "derivation", "Loi d'unicité des tensions."),
      q("L'avantage des lampes en dérivation est :", qcmMelange("si l'une grille, les autres restent allumées", "elles consomment toujours moins", "elles n'ont pas besoin de générateur"), "derivation", "Les branches sont indépendantes."),
    ] }; }),
  exo(4, () => { const g = choix([6, 9, 12]), [p, a] = choix([["la lampe", "le moteur"], ["le moteur", "la lampe"]]); return {
    titre: "Chercher la panne",
    enonce: `Une pile de ${v(g, U.V)}, un interrupteur fermé, une lampe et un moteur sont en série. Rien ne fonctionne. On mesure : interrupteur ${v(0, U.V)}, ${a} ${v(0, U.V)}, ${p} ${v(g, U.V)}, pile ${v(g, U.V)}.`,
    questions: [
      q("La pile est-elle usée ?", qcmMelange("non", "oui"), "points", R`On mesure bien $${g}\ \mathrm{V}$ à ses bornes.`),
      q("Le dipôle en panne est :", qcmMelange(p, a, "l'interrupteur"), "points", "La tension du générateur se retrouve aux bornes de l'endroit où le circuit est coupé."),
      q("L'intensité dans le circuit est :", qcmMelange("nulle", "très grande", "normale"), "points", "Le circuit est coupé."),
      q("Somme des tensions aux bornes de l'interrupteur, de la lampe et du moteur :", rep(g, U.V), "serie", "Elle est égale à la tension de la pile : la loi d'additivité reste vraie."),
    ] }; }),
  exo(5, () => { const g = choix([6, 9, 12]), a = dix(15, 10 * g - 15); return {
    titre: "Un circuit à deux branches",
    enonce: R`Un générateur de ${v(g, U.V)} alimente deux branches en dérivation. La première contient $L_1$ seule. La seconde contient $L_2$ et $L_3$ en série. On mesure $U_2 = ${f(a)}\ \mathrm{V}$.`,
    questions: [
      q("Tension aux bornes de $L_1$ :", rep(g, U.V), "derivation", "$L_1$ est en dérivation avec le générateur."),
      q("Tension aux bornes de l'ensemble formé par $L_2$ et $L_3$ :", rep(g, U.V), "derivation", "Cette branche est aussi en dérivation avec le générateur."),
      q("Tension $U_3$ :", rep(g - a, U.V), "calculer", R`$${g} - ${f(a)} = ${f(g - a)}\ \mathrm{V}$.`),
      q("On dévisse $L_2$. La lampe $L_3$ :", qcmMelange("s'éteint", "brille plus", "brille comme avant"), "serie", "Elle est en série avec $L_2$."),
      q("On dévisse $L_2$. La lampe $L_1$ :", qcmMelange("brille comme avant", "s'éteint", "grille"), "derivation", "La tension à ses bornes n'a pas changé."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
