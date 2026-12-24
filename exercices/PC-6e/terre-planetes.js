// Banque d'exercices interactifs : physique-chimie 6e, La Terre et les planètes.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, ent, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  systeme: cours("Le système solaire", "1. Le système solaire"),
  jour: cours("La rotation de la Terre : le jour", "2. La rotation de la Terre"),
  annee: cours("La révolution de la Terre : l'année", "3. La révolution de la Terre"),
  planetes: cours("L'année des autres planètes", "4. L'année des autres planètes"),
  distinguer: fiche("Distinguer rotation et révolution", "Distinguer rotation et révolution"),
  convertir: fiche("Convertir des durées en astronomie", "Convertir des durées en astronomie"),
  vie: fiche("Dire si une planète peut abriter la vie", "Dire si une planète peut abriter la vie"),
};
const ORDRE = ["Mercure", "Vénus", "la Terre", "Mars", "Jupiter", "Saturne", "Uranus", "Neptune"];
const JOURS = [["Mercure", 88], ["Vénus", 225], ["Mars", 687]];

const automatismes = [
  tri("systeme", (x) => `${x} : c'est`, { "une étoile": ["Le Soleil"], "une planète": ["Mars", "La Terre", "Jupiter", "Vénus", "Neptune"], "un satellite naturel": ["La Lune"] }),
  () => { const [i, j] = choix([[0, 3], [1, 2], [2, 4], [3, 6], [4, 7], [1, 5], [2, 3]]), p = choix([true, false]); return q(`Quelle planète est la plus ${p ? "proche" : "éloignée"} du Soleil : ${ORDRE[i]} ou ${ORDRE[j]} ?`, qcmMelange(ORDRE[p ? i : j], ORDRE[p ? j : i]), "systeme", "Ordre : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune."); },
  tri("distinguer", (x) => `${x} : c'est une…`, { rotation: ["La Terre tourne sur elle-même", "Un mouvement de la Terre qui dure 24 h", "Le mouvement qui donne le jour et la nuit"], révolution: ["La Terre tourne autour du Soleil", "La Lune tourne autour de la Terre", "Un mouvement de la Terre qui dure un an"] }, (x, c) => (c === "rotation" ? "L'astre tourne sur lui-même." : "L'astre tourne autour d'un autre.")),
  () => { const n = entier(2, 9); return q(`Combien d'heures y a-t-il dans ${n} jours ?`, rep(24 * n, U.h, { rel: 0.004 }), "convertir", R`$${n} \times 24 = ${24 * n}\ \mathrm{h}$.`); },
  () => { const n = entier(2, 6); return q(`Combien de tours sur elle-même la Terre fait-elle en ${n} semaines ?`, rep(7 * n), "jour", R`Un tour par jour : $${n} \times 7 = ${7 * n}$ tours.`); },
  () => { const [p, d] = choix(JOURS); return q(`L'année de ${p} dure ${d} jours. Celle de la Terre dure 365 jours. Quel est l'écart ?`, rep(Math.abs(365 - d), U.jours, { rel: 0.004 }), "planetes", d < 365 ? R`$365 - ${d} = ${365 - d}$ jours.` : R`$${d} - 365 = ${d - 365}$ jours.`); },
  () => { const n = entier(2, 7); return q(`Jupiter fait un tour autour du Soleil en 12 ans environ. Combien d'années pour ${n} tours ?`, rep(12 * n, U.ans, { rel: 0.004 }), "planetes", R`$${n} \times 12 = ${12 * n}$ ans.`); },
  qcms("annee", [
    ["La Terre fait le tour du Soleil en environ :", "C'est la durée d'une année.", "365 jours", "24 heures", "29 jours"],
    ["Une année bissextile a :", "On ajoute le 29 février.", "366 jours", "364 jours", "360 jours"],
    ["Ajoute-t-on un jour au calendrier tous les quatre ans ?", "Un tour dure environ 365 jours et un quart.", "oui, le 29 février", "oui, le 31 juin", "non, jamais"],
  ]),
  qcms("vie", [
    ["Quelle condition est indispensable à la vie telle que nous la connaissons ?", "Tous les êtres vivants connus en ont besoin.", "de l'eau liquide", "des anneaux", "plusieurs lunes"],
    ["Pourquoi n'y a-t-il pas d'eau liquide à la surface de Vénus ?", "La température y est d'environ 460 °C.", "il y fait trop chaud", "il y fait trop froid", "elle est trop loin du Soleil"],
    ["Sur Mars, l'eau existe surtout :", "Il y fait en moyenne environ −60 °C.", "sous forme de glace", "dans des océans liquides", "dans des rivières"],
  ]),
  vfs("planetes", [
    ["Plus une planète est loin du Soleil, plus son année est longue.", true, "Neptune met environ 165 ans pour faire un tour."],
    ["Le Soleil tourne autour de la Terre en un an.", false, "c'est la Terre qui tourne autour du Soleil."],
  ]),
];

