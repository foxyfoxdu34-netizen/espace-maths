// Banque d'exercices interactifs : physique-chimie 6e, Mouvement et vitesse.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  point: cours("Décrire un mouvement « par rapport à »", "1. Décrire un mouvement"),
  trajectoire: cours("La forme de la trajectoire", "2. La forme de la trajectoire"),
  mesurer: cours("Mesurer une distance et une durée", "3. Mesurer une distance et une durée"),
  variable: cours("Vitesse constante ou variable", "5. Vitesse constante ou variable"),
  vitesse: fiche("Calculer une vitesse", "Calculer une vitesse"),
  duree: fiche("Calculer une durée entre deux heures", "Calculer une durée entre deux heures"),
};
const hm = (t) => `${Math.floor(t / 60)} h ${String(t % 60).padStart(2, "0")}`;

const automatismes = [
  tri("trajectoire", (x) => `Vu du sol, ${x} a un mouvement :`, { rectiligne: ["une bille qui tombe", "un ascenseur", "un train sur une voie droite"], circulaire: ["une cabine de grande roue", "le bout d'une aiguille d'horloge", "un cheval de manège simple"] }, (x, c) => (c === "rectiligne" ? "La trajectoire est une ligne droite." : "La trajectoire est un cercle.")),
  () => { const t = entier(2, 5), V = choix([4, 15, 40, 60, 80, 90, 110]); return q(`Un véhicule parcourt ${v(V * t, U.km)} en ${v(t, U.h)}, à vitesse constante. Quelle est sa vitesse ?`, rep(V, U.kmh), "vitesse", R`$\dfrac{${V * t}}{${t}} = ${V}\ \mathrm{km/h}$.`); },
  () => { const t = choix([4, 5, 10, 20]), V = entier(2, 9); return q(`Une personne parcourt ${v(V * t, U.m)} en ${v(t, U.s)}, à vitesse constante. Quelle est sa vitesse ?`, rep(V, U.mps), "vitesse", R`$\dfrac{${V * t}}{${t}} = ${V}\ \mathrm{m/s}$.`); },
  () => { const x = choix([0.5, 1.5, 2, 3.5, 7, 12]); return choix([true, false]) ? q(`Convertis ${v(x, U.km)} en mètres.`, rep(1000 * x, U.m, { rel: 0.005 }), "mesurer", R`$${f(x)} \times 1\,000 = ${f(1000 * x)}\ \mathrm{m}$.`) : q(`Convertis ${v(1000 * x, U.m)} en kilomètres.`, rep(x, U.km, { rel: 0.005 }), "mesurer", R`$${f(1000 * x)} \div 1\,000 = ${f(x)}\ \mathrm{km}$.`); },
  () => { const x = entier(2, 9), h = choix([true, false]); return q(`Convertis ${v(x, h ? U.h : U.min)} en ${h ? "minutes" : "secondes"}.`, rep(60 * x, h ? U.min : U.s, { rel: 0.004 }), "mesurer", R`$${x} \times 60 = ${60 * x}\ \mathrm{${h ? "min" : "s"}}$.`); },
  () => { const a = 60 * entier(7, 16) + 5 * entier(1, 11), d = 5 * entier(3, 20); return q(`Un trajet commence à ${hm(a)} et finit à ${hm(a + d)}. Quelle est sa durée en minutes ?`, rep(d, U.min, { abs: 0.4 }), "duree", `De ${hm(a)} à ${hm(a + d)}, il s'écoule ${d} minutes.`); },
  qcms("variable", [
    ["Un objet parcourt la même distance à chaque seconde. Sa vitesse est :", "Le mouvement est uniforme.", "constante", "variable", "nulle"],
    ["Les positions relevées sont de plus en plus écartées. L'objet :", "Il parcourt plus de distance à chaque fois.", "accélère", "ralentit", "s'arrête"],
    ["Une voiture freine. Sa vitesse :", "Elle ralentit.", "diminue", "augmente", "reste constante"],
  ]),
  qcms("point", [
    ["Nora est assise dans un bus qui roule. Elle est immobile par rapport :", "Sa position dans le bus ne change pas.", "au bus", "au trottoir", "aux arbres de la rue"],
    ["Tom est assis dans un train qui roule. Par rapport au quai, il est :", "Il s'éloigne du quai.", "en mouvement", "immobile"],
  ]),
  vfs("point", [
    ["Pour décrire un mouvement, il faut préciser par rapport à quoi.", true, "le même objet peut être immobile ou en mouvement selon le point de vue."],
    ["Un livre posé dans une voiture qui roule est en mouvement par rapport à la route.", true, "il avance avec la voiture."],
  ]),
  vfs("variable", [
    ["Une voiture qui démarre a une vitesse constante.", false, "sa vitesse augmente."],
    ["Un tapis roulant de magasin a une vitesse constante.", true, "il avance de la même distance à chaque seconde."],
  ]),
];

