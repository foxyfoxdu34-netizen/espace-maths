// Banque d'exercices interactifs : physique-chimie 4e, Transferts et conversions d'énergie.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  sources: cours("Sources et formes d'énergie", "1. Sources et formes d'énergie"),
  conversion: cours("Transfert ou conversion ?", "2. Transfert ou conversion ?"),
  diagramme: fiche("Construire un diagramme d'énergie", "Construire un diagramme d'énergie"),
  bilan: fiche("Faire un bilan d'énergie", "Faire un bilan d'énergie"),
  conservation: cours("La conservation de l'énergie", "4. La conservation de l'énergie"),
  puissance: fiche("Calculer une énergie avec la puissance", "Calculer une énergie avec la puissance"),
};
const FORMES = ["électrique", "cinétique", "thermique", "lumineuse", "chimique"];
const CONV = [["Un moteur électrique", "électrique", "cinétique"], ["Un alternateur", "cinétique", "électrique"], ["Une lampe", "électrique", "lumineuse"], ["Un radiateur électrique", "électrique", "thermique"], ["Un panneau photovoltaïque", "lumineuse", "électrique"], ["Une pile", "chimique", "électrique"], ["Une chaudière à gaz", "chimique", "thermique"]];
const forme = (b, sauf) => qcmMelange(b, ...FORMES.filter((x) => x !== b && x !== sauf).slice(0, 3));

const automatismes = [
  () => { const [n, a, b] = choix(CONV); return q(`${n} reçoit de l'énergie ${a}. Quelle forme d'énergie utile fournit-il ou elle ?`.replace("fournit-il ou elle", n.startsWith("Une ") ? "fournit-elle" : "fournit-il"), forme(b, a), "conversion", `L'énergie ${a} est convertie en énergie ${b}.`); },
  () => { const [n, a, b] = choix(CONV); return q(`${n} fournit de l'énergie ${b}. Quelle forme d'énergie reçoit-${n.startsWith("Une ") ? "elle" : "il"} ?`, forme(a, b), "conversion", `L'énergie ${a} est convertie en énergie ${b}.`); },
  () => { const [s, r] = choix([["le vent", true], ["le Soleil", true], ["le bois", true], ["l'eau d'un barrage", true], ["le pétrole", false], ["le gaz naturel", false], ["l'uranium", false], ["le charbon", false]]); return q(`Cette source d'énergie est-elle renouvelable : ${s} ?`, qcmMelange(r ? "oui" : "non", r ? "non" : "oui"), "sources", r ? "Elle se reconstitue à l'échelle d'une vie humaine." : "Les réserves s'épuisent : elles ne se reconstituent pas à l'échelle d'une vie humaine."); },
  () => { const a = entier(10, 90) * 10, d = entier(1, a / 10 - 1) * 10; return q(`Un appareil reçoit ${v(a, U.J)} et dissipe ${v(d, U.J)}. Quelle énergie utile fournit-il ?`, rep(a - d, U.J), "bilan", R`$${a} - ${d} = ${a - d}\ \mathrm{J}$.`); },
  () => { const u = entier(5, 80) * 10, d = entier(2, 40) * 10; return q(`Un appareil fournit ${v(u, U.J)} d'énergie utile et dissipe ${v(d, U.J)}. Quelle énergie reçoit-il ?`, rep(u + d, U.J), "bilan", R`$${u} + ${d} = ${u + d}\ \mathrm{J}$.`); },
  () => { const P = choix([5, 8, 10, 50, 100, 800]), t = choix([10, 20, 30, 60]); return q(`Quelle énergie convertit un appareil de ${v(P, U.W)} en ${v(t, U.s)} ?`, rep(P * t, U.J), "puissance", R`$E = P \times t = ${P} \times ${t} = ${f(P * t)}\ \mathrm{J}$.`); },
  () => { const x = choix([1.5, 2, 3, 4.5, 12, 0.8]); const k = choix([["kJ", "J"], ["kW", "W"]]); return q(R`Convertis ${v(x, U[k[0]])} en $\mathrm{${k[1]}}$.`, rep(1000 * x, U[k[1]]), "puissance", R`$${f(x)} \times 1\,000 = ${f(1000 * x)}\ \mathrm{${k[1]}}$.`); },
  qcms("sources", [
    ["L'énergie liée au mouvement d'un objet est l'énergie :", "Plus l'objet va vite, plus elle est grande.", "cinétique", "chimique", "thermique"],
    ["Un livre posé en haut d'une étagère possède surtout de l'énergie :", "Elle est liée à la hauteur.", "potentielle de position", "cinétique", "lumineuse"],
    ["L'essence contient de l'énergie :", "Elle est libérée par la combustion.", "chimique", "électrique", "cinétique"],
    ["L'unité d'énergie est :", "Le watt est l'unité de puissance.", "le joule", "le watt", "le newton"],
  ]),
  qcms("diagramme", [
    ["Dans un diagramme d'énergie, l'appareil qui convertit l'énergie est écrit :", "Les réservoirs sont dans des rectangles.", "dans un ovale", "dans un rectangle", "sur une flèche"],
    ["Dans presque tous les appareils, l'énergie dissipée est sous forme :", "L'appareil chauffe l'air ambiant.", "thermique", "chimique", "nucléaire"],
    ["Pour une lampe, l'énergie utile est :", "Une lampe sert à éclairer.", "l'énergie lumineuse", "l'énergie thermique", "l'énergie électrique"],
  ]),
  vfs("conservation", [
    ["L'énergie peut disparaître.", false, "elle se conserve : elle change de forme ou d'objet."],
    ["L'énergie reçue par un appareil est égale à la somme de l'énergie utile et de l'énergie dissipée.", true, "c'est la conservation de l'énergie."],
    ["Un moteur peut fournir plus d'énergie qu'il n'en reçoit.", false, "l'énergie ne peut pas être créée."],
    ["Une cuillère qui chauffe dans une soupe reçoit un transfert d'énergie thermique.", true, "l'énergie passe de la soupe à la cuillère sans changer de forme."],
  ]),
];

