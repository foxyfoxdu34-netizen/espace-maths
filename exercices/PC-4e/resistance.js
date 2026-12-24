// Banque d'exercices interactifs : physique-chimie 4e, Résistance électrique.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  resistance: cours("La résistance d'un dipôle", "1. La résistance d'un dipôle"),
  effet: cours("L'effet d'une résistance dans un circuit", "2. L'effet d'une résistance dans un circuit"),
  mesurer: fiche("Mesurer une résistance à l'ohmmètre", "Mesurer une résistance à l'ohmmètre"),
  ohm: fiche("Appliquer la loi d'Ohm", "Appliquer la loi d'Ohm"),
  graphique: fiche("Exploiter la caractéristique d'une résistance", "Exploiter la caractéristique d'une résistance"),
  joule: cours("L'effet Joule", "5. L'effet Joule"),
};
const kO = R`\mathrm{k}\Omega`;
const RES = [10, 20, 30, 40, 50, 100, 150, 200];
const COND = ["le cuivre", "l'aluminium", "le fer", "le graphite", "l'eau salée"], ISO = ["le verre", "le plastique", "le bois sec", "l'air", "le caoutchouc"];

const automatismes = [
  () => { const c = choix([true, false]); return q(`Ce matériau est-il conducteur ou isolant : ${choix(c ? COND : ISO)} ?`, qcmMelange(c ? "conducteur" : "isolant", c ? "isolant" : "conducteur"), "resistance", c ? "Il laisse bien passer le courant." : "Il ne laisse pas passer le courant."); },
  () => { const x = choix([1, 2.2, 3.3, 4.7, 10, 0.47, 0.68]); return q(`Convertis ${v(x, kO)} en ohms.`, rep(1000 * x, U.ohm), "resistance", R`$${f(x)} \times 1\,000 = ${f(1000 * x)}\ \Omega$.`); },
  () => { const x = choix([330, 470, 680, 1500, 2200, 5600, 47000]); return q(`Convertis ${v(x, U.ohm)} en kiloohms.`, rep(x / 1000, kO), "resistance", R`$${f(x)} \div 1\,000 = ${f(x / 1000)}\ \mathrm{k}\Omega$.`); },
  () => { const r = choix(RES), I = choix([0.05, 0.1, 0.2, 0.3]); return q(`Une résistance de ${v(r, U.ohm)} est traversée par ${v(I, U.A)}. Quelle est la tension à ses bornes ?`, rep(r * I, U.V), "ohm", R`$U = R \times I = ${r} \times ${f(I)} = ${f(r * I)}\ \mathrm{V}$.`); },
  () => { const r = choix(RES), I = choix([0.05, 0.1, 0.2, 0.3]); return q(`La tension aux bornes d'une résistance est ${v(r * I, U.V)} et l'intensité est ${v(I, U.A)}. Quelle est la valeur de la résistance ?`, rep(r, U.ohm), "ohm", R`$R = \dfrac{U}{I} = \dfrac{${f(r * I)}}{${f(I)}} = ${r}\ \Omega$.`); },
  () => { const r = choix(RES), I = choix([0.05, 0.1, 0.2, 0.3]); return q(`Une résistance de ${v(r, U.ohm)} a une tension de ${v(r * I, U.V)} à ses bornes. Quelle intensité la traverse, en ampères ?`, rep(I, U.A), "ohm", R`$I = \dfrac{U}{R} = \dfrac{${f(r * I)}}{${r}} = ${f(I)}\ \mathrm{A}$.`); },
  () => { const r = choix([100, 150, 200, 300]), i = choix([10, 20, 30, 40]); return q(`Une résistance de ${v(r, U.ohm)} est traversée par ${v(i, U.mA)}. Quelle est la tension à ses bornes ?`, rep(r * i / 1000, U.V), "ohm", R`On convertit : $${i}\ \mathrm{mA} = ${f(i / 1000)}\ \mathrm{A}$. $U = ${r} \times ${f(i / 1000)} = ${f(r * i / 1000)}\ \mathrm{V}$.`); },
  qcms("effet", [
    ["On ajoute une résistance en série dans un circuit. L'intensité :", "La résistance s'oppose au passage du courant.", "diminue", "augmente", "ne change pas"],
    [R`On remplace une résistance de $10\ \Omega$ par une résistance de $100\ \Omega$, en série avec une lampe. La lampe :`, "L'intensité est plus petite.", "brille moins", "brille plus", "brille autant"],
    ["Dans un circuit en série, on déplace la résistance de l'autre côté de la lampe. La lampe :", "L'intensité est la même partout, l'ordre n'a pas d'importance.", "brille autant", "brille plus", "brille moins"],
  ]),
  qcms("mesurer", [
    ["Une résistance se mesure avec :", "On utilise souvent la fonction ohmmètre d'un multimètre.", "un ohmmètre", "un ampèremètre", "un voltmètre"],
    ["Pour mesurer une résistance à l'ohmmètre, le composant doit être :", "Sinon le reste du circuit fausse la mesure.", "seul, hors du circuit", "dans le circuit allumé", "en série avec une pile"],
    [R`Sur le calibre $2\ \mathrm{k}\Omega$, on lit $0{,}33$. La résistance vaut :`, R`$0{,}33\ \mathrm{k}\Omega = 330\ \Omega$.`, R`$330\ \Omega$`, R`$33\ \Omega$`, R`$0{,}33\ \Omega$`],
  ]),
  vfs("graphique", [
    ["La caractéristique d'une résistance est une droite qui passe par l'origine.", true, "la tension est proportionnelle à l'intensité."],
    ["Si la tension aux bornes d'une résistance double, l'intensité double aussi.", true, "ce sont des grandeurs proportionnelles."],
    ["Dans la loi d'Ohm, l'intensité s'exprime en milliampères.", false, "elle s'exprime en ampères."],
  ]),
  qcms("joule", [
    ["Une résistance traversée par un courant :", "C'est l'effet Joule.", "chauffe", "refroidit", "ne change pas de température"],
    ["L'effet Joule est utile dans :", "On veut justement produire de la chaleur.", "un grille-pain", "un ordinateur", "les fils d'une maison"],
    ["L'effet Joule convertit l'énergie électrique en énergie :", "L'objet s'échauffe.", "thermique", "chimique", "cinétique"],
  ]),
];

