// Banque d'exercices interactifs : physique-chimie Seconde, Réflexion et réfraction.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  vocabulaire: { libelle: "Dioptre, normale, angles", partie: "Cours", titre: "1. Vocabulaire : dioptre, normale, angles" },
  reflexion: { libelle: "Loi de la réflexion", partie: "Cours", titre: "2. Lois de Snell-Descartes pour la réflexion" },
  indice: { libelle: "Indice optique n = c/v", partie: "Fiches méthodes", titre: "Passer de la vitesse à l'indice et inversement" },
  refraction: { libelle: "Calculer un angle de réfraction", partie: "Fiches méthodes", titre: "Calculer un angle de réfraction" },
  mesures: { libelle: "Déterminer un indice à partir de mesures", partie: "Fiches méthodes", titre: "Déterminer un indice de réfraction à partir de mesures" },
  dispersion: { libelle: "Dispersion par un prisme", partie: "Cours", titre: "6. Dispersion de la lumière par un prisme" },
};
const rad = Math.PI / 180;
const asinD = (x) => Math.asin(x) / rad;
const sinD = (a) => Math.sin(a * rad);
const MILIEUX = [["l'eau", 1.33], ["le verre", 1.50], ["le plexiglas", 1.49], ["le diamant", 2.42], ["l'huile", 1.47]];
const DEG = U.deg;
const de = (n) => (n.startsWith("le ") ? "du " + n.slice(3) : "de " + n);
const ang = (x) => res(x, DEG, { abs: 0.6 });

