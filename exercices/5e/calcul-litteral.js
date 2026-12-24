// Banque d'exercices interactifs : Cinquième, Calcul littéral et algébrique.
import { entier, entierNonNul, choix, nb, valeur, fraction, texFrac, expr, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, repere, lin, linT, X } from "../college-maths.js";

const competences = {
  formule: comp("Produire une formule", "1. Produire une formule"),
  motif: fiche("Trouver une formule pour une suite de motifs", "Trouver une formule pour une suite de motifs"),
  substituer: fiche("Calculer la valeur d'une expression littérale", "Calculer la valeur d'une expression littérale"),
  tester: comp("Tester une égalité", "3. Tester une égalité"),
  distribuer: fiche("Développer ou factoriser", "Développer ou factoriser"),
  reduire: comp("Somme ou produit, réduire", "4. Somme ou produit, développer et factoriser"),
  equation: fiche("Résoudre une équation simple", "Résoudre une équation simple"),
  demontrer: fiche("Démontrer ou trouver un contre-exemple", "Démontrer ou trouver un contre-exemple"),
};
const L = (a, b) => expr(linT(a, b), lin(a, b), X), cx = (a) => lin(a, 0), plus = (b) => `${b < 0 ? "-" : "+"} ${Math.abs(b)}`;
const N = (a, b) => expr(`(${a})*n+(${b})`, lin(a, b, "n"), ["n"]);
const R = (x) => Math.round(x * 1e6) / 1e6;

