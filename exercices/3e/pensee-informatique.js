// Banque d'exercices interactifs : Troisième, La pensée informatique (programmes par blocs).
import { entier, choix, nb, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, blocs } from "../college-maths.js";

const competences = {
  variables: comp("Variables et affectations", "1. Variables et affectations"),
  suivre: fiche("Suivre un programme pas à pas", "Suivre un programme pas à pas dans un tableau"),
  conditions: fiche("Conditions simples et composées", "Écrire une condition composée"),
  boucles: comp("Boucles", "3. Boucles"),
  choisir: fiche("Choisir la bonne boucle", "Choisir la bonne boucle"),
  structurer: comp("Structurer un programme avec des blocs", "4. Structurer un programme avec des blocs"),
  ecrire: comp("Écrire un programme pour résoudre un problème", "5. Écrire un programme pour résoudre un problème"),
  figure: fiche("Tracer une figure régulière", "Tracer une figure régulière"),
};

const DEBUT = [0, "debut", "quand le drapeau vert est cliqué"];
const mettre = (v, x, n = 0) => [n, "var", `mettre ${v} à ${x}`];
const ajouter = (v, x, n = 0) => [n, "var", `ajouter ${x} à ${v}`];
const dire = (x, n = 0) => [n, "dire", `dire ${x}`];
const repeter = (k, n = 0) => [n, "boucle", `répéter ${k} fois`];
const jusqua = (c, n = 0) => [n, "boucle", `répéter jusqu'à ce que ${c}`];
const si = (c, n = 0) => [n, "si", `si ${c} alors`];
const sinon = (n = 0) => [n, "si", "sinon"];
const demander = (t, n = 0) => [n, "capteur", `demander « ${t} » et attendre`];
const avancer = (x, n = 0) => [n, "mvt", `avancer de ${x} pas`];
const tourner = (a, n = 0) => [n, "mvt", `tourner à droite de ${a} degrés`];
const stylo = [0, "stylo", "stylo en position d'écriture"];
const POLY = { 3: "un triangle équilatéral", 4: "un carré", 5: "un pentagone régulier", 6: "un hexagone régulier", 8: "un octogone régulier" };

