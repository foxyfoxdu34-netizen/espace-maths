// Banque d'exercices interactifs : physique-chimie 6e, Les formes d'énergie et leurs conversions.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  stocker: cours("Stocker ou transférer", "2. Stocker ou transférer"),
  convertir: cours("Convertir l'énergie", "3. Convertir l'énergie"),
  perdue: cours("L'énergie perdue", "5. L'énergie perdue"),
  formes: fiche("Reconnaître une forme d'énergie", "Reconnaître une forme d'énergie"),
  chaine: fiche("Construire une chaîne d'énergie", "Construire une chaîne d'énergie"),
  calculer: fiche("Calculer une énergie perdue", "Calculer une énergie perdue"),
};
// [convertisseur, forme reçue, forme utile]
const CONV = [["une lampe", "électrique", "lumineuse"], ["un moteur électrique", "électrique", "cinétique"], ["un radiateur électrique", "électrique", "thermique"], ["un panneau photovoltaïque", "lumineuse", "électrique"], ["une éolienne", "cinétique", "électrique"], ["un moteur à essence", "chimique", "cinétique"], ["une pile", "chimique", "électrique"], ["une bougie qui éclaire", "chimique", "lumineuse"]];
const FORMES = ["électrique", "lumineuse", "cinétique", "thermique", "chimique"];
const autres = (x) => FORMES.filter((y) => y !== x).slice(0, 3);

const automatismes = [
  tri("formes", (x) => `${x} possède surtout de l'énergie :`, { cinétique: ["Le vent", "Un ballon qui roule"], "de pesanteur": ["L'eau retenue en haut d'un barrage", "Une skieuse arrêtée en haut de la piste", "Un pot de fleurs sur un balcon"], chimique: ["Une pile neuve", "Une barre chocolatée", "L'essence"], thermique: ["Une bouillotte brûlante"], nucléaire: ["L'uranium"] }),
  () => { const [c, a, b] = choix(CONV); return q(`On étudie ${c}. L'énergie reçue est sous forme :`, qcmMelange(a, ...autres(a)), "convertir", `Conversion : énergie ${a} vers énergie ${b}.`); },
  () => { const [c, a, b] = choix(CONV); return q(`On étudie ${c}. L'énergie utile fournie est sous forme :`, qcmMelange(b, ...autres(b)), "convertir", `Conversion : énergie ${a} vers énergie ${b}.`); },
  () => { const r = entier(4, 20) * 10, p = entier(1, 3) * 10; return q(`Un appareil reçoit ${v(r, U.J)} et fournit ${v(r - p, U.J)} d'énergie utile. Quelle énergie est perdue ?`, rep(p, U.J), "calculer", R`$${r} - ${r - p} = ${p}\ \mathrm{J}$.`); },
  () => { const u = entier(3, 9) * 10, p = entier(1, 9) * 5; return q(`Un moteur fournit ${v(u, U.J)} d'énergie utile et perd ${v(p, U.J)}. Quelle énergie a-t-il reçue ?`, rep(u + p, U.J), "calculer", R`$${u} + ${p} = ${u + p}\ \mathrm{J}$.`); },
  tri("stocker", (x) => `L'énergie ${x} peut-elle être stockée telle quelle ?`, { oui: ["chimique", "de pesanteur", "nucléaire", "thermique"], "non, elle sert à transférer": ["électrique", "lumineuse"] }, (x, c) => (c === "oui" ? "On peut la garder pour l'utiliser plus tard." : "Elle transporte l'énergie d'un endroit à un autre.")),
  qcms("chaine", [
    ["Dans une chaîne d'énergie, le convertisseur est écrit :", "Les flèches portent les formes d'énergie.", "dans un ovale", "sur une flèche", "en dehors du schéma"],
    ["La flèche qui arrive vers le convertisseur représente :", "Elle entre dans l'ovale.", "l'énergie reçue", "l'énergie utile", "l'énergie perdue"],
  ]),
  qcms("convertir", [
    ["Quand une balle tombe, son énergie de pesanteur est convertie en énergie :", "La balle va de plus en plus vite.", "cinétique", "chimique", "nucléaire"],
    ["L'appareil qui convertit l'énergie lumineuse en énergie électrique est :", "On en pose sur les toits.", "le panneau photovoltaïque", "la lampe", "le moteur"],
  ]),
  vfs("perdue", [
    ["L'énergie perdue par un appareil disparaît.", false, "elle chauffe l'appareil et l'air autour."],
    ["Un ordinateur qui chauffe perd de l'énergie sous forme thermique.", true, "ce n'est pas le but de l'appareil."],
  ]),
  vfs("formes", [
    ["Un avion en vol possède de l'énergie cinétique et de l'énergie de pesanteur.", true, "il avance et il est en hauteur."],
    ["Un aliment contient de l'énergie chimique.", true, "notre corps l'utilise pour bouger et rester chaud."],
  ]),
];

