// Banque d'exercices interactifs : physique-chimie 4e, États de la matière et modèle particulaire.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, ent, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  etats: cours("Les trois états de la matière", "1. Les trois états de la matière"),
  modele: cours("Le modèle particulaire", "2. Le modèle particulaire"),
  changements: cours("Les changements d'état", "3. Les changements d'état"),
  prevoir: fiche("Prévoir l'état physique d'un corps pur", "Prévoir l'état physique d'un corps pur"),
  courbe: fiche("Exploiter une courbe de changement d'état", "Exploiter une courbe de changement d'état"),
  masse: cours("Masse et volume lors d'un changement d'état", "5. Masse et volume lors d'un changement d'état"),
};
const C = R`\mathrm{^\circ C}`;
// [nom avec article, température de fusion, température d'ébullition]
const CORPS = [["le mercure", -39, 357], ["l'éthanol", -114, 78], ["le butane", -138, -1], ["le plomb", 327, 1749], ["l'eau pure", 0, 100], ["le dioxygène", -218, -183], ["l'aluminium", 660, 2519], ["l'acétone", -95, 56]];
const ETATS = ["solide", "liquide", "gazeux"];
const CHANGEMENTS = [["solide", "liquide", "fusion"], ["liquide", "solide", "solidification"], ["liquide", "gazeux", "vaporisation"], ["gazeux", "liquide", "liquéfaction"], ["solide", "gazeux", "sublimation"], ["gazeux", "solide", "condensation solide"]];
const autresEtats = (e) => ETATS.filter((x) => x !== e);
const maj = (s) => s[0].toUpperCase() + s.slice(1);
// Température au hasard dans l'état k (0 solide, 1 liquide, 2 gazeux), à l'écart des changements d'état et jamais sous -273 °C.
const tirer = ([, a, b], k) => { const m = Math.max(3, Math.min(15, Math.round((b - a) / 4))); return k === 0 ? entier(Math.max(-250, a - 80), a - m) : k === 1 ? entier(a + m, b - m) : entier(b + m, b + 80); };

