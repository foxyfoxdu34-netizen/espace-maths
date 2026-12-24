// Banque d'exercices interactifs : Cinquième, Puissances (carré et cube).
import { entier, choix, nb, valeur, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, empilement } from "../college-maths.js";

const competences = {
  carre: comp("Le carré d'un nombre", "1. Le carré d'un nombre"),
  cube: comp("Le cube d'un nombre", "2. Le cube d'un nombre"),
  calculer: fiche("Calculer un carré ou un cube", "Calculer un carré ou un cube"),
  priorites: fiche("Calculer une expression avec un carré ou un cube", "Calculer une expression avec un carré ou un cube"),
  lettre: fiche("Remplacer une lettre dans une expression avec un carré", "Remplacer une lettre dans une expression avec un carré"),
  unites: comp("Aires, volumes et unités", "5. Aires, volumes et unités"),
  convertir: fiche("Convertir des aires et des volumes", "Convertir des aires et des volumes"),
};
const R = (x) => Math.round(x * 1e6) / 1e6;

const automatismes = [
  () => { const n = entier(0, 12); return q(`Calculer $${n}^2$.`, valeur(n * n), "carre", `$${n} \\times ${n} = ${n * n}$.`); },
  () => { const n = entier(2, 12); return q(`Quel nombre positif a pour carré $${n * n}$ ?`, valeur(n), "carre", `$${n}^2 = ${n * n}$.`); },
  () => { const n = choix([1, 2, 3, 4, 5, 10]); return q(`Calculer $${n}^3$.`, valeur(n ** 3), "cube", `$${n} \\times ${n} \\times ${n} = ${n ** 3}$.`); },
  () => { const n = entier(3, 15), t = choix([2, 3]); return q(`Quelle est l'écriture de $${Array(t).fill(n).join(" \\times ")}$ avec un exposant ?`, qcmMelange(`$${n}^${t}$`, `$${t}^{${n}}$`, `$${n} \\times ${t}$`, `$${n}^${5 - t}$`), t === 2 ? "carre" : "cube", `Il y a $${t}$ facteurs égaux à $${n}$.`); },
  () => { const n = entier(2, 12) / 10; return q(`Calculer $${nb(n)}^2$.`, valeur(R(n * n)), "calculer", `$${nb(n)} \\times ${nb(n)} = ${nb(R(n * n))}$.`); },
  () => { const a = entier(2, 6), n = entier(2, 10); return q(`Calculer $${a} \\times ${n}^2$.`, valeur(a * n * n), "priorites", `On calcule d'abord le carré : $${a} \\times ${n * n} = ${a * n * n}$.`); },
  () => { const a = entier(1, 6), b = entier(1, 6); return q(`Calculer $(${a} + ${b})^2$.`, valeur((a + b) ** 2), "priorites", `On commence par la parenthèse : $${a + b}^2 = ${(a + b) ** 2}$.`); },
  () => { const a = entier(1, 20), n = entier(2, 9); return q(`Calculer $${a} + ${n}^2$.`, valeur(a + n * n), "priorites", `$${a} + ${n * n} = ${a + n * n}$.`); },
  () => { const a = choix([1, 2, 3, 5]), b = choix([2, 3, 4]); return q(`Calculer $${a}^3 + ${b}^2$.`, valeur(a ** 3 + b * b), "priorites", `$${a ** 3} + ${b * b} = ${a ** 3 + b * b}$.`); },
  () => { const x = entier(2, 10), a = entier(2, 5), b = entier(1, 9); return q(`Calculer $${a}x^2 + ${b}$ pour $x = ${x}$.`, valeur(a * x * x + b), "lettre", `$${a} \\times ${x * x} + ${b} = ${a * x * x + b}$.`); },
  () => { const c = entier(2, 12), t = choix([true, false]), d = choix([2, 3, 4, 5, 10]); return t ? q(`Quelle est l'aire, en cm², d'un carré de côté $${c}$ cm ?`, valeur(c * c), "unites", `$${c}^2 = ${c * c}$ cm².`) : q(`Quel est le volume, en cm³, d'un cube d'arête $${d}$ cm ?`, valeur(d ** 3), "unites", `$${d}^3 = ${d ** 3}$ cm³.`); },
  () => { const n = entier(2, 25), [u, v, k] = choix([["m²", "dm²", 100], ["dm²", "cm²", 100], ["m³", "dm³", 1000], ["dm³", "cm³", 1000], ["m²", "cm²", 10000]]); return choix([true, false]) ? q(`Convertir $${n}$ ${u} en ${v}.`, valeur(n * k), "convertir", `$1$ ${u} $= ${k}$ ${v}, donc $${n * k}$ ${v}.`) : q(`Convertir $${n * k}$ ${v} en ${u}.`, valeur(n), "convertir", `$1$ ${u} $= ${k}$ ${v}, donc $${n}$ ${u}.`); },
  () => { const n = choix([2, 3, 4]); return q(`Combien de petits cubes ce grand cube contient-il ?${empilement(Array(n).fill(Array(n).fill(n)))}`, valeur(n ** 3), "cube", `$${n}^3 = ${n ** 3}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["$6^2 = 12$.", false, "$6^2 = 6 \\times 6 = 36$.", "carre"],
      ["$(2 + 3)^2 = 2^2 + 3^2$.", false, "$5^2 = 25$ et $4 + 9 = 13$.", "priorites"],
      ["$10^3 = 1\\,000$.", true, "$10 \\times 10 \\times 10 = 1\\,000$.", "cube"],
      ["Le carré d'un nombre est toujours plus grand que ce nombre.", false, "$0{,}5^2 = 0{,}25$, qui est plus petit que $0{,}5$.", "carre"],
      ["$3 \\times 2^2 = 6^2$.", false, "$3 \\times 4 = 12$ et $6^2 = 36$.", "priorites"],
      ["$1^3 = 1$.", true, "$1 \\times 1 \\times 1 = 1$.", "cube"],
      ["$1$ m² $= 10$ dm².", false, "$1$ m² $= 10 \\times 10 = 100$ dm².", "convertir"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Double, carré, cube", () => {
    const n = choix([3, 4, 5, 6, 10]);
    return [`On part du nombre $${n}$.`, [
      q("Quel est son double ?", valeur(2 * n), "carre", `$2 \\times ${n} = ${2 * n}$.`),
      q("Quel est son carré ?", valeur(n * n), "carre", `$${n} \\times ${n} = ${n * n}$.`),
      q("Quel est son cube ?", valeur(n ** 3), "cube", `$${n * n} \\times ${n} = ${n ** 3}$.`),
    ]];
  }),
  exo(1, "Retrouver le nombre", () => {
    const a = entier(5, 12), b = choix([2, 3, 4, 5, 10]), c = entier(2, 9);
    return ["Trouver le nombre positif qui convient.", [
      q(`$\\dots^2 = ${a * a}$`, valeur(a), "carre", `$${a} \\times ${a} = ${a * a}$.`),
      q(`$\\dots^3 = ${b ** 3}$`, valeur(b), "cube", `$${b} \\times ${b} \\times ${b} = ${b ** 3}$.`),
      q(`$\\dots^2 = ${nb((c * c) / 100)}$`, valeur(c / 10), "calculer", `$${nb(c / 10)} \\times ${nb(c / 10)} = ${nb((c * c) / 100)}$.`),
    ]];
  }),
  exo(2, "Priorités avec un exposant", () => {
    const a = entier(2, 5), b = entier(2, 5), c = entier(1, 3), S = 200;
    return ["Calculer.", [
      q(`$${a} \\times ${b}^2$`, valeur(a * b * b), "priorites", `$${a} \\times ${b * b} = ${a * b * b}$.`),
      q(`$(${a} \\times ${b})^2$`, valeur((a * b) ** 2), "priorites", `$${a * b}^2 = ${(a * b) ** 2}$.`),
      q(`$${S} - ${a} \\times ${c + 1}^3$`, valeur(S - a * (c + 1) ** 3), "priorites", `$${S} - ${a} \\times ${(c + 1) ** 3} = ${S - a * (c + 1) ** 3}$.`),
    ]];
  }),
  exo(2, "Calculer avec une lettre", () => {
    const x = entier(2, 6), a = entier(2, 5), b = entier(1, 4);
    return [`Calculer pour $x = ${x}$.`, [
      q(`$x^2 + ${a}x$`, valeur(x * x + a * x), "lettre", `$${x * x} + ${a * x} = ${x * x + a * x}$.`),
      q(`$${a}x^2 - ${b}$`, valeur(a * x * x - b), "lettre", `$${a} \\times ${x * x} - ${b} = ${a * x * x - b}$.`),
      q("$x^3 - x$", valeur(x ** 3 - x), "lettre", `$${x ** 3} - ${x} = ${x ** 3 - x}$.`),
    ]];
  }),
  exo(3, "Le carrelage", () => {
    const c = choix([2, 4, 5]), n = c * entier(1, 2), k = (10 * n) / c;
    return [`Une pièce carrée de côté $${n}$ m est recouverte de carreaux carrés de côté $${c}$ dm.`, [
      q("Aire de la pièce, en m² :", valeur(n * n), "unites", `$${n}^2 = ${n * n}$ m².`),
      q("Aire de la pièce, en dm² :", valeur(100 * n * n), "convertir", `$${n * n} \\times 100 = ${100 * n * n}$ dm².`),
      q("Aire d'un carreau, en dm² :", valeur(c * c), "unites", `$${c}^2 = ${c * c}$ dm².`),
      q("Nombre de carreaux nécessaires :", valeur(k * k), "unites", `$${100 * n * n} \\div ${c * c} = ${k * k}$.`),
    ]];
  }),
  exo(3, "L'aquarium cubique", () => {
    const c = choix([2, 3, 4, 5]), s = choix([1, 2, 4, 8].filter((v) => c ** 3 % v === 0));
    return [`Un aquarium a la forme d'un cube d'arête $${c}$ dm. On rappelle que $1$ dm³ $= 1$ L.`, [
      q("Quelle est sa contenance, en litres ?", valeur(c ** 3), "unites", `$${c}^3 = ${c ** 3}$ dm³, soit $${c ** 3}$ L.`),
      q("Quelle est cette contenance, en cm³ ?", valeur(1000 * c ** 3), "convertir", `$1$ dm³ $= 1\\,000$ cm³.`),
      q(`Combien de récipients de $${s}$ L faut-il pour le remplir ?`, valeur(c ** 3 / s), "unites", `$${c ** 3} \\div ${s} = ${c ** 3 / s}$.`),
    ]];
  }),
  exo(3, "Agrandir un carré, un cube", () => {
    const c = entier(2, 5), k = choix([2, 3]);
    return [`On multiplie par $${k}$ le côté d'un carré de $${c}$ cm et l'arête d'un cube de $${c}$ cm.`, [
      q("Nouvelle aire du carré, en cm² :", valeur((k * c) ** 2), "unites", `$${k * c}^2 = ${(k * c) ** 2}$.`),
      q("Par combien l'aire a-t-elle été multipliée ?", valeur(k * k), "carre", `$${(k * c) ** 2} \\div ${c * c} = ${k * k}$, soit $${k}^2$.`),
      q("Par combien le volume du cube a-t-il été multiplié ?", valeur(k ** 3), "cube", `$${(k * c) ** 3} \\div ${c ** 3} = ${k ** 3}$, soit $${k}^3$.`),
    ]];
  }),
  exo(4, "Sommes de nombres impairs", () => {
    const n = entier(6, 12);
    return ["On observe : $1 = 1^2$ ; $1 + 3 = 2^2$ ; $1 + 3 + 5 = 3^2$.", [
      q("Combien vaut $1 + 3 + 5 + 7$ ?", valeur(16), "carre", "$4^2 = 16$."),
      q(`Quelle est la somme des $${n}$ premiers nombres impairs ?`, valeur(n * n), "carre", `$${n}^2 = ${n * n}$.`),
      q(`Quel est le $${n}$ᵉ nombre impair ?`, valeur(2 * n - 1), "carre", `Les nombres impairs augmentent de $2$ : $1 + ${n - 1} \\times 2 = ${2 * n - 1}$.`),
      q(`Combien vaut $${n}^2 - ${n - 1}^2$ ?`, valeur(2 * n - 1), "priorites", `$${n * n} - ${(n - 1) ** 2} = ${2 * n - 1}$ : c'est le dernier impair ajouté.`),
    ]];
  }),
  exo(4, "Une boîte de cubes", () => {
    const n = choix([3, 4, 5]), c = choix([2, 3, 10]);
    return [`On range des cubes d'arête $${c}$ cm dans une boîte cubique qui en contient $${n}$ par arête.`, [
      q("Combien de cubes la boîte contient-elle ?", valeur(n ** 3), "cube", `$${n}^3 = ${n ** 3}$.`),
      q("Quelle est l'arête de la boîte, en cm ?", valeur(n * c), "unites", `$${n} \\times ${c} = ${n * c}$.`),
      q("Quel est le volume d'un petit cube, en cm³ ?", valeur(c ** 3), "unites", `$${c}^3 = ${c ** 3}$.`),
      q("Quel est le volume de la boîte, en cm³ ?", valeur((n * c) ** 3), "unites", `$${n ** 3} \\times ${c ** 3} = ${(n * c) ** 3}$.`),
    ]];
  }),
  exo(5, "Le grand cube peint", () => {
    const n = choix([3, 4, 5, 6]);
    return [`Un grand cube est formé de petits cubes, avec $${n}$ petits cubes par arête. On peint toutes ses faces extérieures.${n < 5 ? empilement(Array(n).fill(Array(n).fill(n))) : ""}`, [
      q("Combien y a-t-il de petits cubes ?", valeur(n ** 3), "cube", `$${n}^3 = ${n ** 3}$.`),
      q("Combien n'ont aucune face peinte ?", valeur((n - 2) ** 3), "cube", `Ils forment un cube intérieur de $${n - 2}$ par arête : $${n - 2}^3 = ${(n - 2) ** 3}$.`),
      q("Combien ont au moins une face peinte ?", valeur(n ** 3 - (n - 2) ** 3), "cube", `$${n ** 3} - ${(n - 2) ** 3} = ${n ** 3 - (n - 2) ** 3}$.`),
      q("Combien ont exactement une face peinte ?", valeur(6 * (n - 2) ** 2), "carre", `Sur chacune des $6$ faces, ceux du milieu forment un carré : $6 \\times ${n - 2}^2 = ${6 * (n - 2) ** 2}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
