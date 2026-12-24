// Banque d'exercices interactifs : Sixième, Organisation et gestion de données.
import { entier, choix, melanger, valeur, fraction, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, tableau, barres, camembert, repere, COULEURS } from "../college-maths.js";

const competences = {
  enquete: comp("Mener une enquête", "1. Mener une enquête"),
  tableau: fiche("Construire un tableau à partir d'une liste", "Construire un tableau à partir d'une liste"),
  double: fiche("Compléter un tableau à double entrée", "Compléter un tableau à double entrée"),
  lire: fiche("Lire un diagramme ou une courbe", "Lire un diagramme ou une courbe"),
  circulaire: comp("Lire un diagramme circulaire", "4. Lire un diagramme circulaire"),
  filtrer: fiche("Filtrer un tableau selon des critères", "Filtrer un tableau selon des critères"),
  critique: comp("Garder un regard critique", "7. Garder un regard critique"),
};
const som = (t) => t.reduce((a, b) => a + b, 0), D = (t) => t.map((x) => (typeof x === "number" ? `$${x}$` : x));
const JOURS = ["Lundi", "Mardi", "Jeudi", "Vendredi"];
const distincts = (n, a, b) => { let t; do t = Array.from({ length: n }, () => entier(a, b)); while (new Set(t).size < n); return t; };
const livres = (e) => barres(JOURS, e, ["Jour", "Livres prêtés"], 62);
// Courbe par points reliés
const courbe = (v, noms, py, uy) => repere({ x: [0, v.length - 1], y: [0, Math.ceil(Math.max(...v) / py) * py], ux: 380 / (v.length - 1), uy, py, noms, points: v.map((y, x) => ["", x, y]), segments: v.slice(1).map((y, i) => [i, v[i], i + 1, y, COULEURS.bleu]), alt: "Courbe formée de points reliés" });
const SPORTS = ["Football", "Danse", "Judo"], PARTS = [[[2, 1, 1], ["la moitié", "un quart", "un quart"]], [[1, 1, 2], ["un quart", "un quart", "la moitié"]]];
const ANIMAUX = [["Loutre", 8, "carnivore", "oui"], ["Renard", 6, "omnivore", "non"], ["Chevreuil", 23, "herbivore", "non"], ["Lynx", 20, "carnivore", "oui"], ["Sanglier", 80, "omnivore", "non"], ["Bouquetin", 70, "herbivore", "non"], ["Loup", 35, "carnivore", "oui"]];
const table = (L) => tableau(["Animal", "Masse (kg)", "Régime", "Protégé"], ...L.map(D));
const double = (a, b, c, d, cache = []) => { const v = [a, b, a + b, c, d, c + d, a + c, b + d, a + b + c + d].map((x, i) => (cache.includes(i) ? "?" : `$${x}$`)); return tableau(["", "Chien", "Pas de chien", "Total"], ["**Chat**", v[0], v[1], v[2]], ["**Pas de chat**", v[3], v[4], v[5]], ["**Total**", v[6], v[7], v[8]]); };

