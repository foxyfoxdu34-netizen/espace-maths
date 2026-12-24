// Banque d'exercices interactifs : Cinquième, Nombres relatifs.
import { entier, entierNonNul, choix, melanger, nb, par, signe, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, droiteGraduee } from "../college-maths.js";

const competences = {
  definir: comp("Définir les nombres relatifs", "1. Définir les nombres relatifs"),
  oppose: comp("Opposé et valeur absolue", "2. Droite graduée, opposé et valeur absolue"),
  comparer: fiche("Comparer deux nombres relatifs", "Comparer deux nombres relatifs"),
  additionner: fiche("Additionner deux nombres relatifs", "Additionner deux nombres relatifs"),
  soustraire: fiche("Soustraire un nombre relatif", "Soustraire un nombre relatif"),
  enchainer: fiche("Calculer une suite d'additions et de soustractions", "Calculer une suite d'additions et de soustractions"),
};
const R = (x) => Math.round(x * 1e6) / 1e6;
const dec = (m) => entierNonNul(-m * 10, m * 10) / 10;
const regle = (a, b) => (a * b > 0 ? "Même signe : on garde le signe et on additionne les valeurs absolues." : "Signes contraires : on prend le signe de la plus grande valeur absolue et on soustrait.");

const automatismes = [
  () => { const x = dec(12), t = choix([true, false]); return t ? q(`Quel est l'opposé de $${nb(x)}$ ?`, valeur(-x), "oppose", `On change le signe : $${nb(-x)}$.`) : q(`Calculer $\\lvert ${nb(x)} \\rvert$.`, valeur(Math.abs(x)), "oppose", `La valeur absolue est la distance à zéro : $${nb(Math.abs(x))}$.`); },
  () => { const a = -entier(2, 15), b = -entier(2, 15); return q(`Calculer $(${a}) + (${b})$.`, valeur(a + b), "additionner", `${regle(a, b)} $${a + b}$.`); },
  () => { let a, b; do { a = entier(-15, -2); b = entier(2, 15); } while (a + b === 0); const [x, y] = melanger([a, b]); return q(`Calculer $${par(x)} + ${par(y)}$.`, valeur(a + b), "additionner", `${regle(x, y)} $${a + b}$.`); },
  () => { const a = entier(1, 9), b = a + entier(1, 9); return q(`Calculer $${a} - ${b}$.`, valeur(a - b), "soustraire", `$${a} + (${-b}) = ${a - b}$.`); },
  () => { const a = -entier(1, 12), b = entier(1, 12); return q(`Calculer $${a} - ${b}$.`, valeur(a - b), "soustraire", `$${a} + (${-b}) = ${a - b}$.`); },
  () => { const a = entierNonNul(-12, 12), b = -entier(1, 12); return q(`Calculer $${a} - (${b})$.`, valeur(a - b), "soustraire", `Soustraire $${b}$, c'est ajouter $${-b}$ : $${a} + ${-b} = ${a - b}$.`); },
  () => { let a, b; do { a = dec(6); b = dec(6); } while (R(a + b) === 0); return q(`Calculer $${par(a)} + ${par(b)}$.`, valeur(R(a + b)), "additionner", `${regle(a, b)} $${nb(R(a + b))}$.`); },
  () => {
    const a = -entier(1, 9), k = entier(1, 8) / 10, x = R(a - k), y = choix([a, R(a - k - 0.05), R(a + k)]);
    return q(`Quel est le plus petit de ces deux nombres ?`, qcm([`$${nb(x)}$`, `$${nb(y)}$`], x < y ? 0 : 1), "comparer", `Sur une droite graduée, le plus petit est le plus à gauche : $${nb(Math.min(x, y))} < ${nb(Math.max(x, y))}$.`);
  },
  () => { const a = entier(-9, 9), t = choix([true, false]); return q(`Quel est l'entier juste ${t ? "avant" : "après"} $${a}$ ?`, valeur(t ? a - 1 : a + 1), "comparer", `On ${t ? "recule" : "avance"} de $1$ sur la droite graduée.`); },
  () => { const a = entier(-9, 6), b = entierNonNul(-12, 12); return q(`Compléter : $${a} + \\dots = ${a + b}$.`, valeur(b), "soustraire", `Le nombre cherché est $${a + b} - ${par(a)} = ${b}$.`); },
  () => { const [a, b, c] = [entier(2, 12), entier(2, 12), entier(2, 12)]; return q(`Calculer $-${a} + ${b} - ${c}$.`, valeur(-a + b - c), "enchainer", `$-${a} - ${c} = ${-a - c}$, puis $${-a - c} + ${b} = ${-a + b - c}$.`); },
  () => { const a = entier(3, 15), b = entier(2, 20), c = entier(2, 9); return q(`Calculer astucieusement $-${a} + ${b} + ${a} - ${c}$.`, valeur(b - c), "enchainer", `$-${a}$ et $${a}$ s'annulent. Il reste $${b} - ${c} = ${b - c}$.`); },
  () => { const t = -entier(1, 12), u = entier(1, 15); return q(`La température passe de $${t}$ °C à $${u}$ °C. De combien de degrés a-t-elle augmenté ?`, valeur(u - t), "soustraire", `$${u} - (${t}) = ${u - t}$.`); },
  () => {
    const a = entier(2, 9), b = entier(2, 9), [s, t] = [choix([1, -1]), choix([1, -1])], r = s * t;
    return q(`Quelle écriture simplifiée est égale à $${a} ${s > 0 ? "+" : "-"} (${t > 0 ? "+" : "-"}${b})$ ?`, qcm([`$${a} + ${b}$`, `$${a} - ${b}$`], r > 0 ? 0 : 1), "enchainer", r > 0 ? `${s > 0 ? "Ajouter un nombre positif : on garde le signe $+$." : "Soustraire un nombre négatif, c'est ajouter son opposé."}` : "On obtient une soustraction.");
  },
  () => {
    const [e, v, c, k] = choix([
      ["Deux nombres opposés ont la même valeur absolue.", true, "Ils sont à la même distance de zéro.", "oppose"],
      ["$0$ est strictement positif.", false, "$0$ est positif et négatif, mais pas strictement.", "definir"],
      ["$-8 > -3$.", false, "$-8$ est plus à gauche sur la droite graduée.", "comparer"],
      ["La somme de deux nombres négatifs est négative.", true, "On garde le signe commun.", "additionner"],
      ["La différence de deux nombres négatifs est toujours négative.", false, "Par exemple, $-2 - (-5) = 3$.", "soustraire"],
      ["$-3{,}5$ est l'opposé de $3{,}5$.", true, "Leur somme est nulle.", "oppose"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Lire une droite graduée", () => {
    const u = choix([1, 2, 0.5]), [a, b] = [-entier(1, 5), entier(1, 5)], c = choix([-1, 1]) * choix([1, 2, 3, 4, 5].filter((x) => x !== -a && x !== b));
    return [`Lire les abscisses des points $A$, $B$ et $C$.${droiteGraduee({ a: -6 * u, b: 6 * u, pas: u, etiquettes: [-6 * u, 0, 6 * u], points: [["A", a * u], ["B", b * u], ["C", c * u]] })}`, [
      q("Abscisse de $A$ :", valeur(a * u), "oppose", `Une graduation vaut $${nb(u)}$ : $A$ a pour abscisse $${nb(a * u)}$.`),
      q("Abscisse de $B$ :", valeur(b * u), "oppose", `$${nb(b * u)}$.`),
      q("Abscisse du point dont l'abscisse est l'opposé de celle de $C$ :", valeur(-c * u), "oppose", `$C$ a pour abscisse $${nb(c * u)}$, l'opposé est $${nb(-c * u)}$.`),
    ]];
  }),
  exo(1, "Additions", () => {
    const a = -entier(3, 12), b = -entier(3, 12), c = entier(13, 20), d = dec(5);
    return ["Calculer.", [
      q(`$(${a}) + (${b})$`, valeur(a + b), "additionner", regle(a, b)),
      q(`$(${a}) + ${c}$`, valeur(a + c), "additionner", regle(a, c)),
      q(`$${par(d)} + ${par(-d)}$`, valeur(0), "additionner", "La somme de deux nombres opposés est nulle."),
    ]];
  }),
  exo(2, "Soustractions", () => {
    const [a, b, c, d] = [entier(1, 6), entier(8, 15), entier(2, 9), entier(2, 9)];
    return ["Transformer en addition, puis calculer.", [
      q(`$${a} - ${b}$`, valeur(a - b), "soustraire", `$${a} + (${-b}) = ${a - b}$.`),
      q(`$-${c} - ${d}$`, valeur(-c - d), "soustraire", `$-${c} + (-${d}) = ${-c - d}$.`),
      q(`$${a} - (-${d})$`, valeur(a + d), "soustraire", `$${a} + ${d} = ${a + d}$.`),
      q(`$-${b} - (-${c})$`, valeur(c - b), "soustraire", `$-${b} + ${c} = ${c - b}$.`),
    ]];
  }),
  exo(2, "Ranger des nombres", () => {
    const e = entier(2, 7), L = [-(e + 0.5), -(e + 0.05), -e, 0.3, e], m = melanger(L);
    return [`On donne les nombres : $${m.map((x) => nb(x)).join("$ ; $")}$.`, [
      q("Quel est le plus petit ?", valeur(L[0]), "comparer", `Parmi les négatifs, c'est celui qui a la plus grande valeur absolue : $${nb(L[0])}$.`),
      q("Quel est le deuxième dans l'ordre croissant ?", valeur(L[1]), "comparer", `$${nb(L[0])} < ${nb(L[1])} < ${nb(L[2])}$.`),
      q("Combien de ces nombres sont strictement négatifs ?", valeur(3), "definir", "Ce sont ceux qui sont plus petits que $0$."),
    ]];
  }),
  exo(3, "Températures", () => {
    const t = -entier(3, 12), a = entier(8, 16), b = entier(4, 14);
    return [`À $6$ h, il fait $${t}$ °C. La température monte de $${a}$ °C jusqu'à $14$ h, puis descend de $${b}$ °C jusqu'à minuit.`, [
      q("Température à $14$ h, en °C :", valeur(t + a), "additionner", `$${t} + ${a} = ${t + a}$.`),
      q("Température à minuit, en °C :", valeur(t + a - b), "soustraire", `$${t + a} - ${b} = ${t + a - b}$.`),
      q("Variation entre $6$ h et minuit, en °C (positive si la température a augmenté) :", valeur(a - b), "soustraire", `$${t + a - b} - (${t}) = ${a - b}$.`),
    ]];
  }),
  exo(3, "Simplifier et calculer", () => {
    const [a, b, c, d] = [entier(2, 12), entier(2, 12), entier(2, 12), entier(2, 12)], P = -a + c, r = -a - b + c + d;
    return [`On pose $A = (-${a}) + (-${b}) - (-${c}) + (+${d})$.`, [
      q("Quelle est l'écriture simplifiée de $A$ ?", qcmMelange(`$-${a} - ${b} + ${c} + ${d}$`, `$-${a} - ${b} - ${c} + ${d}$`, `$-${a} + ${b} + ${c} + ${d}$`), "enchainer", "Ajouter un négatif revient à soustraire ; soustraire un négatif revient à ajouter."),
      q("Somme des termes positifs :", valeur(c + d), "enchainer", `$${c} + ${d} = ${c + d}$.`),
      q("Somme des termes négatifs :", valeur(-a - b), "enchainer", `$-${a} - ${b} = ${-a - b}$.`),
      q("Valeur de $A$ :", valeur(r), "enchainer", `$${c + d} - ${a + b} = ${r}$.`),
    ]];
  }),
  exo(3, "Ascenseur et sous-sols", () => {
    const d = entier(-4, 3), m = entier(3, 7), s = entier(5, 9);
    return [`Un ascenseur part du niveau $${d}$. Il monte de $${m}$ étages, puis descend de $${s}$ étages. Le rez-de-chaussée est le niveau $0$.`, [
      q("À quel niveau arrive-t-il après la montée ?", valeur(d + m), "additionner", `$${d} + ${m} = ${d + m}$.`),
      q("À quel niveau est-il à la fin ?", valeur(d + m - s), "soustraire", `$${d + m} - ${s} = ${d + m - s}$.`),
      q("De combien d'étages faut-il monter (nombre positif) ou descendre (nombre négatif) pour rejoindre le niveau $2$ ?", valeur(2 - (d + m - s)), "soustraire", `$2 - ${par(d + m - s)} = ${2 - (d + m - s)}$.`),
    ]];
  }),
  exo(4, "Pyramide de nombres", () => {
    const [a, c, b] = [entierNonNul(-9, 9), entierNonNul(-9, 9), entierNonNul(-9, 9)], g = a + c, d = c + b;
    return [`Une pyramide a pour base $${a}$, $c$ et $${b}$. Chaque nombre est la somme des deux nombres placés juste en dessous. Au-dessus de $${a}$ et $c$, on lit $${g}$.`, [
      q("Combien vaut $c$ ?", valeur(c), "soustraire", `$c = ${g} - ${par(a)} = ${c}$.`),
      q(`Quel nombre se trouve au-dessus de $c$ et de $${b}$ ?`, valeur(d), "additionner", `$${par(c)} + ${par(b)} = ${d}$.`),
      q("Quel nombre se trouve au sommet ?", valeur(g + d), "additionner", `$${par(g)} + ${par(d)} = ${g + d}$.`),
    ]];
  }),
  exo(4, "Compte en banque", () => {
    const s = -entier(10, 60) - 0.5, d = entier(80, 150), a = entier(20, 90) + 0.3, r = R(s + d - a), f = entier(60, 120);
    return [`Le solde d'un compte est de $${nb(s)}$ €. On dépose $${d}$ €, puis on dépense $${nb(a)}$ €.`, [
      q("Solde après le dépôt, en euros :", valeur(R(s + d)), "additionner", `$${nb(s)} + ${d} = ${nb(R(s + d))}$.`),
      q("Solde après la dépense, en euros :", valeur(r), "soustraire", `$${nb(R(s + d))} - ${nb(a)} = ${nb(r)}$.`),
      q(`Quel montant faut-il encore déposer pour que le solde soit de $${f}$ € ?`, valeur(R(f - r)), "soustraire", `$${f} - ${par(r)} = ${nb(R(f - r))}$.`),
    ]];
  }),
  exo(5, "Carré magique", () => {
    // Carré de centre m : m+a, m−a−b, m+b / m−a+b, m, m+a−b / m−b, m+a+b, m−a
    let m, a, b; do { m = entierNonNul(-5, 3); a = entierNonNul(-4, 4); b = entierNonNul(-4, 4); } while (Math.abs(a) === Math.abs(b) || a === 2 * b || a === -2 * b || b === 2 * a || b === -2 * a);
    const S = 3 * m, C = [[m + a, m - a - b, m + b], [m - a + b, m, m + a - b], [m - b, m + a + b, m - a]];
    const L = (t) => `| ${t.join(" | ")} |`;
    return [`Dans un carré magique, la somme est la même sur chaque ligne, chaque colonne et chaque diagonale.\n\n${L([`$${C[0][0]}$`, `$${C[0][1]}$`, "$x$"])}\n${L(["---", "---", "---"])}\n${L(["$y$", `$${m}$`, "$z$"])}\n${L(["$t$", `$${C[2][1]}$`, `$${C[2][2]}$`])}\n\n`, [
      q("Quelle est la somme commune ?", valeur(S), "enchainer", `Avec la diagonale : $${C[0][0]} ${signe(m)} ${signe(C[2][2])} = ${S}$.`),
      q("Valeur de $x$ :", valeur(C[0][2]), "soustraire", `$${S} - ${par(C[0][0] + C[0][1])} = ${C[0][2]}$.`),
      q("Valeur de $t$ :", valeur(C[2][0]), "soustraire", `$${S} - ${par(C[2][1] + C[2][2])} = ${C[2][0]}$.`),
      q("Valeur de $y$ :", valeur(C[1][0]), "soustraire", `Avec la première colonne : $${S} - ${par(C[0][0] + C[2][0])} = ${C[1][0]}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
