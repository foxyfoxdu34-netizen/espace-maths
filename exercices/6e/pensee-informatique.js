// Banque d'exercices interactifs : Sixième, Initiation à la pensée informatique.
import { entier, choix, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, blocs, repere, COULEURS } from "../college-maths.js";

const competences = {
  sequence: comp("Instructions et séquences", "1. Instructions et séquences"),
  calcul: comp("Programmes de calcul : entrée et sortie", "2. Programmes de calcul : entrée et sortie"),
  executer: fiche("Exécuter un programme à la main", "Exécuter un programme à la main"),
  chemin: fiche("Coder un chemin", "Coder un chemin"),
  repeter: fiche("Trouver un motif à répéter", "Trouver un motif à répéter"),
  suite: fiche("Continuer une suite évolutive", "Continuer une suite évolutive"),
};
const DEBUT = [0, "debut", "quand le drapeau vert est cliqué"], STYLO = [0, "stylo", "stylo en position d'écriture"];
const avancer = (x, n = 0) => [n, "mvt", `avancer de ${x} pas`], tourner = (a, n = 0, s = "droite") => [n, "mvt", `tourner à ${s} de ${a} degrés`], rep = (k) => [0, "boucle", `répéter ${k} fois`];
const F = ["→", "↑", "←", "↓"], V = [[1, 0], [0, 1], [-1, 0], [0, -1]], DIR = ["vers la droite", "vers le haut", "vers la gauche", "vers le bas"], COL = "ABCDEFG";
const liste = (t) => t.map((x) => `$${x}$`).join(" ; ") + " ; …";
const pl = (n, s) => `$${n}$ ${s}${n > 1 ? "s" : ""}`;
// Chemin en trois morceaux de D à A : directions et longueurs
function chemin() {
  const d0 = 0, d1 = choix([1, 3]), n = [entier(1, 3), entier(2, 3), entier(1, 3)], D = [1, d1 === 1 ? 1 : 5], B = [D[0] + n[0], D[1]], C = [B[0], B[1] + V[d1][1] * n[1]], A = [C[0] + n[2], C[1]];
  return { n, d1, code: F[d0].repeat(n[0]) + F[d1].repeat(n[1]) + F[d0].repeat(n[2]), fig: repere({ x: [0, 8], y: [0, 6], axes: false, ux: 32, uy: 32, points: [["D", ...D], ["A", ...A]], vecteurs: [[D, B], [B, C], [C, A]].map(([de, vers]) => ({ de, vers, couleur: COULEURS.bleu })), alt: "Chemin fléché du point D au point A sur un quadrillage" }) };
}
const esp = (s) => [...s].join(" ");
// Trajet au hasard depuis une case, sans sortir de A1 à G7
function trajet(k) { let p, c, s; do { p = [entier(1, 5), entier(1, 5)]; c = [...p]; s = ""; for (let i = 0; i < k; i++) { const d = entier(0, 3); s += F[d]; c = [c[0] + V[d][0], c[1] + V[d][1]]; if (c.some((x) => x < 0 || x > 6)) { s = ""; break; } } } while (!s || (c[0] === p[0] && c[1] === p[1])); return { p, c, s }; }
const kase = ([x, y]) => `${COL[x]}${y + 1}`, GRILLE = "Les colonnes sont nommées de A à G, de gauche à droite, et les lignes de $1$ à $7$, de bas en haut.";

