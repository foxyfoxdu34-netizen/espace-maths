// Banque d'exercices interactifs : Primaire, Les nombres décimaux.
import { entier, choix, melanger, qcm } from "../outils.js";
import { droiteGraduee } from "../college-maths.js";
import { q, exo, niv, val, signes, cours, meth, prenoms, R } from "../primaire.js";

const competences = {
  dixiemes: cours("1. Dixièmes et centièmes"), virgule: cours("2. L'écriture à virgule"), milliemes: cours("3. Les millièmes"), comparer: meth("Comparer deux nombres décimaux"),
  passer: meth("Passer d'une fraction décimale à la virgule"), droite: cours("5. Sur la droite graduée, et arrondir"), arrondir: meth("Arrondir à l'entier"),
};
const RANG = [["dizaines", 10], ["unités", 1], ["dixièmes", 0.1], ["centièmes", 0.01], ["millièmes", 0.001]];
const nonNul = () => entier(1, 9);
const dec = (c) => R(entier(1, 60) + nonNul() / 10 + (c > 1 ? nonNul() / 100 : 0) + (c > 2 ? nonNul() / 1000 : 0));
const chiffre = (x, i) => Math.floor(R(x / RANG[i][1])) % 10;
// Deux nombres proches, de longueurs différentes
const paire = (c) => { const e = entier(0, 30), a = nonNul(), b = entier(0, 9), x = R(e + a / 10), y = R(e + b / 10 + nonNul() / 100 + (c > 2 ? nonNul() / 1000 : 0)); return melanger([x, y]); };
const qCompare = (c) => { const [x, y] = paire(c); return q(`Quel signe : $${x}$ … $${y}$ ?`, signes(x, y), "comparer", `Les parties entières sont égales. On compare les dixièmes, puis les centièmes${c > 2 ? ", puis les millièmes" : ""} : $${x} ${x < y ? "<" : ">"} ${y}$.`); };
const qDroite = (pas) => { const a = pas === 0.1 ? entier(0, 20) : R(entier(1, 80) / 10), k = entier(1, 9), x = R(a + k * pas); return q(`Quel nombre correspond au point $A$ ?${droiteGraduee({ a, b: R(a + 11 * pas), pas, etiquettes: [a, R(a + 10 * pas)], points: [["A", x]] })}`, val(x), "droite", `L'intervalle entre les deux nombres écrits est partagé en 10 : une graduation vaut $${pas}$. $${a} + ${k} * ${pas} = ${x}$.`); };

const automatismes = [
  niv("CM1", () => { const d = choix([10, 100]), n = d === 10 ? entier(3, 89) : entier(4, 480), x = R(n / d); return q(`Écris avec une virgule : $${n}/${d}$.`, val(x), "passer", `Le dénominateur est $${d}$ : ${d === 10 ? "un chiffre" : "deux chiffres"} après la virgule. $${n}/${d} = ${x}$.`); }),
  niv("CM1", () => { const [e, a, b] = [entier(1, 30), nonNul(), nonNul()], t = choix([0, 1]), x = R(e + (t ? a / 10 : 0) + b / 100); return q(`Écris avec une virgule : $${e} + ${t ? `${a}/10 + ` : ""}${b}/100$.`, val(x), "virgule", `$${x}$${t ? "" : " : il n'y a pas de dixième, on écrit un 0"}.`); }),
  niv("CM1", () => { const x = dec(2), i = entier(1, 3); return q(`Quel est le chiffre des ${RANG[i][0]} de $${x}$ ?`, val(chiffre(x, i)), "virgule", `La virgule est juste après les unités. Le chiffre des ${RANG[i][0]} est $${chiffre(x, i)}$.`); }),
  niv("CM1", () => { const u = entier(2, 9), t = choix([10, 100]); return q(`Combien y a-t-il de ${t === 10 ? "dixièmes" : "centièmes"} dans $${u}$ unités ?`, val(u * t), "dixiemes", `1 unité = $${t}$ ${t === 10 ? "dixièmes" : "centièmes"}, donc $${u} * ${t} = ${u * t}$.`); }),
  niv("CM1", () => qCompare(2)),
  niv("CM1", () => qDroite(0.1)),
  niv("CM1", () => { const x = dec(entier(1, 2)); return q(`Quelle est la partie entière de $${x}$ ?`, val(Math.floor(x)), "virgule", `C'est le nombre écrit avant la virgule : $${Math.floor(x)}$.`); }),
  niv("CM2", () => { const n = choix([entier(1, 9), entier(12, 99), entier(105, 4800)]), x = R(n / 1000); return q(`Écris avec une virgule : $${n}/1000$.`, val(x), "passer", `Trois chiffres après la virgule : $${x}$.`); }),
  niv("CM2", () => { const x = dec(3), i = entier(2, 4); return q(`Quel est le chiffre des ${RANG[i][0]} de $${x}$ ?`, val(chiffre(x, i)), "milliemes", `Après la virgule : dixièmes, centièmes, millièmes. C'est $${chiffre(x, i)}$.`); }),
  niv("CM2", () => qCompare(3)),
  niv("CM2", () => qDroite(0.01)),
  niv("CM2", () => { const x = dec(choix([1, 2])), a = Math.round(x); return q(`Arrondis $${x}$ à l'entier.`, val(a), "arrondir", `$${Math.floor(x)} < ${x} < ${Math.floor(x) + 1}$. Le chiffre des dixièmes est $${chiffre(x, 2)}$ : l'arrondi est $${a}$.`); }),
  niv("CM2", () => { const [a, b, t] = choix([["1 dixième", "millièmes", 100], ["1 centième", "millièmes", 10], ["1 unité", "millièmes", 1000], ["1 dixième", "centièmes", 10]]), k = entier(2, 9); return q(`Combien y a-t-il de ${b} dans ${a.replace("1", `$${k}$`)}s ?`, val(k * t), "milliemes", `${a} = $${t}$ ${b}, donc $${k} * ${t} = ${k * t}$.`); }),
];

