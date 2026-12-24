// Banque d'exercices interactifs : physique-chimie 4e, Combustions.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, ent, ch, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  triangle: cours("Qu'est-ce qu'une combustion ?", "1. Qu'est-ce qu'une combustion ?"),
  carbone: cours("La combustion du carbone", "2. La combustion du carbone"),
  methane: cours("La combustion du méthane et du butane", "3. La combustion du méthane et du butane"),
  bilan: fiche("Écrire le bilan d'une combustion", "Écrire le bilan d'une combustion"),
  tests: fiche("Identifier les produits d'une combustion", "Identifier les produits d'une combustion"),
  incomplete: cours("Combustion complète ou incomplète", "4. Combustion complète ou incomplète"),
  danger: fiche("Reconnaître une situation dangereuse", "Reconnaître une situation dangereuse"),
  climat: cours("Combustions et climat", "5. Combustions et climat"),
};

const automatismes = [
  () => { const [s, b, c] = choix([["On ferme le robinet de gaz.", "le combustible", "Il n'y a plus rien à brûler."], ["On couvre une poêle en feu avec un couvercle.", "le comburant", "Le dioxygène de l'air n'arrive plus."], ["On étouffe une flamme avec une couverture.", "le comburant", "Le dioxygène de l'air n'arrive plus."], ["On refroidit des braises avec de l'eau.", "l'énergie d'activation", "La température devient trop basse."], ["On retire les bûches du foyer.", "le combustible", "Il n'y a plus rien à brûler."]]); return q(`${s} Quel élément du triangle du feu supprime-t-on ?`, qcmMelange(b, ...["le combustible", "le comburant", "l'énergie d'activation"].filter((x) => x !== b)), "triangle", c); },
  () => { const k = entier(1, 8); return q(`${v(3 * k, U.g)} de carbone brûlent en consommant ${v(8 * k, U.g)} de dioxygène. Quelle masse de dioxyde de carbone se forme ?`, rep(11 * k, U.g), "carbone", R`La masse se conserve : $${3 * k} + ${8 * k} = ${11 * k}\ \mathrm{g}$.`); },
  () => { const k = entier(1, 6); return q(`${v(4 * k, U.g)} de méthane brûlent avec ${v(16 * k, U.g)} de dioxygène. Il se forme ${v(11 * k, U.g)} de dioxyde de carbone. Quelle masse d'eau se forme ?`, rep(9 * k, U.g), "methane", R`$${4 * k} + ${16 * k} - ${11 * k} = ${9 * k}\ \mathrm{g}$.`); },
  () => { const r = choix([90, 100, 120, 150]), d = choix([5, 10, 20, 50]); return q(`Une voiture rejette ${v(r, U.g)} de dioxyde de carbone par kilomètre. Quelle masse rejette-t-elle sur ${v(d, U.km)}, en grammes ?`, rep(r * d, U.g), "climat", R`$${r} \times ${d} = ${f(r * d)}\ \mathrm{g}$.`); },
  qcms("bilan", [
    ["Le comburant de la plupart des combustions est :", "Il est présent dans l'air.", "le dioxygène", "le diazote", "le dioxyde de carbone"],
    ["La combustion complète du méthane produit :", "Le méthane contient du carbone et de l'hydrogène.", "du dioxyde de carbone et de l'eau", "seulement du dioxyde de carbone", "du dioxygène et de l'eau"],
    ["La combustion complète du carbone produit :", "Le carbone ne contient pas d'hydrogène : il ne se forme pas d'eau.", "du dioxyde de carbone", "de l'eau", "du dioxyde de carbone et de l'eau"],
    ["Lors de la combustion du butane, le combustible est :", "C'est la matière qui brûle.", "le butane", "le dioxygène", "l'eau"],
    ["L'équation de la combustion du carbone est :", "Un atome de carbone et une molécule de dioxygène donnent une molécule de dioxyde de carbone.", R`$\mathrm{C + O_2 \rightarrow CO_2}$`, R`$\mathrm{CO_2 \rightarrow C + O_2}$`, R`$\mathrm{C + O \rightarrow CO_2}$`],
  ]),
  qcms("tests", [
    ["Le dioxyde de carbone :", "C'est son test caractéristique.", "trouble l'eau de chaux", "bleuit le sulfate de cuivre anhydre", "rallume une flamme"],
    ["Pour montrer que de l'eau s'est formée, on utilise :", "Cette poudre blanche devient bleue au contact de l'eau.", "du sulfate de cuivre anhydre", "de l'eau de chaux", "un aimant"],
    ["En présence d'eau, le sulfate de cuivre anhydre devient :", "Il est blanc quand il est sec.", "bleu", "rouge", "noir"],
    ["Une soucoupe placée dans une flamme jaune se couvre de noir. Ce dépôt est :", "La combustion est incomplète.", "de la suie (carbone)", "de l'eau", "du dioxyde de carbone"],
  ]),
  qcms("incomplete", [
    ["Lors d'une combustion complète d'un gaz, la flamme est :", "Le dioxygène est en quantité suffisante.", "bleue", "jaune", "noire"],
    ["Une combustion est incomplète quand :", "Il se forme alors de la suie et du monoxyde de carbone.", "il manque du dioxygène", "il manque du combustible", "la flamme est bleue"],
    ["Le gaz mortel produit par une combustion incomplète est :", R`Sa formule est $\mathrm{CO}$.`, "le monoxyde de carbone", "le diazote", "la vapeur d'eau", "le dioxygène"],
  ]),
  vfs("danger", [
    ["On reconnaît le monoxyde de carbone à son odeur.", false, "il est invisible et sans odeur, c'est ce qui le rend dangereux."],
    ["Il faut boucher les aérations en hiver pour garder la chaleur.", false, "sans dioxygène, la combustion devient incomplète et produit du monoxyde de carbone."],
    ["On ne doit jamais utiliser un barbecue à l'intérieur.", true, "il produit du monoxyde de carbone."],
    ["Maux de tête et nausées près d'un chauffage à gaz : il faut aérer et sortir.", true, "ce sont des signes d'intoxication au monoxyde de carbone."],
  ]),
  qcms("climat", [
    ["Lequel de ces combustibles est fossile ?", "Il s'est formé pendant des millions d'années.", "le pétrole", "le bois", "l'huile de tournesol"],
    ["Le gaz à effet de serre rejeté par toutes les combustions de combustibles fossiles est :", "Il contribue au réchauffement du climat.", "le dioxyde de carbone", "le dioxygène", "le diazote"],
    ["Quel moyen de transport ne rejette pas de dioxyde de carbone quand on l'utilise ?", "Il n'y a pas de combustion.", "le vélo", "la voiture à essence", "l'avion"],
  ]),
];

