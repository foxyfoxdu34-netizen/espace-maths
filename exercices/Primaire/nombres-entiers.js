// Banque d'exercices interactifs : Primaire, Les nombres entiers.
import { entier, choix, melanger, qcm } from "../outils.js";
import { droiteGraduee } from "../college-maths.js";
import { q, exo, niv, val, signes, cours, meth, jetons, materiel, lettres, distincts, prenoms, s } from "../primaire.js";

const competences = {
  dizaines: cours("1. Les nombres jusqu'à 100"), milliers: cours("2. Les nombres jusqu'à 10 000"), grands: cours("3. Les grands nombres"),
  ecrire: meth("Lire et écrire un nombre"), combien: meth("Trouver le nombre de dizaines ou de centaines"), comparer: meth("Comparer deux nombres"),
  droite: meth("Lire une droite graduée"), multiples: cours("6. Pairs, impairs, multiples et diviseurs"), diviseurs: meth("Trouver tous les diviseurs d'un nombre"),
};
const liste = (t) => t.map((x) => `$${x}$`).join(" ; ");
const RANGS = ["unités", "dizaines", "centaines", "milliers", "dizaines de milliers", "centaines de milliers", "millions", "dizaines de millions", "centaines de millions"];
const chiffre = (n, r) => Math.floor(n / 10 ** r) % 10;
const divs = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
const proche = (n, p) => { const t = [p, -p, 10 * p, -10 * p].map((d) => n + d).filter((x) => x >= 0); return melanger(t); };
// Droite graduée : point à trouver
function surDroite(pas, depart) { const k = choix([1, 2, 3, 4, 6, 7, 8, 9]), a = depart, x = a + k * pas; return [x, droiteGraduee({ a, b: a + 11 * pas, pas, etiquettes: [a, a + 10 * pas], points: [["A", x]] }), a, k]; }
const qDroite = (pas, depart) => { const [x, fig, a, k] = surDroite(pas, depart); return q(`Quel nombre correspond au point $A$ ?${fig}`, val(x), "droite", `Entre $${a}$ et $${a + 10 * pas}$, il y a 10 intervalles : chacun vaut $${pas}$. On compte $${k}$ intervalle${s(k)} : $${a} + ${k * pas} = ${x}$.`); };
const qCompare = (n) => { const m = choix(proche(n, 10 ** entier(0, String(n).length - 2))); return q(`Quel signe faut-il mettre : $${n}$ … $${m}$ ?`, signes(n, m), "comparer", `$${n} ${n < m ? "<" : ">"} ${m}$. On compare les chiffres en partant de la gauche.`); };
const qLettres = (n) => q(`Écris en chiffres : **${lettres(n)}**.`, val(n), "ecrire", `${lettres(n)} : $${n}$.`);

