// Banque d'exercices interactifs : Cinquième, Parallélogrammes.
import { entier, choix, nb, valeur, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, schema } from "../college-maths.js";

const competences = {
  proprietes: comp("Propriétés du parallélogramme", "2. Propriétés"),
  reconnaitre: comp("Reconnaître un parallélogramme", "3. Reconnaître un parallélogramme"),
  particuliers: comp("Rectangle, losange, carré", "4. Rectangle, losange, carré"),
  aire: comp("Aire d'un parallélogramme", "5. Aire d'un parallélogramme"),
  complexe: fiche("Calculer l'aire d'une figure complexe", "Calculer l'aire d'une figure complexe"),
  unites: comp("Figures complexes et unités", "6. Figures complexes et unités"),
  demontrer: fiche("Démontrer qu'un quadrilatère est un parallélogramme", "Démontrer qu'un quadrilatère est un parallélogramme"),
};
const R = (x) => Math.round(x * 1e6) / 1e6, deg = (x) => `${x}^\\circ`;
const P = { A: [0, 100], B: [170, 100], C: [220, 0], D: [50, 0] };
const para = (o = {}) => { const { points = {}, segments = [], ...r } = o; return schema({ points: { ...P, ...points }, segments: ["AB", "BC", "CD", "DA", ...segments], alt: "Parallélogramme ABCD", ...r }); };