const exercices = [
  exo(1, () => { const [n, a, b] = choix(CONV.slice(0, 5)), E = entier(10, 40) * 10, d = entier(2, 9) * 10; return {
    titre: "Bilan d'un convertisseur",
    enonce: `${n} reçoit ${v(E, U.J)} d'énergie et en dissipe ${v(d, U.J)}.`,
    questions: [
      q("Forme d'énergie reçue :", forme(a, b), "conversion", `L'appareil reçoit de l'énergie ${a}.`),
      q("Forme d'énergie utile :", forme(b, a), "conversion", `L'appareil fournit de l'énergie ${b}.`),
      q("Énergie utile fournie :", rep(E - d, U.J), "bilan", R`$${E} - ${d} = ${E - d}\ \mathrm{J}$.`),
    ] }; }),
  exo(2, () => { const [n, P] = choix([["Une télévision", 100], ["Un ordinateur", 50], ["Une console de jeux", 150], ["Un ventilateur", 40]]), t = choix([2, 5, 10]); return {
    titre: "L'énergie d'un appareil",
    enonce: `${n} a une puissance de ${v(P, U.W)}. On l'utilise pendant ${v(t, U.min)}.`,
    questions: [
      q("Énergie convertie chaque seconde :", rep(P, U.J), "puissance", "Un watt correspond à un joule par seconde."),
      q("Durée d'utilisation, en secondes :", rep(60 * t, U.s), "puissance", R`$${t} \times 60 = ${60 * t}\ \mathrm{s}$.`),
      q("Énergie convertie, en joules :", rep(P * 60 * t, U.J), "puissance", R`$E = ${P} \times ${60 * t} = ${f(P * 60 * t)}\ \mathrm{J}$.`),
      q("Cette énergie en kilojoules :", rep(P * 60 * t / 1000, U.kJ), "puissance", R`$${f(P * 60 * t)} \div 1\,000 = ${f(P * 60 * t / 1000)}\ \mathrm{kJ}$.`),
    ] }; }),
  exo(3, () => { const P = entier(5, 9) * 100, d = entier(1, 4) * 50, t = choix([5, 10, 20]); return {
    titre: "Une perceuse",
    enonce: `Une perceuse électrique a une puissance de ${v(P, U.W)}. Chaque seconde, elle dissipe ${v(d, U.J)}.`,
    questions: [
      q("Énergie utile fournie chaque seconde :", rep(P - d, U.J), "bilan", R`$${P} - ${d} = ${P - d}\ \mathrm{J}$.`),
      q("Cette énergie utile est de l'énergie :", forme("cinétique", "électrique"), "conversion", "Le foret tourne."),
      q("L'énergie dissipée est de l'énergie :", forme("thermique", "électrique"), "diagramme", "La perceuse et le foret chauffent."),
      q(`Énergie électrique reçue en ${v(t, U.s)} :`, rep(P * t, U.J), "puissance", R`$${P} \times ${t} = ${f(P * t)}\ \mathrm{J}$.`),
    ] }; }),
  exo(4, () => { const L = entier(2, 4), h = choix([35, 42, 60]), l = choix([6, 8, 10]); return {
    titre: "Comparer deux lampes",
    enonce: `Une lampe halogène de ${v(h, U.W)} et une lampe DEL de ${v(l, U.W)} fournissent toutes les deux ${v(L, U.J)} d'énergie lumineuse par seconde.`,
    questions: [
      q("Énergie dissipée chaque seconde par la lampe halogène :", rep(h - L, U.J), "bilan", R`$${h} - ${L} = ${h - L}\ \mathrm{J}$.`),
      q("Énergie dissipée chaque seconde par la lampe DEL :", rep(l - L, U.J), "bilan", R`$${l} - ${L} = ${l - L}\ \mathrm{J}$.`),
      q("Énergie économisée en une heure avec la DEL, en kilojoules :", rep((h - l) * 3.6, U.kJ), "puissance", R`$(${h} - ${l}) \times 3\,600 = ${f((h - l) * 3600)}\ \mathrm{J}$, soit ${v((h - l) * 3.6, U.kJ)}.`),
      q("La lampe qui gaspille le moins d'énergie est :", qcmMelange("la lampe DEL", "la lampe halogène"), "conservation", "Pour le même éclairage, elle dissipe moins d'énergie."),
    ] }; }),
  exo(5, () => { const r = choix([80, 90]), k = entier(5, 30), g = choix([50, 55]); return {
    titre: "Le barrage et la centrale à gaz",
    enonce: `Pour ${v(100, U.J)} d'énergie potentielle de l'eau, un barrage fournit ${v(r, U.J)} d'énergie électrique. Pour ${v(100, U.J)} d'énergie chimique du gaz, une centrale à gaz fournit ${v(g, U.J)} d'énergie électrique.`,
    questions: [
      q(`Énergie dissipée par le barrage pour ${v(100, U.J)} reçus :`, rep(100 - r, U.J), "bilan", R`$100 - ${r} = ${100 - r}\ \mathrm{J}$.`),
      q(`Énergie potentielle nécessaire au barrage pour fournir ${v(r * k, U.J)} d'énergie électrique :`, rep(100 * k, U.J), "bilan", R`$${f(r * k)} \div ${r} = ${k}$, donc $${k} \times 100 = ${f(100 * k)}\ \mathrm{J}$.`),
      q(`Énergie électrique fournie par la centrale à gaz pour ${v(1000 * k, U.J)} d'énergie chimique :`, rep(10 * g * k, U.J), "bilan", R`$${f(1000 * k)} \div 100 = ${10 * k}$, donc $${10 * k} \times ${g} = ${f(10 * g * k)}\ \mathrm{J}$.`),
      q("Dans l'alternateur, l'énergie reçue est :", forme("cinétique", "électrique"), "conversion", "La turbine fait tourner l'alternateur."),
      q("Laquelle rejette du dioxyde de carbone en fonctionnant ?", qcmMelange("la centrale à gaz", "le barrage", "aucune des deux"), "sources", "Elle brûle un combustible fossile."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