const exercices = [
  exo(1, () => { const i = entier(1, 6); return {
    titre: "La place des planètes",
    enonce: `On range les huit planètes de la plus proche à la plus éloignée du Soleil. On s'intéresse à ${ORDRE[i]}.`,
    questions: [
      q("Sa position dans l'ordre (1 pour la plus proche) :", rep(i + 1, "", { abs: 0.1 }), "systeme", `Ordre : ${ORDRE.join(", ")}.`),
      q("La planète juste avant est :", qcmMelange(ORDRE[i - 1], ORDRE[i + 1], ORDRE[(i + 3) % 8]), "systeme", `Ordre : ${ORDRE.join(", ")}.`),
    ] }; }),
  exo(2, () => { const a = entier(9, 13), k = entier(2, 5); return {
    titre: "Tours et anniversaires",
    enonce: `Un élève fête ses ${a} ans.`,
    questions: [
      q("Nombre de tours de la Terre autour du Soleil depuis sa naissance :", rep(a), "annee", "La Terre fait un tour par an."),
      q("Ce mouvement s'appelle :", qcmMelange("la révolution", "la rotation"), "distinguer", "La Terre tourne autour d'un autre astre."),
      q(`Nombre de tours de la Terre sur elle-même en ${k} années de 365 jours :`, rep(365 * k, "", { rel: 0.0005 }), "jour", R`Un tour par jour : $${k} \times 365 = ${f(365 * k)}$.`),
    ] }; }),
  exo(3, () => { const n = entier(2, 10); return {
    titre: "Pourquoi un 29 février ?",
    enonce: `La Terre met environ 365 jours et ${v(6, U.h)} pour faire le tour du Soleil. Le calendrier compte 365 jours.`,
    questions: [
      q(`Heures oubliées en ${n} ans :`, rep(6 * n, U.h), "convertir", R`$${n} \times 6 = ${6 * n}\ \mathrm{h}$.`),
      q("Heures oubliées en 4 ans :", rep(24, U.h), "convertir", R`$4 \times 6 = 24\ \mathrm{h}$.`),
      q("Cela correspond à :", qcmMelange("un jour", "une semaine", "un mois"), "convertir", "Un jour dure 24 h."),
      q("Pour corriger, tous les quatre ans environ, on :", qcmMelange("ajoute un jour", "enlève un jour", "ajoute un mois"), "annee", "C'est le 29 février des années bissextiles."),
    ] }; }),
  exo(4, () => { const [p, d, D] = choix([["Jupiter", 12, 2024], ["Saturne", 29, 2020], ["Uranus", 84, 2000]]), k = entier(2, 5); return {
    titre: "Une année très longue",
    enonce: `${p} met environ ${d} ans pour faire un tour autour du Soleil.`,
    questions: [
      q(`Durée de ${k} tours :`, rep(k * d, U.ans, { rel: 0.004 }), "planetes", R`$${k} \times ${d} = ${k * d}$ ans.`),
      q(`Un tour commence en ${D}. Il se termine en :`, ent(D + d), "planetes", R`$${D} + ${d} = ${D + d}$.`),
      q(`${p} est-elle plus loin du Soleil que la Terre ?`, qcmMelange("oui", "non"), "planetes", "Son tour est plus long que celui de la Terre."),
      q("Ce mouvement autour du Soleil est une :", qcmMelange("révolution", "rotation"), "distinguer", "La planète tourne autour d'un autre astre."),
    ] }; }),
  exo(5, () => { const r = choix([20, 30, 40]), n = r * entier(4, 10) / 10 * 5, T = choix([15, 20, 25]), ok = choix([true, false]); return {
    titre: "Une planète imaginaire",
    enonce: `Zéphir tourne autour d'une étoile semblable au Soleil en ${n} jours. Elle tourne sur elle-même en ${v(r, U.h)}. Sa température moyenne est de ${v(ok ? T : 20 * T, U.C)}. Elle a une atmosphère.`,
    questions: [
      q("Durée de son tour autour de l'étoile, en heures :", rep(24 * n, U.h, { rel: 0.004 }), "convertir", R`$${n} \times 24 = ${f(24 * n)}\ \mathrm{h}$.`),
      q("Nombre de tours sur elle-même pendant ce temps :", rep(24 * n / r), "convertir", R`$${f(24 * n)} \div ${r} = ${f(24 * n / r)}$ tours.`),
      q("Par rapport à la Terre et au Soleil, Zéphir est :", qcmMelange("plus proche de son étoile", "plus loin de son étoile"), "planetes", R`$${n}$ jours, c'est moins que $365$ jours : elle est plus proche.`),
      q("L'eau peut-elle y être liquide en surface ?", qcmMelange(ok ? "oui" : "non", ok ? "non" : "oui"), "vie", ok ? "La température est entre 0 °C et 100 °C." : "Il y fait beaucoup trop chaud."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
