// Banque d'exercices interactifs : physique-chimie 5e, Sources et formes d'énergie.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  unite: cours("À quoi sert l'énergie ?", "1. À quoi sert l'énergie ?"),
  sources: fiche("Classer une source d'énergie", "Classer une source d'énergie"),
  formes: cours("Les formes d'énergie", "3. Les formes d'énergie"),
  convertir: cours("Convertir l'énergie", "4. Convertir l'énergie"),
  chaine: fiche("Construire une chaîne d'énergie", "Construire une chaîne d'énergie"),
  comparer: fiche("Comparer deux appareils", "Comparer deux appareils"),
  economiser: cours("Économiser l'énergie", "5. Économiser l'énergie"),
};
// [convertisseur, forme reçue, forme utile]
const CONV = [["une lampe", "électrique", "lumineuse"], ["un moteur électrique", "électrique", "cinétique"], ["un radiateur électrique", "électrique", "thermique"], ["un panneau photovoltaïque", "lumineuse", "électrique"], ["une éolienne", "cinétique", "électrique"], ["un muscle", "chimique", "cinétique"], ["une pile", "chimique", "électrique"]];
const FORMES = ["électrique", "lumineuse", "cinétique", "thermique", "chimique"];

const automatismes = [
  tri("sources", (x) => `${x}, comme source d'énergie, est :`, { renouvelable: ["Le vent", "Le Soleil", "L'eau d'un barrage", "La chaleur du sous-sol"], "non renouvelable": ["Le pétrole", "Le charbon", "Le gaz naturel", "L'uranium"] }),
  tri("formes", (x) => `${x} possède surtout de l'énergie :`, { cinétique: ["Une flèche en vol", "Le vent"], "de position": ["Un skieur arrêté en haut d'une piste", "L'eau retenue en haut d'un barrage"], chimique: ["Une pile neuve", "Un morceau de charbon", "Une barre de céréales"], thermique: ["Une tasse de thé brûlant"] }),
  () => { const [c, a, b] = choix(CONV), t = choix([true, false]); return q(`On étudie ${c}. L'énergie ${t ? "reçue" : "utile fournie"} est sous forme :`, qcmMelange(t ? a : b, ...FORMES.filter((x) => x !== (t ? a : b)).slice(0, 3)), "convertir", `Conversion : énergie ${a} vers énergie ${b}.`); },
  () => { const x = choix([0.5, 2, 3.5, 8, 12, 40, 250]); return q(`Convertis ${v(x, U.kJ)} en joules.`, rep(1000 * x, U.J), "unite", R`$${f(x)} \times 1\,000 = ${f(1000 * x)}\ \mathrm{J}$.`); },
  () => { const P = choix([5, 8, 10, 20, 50, 100]), t = entier(2, 20); return q(`Un appareil a une puissance de ${v(P, U.W)}. Quelle énergie utilise-t-il en ${v(t, U.s)} ?`, rep(P * t, U.J), "comparer", R`Il utilise ${v(P, U.J)} chaque seconde : $${P} \times ${t} = ${f(P * t)}\ \mathrm{J}$.`); },
  () => { const a = choix([40, 60, 75, 100]), b = choix([6, 8, 10, 12]); return q(`Une lampe DEL de ${v(b, U.W)} remplace une lampe de ${v(a, U.W)}. Quelle énergie économise-t-on chaque seconde ?`, rep(a - b, U.J), "economiser", R`$${a} - ${b} = ${a - b}\ \mathrm{J}$.`); },
  qcms("unite", [
    ["L'unité d'énergie est :", "Le watt est l'unité de puissance.", "le joule", "le watt", "le volt"],
    ["Un kilojoule vaut :", "Le préfixe kilo signifie mille.", R`$1\,000\ \mathrm{J}$`, R`$100\ \mathrm{J}$`, R`$10\ \mathrm{J}$`],
  ]),
  qcms("chaine", [
    ["Dans une chaîne d'énergie, le convertisseur s'écrit :", "Les flèches indiquent les formes d'énergie.", "dans un ovale", "sur une flèche", "en dehors du schéma"],
    ["La flèche qui arrive sur le convertisseur indique :", "Elle est dirigée vers le convertisseur.", "l'énergie reçue", "l'énergie fournie", "l'énergie perdue"],
    ["L'énergie perdue par un appareil est presque toujours :", "L'appareil chauffe.", "thermique", "nucléaire", "chimique"],
  ]),
  vfs("sources", [
    ["Le charbon, le pétrole et le gaz naturel sont des énergies fossiles.", true, "ils se sont formés en millions d'années."],
    ["Le bois est renouvelable si l'on replante des arbres.", true, "la forêt se reconstitue en quelques dizaines d'années."],
    ["L'uranium est une source renouvelable.", false, "ses réserves sont limitées."],
  ]),
  vfs("economiser", [
    ["Baisser le chauffage économise de l'énergie.", true, "c'est l'un des gestes les plus efficaces."],
    ["Brûler du pétrole rejette du dioxyde de carbone.", true, "ce gaz réchauffe le climat."],
    ["Un appareil de grande puissance utilise moins d'énergie chaque seconde.", false, "il en utilise davantage."],
  ]),
];

