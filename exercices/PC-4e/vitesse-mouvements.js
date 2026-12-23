// Banque d'exercices interactifs : physique-chimie 4e, Vitesse et types de mouvement.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  decrire: cours("Décrire un mouvement", "1. Décrire un mouvement"),
  calculer: fiche("Calculer une vitesse, une distance ou une durée", "Calculer une vitesse, une distance ou une durée"),
  convertir: fiche("Convertir une vitesse", "Convertir une vitesse"),
  chrono: fiche("Décrire un mouvement à partir d'une chronophotographie", "Décrire un mouvement à partir d'une chronophotographie"),
  types: cours("Mouvement uniforme, accéléré ou ralenti", "4. Mouvement uniforme, accéléré ou ralenti"),
  direction: cours("Direction et sens de la vitesse", "5. Direction et sens de la vitesse"),
};
const cms = R`\mathrm{cm/s}`;
const TYPES = ["uniforme", "accéléré", "ralenti"];
const ecarts = () => { const k = entier(0, 2), a = entier(2, 6); return [k, k === 0 ? [a, a, a, a] : k === 1 ? [a, a + 1, a + 2, a + 3] : [a + 3, a + 2, a + 1, a]]; };
const type = (k) => qcmMelange(TYPES[k], ...TYPES.filter((_, i) => i !== k));
const POURQUOI = ["Les écarts sont égaux : la vitesse est constante.", "Les écarts augmentent : la vitesse augmente.", "Les écarts diminuent : la vitesse diminue."];

const automatismes = [
  () => { const x = entier(3, 25), t = entier(2, 12); return q(`Un objet parcourt ${v(x * t, U.m)} en ${v(t, U.s)}. Quelle est sa vitesse moyenne ?`, rep(x, U.mps), "calculer", R`$v = \dfrac{d}{t} = \dfrac{${x * t}}{${t}} = ${x}\ \mathrm{m/s}$.`); },
  () => { const x = entier(3, 18) * 5, t = entier(2, 6); return q(`Une voiture parcourt ${v(x * t, U.km)} en ${v(t, U.h)}. Quelle est sa vitesse moyenne ?`, rep(x, U.kmh), "calculer", R`$v = \dfrac{${x * t}}{${t}} = ${x}\ \mathrm{km/h}$.`); },
  () => { const x = entier(2, 18) * 5, t = choix([0.5, 1.5, 2, 3]); return q(`Quelle distance parcourt-on en ${v(t, U.h)} à la vitesse de ${v(x, U.kmh)} ?`, rep(x * t, U.km), "calculer", R`$d = v \times t = ${x} \times ${f(t)} = ${f(x * t)}\ \mathrm{km}$.`); },
  () => { const x = entier(3, 25), t = entier(4, 40); return q(`Combien de secondes faut-il pour parcourir ${v(x * t, U.m)} à ${v(x, U.mps)} ?`, rep(t, U.s), "calculer", R`$t = \dfrac{d}{v} = \dfrac{${x * t}}{${x}} = ${t}\ \mathrm{s}$.`); },
  () => { const x = entier(2, 35); return q(`Convertis ${v(x, U.mps)} en km/h.`, rep(3.6 * x, U.kmh), "convertir", R`$${x} \times 3{,}6 = ${f(3.6 * x)}\ \mathrm{km/h}$.`); },
  () => { const x = 5 * entier(1, 8); return q(`Convertis ${v(3.6 * x, U.kmh)} en m/s.`, rep(x, U.mps), "convertir", R`$${f(3.6 * x)} \div 3{,}6 = ${x}\ \mathrm{m/s}$.`); },
  () => { const [m, h] = choix([[15, 0.25], [30, 0.5], [45, 0.75], [90, 1.5], [6, 0.1], [12, 0.2], [150, 2.5]]); return q(`Convertis ${v(m, U.min)} en heures (nombre décimal).`, rep(h, U.h), "calculer", R`$${m} \div 60 = ${f(h)}\ \mathrm{h}$.`); },
  () => { const [k, e] = ecarts(); return q(`Sur une chronophotographie en ligne droite, les distances entre deux positions successives sont : ${e.map((x) => v(x, U.cm)).join(" ; ")}. Le mouvement est rectiligne :`, type(k), "chrono", POURQUOI[k]); },
  qcms("decrire", [
    ["La trajectoire d'un mouvement rectiligne est :", "Rectiligne vient de « ligne droite ».", "une droite", "un cercle", "une courbe quelconque"],
    ["Le mouvement d'une cabine de grande roue par rapport au sol est :", "Elle décrit un cercle.", "circulaire", "rectiligne", "nul"],
    ["Une passagère est assise dans un bus qui roule. Par rapport au bus, elle est :", "Sa position dans le bus ne change pas.", "immobile", "en mouvement rectiligne", "en mouvement circulaire"],
    ["Une passagère est assise dans un bus qui roule. Par rapport à la route, elle est :", "Sa position par rapport à la route change.", "en mouvement", "immobile"],
    ["La trajectoire d'un ballon de basket lancé vers le panier est :", "Ce n'est ni une droite, ni un cercle.", "une courbe", "une droite", "un cercle"],
  ]),
  vfs("types", [
    ["Dans un mouvement uniforme, la valeur de la vitesse ne change pas.", true, "c'est la définition du mouvement uniforme."],
    ["Un mouvement uniforme est toujours rectiligne.", false, "un mouvement circulaire peut aussi être uniforme."],
    ["Une pierre qu'on lâche a un mouvement accéléré.", true, "sa vitesse augmente pendant la chute."],
    ["Une voiture qui freine a un mouvement accéléré.", false, "sa vitesse diminue : le mouvement est ralenti."],
  ]),
  qcms("direction", [
    [R`Deux voitures se croisent sur une route droite, à $50\ \mathrm{km/h}$ chacune. Leurs vitesses ont :`, "Elles roulent sur la même droite, l'une vers l'autre.", "la même direction et des sens opposés", "le même sens", "des directions différentes"],
    ["Pour décrire complètement une vitesse, il faut :", "Les trois sont nécessaires.", "sa direction, son sens et sa valeur", "seulement sa valeur", "seulement son sens"],
    ["« Vertical » indique :", "La direction est une droite ; le sens serait « vers le haut » ou « vers le bas ».", "une direction", "un sens", "une valeur"],
  ]),
];