const automatismes = [
  () => { const c = choix(CORPS), k = entier(0, 2), T = tirer(c, k); return q(`${maj(c[0])} fond à ${v(c[1], C)} et bout à ${v(c[2], C)}. Dans quel état est ce corps à ${v(T, C)} ?`, qcmMelange(ETATS[k], ...autresEtats(ETATS[k])), "prevoir", k === 0 ? R`$${f(T)} < ${f(c[1])}$ : en dessous de la température de fusion, il est solide.` : k === 1 ? R`$${f(c[1])} < ${f(T)} < ${f(c[2])}$ : entre la fusion et l'ébullition, il est liquide.` : R`$${f(T)} > ${f(c[2])}$ : au-dessus de la température d'ébullition, il est gazeux.`); },
  () => { const [a, b, n] = choix(CHANGEMENTS), autres = CHANGEMENTS.map((x) => x[2]).filter((x) => x !== n); return q(`Comment s'appelle le passage de l'état ${a} à l'état ${b} ?`, qcmMelange(n, ...autres.sort(() => Math.random() - 0.5).slice(0, 3)), "changements", `Le passage de l'état ${a} à l'état ${b} est la ${n}.`); },
  () => { const m = entier(2, 60) * 10; return q(`On laisse fondre ${v(m, U.g)} de glace. Quelle masse d'eau liquide obtient-on ?`, rep(m, U.g), "masse", "La masse se conserve lors d'un changement d'état."); },
  () => { const n = entier(8, 30); return q(`Un élève représente un solide par $${n}$ particules. Combien doit-il en dessiner après la fusion ?`, ent(n), "modele", "Le nombre de particules ne change pas : seule leur disposition change."); },
  () => { const t1 = entier(2, 8), d = entier(3, 12), T = choix([17, 44, 54, 80]); return q(`On chauffe un solide. Sa température reste égale à ${v(T, C)} entre ${v(t1, U.min)} et ${v(t1 + d, U.min)}, puis augmente de nouveau. Quelle est la durée du palier ?`, rep(d, U.min), "courbe", R`$${t1 + d} - ${t1} = ${d}\ \mathrm{min}$.`); },
  qcms("modele", [
    ["Dans un solide, les particules sont :", "Elles sont liées et bien rangées.", "serrées et ordonnées", "serrées et désordonnées", "espacées et désordonnées"],
    ["Dans un liquide, les particules sont :", "Elles se touchent mais glissent les unes sur les autres.", "serrées et désordonnées", "serrées et ordonnées", "espacées et désordonnées"],
    ["Dans un gaz, les particules sont :", "Elles sont éloignées et très agitées.", "espacées et désordonnées", "serrées et ordonnées", "serrées et désordonnées"],
    ["Entre les particules d'un gaz, il y a :", "L'air est lui-même fait de particules : entre elles, il n'y a rien.", "du vide", "de l'air", "du liquide"],
    ["Quand un corps est chauffé sans changer d'état, ses particules sont :", "La température est liée à l'agitation des particules.", "plus agitées", "moins agitées", "plus nombreuses"],
  ]),
  qcms("etats", [
    ["Quel état peut-on facilement comprimer ?", "Les particules d'un gaz sont très espacées.", "l'état gazeux", "l'état liquide", "l'état solide"],
    ["Un corps qui a un volume propre mais pas de forme propre est :", "Il prend la forme du récipient, mais son volume ne change pas.", "liquide", "solide", "gazeux"],
    ["La surface libre d'un liquide au repos est :", "Même si l'on penche le récipient.", "plane et horizontale", "parallèle au fond du récipient", "toujours bombée"],
    ["Le sable est :", "Chaque grain garde sa forme.", "un solide", "un liquide", "un gaz"],
  ]),
  qcms("changements", [
    ["Le linge qui sèche est un exemple de :", "L'eau liquide passe à l'état gazeux.", "vaporisation", "fusion", "liquéfaction", "sublimation"],
    ["La buée qui se forme sur une vitre froide est un exemple de :", "La vapeur d'eau de l'air devient liquide.", "liquéfaction", "vaporisation", "fusion", "solidification"],
    ["De la cire fondue qui durcit est un exemple de :", "Elle passe de l'état liquide à l'état solide.", "solidification", "fusion", "liquéfaction", "sublimation"],
    ["Pour faire fondre un corps, il faut :", "L'énergie sert à défaire les liaisons entre les particules.", "lui apporter de l'énergie", "lui retirer de l'énergie", "augmenter sa masse"],
  ]),
  qcms("courbe", [
    ["Sur une courbe de température, un palier montre :", "Pendant le changement d'état d'un corps pur, la température reste constante.", "le changement d'état d'un corps pur", "que l'on a arrêté de chauffer", "que le corps a disparu"],
    ["On refroidit de l'eau salée. La courbe de température :", "L'eau salée est un mélange.", "n'a pas de palier", "a un palier à 0 °C", "a un palier à 100 °C"],
    ["Pendant le palier de solidification, l'eau pure est :", "Les deux états sont présents en même temps.", "liquide et solide à la fois", "seulement liquide", "seulement solide"],
  ]),
  vfs("masse", [
    ["Quand l'eau gèle, sa masse augmente.", false, "la masse se conserve ; c'est le volume qui augmente."],
    ["Quand l'eau gèle, son volume augmente.", true, "l'eau est une exception : elle prend plus de place à l'état solide."],
    ["Lors d'un changement d'état, les particules grossissent.", false, "la taille des particules ne change pas, seulement leur disposition."],
    ["Lors d'un changement d'état, le nombre de particules reste le même.", true, "c'est pour cela que la masse se conserve."],
  ]),
];

