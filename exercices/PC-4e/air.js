// Banque d'exercices interactifs : physique-chimie 4e, L'air et les gaz.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  composition: cours("La composition de l'air", "1. La composition de l'air"),
  part: fiche("Calculer le volume d'un gaz contenu dans l'air", "Calculer le volume d'un gaz contenu dans l'air"),
  comprimer: cours("Un gaz occupe tout l'espace et se comprime", "2. Un gaz occupe tout l'espace et se comprime"),
  expliquer: fiche("Expliquer le comportement d'un gaz", "Expliquer le comportement d'un gaz"),
  masse: fiche("Calculer la masse d'un volume d'air", "Calculer la masse d'un volume d'air"),
  dissous: cours("Les gaz dissous dans l'eau", "4. Les gaz dissous dans l'eau"),
  qualite: cours("La qualité de l'air", "5. La qualité de l'air"),
};
const O2 = R`\dfrac{21}{100}`, N2 = R`\dfrac{78}{100}`;
const EVOL = ["augmente", "diminue", "ne change pas"];
const evol = (bonne) => qcmMelange(bonne, ...EVOL.filter((x) => x !== bonne));

const automatismes = [
  () => { const V = choix([100, 200, 300, 500, 1000]); return q(`Quel est le volume de dioxygène dans ${v(V, U.L)} d'air ? (${v(21, U.pc)} du volume)`, rep(0.21 * V, U.L), "part", R`$${f(V)} \times ${O2} = ${f(0.21 * V)}\ \mathrm{L}$.`); },
  () => { const V = choix([100, 200, 300, 500, 1000]); return q(`Quel est le volume de diazote dans ${v(V, U.L)} d'air ? (${v(78, U.pc)} du volume)`, rep(0.78 * V, U.L), "part", R`$${f(V)} \times ${N2} = ${f(0.78 * V)}\ \mathrm{L}$.`); },
  () => { const V = choix([2, 3, 5, 10, 20, 50]); return q(`Quelle est la masse de ${v(V, U.L)} d'air ? (${v(1.2, U.gL)})`, rep(1.2 * V, U.g), "masse", R`$1{,}2 \times ${V} = ${f(1.2 * V)}\ \mathrm{g}$.`); },
  () => { const V = choix([20, 30, 50, 100, 200]); return q(`Quelle est la masse de l'air contenu dans une pièce de ${v(V, U.m3)} ? (${v(1.2, U.kgm3)})`, rep(1.2 * V, U.kg), "masse", R`$1{,}2 \times ${V} = ${f(1.2 * V)}\ \mathrm{kg}$.`); },
  () => { const [g, bonne, c] = choix([["le volume", "diminue", "Le piston se rapproche du fond."], ["la pression", "augmente", "Les particules, plus proches, frappent plus souvent les parois."], ["la masse", "ne change pas", "Aucune particule ne sort de la seringue."], ["le nombre de particules", "ne change pas", "La seringue est bouchée."]]); return q(`On pousse le piston d'une seringue bouchée pleine d'air. Comment évolue ${g} de l'air ?`, evol(bonne), "expliquer", c); },
  qcms("composition", [
    ["Le gaz le plus abondant dans l'air est :", "Il représente environ 78 % du volume.", "le diazote", "le dioxygène", "le dioxyde de carbone", "la vapeur d'eau"],
    ["La proportion de dioxygène dans l'air est d'environ :", "Environ un cinquième.", "21 %", "78 %", "1 %", "50 %"],
    ["Le gaz de l'air indispensable à la respiration est :", "Nos cellules en ont besoin en permanence.", "le dioxygène", "le diazote", "l'argon", "le dioxyde de carbone"],
    ["L'air est :", "Il contient plusieurs espèces chimiques.", "un mélange de gaz", "un corps pur", "une seule sorte de molécule"],
  ]),
  qcms("comprimer", [
    ["On peut comprimer un gaz parce que :", "Il y a beaucoup de vide entre elles.", "ses particules sont très espacées", "ses particules sont molles", "ses particules disparaissent"],
    ["La pression d'un gaz se mesure avec :", "Le baromètre mesure la pression atmosphérique, le manomètre celle d'un gaz enfermé.", "un manomètre", "un thermomètre", "une balance"],
    ["La pression atmosphérique au niveau de la mer est proche de :", "C'est à peu près 1 bar.", "1 013 hPa", "10 hPa", "100 000 hPa"],
    ["Un gaz enfermé dans un ballon :", "Un gaz n'a pas de volume propre.", "occupe tout le volume du ballon", "reste au fond du ballon", "reste en haut du ballon"],
  ]),
  qcms("dissous", [
    ["Les poissons respirent :", "Il est dissous dans l'eau.", "le dioxygène dissous dans l'eau", "l'oxygène contenu dans la molécule d'eau", "le diazote"],
    ["Le gaz dissous dans une boisson pétillante est :", "Il s'échappe en bulles à l'ouverture.", "le dioxyde de carbone", "le dioxygène", "le diazote"],
    ["Quand l'eau se réchauffe, la quantité de gaz qu'elle peut dissoudre :", "C'est un danger pour les poissons pendant une canicule.", "diminue", "augmente", "ne change pas"],
    ["Le dioxyde de carbone dissous dans les océans les rend :", "Cela fragilise les coraux et les coquillages.", "plus acides", "plus salés", "plus froids"],
  ]),
  vfs("qualite", [
    ["Les particules fines sont des polluants dangereux pour les poumons.", true, "elles pénètrent profondément dans les poumons."],
    ["Le dioxyde de carbone est un gaz à effet de serre.", true, "il contribue au réchauffement du climat."],
    ["L'ozone près du sol est bon pour la santé.", false, "il irrite les poumons ; c'est en haute altitude qu'il est utile."],
    ["Les transports et le chauffage sont des sources de pollution de l'air.", true, "ils rejettent notamment des oxydes d'azote et des particules fines."],
  ]),
  vfs("masse", [
    ["Un ballon bien gonflé est plus lourd que le même ballon peu gonflé.", true, "il contient plus d'air, et l'air a une masse."],
    [R`Un litre d'air a une masse d'environ $1{,}2\ \mathrm{kg}$.`, false, R`c'est $1{,}2\ \mathrm{g}$ par litre, ou $1{,}2\ \mathrm{kg}$ par mètre cube.`],
    ["L'air a une masse volumique beaucoup plus petite que celle de l'eau.", true, "environ 800 fois plus petite."],
  ]),
];

