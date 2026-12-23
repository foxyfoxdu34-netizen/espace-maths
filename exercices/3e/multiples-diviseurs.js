// Banque d'exercices interactifs : Troisième, Multiples et diviseurs.
import { entier, choix, pgcd, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon } from "../college-maths.js";

const competences = {
  division: comp("Division euclidienne, multiples et diviseurs", "1. Division euclidienne, multiples et diviseurs"),
  criteres: comp("Critères de divisibilité par 2, 3, 5, 9 et 10", "2. Critères de divisibilité"),
  premier: fiche("Savoir si un nombre est premier", "Savoir si un nombre est premier"),
  decomposer: fiche("Décomposer un nombre en facteurs premiers", "Décomposer un nombre en facteurs premiers"),
  simplifier: comp("Simplifier des fractions", "5. Simplifier des fractions"),
  pgcd: fiche("Trouver le plus grand diviseur commun", "Trouver le plus grand diviseur commun"),
  ppcm: fiche("Trouver le plus petit multiple commun", "Trouver le plus petit multiple commun"),
};

const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const ppcm = (a, b) => (a * b) / pgcd(a, b);
const facteurs = (n) => { const r = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) r.push([p, e]); } return r; };
const texDec = (n) => facteurs(n).map(([p, e]) => (e > 1 ? `${p}^${e}` : p)).join(" \\times ");
const diviseurs = (n) => { const r = []; for (let d = 1; d <= n; d++) if (n % d === 0) r.push(d); return r; };
const COMPOSES = [51, 57, 87, 91, 77, 49, 69, 93, 81, 63, 39, 27, 33];

