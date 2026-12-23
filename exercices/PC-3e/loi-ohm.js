// Banque d'exercices interactifs : physique-chimie 3e, Résistance et loi d'Ohm.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  resistance: cours("La résistance", "1. La résistance"),
  loi: cours("La loi d'Ohm", "2. La loi d'Ohm"),
  appliquer: fiche("Appliquer la loi d'Ohm", "Appliquer la loi d'Ohm"),
  graphique: fiche("Déterminer une résistance sur un graphique", "Déterminer une résistance sur un graphique"),
  caracteristique: cours("La caractéristique d'un dipôle", "3. La caractéristique d'un dipôle"),
  protection: fiche("Choisir une résistance de protection", "Choisir une résistance de protection"),
  effet: cours("Effet thermique et sécurité", "5. Effet thermique et sécurité"),
};
const RES = [10, 15, 22, 33, 47, 68, 100, 150, 220, 330, 470];

const automatismes = [
  () => { const r = choix(RES), I = entier(1, 9) / 100; return q(`Un courant de ${v(I, U.A)} traverse une résistance de ${v(r, U.ohm)}. Quelle est la tension à ses bornes ?`, rep(r * I, U.V), "appliquer", R`$U = R \times I = ${r} \times ${f(I)} = ${f(r * I)}\ \mathrm{V}$.`); },
  () => { const r = choix(RES), I = entier(10, 90); return q(`Un courant de ${v(I, U.mA)} traverse une résistance de ${v(r, U.ohm)}. Quelle est la tension à ses bornes ?`, rep(r * I / 1000, U.V), "appliquer", R`On convertit : $${I}\ \mathrm{mA} = ${f(I / 1000)}\ \mathrm{A}$. $U = ${r} \times ${f(I / 1000)} = ${f(r * I / 1000)}\ \mathrm{V}$.`); },
  () => { const r = choix(RES), g = choix([1.5, 3, 4.5, 6, 9, 12]); return q(`La tension aux bornes d'une résistance de ${v(r, U.ohm)} est ${v(g, U.V)}. Quelle est l'intensité du courant, en ampères ?`, rep(g / r, U.A), "appliquer", R`$I = \dfrac{U}{R} = \dfrac{${f(g)}}{${r}} ${eg(g / r)}\ \mathrm{A}$.`); },
  () => { const r = choix(RES), I = choix([0.02, 0.05, 0.1, 0.2]); return q(`On mesure ${v(r * I, U.V)} aux bornes d'une résistance traversée par ${v(I, U.A)}. Quelle est sa valeur ?`, rep(r, U.ohm), "appliquer", R`$R = \dfrac{U}{I} = \dfrac{${f(r * I)}}{${f(I)}} = ${r}\ \Omega$.`); },
  () => { const r = choix(RES), I = choix([20, 40, 50]); return q(`La caractéristique d'une résistance est une droite qui passe par l'origine et par le point (${v(I, U.mA)} ; ${v(r * I / 1000, U.V)}). Quelle est la valeur de la résistance ?`, rep(r, U.ohm), "graphique", R`$R = \dfrac{U}{I} = \dfrac{${f(r * I / 1000)}}{${f(I / 1000)}} = ${r}\ \Omega$ (intensité en ampères).`); },
  () => { const k = choix([2, 3, 4, 10]); return q(`On multiplie par $${k}$ la tension aux bornes d'une résistance. Par combien l'intensité est-elle multipliée ?`, rep(k), "loi", "La tension et l'intensité sont proportionnelles."); },
  () => { const a = choix([1.2, 2.2, 4.7, 10, 0.33, 0.68]); return q(R`Convertis $${f(a)}\ \mathrm{k\Omega}$ en ohms.`, rep(a * 1000, U.ohm), "resistance", R`$1\ \mathrm{k\Omega} = 1\,000\ \Omega$ : $${f(a * 1000)}\ \Omega$.`); },
  qcms("loi", [
    ["Quelle relation traduit la loi d'Ohm ?", R`$U$ en volts, $R$ en ohms, $I$ en ampères.`, R`$U = R \times I$`, R`$R = U \times I$`, R`$I = R \times U$`],
    ["Dans la loi d'Ohm, l'intensité s'exprime en :", "On convertit d'abord les milliampères.", "ampères", "milliampères", "volts"],
    ["Pour une même tension, plus la résistance est grande :", R`$I = \dfrac{U}{R}$.`, "plus l'intensité est petite", "plus l'intensité est grande", "l'intensité ne change pas"],
  ]),
  qcms("resistance", [
    ["L'unité de résistance est :", R`Son symbole est $\Omega$.`, "l'ohm", "l'ampère", "le watt"],
    ["Quel appareil mesure directement une résistance ?", "On l'utilise sur un dipôle hors du circuit.", "l'ohmmètre", "l'ampèremètre", "le dynamomètre"],
    ["Quand on ajoute une résistance en série dans un circuit, l'intensité :", "La résistance s'oppose au passage du courant.", "diminue", "augmente", "ne change pas"],
  ]),
  vfs("caracteristique", [
    ["La caractéristique d'une résistance est une droite passant par l'origine.", true, "la tension est proportionnelle à l'intensité."],
    ["La caractéristique d'une lampe est une droite passant par l'origine.", false, "c'est une courbe : la lampe ne suit pas la loi d'Ohm."],
    ["Sur un graphique (intensité en abscisse, tension en ordonnée), la droite la plus pentue correspond à la plus grande résistance.", true, "la pente est égale à $\\dfrac{U}{I}$, donc à $R$."],
  ]),
  qcms("effet", [
    ["Quand un courant traverse une résistance, elle :", "C'est l'effet Joule : l'énergie électrique est convertie en énergie thermique.", "s'échauffe", "se refroidit", "produit de la lumière bleue"],
    ["Quel appareil utilise l'effet thermique du courant ?", "Il contient une résistance chauffante.", "un grille-pain", "un haut-parleur", "un écran de téléphone"],
    ["Le corps humain mouillé a une résistance plus faible. En cas de contact avec le secteur, le courant est alors :", "C'est pourquoi l'électricité est très dangereuse dans une salle de bains.", "plus intense, donc plus dangereux", "moins intense", "nul"],
  ]),
];

