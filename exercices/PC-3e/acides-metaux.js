// Banque d'exercices interactifs : physique-chimie 3e, Réactions entre acides et métaux.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, ch, rep, ent, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  acide: cours("L'acide chlorhydrique", "1. L'acide chlorhydrique"),
  fer: cours("Action de l'acide chlorhydrique sur le fer", "2. Action de l'acide chlorhydrique sur le fer"),
  prevoir: fiche("Prévoir si un métal réagit", "Prévoir si un métal réagit avec l'acide chlorhydrique"),
  produits: cours("Identifier les produits formés", "4. Identifier les produits formés"),
  equation: fiche("Vérifier une équation avec des ions", "Vérifier qu'une équation avec des ions est équilibrée"),
  demarche: fiche("Démarche d'identification", "Rédiger une démarche d'identification"),
  corrosion: cours("La corrosion des métaux", "5. La corrosion des métaux"),
};

// Métaux attaqués : [article, symbole, ion, charge, précipité avec la soude, équation, coefficients]
const ACTIFS = [
  ["le fer", "Fe", "Fe^{2+}", 2, "vert", R`$\mathrm{Fe + 2\,H^+ \rightarrow Fe^{2+} + H_2}$`, [1, 2, 1, 1]],
  ["le zinc", "Zn", "Zn^{2+}", 2, "blanc", R`$\mathrm{Zn + 2\,H^+ \rightarrow Zn^{2+} + H_2}$`, [1, 2, 1, 1]],
  ["l'aluminium", "Al", "Al^{3+}", 3, "blanc", R`$\mathrm{2\,Al + 6\,H^+ \rightarrow 2\,Al^{3+} + 3\,H_2}$`, [2, 6, 2, 3]],
];
const INERTES = ["le cuivre", "l'argent", "l'or"];
const Maj = (s) => s[0].toUpperCase() + s.slice(1);

const automatismes = [
  () => { const r = choix([true, false]), m = r ? choix(ACTIFS)[0] : choix(INERTES); return q(`${Maj(m)} réagit-il avec l'acide chlorhydrique ?`, qcmMelange(r ? "oui" : "non", r ? "non" : "oui"), "prevoir", "Le fer, le zinc et l'aluminium réagissent ; le cuivre, l'argent et l'or ne réagissent pas."); },
  () => { const m = choix(ACTIFS); return q(`Quand l'acide chlorhydrique attaque ${m[0]}, quel ion métallique se forme ?`, qcmMelange(ch(m[2]), ...[...ACTIFS.filter((x) => x !== m).map((x) => x[2]), "Cu^{2+}"].map(ch)), "produits", `L'équation est ${m[5]}.`); },
  () => { const m = choix(ACTIFS), g = choix([0, 1]); return q(`Quelle est la charge électrique totale (en nombre de charges positives) du côté des ${g ? "produits" : "réactifs"} dans l'équation ${m[5]} ?`, ent(m[6][1]), "equation", g ? `$${m[6][2]} \\times ${m[3]} = ${m[6][1]}$ charges positives, comme du côté des réactifs.` : `$${m[6][1]}$ ions ${ch("H^+")}, donc $${m[6][1]}$ charges positives.`); },
  () => { const m = choix(ACTIFS); return q(`Combien d'atomes d'hydrogène y a-t-il du côté des produits dans l'équation ${m[5]} ?`, ent(2 * m[6][3]), "equation", `$${m[6][3]} \\times 2 = ${2 * m[6][3]}$ atomes d'hydrogène, autant que d'ions ${ch("H^+")} à gauche.`); },
  () => { const [k, c] = choix([[2, "Fe^{2+}"], [3, "Fe^{3+}"], [2, "Zn^{2+}"], [3, "Al^{3+}"], [2, "Cu^{2+}"]]), n = entier(2, 9); return q(`Quelle est la charge totale portée par $${n}$ ions ${ch(c)} (en nombre de charges positives) ?`, ent(n * k), "equation", `$${n} \\times ${k} = ${n * k}$.`); },
  () => { const m = entier(2, 20), h = m / 28; return q(`${v(m, U.g)} de fer réagissent entièrement avec l'acide. Il se dégage $1\\ \\mathrm{g}$ de dihydrogène pour $28\\ \\mathrm{g}$ de fer consommé. Quelle masse de dihydrogène se dégage ?`, rep(h, U.g), "fer", R`Proportionnalité : $\dfrac{${m}}{28} ${eg(h)}\ \mathrm{g}$.`); },
  qcms("acide", [
    ["L'acide chlorhydrique contient :", R`Sa formule s'écrit $\mathrm{(H^+ ; Cl^-)}$.`, `des ions ${ch("H^+")} et ${ch("Cl^-")}`, `des ions ${ch("Na^+")} et ${ch("OH^-")}`, "seulement des molécules"],
    ["Le pH de l'acide chlorhydrique est :", "C'est une solution acide.", "inférieur à 7", "supérieur à 7", "égal à 7"],
    ["Quel réactif met en évidence les ions chlorure ?", "Il se forme un précipité blanc qui noircit à la lumière.", "le nitrate d'argent", "la soude", "l'eau de chaux"],
  ]),
  qcms("fer", [
    ["Quand on verse de l'acide chlorhydrique sur du fer, on observe :", "Les bulles sont du dihydrogène.", "un dégagement gazeux", "un précipité bleu", "aucun changement"],
    ["Quel ion n'intervient pas dans la réaction entre l'acide chlorhydrique et le fer ?", "L'ion chlorure est spectateur : il est présent avant et après.", ch("Cl^-"), ch("H^+"), ch("Fe^{2+}")],
    ["Pendant la réaction entre l'acide chlorhydrique et le fer, le pH de la solution :", R`Les ions $\mathrm{H^+}$ sont consommés : la solution devient moins acide.`, "augmente", "diminue", "ne change pas"],
  ]),
  qcms("produits", [
    ["Comment identifie-t-on le dihydrogène ?", "On entend un petit « aboiement ».", "une flamme provoque une légère détonation", "il trouble l'eau de chaux", "il ravive une bûchette incandescente"],
    ["Avec la soude, les ions fer(II) donnent un précipité :", "Vert pour le fer(II), rouille pour le fer(III).", "vert", "rouille", "bleu"],
    ["Avec la soude, les ions zinc donnent un précipité :", "Le précipité d'hydroxyde de zinc est blanc.", "blanc", "vert", "bleu"],
  ]),
  qcms("corrosion", [
    ["La rouille se forme quand le fer est en contact avec :", "Il faut les deux à la fois.", "le dioxygène et l'eau", "le diazote seul", "l'huile"],
    ["Pour protéger le fer de la rouille, on peut :", "Une couche de protection empêche le contact avec l'air et l'eau.", "le peindre", "le mouiller régulièrement", "le chauffer"],
    ["Pourquoi l'aluminium n'est-il pas rongé par l'air ?", "Cette couche d'alumine, très fine et imperméable, bloque la corrosion.", "une fine couche d'oxyde le protège", "il ne contient pas d'atomes", "il est plus lourd que l'air"],
    ["La formation de la rouille est :", "Le fer et le dioxygène se transforment en une nouvelle espèce.", "une transformation chimique lente", "un changement d'état", "un mélange"],
  ]),
  vfs("prevoir", [
    ["On peut conserver de l'acide chlorhydrique dans un récipient en fer.", false, "l'acide attaque le fer. On utilise du verre ou du plastique."],
    ["Un bijou en or n'est pas attaqué par l'acide chlorhydrique.", true, "l'or ne réagit pas avec cet acide."],
    ["L'acide chlorhydrique attaque tous les métaux.", false, "il n'attaque ni le cuivre, ni l'argent, ni l'or."],
  ]),
];

