// Banque d'exercices interactifs : physique-chimie 5e, Les changements d'état.
import { entier, choix, melanger, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  noms: fiche("Trouver le nom d'un changement d'état", "Trouver le nom d'un changement d'état"),
  schema: cours("Nommer les changements d'état", "1. Nommer les changements d'état"),
  vaporisation: cours("Évaporation et ébullition", "2. Évaporation et ébullition"),
  palier: cours("La température pendant un changement d'état", "3. La température pendant un changement d'état"),
  masse: cours("Masse et volume", "4. Masse et volume"),
  particules: cours("Expliquer avec des particules", "5. Expliquer avec des particules"),
  courbe: fiche("Tracer une courbe de température", "Tracer une courbe de température"),
  pure: fiche("Savoir si un liquide est de l'eau pure", "Savoir si un liquide est de l'eau pure"),
};
const CH = [["solide", "liquide", "fusion"], ["liquide", "solide", "solidification"], ["liquide", "gazeux", "vaporisation"], ["gazeux", "liquide", "liquéfaction"], ["solide", "gazeux", "sublimation"], ["gazeux", "solide", "condensation solide"]];
const autres = (n) => melanger(CH.map((c) => c[2]).filter((x) => x !== n)).slice(0, 3);
const SITUATIONS = [["Un glaçon fond dans un verre.", "fusion"], ["De la buée se forme sur un miroir froid.", "liquéfaction"], ["L'eau d'un lac gèle.", "solidification"], ["Le linge sèche au vent.", "vaporisation"], ["Du givre se forme directement à partir de la vapeur d'eau.", "condensation solide"], ["La cire d'une bougie redevient dure.", "solidification"], ["Le chocolat devient liquide au soleil.", "fusion"], ["Une flaque disparaît après la pluie.", "vaporisation"]];

const automatismes = [
  () => { const [a, b, n] = choix(CH); return q(`Comment s'appelle le passage de l'état ${a} à l'état ${b} ?`, qcmMelange(n, ...autres(n)), "schema", `De l'état ${a} à l'état ${b} : ${n}.`); },
  () => { const [s, n] = choix(SITUATIONS); return q(`${s} Ce changement d'état est une :`, qcmMelange(n, ...autres(n)), "noms", `C'est une ${n}.`); },
  tri("schema", (x) => `Pour obtenir une ${x}, il faut :`, { chauffer: ["fusion", "vaporisation", "sublimation"], refroidir: ["solidification", "liquéfaction", "condensation solide"] }),
  tri("vaporisation", (x) => `${x} C'est une :`, { évaporation: ["Les cheveux sèchent à l'air.", "L'eau d'un marais salant disparaît lentement.", "Une flaque disparaît au soleil."], ébullition: ["L'eau des pâtes fait de grosses bulles.", "L'eau de la bouilloire atteint 100 degrés Celsius."] }),
  () => { const m = entier(3, 90) * 10; return q(`On fait fondre ${v(m, U.g)} de glace. Quelle masse d'eau obtient-on ?`, rep(m, U.g), "masse", "La masse ne change pas pendant un changement d'état."); },
  () => { const a = entier(2, 6), d = entier(3, 9); return q(`La température d'un corps reste constante entre ${v(a, U.min)} et ${v(a + d, U.min)}. Quelle est la durée du palier ?`, rep(d, U.min), "courbe", R`$${a + d} - ${a} = ${d}\ \mathrm{min}$.`); },
  () => { const d = choix([2, 5, 10]), n = entier(4, 12); return q(`Sur un graphique, ${v(1, U.cm)} représente ${v(d, U.min)}. Quelle longueur faut-il pour ${v(n * d, U.min)} ?`, rep(n, U.cm), "courbe", R`$${n * d} \div ${d} = ${n}\ \mathrm{cm}$.`); },
  qcms("palier", [
    ["L'eau pure gèle à :", "La glace fond aussi à cette température.", R`$0\ \mathrm{^\circ C}$`, R`$4\ \mathrm{^\circ C}$`, R`$-10\ \mathrm{^\circ C}$`],
    ["À la pression habituelle, l'eau pure bout à :", "C'est sa température d'ébullition.", R`$100\ \mathrm{^\circ C}$`, R`$90\ \mathrm{^\circ C}$`, R`$78\ \mathrm{^\circ C}$`],
    ["Sur la courbe d'un corps pur, un palier indique :", "La température reste constante pendant le changement d'état.", "un changement d'état", "une panne du thermomètre", "que la masse augmente"],
  ]),
  tri("pure", (x) => `Un liquide incolore ${x}. Ce liquide est :`, { "de l'eau pure": ["bout avec un palier à 100 °C", "gèle avec un palier à 0 °C"], "un corps pur, mais pas de l'eau": ["bout avec un palier à 78 °C", "gèle avec un palier à 6 °C"], "un mélange": ["gèle sans palier", "bout sans que sa température se stabilise"] }),
  vfs("particules", [
    ["Pendant la fusion, le nombre de particules change.", false, "seule leur disposition change, c'est pourquoi la masse se conserve."],
    ["Dans un gaz, les particules sont éloignées et très agitées.", true, "c'est pourquoi on peut le comprimer."],
    ["Dans un solide, les particules sont serrées et rangées.", true, "le solide garde sa forme."],
    ["L'eau prend plus de place quand elle gèle.", true, "c'est un cas particulier, elle peut faire éclater une bouteille."],
  ]),
];

