// Banque d'exercices interactifs : physique-chimie 6e, Les ressources en énergie.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  renouvelables: cours("Les ressources renouvelables", "2. Les ressources renouvelables"),
  fossiles: cours("Les ressources non renouvelables", "3. Les ressources non renouvelables"),
  environnement: cours("Des conséquences sur l'environnement", "4. Des conséquences sur l'environnement"),
  economies: cours("Le dihydrogène et les économies d'énergie", "5. Le dihydrogène"),
  classer: fiche("Classer une ressource", "Classer une ressource"),
  comparer: fiche("Comparer deux ressources", "Comparer deux ressources"),
  information: fiche("Vérifier une source d'information", "Vérifier une source d'information"),
};
const INSTALL = [["le vent", "une éolienne"], ["l'uranium", "une centrale nucléaire"], ["la lumière du Soleil", "un panneau solaire"], ["l'eau retenue en hauteur", "un barrage"], ["le gaz naturel", "une centrale au gaz"]];

const automatismes = [
  tri("classer", (x) => `${x} : cette ressource est`, { renouvelable: ["Le vent", "Le Soleil", "L'eau d'un barrage", "La chaleur du sous-sol"], "non renouvelable": ["Le pétrole", "Le charbon", "Le gaz naturel", "L'uranium"] }, (x, c) => (c === "renouvelable" ? "Elle se reconstitue à l'échelle d'une vie humaine." : "Ses réserves sont limitées.")),
  tri("fossiles", (x) => `${x} : est-ce une énergie fossile ?`, { oui: ["Le charbon", "Le pétrole", "Le gaz naturel"], non: ["Le vent", "L'uranium", "Le bois", "Le Soleil"] }, (x, c) => (c === "oui" ? "Elle s'est formée en millions d'années à partir d'êtres vivants." : "Les énergies fossiles sont le charbon, le pétrole et le gaz naturel.")),
  () => { const [r, i] = choix(INSTALL); return q(`Quelle installation utilise cette ressource : ${r} ?`, qcmMelange(i, ...INSTALL.map((x) => x[1]).filter((x) => x !== i).slice(0, 3)), "renouvelables", `La bonne réponse est ${i}.`); },
  () => { const m = entier(5, 12) * 100, n = entier(3, 9); return q(`Une éolienne alimente ${v(m, "\\text{maisons}")}. Combien de maisons alimentent ${n} éoliennes identiques ?`, rep(n * m, "\\text{maisons}", { rel: 0.004 }), "renouvelables", R`$${n} \times ${f(m)} = ${f(n * m)}$ maisons.`); },
  () => { const d = entier(2, 9) * 100, g = choix([3, 30, 200]); return q(`Un trajet rejette ${v(g, U.g)} de dioxyde de carbone par personne et par kilomètre. Quelle masse pour ${v(d, U.km)} ?`, rep(d * g, U.g, { rel: 0.005 }), "environnement", R`$${d} \times ${g} = ${f(d * g)}\ \mathrm{g}$.`); },
  qcms("environnement", [
    ["La combustion du charbon rejette :", "C'est un gaz à effet de serre.", "du dioxyde de carbone", "du dioxygène", "des déchets radioactifs"],
    ["Une centrale nucléaire produit :", "Il faut les stocker très longtemps.", "des déchets radioactifs", "beaucoup de fumée noire", "du pétrole"],
    ["Un inconvénient des éoliennes est qu'elles :", "Leur production dépend de la météo.", "ne tournent pas sans vent", "brûlent du gaz", "utilisent de l'uranium"],
  ]),
  qcms("economies", [
    ["En roulant, un véhicule à dihydrogène rejette :", "Mais il a fallu de l'énergie pour fabriquer le dihydrogène.", "de l'eau", "du charbon", "du pétrole"],
    ["Quel geste économise de l'énergie ?", "On chauffe moins l'extérieur.", "isoler sa maison", "laisser la fenêtre ouverte en chauffant", "laisser la télévision en veille"],
  ]),
  qcms("information", [
    ["La source la plus fiable sur l'énergie est :", "Il publie des données vérifiées.", "un organisme scientifique public", "une publicité", "un message anonyme"],
    ["Devant une information surprenante, il faut d'abord :", "On cherche l'auteur, la date et les preuves.", "chercher qui l'a écrite", "la partager vite", "la croire"],
  ]),
  vfs("renouvelables", [
    ["Le bois est renouvelable si l'on replante des arbres.", true, "la forêt se reconstitue en quelques dizaines d'années."],
    ["Un panneau solaire produit autant la nuit que le jour.", false, "il lui faut de la lumière."],
  ]),
  vfs("comparer", [
    ["Aucune ressource n'est sans inconvénient.", true, "même une éolienne demande de l'énergie pour être fabriquée."],
    ["L'uranium est renouvelable, car il ne rejette pas de fumée.", false, "ses réserves sont limitées."],
  ]),
];

