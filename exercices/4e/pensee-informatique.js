// Banque d'exercices interactifs : Quatrième, La pensée informatique (programmes par blocs).
import { entier, choix, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, blocs } from "../college-maths.js";

const competences = {
  sequence: comp("Séquence et boucle", "1. Rappels : séquence et boucle"),
  variables: comp("Variables", "2. Variables"),
  suivre: fiche("Suivre un programme pas à pas", "Suivre un programme pas à pas"),
  compteur: fiche("Utiliser un compteur ou un total", "Utiliser un compteur ou un total"),
  condition: comp("Conditions", "4. Conditions"),
  si: fiche("Écrire une instruction conditionnelle", "Écrire une instruction conditionnelle"),
  modifier: fiche("Modifier un programme", "Modifier un programme"),
};

const DEBUT = [0, "debut", "quand le drapeau vert est cliqué"];
const mettre = (v, x, n = 0) => [n, "var", `mettre ${v} à ${x}`];
const ajouter = (v, x, n = 0) => [n, "var", `ajouter ${x} à ${v}`];
const dire = (x, n = 0) => [n, "dire", `dire ${x}`];
const repeter = (k, n = 0) => [n, "boucle", `répéter ${k} fois`];
const si = (c, n = 0) => [n, "si", `si ${c} alors`];
const sinon = (n = 0) => [n, "si", "sinon"];
const demander = (t, n = 0) => [n, "capteur", `demander « ${t} » et attendre`];
const avancer = (x, n = 0) => [n, "mvt", `avancer de ${x} pas`];
const tourner = (a, n = 0) => [n, "mvt", `tourner à droite de ${a} degrés`];
const stylo = [0, "stylo", "stylo en position d'écriture"];
const POLY = { 3: "un triangle équilatéral", 4: "un carré", 5: "un pentagone régulier", 6: "un hexagone régulier" };

