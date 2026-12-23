// Banque d'exercices interactifs : physique-chimie 3e, Masse volumique.
import { entier, choix, qcmMelange, melanger } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  grandeurs: cours("Masse et volume", "1. Masse et volume"),
  definition: cours("Définition de la masse volumique", "2. Définition de la masse volumique"),
  relation: fiche("Utiliser la relation m = ρ × V", "Utiliser la relation entre masse, volume et masse volumique"),
  convertir: fiche("Convertir une masse volumique", "Convertir une masse volumique"),
  mesurer: fiche("Mesurer la masse volumique d'un solide", "Mesurer la masse volumique d'un solide"),
  flotter: cours("Flotter ou couler", "4. Flotter ou couler"),
  identifier: cours("Identifier une substance", "5. Identifier une substance"),
};

// [nom, article + nom, masse volumique en g/cm³]
const METAUX = [["aluminium", "l'aluminium", 2.7], ["zinc", "le zinc", 7.1], ["fer", "le fer", 7.9], ["cuivre", "le cuivre", 8.9], ["argent", "l'argent", 10.5], ["plomb", "le plomb", 11.3], ["or", "l'or", 19.3]];
const LIQUIDES = [["l'huile", 0.92], ["l'éthanol", 0.79], ["l'eau", 1], ["le lait", 1.03], ["l'essence", 0.75], ["la glycérine", 1.26]];
const tableau = (t) => t.map((m) => `${m[1]} : ${v(m[2], U.gcm3)}`).join(" ; ");
const enMetal = (n) => `en ${n}`;