const exercices = [
  exo(1, () => { const r = choix([47, 100, 150, 220]), g = choix([6, 9, 12]); return {
    titre: "Un circuit simple",
    enonce: `Une pile de ${v(g, U.V)} est branchée directement aux bornes d'une résistance de ${v(r, U.ohm)}.`,
    questions: [
      q("Tension aux bornes de la résistance :", rep(g, U.V), "loi", "C'est la tension de la pile."),
      q("Intensité du courant, en A :", rep(g / r, U.A), "appliquer", R`$I = \dfrac{${g}}{${r}} ${eg(g / r)}\ \mathrm{A}$.`),
      q("Intensité du courant, en mA :", rep(1000 * g / r, U.mA), "appliquer", R`On multiplie par $1\,000$ : $${f(1000 * g / r)}\ \mathrm{mA}$.`),
    ] }; }),
  exo(2, () => { const r = choix([50, 100, 200]), I = [10, 20, 30, 40], x = choix([25, 35, 60]); return {
    titre: "Tracer une caractéristique",
    enonce: `On mesure la tension aux bornes d'un dipôle pour plusieurs intensités : ${I.map((i) => `${v(i, U.mA)} : ${v(i * r / 1000, U.V)}`).join(" ; ")}.`,
    questions: [
      q("La tension et l'intensité sont :", qcmMelange("proportionnelles", "égales", "sans lien"), "caracteristique", "Le quotient $\\dfrac{U}{I}$ est constant."),
      q("Ce dipôle est :", qcmMelange("une résistance", "une lampe", "une pile"), "caracteristique", "Sa caractéristique est une droite passant par l'origine."),
      q("Valeur de sa résistance :", rep(r, U.ohm), "graphique", R`$R = \dfrac{${f(0.04 * r)}}{0{,}04} = ${r}\ \Omega$.`),
      q(`Tension pour une intensité de ${v(x, U.mA)} :`, rep(r * x / 1000, U.V), "appliquer", R`$${r} \times ${f(x / 1000)} = ${f(r * x / 1000)}\ \mathrm{V}$.`),
    ] }; }),
  exo(3, () => { const g = choix([4.5, 6, 9, 12]), ul = choix([1.8, 2, 3]), I = choix([10, 20]); const u = g - ul, r = u / I * 1000; return {
    titre: "Protéger une DEL",
    enonce: `Une DEL fonctionne sous ${v(ul, U.V)} avec un courant de ${v(I, U.mA)}. On dispose d'un générateur de ${v(g, U.V)}. On place une résistance de protection en série avec la DEL.`,
    questions: [
      q("Tension aux bornes de la résistance :", rep(u, U.V), "protection", R`Additivité des tensions : $${f(g)} - ${f(ul)} = ${f(u)}\ \mathrm{V}$.`),
      q("Intensité dans la résistance, en A :", rep(I / 1000, U.A), "protection", R`En série, l'intensité est la même : $${I}\ \mathrm{mA} = ${f(I / 1000)}\ \mathrm{A}$.`),
      q("Valeur de la résistance à choisir :", rep(r, U.ohm), "protection", R`$R = \dfrac{${f(u)}}{${f(I / 1000)}} = ${f(r)}\ \Omega$.`),
      q("Sans cette résistance, la DEL :", qcmMelange("serait traversée par un courant trop intense et grillerait", "ne serait traversée par aucun courant", "brillerait normalement"), "resistance", "La résistance limite l'intensité."),
    ] }; }),
  exo(4, () => { const [a, b] = choix([[100, 200], [50, 100], [150, 300], [100, 50], [220, 110]]), g = choix([6, 9, 12]), I = g / (a + b); return {
    titre: "Deux résistances en série",
    enonce: `Deux résistances $R_1 = ${a}\\ \\Omega$ et $R_2 = ${b}\\ \\Omega$ sont en série avec un générateur de ${v(g, U.V)}. En série, elles se comportent comme une seule résistance $R = R_1 + R_2$.`,
    questions: [
      q("Valeur de $R$ :", rep(a + b, U.ohm), "resistance", R`$${a} + ${b} = ${a + b}\ \Omega$.`),
      q("Intensité du courant, en A :", rep(I, U.A), "appliquer", R`$I = \dfrac{${g}}{${a + b}} ${eg(I)}\ \mathrm{A}$.`),
      q("Tension aux bornes de $R_1$ :", rep(a * I, U.V), "appliquer", R`$U_1 = ${a} \times ${f(I)} ${eg(a * I)}\ \mathrm{V}$.`),
      q("Tension aux bornes de $R_2$ :", rep(b * I, U.V), "appliquer", R`$U_2 = ${g} - U_1 ${eg(b * I)}\ \mathrm{V}$.`),
    ] }; }),
  exo(5, () => { const s = choix([5000, 4000]), m = choix([1000, 800]), c = choix([24, 230]); return {
    titre: "Le corps humain et le courant",
    enonce: R`La résistance du corps humain est d'environ ${v(s, U.ohm)} quand la peau est sèche et ${v(m, U.ohm)} quand elle est mouillée. Un courant est dangereux à partir de $10\ \mathrm{mA}$ environ et peut être mortel au-delà de $30\ \mathrm{mA}$.`,
    questions: [
      q("Intensité, en mA, si une personne à la peau sèche touche une borne sous $24\\ \\mathrm{V}$ :", rep(24000 / s, U.mA), "appliquer", R`$I = \dfrac{24}{${f(s)}} = ${f(24 / s * 1000)} \times 10^{-3}\ \mathrm{A}$, soit $${f(24000 / s)}\ \mathrm{mA}$.`),
      q("Intensité, en mA, si une personne à la peau mouillée touche le secteur ($230\\ \\mathrm{V}$) :", rep(230000 / m, U.mA), "appliquer", R`$I = \dfrac{230}{${f(m)}} = ${f(230 / m)}\ \mathrm{A} = ${f(230000 / m)}\ \mathrm{mA}$.`),
      q("Cette seconde situation est :", qcmMelange("mortelle", "sans danger", "désagréable mais sans risque"), "effet", R`On dépasse très largement $30\ \mathrm{mA}$.`),
      q("Tension maximale, en V, pour ne pas dépasser $10\\ \\mathrm{mA}$ avec la peau mouillée :", rep(m / 100, U.V), "appliquer", R`$U = ${f(m)} \times 0{,}01 = ${f(m / 100)}\ \mathrm{V}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