const automatismes = [
  () => { const [a, b] = [entier(7, 15), entier(3, 6)], t = choix([true, false]); return q(`$ABCD$ est un parallélogramme. Combien mesure $[${t ? "CD" : "AD"}]$, en cm ?${para({ textes: [[85, 118, `${a} cm`], [212, 58, `${b} cm`]] })}`, valeur(t ? a : b), "proprietes", "Les côtés opposés ont la même longueur."); },
  () => { const a = entier(5, 20), t = choix([true, false]); return t ? q(`$ABCD$ est un parallélogramme de centre $O$ et $AC = ${a}$ cm. Combien mesure $[OA]$, en cm ?`, valeur(a / 2), "proprietes", `Les diagonales se coupent en leur milieu : $${a} \\div 2 = ${nb(a / 2)}$.`) : q(`$ABCD$ est un parallélogramme de centre $O$ et $OB = ${a}$ cm. Combien mesure $[BD]$, en cm ?`, valeur(2 * a), "proprietes", `$O$ est le milieu de $[BD]$ : $2 \\times ${a} = ${2 * a}$.`); },
  () => { const m = entier(35, 145), t = choix([true, false]); return q(`$ABCD$ est un parallélogramme et $\\widehat{ABC} = ${deg(m)}$. Combien mesure $\\widehat{${t ? "CDA" : "BCD"}}$, en degrés ?`, valeur(t ? m : 180 - m), "proprietes", t ? "Les angles opposés sont égaux." : `Deux angles consécutifs sont supplémentaires : $180 - ${m} = ${180 - m}$.`); },
  () => { const n = choix(["EFGH", "MNPQ", "RSTU"]); return q(`Quelles sont les diagonales du parallélogramme $${n}$ ?`, qcmMelange(`$[${n[0] + n[2]}]$ et $[${n[1] + n[3]}]$`, `$[${n[0] + n[1]}]$ et $[${n[2] + n[3]}]$`, `$[${n[0] + n[3]}]$ et $[${n[1] + n[2]}]$`), "proprietes", "Une diagonale joint deux sommets opposés."); },
  () => { const b = entier(5, 15), h = entier(3, 9), c = h + entier(1, 3); return q(`Quelle est l'aire de ce parallélogramme, en cm² ?${para({ points: { H: [50, 100] }, segments: ["DH"], droits: [["D", "H", "B"]], textes: [[76, 58, `${h} cm`], [120, 118, `AB = ${b} cm`], [6, 46, `${c} cm`]] })}`, valeur(b * h), "aire", `Base × hauteur : $${b} \\times ${h} = ${b * h}$. Le côté de $${c}$ cm ne sert pas.`); },
  () => {
    const [d, b, f] = choix([
      ["des diagonales de même longueur", "un rectangle", ["un losange", "un trapèze"]],
      ["un angle droit", "un rectangle", ["un losange", "un trapèze"]],
      ["des diagonales perpendiculaires", "un losange", ["un rectangle", "un trapèze"]],
      ["deux côtés consécutifs de même longueur", "un losange", ["un rectangle", "un trapèze"]],
      ["des diagonales perpendiculaires et de même longueur", "un carré", ["un losange qui n'est pas un carré", "un rectangle qui n'est pas un carré"]],
      ["un angle droit et deux côtés consécutifs égaux", "un carré", ["un losange qui n'est pas un carré", "un rectangle qui n'est pas un carré"]],
    ]);
    return q(`Un parallélogramme qui a ${d} est forcément :`, qcmMelange(b, ...f), "particuliers", `C'est une propriété caractéristique : ${b}.`);
  },
  () => {
    const [d, v, c] = choix([
      ["ses diagonales ont le même milieu", true, "C'est une propriété caractéristique."],
      ["ses côtés opposés ont la même longueur deux à deux", true, "C'est une propriété caractéristique (quadrilatère non croisé)."],
      ["deux côtés opposés sont parallèles et de même longueur", true, "C'est une propriété caractéristique (quadrilatère non croisé)."],
      ["ses diagonales ont la même longueur", false, "Il faut qu'elles aient le même milieu : un trapèze isocèle a aussi des diagonales égales."],
      ["il a deux côtés parallèles", false, "Ce peut être un trapèze."],
      ["ses diagonales sont perpendiculaires", false, "Un cerf-volant a des diagonales perpendiculaires."],
    ]);
    return q(`On sait seulement que, dans un quadrilatère non croisé, ${d}. Peut-on affirmer que c'est un parallélogramme ?`, ouiNon(v), "reconnaitre", c);
  },
  () => { const n = entier(2, 60), [u, v, k] = choix([["m²", "dm²", 100], ["dm²", "cm²", 100], ["m²", "cm²", 10000], ["ha", "m²", 10000], ["cm²", "mm²", 100]]); return choix([true, false]) ? q(`Convertir $${n}$ ${u} en ${v}.`, valeur(n * k), "unites", `$1$ ${u} $= ${k}$ ${v} : $${n * k}$ ${v}.`) : q(`Convertir $${n * 10}$ ${v} en ${u}.`, valeur((n * 10) / k), "unites", `$1$ ${u} $= ${k}$ ${v} : $${n * 10} \\div ${k} = ${nb((n * 10) / k)}$.`); },
  () => { const [n, p] = choix([[5, "un pentagone"], [6, "un hexagone"], [4, "un quadrilatère"], [8, "un octogone"]]); return q(`Combien de côtés ${p} possède-t-il ?`, valeur(n), "particuliers", `$${n}$ côtés.`); },
  () => {
    const [c, b, f, t] = choix([
      [{ codes: [["AB", 1], ["BC", 1], ["CD", 1], ["DA", 1]], points: { A: [0, 60], B: [90, 110], C: [180, 60], D: [90, 10] } }, "un losange", ["un rectangle", "un carré"], "Les quatre côtés ont la même longueur, et aucun angle droit n'est codé."],
      [{ droits: [["D", "A", "B"], ["A", "B", "C"], ["B", "C", "D"], ["C", "D", "A"]], points: { A: [0, 100], B: [190, 100], C: [190, 0], D: [0, 0] } }, "un rectangle", ["un losange", "un carré"], "Quatre angles droits, et aucune égalité de côtés consécutifs n'est codée."],
      [{ droits: [["D", "A", "B"], ["A", "B", "C"], ["B", "C", "D"], ["C", "D", "A"]], codes: [["AB", 1], ["BC", 1], ["CD", 1], ["DA", 1]], points: { A: [0, 110], B: [110, 110], C: [110, 0], D: [0, 0] } }, "un carré", ["un losange qui n'est pas un carré", "un rectangle qui n'est pas un carré"], "Quatre angles droits et quatre côtés égaux."],
      [{ codes: [["AB", 1], ["CD", 1], ["BC", 2], ["DA", 2]] }, "un parallélogramme", ["un losange", "un rectangle"], "Les côtés opposés ont la même longueur deux à deux."],
    ]);
    return q(`D'après le codage, que peut-on affirmer pour ce quadrilatère ?${para(c)}`, qcmMelange(b, ...f), "particuliers", t);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Un carré est un losange.", true, "Il a quatre côtés de même longueur.", "particuliers"],
      ["Un rectangle est un parallélogramme.", true, "Ses côtés opposés sont parallèles.", "particuliers"],
      ["Un losange a toujours des diagonales de même longueur.", false, "Seulement si c'est un carré.", "particuliers"],
      ["Le point d'intersection des diagonales d'un parallélogramme est son centre de symétrie.", true, "Le demi-tour de ce centre superpose le parallélogramme à lui-même.", "proprietes"],
      ["L'aire d'un parallélogramme est le produit de deux côtés consécutifs.", false, "C'est le produit d'une base par la hauteur relative.", "aire"],
      ["$1$ m² $= 100$ cm².", false, "$1$ m² $= 100 \\times 100 = 10\\,000$ cm².", "unites"],
      ["Un parallélogramme a toujours un axe de symétrie.", false, "Un parallélogramme quelconque n'en a pas.", "proprietes"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Longueurs et angles", () => {
    const [a, b, d, m] = [entier(6, 12), entier(3, 5), 2 * entier(4, 8) + 1, entier(95, 140)];
    return [`$ABCD$ est un parallélogramme de centre $O$ avec $AB = ${a}$ cm, $BC = ${b}$ cm, $AC = ${d}$ cm et $\\widehat{ABC} = ${deg(m)}$.`, [
      q("Combien mesure $[AD]$, en cm ?", valeur(b), "proprietes", "$AD = BC$ : côtés opposés."),
      q("Combien mesure $[AO]$, en cm ?", valeur(d / 2), "proprietes", `$O$ est le milieu de $[AC]$ : $${d} \\div 2 = ${nb(d / 2)}$.`),
      q("Combien mesure $\\widehat{BCD}$, en degrés ?", valeur(180 - m), "proprietes", `Angles consécutifs : $180 - ${m} = ${180 - m}$.`),
      q("Quel est le périmètre de $ABCD$, en cm ?", valeur(2 * (a + b)), "proprietes", `$2 \\times (${a} + ${b}) = ${2 * (a + b)}$.`),
    ]];
  }),
  exo(1, "Aires simples", () => {
    const [b, h, c, k] = [entier(5, 14), entier(3, 9), entier(2, 6), 10 * entier(3, 9)];
    return ["Calculer l'aire de chaque parallélogramme.", [
      q(`Base $${b}$ cm et hauteur $${h}$ cm, en cm² :`, valeur(b * h), "aire", `$${b} \\times ${h} = ${b * h}$.`),
      q(`Base $${c}$ m et hauteur $${k}$ cm, en m² :`, valeur(R((c * k) / 100)), "aire", `$${k}$ cm $= ${nb(k / 100)}$ m : $${c} \\times ${nb(k / 100)} = ${nb(R((c * k) / 100))}$.`),
      q("La même aire, en dm² :", valeur(R(c * k)), "unites", `$1$ m² $= 100$ dm² : $${c * k}$ dm².`),
    ]];
  }),
  exo(2, "Quelle est sa nature ?", () => {
    const N = ["un parallélogramme", "un rectangle", "un losange", "un carré"], a = entier(3, 9);
    const opt = (i) => qcmMelange(N[i], ...N.filter((_, j) => j !== i));
    return ["Donner la nature la plus précise que l'on puisse affirmer.", [
      q("Un quadrilatère dont les diagonales ont le même milieu :", opt(0), "reconnaitre", "On ne sait rien d'autre sur les diagonales."),
      q(`Un parallélogramme dont les deux diagonales mesurent $${a}$ cm :`, opt(1), "particuliers", "Ses diagonales ont la même longueur."),
      q(`Un quadrilatère dont les quatre côtés mesurent $${a}$ cm :`, opt(2), "particuliers", "C'est la définition du losange."),
      q("Un losange qui a un angle droit :", opt(3), "particuliers", "C'est à la fois un losange et un rectangle."),
    ]];
  }),
  exo(2, "Unités d'aire", () => {
    const [a, b, c] = [entier(2, 9), entier(11, 95), entier(2, 9)];
    return ["Convertir.", [
      q(`$${a}$ m² en cm² :`, valeur(10000 * a), "unites", "$1$ m² $= 10\\,000$ cm²."),
      q(`$${b}$ cm² en dm² :`, valeur(b / 100), "unites", `$1$ dm² $= 100$ cm² : $${nb(b / 100)}$ dm².`),
      q(`$${nb(c + 0.5)}$ ha en m² :`, valeur(10000 * (c + 0.5)), "unites", "$1$ ha $= 10\\,000$ m²."),
    ]];
  }),
  exo(3, "La façade", () => {
    const L = 2 * entier(3, 6), h = entier(4, 6), t = entier(2, 4), f = 10 * entier(8, 12), F = (2 * f * f) / 10000, T = L * h + (L * t) / 2;
    return [`Une façade est formée d'un rectangle de $${L}$ m sur $${h}$ m, surmonté d'un triangle de base $${L}$ m et de hauteur $${t}$ m. Elle est percée de deux fenêtres carrées de côté $${f}$ cm.`, [
      q("Aire du triangle, en m² :", valeur((L * t) / 2), "complexe", `$${L} \\times ${t} \\div 2 = ${(L * t) / 2}$.`),
      q("Aire totale, fenêtres comprises, en m² :", valeur(T), "complexe", `$${L * h} + ${(L * t) / 2} = ${T}$.`),
      q("Aire des deux fenêtres, en m² :", valeur(R(F)), "unites", `$${f}$ cm $= ${nb(f / 100)}$ m : $2 \\times ${nb(f / 100)}^2 = ${nb(R(F))}$.`),
      q("Aire à peindre, en m² :", valeur(R(T - F)), "complexe", `$${T} - ${nb(R(F))} = ${nb(R(T - F))}$.`),
    ]];
  }),
  exo(3, "Deux hauteurs", () => {
    const [a, h, b, k] = choix([[12, 6, 8, 9], [10, 6, 12, 5], [15, 4, 10, 6], [9, 8, 12, 6], [20, 3, 12, 5]]);
    return [`Un parallélogramme a deux côtés de $${a}$ cm et $${b}$ cm. La hauteur relative au côté de $${a}$ cm mesure $${h}$ cm.`, [
      q("Quelle est son aire, en cm² ?", valeur(a * h), "aire", `$${a} \\times ${h} = ${a * h}$.`),
      q(`Quelle est la hauteur relative au côté de $${b}$ cm, en cm ?`, valeur(k), "aire", `$${a * h} \\div ${b} = ${k}$.`),
      q("Quel est son périmètre, en cm ?", valeur(2 * (a + b)), "proprietes", `$2 \\times (${a} + ${b}) = ${2 * (a + b)}$.`),
    ]];
  }),
  exo(3, "Deux diamètres", () => {
    const r = entier(3, 7), s = r + entier(1, 3);
    return [`Deux cercles de même centre $O$ ont pour rayons $${r}$ cm et $${s}$ cm. $[AC]$ est un diamètre du premier, $[BD]$ un diamètre du second. Les droites $(AC)$ et $(BD)$ sont distinctes.`, [
      q("Combien mesure $[BD]$, en cm ?", valeur(2 * s), "demontrer", `$2 \\times ${s} = ${2 * s}$.`),
      q("Quelle propriété prouve que $ABCD$ est un parallélogramme ?", qcmMelange("Ses diagonales ont le même milieu.", "Ses diagonales ont la même longueur.", "Ses côtés sont tous égaux."), "demontrer", "$O$ est le milieu de $[AC]$ et de $[BD]$."),
      q("Si $(AC)$ et $(BD)$ sont perpendiculaires, $ABCD$ est :", qcmMelange("un losange qui n'est pas un carré", "un carré", "un rectangle"), "particuliers", "Diagonales perpendiculaires, mais de longueurs différentes."),
      q("Si les deux cercles avaient le même rayon, $ABCD$ serait toujours :", qcmMelange("un rectangle", "un losange", "un trapèze sans être un parallélogramme"), "particuliers", "Ses diagonales auraient la même longueur."),
    ]];
  }),
  exo(4, "Triangle et demi-tour", () => {
    const A = entier(8, 30), a = entier(4, 9), b = entier(4, 9);
    return [`$ABC$ est un triangle d'aire $${A}$ cm² avec $AB = ${a}$ cm et $AC = ${b}$ cm. $M$ est le milieu de $[BC]$ et $D$ est l'image de $A$ par le demi-tour de centre $M$.`, [
      q("Quelles sont les diagonales de $ABDC$ ?", qcmMelange("$[AD]$ et $[BC]$", "$[AB]$ et $[DC]$", "$[AC]$ et $[BD]$"), "demontrer", "Elles joignent les sommets opposés et ont le même milieu $M$."),
      q("Combien mesure $[BD]$, en cm ?", valeur(b), "proprietes", `$ABDC$ est un parallélogramme : $BD = AC = ${b}$.`),
      q("Quelle est l'aire de $ABDC$, en cm² ?", valeur(2 * A), "aire", `$DCB$ est l'image de $ABC$ : $2 \\times ${A} = ${2 * A}$.`),
      q("Si $ABC$ est rectangle en $A$, $ABDC$ est :", qcmMelange("un rectangle", "un losange qui n'est pas un rectangle", "un trapèze qui n'est pas un parallélogramme"), "particuliers", "C'est un parallélogramme qui a un angle droit."),
    ]];
  }),
  exo(4, "Un chemin dans un champ", () => {
    const L = 10 * entier(6, 12), l = 10 * entier(3, 5), c = entier(2, 5), A = L * l;
    return [`Un champ rectangulaire mesure $${L}$ m sur $${l}$ m. Un chemin en forme de parallélogramme le traverse d'un grand côté à l'autre. Sa base, sur chaque grand côté, mesure $${c}$ m.`, [
      q("Quelle est l'aire du champ, chemin compris, en m² ?", valeur(A), "complexe", `$${L} \\times ${l} = ${A}$.`),
      q("Quelle est la hauteur du parallélogramme relative à cette base, en m ?", valeur(l), "aire", "C'est la distance entre les deux grands côtés."),
      q("Quelle est l'aire du chemin, en m² ?", valeur(c * l), "aire", `$${c} \\times ${l} = ${c * l}$.`),
      q("Quelle aire reste-t-il à cultiver, en m² ?", valeur(A - c * l), "complexe", `$${A} - ${c * l} = ${A - c * l}$.`),
    ]];
  }),
  exo(5, "Le partage du champ", () => {
    const b = 20 * entier(5, 12), h = 10 * entier(4, 9), x = entier(1, 4) * (b / 5);
    return [`Un champ est un parallélogramme $ABCD$ de base $AB = ${b}$ m et de hauteur $${h}$ m. $P$ est un point de $[CD]$ avec $DP = ${x}$ m. On partage le champ en trois triangles : $APB$, $APD$ et $BPC$.`, [
      q("Quelle est l'aire du champ, en m² ?", valeur(b * h), "aire", `$${b} \\times ${h} = ${b * h}$.`),
      q("Quelle est l'aire du triangle $APB$, en m² ?", valeur((b * h) / 2), "complexe", `Base $${b}$ m et hauteur $${h}$ m : $${(b * h) / 2}$. C'est la moitié du champ.`),
      q("Quelle est l'aire du triangle $APD$, en m² ?", valeur((x * h) / 2), "complexe", `Base $DP = ${x}$ m et hauteur $${h}$ m : $${(x * h) / 2}$.`),
      q("Quelle longueur $DP$ faut-il choisir pour que $APD$ et $BPC$ aient la même aire, en m ?", valeur(b / 2), "complexe", `Il faut $DP = PC$ : $${b} \\div 2 = ${b / 2}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