const exercices = [
  exo(1, () => { const [c, a, b] = choix(CONV); return {
    titre: "Une chaîne d'énergie",
    enonce: `On étudie le convertisseur suivant : ${c}.`,
    questions: [
      q("Forme d'énergie reçue :", qcmMelange(a, ...FORMES.filter((x) => x !== a).slice(0, 3)), "chaine", `L'énergie reçue est ${a}.`),
      q("Forme d'énergie utile fournie :", qcmMelange(b, ...FORMES.filter((x) => x !== b).slice(0, 3)), "chaine", `L'énergie utile est ${b}.`),
    ] }; }),
  exo(2, () => { const a = entier(7, 12) * 100, b = entier(2, 5) * 100, c = entier(1, 4) * 100, d = entier(8, 25) * 100; return {
    titre: "L'énergie du petit-déjeuner",
    enonce: `Un bol de céréales apporte ${v(a, U.kJ)}, un jus de fruits ${v(b, U.kJ)} et un yaourt ${v(c, U.kJ)}. Une sortie à vélo demande ${v(d, U.kJ)}.`,
    questions: [
      q("Énergie apportée par le petit-déjeuner :", rep(a + b + c, U.kJ, { rel: 0.005 }), "unite", R`$${f(a)} + ${b} + ${c} = ${f(a + b + c)}\ \mathrm{kJ}$.`),
      q("Cette énergie, en joules :", rep(1000 * (a + b + c), U.J, { rel: 0.005 }), "unite", R`$${f(a + b + c)} \times 1\,000 = ${f(1000 * (a + b + c))}\ \mathrm{J}$.`),
      q("Le petit-déjeuner apporte-t-il assez d'énergie pour la sortie ?", qcmMelange(a + b + c >= d ? "oui" : "non", a + b + c >= d ? "non" : "oui"), "unite", R`On compare $${f(a + b + c)}$ et $${f(d)}$.`),
      q("Dans les aliments, l'énergie est sous forme :", qcmMelange("chimique", "électrique", "lumineuse"), "formes", "Le corps la convertit en mouvement et en chaleur."),
    ] }; }),
  exo(3, () => ({
    titre: "La lampe à dynamo",
    enonce: "On tourne la manivelle d'une lampe à dynamo. La dynamo alimente une lampe, sans pile.",
    questions: [
      q("La manivelle qui tourne possède de l'énergie :", qcmMelange("cinétique", "chimique", "lumineuse"), "formes", "Elle est en mouvement."),
      q("La dynamo convertit l'énergie cinétique en énergie :", qcmMelange("électrique", "chimique", "nucléaire"), "convertir", "Elle alimente ensuite la lampe."),
      q("L'énergie utile fournie par la lampe est :", qcmMelange("lumineuse", "thermique", "cinétique"), "convertir", "La lampe sert à éclairer."),
      q("L'énergie de la personne vient :", qcmMelange("de ses aliments", "de la lampe", "de la dynamo"), "formes", "C'est l'énergie chimique des aliments."),
    ] })),
  exo(4, () => { const n = entier(4, 12), a = choix([40, 60, 75]), b = choix([5, 8, 10]); return {
    titre: "Changer les lampes",
    enonce: `Une maison a $${n}$ lampes de ${v(a, U.W)}. On les remplace par des lampes DEL de ${v(b, U.W)}.`,
    questions: [
      q("Énergie utilisée chaque seconde par toutes les anciennes lampes :", rep(n * a, U.J), "comparer", R`$${n} \times ${a} = ${n * a}\ \mathrm{J}$.`),
      q("Énergie utilisée chaque seconde par toutes les lampes DEL :", rep(n * b, U.J), "comparer", R`$${n} \times ${b} = ${n * b}\ \mathrm{J}$.`),
      q("Énergie économisée chaque seconde :", rep(n * (a - b), U.J), "economiser", R`$${n * a} - ${n * b} = ${n * (a - b)}\ \mathrm{J}$.`),
      q("Énergie économisée en une minute, en kilojoules :", rep((n * (a - b) * 60) / 1000, U.kJ), "economiser", R`$${n * (a - b)} \times 60 = ${f(n * (a - b) * 60)}\ \mathrm{J}$, soit ${v((n * (a - b) * 60) / 1000, U.kJ)}.`),
    ] }; }),
  exo(5, () => { const L = choix([100, 150, 200]), g = 2.7, j = entier(3, 9) * 10; return {
    titre: "L'électricité d'une île",
    enonce: `Une île produit son électricité avec un groupe électrogène qui brûle ${v(L, U.L)} de gazole par jour. Un litre de gazole rejette ${v(g, U.kg)} de dioxyde de carbone. On installe des éoliennes : le groupe ne sert plus que $${j}$ jours par an.`,
    questions: [
      q("Le gazole est une source :", qcmMelange("non renouvelable", "renouvelable"), "sources", "Il vient du pétrole, une énergie fossile."),
      q("Masse de dioxyde de carbone rejetée en un jour :", rep(L * g, U.kg), "economiser", R`$${L} \times 2{,}7 = ${f(L * g)}\ \mathrm{kg}$.`),
      q("Nombre de jours sans groupe électrogène, sur $365$ :", rep(365 - j, "", { rel: 0.002 }), "economiser", R`$365 - ${j} = ${365 - j}$.`),
      q("Masse de dioxyde de carbone évitée en un an, en tonnes :", rep(((365 - j) * L * g) / 1000, U.t), "economiser", R`$${365 - j} \times ${f(L * g)} = ${f((365 - j) * L * g)}\ \mathrm{kg}$, puis on divise par $1\,000$.`),
      q("Une éolienne convertit l'énergie :", qcmMelange("cinétique en énergie électrique", "électrique en énergie cinétique", "chimique en énergie électrique"), "convertir", "Elle reçoit l'énergie du vent."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
