// Banque d'exercices interactifs : physique-chimie 6e, Le jour, la nuit et les saisons.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  alternance: fiche("Expliquer le jour et la nuit", "Expliquer le jour et la nuit"),
  apparent: cours("Le mouvement apparent du Soleil", "2. Le mouvement apparent du Soleil"),
  duree: cours("La durée du jour change", "3. La durée du jour change"),
  hauteur: cours("La hauteur du Soleil et les saisons", "4. La hauteur du Soleil"),
  cause: cours("Pourquoi des saisons ?", "5. Pourquoi des saisons ?"),
  calculer: fiche("Calculer la durée du jour", "Calculer la durée du jour"),
  expliquer: fiche("Expliquer les saisons", "Expliquer les saisons"),
};
const DATES = [["21 décembre", "le solstice d'hiver"], ["20 mars", "l'équinoxe de printemps"], ["21 juin", "le solstice d'été"], ["22 septembre", "l'équinoxe d'automne"]];

const automatismes = [
  () => { const l = entier(5, 9), c = entier(17, 22); return q(`Le Soleil se lève à ${v(l, U.h)} et se couche à ${v(c, U.h)}. Quelle est la durée du jour ?`, rep(c - l, U.h, { abs: 0.1 }), "calculer", R`$${c} - ${l} = ${c - l}\ \mathrm{h}$.`); },
  () => { const j = entier(8, 16); return q(`Le jour dure ${v(j, U.h)}. Combien de temps dure la nuit ?`, rep(24 - j, U.h, { abs: 0.1 }), "calculer", R`$24 - ${j} = ${24 - j}\ \mathrm{h}$.`); },
  () => { const [d, n] = choix(DATES); return q(`Vers le ${d}, dans l'hémisphère Nord, c'est :`, qcmMelange(n, ...DATES.map((x) => x[1])), "duree", `Vers le ${d}, c'est ${n}.`); },
  tri("hauteur", (x) => `En France, à midi, ${x}. On est plutôt en :`, { été: ["le Soleil est très haut dans le ciel", "l'ombre d'un bâton est très courte"], hiver: ["le Soleil est bas dans le ciel", "l'ombre d'un bâton est très longue"] }, (x, s) => (s === "été" ? "En été, le Soleil monte haut." : "En hiver, le Soleil reste bas.")),
  () => { const [m, n, s] = choix([["janvier", "hiver", "été"], ["juillet", "été", "hiver"], ["décembre", "hiver", "été"], ["août", "été", "hiver"]]), a = choix([true, false]); return q(`Fin ${m}, en ${a ? "Australie (hémisphère Sud)" : "France"}, c'est :`, qcmMelange(a ? s : n, a ? n : s), "cause", "Les saisons sont inversées entre les deux hémisphères."); },
  qcms("alternance", [
    ["Le jour et la nuit s'expliquent par :", "Chaque lieu passe du côté éclairé au côté sombre.", "la rotation de la Terre sur elle-même", "la révolution de la Terre autour du Soleil", "les nuages"],
    ["À chaque instant, le Soleil éclaire :", "L'autre partie est dans la nuit.", "la moitié de la Terre", "toute la Terre", "seulement la France"],
    ["La Terre fait un tour sur elle-même en :", "C'est la durée d'un jour.", R`$24\ \mathrm{h}$`, R`$12\ \mathrm{h}$`, "un an"],
  ]),
  qcms("apparent", [
    ["Le Soleil se lève vers :", "Il se couche vers l'ouest.", "l'est", "l'ouest", "le nord"],
    ["Au milieu de la journée, en France, le Soleil est vers :", "Il est alors au plus haut.", "le sud", "le nord", "l'ouest"],
    ["La Terre tourne sur elle-même :", "C'est pourquoi le Soleil semble aller d'est en ouest.", "d'ouest en est", "d'est en ouest", "du nord au sud"],
  ]),
  qcms("duree", [
    ["Le jour et la nuit ont la même durée :", "Chacun dure environ 12 h.", "à l'équinoxe", "au solstice d'été", "au solstice d'hiver"],
    ["De janvier à juin, en France, les jours :", "Le jour le plus long est vers le 21 juin.", "rallongent", "raccourcissent", "ne changent pas"],
  ]),
  vfs("cause", [
    ["Il fait chaud en été parce que la Terre est plus proche du Soleil.", false, "la Terre est même un peu plus proche début janvier."],
    ["L'axe de la Terre est incliné.", true, "c'est la cause des saisons."],
  ]),
  vfs("hauteur", [
    ["Quand le Soleil est bas, ses rayons s'étalent sur une grande surface.", true, "le sol chauffe moins."],
    ["En hiver, les jours sont plus longs qu'en été.", false, "ils sont plus courts."],
  ]),
];

