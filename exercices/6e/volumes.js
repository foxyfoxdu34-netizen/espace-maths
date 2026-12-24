// Banque d'exercices interactifs : Sixième, Les volumes.
import { entier, choix, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, empilement } from "../college-maths.js";

const competences = {
  sens: comp("Qu'est-ce qu'un volume ?", "1. Qu'est-ce qu'un volume ?"),
  cm3: comp("Le centimètre cube", "2. Le centimètre cube"),
  compter: fiche("Compter les cubes d'un assemblage", "Compter les cubes d'un assemblage"),
  couches: fiche("Calculer le volume d'un pavé en comptant par couches", "Calculer le volume d'un pavé en comptant par couches"),
  comparer: comp("Même volume, formes différentes", "4. Même volume, formes différentes"),
  eau: fiche("Mesurer le volume d'un objet avec de l'eau", "Mesurer le volume d'un objet avec de l'eau"),
};
// Colonnes qui diminuent vers la droite et vers l'avant : chaque colonne se voit
function tas(M = 3) { const a = entier(2, M), b = entier(1, a), c = entier(1, b), d = entier(1, a), e = entier(1, Math.min(b, d)), f = entier(1, Math.min(c, e)); return [[a, b, c], [d, e, f]]; }
const total = (h) => h.flat().reduce((x, y) => x + y), som = (l) => l.reduce((x, y) => x + y);
const plein = (L, l, h) => empilement(Array.from({ length: l }, () => Array(L).fill(h)));

