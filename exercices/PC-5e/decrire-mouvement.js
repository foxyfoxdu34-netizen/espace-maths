// Banque d'exercices interactifs : physique-chimie 5e, Décrire un mouvement.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  observateur: cours("Mouvement et observateur", "1. Mouvement et observateur"),
  trajectoire: cours("La trajectoire", "2. La trajectoire"),
  sens: cours("Direction et sens", "3. Direction et sens"),
  vitesse: fiche("Calculer une vitesse", "Calculer une vitesse"),
  distance: fiche("Trouver une distance ou une durée", "Trouver une distance ou une durée"),
  evolution: cours("La vitesse peut changer", "5. La vitesse peut changer"),
  decrire: fiche("Décrire un mouvement", "Décrire un mouvement"),
};
const SUITES = [["uniforme", "constante"], ["accéléré", "de plus en plus grande"], ["ralenti", "de plus en plus petite"]];
const MVT = SUITES.map((s) => s[0]);

const automatismes = [
  tri("trajectoire", (x) => `Quelle est la trajectoire ${x} ?`, { rectiligne: ["d'une pierre qui tombe à la verticale", "d'un ascenseur", "d'un train sur une voie droite"], circulaire: ["d'une nacelle de grande roue", "du bout de l'aiguille d'une horloge", "d'un cheval de manège"], curviligne: ["d'un ballon de basket lancé vers le panier", "d'une feuille emportée par le vent"] }),
  tri("observateur", (x) => `Tom est assis dans un car qui roule. Par rapport ${x}, il est :`, { immobile: ["à son siège", "à son voisin assis", "au plafond du car"], "en mouvement": ["à la route", "à un arbre", "à un piéton arrêté"] }),
  () => { const x = entier(8, 25) * 5, t = entier(2, 6); return q(`Une voiture parcourt ${v(x * t, U.km)} en ${v(t, U.h)}. Quelle est sa vitesse ?`, rep(x, U.kmh), "vitesse", R`$${x * t} \div ${t} = ${x}\ \mathrm{km/h}$.`); },
  () => { const x = entier(3, 8), t = entier(5, 20); return q(`Un coureur parcourt ${v(x * t, U.m)} en ${v(t, U.s)}. Quelle est sa vitesse ?`, rep(x, U.mps), "vitesse", R`$${x * t} \div ${t} = ${x}\ \mathrm{m/s}$.`); },
  () => { const x = entier(3, 25) * 5, t = entier(2, 5); return q(`À ${v(x, U.kmh)}, quelle distance parcourt-on en ${v(t, U.h)} ?`, rep(x * t, U.km), "distance", R`$${x} \times ${t} = ${x * t}\ \mathrm{km}$.`); },
  () => { const x = entier(2, 10), t = entier(6, 40); return q(`Combien de temps faut-il pour parcourir ${v(x * t, U.m)} à ${v(x, U.mps)} ?`, rep(t, U.s), "distance", R`$${x * t} \div ${x} = ${t}\ \mathrm{s}$.`); },
  () => { const k = entier(0, 2); return q(`À intervalles de temps égaux, la distance entre deux positions successives est ${SUITES[k][1]}. Le mouvement est :`, qcmMelange(MVT[k], ...MVT), "evolution", `Le mouvement est ${MVT[k]}.`); },
  tri("sens", (x) => `« ${x} » indique :`, { "une direction": ["Verticale", "Horizontale", "Nord-sud"], "un sens": ["Vers le haut", "Vers la gauche", "Vers le nord"] }),
  tri("evolution", (x) => `Quel est le mouvement ${x} ?`, { ralenti: ["d'un bus qui arrive à l'arrêt", "d'un cycliste qui freine"], accéléré: ["d'un avion qui prend de la vitesse pour décoller", "d'une bille lâchée qui tombe"], uniforme: ["d'un train qui roule toujours à 200 km/h", "d'un tapis roulant en marche normale"] }),
  vfs("sens", [
    ["Une direction a deux sens possibles.", true, "par exemple vers le haut et vers le bas."],
    ["Deux voitures qui se croisent sur une route droite ont la même direction.", true, "mais leurs sens sont opposés."],
  ]),
  qcms("decrire", [
    ["Pour décrire un mouvement, on choisit d'abord :", "Le mouvement dépend de l'observateur.", "un objet de référence", "une couleur", "une masse"],
    ["Une luge descend une pente droite de plus en plus vite. Son mouvement est :", "Trajectoire droite, vitesse qui augmente.", "rectiligne accéléré", "rectiligne uniforme", "circulaire accéléré"],
    ["Une nacelle de grande roue tourne à vitesse constante. Son mouvement est :", "Sa trajectoire est un cercle, sa vitesse ne change pas.", "circulaire uniforme", "rectiligne uniforme", "circulaire ralenti"],
  ]),
];

