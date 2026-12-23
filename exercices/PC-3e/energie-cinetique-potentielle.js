// Banque d'exercices interactifs : physique-chimie 3e, Énergie cinétique et énergie potentielle.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  cinetique: cours("L'énergie cinétique", "1. L'énergie cinétique"),
  calculer: fiche("Calculer une énergie cinétique", "Calculer une énergie cinétique"),
  influence: cours("Influence de la masse et de la vitesse", "2. Influence de la masse et de la vitesse"),
  vitesse: fiche("Retrouver une vitesse à partir de l'énergie cinétique", "Retrouver une vitesse à partir de l'énergie cinétique"),
  potentielle: cours("L'énergie potentielle de position", "3. L'énergie potentielle de position"),
  mecanique: cours("L'énergie mécanique et sa conservation", "4. L'énergie mécanique et sa conservation"),
  conversions: fiche("Décrire les conversions d'énergie", "Décrire les conversions d'énergie au cours d'un mouvement"),
  securite: cours("Énergie cinétique et sécurité routière", "5. Énergie cinétique et sécurité routière"),
};
const ec = (m, x) => 0.5 * m * x * x;
const calc = (m, x) => R`\dfrac{1}{2} \times ${f(m)} \times ${f(x)}^2 ${eg(ec(m, x))}\ \mathrm{J}`;

const automatismes = [
  () => { const m = entier(2, 90), x = entier(2, 12); return q(`Quelle est l'énergie cinétique d'un objet de ${v(m, U.kg)} qui se déplace à ${v(x, U.mps)} ?`, rep(ec(m, x), U.J), "calculer", R`$E_c = \dfrac{1}{2} m v^2 = ${calc(m, x)}$.`); },
  () => { const m = choix([50, 160, 200, 250, 400, 450]), x = entier(4, 30); return q(`Quelle est l'énergie cinétique d'une balle de ${v(m, U.g)} lancée à ${v(x, U.mps)} ?`, rep(ec(m / 1000, x), U.J), "calculer", R`On convertit : $${m}\ \mathrm{g} = ${f(m / 1000)}\ \mathrm{kg}$. $E_c = ${calc(m / 1000, x)}$.`); },
  () => { const m = choix([800, 1000, 1200, 1500]), k = choix([36, 54, 72, 90, 108]); return q(`Quelle est l'énergie cinétique, en joules, d'une voiture de ${v(m, U.kg)} roulant à ${v(k, U.kmh)} ?`, rep(ec(m, k / 3.6), U.J), "calculer", R`$${k}\ \mathrm{km/h} = ${f(k / 3.6)}\ \mathrm{m/s}$. $E_c = ${calc(m, k / 3.6)}$.`); },
  () => { const k = choix([2, 3, 4, 5, 10]); return q(`La vitesse d'un véhicule est multipliée par $${k}$. Par combien son énergie cinétique est-elle multipliée ?`, rep(k * k), "influence", R`L'énergie cinétique est proportionnelle au carré de la vitesse : $${k}^2 = ${k * k}$.`); },
  () => { const k = choix([2, 3, 4, 5, 10]); return q(`Un camion a une masse $${k}$ fois plus grande qu'une voiture et roule à la même vitesse. Par combien son énergie cinétique est-elle multipliée ?`, rep(k), "influence", `L'énergie cinétique est proportionnelle à la masse : elle est $${k}$ fois plus grande.`); },
  () => { const m = entier(2, 60), x = entier(2, 20); return q(`Un objet de ${v(m, U.kg)} a une énergie cinétique de ${v(ec(m, x), U.J)}. Quelle est sa vitesse ?`, rep(x, U.mps), "vitesse", R`$v = \sqrt{\dfrac{2 \times E_c}{m}} = \sqrt{\dfrac{2 \times ${f(ec(m, x))}}{${m}}} = \sqrt{${x * x}} = ${x}\ \mathrm{m/s}$.`); },
  () => { const c = entier(5, 90), p = entier(5, 90); return q(`Un objet a une énergie cinétique de ${v(c, U.J)} et une énergie potentielle de position de ${v(p, U.J)}. Quelle est son énergie mécanique ?`, rep(c + p, U.J, { rel: 0.004 }), "mecanique", R`$E_m = E_c + E_p = ${c} + ${p} = ${c + p}\ \mathrm{J}$.`); },
  () => { const M = entier(50, 200), p = entier(5, 45); return q(`En l'absence de frottements, l'énergie mécanique d'un objet reste égale à ${v(M, U.J)}. À un instant, son énergie potentielle de position vaut ${v(p, U.J)}. Que vaut son énergie cinétique ?`, rep(M - p, U.J), "mecanique", R`$E_c = E_m - E_p = ${M} - ${p} = ${M - p}\ \mathrm{J}$.`); },
  qcms("cinetique", [
    ["L'énergie cinétique d'un objet dépend :", R`$E_c = \dfrac{1}{2} m v^2$.`, "de sa masse et de sa vitesse", "de sa masse et de son altitude", "de sa vitesse seulement"],
    ["Quelle relation est correcte ?", "La vitesse est au carré, la masse ne l'est pas.", R`$E_c = \dfrac{1}{2} \times m \times v^2$`, R`$E_c = \dfrac{1}{2} \times m^2 \times v$`, R`$E_c = m \times g$`],
    ["Dans la relation de l'énergie cinétique, la vitesse s'exprime en :", "La masse est en kilogrammes et l'énergie en joules.", "m/s", "km/h", "km/s"],
    ["Un objet immobile a une énergie cinétique :", "Sa vitesse est nulle.", "nulle", "égale à son poids", "maximale"],
  ]),
  qcms("potentielle", [
    ["L'énergie potentielle de position d'un objet augmente quand :", "Elle dépend de la hauteur de l'objet au-dessus du sol.", "il monte", "il descend", "il va plus vite à la même hauteur"],
    ["À la même hauteur, lequel a la plus grande énergie potentielle de position ?", "Elle augmente aussi avec la masse.", "l'objet le plus lourd", "l'objet le plus léger", "les deux ont la même"],
  ]),
  qcms("conversions", [
    ["Pendant la chute d'une pomme (sans frottements), son énergie potentielle est convertie en énergie :", "Elle descend et va de plus en plus vite.", "cinétique", "chimique", "électrique"],
    ["Une balle lancée vers le haut monte. Pendant la montée :", "Elle ralentit et gagne de l'altitude.", "l'énergie cinétique diminue et l'énergie potentielle augmente", "les deux énergies augmentent", "l'énergie cinétique augmente et l'énergie potentielle diminue"],
    ["Quand une voiture freine, son énergie cinétique est convertie principalement en énergie :", "Les freins et les pneus s'échauffent.", "thermique", "potentielle", "chimique"],
  ]),
  vfs("securite", [
    ["À $100\\ \\mathrm{km/h}$, une voiture a une énergie cinétique 4 fois plus grande qu'à $50\\ \\mathrm{km/h}$.", true, "la vitesse double, donc l'énergie cinétique est multipliée par $2^2 = 4$."],
    ["La ceinture de sécurité et l'airbag rendent un choc moins violent en allongeant la durée de l'arrêt.", true, "l'énergie cinétique du passager est dissipée moins brutalement."],
    ["Une zone à $30\\ \\mathrm{km/h}$ ne change rien à la gravité d'un choc.", false, "l'énergie cinétique est presque 3 fois plus petite qu'à $50\\ \\mathrm{km/h}$."],
  ]),
];

