// Banque d'exercices interactifs : physique-chimie 5e, Mesurer une masse et un volume.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  masse: cours("La masse", "1. La masse"),
  volume: cours("Le volume", "2. Le volume"),
  eprouvette: fiche("Lire une éprouvette graduée", "Lire une éprouvette graduée"),
  liquide: fiche("Mesurer la masse d'un liquide", "Mesurer la masse d'un liquide"),
  solide: fiche("Mesurer le volume d'un solide quelconque", "Mesurer le volume d'un solide quelconque"),
  proportion: cours("Masse et volume d'une même matière", "5. Masse et volume d'une même matière"),
};
const LIQ = [["d'huile", 92], ["de lait", 103], ["de miel", 140], ["d'alcool", 79]]; // masse de 100 mL, en g

const automatismes = [
  () => { const x = choix([0.2, 0.75, 1.5, 2, 3.4, 5]); return q(`Convertis ${v(x, U.kg)} en grammes.`, rep(1000 * x, U.g), "masse", R`$${f(x)} \times 1\,000 = ${f(1000 * x)}\ \mathrm{g}$.`); },
  () => { const x = entier(5, 95) * 10; return q(`Convertis ${v(x, U.g)} en kilogrammes.`, rep(x / 1000, U.kg), "masse", R`$${x} \div 1\,000 = ${f(x / 1000)}\ \mathrm{kg}$.`); },
  () => { const x = choix([0.25, 0.33, 0.5, 1.5, 2, 0.75]); return q(`Convertis ${v(x, U.L)} en millilitres.`, rep(1000 * x, U.mL), "volume", R`$${f(x)} \times 1\,000 = ${f(1000 * x)}\ \mathrm{mL}$.`); },
  () => { const x = entier(3, 90); return q(`Un objet a un volume de ${v(x, U.mL)}. Quel est son volume en centimètres cubes ?`, rep(x, U.cm3), "volume", R`$1\ \mathrm{mL} = 1\ \mathrm{cm^3}$.`); },
  () => { const a = entier(2, 10), b = entier(2, 8), c = entier(2, 5); return q(`Quel est le volume d'un pavé droit de ${v(a, U.cm)} sur ${v(b, U.cm)} sur ${v(c, U.cm)} ?`, rep(a * b * c, U.cm3), "volume", R`$${a} \times ${b} \times ${c} = ${a * b * c}\ \mathrm{cm^3}$.`); },
  () => { const n = choix([5, 10]), k = entier(1, n - 1), d = 10 / n, a = entier(2, 8) * 10; return q(`Sur une éprouvette, il y a $${n}$ divisions entre ${v(a, U.mL)} et ${v(a + 10, U.mL)}. Le liquide arrive $${k}$ ${k > 1 ? "divisions" : "division"} au-dessus de ${v(a, U.mL)}. Quel est son volume ?`, rep(a + k * d, U.mL, { rel: 0.004 }), "eprouvette", R`Une division vaut $10 \div ${n} = ${d}\ \mathrm{mL}$, donc $${a} + ${k} \times ${d} = ${a + k * d}\ \mathrm{mL}$.`); },
  () => { const a = entier(20, 60), d = entier(4, 25); return q(`Le niveau de l'eau passe de ${v(a, U.mL)} à ${v(a + d, U.mL)} quand on plonge un caillou. Quel est le volume du caillou ?`, rep(d, U.cm3), "solide", R`$${a + d} - ${a} = ${d}\ \mathrm{mL}$, soit ${v(d, U.cm3)}.`); },
  () => { const a = entier(50, 150), m = entier(20, 200); return q(`Un bécher vide a une masse de ${v(a, U.g)}. Avec un liquide, la balance indique ${v(a + m, U.g)}. Quelle est la masse du liquide ?`, rep(m, U.g, { rel: 0.003 }), "liquide", R`$${a + m} - ${a} = ${m}\ \mathrm{g}$.`); },
  () => { const V = choix([0.5, 1.5, 2, 3, 5, 10]); return q(`Quelle est la masse de ${v(V, U.L)} d'eau ?`, rep(V, U.kg), "proportion", R`$1\ \mathrm{L}$ d'eau a une masse de $1\ \mathrm{kg}$.`); },
  () => { const [n, m] = choix(LIQ), k = entier(2, 6); return q(`${v(100, U.mL)} ${n} ont une masse de ${v(m, U.g)}. Quelle est la masse de ${v(100 * k, U.mL)} ?`, rep(m * k, U.g), "proportion", R`$${k} \times ${m} = ${m * k}\ \mathrm{g}$.`); },
  qcms("eprouvette", [
    ["Pour lire une éprouvette, l'œil doit être :", "Sinon la lecture est fausse.", "en face de la surface du liquide", "au-dessus de l'éprouvette", "en dessous du liquide"],
    ["La surface de l'eau est un peu courbée. On lit la graduation en face :", "C'est la règle pour l'eau dans une éprouvette en verre.", "du bas de la courbe", "du haut de la courbe", "du bord du verre"],
  ]),
  vfs("masse", [
    ["La masse se mesure avec une balance.", true, "le résultat est en grammes ou en kilogrammes."],
    ["Le litre est une unité de masse.", false, "c'est une unité de volume."],
    ["Une tonne vaut mille kilogrammes.", true, "c'est la définition de la tonne."],
  ]),
];