const exercices = [
  exo(1, () => { const x = entier(12, 32) * 10, t = entier(2, 4); return {
    titre: "Un voyage en train",
    enonce: `Un train parcourt ${v(x * t, U.km)} en ${v(t, U.h)}. Lina est assise à sa place.`,
    questions: [
      q("Vitesse moyenne du train :", rep(x, U.kmh), "vitesse", R`$${f(x * t)} \div ${t} = ${x}\ \mathrm{km/h}$.`),
      q("Par rapport au train, Lina est :", qcmMelange("immobile", "en mouvement"), "observateur", "Sa position dans le train ne change pas."),
      q("Par rapport au quai, Lina est :", qcmMelange("en mouvement", "immobile"), "observateur", "Elle s'éloigne du quai avec le train."),
    ] }; }),
  exo(2, () => { const p = choix([60, 70, 75, 80]), t = entier(8, 20), b = choix([3, 4]); return {
    titre: "Le trajet du collège",
    enonce: `Inès habite à ${v(p * t, U.m)} du collège. Elle marche à ${v(p, U.m)} par minute.`,
    questions: [
      q("Durée du trajet :", rep(t, U.min), "distance", R`$${f(p * t)} \div ${p} = ${t}\ \mathrm{min}$.`),
      q(`À vélo, elle va $${b}$ fois plus vite. Distance parcourue à vélo en une minute :`, rep(p * b, U.m), "distance", R`$${b} \times ${p} = ${p * b}\ \mathrm{m}$.`),
      q("Durée du trajet à vélo :", rep(t / b, U.min), "distance", R`$${f(p * t)} \div ${p * b} ${Number.isInteger((t / b) * 100) ? "=" : "\\approx"} ${f(t / b)}\ \mathrm{min}$.`),
    ] }; }),
  exo(3, () => { const k = entier(0, 2), a = entier(3, 8), d = [[a, a, a, a], [a, 2 * a, 3 * a, 4 * a], [4 * a, 3 * a, 2 * a, a]][k], x = d.reduce((l, y) => [...l, l[l.length - 1] + y], [0]); return {
    titre: "Des positions chaque seconde",
    enonce: `On relève, toutes les secondes, la distance parcourue par une bille depuis le départ : ${x.map((y) => `$${y}$`).join(" ; ")} (en centimètres).`,
    questions: [
      q("Distance parcourue pendant la première seconde :", rep(d[0], U.cm), "evolution", R`$${x[1]} - 0 = ${d[0]}\ \mathrm{cm}$.`),
      q("Distance parcourue pendant la dernière seconde :", rep(d[3], U.cm), "evolution", R`$${x[4]} - ${x[3]} = ${d[3]}\ \mathrm{cm}$.`),
      q("Le mouvement est :", qcmMelange(MVT[k], ...MVT), "evolution", `La distance parcourue chaque seconde est ${SUITES[k][1]}.`),
      q("Vitesse moyenne sur tout le trajet, en centimètres par seconde :", rep(x[4] / 4, R`\mathrm{cm/s}`), "vitesse", R`$${x[4]} \div 4 = ${f(x[4] / 4)}\ \mathrm{cm/s}$.`),
    ] }; }),
  exo(4, () => { const w = choix([1, 1.5]), m = choix([1, 1.5]), L = (w + m) * choix([20, 24, 30, 40]); return {
    titre: "Le tapis roulant",
    enonce: `Un tapis roulant de ${v(L, U.m)} avance à ${v(w, U.mps)} par rapport au sol. Maya marche dessus à ${v(m, U.mps)} par rapport au tapis, dans le même sens. Léo reste immobile sur le tapis.`,
    questions: [
      q("Vitesse de Léo par rapport au sol :", rep(w, U.mps), "observateur", "Il avance avec le tapis."),
      q("Vitesse de Maya par rapport au sol :", rep(w + m, U.mps), "observateur", R`$${f(w)} + ${f(m)} = ${f(w + m)}\ \mathrm{m/s}$.`),
      q("Durée du trajet de Maya :", rep(L / (w + m), U.s), "distance", R`$${f(L)} \div ${f(w + m)} = ${f(L / (w + m))}\ \mathrm{s}$.`),
      q("Par rapport au tapis, Léo est :", qcmMelange("immobile", "en mouvement"), "observateur", "Sa position sur le tapis ne change pas."),
    ] }; }),
  exo(5, () => { const vt = choix([4, 5, 6]), tl = choix([1, 2]), vl = choix([400, 500, 600]), D = vl * tl, t = D / vt, s = Math.ceil(t) + entier(5, 20); return {
    titre: "Le lièvre et la tortue",
    enonce: `La course fait ${v(D, U.m)}. La tortue avance de ${v(vt, U.m)} par minute sans s'arrêter. Le lièvre court à ${v(vl, U.m)} par minute, mais dort pendant ${v(s, U.min)}.`,
    questions: [
      q("Durée de la course de la tortue :", rep(t, U.min), "distance", R`$${f(D)} \div ${vt} ${Math.abs(t * 100 - Math.round(t * 100)) < 1e-9 ? "=" : "\\approx"} ${f(t)}\ \mathrm{min}$.`),
      q("Temps passé à courir par le lièvre :", rep(tl, U.min), "distance", R`$${f(D)} \div ${vl} = ${tl}\ \mathrm{min}$.`),
      q("Durée totale pour le lièvre :", rep(s + tl, U.min, { rel: 0.004 }), "distance", R`$${s} + ${tl} = ${s + tl}\ \mathrm{min}$.`),
      q("Le gagnant est :", qcmMelange("la tortue", "le lièvre"), "decrire", "On compare les deux durées totales."),
      q("Le mouvement de la tortue est :", qcmMelange("uniforme", "accéléré", "ralenti"), "evolution", "Elle parcourt la même distance chaque minute."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
