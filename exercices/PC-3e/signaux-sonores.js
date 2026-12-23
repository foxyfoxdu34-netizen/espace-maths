// Banque d'exercices interactifs : physique-chimie 3e, Signaux sonores.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  propagation: cours("Émission et propagation d'un son", "1. Émission et propagation d'un son"),
  vitesse: cours("La vitesse du son", "2. La vitesse du son"),
  distance: fiche("Calculer une distance avec le son", "Calculer une distance avec le son"),
  echo: fiche("Calculer une distance avec un écho", "Calculer une distance avec un écho"),
  frequence: fiche("Déterminer une fréquence sur un enregistrement", "Déterminer une fréquence sur un enregistrement"),
  hauteur: cours("La fréquence d'un son", "3. La fréquence d'un son"),
  domaines: cours("Sons audibles, infrasons et ultrasons", "4. Sons audibles, infrasons et ultrasons"),
  risques: cours("Niveau sonore et risques auditifs", "6. Niveau sonore et risques auditifs"),
};
const VS = 340;
const MILIEUX = [["l'air", 340], ["l'eau", 1500], ["l'acier", 5000]];
const TROIS = ["un infrason", "un son audible", "un ultrason"];

const automatismes = [
  () => { const t = entier(2, 24) / 2; return q(R`On entend le tonnerre ${v(t, U.s)} après avoir vu l'éclair. À quelle distance est tombée la foudre ? (vitesse du son : $340\ \mathrm{m/s}$)`, rep(VS * t, U.m), "distance", R`$d = v \times t = 340 \times ${f(t)} = ${f(VS * t)}\ \mathrm{m}$ (la lumière arrive presque instantanément).`); },
  () => { const [n, x] = choix(MILIEUX), d = entier(2, 40) * 100; return q(`Dans ${n}, le son se propage à ${v(x, U.mps)}. Combien de temps met-il pour parcourir ${v(d, U.m)} ?`, rep(d / x, U.s), "vitesse", R`$t = \dfrac{d}{v} = \dfrac{${f(d)}}{${f(x)}} ${eg(d / x)}\ \mathrm{s}$.`); },
  () => { const t = entier(2, 30) / 10; return q(R`Un cri est renvoyé par une falaise. L'écho est entendu ${v(t, U.s)} plus tard. À quelle distance est la falaise ? (vitesse du son : $340\ \mathrm{m/s}$)`, rep(VS * t / 2, U.m), "echo", R`Le son fait un aller-retour : $d = \dfrac{340 \times ${f(t)}}{2} = ${f(VS * t / 2)}\ \mathrm{m}$.`); },
  () => { const t = entier(1, 40) / 10; return q(R`Le sonar d'un bateau reçoit l'écho du fond marin ${v(t, U.s)} après l'émission. Quelle est la profondeur ? (vitesse du son dans l'eau : $1\,500\ \mathrm{m/s}$)`, rep(750 * t, U.m), "echo", R`$d = \dfrac{1\,500 \times ${f(t)}}{2} = ${f(750 * t)}\ \mathrm{m}$.`); },
  () => { const n = choix([2, 4, 5, 10, 20]), t = choix([0.01, 0.02, 0.05, 0.1]); return q(`Sur un enregistrement, on compte $${n}$ vibrations complètes en ${v(t, U.s)}. Quelle est la fréquence du son ?`, rep(n / t, U.Hz), "frequence", R`La fréquence est le nombre de vibrations par seconde : $\dfrac{${n}}{${f(t)}} = ${f(n / t)}\ \mathrm{Hz}$.`); },
  () => { const x = choix([2, 8, 15, 100, 440, 2000, 12000, 25000, 40000, 100000]), i = x < 20 ? 0 : x > 20000 ? 2 : 1; return q(`Un signal sonore de fréquence ${v(x, U.Hz)} est :`, qcmMelange(TROIS[i], ...TROIS.filter((_, k) => k !== i)), "domaines", R`Les sons audibles ont une fréquence comprise entre $20\ \mathrm{Hz}$ et $20\,000\ \mathrm{Hz}$.`); },
  () => { const a = entier(1, 9) * 100, b = a + entier(1, 9) * 100; return q(`Un son A a une fréquence de ${v(a, U.Hz)}, un son B de ${v(b, U.Hz)}. Le plus aigu est :`, qcmMelange("le son B", "le son A"), "hauteur", "Plus la fréquence est grande, plus le son est aigu."); },
  () => { const k = entier(2, 80) / 2; return q(`Convertis ${v(k, U.kHz)} en hertz.`, rep(k * 1000, U.Hz), "hauteur", R`$1\ \mathrm{kHz} = 1\,000\ \mathrm{Hz}$ : $${f(k * 1000)}\ \mathrm{Hz}$.`); },
  qcms("propagation", [
    ["Le son ne se propage pas :", "Il a besoin d'un milieu matériel.", "dans le vide", "dans l'eau", "dans l'acier"],
    ["Un son est produit par :", "Une corde, une membrane, les cordes vocales…", "un objet qui vibre", "un objet immobile", "le vide"],
    ["Dans l'air, le son se propage grâce :", "Les molécules vibrent autour de leur position, sans se déplacer avec le son.", "à la vibration de proche en proche des molécules de l'air", "au déplacement de l'air de la source jusqu'à l'oreille", "à la lumière"],
  ]),
  qcms("vitesse", [
    ["Dans l'air, la vitesse du son est d'environ :", "La lumière est environ un million de fois plus rapide.", R`$340\ \mathrm{m/s}$`, R`$340\ \mathrm{km/s}$`, R`$300\,000\ \mathrm{km/s}$`],
    ["Le son se propage le plus vite dans :", "En général, il est plus rapide dans les solides que dans les liquides, et dans les liquides que dans les gaz.", "l'acier", "l'eau", "l'air"],
  ]),
  qcms("risques", [
    ["Le niveau sonore se mesure en :", "On utilise un sonomètre.", "décibels (dB)", "hertz (Hz)", "newtons (N)"],
    ["L'écoute prolongée devient dangereuse à partir d'environ :", R`À $120\ \mathrm{dB}$, on atteint le seuil de douleur.`, R`$80$ à $85\ \mathrm{dB}$`, R`$20\ \mathrm{dB}$`, R`$150\ \mathrm{dB}$`],
    ["Pour protéger ses oreilles en concert, il faut :", "Les dommages de l'oreille interne sont définitifs.", "s'éloigner des enceintes et porter des bouchons", "se rapprocher des enceintes", "rester le plus longtemps possible"],
  ]),
  vfs("domaines", [
    ["Les chauves-souris utilisent des ultrasons pour se repérer.", true, "elles analysent l'écho de leurs cris."],
    ["L'être humain entend les infrasons.", false, R`leur fréquence est inférieure à $20\ \mathrm{Hz}$.`],
    ["Une échographie utilise des ultrasons.", true, "les échos permettent de reconstituer une image."],
  ]),
];

