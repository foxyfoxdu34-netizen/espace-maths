// Banque d'exercices interactifs : physique-chimie 3e, Signaux lumineux et information.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  sources: cours("Sources primaires et objets diffusants", "1. Sources primaires et objets diffusants"),
  rayon: cours("Propagation rectiligne et rayon lumineux", "2. Propagation rectiligne et rayon lumineux"),
  ombre: fiche("Tracer une ombre", "Tracer une ombre"),
  vitesse: cours("La vitesse de la lumière", "3. La vitesse de la lumière"),
  distance: fiche("Mesurer une distance avec un signal lumineux", "Mesurer une distance avec un signal lumineux"),
  rayonnements: cours("Les différents rayonnements", "4. Les différents rayonnements"),
  information: cours("Signal et information", "5. Signal et information"),
  chaine: fiche("Chaîne de transmission d'une information", "Identifier la chaîne de transmission d'une information"),
};
const C = 300000; // km/s
const OBJETS = [["le Soleil", 1], ["une étoile", 1], ["la flamme d'une bougie", 1], ["une lampe allumée", 1], ["un écran de téléphone allumé", 1], ["la Lune", 0], ["une feuille blanche éclairée", 0], ["la planète Mars", 0], ["un mur éclairé", 0], ["un miroir éclairé par une lampe", 0]].slice(0, 9);

const automatismes = [
  () => { const [n, s] = choix(OBJETS); return q(`Quelle est la nature de cet objet : ${n} ?`, qcmMelange(s ? "une source primaire" : "un objet diffusant", s ? "un objet diffusant" : "une source primaire"), "sources", s ? "Il produit lui-même la lumière qu'il émet." : "Il renvoie la lumière qu'il reçoit dans toutes les directions."); },
  () => { const t = entier(2, 60); return q(R`Quelle distance parcourt la lumière dans le vide en ${v(t, U.s)} ? (vitesse : $300\,000\ \mathrm{km/s}$)`, rep(C * t, U.km), "vitesse", R`$d = v \times t = 300\,000 \times ${t} = ${f(C * t)}\ \mathrm{km}$.`); },
  () => { const [n, d] = choix([["la Lune", 384000], ["le Soleil", 1.5e8], ["Mars, au plus près de la Terre", 5.6e7], ["un satellite à $36\\,000\\ \\mathrm{km}$", 36000]]); return q(`Combien de temps met un signal lumineux pour parcourir $${f(d)}\\ \\mathrm{km}$, distance entre la Terre et ${n} ? (vitesse : $300\\,000\\ \\mathrm{km/s}$)`, rep(d / C, U.s), "vitesse", R`$t = \dfrac{${f(d)}}{300\,000} ${eg(d / C)}\ \mathrm{s}$.`); },
  () => { const d = entier(3, 90) * 1.5; return q(R`Un télémètre laser envoie une impulsion vers un mur et reçoit son retour après $${f(2 * d / 0.3)}$ nanosecondes ($1\ \mathrm{ns} = 10^{-9}\ \mathrm{s}$). En une nanoseconde, la lumière parcourt $0{,}3\ \mathrm{m}$. À quelle distance est le mur ?`, rep(d, U.m), "distance", R`Aller-retour : $${f(2 * d / 0.3)} \times 0{,}3 = ${f(2 * d)}\ \mathrm{m}$, donc le mur est à $\dfrac{${f(2 * d)}}{2} = ${f(d)}\ \mathrm{m}$.`); },
  () => { const h = entier(5, 20), a = choix([20, 25, 50]), k = choix([2, 3, 4]); return q(`Une lampe ponctuelle est à ${v(a, U.cm)} d'une figurine de ${v(h, U.cm)} de haut. L'écran est à ${v(a * k, U.cm)} de la lampe. Quelle est la hauteur de l'ombre sur l'écran ?`, rep(h * k, U.cm), "ombre", R`L'écran est $${k}$ fois plus loin de la lampe que la figurine : l'ombre est $${k}$ fois plus grande (théorème de Thalès), soit $${k} \times ${h} = ${h * k}\ \mathrm{cm}$.`); },
  qcms("rayon", [
    ["Dans un milieu transparent et homogène, la lumière se propage :", "C'est le principe de propagation rectiligne.", "en ligne droite", "en zigzag", "en cercle"],
    ["On modélise le trajet de la lumière par :", "La flèche indique le sens de propagation.", "une droite avec une flèche, le rayon lumineux", "un nuage de points", "une courbe sans flèche"],
    ["On voit un objet lorsque :", "Pour un objet non lumineux, il faut qu'il soit éclairé et que rien ne bloque la lumière.", "la lumière qu'il émet ou diffuse entre dans l'œil", "l'œil envoie de la lumière sur lui", "il est dans l'obscurité"],
  ]),
  qcms("vitesse", [
    ["Dans le vide, la vitesse de la lumière est d'environ :", R`Soit $3 \times 10^{8}\ \mathrm{m/s}$.`, R`$300\,000\ \mathrm{km/s}$`, R`$300\,000\ \mathrm{m/s}$`, R`$340\ \mathrm{m/s}$`],
    ["Contrairement au son, la lumière :", "La lumière du Soleil nous parvient à travers l'espace.", "se propage dans le vide", "a besoin d'un milieu matériel", "se propage instantanément"],
    ["Dans l'eau ou le verre, la lumière se propage :", "Sa vitesse est maximale dans le vide.", "moins vite que dans le vide", "plus vite que dans le vide", "à la même vitesse"],
  ]),
  qcms("rayonnements", [
    ["Quel rayonnement est utilisé pour les radiographies des os ?", "Les rayons X traversent la peau et les muscles, mais sont arrêtés par les os.", "les rayons X", "les ondes radio", "les infrarouges"],
    ["Quel rayonnement est utilisé par le wifi et la téléphonie ?", "Ce sont des ondes invisibles qui se propagent à la vitesse de la lumière.", "les ondes radio", "les rayons X", "les ultraviolets"],
    ["Quel rayonnement est émis par le corps humain et détecté par une caméra thermique ?", "Les objets chauds émettent des infrarouges.", "les infrarouges", "les rayons X", "les ultraviolets"],
    ["Quel rayonnement du Soleil provoque les coups de soleil ?", "La crème solaire les absorbe en partie.", "les ultraviolets", "les ondes radio", "les infrarouges"],
  ]),
  qcms("information", [
    ["Un signal permet :", "Un feu rouge, une sonnerie ou une onde radio transportent une information.", "de transmettre une information", "de créer de la matière", "d'augmenter la vitesse de la lumière"],
    ["Dans une fibre optique, l'information est transportée par :", "La lumière se propage dans le cœur en verre de la fibre.", "un signal lumineux", "un signal sonore", "un courant d'eau"],
    ["Pour échanger avec une sonde spatiale, on utilise des signaux radio plutôt que sonores parce que :", "Entre la Terre et la sonde, il n'y a pas de matière.", "le son ne se propage pas dans le vide", "le son est trop rapide", "les sondes n'ont pas d'antenne"],
  ]),
  qcms("chaine", [
    ["Dans une chaîne de transmission, l'ordre est :", "L'émetteur envoie le signal, qui se propage jusqu'au récepteur.", "émetteur, milieu de propagation, récepteur", "récepteur, émetteur, milieu de propagation", "milieu de propagation, récepteur, émetteur"],
    ["Avec une télécommande infrarouge, le récepteur est :", "La télécommande est l'émetteur, le signal est infrarouge.", "le capteur du téléviseur", "la télécommande", "l'air"],
    ["Quand on parle au téléphone, le micro convertit :", "Le haut-parleur fait l'inverse.", "un signal sonore en signal électrique", "un signal électrique en signal sonore", "un signal lumineux en signal sonore"],
  ]),
  vfs("sources", [
    ["La Lune est une source primaire de lumière.", false, "elle diffuse la lumière du Soleil."],
    ["Il ne faut jamais regarder directement un faisceau laser.", true, "il peut provoquer des lésions définitives de la rétine."],
    ["Un objet diffusant n'est visible que s'il est éclairé.", true, "il ne produit pas de lumière lui-même."],
  ]),
];

