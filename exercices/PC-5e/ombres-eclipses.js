// Banque d'exercices interactifs : physique-chimie 5e, Ombres, phases de la Lune et éclipses.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  formation: cours("Comment se forme une ombre ?", "1. Comment se forme une ombre ?"),
  construire: fiche("Construire l'ombre d'un objet", "Construire l'ombre d'un objet"),
  taille: cours("La taille de l'ombre", "2. La taille de l'ombre"),
  phases: cours("Les phases de la Lune", "3. Les phases de la Lune"),
  trouver: fiche("Trouver une phase de la Lune", "Trouver une phase de la Lune"),
  eclipses: fiche("Distinguer les deux éclipses", "Distinguer les deux éclipses"),
  mois: cours("Pourquoi pas une éclipse chaque mois ?", "5. Pourquoi pas une éclipse chaque mois ?"),
};
const PH = ["nouvelle lune", "premier quartier", "pleine lune", "dernier quartier"];
const la = (p) => (p.endsWith("lune") ? `la ${p}` : `le ${p}`);

const automatismes = [
  tri("formation", (x) => `${x} s'appelle :`, { "l'ombre propre": ["La partie non éclairée d'un objet"], "l'ombre portée": ["L'ombre d'un arbre sur le sol", "L'ombre d'une main sur un mur"], "le cône d'ombre": ["La zone sans lumière derrière un objet opaque"] }),
  () => { const i = entier(0, 3); return q(`Quelle phase vient juste après ${la(PH[i])} ?`, qcmMelange(PH[(i + 1) % 4], PH[(i + 2) % 4], PH[(i + 3) % 4]), "phases", "Ordre : nouvelle lune, premier quartier, pleine lune, dernier quartier."); },
  tri("eclipses", (x) => `${x} C'est une éclipse :`, { "de Soleil": ["La Lune est entre le Soleil et la Terre.", "Elle a lieu à la nouvelle lune.", "Le jour s'assombrit en pleine journée."], "de Lune": ["La Terre est entre le Soleil et la Lune.", "Elle a lieu à la pleine lune.", "La Lune devient rouge sombre."] }),
  () => { const h = choix([1, 2, 3, 4]), k = choix([1.5, 2, 0.5, 3]); return q(`À un moment donné, l'ombre d'un objet vertical est $${f(k)}$ fois sa hauteur. Quelle est la longueur de l'ombre d'un poteau de ${v(h, U.m)} ?`, rep(h * k, U.m), "taille", R`$${f(k)} \times ${h} = ${f(h * k)}\ \mathrm{m}$.`); },
  () => { const a = choix([10, 15, 20, 25]), k = entier(2, 5); return q(`Une marionnette de ${v(a, U.cm)} a une ombre de ${v(a * k, U.cm)}. Combien de fois l'ombre est-elle plus grande que la marionnette ?`, rep(k), "taille", R`$${a * k} \div ${a} = ${k}$.`); },
  qcms("taille", [
    ["On rapproche un objet de la lampe. Son ombre portée :", "Les rayons qui passent par ses bords s'écartent davantage.", "grandit", "rétrécit", "ne change pas"],
    ["Au soleil, l'ombre d'un piquet est la plus courte :", "Le Soleil est alors au plus haut dans le ciel.", "au milieu de la journée", "le matin", "le soir"],
    ["Le soir, l'ombre d'une personne est :", "Le Soleil est bas dans le ciel.", "longue", "très courte", "invisible"],
  ]),
  qcms("construire", [
    ["Pour construire l'ombre portée d'un objet, on trace les rayons qui passent :", "Ils limitent la zone sans lumière.", "par les bords de l'objet", "par le centre de l'objet", "loin de l'objet"],
    ["Un observateur placé dans le cône d'ombre d'une balle :", "La balle lui cache la source.", "ne voit pas la source", "voit la source entière", "voit deux sources"],
    ["Un objet transparent, comme une vitre propre, donne une ombre :", "Il laisse passer la lumière.", "presque invisible", "très sombre", "colorée en noir"],
  ]),
  qcms("trouver", [
    ["La partie de la Lune éclairée par le Soleil est :", "Nous n'en voyons parfois qu'une partie.", "toujours la moitié", "variable selon les jours", "toute la Lune"],
    ["La Lune est du côté opposé au Soleil, vue de la Terre. C'est :", "On voit toute sa face éclairée.", "la pleine lune", "la nouvelle lune", "le premier quartier"],
    ["La Lune est du côté du Soleil, vue de la Terre. C'est :", "Sa face tournée vers nous n'est pas éclairée.", "la nouvelle lune", "la pleine lune", "le dernier quartier"],
  ]),
  vfs("mois", [
    ["Les phases de la Lune viennent de l'ombre de la Terre.", false, "nous voyons la moitié éclairée sous différents angles."],
    ["Il y a une éclipse de Soleil à chaque nouvelle lune.", false, "la trajectoire de la Lune est inclinée : l'alignement est rare."],
    ["Pour une éclipse, le Soleil, la Terre et la Lune doivent être alignés.", true, "l'un des astres entre dans l'ombre d'un autre."],
  ]),
  vfs("phases", [
    ["Le cycle des phases de la Lune dure environ 29,5 jours.", true, "c'est presque un mois."],
    ["À la nouvelle lune, on voit tout le disque éclairé.", false, "on ne voit pas la Lune ; le disque entier se voit à la pleine lune."],
  ]),
];