const exercices = [
  exo(1, () => { const t = entier(3, 12); return {
    titre: "Un orage au loin",
    enonce: R`Pendant un orage, Inès voit un éclair puis entend le tonnerre ${v(t, U.s)} plus tard. Vitesse du son dans l'air : $340\ \mathrm{m/s}$.`,
    questions: [
      q("Distance de l'orage, en m :", rep(VS * t, U.m), "distance", R`$340 \times ${t} = ${f(VS * t)}\ \mathrm{m}$.`),
      q("Distance en km :", rep(VS * t / 1000, U.km), "distance", R`$${f(VS * t / 1000)}\ \mathrm{km}$.`),
      q("On voit l'éclair avant d'entendre le tonnerre parce que :", qcmMelange("la lumière est beaucoup plus rapide que le son", "l'éclair se produit avant le tonnerre", "le son ne se propage pas dans les nuages"), "vitesse", "La lumière parcourt $300\\,000$ kilomètres en une seconde."),
    ] }; }),
  exo(2, () => { const n = choix([2, 3, 4, 5]), t = choix([5, 10, 20]), x = n / t * 1000; return {
    titre: "Enregistrer une note",
    enonce: `Un micro relié à un ordinateur enregistre une note de musique. On observe $${n}$ vibrations complètes pendant ${v(t, U.ms)}.`,
    questions: [
      q("Durée de l'enregistrement en secondes :", rep(t / 1000, U.s), "frequence", R`$${t}\ \mathrm{ms} = ${f(t / 1000)}\ \mathrm{s}$.`),
      q("Fréquence de la note :", rep(x, U.Hz), "frequence", R`$\dfrac{${n}}{${f(t / 1000)}} = ${f(x)}\ \mathrm{Hz}$.`),
      q("Cette note est :", qcmMelange("audible", "un ultrason", "un infrason"), "domaines", "Sa fréquence est comprise entre 20 Hz et 20 000 Hz."),
      q("Une note plus grave aurait une fréquence :", qcmMelange("plus petite", "plus grande", "identique"), "hauteur", "Grave : basse fréquence ; aigu : haute fréquence."),
    ] }; }),
  exo(3, () => { const p = entier(3, 40) * 15, t = 2 * p / 1500; return {
    titre: "Le sonar d'un chalutier",
    enonce: R`Un chalutier envoie des ultrasons de ${v(50, U.kHz)} vers le fond. Il reçoit l'écho du fond ${v(t, U.s)} après l'émission. Vitesse du son dans l'eau de mer : $1\,500\ \mathrm{m/s}$.`,
    questions: [
      q("Distance totale parcourue par les ultrasons :", rep(2 * p, U.m), "echo", R`$1\,500 \times ${f(t)} = ${f(2 * p)}\ \mathrm{m}$.`),
      q("Profondeur de la mer :", rep(p, U.m), "echo", R`C'est un aller-retour : $\dfrac{${f(2 * p)}}{2} = ${f(p)}\ \mathrm{m}$.`),
      q(`Un banc de poissons se trouve à ${v(p / 3, U.m)} de profondeur. Au bout de combien de temps son écho revient-il ?`, rep(t / 3, U.s), "echo", R`$t = \dfrac{2 \times ${f(p / 3)}}{1\,500} ${eg(t / 3)}\ \mathrm{s}$.`),
      q("Peut-on entendre ces signaux ?", qcmMelange("non, ce sont des ultrasons", "oui, ils sont audibles", "non, ce sont des infrasons"), "domaines", R`$50\ \mathrm{kHz} = 50\,000\ \mathrm{Hz} > 20\,000\ \mathrm{Hz}$.`),
    ] }; }),
  exo(4, () => { const d = entier(4, 12) * 100; return {
    titre: "Un choc sur un rail",
    enonce: R`Un ouvrier frappe un rail en acier. À ${v(d, U.m)} de là, son collègue a l'oreille contre le rail. Il entend deux sons successifs. Vitesses du son : $340\ \mathrm{m/s}$ dans l'air, $5\,000\ \mathrm{m/s}$ dans l'acier.`,
    questions: [
      q("Durée du trajet du son dans l'acier :", rep(d / 5000, U.s), "vitesse", R`$\dfrac{${f(d)}}{5\,000} = ${f(d / 5000)}\ \mathrm{s}$.`),
      q("Durée du trajet du son dans l'air :", rep(d / 340, U.s), "vitesse", R`$\dfrac{${f(d)}}{340} ${eg(d / 340)}\ \mathrm{s}$.`),
      q("Durée écoulée entre les deux sons :", rep(d / 340 - d / 5000, U.s), "distance", R`$${f(d / 340)} - ${f(d / 5000)} ${eg(d / 340 - d / 5000)}\ \mathrm{s}$.`),
      q("Sur la Lune, sans air, un astronaute qui a l'oreille du casque contre le rail :", qcmMelange("entendrait seulement le son transmis par le rail", "entendrait les deux sons", "n'entendrait rien"), "propagation", "Le son se propage dans l'acier mais pas dans le vide."),
    ] }; }),
  exo(5, () => { const d = choix([1.7, 2.55, 3.4, 4.25, 5.1]), x = entier(1, 3), t = 2 * d / 340; return {
    titre: "Une chauve-souris en chasse",
    enonce: R`Une chauve-souris émet des signaux de ${v(40 + 10 * x, U.kHz)}. L'écho renvoyé par un papillon lui parvient ${v(t * 1000, U.ms)} après l'émission. Vitesse du son : $340\ \mathrm{m/s}$. On néglige les déplacements des animaux pendant ce temps.`,
    questions: [
      q("Fréquence du signal, en Hz :", rep((40 + 10 * x) * 1000, U.Hz), "hauteur", R`$${40 + 10 * x} \times 1\,000 = ${f((40 + 10 * x) * 1000)}\ \mathrm{Hz}$ : un ultrason.`),
      q("Nombre de vibrations pendant $1\\ \\mathrm{ms}$ :", rep(40 + 10 * x), "frequence", R`$${f((40 + 10 * x) * 1000)} \times 0{,}001 = ${40 + 10 * x}$.`),
      q("Distance entre la chauve-souris et le papillon :", rep(d, U.m), "echo", R`$d = \dfrac{340 \times ${f(t)}}{2} = ${f(d)}\ \mathrm{m}$.`),
      q(`La chauve-souris vole à $8\\ \\mathrm{m/s}$ vers le papillon immobile. En combien de temps l'atteint-elle ?`, rep(d / 8, U.s), "distance", R`$\dfrac{${f(d)}}{8} ${eg(d / 8)}\ \mathrm{s}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
