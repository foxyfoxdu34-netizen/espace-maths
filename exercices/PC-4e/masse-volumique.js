// Banque d'exercices interactifs : physique-chimie 4e, Masse volumique.
import { entier, choix, qcmMelange, melanger } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  volume: fiche("Mesurer un volume par déplacement d'eau", "Mesurer un volume par déplacement d'eau"),
  proportion: cours("Masse et volume sont proportionnels", "2. Masse et volume sont proportionnels"),
  definition: cours("Définition de la masse volumique", "3. Définition de la masse volumique"),
  calculer: fiche("Calculer une masse volumique, une masse ou un volume", "Calculer une masse volumique, une masse ou un volume"),
  identifier: fiche("Identifier une matière", "Identifier une matière"),
  flotter: cours("Flotter ou couler", "5. Identifier une matière, flotter ou couler"),
  mesurer: cours("Mesurer une masse et un volume", "1. Mesurer une masse et un volume"),
};
// [avec « en », avec article, g/cm³]
const MAT = [["en aluminium", "l'aluminium", 2.7], ["en fer", "le fer", 7.9], ["en cuivre", "le cuivre", 8.9], ["en verre", "le verre", 2.5], ["en or", "l'or", 19.3], ["en zinc", "le zinc", 7.1]];
const LIQ = [["d'huile", 0.92], ["de lait", 1.03], ["d'éthanol", 0.79], ["de miel", 1.4], ["de sirop", 1.3]];
const donnees = MAT.map((m) => `${m[1]} : ${v(m[2], U.gcm3)}`).join(" ; ");
const autres = (m) => melanger(MAT.filter((x) => x !== m)).slice(0, 3).map((x) => x[1]);

const automatismes = [
  () => { const r = entier(2, 12), V = entier(2, 12); return q(`Un objet de ${v(r * V, U.g)} a un volume de ${v(V, U.cm3)}. Quelle est sa masse volumique ?`, rep(r, U.gcm3), "calculer", R`$\rho = \dfrac{m}{V} = \dfrac{${r * V}}{${V}} = ${r}\ \mathrm{g/cm^3}$.`); },
  () => { const m = choix(MAT), V = choix([2, 5, 10, 20, 100]); return q(`Quelle est la masse de ${v(V, U.cm3)} d'un objet ${m[0]} ? (masse volumique : ${v(m[2], U.gcm3)})`, rep(m[2] * V, U.g), "calculer", R`$m = \rho \times V = ${f(m[2])} \times ${V} = ${f(m[2] * V)}\ \mathrm{g}$.`); },
  () => { const r = entier(2, 9), V = entier(3, 20); return q(`Une matière a une masse volumique de ${v(r, U.gcm3)}. Quel volume occupent ${v(r * V, U.g)} de cette matière ?`, rep(V, U.cm3), "calculer", R`$V = \dfrac{m}{\rho} = \dfrac{${r * V}}{${r}} = ${V}\ \mathrm{cm^3}$.`); },
  () => { const a = entier(20, 60), d = entier(3, 25); return q(`Le niveau de l'eau passe de ${v(a, U.mL)} à ${v(a + d, U.mL)} quand on immerge une pierre. Quel est le volume de la pierre ?`, rep(d, U.cm3), "volume", R`$${a + d} - ${a} = ${d}\ \mathrm{mL}$, soit ${v(d, U.cm3)}.`); },
  () => { const x = choix([0.25, 0.5, 0.75, 1.5, 2, 3.2]); return q(`Convertis ${v(x, U.L)} en millilitres.`, rep(x * 1000, U.mL), "mesurer", R`$${f(x)} \times 1\,000 = ${f(x * 1000)}\ \mathrm{mL}$.`); },
  () => { const x = entier(3, 95) * 10; return q(`Convertis ${v(x, U.g)} en kilogrammes.`, rep(x / 1000, U.kg), "mesurer", R`$${x} \div 1\,000 = ${f(x / 1000)}\ \mathrm{kg}$.`); },
  () => { const [n, r] = choix(LIQ), k = entier(2, 6); return q(`${v(100, U.mL)} ${n} ont une masse de ${v(100 * r, U.g)}. Quelle est la masse de ${v(100 * k, U.mL)} ?`, rep(100 * r * k, U.g), "proportion", R`Le volume est multiplié par $${k}$, la masse aussi : $${f(100 * r)} \times ${k} = ${f(100 * r * k)}\ \mathrm{g}$.`); },
  () => { const r = choix([0.24, 0.6, 0.85, 0.92, 1.2, 1.4, 2.5, 7.9]), fl = r < 1; return q(`Un objet plein de masse volumique ${v(r, U.gcm3)} est lâché dans l'eau. Que fait-il ?`, qcmMelange(fl ? "il flotte" : "il coule", fl ? "il coule" : "il flotte"), "flotter", R`$${f(r)} ${fl ? "<" : ">"} 1$ : sa masse volumique est plus ${fl ? "petite" : "grande"} que celle de l'eau.`); },
  qcms("definition", [
    ["La masse volumique d'une matière est :", "On divise la masse par le volume.", "la masse d'une unité de volume", "le volume d'un objet", "la masse d'un objet"],
    [R`La masse volumique de l'eau liquide est :`, "Un centimètre cube d'eau a une masse d'un gramme.", R`$1\ \mathrm{g/cm^3}$`, R`$10\ \mathrm{g/cm^3}$`, R`$100\ \mathrm{g/cm^3}$`],
    ["La relation qui définit la masse volumique est :", R`$\rho = \dfrac{m}{V}$.`, R`$\rho = \dfrac{m}{V}$`, R`$\rho = \dfrac{V}{m}$`, R`$\rho = m \times V$`],
    ["Un litre d'eau a une masse de :", R`$1\,000\ \mathrm{cm^3}$ à $1\ \mathrm{g}$ chacun.`, R`$1\ \mathrm{kg}$`, R`$100\ \mathrm{g}$`, R`$10\ \mathrm{kg}$`],
  ]),
  vfs("proportion", [
    ["Pour une matière donnée, la masse est proportionnelle au volume.", true, "le quotient de la masse par le volume est toujours le même."],
    ["Si on coupe un bloc de cuivre en deux, la masse volumique est divisée par deux.", false, "la masse et le volume sont divisés par deux, leur quotient ne change pas."],
    ["Le graphique de la masse en fonction du volume est une droite qui passe par l'origine.", true, "c'est le graphique d'une situation de proportionnalité."],
    ["Un objet lourd a toujours une grande masse volumique.", false, "un gros tronc d'arbre est lourd, mais sa masse volumique est petite."],
  ]),
];