const exercices = [
  exo(1, () => { const [c, a, b] = choix(CONV); return {
    titre: "Une chaîne d'énergie",
    enonce: `On étudie le convertisseur suivant : ${c}.`,
    questions: [
      q("Forme d'énergie reçue :", qcmMelange(a, ...autres(a)), "chaine", `L'énergie reçue est ${a}.`),
      q("Forme d'énergie utile :", qcmMelange(b, ...autres(b)), "chaine", `L'énergie utile est ${b}.`),
    ] }; }),
  exo(2, () => { const [x, y] = choix([["Un enfant en haut d'un toboggan", "glisse"], ["Une pomme accrochée à une branche", "tombe"], ["Une skieuse en haut d'une piste", "descend"]]); return {
    titre: "En haut, puis en bas",
    enonce: `${x} est immobile, puis ${y}.`,
    questions: [
      q("Forme d'énergie possédée en haut :", qcmMelange("de pesanteur", "cinétique", "nucléaire"), "formes", "L'objet est en hauteur et immobile."),
      q("Forme d'énergie qui augmente pendant la descente :", qcmMelange("cinétique", "de pesanteur", "chimique"), "formes", "La vitesse augmente."),
      q("La conversion est :", qcmMelange("de pesanteur vers cinétique", "cinétique vers de pesanteur", "chimique vers électrique"), "convertir", "En descendant, l'énergie de pesanteur devient de l'énergie cinétique."),
    ] }; }),
  exo(3, () => { const u = entier(6, 9) * 10, p = 100 - u, k = entier(3, 9); return {
    titre: "Le barrage",
    enonce: `L'eau d'un barrage tombe et fait tourner un alternateur. Pour ${v(100, U.J)} d'énergie reçue, l'alternateur fournit ${v(u, U.J)} d'énergie électrique.`,
    questions: [
      q("L'eau retenue en haut possède de l'énergie :", qcmMelange("de pesanteur", "électrique", "lumineuse"), "formes", "L'eau est en hauteur."),
      q("L'alternateur convertit de l'énergie :", qcmMelange("cinétique en électrique", "électrique en cinétique", "chimique en lumineuse"), "convertir", "Il est entraîné par un mouvement et fournit de l'électricité."),
      q(R`Énergie perdue pour $100\ \mathrm{J}$ reçus :`, rep(p, U.J), "calculer", R`$100 - ${u} = ${p}\ \mathrm{J}$.`),
      q(`Énergie électrique fournie pour ${v(100 * k, U.J)} reçus :`, rep(u * k, U.J), "calculer", R`$${k} \times ${u} = ${u * k}\ \mathrm{J}$.`),
    ] }; }),
  exo(4, () => { const k = entier(2, 5), l = 100 * k, e = 20 * k, m = 15 * k; return {
    titre: "La voiture solaire",
    enonce: `Le panneau d'une petite voiture reçoit ${v(l, U.J)} de lumière et fournit ${v(e, U.J)} d'énergie électrique à un moteur. Le moteur fournit ${v(m, U.J)} d'énergie cinétique.`,
    questions: [
      q("Énergie perdue dans le panneau :", rep(l - e, U.J), "calculer", R`$${l} - ${e} = ${l - e}\ \mathrm{J}$.`),
      q("Énergie perdue dans le moteur :", rep(e - m, U.J), "calculer", R`$${e} - ${m} = ${e - m}\ \mathrm{J}$.`),
      q("Énergie perdue en tout :", rep(l - m, U.J), "calculer", R`$${l - e} + ${e - m} = ${l - m}\ \mathrm{J}$.`),
      q("Cette énergie est perdue sous forme :", qcmMelange("thermique", "nucléaire", "de pesanteur"), "perdue", "Le panneau et le moteur chauffent."),
    ] }; }),
  exo(5, () => { const a = choix([40, 60, 75]), b = choix([6, 8, 10]), l = 3, t = choix([10, 20, 60]); return {
    titre: "Deux lampes comparées",
    enonce: `Chaque seconde, une ancienne lampe reçoit ${v(a, U.J)} et une lampe DEL reçoit ${v(b, U.J)}. Toutes les deux fournissent ${v(l, U.J)} de lumière.`,
    questions: [
      q("Énergie perdue chaque seconde par l'ancienne lampe :", rep(a - l, U.J), "calculer", R`$${a} - ${l} = ${a - l}\ \mathrm{J}$.`),
      q("Énergie perdue chaque seconde par la DEL :", rep(b - l, U.J), "calculer", R`$${b} - ${l} = ${b - l}\ \mathrm{J}$.`),
      q("Énergie économisée chaque seconde avec la DEL :", rep(a - b, U.J), "perdue", R`$${a} - ${b} = ${a - b}\ \mathrm{J}$.`),
      q(`Énergie économisée en ${v(t, U.s)} :`, rep(t * (a - b), U.J), "perdue", R`$${t} \times ${a - b} = ${f(t * (a - b))}\ \mathrm{J}$.`),
      q("Au toucher, la lampe la plus chaude est :", qcmMelange("l'ancienne lampe", "la lampe DEL"), "perdue", "Elle perd beaucoup plus d'énergie thermique."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
