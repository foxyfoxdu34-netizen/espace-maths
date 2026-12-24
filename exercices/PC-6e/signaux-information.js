// Banque d'exercices interactifs : physique-chimie 6e, Les signaux pour transmettre une information.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  signal: cours("Qu'est-ce qu'un signal ?", "1. Qu'est-ce qu'un signal ?"),
  types: cours("Différents types de signaux", "2. Différents types de signaux"),
  code: cours("Comprendre un signal : le code", "3. Comprendre un signal"),
  loin: cours("Transmettre loin", "5. Transmettre loin"),
  analyser: fiche("Analyser une transmission", "Analyser une transmission"),
  decoder: fiche("Décoder un message", "Décoder un message"),
  orage: fiche("Calculer la distance d'un orage", "Calculer la distance d'un orage"),
};
// [situation, émetteur, récepteur, nature, information]
const TRANS = [["Un feu tricolore passe au rouge devant une voiture", "le feu", "l'œil du conducteur", "lumineux", "il faut s'arrêter"], ["La sonnerie du collège retentit", "la sonnerie", "l'oreille des élèves", "sonore", "le cours commence ou se termine"], ["Un phare éclaire la mer devant un bateau", "le phare", "l'œil du marin", "lumineux", "la côte est proche"], ["Un détecteur de fumée sonne la nuit", "le détecteur", "l'oreille des habitants", "sonore", "il y a peut-être un feu"], ["Une box envoie le Wi-Fi à un ordinateur", "la box", "l'antenne de l'ordinateur", "radio", "le contenu d'une page Internet"]];
const CODE = { "00": "tout va bien", "01": "obstacle", "10": "eau", "11": "personne trouvée" };

const automatismes = [
  tri("types", (x) => `${x} : c'est un signal`, { lumineux: ["Un feu tricolore", "Le voyant de charge d'un téléphone", "Un phare"], sonore: ["Une sirène", "Une sonnerie", "Un coup de sifflet"], électrique: ["Un signal dans un câble en cuivre"], radio: ["Le Wi-Fi", "Le signal d'un satellite GPS"] }),
  () => { const t = choix(TRANS); return q(`${t[0]}. L'émetteur est :`, qcmMelange(t[1], t[2]), "analyser", `L'émetteur envoie le signal : c'est ${t[1]}.`); },
  () => { const t = choix(TRANS); return q(`${t[0]}. Le récepteur est :`, qcmMelange(t[2], t[1]), "analyser", `Le récepteur reçoit le signal : c'est ${t[2]}.`); },
  () => { const t = entier(2, 9); return q(`On compte ${v(t, U.s)} entre l'éclair et le tonnerre. Le son parcourt ${v(340, U.m)} par seconde. À quelle distance est l'orage ?`, rep(340 * t, U.m), "orage", R`$${t} \times 340 = ${f(340 * t)}\ \mathrm{m}$.`); },
  () => { const k = choix(Object.keys(CODE)); return q(R`Code : $00$ tout va bien ; $01$ obstacle ; $10$ eau ; $11$ personne trouvée. Que signifie $${k}$ ?`, qcmMelange(CODE[k], ...Object.values(CODE)), "decoder", R`Le code $${k}$ signifie « ${CODE[k]} ».`); },
  () => { const n = entier(1, 4); return q(`Combien de messages différents peut-on former avec ${n} bit${n > 1 ? "s" : ""} (des 0 et des 1) ?`, rep(2 ** n, "", { abs: 0.1 }), "code", n === 1 ? "Deux messages : 0 ou 1." : R`$${Array(n).fill(2).join(R` \times `)} = ${2 ** n}$.`); },
  qcms("signal", [
    ["Un signal sert à transporter :", "Par exemple « arrête-toi » ou « attention ».", "une information", "une masse", "un volume"],
    ["Celui qui envoie le signal s'appelle :", "Celui qui le reçoit est le récepteur.", "l'émetteur", "le récepteur", "le code"],
  ]),
  qcms("loin", [
    ["Dans une fibre optique, le signal est :", "La fibre guide la lumière.", "lumineux", "sonore", "électrique"],
    ["Entre les continents, Internet passe surtout par :", "Ils sont posés au fond des mers.", "des câbles sous-marins", "des pigeons voyageurs", "des haut-parleurs"],
    ["Pour recevoir le GPS, un téléphone capte des signaux :", "Ils viennent de satellites.", "radio", "sonores", "chimiques"],
  ]),
  vfs("code", [
    ["L'émetteur et le récepteur doivent connaître le même code.", true, "sinon, le récepteur ne comprend pas l'information."],
    ["Les ordinateurs utilisent un code avec dix signes.", false, "ils utilisent deux signes : 0 et 1."],
  ]),
  vfs("orage", [
    ["La lumière va beaucoup plus vite que le son.", true, "on voit l'éclair avant d'entendre le tonnerre."],
    ["Si la durée entre l'éclair et le tonnerre augmente, l'orage se rapproche.", false, "il s'éloigne."],
  ]),
];