const exercices = [
  exo(1, () => { const m = choix(MAT), V = entier(3, 15), a = entier(20, 50), M = m[2] * V; return {
    titre: "Mesurer puis calculer",
    enonce: `Un objet a une masse de ${v(M, U.g)}. On le plonge dans ${v(a, U.mL)} d'eau : le niveau monte à ${v(a + V, U.mL)}.`,
    questions: [
      q("Volume de l'objet :", rep(V, U.cm3), "volume", R`$${a + V} - ${a} = ${V}\ \mathrm{mL}$, soit ${v(V, U.cm3)}.`),
      q("Masse volumique de l'objet :", rep(m[2], U.gcm3), "calculer", R`$\rho = \dfrac{${f(M)}}{${V}} = ${f(m[2])}\ \mathrm{g/cm^3}$.`),
    ] }; }),
  exo(2, () => { const m = choix(MAT), V = entier(4, 20), M = m[2] * V; return {
    titre: "Quel est ce matériau ?",
    enonce: `Une pièce pleine a une masse de ${v(M, U.g)} et un volume de ${v(V, U.cm3)}. Données : ${donnees}.`,
    questions: [
      q("Masse volumique :", rep(m[2], U.gcm3), "calculer", R`$\rho = \dfrac{${f(M)}}{${V}} = ${f(m[2])}\ \mathrm{g/cm^3}$.`),
      q("Le matériau peut être :", qcmMelange(m[1], ...autres(m)), "identifier", `On compare avec les données : c'est ${m[1]}.`),
      q("Dans l'eau, cette pièce :", qcmMelange("coule", "flotte"), "flotter", "Sa masse volumique est plus grande que celle de l'eau."),
    ] }; }),
  exo(3, () => { const [n, r] = choix(LIQ), V = choix([50, 200, 250]), vide = entier(80, 150), M = r * V, V2 = choix([400, 500, 1000]); return {
    titre: "Masse volumique d'un liquide",
    enonce: `Un bécher vide a une masse de ${v(vide, U.g)}. On y verse ${v(V, U.mL)} ${n} : la balance indique ${v(vide + M, U.g)}.`,
    questions: [
      q("Masse du liquide :", rep(M, U.g, { rel: 0.005 }), "mesurer", R`$${f(vide + M)} - ${vide} = ${f(M)}\ \mathrm{g}$.`),
      q("Masse volumique du liquide, en g/mL :", rep(r, R`\mathrm{g/mL}`, { rel: 0.015 }), "calculer", R`$\rho = \dfrac{${f(M)}}{${V}} = ${f(r)}\ \mathrm{g/mL}$.`),
      q(`Masse de ${v(V2, U.mL)} de ce liquide :`, rep(r * V2, U.g, { rel: 0.015 }), "calculer", R`$m = ${f(r)} \times ${f(V2)} = ${f(r * V2)}\ \mathrm{g}$.`),
    ] }; }),
  exo(4, () => { const r = choix([0.8, 1.2, 1.5, 2.5]), V1 = choix([20, 40, 50]), V2 = choix([70, 120, 160]), M3 = r * choix([80, 200, 300]); return {
    titre: "Exploiter un graphique",
    enonce: R`On trace la masse d'une substance en fonction de son volume. On obtient une droite qui passe par l'origine et par le point : volume ${v(V1, U.cm3)}, masse ${v(r * V1, U.g)}.`,
    questions: [
      q("La masse et le volume sont :", qcmMelange("proportionnels", "égaux", "sans relation"), "proportion", "La droite passe par l'origine."),
      q("Masse volumique :", rep(r, U.gcm3), "calculer", R`$\rho = \dfrac{${f(r * V1)}}{${V1}} = ${f(r)}\ \mathrm{g/cm^3}$.`),
      q(`Masse de ${v(V2, U.cm3)} de cette substance :`, rep(r * V2, U.g), "calculer", R`$${f(r)} \times ${V2} = ${f(r * V2)}\ \mathrm{g}$.`),
      q(`Volume occupé par ${v(M3, U.g)} :`, rep(M3 / r, U.cm3), "calculer", R`$V = \dfrac{${f(M3)}}{${f(r)}} = ${f(M3 / r)}\ \mathrm{cm^3}$.`),
      q("Dans l'eau, cette substance :", qcmMelange(r < 1 ? "flotte" : "coule", r < 1 ? "coule" : "flotte"), "flotter", "On compare sa masse volumique à celle de l'eau, 1 g/cm³."),
    ] }; }),
  exo(5, () => { const m = choix(MAT.filter((x) => x[2] < 10)), Vp = entier(4, 9) * 10, creux = entier(1, 4) * 5, M = m[2] * Vp; return {
    titre: "Une statuette creuse",
    enonce: `Une statuette ${m[0]} a une masse de ${v(M, U.g)}. Quand on l'immerge complètement, elle déplace ${v(Vp + creux, U.mL)} d'eau. Masse volumique de la matière : ${v(m[2], U.gcm3)}.`,
    questions: [
      q("Volume de la statuette (cavité comprise) :", rep(Vp + creux, U.cm3, { rel: 0.005 }), "volume", "Il est égal au volume d'eau déplacé."),
      q("Volume de matière correspondant à cette masse :", rep(Vp, U.cm3, { rel: 0.005 }), "calculer", R`$V = \dfrac{${f(M)}}{${f(m[2])}} = ${Vp}\ \mathrm{cm^3}$.`),
      q("Volume de la cavité :", rep(creux, U.cm3), "calculer", R`$${Vp + creux} - ${Vp} = ${creux}\ \mathrm{cm^3}$.`),
      q("Masse qu'aurait la statuette si elle était pleine :", rep(m[2] * (Vp + creux), U.g, { rel: 0.01 }), "calculer", R`$${f(m[2])} \times ${Vp + creux} = ${f(m[2] * (Vp + creux))}\ \mathrm{g}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