const exercices = [
  exo(1, () => { const V = entier(2, 9) * 50; return {
    titre: "L'air d'une pièce",
    enonce: `Une salle contient ${v(V, U.m3)} d'air. L'air contient ${v(21, U.pc)} de dioxygène et ${v(78, U.pc)} de diazote.`,
    questions: [
      q("Volume de dioxygène :", rep(0.21 * V, U.m3), "part", R`$${V} \times ${O2} = ${f(0.21 * V)}\ \mathrm{m^3}$.`),
      q("Volume de diazote :", rep(0.78 * V, U.m3), "part", R`$${V} \times ${N2} = ${f(0.78 * V)}\ \mathrm{m^3}$.`),
      q("Volume des autres gaz :", rep(0.01 * V, U.m3, { rel: 0.05 }), "composition", R`Il reste $1\ \%$ : $${f(0.01 * V)}\ \mathrm{m^3}$.`),
    ] }; }),
  exo(2, () => { const a = entier(5, 8) * 10, b = entier(2, 4) * 10; return {
    titre: "La seringue bouchée",
    enonce: `Une seringue bouchée contient ${v(a, U.mL)} d'air. On pousse le piston jusqu'à ${v(b, U.mL)}.`,
    questions: [
      q("De combien le volume a-t-il diminué ?", rep(a - b, U.mL), "comprimer", R`$${a} - ${b} = ${a - b}\ \mathrm{mL}$.`),
      q("La pression de l'air :", evol("augmente"), "expliquer", "Les particules sont plus proches et frappent plus souvent les parois."),
      q("La masse de l'air :", evol("ne change pas"), "expliquer", "Aucune particule n'est sortie."),
      q("On lâche le piston. Il :", qcmMelange("remonte", "reste en place", "s'enfonce encore"), "comprimer", "L'air comprimé se détend et repousse le piston."),
    ] }; }),
  exo(3, () => { const V = choix([2, 2.5, 3, 4, 5]), M = entier(4200, 4500) / 10; return {
    titre: "Peser de l'air",
    enonce: `Un ballon très gonflé a une masse de ${v(M, U.g)}. On en laisse sortir ${v(V, U.L)} d'air, mesurés à la pression atmosphérique. Sa masse devient ${v(M - 1.2 * V, U.g)}.`,
    questions: [
      q("Masse de l'air sorti :", rep(1.2 * V, U.g), "masse", R`$${f(M)} - ${f(M - 1.2 * V)} = ${f(1.2 * V)}\ \mathrm{g}$.`),
      q("Masse d'un litre d'air :", rep(1.2, U.g), "masse", R`$\dfrac{${f(1.2 * V)}}{${f(V)}} = 1{,}2\ \mathrm{g}$.`),
      q("Cette expérience montre que :", qcmMelange("l'air a une masse", "l'air n'a pas de masse", "l'air est un corps pur"), "masse", "La masse du ballon a diminué quand de l'air est sorti."),
    ] }; }),
  exo(4, () => { const Vb = choix([10, 12, 15]), k = choix([180, 200, 220]), V = Vb * k, conso = choix([15, 20]) * choix([2, 3]); return {
    titre: "Une bouteille de plongée",
    enonce: `Une bouteille de plongée de ${v(Vb, U.L)} contient de l'air comprimé. Détendu à la pression atmosphérique, cet air occuperait ${v(V, U.L)}. Un litre d'air détendu a une masse de ${v(1.2, U.g)}.`,
    questions: [
      q("Par combien le volume de l'air a-t-il été divisé ?", rep(k), "comprimer", R`$\dfrac{${f(V)}}{${Vb}} = ${k}$.`),
      q("Masse de cet air, en kilogrammes :", rep(1.2 * V / 1000, U.kg), "masse", R`$1{,}2 \times ${f(V)} = ${f(1.2 * V)}\ \mathrm{g}$, soit ${v(1.2 * V / 1000, U.kg)}.`),
      q("Volume de dioxygène dans cet air détendu :", rep(0.21 * V, U.L), "part", R`$${f(V)} \times ${O2} = ${f(0.21 * V)}\ \mathrm{L}$.`),
      q(`Un plongeur utilise l'équivalent de ${v(conso, U.L)} d'air détendu par minute. Durée maximale de la plongée :`, rep(V / conso, U.min), "comprimer", R`$\dfrac{${f(V)}}{${conso}} ${Number.isInteger(V / conso) ? "=" : "\\approx"} ${f(V / conso)}\ \mathrm{min}$.`),
    ] }; }),
  exo(5, () => { const T = [[5, 12.8], [10, 11.3], [15, 10.1], [20, 9.1], [25, 8.3], [30, 7.6]], i = entier(1, 5), V = choix([200, 500, 800]), [t, c] = T[i]; return {
    titre: "Les poissons et la chaleur",
    enonce: `Un litre d'eau peut dissoudre au maximum : ${T.map(([a, b]) => R`${v(b, R`\mathrm{mg}`)} de dioxygène à ${v(a, R`\mathrm{^\circ C}`)}`).join(" ; ")}. Un bassin contient ${v(V, U.L)} d'eau à ${v(t, R`\mathrm{^\circ C}`)}.`,
    questions: [
      q("Masse maximale de dioxygène dissous dans le bassin, en mg :", rep(c * V, R`\mathrm{mg}`), "dissous", R`$${f(c)} \times ${V} = ${f(c * V)}\ \mathrm{mg}$.`),
      q("Cette masse en grammes :", rep(c * V / 1000, U.g), "dissous", R`$${f(c * V)} \div 1\,000 = ${f(c * V / 1000)}\ \mathrm{g}$.`),
      q("Masse maximale, en grammes, si l'eau était à 5 °C :", rep(12.8 * V / 1000, U.g), "dissous", R`$12{,}8 \times ${V} \div 1\,000 = ${f(12.8 * V / 1000)}\ \mathrm{g}$.`),
      q("Pendant une canicule, les poissons risquent :", qcmMelange("de manquer de dioxygène", "d'avoir trop de dioxygène", "de manquer de diazote"), "dissous", "Une eau plus chaude dissout moins de dioxygène."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
