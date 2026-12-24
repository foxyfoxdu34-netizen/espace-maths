// Banque d'exercices interactifs : physique-chimie 6e, Les transformations chimiques.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  chimique: fiche("Décider si une transformation est chimique", "Décider si une transformation est chimique"),
  indices: cours("Reconnaître une transformation chimique", "3. Reconnaître une transformation chimique"),
  definition: cours("La transformation chimique", "2. La transformation chimique"),
  consomme: cours("Les réactifs sont consommés", "4. Les réactifs sont consommés"),
  autour: cours("Des transformations autour de nous", "5. Des transformations autour de nous"),
  reactifs: fiche("Trouver les réactifs et les produits", "Trouver les réactifs et les produits"),
  epuise: fiche("Trouver le réactif épuisé", "Trouver le réactif épuisé"),
};
const TYPES = { "une transformation chimique": ["Une allumette brûle", "Un clou rouille", "Un gâteau cuit au four", "Le vinaigre mousse sur le bicarbonate"], "un changement d'état": ["Un glaçon fond", "L'eau bout", "Le beurre fond dans la poêle"], "un simple mélange": ["Du sel se dissout dans l'eau", "On verse du sirop dans l'eau"] };

const automatismes = [
  tri("chimique", (x) => `${x}. C'est :`, TYPES, (x, c) => (c === "une transformation chimique" ? "De nouvelles matières apparaissent." : "Aucune nouvelle matière n'apparaît.")),
  qcms("definition", [
    ["Les matières qui disparaissent pendant une transformation chimique sont :", "Elles réagissent ensemble.", "les réactifs", "les produits", "les solutions"],
    ["Les matières qui apparaissent pendant une transformation chimique sont :", "Elles sont nouvelles.", "les produits", "les réactifs", "les filtrats"],
  ]),
  qcms("indices", [
    ["Du vinaigre versé sur de la craie fait des bulles. L'indice est :", "Les bulles contiennent un gaz nouveau.", "un gaz se forme", "l'eau bout", "la craie fond"],
    ["Le jus de chou rouge devient rose avec du citron. L'indice est :", "Une nouvelle matière colorée apparaît.", "un changement de couleur", "un changement d'état", "une flamme"],
    ["Deux liquides mélangés deviennent chauds tout seuls. L'indice est :", "On n'a pourtant pas chauffé.", "un changement de température", "un gaz", "un solide"],
  ]),
  qcms("reactifs", [
    ["Le charbon brûle avec le dioxygène et donne du dioxyde de carbone. Le produit est :", "C'est la matière qui apparaît.", "le dioxyde de carbone", "le charbon", "le dioxygène"],
    ["Le charbon brûle avec le dioxygène et donne du dioxyde de carbone. Les réactifs sont :", "Ce sont les matières qui disparaissent.", "le charbon et le dioxygène", "le charbon et le dioxyde de carbone", "le dioxyde de carbone seul"],
    ["Le vinaigre et le bicarbonate forment un gaz. C'est :", "C'est l'un des produits.", "le dioxyde de carbone", "le dioxygène", "la vapeur d'eau"],
  ]),
  qcms("autour", [
    ["Pour rouiller, le fer a besoin :", "Sans l'un des deux, il ne rouille pas.", "d'air et d'eau", "de lumière et de sel", "de chaleur et de plastique"],
    ["On peint une grille en fer pour :", "La peinture empêche l'air et l'eau de toucher le fer.", "la protéger de la rouille", "la rendre plus lourde", "la faire fondre"],
  ]),
  () => { const b = entier(5, 12), r = entier(1, 4); return q(`On verse du vinaigre sur ${v(b, U.g)} de bicarbonate. Quand les bulles s'arrêtent, il reste ${v(r, U.g)} de bicarbonate. Quelle masse a été consommée ?`, rep(b - r, U.g), "consomme", R`$${b} - ${r} = ${b - r}\ \mathrm{g}$.`); },
  () => { const s = entier(8, 20), k = entier(2, 5); return q(`Sous un bocal de ${v(1, U.L)}, une bougie brûle pendant ${v(s, U.s)}. La durée est proportionnelle au volume. Et sous un bocal de ${v(k, U.L)} ?`, rep(k * s, U.s), "consomme", R`$${k} \times ${s} = ${k * s}\ \mathrm{s}$.`); },
  qcms("epuise", [
    ["Il n'y a plus de bulles et on voit encore du bicarbonate. Le réactif épuisé est :", "Le bicarbonate était en trop.", "le vinaigre", "le bicarbonate", "le dioxyde de carbone"],
    ["Pour vérifier quel réactif est épuisé, on peut :", "Si la transformation repart, c'était bien lui.", "en rajouter un peu", "tout jeter", "chauffer très fort"],
  ]),
  vfs("indices", [
    ["Quand l'eau bout, les bulles montrent une transformation chimique.", false, "c'est un changement d'état : les bulles sont de la vapeur d'eau."],
    ["Une flamme est l'indice d'une transformation chimique.", true, "une matière est en train de brûler."],
  ]),
  vfs("autour", [
    ["On peut revenir à la pâte crue après la cuisson d'un gâteau.", false, "de nouvelles matières se sont formées."],
    ["Une bougie sous un bocal s'éteint, car il n'y a plus assez de dioxygène.", true, "le dioxygène est un réactif de la combustion."],
  ]),
];