const automatismes = [
  niv("CP", () => { const n = entier(11, 48); return q(`Combien y a-t-il de jetons ? Une ligne complète contient 10 jetons.${jetons([n])}`, val(n), "dizaines", `$${Math.floor(n / 10)}$ dizaine${s(Math.floor(n / 10))} et $${n % 10}$ unité${s(n % 10)} : $${n}$.`); }),
  niv("CP", () => { const d = entier(2, 9), u = entier(1, 9); return q(`Quel nombre est représenté ?${materiel({ d, u })}`, val(10 * d + u), "dizaines", `$${d}$ dizaines et $${u}$ unité${s(u)} : $${10 * d} + ${u} = ${10 * d + u}$.`); }),
  niv("CP", () => { const n = entier(12, 98), avant = choix([true, false]); return q(`Quel nombre vient juste ${avant ? "avant" : "après"} $${n}$ ?`, val(avant ? n - 1 : n + 1), "dizaines", `C'est $${avant ? n - 1 : n + 1}$.`); }),
  niv("CP", () => qLettres(entier(16, 99))),
  niv("CP", () => qCompare(entier(21, 89))),
  niv("CP", () => { const n = entier(6, 12), k = entier(2, n - 1); return q(`Il y a $${n}$ enfants dans une file. ${prenoms()[0]} est à la ${k}e place. Combien d'enfants sont devant ?`, val(k - 1), "dizaines", `Avant la ${k}e place, il y a $${k} - 1 = ${k - 1}$ enfant${s(k - 1)}.`); }),
  niv("CP", () => qDroite(1, 10 * entier(0, 8))),
  niv("CE1", () => { const c = entier(1, 5), d = entier(0, 9), u = entier(1, 9); return q(`Quel nombre est représenté ?${materiel({ c, d, u })}`, val(100 * c + 10 * d + u), "milliers", `$${c}$ centaine${s(c)}, $${d}$ dizaine${s(d)} et $${u}$ unité${s(u)} : $${100 * c + 10 * d + u}$.`); }),
  niv("CE1", () => qLettres(entier(101, 999))),
  niv("CE1", () => { const n = entier(120, 989); return q(`Combien y a-t-il de dizaines en tout dans $${n}$ ?`, val(Math.floor(n / 10)), "combien", `$${n} = ${Math.floor(n / 10)} * 10 + ${n % 10}$ : il y a $${Math.floor(n / 10)}$ dizaines. On cache le chiffre des unités.`); }),
  niv("CE1", () => { const n = entier(11, 998); return q(`Le nombre $${n}$ est-il pair ou impair ?`, qcm(["pair", "impair"], n % 2), "multiples", `Il se termine par $${n % 10}$ : il est ${n % 2 ? "impair" : "pair"}.`); }),
  niv("CE1", () => qDroite(10, 100 * entier(1, 8))),
  niv("CE2", () => { const n = entier(1001, 9999), r = entier(0, 3); return q(`Quel est le chiffre des ${RANGS[r]} de $${n}$ ?`, val(chiffre(n, r)), "milliers", `En partant de la droite : unités, dizaines, centaines, milliers. C'est $${chiffre(n, r)}$.`); }),
  niv("CE2", () => { const [m, c, u] = [entier(1, 9), entier(1, 9), entier(1, 9)], n = 1000 * m + 100 * c + u; return q(`Calcule : $${m} * 1000 + ${c} * 100 + ${u}$.`, val(n), "milliers", `$${1000 * m} + ${100 * c} + ${u} = ${n}$. Il n'y a pas de dizaine : on écrit un 0.`); }),
  niv("CE2", () => { const n = entier(11, 99) * 100 + entier(0, 99); return q(`Combien y a-t-il de centaines en tout dans $${n}$ ?`, val(Math.floor(n / 100)), "combien", `On cache les deux derniers chiffres : $${Math.floor(n / 100)}$ centaines.`); }),
  niv("CE2", () => qCompare(entier(1200, 8900))),
  niv("CE2", () => qDroite(100, 1000 * entier(1, 8))),
  niv("CM1", () => qLettres(choix([entier(11, 99) * 1000 + entier(1, 99), entier(100000, 999999)]))),
  niv("CM1", () => { const n = entier(100000, 999999), r = entier(3, 5); return q(`Quel est le chiffre des ${RANGS[r]} de $${n}$ ?`, val(chiffre(n, r)), "grands", `La classe des milliers contient $${Math.floor(n / 1000)}$. Le chiffre des ${RANGS[r]} est $${chiffre(n, r)}$.`); }),
  niv("CM1", () => { const d = choix([2, 5, 10]), n = choix([d * entier(12, 90), entier(101, 999)]); return q(`$${n}$ est-il un multiple de $${d}$ ?`, qcm(["oui", "non"], n % d ? 1 : 0), "multiples", `Il se termine par $${n % 10}$. Un multiple de $${d}$ se termine par ${{ 2: "0, 2, 4, 6 ou 8", 5: "0 ou 5", 10: "0" }[d]}.`); }),
  niv("CM1", () => { const n = entier(12, 98) * 1000 + entier(101, 899), a = Math.floor(n / 1000) * 1000; return q(`Encadre $${n}$ au millier près : quel est le millier juste **après** ?`, val(a + 1000), "comparer", `$${a} < ${n} < ${a + 1000}$.`); }),
  niv("CM1", () => qDroite(1000, 10000 * entier(1, 8))),
  niv("CM2", () => qLettres(entier(2, 90) * 1e6 + choix([entier(1, 9) * 100000, entier(1, 99) * 1000 + entier(1, 99), entier(1, 900)]))),
  niv("CM2", () => { const n = entier(100000000, 999999999), r = entier(5, 8); return q(`Quel est le chiffre des ${RANGS[r]} de $${n}$ ?`, val(chiffre(n, r)), "grands", `On lit $${Math.floor(n / 1e6)}$ millions. Le chiffre des ${RANGS[r]} est $${chiffre(n, r)}$.`); }),
  niv("CM2", () => { const n = choix([12, 14, 15, 16, 18, 20, 21, 24, 27, 28, 30]), d = divs(n); return q(`Combien $${n}$ a-t-il de diviseurs ?`, val(d.length), "diviseurs", `Les diviseurs de $${n}$ sont ${liste(d)}. Il y en a $${d.length}$.`); }),
  niv("CM2", () => { const [a, b] = choix([[4, 6], [6, 8], [6, 9], [3, 5], [4, 10], [8, 12], [10, 12], [5, 7], [6, 10], [9, 12]]); let m = b; while (m % a) m += b; return q(`Quel est le plus petit multiple commun à $${a}$ et $${b}$ (sans compter 0) ?`, val(m), "multiples", `Multiples de $${b}$ : ${liste(Array.from({ length: m / b }, (_, i) => b * (i + 1)))}. Le premier qui est aussi un multiple de $${a}$ est $${m}$.`); }),
  niv("CM2", () => qCompare(entier(2000000, 90000000))),
];

