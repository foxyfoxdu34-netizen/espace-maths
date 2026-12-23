// Banque d'exercices interactifs : physique-chimie 3e, Mouvement et vitesse.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  relativite: cours("Relativité du mouvement", "1. Référentiel et relativité du mouvement"),
  trajectoire: cours("Trajectoire", "2. Trajectoire"),
  calculer: fiche("Calculer une vitesse, une distance ou une durée", "Calculer une vitesse, une distance ou une durée"),
  convertir: fiche("Convertir des km/h en m/s", "Convertir des km/h en m/s"),
  vitesse: cours("Direction, sens et valeur de la vitesse", "4. Direction, sens et valeur de la vitesse"),
  nature: cours("Mouvement uniforme, accéléré, ralenti", "5. Mouvement uniforme, accéléré, ralenti"),
  chrono: fiche("Décrire un mouvement sur une chronophotographie", "Décrire un mouvement à partir d'une chronophotographie"),
  arret: cours("Distance d'arrêt d'un véhicule", "6. Distance d'arrêt d'un véhicule"),
};
// Suites de distances entre deux positions successives, selon le mouvement
const ecarts = (type) => { const a = entier(2, 4), p = entier(1, 2); const t = [0, 1, 2, 3].map((i) => a + (type === "uniforme" ? 0 : i * p)); return type === "ralenti" ? t.reverse() : t; };
const pourquoi = { uniforme: "Les distances parcourues pendant des durées égales sont égales : la vitesse est constante.", accéléré: "Les distances parcourues pendant des durées égales augmentent : la vitesse augmente.", ralenti: "Les distances parcourues pendant des durées égales diminuent : la vitesse diminue." };

const automatismes = [
  () => { const x = entier(3, 14), t = entier(5, 60); return q(`Un cycliste parcourt ${v(x * t, U.m)} en ${v(t, U.s)}. Quelle est sa vitesse moyenne ?`, rep(x, U.mps), "calculer", R`$v = \dfrac{d}{t} = \dfrac{${f(x * t)}}{${t}} = ${x}\ \mathrm{m/s}$.`); },
  () => { const x = entier(4, 13) * 10, t = choix([0.5, 1.5, 2, 2.5, 3, 4]); return q(`Un véhicule roule à ${v(x, U.kmh)} pendant ${v(t, U.h)}. Quelle distance parcourt-il ?`, rep(x * t, U.km), "calculer", R`$d = v \times t = ${x} \times ${f(t)} = ${f(x * t)}\ \mathrm{km}$.`); },
  () => { const x = entier(2, 25), t = entier(4, 80); return q(`À la vitesse constante de ${v(x, U.mps)}, combien de temps faut-il pour parcourir ${v(x * t, U.m)} ?`, rep(t, U.s), "calculer", R`$t = \dfrac{d}{v} = \dfrac{${f(x * t)}}{${x}} = ${t}\ \mathrm{s}$.`); },
  () => { const x = choix([18, 30, 36, 50, 54, 72, 80, 90, 108, 110, 130]); return q(`Convertis ${v(x, U.kmh)} en m/s.`, rep(x / 3.6, U.mps), "convertir", R`On divise par $3{,}6$ : $\dfrac{${x}}{3{,}6} ${eg(x / 3.6)}\ \mathrm{m/s}$.`); },
  () => { const x = choix([2, 5, 8, 10, 12, 15, 20, 25, 30, 340]); return q(`Convertis ${v(x, U.mps)} en km/h.`, rep(x * 3.6, U.kmh), "convertir", R`On multiplie par $3{,}6$ : $${x} \times 3{,}6 = ${f(x * 3.6)}\ \mathrm{km/h}$.`); },
  () => { const m = choix([12, 15, 20, 30, 40, 45]), x = choix([20, 40, 60, 80, 120]); return q(`Un bus parcourt ${v(x * m / 60, U.km)} en ${v(m, U.min)}. Quelle est sa vitesse moyenne en km/h ?`, rep(x, U.kmh), "calculer", R`$${m}\ \mathrm{min} = ${f(m / 60)}\ \mathrm{h}$, donc $v = \dfrac{${f(x * m / 60)}}{${f(m / 60)}} \approx ${x}\ \mathrm{km/h}$.`); },
  () => { const t = choix(["uniforme", "accéléré", "ralenti"]), e = ecarts(t); return q(`Sur une chronophotographie, les distances entre deux positions successives d'un objet sont : ${e.map((x) => v(x, U.cm)).join(", ")}. Son mouvement est :`, qcmMelange(t, ...["uniforme", "accéléré", "ralenti"].filter((x) => x !== t)), "chrono", pourquoi[t]); },
  () => { const r = entier(8, 25), fr = entier(10, 60); return q(`La distance de réaction d'un conducteur est ${v(r, U.m)} et la distance de freinage est ${v(fr, U.m)}. Quelle est la distance d'arrêt ?`, rep(r + fr, U.m), "arret", R`$d_{\text{arrêt}} = d_{\text{réaction}} + d_{\text{freinage}} = ${r} + ${fr} = ${r + fr}\ \mathrm{m}$.`); },
  qcms("relativite", [
    ["Un passager est assis dans un train qui roule. Par rapport au train, il est :", "Sa position ne change pas par rapport au train.", "immobile", "en mouvement", "en mouvement accéléré"],
    ["Un passager est assis dans un train qui roule. Par rapport au quai, il est :", "Sa position change par rapport au quai.", "en mouvement", "immobile"],
    ["Pour décrire un mouvement, il faut d'abord préciser :", "Le même objet peut être immobile ou en mouvement selon l'objet de référence.", "l'objet de référence (le référentiel)", "la masse de l'objet", "la couleur de l'objet"],
  ]),
  qcms("trajectoire", [
    ["La trajectoire d'un objet est :", "C'est la ligne formée par ses positions au cours du temps.", "l'ensemble des positions qu'il occupe au cours du temps", "la distance qu'il parcourt en une seconde", "la durée du mouvement"],
    ["La trajectoire d'une nacelle de grande roue, par rapport au sol, est :", "Elle décrit un cercle autour de l'axe.", "circulaire", "rectiligne", "quelconque"],
    ["La trajectoire d'une pomme qui tombe d'un arbre, sans vent, est :", "Elle suit une droite verticale.", "rectiligne", "circulaire"],
  ]),
  qcms("vitesse", [
    ["Une vitesse est caractérisée par :", "Deux voitures à la même valeur de vitesse peuvent rouler dans des sens opposés.", "une direction, un sens et une valeur", "une valeur seulement", "une masse et une durée"],
    ["Un manège tourne régulièrement. La vitesse d'un cheval de bois :", "La trajectoire est un cercle : la direction change à chaque instant.", "change de direction mais garde la même valeur", "est constante en direction et en valeur", "change de valeur seulement"],
    ["Deux voitures se croisent sur une route droite, à la même valeur de vitesse. Leurs vitesses ont :", "Elles roulent le long de la même droite, l'une vers l'autre.", "la même direction mais des sens opposés", "le même sens", "des directions différentes"],
  ]),
  vfs("arret", [
    ["Quand la vitesse double, la distance de freinage est environ multipliée par 4.", true, "la distance de freinage est proportionnelle au carré de la vitesse."],
    ["Le téléphone au volant augmente la distance de réaction.", true, "le conducteur met plus de temps à réagir."],
    ["Sur route mouillée, la distance de freinage diminue.", false, "les pneus adhèrent moins : elle augmente."],
    ["L'alcool n'a pas d'effet sur la distance d'arrêt.", false, "il allonge le temps de réaction, donc la distance de réaction."],
  ]),
  vfs("nature", [
    ["Dans un mouvement uniforme, la valeur de la vitesse est constante.", true, "c'est la définition d'un mouvement uniforme."],
    ["Un mouvement circulaire ne peut pas être uniforme.", false, "une aiguille de montre a un mouvement circulaire et uniforme."],
    ["Une voiture qui freine en ligne droite a un mouvement rectiligne ralenti.", true, "sa trajectoire est une droite et sa vitesse diminue."],
  ]),
];

