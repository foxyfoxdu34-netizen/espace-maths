// Banque d'exercices interactifs : physique-chimie 6e, Dissoudre un solide dans l'eau.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  fondre: cours("Dissoudre n'est pas fondre", "2. Dissoudre n'est pas fondre"),
  saturation: cours("La saturation", "4. La saturation"),
  maximum: cours("Calculer la quantité maximale", "5. Calculer la quantité maximale"),
  soluble: fiche("Savoir si un solide est soluble", "Savoir si un solide est soluble"),
  masse: fiche("Calculer la masse d'une solution", "Calculer la masse d'une solution"),
  reste: fiche("Trouver la masse qui reste au fond", "Trouver la masse qui reste au fond"),
};
// Masse maximale dissoute dans 1 L d'eau à 20 °C
const SOL = [["sel", 360], ["bicarbonate", 96], ["sucre", 2000]];

const automatismes = [
  tri("soluble", (x) => `Dans l'eau, ${x} est :`, { soluble: ["le sel", "le sucre", "le bicarbonate de sodium"], insoluble: ["le sable", "le poivre moulu", "la craie", "le gravier"] }, (x, c) => (c === "soluble" ? "Il se dissout : on ne le voit plus." : "On le voit toujours dans l'eau.")),
  tri("fondre", (x) => `${x} : ce solide…`, { fond: ["Le beurre dans la poêle", "Le glaçon au soleil", "Le chocolat dans la casserole"], "se dissout": ["Le sucre dans le thé", "Le sel dans l'eau des pâtes"] }, (x, c) => (c === "fond" ? "Une seule matière, que l'on chauffe : elle fond." : "Le solide se mélange à un liquide : il se dissout.")),
  () => { const e = entier(10, 50) * 10, s = entier(5, 40); return q(`On dissout ${v(s, U.g)} de sucre dans ${v(e, U.g)} d'eau. Quelle est la masse de l'eau sucrée ?`, rep(e + s, U.g, { rel: 0.004 }), "masse", R`$${e} + ${s} = ${e + s}\ \mathrm{g}$.`); },
  () => { const e = entier(10, 50) * 10, s = entier(10, 40); return q(`Une eau salée de ${v(e + s, U.g)} a été préparée avec ${v(e, U.g)} d'eau. Quelle masse de sel contient-elle ?`, rep(s, U.g), "masse", R`$${e + s} - ${e} = ${s}\ \mathrm{g}$.`); },
  () => { const [n, m] = choix(SOL), k = entier(2, 6); return q(`${v(1, U.L)} d'eau peut dissoudre au maximum ${v(m, U.g)} de ${n}. Et ${v(k, U.L)} d'eau ?`, rep(k * m, U.g, { rel: 0.01 }), "maximum", R`$${k} \times ${f(m)} = ${f(k * m)}\ \mathrm{g}$.`); },
  () => { const d = entier(2, 14) * 10; return q(`On verse ${v(360 + d, U.g)} de sel dans ${v(1, U.L)} d'eau. L'eau peut en dissoudre ${v(360, U.g)}. Quelle masse reste au fond ?`, rep(d, U.g), "reste", R`$${360 + d} - 360 = ${d}\ \mathrm{g}$.`); },
  qcms("saturation", [
    ["Une solution qui ne peut plus dissoudre de solide est :", "Le solide ajouté reste au fond.", "saturée", "insoluble", "pure"],
    ["Dans une solution de sel saturée, on ajoute encore du sel. Il :", "L'eau ne peut plus en dissoudre.", "reste au fond", "se dissout", "s'évapore"],
  ]),
  qcms("maximum", [
    ["Avec deux fois plus d'eau, on peut dissoudre :", "La masse maximale est proportionnelle au volume d'eau.", "deux fois plus de sel", "autant de sel", "deux fois moins de sel"],
    ["Pour dissoudre plus de sucre dans la même quantité d'eau, on peut :", "En général, on dissout plus de solide dans l'eau chaude.", "chauffer l'eau", "refroidir l'eau", "changer de verre"],
  ]),
  vfs("masse", [
    ["Quand le sucre se dissout, sa masse disparaît.", false, "la masse totale se conserve."],
    ["Le goût de l'eau sucrée montre que le sucre est toujours là.", true, "le sucre est mélangé à l'eau."],
  ]),
  vfs("saturation", [
    ["On peut dissoudre autant de sel que l'on veut dans un verre d'eau.", false, "à partir d'une certaine quantité, la solution est saturée."],
    ["S'il reste du sel au fond après avoir bien remué, la solution est saturée.", true, "l'eau ne peut plus en dissoudre."],
  ]),
];

