// Banque d'exercices interactifs : physique-chimie 4e, Vitesse du son et échos.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  propagation: cours("Émission et propagation du son", "1. Émission et propagation du son"),
  vitesse: cours("La vitesse du son", "2. La vitesse du son"),
  distance: fiche("Calculer une distance avec le son", "Calculer une distance avec le son"),
  duree: cours("Calculer une distance ou une durée", "3. Calculer une distance ou une durée"),
  echo: fiche("Utiliser un écho", "Utiliser un écho"),
  mesurer: fiche("Mesurer la vitesse du son", "Mesurer la vitesse du son"),
  aigu: cours("Son aigu, son grave, niveau sonore", "5. Son aigu, son grave, niveau sonore"),
};
const DOM = ["un infrason", "un son audible", "un ultrason"];

const automatismes = [
  () => { const t = choix([0.5, 1.5, 2, 3, 4, 5, 6, 10]); return q(`Quelle distance le son parcourt-il dans l'air en ${v(t, U.s)} ? (${v(340, U.mps)})`, rep(340 * t, U.m), "distance", R`$d = 340 \times ${f(t)} = ${f(340 * t)}\ \mathrm{m}$.`); },
  () => { const t = choix([0.5, 1, 2, 3, 4, 5]); return q(`Combien de temps le son met-il pour parcourir ${v(340 * t, U.m)} dans l'air ? (${v(340, U.mps)})`, rep(t, U.s), "duree", R`$t = \dfrac{${f(340 * t)}}{340} = ${f(t)}\ \mathrm{s}$.`); },
  () => { const t = entier(1, 8); return q(`Quelle distance le son parcourt-il dans l'eau en ${v(t, U.s)} ? (${v(1500, U.mps)})`, rep(1500 * t, U.m), "distance", R`$1\,500 \times ${t} = ${f(1500 * t)}\ \mathrm{m}$.`); },
  () => { const t = entier(1, 6); return q(`On entend l'écho d'une falaise ${v(t, U.s)} après avoir crié. À quelle distance est la falaise ? (${v(340, U.mps)})`, rep(170 * t, U.m), "echo", R`Aller-retour : $340 \times ${t} = ${340 * t}\ \mathrm{m}$. Distance : $\dfrac{${340 * t}}{2} = ${170 * t}\ \mathrm{m}$.`); },
  () => { const D = entier(3, 40) * 20; return q(`Le son d'un sonar a parcouru ${v(D, U.m)} entre son émission et le retour de l'écho. Quelle est la distance de l'obstacle ?`, rep(D / 2, U.m), "echo", R`Le son a fait un aller-retour : $${D} \div 2 = ${D / 2}\ \mathrm{m}$.`); },
  () => { const [x, k] = choix([[5, 0], [12, 0], [50, 1], [440, 1], [1000, 1], [12000, 1], [25000, 2], [40000, 2], [100000, 2]]); return q(`Un son a une fréquence de ${v(x, U.Hz)}. Pour l'oreille humaine, c'est :`, qcmMelange(DOM[k], ...DOM.filter((_, i) => i !== k)), "aigu", "L'oreille humaine entend les sons de 20 Hz à 20 000 Hz."); },
  () => { const x = choix([[200, 600], [110, 440], [300, 1200], [80, 250]]); return q(`Quel son est le plus aigu : ${v(x[0], U.Hz)} ou ${v(x[1], U.Hz)} ?`, qcmMelange(v(x[1], U.Hz), v(x[0], U.Hz)), "aigu", "Plus la fréquence est grande, plus le son est aigu."); },
  qcms("propagation", [
    ["Un son est émis par un objet qui :", "Une corde, une membrane, les cordes vocales…", "vibre", "chauffe", "brille"],
    ["Le son ne se propage pas :", "Il a besoin d'un milieu matériel.", "dans le vide", "dans l'eau", "dans un mur", "dans l'air"],
    ["On fait le vide autour d'un réveil qui sonne. On entend :", "Il n'y a plus de matière pour transmettre la vibration.", "de moins en moins le son", "de plus en plus le son", "toujours le même son"],
    ["Dans une conversation, l'oreille est :", "Les cordes vocales sont l'émetteur.", "le récepteur", "l'émetteur", "le milieu de propagation"],
  ]),
  qcms("vitesse", [
    ["La vitesse du son dans l'air est d'environ :", "Soit un peu plus de 1 200 km/h.", R`$340\ \mathrm{m/s}$`, R`$340\ \mathrm{km/s}$`, R`$34\ \mathrm{m/s}$`],
    ["Le son est le plus rapide dans :", "Environ 5 000 m/s.", "l'acier", "l'eau", "l'air"],
    ["On voit l'éclair avant d'entendre le tonnerre parce que :", "Ils se produisent en même temps.", "la lumière va beaucoup plus vite que le son", "le tonnerre se produit après l'éclair", "l'œil est plus rapide que l'oreille"],
  ]),
  vfs("aigu", [
    ["Le niveau sonore se mesure en décibels.", true, "avec un sonomètre."],
    ["La perte d'audition due au bruit se soigne facilement.", false, "elle est définitive : il faut protéger ses oreilles."],
    ["Les ultrasons sont des sons trop aigus pour l'oreille humaine.", true, "leur fréquence dépasse 20 000 Hz."],
    ["Plus un son est fort, plus il est aigu.", false, "l'aigu dépend de la fréquence, la force du niveau sonore."],
  ]),
];

