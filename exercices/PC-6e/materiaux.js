// Banque d'exercices interactifs : physique-chimie 6e, Les matériaux et leurs propriétés.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  origine: cours("Matériaux naturels et fabriqués", "1. Matériaux naturels"),
  electricite: cours("Conduire l'électricité", "2. Conduire l'électricité"),
  chaleur: cours("Conduire la chaleur", "3. Conduire la chaleur"),
  aimant: cours("Être attiré par un aimant", "4. Être attiré par un aimant"),
  dechets: cours("Trier pour protéger la nature", "5. Trier pour protéger la nature"),
  tester: fiche("Tester la conduction électrique", "Tester si un matériau conduit"),
  trier: fiche("Trier des matériaux", "Trier des matériaux"),
  juste: fiche("Faire une expérience juste", "Faire une expérience juste"),
};
const CONDUCTEURS = ["un clou en fer", "une cuillère en acier", "un fil de cuivre", "une feuille d'aluminium", "une bague en or"];
const ISOLANTS = ["une règle en plastique", "un bouchon en liège", "une vitre", "une gomme", "une cuillère en bois sec"];

const automatismes = [
  tri("origine", (x) => `${x} : ce matériau est :`, { naturel: ["Le bois", "La pierre", "La laine", "Le coton", "L'argile"], fabriqué: ["Le plastique", "Le verre", "L'acier", "Le béton", "Le papier"] }),
  tri("electricite", (x) => `Pour l'électricité, ${x} est :`, { conducteur: CONDUCTEURS, isolant: ISOLANTS }, (x, c) => (c === "conducteur" ? "C'est un métal : le courant passe." : "Ce n'est pas un métal : le courant ne passe pas.")),
  tri("aimant", (x) => `On approche un aimant : ${x} est…`, { attiré: ["un clou en fer", "une boîte de conserve en acier", "un trombone en acier"], "non attiré": ["une canette en aluminium", "un fil de cuivre", "une règle en plastique", "une bague en or", "un crayon en bois"] }, (x, c) => (c === "attiré" ? "Cet objet contient du fer." : "Cet objet ne contient pas de fer.")),
  tri("chaleur", (x) => `Pour la chaleur, ${x} est un bon :`, { conducteur: ["le cuivre", "l'aluminium", "le fer"], isolant: ["le bois", "la laine", "le polystyrène", "l'air immobile"] }, (x, c) => (c === "conducteur" ? "Les métaux conduisent bien la chaleur." : "La chaleur le traverse très lentement.")),
  () => { const a = entier(70, 90), b = entier(8, 35); return q(`De l'eau à ${v(a, U.C)} est versée dans un gobelet. Après ${v(10, U.min)}, elle est à ${v(a - b, U.C)}. De combien de degrés a-t-elle refroidi ?`, rep(b, U.C), "juste", R`$${a} - ${a - b} = ${b}\ \mathrm{^\circ C}$.`); },
  () => { const t = entier(4, 9) * 100, a = entier(5, 15) * 10, b = entier(2, 5) * 10; return q(`Sur ${v(t, U.kg)} de déchets, un aimant retire ${v(a, U.kg)} d'acier et une machine ${v(b, U.kg)} d'aluminium. Quelle masse reste-t-il ?`, rep(t - a - b, U.kg, { rel: 0.005 }), "trier", R`$${t} - ${a} - ${b} = ${t - a - b}\ \mathrm{kg}$.`); },
  qcms("tester", [
    ["On place un objet dans un circuit avec une pile et une lampe. La lampe brille. L'objet est :", "Le courant traverse l'objet.", "conducteur", "isolant", "un aimant"],
    ["Avant de tester des matériaux, il faut vérifier que :", "Sinon, on croirait que tout est isolant.", "la lampe et la pile fonctionnent", "l'objet est lourd", "la pièce est sombre"],
    ["La lampe ne brille pas quand on place une gomme dans le circuit. La gomme est :", "Le courant ne passe pas.", "un isolant électrique", "un conducteur électrique", "un métal"],
  ]),
  qcms("dechets", [
    ["Quel déchet se décompose le plus vite dans la nature ?", "Il disparaît en quelques mois.", "un mouchoir en papier", "une canette en aluminium", "une bouteille en plastique", "une bouteille en verre"],
    ["Les minuscules morceaux de plastique s'appellent :", "Les animaux peuvent les avaler.", "des microplastiques", "des métaux", "des fibres naturelles"],
    ["Transformer un déchet en une nouvelle matière utile, c'est :", "On trie pour pouvoir recycler.", "recycler", "décomposer", "conduire"],
  ]),
  vfs("aimant", [
    ["Tous les métaux sont attirés par un aimant.", false, "l'aluminium, le cuivre et l'or ne le sont pas."],
    ["L'acier est attiré par un aimant, car il contient du fer.", true, "l'aimant attire le fer."],
  ]),
  vfs("electricite", [
    ["Tous les métaux conduisent l'électricité.", true, "c'est une propriété commune à tous les métaux."],
    ["La gaine en plastique d'un câble nous protège.", true, "le plastique est isolant."],
    ["Le verre laisse passer le courant.", false, "c'est un isolant."],
  ]),
];

