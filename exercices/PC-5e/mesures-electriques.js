// Banque d'exercices interactifs : physique-chimie 5e, Premières mesures : intensité et tension.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, ent, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  grandeurs: cours("L'intensité et la tension", "1. L'intensité et la tension"),
  intensite: cours("Mesurer une intensité", "2. Mesurer une intensité"),
  ampere: fiche("Brancher un multimètre en ampèremètre", "Brancher un multimètre en ampèremètre"),
  tension: cours("Mesurer une tension", "3. Mesurer une tension"),
  volt: fiche("Brancher un multimètre en voltmètre", "Brancher un multimètre en voltmètre"),
  adapter: cours("Adapter la lampe à la pile", "4. Adapter la lampe à la pile"),
  piles: fiche("Choisir le nombre de piles", "Choisir le nombre de piles"),
  danger: cours("Associer des piles", "5. Associer des piles"),
};
const ECLAT = ["normalement", "très peu", "trop fort, puis elle grille"];
// [tension nominale, tension de la pile, indice dans ECLAT]
const LAMPES = [[4, 4.5, 0], [6, 6, 0], [6, 1.5, 1], [12, 4.5, 1], [3.5, 12, 2], [1.5, 9, 2], [12, 12, 0]];

const automatismes = [
  tri("grandeurs", (x) => `${x} concerne :`, { "l'intensité": ["L'ampère", "L'ampèremètre", "Un branchement de l'appareil en série"], "la tension": ["Le volt", "Le voltmètre", "Un branchement de l'appareil en dérivation"] }),
  () => { const x = choix([0.05, 0.12, 0.2, 0.35, 0.5, 1.2, 2]); return q(`Convertis ${v(x, U.A)} en milliampères.`, rep(1000 * x, U.mA), "intensite", R`$${f(x)} \times 1\,000 = ${f(1000 * x)}\ \mathrm{mA}$.`); },
  () => { const x = entier(4, 95) * 10; return q(`Convertis ${v(x, U.mA)} en ampères.`, rep(x / 1000, U.A), "intensite", R`$${x} \div 1\,000 = ${f(x / 1000)}\ \mathrm{A}$.`); },
  () => { const x = entier(8, 45) * 10; return q(`Dans un circuit en série, l'intensité avant la lampe est ${v(x, U.mA)}. Quelle est l'intensité après la lampe ?`, rep(x, U.mA), "intensite", "En série, l'intensité est la même partout."); },
  () => { const n = entier(2, 8); return q(`On place $${n}$ piles de ${v(1.5, U.V)} en série, dans le même sens. Quelle tension obtient-on ?`, rep(1.5 * n, U.V), "danger", R`$${n} \times 1{,}5 = ${f(1.5 * n)}\ \mathrm{V}$.`); },
  () => { const n = entier(2, 8); return q(`Combien de piles de ${v(1.5, U.V)} faut-il en série pour alimenter un appareil de ${v(1.5 * n, U.V)} ?`, ent(n), "piles", R`$${f(1.5 * n)} \div 1{,}5 = ${n}$.`); },
  () => { const [n, p, k] = choix(LAMPES); return q(`Une lampe marquée ${v(n, U.V)} est branchée sur ${v(p, U.V)}. Elle brille :`, qcmMelange(ECLAT[k], ...ECLAT), "adapter", R`On compare la tension reçue, $${f(p)}\ \mathrm{V}$, à la tension nominale, $${f(n)}\ \mathrm{V}$.`); },
  qcms("ampere", [
    ["Pour mesurer une intensité, on doit :", "Le courant doit traverser l'appareil.", "ouvrir le circuit et insérer l'appareil en série", "brancher l'appareil aux deux bornes de la pile", "éteindre la lampe"],
    ["On commence toujours par le calibre :", "Cela évite d'abîmer l'appareil.", "le plus grand", "le plus petit", "du milieu"],
    ["Un ampèremètre affiche un signe moins. Il faut :", "Le courant entre par la borne COM.", "inverser les fils sur l'appareil", "changer la pile", "changer la lampe"],
  ]),
  qcms("volt", [
    ["Pour mesurer la tension aux bornes d'une lampe, on relie le voltmètre :", "Il est alors en dérivation.", "aux deux bornes de la lampe", "à une seule borne de la lampe", "en série avec la lampe"],
    ["Les bornes à utiliser pour mesurer une tension sont :", "A et mA servent à mesurer une intensité.", "V et COM", "A et COM", "mA et V"],
  ]),
  vfs("tension", [
    ["Une pile seule, sans circuit, a une tension à ses bornes.", true, "le voltmètre l'affiche, même sans courant dans une lampe."],
    ["Un voltmètre se branche en série.", false, "il se branche en dérivation."],
    ["La tension d'une pile ronde neuve est d'environ 1,5 V.", true, "cette valeur est écrite sur la pile."],
  ]),
  vfs("danger", [
    ["La tension d'une prise de courant est mortelle.", true, "elle vaut 230 V."],
    ["Dans une télécommande, le sens des piles n'a pas d'importance.", false, "les tensions s'ajoutent seulement si les piles sont dans le même sens."],
  ]),
];

