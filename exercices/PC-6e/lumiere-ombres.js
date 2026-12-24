// Banque d'exercices interactifs : physique-chimie 6e, Lumière, ombres et phases de la Lune.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  sources: cours("Les sources de lumière", "1. Les sources de lumière"),
  matieres: cours("Transparent, translucide, opaque", "2. Transparent, translucide, opaque"),
  ombres: cours("La formation des ombres", "3. La formation des ombres"),
  taille: cours("La position et la taille de l'ombre", "4. La position et la taille de l'ombre"),
  cycle: cours("Les phases de la Lune", "5. Les phases de la Lune"),
  position: fiche("Trouver la position de la source", "Trouver la position de la source"),
  phase: fiche("Nommer une phase de la Lune", "Nommer une phase de la Lune"),
};
const PHASES = ["la nouvelle lune", "le premier quartier", "la pleine lune", "le dernier quartier"];
const VUES = ["on ne voit pas la Lune", "on voit la moitié droite de la Lune", "on voit la Lune toute ronde", "on voit la moitié gauche de la Lune"];
const COTES = [["à droite", "à gauche"], ["à gauche", "à droite"], ["vers l'ouest", "vers l'est"], ["vers l'est", "vers l'ouest"], ["vers le nord", "vers le sud"]];

const automatismes = [
  tri("sources", (x) => `${x} : c'est`, { "une source de lumière": ["Le Soleil", "Une bougie allumée", "Une lampe allumée", "Un écran de téléphone allumé"], "un objet éclairé": ["La Lune", "Un livre en plein jour", "Un miroir", "Un mur blanc au soleil"] }, (x, c) => (c === "une source de lumière" ? "Elle produit sa propre lumière." : "Il renvoie la lumière qu'il reçoit.")),
  tri("matieres", (x) => `${x} : cette matière est`, { transparente: ["Une vitre propre", "L'eau claire"], translucide: ["Le papier calque", "Une vitre dépolie de salle de bains"], opaque: ["Le carton", "Une planche en bois", "Une plaque de métal"] }),
  () => { const [o, s] = choix(COTES); return q(`L'ombre d'un poteau est dirigée ${o}. De quel côté est le Soleil ?`, qcmMelange(s, o), "position", "La source est toujours du côté opposé à l'ombre."); },
  () => { const i = entier(0, 3); return q(`En France, ${VUES[i]}. Quelle est la phase ?`, qcmMelange(PHASES[i], ...PHASES), "phase", `C'est ${PHASES[i]}.`); },
  () => { const i = entier(0, 3); return q(`Quelle phase principale suit ${PHASES[i]} ?`, qcmMelange(PHASES[(i + 1) % 4], ...PHASES.filter((x) => x !== PHASES[i])), "cycle", "Ordre : nouvelle lune, premier quartier, pleine lune, dernier quartier."); },
  () => { const a = entier(15, 26) * 10, b = entier(6, 12) * 10; return q(`À 9 h, l'ombre d'un bâton mesure ${v(a, U.cm)}. À 13 h, elle mesure ${v(b, U.cm)}. De combien a-t-elle raccourci ?`, rep(a - b, U.cm), "taille", R`$${a} - ${b} = ${a - b}\ \mathrm{cm}$.`); },
  qcms("ombres", [
    ["La partie de l'objet qui n'est pas éclairée s'appelle :", "Elle est sur l'objet lui-même.", "l'ombre propre", "l'ombre portée", "l'écran"],
    ["La zone sombre sur le mur, derrière l'objet, s'appelle :", "Elle se forme sur un écran.", "l'ombre portée", "l'ombre propre", "la source"],
    ["Pour obtenir une ombre, il faut une source, un écran et un objet :", "Il doit arrêter la lumière.", "opaque", "transparent", "brillant"],
  ]),
  qcms("taille", [
    ["On approche un objet de la lampe. Son ombre sur le mur :", "L'objet arrête davantage de lumière.", "grandit", "rapetisse", "disparaît"],
    ["Le soir, les ombres sont longues parce que le Soleil est :", "Quand il est haut, les ombres sont courtes.", "bas dans le ciel", "haut dans le ciel", "plus petit"],
  ]),
  vfs("sources", [
    ["On voit un objet quand la lumière qui vient de lui entre dans nos yeux.", true, "sans lumière, on ne voit rien."],
    ["La Lune produit sa propre lumière.", false, "elle renvoie la lumière du Soleil."],
  ]),
  vfs("cycle", [
    ["Le Soleil éclaire toujours la moitié de la Lune.", true, "c'est la partie que nous voyons qui change."],
    ["Un cycle complet de la Lune dure environ une semaine.", false, "il dure environ 29 jours et demi."],
  ]),
];