const exercices = [
  exo(1, () => { const k = entier(1, 5); return {
    titre: "Du charbon dans le dioxygène",
    enonce: `Dans un flacon de dioxygène, ${v(3 * k, U.g)} de carbone brûlent entièrement en consommant ${v(8 * k, U.g)} de dioxygène.`,
    questions: [
      q("Le combustible est :", qcmMelange("le carbone", "le dioxygène", "le dioxyde de carbone"), "triangle", "C'est la matière qui brûle."),
      q("Le produit formé est :", qcmMelange("le dioxyde de carbone", "l'eau", "le méthane"), "carbone", R`$\mathrm{C + O_2 \rightarrow CO_2}$.`),
      q("Masse de produit formée :", rep(11 * k, U.g), "carbone", R`$${3 * k} + ${8 * k} = ${11 * k}\ \mathrm{g}$.`),
      q("On identifie ce produit avec :", qcmMelange("l'eau de chaux", "le sulfate de cuivre anhydre", "un aimant"), "tests", "Elle se trouble."),
    ] }; }),
  exo(2, () => { const bleu = choix([true, false]); return {
    titre: "Observer une flamme",
    enonce: `La flamme d'une gazinière au méthane est ${bleu ? "bleue" : "jaune et noircit le fond des casseroles"}.`,
    questions: [
      q("La combustion est :", qcmMelange(bleu ? "complète" : "incomplète", bleu ? "incomplète" : "complète"), "incomplete", bleu ? "Une flamme bleue indique une combustion complète." : "Une flamme jaune et de la suie indiquent une combustion incomplète."),
      q("Risque-t-il de se former du monoxyde de carbone ?", qcmMelange(bleu ? "non, ou très peu" : "oui", bleu ? "oui, beaucoup" : "non"), "danger", bleu ? "Le dioxygène est suffisant." : "Il manque du dioxygène : il faut éteindre, aérer et faire régler l'appareil."),
      q("On place un verre froid au-dessus de la flamme. La buée vient :", qcmMelange("de l'eau produite par la combustion", "du méthane liquide", "de la fonte du verre"), "tests", "La vapeur d'eau formée se liquéfie sur le verre froid."),
    ] }; }),
  exo(3, () => { const k = entier(1, 5); return {
    titre: "La combustion du méthane",
    enonce: R`La combustion complète du méthane s'écrit $\mathrm{CH_4 + 2\ O_2 \rightarrow CO_2 + 2\ H_2O}$. On brûle ${v(4 * k, U.g)} de méthane avec ${v(16 * k, U.g)} de dioxygène ; il se forme ${v(9 * k, U.g)} d'eau.`,
    questions: [
      q("Nombre d'atomes d'hydrogène de chaque côté de l'équation :", ent(4), "methane", R`À gauche : $4$. À droite : $2 \times 2 = 4$.`),
      q("Nombre d'atomes d'oxygène de chaque côté :", ent(4), "methane", R`À gauche : $2 \times 2 = 4$. À droite : $2 + 2 \times 1 = 4$.`),
      q("Masse de dioxyde de carbone formée :", rep(11 * k, U.g), "bilan", R`$${4 * k} + ${16 * k} - ${9 * k} = ${11 * k}\ \mathrm{g}$.`),
    ] }; }),
  exo(4, () => { const d = entier(2, 9), j = choix([140, 160, 200]), r = choix([100, 120, 150]), D = 2 * d * j; return {
    titre: "Un an de trajets",
    enonce: `Une personne fait un aller-retour en voiture, chaque jour de travail, entre sa maison et son travail, distants de ${v(d, U.km)}. Elle travaille $${j}$ jours par an. La voiture rejette ${v(r, U.g)} de dioxyde de carbone par kilomètre.`,
    questions: [
      q("Distance parcourue en un an :", rep(D, U.km), "climat", R`$2 \times ${d} \times ${j} = ${f(D)}\ \mathrm{km}$.`),
      q("Masse de dioxyde de carbone rejetée en un an, en kilogrammes :", rep(D * r / 1000, U.kg), "climat", R`$${f(D)} \times ${r} = ${f(D * r)}\ \mathrm{g}$, soit ${v(D * r / 1000, U.kg)}.`),
      q("Masse évitée, en kilogrammes, si elle prend le vélo un jour sur deux :", rep(D * r / 2000, U.kg), "climat", R`$${f(D * r / 1000)} \div 2 = ${f(D * r / 2000)}\ \mathrm{kg}$.`),
      q("Le dioxyde de carbone est :", qcmMelange("un gaz à effet de serre", "un combustible fossile", "un gaz sans effet sur le climat"), "climat", "Il réchauffe le climat."),
    ] }; }),
  exo(5, () => { const V = choix([1, 2, 3, 4]), t = entier(4, 9) * V, k = choix([2, 3]); return {
    titre: "La bougie sous le bocal",
    enonce: `On recouvre une bougie allumée d'un bocal de ${v(V, U.L)}. Elle s'éteint au bout de ${v(t, U.s)}. La proportion de dioxygène est passée de ${v(21, U.pc)} à ${v(16, U.pc)}. On suppose que le volume de gaz n'a pas changé.`,
    questions: [
      q("Volume de dioxygène au départ, en millilitres :", rep(210 * V, U.mL), "triangle", R`${v(V, U.L)} $= ${f(1000 * V)}\ \mathrm{mL}$ et $${f(1000 * V)} \times \dfrac{21}{100} = ${f(210 * V)}\ \mathrm{mL}$.`),
      q("Volume de dioxygène consommé, en millilitres :", rep(50 * V, U.mL), "triangle", R`$21 - 16 = 5$, donc $${f(1000 * V)} \times \dfrac{5}{100} = ${f(50 * V)}\ \mathrm{mL}$.`),
      q(`Durée de la flamme avec un bocal de ${v(k * V, U.L)}, si elle est proportionnelle au volume :`, rep(k * t, U.s), "triangle", R`Le volume est $${k}$ fois plus grand : $${k} \times ${t} = ${k * t}\ \mathrm{s}$.`),
      q("La bougie s'éteint parce que :", qcmMelange("il n'y a plus assez de dioxygène", "il n'y a plus du tout de dioxygène", "il n'y a plus de cire"), "triangle", R`Il reste $16\ \%$ de dioxygène, ce n'est pas suffisant pour la flamme.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