const automatismes = [
  () => { const [e, t, l] = choix([["le double de $x$", "2*x", "2x"], ["le triple de $x$", "3*x", "3x"], ["la moitié de $x$", "x/2", "\\dfrac{x}{2}"], ["le carré de $x$", "x^2", "x^2"], ["le successeur de $x$", "x+1", "x + 1"], ["le prédécesseur de $x$", "x-1", "x - 1"], ["le double de $x$, augmenté de $5$", "2*x+5", "2x + 5"], ["le triple de la somme de $x$ et de $4$", "3*(x+4)", "3(x + 4)"]]); return q(`Écrire en fonction de $x$ : ${e}.`, expr(t, l, X), "formule", `On obtient $${l}$.`); },
  () => { const a = entier(2, 9), b = entier(1, 9), x = entier(2, 10); return q(`Calculer $${a}x + ${b}$ pour $x = ${x}$.`, valeur(a * x + b), "substituer", `$${a} \\times ${x} + ${b} = ${a * x + b}$.`); },
  () => { const a = entier(2, 6), b = entier(1, 6), x = entier(1, 9); return q(`Calculer $${a}(x + ${b})$ pour $x = ${x}$.`, valeur(a * (x + b)), "substituer", `$${a} \\times (${x} + ${b}) = ${a} \\times ${x + b} = ${a * (x + b)}$.`); },
  () => { const a = entier(2, 9), b = entier(1, 9), s = a > b ? choix([1, -1]) : 1; return q(`Réduire $${a}x ${s > 0 ? "+" : "-"} ${cx(b)}$.`, L(a + s * b, 0), "reduire", `$(${a} ${s > 0 ? "+" : "-"} ${b})x = ${cx(a + s * b)}$.`); },
  () => { const [a, b, c, d] = [entier(2, 7), entier(2, 9), entier(1, 6), entierNonNul(-9, 9)]; return q(`Réduire $${a}x + ${b} + ${cx(c)} ${plus(d)}$.`, L(a + c, b + d), "reduire", `On regroupe les termes en $x$ et les nombres : $${lin(a + c, b + d)}$.`); },
  () => { const k = entier(2, 9), a = entier(1, 5), b = entierNonNul(-9, 9); return q(`Développer $${k}(${lin(a, b)})$.`, L(k * a, k * b), "distribuer", `$${k} \\times ${cx(a)} ${b < 0 ? "-" : "+"} ${k} \\times ${Math.abs(b)} = ${lin(k * a, k * b)}$.`); },
  () => { const k = entier(2, 9), b = entierNonNul(-9, 9); return q(`Compléter la factorisation : $${lin(k, k * b)} = ${k}(\\dots)$.`, L(1, b), "distribuer", `$${k * Math.abs(b)} = ${k} \\times ${Math.abs(b)}$, donc $${k}(${lin(1, b)})$.`); },
  () => { const b = entier(2, 15), x = entier(-8, 20) || 3; return q(`Résoudre $x + ${b} = ${x + b}$.`, valeur(x), "equation", `$x = ${x + b} - ${b} = ${x}$.`); },
  () => { const a = entier(2, 9), t = choix([true, false]), x = entier(2, 12), c = entier(1, 20); return t ? q(`Résoudre $${a}x = ${a * x}$.`, valeur(x), "equation", `$x = ${a * x} \\div ${a} = ${x}$.`) : q(`Résoudre $${a}x = ${c}$.`, fraction(c, a), "equation", `$x = ${c} \\div ${a} = ${texFrac(c, a)}$.`); },
  () => { const a = entier(3, 6), c = entier(1, a - 1), x = entier(1, 6), b = entier(1, 9), ok = choix([true, false]), y = ok ? x : x + 1; return q(`L'égalité $${a}x + ${b} = ${cx(c)} + ${(a - c) * x + b}$ est-elle vraie pour $x = ${y}$ ?`, ouiNon(ok), "tester", `Membre de gauche : $${a * y + b}$. Membre de droite : $${c * y + (a - c) * x + b}$.`); },
  () => { const r = entier(2, 6), p = entier(1, 9), n = choix([4, 5]); return q(`Une suite de motifs compte $${p}$, $${p + r}$, $${p + 2 * r}$, $${p + 3 * r}$… éléments. Combien y en a-t-il à l'étape $${n + 1}$ ?`, valeur(p + n * r), "motif", `On ajoute $${r}$ à chaque étape : $${p} + ${n} \\times ${r} = ${p + n * r}$.`); },
  () => { const a = entier(2, 9), b = entier(1, 9), t = choix([0, 1, 2]); return q(`L'expression $${[`${a}x + ${b}`, `${a}(x + ${b})`, `x(x + ${b})`][t]}$ est :`, qcmMelange(t ? "un produit" : "une somme", t ? "une somme" : "un produit"), "reduire", "C'est la dernière opération effectuée qui donne la nature de l'expression."); },
  () => { const c = entier(2, 9), [e, t, l, k] = choix([[`le périmètre d'un carré de côté $x$`, "4*x", "4x", "La somme de quatre côtés égaux."], [`l'aire d'un rectangle de longueur $x$ et de largeur $${c}$`, `${c}*x`, `${c}x`, "Longueur × largeur."], [`le périmètre d'un rectangle de longueur $x$ et de largeur $${c}$`, `2*x+${2 * c}`, `2x + ${2 * c}`, "Deux longueurs et deux largeurs."], [`le prix de $x$ cahiers à $${c}$ €`, `${c}*x`, `${c}x`, "Prix d'un cahier × nombre de cahiers."]]); return q(`Exprimer en fonction de $x$ : ${e}.`, expr(t, l, X), "formule", `${k} On obtient $${l}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["$x + x = x^2$.", false, "$x + x = 2x$ ; c'est $x \\times x$ qui est égal à $x^2$.", "reduire"],
      ["$3x + 4 = 7x$ pour tout nombre $x$.", false, "Pour $x = 0$, on obtient $4$ et $0$.", "demontrer"],
      ["Un seul contre-exemple suffit pour prouver qu'une affirmation est fausse.", true, "Une affirmation générale doit être vraie dans tous les cas.", "demontrer"],
      ["Trois exemples suffisent pour prouver qu'une affirmation est toujours vraie.", false, "Il faut un raisonnement valable pour tous les nombres.", "demontrer"],
      ["$5(x + 2) = 5x + 2$ pour tout nombre $x$.", false, "$5(x + 2) = 5x + 10$.", "distribuer"],
      ["Pour $x = 3$, $2x$ vaut $23$.", false, "$2x = 2 \\times 3 = 6$.", "substituer"],
      ["Si $n$ est un entier, $2n$ est toujours pair.", true, "$2n$ est un multiple de $2$.", "demontrer"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Remplacer la lettre", () => {
    const x = entier(2, 9), a = entier(2, 6), b = entier(1, 9), c = entier(40, 60);
    return [`Calculer pour $x = ${x}$.`, [
      q(`$${a}x + ${b}$`, valeur(a * x + b), "substituer", `$${a} \\times ${x} + ${b} = ${a * x + b}$.`),
      q(`$${c} - ${a}x$`, valeur(c - a * x), "substituer", `$${c} - ${a * x} = ${c - a * x}$.`),
      q(`$${a}(x + ${b})$`, valeur(a * (x + b)), "substituer", `$${a} \\times ${x + b} = ${a * (x + b)}$.`),
    ]];
  }),
  exo(1, "Équations directes", () => {
    const [b, x, a, y, z] = [entier(5, 20), entier(3, 20), entier(3, 9), entier(4, 12), entier(1, 4)], c = b - z;
    return ["Résoudre.", [
      q(`$x + ${b} = ${x + b}$`, valeur(x), "equation", `$x = ${x + b} - ${b} = ${x}$.`),
      q(`$${a}x = ${a * y}$`, valeur(y), "equation", `$x = ${a * y} \\div ${a} = ${y}$.`),
      q(`$x + ${b} = ${c}$`, valeur(-z), "equation", `$x = ${c} - ${b} = ${-z}$.`),
    ]];
  }),
  exo(2, "Développer et factoriser", () => {
    const [k, a, m, n, c] = [entier(2, 9), entier(2, 9), entier(2, 6), entier(2, 5), entier(1, 8)];
    return ["Transformer chaque expression.", [
      q(`Développer $${k}(x + ${a})$.`, L(k, k * a), "distribuer", `$${k}x + ${k * a}$.`),
      q(`Développer $${m}(${n}x - ${c})$.`, L(m * n, -m * c), "distribuer", `$${m * n}x - ${m * c}$.`),
      q(`Factoriser : $${k}x - ${k * c} = ${k}(\\dots)$.`, L(1, -c), "distribuer", `$${k * c} = ${k} \\times ${c}$ : $${k}(x - ${c})$.`),
    ]];
  }),
  exo(2, "Réduire", () => {
    const [a, b, c, d] = [entier(3, 9), entier(1, 6), entier(2, 9), entier(1, 9)];
    return ["Réduire chaque expression.", [
      q(`$${a}x + ${cx(b)}$`, L(a + b, 0), "reduire", `$${a + b}x$.`),
      q(`$${a}x - x$`, L(a - 1, 0), "reduire", `$x$, c'est $1x$ : $${cx(a - 1)}$.`),
      q(`$${a}x + ${c} + ${cx(b)} + ${d}$`, L(a + b, c + d), "reduire", `$${lin(a + b, c + d)}$.`),
    ]];
  }),
  exo(2, "Tester une égalité", () => {
    const a = entier(3, 7), c = entier(1, a - 1), x = entier(2, 6), b = entier(1, 9), e = (a - c) * x + b, y = x + choix([-1, 1]);
    return [`On considère l'égalité $${a}x + ${b} = ${cx(c)} + ${e}$.`, [
      q(`Valeur du membre de gauche pour $x = ${y}$ :`, valeur(a * y + b), "tester", `$${a} \\times ${y} + ${b} = ${a * y + b}$.`),
      q(`Valeur du membre de droite pour $x = ${y}$ :`, valeur(c * y + e), "tester", `$${c} \\times ${y} + ${e} = ${c * y + e}$.`),
      q(`L'égalité est-elle vraie pour $x = ${x}$ ?`, ouiNon(true), "tester", `Les deux membres valent $${a * x + b}$.`),
    ]];
  }),
  exo(3, "Des carrés en allumettes", () => {
    const n = entier(5, 9), m = entier(10, 30);
    const c = (x) => [[x, 0], [x + 1, 0], [x + 1, 1], [x, 1]];
    return [`Avec des allumettes, on construit $1$, puis $2$, puis $3$ carrés accolés. Il faut $4$, $7$, puis $10$ allumettes.${repere({ x: [0, 11], y: [0, 2], axes: false, polygones: [c(1), c(3), c(4), c(6), c(7), c(8)], alt: "Un, deux puis trois carrés accolés" })}`, [
      q("Combien d'allumettes ajoute-t-on à chaque étape ?", valeur(3), "motif", "Le nouveau carré partage un côté avec le précédent."),
      q(`Combien en faut-il pour $${n}$ carrés ?`, valeur(3 * n + 1), "motif", `$1 + 3 \\times ${n} = ${3 * n + 1}$.`),
      q("Quelle formule donne le nombre d'allumettes pour $n$ carrés ?", N(3, 1), "motif", "$3n + 1$ : pour $n = 1$, on trouve bien $4$."),
      q(`On a $${3 * m + 1}$ allumettes. Combien de carrés peut-on construire ?`, valeur(m), "equation", `$3n = ${3 * m}$, donc $n = ${m}$.`),
    ]];
  }),
  exo(3, "Mettre en équation", () => {
    const g = entier(12, 30), d = entier(15, 40), n = entier(4, 9), p = entier(15, 45) / 10;
    return ["Résoudre chaque problème avec une équation.", [
      q(`Noé avait $x$ billes. Il en gagne $${g}$ et en a maintenant $${d + g}$. Quelle équation traduit la situation ?`, qcmMelange(`$x + ${g} = ${d + g}$`, `$${g}x = ${d + g}$`, `$x + ${d + g} = ${g}$`), "equation", "Billes au départ + billes gagnées = billes à la fin."),
      q("Combien de billes avait-il ?", valeur(d), "equation", `$x = ${d + g} - ${g} = ${d}$.`),
      q(`$${n}$ tickets identiques coûtent $${nb(R(n * p))}$ €. Quel est le prix d'un ticket, en euros ?`, valeur(p), "equation", `$${n}x = ${nb(R(n * p))}$, donc $x = ${nb(p)}$.`),
    ]];
  }),
  exo(3, "Périmètre et aire", () => {
    const d = entier(2, 6), x = entier(3, 9);
    return [`Un rectangle a pour largeur $x$ cm et sa longueur mesure $${d}$ cm de plus.`, [
      q("Exprimer sa longueur en fonction de $x$.", L(1, d), "formule", `$x + ${d}$.`),
      q("Exprimer son périmètre sous forme réduite.", L(4, 2 * d), "reduire", `$2(x + x + ${d}) = 2(2x + ${d}) = 4x + ${2 * d}$.`),
      q(`Calculer ce périmètre pour $x = ${x}$, en cm.`, valeur(4 * x + 2 * d), "substituer", `$4 \\times ${x} + ${2 * d} = ${4 * x + 2 * d}$.`),
      q(`Calculer son aire pour $x = ${x}$, en cm².`, valeur(x * (x + d)), "substituer", `$${x} \\times ${x + d} = ${x * (x + d)}$.`),
    ]];
  }),
  exo(4, "Deux programmes de calcul", () => {
    const a = entier(2, 7), k = entier(2, 5), x = entier(2, 9);
    return [`Programme A : choisir un nombre, ajouter $${a}$, multiplier par $${k}$. Programme B : choisir un nombre, le multiplier par $${k}$, ajouter $${k * a}$.`, [
      q(`Résultat du programme A avec $${x}$ :`, valeur(k * (x + a)), "substituer", `$(${x} + ${a}) \\times ${k} = ${k * (x + a)}$.`),
      q(`Résultat du programme B avec $${x}$ :`, valeur(k * x + k * a), "substituer", `$${x} \\times ${k} + ${k * a} = ${k * x + k * a}$.`),
      q("Écrire sous forme développée le résultat du programme A pour un nombre $x$.", L(k, k * a), "distribuer", `$${k}(x + ${a}) = ${k}x + ${k * a}$.`),
      q("Que peut-on affirmer ?", qcmMelange("Les deux programmes donnent toujours le même résultat.", `Ils ne donnent le même résultat que pour $${x}$.`, "Le programme A donne toujours un résultat plus grand."), "demontrer", "Les deux expressions sont égales pour tout nombre $x$."),
    ]];
  }),
  exo(4, "Entiers consécutifs", () => {
    const m = entier(8, 40);
    return ["On note $n$, $n + 1$ et $n + 2$ trois entiers consécutifs.", [
      q("Exprimer leur somme sous forme réduite.", N(3, 3), "reduire", "$n + n + 1 + n + 2 = 3n + 3$."),
      q("Compléter : $3n + 3 = 3(\\dots)$.", N(1, 1), "distribuer", "$3$ est un facteur commun."),
      q("La somme de trois entiers consécutifs est donc toujours un multiple de :", qcmMelange("$3$", "$2$", "$6$"), "demontrer", "Elle s'écrit $3$ multiplié par un entier. Elle n'est pas toujours paire : $2 + 3 + 4 = 9$."),
      q(`Leur somme vaut $${3 * m}$. Quel est l'entier du milieu ?`, valeur(m), "equation", `L'entier du milieu est $n + 1$ : $3(n + 1) = ${3 * m}$, donc $n + 1 = ${m}$.`),
    ]];
  }),
  exo(5, "Le tour de magie", () => {
    const a = 2 * entier(2, 9), x = entier(3, 12), y = entier(20, 50);
    return [`« Pense à un nombre. Double-le. Ajoute $${a}$. Prends la moitié du résultat. Enlève le nombre de départ. »`, [
      q(`Quel résultat obtient-on avec $${x}$ ?`, valeur(a / 2), "substituer", `$${2 * x}$, $${2 * x + a}$, $${x + a / 2}$, puis $${a / 2}$.`),
      q("Pour un nombre $x$, quelle est l'expression réduite après « prends la moitié » ?", L(1, a / 2), "distribuer", `$2x + ${a} = 2(x + ${a / 2})$, dont la moitié est $x + ${a / 2}$.`),
      q(`Quel résultat obtient-on avec $${y}$ ?`, valeur(a / 2), "demontrer", `$x + ${a / 2} - x = ${a / 2}$ : le résultat ne dépend pas du nombre choisi.`),
      q(`Par quel nombre faut-il remplacer $${a}$ pour que le résultat soit toujours $${a / 2 + 3}$ ?`, valeur(a + 6), "demontrer", `Le résultat est la moitié du nombre ajouté : $2 \\times ${a / 2 + 3} = ${a + 6}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
