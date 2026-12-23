// Banque d'exercices interactifs : Quatrième, Représentation de l'espace (pyramide, cône).
import { entier, choix, nb, valeur, expr, fraction, texFrac, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, solide } from "../college-maths.js";

const competences = {
  reconnaitre: comp("Reconnaître les solides", "1. Reconnaître les solides"),
  perspective: comp("Perspective cavalière", "2. Perspective cavalière"),
  patron: comp("Patrons", "3. Patrons"),
  volume: fiche("Calculer un volume", "Calculer un volume"),
  aire: comp("Aires utiles", "5. Aires utiles"),
  dimension: fiche("Retrouver une dimension à partir du volume", "Retrouver une dimension à partir du volume"),
};
const PI = Math.PI;
// Réponse exacte (p/q)π
const enPi = (p, d = 1) => { const t = texFrac(p, d); return expr(`(${p})/(${d})*pi`, t === "1" ? "\\pi" : `${t}\\pi`); };
const NOTE = "\n\n*Le dessin n'est pas à l'échelle.*";
const BASES = [["triangulaire", 3], ["carrée", 4], ["pentagonale", 5], ["hexagonale", 6], ["octogonale", 8]];

const automatismes = [
  () => {
    const [g, n] = choix([["pyramide", "une pyramide"], ["cone", "un cône de révolution"], ["cylindre", "un cylindre de révolution"], ["prisme", "un prisme droit"], ["pave", "un pavé droit"]]);
    const autres = ["une pyramide", "un cône de révolution", "un cylindre de révolution", "un prisme droit"].filter((x) => x !== n && !(g === "pave" && x === "un prisme droit")).slice(0, 3);
    return q(`Quel est ce solide ?${solide(g)}`, qcmMelange(n, ...autres), "reconnaitre", { pyramide: "Une base polygonale et des faces triangulaires qui se rejoignent au sommet.", cone: "Une base en forme de disque et un sommet.", cylindre: "Deux disques parallèles et superposables.", prisme: "Deux bases triangulaires parallèles et des faces rectangulaires.", pave: "Six faces rectangulaires." }[g]);
  },
  () => {
    const [b, n] = choix(BASES), t = choix([0, 1, 2]);
    return q(`Une pyramide a une base ${b}. Combien a-t-elle ${["de faces", "de sommets", "d'arêtes"][t]} (en tout) ?`, valeur([n + 1, n + 1, 2 * n][t]), "reconnaitre", [`$${n}$ faces latérales et la base : $${n + 1}$.`, `$${n}$ sommets sur la base et le sommet principal : $${n + 1}$.`, `$${n}$ arêtes sur la base et $${n}$ arêtes latérales : $${2 * n}$.`][t]);
  },
  () => { const B = 3 * entier(3, 20), h = entier(2, 12); return q(`Une pyramide a une base d'aire $${B}$ cm² et une hauteur de $${h}$ cm. Quel est son volume, en cm³ ?`, valeur((B * h) / 3), "volume", `$\\dfrac{1}{3} \\times ${B} \\times ${h} = ${(B * h) / 3}$ cm³.`); },
  () => { const c = 3 * entier(1, 4), h = entier(4, 12); return q(`Calculer le volume, en cm³, de cette pyramide à base carrée.${solide("pyramide", { a: `${c} cm`, b: `${c} cm`, h: `${h} cm` })}${NOTE}`, valeur((c * c * h) / 3), "volume", `$\\dfrac{1}{3} \\times ${c}^2 \\times ${h} = ${(c * c * h) / 3}$ cm³.`); },
  () => { const r = entier(2, 7), h = 3 * entier(1, 5); return q(`Calculer le volume exact, en cm³, de ce cône (écrire la réponse avec $\\pi$).${solide("cone", { a: `${r} cm`, h: `${h} cm` })}${NOTE}`, enPi((r * r * h) / 3), "volume", `$\\dfrac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = ${(r * r * h) / 3}\\pi$ cm³.`); },
  () => { const r = entier(2, 8), h = entier(4, 15), v = (PI * r * r * h) / 3; return q(`Un cône a un **diamètre** de $${2 * r}$ cm et une hauteur de $${h}$ cm. Quel est son volume, arrondi au cm³ ?`, arrondie(v, 0), "volume", `Le rayon est $${r}$ cm. $\\dfrac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} \\approx ${arrondi(v, 0)}$ cm³.`); },
  () => {
    const v = entier(5, 40), t = choix([true, false]), g = choix([["cylindre", "cône"], ["prisme", "pyramide"]]), un = g[1] === "pyramide" ? "une pyramide" : "un cône";
    return t ? q(`Un ${g[0]} a un volume de $${3 * v}$ cm³. Quel est le volume, en cm³, d'${un} de même base et de même hauteur ?`, valeur(v), "volume", `C'est le tiers : $${3 * v} \\div 3 = ${v}$ cm³.`)
      : q(`${un[0].toUpperCase() + un.slice(1)} a un volume de $${v}$ cm³. Quel est le volume, en cm³, d'un ${g[0]} de même base et de même hauteur ?`, valeur(3 * v), "volume", `C'est le triple : $3 \\times ${v} = ${3 * v}$ cm³.`);
  },
  () => {
    const a = entier(3, 9), b = entier(2, 9), t = choix([0, 1, 2]);
    return q([`Aire, en cm², d'un triangle de base $${a}$ cm et de hauteur $${b}$ cm :`, `Aire exacte, en cm², d'un disque de rayon $${a}$ cm (avec $\\pi$) :`, `Périmètre exact, en cm, d'un cercle de rayon $${a}$ cm (avec $\\pi$) :`][t], [valeur((a * b) / 2), enPi(a * a), enPi(2 * a)][t], "aire", [`$\\dfrac{${a} \\times ${b}}{2} = ${nb((a * b) / 2)}$ cm².`, `$\\pi \\times ${a}^2 = ${a * a}\\pi$ cm².`, `$2 \\times \\pi \\times ${a} = ${2 * a}\\pi$ cm.`][t]);
  },
  () => {
    const [s, b, f1, f2] = choix([["d'une pyramide à base carrée", "$1$ carré et $4$ triangles", "$2$ carrés et $4$ triangles", "$1$ carré et $4$ rectangles"], ["d'un cône de révolution", "$1$ disque et $1$ secteur circulaire", "$2$ disques et $1$ rectangle", "$1$ disque et $1$ triangle"], ["d'un cylindre de révolution", "$2$ disques et $1$ rectangle", "$1$ disque et $1$ rectangle", "$1$ disque et $1$ secteur circulaire"], ["d'un prisme droit à base triangulaire", "$2$ triangles et $3$ rectangles", "$1$ triangle et $3$ rectangles", "$4$ triangles"]]);
    return q(`De quoi le patron ${s} est-il formé ?`, qcmMelange(b, f1, f2), "patron", `Il est formé de ${b}.`);
  },
  () => { const v = choix([entier(2, 9), entier(11, 95) / 10]), t = choix([0, 1, 2]); return q([`Convertir $${nb(v)}$ L en cm³.`, `Convertir $${nb(v)}$ m³ en L.`, `Convertir $${nb(v * 100)}$ cm³ en L.`][t], valeur([Math.round(v * 1000), Math.round(v * 1000), Math.round(v * 100) / 1000][t]), "volume", ["$1$ L $= 1$ dm³ $= 1\\,000$ cm³.", "$1$ m³ $= 1\\,000$ dm³ $= 1\\,000$ L.", "$1\\,000$ cm³ $= 1$ L."][t]); },
  () => { const B = 3 * entier(2, 12), h = entier(3, 12), V = (B * h) / 3; return q(`Une pyramide a un volume de $${V}$ cm³ et une base d'aire $${B}$ cm². Quelle est sa hauteur, en cm ?`, valeur(h), "dimension", `$\\dfrac{1}{3} \\times ${B} \\times h = ${V}$, soit $${B / 3}h = ${V}$, donc $h = ${h}$ cm.`); },
  () => {
    const [e, v, c, k] = choix([
      ["En perspective cavalière, les arêtes cachées sont dessinées en pointillés.", true, "C'est une règle de cette représentation.", "perspective"],
      ["En perspective cavalière, une base carrée est toujours dessinée comme un carré.", false, "Si elle n'est pas de face, elle ressemble à un parallélogramme.", "perspective"],
      ["Deux arêtes parallèles d'un solide restent parallèles sur le dessin en perspective cavalière.", true, "La perspective cavalière conserve le parallélisme.", "perspective"],
      ["Les faces latérales d'une pyramide sont des triangles.", true, "Elles ont toutes le sommet principal en commun.", "reconnaitre"],
      ["La hauteur d'un cône de révolution passe par le centre de sa base.", true, "Elle est portée par l'axe de rotation.", "reconnaitre"],
      ["Une génératrice d'un cône a la même longueur que sa hauteur.", false, "La génératrice est l'hypoténuse d'un triangle rectangle : elle est plus longue.", "reconnaitre"],
      ["Si on double la hauteur d'une pyramide sans changer sa base, son volume double.", true, "Le volume est proportionnel à la hauteur.", "volume"],
      ["Si on double le rayon d'un cône sans changer sa hauteur, son volume double.", false, "L'aire de la base est multipliée par $4$, donc le volume aussi.", "volume"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Une pyramide à base rectangulaire", () => {
    const a = entier(4, 9), b = entier(2, 6), h = 3 * entier(2, 5), V = (a * b * h) / 3;
    return [`Une pyramide a pour base un rectangle de $${a}$ cm sur $${b}$ cm et pour hauteur $${h}$ cm.${solide("pyramide", { a: `${a} cm`, b: `${b} cm`, h: `${h} cm` })}${NOTE}`, [
      q("Aire de la base, en cm² :", valeur(a * b), "aire", `$${a} \\times ${b} = ${a * b}$ cm².`),
      q("Volume de la pyramide, en cm³ :", valeur(V), "volume", `$\\dfrac{1}{3} \\times ${a * b} \\times ${h} = ${V}$ cm³.`),
      q("Volume du pavé droit de même base et de même hauteur, en cm³ :", valeur(3 * V), "volume", `$${a * b} \\times ${h} = ${3 * V}$ cm³, le triple.`),
    ]];
  }),
  exo(1, "Faces, sommets, arêtes", () => {
    const [b, n] = choix(BASES), m = entier(3, 10);
    return [`Une pyramide a une base ${b}.`, [
      q("Combien a-t-elle de faces, base comprise ?", valeur(n + 1), "reconnaitre", `$${n} + 1 = ${n + 1}$.`),
      q("Combien a-t-elle d'arêtes ?", valeur(2 * n), "reconnaitre", `$2 \\times ${n} = ${2 * n}$.`),
      q(`Une autre pyramide a $${2 * m}$ arêtes. Combien sa base a-t-elle de côtés ?`, valeur(m), "reconnaitre", `$${2 * m} \\div 2 = ${m}$.`),
    ]];
  }),
  exo(2, "Le cornet de glace", () => {
    const r = entier(2, 4), h = 3 * entier(3, 5), V = (r * r * h) / 3, n = entier(4, 9);
    return [`Un cornet a la forme d'un cône de diamètre $${2 * r}$ cm et de hauteur $${h}$ cm.`, [
      q("Quel est son rayon, en cm ?", valeur(r), "aire", `$${2 * r} \\div 2 = ${r}$ cm.`),
      q("Volume exact, en cm³ (avec $\\pi$) :", enPi(V), "volume", `$\\dfrac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = ${V}\\pi$ cm³.`),
      q("Volume arrondi au cm³ :", arrondie(V * PI, 0), "volume", `$${V}\\pi \\approx ${arrondi(V * PI, 0)}$ cm³.`),
      q(`Quelle quantité de glace, en cm³ arrondie à l'unité, faut-il pour $${n}$ cornets remplis à ras bord ?`, arrondie(n * V * PI, 0), "volume", `$${n} \\times ${V}\\pi \\approx ${arrondi(n * V * PI, 0)}$ cm³ (on n'arrondit qu'à la fin).`),
    ]];
  }),
  exo(2, "Prisme et pyramide", () => {
    const a = entier(3, 8), b = entier(2, 6), h = entier(5, 12), B = (a * b) / 2;
    return [`Un prisme droit a pour base un triangle rectangle dont les côtés de l'angle droit mesurent $${a}$ cm et $${b}$ cm. Sa hauteur est $${h}$ cm.${solide("prisme", { a: `${a} cm`, b: `${b} cm`, h: `${h} cm` })}${NOTE}`, [
      q("Aire de la base, en cm² :", valeur(B), "aire", `$\\dfrac{${a} \\times ${b}}{2} = ${nb(B)}$ cm².`),
      q("Volume du prisme, en cm³ :", valeur(B * h), "volume", `$${nb(B)} \\times ${h} = ${nb(B * h)}$ cm³.`),
      q("Volume exact d'une pyramide de même base et de même hauteur, en cm³ :", fraction(a * b * h, 6), "volume", `C'est le tiers : $${texFrac(a * b * h, 6)}$ cm³.`),
    ]];
  }),
  exo(3, "L'étiquette d'une boîte cylindrique", () => {
    const r = entier(3, 6), h = entier(8, 14), V = PI * r * r * h;
    return [`Une boîte cylindrique a un rayon de $${r}$ cm et une hauteur de $${h}$ cm. Une étiquette rectangulaire en fait exactement le tour.`, [
      q("Longueur de l'étiquette, en cm, arrondie au dixième :", arrondie(2 * PI * r, 1), "patron", `C'est le périmètre du disque : $2 \\times \\pi \\times ${r} \\approx ${arrondi(2 * PI * r, 1)}$ cm.`),
      q("Volume exact de la boîte, en cm³ (avec $\\pi$) :", enPi(r * r * h), "volume", `$\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$ cm³.`),
      q("Contenance de la boîte, en litres, arrondie au centième :", arrondie(V / 1000, 2), "volume", `$${r * r * h}\\pi \\approx ${arrondi(V, 0)}$ cm³, soit environ $${arrondi(V / 1000, 2)}$ L.`),
    ]];
  }),
  exo(3, "Retrouver la hauteur", () => {
    const B = 3 * entier(4, 15), h = entier(4, 12), r = entier(3, 6), H = 3 * entier(2, 5);
    return ["Retrouver une dimension à partir du volume.", [
      q(`Une pyramide a une base d'aire $${B}$ cm² et un volume de $${(B * h) / 3}$ cm³. Hauteur, en cm :`, valeur(h), "dimension", `$${B / 3} \\times h = ${(B * h) / 3}$, donc $h = ${h}$ cm.`),
      q(`Un cône a un rayon de $${r}$ cm et un volume de $${(r * r * H) / 3}\\pi$ cm³. Hauteur, en cm :`, valeur(H), "dimension", `$\\dfrac{1}{3} \\times ${r * r} \\times h = ${(r * r * H) / 3}$, donc $h = \\dfrac{3 \\times ${(r * r * H) / 3}}{${r * r}} = ${H}$ cm.`),
      q(`Une pyramide de hauteur $${H}$ cm a un volume de $${(H / 3) * B}$ cm³. Aire de sa base, en cm² :`, valeur(B), "dimension", `$\\dfrac{1}{3} \\times B \\times ${H} = ${(H / 3) * B}$, soit $${H / 3}B = ${(H / 3) * B}$, donc $B = ${B}$ cm².`),
    ]];
  }),
  exo(4, "Le silo", () => {
    const r = entier(2, 4), H = entier(5, 9), h = 1.5 * entier(1, 2), c = (r * r * h) / 3, T = r * r * H + c;
    return [`Un silo est formé d'un cylindre de rayon $${r}$ m et de hauteur $${H}$ m, surmonté d'un cône de même rayon et de hauteur $${nb(h)}$ m.`, [
      q("Volume exact du cylindre, en m³ (avec $\\pi$) :", enPi(r * r * H), "volume", `$\\pi \\times ${r}^2 \\times ${H} = ${r * r * H}\\pi$ m³.`),
      q("Volume exact du cône, en m³ (avec $\\pi$) :", enPi(2 * c, 2), "volume", `$\\dfrac{1}{3} \\times \\pi \\times ${r}^2 \\times ${nb(h)} = ${texFrac(2 * c, 2)}\\pi$ m³.`),
      q("Volume total, arrondi au m³ :", arrondie(T * PI, 0), "volume", `$${nb(T)}\\pi \\approx ${arrondi(T * PI, 0)}$ m³.`),
    ]];
  }),
  exo(4, "Une pyramide dans un cube", () => {
    const c = 3 * entier(1, 4);
    return [`$ABCDEFGH$ est un cube d'arête $${c}$ cm. $E$ est le sommet situé au-dessus de $A$. On considère la pyramide de sommet $E$ et de base $ABCD$.`, [
      q("Quelle arête est la hauteur de cette pyramide ?", qcmMelange("$[EA]$", "$[EB]$", "$[EC]$", "$[ED]$"), "reconnaitre", "$[EA]$ est perpendiculaire à la face $ABCD$."),
      q("Volume de la pyramide, en cm³ :", valeur(c ** 3 / 3), "volume", `$\\dfrac{1}{3} \\times ${c}^2 \\times ${c} = ${c ** 3 / 3}$ cm³.`),
      q("Quelle fraction du cube représente-t-elle ?", fraction(1, 3), "volume", `Le cube a un volume de $${c ** 3}$ cm³ : la pyramide en est le tiers.`),
      q("Quelle est la nature du triangle $EAB$ ?", qcmMelange("rectangle isocèle", "équilatéral", "rectangle non isocèle"), "perspective", "$EA = AB$ et l'angle en $A$ est droit : c'est la moitié d'une face du cube."),
    ]];
  }),
  exo(5, "Le sablier", () => {
    const r = entier(2, 4), h = 3 * entier(1, 2), d = choix([0.1, 0.2, 0.5]), V = (r * r * h) / 3, m = entier(3, 6), H = (3 * m * 60 * d) / (PI * r * r);
    return [`Un sablier est formé de deux cônes identiques de rayon $${r}$ cm et de hauteur $${h}$ cm, qui se touchent par le sommet. Le cône du haut est plein de sable. Le sable s'écoule à $${nb(d)}$ cm³ par seconde.`, [
      q("Volume exact de sable, en cm³ (avec $\\pi$) :", enPi(V), "volume", `$\\dfrac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = ${V}\\pi$ cm³.`),
      q("Durée de l'écoulement, en secondes, arrondie à l'unité :", arrondie((V * PI) / d, 0), "dimension", `$${V}\\pi \\div ${nb(d)} \\approx ${arrondi((V * PI) / d, 0)}$ s.`),
      q(`Quel volume de sable, en cm³, s'écoule en $${m}$ minutes ?`, valeur(Math.round(m * 60 * d * 10) / 10), "dimension", `$${m * 60} \\times ${nb(d)} = ${nb(m * 60 * d)}$ cm³.`),
      q(`Quelle hauteur de cône faudrait-il, avec le même rayon, pour une durée de $${m}$ minutes ? (en cm, au dixième)`, arrondie(H, 1), "dimension", `$\\dfrac{1}{3} \\times \\pi \\times ${r * r} \\times h = ${nb(m * 60 * d)}$, donc $h = \\dfrac{3 \\times ${nb(m * 60 * d)}}{${r * r}\\pi} \\approx ${arrondi(H, 1)}$ cm.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
