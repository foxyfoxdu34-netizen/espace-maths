// Banque d'exercices interactifs : physique-chimie 4e, Vitesse de la lumière.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  sources: cours("Sources de lumière et propagation", "1. Sources de lumière et propagation"),
  vitesse: cours("La vitesse de la lumière", "2. La vitesse de la lumière"),
  distance: cours("Calculer une distance ou une durée", "3. Calculer une distance ou une durée"),
  duree: fiche("Calculer une durée de trajet de la lumière", "Calculer une durée de trajet de la lumière"),
  laser: fiche("Mesurer une distance avec un laser", "Mesurer une distance avec un laser"),
  annee: fiche("Utiliser l'année-lumière", "Utiliser l'année-lumière"),
  communiquer: cours("La lumière pour mesurer et communiquer", "5. La lumière pour mesurer et communiquer"),
};
const C = 300000;
const AL = R`\text{al}`; // année-lumière, notée comme dans le cours
// Distances en écriture décimale complète, même au-delà de 10⁷ (pas de puissances de dix en 4e)
const g = (x) => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, "\\,");
const km = (x) => R`$${g(x)}\ \mathrm{km}$`;
const repKm = (x) => ({ ...rep(x, U.km), tex: g(x) });
const PRIM = ["le Soleil", "une étoile", "une flamme", "une lampe allumée", "un écran allumé"], DIFF = ["la Lune", "un mur blanc", "Mars", "un livre", "un nuage"];

const automatismes = [
  () => { const p = choix([true, false]); return q(`Source primaire ou objet diffusant : ${choix(p ? PRIM : DIFF)} ?`, qcmMelange(p ? "source primaire" : "objet diffusant", p ? "objet diffusant" : "source primaire"), "sources", p ? "Elle produit elle-même sa lumière." : "Il renvoie la lumière qu'il reçoit."); },
  () => { const t = entier(2, 20); return q(`Quelle distance la lumière parcourt-elle dans le vide en ${v(t, U.s)} ? (${v(C, U.kms)})`, repKm(C * t), "distance", R`$300\,000 \times ${t} = ${g(C * t)}\ \mathrm{km}$.`); },
  () => { const t = entier(2, 30); return q(`Combien de secondes la lumière met-elle pour parcourir ${km(C * t)} dans le vide ? (${v(C, U.kms)})`, rep(t, U.s), "duree", R`$t = \dfrac{${g(C * t)}}{300\,000} = ${t}\ \mathrm{s}$.`); },
  () => { const n = choix([4, 9, 12, 25, 40, 250, 640]); return q(`Une étoile est à ${v(n, AL)}. Depuis combien d'années la lumière que l'on reçoit aujourd'hui est-elle partie ?`, rep(n, U.ans), "annee", R`Par définition de l'année-lumière : $${n}$ ans.`); },
  () => { const t = choix([2, 4, 6, 8, 10]); return q(`Un signal laser revient ${v(t, U.s)} après son émission vers un astre. Quelle est la distance de l'astre ? (${v(C, U.kms)})`, repKm(C * t / 2), "laser", R`Aller-retour : $300\,000 \times ${t} = ${g(C * t)}\ \mathrm{km}$. Distance : $${g(C * t / 2)}\ \mathrm{km}$.`); },
  () => { const m = entier(2, 12); return q(`La lumière d'un astre met ${v(60 * m, U.s)} à nous parvenir. Quelle est cette durée en minutes ?`, rep(m, U.min), "duree", R`$${60 * m} \div 60 = ${m}\ \mathrm{min}$.`); },
  qcms("vitesse", [
    ["Dans le vide, la vitesse de la lumière est d'environ :", "Rien ne va plus vite.", R`$300\,000\ \mathrm{km/s}$`, R`$300\,000\ \mathrm{km/h}$`, R`$340\ \mathrm{m/s}$`, R`$3\,000\ \mathrm{km/s}$`],
    ["La lumière est la plus lente dans :", "Environ 200 000 km/s, contre 225 000 km/s dans l'eau.", "le verre", "l'eau", "l'air", "le vide"],
    ["Par rapport au son dans l'air, la lumière est :", "300 000 km/s contre 0,34 km/s.", "presque un million de fois plus rapide", "deux fois plus rapide", "aussi rapide"],
  ]),
  qcms("annee", [
    ["L'année-lumière est :", "C'est la distance parcourue par la lumière en un an.", "une distance", "une durée", "une vitesse"],
    ["Regarder une étoile très lointaine, c'est :", "Sa lumière a mis longtemps à nous parvenir.", "la voir telle qu'elle était dans le passé", "la voir telle qu'elle est maintenant", "la voir telle qu'elle sera"],
    ["On utilise l'année-lumière pour exprimer :", "Le kilomètre donnerait des nombres immenses.", "la distance des étoiles", "l'âge des étoiles", "la distance entre deux villes"],
  ]),
  vfs("sources", [
    ["Dans l'air calme, la lumière se propage en ligne droite.", true, "c'est la propagation rectiligne."],
    ["On voit un livre parce que l'œil envoie de la lumière.", false, "le livre diffuse vers l'œil la lumière qu'il reçoit."],
    ["La Lune produit sa propre lumière.", false, "elle diffuse la lumière du Soleil."],
    ["La lumière peut se propager dans le vide.", true, "la lumière du Soleil traverse l'espace."],
  ]),
  vfs("communiquer", [
    ["Les ondes radio vont aussi vite que la lumière.", true, R`$300\,000\ \mathrm{km/s}$ dans le vide.`],
    ["Une fibre optique transporte des informations sous forme de lumière.", true, "c'est ainsi que circule une grande partie d'internet."],
    ["On peut regarder un faisceau laser en face sans danger.", false, "il peut brûler la rétine."],
  ]),
];

