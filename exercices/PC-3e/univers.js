// Banque d'exercices interactifs : physique-chimie 3e, L'Univers et l'origine de la matière.
import { entier, choix, qcmMelange, melanger } from "../outils.js";
import { R, f, eg, v, rep, ent, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  structure: cours("La structure de l'Univers", "1. La structure de l'Univers"),
  systeme: cours("Le système solaire", "2. Le système solaire"),
  annee: cours("L'année-lumière", "3. L'année-lumière"),
  convertir: fiche("Convertir en années-lumière", "Convertir une distance en années-lumière"),
  comparer: fiche("Comparer des distances astronomiques", "Comparer des distances astronomiques"),
  duree: fiche("Durée de trajet de la lumière", "Calculer la durée de trajet de la lumière"),
  histoire: cours("Histoire de l'Univers", "4. Histoire de l'Univers"),
  origine: cours("L'origine de la matière", "5. L'origine de la matière"),
};

const AL = 9.5e12; // km
const DAL = R`$1\ \text{a.l.} = 9{,}5 \times 10^{12}\ \mathrm{km}$`;
const ETOILES = [["Proxima du Centaure", 4.2], ["Sirius", 8.6], ["Véga", 25], ["Arcturus", 37], ["Aldébaran", 65]];
const PLANETES = ["Mercure", "Vénus", "la Terre", "Mars", "Jupiter", "Saturne", "Uranus", "Neptune"];
// [planète, distance au Soleil en km]
const DIST = [["Mercure", 5.8e7], ["Vénus", 1.08e8], ["la Terre", 1.5e8], ["Mars", 2.28e8], ["Jupiter", 7.8e8], ["Saturne", 1.43e9], ["Uranus", 2.87e9], ["Neptune", 4.5e9]];
const C = 300000;

const automatismes = [
  () => { const [n, d] = choix(ETOILES); return q(R`L'étoile ${n} est à ${v(d, U.al)} de la Terre. Quelle est cette distance en km ? (${DAL})`, rep(d * AL, U.km), "convertir", R`$${f(d)} \times 9{,}5 \times 10^{12} ${eg(d * AL)}\ \mathrm{km}$.`); },
  () => { const d = entier(2, 90); return q(R`Une étoile est située à $${f(d * AL)}\ \mathrm{km}$ de la Terre. Quelle est cette distance en années-lumière ? (${DAL})`, rep(d, U.al), "convertir", R`$\dfrac{${f(d * AL)}}{9{,}5 \times 10^{12}} \approx ${d}\ \text{a.l.}$`); },
  () => { const [n, d] = choix(DIST); return q(R`Combien de secondes la lumière du Soleil met-elle pour atteindre ${n}, située à $${f(d)}\ \mathrm{km}$ ? (vitesse de la lumière : $300\,000\ \mathrm{km/s}$)`, rep(d / C, U.s), "duree", R`$t = \dfrac{d}{v} = \dfrac{${f(d)}}{300\,000} ${eg(d / C)}\ \mathrm{s}$.`); },
  () => { const [n, d] = choix(ETOILES); return q(`La lumière d'une étoile située à ${v(d, U.al)} arrive aujourd'hui sur Terre. Depuis combien d'années voyage-t-elle ?`, rep(d, U.ans), "annee", `Par définition, la lumière parcourt une année-lumière en un an : elle voyage depuis ${v(d, U.ans)}.`); },
  () => { const i = entier(0, 7); return q(`Quel est le rang, à partir du Soleil, de la planète suivante : ${PLANETES[i]} ? (réponds par un nombre de 1 à 8)`, ent(i + 1), "systeme", `Dans l'ordre : ${PLANETES.join(", ")}.`); },
  () => { const a = entier(3, 9), e1 = entier(5, 9), k = choix([10, 100, 1000, 10000]); return q(R`Une distance A vaut $${f(a * 10 ** e1 * k)}\ \mathrm{km}$ et une distance B vaut $${f(a * 10 ** e1)}\ \mathrm{km}$. Combien de fois A est-elle plus grande que B ?`, rep(k), "comparer", R`$\dfrac{${f(a * 10 ** e1 * k)}}{${f(a * 10 ** e1)}} = ${f(k)}$.`); },
  qcms("structure", [
    ["Classe du plus petit au plus grand :", "Le système solaire se trouve dans une galaxie, la Voie lactée, qui n'est qu'une galaxie parmi des milliards d'autres.", "planète, système solaire, galaxie, Univers", "système solaire, planète, Univers, galaxie", "galaxie, système solaire, planète, Univers"],
    ["Notre galaxie s'appelle :", "Le système solaire se trouve dans l'un de ses bras.", "la Voie lactée", "Andromède", "le système solaire"],
    ["Une galaxie est :", "La Voie lactée contient plus de cent milliards d'étoiles.", "un ensemble de milliards d'étoiles, de gaz et de poussières", "un ensemble de planètes autour du Soleil", "une très grosse étoile"],
    ["Entre les étoiles d'une galaxie, il y a surtout :", "Comme l'atome, l'Univers a une structure lacunaire.", "du vide", "de l'air", "des planètes serrées les unes contre les autres"],
  ]),
  qcms("systeme", [
    ["Le Soleil est :", "Il émet sa propre lumière.", "une étoile", "une planète", "une galaxie"],
    ["Quelle planète est rocheuse ?", "Mercure, Vénus, la Terre et Mars sont rocheuses ; les quatre autres sont gazeuses.", "Mars", "Jupiter", "Saturne"],
    ["Quelle planète est la plus proche du Soleil ?", "Mercure est à environ 58 millions de kilomètres du Soleil.", "Mercure", "Vénus", "la Terre"],
    ["La Lune est :", "Elle tourne autour de la Terre.", "un satellite naturel de la Terre", "une planète", "une étoile"],
  ]),
  qcms("annee", [
    ["Une année-lumière est :", "C'est la distance parcourue par la lumière dans le vide en un an.", "une distance", "une durée", "une vitesse"],
    ["Regarder une étoile située à 100 a.l., c'est la voir :", "Sa lumière a mis 100 ans pour nous parvenir.", "telle qu'elle était il y a 100 ans", "telle qu'elle est maintenant", "telle qu'elle sera dans 100 ans"],
    ["Pourquoi utilise-t-on l'année-lumière ?", "En kilomètres, les nombres seraient gigantesques.", "les distances entre les étoiles sont immenses", "les étoiles se déplacent à la vitesse de la lumière", "les étoiles ont le même âge"],
  ]),
  qcms("histoire", [
    ["L'Univers s'est formé il y a environ :", "On l'appelle l'événement du Big Bang.", "$13{,}8$ milliards d'années", "$4{,}6$ milliards d'années", "$65$ millions d'années"],
    ["Le système solaire s'est formé il y a environ :", "Le Soleil et la Terre se sont formés à la même époque.", "$4{,}6$ milliards d'années", "$13{,}8$ milliards d'années", "$2\\,000$ ans"],
    ["Depuis le Big Bang, l'Univers :", "Les galaxies s'éloignent les unes des autres.", "est en expansion et se refroidit", "se contracte", "ne change pas"],
  ]),
  qcms("origine", [
    ["Quels sont les éléments les plus abondants dans l'Univers ?", "Ils se sont formés juste après le Big Bang.", "l'hydrogène et l'hélium", "le fer et l'oxygène", "le carbone et l'or"],
    ["Où se forment des éléments comme le carbone, l'oxygène ou le fer ?", "Les fusions de noyaux dans les étoiles fabriquent des noyaux plus lourds.", "au cœur des étoiles", "dans l'atmosphère de la Terre", "dans les océans"],
    ["La matière qui constitue la Terre et celle qui constitue les étoiles :", "Partout dans l'Univers, la matière est faite des mêmes éléments.", "est faite des mêmes sortes d'atomes", "est faite d'atomes complètement différents", "n'est pas faite d'atomes"],
  ]),
];