const exercices = [
  exo(1, () => { const x = entier(3, 6), t = entier(5, 20); const d = x * t * 60; return {
    titre: "Un tour de stade",
    enonce: `Une élève court ${v(d, U.m)} en ${v(t, U.min)} à vitesse constante.`,
    questions: [
      q("Durée de la course en secondes :", rep(t * 60, U.s), "calculer", R`$${t} \times 60 = ${f(t * 60)}\ \mathrm{s}$.`),
      q("Vitesse en m/s :", rep(x, U.mps), "calculer", R`$v = \dfrac{${f(d)}}{${f(t * 60)}} = ${x}\ \mathrm{m/s}$.`),
      q("Vitesse en km/h :", rep(x * 3.6, U.kmh), "convertir", R`$${x} \times 3{,}6 = ${f(x * 3.6)}\ \mathrm{km/h}$.`),
      q("Dans la ligne droite, son mouvement est :", qcmMelange("rectiligne et uniforme", "circulaire et uniforme", "rectiligne et ralenti"), "nature", "Trajectoire droite et vitesse constante."),
    ] }; }),
  exo(2, () => { const t = choix(["uniforme", "accéléré", "ralenti"]), e = ecarts(t), s = e.reduce((a, b) => a + b); return {
    titre: "Analyser une chronophotographie",
    enonce: `On photographie une bille toutes les $0{,}1\\ \\mathrm{s}$. Elle se déplace en ligne droite. Distances entre deux positions successives : ${e.map((x) => v(x, U.cm)).join(" ; ")}.`,
    questions: [
      q("Le mouvement de la bille est :", qcmMelange(`rectiligne et ${t}`, ...["uniforme", "accéléré", "ralenti"].filter((x) => x !== t).map((x) => `rectiligne et ${x}`)), "chrono", pourquoi[t]),
      q("Distance totale parcourue, en cm :", rep(s, U.cm), "chrono", `$${e.join(" + ")} = ${s}\\ \\mathrm{cm}$.`),
      q("Durée totale du mouvement étudié :", rep(0.4, U.s), "chrono", R`Il y a $4$ intervalles : $4 \times 0{,}1 = 0{,}4\ \mathrm{s}$.`),
      q("Vitesse moyenne en m/s :", rep(s / 40, U.mps), "calculer", R`$v = \dfrac{${f(s / 100)}}{0{,}4} ${eg(s / 40)}\ \mathrm{m/s}$.`),
    ] }; }),
  exo(3, () => { const tr = choix([60, 80, 100]); const w = choix([1, 2]); return {
    titre: "Marcher sur un tapis roulant",
    enonce: `Dans un aéroport, un tapis roulant avance à ${v(w, U.mps)} par rapport au sol. Lina marche sur le tapis, dans le même sens, à $1{,}5\\ \\mathrm{m/s}$ par rapport au tapis. Hugo reste immobile sur le tapis. Le tapis mesure ${v(tr, U.m)}.`,
    questions: [
      q("Vitesse de Hugo par rapport au sol :", rep(w, U.mps), "relativite", "Hugo avance avec le tapis."),
      q("Vitesse de Lina par rapport au sol :", rep(w + 1.5, U.mps), "relativite", R`Les vitesses s'ajoutent : $${w} + 1{,}5 = ${f(w + 1.5)}\ \mathrm{m/s}$.`),
      q("Par rapport au tapis, Hugo est :", qcmMelange("immobile", "en mouvement"), "relativite", "Sa position sur le tapis ne change pas."),
      q("Durée mise par Lina pour atteindre le bout du tapis :", rep(tr / (w + 1.5), U.s), "calculer", R`$t = \dfrac{${tr}}{${f(w + 1.5)}} ${eg(tr / (w + 1.5))}\ \mathrm{s}$.`),
    ] }; }),
  exo(4, () => { const x = choix([50, 80, 90, 110, 130]), F = { 50: 14, 80: 36, 90: 45, 110: 67, 130: 93 }[x], r = x / 3.6; return {
    titre: "Distance d'arrêt",
    enonce: `Une voiture roule à ${v(x, U.kmh)} sur route sèche. Le conducteur, attentif, réagit en $1\\ \\mathrm{s}$. À cette vitesse, la distance de freinage est de ${v(F, U.m)}.`,
    questions: [
      q("Vitesse de la voiture en m/s :", rep(r, U.mps), "convertir", R`$\dfrac{${x}}{3{,}6} ${eg(r)}\ \mathrm{m/s}$.`),
      q("Distance parcourue pendant le temps de réaction :", rep(r, U.m), "arret", R`$d = v \times t = ${f(r)} \times 1 ${eg(r)}\ \mathrm{m}$.`),
      q("Distance d'arrêt :", rep(r + F, U.m), "arret", R`$${f(r)} + ${F} ${eg(r + F)}\ \mathrm{m}$.`),
      q("Avec un téléphone, le temps de réaction passe à $2\\ \\mathrm{s}$. Nouvelle distance d'arrêt :", rep(2 * r + F, U.m), "arret", R`$2 \times ${f(r)} + ${F} ${eg(2 * r + F)}\ \mathrm{m}$.`),
    ] }; }),
  exo(5, () => { const d = entier(4, 9) * 20, a = choix([80, 100]), tmin = d / a * 60, x2 = a + 20; return {
    titre: "Gagner du temps en roulant plus vite ?",
    enonce: `Un automobiliste doit parcourir ${v(d, U.km)}. Il hésite entre rouler à ${v(a, U.kmh)} et rouler à ${v(x2, U.kmh)}.`,
    questions: [
      q(`Durée du trajet à ${v(a, U.kmh)}, en minutes :`, rep(tmin, U.min), "calculer", R`$t = \dfrac{${d}}{${a}} = ${f(d / a)}\ \mathrm{h}$, soit $${f(d / a)} \times 60 = ${f(tmin)}\ \mathrm{min}$.`),
      q(`Durée du trajet à ${v(x2, U.kmh)}, en minutes :`, rep(d / x2 * 60, U.min), "calculer", R`$t = \dfrac{${d}}{${x2}} ${eg(d / x2)}\ \mathrm{h}$, soit $${f(d / x2 * 60)}\ \mathrm{min}$.`),
      q("Temps gagné, en minutes :", rep(tmin - d / x2 * 60, U.min, { abs: 0.6 }), "calculer", R`$${f(tmin)} - ${f(d / x2 * 60)} ${eg(tmin - d / x2 * 60)}\ \mathrm{min}$.`),
      q(`La distance de freinage est proportionnelle au carré de la vitesse. Par combien est-elle multipliée quand on passe de ${v(a, U.kmh)} à ${v(x2, U.kmh)} ?`, rep((x2 / a) ** 2), "arret", R`$\left(\dfrac{${x2}}{${a}}\right)^2 ${eg((x2 / a) ** 2)}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