const automatismes = [
  () => {
    const i = entier(5, 85);
    return { texte: `Un rayon arrive sur un miroir plan avec un angle d'incidence de $${i}^{\\circ}$. Angle de réflexion ?`, reponse: ang(i), competence: "reflexion", correction: `Loi de la réflexion : $r = i = ${i}^{\\circ}$.` };
  },
  () => {
    const [nom, n] = choix(MILIEUX);
    return { texte: `Vitesse de la lumière dans ${nom} ($n = ${sci(n, 3)}$, $c = 3{,}00 \\times 10^8\\ \\mathrm{m\\cdot s^{-1}}$) ?`, reponse: res(3e8 / n, U.ms1), competence: "indice", correction: `$v = \\dfrac{c}{n} = \\dfrac{3{,}00 \\times 10^8}{${sci(n, 3)}} = ${sci(3e8 / n, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const v = entier(124, 230) / 100 * 1e8;
    return { texte: `Dans un milieu transparent, la lumière se propage à $${sci(v, 3, true)}\\ \\mathrm{m\\cdot s^{-1}}$. Indice de ce milieu ? ($c = 3{,}00 \\times 10^8\\ \\mathrm{m\\cdot s^{-1}}$)`, reponse: res(3e8 / v, ""), competence: "indice", correction: `$n = \\dfrac{c}{v} = ${sci(3e8 / v, 3)}$.` };
  },
  () => {
    const [nom, n] = choix(MILIEUX), i = entier(10, 80);
    const r = asinD(sinD(i) / n);
    return { texte: `Un rayon passe de l'air ($n_1 = 1{,}00$) dans ${nom} ($n_2 = ${sci(n, 3)}$) avec un angle d'incidence de $${i}^{\\circ}$. Angle de réfraction (en degrés) ?`, reponse: ang(r), competence: "refraction", correction: `$n_1\\sin i_1 = n_2\\sin i_2$ donc $\\sin i_2 = \\dfrac{\\sin ${i}^{\\circ}}{${sci(n, 3)}} = ${sci(sinD(i) / n, 3)}$ et $i_2 = ${sci(r, 3)}^{\\circ}$.` };
  },
  () => {
    const [nom, n] = choix(MILIEUX), i = entier(5, Math.floor(asinD(1 / n)) - 2);
    const r = asinD(n * sinD(i));
    return { texte: `Un rayon passe ${de(nom)} ($n_1 = ${sci(n, 3)}$) dans l'air ($n_2 = 1{,}00$) avec un angle d'incidence de $${i}^{\\circ}$. Angle de réfraction ?`, reponse: ang(r), competence: "refraction", correction: `$\\sin i_2 = ${sci(n, 3)} \\times \\sin ${i}^{\\circ} = ${sci(n * sinD(i), 3)}$ donc $i_2 = ${sci(r, 3)}^{\\circ}$ (le rayon s'écarte de la normale).` };
  },
  () => {
    const i = entier(20, 70), n = choix([1.33, 1.41, 1.47, 1.5, 1.6]), r = asinD(sinD(i) / n), rr = Math.round(r);
    return { texte: `On mesure $i_1 = ${i}^{\\circ}$ dans l'air et $i_2 = ${rr}^{\\circ}$ dans un matériau. Indice du matériau ?`, reponse: res(sinD(i) / sinD(rr), ""), competence: "mesures", correction: `$n_2 = \\dfrac{\\sin i_1}{\\sin i_2} = \\dfrac{\\sin ${i}^{\\circ}}{\\sin ${rr}^{\\circ}} = ${sci(sinD(i) / sinD(rr), 3)}$.` };
  },
  () => {
    const [t, b, k] = choix([
      ["Les angles d'incidence et de réfraction se mesurent par rapport à :", ["la normale au dioptre", "la surface du dioptre", "l'horizontale"], "vocabulaire"],
      ["Le dioptre est :", ["la surface de séparation entre deux milieux transparents", "le rayon réfracté", "la normale"], "vocabulaire"],
      ["En passant de l'air dans l'eau, un rayon oblique :", ["se rapproche de la normale", "s'écarte de la normale", "n'est pas dévié"], "refraction"],
      ["Un rayon qui arrive perpendiculairement au dioptre (incidence nulle) :", ["n'est pas dévié", "est dévié de $90^{\\circ}$", "est totalement réfléchi"], "refraction"],
      ["Plus l'indice d'un milieu est grand, plus la lumière s'y propage :", ["lentement", "vite", "à la même vitesse"], "indice"],
      ["Le rayon incident, le rayon réfléchi et la normale sont :", ["dans un même plan", "perpendiculaires entre eux", "confondus"], "reflexion"],
      ["Un prisme décompose la lumière blanche car l'indice du verre :", ["dépend de la longueur d'onde", "est le même pour toutes les couleurs", "est égal à 1"], "dispersion"],
      ["Dans un prisme, la radiation la plus déviée est :", ["le violet", "le rouge", "le jaune"], "dispersion"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: k, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, k, ex] = choix([
      ["L'indice de réfraction d'un milieu est toujours supérieur ou égal à 1.", true, "indice", "Vrai : $v \\leq c$, donc $n = c/v \\geq 1$."],
      ["L'indice de l'air est très proche de 1.", true, "indice", "Vrai : $n_{\\text{air}} \\approx 1{,}00$."],
      ["L'angle de réflexion est le double de l'angle d'incidence.", false, "reflexion", "Faux : ils sont égaux."],
      ["La loi de la réfraction s'écrit $n_1 \\sin i_1 = n_2 \\sin i_2$.", true, "refraction", "Vrai : deuxième loi de Snell-Descartes."],
      ["Pour un rayon passant de l'air au verre, $i_2 > i_1$.", false, "refraction", "Faux : $n_2 > n_1$ donc $i_2 < i_1$."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: k, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const i = entier(20, 70);
    return {
      titre: "Miroir plan",
      enonce: `Un rayon laser arrive sur un miroir plan. Il fait un angle de $${90 - i}^{\\circ}$ avec la surface du miroir.`,
      questions: [
        { texte: "Angle d'incidence (avec la normale) :", reponse: ang(i), competence: "vocabulaire", correction: `La normale est perpendiculaire au miroir : $i = 90^{\\circ} - ${90 - i}^{\\circ} = ${i}^{\\circ}$.` },
        { texte: "Angle de réflexion :", reponse: ang(i), competence: "reflexion", correction: `$r = i = ${i}^{\\circ}$.` },
        { texte: "Angle entre le rayon incident et le rayon réfléchi :", reponse: ang(2 * i), competence: "reflexion", correction: `$i + r = ${2 * i}^{\\circ}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const [nom, n] = choix(MILIEUX), i = entier(20, 70), r = asinD(sinD(i) / n);
    return {
      titre: "De l'air au milieu transparent",
      enonce: `Un faisceau laser passe de l'air ($n = 1{,}00$) dans ${nom} ($n = ${sci(n, 3)}$), sous une incidence de $${i}^{\\circ}$. $c = 3{,}00 \\times 10^8\\ \\mathrm{m\\cdot s^{-1}}$.`,
      questions: [
        { texte: "Angle de réfraction :", reponse: ang(r), competence: "refraction", correction: `$\\sin i_2 = \\dfrac{\\sin ${i}^{\\circ}}{${sci(n, 3)}}$, $i_2 = ${sci(r, 3)}^{\\circ}$.` },
        { texte: "Le rayon réfracté :", reponse: qcmMelange("se rapproche de la normale", "s'écarte de la normale"), competence: "refraction", correction: `$${sci(r, 3)}^{\\circ} < ${i}^{\\circ}$ : il se rapproche de la normale.` },
        { texte: `Vitesse de la lumière dans ${nom} :`, reponse: res(3e8 / n, U.ms1), competence: "indice", correction: `$v = \\dfrac{c}{n} = ${sci(3e8 / n, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Angle de réflexion partielle sur le dioptre :", reponse: ang(i), competence: "reflexion", correction: `$${i}^{\\circ}$ : une partie de la lumière est réfléchie avec un angle égal à l'angle d'incidence.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const n = choix([1.33, 1.45, 1.49, 1.52]), mes = [20, 40, 60].map((i) => [i, Math.round(asinD(sinD(i) / n))]);
    const ns = mes.map(([a, b]) => sinD(a) / sinD(b)), moy = ns.reduce((s, x) => s + x, 0) / 3;
    return {
      titre: "Mesurer l'indice d'un matériau",
      enonce: `Avec un demi-cylindre de matériau inconnu, on mesure : ${mes.map(([a, b]) => `$i_1 = ${a}^{\\circ}$, $i_2 = ${b}^{\\circ}$`).join(" ; ")} (lumière venant de l'air).`,
      questions: [
        { texte: "Valeur de $n$ obtenue avec la première mesure :", reponse: res(ns[0], ""), competence: "mesures", correction: `$n = \\dfrac{\\sin ${mes[0][0]}^{\\circ}}{\\sin ${mes[0][1]}^{\\circ}} = ${sci(ns[0], 3)}$.` },
        { texte: "Valeur de $n$ obtenue avec la troisième mesure :", reponse: res(ns[2], ""), competence: "mesures", correction: `$n = \\dfrac{\\sin ${mes[2][0]}^{\\circ}}{\\sin ${mes[2][1]}^{\\circ}} = ${sci(ns[2], 3)}$.` },
        { texte: "Moyenne des trois valeurs :", reponse: res(moy, ""), competence: "mesures", correction: `$\\bar{n} = ${sci(moy, 3)}$ (avec $${sci(ns[1], 3)}$ pour la deuxième).` },
        { texte: "Pour vérifier la loi de Snell-Descartes, on trace :", reponse: qcmMelange("$\\sin i_1$ en fonction de $\\sin i_2$ (droite passant par l'origine)", "$i_1$ en fonction de $i_2$", "$i_2$ en fonction du temps"), competence: "mesures", correction: "$\\sin i_1 = n \\sin i_2$ : droite passant par l'origine, de coefficient directeur $n$." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const i = entier(30, 60), nb = 1.51, nv = 1.53, rb = asinD(sinD(i) / nb), rv = asinD(sinD(i) / nv);
    return {
      titre: "Dispersion dans le verre",
      enonce: `Un rayon de lumière blanche arrive de l'air sur un bloc de verre avec une incidence de $${i}^{\\circ}$. L'indice du verre vaut $1{,}51$ pour le rouge et $1{,}53$ pour le violet.`,
      questions: [
        { texte: "Angle de réfraction du rouge :", reponse: res(rb, DEG, { abs: 0.15 }), competence: "refraction", correction: `$i_2 = ${sci(rb, 3)}^{\\circ}$.` },
        { texte: "Angle de réfraction du violet :", reponse: res(rv, DEG, { abs: 0.15 }), competence: "refraction", correction: `$i_2 = ${sci(rv, 3)}^{\\circ}$.` },
        { texte: "La couleur la plus déviée est :", reponse: qcmMelange("le violet", "le rouge"), competence: "dispersion", correction: "Le violet a l'indice le plus grand : il est le plus rapproché de la normale, donc le plus dévié." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const h = entier(5, 20) / 10, i = entier(20, 50), n = 1.33, r = asinD(sinD(i) / n);
    const x = h * Math.tan(r * rad);
    return {
      titre: "Rayon dans une piscine",
      enonce: `Un rayon lumineux arrive à la surface d'une piscine avec une incidence de $${i}^{\\circ}$. L'eau ($n = 1{,}33$) a une profondeur de $${sci(h, 2)}\\ \\mathrm{m}$.`,
      questions: [
        { texte: "Angle de réfraction dans l'eau :", reponse: ang(r), competence: "refraction", correction: `$\\sin i_2 = \\dfrac{\\sin ${i}^{\\circ}}{1{,}33}$, $i_2 = ${sci(r, 3)}^{\\circ}$.` },
        { texte: "Distance horizontale entre le point d'entrée et le point où le rayon touche le fond (m) :", reponse: res(x, U.m, { rel: 0.03 }), competence: "refraction", correction: `$x = h \\tan i_2 = ${sci(h, 2)} \\times \\tan ${sci(r, 3)}^{\\circ} = ${sci(x, 3)}\\ \\mathrm{m}$.` },
        { texte: "Sans eau, cette distance serait :", reponse: qcmMelange("plus grande", "plus petite", "identique"), competence: "refraction", correction: `Sans réfraction, l'angle resterait $${i}^{\\circ} > ${sci(r, 3)}^{\\circ}$ : le rayon irait plus loin.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