const exercices = [
  exo(1, () => { const m = choix(ACTIFS), i = choix(INERTES); return {
    titre: "Deux métaux dans l'acide",
    enonce: `On verse de l'acide chlorhydrique dans deux tubes à essais. Le tube 1 contient ${m[0]}, le tube 2 contient ${i}, sous forme de poudre.`,
    questions: [
      q("Dans quel tube observe-t-on un dégagement gazeux ?", qcmMelange("le tube 1 seulement", "le tube 2 seulement", "les deux tubes"), "prevoir", `${Maj(m[0])} réagit, ${i} ne réagit pas.`),
      q("Le gaz formé est :", qcmMelange("du dihydrogène", "du dioxygène", "du dioxyde de carbone"), "produits", "L'action d'un acide sur un métal dégage du dihydrogène."),
      q("Pour l'identifier, on approche une flamme et on :", qcmMelange("entend une petite détonation", "voit l'eau de chaux se troubler", "observe la flamme grandir sans bruit"), "produits", "C'est le test du dihydrogène."),
      q("Le pH de l'acide chlorhydrique au départ est :", qcmMelange("inférieur à 7", "supérieur à 7"), "acide", "La solution est acide."),
    ] }; }),
  exo(2, () => { const m = choix(ACTIFS); const [a, b, c, d] = m[6]; return {
    titre: "Équation de la réaction",
    enonce: `La réaction entre l'acide chlorhydrique et ${m[0]} a pour équation : ${m[5]}.`,
    questions: [
      q("Les réactifs sont :", qcmMelange(`${ch(m[1])} et ${ch("H^+")}`, `${ch(m[2])} et ${ch("H_2")}`, `${ch("Cl^-")} et ${ch("H_2")}`), "fer", "Ce sont les espèces écrites avant la flèche."),
      q("Nombre d'ions hydrogène consommés :", ent(b), "equation", `C'est le coefficient devant ${ch("H^+")} : $${b}$.`),
      q("Charge totale des produits (en charges positives) :", ent(c * m[3]), "equation", `$${c} \\times ${m[3]} = ${c * m[3]}$ ; ${ch("H_2")} est neutre.`),
      q("Cette équation est-elle équilibrée ?", qcmMelange("oui", "non"), "equation", `Même nombre d'atomes et même charge ($${b}$ charges positives) de chaque côté.`),
    ] }; }),
  exo(3, () => { const m = choix(ACTIFS.slice(0, 2)); return {
    titre: "Identifier un métal inconnu",
    enonce: `Une limaille métallique grise est soit du fer, soit du zinc. On y verse de l'acide chlorhydrique : un gaz se dégage. On filtre, puis on ajoute de la soude à la solution : il se forme un précipité ${m[4]}.`,
    questions: [
      q("Formule de l'ion mis en évidence :", qcmMelange(ch(m[2]), ...["Fe^{2+}", "Zn^{2+}", "Cu^{2+}", "Fe^{3+}"].filter((x) => x !== m[2]).map(ch)), "demarche", `Un précipité ${m[4]} avec la soude indique ici des ions ${ch(m[2])}.`),
      q("La limaille est donc :", qcmMelange(...(m[1] === "Fe" ? ["du fer", "du zinc"] : ["du zinc", "du fer"])), "demarche", `Les ions ${ch(m[2])} viennent du métal attaqué.`),
      q(`Le gaz dégagé a pour formule :`, qcmMelange(ch("H_2"), ch("O_2"), ch("CO_2")), "produits", "C'est du dihydrogène."),
      q("On ajoute du nitrate d'argent à la solution. On obtient un précipité blanc qui prouve la présence d'ions :", qcmMelange(ch("Cl^-"), ch("H^+"), ch(m[2])), "acide", "Les ions chlorure de l'acide sont toujours présents : ils sont spectateurs."),
    ] }; }),
  exo(4, () => { const k = entier(1, 9), m = 56 * k / 10, h = 2 * k / 10, V = 24 * k / 10; return {
    titre: "Fabriquer du dihydrogène",
    enonce: `Au laboratoire, on fait réagir du fer avec de l'acide chlorhydrique en excès. $56\\ \\mathrm{g}$ de fer donnent $2\\ \\mathrm{g}$ de dihydrogène, qui occupent $24\\ \\mathrm{L}$. On dispose de ${v(m, U.g)} de fer.`,
    questions: [
      q("Masse de dihydrogène obtenue :", rep(h, U.g), "fer", R`$\dfrac{${f(m)} \times 2}{56} = ${f(h)}\ \mathrm{g}$.`),
      q("Volume de dihydrogène obtenu :", rep(V, U.L), "fer", R`$\dfrac{${f(m)} \times 24}{56} = ${f(V)}\ \mathrm{L}$.`),
      q("Masse volumique du dihydrogène, en g/L :", rep(2 / 24, U.gL), "produits", R`$\rho = \dfrac{2}{24} ${eg(2 / 24)}\ \mathrm{g/L}$ : c'est un gaz beaucoup plus léger que l'air.`),
      q("Précaution indispensable :", qcmMelange("éloigner toute flamme, le dihydrogène est inflammable", "chauffer le tube avec un bec Bunsen", "boucher hermétiquement le tube"), "produits", "Le mélange de dihydrogène et d'air peut exploser."),
    ] }; }),
  exo(5, () => { const n = entier(2, 9); return {
    titre: "Une gouttière percée",
    enonce: `Dans une région industrielle, la pluie a un pH de $4$. Une gouttière en zinc y a été percée au bout de ${v(n * 5, U.ans)}, alors qu'une toiture voisine en cuivre est intacte. La gouttière a perdu ${v(n * 6, U.g)} de zinc par an.`,
    questions: [
      q("Cette pluie est :", qcmMelange("acide", "basique", "neutre"), "acide", "$4 < 7$."),
      q("Ions de la pluie responsables de l'attaque du zinc :", qcmMelange(ch("H^+"), ch("OH^-"), ch("Zn^{2+}")), "prevoir", "Les ions hydrogène réagissent avec le zinc."),
      q(`Dans l'équation $\\mathrm{Zn} + x\\,\\mathrm{H^+ \\rightarrow Zn^{2+} + H_2}$, $x$ vaut :`, ent(2), "equation", R`Il faut $2$ charges positives à gauche et $2$ atomes d'hydrogène : $x = 2$.`),
      q("Masse totale de zinc perdue, en g :", rep(n * 5 * n * 6, U.g), "corrosion", R`$${n * 5} \times ${n * 6} = ${f(n * 5 * n * 6)}\ \mathrm{g}$.`),
      q("La toiture en cuivre est intacte parce que :", qcmMelange(`le cuivre ne réagit pas avec les ions ${ch("H^+")}`, "le cuivre est plus lourd", "la pluie ne touche pas le cuivre"), "prevoir", "Le cuivre n'est pas attaqué par les solutions acides comme l'acide chlorhydrique."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