const exercices = [
  exo(1, () => { const t = entier(2, 9); return {
    titre: "La course de la lumière",
    enonce: `Dans le vide, la lumière va à ${v(C, U.kms)}. Le tour de la Terre mesure ${v(40000, U.km)}.`,
    questions: [
      q(`Distance parcourue en ${v(t, U.s)} :`, repKm(C * t), "distance", R`$300\,000 \times ${t} = ${g(C * t)}\ \mathrm{km}$.`),
      q("Nombre de tours de la Terre que cela représente :", rep(C * t / 40000), "distance", R`$${g(C * t)} \div 40\,000 = ${f(C * t / 40000)}$.`),
      q("Dans l'eau, en autant de temps, la distance serait :", qcmMelange("plus petite", "plus grande", "la même"), "vitesse", "La lumière est moins rapide dans l'eau."),
    ] }; }),
  exo(2, () => { const [n, d] = choix([["Mercure", 58.2e6], ["Vénus", 108e6], ["la Terre", 150e6], ["Mars", 228e6], ["Jupiter", 780e6]]), t = d / C; return {
    titre: "Du Soleil aux planètes",
    enonce: `La distance entre le Soleil et ${n} est d'environ ${km(d)}. La lumière va à ${v(C, U.kms)}.`,
    questions: [
      q("Durée du trajet de la lumière, en secondes :", rep(t, U.s), "duree", R`$\dfrac{${g(d)}}{300\,000} = ${f(t)}\ \mathrm{s}$.`),
      q("Le Soleil est :", qcmMelange("une source primaire", "un objet diffusant"), "sources", "Il produit sa propre lumière."),
      q("On voit une planète dans le ciel parce qu'elle :", qcmMelange("diffuse la lumière du Soleil", "produit sa propre lumière", "brûle"), "sources", "C'est un objet diffusant."),
    ] }; }),
  exo(3, () => { const m = entier(4, 15), d = C * 60 * m; return {
    titre: "Piloter un robot sur Mars",
    enonce: `Un jour donné, Mars est à ${km(d)} de la Terre. Les ordres sont envoyés par ondes radio, à ${v(C, U.kms)}.`,
    questions: [
      q("Durée du trajet d'un ordre, en secondes :", rep(60 * m, U.s), "duree", R`$\dfrac{${g(d)}}{300\,000} = ${60 * m}\ \mathrm{s}$.`),
      q("Cette durée en minutes :", rep(m, U.min), "duree", R`$${60 * m} \div 60 = ${m}\ \mathrm{min}$.`),
      q("Durée entre l'envoi d'un ordre et la réception de la réponse, en minutes :", rep(2 * m, U.min), "communiquer", R`Aller-retour : $2 \times ${m} = ${2 * m}\ \mathrm{min}$.`),
      q("Le robot doit donc :", qcmMelange("éviter seul les obstacles", "attendre un ordre devant chaque obstacle", "utiliser le son"), "communiquer", "Un ordre arriverait trop tard."),
    ] }; }),
  exo(4, () => { const n = choix([4.2, 8.6, 11.4, 25, 36, 250]), a = Math.round(n); return {
    titre: "Une étoile lointaine",
    enonce: R`Une étoile est à ${v(n, AL)} de la Terre. Une année-lumière vaut environ $9\,500$ milliards de kilomètres.`,
    questions: [
      q("Durée du trajet de sa lumière, en années :", rep(n, U.ans), "annee", "Par définition de l'année-lumière."),
      q("Distance de l'étoile, en milliards de kilomètres :", { ...rep(9500 * n), tex: g(9500 * n) }, "annee", R`$${f(n)} \times 9\,500 = ${g(9500 * n)}$ milliards de kilomètres.`),
      q("Si l'étoile s'éteignait aujourd'hui, on la verrait encore pendant environ :", qcmMelange(`$${a}$ ans`, "quelques secondes", `$${g(a * 1000)}$ ans`), "annee", "La lumière déjà partie continue de nous parvenir."),
    ] }; }),
  exo(5, () => { const t = choix([0.004, 0.006, 0.008, 0.24]), D = C * t; return {
    titre: "Mesurer depuis un satellite",
    enonce: `Un satellite envoie un signal radar vers le sol, à la vitesse de la lumière (${v(C, U.kms)}). Il reçoit l'écho ${v(t, U.s)} plus tard.`,
    questions: [
      q("Distance totale parcourue par le signal :", repKm(D), "laser", R`$300\,000 \times ${f(t)} = ${g(D)}\ \mathrm{km}$.`),
      q("Altitude du satellite :", repKm(D / 2), "laser", R`$${g(D)} \div 2 = ${g(D / 2)}\ \mathrm{km}$.`),
      q("Au passage au-dessus d'une montagne, la durée est :", qcmMelange("plus courte", "plus longue", "la même"), "laser", "Le sommet est plus proche du satellite."),
      q("Pourquoi ne peut-on pas utiliser un signal sonore ?", qcmMelange("le son ne se propage pas dans le vide", "le son est trop aigu", "le son est trop rapide"), "communiquer", "Il n'y a presque pas de matière à cette altitude."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