const exercices = [
  exo(1, () => { const [x, o, a] = choix([["Un passager est assis dans un avion en vol", "l'avion", "le sol"], ["Une élève est assise dans un bus qui roule", "le bus", "la route"], ["Un enfant est assis sur un cheval de manège qui tourne", "le cheval", "le sol"]]); return {
    titre: "Immobile ou en mouvement ?",
    enonce: `${x}.`,
    questions: [
      q(`Par rapport ${o === "l'avion" ? "à l'avion" : "au " + o.slice(3)}, cette personne est :`, qcmMelange("immobile", "en mouvement"), "point", "Sa position ne change pas de ce point de vue."),
      q(`Par rapport ${a === "le sol" ? "au sol" : "à la route"}, elle est :`, qcmMelange("en mouvement", "immobile"), "point", "Sa position change de ce point de vue."),
    ] }; }),
  exo(2, () => { const V = choix([60, 70, 80, 90]), t = entier(2, 4), W = choix([100, 110, 120]), s = entier(2, 3); return {
    titre: "Un trajet en deux parties",
    enonce: `Une voiture parcourt ${v(V * t, U.km)} en ${v(t, U.h)}, puis ${v(W * s, U.km)} en ${v(s, U.h)}. La vitesse est constante dans chaque partie.`,
    questions: [
      q("Vitesse dans la première partie :", rep(V, U.kmh), "vitesse", R`$\dfrac{${V * t}}{${t}} = ${V}\ \mathrm{km/h}$.`),
      q("Vitesse dans la deuxième partie :", rep(W, U.kmh), "vitesse", R`$\dfrac{${W * s}}{${s}} = ${W}\ \mathrm{km/h}$.`),
      q("Distance totale :", rep(V * t + W * s, U.km, { rel: 0.005 }), "mesurer", R`$${V * t} + ${W * s} = ${V * t + W * s}\ \mathrm{km}$.`),
    ] }; }),
  exo(3, () => { const p = choix([5, 10, 15, 20, 30]), n = 5, x = entier(7, 10); return {
    titre: "Le robot programmé",
    enonce: `Un robot avance en ligne droite. Positions relevées toutes les secondes, en centimètres : ${[0, 1, 2, 3, 4, 5].map((k) => k * p).join(" ; ")}.`,
    questions: [
      q("Sa vitesse est :", qcmMelange("constante", "variable"), "variable", "Il parcourt la même distance à chaque seconde."),
      q("Sa trajectoire est :", qcmMelange("rectiligne", "circulaire"), "trajectoire", "Il avance en ligne droite."),
      q("Sa vitesse en centimètres par seconde :", rep(p, U.cms), "vitesse", R`$\dfrac{${n * p}}{${n}} = ${p}\ \mathrm{cm/s}$.`),
      q(`Distance parcourue après ${v(x, U.s)} :`, rep(x * p, U.cm), "variable", R`$${x} \times ${p} = ${x * p}\ \mathrm{cm}$.`),
    ] }; }),
  exo(4, () => { const m = choix([2, 3, 4]), V = entier(3, 6), W = V + choix([-1, 1]), t = choix([50, 80, 100]); return {
    titre: "Qui court le plus vite ?",
    enonce: `Zoé court ${v(V * 60 * m, U.m)} en ${v(m, U.min)}. Hugo court ${v(W * t, U.m)} en ${v(t, U.s)}. Leurs vitesses sont constantes.`,
    questions: [
      q("Durée de la course de Zoé, en secondes :", rep(60 * m, U.s, { rel: 0.004 }), "mesurer", R`$${m} \times 60 = ${60 * m}\ \mathrm{s}$.`),
      q("Vitesse de Zoé :", rep(V, U.mps), "vitesse", R`$\dfrac{${f(V * 60 * m)}}{${60 * m}} = ${V}\ \mathrm{m/s}$.`),
      q("Vitesse de Hugo :", rep(W, U.mps), "vitesse", R`$\dfrac{${W * t}}{${t}} = ${W}\ \mathrm{m/s}$.`),
      q("Qui court le plus vite ?", qcmMelange(V > W ? "Zoé" : "Hugo", V > W ? "Hugo" : "Zoé"), "vitesse", R`On compare $${V}\ \mathrm{m/s}$ et $${W}\ \mathrm{m/s}$.`),
    ] }; }),
  exo(5, () => { const h = entier(7, 9), a = choix([10, 20, 25, 40]), t = choix([1, 2]), V = choix([60, 80, 90]), p = choix([15, 30]), dep = 60 * h + a, ar = dep + 60 * t + p + 30; return {
    titre: "Le voyage scolaire",
    enonce: `Un car part à ${hm(dep)}. Il roule ${v(t, U.h)} et parcourt ${v(V * t, U.km)}, s'arrête ${v(p, U.min)}, puis roule encore ${v(30, U.min)} et parcourt ${v(V / 2, U.km)}.`,
    questions: [
      q("Vitesse pendant la première partie :", rep(V, U.kmh), "vitesse", t === 1 ? R`Il parcourt $${V}\ \mathrm{km}$ en une heure : $${V}\ \mathrm{km/h}$.` : R`$\dfrac{${V * t}}{${t}} = ${V}\ \mathrm{km/h}$.`),
      q("Distance totale :", rep(V * t + V / 2, U.km, { rel: 0.01 }), "mesurer", R`$${V * t} + ${V / 2} = ${V * t + V / 2}\ \mathrm{km}$.`),
      q("Durée totale du voyage, en minutes :", rep(60 * t + p + 30, U.min, { rel: 0.004 }), "duree", R`$${60 * t} + ${p} + 30 = ${60 * t + p + 30}\ \mathrm{min}$.`),
      q("Heure d'arrivée :", qcmMelange(hm(ar), hm(ar - p), hm(ar - 30), hm(ar + 60)), "duree", `Départ à ${hm(dep)}, plus ${60 * t + p + 30} minutes : arrivée à ${hm(ar)}.`),
      q("Pendant l'arrêt, la vitesse du car par rapport à la route est :", qcmMelange("nulle", "constante et égale à celle du trajet", "de plus en plus grande"), "variable", "Le car est immobile."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