const automatismes = [
  () => { const x = entier(2, 12), a = entier(2, 9), k = entier(2, 6), t = choix([true, false]); return t ? q(`Programme : choisir un nombre, lui ajouter $${a}$, multiplier le résultat par $${k}$. Quelle est la sortie pour l'entrée $${x}$ ?`, valeur((x + a) * k), "calcul", `$${x} + ${a} = ${x + a}$, puis $${x + a} \\times ${k} = ${(x + a) * k}$.`) : q(`Programme : choisir un nombre, le multiplier par $${k}$, ajouter $${a}$ au résultat. Quelle est la sortie pour l'entrée $${x}$ ?`, valeur(x * k + a), "calcul", `$${x} \\times ${k} = ${x * k}$, puis $${x * k} + ${a} = ${x * k + a}$.`); },
  () => { const x = entier(2, 12), a = entier(2, 9), k = entier(2, 6); return q(`Programme : choisir un nombre, lui ajouter $${a}$, multiplier le résultat par $${k}$. La sortie est $${(x + a) * k}$. Quelle était l'entrée ?`, valeur(x), "calcul", `On remonte : $${(x + a) * k} \\div ${k} = ${x + a}$, puis $${x + a} - ${a} = ${x}$.`); },
  () => { const a = entier(1, 40), k = entier(2, 12), s = choix([1, -1]), d = s < 0 ? a + 5 * k : a, t = [0, 1, 2, 3].map((i) => d + s * k * i); return q(`Quel est le nombre suivant : ${liste(t)} ?`, valeur(d + 4 * s * k), "suite", `On ${s > 0 ? "ajoute" : "soustrait"} $${k}$ : $${d + 4 * s * k}$.`); },
  () => { const k = choix([2, 3, 10]), a = entier(1, 5), t = [0, 1, 2, 3].map((i) => a * k ** i); return q(`Quel est le nombre suivant : ${liste(t)} ?`, valeur(a * k ** 4), "suite", `On multiplie par $${k}$ : $${t[3]} \\times ${k} = ${a * k ** 4}$.`); },
  () => { const a = entier(1, 30), p = entier(3, 9), m = entier(1, p - 1), t = [a]; for (let i = 0; i < 6; i++) t.push(t[i] + (i % 2 ? -m : p)); return q(`Quel est le nombre suivant : ${liste(t.slice(0, 6))} ?`, valeur(t[6]), "suite", `On ajoute $${p}$, puis on soustrait $${m}$, et on recommence. Ici, on soustrait $${m}$ : $${t[6]}$.`); },
  () => { const { p, c, s } = trajet(entier(4, 5)); const autres = [[c[0], c[1] + 1], [c[0] + 1, c[1]], [c[0] - 1, c[1]], [c[0], c[1] - 1]].filter((z) => z.every((x) => x >= 0 && x <= 6)).map(kase); return q(`${GRILLE} Un robot part de la case ${kase(p)} et exécute : ${esp(s)}. Sur quelle case arrive-t-il ?`, qcmMelange(kase(c), ...autres.slice(0, 3)), "executer", `On suit les flèches une par une : il arrive en ${kase(c)}.`); },
  () => { const d = entier(0, 3), n = entier(1, 3), s = choix(["droite", "gauche"]), r = (((d + (s === "gauche" ? n : -n)) % 4) + 4) % 4; return q(`Un robot regarde ${DIR[d]}. Il tourne $${n}$ fois d'un quart de tour à ${s}. Dans quelle direction regarde-t-il ?`, qcm(DIR, r), "chemin", `Il regarde ${DIR[r]}.`); },
  () => { const c = chemin(), g = c.d1 === 1, o = F[c.d1 === 1 ? 3 : 1]; return q(`Quel codage correspond à ce chemin, de $D$ à $A$ ?${c.fig}`, qcmMelange(esp(c.code), esp(c.code.replace(new RegExp(F[c.d1], "g"), o)), esp(F[c.d1].repeat(c.n[1]) + "→".repeat(c.n[0] + c.n[2])), esp("→".repeat(c.n[0]) + F[c.d1].repeat(c.n[1] + 1) + "→".repeat(c.n[2]))), "chemin", `${pl(c.n[0], "case")} vers la droite, ${pl(c.n[1], "case")} vers le ${g ? "haut" : "bas"}, puis ${pl(c.n[2], "case")} vers la droite.`); },
  () => { const m = choix(["→↑", "→→↑", "↑←", "↓→→", "→↑↑"]), k = entier(3, 5); return q(`Le programme ${esp(m.repeat(k))} s'écrit : répéter … fois (${esp(m)}). Quel est le nombre de répétitions ?`, valeur(k), "repeter", `Le groupe ${esp(m)} apparaît $${k}$ fois.`); },
  () => { const n = entier(3, 9), a = 5 * entier(2, 12), c = 10 * entier(1, 5), t = choix([true, false]); return q(`De combien de pas le lutin avance-t-il en tout ?${t ? blocs(DEBUT, rep(n), avancer(a, 1)) : blocs(DEBUT, avancer(c), rep(n), avancer(a, 1))}`, valeur(n * a + (t ? 0 : c)), "repeter", t ? `$${n} \\times ${a} = ${n * a}$.` : `$${c} + ${n} \\times ${a} = ${c + n * a}$.`); },
  () => { const n = entier(2, 6), k = entier(2, 4), b = entier(1, 3); return q(`Un programme contient $${b}$ instruction${b > 1 ? "s" : ""}, puis une répétition de $${n}$ fois un groupe de $${k}$ instructions. Combien d'instructions sont exécutées en tout ?`, valeur(b + n * k), "repeter", `$${b} + ${n} \\times ${k} = ${b + n * k}$.`); },
  () => { const [i, r, c] = choix([["le nombre choisi au départ", 0, "C'est la donnée fournie au programme."], ["le résultat écrit à la fin", 1, "C'est ce que donne le programme."], ["la case de départ d'un robot, choisie par l'utilisateur", 0, "C'est une donnée de départ."], ["le dessin obtenu à la fin", 1, "C'est un résultat."]]); return q(`Dans un programme, qu'est-ce que ${i} ?`, qcm(["une entrée", "une sortie"], r), "calcul", c); },
  () => {
    const [e, v, c, k] = choix([
      ["L'ordre des instructions n'a pas d'importance.", false, "Changer l'ordre peut changer le résultat.", "sequence"],
      ["Une machine corrige toute seule les erreurs d'un programme.", false, "Elle exécute exactement ce qui est écrit.", "sequence"],
      ["Quand un robot tourne à droite, il change de case.", false, "Il pivote sur place.", "chemin"],
      ["Une répétition permet d'écrire un programme plus court.", true, "On n'écrit le groupe d'instructions qu'une fois.", "repeter"],
      ["« Ajouter $2$, puis doubler » et « doubler, puis ajouter $2$ » donnent toujours le même résultat.", false, "Avec $5$ : $14$ et $12$.", "calcul"],
      ["Dans un programme par blocs, les instructions s'exécutent de haut en bas.", true, "L'une après l'autre.", "sequence"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Exécuter un programme de calcul", () => {
    const k = entier(2, 6), a = entier(2, 9), x = entier(5, 15), y = entier(5, 9) + 0.5;
    return [`Voici un programme : choisir un nombre, le multiplier par $${k}$, soustraire $${a}$, écrire le résultat.`, [
      q(`Quelle est la sortie pour l'entrée $${x}$ ?`, valeur(k * x - a), "calcul", `$${x} \\times ${k} = ${k * x}$, puis $${k * x} - ${a} = ${k * x - a}$.`),
      q(`Quelle est la sortie pour l'entrée $${Math.floor(y)}{,}5$ ?`, valeur(k * y - a), "executer", `On multiplie par $${k}$, puis on soustrait $${a}$.`),
      q(`La sortie est $${k * (x + 3) - a}$. Quelle était l'entrée ?`, valeur(x + 3), "calcul", `$${k * (x + 3) - a} + ${a} = ${k * (x + 3)}$, puis $${k * (x + 3)} \\div ${k} = ${x + 3}$.`),
    ]];
  }),
  exo(1, "Continuer des suites", () => {
    const a = entier(2, 20), k = entier(3, 11), b = entier(1, 4), m = choix([2, 3]), c = entier(60, 90), d = entier(3, 9);
    return ["Donner le nombre suivant de chaque suite.", [
      q(liste([0, 1, 2, 3].map((i) => a + k * i)), valeur(a + 4 * k), "suite", `On ajoute $${k}$.`),
      q(liste([0, 1, 2, 3].map((i) => b * m ** i)), valeur(b * m ** 4), "suite", `On multiplie par $${m}$.`),
      q(liste([0, 1, 2, 3].map((i) => c - d * i)), valeur(c - 4 * d), "suite", `On soustrait $${d}$.`),
    ]];
  }),
  exo(2, "Suivre un chemin", () => {
    const { p, c, s } = trajet(6), h = [...s].filter((x) => x === "→").length;
    return [`${GRILLE} Un robot part de la case ${kase(p)} et exécute : ${esp(s)}.`, [
      q("Combien d'instructions sont exécutées ?", valeur(6), "sequence", "On compte les flèches : $6$."),
      q("Combien de fois se déplace-t-il vers la droite ?", valeur(h), "executer", `Il y a $${h}$ flèche${h > 1 ? "s" : ""} →.`),
      q("Dans quelle colonne arrive-t-il ?", qcm([...COL], c[0]), "executer", `Il arrive en ${kase(c)}.`),
      q("Dans quelle ligne arrive-t-il ?", valeur(c[1] + 1), "executer", `Il arrive en ${kase(c)}.`),
    ]];
  }),
  exo(2, "Que trace le lutin ?", () => {
    const [n, a, b] = [2, 10 * entier(6, 12), 10 * entier(2, 5)];
    return [`Voici un programme.${blocs(DEBUT, STYLO, rep(n), avancer(a, 1), tourner(90, 1), avancer(b, 1), tourner(90, 1))}`, [
      q("Quelle figure trace-t-il ?", qcmMelange("un rectangle", "un carré", "un triangle", "un escalier"), "executer", `Quatre angles droits, et des côtés de $${a}$ et $${b}$ pas.`),
      q("Quel est le périmètre de la figure, en pas ?", valeur(2 * (a + b)), "repeter", `$2 \\times (${a} + ${b}) = ${2 * (a + b)}$.`),
      q("Combien de fois le lutin tourne-t-il en tout ?", valeur(4), "repeter", "Deux fois par tour de boucle, et deux tours : $4$ fois."),
    ]];
  }),
  exo(3, "Programmer un chemin", () => {
    const c = chemin(), g = c.d1 === 1;
    return [`Un robot est en $D$ et regarde vers la droite. Il doit suivre ce chemin jusqu'en $A$.${c.fig}`, [
      q("De combien de cases doit-il avancer avant de tourner la première fois ?", valeur(c.n[0]), "chemin", `Le premier morceau mesure ${pl(c.n[0], "case")}.`),
      q("De quel côté tourne-t-il au premier virage ?", qcm(["à gauche", "à droite"], g ? 0 : 1), "chemin", `Il regarde vers la droite et doit aller vers le ${g ? "haut" : "bas"}.`),
      q("De quel côté tourne-t-il au second virage ?", qcm(["à gauche", "à droite"], g ? 1 : 0), "chemin", `Il regarde vers le ${g ? "haut" : "bas"} et doit aller vers la droite.`),
      q("De combien de cases avance-t-il en tout ?", valeur(c.n[0] + c.n[1] + c.n[2]), "executer", `$${c.n.join(" + ")} = ${c.n[0] + c.n[1] + c.n[2]}$.`),
    ]];
  }),
  exo(3, "Corriger un programme", () => {
    const l = 10 * entier(4, 9), n = choix([2, 3]);
    return [`Ce programme devait tracer un carré de $${l}$ pas de côté.${blocs(DEBUT, STYLO, rep(n), avancer(l, 1), tourner(90, 1))}`, [
      q("Combien de côtés trace-t-il en réalité ?", valeur(n), "executer", `Il trace un côté par répétition : $${n}$ côtés.`),
      q("Combien de fois faut-il répéter pour obtenir un carré ?", valeur(4), "repeter", "Un carré a $4$ côtés."),
      q("Quelle distance le lutin parcourt-il avec le programme corrigé, en pas ?", valeur(4 * l), "repeter", `$4 \\times ${l} = ${4 * l}$.`),
    ]];
  }),
  exo(4, "L'escalier", () => {
    const n = entier(4, 9), a = entier(2, 4), b = entier(1, 3), m = "→".repeat(a) + "↑".repeat(b);
    return [`Un robot exécute : répéter $${n}$ fois (${esp(m)}).`, [
      q("Combien de flèches sont exécutées en tout ?", valeur(n * (a + b)), "repeter", `$${n} \\times ${a + b} = ${n * (a + b)}$.`),
      q("De combien de cases se déplace-t-il vers la droite ?", valeur(n * a), "repeter", `$${n} \\times ${a} = ${n * a}$.`),
      q("De combien de cases se déplace-t-il vers le haut ?", valeur(n * b), "repeter", `$${n} \\times ${b} = ${n * b}$.`),
      q("Quel programme le ramène à son point de départ ?", qcmMelange(`répéter $${n}$ fois (${esp("←".repeat(a) + "↓".repeat(b))})`, `répéter $${n}$ fois (${esp("←".repeat(a) + "↑".repeat(b))})`, `répéter $${n - 1}$ fois (${esp("←".repeat(a) + "↓".repeat(b))})`), "chemin", "On fait autant de déplacements dans les sens contraires."),
    ]];
  }),
  exo(5, "Une suite à deux règles", () => {
    const a = entier(5, 80), p = entier(5, 9), m = entier(1, 3), n = 10 * entier(1, 4), k = entier(11, 30), e = p - m;
    return [`Une suite commence à $${a}$. On répète : ajouter $${p}$, puis soustraire $${m}$. On obtient ${liste([a, a + p, a + e, a + e + p, a + 2 * e])}`, [
      q("Quel est le nombre suivant ?", valeur(a + 2 * e + p), "suite", `On ajoute $${p}$ : $${a + 2 * e + p}$.`),
      q("De combien augmente-t-on quand on applique une fois les deux règles ?", valeur(e), "suite", `$${p} - ${m} = ${e}$.`),
      q(`Quel nombre obtient-on après avoir répété $${n}$ fois les deux règles ?`, valeur(a + n * e), "repeter", `$${a} + ${n} \\times ${e} = ${a + n * e}$.`),
      q(`Après combien de répétitions des deux règles obtient-on $${a + k * e}$ ?`, valeur(k), "calcul", `$${a + k * e} - ${a} = ${k * e}$, puis $${k * e} \\div ${e} = ${k}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