const automatismes = [
  () => { const a = entier(1, 9), b = entier(2, 9), c = entier(2, 5); return q(`Quel nombre le lutin dit-il ?${blocs(DEBUT, mettre("x", a), ajouter("x", b), mettre("x", `x * ${c}`), dire("x"))}`, valeur((a + b) * c), "variables", `$x$ vaut $${a}$, puis $${a + b}$, puis $${a + b} \\times ${c} = ${(a + b) * c}$.`); },
  () => { const a = entier(1, 9), b = entier(2, 9), c = entier(2, 5); return q(`Quel nombre le lutin dit-il ?${blocs(DEBUT, mettre("x", a), mettre("x", `x * ${c}`), ajouter("x", b), dire("x"))}`, valeur(a * c + b), "suivre", `$x$ vaut $${a}$, puis $${a * c}$, puis $${a * c} + ${b} = ${a * c + b}$.`); },
  () => { const a = entier(2, 9), b = entier(10, 20); return q(`Quelle est la valeur de $y$ à la fin ?${blocs(DEBUT, mettre("x", a), mettre("y", b), mettre("y", "x"), mettre("x", "x + 1"))}`, valeur(a), "variables", `$y$ prend la valeur de $x$ à ce moment-là, $${a}$. Changer $x$ ensuite ne modifie pas $y$.`); },
  () => { const x = entier(3, 12), k = entier(2, 6), b = entier(1, 9); return q(`L'utilisateur répond $${x}$. Quel nombre le lutin dit-il ?${blocs(DEBUT, demander("Quel nombre ?"), mettre("n", "réponse"), mettre("n", `n * ${k}`), ajouter("n", b), dire("n"))}`, valeur(x * k + b), "suivre", `$${x} \\times ${k} + ${b} = ${x * k + b}$.`); },
  () => { const n = entier(3, 8), k = entier(2, 7), a = entier(0, 10); return q(`Quel nombre le lutin dit-il ?${blocs(DEBUT, mettre("total", a), repeter(n), ajouter("total", k, 1), dire("total"))}`, valeur(a + n * k), "compteur", `On ajoute $${n}$ fois $${k}$ : $${a} + ${n} \\times ${k} = ${a + n * k}$.`); },
  () => { const n = entier(3, 6); return q(`Quel nombre le lutin dit-il ?${blocs(DEBUT, mettre("i", 0), mettre("total", 0), repeter(n), ajouter("i", 1, 1), ajouter("total", "i", 1), dire("total"))}`, valeur((n * (n + 1)) / 2), "compteur", `$i$ prend les valeurs $1$ à $${n}$ : $${Array.from({ length: n }, (_, i) => i + 1).join(" + ")} = ${(n * (n + 1)) / 2}$.`); },
  () => {
    const s = entier(5, 15), x = s + entier(-3, 3), v = x > s, r = v ? 2 * x : x + 10;
    return q(`L'utilisateur répond $${x}$. Quel nombre le lutin dit-il ?${blocs(DEBUT, demander("Quel nombre ?"), si(`réponse > ${s}`), dire("réponse * 2", 1), sinon(), dire("réponse + 10", 1))}`, valeur(r), "si", `$${x} > ${s}$ est ${v ? `vrai : $2 \\times ${x} = ${r}$` : `faux : $${x} + 10 = ${r}$`}.`);
  },
  () => {
    const s = entier(5, 12), x = s + choix([-2, 0, 0, 3]), [o, v] = choix([["<", x < s], [">", x > s], ["=", x === s]]);
    return q(`$x$ vaut $${x}$. La condition « $x ${o} ${s}$ » est-elle vraie ?`, vraiFaux(v), "condition", `$${x} ${o} ${s}$ est ${v ? "vrai" : "faux"}.`);
  },
  () => {
    const m = choix([2, 3, 5]), x = entier(10, 40), v = x % m === 0;
    return q(`$n$ vaut $${x}$. La condition « $(n \\text{ modulo } ${m}) = 0$ » est-elle vraie ?`, vraiFaux(v), "condition", `Le reste de la division de $${x}$ par $${m}$ est $${x % m}$. La condition est vraie quand $n$ est un multiple de $${m}$.`);
  },
  () => {
    const n = choix([3, 4, 5, 6]), l = 10 * entier(3, 10), t = choix([true, false]);
    return t ? q(`Quelle figure ce programme trace-t-il ?${blocs(DEBUT, stylo, repeter(n), avancer(l, 1), tourner(360 / n, 1))}`, qcm([3, 4, 5, 6].map((k) => POLY[k]), n - 3), "sequence", `$${n}$ côtés de même longueur, et $${n} \\times ${360 / n} = 360$ degrés : ${POLY[n]}.`)
      : q(`Quelle est la longueur totale du tracé, en pas ?${blocs(DEBUT, stylo, repeter(n), avancer(l, 1), tourner(360 / n, 1))}`, valeur(n * l), "sequence", `$${n} \\times ${l} = ${n * l}$ pas.`);
  },
  () => {
    const n = choix([5, 6, 8, 9, 10, 12]);
    return q(`On modifie le programme du carré pour tracer un polygone régulier à $${n}$ côtés. De combien de degrés faut-il tourner à chaque tour ?${blocs(DEBUT, stylo, repeter(n), avancer(40, 1), tourner("…", 1))}`, valeur(360 / n), "modifier", `$360 \\div ${n} = ${360 / n}$ degrés.`);
  },
  () => {
    const [e, b, f1, f2, c, k] = choix([
      ["Quel bloc place-t-on avant la boucle pour calculer une somme dans « total » ?", "mettre total à 0", "ajouter 1 à total", "dire total", "On initialise le total.", "compteur"],
      ["Quel bloc place-t-on dans la boucle pour compter les tours dans « i » ?", "ajouter 1 à i", "mettre i à 1", "mettre i à 0", "Le compteur augmente de $1$ à chaque tour.", "compteur"],
      ["Quel bloc permet de conserver la réponse de l'utilisateur dans une variable ?", "mettre âge à réponse", "ajouter 1 à réponse", "dire réponse", "« réponse » change à chaque nouvelle question.", "variables"],
    ]);
    return q(e, qcmMelange(b, f1, f2), k, c);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Dans « si … alors … sinon », les deux blocs d'instructions sont exécutés.", false, "Un seul des deux est exécuté, selon la condition.", "si"],
      ["« mettre x à 5 » efface l'ancienne valeur de x.", true, "La nouvelle valeur remplace l'ancienne.", "variables"],
      ["« ajouter 3 à x » et « mettre x à x + 3 » ont le même effet.", true, "Les deux augmentent x de $3$.", "variables"],
      ["Une condition peut être vraie, fausse ou égale à un nombre.", false, "Elle est soit vraie, soit fausse.", "condition"],
      ["Les instructions placées après une boucle sont répétées.", false, "Seules les instructions placées à l'intérieur le sont.", "sequence"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Suivre une variable", () => {
    const a = entier(2, 9), b = entier(1, 9), c = entier(2, 5), d = entier(1, 6);
    return [`Voici un programme.${blocs(DEBUT, mettre("x", a), ajouter("x", b), mettre("x", `x * ${c}`), ajouter("x", -d), dire("x"))}`, [
      q("Valeur de $x$ après la deuxième instruction sur $x$ :", valeur(a + b), "suivre", `$${a} + ${b} = ${a + b}$.`),
      q("Valeur de $x$ après la troisième :", valeur((a + b) * c), "suivre", `$${a + b} \\times ${c} = ${(a + b) * c}$.`),
      q("Nombre dit par le lutin :", valeur((a + b) * c - d), "suivre", `$${(a + b) * c} - ${d} = ${(a + b) * c - d}$.`),
    ]];
  }),
  exo(1, "Le prix d'une entrée", () => {
    const s = entier(10, 14), p = entier(4, 6), g = p + entier(2, 4);
    return [`Ce programme donne le prix d'une entrée, en euros.${blocs(DEBUT, demander("Quel est ton âge ?"), si(`réponse < ${s}`), dire(p, 1), sinon(), dire(g, 1))}`, [
      q(`Prix pour une personne de $${s - 2}$ ans :`, valeur(p), "si", `$${s - 2} < ${s}$ est vrai.`),
      q(`Prix pour une personne de $${s + 5}$ ans :`, valeur(g), "si", `$${s + 5} < ${s}$ est faux.`),
      q(`Prix pour une personne de $${s}$ ans :`, valeur(g), "condition", `$${s} < ${s}$ est faux : on exécute le bloc « sinon ».`),
    ]];
  }),
  exo(2, "Un programme de calcul", () => {
    const a = entier(2, 5), b = entier(1, 9), x = entier(2, 9), z = entier(3, 12);
    return [`Voici un programme.${blocs(DEBUT, demander("Choisis un nombre"), mettre("n", "réponse"), mettre("n", `n + ${b}`), mettre("n", `n * ${a}`), dire("n"))}`, [
      q(`Que dit le lutin si l'on répond $${x}$ ?`, valeur((x + b) * a), "suivre", `$(${x} + ${b}) \\times ${a} = ${(x + b) * a}$.`),
      q("Quelle expression traduit ce programme pour un nombre $x$ ?", qcmMelange(`$${a}(x + ${b})$`, `$${a}x + ${b}$`, `$x + ${a * b}$`), "variables", "L'addition est faite avant la multiplication."),
      q(`Le lutin dit $${(z + b) * a}$. Quel nombre a-t-on donné ?`, valeur(z), "suivre", `$${(z + b) * a} \\div ${a} = ${z + b}$, puis $${z + b} - ${b} = ${z}$.`),
    ]];
  }),
  exo(2, "La tirelire", () => {
    const d = entier(5, 30), k = entier(3, 9), n = entier(6, 12), m = n + entier(2, 6);
    return [`Ce programme calcule l'argent dans une tirelire, en euros, au bout de plusieurs semaines.${blocs(DEBUT, mettre("tirelire", d), repeter(n), ajouter("tirelire", k, 1), dire("tirelire"))}`, [
      q("Combien y a-t-il au départ, en euros ?", valeur(d), "variables", `La variable commence à $${d}$.`),
      q("Quel nombre le lutin dit-il ?", valeur(d + n * k), "compteur", `$${d} + ${n} \\times ${k} = ${d + n * k}$.`),
      q(`On veut le montant au bout de $${m}$ semaines. Quel nombre faut-il écrire dans « répéter … fois » ?`, valeur(m), "modifier", "Un tour de boucle correspond à une semaine."),
      q("Quel sera alors ce montant, en euros ?", valeur(d + m * k), "modifier", `$${d} + ${m} \\times ${k} = ${d + m * k}$.`),
    ]];
  }),
  exo(3, "Ticket de caisse", () => {
    const p = [entier(3, 15), entier(3, 15), entier(3, 15)], t = p[0] + p[1] + p[2];
    return [`Voici un programme.${blocs(DEBUT, mettre("total", 0), repeter(3), demander("Prix ?", 1), ajouter("total", "réponse", 1), dire("total"))}`, [
      q(`Les réponses sont $${p[0]}$, $${p[1]}$ puis $${p[2]}$. Valeur de « total » après le deuxième tour :`, valeur(p[0] + p[1]), "compteur", `$${p[0]} + ${p[1]} = ${p[0] + p[1]}$.`),
      q("Nombre dit par le lutin :", valeur(t), "compteur", `$${p.join(" + ")} = ${t}$.`),
      q("On veut afficher le prix moyen. Par quoi remplace-t-on « dire total » ?", qcmMelange("dire total / 3", "dire total * 3", "dire réponse / 3"), "modifier", "La moyenne est la somme divisée par le nombre d'articles."),
      q("Que se passe-t-il si « mettre total à 0 » est placé dans la boucle ?", qcmMelange("Le lutin dit seulement le dernier prix.", "Rien ne change.", "Le lutin dit toujours 0."), "compteur", "Le total est remis à zéro à chaque tour, puis on ajoute le prix du tour."),
    ]];
  }),
  exo(3, "Pair ou impair", () => {
    const a = 2 * entier(3, 12), b = 2 * entier(3, 12) + 1;
    return [`Voici un programme.${blocs(DEBUT, demander("Un entier ?"), mettre("n", "réponse"), si("(n modulo 2) = 0"), mettre("n", "n / 2", 1), sinon(), mettre("n", "3 * n + 1", 1), dire("n"))}`, [
      q(`Que dit le lutin si l'on répond $${a}$ ?`, valeur(a / 2), "si", `$${a}$ est pair : $${a} \\div 2 = ${a / 2}$.`),
      q(`Que dit le lutin si l'on répond $${b}$ ?`, valeur(3 * b + 1), "si", `$${b}$ est impair : $3 \\times ${b} + 1 = ${3 * b + 1}$.`),
      q("Si l'on donne un nombre impair, le résultat est toujours :", qcmMelange("pair", "impair", "un multiple de $3$"), "condition", "Le triple d'un nombre impair est impair ; en ajoutant $1$, on obtient un nombre pair."),
    ]];
  }),
  exo(4, "Une spirale", () => {
    const a = 10 * entier(1, 3), k = choix([5, 10]), n = entier(4, 6), der = a + (n - 1) * k, S = (n * (a + der)) / 2;
    return [`Ce programme trace une spirale.${blocs(DEBUT, stylo, mettre("côté", a), repeter(n), avancer("côté", 1), tourner(90, 1), ajouter("côté", k, 1))}`, [
      q("Longueur du deuxième segment, en pas :", valeur(a + k), "compteur", `$${a} + ${k} = ${a + k}$.`),
      q("Longueur du dernier segment, en pas :", valeur(der), "compteur", `On a ajouté $${n - 1}$ fois $${k}$ avant de le tracer : $${a} + ${n - 1} \\times ${k} = ${der}$.`),
      q("Valeur de « côté » à la fin du programme :", valeur(der + k), "suivre", `Un dernier ajout est fait après le dernier tracé : $${der} + ${k} = ${der + k}$.`),
      q("Longueur totale de la spirale, en pas :", valeur(S), "compteur", `$${Array.from({ length: n }, (_, i) => a + i * k).join(" + ")} = ${S}$.`),
    ]];
  }),
  exo(4, "Le plus grand de trois nombres", () => {
    let a, b, c; do { a = entier(5, 30); b = entier(5, 30); c = entier(5, 30); } while (new Set([a, b, c]).size < 3);
    const m = Math.max(a, b), M = Math.max(m, c);
    return [`Voici un programme.${blocs(DEBUT, demander("Nombre 1 ?"), mettre("max", "réponse"), repeter(2), demander("Nombre suivant ?", 1), si("réponse > max", 1), mettre("max", "réponse", 2), dire("max"))}`, [
      q(`Les réponses sont $${a}$, $${b}$ puis $${c}$. Valeur de « max » après le premier tour de boucle :`, valeur(m), "suivre", `On compare $${b}$ à $${a}$ : « max » vaut $${m}$.`),
      q("Nombre dit par le lutin :", valeur(M), "si", `On compare ensuite $${c}$ à $${m}$ : « max » vaut $${M}$.`),
      q("On veut obtenir le plus petit nombre. Quelle condition faut-il écrire ?", qcmMelange("réponse < max", "réponse = max", "max < réponse"), "modifier", "On remplace la valeur gardée quand la réponse est plus petite."),
      q("On veut traiter $10$ nombres. Quel nombre faut-il écrire dans « répéter … fois » ?", valeur(9), "modifier", "Le premier nombre est demandé avant la boucle : il en reste $9$."),
    ]];
  }),
  exo(5, "Compter les multiples", () => {
    const m = choix([3, 4, 5]), n = entier(17, 40), k = Math.floor(n / m), S = (m * k * (k + 1)) / 2;
    return [`Voici un programme.${blocs(DEBUT, mettre("i", 0), mettre("c", 0), repeter(n), ajouter("i", 1, 1), si(`(i modulo ${m}) = 0`, 1), ajouter("c", 1, 2), dire("c"))}`, [
      q("Quelle est la dernière valeur prise par $i$ ?", valeur(n), "compteur", `$i$ augmente de $1$ pendant $${n}$ tours.`),
      q("Quel nombre le lutin dit-il ?", valeur(k), "si", `On compte les multiples de $${m}$ entre $1$ et $${n}$ : il y en a $${k}$, car $${k} \\times ${m} = ${k * m}$ et $${k + 1} \\times ${m} = ${(k + 1) * m} > ${n}$.`),
      q("On veut calculer la somme de ces multiples. Par quoi remplace-t-on « ajouter 1 à c » ?", qcmMelange("ajouter i à c", `ajouter ${m} à c`, "mettre c à i"), "modifier", "On ajoute le multiple lui-même."),
      q("Quelle somme le lutin dit-il alors ?", valeur(S), "modifier", `$${m} \\times (${Array.from({ length: k }, (_, i) => i + 1).join(" + ")}) = ${m} \\times ${(k * (k + 1)) / 2} = ${S}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