const automatismes = [
  () => {
    const b = entier(3, 12), n = entier(30, 150), quot = choix([true, false]), k = Math.floor(n / b);
    return q(`Dans la division euclidienne de $${n}$ par $${b}$, quel est le ${quot ? "quotient" : "reste"} ?`, valeur(quot ? k : n % b), "division", `$${n} = ${b} \\times ${k} + ${n % b}$ avec $${n % b} < ${b}$.`);
  },
  () => {
    const b = entier(3, 12), k = entier(5, 20), n = b * k + choix([0, 0, entier(1, b - 1)]);
    return q(`$${b}$ est-il un diviseur de $${n}$ ?`, ouiNon(n % b === 0), "division", n % b ? `$${n} = ${b} \\times ${k} + ${n % b}$ : le reste n'est pas nul.` : `$${n} = ${b} \\times ${k}$.`);
  },
  () => {
    const d = choix([3, 9]), n = entier(100, 999) * choix([1, 3]), s = String(n).split("").map(Number), t = s.reduce((a, b) => a + b);
    return q(`$${n}$ est-il divisible par $${d}$ ?`, ouiNon(n % d === 0), "criteres", `Somme des chiffres : $${s.join(" + ")} = ${t}$, ${t % d ? "qui n'est pas" : "qui est"} un multiple de $${d}$.`);
  },
  () => {
    const a = entier(1, 9), b = entier(0, 9), c = ((9 - ((a + b) % 9)) % 9) || 9;
    return q(`Le nombre à trois chiffres $${a}${b}\\square$ est divisible par $9$ et son dernier chiffre n'est pas $0$. Quel est ce dernier chiffre ?`, valeur(c), "criteres", `$${a} + ${b} + ${c} = ${a + b + c}$ est un multiple de $9$.`);
  },
  () => {
    const n = choix([true, false]) ? choix(PREMIERS.slice(4)) : choix(COMPOSES), p = PREMIERS.includes(n), f = facteurs(n)[0][0];
    return q(`$${n}$ est-il un nombre premier ?`, ouiNon(p), "premier", p ? `$${n}$ n'est divisible par aucun des nombres premiers $2, 3, 5, 7$, et $11^2 = 121 > ${n}$ : il est premier.` : `$${n} = ${f} \\times ${n / f}$ : il n'est pas premier.`);
  },
  () => {
    const n = choix([10, 14, 20, 24, 30, 36, 44, 48, 54, 60, 72]), p = PREMIERS.find((x) => x > n);
    return q(`Quel est le plus petit nombre premier supérieur à $${n}$ ?`, valeur(p), "premier", `C'est $${p}$ : ses seuls diviseurs positifs sont $1$ et $${p}$.`);
  },
  () => {
    const p = choix([2, 3, 5]), e = entier(1, 4), r = choix([1, 7, 3, 2, 5, 15, 6].filter((x) => x % p)), n = p ** e * r;
    return q(`Dans la décomposition de $${n}$ en facteurs premiers, quel est l'exposant de $${p}$ ?`, valeur(e), "decomposer", `$${n} = ${texDec(n)}$${e === 1 ? ` (et $${p} = ${p}^1$)` : ""}.`);
  },
  () => {
    const [a, b, c] = [entier(1, 4), entier(1, 2), choix([5, 7, 11])], n = 2 ** a * 3 ** b * c, t = texDec(n);
    return q(`Quel nombre a pour décomposition en facteurs premiers $${t}$ ?`, valeur(n), "decomposer", `$${t} = ${n}$.`);
  },
  () => {
    const [n, faux] = choix([[12, "3 \\times 4"], [18, "2 \\times 9"], [20, "4 \\times 5"], [28, "4 \\times 7"], [30, "5 \\times 6"], [36, "4 \\times 9"], [42, "6 \\times 7"], [45, "5 \\times 9"], [50, "2 \\times 25"], [60, "4 \\times 15"], [66, "6 \\times 11"], [75, "3 \\times 25"], [84, "4 \\times 21"], [90, "9 \\times 10"]]), t = texDec(n);
    return q(`Quelle est la décomposition de $${n}$ en produit de facteurs premiers ?`, qcmMelange(`$${t}$`, `$${faux}$`, `$1 \\times ${n}$`, `$${facteurs(n).map(([p, e]) => p * e).join(" \\times ")}$`), "decomposer", `$${n} = ${t}$, où tous les facteurs sont premiers.`);
  },
  () => {
    const g = entier(2, 12); let a, b;
    do { a = entier(2, 7); b = entier(2, 7); } while (a === b || pgcd(a, b) > 1);
    return q(`Quel est le plus grand diviseur commun de $${a * g}$ et $${b * g}$ ?`, valeur(g), "pgcd", `$${a * g} = ${g} \\times ${a}$ et $${b * g} = ${g} \\times ${b}$, et $${a}$ et $${b}$ n'ont pas d'autre diviseur commun que $1$.`);
  },
  () => {
    let a, b;
    do { a = entier(3, 15); b = entier(3, 15); } while (a >= b);
    return q(`Quel est le plus petit multiple commun, non nul, de $${a}$ et $${b}$ ?`, valeur(ppcm(a, b)), "ppcm", `$${ppcm(a, b)} = ${a} \\times ${ppcm(a, b) / a} = ${b} \\times ${ppcm(a, b) / b}$ et aucun multiple commun non nul n'est plus petit.`);
  },
  () => {
    const g = choix([4, 6, 8, 9, 12, 15, 18]); let a, b;
    do { a = entier(2, 9); b = entier(3, 11); } while (pgcd(a, b) > 1);
    return q(`On rend irréductible la fraction $\\dfrac{${a * g}}{${b * g}}$. Quel est son dénominateur ?`, valeur(b), "simplifier", `On divise par $${g}$ : $\\dfrac{${a * g}}{${b * g}} = \\dfrac{${a}}{${b}}$.`);
  },
  () => {
    const n = choix([12, 16, 18, 20, 24, 28, 30, 36, 40, 42]), d = diviseurs(n);
    return q(`Combien $${n}$ a-t-il de diviseurs positifs ?`, valeur(d.length), "division", `Ce sont ${d.map((x) => `$${x}$`).join(" ; ")} : il y en a $${d.length}$.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["$1$ est un nombre premier.", false, "Un nombre premier a exactement deux diviseurs positifs ; $1$ n'en a qu'un.", "premier"],
      ["$2$ est le seul nombre premier pair.", true, "Tout autre nombre pair est divisible par $2$.", "premier"],
      ["Un nombre divisible par $9$ est divisible par $3$.", true, "$9k = 3 \\times 3k$.", "criteres"],
      ["Un nombre divisible par $3$ est divisible par $9$.", false, "Contre-exemple : $6$.", "criteres"],
      ["Tous les nombres impairs sont premiers.", false, "Contre-exemple : $9 = 3 \\times 3$.", "premier"],
      ["Un nombre divisible par $2$ et par $3$ est divisible par $6$.", true, "Sa décomposition contient les facteurs premiers $2$ et $3$.", "criteres"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Critères de divisibilité", () => {
    const n = choix([2, 3, 5, 6, 9, 10, 15, 18, 45]) * entier(20, 100), somme = String(n).split("").reduce((a, b) => a + +b, 0);
    return [`On étudie le nombre $${n}$.`, [
      q("Est-il divisible par $2$ ?", ouiNon(n % 2 === 0), "criteres", `Son chiffre des unités est $${n % 10}$.`),
      q("Est-il divisible par $5$ ?", ouiNon(n % 5 === 0), "criteres", `Son chiffre des unités est $${n % 10}$ ; il faudrait $0$ ou $5$.`),
      q("Quelle est la somme de ses chiffres ?", valeur(somme), "criteres", `$${String(n).split("").join(" + ")} = ${somme}$.`),
      q("Est-il divisible par $3$ ?", ouiNon(n % 3 === 0), "criteres", `$${somme}$ ${somme % 3 ? "n'est pas" : "est"} un multiple de $3$.`),
      q("Est-il divisible par $9$ ?", ouiNon(n % 9 === 0), "criteres", `$${somme}$ ${somme % 9 ? "n'est pas" : "est"} un multiple de $9$.`),
    ]];
  }),
  exo(1, "Ranger des œufs", () => {
    const b = choix([6, 10, 12]), n = b * entier(8, 25) + entier(1, b - 1), k = Math.floor(n / b);
    return [`Une fermière a ramassé $${n}$ œufs. Elle les range dans des boîtes de $${b}$.`, [
      q("Combien de boîtes complètes remplit-elle ?", valeur(k), "division", `$${n} = ${b} \\times ${k} + ${n % b}$.`),
      q("Combien d'œufs reste-t-il ?", valeur(n % b), "division", `Le reste est $${n % b}$.`),
      q("Combien d'œufs lui manque-t-il pour remplir une boîte de plus ?", valeur(b - (n % b)), "division", `$${b} - ${n % b} = ${b - (n % b)}$.`),
    ]];
  }),
  exo(2, "Décomposer et simplifier", () => {
    const [a, b] = choix([[84, 126], [90, 150], [60, 84], [72, 108], [132, 165], [140, 210], [126, 180], [168, 180]]), g = pgcd(a, b);
    return [`On donne $${a} = ${texDec(a)}$.`, [
      q(`Dans la décomposition de $${b}$ en facteurs premiers, quel est l'exposant de $3$ ?`, valeur((facteurs(b).find(([p]) => p === 3) || [0, 0])[1]), "decomposer", `$${b} = ${texDec(b)}$.`),
      q(`Quel est le plus grand diviseur commun de $${a}$ et $${b}$ ?`, valeur(g), "pgcd", `On garde les facteurs communs : $${texDec(g)} = ${g}$.`),
      q(`Numérateur de la forme irréductible de $\\dfrac{${a}}{${b}}$ :`, valeur(a / g), "simplifier", `$${a} \\div ${g} = ${a / g}$.`),
      q("Dénominateur de cette fraction irréductible :", valeur(b / g), "simplifier", `$${b} \\div ${g} = ${b / g}$.`),
    ]];
  }),
  exo(2, "Nombre premier ou pas ?", () => {
    const n = choix([113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 119, 133, 143, 161, 121, 169]), f = facteurs(n), p = f.length === 1 && f[0][1] === 1, r = Math.floor(Math.sqrt(n)), m = PREMIERS.filter((x) => x <= r).pop();
    return [`On veut savoir si $${n}$ est un nombre premier.`, [
      q(`Quel est le plus grand entier dont le carré est inférieur ou égal à $${n}$ ?`, valeur(r), "premier", `$${r}^2 = ${r * r}$ et $${r + 1}^2 = ${(r + 1) ** 2}$.`),
      q("Quel est le plus grand nombre premier par lequel il faut éventuellement tester la division ?", valeur(m), "premier", `On teste les nombres premiers jusqu'à $${r}$ : le dernier est $${m}$.`),
      q(`$${n}$ est-il premier ?`, ouiNon(p), "premier", p ? "Aucune de ces divisions ne tombe juste : il est premier." : `$${n} = ${f[0][0]} \\times ${n / f[0][0]}$.`),
    ]];
  }),
  exo(3, "Composer des bouquets", () => {
    const g = choix([12, 14, 15, 18, 21, 24]), [a, b] = choix([[3, 5], [4, 7], [5, 7], [3, 4], [5, 8], [2, 7]]);
    return [`Un fleuriste a $${a * g}$ roses et $${b * g}$ tulipes. Il veut faire le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs.`, [
      q("Le nombre de bouquets doit être :", qcmMelange(`un diviseur commun de $${a * g}$ et $${b * g}$`, `un multiple commun de $${a * g}$ et $${b * g}$`, `la somme de $${a * g}$ et $${b * g}$`), "pgcd", "Il doit partager exactement les roses et les tulipes."),
      q("Combien de bouquets peut-il faire au maximum ?", valeur(g), "pgcd", `$${a * g} = ${texDec(a * g)}$ et $${b * g} = ${texDec(b * g)}$ : le plus grand diviseur commun est $${texDec(g)} = ${g}$.`),
      q("Combien de roses y a-t-il dans chaque bouquet ?", valeur(a), "pgcd", `$${a * g} \\div ${g} = ${a}$.`),
      q("Combien de tulipes y a-t-il dans chaque bouquet ?", valeur(b), "pgcd", `$${b * g} \\div ${g} = ${b}$.`),
    ]];
  }),
  exo(3, "Deux bus au même arrêt", () => {
    const [a, b] = choix([[12, 18], [15, 20], [10, 12], [8, 12], [14, 21], [9, 12], [15, 18], [20, 24]]), m = ppcm(a, b), h = entier(7, 9), H = h + Math.floor(m / 60);
    return [`À $${h}$ h, un bus A et un bus B partent ensemble d'un arrêt. Le bus A y repasse toutes les $${a}$ minutes et le bus B toutes les $${b}$ minutes.`, [
      q("Au bout de combien de minutes les deux bus seront-ils de nouveau ensemble à cet arrêt ?", valeur(m), "ppcm", `Le plus petit multiple commun de $${a}$ et $${b}$ est $${m}$.`),
      q("Combien de fois le bus A sera-t-il repassé, en comptant cette rencontre ?", valeur(m / a), "ppcm", `$${m} \\div ${a} = ${m / a}$.`),
      q("Combien de fois les deux bus se retrouvent-ils ensemble entre le départ (non compté) et $12$ heures plus tard (compris) ?", valeur(Math.floor(720 / m)), "ppcm", `$12$ h $= 720$ min et $720 = ${m} \\times ${Math.floor(720 / m)}${720 % m ? " + " + (720 % m) : ""}$. La première rencontre a lieu à $${H}$ h ${m % 60 ? `$${m % 60}$` : ""}.`),
    ]];
  }),
  exo(4, "Engrenage", () => {
    const [a, b] = choix([[12, 18], [16, 24], [15, 25], [18, 30], [20, 32], [24, 36], [14, 35]]), m = ppcm(a, b);
    return [`Une roue de $${a}$ dents entraîne une roue de $${b}$ dents. On marque les deux dents en contact au départ.`, [
      q(`Décomposer $${b}$ : quel est l'exposant de son plus petit facteur premier ?`, valeur(facteurs(b)[0][1]), "decomposer", `$${b} = ${texDec(b)}$.`),
      q("De combien de dents la petite roue doit-elle avancer pour que les deux marques se retrouvent ensemble ?", valeur(m), "ppcm", `Il faut un multiple commun de $${a} = ${texDec(a)}$ et $${b} = ${texDec(b)}$ ; le plus petit est $${texDec(m)} = ${m}$.`),
      q("Combien de tours la petite roue a-t-elle faits ?", valeur(m / a), "ppcm", `$${m} \\div ${a} = ${m / a}$.`),
      q("Combien de tours la grande roue a-t-elle faits ?", valeur(m / b), "ppcm", `$${m} \\div ${b} = ${m / b}$.`),
    ]];
  }),
  exo(4, "Carreler une pièce", () => {
    const g = choix([20, 25, 30, 40]), [a, b] = choix([[9, 14], [8, 11], [10, 13], [7, 12], [9, 11]]);
    return [`Une pièce rectangulaire mesure $${a * g}$ cm sur $${b * g}$ cm. On veut la recouvrir de dalles carrées identiques, sans découpe, avec des dalles les plus grandes possible.`, [
      q("Combien mesure le côté d'une dalle, en cm ?", valeur(g), "pgcd", `C'est le plus grand diviseur commun de $${a * g} = ${texDec(a * g)}$ et $${b * g} = ${texDec(b * g)}$, soit $${g}$.`),
      q("Combien de dalles faut-il ?", valeur(a * b), "pgcd", `$${a} \\times ${b} = ${a * b}$.`),
      q("On choisit maintenant des dalles de $5$ cm de côté. Combien en faut-il ?", valeur((a * b * g * g) / 25), "division", `$\\dfrac{${a * g}}{5} \\times \\dfrac{${b * g}}{5} = ${(a * g) / 5} \\times ${(b * g) / 5} = ${(a * b * g * g) / 25}$.`),
    ]];
  }),
  exo(5, "Compter les diviseurs", () => {
    const a = entier(2, 4), b = entier(1, 3), n = 2 ** a * 3 ** b;
    return [`Un diviseur positif de $${n} = 2^${a} \\times ${b > 1 ? `3^${b}` : 3}$ s'écrit $2^i \\times 3^j$, où $i$ va de $0$ à $${a}$ et $j$ va de $0$ à $${b}$.`, [
      q("Combien y a-t-il de choix possibles pour $i$ ?", valeur(a + 1), "decomposer", `$i$ prend les valeurs de $0$ à $${a}$ : $${a + 1}$ choix.`),
      q(`Combien $${n}$ a-t-il de diviseurs positifs ?`, valeur((a + 1) * (b + 1)), "decomposer", `$${a + 1} \\times ${b + 1} = ${(a + 1) * (b + 1)}$.`),
      q("Combien de ces diviseurs sont impairs ?", valeur(b + 1), "decomposer", `Il faut $i = 0$ : il reste $${b + 1}$ choix pour $j$.`),
      q(`Par quel plus petit entier positif faut-il multiplier $${n}$ pour obtenir le carré d'un entier ?`, valeur((a % 2 ? 2 : 1) * (b % 2 ? 3 : 1)), "decomposer", "Dans la décomposition d'un carré, tous les exposants sont pairs."),
    ]];
  }),
  exo(5, "Un nombre mystère", () => {
    const [a, b] = choix([[4, 6], [6, 8], [6, 9], [8, 12], [10, 12], [9, 12]]), m = ppcm(a, b), r = entier(1, 3), k = Math.ceil(100 / m), n = m * k + r;
    return [`Quand on range des élèves par $${a}$ ou par $${b}$, il en reste toujours $${r}$. Il y a plus de $100$ élèves, et le moins possible.`, [
      q(`Si $n$ est le nombre d'élèves, $n - ${r}$ est un multiple de :`, qcm([`$${a}$ et $${b}$`, `$${a}$ seulement`, `$${b}$ seulement`], 0), "division", `En enlevant les $${r}$ élèves restants, les deux rangements tombent juste.`),
      q(`Quel est le plus petit multiple commun non nul de $${a}$ et $${b}$ ?`, valeur(m), "ppcm", `$${m} = ${a} \\times ${m / a} = ${b} \\times ${m / b}$.`),
      q("Combien y a-t-il d'élèves ?", valeur(n), "ppcm", `Les nombres possibles sont $${r}$ de plus que les multiples de $${m}$ : le premier qui dépasse $100$ est $${m} \\times ${k} + ${r} = ${n}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