const exercices = [
  exo(1, () => { const [x, m, o] = choix([["un livre", "opaque", "nette et sombre"], ["une feuille de papier calque", "translucide", "peu sombre"], ["une vitre propre", "transparente", "presque absente"]]); return {
    titre: "Devant la lampe",
    enonce: `On place ${x} entre une lampe et un mur.`,
    questions: [
      q("La matière de cet objet est :", qcmMelange(m, "opaque", "translucide", "transparente"), "matieres", `C'est une matière ${m}.`),
      q("Sur le mur, l'ombre est :", qcmMelange(o, "nette et sombre", "peu sombre", "presque absente"), "ombres", "Plus la matière arrête la lumière, plus l'ombre est sombre."),
    ] }; }),
  exo(2, () => { const [o, s] = choix(COTES.slice(2, 4)), m = s === "vers l'est"; return {
    titre: "Lire l'heure avec une ombre",
    enonce: `En France, l'ombre d'un arbre est dirigée ${o}. Le Soleil se lève vers l'est et se couche vers l'ouest.`,
    questions: [
      q("Le Soleil est :", qcmMelange(s, o), "position", "Il est du côté opposé à l'ombre."),
      q("On est plutôt :", qcmMelange(m ? "le matin" : "le soir", m ? "le soir" : "le matin"), "position", m ? "Le Soleil est du côté où il se lève." : "Le Soleil est du côté où il se couche."),
      q("L'ombre sur le sol est une ombre :", qcmMelange("portée", "propre"), "ombres", "Elle se forme sur le sol, pas sur l'arbre."),
    ] }; }),
  exo(3, () => { const m = entier(8, 11) * 10, a = m + entier(3, 6) * 10, b = a + entier(8, 12) * 10; return {
    titre: "L'ombre du bâton",
    enonce: `On mesure l'ombre d'un bâton de ${v(100, U.cm)} : ${v(b, U.cm)} à 9 h, ${v(a, U.cm)} à 11 h, ${v(m, U.cm)} à 14 h, ${v(a + 20, U.cm)} à 17 h.`,
    questions: [
      q("L'ombre la plus courte est mesurée à :", qcmMelange("14 h", "9 h", "11 h", "17 h"), "taille", `La plus petite valeur est ${m} cm.`),
      q("Le Soleil est alors :", qcmMelange("le plus haut des quatre mesures", "le plus bas des quatre mesures"), "taille", "Plus le Soleil est haut, plus l'ombre est courte."),
      q("Différence entre 9 h et 14 h :", rep(b - m, U.cm), "taille", R`$${b} - ${m} = ${b - m}\ \mathrm{cm}$.`),
      q("L'après-midi, l'ombre :", qcmMelange("rallonge", "raccourcit"), "taille", "Le Soleil redescend."),
    ] }; }),
  exo(4, () => { const i = entier(0, 3), j = entier(2, 9); return {
    titre: "Le calendrier lunaire",
    enonce: `Le ${j} du mois, ${VUES[i]}. On compte environ 7 jours entre deux phases principales.`,
    questions: [
      q("Phase observée ce jour-là :", qcmMelange(PHASES[i], ...PHASES), "phase", `C'est ${PHASES[i]}.`),
      q("Phase principale suivante :", qcmMelange(PHASES[(i + 1) % 4], ...PHASES), "cycle", "Ordre : nouvelle lune, premier quartier, pleine lune, dernier quartier."),
      q("Elle a lieu vers le… (numéro du jour) :", rep(j + 7, "", { abs: 1.05 }), "cycle", R`$${j} + 7 = ${j + 7}$.`),
      q("Phase observée environ deux semaines après le premier jour :", qcmMelange(PHASES[(i + 2) % 4], ...PHASES), "cycle", "Deux phases principales plus tard."),
    ] }; }),
  exo(5, () => { const h = choix([10, 15, 20]), d = choix([40, 50]), k = choix([2, 4, 5]); return {
    titre: "Le théâtre d'ombres",
    enonce: `Une marionnette de ${v(h, U.cm)} est placée entre une lampe et un écran. Quand elle est à ${v(d, U.cm)} de la lampe, son ombre est ${k} fois plus grande qu'elle.`,
    questions: [
      q("Taille de l'ombre :", rep(k * h, U.cm), "taille", R`$${k} \times ${h} = ${k * h}\ \mathrm{cm}$.`),
      q("Pour une ombre encore plus grande, on place la marionnette :", qcmMelange("plus près de la lampe", "plus près de l'écran"), "taille", "Plus l'objet est près de la source, plus l'ombre est grande."),
      q("Quand la marionnette touche l'écran, son ombre mesure environ :", rep(h, U.cm), "taille", "L'ombre a alors la même taille que l'objet."),
      q("La lumière de la lampe se déplace :", qcmMelange("en ligne droite", "en zigzag", "en cercle"), "ombres", "C'est pourquoi l'ombre a la forme de l'objet."),
      q("L'écran doit être :", qcmMelange("en face de la lampe, derrière la marionnette", "à côté de la lampe", "derrière la lampe"), "ombres", "L'ombre se forme du côté opposé à la source."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