const automatismes = [
  () => { const h = tas(); return q(`Chaque cube a une arête de $1$ cm et chaque colonne repose sur le sol. Quel est le volume de l'assemblage, en cm³ ?${empilement(h)}`, valeur(total(h)), "compter", `Fond : $${h[0].join(" + ")} = ${som(h[0])}$. Devant : $${h[1].join(" + ")} = ${som(h[1])}$. En tout : $${total(h)}$.`); },
  () => { const [L, l, h] = [entier(2, 5), entier(1, 3), entier(2, 4)]; return q(`De combien de cubes ce pavé plein est-il formé ?${plein(L, l, h)}`, valeur(L * l * h), "couches", `Une couche : $${L} \\times ${l} = ${L * l}$ cubes. $${h}$ couches : $${L * l * h}$ cubes.`); },
  () => { const c = entier(6, 24), h = entier(2, 9); return q(`Un pavé est formé de $${h}$ couches de $${c}$ cubes de $1$ cm³. Quel est son volume, en cm³ ?`, valeur(c * h), "couches", `$${h} \\times ${c} = ${c * h}$.`); },
  () => { const [a, b, h] = [entier(3, 10), entier(2, 6), entier(2, 6)]; return q(`Quel est le volume, en cm³, d'un pavé de $${a}$ cm sur $${b}$ cm sur $${h}$ cm ?`, valeur(a * b * h), "couches", `Une couche contient $${a} \\times ${b} = ${a * b}$ cubes. $${h}$ couches : $${a * b * h}$.`); },
  () => { const c = choix([1, 2, 3, 4, 5, 10]); return q(`Combien de cubes de $1$ cm d'arête faut-il pour former un cube de $${c}$ cm d'arête ?`, valeur(c ** 3), "couches", `$${c}$ couche${c > 1 ? "s" : ""} de $${c} \\times ${c}$ cubes : $${c ** 3}$.`); },
  () => { const c = entier(4, 15), h = entier(2, 8); return q(`Un pavé contient $${c * h}$ cubes, répartis en $${h}$ couches identiques. Combien de cubes y a-t-il dans une couche ?`, valeur(c), "couches", `$${c * h} \\div ${h} = ${c}$.`); },
  () => { const a = 5 * entier(6, 20), v = entier(6, 45); return q(`Une éprouvette contient $${a}$ cm³ d'eau. On y plonge un caillou : le niveau monte à $${a + v}$ cm³. Quel est le volume du caillou, en cm³ ?`, valeur(v), "eau", `$${a + v} - ${a} = ${v}$.`); },
  () => { const n = entier(3, 8), v = entier(2, 9), a = 10 * entier(4, 9); return q(`On plonge $${n}$ billes identiques dans une éprouvette : le niveau passe de $${a}$ à $${a + n * v}$ cm³. Quel est le volume d'une bille, en cm³ ?`, valeur(v), "eau", `$${a + n * v} - ${a} = ${n * v}$, puis $${n * v} \\div ${n} = ${v}$.`); },
  () => { const [s, i] = choix([["la quantité d'espace occupée par une valise", 2], ["la surface d'un tapis", 1], ["le tour d'un terrain", 0], ["la place occupée par une pierre dans l'eau", 2], ["la hauteur d'un arbre", 0], ["la surface d'un mur à peindre", 1]]); return q(`Pour ${s}, on mesure :`, qcm(["une longueur", "une aire", "un volume"], i), "sens", `C'est ${["une longueur", "une aire", "un volume"][i]}.`); },
  () => { const [u, i] = choix([["cm³", 2], ["cm²", 1], ["cm", 0], ["m²", 1], ["km", 0]]); return q(`L'unité ${u} sert à mesurer :`, qcm(["des longueurs", "des aires", "des volumes"], i), "cm3", `C'est une unité ${["de longueur", "d'aire", "de volume"][i]}.`); },
  () => { const [o, b, f, g] = choix([["d'un dé à jouer", "$4$ cm³", "$400$ cm³", "$4\\,000$ cm³"], ["d'une boîte à chaussures", "$6\\,000$ cm³", "$60$ cm³", "$6$ cm³"], ["d'une brique de lait de $1$ litre", "$1\\,000$ cm³", "$10$ cm³", "$100$ cm³"], ["d'une gomme", "$10$ cm³", "$1\\,000$ cm³", "$10\\,000$ cm³"]]); return q(`Quel est l'ordre de grandeur du volume ${o} ?`, qcmMelange(b, f, g), "cm3", `Environ ${b}.`); },
  () => { let a, b; do { a = tas(); b = tas(); } while (total(a) === total(b)); return q(`Quel assemblage a le plus grand volume ?${empilement(a)}${empilement(b)}`, qcm(["le premier", "le second"], total(a) > total(b) ? 0 : 1), "comparer", `Le premier contient $${total(a)}$ cubes et le second $${total(b)}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Deux solides de formes différentes peuvent avoir le même volume.", true, "Il suffit qu'ils occupent autant d'espace.", "comparer"],
      ["Quand on déplace un cube d'un assemblage, son volume change.", false, "Le nombre de cubes reste le même.", "comparer"],
      ["$1$ cm³ est le volume d'un cube de $1$ cm d'arête.", true, "C'est la définition.", "cm3"],
      ["De deux objets, le plus lourd a toujours le plus grand volume.", false, "Une petite bille de plomb est plus lourde qu'une boule de coton de même taille.", "sens"],
      ["Sur un dessin en perspective, on voit toujours tous les cubes.", false, "Certains cubes sont cachés sous ou derrière les autres.", "compter"],
      ["Un cube de $2$ cm d'arête a un volume de $6$ cm³.", false, "$2 \\times 2 \\times 2 = 8$.", "couches"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Compter les cubes", () => {
    const h = tas();
    return [`Chaque cube a une arête de $1$ cm et chaque colonne repose sur le sol.${empilement(h)}`, [
      q("Combien de cubes y a-t-il dans la rangée du fond ?", valeur(som(h[0])), "compter", `$${h[0].join(" + ")} = ${som(h[0])}$.`),
      q("Combien de cubes y a-t-il dans la rangée de devant ?", valeur(som(h[1])), "compter", `$${h[1].join(" + ")} = ${som(h[1])}$.`),
      q("Quel est le volume de l'assemblage, en cm³ ?", valeur(total(h)), "cm3", `$${som(h[0])} + ${som(h[1])} = ${total(h)}$ cubes de $1$ cm³.`),
    ]];
  }),
  exo(1, "Un pavé en couches", () => {
    const [L, l, h] = [entier(3, 6), entier(2, 3), entier(2, 4)];
    return [`Ce pavé plein est formé de cubes de $1$ cm³.${plein(L, l, h)}`, [
      q("Combien de cubes contient une couche ?", valeur(L * l), "couches", `$${L} \\times ${l} = ${L * l}$.`),
      q("Combien y a-t-il de couches ?", valeur(h), "couches", `$${h}$ couches.`),
      q("Quel est le volume du pavé, en cm³ ?", valeur(L * l * h), "couches", `$${h} \\times ${L * l} = ${L * l * h}$.`),
    ]];
  }),
  exo(2, "Remplir une boîte", () => {
    const [L, l, h] = [entier(6, 12), entier(3, 5), entier(3, 8)], c = entier(1, h - 1);
    return [`Une boîte a la forme d'un pavé de $${L}$ cm de long, $${l}$ cm de large et $${h}$ cm de haut. On la remplit de cubes de $1$ cm d'arête.`, [
      q("Combien de cubes tiennent au fond de la boîte ?", valeur(L * l), "couches", `$${L} \\times ${l} = ${L * l}$.`),
      q("Quel est le volume de la boîte, en cm³ ?", valeur(L * l * h), "couches", `$${h}$ couches : $${h} \\times ${L * l} = ${L * l * h}$.`),
      q(`On a déjà rempli $${c}$ couche${c > 1 ? "s" : ""}. Combien de cubes manque-t-il ?`, valeur(L * l * (h - c)), "couches", `Il manque $${h - c}$ couche${h - c > 1 ? "s" : ""} : $${h - c} \\times ${L * l} = ${L * l * (h - c)}$.`),
    ]];
  }),
  exo(3, "Compléter un pavé", () => {
    const h = tas(), H = h[0][0], n = total(h);
    return [`On veut compléter cet assemblage pour obtenir un pavé plein de $3$ cubes de long, $2$ cubes de large et $${H}$ cubes de haut.${empilement(h)}`, [
      q("Combien de cubes contient l'assemblage ?", valeur(n), "compter", `$${h.flat().join(" + ")} = ${n}$.`),
      q("Combien de cubes contiendra le pavé plein ?", valeur(6 * H), "couches", `$3 \\times 2 \\times ${H} = ${6 * H}$.`),
      q("Combien de cubes faut-il ajouter ?", valeur(6 * H - n), "comparer", `$${6 * H} - ${n} = ${6 * H - n}$.`),
    ]];
  }),
  exo(3, "Le niveau de l'eau", () => {
    const a = 5 * entier(8, 20), p = entier(12, 40), n = entier(3, 6), v = entier(2, 8);
    return [`Une éprouvette contient $${a}$ cm³ d'eau. On plonge une pierre : le niveau monte à $${a + p}$ cm³. On ajoute $${n}$ billes identiques : le niveau monte à $${a + p + n * v}$ cm³.`, [
      q("Quel est le volume de la pierre, en cm³ ?", valeur(p), "eau", `$${a + p} - ${a} = ${p}$.`),
      q("Quel est le volume de toutes les billes, en cm³ ?", valeur(n * v), "eau", `$${a + p + n * v} - ${a + p} = ${n * v}$.`),
      q("Quel est le volume d'une bille, en cm³ ?", valeur(v), "eau", `$${n * v} \\div ${n} = ${v}$.`),
    ]];
  }),
  exo(3, "Même volume", () => {
    const [n, a, b, c, d] = choix([[24, 4, 3, 6, 2], [36, 6, 3, 4, 3], [48, 6, 4, 8, 3], [60, 5, 4, 6, 5]]);
    return [`Avec $${n}$ cubes, on construit des pavés pleins en utilisant à chaque fois tous les cubes.`, [
      q(`Le premier pavé mesure $${a}$ cubes de long et $${b}$ cubes de large. Quelle est sa hauteur, en cubes ?`, valeur(n / a / b), "couches", `Une couche : $${a * b}$ cubes. $${n} \\div ${a * b} = ${n / a / b}$.`),
      q(`Le second mesure $${c}$ cubes de long et $${d}$ cubes de large. Quelle est sa hauteur, en cubes ?`, valeur(n / c / d), "couches", `Une couche : $${c * d}$ cubes. $${n} \\div ${c * d} = ${n / c / d}$.`),
      q("Que peut-on dire de leurs volumes ?", qcmMelange("Ils sont égaux.", "Le plus haut a le plus grand volume.", "Le plus long a le plus grand volume."), "comparer", `Chacun contient $${n}$ cubes.`),
    ]];
  }),
  exo(4, "Ranger des boîtes dans un carton", () => {
    const c = choix([5, 10]), [x, y, z] = [entier(4, 7), entier(2, 4), entier(2, 4)], n = x * y * z, v = c ** 3;
    return [`Un carton a la forme d'un pavé de $${x * c}$ cm sur $${y * c}$ cm sur $${z * c}$ cm. On y range des boîtes cubiques de $${c}$ cm d'arête.`, [
      q("Combien de boîtes tiennent dans une couche au fond ?", valeur(x * y), "couches", `$${x * c} \\div ${c} = ${x}$ et $${y * c} \\div ${c} = ${y}$ : $${x} \\times ${y} = ${x * y}$.`),
      q("Combien de boîtes tiennent dans le carton ?", valeur(n), "couches", `$${z}$ couches : $${z} \\times ${x * y} = ${n}$.`),
      q("Quel est le volume d'une boîte, en cm³ ?", valeur(v), "couches", `$${c} \\times ${c} \\times ${c} = ${v}$.`),
      q("Quel est le volume du carton, en cm³ ?", valeur(n * v), "couches", `$${n} \\times ${v} = ${n * v}$.`),
    ]];
  }),
  exo(5, "Le cube peint", () => {
    const n = entier(3, 6), k = n - 2;
    return [`On assemble des petits cubes pour former un grand cube de $${n}$ cubes d'arête. On peint tout l'extérieur, puis on le démonte.`, [
      q("Combien de petits cubes y a-t-il en tout ?", valeur(n ** 3), "couches", `$${n} \\times ${n} \\times ${n} = ${n ** 3}$.`),
      q("Combien ont exactement $3$ faces peintes ?", valeur(8), "compter", "Ce sont les cubes placés aux $8$ sommets."),
      q("Combien ont exactement $2$ faces peintes ?", valeur(12 * k), "compter", `Sur chacune des $12$ arêtes, sans les sommets : $12 \\times ${k} = ${12 * k}$.`),
      q("Combien n'ont aucune face peinte ?", valeur(k ** 3), "compter", `Ils forment un cube intérieur de $${k}$ cube${k > 1 ? "s" : ""} d'arête : $${k ** 3}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
