// Banque d'exercices interactifs : Cinquième, La pensée informatique (séquences, réponse, boucles simples).
import { entier, choix, melanger, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, blocs } from "../college-maths.js";

const competences = {
  sequence: comp("Programme et instructions", "1. Programme et instructions"),
  entrees: comp("Entrées et sorties", "2. Entrées et sorties"),
  expression: fiche("Traduire une formule en expression informatique", "Traduire une formule en expression informatique"),
  prevoir: fiche("Prévoir le résultat d'un programme", "Prévoir le résultat d'un programme"),
  boucle: comp("Répéter avec une boucle", "4. Répéter avec une boucle"),
  polygone: fiche("Tracer un polygone régulier", "Tracer un polygone régulier"),
  modifier: fiche("Repérer une boucle et corriger un programme", "Repérer une boucle et corriger un programme"),
};
const DEBUT = [0, "debut", "quand le drapeau vert est cliqué"], STYLO = [0, "stylo", "stylo en position d'écriture"];
const dire = (x, n = 0) => [n, "dire", `dire ${x}`];
const repeter = (k, n = 0) => [n, "boucle", `répéter ${k} fois`];
const demander = (t = "Choisis un nombre", n = 0) => [n, "capteur", `demander « ${t} » et attendre`];
const avancer = (x, n = 0) => [n, "mvt", `avancer de ${x} pas`];
const tourner = (a, n = 0, s = "droite") => [n, "mvt", `tourner à ${s} de ${a} degrés`];
const POLY = { 3: "un triangle équilatéral", 4: "un carré", 5: "un pentagone régulier", 6: "un hexagone régulier" };
const DIR = ["vers la droite", "vers le bas", "vers la gauche", "vers le haut"];