const exercices = [
  exo(1, () => { const e = entier(15, 40) * 10, s = entier(5, 25); return {
    titre: "Préparer une eau sucrée",
    enonce: `On dissout ${v(s, U.g)} de sucre dans ${v(e, U.g)} d'eau, en remuant bien.`,
    questions: [
      q("Le sucre :", qcmMelange("se dissout", "fond"), "fondre", "Il se mélange à l'eau, sans être chauffé."),
      q("Masse de l'eau sucrée :", rep(e + s, U.g, { rel: 0.004 }), "masse", R`$${e} + ${s} = ${e + s}\ \mathrm{g}$.`),
    ] }; }),
  exo(2, () => { const trop = choix([true, false]), m = trop ? entier(38, 50) * 10 : entier(20, 34) * 10; return {
    titre: "Saturée ou non ?",
    enonce: `${v(1, U.L)} d'eau à ${v(20, U.C)} dissout au maximum ${v(360, U.g)} de sel. On y verse ${v(m, U.g)} de sel et on remue longtemps.`,
    questions: [
      q("Reste-t-il du sel au fond ?", qcmMelange(trop ? "oui" : "non", trop ? "non" : "oui"), "saturation", R`On compare $${m}\ \mathrm{g}$ et $360\ \mathrm{g}$.`),
      q("Masse de sel dissoute :", rep(trop ? 360 : m, U.g), "saturation", trop ? "L'eau ne peut pas en dissoudre plus de 360 g." : "Tout le sel se dissout."),
      q("Masse de sel au fond :", rep(trop ? m - 360 : 0, U.g, { abs: 0.5 }), "reste", trop ? R`$${m} - 360 = ${m - 360}\ \mathrm{g}$.` : "Il n'y a pas de sel au fond."),
    ] }; }),
  exo(3, () => { const c = choix([4, 5, 6]), n = Math.floor(36 / c); return {
    titre: "Cuillère après cuillère",
    enonce: `On ajoute du sel dans ${v(100, U.mL)} d'eau, une cuillère de ${v(c, U.g)} à la fois. Après ${n} cuillères, tout est dissous. Après ${n + 1} cuillères, il reste du sel au fond.`,
    questions: [
      q(`Masse de sel versée après ${n} cuillères :`, rep(n * c, U.g), "maximum", R`$${n} \times ${c} = ${n * c}\ \mathrm{g}$.`),
      q(`Masse de sel versée après ${n + 1} cuillères :`, rep((n + 1) * c, U.g), "maximum", R`$${n + 1} \times ${c} = ${(n + 1) * c}\ \mathrm{g}$.`),
      q(`Après ${n + 1} cuillères, la solution est :`, qcmMelange("saturée", "non saturée"), "saturation", "Il reste du sel non dissous."),
      q("Pour trouver une valeur plus précise, on ajoute :", qcmMelange("de plus petites quantités de sel", "de plus grandes quantités de sel", "du sable"), "maximum", "On repère mieux le moment où la solution devient saturée."),
    ] }; }),
  exo(4, () => { const V = choix([20, 40, 60, 80, 100]); return {
    titre: "L'aquarium d'eau de mer",
    enonce: `Un aquarium contient ${v(V, U.L)} d'eau douce. On veut y dissoudre ${v(35, U.g)} de sel par litre.`,
    questions: [
      q("Masse de sel nécessaire, en grammes :", rep(35 * V, U.g, { rel: 0.005 }), "maximum", R`$${V} \times 35 = ${f(35 * V)}\ \mathrm{g}$.`),
      q("Cette masse en kilogrammes :", rep(35 * V / 1000, U.kg, { rel: 0.005 }), "masse", R`$${f(35 * V)} \div 1\,000 = ${f(35 * V / 1000)}\ \mathrm{kg}$.`),
      q("Masse de l'eau salée obtenue :", rep(V + 35 * V / 1000, U.kg, { rel: 0.004 }), "masse", R`Un litre d'eau a une masse d'un kilogramme : $${V} + ${f(35 * V / 1000)} = ${f(V + 35 * V / 1000)}\ \mathrm{kg}$.`),
      q(R`L'eau peut dissoudre $360\ \mathrm{g}$ de sel par litre. Cette eau est-elle saturée ?`, qcmMelange("non", "oui"), "saturation", R`$35\ \mathrm{g}$ par litre, c'est bien moins que $360\ \mathrm{g}$.`),
    ] }; }),
  exo(5, () => { const V = choix([2, 3, 4, 5]), m = entier(V * 10 + 4, V * 10 + 12) * 20, froid = 200 * V, chaud = 360 * V, M = Math.min(chaud - 20, Math.max(froid + 60, m)); return {
    titre: "Le sirop qui refroidit",
    enonce: `${v(100, U.mL)} d'eau dissout au maximum ${v(200, U.g)} de sucre à ${v(20, U.C)} et ${v(360, U.g)} à ${v(80, U.C)}. On verse ${v(M, U.g)} de sucre dans ${v(100 * V, U.mL)} d'eau.`,
    questions: [
      q("Masse maximale de sucre dissoute à 20 °C dans ce volume :", rep(froid, U.g, { rel: 0.005 }), "maximum", R`$${V} \times 200 = ${f(froid)}\ \mathrm{g}$.`),
      q("Masse maximale dissoute à 80 °C :", rep(chaud, U.g, { rel: 0.005 }), "maximum", R`$${V} \times 360 = ${f(chaud)}\ \mathrm{g}$.`),
      q("À 80 °C, tout le sucre se dissout-il ?", qcmMelange("oui", "non"), "saturation", R`$${f(M)}\ \mathrm{g}$, c'est moins que $${f(chaud)}\ \mathrm{g}$.`),
      q("Le sirop refroidit à 20 °C. Masse de sucre qui peut redevenir solide :", rep(M - froid, U.g), "reste", R`$${f(M)} - ${f(froid)} = ${f(M - froid)}\ \mathrm{g}$.`),
      q("Masse totale du sirop et des cristaux :", rep(M + 100 * V, U.g, { rel: 0.004 }), "masse", R`La masse se conserve : $${f(M)} + ${100 * V} = ${f(M + 100 * V)}\ \mathrm{g}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