const exercices = [
  exo(1, () => { const [a, b] = choix([["Paris", "Wellington, en Nouvelle-Zélande"], ["Madrid", "Wellington, en Nouvelle-Zélande"]]); return {
    titre: "De l'autre côté de la Terre",
    enonce: `Il est midi à ${a}. Presque à l'opposé, on trouve ${b}.`,
    questions: [
      q(`Dans la ville opposée, il fait :`, qcmMelange("nuit", "jour"), "alternance", "Elle est du côté non éclairé."),
      q(`Environ 12 heures plus tard, à ${a}, il fera :`, qcmMelange("nuit", "jour"), "alternance", "La Terre aura fait un demi-tour."),
    ] }; }),
  exo(2, () => { const l = entier(5, 8), c = entier(17, 22), j = c - l; return {
    titre: "Lever et coucher",
    enonce: `Un jour, le Soleil se lève à ${v(l, U.h)} et se couche à ${v(c, U.h)}.`,
    questions: [
      q("Durée du jour :", rep(j, U.h, { abs: 0.1 }), "calculer", R`$${c} - ${l} = ${j}\ \mathrm{h}$.`),
      q("Durée de la nuit :", rep(24 - j, U.h, { abs: 0.1 }), "calculer", R`$24 - ${j} = ${24 - j}\ \mathrm{h}$.`),
      q("Ce jour-là, le plus long est :", j === 12 ? qcmMelange("ni l'un ni l'autre", "le jour", "la nuit") : qcmMelange(j > 12 ? "le jour" : "la nuit", "le jour", "la nuit", "ni l'un ni l'autre"), "duree", R`On compare $${j}\ \mathrm{h}$ et $${24 - j}\ \mathrm{h}$.`),
    ] }; }),
  exo(3, () => { const h = entier(8, 9), e = entier(15, 16); return {
    titre: "Une année de durées",
    enonce: `Dans une ville de France, le jour dure ${v(h, U.h)} vers le 21 décembre, ${v(12, U.h)} vers le 20 mars et ${v(e, U.h)} vers le 21 juin.`,
    questions: [
      q("Écart entre le jour le plus long et le plus court :", rep(e - h, U.h, { abs: 0.1 }), "duree", R`$${e} - ${h} = ${e - h}\ \mathrm{h}$.`),
      q("Le 21 juin est la date :", qcmMelange("du solstice d'été", "de l'équinoxe de printemps", "du solstice d'hiver"), "duree", "C'est le jour le plus long de l'année."),
      q("Durée de la nuit le 21 décembre :", rep(24 - h, U.h, { abs: 0.1 }), "calculer", R`$24 - ${h} = ${24 - h}\ \mathrm{h}$.`),
      q("Entre juin et décembre, les jours :", qcmMelange("raccourcissent", "rallongent"), "duree", "Ils passent du plus long au plus court."),
    ] }; }),
  exo(4, () => { const n = entier(3, 6) * 10, k = choix([2, 3]); return {
    titre: "La lampe et les carreaux",
    enonce: `Une lampe torche placée bien droite éclaire ${n} carreaux d'une feuille. Penchée, elle éclaire ${k} fois plus de carreaux.`,
    questions: [
      q("Nombre de carreaux éclairés par la lampe penchée :", rep(k * n), "hauteur", R`$${k} \times ${n} = ${k * n}$ carreaux.`),
      q("Avec la lampe penchée, chaque carreau reçoit :", qcmMelange("moins de lumière", "plus de lumière", "autant de lumière"), "hauteur", "La même lumière est partagée entre plus de carreaux."),
      q("La lampe penchée représente le Soleil de midi en :", qcmMelange("hiver", "été"), "expliquer", "En hiver, le Soleil est bas."),
      q("En hiver, il fait plus froid parce que le Soleil est bas et que :", qcmMelange("les jours sont courts", "la Terre est loin du Soleil", "le Soleil est moins chaud"), "expliquer", "Le Soleil chauffe moins, et moins longtemps."),
    ] }; }),
  exo(5, () => { const a = 147, b = 152; const jan = choix([true, false]); return {
    titre: "La distance au Soleil",
    enonce: `La Terre est à ${a} millions de kilomètres du Soleil début janvier et à ${b} millions de kilomètres début juillet. On s'intéresse au mois de ${jan ? "janvier" : "juillet"}.`,
    questions: [
      q("Écart entre les deux distances, en millions de kilomètres :", rep(b - a), "cause", R`$${b} - ${a} = ${b - a}$ millions de kilomètres.`),
      q("Par rapport à l'autre date, la Terre est alors :", qcmMelange(jan ? "plus proche du Soleil" : "plus loin du Soleil", jan ? "plus loin du Soleil" : "plus proche du Soleil"), "cause", R`On compare $${a}$ et $${b}$.`),
      q("Saison en France :", qcmMelange(jan ? "hiver" : "été", jan ? "été" : "hiver"), "expliquer", "Les saisons ne suivent pas la distance au Soleil."),
      q("Saison en Argentine, dans l'hémisphère Sud :", qcmMelange(jan ? "été" : "hiver", jan ? "hiver" : "été"), "cause", "Les saisons sont inversées dans l'hémisphère Sud."),
      q("La vraie cause des saisons est :", qcmMelange("l'inclinaison de l'axe de la Terre", "la distance au Soleil", "les phases de la Lune"), "cause", "Elle change la hauteur du Soleil et la durée du jour."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