const automatismes = [
  () => { const [a, b, r] = [entier(2, 6), entier(1, 9), entier(2, 9)], [e, v, c] = choix([[`(réponse * ${a}) + ${b}`, r * a + b, `$${r} \\times ${a} + ${b}$`], [`(réponse + ${b}) * ${a}`, (r + b) * a, `$(${r} + ${b}) \\times ${a}$`], [`${a} * (réponse + ${b})`, a * (r + b), `$${a} \\times (${r} + ${b})$`]]); return q(`L'utilisateur tape $${r}$. Quel nombre le lutin dit-il ?${blocs(DEBUT, demander(), dire(e))}`, valeur(v), "prevoir", `${c} $= ${v}$.`); },
  () => { const r = 2 * entier(2, 9), b = entier(1, 9), [e, v] = choix([["réponse * réponse", r * r], [`(réponse / 2) + ${b}`, r / 2 + b], [`réponse + réponse + ${b}`, 2 * r + b]]); return q(`La réponse de l'utilisateur est $${r}$. Quelle est la valeur de l'expression \`${e}\` ?`, valeur(v), "expression", `On remplace « réponse » par $${r}$ : $${v}$.`); },
  () => { const [n, a] = [entier(3, 9), 5 * entier(2, 9)]; return q(`De combien de pas le lutin avance-t-il en tout ?${blocs(DEBUT, repeter(n), avancer(a, 1))}`, valeur(n * a), "boucle", `$${n} \\times ${a} = ${n * a}$.`); },
  () => { const [n, a, b, c] = [entier(3, 6), 10 * entier(1, 4), 10 * entier(1, 4), 10 * entier(1, 5)]; return q(`De combien de pas le lutin avance-t-il en tout ?${blocs(DEBUT, avancer(c), repeter(n), avancer(a, 1), avancer(b + 5, 1))}`, valeur(c + n * (a + b + 5)), "boucle", `$${c} + ${n} \\times (${a} + ${b + 5}) = ${c + n * (a + b + 5)}$.`); },
  () => { const n = entier(3, 6), l = 10 * entier(3, 9); return q(`Quelle figure ce programme trace-t-il ?${blocs(DEBUT, STYLO, repeter(n), avancer(l, 1), tourner(360 / n, 1))}`, qcm([3, 4, 5, 6].map((k) => POLY[k]), n - 3), "polygone", `$${n}$ côtés de même longueur et $${n} \\times ${360 / n} = 360$ degrés : ${POLY[n]}.`); },
  () => { const n = choix([3, 4, 5, 6, 8, 9, 10, 12]); return choix([true, false]) ? q(`Pour tracer un polygone régulier à $${n}$ côtés avec une boucle, de combien de degrés faut-il tourner à chaque tour ?`, valeur(360 / n), "polygone", `$360 \\div ${n} = ${360 / n}$.`) : q(`Dans une boucle qui trace un polygone régulier, on tourne de $${360 / n}$ degrés à chaque tour. Combien de fois faut-il répéter ?`, valeur(n), "polygone", `$360 \\div ${360 / n} = ${n}$.`); },
  () => { const n = entier(3, 6), l = 10 * entier(3, 12); return q(`Quel est le périmètre de la figure tracée, en pas ?${blocs(DEBUT, STYLO, repeter(n), avancer(l, 1), tourner(360 / n, 1))}`, valeur(n * l), "polygone", `$${n} \\times ${l} = ${n * l}$.`); },
  () => { const t = Array.from({ length: entier(1, 3) }, () => choix(["droite", "gauche"])), d = (((t.reduce((s, x) => s + (x === "droite" ? 1 : -1), 0)) % 4) + 4) % 4; return q(`Le lutin regarde vers la droite. Dans quelle direction regarde-t-il à la fin ?${blocs(DEBUT, ...t.flatMap((x) => [avancer(10 * entier(2, 6)), tourner(90, 0, x)]))}`, qcm(DIR, d), "sequence", `On suit chaque quart de tour : il regarde ${DIR[d]}.`); },
  () => {
    const a = entier(2, 6), b = entier(1, 9), [f, e, x, y] = choix([[`${a}x + ${b}`, `${a} * réponse + ${b}`, `${a} * (réponse + ${b})`, `${a} + réponse + ${b}`], [`${a}(x + ${b})`, `${a} * (réponse + ${b})`, `${a} * réponse + ${b}`, `${a} + réponse * ${b}`], ["x^2", "réponse * réponse", "réponse * 2", "réponse + réponse"], [`\\dfrac{x + ${b}}{${a}}`, `(réponse + ${b}) / ${a}`, `réponse + ${b} / ${a}`, `(réponse + ${b}) * ${a}`]]);
    return q(`$x$ est le nombre tapé par l'utilisateur. Quelle expression calcule $${f}$ ?`, qcmMelange(e, x, y), "expression", `C'est « ${e} ».`);
  },
  () => { const [i, r, c] = choix([["« demander … et attendre »", 0, "L'utilisateur fournit une donnée."], ["« dire réponse * 2 »", 1, "Le programme affiche un résultat."], ["un nombre tapé au clavier", 0, "C'est une donnée fournie au programme."], ["le dessin tracé par le lutin", 1, "C'est un résultat du programme."]]); return q(`${i[0] === "«" ? "Le bloc " : ""}${i[0] === "«" ? i : i[0].toUpperCase() + i.slice(1)} correspond à :`, qcm(["une entrée", "une sortie"], r), "entrees", c); },
  () => { const n = entier(3, 9), l = 10 * entier(3, 8), k = choix([2, 3]), t = choix([true, false]); return t ? q(`On veut que le lutin avance de $${n * l}$ pas en tout. Quel nombre faut-il écrire à la place des pointillés ?${blocs(DEBUT, repeter("…"), avancer(l, 1))}`, valeur(n), "modifier", `$${n * l} \\div ${l} = ${n}$.`) : q(`On veut agrandir le carré pour que son périmètre soit $${4 * l * k}$ pas. De combien de pas faut-il avancer à chaque tour ?${blocs(DEBUT, STYLO, repeter(4), avancer("…", 1), tourner(90, 1))}`, valeur(l * k), "modifier", `$${4 * l * k} \\div 4 = ${l * k}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Les instructions d'une séquence sont exécutées de haut en bas.", true, "L'ordre est important.", "sequence"],
      ["Une instruction placée après une boucle est répétée elle aussi.", false, "Seules les instructions placées à l'intérieur sont répétées.", "boucle"],
      ["À chaque nouvelle question, « réponse » garde l'ancienne valeur.", false, "Elle prend la nouvelle valeur.", "entrees"],
      ["`2 * (réponse + 1)` et `2 * réponse + 1` donnent toujours le même résultat.", false, "Pour $3$ : $8$ et $7$.", "expression"],
      ["Pour tracer un triangle équilatéral, on tourne de $60$ degrés à chaque sommet.", false, "On tourne de $360 \\div 3 = 120$ degrés.", "polygone"],
      ["Changer la longueur du côté dans la boucle d'un carré donne encore un carré.", true, "Seule sa taille change.", "modifier"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Le prix des places", () => {
    const p = entier(6, 12), n = entier(2, 6), m = entier(7, 12);
    return [`Voici un programme.${blocs(DEBUT, demander("Combien de places ?"), dire(`réponse * ${p}`))}`, [
      q("Quelle est l'entrée du programme ?", qcmMelange("le nombre de places", "le prix total", `le nombre ${p}`), "entrees", "C'est la donnée tapée par l'utilisateur."),
      q(`Que dit le lutin si l'on tape $${n}$ ?`, valeur(n * p), "prevoir", `$${n} \\times ${p} = ${n * p}$.`),
      q(`Le lutin dit $${m * p}$. Quel nombre a-t-on tapé ?`, valeur(m), "prevoir", `$${m * p} \\div ${p} = ${m}$.`),
    ]];
  }),
  exo(1, "Compter les pas", () => {
    const [n, a, b, c] = [entier(3, 6), 10 * entier(1, 5), 10 * entier(1, 4), 10 * entier(2, 6)];
    return [`Voici un programme.${blocs(DEBUT, avancer(c), repeter(n), avancer(a, 1), avancer(b, 1), avancer(c))}`, [
      q("De combien de pas le lutin avance-t-il pendant un tour de boucle ?", valeur(a + b), "boucle", `$${a} + ${b} = ${a + b}$.`),
      q("De combien de pas avance-t-il pendant toute la boucle ?", valeur(n * (a + b)), "boucle", `$${n} \\times ${a + b} = ${n * (a + b)}$.`),
      q("De combien de pas avance-t-il en tout ?", valeur(n * (a + b) + 2 * c), "prevoir", `$${c} + ${n * (a + b)} + ${c} = ${n * (a + b) + 2 * c}$.`),
    ]];
  }),
  exo(2, "Évaluer des expressions", () => {
    const r = 2 * entier(2, 6), a = entier(2, 5), b = entier(2, 9);
    return [`La réponse de l'utilisateur est $${r}$. Donner la valeur de chaque expression.`, [
      q(`\`réponse + ${a} * ${b}\``, valeur(r + a * b), "expression", `$${r} + ${a * b} = ${r + a * b}$.`),
      q(`\`(réponse + ${a}) * ${b}\``, valeur((r + a) * b), "expression", `$${r + a} \\times ${b} = ${(r + a) * b}$.`),
      q(`\`réponse * réponse - ${b}\``, valeur(r * r - b), "expression", `$${r * r} - ${b} = ${r * r - b}$.`),
      q(`\`(réponse / 2) + ${b}\``, valeur(r / 2 + b), "expression", `$${r / 2} + ${b} = ${r / 2 + b}$.`),
    ]];
  }),
  exo(2, "Deux polygones", () => {
    const [n, m] = melanger([3, 4, 5, 6]), l = 10 * entier(3, 9);
    return [`Voici un programme.${blocs(DEBUT, STYLO, repeter(n), avancer(l, 1), tourner(360 / n, 1))}`, [
      q("Quelle figure trace-t-il ?", qcm([3, 4, 5, 6].map((k) => POLY[k]), n - 3), "polygone", `$${n}$ côtés de même longueur : ${POLY[n]}.`),
      q("Quel est son périmètre, en pas ?", valeur(n * l), "polygone", `$${n} \\times ${l} = ${n * l}$.`),
      q(`On veut maintenant tracer ${POLY[m]}. Combien de fois faut-il répéter ?`, valeur(m), "modifier", `Autant de fois qu'il y a de côtés : $${m}$.`),
      q("De combien de degrés faut-il alors tourner ?", valeur(360 / m), "modifier", `$360 \\div ${m} = ${360 / m}$.`),
    ]];
  }),
  exo(3, "Un rectangle", () => {
    const a = 10 * entier(7, 12), b = 10 * entier(3, 6);
    return [`On veut tracer un rectangle de $${a}$ pas sur $${b}$ pas.${blocs(DEBUT, STYLO, repeter("x"), avancer(a, 1), tourner("y", 1), avancer("z", 1), tourner("y", 1))}`, [
      q("Par quel nombre remplacer $x$ ?", valeur(2), "boucle", "Chaque tour trace une longueur et une largeur : il faut $2$ tours."),
      q("Par quel nombre remplacer $y$ ?", valeur(90), "polygone", "Les angles d'un rectangle sont droits."),
      q("Par quel nombre remplacer $z$ ?", valeur(b), "modifier", `C'est la largeur : $${b}$ pas.`),
      q("Quelle est la longueur totale du tracé, en pas ?", valeur(2 * (a + b)), "prevoir", `$2 \\times (${a} + ${b}) = ${2 * (a + b)}$.`),
    ]];
  }),
  exo(3, "Chercher l'erreur", () => {
    const l = 10 * entier(3, 8), [a, n, e] = choix([[180, 4, "Il fait des allers et retours sur un segment."], [90, 3, "Il trace trois côtés d'un carré : la figure n'est pas fermée."], [90, 5, "Il trace un carré, puis repasse sur le premier côté."]]);
    return [`Emma veut tracer un carré, une seule fois, avec ce programme.${blocs(DEBUT, STYLO, repeter(n), avancer(l, 1), tourner(a, 1))}`, [
      q("Que fait le lutin ?", qcmMelange(e, ...["Il fait des allers et retours sur un segment.", "Il trace trois côtés d'un carré : la figure n'est pas fermée.", "Il trace un carré, puis repasse sur le premier côté."].filter((x) => x !== e)), "modifier", e),
      q("Quel nombre faut-il dans « répéter … fois » ?", valeur(4), "modifier", "Un carré a $4$ côtés."),
      q("De combien de degrés faut-il tourner ?", valeur(90), "modifier", "$360 \\div 4 = 90$."),
      q("Combien de pas le lutin parcourt-il avec le programme d'Emma, sans correction ?", valeur(n * l), "prevoir", `$${n} \\times ${l} = ${n * l}$.`),
    ]];
  }),
  exo(3, "L'escalier", () => {
    const [h, l, n] = [5 * entier(2, 6), 5 * entier(4, 8), entier(4, 9)];
    return [`Le lutin regarde vers la droite et trace un escalier.${blocs(DEBUT, STYLO, repeter(n), tourner(90, 1, "gauche"), avancer(h, 1), tourner(90, 1), avancer(l, 1))}`, [
      q("Combien de marches trace-t-il ?", valeur(n), "boucle", "Une marche par tour de boucle."),
      q("À quelle hauteur est-il à la fin, en pas ?", valeur(n * h), "prevoir", `$${n} \\times ${h} = ${n * h}$.`),
      q("À quelle distance horizontale du départ est-il, en pas ?", valeur(n * l), "prevoir", `$${n} \\times ${l} = ${n * l}$.`),
      q("Quelle est la longueur totale du tracé, en pas ?", valeur(n * (h + l)), "boucle", `$${n} \\times (${h} + ${l}) = ${n * (h + l)}$.`),
    ]];
  }),
  exo(4, "Un programme de calcul", () => {
    const k = entier(2, 5), a = entier(2, 6), x = entier(3, 9), y = entier(11, 20);
    return [`Voici un programme.${blocs(DEBUT, demander(), dire(`((réponse + ${a}) * ${k}) - ${a * k}`))}`, [
      q(`Que dit le lutin si l'on tape $${x}$ ?`, valeur(k * x), "prevoir", `$(${x} + ${a}) \\times ${k} - ${a * k} = ${(x + a) * k} - ${a * k} = ${k * x}$.`),
      q(`Que dit le lutin si l'on tape $${y}$ ?`, valeur(k * y), "prevoir", `$${(y + a) * k} - ${a * k} = ${k * y}$.`),
      q("Par quelle expression plus courte peut-on remplacer le calcul ?", qcmMelange(`${k} * réponse`, `réponse + ${k}`, `${k} * réponse + ${a}`), "expression", `$${k}(x + ${a}) - ${a * k} = ${k}x$.`),
    ]];
  }),
  exo(4, "Deux questions", () => {
    const [a, b, c] = [entier(3, 9), entier(3, 9), entier(2, 5)];
    return [`Voici un programme.${blocs(DEBUT, repeter(2), demander("Longueur du côté ?", 1), dire(`réponse * ${c}`, 1))}`, [
      q(`On tape $${a}$, puis $${b}$. Quel est le premier nombre dit par le lutin ?`, valeur(a * c), "entrees", `$${a} \\times ${c} = ${a * c}$.`),
      q("Quel est le second nombre dit par le lutin ?", valeur(b * c), "entrees", `« réponse » vaut maintenant $${b}$ : $${b} \\times ${c} = ${b * c}$.`),
      q("Quel nombre faut-il écrire dans « répéter … fois » pour traiter $10$ longueurs ?", valeur(10), "modifier", "Une question est posée à chaque tour."),
      q("On veut que le lutin dise le périmètre d'un carré. Quelle expression faut-il écrire ?", qcmMelange("réponse * 4", "réponse + 4", "réponse * réponse"), "expression", "Le périmètre est $4$ fois la longueur du côté."),
    ]];
  }),
  exo(5, "La rosace", () => {
    const n = choix([5, 6, 8, 9, 10, 12]), l = 10 * entier(3, 6), m = choix([4, 15, 18, 20]);
    return [`Voici un programme avec une boucle dans une boucle.${blocs(DEBUT, STYLO, repeter(n), repeter(4, 1), avancer(l, 2), tourner(90, 2), tourner(360 / n, 1))}`, [
      q("Combien de carrés le lutin trace-t-il ?", valeur(n), "boucle", "La boucle intérieure trace un carré ; elle est exécutée une fois par tour de la boucle extérieure."),
      q(`Combien de fois l'instruction « avancer de ${l} pas » est-elle exécutée ?`, valeur(4 * n), "boucle", `$${n} \\times 4 = ${4 * n}$.`),
      q("Quelle distance parcourt-il en tout, en pas ?", valeur(4 * n * l), "prevoir", `$${4 * n} \\times ${l} = ${4 * n * l}$.`),
      q(`On veut une rosace de $${m}$ carrés régulièrement répartis. De combien de degrés faut-il tourner entre deux carrés ?`, valeur(360 / m), "modifier", `$360 \\div ${m} = ${360 / m}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