const exercices = [
  exo(1, () => { const n = choix(Object.keys(TYPES)), x = choix(TYPES[n]), c = n === "une transformation chimique"; return {
    titre: "Observer et classer",
    enonce: `On observe : « ${x}. »`,
    questions: [
      q("Il s'agit :", qcmMelange(...[n, ...Object.keys(TYPES).filter((k) => k !== n)].map((k) => k.replace(/^un/, "d'un"))), "chimique", c ? "De nouvelles matières apparaissent." : "Les matières restent les mêmes."),
      q("De nouvelles matières apparaissent-elles ?", qcmMelange(c ? "oui" : "non", c ? "non" : "oui"), "definition", "C'est ce qui définit une transformation chimique."),
    ] }; }),
  exo(2, () => { const [A, B, P] = choix([["le charbon", "le dioxygène", "le dioxyde de carbone"], ["le fer", "le dioxygène (avec l'eau)", "la rouille"], ["le vinaigre", "le bicarbonate", "le dioxyde de carbone"]]); return {
    titre: "Réactifs et produits",
    enonce: `Dans une transformation chimique, ${A} réagit avec ${B}. Il se forme notamment ${P.replace(/^le /, "du ").replace(/^la /, "de la ")}.`,
    questions: [
      q("Le produit cité est :", qcmMelange(P, A, B), "reactifs", "Le produit est la matière qui apparaît."),
      q("Les deux réactifs sont :", qcmMelange(`${A} et ${B}`, `${A} et ${P}`, `${B} et ${P}`), "reactifs", "Les réactifs sont les matières qui disparaissent."),
      q("La transformation s'arrête quand :", qcmMelange("un réactif est épuisé", "un produit apparaît", "on regarde ailleurs"), "consomme", "Il faut tous les réactifs pour que la transformation continue."),
    ] }; }),
  exo(3, () => { const s = entier(8, 20), a = choix([3, 4, 5]); return {
    titre: "La bougie sous le bocal",
    enonce: `Une bougie s'éteint après ${v(s, U.s)} sous un bocal de ${v(1, U.L)}. La durée est proportionnelle au volume du bocal.`,
    questions: [
      q("La bougie s'éteint parce que :", qcmMelange("il manque du dioxygène", "il manque du diazote", "le verre est froid"), "consomme", "Le dioxygène est consommé par la combustion."),
      q(`Durée sous un bocal de ${v(a, U.L)} :`, rep(a * s, U.s), "consomme", R`$${a} \times ${s} = ${a * s}\ \mathrm{s}$.`),
      q(`Durée sous un bocal de ${v(0.5, U.L)} :`, rep(s / 2, U.s), "consomme", R`$${s} \div 2 = ${f(s / 2)}\ \mathrm{s}$.`),
      q("Une bougie qui brûle, c'est :", qcmMelange("une transformation chimique", "un simple mélange", "une filtration"), "chimique", "La cire et le dioxygène donnent de nouvelles matières."),
    ] }; }),
  exo(4, () => { const p = choix([0, 1, 2]), T = ["avec de l'air et de l'eau", "avec de l'air bien sec", "avec de l'eau sans air"], o = p === 0; return {
    titre: "Le clou et la rouille",
    enonce: `On place un clou en fer dans un tube fermé, ${T[p]}. On attend une semaine.`,
    questions: [
      q("Le clou est-il rouillé ?", qcmMelange(o ? "oui" : "non", o ? "non" : "oui"), "autour", "Le fer rouille seulement avec l'air et l'eau réunis."),
      q("La rouille est :", qcmMelange("un produit", "un réactif"), "reactifs", "Elle apparaît pendant la transformation."),
      q("La formation de la rouille est une transformation :", qcmMelange("lente", "très rapide"), "autour", "Il faut plusieurs jours."),
      q("Pour protéger une grille en fer, on peut :", qcmMelange("la peindre", "la mouiller", "la laisser à l'air humide"), "autour", "La peinture empêche l'air et l'eau de toucher le fer."),
    ] }; }),
  exo(5, () => { const g = choix([4, 6, 8]), b = g + entier(2, 6), V = g / 4; return {
    titre: "Le gaz du vinaigre",
    enonce: `${v(100, U.mL)} d'un vinaigre réagissent exactement avec ${v(g, U.g)} de bicarbonate et donnent ${v(V, U.L)} de gaz. On verse ces ${v(100, U.mL)} de vinaigre sur ${v(b, U.g)} de bicarbonate.`,
    questions: [
      q("Le réactif épuisé est :", qcmMelange("le vinaigre", "le bicarbonate"), "epuise", R`Le vinaigre ne peut consommer que $${g}\ \mathrm{g}$ de bicarbonate.`),
      q("Masse de bicarbonate restante :", rep(b - g, U.g), "consomme", R`$${b} - ${g} = ${b - g}\ \mathrm{g}$.`),
      q("Volume de gaz formé :", rep(V, U.L), "consomme", "Tout le vinaigre a réagi : c'est le volume donné dans l'énoncé."),
      q(`Pour obtenir ${v(3 * V, U.L)} de gaz, volume de vinaigre nécessaire :`, rep(300, U.mL), "consomme", R`Trois fois plus de gaz : $3 \times 100 = 300\ \mathrm{mL}$.`),
      q("Et masse de bicarbonate nécessaire :", rep(3 * g, U.g), "consomme", R`$3 \times ${g} = ${3 * g}\ \mathrm{g}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
