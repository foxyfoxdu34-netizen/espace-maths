// Banque d'exercices interactifs : Cinquième, Représentation de l'espace.
import { entier, choix, nb, expr, valeur, arrondie, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, solide, empilement } from "../college-maths.js";

const competences = {
  solides: comp("Reconnaître les solides", "1. Reconnaître les solides"),
  perspective: comp("Perspective cavalière", "2. Perspective cavalière"),
  patron: comp("Patrons", "3. Patrons"),
  volume: comp("Volume du cube, du pavé et du prisme", "4. Volume du cube, du pavé et du prisme"),
  disque: comp("Aire du disque, volume du cylindre", "5. Aire du disque, volume du cylindre"),
  calculer: fiche("Calculer le volume d'un prisme ou d'un cylindre", "Calculer le volume d'un prisme ou d'un cylindre"),
  convertir: fiche("Convertir des volumes et des capacités", "Convertir des volumes et des capacités"),
};
const pi = (k) => expr(`(${k})*pi`, k === 1 ? "\\pi" : `${nb(k)}\\pi`);
const R = (x) => Math.round(x * 1e6) / 1e6;
// Empilement où chaque hauteur diminue vers la droite et vers l'avant : tous les cubes visibles se comptent sans ambiguïté
function tas() {
  const a = entier(2, 4), b = entier(1, a), c = entier(1, b), d = entier(1, a), e = entier(1, Math.min(b, d)), f = entier(1, Math.min(c, e));
  return [[a, b, c], [d, e, f]];
}
const total = (h) => h.flat().reduce((x, y) => x + y);