const exercices = [
  exo(1, () => { const m = entier(5, 40) * 10; return {
    titre: "Un glaçon dans un flacon",
    enonce: `On place ${v(m, U.g)} de glace dans un flacon fermé, dans une pièce chaude.`,
    questions: [
      q("La glace subit une :", qcmMelange("fusion", "solidification", "liquéfaction"), "noms", "Elle passe de l'état solide à l'état liquide."),
      q("Masse d'eau liquide obtenue :", rep(m, U.g), "masse", "La masse ne change pas."),
      q("Le volume de l'eau liquide, comparé à celui de la glace, est :", qcmMelange("plus petit", "plus grand", "identique"), "masse", "L'eau prend plus de place à l'état solide."),
    ] }; }),
  exo(2, () => { const l = melanger(SITUATIONS).slice(0, 3); return {
    titre: "Dans la vie courante",
    enonce: "Donner le nom de chaque changement d'état.",
    questions: l.map(([s, n]) => q(s, qcmMelange(n, ...autres(n)), "noms", `C'est une ${n}.`)),
  }; }),
  exo(3, () => { const a = entier(2, 5), d = entier(3, 7), t = entier(14, 25); return {
    titre: "Refroidir de l'eau pure",
    enonce: `On refroidit de l'eau pure prise à ${v(t, U.C)}. La température baisse pendant ${v(a, U.min)}, reste constante pendant ${v(d, U.min)}, puis baisse encore jusqu'à ${v(-6, U.C)}.`,
    questions: [
      q("Température pendant le palier, en degrés Celsius :", rep(0, U.C, { abs: 0.2 }), "palier", "L'eau pure gèle à 0 °C."),
      q("Changement d'état pendant le palier :", qcmMelange("solidification", "fusion", "vaporisation"), "noms", "L'eau liquide devient solide."),
      q("Le palier se termine au bout de :", rep(a + d, U.min), "courbe", R`$${a} + ${d} = ${a + d}\ \mathrm{min}$.`),
      q("Pendant le palier, l'eau est :", qcmMelange("à la fois liquide et solide", "entièrement liquide", "entièrement solide"), "palier", "Le changement d'état est en cours."),
    ] }; }),
  exo(4, () => { const V = entier(5, 15) * 100, g = V * 0.09; return {
    titre: "La bouteille au congélateur",
    enonce: `Une bouteille contient ${v(V, U.mL)} d'eau, de masse ${v(V, U.g)}. Une fois gelée, l'eau occupe ${v(V + g, U.mL)}.`,
    questions: [
      q("Masse de la glace :", rep(V, U.g), "masse", "La masse se conserve."),
      q("Augmentation du volume :", rep(g, U.mL), "masse", R`$${f(V + g)} - ${f(V)} = ${f(g)}\ \mathrm{mL}$.`),
      q("Pour éviter que la bouteille se casse, il faut :", qcmMelange("ne pas la remplir complètement", "bien la fermer", "la remplir jusqu'en haut"), "masse", "La glace a besoin de plus de place que l'eau liquide."),
      q("Pendant la solidification, les particules :", qcmMelange("se rangent, aussi nombreuses qu'avant", "deviennent plus nombreuses", "disparaissent en partie"), "particules", "Seule leur disposition change."),
    ] }; }),
  exo(5, () => { const e = choix([2, 4, 5]), n = entier(5, 20), H = (e * n) / 10; return {
    titre: "Le bassin de l'eau salée",
    enonce: `Dans un marais salant, une couche d'eau de mer de ${v(H, U.cm)} perd ${v(e, U.mm)} par jour. Au large, l'eau évaporée forme des nuages.`,
    questions: [
      q("L'eau du bassin subit une :", qcmMelange("vaporisation", "liquéfaction", "sublimation"), "noms", "L'eau liquide devient de la vapeur : c'est une évaporation."),
      q("Épaisseur de la couche d'eau, en millimètres :", rep(H * 10, U.mm), "courbe", R`$${f(H)} \times 10 = ${f(H * 10)}\ \mathrm{mm}$.`),
      q("Nombre de jours pour que l'eau disparaisse :", rep(n), "vaporisation", R`$${f(H * 10)} \div ${e} = ${n}$.`),
      q("Au fond du bassin, il reste :", qcmMelange("le sel", "de la glace", "rien du tout"), "vaporisation", "Seule l'eau s'évapore."),
      q("Un nuage est surtout formé :", qcmMelange("de gouttes d'eau ou de cristaux de glace", "de vapeur d'eau visible", "de fumée"), "noms", "La vapeur d'eau, invisible, s'est liquéfiée ou est devenue solide."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