const exercices = [
  exo(1, () => { const r = choix(RES), I = choix([0.1, 0.2, 0.3]); return {
    titre: "Appliquer la loi d'Ohm",
    enonce: `Une résistance de ${v(r, U.ohm)} est traversée par un courant de ${v(I, U.A)}.`,
    questions: [
      q("Tension à ses bornes :", rep(r * I, U.V), "ohm", R`$U = ${r} \times ${f(I)} = ${f(r * I)}\ \mathrm{V}$.`),
      q("L'intensité double. Nouvelle tension :", rep(2 * r * I, U.V), "graphique", R`La tension double aussi : $${f(2 * r * I)}\ \mathrm{V}$.`),
      q("Pendant ce temps, la résistance :", qcmMelange("chauffe", "refroidit"), "joule", "C'est l'effet Joule."),
    ] }; }),
  exo(2, () => { const r = choix([100, 200, 300, 500]), i = choix([10, 20, 30]); return {
    titre: "Attention aux unités",
    enonce: `Une résistance de ${v(r / 1000, kO)} est traversée par un courant de ${v(i, U.mA)}.`,
    questions: [
      q("Résistance en ohms :", rep(r, U.ohm), "resistance", R`$${f(r / 1000)} \times 1\,000 = ${r}\ \Omega$.`),
      q("Intensité en ampères :", rep(i / 1000, U.A), "ohm", R`$${i} \div 1\,000 = ${f(i / 1000)}\ \mathrm{A}$.`),
      q("Tension aux bornes de la résistance :", rep(r * i / 1000, U.V), "ohm", R`$U = ${r} \times ${f(i / 1000)} = ${f(r * i / 1000)}\ \mathrm{V}$.`),
    ] }; }),
  exo(3, () => { const r = choix([20, 25, 40, 50]), I = [0.05, 0.1, 0.2], u = choix([3, 5, 8]); return {
    titre: "Exploiter des mesures",
    enonce: `On étudie un dipôle. On mesure : ${I.map((x) => `${v(r * x, U.V)} pour ${v(x, U.A)}`).join(" ; ")}. Sans tension, l'intensité est nulle.`,
    questions: [
      q("La tension et l'intensité sont :", qcmMelange("proportionnelles", "égales", "sans relation"), "graphique", R`Le quotient $\dfrac{U}{I}$ est toujours le même.`),
      q("Résistance du dipôle :", rep(r, U.ohm), "graphique", R`$R = \dfrac{${f(r * 0.1)}}{0{,}1} = ${r}\ \Omega$.`),
      q(`Intensité pour une tension de ${v(u, U.V)}, en ampères :`, rep(u / r, U.A), "ohm", R`$I = \dfrac{${u}}{${r}} ${eg(u / r)}\ \mathrm{A}$.`),
      q("Le graphique de la tension en fonction de l'intensité est :", qcmMelange("une droite qui passe par l'origine", "une droite horizontale", "une courbe qui monte de plus en plus vite"), "graphique", "C'est une situation de proportionnalité."),
    ] }; }),
  exo(4, () => { const g = choix([4.5, 6, 9, 12]), d = choix([2, 3]), i = choix([10, 20]); return {
    titre: "Protéger une DEL",
    enonce: `Une DEL fonctionne avec ${v(d, U.V)} et ${v(i, U.mA)}. On l'alimente avec un générateur de ${v(g, U.V)}, en série avec une résistance.`,
    questions: [
      q("Tension aux bornes de la résistance :", rep(g - d, U.V), "ohm", R`Loi d'additivité des tensions : $${f(g)} - ${d} = ${f(g - d)}\ \mathrm{V}$.`),
      q("Intensité dans la résistance, en ampères :", rep(i / 1000, U.A), "effet", R`Elle est la même partout : $${i}\ \mathrm{mA} = ${f(i / 1000)}\ \mathrm{A}$.`),
      q("Valeur de la résistance :", rep((g - d) * 1000 / i, U.ohm), "ohm", R`$R = \dfrac{${f(g - d)}}{${f(i / 1000)}} = ${f((g - d) * 1000 / i)}\ \Omega$.`),
      q("Le rôle de cette résistance est :", qcmMelange("de limiter l'intensité", "d'augmenter la tension de la DEL", "de stocker l'énergie"), "effet", "Sans elle, la DEL serait détruite."),
    ] }; }),
  exo(5, () => { const r = choix([1000, 2000, 5000]), u = choix([12, 24, 48, 230]), I = u / r, seuil = I * 1000 > 30; return {
    titre: "Le corps humain et le courant",
    enonce: `La résistance d'une personne vaut ${v(r, U.ohm)} (elle dépend de l'humidité de la peau). Elle touche deux points entre lesquels la tension est ${v(u, U.V)}. Un courant de ${v(30, U.mA)} peut arrêter la respiration.`,
    questions: [
      q("Intensité qui la traverse, en milliampères :", rep(1000 * I, U.mA), "ohm", R`$I = \dfrac{${u}}{${f(r)}} = ${f(I)}\ \mathrm{A}$, soit ${v(1000 * I, U.mA)}.`),
      q("Cette intensité est :", qcmMelange(seuil ? `supérieure à ${v(30, U.mA)}` : `inférieure à ${v(30, U.mA)}`, seuil ? `inférieure à ${v(30, U.mA)}` : `supérieure à ${v(30, U.mA)}`), "ohm", R`$${f(1000 * I)} ${seuil ? ">" : "<"} 30$.`),
      q(`Tension pour laquelle l'intensité atteindrait ${v(30, U.mA)} :`, rep(0.03 * r, U.V), "ohm", R`$U = ${f(r)} \times 0{,}03 = ${f(0.03 * r)}\ \mathrm{V}$.`),
      q("Quand la peau est mouillée, la résistance du corps :", qcmMelange("diminue, donc l'intensité augmente", "augmente, donc l'intensité diminue", "ne change pas"), "effet", "L'eau rend l'électricité encore plus dangereuse."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