const automatismes = [
  () => { const [n, , r] = choix(METAUX), V = entier(2, 60); return q(`Un objet a une masse de ${v(r * V, U.g)} et un volume de ${v(V, U.cm3)}. Quelle est sa masse volumique ?`, rep(r, U.gcm3), "relation", R`$\rho = \dfrac{m}{V} = \dfrac{${f(r * V)}}{${V}} = ${f(r)}\ \mathrm{g/cm^3}$.`); },
  () => { const [n, a, r] = choix(METAUX), V = entier(2, 60); return q(R`Quelle est la masse d'un objet ${enMetal(n)} de volume ${v(V, U.cm3)} ? (masse volumique : ${v(r, U.gcm3)})`, rep(r * V, U.g), "relation", R`$m = \rho \times V = ${f(r)} \times ${V} = ${f(r * V)}\ \mathrm{g}$.`); },
  () => { const [n, a, r] = choix(METAUX), V = entier(2, 60); return q(R`Quel est le volume d'un objet ${enMetal(n)} de masse ${v(r * V, U.g)} ? (masse volumique : ${v(r, U.gcm3)})`, rep(V, U.cm3), "relation", R`$V = \dfrac{m}{\rho} = \dfrac{${f(r * V)}}{${f(r)}} = ${V}\ \mathrm{cm^3}$.`); },
  () => { const r = choix([...METAUX.map((m) => m[2]), 0.92, 0.79, 1.26]); return q(`Convertis ${v(r, U.gcm3)} en ${`$${U.kgm3}$`}.`, rep(r * 1000, U.kgm3), "convertir", R`$1\ \mathrm{g/cm^3} = 1\,000\ \mathrm{kg/m^3}$, donc on multiplie par $1\,000$ : $${f(r * 1000)}\ \mathrm{kg/m^3}$.`); },
  () => { const r = choix([2700, 7100, 7900, 920, 790, 1260, 600, 2500]); return q(`Convertis ${v(r, U.kgm3)} en ${`$${U.gcm3}$`}.`, rep(r / 1000, U.gcm3), "convertir", R`On divise par $1\,000$ : $${f(r / 1000)}\ \mathrm{g/cm^3}$.`); },
  () => { const a = entier(20, 60), dV = entier(3, 30); return q(`Une éprouvette contient ${v(a, U.mL)} d'eau. On y plonge un caillou : le niveau monte à ${v(a + dV, U.mL)}. Quel est le volume du caillou ?`, rep(dV, U.cm3), "mesurer", R`$V = ${a + dV} - ${a} = ${dV}\ \mathrm{mL}$, et $1\ \mathrm{mL} = 1\ \mathrm{cm^3}$ : le caillou a un volume de ${v(dV, U.cm3)}.`); },
  () => { const [n, r] = choix(LIQUIDES), V = choix([0.5, 0.75, 1.5, 2, 5]); return q(`Quelle est la masse, en grammes, de ${v(V, U.L)} d'un liquide de masse volumique ${v(r, U.gcm3)} ?`, rep(r * V * 1000, U.g), "relation", R`${v(V, U.L)} $= ${f(V * 1000)}\ \mathrm{cm^3}$, donc $m = ${f(r)} \times ${f(V * 1000)} = ${f(r * V * 1000)}\ \mathrm{g}$.`); },
  () => { const r = choix([0.24, 0.55, 0.7, 0.92, 1.05, 1.4, 2.5, 7.9]); const fl = r < 1; return q(`Un solide plein a une masse volumique de ${v(r, U.gcm3)}. Dans l'eau (${v(1, U.gcm3)}), il :`, qcmMelange(fl ? "flotte" : "coule", fl ? "coule" : "flotte"), "flotter", `Sa masse volumique est ${fl ? "plus petite" : "plus grande"} que celle de l'eau : il ${fl ? "flotte" : "coule"}.`); },
  () => { const x = choix(METAUX), V = entier(3, 40); return q(R`Un métal a une masse de ${v(x[2] * V, U.g)} pour un volume de ${v(V, U.cm3)}. De quel métal s'agit-il ? (${tableau(METAUX)})`, qcmMelange(x[1], ...melanger(METAUX.filter((m) => m !== x)).slice(0, 3).map((m) => m[1])), "identifier", R`$\rho = \dfrac{${f(x[2] * V)}}{${V}} = ${f(x[2])}\ \mathrm{g/cm^3}$ : c'est ${x[1]}.`); },
  qcms("definition", [
    ["La masse volumique d'une substance est :", "C'est le quotient de la masse par le volume.", "la masse d'une unité de volume de cette substance", "la masse totale de l'objet", "le volume d'un kilogramme"],
    ["Quelle relation est correcte ?", R`$\rho = \dfrac{m}{V}$, donc $m = \rho \times V$.`, R`$\rho = \dfrac{m}{V}$`, R`$\rho = \dfrac{V}{m}$`, R`$\rho = m \times V$`],
    ["Quelle unité convient pour une masse volumique ?", "C'est une unité de masse divisée par une unité de volume.", R`$\mathrm{kg/m^3}$`, R`$\mathrm{kg}$`, R`$\mathrm{m^3/kg}$`],
    ["On coupe une barre de fer en deux. La masse volumique de chaque morceau :", "La masse et le volume sont tous les deux divisés par deux : leur quotient ne change pas.", "reste la même", "est divisée par deux", "est multipliée par deux"],
  ]),
  qcms("grandeurs", [
    ["Avec quel instrument mesure-t-on une masse ?", "La balance mesure une masse, l'éprouvette graduée un volume.", "une balance", "une éprouvette graduée", "un dynamomètre"],
    [R`$1\ \mathrm{L}$ correspond à :`, R`$1\ \mathrm{L} = 1\ \mathrm{dm^3} = 1\,000\ \mathrm{cm^3}$.`, R`$1\,000\ \mathrm{cm^3}$`, R`$100\ \mathrm{cm^3}$`, R`$1\ \mathrm{m^3}$`],
    [R`$1\ \mathrm{mL}$ correspond à :`, R`$1\ \mathrm{mL} = 1\ \mathrm{cm^3}$.`, R`$1\ \mathrm{cm^3}$`, R`$1\ \mathrm{dm^3}$`, R`$10\ \mathrm{cm^3}$`],
    [R`$1\ \mathrm{m^3}$ correspond à :`, R`$1\ \mathrm{m^3} = 1\,000\ \mathrm{dm^3} = 1\,000\ \mathrm{L}$.`, R`$1\,000\ \mathrm{L}$`, R`$100\ \mathrm{L}$`, R`$10\ \mathrm{L}$`],
  ]),
  vfs("flotter", [
    ["Un objet lourd coule toujours.", false, "ce qui compte est la masse volumique, pas la masse : un tronc d'arbre flotte."],
    ["La glace flotte sur l'eau car sa masse volumique est plus petite.", true, R`environ $0{,}92\ \mathrm{g/cm^3}$ contre $1{,}0\ \mathrm{g/cm^3}$ pour l'eau.`],
    ["L'huile flotte sur l'eau.", true, "elle n'est pas miscible avec l'eau et sa masse volumique est plus petite."],
    ["Quand l'eau des océans se réchauffe, son volume augmente et sa masse volumique diminue.", true, "c'est l'une des causes de la montée du niveau des mers."],
  ]),
];