const automatismes = [
  () => {
    const a = entier(1, 9), b = entier(2, 9), c = entier(2, 5);
    return q(`Quel nombre le lutin dit-il ?${blocs(DEBUT, mettre("x", a), ajouter("x", b), mettre("x", `x * ${c}`), dire("x"))}`, valeur((a + b) * c), "variables", `$x$ vaut $${a}$, puis $${a} + ${b} = ${a + b}$, puis $${a + b} \\times ${c} = ${(a + b) * c}$.`);
  },
  () => {
    const a = entier(2, 9), b = entier(10, 20);
    return q(`Quelle est la valeur de $b$ à la fin ?${blocs(DEBUT, mettre("a", a), mettre("b", b), mettre("a", "a + b"), mettre("b", "a - b"))}`, valeur(a), "variables", `$a$ devient $${a} + ${b} = ${a + b}$, puis $b$ devient $${a + b} - ${b} = ${a}$.`);
  },
  () => {
    const n = entier(3, 8), k = entier(2, 6), a = entier(0, 10);
    return q(`Quel nombre le lutin dit-il ?${blocs(DEBUT, mettre("x", a), repeter(n), ajouter("x", k, 1), dire("x"))}`, valeur(a + n * k), "boucles", `On ajoute $${n}$ fois $${k}$ : $${a} + ${n} \\times ${k} = ${a + n * k}$.`);
  },
  () => {
    const n = entier(3, 6), a = entier(1, 4);
    return q(`Quel nombre le lutin dit-il ?${blocs(DEBUT, mettre("x", a), repeter(n), mettre("x", "x * 2", 1), dire("x"))}`, valeur(a * 2 ** n), "boucles", `On double $${n}$ fois : $${a} \\times 2^${n} = ${a * 2 ** n}$.`);
  },
  () => {
    const s = entier(5, 15), x = entier(1, 20), r = x > s ? 2 * x : x + 10;
    return q(`L'utilisateur répond $${x}$. Quel nombre le lutin dit-il ?${blocs(DEBUT, demander("Quel nombre ?"), si(`réponse > ${s}`), dire("réponse * 2", 1), sinon(), dire("réponse + 10", 1))}`, valeur(r), "conditions", `$${x} > ${s}$ est ${x > s ? `vrai : le lutin dit $2 \\times ${x} = ${r}$` : `faux : le lutin dit $${x} + 10 = ${r}$`}.`);
  },
  () => {
    const x = entier(1, 30), a = entier(5, 12), b = entier(15, 25), et = choix([true, false]), v = et ? x > a && x < b : x < a || x > b;
    return q(`$x$ vaut $${x}$. La condition « ${et ? `$x > ${a}$ **et** $x < ${b}$` : `$x < ${a}$ **ou** $x > ${b}$`} » est-elle vraie ?`, vraiFaux(v), "conditions", et ? `Avec « et », les deux conditions doivent être vraies : ici, ${v ? "elles le sont" : "l'une d'elles est fausse"}.` : `Avec « ou », il suffit qu'une des deux soit vraie : ici, ${v ? "c'est le cas" : "les deux sont fausses"}.`);
  },
  () => {
    const n = choix([3, 4, 5, 6, 8]), l = 10 * entier(3, 10);
    return q(`On veut tracer ${POLY[n]}. De combien de degrés faut-il tourner à chaque étape ?${blocs(DEBUT, stylo, repeter(n), avancer(l, 1), tourner("…", 1))}`, valeur(360 / n), "figure", `On fait un tour complet en $${n}$ fois : $360 \\div ${n} = ${360 / n}$ degrés.`);
  },
  () => {
    const n = choix([3, 4, 5, 6, 8]), l = 10 * entier(3, 10), autres = [3, 4, 5, 6, 8].filter((x) => x !== n).sort(() => Math.random() - 0.5).slice(0, 2);
    return q(`Quelle figure ce programme trace-t-il ?${blocs(DEBUT, stylo, repeter(n), avancer(l, 1), tourner(360 / n, 1))}`, qcmMelange(POLY[n], ...autres.map((x) => POLY[x])), "figure", `$${n}$ côtés de même longueur et on tourne de $360 \\div ${n} = ${360 / n}$ degrés : ${POLY[n]}.`);
  },
  () => {
    const a = entier(1, 9), p = entier(3, 9), S = entier(30, 60); let x = a, n = 0; while (!(x > S)) { x += p; n++; }
    const t = choix([true, false]);
    return q(`${t ? "Quel nombre le lutin dit-il ?" : "Combien de fois la boucle est-elle exécutée ?"}${blocs(DEBUT, mettre("x", a), jusqua(`x > ${S}`), ajouter("x", p, 1), dire("x"))}`, valeur(t ? x : n), "boucles", `On ajoute $${p}$ tant que $x$ ne dépasse pas $${S}$. Après $${n}$ tours, $x = ${a} + ${n} \\times ${p} = ${x} > ${S}$ : on s'arrête.`);
  },
  () => {
    const [e, r, c] = choix([
      ["tracer les $6$ côtés d'un hexagone", 0, "On connaît à l'avance le nombre de répétitions."],
      ["lancer un dé jusqu'à obtenir $6$", 1, "On ne sait pas à l'avance combien de lancers il faudra."],
      ["ajouter les nombres de $1$ à $100$", 0, "Il y a exactement $100$ nombres à ajouter."],
      ["trouver au bout de combien d'années un capital dépasse $5\\,000$ €", 1, "On s'arrête quand le seuil est dépassé, sans connaître le nombre d'années."],
      ["redemander un mot de passe tant qu'il est faux", 1, "On ne sait pas combien d'essais seront nécessaires."],
      ["simuler $1\\,000$ lancers de pièce", 0, "Le nombre de répétitions est connu : $1\\,000$."],
    ]);
    return q(`On veut ${e}. Quelle boucle convient le mieux ?`, qcm(["répéter … fois", "répéter jusqu'à ce que …"], r), "choisir", c);
  },
  () => {
    const a = entier(2, 5), b = entier(2, 4), l = 10 * entier(2, 5);
    return q(`On a créé un bloc « motif ». De combien de pas le lutin avance-t-il en tout quand on lance le programme ?${blocs([0, "moi", "définir motif"], repeter(a), avancer(l, 1))}${blocs(DEBUT, repeter(b), [1, "moi", "motif"])}`, valeur(a * b * l), "structurer", `Le bloc « motif » fait avancer de $${a} \\times ${l} = ${a * l}$ pas ; il est appelé $${b}$ fois : $${b} \\times ${a * l} = ${a * b * l}$ pas.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["« Mettre $x$ à $5$ » et « ajouter $5$ à $x$ » ont toujours le même effet.", false, "Le premier remplace la valeur de $x$, le second l'augmente de $5$.", "variables"],
      ["Une variable ne garde que la dernière valeur qu'on lui a donnée.", true, "L'ancienne valeur est effacée.", "variables"],
      ["Avec « et », il suffit qu'une seule des deux conditions soit vraie.", false, "Il faut que les deux soient vraies ; c'est avec « ou » qu'une seule suffit.", "conditions"],
      ["Une boucle « répéter jusqu'à » dont la condition ne devient jamais vraie ne s'arrête pas.", true, "C'est une boucle infinie.", "boucles"],
      ["Créer ses propres blocs permet d'éviter de recopier plusieurs fois les mêmes instructions.", true, "On définit le bloc une fois, puis on l'appelle quand on en a besoin.", "structurer"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Un programme de calcul", () => {
    const a = entier(2, 6), b = entier(1, 9), x = entier(2, 9), y = entier(1, 9);
    return [`${blocs(DEBUT, demander("Choisis un nombre"), mettre("x", "réponse"), mettre("x", `x * ${a}`), ajouter("x", b), dire("x"))}`, [
      q(`Que dit le lutin si on répond $${x}$ ?`, valeur(a * x + b), "suivre", `$${x} \\times ${a} + ${b} = ${a * x + b}$.`),
      q("Que dit le lutin si on répond $0$ ?", valeur(b), "suivre", `$0 \\times ${a} + ${b} = ${b}$.`),
      q(`Le lutin a dit $${a * y + b}$. Quel nombre avait-on choisi ?`, valeur(y), "variables", `On remonte le programme : $(${a * y + b} - ${b}) \\div ${a} = ${y}$.`),
    ]];
  }),
  exo(1, "Tableau de suivi", () => {
    const a = entier(1, 5), p = entier(2, 5);
    const X = [a, a + p, a + 2 * p, a + 3 * p], S = [0, a, 2 * a + p, 3 * a + 3 * p];
    return [`On suit les variables $x$ et $s$.${blocs(DEBUT, mettre("x", a), mettre("s", 0), repeter(3), ajouter("s", "x", 1), ajouter("x", p, 1), dire("s"))}`, [
      q("Valeur de $s$ après le premier tour de boucle :", valeur(S[1]), "suivre", `$s = 0 + ${a} = ${a}$, puis $x$ devient $${X[1]}$.`),
      q("Valeur de $s$ après le deuxième tour :", valeur(S[2]), "suivre", `$s = ${S[1]} + ${X[1]} = ${S[2]}$, puis $x$ devient $${X[2]}$.`),
      q("Valeur de $x$ à la fin :", valeur(X[3]), "suivre", `$${a} + 3 \\times ${p} = ${X[3]}$.`),
      q("Nombre dit par le lutin :", valeur(S[3]), "suivre", `$s = ${S[2]} + ${X[2]} = ${S[3]}$.`),
    ]];
  }),
  exo(2, "Tarif du cinéma", () => {
    const P = entier(9, 12), R = P - entier(3, 4), e = entier(5, 11), v = entier(66, 85), m = entier(15, 60);
    return [`Un programme affiche le prix d'une place de cinéma.${blocs(DEBUT, demander("Quel est ton âge ?"), si("réponse < 12 ou réponse > 65"), dire(R, 1), sinon(), dire(P, 1))}`, [
      q(`Prix affiché pour $${e}$ ans :`, valeur(R), "conditions", `$${e} < 12$ : la condition est vraie.`),
      q(`Prix affiché pour $${v}$ ans :`, valeur(R), "conditions", `$${v} > 65$ : la condition est vraie.`),
      q(`Prix affiché pour $${m}$ ans :`, valeur(P), "conditions", `$${m}$ n'est ni inférieur à $12$ ni supérieur à $65$ : la condition est fausse.`),
      q("Prix affiché pour $12$ ans :", valeur(P), "conditions", "$12 < 12$ est faux et $12 > 65$ est faux : la condition est fausse."),
    ]];
  }),
  exo(2, "Tracer un polygone", () => {
    const n = choix([5, 6, 8, 9, 10, 12]), l = 10 * entier(2, 6);
    return [`On veut tracer un polygone régulier à $${n}$ côtés de $${l}$ pas.${blocs(DEBUT, stylo, repeter("…"), avancer(l, 1), tourner("…", 1))}`, [
      q("Combien de fois faut-il répéter la boucle ?", valeur(n), "figure", `Une fois par côté : $${n}$.`),
      q("De combien de degrés faut-il tourner ?", valeur(360 / n), "figure", `$360 \\div ${n} = ${360 / n}$.`),
      q("Quel est le périmètre de la figure, en pas ?", valeur(n * l), "figure", `$${n} \\times ${l} = ${n * l}$ pas.`),
      q("Quelle est la mesure, en degrés, de chaque angle intérieur du polygone ?", valeur(180 - 360 / n), "figure", `$180 - ${360 / n} = ${180 - 360 / n}$ degrés.`),
    ]];
  }),
  exo(3, "Économies et seuil", () => {
    const a = 10 * entier(2, 9), p = 5 * entier(3, 7), S = a + p * entier(5, 9) - entier(1, p - 1); let x = a, n = 0; while (x < S) { x += p; n++; }
    return [`Maya a $${a}$ € et économise $${p}$ € par mois. Elle veut acheter un vélo à $${S}$ €.${blocs(DEBUT, mettre("somme", a), mettre("mois", 0), jusqua("…"), ajouter("somme", p, 1), ajouter("mois", 1, 1), dire("mois"))}`, [
      q("Quelle condition faut-il écrire dans la boucle ?", qcmMelange(`« somme > ${S} ou somme = ${S} »`, `« somme < ${S} »`, `« mois = ${S} »`), "choisir", "La boucle doit s'arrêter dès que la somme suffit pour acheter le vélo."),
      q("Quelle est la valeur de « somme » après deux tours de boucle ?", valeur(a + 2 * p), "suivre", `$${a} + 2 \\times ${p} = ${a + 2 * p}$.`),
      q("Quel nombre de mois le programme affiche-t-il ?", valeur(n), "boucles", `$${a} + ${n - 1} \\times ${p} = ${x - p} < ${S}$ et $${a} + ${n} \\times ${p} = ${x} \\geqslant ${S}$ : $${n}$ mois.`),
      q("Quelle somme Maya a-t-elle à ce moment-là, en euros ?", valeur(x), "suivre", `$${x}$ €.`),
    ]];
  }),
  exo(3, "Triangle ou pas ?", () => {
    const ok = choix([true, false]), a = entier(4, 9), b = entier(4, 9), c = ok ? Math.max(a, b) + 1 : a + b + entier(1, 4);
    return [`Un programme demande trois longueurs $a$, $b$ et $c$, où $c$ est la plus grande, puis indique si on peut construire un triangle non aplati et s'il est rectangle.${blocs(si("c < a + b"), dire("« triangle »", 1), si("c * c = a * a + b * b", 1), dire("« rectangle »", 2), sinon(), dire("« impossible »", 1))}`, [
      q(`Avec $a = ${a}$, $b = ${b}$ et $c = ${c}$, le lutin dit-il « impossible » ?`, ouiNon(!ok), "conditions", `$${a} + ${b} = ${a + b}$ et $${c} ${ok ? "<" : ">"} ${a + b}$ : la première condition est ${ok ? "vraie" : "fausse"}.`),
      q("Avec $a = 6$, $b = 8$ et $c = 10$, combien de messages le lutin dit-il ?", valeur(2), "suivre", "$10 < 14$ : « triangle ». $100 = 36 + 64$ : « rectangle »."),
      q("Avec $a = 5$, $b = 5$ et $c = 7$, combien de messages le lutin dit-il ?", valeur(1), "suivre", "$7 < 10$ : « triangle ». $49 \\neq 50$ : pas de second message."),
      q("Quel théorème la seconde condition utilise-t-elle ?", qcmMelange("la réciproque du théorème de Pythagore", "le théorème de Thalès", "la relation de Chasles"), "ecrire", "On teste l'égalité $c^2 = a^2 + b^2$."),
    ]];
  }),
  exo(4, "Une frise avec un bloc personnel", () => {
    const l = 10 * entier(2, 5), e = 10 * entier(1, 3), n = entier(4, 8);
    return [`Le bloc « carré » trace un carré, puis le lutin se décale. Le programme trace une frise.${blocs([0, "moi", "définir carré"], repeter(4), avancer(l, 1), tourner(90, 1))}${blocs(DEBUT, repeter(n), [1, "stylo", "stylo en position d'écriture"], [1, "moi", "carré"], [1, "stylo", "relever le stylo"], avancer(l + e, 1))}`, [
      q("Combien de carrés la frise contient-elle ?", valeur(n), "structurer", `Le bloc « carré » est appelé $${n}$ fois.`),
      q("Quelle est la longueur totale tracée au stylo, en pas ?", valeur(4 * l * n), "structurer", `Chaque carré a un périmètre de $4 \\times ${l} = ${4 * l}$ pas : $${n} \\times ${4 * l} = ${4 * l * n}$.`),
      q("Quel est l'écart entre deux carrés voisins, en pas ?", valeur(e), "figure", `Le lutin avance de $${l + e}$ pas et un carré mesure $${l}$ pas : il reste $${e}$ pas.`),
      q("Quelle est la longueur totale de la frise, du bord gauche du premier carré au bord droit du dernier, en pas ?", valeur(n * l + (n - 1) * e), "figure", `$${n} \\times ${l} + ${n - 1} \\times ${e} = ${n * l + (n - 1) * e}$.`),
    ]];
  }),
  exo(4, "Simuler des lancers de dé", () => {
    const N = choix([500, 1000, 2000]), k = Math.round(N / 6) + entier(-12, 12);
    return [`Ce programme simule des lancers d'un dé équilibré.${blocs(DEBUT, mettre("compteur", 0), repeter(N), si("(nombre aléatoire entre 1 et 6) = 6", 1), ajouter("compteur", 1, 2), dire(`compteur / ${N}`))}`, [
      q("Que compte la variable « compteur » ?", qcmMelange("le nombre de « 6 » obtenus", "le nombre de lancers", "la somme des points obtenus"), "variables", "Elle augmente de $1$ seulement quand le nombre tiré est $6$."),
      q(`Le compteur vaut $${k}$ à la fin. Quel nombre le lutin dit-il ?`, valeur(k / N), "suivre", `$\\dfrac{${k}}{${N}} = ${nb(k / N)}$ : c'est la fréquence du « 6 ».`),
      q("De quelle valeur ce nombre est-il proche quand on fait beaucoup de lancers ?", qcmMelange("$\\dfrac{1}{6}$", "$\\dfrac{1}{2}$", "$6$"), "ecrire", "La fréquence se stabilise autour de la probabilité."),
      q("Pour compter les nombres pairs, on remplace la condition par :", qcmMelange("tirage = 2 ou tirage = 4 ou tirage = 6", "tirage = 2 et tirage = 4 et tirage = 6", "tirage > 2"), "conditions", "Un seul tirage ne peut pas être égal à $2$, à $4$ et à $6$ en même temps : il faut « ou »."),
    ]];
  }),
  exo(5, "Chercher les diviseurs", () => {
    const n = choix([12, 18, 20, 28, 30, 13, 17, 23]), D = Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
    return [`On étudie ce programme.${blocs(DEBUT, mettre("n", n), mettre("d", 1), mettre("c", 0), repeter("n"), si("(reste de n divisé par d) = 0", 1), ajouter("c", 1, 2), ajouter("d", 1, 1), dire("c"))}`, [
      q("Quelle est la valeur de $d$ au dernier passage dans la boucle, au moment du test ?", valeur(n), "suivre", `$d$ prend les valeurs $1, 2, \\dots, ${n}$.`),
      q("Que compte la variable $c$ ?", qcmMelange("le nombre de diviseurs positifs de $n$", "le nombre de multiples de $n$", "la somme des diviseurs de $n$"), "ecrire", "Le reste est nul quand $d$ divise $n$."),
      q("Quel nombre le lutin dit-il ?", valeur(D.length), "suivre", `Les diviseurs de $${n}$ sont ${D.map((x) => `$${x}$`).join(" ; ")} : il y en a $${D.length}$.`),
      q("Quel test sur $c$ permet de savoir si $n$ est un nombre premier ?", qcmMelange("$c = 2$", "$c = 1$", "$c = n$"), "ecrire", "Un nombre premier a exactement deux diviseurs positifs : $1$ et lui-même."),
    ]];
  }),
  exo(5, "Encadrer une racine carrée", () => {
    const N = choix([20, 30, 45, 60, 75, 90, 110]), r = Math.ceil(Math.sqrt(N));
    return [`On étudie ce programme.${blocs(DEBUT, mettre("x", 0), jusqua(`x * x > ${N}`), ajouter("x", 1, 1), dire("x"))}`, [
      q("Quel nombre le lutin dit-il ?", valeur(r), "boucles", `$${r - 1}^2 = ${(r - 1) ** 2} \\leqslant ${N}$ et $${r}^2 = ${r * r} > ${N}$ : la boucle s'arrête à $x = ${r}$.`),
      q(`On en déduit que $\\sqrt{${N}}$ est compris entre :`, qcmMelange(`$${r - 1}$ et $${r}$`, `$${r}$ et $${r + 1}$`, `$${r - 2}$ et $${r - 1}$`), "ecrire", `$${r - 1}^2 < ${N} < ${r}^2$.`),
      q("On remplace « ajouter 1 à x » par « ajouter 0,1 à x ». Quel nombre le lutin dit-il alors ?", valeur(Math.round((Math.floor(Math.sqrt(N) * 10) + 1)) / 10), "boucles", `$\\sqrt{${N}} \\approx ${nb(Math.round(Math.sqrt(N) * 1000) / 1000)}$ : le premier nombre à un chiffre après la virgule dont le carré dépasse $${N}$ est $${nb((Math.floor(Math.sqrt(N) * 10) + 1) / 10)}$.`),
      q("Pourquoi utilise-t-on ici une boucle « répéter jusqu'à » ?", qcmMelange("on ne connaît pas à l'avance le nombre de tours", "on connaît le nombre de tours", "c'est la seule boucle qui existe"), "choisir", "C'est la condition qui décide de l'arrêt."),
    ]];
  }),
];

export default { competences, automatismes, exercices };