const exercices = [
  exo(1, () => ({
    titre: "L'ombre d'une balle",
    enonce: "Une petite lampe éclaire une balle opaque placée devant un écran blanc.",
    questions: [
      q("La face de la balle tournée vers l'écran est :", qcmMelange("dans l'ombre propre", "éclairée par la lampe"), "formation", "Elle ne reçoit pas la lumière de la lampe."),
      q("Le disque sombre sur l'écran est :", qcmMelange("l'ombre portée", "l'ombre propre", "le cône d'ombre"), "formation", "C'est l'ombre visible sur l'écran."),
      q("On rapproche la balle de la lampe. Le disque sombre :", qcmMelange("grandit", "rétrécit", "ne change pas"), "taille", "Plus l'objet est près de la source, plus son ombre est grande."),
      q("Une fourmi est dans le cône d'ombre. Elle :", qcmMelange("ne voit pas la lampe", "voit la lampe"), "construire", "La balle est entre la lampe et la fourmi."),
    ] })),
  exo(2, () => { const i = choix([0, 2]); return {
    titre: "Reconnaître une éclipse",
    enonce: i === 0 ? "La Lune passe exactement entre le Soleil et la Terre." : "La Terre est exactement entre le Soleil et la Lune.",
    questions: [
      q("Il se produit une éclipse :", qcmMelange(i === 0 ? "de Soleil" : "de Lune", i === 0 ? "de Lune" : "de Soleil"), "eclipses", i === 0 ? "La Lune cache le Soleil." : "La Lune entre dans l'ombre de la Terre."),
      q("La phase de la Lune est alors :", qcmMelange(PH[i], ...PH), "trouver", i === 0 ? "La Lune est du côté du Soleil." : "La Lune est du côté opposé au Soleil."),
      q("Pour observer une éclipse de Soleil, il faut :", qcmMelange("des lunettes spéciales pour éclipse", "des lunettes de soleil", "aucune protection"), "eclipses", "Regarder le Soleil peut brûler la rétine."),
    ] }; }),
  exo(3, () => { const m = choix([10, 15, 20]), d = choix([50, 60, 80]), k = choix([2, 3, 4]); return {
    titre: "Le théâtre d'ombres",
    enonce: `Une marionnette de ${v(m, U.cm)} est à ${v(d, U.cm)} d'une petite lampe. L'écran est à ${v(d * k, U.cm)} de la lampe. L'ombre est agrandie autant de fois que l'écran est plus loin de la lampe que la marionnette.`,
    questions: [
      q("Combien de fois l'écran est-il plus loin de la lampe que la marionnette ?", rep(k), "taille", R`$${d * k} \div ${d} = ${k}$.`),
      q("Taille de l'ombre :", rep(m * k, U.cm), "taille", R`$${k} \times ${m} = ${m * k}\ \mathrm{cm}$.`),
      q("Pour agrandir encore l'ombre, on place la marionnette :", qcmMelange("plus près de la lampe", "plus près de l'écran"), "taille", "Le rapport des distances augmente."),
    ] }; }),
  exo(4, () => { const b = choix([1, 2]), k = choix([1.5, 2, 0.8, 1.2]), H = entier(5, 20), k2 = k + 0.5; return {
    titre: "La hauteur d'un arbre",
    enonce: `Au même moment, un bâton vertical de ${v(b, U.m)} a une ombre de ${v(b * k, U.m)} et un arbre a une ombre de ${v(H * k, U.m)}.`,
    questions: [
      q("Par quel nombre faut-il multiplier la hauteur du bâton pour obtenir la longueur de son ombre ?", rep(k), "taille", R`$${f(b * k)} \div ${b} = ${f(k)}$.`),
      q("Hauteur de l'arbre :", rep(H, U.m), "taille", R`$${f(H * k)} \div ${f(k)} = ${H}\ \mathrm{m}$.`),
      q(`Plus tard, l'ombre d'un objet vaut $${f(k2)}$ fois sa hauteur. Longueur de l'ombre de l'arbre :`, rep(H * k2, U.m), "taille", R`$${H} \times ${f(k2)} = ${f(H * k2)}\ \mathrm{m}$.`),
      q("Les ombres s'allongent. On est donc :", qcmMelange("l'après-midi", "le matin"), "taille", "Le Soleil descend dans le ciel."),
    ] }; }),
  exo(5, () => { const j = entier(1, 14), t = j + 15; return {
    titre: "Un mois avec la Lune",
    enonce: `Dans un mois de $31$ jours, la nouvelle lune a lieu le ${j === 1 ? "premier" : `$${j}$`} du mois. Le cycle des phases dure environ $29{,}5$ jours.`,
    questions: [
      q("Durée entre la nouvelle lune et la pleine lune, environ, en jours :", rep(14.75, "", { rel: 0.04 }), "phases", R`C'est la moitié du cycle : $29{,}5 \div 2 = 14{,}75$ jours.`),
      q("La pleine lune a lieu vers le :", qcmMelange(`$${t}$ du mois`, `$${t - 8}$ du mois`, "même jour"), "phases", R`On ajoute environ $15$ jours : $${j} + 15 = ${t}$.`),
      q("Une éclipse de Lune pourrait avoir lieu :", qcmMelange("à la pleine lune", "à la nouvelle lune", "au premier quartier"), "eclipses", "La Terre est alors entre le Soleil et la Lune."),
      q("Pourquoi n'y en a-t-il pas chaque mois ?", qcmMelange("la trajectoire de la Lune est inclinée", "la Lune s'arrête parfois", "le Soleil est trop loin"), "mois", "L'alignement parfait est rare."),
      q("Entre la nouvelle lune et la pleine lune, la partie éclairée que l'on voit :", qcmMelange("augmente", "diminue", "ne change pas"), "trouver", "On passe du disque sombre au disque entier."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