const exercices = [
  exo(1, () => { const a = entier(3, 6) * 10, n = entier(3, 6), u = entier(2, 5); return {
    titre: "Des billes dans l'éprouvette",
    enonce: `On verse ${v(a, U.mL)} d'eau dans une éprouvette, puis on y glisse $${n}$ billes identiques. Le niveau monte à ${v(a + n * u, U.mL)}.`,
    questions: [
      q("Volume total des billes :", rep(n * u, U.mL), "solide", R`$${a + n * u} - ${a} = ${n * u}\ \mathrm{mL}$.`),
      q("Volume d'une bille, en centimètres cubes :", rep(u, U.cm3), "solide", R`$${n * u} \div ${n} = ${u}\ \mathrm{mL}$, soit ${v(u, U.cm3)}.`),
    ] }; }),
  exo(2, () => { const b = entier(80, 200), [n, m] = choix(LIQ), k = entier(2, 5); return {
    titre: "Peser un liquide",
    enonce: `Un bécher vide a une masse de ${v(b, U.g)}. On y verse ${v(100, U.mL)} ${n} : la balance indique ${v(b + m, U.g)}.`,
    questions: [
      q("Masse du liquide :", rep(m, U.g, { rel: 0.005 }), "liquide", R`$${b + m} - ${b} = ${m}\ \mathrm{g}$.`),
      q(`Masse de ${v(100 * k, U.mL)} de ce liquide :`, rep(m * k, U.g, { rel: 0.01 }), "proportion", R`$${k} \times ${m} = ${m * k}\ \mathrm{g}$.`),
      q(`À volume égal, comparé à l'eau, ce liquide est :`, qcmMelange(m > 100 ? "plus lourd" : "plus léger", m > 100 ? "plus léger" : "plus lourd"), "proportion", R`$100\ \mathrm{mL}$ d'eau ont une masse de $100\ \mathrm{g}$.`),
    ] }; }),
  exo(3, () => { const a = entier(10, 20), b = entier(5, 10), h = entier(10, 25), V = a * b * h; return {
    titre: "La brique de jus",
    enonce: `Une brique de jus est un pavé droit de ${v(a, U.cm)} sur ${v(b, U.cm)} et de ${v(h, U.cm)} de haut.`,
    questions: [
      q("Volume en centimètres cubes :", rep(V, U.cm3, { rel: 0.005 }), "volume", R`$${a} \times ${b} \times ${h} = ${f(V)}\ \mathrm{cm^3}$.`),
      q("Volume en millilitres :", rep(V, U.mL, { rel: 0.005 }), "volume", "Un centimètre cube vaut un millilitre."),
      q("Volume en litres :", rep(V / 1000, U.L), "volume", R`$${f(V)} \div 1\,000 = ${f(V / 1000)}\ \mathrm{L}$.`),
    ] }; }),
  exo(4, () => { const L = choix([40, 50, 60, 80]), l = choix([20, 25, 30]), h = choix([20, 30, 40]), V = (L * l * h) / 1000, m = entier(4, 12); return {
    titre: "Remplir un aquarium",
    enonce: `Un aquarium vide a une masse de ${v(m, U.kg)}. Sa base mesure ${v(L, U.cm)} sur ${v(l, U.cm)}. On y verse de l'eau sur une hauteur de ${v(h, U.cm)}.`,
    questions: [
      q("Volume d'eau en centimètres cubes :", rep(L * l * h, U.cm3), "volume", R`$${L} \times ${l} \times ${h} = ${f(L * l * h)}\ \mathrm{cm^3}$.`),
      q("Volume d'eau en litres :", rep(V, U.L), "volume", R`$${f(L * l * h)} \div 1\,000 = ${f(V)}\ \mathrm{L}$.`),
      q("Masse de l'eau :", rep(V, U.kg), "proportion", "Un litre d'eau a une masse d'un kilogramme."),
      q("Masse totale :", rep(V + m, U.kg), "masse", R`$${f(V)} + ${m} = ${f(V + m)}\ \mathrm{kg}$.`),
    ] }; }),
  exo(5, () => { const n = choix([100, 200, 400]), g = choix([0.04, 0.05, 0.06]), s = choix([1, 2]); return {
    titre: "Le robinet qui goutte",
    enonce: `On recueille $${n}$ gouttes d'un robinet dans une éprouvette : on lit ${v(n * g, U.mL)}. Le robinet perd $${s}$ ${s > 1 ? "gouttes" : "goutte"} par seconde.`,
    questions: [
      q("Volume d'une goutte :", rep(g, U.mL), "eprouvette", R`$${f(n * g)} \div ${n} = ${f(g)}\ \mathrm{mL}$.`),
      q("Nombre de gouttes perdues en une heure :", rep(3600 * s), "volume", R`$${s} \times 3\,600 = ${f(3600 * s)}$.`),
      q("Volume perdu en une heure :", rep(3600 * s * g, U.mL), "volume", R`$${f(3600 * s)} \times ${f(g)} = ${f(3600 * s * g)}\ \mathrm{mL}$.`),
      q("Volume perdu en une journée, en litres :", rep(3.6 * s * g * 24, U.L), "volume", R`$${f(3600 * s * g)} \times 24 = ${f(3600 * s * g * 24)}\ \mathrm{mL}$, soit ${v(3.6 * s * g * 24, U.L)}.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