const exercices = [
  exo("CP", 1, "Des paquets de dix", () => { const d = entier(2, 6), u = entier(1, 9), n = 10 * d + u; return [`Observe les cubes.${materiel({ d, u })}`, [
    q("Combien y a-t-il de dizaines ?", val(d), "dizaines", `$${d}$ barres de 10.`), q("Combien y a-t-il d'unités seules ?", val(u), "dizaines", `$${u}$ petit${s(u)} cube${s(u)}.`), q("Quel est le nombre ?", val(n), "dizaines", `$${10 * d} + ${u} = ${n}$.`)]]; }),
  exo("CP", 2, "Du plus petit au plus grand", () => { const t = distincts(4, 12, 99), o = [...t].sort((a, b) => a - b); return [`Voici quatre nombres : ${liste(t)}.`, [
    q("Quel est le plus petit ?", val(o[0]), "comparer", `On regarde d'abord les dizaines. C'est $${o[0]}$.`), q("Quel est le plus grand ?", val(o[3]), "comparer", `C'est $${o[3]}$.`), q("On les range du plus petit au plus grand. Quel nombre est en deuxième ?", val(o[1]), "comparer", `$${o.join(" < ")}$.`)]]; }),
  exo("CP", 3, "La suite de formes", () => { const m = choix([["▲", "●"], ["■", "▲", "●"], ["●", "●", "■"]]), k = entier(11, 20), l = m.length, r = m[(k - 1) % l]; return [`On répète toujours le même motif : ${[...m, ...m, ...m].join(" ")} …`, [
    q("Combien de formes contient le motif qui se répète ?", val(l), "dizaines", `Le motif est ${m.join(" ")}.`), q(`Quelle est la ${k}e forme ?`, qcm([...new Set(m)], [...new Set(m)].indexOf(r)), "dizaines", `On continue le motif jusqu'à la ${k}e place : c'est ${r}.`)]]; }),
  exo("CE1", 1, "Compte de dix en dix", () => { const n = entier(12, 80) * 10 + entier(0, 9), p = choix([10, 100]); const m = p === 100 ? n % 600 + 100 : n; return [`On compte de $${p}$ en $${p}$ à partir de $${m}$.`, [1, 2, 3].map((k) => q(`Quel est le nombre après $${k}$ saut${s(k)} ?`, val(m + k * p), "milliers", `$${m + (k - 1) * p} + ${p} = ${m + k * p}$.`))]; }),
  exo("CE1", 3, "Les boites de dix", () => { const n = entier(12, 48) * 10 + entier(1, 9), c = Math.floor(n / 10), [p] = prenoms(); return [`${p} range $${n}$ crayons dans des boites de 10.`, [
    q("Combien de boites pleines ?", val(c), "combien", `$${n} = ${c} * 10 + ${n % 10}$.`), q("Combien de crayons restent en dehors des boites pleines ?", val(n % 10), "combien", `Il reste $${n % 10}$ crayon${s(n % 10)}.`), q("Combien de crayons faut-il ajouter pour remplir une boite de plus ?", val(10 - (n % 10)), "combien", `$10 - ${n % 10} = ${10 - (n % 10)}$.`)]]; }),
  exo("CE2", 2, "Décompose le nombre", () => { const n = entier(1001, 9998); return [`On décompose $${n}$.`, [
    q("Quel est le chiffre des centaines ?", val(chiffre(n, 2)), "milliers", `$${n} = ${chiffre(n, 3)} * 1000 + ${chiffre(n, 2)} * 100 + ${chiffre(n, 1)} * 10 + ${chiffre(n, 0)}$.`), q("Combien y a-t-il de dizaines en tout ?", val(Math.floor(n / 10)), "combien", `On cache le dernier chiffre : $${Math.floor(n / 10)}$.`), q("Quel nombre vient juste après ?", val(n + 1), "milliers", `$${n} + 1 = ${n + 1}$.`)]]; }),
  exo("CE2", 4, "Le nombre mystère", () => { const [m, c, d, u] = distincts(4, 1, 9), n = 1000 * m + 100 * c + 10 * d + u; return [`Je suis un nombre de quatre chiffres. J'ai $${10 * m + c}$ centaines en tout. Mon chiffre des unités est $${u}$. La somme de mes quatre chiffres est $${m + c + d + u}$.`, [
    q("Quel est mon chiffre des milliers ?", val(m), "combien", `$${10 * m + c}$ centaines : mon nombre commence par $${m}$ puis $${c}$.`), q("Quel est mon chiffre des dizaines ?", val(d), "milliers", `$${m + c + d + u} - ${m} - ${c} - ${u} = ${d}$.`), q("Qui suis-je ?", val(n), "milliers", `Je suis $${n}$.`)]]; }),
  exo("CM1", 2, "Encadrer un grand nombre", () => { const n = entier(21, 98) * 10000 + entier(1200, 8900), e = (p) => Math.floor(n / p) * p; return [`On encadre $${n}$.`, [
    q("Quelle est la centaine de milliers juste avant ?", val(e(100000)), "comparer", `$${e(100000)} < ${n} < ${e(100000) + 100000}$.`), q("Quelle est la dizaine de milliers juste après ?", val(e(10000) + 10000), "comparer", `$${e(10000)} < ${n} < ${e(10000) + 10000}$.`), q("Quel est le millier juste avant ?", val(e(1000)), "comparer", `$${e(1000)} < ${n} < ${e(1000) + 1000}$.`)]]; }),
  exo("CM1", 3, "Multiples et diviseurs", () => { const a = entier(4, 9), k = entier(6, 9), n = a * k, r = entier(1, a - 1); return [`On étudie $${n}$ et $${n + r}$.`, [
    q(`Complète : $${n} = ${a} * ...$`, val(k), "multiples", `$${a} * ${k} = ${n}$.`), q(`$${a}$ est-il un diviseur de $${n}$ ?`, qcm(["oui", "non"], 0), "multiples", `Oui, car $${n} = ${a} * ${k}$.`), q(`$${n + r}$ est-il un multiple de $${a}$ ?`, qcm(["oui", "non"], 1), "multiples", `Non : $${n + r}$ est entre $${a} * ${k} = ${n}$ et $${a} * ${k + 1} = ${n + a}$.`)]]; }),
  exo("CM2", 2, "Les pays et leurs habitants", () => { const t = distincts(3, 210, 870).map((x) => x * 100000 + 1000 * entier(1, 99)), o = [...t].sort((a, b) => a - b); return [`Trois pays imaginaires ont $${t[0]}$, $${t[1]}$ et $${t[2]}$ habitants.`, [
    q("Combien d'habitants a le pays le plus peuplé ?", val(o[2]), "comparer", `C'est $${o[2]}$.`), q("Et le pays le moins peuplé ?", val(o[0]), "comparer", `C'est $${o[0]}$.`), q("Combien de millions entiers y a-t-il dans le nombre d'habitants du premier pays ?", val(Math.floor(t[0] / 1e6)), "grands", `$${t[0]}$ : la classe des millions contient $${Math.floor(t[0] / 1e6)}$.`)]]; }),
  exo("CM2", 4, "Les bouquets pareils", () => { const [a, b] = choix([[24, 30], [12, 18], [18, 30], [20, 30], [16, 24], [21, 28], [18, 27], [24, 28]]), c = divs(a).filter((d) => b % d === 0), g = c[c.length - 1]; return [`Une fleuriste a $${a}$ roses et $${b}$ tulipes. Elle fait des bouquets tous pareils avec toutes les fleurs.`, [
    q(`Combien y a-t-il de diviseurs communs à $${a}$ et $${b}$ ?`, val(c.length), "diviseurs", `Diviseurs de $${a}$ : ${liste(divs(a))}. Diviseurs de $${b}$ : ${liste(divs(b))}. Communs : ${liste(c)}.`), q("Quel est le plus grand nombre de bouquets possible ?", val(g), "diviseurs", `Le plus grand diviseur commun est $${g}$.`), q("Combien de roses y a-t-il alors dans chaque bouquet ?", val(a / g), "diviseurs", `$${a} : ${g} = ${a / g}$.`)]]; }),
  exo("CM2", 5, "Les deux phares", () => { const [a, b, m] = choix([[6, 8, 24], [4, 6, 12], [8, 12, 24], [9, 12, 36], [10, 4, 20], [6, 10, 30]]); return [`Un phare s'allume toutes les $${a}$ secondes, un autre toutes les $${b}$ secondes. Ils viennent de s'allumer ensemble.`, [
    q("Dans combien de secondes s'allumeront-ils de nouveau ensemble ?", val(m), "multiples", `Le plus petit multiple commun à $${a}$ et $${b}$ est $${m}$.`), q("Combien de fois le premier phare se sera-t-il allumé d'ici là, en comptant cette dernière fois ?", val(m / a), "multiples", `$${m} : ${a} = ${m / a}$.`), q("Combien de fois s'allumeront-ils ensemble pendant les 2 minutes qui suivent ?", val(Math.floor(120 / m)), "multiples", `2 minutes, c'est 120 secondes. ${120 % m ? `$${m} * ${Math.floor(120 / m)} = ${m * Math.floor(120 / m)}$ et on ne peut pas aller plus loin` : `$120 : ${m} = ${120 / m}$`}.`)]]; }),
];

export default { simple: true, competences, automatismes, exercices };
