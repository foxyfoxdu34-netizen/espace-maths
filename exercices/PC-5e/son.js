// Banque d'exercices interactifs : physique-chimie 5e, Produire et entendre un son.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  produire: cours("Produire un son", "1. Produire un son"),
  milieu: cours("Le son a besoin d'un milieu matériel", "2. Le son a besoin d'un milieu matériel"),
  transmission: fiche("Décrire la transmission d'un son", "Décrire la transmission d'un son"),
  frequence: fiche("Classer un son selon sa fréquence", "Classer un son selon sa fréquence"),
  grave: cours("Son grave, son aigu, son fort", "4. Son grave, son aigu, son fort"),
  orage: fiche("Estimer la distance d'un orage", "Estimer la distance d'un orage"),
  oreilles: cours("La vitesse du son et la protection des oreilles", "5. La vitesse du son et la protection des oreilles"),
};
const CL = ["infrason", "son audible", "ultrason"];
const FREQ = [[2, 5, 8, 12, 15], [50, 110, 262, 440, 1000, 4000, 12000], [25000, 30000, 40000, 60000]];

const automatismes = [
  () => { const k = entier(0, 2), F = choix(FREQ[k]); return q(`Un son a une fréquence de ${v(F, U.Hz)}. Pour l'être humain, c'est un :`, qcmMelange(CL[k], ...CL), "frequence", R`L'oreille entend les sons de $20\ \mathrm{Hz}$ à $20\,000\ \mathrm{Hz}$ environ.`); },
  () => { const x = choix([0.5, 1.5, 3, 12, 25, 40]); return q(`Convertis ${v(x, U.kHz)} en hertz.`, rep(1000 * x, U.Hz), "frequence", R`$${f(x)} \times 1\,000 = ${f(1000 * x)}\ \mathrm{Hz}$.`); },
  () => { const t = entier(2, 15); return q(`On entend le tonnerre ${v(t, U.s)} après l'éclair. Le son parcourt ${v(340, U.m)} chaque seconde. À quelle distance est l'orage ?`, rep(340 * t, U.m), "orage", R`$340 \times ${t} = ${f(340 * t)}\ \mathrm{m}$.`); },
  () => { const t = entier(2, 12); return q(`Le son parcourt ${v(340, U.m)} chaque seconde. Combien de temps met-il pour parcourir ${v(340 * t, U.m)} ?`, rep(t, U.s), "orage", R`$${f(340 * t)} \div 340 = ${t}\ \mathrm{s}$.`); },
  () => { const [a, b] = choix([[200, 800], [440, 880], [100, 3000], [500, 5000]]), t = choix([true, false]); return q(`On compare deux sons : ${v(a, U.Hz)} et ${v(b, U.Hz)}. Le plus ${t ? "aigu" : "grave"} est celui de :`, qcmMelange(v(t ? b : a, U.Hz), v(t ? a : b, U.Hz)), "grave", "Plus la fréquence est grande, plus le son est aigu."); },
  tri("transmission", (x) => `Dans la transmission d'un son, ${x} est :`, { "un émetteur": ["un haut-parleur", "un tambour frappé", "une cloche qui sonne"], "un récepteur": ["l'oreille", "un microphone"], "un milieu de propagation": ["l'air entre deux personnes", "l'eau autour d'un plongeur"] }),
  tri("milieu", (x) => `Dans ${x}, un son :`, { "peut se propager": ["l'air", "l'eau", "un mur", "un rail en acier"], "ne peut pas se propager": ["le vide", "l'espace entre les planètes"] }),
  qcms("produire", [
    ["Un son est produit par un objet qui :", "Il fait des allers et retours très rapides.", "vibre", "chauffe", "brille"],
    ["Dans une guitare, le son est d'abord produit par :", "On les voit bouger quand on les pince.", "les cordes", "le bois du manche", "l'étui"],
    ["Quand nous parlons, ce qui vibre est :", "On sent les vibrations en touchant la gorge.", "les cordes vocales", "les dents", "le nez"],
  ]),
  qcms("grave", [
    ["L'unité de la fréquence est :", "Elle indique le nombre de vibrations par seconde.", "le hertz", "le décibel", "le mètre"],
    ["L'unité du niveau sonore est :", "On le mesure avec un sonomètre.", "le décibel", "le hertz", "le volt"],
  ]),
  vfs("oreilles", [
    ["Écouter longtemps de la musique à 95 dB peut abîmer l'oreille.", true, "le danger commence vers 80 dB."],
    ["Une oreille abîmée par le bruit guérit toujours.", false, "les dégâts sont souvent définitifs."],
    ["Dans l'air, la lumière est beaucoup plus rapide que le son.", true, "on voit l'éclair avant d'entendre le tonnerre."],
  ]),
];