const exercices = [
  exo(1, () => { return {
    titre: "Lire dans sa chambre",
    enonce: `Le soir, Noé lit un livre éclairé par sa lampe de chevet. Par la fenêtre, il aperçoit la Lune et des étoiles. ${choix(["Il éteint ensuite la lampe.", "Puis il éteint tout."])}`,
    questions: [
      q("Quelle liste ne contient que des sources primaires ?", qcmMelange("la lampe allumée et les étoiles", "la lampe allumée et la Lune", "le livre et la Lune"), "sources", "Elles produisent leur propre lumière."),
      q("Le livre est :", qcmMelange("un objet diffusant", "une source primaire"), "sources", "Il renvoie la lumière de la lampe."),
      q("Le trajet de la lumière qui permet de voir le livre est :", qcmMelange("lampe, livre, œil", "œil, livre, lampe", "lampe, œil, livre"), "rayon", "La lumière de la lampe est diffusée par le livre jusqu'à l'œil."),
      q("Entre le livre et l'œil, la lumière se propage :", qcmMelange("en ligne droite", "en suivant une courbe"), "rayon", "L'air est un milieu transparent et homogène."),
    ] }; }),
  exo(2, () => { const t = choix([2.5, 2.52, 2.54, 2.56]); return {
    titre: "Mesurer la distance Terre-Lune",
    enonce: R`Des astronautes ont laissé des réflecteurs sur la Lune. Un laser envoie depuis la Terre une impulsion lumineuse, qui revient au bout de ${v(t, U.s)}. Vitesse de la lumière : $300\,000\ \mathrm{km/s}$.`,
    questions: [
      q("Distance totale parcourue par la lumière, en km :", rep(C * t, U.km), "distance", R`$300\,000 \times ${f(t)} = ${f(C * t)}\ \mathrm{km}$.`),
      q("Distance entre la Terre et la Lune, en km :", rep(C * t / 2, U.km), "distance", R`C'est un aller-retour : $\dfrac{${f(C * t)}}{2} = ${f(C * t / 2)}\ \mathrm{km}$.`),
      q("Pourquoi n'utilise-t-on pas un signal sonore ?", qcmMelange("le son ne se propage pas dans le vide", "le son est trop grave", "le son est absorbé par le laser"), "information", "Il n'y a pas de matière entre la Terre et la Lune."),
    ] }; }),
  exo(3, () => { const h = entier(4, 12), a = choix([20, 30, 40]), k = choix([2, 3, 5]); return {
    titre: "Théâtre d'ombres",
    enonce: `Une petite lampe éclaire une marionnette opaque de ${v(h, U.cm)} de haut, placée à ${v(a, U.cm)} de la lampe. Un écran est placé derrière elle, parallèlement, à ${v(k * a, U.cm)} de la lampe.`,
    questions: [
      q("Hauteur de l'ombre sur l'écran :", rep(h * k, U.cm), "ombre", R`Thalès : $\dfrac{${k * a}}{${a}} \times ${h} = ${h * k}\ \mathrm{cm}$.`),
      q("On rapproche la marionnette de la lampe. Son ombre sur l'écran :", qcmMelange("grandit", "rapetisse", "ne change pas"), "ombre", "Les rayons qui passent par ses bords s'écartent davantage."),
      q("La zone de la marionnette qui ne reçoit pas de lumière s'appelle :", qcmMelange("l'ombre propre", "l'ombre portée", "le cône d'ombre"), "ombre", "L'ombre portée est celle qui se forme sur l'écran."),
      q("La formation des ombres s'explique par :", qcmMelange("la propagation rectiligne de la lumière", "la vitesse de la lumière", "l'écho"), "rayon", "La lumière ne contourne pas l'objet opaque."),
    ] }; }),
  exo(4, () => { const d = entier(6, 38) * 1e7, t = d / C; return {
    titre: "Piloter un robot sur Mars",
    enonce: R`Un robot explore Mars, située ce jour-là à $${f(d)}\ \mathrm{km}$ de la Terre. On communique avec lui par ondes radio, qui se propagent à $300\,000\ \mathrm{km/s}$.`,
    questions: [
      q("Durée du trajet d'un signal entre la Terre et Mars, en s :", rep(t, U.s), "vitesse", R`$t = \dfrac{${f(d)}}{300\,000} ${eg(t)}\ \mathrm{s}$.`),
      q("Cette durée en minutes :", rep(t / 60, U.min), "vitesse", R`$\dfrac{${f(t)}}{60} ${eg(t / 60)}\ \mathrm{min}$.`),
      q("Durée minimale, en minutes, entre l'envoi d'un ordre et la réception de l'image qui montre son effet :", rep(t / 30, U.min), "distance", R`Il faut un aller et un retour : $2 \times ${f(t / 60)} ${eg(t / 30)}\ \mathrm{min}$.`),
      q("Quand la Terre envoie un ordre, le récepteur est :", qcmMelange("l'antenne du robot", "l'antenne sur Terre", "l'espace vide"), "chaine", "Émetteur : antenne terrestre ; récepteur : antenne du robot."),
      q("Le robot ne peut pas être piloté en direct parce que :", qcmMelange("le signal met plusieurs minutes à arriver", "les ondes radio ne traversent pas le vide", "le robot n'a pas de récepteur"), "information", "Il doit donc éviter seul les obstacles."),
    ] }; }),
  exo(5, () => { const d = entier(4, 9) * 1000; return {
    titre: "Fibre optique ou satellite ?",
    enonce: R`Un message doit parcourir ${v(d, U.km)} entre deux villes. Par fibre optique, la lumière se propage à $200\,000\ \mathrm{km/s}$. Par satellite, les ondes radio montent jusqu'à un satellite situé à $36\,000\ \mathrm{km}$ d'altitude puis redescendent, à $300\,000\ \mathrm{km/s}$ (on compte $72\,000\ \mathrm{km}$).`,
    questions: [
      q("Durée du trajet par fibre, en ms :", rep(d / 200, U.ms), "vitesse", R`$t = \dfrac{${f(d)}}{200\,000} = ${f(d / 200000)}\ \mathrm{s} = ${f(d / 200)}\ \mathrm{ms}$.`),
      q("Durée du trajet par satellite, en ms :", rep(240, U.ms), "vitesse", R`$t = \dfrac{72\,000}{300\,000} = 0{,}24\ \mathrm{s} = 240\ \mathrm{ms}$.`),
      q("Combien de fois la fibre est-elle plus rapide pour ce message ?", rep(240 / (d / 200)), "information", R`$\dfrac{240}{${f(d / 200)}} ${eg(48000 / d)}$.`),
      q("Le signal qui circule dans la fibre est :", qcmMelange("lumineux", "sonore", "radio"), "chaine", "La fibre optique guide la lumière (souvent infrarouge)."),
      q("Pourquoi la lumière va-t-elle moins vite dans la fibre que dans le vide ?", qcmMelange("elle se propage dans du verre", "la fibre est trop fine", "la fibre est froide"), "vitesse", "Dans un milieu matériel transparent, la lumière est plus lente que dans le vide."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