const exercices = [
  exo(1, () => { const [r, n, i] = choix([["le vent", true, "une éolienne"], ["l'uranium", false, "une centrale nucléaire"], ["le gaz naturel", false, "une centrale au gaz"], ["la lumière du Soleil", true, "un panneau solaire"]]); return {
    titre: "Une ressource, une installation",
    enonce: `On produit de l'électricité avec cette ressource : ${r}.`,
    questions: [
      q("Cette ressource est :", qcmMelange(n ? "renouvelable" : "non renouvelable", n ? "non renouvelable" : "renouvelable"), "classer", n ? "Elle se reconstitue sans cesse." : "Ses réserves sont limitées."),
      q("L'installation utilisée est :", qcmMelange(i, ...INSTALL.map((x) => x[1]).filter((x) => x !== i).slice(0, 3)), "renouvelables", `C'est ${i}.`),
    ] }; }),
  exo(2, () => { const m = entier(6, 12) * 100, n = entier(4, 9), a = entier(2, 4); return {
    titre: "Un parc d'éoliennes",
    enonce: R`Quand le vent est bon, une éolienne alimente $${f(m)}$ maisons.`,
    questions: [
      q(`Maisons alimentées par ${a} éoliennes :`, rep(a * m, "", { rel: 0.004 }), "renouvelables", R`$${a} \times ${f(m)} = ${f(a * m)}$.`),
      q(R`Nombre d'éoliennes pour $${f(n * m)}$ maisons :`, rep(n), "renouvelables", R`$${f(n * m)} \div ${f(m)} = ${n}$.`),
      q("Les jours sans vent, on peut :", qcmMelange("utiliser une autre ressource", "faire tourner les éoliennes plus vite", "attendre que l'uranium se renouvelle"), "comparer", "On associe plusieurs ressources, par exemple un barrage."),
    ] }; }),
  exo(3, () => { const e = entier(10, 18), w = entier(8, 15), s = entier(3, 8), g = entier(5, 12), u = 100 - e - w - s - g; return {
    titre: "L'électricité d'une région",
    enonce: `Sur 100 parts d'électricité, une région imaginaire en produit ${e} avec l'eau, ${w} avec le vent, ${s} avec le Soleil, ${g} avec le gaz naturel et le reste avec l'uranium.`,
    questions: [
      q("Part de l'uranium :", rep(u, "", { abs: 0.4 }), "comparer", R`$100 - ${e} - ${w} - ${s} - ${g} = ${u}$.`),
      q("Part des ressources renouvelables :", rep(e + w + s, "", { abs: 0.4 }), "classer", R`Eau, vent et Soleil : $${e} + ${w} + ${s} = ${e + w + s}$.`),
      q("La ressource qui rejette le plus de dioxyde de carbone est :", qcmMelange("le gaz naturel", "l'uranium", "le vent"), "environnement", "C'est la seule énergie fossile de la liste."),
      q("La ressource qui laisse des déchets radioactifs est :", qcmMelange("l'uranium", "l'eau", "le gaz naturel"), "environnement", "C'est le combustible des centrales nucléaires."),
    ] }; }),
  exo(4, () => { const d = entier(2, 8) * 100, p = choix([2, 4, 5]); return {
    titre: "Partir en vacances",
    enonce: `Dioxyde de carbone rejeté par kilomètre : ${v(3, U.g)} par personne en train, ${v(30, U.g)} par personne en autocar, ${v(200, U.g)} par voiture. Le trajet est de ${v(d, U.km)}.`,
    questions: [
      q("Masse par personne en train :", rep(3 * d, U.g), "environnement", R`$${d} \times 3 = ${f(3 * d)}\ \mathrm{g}$.`),
      q("Masse rejetée par la voiture, en kilogrammes :", rep(d / 5, U.kg), "environnement", R`$${d} \times 200 = ${f(200 * d)}\ \mathrm{g}$, soit $${f(d / 5)}\ \mathrm{kg}$.`),
      q(`${p} personnes partagent la voiture. Masse par personne, en kilogrammes :`, rep(d / 5 / p, U.kg), "economies", R`$${f(d / 5)} \div ${p} = ${f(d / 5 / p)}\ \mathrm{kg}$.`),
      q("Le moyen de transport le moins polluant est :", qcmMelange("le train", "l'autocar", "la voiture"), "comparer", "Il rejette le moins de dioxyde de carbone par personne."),
    ] }; }),
  exo(5, () => { const a = entier(8, 12), b = entier(4, 7), n = choix([100, 120, 150]), x = choix([10, 15, 20]); return {
    titre: "Se chauffer au bois",
    enonce: `Un vieux poêle brûle ${v(a, U.kg)} de bois par soir, un poêle récent ${v(b, U.kg)}. On chauffe pendant ${n} soirs. Une publicité annonce : « Le bois, zéro pollution ! »`,
    questions: [
      q("Masse de bois économisée par soir avec le poêle récent :", rep(a - b, U.kg), "economies", R`$${a} - ${b} = ${a - b}\ \mathrm{kg}$.`),
      q("Masse économisée pendant tout l'hiver :", rep(n * (a - b), U.kg), "economies", R`$${n} \times ${a - b} = ${f(n * (a - b))}\ \mathrm{kg}$.`),
      q(`Un sac contient ${v(x, U.kg)} de bois. Nombre de sacs brûlés par le poêle récent dans l'hiver :`, rep(n * b / x), "economies", R`$${n} \times ${b} = ${n * b}\ \mathrm{kg}$, puis $${n * b} \div ${x} = ${f(n * b / x)}$.`),
      q("La publicité est :", qcmMelange("fausse : la fumée pollue l'air", "vraie : le bois est naturel"), "information", "La fumée contient des poussières fines."),
      q("Le bois est renouvelable à condition de :", qcmMelange("replanter des arbres", "le brûler lentement", "le couper en petits morceaux"), "classer", "Sinon, la forêt disparaît."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