const exercices = [
  exo("CM1", 1, "Le nombre décomposé", () => { const x = dec(2); return [`On étudie le nombre $${x}$.`, [
    q("Quelle est sa partie entière ?", val(Math.floor(x)), "virgule", `C'est $${Math.floor(x)}$.`), q("Quel est son chiffre des dixièmes ?", val(chiffre(x, 2)), "virgule", `Le premier chiffre après la virgule : $${chiffre(x, 2)}$.`), q(`Complète : $${x} = .../100$`, val(R(x * 100)), "passer", `$${x}$, c'est $${R(x * 100)}$ centièmes.`)]]; }),
  exo("CM1", 2, "Les points sur la droite", () => { const a = entier(0, 9), [i, j] = [entier(1, 9), entier(11, 19)]; return [`Observe la droite graduée.${droiteGraduee({ a, b: a + 2.1, pas: 0.1, etiquettes: [a, a + 1, a + 2], points: [["A", a + i / 10], ["B", a + j / 10]] })}`, [
    q("Combien vaut une graduation ?", val(0.1), "droite", "Une unité est partagée en 10 : une graduation vaut un dixième, $0.1$."), q("Quel nombre correspond à $A$ ?", val(R(a + i / 10)), "droite", `$${R(a + i / 10)}$.`), q("Quel nombre correspond à $B$ ?", val(R(a + j / 10)), "droite", `$${R(a + j / 10)}$.`)]]; }),
  exo("CM1", 3, "Le saut en longueur", () => { const e = entier(2, 3), P = prenoms(4), v = [R(e + 0.1 * entier(6, 9)), R(e + 0.1 * entier(3, 5) + 0.05), R(e + 0.01 * entier(5, 9)), R(e + 0.1 * entier(1, 2) + 0.08)], t = melanger(v), o = [...t].sort((a, b) => a - b); return [`Voici les sauts, en mètres : ${P.map((p, i) => `${p} $${t[i]}$`).join(" ; ")}.`, [
    q("Qui a sauté le plus loin ?", qcm(P, t.indexOf(o[3])), "comparer", `$${o.join(" < ")}$. C'est ${P[t.indexOf(o[3])]}.`), q("Qui a le saut le plus court ?", qcm(P, t.indexOf(o[0])), "comparer", `C'est ${P[t.indexOf(o[0])]}, avec $${o[0]}$ m.`), q("Quel est le deuxième meilleur saut, en mètres ?", val(o[2]), "comparer", `C'est $${o[2]}$ m.`)]]; }),
  exo("CM2", 2, "Avec des millièmes", () => { const [e, a, c] = [entier(1, 20), nonNul(), nonNul()], x = R(e + a / 10 + c / 1000); return [`On étudie $${e} + ${a}/10 + ${c}/1000$.`, [
    q("Écris ce nombre avec une virgule.", val(x), "milliemes", `Il n'y a pas de centième : on écrit un 0. $${x}$.`), q("Quel est l'arrondi à l'entier de ce nombre ?", val(Math.round(x)), "arrondir", `Le chiffre des dixièmes est $${a}$ : on ${a < 5 ? "garde l'entier du dessous" : "prend l'entier du dessus"}.`), q(`Complète : ce nombre est égal à $.../1000$.`, val(R(x * 1000)), "passer", `$${x} = ${R(x * 1000)}/1000$.`)]]; }),
  exo("CM2", 4, "Qui suis-je ?", () => { const e = entier(2, 40), c = entier(1, 4), m = nonNul(), x = R(e + (2 * c) / 10 + c / 100 + m / 1000); return [`Ma partie entière est $${e}$. Mon chiffre des centièmes est $${c}$. Mon chiffre des dixièmes est le double de celui des centièmes. Mon chiffre des millièmes est $${m}$.`, [
    q("Quel est mon chiffre des dixièmes ?", val(2 * c), "milliemes", `Le double de $${c}$ est $${2 * c}$.`), q("Qui suis-je ?", val(x), "milliemes", `Je suis $${x}$.`), q("Quel est mon arrondi à l'entier ?", val(Math.round(x)), "arrondir", `Le chiffre des dixièmes est $${2 * c}$ : l'arrondi est $${Math.round(x)}$.`)]]; }),
  exo("CM2", 5, "Toujours un nombre entre deux autres", () => { const a = R(entier(11, 89) / 10), m = R(a + 0.05); return [`On cherche des nombres entre $${a}$ et $${R(a + 0.1)}$.`, [
    q(`On écrit $${R(a + 0.01)}$ ; $${R(a + 0.02)}$ ; et ainsi de suite jusqu'à $${R(a + 0.09)}$. Combien de nombres écrit-on ?`, val(9), "comparer", `$${R(a + 0.01)}$ ; $${R(a + 0.02)}$ ; … ; $${R(a + 0.09)}$ : il y en a 9.`), q(`Quel nombre est juste au milieu de $${a}$ et de $${R(a + 0.1)}$ ?`, val(m), "comparer", `$${a} = ${a.toFixed(2)}$ et $${R(a + 0.1)} = ${(a + 0.1).toFixed(2)}$. Le milieu est $${m}$.`), q(`Quel nombre est juste au milieu de $${a}$ et de $${m}$ ?`, val(R(a + 0.025)), "milliemes", `$${a} = ${a.toFixed(3)}$ et $${m} = ${m.toFixed(3)}$. Le milieu est $${R(a + 0.025)}$.`)]]; }),
];
export default { simple: true, competences, automatismes, exercices };