const exercices = [
  exo(1, () => { const x = 5 * entier(1, 5), t = entier(4, 20); return {
    titre: "Une vitesse, deux unités",
    enonce: `Une voiture parcourt ${v(x * t, U.m)} en ${v(t, U.s)}.`,
    questions: [
      q("Vitesse moyenne en m/s :", rep(x, U.mps), "calculer", R`$\dfrac{${x * t}}{${t}} = ${x}\ \mathrm{m/s}$.`),
      q("Vitesse moyenne en km/h :", rep(3.6 * x, U.kmh), "convertir", R`$${x} \times 3{,}6 = ${f(3.6 * x)}\ \mathrm{km/h}$.`),
      q(`Distance parcourue en ${v(60, U.s)} à cette vitesse :`, rep(60 * x, U.m), "calculer", R`$${x} \times 60 = ${f(60 * x)}\ \mathrm{m}$.`),
    ] }; }),
  exo(2, () => { const [m, h] = choix([[15, 0.25], [30, 0.5], [45, 0.75]]), x = choix([20, 40, 60, 80]), d2 = x * choix([2, 3]); return {
    titre: "Un trajet en bus",
    enonce: `Un bus roule à une vitesse moyenne de ${v(x, U.kmh)}.`,
    questions: [
      q(`${v(m, U.min)} en heures :`, rep(h, U.h), "calculer", R`$${m} \div 60 = ${f(h)}\ \mathrm{h}$.`),
      q(`Distance parcourue en ${v(m, U.min)} :`, rep(x * h, U.km), "calculer", R`$d = ${x} \times ${f(h)} = ${f(x * h)}\ \mathrm{km}$.`),
      q(`Durée pour parcourir ${v(d2, U.km)} :`, rep(d2 / x, U.h), "calculer", R`$t = \dfrac{${d2}}{${x}} = ${d2 / x}\ \mathrm{h}$.`),
    ] }; }),
  exo(3, () => { const [k, e] = ecarts(), d = e.reduce((a, b) => a + b, 0), dt = 0.1; return {
    titre: "Une chronophotographie",
    enonce: `Une bille roule en ligne droite. On la photographie toutes les ${v(dt, U.s)}. Les distances entre deux positions successives sont : ${e.map((x) => v(x, U.cm)).join(" ; ")}.`,
    questions: [
      q("Le mouvement de la bille est rectiligne :", type(k), "chrono", POURQUOI[k]),
      q("Distance totale parcourue :", rep(d, U.cm), "chrono", R`$${e.join(" + ")} = ${d}\ \mathrm{cm}$.`),
      q("Durée totale :", rep(0.4, U.s), "chrono", R`Il y a $4$ intervalles : $4 \times 0{,}1 = 0{,}4\ \mathrm{s}$.`),
      q("Vitesse moyenne, en cm/s :", rep(d / 0.4, cms), "calculer", R`$v = \dfrac{${d}}{0{,}4} = ${f(d / 0.4)}\ \mathrm{cm/s}$.`),
    ] }; }),
  exo(4, () => { const [d1, m1, d2, m2, p] = choix([[3, 15, 2, 10, 5], [4, 20, 5, 30, 10], [6, 30, 3, 20, 10], [2, 10, 6, 40, 10]]), D = d1 + d2, T = m1 + m2 + p; return {
    titre: "Une course avec une pause",
    enonce: `Une coureuse parcourt ${v(d1, U.km)} en ${v(m1, U.min)}, se repose ${v(p, U.min)}, puis parcourt ${v(d2, U.km)} en ${v(m2, U.min)}.`,
    questions: [
      q("Vitesse moyenne sur la première partie, en km/h :", rep(d1 * 60 / m1, U.kmh), "calculer", R`${v(d1, U.km)} en ${v(m1, U.min)}, donc $${d1} \times ${60 / m1} = ${d1 * 60 / m1}\ \mathrm{km}$ en une heure.`),
      q("Durée totale, pause comprise :", rep(T, U.min), "calculer", R`$${m1} + ${p} + ${m2} = ${T}\ \mathrm{min}$.`),
      q("Vitesse moyenne sur tout le trajet, pause comprise, en km/h :", rep(D * 60 / T, U.kmh), "calculer", R`$t = ${T} \div 60${Number.isInteger(T / 6) ? ` = ${f(T / 60)}` : ""}\ \mathrm{h}$ et $v = \dfrac{${D}}{${T} \div 60} = ${f(D * 60 / T)}\ \mathrm{km/h}$.`),
      q("Pendant la pause, par rapport au sol, la coureuse est :", qcmMelange("immobile", "en mouvement uniforme", "en mouvement ralenti"), "decrire", "Sa position ne change pas."),
    ] }; }),
  exo(5, () => { const x = choix([20, 25, 30]), t = choix([200, 240, 300]), d = x * t, lim = choix([80, 90]), kmh = 3.6 * x, inf = kmh > lim; return {
    titre: "Le radar tronçon",
    enonce: `Un radar mesure la durée de passage des voitures sur une portion de ${v(d / 1000, U.km)}, limitée à ${v(lim, U.kmh)}. Une voiture met ${v(t, U.s)}.`,
    questions: [
      q("Longueur de la portion, en mètres :", rep(d, U.m, { rel: 0.005 }), "calculer", R`$${f(d / 1000)} \times 1\,000 = ${f(d)}\ \mathrm{m}$.`),
      q("Vitesse moyenne en m/s :", rep(x, U.mps), "calculer", R`$\dfrac{${f(d)}}{${t}} = ${x}\ \mathrm{m/s}$.`),
      q("Vitesse moyenne en km/h :", rep(kmh, U.kmh), "convertir", R`$${x} \times 3{,}6 = ${kmh}\ \mathrm{km/h}$.`),
      q("Le conducteur :", qcmMelange(inf ? "dépasse la limitation" : "respecte la limitation", inf ? "respecte la limitation" : "dépasse la limitation"), "calculer", R`$${kmh} ${inf ? ">" : kmh === lim ? "=" : "<"} ${lim}$.`),
      q(`Distance parcourue pendant ${v(2, U.s)} d'inattention à cette vitesse :`, rep(2 * x, U.m), "calculer", R`$${x} \times 2 = ${2 * x}\ \mathrm{m}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