const exercices = [
  exo(1, () => { const [n, d] = choix(DIST.filter((x) => x[0] !== "la Terre")); return {
    titre: "Voyage dans le système solaire",
    enonce: R`Distances au Soleil : la Terre $1{,}5 \times 10^{8}\ \mathrm{km}$ ; ${n} $${f(d)}\ \mathrm{km}$.`,
    questions: [
      q("La planète la plus proche du Soleil des deux est :", qcmMelange(d < 1.5e8 ? n : "la Terre", d < 1.5e8 ? "la Terre" : n), "systeme", "On compare les deux distances."),
      q(`Rapport $\\dfrac{\\text{distance de la plus éloignée}}{\\text{distance de la plus proche}}$ :`, rep(Math.max(d / 1.5e8, 1.5e8 / d)), "comparer", R`$\dfrac{${f(Math.max(d, 1.5e8))}}{${f(Math.min(d, 1.5e8))}} ${eg(Math.max(d / 1.5e8, 1.5e8 / d))}$.`),
      q("Au centre du système solaire se trouve :", qcmMelange("le Soleil", "la Terre", "la Voie lactée"), "systeme", "Les huit planètes tournent autour du Soleil."),
    ] }; }),
  exo(2, () => { const d = C * 60 * entier(2, 5) * 10; const t = d / C; return {
    titre: "Appeler une sonde spatiale",
    enonce: R`Une sonde se trouve à $${f(d)}\ \mathrm{km}$ de la Terre. On lui envoie un signal radio, qui se propage à la vitesse de la lumière : $300\,000\ \mathrm{km/s}$.`,
    questions: [
      q("Durée de trajet du signal, en s :", rep(t, U.s), "duree", R`$t = \dfrac{${f(d)}}{300\,000} = ${f(t)}\ \mathrm{s}$.`),
      q("Durée de trajet en minutes :", rep(t / 60, U.min), "duree", R`$\dfrac{${f(t)}}{60} = ${f(t / 60)}\ \mathrm{min}$.`),
      q("La sonde répond aussitôt. Combien de minutes après l'envoi reçoit-on la réponse ?", rep(t / 30, U.min), "duree", R`Il faut un aller et un retour : $2 \times ${f(t / 60)} = ${f(t / 30)}\ \mathrm{min}$.`),
    ] }; }),
  exo(3, () => { const [n, d] = choix(ETOILES); return {
    titre: "Retrouver la valeur de l'année-lumière",
    enonce: R`La lumière se propage dans le vide à $300\,000\ \mathrm{km/s}$. Une année compte environ $365$ jours.`,
    questions: [
      q("Nombre de secondes dans une année de 365 jours :", rep(365 * 86400, U.s), "annee", R`$365 \times 24 \times 3\,600 = 31\,536\,000\ \mathrm{s} \approx 3{,}15 \times 10^{7}\ \mathrm{s}$.`),
      q("Distance parcourue par la lumière en un an, en km :", rep(365 * 86400 * C, U.km), "annee", R`$d = v \times t = 300\,000 \times 3{,}15 \times 10^{7} \approx 9{,}5 \times 10^{12}\ \mathrm{km}$.`),
      q(`Distance en km de l'étoile ${n}, située à ${v(d, U.al)} :`, rep(d * AL, U.km), "convertir", R`$${f(d)} \times 9{,}5 \times 10^{12} ${eg(d * AL)}\ \mathrm{km}$.`),
    ] }; }),
  exo(4, () => { const x = entier(1, 9) * 10; const k = 100000 / x; return {
    titre: "Une maquette de la Galaxie",
    enonce: R`La Voie lactée a un diamètre d'environ $100\,000\ \text{a.l.}$ On la représente par un disque de ${v(x, U.m)} de diamètre. La galaxie d'Andromède est à $2{,}5$ millions d'années-lumière. ${DAL}`,
    questions: [
      q("Diamètre réel de la Voie lactée, en km :", rep(1e5 * AL, U.km), "convertir", R`$10^{5} \times 9{,}5 \times 10^{12} = 9{,}5 \times 10^{17}\ \mathrm{km}$.`),
      q(`Sur la maquette, combien d'années-lumière représente ${v(1, U.m)} ?`, rep(k, U.al), "comparer", R`$\dfrac{100\,000}{${x}} ${eg(k)}\ \text{a.l.}$`),
      q("À quelle distance de la Voie lactée faut-il placer Andromède sur la maquette, en m ?", rep(25 * x, U.m), "comparer", R`Andromède est à $\dfrac{2\,500\,000}{100\,000} = 25$ diamètres : $25 \times ${x} = ${f(25 * x)}\ \mathrm{m}$.`),
      q("La lumière d'Andromède qui nous parvient a été émise :", qcmMelange("il y a 2,5 millions d'années", "il y a 100 000 ans", "aujourd'hui"), "annee", "La lumière parcourt une année-lumière par an."),
    ] }; }),
  exo(5, () => { return {
    titre: "L'histoire de l'Univers en un an",
    enonce: R`On représente les $13{,}8$ milliards d'années de l'histoire de l'Univers sur un calendrier d'une année de $365$ jours : le Big Bang a lieu le 1er janvier à $0\ \mathrm{h}$ et aujourd'hui est le 31 décembre à minuit.`,
    questions: (() => { const [e, a, c] = choix([["la formation du système solaire", 4.6e9, "Il y a $4{,}6$ milliards d'années."], ["l'apparition des premiers êtres vivants sur Terre", 3.8e9, "Il y a environ $3{,}8$ milliards d'années."]]); const j = 13.8e9 / 365; return [
      q("Combien d'années réelles représente un jour du calendrier ?", rep(j, U.ans), "histoire", R`$\dfrac{13{,}8 \times 10^{9}}{365} ${eg(j)}$ ans, soit près de $38$ millions d'années.`),
      q(`On s'intéresse à ${e}, il y a $${f(a)}$ ans. Combien de jours avant la fin du calendrier cela se place-t-il ?`, rep(a / j, "\\text{jours}"), "histoire", R`$\dfrac{${f(a)} \times 365}{13{,}8 \times 10^{9}} ${eg(a / j)}$ jours.`),
      q("Les dinosaures ont disparu il y a $66$ millions d'années. Combien de jours avant la fin du calendrier ?", rep(66e6 / j, "\\text{jours}"), "histoire", R`$\dfrac{6{,}6 \times 10^{7} \times 365}{13{,}8 \times 10^{9}} ${eg(66e6 / j)}$ jours : fin décembre !`),
      q("Quels éléments existaient déjà juste après le Big Bang ?", qcmMelange("surtout l'hydrogène et l'hélium", "tous les éléments du tableau périodique", "surtout le fer"), "origine", "Les éléments plus lourds ont été fabriqués ensuite dans les étoiles."),
    ]; })() }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
