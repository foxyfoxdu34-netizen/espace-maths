// Banque d'exercices interactifs : physique-chimie 3e, Formes, transferts et conversions d'énergie.
import { entier, choix, qcmMelange, melanger } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  formes: cours("Les formes d'énergie", "1. Les formes d'énergie"),
  sources: cours("Les sources d'énergie", "2. Les sources d'énergie"),
  diagramme: fiche("Construire un diagramme énergétique", "Construire un diagramme énergétique"),
  bilan: fiche("Faire un bilan d'énergie", "Faire un bilan d'énergie"),
  conservation: cours("Conservation de l'énergie", "4. Conservation de l'énergie"),
  rendement: fiche("Calculer un rendement", "Calculer un rendement"),
  rayonnement: cours("Rayonnement et effet de serre", "6. Rayonnement et effet de serre"),
};
// [convertisseur, énergie reçue, énergie utile, énergie perdue]
const CONV = [["une lampe", "électrique", "lumineuse", "thermique"], ["un moteur électrique", "électrique", "cinétique", "thermique"], ["un panneau photovoltaïque", "lumineuse", "électrique", "thermique"], ["une éolienne", "cinétique", "électrique", "thermique"], ["un moteur à essence", "chimique", "cinétique", "thermique"], ["une pile en fonctionnement", "chimique", "électrique", "thermique"]];
const FORMES = ["électrique", "lumineuse", "cinétique", "chimique", "nucléaire", "thermique"];
const autres = (b, k = 2, sauf = []) => melanger(FORMES.filter((x) => x !== b && !sauf.includes(x))).slice(0, k);
const SOURCES = [["le Soleil", 1], ["le vent", 1], ["l'eau en mouvement", 1], ["la biomasse", 1], ["la géothermie", 1], ["le pétrole", 0], ["le charbon", 0], ["le gaz naturel", 0], ["l'uranium", 0]];

const automatismes = [
  () => { const [n, a, b] = choix(CONV); return q(`Quelle forme d'énergie reçoit ${n} ?`, qcmMelange(`énergie ${a}`, ...autres(a, 2, [b]).map((x) => `énergie ${x}`)), "diagramme", `Le convertisseur « ${n} » reçoit de l'énergie ${a} et fournit de l'énergie ${b}.`); },
  () => { const [n, a, b] = choix(CONV); return q(`Quelle est la forme d'énergie utile fournie par ${n} ?`, qcmMelange(`énergie ${b}`, ...autres(b, 2, [a]).map((x) => `énergie ${x}`)), "diagramme", `Le convertisseur « ${n} » convertit l'énergie ${a} en énergie ${b} (et en énergie thermique perdue).`); },
  () => { const [s, r] = choix(SOURCES); return q(`Cette source d'énergie est-elle renouvelable : ${s} ?`, qcmMelange(r ? "renouvelable" : "non renouvelable", r ? "non renouvelable" : "renouvelable"), "sources", r ? "Elle se reconstitue à l'échelle d'une vie humaine." : "Son stock sur Terre est limité et ne se reconstitue pas à l'échelle humaine."); },
  () => { const a = entier(5, 50) * 10, u = Math.round(a * entier(2, 9) / 10); return q(`Un appareil reçoit ${v(a, U.J)} et fournit ${v(u, U.J)} d'énergie utile. Quelle énergie est perdue sous forme thermique ?`, rep(a - u, U.J), "bilan", R`L'énergie se conserve : $${a} - ${u} = ${a - u}\ \mathrm{J}$.`); },
  () => { const a = entier(2, 20) * 100, r = entier(2, 19) * 5; return q(`Un convertisseur reçoit ${v(a, U.J)} et fournit ${v(a * r / 100, U.J)} d'énergie utile. Quel est son rendement en pourcentage ?`, rep(r, U.pc), "rendement", R`$\dfrac{E_{\text{utile}}}{E_{\text{reçue}}} = \dfrac{${f(a * r / 100)}}{${f(a)}} = ${f(r / 100)}$, soit $${r}\ \%$.`); },
  () => { const a = entier(2, 50) * 100, r = choix([20, 25, 30, 40, 60, 80, 90]); return q(`Un convertisseur de rendement $${r}\\ \\%$ reçoit ${v(a, U.J)}. Quelle énergie utile fournit-il ?`, rep(a * r / 100, U.J), "rendement", R`$${f(r / 100)} \times ${f(a)} = ${f(a * r / 100)}\ \mathrm{J}$.`); },
  () => { const k = entier(2, 95) / 10; return q(`Convertis ${v(k, U.kJ)} en joules.`, rep(k * 1000, U.J), "conservation", R`$1\ \mathrm{kJ} = 1\,000\ \mathrm{J}$ : $${f(k * 1000)}\ \mathrm{J}$.`); },
  qcms("formes", [
    ["Un aliment ou un combustible stocke de l'énergie :", "Elle est libérée lors d'une transformation chimique.", "chimique", "cinétique", "lumineuse"],
    ["Un objet en mouvement possède de l'énergie :", "Elle dépend de sa masse et de sa vitesse.", "cinétique", "nucléaire", "chimique"],
    ["L'eau retenue en altitude par un barrage possède de l'énergie :", "Elle dépend de sa position (son altitude).", "potentielle de position", "nucléaire", "lumineuse"],
    ["Les noyaux d'uranium stockent de l'énergie :", "Elle est libérée quand les noyaux se cassent (fission).", "nucléaire", "cinétique", "potentielle de position"],
    ["L'unité d'énergie du Système international est :", "Son symbole est J.", "le joule", "le watt", "le newton"],
  ]),
  vfs("conservation", [
    ["L'énergie peut être créée par une centrale électrique.", false, "une centrale convertit de l'énergie, elle n'en crée pas."],
    ["L'énergie ne peut être ni créée ni détruite.", true, "elle est seulement transférée ou convertie."],
    ["L'énergie dite « perdue » par un moteur a disparu.", false, "elle a été transférée à l'environnement, le plus souvent sous forme thermique."],
    ["Un convertisseur peut avoir un rendement de 120 %.", false, "il fournirait plus d'énergie qu'il n'en reçoit, ce qui est impossible."],
  ]),
  qcms("rayonnement", [
    ["Quand un objet absorbe un rayonnement, il :", "L'absorption est un transfert d'énergie vers l'objet.", "reçoit de l'énergie et s'échauffe", "perd de l'énergie", "change toujours d'état"],
    ["Les gaz à effet de serre :", "Une partie de l'énergie est alors renvoyée vers le sol.", "absorbent une partie du rayonnement émis par la Terre", "bloquent toute la lumière du Soleil", "absorbent le dioxygène"],
    ["Si la Terre reçoit plus d'énergie qu'elle n'en renvoie vers l'espace, sa température moyenne :", "Le bilan d'énergie n'est plus équilibré.", "augmente", "diminue", "reste constante"],
  ]),
  qcms("sources", [
    ["Quelle centrale rejette beaucoup de dioxyde de carbone en fonctionnant ?", "Elle brûle un combustible fossile.", "une centrale à charbon", "une éolienne", "une centrale nucléaire"],
    ["La source d'énergie d'un panneau photovoltaïque est :", "Il convertit l'énergie lumineuse en énergie électrique.", "le Soleil", "l'électricité", "le vent"],
  ]),
];

