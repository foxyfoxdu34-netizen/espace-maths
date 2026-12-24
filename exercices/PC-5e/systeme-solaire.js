// Banque d'exercices interactifs : physique-chimie 5e, Le système solaire.
import { entier, choix, melanger, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, ent, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  planetes: cours("Le Soleil et les planètes", "1. Le Soleil et les planètes"),
  nature: fiche("Reconnaître la nature d'un astre", "Reconnaître la nature d'un astre"),
  tableau: cours("Planètes rocheuses et planètes géantes", "3. Planètes rocheuses et planètes géantes"),
  mouvements: cours("Les mouvements de la Terre et de la Lune", "4. Les mouvements de la Terre et de la Lune"),
  echelle: fiche("Utiliser une échelle", "Utiliser une échelle"),
  ua: fiche("Convertir en unités astronomiques", "Convertir en unités astronomiques"),
  distances: cours("Des distances immenses", "5. Des distances immenses"),
};
// [nom, diamètre en km, distance au Soleil en millions de km]
const P = [["Mercure", 4900, 58], ["Vénus", 12100, 108], ["la Terre", 12800, 150], ["Mars", 6800, 228], ["Jupiter", 143000, 778], ["Saturne", 120500, 1430], ["Uranus", 51100, 2870], ["Neptune", 49500, 4500]];
const NOMS = P.map((p) => p[0]);
const de = (n) => (n === "Uranus" ? "d'Uranus" : `de ${n}`);
const autres = (n) => melanger(NOMS.filter((x) => x !== n)).slice(0, 3);
const ua = R`\text{ua}`, Mkm = R`\text{millions de km}`;