const automatismes = [
  () => { const h = tas(); return q(`Chaque colonne repose sur le sol. Combien de cubes contient cet empilement ?${empilement(h)}`, valeur(total(h)), "perspective", `Au fond : $${h[0].join(" + ")}$. Devant : $${h[1].join(" + ")}$. En tout : $${total(h)}$.`); },
  () => { const [n, f, s, a] = choix([["un pavé droit", 6, 8, 12], ["un cube", 6, 8, 12], ["un prisme droit à base triangulaire", 5, 6, 9], ["un prisme droit à base hexagonale", 8, 12, 18], ["un prisme droit à base pentagonale", 7, 10, 15]]), t = choix([0, 1, 2]); return q(`Combien ${n} possède-t-il ${["de faces", "de sommets", "d'arêtes"][t]} ?`, valeur([f, s, a][t]), "solides", `$${f}$ faces, $${s}$ sommets et $${a}$ arêtes.`); },
  () => { const [g, n] = choix([["cylindre", "un cylindre de révolution"], ["pave", "un pavé droit"], ["prisme", "un prisme droit à base triangulaire"]]), t = ["un cylindre de révolution", "un pavé droit", "un prisme droit à base triangulaire"]; return q(`Quel est ce solide ?${solide(g)}`, qcmMelange(n, ...t.filter((x) => x !== n)), "solides", { cylindre: "Ses deux bases sont des disques.", pave: "Ses six faces sont des rectangles.", prisme: "Ses deux bases sont des triangles et ses faces latérales des rectangles." }[g]); },
  () => { const c = choix([2, 3, 4, 5, 10]); return q(`Quel est le volume, en cm³, d'un cube d'arête $${c}$ cm ?`, valeur(c ** 3), "volume", `$${c}^3 = ${c ** 3}$.`); },
  () => { const [a, b, h] = [entier(4, 9), entier(2, 5), entier(2, 6)]; return q(`Quel est le volume, en cm³, de ce pavé droit ?${solide("pave", { a: `${a} cm`, b: `${b} cm`, h: `${h} cm` })}`, valeur(a * b * h), "volume", `$${a} \\times ${b} \\times ${h} = ${a * b * h}$.`); },
  () => { const B = entier(6, 30), h = entier(3, 10); return q(`Un prisme droit a une base d'aire $${B}$ cm² et une hauteur de $${h}$ cm. Quel est son volume, en cm³ ?`, valeur(B * h), "calculer", `Aire de la base × hauteur : $${B} \\times ${h} = ${B * h}$.`); },
  () => { const r = entier(2, 12), d = choix([true, false]); return q(`Quelle est l'aire exacte, en cm², d'un disque de ${d ? "diamètre" : "rayon"} $${d ? 2 * r : r}$ cm ? (Utiliser $\\pi$.)`, pi(r * r), "disque", `${d ? `Le rayon est $${r}$ cm. ` : ""}$\\pi \\times ${r}^2 = ${r * r}\\pi$.`); },
  () => { const r = entier(2, 6), h = entier(2, 10); return q(`Quel est le volume exact, en cm³, de ce cylindre ? (Utiliser $\\pi$.)${solide("cylindre", { a: `${r} cm`, h: `${h} cm` })}`, pi(r * r * h), "disque", `$\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$.`); },
  () => { const n = entier(2, 60), [u, v, k] = choix([["L", "cm³", 1000], ["m³", "L", 1000], ["dm³", "L", 1], ["m³", "dm³", 1000], ["mL", "cm³", 1], ["dm³", "cm³", 1000]]); return k > 1 && choix([true, false]) ? q(`Convertir $${n * 100}$ ${v} en ${u}.`, valeur((n * 100) / k), "convertir", `$1$ ${u} $= ${k}$ ${v} : $${n * 100} \\div ${k} = ${nb((n * 100) / k)}$.`) : q(`Convertir $${n}$ ${u} en ${v}.`, valeur(n * k), "convertir", `$1$ ${u} $= ${k}$ ${v} : $${n * k}$ ${v}.`); },
  () => { const [s, b, f1, f2] = choix([["d'un cylindre", "$2$ disques et $1$ rectangle", "$1$ disque et $2$ rectangles", "$2$ disques et $1$ triangle"], ["d'un prisme droit à base triangulaire", "$2$ triangles et $3$ rectangles", "$3$ triangles et $2$ rectangles", "$1$ triangle et $3$ rectangles"], ["d'un pavé droit", "$6$ rectangles", "$4$ rectangles et $2$ triangles", "$5$ rectangles"], ["d'un cube", "$6$ carrés", "$5$ carrés", "$8$ carrés"]]); return q(`De quoi est formé le patron ${s} ?`, qcmMelange(b, f1, f2), "patron", `Le patron contient toutes les faces du solide : ${b}.`); },
  () => { const r = entier(2, 9), h = entier(5, 15), t = choix([true, false]); return q(`On déroule la surface latérale d'un cylindre de rayon $${r}$ cm et de hauteur $${h}$ cm. Combien mesure ${t ? "le côté du rectangle qui fait le tour du disque (valeur exacte, avec $\\pi$)" : "l'autre côté du rectangle que celui qui fait le tour du disque"}, en cm ?`, t ? pi(2 * r) : valeur(h), "patron", t ? `C'est le périmètre du disque : $2 \\times \\pi \\times ${r} = ${2 * r}\\pi$.` : "C'est la hauteur du cylindre."); },
  () => {
    const [e, v, c, k] = choix([
      ["En perspective cavalière, les arêtes cachées sont dessinées en pointillés.", true, "C'est une convention de ce type de dessin.", "perspective"],
      ["En perspective cavalière, toutes les faces d'un cube sont dessinées comme des carrés.", false, "Seules les faces avant et arrière sont en vraie forme.", "perspective"],
      ["Un pavé droit est un prisme droit.", true, "Ses bases sont deux rectangles parallèles et superposables.", "solides"],
      ["La hauteur d'un prisme droit est la distance entre ses deux bases.", true, "Même si le prisme est couché.", "solides"],
      ["$1$ L $= 1$ cm³.", false, "$1$ L $= 1$ dm³ $= 1\\,000$ cm³.", "convertir"],
      ["Si on double le rayon d'un disque, son aire double.", false, "Elle est multipliée par $4$.", "disque"],
      ["Deux arêtes parallèles d'un pavé restent parallèles en perspective cavalière.", true, "Cette représentation conserve le parallélisme.", "perspective"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Compter des cubes", () => {
    const h = tas(), n = total(h), a = h[0][0], M = a * 6;
    return [`Chaque colonne repose sur le sol.${empilement(h)}`, [
      q("Combien de cubes y a-t-il dans la rangée du fond ?", valeur(h[0][0] + h[0][1] + h[0][2]), "perspective", `$${h[0].join(" + ")}$.`),
      q("Combien de cubes y a-t-il en tout ?", valeur(n), "perspective", `Avec la rangée de devant ($${h[1].join(" + ")}$), on obtient $${n}$.`),
      q(`Combien de cubes faut-il ajouter pour obtenir un pavé plein de $3$ cubes sur $2$ et de hauteur $${a}$ ?`, valeur(M - n), "volume", `Le pavé contient $3 \\times 2 \\times ${a} = ${M}$ cubes : $${M} - ${n} = ${M - n}$.`),
    ]];
  }),
  exo(1, "Volumes directs", () => {
    const c = choix([2, 3, 4, 5]), [a, b, h] = [entier(5, 12), entier(2, 6), entier(2, 5) + 0.5], B = entier(8, 25), k = entier(4, 10);
    return ["Calculer chaque volume, en cm³.", [
      q(`Un cube d'arête $${c}$ cm :`, valeur(c ** 3), "volume", `$${c}^3 = ${c ** 3}$.`),
      q(`Un pavé droit de $${a}$ cm, $${b}$ cm et $${nb(h)}$ cm :`, valeur(R(a * b * h)), "volume", `$${a} \\times ${b} \\times ${nb(h)} = ${nb(R(a * b * h))}$.`),
      q(`Un prisme droit de base $${B}$ cm² et de hauteur $${k}$ cm :`, valeur(B * k), "calculer", `$${B} \\times ${k} = ${B * k}$.`),
    ]];
  }),
  exo(2, "Patron d'un pavé droit", () => {
    const [a, b, c] = [entier(6, 9), entier(4, 5), entier(2, 3)];
    return [`Un pavé droit a pour dimensions $${a}$ cm, $${b}$ cm et $${c}$ cm.`, [
      q("Combien de rectangles son patron contient-il ?", valeur(6), "patron", "Un pavé droit a $6$ faces."),
      q("Quelle est l'aire du plus grand de ces rectangles, en cm² ?", valeur(a * b), "patron", `$${a} \\times ${b} = ${a * b}$.`),
      q("Quelle est l'aire totale du patron, en cm² ?", valeur(2 * (a * b + a * c + b * c)), "patron", `$2 \\times (${a * b} + ${a * c} + ${b * c}) = ${2 * (a * b + a * c + b * c)}$.`),
    ]];
  }),
  exo(2, "Disque et diamètre", () => {
    const r = entier(3, 15);
    return [`Une table ronde a un diamètre de $${2 * r}$ dm.`, [
      q("Quel est son rayon, en dm ?", valeur(r), "disque", `$${2 * r} \\div 2 = ${r}$.`),
      q("Quelle est son aire exacte, en dm² ? (Utiliser $\\pi$.)", pi(r * r), "disque", `$\\pi \\times ${r}^2 = ${r * r}\\pi$.`),
      q("Quelle est cette aire, arrondie à l'unité ?", arrondie(Math.PI * r * r, 0), "disque", `$${r * r} \\times \\pi \\approx ${Math.round(Math.PI * r * r)}$.`),
    ]];
  }),
  exo(2, "Unités de contenance", () => {
    const a = entier(2, 9), b = entier(11, 95) * 100, c = entier(1, 9) / 10;
    return ["Convertir.", [
      q(`$${a}$ m³ en litres :`, valeur(1000 * a), "convertir", `$1$ m³ $= 1\\,000$ L.`),
      q(`$${b}$ cm³ en litres :`, valeur(b / 1000), "convertir", `$1$ L $= 1\\,000$ cm³ : $${nb(b / 1000)}$ L.`),
      q(`$${nb(c)}$ m³ en dm³ :`, valeur(1000 * c), "convertir", `$${nb(c)} \\times 1\\,000 = ${1000 * c}$.`),
    ]];
  }),
  exo(3, "L'abri", () => {
    const [a, b, h] = [2 * entier(1, 3), entier(3, 7) / 2, entier(3, 8)], B = (a * b) / 2;
    return [`Un abri a la forme d'un prisme droit dont la base est un triangle rectangle.${solide("prisme", { a: `${a} m`, b: `${String(b).replace(".", ",")} m`, h: `${h} m` })}`, [
      q("Quelle est l'aire de la base, en m² ?", valeur(B), "calculer", `$${a} \\times ${nb(b)} \\div 2 = ${nb(B)}$.`),
      q("Quel est le volume de l'abri, en m³ ?", valeur(R(B * h)), "calculer", `$${nb(B)} \\times ${h} = ${nb(R(B * h))}$.`),
      q("Quel est ce volume, en litres ?", valeur(R(B * h * 1000)), "convertir", `$${nb(R(B * h))} \\times 1\\,000 = ${nb(R(B * h * 1000))}$.`),
    ]];
  }),
  exo(3, "La boîte de conserve", () => {
    const r = entier(3, 6), h = entier(7, 14), V = Math.PI * r * r * h, c = 100 * choix([Math.floor(V / 100), Math.ceil(V / 100)]);
    return [`Une boîte de conserve cylindrique a un diamètre de $${2 * r}$ cm et une hauteur de $${h}$ cm.`, [
      q("Quel est son volume exact, en cm³ ? (Utiliser $\\pi$.)", pi(r * r * h), "disque", `Rayon $${r}$ cm : $\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$.`),
      q("Quel est ce volume, arrondi au cm³ ?", arrondie(V, 0), "calculer", `$${r * r * h}\\pi \\approx ${Math.round(V)}$.`),
      q(`Peut-elle contenir $${c}$ mL ?`, ouiNon(V >= c), "convertir", `$${c}$ mL $= ${c}$ cm³, à comparer à $${Math.round(V)}$ cm³.`),
    ]];
  }),
  exo(3, "Hauteur d'eau", () => {
    const L = 10 * entier(4, 9), l = 10 * entier(2, 4), h = 5 * entier(3, 8), V = (L * l * h) / 1000;
    return [`Un aquarium a la forme d'un pavé droit. Son fond mesure $${L}$ cm sur $${l}$ cm. On y verse $${nb(V)}$ L d'eau.`, [
      q("Quel est le volume d'eau, en cm³ ?", valeur(L * l * h), "convertir", `$${nb(V)} \\times 1\\,000 = ${L * l * h}$.`),
      q("Quelle est l'aire du fond, en cm² ?", valeur(L * l), "volume", `$${L} \\times ${l} = ${L * l}$.`),
      q("Quelle est la hauteur d'eau, en cm ?", valeur(h), "volume", `$${L * l * h} \\div ${L * l} = ${h}$.`),
    ]];
  }),
  exo(4, "Un tuyau", () => {
    const a = entier(3, 5), b = entier(1, a - 1), L = 10 * entier(2, 6), D = a * a - b * b;
    return [`Un tuyau est un cylindre de rayon $${a}$ cm et de longueur $${L}$ cm, percé d'un trou cylindrique de rayon $${b}$ cm sur toute sa longueur. Donner les valeurs exactes, avec $\\pi$.`, [
      q("Volume du cylindre plein, en cm³ :", pi(a * a * L), "disque", `$\\pi \\times ${a}^2 \\times ${L} = ${a * a * L}\\pi$.`),
      q("Volume du trou, en cm³ :", pi(b * b * L), "disque", `$\\pi \\times ${b}^2 \\times ${L} = ${b * b * L}\\pi$.`),
      q("Volume de matière, en cm³ :", pi(D * L), "calculer", `$${a * a * L}\\pi - ${b * b * L}\\pi = ${D * L}\\pi$.`),
    ]];
  }),
  exo(4, "La piscine", () => {
    const L = choix([8, 10, 12]), l = entier(4, 6), p = 1, f = 2, d = choix([2, 3, 5]), A = L * p + (L * (f - p)) / 2;
    return [`Une piscine de $${L}$ m de long et $${l}$ m de large a une profondeur qui passe régulièrement de $${p}$ m à $${f}$ m. Vue de côté, elle est formée d'un rectangle et d'un triangle rectangle : c'est un prisme droit de hauteur $${l}$ m.`, [
      q("Quelle est l'aire du rectangle, en m² ?", valeur(L * p), "calculer", `$${L} \\times ${p} = ${L * p}$.`),
      q("Quelle est l'aire du triangle rectangle, en m² ?", valeur((L * (f - p)) / 2), "calculer", `$${L} \\times ${f - p} \\div 2 = ${(L * (f - p)) / 2}$.`),
      q("Quel est le volume de la piscine, en m³ ?", valeur(A * l), "calculer", `$${A} \\times ${l} = ${A * l}$.`),
      q(`On la remplit à raison de $${d}$ m³ par heure. Combien d'heures faut-il ?`, valeur((A * l) / d, `\\dfrac{${A * l}}{${d}}`), "volume", `$${A * l} \\div ${d}${Number.isInteger((A * l * 10) / d) ? ` = ${nb((A * l) / d)}` : ""}$. On peut répondre par une fraction.`),
    ]];
  }),
  exo(5, "Découper un cube", () => {
    const n = entier(2, 5), c = 10;
    return [`Un cube d'arête $${c}$ cm est découpé en $${n ** 3}$ petits cubes identiques.`, [
      q("Combien y a-t-il de petits cubes le long d'une arête ?", valeur(n), "volume", `$${n}^3 = ${n ** 3}$.`),
      q("Quel est le volume d'un petit cube, en cm³ ?", valeur(1000 / n ** 3, `\\dfrac{1000}{${n ** 3}}`), "volume", `$1\\,000 \\div ${n ** 3}$, le quotient du volume par le nombre de cubes.`),
      q("Quelle est l'aire totale des faces du grand cube, en cm² ?", valeur(600), "patron", "$6 \\times 10^2 = 600$."),
      q("Par combien l'aire totale des faces est-elle multipliée quand on sépare tous les petits cubes ?", valeur(n), "patron", `Chaque petit cube a pour aire $6 \\times \\left(\\dfrac{10}{${n}}\\right)^2$ et il y en a $${n ** 3}$ : le total est $${600 * n}$ cm², soit $${n}$ fois plus.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