const exercices = [
  exo(1, () => { const [n, , r] = choix(METAUX), a = entier(20, 50), V = entier(4, 25), m = r * V; return {
    titre: "Mesurer une masse volumique",
    enonce: `On pèse un petit objet : ${v(m, U.g)}. On le plonge dans une éprouvette contenant ${v(a, U.mL)} d'eau : le niveau monte à ${v(a + V, U.mL)}.`,
    questions: [
      q("Volume de l'objet :", rep(V, U.cm3), "mesurer", R`$${a + V} - ${a} = ${V}\ \mathrm{mL} = ${V}\ \mathrm{cm^3}$.`),
      q("Masse volumique de l'objet :", rep(r, U.gcm3), "relation", R`$\rho = \dfrac{${f(m)}}{${V}} = ${f(r)}\ \mathrm{g/cm^3}$.`),
      q("Cet objet, dans l'eau :", qcmMelange("coule", "flotte"), "flotter", "Sa masse volumique est supérieure à celle de l'eau."),
    ] }; }),
  exo(2, () => { const [n, a, r] = choix(METAUX), x = entier(2, 5), V = x ** 3; return {
    titre: "Identifier un cube de métal",
    enonce: `Un cube de métal de ${v(x, U.cm)} d'arête a une masse de ${v(r * V, U.g)}. Données : ${tableau(METAUX)}.`,
    questions: [
      q("Volume du cube :", rep(V, U.cm3), "grandeurs", R`$V = ${x} \times ${x} \times ${x} = ${V}\ \mathrm{cm^3}$.`),
      q("Masse volumique du métal :", rep(r, U.gcm3), "relation", R`$\rho = \dfrac{${f(r * V)}}{${V}} = ${f(r)}\ \mathrm{g/cm^3}$.`),
      q("Ce métal est :", qcmMelange(a, ...melanger(METAUX.filter((m) => m[0] !== n)).slice(0, 3).map((m) => m[1])), "identifier", `On compare avec les données : c'est ${a}.`),
    ] }; }),
  exo(3, () => { const V = entier(3, 9) * 100, vide = entier(300, 600), r = choix([0.92, 0.79, 0.75, 1.26, 1.03]), m = r * V; return {
    titre: "Identifier un liquide",
    enonce: `Une bouteille vide a une masse de ${v(vide, U.g)}. Remplie avec ${v(V, U.mL)} d'un liquide, sa masse est de ${v(vide + m, U.g)}. Données : ${LIQUIDES.map((l) => `${l[0]} : ${v(l[1], U.gcm3)}`).join(" ; ")}.`,
    questions: [
      q("Masse du liquide :", rep(m, U.g, { abs: 0.5 }), "mesurer", R`$${f(vide + m)} - ${vide} = ${f(m)}\ \mathrm{g}$.`),
      q("Masse volumique du liquide :", rep(r, U.gcm3, { rel: 0.01 }), "relation", R`$\rho = \dfrac{${f(m)}}{${V}} = ${f(r)}\ \mathrm{g/cm^3}$.`),
      q("Ce liquide est :", qcmMelange(...[LIQUIDES.find((l) => l[1] === r), ...LIQUIDES.filter((l) => l[1] !== r)].slice(0, 4).map((l) => l[0])), "identifier", `C'est ${LIQUIDES.find((l) => l[1] === r)[0]}.`),
      q("Masse volumique en kg/m³ :", rep(r * 1000, U.kgm3, { rel: 0.01 }), "convertir", R`On multiplie par $1\,000$ : $${f(r * 1000)}\ \mathrm{kg/m^3}$.`),
    ] }; }),
  exo(4, () => { const k = choix([["en argent", 10.5], ["en or", 19.3]]), V = entier(10, 40) / 10, vrai = choix([true, false]), rr = vrai ? k[1] : choix([8.9, 7.1]), m = rr * V; return {
    titre: "Le bijou est-il authentique ?",
    enonce: `Un vendeur affirme qu'un bijou est ${k[0]} pur. Le bijou a une masse de ${v(m, U.g)} et un volume de ${v(V, U.cm3)}. Données : ${tableau(METAUX)}.`,
    questions: [
      q("Masse volumique du bijou :", rep(rr, U.gcm3), "relation", R`$\rho = \dfrac{${f(m)}}{${f(V)}} = ${f(rr)}\ \mathrm{g/cm^3}$.`),
      q("Le vendeur dit-il vrai ?", qcmMelange(vrai ? "oui, c'est possible" : "non", vrai ? "non" : "oui, c'est possible"), "identifier", vrai ? "La masse volumique mesurée est bien celle du métal annoncé." : `Un bijou ${k[0]} pur aurait une masse volumique de ${v(k[1], U.gcm3)}.`),
      q(`Quelle masse aurait un bijou ${k[0]} pur de même volume ?`, rep(k[1] * V, U.g), "relation", R`$m = ${f(k[1])} \times ${f(V)} = ${f(k[1] * V)}\ \mathrm{g}$.`),
    ] }; }),
  exo(5, () => { const V = entier(10, 90) * 100, m = 0.92 * V * 1000; return {
    titre: "Un iceberg qui fond",
    enonce: R`Un iceberg a un volume de ${v(V, U.m3)}. Masses volumiques : glace $920\ \mathrm{kg/m^3}$ ; eau liquide douce $1\,000\ \mathrm{kg/m^3}$ ; eau de mer $1\,025\ \mathrm{kg/m^3}$.`,
    questions: [
      q("Masse de l'iceberg, en kg :", rep(m, U.kg), "relation", R`$m = 920 \times ${f(V)} = ${f(m)}\ \mathrm{kg}$.`),
      q("Masse de l'eau liquide obtenue quand il a fondu, en kg :", rep(m, U.kg), "grandeurs", "La masse se conserve lors d'un changement d'état."),
      q("Volume de l'eau liquide obtenue :", rep(m / 1000, U.m3), "relation", R`$V = \dfrac{m}{\rho} = \dfrac{${f(m)}}{1\,000} = ${f(m / 1000)}\ \mathrm{m^3}$.`),
      q("L'iceberg flotte sur la mer parce que :", qcmMelange("la glace a une masse volumique plus petite que l'eau de mer", "l'iceberg est léger", "l'eau de mer est froide"), "flotter", R`$920 < 1\,025$ : la glace flotte.`),
      q("Lors de la fusion, le volume a diminué de quel pourcentage ?", rep(8, U.pc, { abs: 0.2 }), "relation", R`$\dfrac{${f(V)} - ${f(m / 1000)}}{${f(V)}} = 0{,}08$, soit $8\ \%$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