const exercices = [
  exo(1, () => { const m = choix([50, 60, 70, 80]), x = entier(5, 10); return {
    titre: "Une cycliste",
    enonce: `Une cycliste et son vélo ont une masse totale de ${v(m, U.kg)}. Elle roule à ${v(x, U.mps)}.`,
    questions: [
      q("Énergie cinétique :", rep(ec(m, x), U.J), "calculer", `$E_c = ${calc(m, x)}$.`),
      q("Elle s'arrête. Son énergie cinétique devient :", rep(0, U.J, { abs: 0 }), "cinetique", "Vitesse nulle, donc énergie cinétique nulle."),
      q("Au freinage, l'énergie cinétique a été convertie en énergie :", qcmMelange("thermique", "chimique", "nucléaire"), "conversions", "Les patins ou les disques de frein s'échauffent."),
    ] }; }),
  exo(2, () => { const m = choix([900, 1000, 1200, 1400]); return {
    titre: "Rouler deux fois plus vite",
    enonce: `Une voiture de ${v(m, U.kg)} roule d'abord à $36\\ \\mathrm{km/h}$, puis à $72\\ \\mathrm{km/h}$.`,
    questions: [
      q("Première vitesse en m/s :", rep(10, U.mps), "calculer", R`$\dfrac{36}{3{,}6} = 10\ \mathrm{m/s}$.`),
      q("Énergie cinétique à $36\\ \\mathrm{km/h}$ :", rep(ec(m, 10), U.J), "calculer", `$E_c = ${calc(m, 10)}$.`),
      q("Énergie cinétique à $72\\ \\mathrm{km/h}$ :", rep(ec(m, 20), U.J), "calculer", `$E_c = ${calc(m, 20)}$.`),
      q("Par combien l'énergie cinétique a-t-elle été multipliée ?", rep(4), "influence", "La vitesse est multipliée par $2$, donc l'énergie cinétique par $2^2 = 4$."),
    ] }; }),
  exo(3, () => { const m = choix([0.2, 0.4, 0.5, 1, 2]), h = choix([5, 10, 20]), E = m * 10 * h; const x = Math.sqrt(20 * h); return {
    titre: "La chute d'une balle",
    enonce: R`Une balle de ${v(m, U.kg)} est lâchée sans vitesse d'une hauteur de ${v(h, U.m)}. On néglige les frottements. Au départ, son énergie potentielle de position est $E_p = m \times g \times h$ ; on prend $g = 10\ \mathrm{N/kg}$. Au niveau du sol, $E_p = 0$.`,
    questions: [
      q("Énergie potentielle au départ :", rep(E, U.J), "potentielle", R`$E_p = ${f(m)} \times 10 \times ${h} = ${f(E)}\ \mathrm{J}$.`),
      q("Énergie mécanique au départ :", rep(E, U.J), "mecanique", R`La vitesse est nulle, donc $E_c = 0$ et $E_m = E_p = ${f(E)}\ \mathrm{J}$.`),
      q("Énergie cinétique juste avant de toucher le sol :", rep(E, U.J), "mecanique", "L'énergie mécanique se conserve et l'énergie potentielle est devenue nulle."),
      q("Vitesse juste avant de toucher le sol :", rep(x, U.mps), "vitesse", R`$v = \sqrt{\dfrac{2 \times ${f(E)}}{${f(m)}}} = \sqrt{${20 * h}} ${eg(x)}\ \mathrm{m/s}$.`),
    ] }; }),
  exo(4, () => { const T = entier(60, 120) * 10, p2 = entier(10, 40) * 10, fr = entier(3, 9) * 10; return {
    titre: "Une descente en skateboard",
    enonce: `Un skateur part sans vitesse du haut d'une rampe. En haut, son énergie potentielle de position est de ${v(T, U.J)}. Au milieu de la rampe, elle vaut ${v(p2, U.J)}. En bas, elle est nulle.`,
    questions: [
      q("Sans frottements, énergie cinétique au milieu de la rampe :", rep(T - p2, U.J), "mecanique", R`$E_c = ${T} - ${p2} = ${T - p2}\ \mathrm{J}$.`),
      q("Sans frottements, énergie cinétique en bas :", rep(T, U.J), "mecanique", "Toute l'énergie potentielle a été convertie en énergie cinétique."),
      q(`En réalité, ${v(fr, U.J)} sont dissipés par les frottements. Énergie cinétique réelle en bas :`, rep(T - fr, U.J), "conversions", R`$${T} - ${fr} = ${T - fr}\ \mathrm{J}$.`),
      q("L'énergie dissipée est convertie en énergie :", qcmMelange("thermique", "chimique", "potentielle"), "conversions", "Les roues, le sol et l'air s'échauffent légèrement."),
    ] }; }),
  exo(5, () => { const m = choix([1000, 1200, 1500]), k = choix([90, 108, 126]), x = k / 3.6, E = ec(m, x), h = x * x / 20; return {
    titre: "Violence d'un choc",
    enonce: R`Une voiture de ${v(m, U.kg)} roule à ${v(k, U.kmh)}. Pour se représenter la violence d'un choc, on cherche de quelle hauteur il faudrait la laisser tomber pour qu'elle ait la même énergie en arrivant au sol. On donne $E_p = m \times g \times h$ avec $g = 10\ \mathrm{N/kg}$.`,
    questions: [
      q("Vitesse en m/s :", rep(x, U.mps), "calculer", R`$\dfrac{${k}}{3{,}6} = ${f(x)}\ \mathrm{m/s}$.`),
      q("Énergie cinétique :", rep(E, U.J), "calculer", `$E_c = ${calc(m, x)}$.`),
      q("Hauteur de chute équivalente :", rep(h, U.m), "mecanique", R`$h = \dfrac{E_p}{m \times g} = \dfrac{${f(E)}}{${f(m * 10)}} ${eg(h)}\ \mathrm{m}$, soit la hauteur d'un immeuble de plusieurs étages.`),
      q("Si la voiture roulait deux fois moins vite, cette hauteur serait :", qcmMelange("4 fois plus petite", "2 fois plus petite", "la même"), "securite", "L'énergie cinétique dépend du carré de la vitesse."),
      q("Le résultat dépend-il de la masse de la voiture ?", qcmMelange("la hauteur non, l'énergie oui", "la hauteur oui, l'énergie non", "les deux en dépendent"), "influence", R`$h = \dfrac{v^2}{2g}$ ne contient pas la masse, alors que l'énergie cinétique lui est proportionnelle.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