const automatismes = [
  () => { const i = entier(0, 7), rang = ["première", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième"][i]; return q(`Quelle est la ${rang} planète à partir du Soleil ?`, qcmMelange(NOMS[i], ...autres(NOMS[i])), "planetes", "Ordre : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune."); },
  tri("tableau", (x) => `${x} est une planète :`, { rocheuse: ["Mercure", "Vénus", "La Terre", "Mars"], géante: ["Jupiter", "Saturne", "Uranus", "Neptune"] }),
  tri("nature", (x) => `${x} est :`, { "une étoile": ["Le Soleil"], "un satellite naturel": ["La Lune", "Titan, qui tourne autour de Saturne,"], "une planète": ["Vénus", "Mars", "Saturne"], "une planète naine": ["Pluton"] }),
  () => { const k = choix([0.4, 0.7, 1.5, 2, 5, 10, 20, 30]); return q(`Une unité astronomique vaut $150$ millions de kilomètres. Combien de millions de kilomètres représentent ${v(k, ua)} ?`, rep(150 * k, Mkm), "ua", R`$${f(k)} \times 150 = ${f(150 * k)}$ millions de kilomètres.`); },
  () => { const k = choix([2, 3, 4, 6, 8, 12, 20, 40]); return q(`Un astre est à $${f(150 * k)}$ millions de kilomètres du Soleil. Quelle est cette distance en unités astronomiques ? (${v(1, ua)} vaut $150$ millions de km)`, rep(k, ua), "ua", R`$${f(150 * k)} \div 150 = ${k}\ \text{ua}$.`); },
  () => { const e = choix([1000, 10000]), p = choix(P), r = p[1] / e; return q(`Sur une maquette, ${v(1, U.cm)} représente ${v(e, U.km)}. Quel est le diamètre ${de(p[0])} (${v(p[1], U.km)}) sur la maquette ?`, rep(r, U.cm), "echelle", R`$${f(p[1])} \div ${f(e)} = ${f(r)}\ \mathrm{cm}$.`); },
  () => { const [a, b] = melanger(P); return q(`Laquelle de ces deux planètes met le plus de temps à faire le tour du Soleil ?`, qcmMelange(a[2] > b[2] ? a[0] : b[0], a[2] > b[2] ? b[0] : a[0]), "tableau", "Plus une planète est loin du Soleil, plus elle met de temps."); },
  qcms("mouvements", [
    ["La Terre fait un tour sur elle-même en :", "C'est la cause du jour et de la nuit.", "un jour", "un mois", "un an"],
    ["La Terre fait un tour autour du Soleil en :", "Environ 365 jours et un quart.", "un an", "un jour", "un mois"],
    ["La Lune fait un tour autour de la Terre en environ :", "C'est presque un mois.", "27 jours", "24 heures", "365 jours"],
    ["Le jour et la nuit s'expliquent par :", "Chaque lieu passe tour à tour face au Soleil.", "la rotation de la Terre sur elle-même", "le mouvement de la Terre autour du Soleil", "le mouvement de la Lune"],
  ]),
  qcms("distances", [
    ["Le Soleil est une étoile de la galaxie appelée :", "Elle contient plus de cent milliards d'étoiles.", "la Voie lactée", "le système solaire", "Andromède"],
    ["L'unité astronomique est la distance entre :", "Elle vaut environ 150 millions de kilomètres.", "la Terre et le Soleil", "la Terre et la Lune", "deux étoiles"],
  ]),
  vfs("nature", [
    ["Les planètes produisent leur propre lumière visible.", false, "elles renvoient la lumière du Soleil."],
    ["Un satellite naturel tourne autour d'une planète.", true, "la Lune tourne autour de la Terre."],
    ["Les astéroïdes sont des rochers.", true, "beaucoup se trouvent entre Mars et Jupiter."],
  ]),
];

const exercices = [
  exo(1, () => { const i = entier(1, 6); return {
    titre: "Se repérer dans le système solaire",
    enonce: `On s'intéresse à la planète ${NOMS[i].replace("la ", "")}.`,
    questions: [
      q("Son rang à partir du Soleil est :", ent(i + 1), "planetes", "Ordre : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune."),
      q("Cette planète est :", qcmMelange(i < 4 ? "rocheuse" : "géante", i < 4 ? "géante" : "rocheuse"), "tableau", "Les quatre premières planètes sont rocheuses, les autres sont géantes."),
      q("La planète juste après elle, en s'éloignant du Soleil, est :", qcmMelange(NOMS[i + 1], ...autres(NOMS[i + 1]).filter((x) => x !== NOMS[i])), "planetes", "On suit l'ordre des planètes."),
    ] }; }),
  exo(2, () => { const [n, T] = choix([["Mercure", 88], ["Vénus", 225], ["Mars", 687]]), k = entier(2, 5); return {
    titre: "Une année ailleurs",
    enonce: `La planète ${n} fait le tour du Soleil en $${T}$ jours terrestres.`,
    questions: [
      q(`Durée de $${k}$ tours, en jours terrestres :`, rep(k * T, "", { rel: 0.003 }), "tableau", R`$${k} \times ${T} = ${f(k * T)}$ jours.`),
      q("Comparée à l'année terrestre, cette année est :", qcmMelange(T > 365 ? "plus longue" : "plus courte", T > 365 ? "plus courte" : "plus longue"), "mouvements", R`Une année terrestre dure environ $365$ jours.`),
      q("Comparée à la Terre, cette planète est :", qcmMelange(T > 365 ? "plus loin du Soleil" : "plus près du Soleil", T > 365 ? "plus près du Soleil" : "plus loin du Soleil"), "tableau", "Plus une planète est loin du Soleil, plus son année est longue."),
    ] }; }),
  exo(3, () => { const p = choix(P.filter((x) => x[2] !== 150)), r = p[2] / 150; return {
    titre: "En unités astronomiques",
    enonce: `${p[0]} est à $${f(p[2])}$ millions de kilomètres du Soleil. Une unité astronomique vaut $150$ millions de kilomètres.`,
    questions: [
      q("Distance au Soleil en unités astronomiques (au centième près) :", rep(r, ua), "ua", R`$${f(p[2])} \div 150 ${eg(r)}\ \text{ua}$.`),
      q("Cette planète est, comparée à la Terre :", qcmMelange(r > 1 ? "plus loin du Soleil" : "plus près du Soleil", r > 1 ? "plus près du Soleil" : "plus loin du Soleil"), "ua", R`La Terre est à $1\ \text{ua}$ du Soleil.`),
      q("La lumière que nous recevons de cette planète vient :", qcmMelange("du Soleil", "de la planète elle-même", "de la Lune"), "nature", "Une planète renvoie la lumière du Soleil."),
    ] }; }),
  exo(4, () => { const e = choix([10000, 20000, 50000]), p = choix(P.filter((x) => x[0] !== "la Terre")); return {
    titre: "Une maquette à l'échelle",
    enonce: `On fabrique une maquette où ${v(1, U.cm)} représente ${v(e, U.km)}. Diamètres : Terre ${v(12800, U.km)}, ${p[0]} ${v(p[1], U.km)}, Soleil ${v(1400000, U.km)}.`,
    questions: [
      q("Diamètre de la Terre sur la maquette :", rep(12800 / e, U.cm), "echelle", R`$12\,800 \div ${f(e)} ${eg(12800 / e)}\ \mathrm{cm}$.`),
      q(`Diamètre ${de(p[0])} sur la maquette :`, rep(p[1] / e, U.cm), "echelle", R`$${f(p[1])} \div ${f(e)} ${eg(p[1] / e)}\ \mathrm{cm}$.`),
      q("Diamètre du Soleil sur la maquette :", rep(1400000 / e, U.cm), "echelle", R`$1\,400\,000 \div ${f(e)} ${eg(1400000 / e)}\ \mathrm{cm}$.`),
      q("Distance entre la Terre et le Soleil (150 000 000 km) sur la maquette, en mètres :", rep(1.5e6 / e, U.m), "echelle", R`$150\,000\,000 \div ${f(e)} = ${f(1.5e8 / e)}\ \mathrm{cm}$, soit ${v(1.5e6 / e, U.m)}.`),
    ] }; }),
  exo(5, () => { const [n, D] = choix([["Mars", 228], ["Jupiter", 778], ["Saturne", 1430]]), vit = choix([20000, 25000, 50000]), d = D - 150, h = (d * 1e6) / vit; return {
    titre: `Un voyage vers ${n}`,
    enonce: `La Terre est à $150$ millions de kilomètres du Soleil et ${n} à $${f(D)}$ millions de kilomètres. On imagine un trajet en ligne droite à ${v(vit, U.kmh)}.`,
    questions: [
      q("Distance entre les deux planètes quand elles sont du même côté du Soleil, en millions de kilomètres :", rep(d, Mkm, { rel: 0.005 }), "distances", R`$${f(D)} - 150 = ${f(d)}$.`),
      q("Distance quand elles sont de part et d'autre du Soleil, en millions de kilomètres :", rep(D + 150, Mkm, { rel: 0.005 }), "distances", R`$${f(D)} + 150 = ${f(D + 150)}$.`),
      q("Durée du trajet le plus court, en heures :", rep(h, U.h), "distances", R`$${f(d)}\,000\,000 \div ${f(vit)} ${eg(h)}\ \mathrm{h}$.`),
      q("Cette durée, en jours :", rep(h / 24), "mouvements", R`On divise par $24$ : environ $${f(Math.round(h / 24))}$ jours.`),
      q("En réalité, la trajectoire d'une sonde est :", qcmMelange("une courbe", "une ligne droite"), "mouvements", "La sonde tourne aussi autour du Soleil."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