const exercices = [
  exo(1, () => { const x = entier(10, 40) * 10; return {
    titre: "Une seule boucle",
    enonce: `Un circuit en série contient une pile, un moteur et une lampe. Entre la pile et le moteur, on mesure ${v(x, U.mA)}.`,
    questions: [
      q("L'appareil utilisé est :", qcmMelange("un ampèremètre", "un voltmètre", "un thermomètre"), "grandeurs", "Il mesure une intensité."),
      q("Intensité entre le moteur et la lampe :", rep(x, U.mA), "intensite", "En série, l'intensité est la même partout."),
      q("Cette intensité, en ampères :", rep(x / 1000, U.A), "intensite", R`$${x} \div 1\,000 = ${f(x / 1000)}\ \mathrm{A}$.`),
    ] }; }),
  exo(2, () => { const [n, b] = choix([[4, 4.5], [1.3, 1.5], [8.5, 9]]), P = [1.5, 4.5, 9], w = (x) => v(x, U.V); return {
    titre: "Choisir une pile",
    enonce: `On veut allumer normalement une lampe marquée ${w(n)}. On dispose de piles de ${w(1.5)}, ${w(4.5)} et ${w(9)}.`,
    questions: [
      q("La pile qui convient est celle de :", qcmMelange(w(b), ...P.map(w)), "adapter", "On choisit la tension la plus proche de la tension nominale."),
      q(`Avec un générateur de ${w(24)}, la lampe :`, qcmMelange("grille", "brille normalement", "brille très peu"), "adapter", "La tension est beaucoup trop grande."),
      q("Pour vérifier la tension de la pile, on utilise :", qcmMelange("un voltmètre", "un ampèremètre", "une balance"), "tension", "Le voltmètre mesure une tension."),
    ] }; }),
  exo(3, () => { const n = choix([3, 4, 6]); return {
    titre: "Les piles du jouet",
    enonce: `Un jouet fonctionne avec ${v(1.5 * n, U.V)}. On utilise des piles de ${v(1.5, U.V)} en série.`,
    questions: [
      q("Nombre de piles nécessaires :", ent(n), "piles", R`$${f(1.5 * n)} \div 1{,}5 = ${n}$.`),
      q("Avec une pile de moins (et un fil pour fermer le circuit), la tension est :", rep(1.5 * (n - 1), U.V), "danger", R`$${n - 1} \times 1{,}5 = ${f(1.5 * (n - 1))}\ \mathrm{V}$.`),
      q("Avec toutes les piles, mais une à l'envers, sa tension se retranche. La tension totale est :", rep(1.5 * (n - 2), U.V), "danger", R`$${f(1.5 * (n - 1))} - 1{,}5 = ${f(1.5 * (n - 2))}\ \mathrm{V}$.`),
      q("Le jouet fonctionne alors :", qcmMelange("mal ou pas du tout", "normalement", "trop vite"), "adapter", "La tension est trop faible."),
    ] }; }),
  exo(4, () => { const a = entier(9, 12) * 10, b = a + entier(7, 10) * 10, c = b + entier(3, 5) * 10; return {
    titre: "Une lampe et trois piles",
    enonce: `On branche une lampe sur trois piles. Avec ${v(1.5, U.V)} : ${v(a, U.mA)}, éclat faible. Avec ${v(4.5, U.V)} : ${v(b, U.mA)}, éclat normal. Avec ${v(6, U.V)} : ${v(c, U.mA)}, éclat fort.`,
    questions: [
      q("Quand la tension augmente, l'intensité :", qcmMelange("augmente", "diminue", "ne change pas"), "grandeurs", R`Elle passe de $${a}$ à $${c}\ \mathrm{mA}$.`),
      q("La tension nominale de la lampe est d'environ :", rep(4.5, U.V, { rel: 0.12 }), "adapter", "C'est la tension pour laquelle l'éclat est normal."),
      q("Intensité pour l'éclat normal, en ampères :", rep(b / 1000, U.A), "intensite", R`$${b} \div 1\,000 = ${f(b / 1000)}\ \mathrm{A}$.`),
      q("Pour ces mesures, le voltmètre était :", qcmMelange("en dérivation aux bornes de la lampe", "en série avec la lampe"), "volt", "On relie ses bornes à celles de la lampe."),
    ] }; }),
  exo(5, () => { const p = choix([4.5, 6, 9]), i = entier(15, 40) * 10; return {
    titre: "Tension sans courant ?",
    enonce: `Un circuit en série contient une pile, un interrupteur et une lampe. Interrupteur ouvert, on mesure ${v(p, U.V)} aux bornes de la pile et ${v(0, U.V)} aux bornes de la lampe.`,
    questions: [
      q("Interrupteur ouvert, l'intensité est :", qcmMelange("nulle", "très grande", "normale"), "intensite", "Le circuit est ouvert."),
      q("Peut-il y avoir une tension sans courant ?", qcmMelange("oui, aux bornes de la pile", "non, jamais"), "tension", R`On mesure $${f(p)}\ \mathrm{V}$ aux bornes de la pile alors qu'aucun courant ne circule.`),
      q(`On ferme l'interrupteur. On mesure ${v(i / 1000, U.A)} avant la lampe. Intensité après la lampe, en milliampères :`, rep(i, U.mA), "intensite", R`$${f(i / 1000)} \times 1\,000 = ${i}\ \mathrm{mA}$ : l'intensité est la même partout.`),
      q("Tension obtenue avec deux piles identiques à celle-ci, en série et dans le même sens :", rep(2 * p, U.V), "danger", R`$2 \times ${f(p)} = ${f(2 * p)}\ \mathrm{V}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