const exercices = [
  exo(1, () => { const [s, e, m] = choix([["Emma écoute un oiseau dans le jardin.", "l'oiseau", "l'air"], ["Un plongeur entend le moteur d'un bateau.", "le moteur", "l'eau"], ["Un enfant colle son oreille à un rail et entend un train.", "le train", "l'acier du rail"]]); return {
    titre: "La chaîne du son",
    enonce: s,
    questions: [
      q("L'émetteur est :", qcmMelange(e, m, "l'oreille"), "transmission", "C'est l'objet qui produit le son."),
      q("Le milieu de propagation est :", qcmMelange(m, e, "le vide"), "transmission", "C'est la matière que le son traverse."),
      q("Le récepteur est :", qcmMelange("l'oreille", e, m), "transmission", "C'est ce qui reçoit le son."),
    ] }; }),
  exo(2, () => { const k = entier(0, 2), x = choix([[0.005, 0.012, 0.015], [0.2, 1.5, 9], [25, 35, 50]][k]); return {
    titre: "Entend-on ce son ?",
    enonce: `Un appareil émet un son de fréquence ${v(x, U.kHz)}.`,
    questions: [
      q("Fréquence en hertz :", rep(1000 * x, U.Hz), "frequence", R`$${f(x)} \times 1\,000 = ${f(1000 * x)}\ \mathrm{Hz}$.`),
      q("C'est un :", qcmMelange(CL[k], ...CL), "frequence", R`On compare à $20\ \mathrm{Hz}$ et $20\,000\ \mathrm{Hz}$.`),
      q("Un être humain l'entend-il ?", qcmMelange(k === 1 ? "oui" : "non", k === 1 ? "non" : "oui"), "frequence", "Seuls les sons audibles sont entendus."),
    ] }; }),
  exo(3, () => { const a = entier(7, 14), b = entier(2, 6); return {
    titre: "L'orage approche",
    enonce: `Entre l'éclair et le tonnerre, on compte ${v(a, U.s)}. Dix minutes plus tard, on compte ${v(b, U.s)}. Le son parcourt ${v(340, U.m)} chaque seconde.`,
    questions: [
      q("Distance de l'orage à la première mesure :", rep(340 * a, U.m), "orage", R`$340 \times ${a} = ${f(340 * a)}\ \mathrm{m}$.`),
      q("Distance de l'orage à la seconde mesure :", rep(340 * b, U.m), "orage", R`$340 \times ${b} = ${f(340 * b)}\ \mathrm{m}$.`),
      q("L'orage :", qcmMelange("se rapproche", "s'éloigne", "ne bouge pas"), "orage", "La distance a diminué."),
      q("On voit l'éclair en premier car la lumière est :", qcmMelange("beaucoup plus rapide que le son", "plus lente que le son", "produite avant le son"), "oreilles", "L'éclair et le tonnerre sont produits en même temps."),
    ] }; }),
  exo(4, () => { const d = entier(2, 9); return {
    titre: "Une explosion dans l'espace",
    enonce: `Dans un film, un vaisseau explose dans l'espace, à ${v(d, U.km)} des héros. Ils entendent aussitôt un grand bruit.`,
    questions: [
      q("Dans l'espace, il y a :", qcmMelange("du vide", "de l'air", "de l'eau"), "milieu", "Il n'y a presque pas de matière."),
      q("En réalité, les héros :", qcmMelange("verraient l'explosion sans l'entendre", "entendraient sans rien voir", "ne verraient et n'entendraient rien"), "milieu", "La lumière se propage dans le vide, pas le son."),
      q("Sur Terre, durée que mettrait le son pour parcourir cette distance (340 m chaque seconde) :", rep((1000 * d) / 340, U.s), "orage", R`$${f(1000 * d)} \div 340 ${eg((1000 * d) / 340)}\ \mathrm{s}$.`),
      q("Deux astronautes peuvent s'entendre sans radio :", qcmMelange("en collant leurs casques", "en criant très fort", "en se rapprochant sans se toucher"), "milieu", "La vibration passe alors par les casques, qui sont solides."),
    ] }; }),
  exo(5, () => { const n = entier(1, 4), L = 80 + 3 * n, d = 8 / 2 ** n, e = choix([0.25, 6]); return {
    titre: "Protéger ses oreilles",
    enonce: `À ${v(80, U.dB)}, on peut écouter de la musique ${v(8, U.h)} par jour sans danger. Chaque fois que le niveau augmente de ${v(3, U.dB)}, cette durée est divisée par deux. Un casque est réglé à ${v(L, U.dB)}.`,
    questions: [
      q("Durée sans danger à 83 dB :", rep(4, U.h), "oreilles", R`$8 \div 2 = 4\ \mathrm{h}$.`),
      q(`Combien de fois faut-il ajouter ${v(3, U.dB)} pour passer de ${v(80, U.dB)} à ${v(L, U.dB)} ?`, rep(n), "oreilles", R`$${L} - 80 = ${3 * n}$ et $${3 * n} \div 3 = ${n}$.`),
      q("Durée sans danger avec ce casque, en minutes :", rep(60 * d, U.min), "oreilles", R`On divise $8\ \mathrm{h}$ par deux, $${n}$ fois de suite : $${f(d)}\ \mathrm{h}$, soit $${f(60 * d)}\ \mathrm{min}$.`),
      q(`On l'utilise ${v(60 * e, U.min)} par jour. Est-ce sans danger ?`, qcmMelange(e <= d ? "oui" : "non", e <= d ? "non" : "oui"), "oreilles", R`On compare $${f(60 * e)}$ et $${f(60 * d)}\ \mathrm{min}$.`),
      q("Un bon conseil est de :", qcmMelange("faire des pauses au calme", "monter le son dans le bus", "s'approcher des enceintes"), "oreilles", "L'oreille a besoin de repos."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
