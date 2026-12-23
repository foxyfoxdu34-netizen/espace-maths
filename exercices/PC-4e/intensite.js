// Banque d'exercices interactifs : physique-chimie 4e, Intensité du courant électrique.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  courant: cours("Le courant électrique", "1. Le courant électrique"),
  mesurer: fiche("Brancher un ampèremètre", "Brancher un ampèremètre"),
  serie: cours("Circuit en série : une seule intensité", "3. Circuit en série : une seule intensité"),
  derivation: cours("Circuit en dérivation : les intensités s'ajoutent", "4. Circuit en dérivation : les intensités s'ajoutent"),
  calculer: fiche("Calculer une intensité dans un circuit", "Calculer une intensité dans un circuit"),
  surcharge: fiche("Vérifier qu'une multiprise n'est pas en surcharge", "Vérifier qu'une multiprise n'est pas en surcharge"),
  securite: cours("Sécurité", "5. Sécurité"),
};
const cent = (a, b) => entier(a, b) / 100;
const CAL = [[20, U.mA], [200, U.mA], [2, U.A], [10, U.A]];
const enmA = [20, 200, 2000, 10000];

const automatismes = [
  () => { const I = cent(3, 95); return q(`Convertis ${v(I, U.A)} en milliampères.`, rep(1000 * I, U.mA), "courant", R`$${f(I)} \times 1\,000 = ${f(1000 * I)}\ \mathrm{mA}$.`); },
  () => { const I = entier(2, 95) * 10; return q(`Convertis ${v(I, U.mA)} en ampères.`, rep(I / 1000, U.A), "courant", R`$${I} \div 1\,000 = ${f(I / 1000)}\ \mathrm{A}$.`); },
  () => { const I = entier(5, 40) * 10, [a, b] = choix([["une lampe", "le moteur"], ["un moteur", "la lampe"], ["une première lampe", "la seconde lampe"]]); return q(`Dans un circuit en série, ${a} est traversé${a.startsWith("une") ? "e" : ""} par ${v(I, U.mA)}. Quelle est l'intensité dans ${b} ?`, rep(I, U.mA), "serie", "Dans un circuit en série, l'intensité est la même en tout point."); },
  () => { const a = cent(5, 60), b = cent(5, 60); return q(`Deux branches en dérivation sont traversées par ${v(a, U.A)} et ${v(b, U.A)}. Quelle est l'intensité dans la branche principale ?`, rep(a + b, U.A, { rel: 0.005 }), "calculer", R`$I = I_1 + I_2 = ${f(a)} + ${f(b)} = ${f(a + b)}\ \mathrm{A}$.`); },
  () => { const a = entier(5, 40) * 10, b = entier(5, 40) * 10; return q(`La branche principale est traversée par ${v(a + b, U.mA)}. L'une des deux branches dérivées est traversée par ${v(a, U.mA)}. Quelle est l'intensité dans l'autre ?`, rep(b, U.mA, { rel: 0.005 }), "calculer", R`$I_2 = I - I_1 = ${a + b} - ${a} = ${b}\ \mathrm{mA}$.`); },
  () => { const k = entier(0, 3), I = k === 0 ? entier(5, 18) : k === 1 ? entier(30, 180) : k === 2 ? entier(3, 18) * 100 : entier(3, 9) * 1000; return q(`On mesure une intensité de ${I >= 1000 ? v(I / 1000, U.A) : v(I, U.mA)}. Quel est le calibre le mieux adapté ?`, qcmMelange(v(...CAL[k]), ...CAL.filter((_, i) => i !== k).map((c) => v(...c))), "mesurer", `C'est le plus petit calibre supérieur à la valeur mesurée : ${v(...CAL[k])}.`); },
  qcms("mesurer", [
    ["L'intensité du courant se mesure avec :", "Son symbole est un A dans un cercle.", "un ampèremètre", "un voltmètre", "un dynamomètre"],
    ["Un ampèremètre se branche :", "On ouvre le circuit pour l'insérer.", "en série", "en dérivation"],
    ["Le courant doit sortir de l'ampèremètre par la borne :", "Il entre par la borne A ou mA.", "COM", "A", "mA"],
    ["Si l'on ne connaît pas l'intensité, on commence par le calibre :", "On évite ainsi d'abîmer l'appareil.", "le plus grand", "le plus petit", "du milieu"],
  ]),
  qcms("courant", [
    ["L'unité de l'intensité est :", "Du nom d'André-Marie Ampère.", "l'ampère", "le volt", "l'ohm"],
    ["À l'extérieur du générateur, le courant circule :", "C'est le sens conventionnel.", "de la borne + vers la borne −", "de la borne − vers la borne +"],
    ["Un courant circule si le circuit est :", "Il ne doit y avoir aucune coupure.", "fermé", "ouvert"],
    ["Un point où se rejoignent plusieurs branches s'appelle :", "On le trouve dans les circuits en dérivation.", "un nœud", "une boucle", "un calibre"],
  ]),
  vfs("serie", [
    ["Dans un circuit en série, une lampe « use » une partie du courant.", false, "l'intensité est la même avant et après la lampe."],
    ["Dans un circuit en série, on peut échanger deux dipôles sans changer l'intensité.", true, "l'ordre des dipôles n'a pas d'importance."],
    ["Dans un circuit en série, si une lampe grille, les autres s'éteignent.", true, "il n'y a qu'une boucle, et elle est ouverte."],
  ]),
  qcms("securite", [
    ["Le rôle d'un disjoncteur est :", "Il protège les fils d'un échauffement dangereux.", "d'ouvrir le circuit si l'intensité est trop grande", "d'augmenter l'intensité", "de mesurer l'intensité"],
    ["Relier directement les deux bornes d'une pile par un fil :", "L'intensité devient très grande : la pile et le fil chauffent.", "provoque un court-circuit", "économise la pile", "n'a aucun effet"],
    ["Quand on branche un appareil de plus sur une multiprise, l'intensité totale :", "Les intensités s'ajoutent en dérivation.", "augmente", "diminue", "ne change pas"],
  ]),
];