const exercices = [
  exo(1, () => { const t = entier(3, 12); return {
    titre: "À quelle distance est l'orage ?",
    enonce: `On entend le tonnerre ${v(t, U.s)} après avoir vu l'éclair. Le son va à ${v(340, U.mps)} dans l'air.`,
    questions: [
      q("Distance de l'orage, en mètres :", rep(340 * t, U.m), "distance", R`$340 \times ${t} = ${f(340 * t)}\ \mathrm{m}$.`),
      q("Cette distance en kilomètres :", rep(0.34 * t, U.km), "distance", R`$${f(340 * t)} \div 1\,000 = ${f(0.34 * t)}\ \mathrm{km}$.`),
      q("Quelques minutes plus tard, la durée est plus courte. L'orage :", qcmMelange("se rapproche", "s'éloigne", "ne bouge pas"), "duree", "La durée est proportionnelle à la distance."),
    ] }; }),
  exo(2, () => { const [d, t] = choix([[170, 0.5], [510, 1.5], [680, 2], [340, 1]]); return {
    titre: "Mesurer la vitesse du son",
    enonce: `Un élève frappe deux planches. Un camarade, placé à ${v(d, U.m)}, voit le geste, puis entend le son ${v(t, U.s)} plus tard.`,
    questions: [
      q("Vitesse du son :", rep(d / t, U.mps), "mesurer", R`$v = \dfrac{${d}}{${f(t)}} = ${f(d / t)}\ \mathrm{m/s}$.`),
      q("Durée si le camarade était deux fois plus loin :", rep(2 * t, U.s), "duree", R`$2 \times ${f(t)} = ${f(2 * t)}\ \mathrm{s}$.`),
      q("Pourquoi vaut-il mieux se placer loin ?", qcmMelange("la durée est plus longue, donc mieux mesurée", "le son est plus fort", "le son va plus vite"), "mesurer", "Une durée très courte est difficile à mesurer au chronomètre."),
    ] }; }),
  exo(3, () => { const t = entier(2, 5), d = 170 * t; return {
    titre: "L'écho de la falaise",
    enonce: `Une randonneuse crie face à une falaise et entend l'écho ${v(t, U.s)} plus tard. Vitesse du son : ${v(340, U.mps)}.`,
    questions: [
      q("Distance totale parcourue par le son :", rep(340 * t, U.m), "echo", R`$340 \times ${t} = ${f(340 * t)}\ \mathrm{m}$.`),
      q("Distance de la falaise :", rep(d, U.m), "echo", R`$${f(340 * t)} \div 2 = ${d}\ \mathrm{m}$.`),
      q(`Elle avance de ${v(170, U.m)} vers la falaise. Durée pour entendre le nouvel écho :`, rep(t - 1, U.s), "echo", R`Nouvelle distance : $${d} - 170 = ${d - 170}\ \mathrm{m}$. $t = \dfrac{2 \times ${d - 170}}{340} = ${t - 1}\ \mathrm{s}$.`),
    ] }; }),
  exo(4, () => { const a = choix([0.04, 0.06, 0.08, 0.1]), b = choix([0.2, 0.24, 0.3, 0.4]); return {
    titre: "Le sonar du bateau",
    enonce: `Un sonar envoie un ultrason vers le fond. Il reçoit un premier écho après ${v(a, U.s)} (banc de poissons) et un second après ${v(b, U.s)} (fond). Vitesse dans l'eau : ${v(1500, U.mps)}.`,
    questions: [
      q("Profondeur des poissons :", rep(750 * a, U.m), "echo", R`$1\,500 \times ${f(a)} = ${f(1500 * a)}\ \mathrm{m}$ aller-retour, donc ${v(750 * a, U.m)}.`),
      q("Profondeur du fond :", rep(750 * b, U.m), "echo", R`$1\,500 \times ${f(b)} = ${f(1500 * b)}\ \mathrm{m}$ aller-retour, donc ${v(750 * b, U.m)}.`),
      q("Hauteur d'eau entre les poissons et le fond :", rep(750 * (b - a), U.m), "distance", R`$${f(750 * b)} - ${f(750 * a)} = ${f(750 * (b - a))}\ \mathrm{m}$.`),
      q("Un ultrason est un son :", qcmMelange("trop aigu pour l'oreille humaine", "trop grave pour l'oreille humaine", "très fort"), "aigu", "Sa fréquence dépasse 20 000 Hz."),
    ] }; }),
  exo(5, () => { const d = choix([850, 1020, 1700, 3400]), a = d / 340, b = d / 5000; return {
    titre: "L'oreille sur le rail",
    enonce: `Un ouvrier frappe un rail en acier. Une collègue, à ${v(d, U.m)}, a l'oreille contre le rail. Vitesse du son : ${v(340, U.mps)} dans l'air, ${v(5000, U.mps)} dans l'acier.`,
    questions: [
      q("Durée du trajet par l'air :", rep(a, U.s), "duree", R`$\dfrac{${f(d)}}{340} = ${f(a)}\ \mathrm{s}$.`),
      q("Durée du trajet par le rail :", rep(b, U.s), "duree", R`$\dfrac{${f(d)}}{5\,000} ${eg(b)}\ \mathrm{s}$.`),
      q("Le premier son entendu arrive par :", qcmMelange("le rail", "l'air"), "vitesse", "Le son est plus rapide dans l'acier."),
      q("Durée entre les deux sons :", rep(a - b, U.s), "duree", R`$${f(a)} - ${f(b)} ${eg(a - b)}\ \mathrm{s}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