const exercices = [
  exo(1, () => { const t = choix(TRANS); return {
    titre: "Analyser un signal",
    enonce: `${t[0]}.`,
    questions: [
      q("L'émetteur est :", qcmMelange(t[1], t[2]), "analyser", `C'est ${t[1]} qui envoie le signal.`),
      q("Le signal est :", qcmMelange(t[3], "lumineux", "sonore", "radio"), "types", `C'est un signal ${t[3]}.`),
      q("L'information transmise est :", qcmMelange(t[4], ...TRANS.map((x) => x[4]).filter((x) => x !== t[4]).slice(0, 2)), "signal", `Information : ${t[4]}.`),
    ] }; }),
  exo(2, () => { const a = entier(2, 9); let b = entier(2, 9); if (b === a) b = a + 1; return {
    titre: "L'orage se déplace",
    enonce: `On compte ${v(a, U.s)} entre l'éclair et le tonnerre. Dix minutes plus tard, on compte ${v(b, U.s)}. Le son parcourt ${v(340, U.m)} par seconde.`,
    questions: [
      q("Distance de l'orage au début :", rep(340 * a, U.m), "orage", R`$${a} \times 340 = ${f(340 * a)}\ \mathrm{m}$.`),
      q("Distance dix minutes plus tard :", rep(340 * b, U.m), "orage", R`$${b} \times 340 = ${f(340 * b)}\ \mathrm{m}$.`),
      q("L'orage :", qcmMelange(b > a ? "s'éloigne" : "se rapproche", b > a ? "se rapproche" : "s'éloigne"), "orage", "On compare les deux distances."),
    ] }; }),
  exo(3, () => { const K = Object.keys(CODE), m = [choix(K), choix(K), choix(K)], t = m.map((k) => CODE[k]), faux = [[t[1], t[0], t[2]], [t[2], t[1], t[0]], [CODE[K[(K.indexOf(m[0]) + 1) % 4]], t[1], t[2]], [t[0], t[1], CODE[K[(K.indexOf(m[2]) + 1) % 4]]]]; return {
    titre: "Le robot explorateur",
    enonce: R`Un robot envoie des messages par un câble en cuivre. Son code : $00$ tout va bien ; $01$ obstacle ; $10$ eau ; $11$ personne trouvée. Il envoie : $${m.join(R`\ `)}$.`,
    questions: [
      q("Le signal dans le câble est :", qcmMelange("électrique", "sonore", "lumineux"), "types", "Le cuivre conduit l'électricité."),
      q("Le message signifie :", qcmMelange(...new Set([t.join(", "), ...faux.map((x) => x.join(", "))])), "decoder", `On traduit groupe par groupe : ${t.join(", ")}.`),
      q("Nombre de bits envoyés :", rep(6, "", { abs: 0.1 }), "code", R`$3 \times 2 = 6$ bits.`),
      q("Avec un groupe de 3 bits, nombre de messages possibles :", rep(8, "", { abs: 0.1 }), "code", R`$2 \times 2 \times 2 = 8$.`),
    ] }; }),
  exo(4, () => { const d = choix([170, 340, 510, 680]), t = d / 340; return {
    titre: "Le départ de la course",
    enonce: `Un pistolet donne le départ avec un bruit et un petit nuage de fumée. Un juge est à ${v(d, U.m)}. Le son parcourt ${v(340, U.m)} par seconde.`,
    questions: [
      q("Le signal le plus rapide est :", qcmMelange("la lumière qui montre la fumée", "le bruit"), "orage", "La lumière arrive presque instantanément."),
      q("Durée mise par le bruit pour arriver au juge :", rep(t, U.s), "orage", R`$${d} \div 340 = ${f(t)}\ \mathrm{s}$.`),
      q("S'il déclenche son chronomètre au bruit, il le fait :", qcmMelange("trop tard", "trop tôt", "au bon moment"), "orage", "La course a déjà commencé."),
      q("Le temps mesuré est alors :", qcmMelange("trop court", "trop long"), "orage", "Il manque le début de la course."),
    ] }; }),
  exo(5, () => { const n = choix([2, 3, 4]), s = choix([2, 3, 5]), u = entier(1, 2 ** n - 1); return {
    titre: "Un code avec des lampes",
    enonce: `Deux amis communiquent avec ${n} lampes, chacune allumée (1) ou éteinte (0). Ils ont déjà choisi un sens pour ${u} code${u > 1 ? "s" : ""}.`,
    questions: [
      q("Le signal utilisé est :", qcmMelange("lumineux", "sonore", "radio"), "types", "On le reçoit avec les yeux."),
      q("Nombre de codes différents possibles :", rep(2 ** n, "", { abs: 0.1 }), "code", R`$${Array(n).fill(2).join(R` \times `)} = ${2 ** n}$.`),
      q("Nombre de codes encore libres :", rep(2 ** n - u, "", { abs: 0.1 }), "code", R`$${2 ** n} - ${u} = ${2 ** n - u}$.`),
      q(`Ils envoient un code toutes les ${v(s, U.s)}. Nombre de codes envoyés en une minute :`, rep(60 / s), "decoder", R`$60 \div ${s} = ${60 / s}$ codes.`),
      q("Si l'un des deux perd la liste des codes, il :", qcmMelange("voit le signal sans le comprendre", "ne voit plus le signal", "comprend quand même"), "code", "Il faut connaître le code pour obtenir l'information."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