const exercices = [
  exo(1, () => { const I = entier(8, 40) * 10; return {
    titre: "Une seule boucle",
    enonce: `Une pile, une lampe et un moteur sont branchés en série. L'intensité dans la lampe est de ${v(I, U.mA)}.`,
    questions: [
      q("Intensité dans le moteur :", rep(I, U.mA), "serie", "L'intensité est la même partout."),
      q("Cette intensité en ampères :", rep(I / 1000, U.A), "courant", R`$${I} \div 1\,000 = ${f(I / 1000)}\ \mathrm{A}$.`),
      q("On dévisse la lampe. Le moteur :", qcmMelange("s'arrête", "tourne plus vite", "tourne comme avant"), "serie", "Le circuit est ouvert."),
    ] }; }),
  exo(2, () => { const a = cent(10, 40), b = cent(10, 40); return {
    titre: "Deux branches",
    enonce: `Une lampe et un moteur sont branchés en dérivation sur une batterie. L'intensité est de ${v(a + b, U.A)} dans la branche principale et de ${v(a, U.A)} dans la lampe.`,
    questions: [
      q("Intensité délivrée par la batterie :", rep(a + b, U.A, { rel: 0.005 }), "derivation", "La batterie est dans la branche principale."),
      q("Intensité dans le moteur :", rep(b, U.A), "calculer", R`$${f(a + b)} - ${f(a)} = ${f(b)}\ \mathrm{A}$.`),
      q("On dévisse la lampe. Le moteur :", qcmMelange("continue de tourner", "s'arrête"), "derivation", "Il forme encore une boucle fermée avec la batterie."),
      q("L'intensité délivrée par la batterie est alors :", rep(b, U.A), "calculer", "Il ne reste que la branche du moteur, qui fonctionne comme avant."),
    ] }; }),
  exo(3, () => { const [c, k] = choix([[[["un four", 11], ["une cafetière", 4]], 15], [[["un radiateur", 9], ["une bouilloire", 10]], 19], [[["un fer à repasser", 9], ["un aspirateur", 4]], 13], [[["un four", 11], ["un sèche-cheveux", 8]], 19]]), ok = k <= 16; return {
    titre: "La multiprise",
    enonce: `Une multiprise supporte ${v(16, U.A)} au maximum. On y branche ${c[0][0]} (${v(c[0][1], U.A)}) et ${c[1][0]} (${v(c[1][1], U.A)}).`,
    questions: [
      q("Ces appareils sont branchés :", qcmMelange("en dérivation", "en série"), "derivation", "Chacun peut fonctionner sans l'autre."),
      q("Intensité totale si les deux fonctionnent :", rep(k, U.A), "surcharge", R`$${c[0][1]} + ${c[1][1]} = ${k}\ \mathrm{A}$.`),
      q("La multiprise est-elle en surcharge ?", qcmMelange(ok ? "non" : "oui", ok ? "oui" : "non"), "surcharge", R`$${k} ${ok ? "<" : ">"} 16$.`),
      q("En cas de surcharge, le danger est :", qcmMelange("un échauffement des fils et un incendie", "une baisse de la facture", "une panne de la centrale"), "securite", "Une grande intensité fait chauffer les fils."),
    ] }; }),
  exo(4, () => { const p = entier(40, 50) / 10, a = entier(3, 6) / 10, T = 2 * p + 2 * a, fus = [5, 7.5, 15]; return {
    titre: "Les feux de la voiture",
    enonce: `Deux phares, traversés chacun par ${v(p, U.A)}, et deux feux arrière, traversés chacun par ${v(a, U.A)}, sont branchés en dérivation sur la batterie.`,
    questions: [
      q("Intensité délivrée par la batterie :", rep(T, U.A, { rel: 0.005 }), "calculer", R`$2 \times ${f(p)} + 2 \times ${f(a)} = ${f(T)}\ \mathrm{A}$.`),
      q("Un phare grille. Nouvelle intensité délivrée :", rep(T - p, U.A, { rel: 0.005 }), "calculer", R`$${f(T)} - ${f(p)} = ${f(T - p)}\ \mathrm{A}$.`),
      q("Quel fusible faut-il choisir pour ce circuit ?", qcmMelange(...[15, 5, 7.5].map((x) => v(x, U.A))), "securite", R`Il doit laisser passer $${f(T)}\ \mathrm{A}$ : seul celui de $${fus[2]}\ \mathrm{A}$ convient.`),
      q("Pourquoi ces lampes sont-elles en dérivation ?", qcmMelange("si l'une grille, les autres restent allumées", "pour diminuer l'intensité totale", "pour utiliser moins de lampes"), "derivation", "Les branches sont indépendantes."),
    ] }; }),
  exo(5, () => { const I = entier(30, 60) * 10, b = entier(10, 25) / 100, c = I / 1000 - b; return {
    titre: "Trois lampes",
    enonce: R`Une pile alimente la lampe $L_1$, placée dans la branche principale. Le courant se partage ensuite entre deux branches : l'une contient $L_2$, l'autre $L_3$. On mesure $I_1 = ${I}\ \mathrm{mA}$ et $I_2 = ${f(b)}\ \mathrm{A}$.`,
    questions: [
      q("$I_1$ en ampères :", rep(I / 1000, U.A, { rel: 0.005 }), "courant", R`$${I} \div 1\,000 = ${f(I / 1000)}\ \mathrm{A}$.`),
      q("Intensité délivrée par la pile, en ampères :", rep(I / 1000, U.A, { rel: 0.005 }), "serie", "$L_1$ et la pile sont dans la même branche."),
      q("Intensité $I_3$ dans $L_3$, en ampères :", rep(c, U.A), "calculer", R`$${f(I / 1000)} - ${f(b)} = ${f(c)}\ \mathrm{A}$.`),
      q("On dévisse $L_1$. Les lampes $L_2$ et $L_3$ :", qcmMelange("s'éteignent toutes les deux", "restent allumées", "brillent davantage"), "derivation", "La branche principale est ouverte."),
      q("On revisse $L_1$ et on dévisse $L_2$. La lampe $L_3$ :", qcmMelange("reste allumée", "s'éteint"), "derivation", "La boucle pile, $L_1$, $L_3$ est toujours fermée."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