const exercices = [
  exo(1, () => { const [n, c, a] = choix([["un clou en fer", true, true], ["une règle en plastique", false, false], ["un fil de cuivre", true, false], ["une boîte en acier", true, true], ["un bâton en bois sec", false, false]]); return {
    titre: "Deux tests",
    enonce: `On teste ${n} avec un circuit (pile et lampe), puis avec un aimant.`,
    questions: [
      q("Dans le circuit, la lampe :", qcmMelange(c ? "brille" : "ne brille pas", c ? "ne brille pas" : "brille"), "tester", c ? "C'est un métal, donc un conducteur." : "Ce matériau est isolant."),
      q("L'objet est-il attiré par l'aimant ?", qcmMelange(a ? "oui" : "non", a ? "non" : "oui"), "aimant", a ? "Il contient du fer." : "Il ne contient pas de fer."),
    ] }; }),
  exo(2, () => { const a = entier(75, 90), b = entier(25, 35), c = entier(6, 14); return {
    titre: "Le meilleur gobelet",
    enonce: `On verse la même quantité d'eau à ${v(a, U.C)} dans un gobelet en métal et dans un gobelet en polystyrène. Après ${v(15, U.min)}, l'eau est à ${v(a - b, U.C)} dans le métal et à ${v(a - c, U.C)} dans le polystyrène.`,
    questions: [
      q("Baisse de température dans le gobelet en métal :", rep(b, U.C), "juste", R`$${a} - ${a - b} = ${b}\ \mathrm{^\circ C}$.`),
      q("Baisse de température dans le gobelet en polystyrène :", rep(c, U.C), "juste", R`$${a} - ${a - c} = ${c}\ \mathrm{^\circ C}$.`),
      q("Le meilleur isolant thermique est :", qcmMelange("le polystyrène", "le métal"), "chaleur", "L'eau y refroidit le moins."),
    ] }; }),
  exo(3, () => { const [b, m, o] = choix([["le manche d'une casserole", "le bois", "ne pas se brûler"], ["le fond d'une poêle", "l'aluminium", "chauffer vite les aliments"], ["la doublure d'un manteau", "la laine", "garder la chaleur du corps"]]), iso = m !== "l'aluminium"; return {
    titre: "Un matériau pour un usage",
    enonce: `Pour ${b}, on utilise souvent ${m}. Le but est de ${o}.`,
    questions: [
      q("La propriété utile de ce matériau est d'être :", qcmMelange(iso ? "isolant thermique" : "conducteur thermique", iso ? "conducteur thermique" : "isolant thermique", "attiré par un aimant"), "chaleur", iso ? "Il laisse passer la chaleur très lentement." : "Il laisse passer rapidement la chaleur."),
      q("Ce matériau conduit-il l'électricité (s'il est sec) ?", qcmMelange(iso ? "non" : "oui", iso ? "oui" : "non"), "electricite", iso ? "Ce n'est pas un métal." : "C'est un métal."),
      q("Est-il attiré par un aimant ?", qcmMelange("non", "oui"), "aimant", "Il ne contient pas de fer."),
    ] }; }),
  exo(4, () => { const f = entier(10, 20) * 10, a = entier(4, 9) * 10, p = entier(12, 25) * 10; return {
    titre: "Le centre de tri",
    enonce: `Un tapis transporte ${v(f + a + p, U.kg)} de déchets : boîtes en acier, canettes en aluminium et bouteilles en plastique. L'aimant retire ${v(f, U.kg)}. Une machine qui repère les métaux retire ensuite ${v(a, U.kg)}.`,
    questions: [
      q("L'aimant retire :", qcmMelange("les boîtes en acier", "les canettes en aluminium", "les bouteilles en plastique"), "aimant", "L'acier contient du fer."),
      q("Masse des métaux retirés en tout :", rep(f + a, U.kg, { rel: 0.005 }), "trier", R`$${f} + ${a} = ${f + a}\ \mathrm{kg}$.`),
      q("Masse de plastique restante :", rep(p, U.kg, { rel: 0.005 }), "trier", R`$${f + a + p} - ${f + a} = ${p}\ \mathrm{kg}$.`),
      q("Pourquoi trier ces déchets ?", qcmMelange("pour les recycler", "pour les rendre plus lourds", "pour qu'ils se décomposent plus vite"), "dechets", "Chaque matériau trié peut servir à fabriquer de nouveaux objets."),
    ] }; }),
  exo(5, () => { const [x, y, z] = choix([[0, 1, 2], [2, 0, 1], [1, 2, 0], [0, 2, 1]]), M = ["le fer", "le cuivre", "le bois"], O = ["la lampe brille et l'aimant attire", "la lampe brille, mais l'aimant n'attire pas", "la lampe ne brille pas et l'aimant n'attire pas"], a = (k) => qcmMelange(M[k], ...M); return {
    titre: "Trois échantillons peints",
    enonce: `Trois barres peintes sont en fer, en cuivre et en bois. On gratte la peinture aux deux bouts, puis on fait deux tests : le circuit avec une lampe, et l'aimant. Barre A : ${O[x]}. Barre B : ${O[y]}. Barre C : ${O[z]}.`,
    questions: [
      q("La matière de la barre A est :", a(x), "trier", `Résultat : ${O[x]}. C'est ${M[x]}.`),
      q("La matière de la barre B est :", a(y), "trier", `Résultat : ${O[y]}. C'est ${M[y]}.`),
      q("La matière de la barre C est :", a(z), "trier", `Résultat : ${O[z]}. C'est ${M[z]}.`),
      q("Quel test sépare le fer du cuivre ?", qcmMelange("l'aimant", "le circuit avec la lampe"), "aimant", "Les deux métaux conduisent le courant, mais seul le fer est attiré."),
      q("Pourquoi gratter la peinture avant le test électrique ?", qcmMelange("la peinture est isolante", "la peinture est lourde", "la peinture attire l'aimant"), "tester", "La peinture empêcherait le courant de passer."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