const automatismes = [
  () => { const v = entier(1, 4), t = melanger([v, v, ...Array.from({ length: 7 }, () => entier(0, 4))]), e = t.filter((x) => x === v).length; return q(`Voici des réponses : ${t.map((x) => `$${x}$`).join(" ; ")}. Quel est l'effectif de la réponse $${v}$ ?`, valeur(e), "tableau", `Elle apparaît $${e}$ fois.`); },
  () => { const e = distincts(4, 3, 12), i = entier(0, 3); return q(`Combien de livres ont été prêtés le ${JOURS[i].toLowerCase()} ?${livres(e)}`, valeur(e[i]), "lire", `Le sommet de la barre est à la hauteur $${e[i]}$.`); },
  () => { const e = distincts(4, 3, 12), g = choix([true, false]), m = g ? Math.max(...e) : Math.min(...e); return q(`Quel jour a-t-on prêté le ${g ? "plus" : "moins"} de livres ?${livres(e)}`, qcm(JOURS, e.indexOf(m)), "lire", `La barre la plus ${g ? "haute" : "basse"} est celle du ${JOURS[e.indexOf(m)].toLowerCase()}.`); },
  () => { const v = [entier(4, 9), entier(4, 9), entier(8, 14), entier(12, 18), entier(10, 16), entier(6, 11)], i = entier(1, 5); return q(`La courbe donne la température relevée chaque heure. Quelle est la température à l'heure $${i}$, en °C ?${courbe(v, ["heure", "température"], 2, 9)}`, valeur(v[i]), "lire", `On part de $${i}$ sur l'axe horizontal, on monte jusqu'à la courbe et on lit $${v[i]}$ °C.`); },
  () => { const [p, n] = choix(PARTS), i = entier(0, 2), k = entier(3, 15), T = 4 * k; return q(`$${T}$ élèves ont choisi un sport. Combien ont choisi « ${SPORTS[i]} » ?${camembert(SPORTS.map((s, j) => [s, p[j]]))}`, valeur(p[i] * k), "circulaire", `Le secteur représente ${n[i]} du disque : $${p[i] * k}$ élèves.`); },
  () => { const [p] = choix(PARTS), i = entier(0, 2); return q(`Quelle fraction du total représente le secteur « ${SPORTS[i]} » ?${camembert(SPORTS.map((s, j) => [s, p[j]]))}`, fraction(p[i], 4), "circulaire", `Il occupe ${p[i] === 2 ? "la moitié" : "le quart"} du disque.`); },
  () => { const [a, b, c, d] = Array.from({ length: 4 }, () => entier(3, 15)), i = entier(0, 8), v = [a, b, a + b, c, d, c + d, a + c, b + d, a + b + c + d]; return q(`Quel nombre faut-il écrire à la place du point d'interrogation ?${double(a, b, c, d, [i])}`, valeur(v[i]), "double", `On utilise les totaux de la ligne ou de la colonne : $${v[i]}$.`); },
  () => { const L = melanger(ANIMAUX).slice(0, 5), r = choix(["carnivore", "herbivore", "omnivore"]), n = L.filter((x) => x[2] === r).length; return q(`On filtre ce tableau avec le critère « ${r} ». Combien de lignes reste-t-il ?${table(L)}`, valeur(n), "filtrer", n ? `Il reste : ${L.filter((x) => x[2] === r).map((x) => x[0].toLowerCase()).join(", ")}.` : "Aucun animal ne convient."); },
  () => { const L = melanger(ANIMAUX).slice(0, 5), m = choix([10, 22, 30]), n = L.filter((x) => x[1] > m).length; return q(`Combien d'animaux de ce tableau pèsent plus de $${m}$ kg ?${table(L)}`, valeur(n), "filtrer", `On compare chaque masse à $${m}$ kg : $${n}$ ${n > 1 ? "conviennent" : "convient"}.`); },
  () => { const [s, i] = choix([["l'évolution de la température pendant une journée", 1], ["la taille d'une plante semaine après semaine", 1], ["les parts d'un budget", 2], ["le partage d'une journée entre sommeil, école et loisirs", 2], ["le nombre d'élèves de quatre classes, pour les comparer", 0], ["le nombre de buts marqués par cinq équipes", 0]]); return q(`Quelle représentation est la mieux adaptée pour montrer ${s} ?`, qcm(["un diagramme en barres", "une courbe", "un diagramme circulaire"], i), "enquete", ["On compare des effectifs.", "On montre une évolution dans le temps.", "On montre les parts d'un total."][i]); },
  () => { const [b, f, g] = choix([["Combien de livres as-tu lus ce mois-ci ?", "Tu aimes lire, n'est-ce pas ?", "Lis-tu assez de ces livres passionnants ?"], ["Comment es-tu venu au collège ce matin ?", "Pourquoi ne viens-tu pas à vélo comme tout le monde ?", "Le vélo est le meilleur transport, d'accord ?"]]); return q("Quelle question convient le mieux pour une enquête ?", qcmMelange(b, f, g), "enquete", "Une bonne question est claire et n'influence pas la réponse."); },
  () => {
    const [e, v, c, k] = choix([
      ["L'effectif total est le nombre de réponses recueillies.", true, "On additionne tous les effectifs.", "tableau"],
      ["Interroger ses deux meilleurs amis suffit pour connaître les goûts de tout le collège.", false, "Il faut interroger assez de personnes, et de façon variée.", "critique"],
      ["Si l'axe vertical ne commence pas à $0$, les différences semblent plus grandes.", true, "Il faut lire les nombres et pas seulement comparer les hauteurs.", "critique"],
      ["Filtrer un tableau, c'est changer ses données.", false, "On garde seulement les lignes qui respectent un critère.", "filtrer"],
      ["Dans un diagramme circulaire, un demi-disque représente $50\\,\\%$ du total.", true, "C'est la moitié.", "circulaire"],
      ["Une courbe est adaptée pour montrer une évolution dans le temps.", true, "Par exemple une température ou une taille.", "enquete"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Lire un diagramme en barres", () => {
    const e = distincts(4, 3, 12), T = som(e), M = Math.max(...e), m = Math.min(...e);
    return [`Le diagramme donne le nombre de livres prêtés par le CDI.${livres(e)}`, [
      q("Combien de livres ont été prêtés le jeudi ?", valeur(e[2]), "lire", `La barre du jeudi monte à $${e[2]}$.`),
      q("Quel jour en a-t-on prêté le plus ?", qcm(JOURS, e.indexOf(M)), "lire", `La barre la plus haute est à $${M}$.`),
      q("Combien de livres ont été prêtés en tout ?", valeur(T), "lire", `$${e.join(" + ")} = ${T}$.`),
      q("Quel est l'écart entre le jour où l'on en a prêté le plus et celui où l'on en a prêté le moins ?", valeur(M - m), "lire", `$${M} - ${m} = ${M - m}$.`),
    ]];
  }),
  exo(1, "De la liste au tableau", () => {
    const n = entier(12, 16), t = Array.from({ length: n }, () => entier(0, 3)), e = [0, 1, 2, 3].map((v) => t.filter((x) => x === v).length);
    return [`On a demandé à des élèves leur nombre de frères et sœurs. Réponses : ${t.map((x) => `$${x}$`).join(" ; ")}.`, [
      q("Combien d'élèves ont répondu ?", valeur(n), "tableau", `On compte les réponses : $${n}$.`),
      q("Quel est l'effectif de la réponse $1$ ?", valeur(e[1]), "tableau", `Elle apparaît $${e[1]}$ fois.`),
      q("Combien d'élèves ont au moins $2$ frères et sœurs ?", valeur(e[2] + e[3]), "tableau", `Réponses $2$ et $3$ : $${e[2]} + ${e[3]} = ${e[2] + e[3]}$.`),
    ]];
  }),
  exo(2, "Compléter un tableau à double entrée", () => {
    const [a, b, c, d] = Array.from({ length: 4 }, () => entier(4, 18));
    return [`On a interrogé des familles sur leurs animaux.${double(a, b, c, d, [1, 3, 5, 7, 8])}`, [
      q("Combien de familles ont un chat, mais pas de chien ?", valeur(b), "double", `$${a + b} - ${a} = ${b}$.`),
      q("Combien de familles ont un chien, mais pas de chat ?", valeur(c), "double", `$${a + c} - ${a} = ${c}$.`),
      q("Combien de familles n'ont pas de chat ?", valeur(c + d), "double", `$${c} + ${d} = ${c + d}$.`),
      q("Combien de familles ont été interrogées ?", valeur(a + b + c + d), "double", `$${a + b} + ${c + d} = ${a + b + c + d}$.`),
    ]];
  }),
  exo(2, "Lire une courbe", () => {
    const p = melanger([5, 10, 15, 20]), v = [0]; for (const x of p) v.push(v[v.length - 1] + x);
    v.push(50); const k = p.indexOf(20), i = entier(1, 4);
    return [`La courbe donne la hauteur d'une plante, en cm, au fil des semaines.${courbe(v, ["semaine", "hauteur (cm)"], 5, 4)}`, [
      q(`Quelle est sa hauteur au bout de $${i}$ semaine${i > 1 ? "s" : ""}, en cm ?`, valeur(v[i]), "lire", `On lit $${v[i]}$ cm.`),
      q("Au bout de combien de semaines atteint-elle $50$ cm ?", valeur(4), "lire", "La courbe atteint la hauteur $50$ à la semaine $4$."),
      q("Entre quelles semaines a-t-elle le plus grandi ?", qcm([0, 1, 2, 3].map((x) => `$${x}$ et $${x + 1}$`), k), "lire", `C'est là que la courbe monte le plus : $20$ cm.`),
      q("Que se passe-t-il entre les semaines $4$ et $5$ ?", qcmMelange("Elle ne grandit plus.", "Elle grandit vite.", "Elle rétrécit."), "lire", "La courbe est horizontale."),
    ]];
  }),
  exo(3, "Lire un diagramme circulaire", () => {
    const k = entier(5, 20), [p] = choix(PARTS), i = p.indexOf(2), j = p.indexOf(1);
    return [`$${4 * k}$ élèves ont chacun choisi un sport.${camembert(SPORTS.map((s, x) => [s, p[x]]))}`, [
      q("Quel sport a été choisi par la moitié des élèves ?", qcm(SPORTS, i), "circulaire", "Son secteur occupe un demi-disque."),
      q(`Combien d'élèves ont choisi « ${SPORTS[i]} » ?`, valeur(2 * k), "circulaire", `La moitié de $${4 * k}$ : $${2 * k}$.`),
      q(`Combien d'élèves ont choisi « ${SPORTS[j]} » ?`, valeur(k), "circulaire", `Le quart de $${4 * k}$ : $${k}$.`),
      q(`Quel pourcentage des élèves a choisi « ${SPORTS[j]} » ?`, valeur(25), "circulaire", "Un quart, c'est $25\\,\\%$."),
    ]];
  }),
  exo(3, "Filtrer avec plusieurs critères", () => {
    const L = melanger(ANIMAUX), c = L.filter((x) => x[2] === "carnivore"), m = choix([10, 22]), d = c.filter((x) => x[1] > m), h = L.filter((x) => x[2] !== "carnivore" && x[1] < 50);
    return [`Voici des animaux sauvages.${table(L)}`, [
      q("Combien d'animaux sont carnivores ?", valeur(c.length), "filtrer", `${c.map((x) => x[0]).join(", ")}.`),
      q(`Combien sont carnivores et pèsent plus de $${m}$ kg ?`, valeur(d.length), "filtrer", `On garde les carnivores, puis les masses supérieures à $${m}$ kg : ${d.map((x) => x[0]).join(", ")}.`),
      q("Combien ne sont pas carnivores et pèsent moins de $50$ kg ?", valeur(h.length), "filtrer", `${h.map((x) => x[0]).join(", ")}.`),
      q("Quel est le plus lourd des herbivores ?", qcm(["Bouquetin", "Chevreuil", "Sanglier"], 0), "filtrer", "Le sanglier est plus lourd, mais il est omnivore."),
    ]];
  }),
  exo(4, "Trier ses déchets", () => {
    const T = choix([20, 25]), a = T / 5 + entier(-2, 0), b = (3 * T) / 5 - entier(0, 1);
    return [`Une famille pèse ses déchets chaque mois.${tableau(["Mois", "Mars", "Avril"], ["Recyclés (kg)", `$${a}$`, `$${b}$`], ["Autres (kg)", `$${T - a}$`, `$${T - b}$`])}`, [
      q("Quelle est la masse totale des déchets en mars, en kg ?", valeur(T), "double", `$${a} + ${T - a} = ${T}$.`),
      q("Quel pourcentage des déchets d'avril a été recyclé ?", valeur((100 * b) / T), "critique", `$\\dfrac{${b}}{${T}} = \\dfrac{${(100 * b) / T}}{100}$.`),
      q("De combien de kg la masse recyclée a-t-elle augmenté ?", valeur(b - a), "double", `$${b} - ${a} = ${b - a}$.`),
      q("La masse totale des déchets a-t-elle changé ?", qcm(["Oui", "Non"], 1), "critique", `Elle est de $${T}$ kg les deux mois : la famille recycle plus, mais ne jette pas moins.`),
    ]];
  }),
  exo(5, "Une affiche trompeuse", () => {
    const b = 100 * entier(2, 6), a = 2 * entier(1, 3), k = entier(2, 5), x = b + a, y = b + a * k;
    return [`Une affiche compare les ventes d'un magasin : $${x}$ jeux en novembre et $${y}$ en décembre. Sur le diagramme, l'axe vertical commence à $${b}$ et $1$ cm représente $2$ jeux.`, [
      q("Quelle est la hauteur de la barre de novembre, en cm ?", valeur(a / 2), "critique", `$${x} - ${b} = ${a}$, puis $${a} \\div 2 = ${a / 2}$.`),
      q("Quelle est la hauteur de la barre de décembre, en cm ?", valeur((a * k) / 2), "critique", `$${y} - ${b} = ${a * k}$, puis $${a * k} \\div 2 = ${(a * k) / 2}$.`),
      q("Combien de fois la seconde barre est-elle plus haute que la première ?", valeur(k), "critique", `$${(a * k) / 2} \\div ${a / 2} = ${k}$.`),
      q("De combien de jeux les ventes ont-elles vraiment augmenté ?", valeur(y - x), "critique", `$${y} - ${x} = ${y - x}$ : c'est peu par rapport à $${x}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
