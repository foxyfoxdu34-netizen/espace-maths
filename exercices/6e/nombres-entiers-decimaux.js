// Banque d'exercices interactifs : Sixième, Les nombres entiers et décimaux.
import { entier, choix, melanger, nb, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, droiteGraduee } from "../college-maths.js";

const competences = {
  chiffres: comp("La valeur des chiffres", "1. Écrire les nombres : la valeur des chiffres"),
  ecritures: comp("Les écritures d'un nombre décimal", "2. Nombres décimaux : plusieurs écritures"),
  graduee: comp("Repérer un nombre sur une demi-droite graduée", "3. Demi-droite graduée, comparaison, encadrement"),
  comparer: fiche("Comparer deux nombres décimaux", "Comparer deux nombres décimaux"),
  arrondir: fiche("Arrondir un nombre", "Arrondir un nombre"),
  ajouter: comp("Additionner et soustraire", "5. Additionner et soustraire"),
  dix: comp("Multiplier par 10, 100, 0,1 ou 0,01", "6. Multiplier"),
  multiplier: fiche("Multiplier deux nombres décimaux", "Multiplier deux nombres décimaux"),
  diviser: fiche("Diviser par un nombre entier", "Diviser par un nombre entier"),
  euclidienne: comp("La division euclidienne", "7. Diviser"),
  probleme: fiche("Choisir la bonne opération dans un problème", "Choisir la bonne opération dans un problème"),
};
const R = (x) => Math.round(x * 1e6) / 1e6;
// Grand nombre avec espaces : 45000 → 45\,000
const gd = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, "\\,");
const liste = (t) => t.map((x) => `$${nb(x)}$`).join(" ; ");
const RANGS = [["dizaines", 0], ["unités", 1], ["dixièmes", 2], ["centièmes", 3], ["millièmes", 4]];
// Cinq chiffres tous différents, sans 0 : dizaines, unités, dixièmes, centièmes, millièmes
const cinq = () => melanger([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5);
const nombre = (c) => R(c[0] * 10 + c[1] + c[2] / 10 + c[3] / 100 + c[4] / 1000);
const PAS = [[10, "au dixième", 1], [100, "au centième", 2], [1, "à l'unité", 0]];
const arr = (x, k) => Math.round(R(x * k)) / k;

const automatismes = [
  () => { const c = cinq(), [r, i] = choix(RANGS); return q(`Dans le nombre $${nb(nombre(c))}$, quel est le chiffre des ${r} ?`, valeur(c[i]), "chiffres", `Dizaines : $${c[0]}$ ; unités : $${c[1]}$ ; dixièmes : $${c[2]}$ ; centièmes : $${c[3]}$ ; millièmes : $${c[4]}$.`); },
  () => { const [k, a, b, n] = choix([[10, "dixièmes", "une unité"], [100, "centièmes", "une unité"], [10, "centièmes", "un dixième"], [1000, "millièmes", "une unité"], [10, "millièmes", "un centième"], [1000, "millions", "un milliard"], [1000, "milliers", "un million"], [10, "centaines", "un millier"]]); return q(`Combien y a-t-il de ${a} dans ${b} ?`, valeur(k), "chiffres", `${b[0].toUpperCase() + b.slice(1)}, c'est $${gd(k)}$ ${a}.`); },
  () => { const d = choix([1, 2, 3]), n = choix([entier(11, 99), entier(101, 999), entier(1001, 9999)]), D = 10 ** d; return q(`Donner l'écriture décimale de $\\dfrac{${gd(n)}}{${gd(D)}}$.`, valeur(R(n / D)), "ecritures", `$${gd(n)} \\div ${gd(D)} = ${nb(R(n / D))}$.`); },
  () => { const u = entier(1, 9), a = entier(1, 9), b = entier(1, 9), [t, v] = choix([[`${u} + \\dfrac{${a}}{10} + \\dfrac{${b}}{100}`, u + a / 10 + b / 100], [`${u} + \\dfrac{${a}}{10} + \\dfrac{${b}}{1\\,000}`, u + a / 10 + b / 1000], [`${u} + \\dfrac{${a}}{100}`, u + a / 100], [`${u} + \\dfrac{${10 * a + b}}{1\\,000}`, u + (10 * a + b) / 1000]]); return q(`Donner l'écriture décimale de $${t}$.`, valeur(R(v)), "ecritures", `On place chaque chiffre à son rang : $${nb(R(v))}$.`); },
  () => { const p = choix([entier(1, 9), entier(10, 99), 10 * entier(1, 9)]); return choix([true, false]) ? q(`Écrire $${p}\\,\\%$ sous forme d'un nombre décimal.`, valeur(p / 100), "ecritures", `$${p}\\,\\% = \\dfrac{${p}}{100} = ${nb(p / 100)}$.`) : q(`Écrire $${nb(p / 100)}$ sous forme d'un pourcentage. Combien de % ?`, valeur(p), "ecritures", `$${nb(p / 100)} = \\dfrac{${p}}{100} = ${p}\\,\\%$.`); },
  () => { const a = entier(0, 9), k = entier(1, 11), z = choix([1, 0.1]), v = R((a + k / 10) * z), p = z === 1 ? 0.1 : 0.01; return q(`Quelle est l'abscisse du point $A$ ?${droiteGraduee({ a: R(a * z), b: R((a + 1.2) * z), pas: p, etiquettes: [R(a * z), R((a + 1) * z)], points: [["A", v]] })}`, valeur(v), "graduee", `Une petite graduation vaut $${nb(p)}$. L'abscisse de $A$ est $${nb(v)}$.`); },
  () => { const u = entier(1, 20), a = entier(2, 9), b = entier(1, 9), x = R(u + a / 10), y = R(u + (a - 1) / 10 + b / 100), [g, d] = melanger([x, y]); return q(`Quel est le plus grand nombre ?`, qcm([`$${nb(g)}$`, `$${nb(d)}$`], g > d ? 0 : 1), "comparer", `Les parties entières sont égales. On compare les dixièmes : $${a} > ${a - 1}$, donc $${nb(x)} > ${nb(y)}$.`); },
  () => { const [k, t] = choix(PAS), x = R(entier(1, 60) + entier(1, 9) / 10 + entier(1, 9) / 100 + entier(1, 9) / 1000); return q(`Arrondir $${nb(x)}$ ${t}.`, valeur(arr(x, k)), "arrondir", `On regarde le chiffre qui suit le rang demandé : $${nb(arr(x, k))}$.`); },
  () => { const a = R(entier(11, 99) / 10), b = R(entier(11, 99) / 10), s = R(a + b); return choix([true, false]) ? q(`Calculer $${nb(a)} + ${nb(b)}$.`, valeur(s), "ajouter", `$${nb(a)} + ${nb(b)} = ${nb(s)}$.`) : q(`Calculer $${nb(s)} - ${nb(a)}$.`, valeur(b), "ajouter", `$${nb(s)} - ${nb(a)} = ${nb(b)}$. Vérification : $${nb(b)} + ${nb(a)} = ${nb(s)}$.`); },
  () => { const u = choix([10, 20, 5]), x = R(entier(1, u * 10 - 11) / 10 + entier(1, 9) / 100); return q(`Calculer $${u} - ${nb(x)}$.`, valeur(R(u - x)), "ajouter", `$${u}{,}00 - ${nb(x)} = ${nb(R(u - x))}$.`); },
  () => { const k = choix([10, 100, 1000]), x = R(entier(11, 999) / choix([10, 100])), m = choix([true, false]); return q(`Calculer $${nb(x)} ${m ? "\\times" : "\\div"} ${gd(k)}$.`, valeur(R(m ? x * k : x / k)), "dix", `Chaque chiffre prend une valeur $${gd(k)}$ fois plus ${m ? "grande" : "petite"} : $${nb(R(m ? x * k : x / k))}$.`); },
  () => { const [k, d] = choix([[0.1, 10], [0.01, 100], [0.001, 1000]]), x = choix([entier(2, 99), 10 * entier(2, 90), entier(12, 99) / 10]); return q(`Calculer $${nb(x)} \\times ${nb(k)}$.`, valeur(R(x * k)), "dix", `Multiplier par $${nb(k)}$ revient à diviser par $${gd(d)}$ : $${nb(R(x * k))}$.`); },
  () => { const a = entier(2, 9), b = entier(2, 9), [p, r] = choix([[10, 10], [10, 1], [100, 1], [10, 100]]); return q(`Calculer $${nb(a / p)} \\times ${nb(b / r)}$.`, valeur(R((a * b) / p / r)), "multiplier", `$${a} \\times ${b} = ${a * b}$, puis on place la virgule : $${nb(R((a * b) / p / r))}$.`); },
  () => { const d = entier(3, 9), qu = entier(3, 12), r = entier(1, d - 1), n = d * qu + r, t = choix([true, false]); return q(`Dans la division euclidienne de $${n}$ par $${d}$, quel est le ${t ? "quotient" : "reste"} ?`, valeur(t ? qu : r), "euclidienne", `$${n} = ${d} \\times ${qu} + ${r}$ : quotient $${qu}$, reste $${r}$.`); },
  () => { const d = choix([2, 4, 5]), n = d * entier(2, 9) + entier(1, d - 1); return q(`Calculer le résultat décimal de $${n} \\div ${d}$.`, valeur(n / d), "diviser", `$${n} \\div ${d} = ${nb(n / d)}$ car $${d} \\times ${nb(n / d)} = ${n}$.`); },
  () => { const a = entier(12, 78), b = entier(3, 9), x = R(a / 10 + 0.04), y = R(b + 0.1), bon = Math.round(x) * b; return q(`Sans poser l'opération, choisir le meilleur ordre de grandeur de $${nb(x)} \\times ${nb(y)}$.`, qcmMelange(`$${bon}$`, `$${bon * 10}$`, `$${nb(bon / 10)}$`), "multiplier", `$${nb(x)}$ est proche de $${Math.round(x)}$ et $${nb(y)}$ de $${b}$ : $${Math.round(x)} \\times ${b} = ${bon}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["$2{,}5$ et $2{,}50$ sont le même nombre.", true, "Un zéro à droite de la partie décimale ne change rien.", "ecritures"],
      ["$3{,}12$ est plus grand que $3{,}9$.", false, "$1$ dixième est plus petit que $9$ dixièmes.", "comparer"],
      ["Un nombre entier est aussi un nombre décimal.", true, "Par exemple, $7 = \\dfrac{7}{1}$.", "ecritures"],
      ["Quand on multiplie un nombre, le résultat est toujours plus grand.", false, "$8 \\times 0{,}5 = 4$.", "multiplier"],
      ["$\\dfrac{1}{3}$ est un nombre décimal.", false, "La division de $1$ par $3$ ne se termine pas.", "ecritures"],
      ["Dans une division euclidienne, le reste est toujours plus petit que le diviseur.", true, "Sinon, on pourrait augmenter le quotient.", "euclidienne"],
      ["Il n'existe aucun nombre entre $1{,}4$ et $1{,}5$.", false, "Par exemple $1{,}43$.", "graduee"],
      ["Multiplier par $0{,}1$ revient à diviser par $10$.", true, "On prend un dixième du nombre.", "dix"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Lire et décomposer un nombre", () => {
    const c = cinq(), n = nombre(c), r = choix([[2, 0.1, "dixièmes"], [3, 0.01, "centièmes"]]);
    return [`On considère le nombre $${nb(n)}$.`, [
      q("Quel est le chiffre des unités ?", valeur(c[1]), "chiffres", `C'est $${c[1]}$, juste avant la virgule.`),
      q("Quel est le chiffre des centièmes ?", valeur(c[3]), "chiffres", `C'est le deuxième chiffre après la virgule : $${c[3]}$.`),
      q(`Que vaut le chiffre $${c[r[0]]}$ dans ce nombre ? (Répondre par un nombre décimal.)`, valeur(R(c[r[0]] * r[1])), "chiffres", `Il est au rang des ${r[2]} : il vaut $${nb(R(c[r[0]] * r[1]))}$.`),
      q("Combien y a-t-il de dixièmes entiers en tout dans ce nombre ?", valeur(c[0] * 100 + c[1] * 10 + c[2]), "chiffres", `Une unité contient $10$ dixièmes : on obtient $${c[0] * 100 + c[1] * 10 + c[2]}$ dixièmes.`),
    ]];
  }),
  exo(1, "De grands nombres", () => {
    const a = entier(2, 9), b = entier(11, 99), c = entier(2, 9), d = entier(1, 9);
    return ["Écrire chaque nombre en chiffres.", [
      q(`$${a}$ millions $${b}$ mille`, valeur(a * 1e6 + b * 1e3, gd(a * 1e6 + b * 1e3)), "chiffres", `$${gd(a * 1e6 + b * 1e3)}$.`),
      q(`$${c}$ milliards`, valeur(c * 1e9, gd(c * 1e9)), "chiffres", `Un milliard s'écrit avec $9$ zéros : $${gd(c * 1e9)}$.`),
      q(`$${c}{,}${d}$ millions`, valeur(c * 1e6 + d * 1e5, gd(c * 1e6 + d * 1e5)), "chiffres", `$${c}{,}${d} \\times 1\\,000\\,000 = ${gd(c * 1e6 + d * 1e5)}$.`),
    ]];
  }),
  exo(1, "Sur une demi-droite graduée", () => {
    const a = entier(2, 15), [i, j, k] = melanger([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort((x, y) => x - y), v = (t) => R(a + t / 10);
    return [`Lire les abscisses des points.${droiteGraduee({ a, b: a + 1.2, pas: 0.1, etiquettes: [a, a + 1], points: [["A", v(i)], ["B", v(j)], ["C", v(k)]] })}`, [
      q("Quelle est l'abscisse de $A$ ?", valeur(v(i)), "graduee", `$A$ est à $${i}$ dixième${i > 1 ? "s" : ""} après $${a}$ : $${nb(v(i))}$.`),
      q("Quelle est l'abscisse de $B$ ?", valeur(v(j)), "graduee", `$${nb(v(j))}$.`),
      q("Quelle est la distance entre $A$ et $C$, en unités ?", valeur(R((k - i) / 10)), "graduee", `$${nb(v(k))} - ${nb(v(i))} = ${nb(R((k - i) / 10))}$.`),
    ]];
  }),
  exo(2, "Ranger des nombres décimaux", () => {
    const u = entier(1, 12), a = entier(2, 8), t = [R(u + a / 10), R(u + a / 100), R(u + (a - 1) / 10 + 0.09), R(u - 0.02), R(u + a / 10 + 0.001)], m = melanger(t), o = [...t].sort((x, y) => x - y);
    return [`On donne les nombres : ${liste(m)}.`, [
      q("Quel est le plus petit ?", valeur(o[0]), "comparer", `Sa partie entière est la plus petite : $${nb(o[0])}$.`),
      q("Quel est le plus grand ?", valeur(o[4]), "comparer", `$${nb(o[4])}$ dépasse $${nb(o[3])}$ de $1$ millième.`),
      q("Quel nombre est au milieu quand on les range dans l'ordre croissant ?", valeur(o[2]), "comparer", `Ordre croissant : ${o.map((x) => `$${nb(x)}$`).join(" ; ")}.`),
    ]];
  }),
  exo(2, "Arrondir de plusieurs façons", () => {
    const x = R(entier(10, 60) + entier(1, 8) / 10 + entier(1, 9) / 100 + entier(1, 9) / 1000), [n, d] = choix([[22, 7], [2, 3], [5, 6], [10, 7], [7, 9]]);
    return ["Donner chaque valeur arrondie.", [
      q(`Arrondi de $${nb(x)}$ à l'unité :`, valeur(arr(x, 1)), "arrondir", `On regarde le chiffre des dixièmes : $${nb(arr(x, 1))}$.`),
      q(`Arrondi de $${nb(x)}$ au dixième :`, valeur(arr(x, 10)), "arrondir", `On regarde le chiffre des centièmes : $${nb(arr(x, 10))}$.`),
      q(`La calculatrice affiche $${n} \\div ${d} = ${nb(Math.floor((n / d) * 1e6) / 1e6)}\\ldots$ Quel est l'arrondi au centième ?`, valeur(arr(n / d, 100)), "arrondir", `On regarde le chiffre des millièmes : $${nb(arr(n / d, 100))}$.`),
    ]];
  }),
  exo(2, "Quatre opérations", () => {
    const a = R(entier(100, 600) / 10), b = R(entier(101, 899) / 100), c = R(entier(12, 49) / 10), d = R(entier(12, 39) / 10), e = entier(3, 8), f = R(entier(11, 60) / 10);
    return ["Poser et effectuer chaque opération.", [
      q(`$${nb(a)} + ${nb(b)}$`, valeur(R(a + b)), "ajouter", `On aligne les virgules : $${nb(R(a + b))}$.`),
      q(`$${nb(a)} - ${nb(b)}$`, valeur(R(a - b)), "ajouter", `On aligne les virgules : $${nb(R(a - b))}$.`),
      q(`$${nb(c)} \\times ${nb(d)}$`, valeur(R(c * d)), "multiplier", `$${R(c * 10)} \\times ${R(d * 10)} = ${R(c * d * 100)}$ centièmes, soit $${nb(R(c * d))}$.`),
      q(`$${nb(R(e * f))} \\div ${e}$`, valeur(f), "diviser", `$${nb(R(e * f))} \\div ${e} = ${nb(f)}$ car $${e} \\times ${nb(f)} = ${nb(R(e * f))}$.`),
    ]];
  }),
  exo(2, "Ranger dans des boîtes", () => {
    const d = choix([6, 12, 15, 24]), k = entier(8, 20), r = entier(1, d - 1), n = d * k + r;
    return [`On range $${n}$ balles dans des boîtes de $${d}$.`, [
      q("Combien de boîtes sont pleines ?", valeur(k), "euclidienne", `$${n} = ${d} \\times ${k} + ${r}$ : $${k}$ boîtes pleines.`),
      q("Combien de balles reste-t-il ?", valeur(r), "euclidienne", `Le reste est $${r}$.`),
      q("Combien de balles manque-t-il pour remplir une boîte de plus ?", valeur(d - r), "probleme", `$${d} - ${r} = ${d - r}$.`),
      q("Combien de boîtes faut-il pour ranger toutes les balles ?", valeur(k + 1), "probleme", `$${k}$ boîtes ne suffisent pas : il en faut $${k + 1}$.`),
    ]];
  }),
  exo(3, "Placer la virgule", () => {
    const a = entier(123, 489), b = entier(12, 68), p = a * b;
    return [`On sait que $${a} \\times ${b} = ${gd(p)}$. Sans poser d'opération, donner chaque résultat.`, [
      q(`$${nb(a / 10)} \\times ${b}$`, valeur(R(p / 10)), "multiplier", `Le premier facteur est $10$ fois plus petit : $${nb(R(p / 10))}$.`),
      q(`$${nb(a / 100)} \\times ${nb(b / 10)}$`, valeur(R(p / 1000)), "multiplier", `Il y a $3$ chiffres après la virgule en tout : $${nb(R(p / 1000))}$.`),
      q(`$${a * 10} \\times ${nb(b / 10)}$`, valeur(p, gd(p)), "multiplier", `Un facteur est $10$ fois plus grand, l'autre $10$ fois plus petit : $${gd(p)}$.`),
    ]];
  }),
  exo(3, "Au marché", () => {
    const m = choix([1.5, 2.5, 0.5, 1.2]), p = entier(10, 24) / 5, n = choix([0.2, 0.4, 0.6]), f = entier(12, 24), A = R(m * p), B = R(n * f), T = R(A + B), bill = T < 20 ? 20 : 50;
    return [`Lina achète $${nb(m)}$ kg de fruits à $${nb(R(p))}$ € le kilogramme et $${nb(n)}$ kg de fromage à $${f}$ € le kilogramme. Elle paie avec un billet de $${bill}$ €.`, [
      q("Combien coûtent les fruits, en euros ?", valeur(A), "multiplier", `$${nb(m)} \\times ${nb(R(p))} = ${nb(A)}$.`),
      q("Combien coûte le fromage, en euros ?", valeur(B), "multiplier", `$${nb(n)} \\times ${f} = ${nb(B)}$.`),
      q("Combien lui rend-on, en euros ?", valeur(R(bill - T)), "probleme", `Total : $${nb(A)} + ${nb(B)} = ${nb(T)}$. Monnaie : $${bill} - ${nb(T)} = ${nb(R(bill - T))}$.`),
    ]];
  }),
  exo(3, "Partager ou regrouper", () => {
    const n = choix([4, 5, 6, 8]), part = R(entier(21, 95) / 10), l = choix([3, 4, 6, 7]), k = entier(8, 20), r = entier(1, l - 1), L = l * k + r;
    return ["Deux problèmes de division.", [
      q(`On partage $${nb(R(n * part))}$ € équitablement entre $${n}$ personnes. Quelle est la part de chacune, en euros ?`, valeur(part), "diviser", `$${nb(R(n * part))} \\div ${n} = ${nb(part)}$.`),
      q(`On coupe un ruban de $${nb(L / 10)}$ m en morceaux de $${l}$ dm. Combien de morceaux obtient-on ?`, valeur(k), "euclidienne", `$${nb(L / 10)}$ m $= ${L}$ dm et $${L} = ${l} \\times ${k} + ${r}$.`),
      q("Quelle longueur de ruban reste-t-il, en dm ?", valeur(r), "euclidienne", `Le reste est $${r}$ dm.`),
    ]];
  }),
  exo(4, "Le nombre mystère", () => {
    const u = entier(2, 9), d = entier(1, 4), s = u + 3 * d;
    return [`Je suis un nombre décimal compris entre $${u}$ et $${u + 1}$, avec deux chiffres après la virgule. Mon chiffre des centièmes est le double de mon chiffre des dixièmes. La somme de mes trois chiffres est $${s}$.`, [
      q("Quel est mon chiffre des unités ?", valeur(u), "chiffres", `Le nombre est entre $${u}$ et $${u + 1}$ : c'est $${u}$.`),
      q("Quelle est la somme de mes deux chiffres après la virgule ?", valeur(3 * d), "probleme", `$${s} - ${u} = ${3 * d}$.`),
      q("Qui suis-je ?", valeur(R(u + d / 10 + (2 * d) / 100)), "chiffres", `Dixièmes : $${3 * d} \\div 3 = ${d}$ ; centièmes : $${2 * d}$. Le nombre est $${nb(R(u + d / 10 + (2 * d) / 100))}$.`),
    ]];
  }),
  exo(4, "La sortie scolaire", () => {
    const e = entier(95, 145), a = entier(8, 12), pl = choix([48, 52, 55]), c = 10 * entier(30, 45), t = choix([3.5, 4.5, 6.5]), n = Math.ceil((e + a) / pl), T = R(n * c + e * t);
    return [`Un collège emmène $${e}$ élèves et $${a}$ accompagnateurs au musée. Un car contient $${pl}$ places et coûte $${c}$ €. L'entrée coûte $${nb(t)}$ € par élève et elle est gratuite pour les accompagnateurs.`, [
      q("Combien de cars faut-il réserver ?", valeur(n), "euclidienne", `Il y a $${e + a}$ personnes. $${n - 1}$ car${n > 2 ? "s" : ""} : $${(n - 1) * pl}$ places, ce n'est pas assez. $${n}$ cars : $${n * pl}$ places.`),
      q("Combien coûtent toutes les entrées, en euros ?", valeur(R(e * t)), "multiplier", `$${e} \\times ${nb(t)} = ${nb(R(e * t))}$.`),
      q("Quel est le coût total, en euros ?", valeur(T), "probleme", `$${n} \\times ${c} + ${nb(R(e * t))} = ${nb(T)}$.`),
    ]];
  }),
  exo(5, "Retrouver le dividende", () => {
    const d = entier(12, 19), k = entier(11, 25), m = d * k, z = Math.ceil(m / 10) * 10;
    return [`Dans une division euclidienne, le diviseur est $${d}$ et le quotient est $${k}$.`, [
      q("Quel est le plus grand reste possible ?", valeur(d - 1), "euclidienne", `Le reste est plus petit que $${d}$ : au plus $${d - 1}$.`),
      q("Quel est le plus petit dividende possible ?", valeur(m), "euclidienne", `Avec un reste nul : $${d} \\times ${k} = ${m}$.`),
      q("Quel est le plus grand dividende possible ?", valeur(m + d - 1), "euclidienne", `$${m} + ${d - 1} = ${m + d - 1}$.`),
      q("Quel est le plus petit dividende possible qui soit un multiple de $10$ ?", valeur(z), "euclidienne", `On cherche entre $${m}$ et $${m + d - 1}$ : c'est $${z}$ (reste $${z - m}$).`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