const exercices = [
  exo(1, () => { const [n, a, b] = choix(CONV), r = entier(20, 90) * 10, p = entier(2, 9) * 10; return {
    titre: "Diagramme d'un convertisseur",
    enonce: `On étudie le convertisseur suivant : ${n}. Pendant une certaine durée, il reçoit ${v(r, U.J)} et cède ${v(p, U.J)} à l'environnement sous forme thermique.`,
    questions: [
      q("Énergie reçue :", qcmMelange(`énergie ${a}`, ...autres(a, 2, [b]).map((x) => `énergie ${x}`)), "diagramme", `Il reçoit de l'énergie ${a}.`),
      q("Énergie utile fournie :", qcmMelange(`énergie ${b}`, ...autres(b, 2, [a]).map((x) => `énergie ${x}`)), "diagramme", `Il fournit de l'énergie ${b}.`),
      q("Valeur de l'énergie utile :", rep(r - p, U.J), "bilan", R`$${r} - ${p} = ${r - p}\ \mathrm{J}$.`),
    ] }; }),
  exo(2, () => { const [n1, r1] = ["une lampe halogène", 10], [n2, r2] = ["une lampe à DEL", choix([40, 50])], L = choix([1000, 2000, 6000]); return {
    titre: "Choisir une lampe",
    enonce: `Pour éclairer une pièce pendant une certaine durée, il faut ${v(L, U.J)} d'énergie lumineuse. Rendements : ${n1} $${r1}\\ \\%$ ; ${n2} $${r2}\\ \\%$.`,
    questions: [
      q("Énergie électrique reçue par la lampe halogène :", rep(L / 0.1, U.J), "rendement", R`$E_{\text{reçue}} = \dfrac{E_{\text{utile}}}{\text{rendement}} = \dfrac{${f(L)}}{0{,}1} = ${f(L / 0.1)}\ \mathrm{J}$.`),
      q("Énergie électrique reçue par la lampe à DEL :", rep(L * 100 / r2, U.J), "rendement", R`$\dfrac{${f(L)}}{${f(r2 / 100)}} = ${f(L * 100 / r2)}\ \mathrm{J}$.`),
      q("Énergie thermique perdue par la lampe halogène :", rep(9 * L, U.J), "bilan", R`$${f(10 * L)} - ${f(L)} = ${f(9 * L)}\ \mathrm{J}$.`),
      q("La plus économe est :", qcmMelange("la lampe à DEL", "la lampe halogène"), "rendement", "À éclairage égal, elle consomme moins d'énergie électrique."),
    ] }; }),
  exo(3, () => { const E = entier(2, 9) * 1000, t = 90, g = choix([90, 95]); return {
    titre: "Un barrage hydroélectrique",
    enonce: `L'eau retenue par un barrage descend dans une conduite, fait tourner une turbine reliée à un alternateur. Pour chaque mètre cube d'eau, la turbine reçoit ${v(E, U.kJ)}. L'alternateur fournit ${v(E * g / 100 * 0.9, U.kJ)} d'énergie électrique.`,
    questions: [
      q("En altitude, l'eau possède de l'énergie :", qcmMelange("potentielle de position", "chimique", "nucléaire"), "formes", "Elle dépend de l'altitude."),
      q("Pendant la descente, cette énergie est convertie en énergie :", qcmMelange("cinétique", "chimique", "lumineuse"), "diagramme", "L'eau prend de la vitesse."),
      q("Énergie perdue pour chaque mètre cube, en kJ :", rep(E - E * g / 100 * 0.9, U.kJ), "bilan", R`$${f(E)} - ${f(E * g * 0.009)} = ${f(E - E * g * 0.009)}\ \mathrm{kJ}$.`),
      q("Rendement global en pourcentage :", rep(g * 0.9, U.pc), "rendement", R`$\dfrac{${f(E * g * 0.009)}}{${f(E)}} = ${f(g * 0.009)}$, soit $${f(g * 0.9)}\ \%$.`),
      q("Cette source d'énergie est :", qcmMelange("renouvelable", "non renouvelable"), "sources", "Le cycle de l'eau remplit le barrage."),
    ] }; }),
  exo(4, () => { const r = 340, c = choix([1, 2, 3]); return {
    titre: "Bilan d'énergie de la Terre",
    enonce: `En moyenne, chaque seconde et pour chaque mètre carré, la Terre et son atmosphère reçoivent du Soleil $340\\ \\mathrm{J}$. Elles en renvoient directement $100\\ \\mathrm{J}$ vers l'espace par réflexion et émettent ${v(240 - c, U.J)} sous forme de rayonnement infrarouge.`,
    questions: [
      q("Énergie absorbée par la Terre et son atmosphère :", rep(240, U.J), "bilan", R`$340 - 100 = 240\ \mathrm{J}$.`),
      q("Écart entre l'énergie absorbée et l'énergie émise :", rep(c, U.J, { abs: 0.02 }), "bilan", R`$240 - ${240 - c} = ${c}\ \mathrm{J}$.`),
      q("La température moyenne de la Terre :", qcmMelange("augmente", "diminue", "reste constante"), "rayonnement", "Elle reçoit plus d'énergie qu'elle n'en cède."),
      q("Ce déséquilibre est dû principalement :", qcmMelange("à l'augmentation des gaz à effet de serre", "à la rotation de la Terre", "à la fonte des glaces"), "rayonnement", "Ils absorbent davantage le rayonnement infrarouge émis par la Terre."),
    ] }; }),
  exo(5, () => { const m = entier(20, 60), E = m * 45, r = choix([30, 35, 40]), re = choix([80, 90]); return {
    titre: "Voiture à essence ou électrique ?",
    enonce: `Pour un trajet, une voiture à essence brûle ${v(m / 10, U.kg)} d'essence. La combustion de $1\\ \\mathrm{kg}$ d'essence libère $45\\,000\\ \\mathrm{kJ}$. Le rendement du moteur à essence est $${r}\\ \\%$, celui du moteur électrique $${re}\\ \\%$.`,
    questions: [
      q("Énergie libérée par l'essence, en kJ :", rep(E * 100, U.kJ), "bilan", R`$${f(m / 10)} \times 45\,000 = ${f(E * 100)}\ \mathrm{kJ}$.`),
      q("Énergie utile (cinétique) fournie par le moteur à essence, en kJ :", rep(E * r, U.kJ), "rendement", R`$${f(r / 100)} \times ${f(E * 100)} = ${f(E * r)}\ \mathrm{kJ}$.`),
      q("Énergie dissipée sous forme thermique, en kJ :", rep(E * (100 - r), U.kJ), "bilan", R`$${f(E * 100)} - ${f(E * r)} = ${f(E * (100 - r))}\ \mathrm{kJ}$.`),
      q("Énergie électrique que devrait recevoir le moteur électrique pour fournir la même énergie utile, en kJ :", rep(E * r * 100 / re, U.kJ), "rendement", R`$\dfrac{${f(E * r)}}{${f(re / 100)}} ${eg(E * r * 100 / re)}\ \mathrm{kJ}$.`),
      q("En roulant, la voiture à essence rejette :", qcmMelange("du dioxyde de carbone et de l'eau", "seulement du dioxygène", "aucun gaz"), "sources", "L'essence est un combustible fossile qui contient du carbone et de l'hydrogène."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