const exercices = [
  exo(1, () => { const [a, b, n] = choix(CHANGEMENTS.slice(0, 4)), m = entier(5, 40) * 10; return {
    titre: "Un changement d'état",
    enonce: `Une masse de ${v(m, U.g)} d'un corps pur passe de l'état ${a} à l'état ${b}.`,
    questions: [
      q("Ce changement d'état est la :", qcmMelange(n, ...CHANGEMENTS.slice(0, 4).map((x) => x[2]).filter((x) => x !== n)), "changements", `De ${a} à ${b} : c'est la ${n}.`),
      q("Masse du corps à la fin :", rep(m, U.g), "masse", "La masse se conserve."),
      q("À la fin, les particules sont :", qcmMelange(b === "liquide" ? "serrées et désordonnées" : b === "solide" ? "serrées et ordonnées" : "espacées et désordonnées", "serrées et désordonnées", "serrées et ordonnées", "espacées et désordonnées"), "modele", `C'est la disposition des particules à l'état ${b}.`),
    ] }; }),
  exo(2, () => { const c = choix(CORPS), T = [0, 1, 2].map((k) => tirer(c, k)); return {
    titre: "Trois températures, trois états",
    enonce: `${maj(c[0])} a une température de fusion de ${v(c[1], C)} et une température d'ébullition de ${v(c[2], C)}.`,
    questions: [2, 0, 1].map((k) => q(`État à ${v(T[k], C)} :`, qcmMelange(ETATS[k], ...autresEtats(ETATS[k])), "prevoir", k === 0 ? "On est en dessous de la température de fusion." : k === 1 ? "On est entre la température de fusion et la température d'ébullition." : "On est au-dessus de la température d'ébullition.")) }; }),
  exo(3, () => { const [nom, T] = choix([["le naphtalène", 80], ["l'acide stéarique", 69], ["le phénol", 41]]), a = entier(1, 3) * 2, d = entier(2, 5) * 2, T0 = 20, fin = T + entier(8, 20); return {
    titre: "Lire un tableau de températures",
    enonce: R`On chauffe un solide et on relève sa température : ${v(T0, C)} au départ ; ${v(T, C)} à $t = ${a}\ \mathrm{min}$ ; ${v(T, C)} à $t = ${a + d}\ \mathrm{min}$ ; ${v(fin, C)} à $t = ${a + d + 4}\ \mathrm{min}$. La température n'a pas varié entre ${v(a, U.min)} et ${v(a + d, U.min)}.`,
    questions: [
      q("Durée du palier :", rep(d, U.min), "courbe", R`$${a + d} - ${a} = ${d}\ \mathrm{min}$.`),
      q("Température de fusion du corps :", rep(T, C, { rel: 0.005 }), "courbe", "C'est la température du palier."),
      q("Ce corps est :", qcmMelange("un corps pur", "un mélange"), "courbe", "La présence d'un palier le montre."),
      q(`État du corps à la fin, à ${v(fin, C)} :`, qcmMelange("liquide", "solide", "solide et liquide"), "courbe", `Après le palier, tout le solide a fondu. Ce corps est ${nom}.`),
    ] }; }),
  exo(4, () => { const m = entier(3, 9) * 92, V = m / 0.92, libre = choix([20, 200]), cont = m + libre; return {
    titre: "Une bouteille au congélateur",
    enonce: `Une bouteille fermée de ${v(cont, U.mL)} contient ${v(m, U.mL)} d'eau, de masse ${v(m, U.g)}. On la met au congélateur. La glace formée occupe ${v(V, U.mL)}.`,
    questions: [
      q("Masse de la glace :", rep(m, U.g, { rel: 0.005 }), "masse", "La masse se conserve lors de la solidification."),
      q("Augmentation du volume :", rep(V - m, U.mL), "masse", R`$${f(V)} - ${m} = ${f(V - m)}\ \mathrm{mL}$.`),
      q("La bouteille risque-t-elle d'éclater ?", qcmMelange(V > cont ? "oui" : "non", V > cont ? "non" : "oui"), "masse", V > cont ? R`$${f(V)} > ${f(cont)}$ : la glace n'a pas assez de place.` : R`$${f(V)} < ${f(cont)}$ : la glace a assez de place.`),
      q("Pendant la solidification, l'eau :", qcmMelange("cède de l'énergie au congélateur", "reçoit de l'énergie", "n'échange pas d'énergie"), "changements", "La solidification libère de l'énergie."),
    ] }; }),
  exo(5, () => { const d = entier(3, 7), Tb = -entier(8, 14), sel = choix([true, false]); return {
    titre: "Eau pure ou eau salée ?",
    enonce: `On refroidit un tube d'eau. ${sel ? `La température baisse sans jamais se stabiliser : elle atteint ${v(-3, C)}, ${v(-5, C)}, puis ${v(Tb, C)}.` : `La température baisse jusqu'à ${v(0, C)}, reste constante pendant ${v(d, U.min)}, puis baisse jusqu'à ${v(Tb, C)}.`}`,
    questions: [
      q("Le tube contient :", qcmMelange(sel ? "de l'eau salée" : "de l'eau pure", sel ? "de l'eau pure" : "de l'eau salée"), "courbe", sel ? "Il n'y a pas de palier : c'est un mélange." : "Le palier à 0 °C est caractéristique de l'eau pure."),
      q(`État du contenu à ${v(20, C)} :`, qcmMelange("liquide", "solide", "gazeux"), "prevoir", "À température ambiante, les deux sont liquides."),
      q("Pourquoi met-on du sel sur les routes en hiver ?", qcmMelange("l'eau salée gèle à une température plus basse", "le sel réchauffe la route", "le sel empêche la pluie de tomber"), "courbe", "L'eau salée reste liquide un peu en dessous de 0 °C."),
      q("Pendant un palier de solidification, l'agitation des particules :", qcmMelange("reste la même", "augmente", "diminue"), "modele", "La température est constante, donc l'agitation aussi."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
