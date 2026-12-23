// Banque d'exercices interactifs : Troisième, Triangles (Thalès, trigonométrie).
import { entier, choix, nb, valeur, fraction, texFrac, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, schema } from "../college-maths.js";

const competences = {
  pythagore: comp("Pythagore et droite des milieux", "1. Rappels : Pythagore et droite des milieux"),
  thales: fiche("Calculer une longueur avec Thalès", "Calculer une longueur avec Thalès"),
  parallele: fiche("Prouver que deux droites sont parallèles ou non", "Prouver que deux droites sont parallèles ou non"),
  definition: comp("Cosinus, sinus et tangente", "4. Cosinus, sinus et tangente"),
  longueur: fiche("Calculer une longueur avec la trigonométrie", "Calculer une longueur avec la trigonométrie"),
  angle: fiche("Calculer un angle avec la trigonométrie", "Calculer un angle avec la trigonométrie"),
  choisir: fiche("Choisir le bon théorème", "Choisir le bon théorème"),
};

const TRIPLETS = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]];
const rad = (d) => (d * Math.PI) / 180, deg = (r) => (r * 180) / Math.PI;
const F = [["\\cos", Math.cos], ["\\sin", Math.sin], ["\\tan", Math.tan]];
const NOTE = "\n\n*La figure n'est pas à l'échelle.*";
const emboites = (textes = []) => schema({ points: { A: [95, 0], M: [62, 62], N: [128, 62], B: [15, 150], C: [175, 150] }, segments: ["AB", "AC", "MN", "BC"], textes, alt: "Triangle ABC, M sur [AB], N sur [AC]" }) + NOTE;
const papillon = () => schema({ points: { M: [30, 0], N: [110, 0], A: [80, 62], B: [140, 140], C: [0, 140] }, segments: ["MB", "NC", "MN", "BC"], noms: false, textes: [[18, 0, "M"], [122, 0, "N"], [96, 66, "A"], [146, 156, "B"], [-6, 156, "C"]], alt: "Droites (BM) et (CN) sécantes en A" }) + NOTE;
const rectangle = () => schema({ points: { A: [0, 0], B: [0, 105], C: [165, 105] }, segments: ["AB", "AC", "BC"], droits: [["A", "B", "C"]], alt: "Triangle ABC rectangle en B" }) + NOTE;
// Longueurs AM, AB, BC et MN = AM × BC / AB
function config() {
  const AB = entier(4, 12), AM = entier(2, AB - 1), BC = entier(4, 15);
  return { AB, AM, BC, MN: [AM * BC, AB] };
}

const automatismes = [
  () => {
    const [a, b, c] = choix(TRIPLETS), h = choix([true, false]);
    return h
      ? q(`$ABC$ est rectangle en $A$, $AB = ${a}$ cm et $AC = ${b}$ cm. Calculer $BC$, en cm.`, valeur(c), "pythagore", `$BC^2 = ${a}^2 + ${b}^2 = ${c * c}$, donc $BC = ${c}$ cm.`)
      : q(`$ABC$ est rectangle en $A$, $AB = ${a}$ cm et $BC = ${c}$ cm. Calculer $AC$, en cm.`, valeur(b), "pythagore", `$AC^2 = ${c}^2 - ${a}^2 = ${b * b}$, donc $AC = ${b}$ cm.`);
  },
  () => {
    const b = entier(5, 25), d = choix([true, false]);
    return q(`$I$ est le milieu de $[AB]$ et $J$ est le milieu de $[AC]$. ${d ? `$BC = ${b}$ cm. Calculer $IJ$` : `$IJ = ${b}$ cm. Calculer $BC$`}, en cm.`, valeur(d ? b / 2 : 2 * b), "pythagore", `Droite des milieux : $IJ = \\dfrac{BC}{2}$, donc ${d ? `$IJ = ${nb(b / 2)}$` : `$BC = ${2 * b}$`} cm.`);
  },
  () => {
    const c = config();
    return q(`$M$ est sur $[AB]$, $N$ est sur $[AC]$ et $(MN)$ est parallèle à $(BC)$. $AM = ${c.AM}$ cm, $AB = ${c.AB}$ cm et $BC = ${c.BC}$ cm. Calculer $MN$, en cm (valeur exacte).${emboites()}`, fraction(...c.MN), "thales", `Thalès : $\\dfrac{AM}{AB} = \\dfrac{MN}{BC}$, donc $MN = \\dfrac{${c.AM} \\times ${c.BC}}{${c.AB}} = ${texFrac(...c.MN)}$ cm.`);
  },
  () => {
    const a = entier(2, 6), k = choix([2, 3, 1.5]), n = 2 * entier(2, 6);
    return q(`Les droites $(MN)$ et $(BC)$ sont parallèles et les droites $(MB)$ et $(NC)$ se coupent en $A$. $AM = ${a}$ cm, $AB = ${nb(a * k)}$ cm et $AN = ${n}$ cm. Calculer $AC$, en cm.${papillon()}`, valeur(n * k), "thales", `$\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$ : $AC = \\dfrac{${n} \\times ${nb(a * k)}}{${a}} = ${nb(n * k)}$ cm.`);
  },
  () => q(`$M$ est sur $[AB]$, $N$ est sur $[AC]$ et $(MN)$ est parallèle à $(BC)$. Quelle égalité est vraie ?${emboites()}`, qcmMelange("$\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$", "$\\dfrac{AM}{MB} = \\dfrac{AN}{NC} = \\dfrac{MN}{BC}$", "$\\dfrac{AM}{AC} = \\dfrac{AN}{AB} = \\dfrac{MN}{BC}$"), "thales", "Les longueurs du triangle $AMN$ sont proportionnelles à celles du triangle $ABC$ : $[AM]$ correspond à $[AB]$, $[AN]$ à $[AC]$ et $[MN]$ à $[BC]$."),
  () => {
    const p = entier(2, 5), r = entier(p + 1, 8), k = entier(2, 4), ok = choix([true, false]), AN = p * k, AC = r * k + (ok ? 0 : 1);
    return q(`$M$ est sur $[AB]$ et $N$ est sur $[AC]$. $AM = ${p}$, $AB = ${r}$, $AN = ${AN}$ et $AC = ${AC}$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?`, qcm(["Oui", "Non"], ok ? 0 : 1), "parallele", `$${p} \\times ${AC} = ${p * AC}$ et $${r} \\times ${AN} = ${r * AN}$ : ${ok ? "$\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$ et les points sont alignés dans le même ordre, donc les droites sont parallèles (réciproque de Thalès)" : "$\\dfrac{AM}{AB} \\neq \\dfrac{AN}{AC}$, donc les droites ne sont pas parallèles (contraposée de Thalès)"}.`);
  },
  () => {
    const i = entier(0, 2), S = choix(["A", "C"]), O = { A: "BC", C: "AB" }, adj = { A: "AB", C: "BC" }, o = `\\dfrac{${O[S]}}{AC}`, a = `\\dfrac{${adj[S]}}{AC}`, t = `\\dfrac{${O[S]}}{${adj[S]}}`, w = S === "A" ? "BAC" : "ACB";
    const bon = [a, o, t][i];
    return q(`Dans le triangle $ABC$ rectangle en $B$, $${F[i][0]}(\\widehat{${w}})$ est égal à :${rectangle()}`, qcmMelange(...[bon, a, o, t].filter((x, k, l) => l.indexOf(x) === k).map((x) => `$${x}$`)), "definition", `L'hypoténuse est $[AC]$ ; pour l'angle $\\widehat{${w}}$, le côté opposé est $[${O[S]}]$ et le côté adjacent est $[${adj[S]}]$. Donc $${F[i][0]}(\\widehat{${w}}) = ${bon}$.`);
  },
  () => {
    const [a, b, c] = choix(TRIPLETS), i = entier(0, 2), f = [[a, c], [b, c], [b, a]][i];
    return q(`$ABC$ est rectangle en $B$, $AB = ${a}$, $BC = ${b}$ et $AC = ${c}$. Écrire $${F[i][0]}(\\widehat{BAC})$ sous forme de fraction.`, fraction(...f), "definition", `Pour l'angle $\\widehat{BAC}$ : adjacent $AB = ${a}$, opposé $BC = ${b}$, hypoténuse $AC = ${c}$. Le résultat est $${texFrac(...f)}$.`);
  },
  () => {
    const i = entier(0, 2), a = entier(15, 75), h = entier(3, 15), [t, f] = F[i], r = h * f(rad(a));
    const txt = [`$AC = ${h}$ cm. Calculer $AB$`, `$AC = ${h}$ cm. Calculer $BC$`, `$AB = ${h}$ cm. Calculer $BC$`][i];
    return q(`$ABC$ est rectangle en $B$, $\\widehat{BAC} = ${a}^\\circ$ et ${txt}, en cm (arrondi au dixième).`, arrondie(r, 1), "longueur", `$${t}(${a}^\\circ) = ${["\\dfrac{AB}{AC}", "\\dfrac{BC}{AC}", "\\dfrac{BC}{AB}"][i]}$, donc la longueur vaut $${h} \\times ${t}(${a}^\\circ) \\approx ${arrondi(r, 1)}$ cm.`);
  },
  () => {
    const i = entier(0, 2), b = entier(2, 9), h = i === 2 ? entier(2, 9) : entier(b + 1, 14), a = deg([Math.acos, Math.asin, Math.atan][i](b / h));
    return q(`$ABC$ est rectangle en $B$, ${[`$AB = ${b}$ et $AC = ${h}$`, `$BC = ${b}$ et $AC = ${h}$`, `$BC = ${b}$ et $AB = ${h}$`][i]}. Mesure de l'angle $\\widehat{BAC}$, en degrés, arrondie à l'unité :`, arrondie(a, 0), "angle", `$${F[i][0]}(\\widehat{BAC}) = \\dfrac{${b}}{${h}}$, donc $\\widehat{BAC} \\approx ${Math.round(a)}^\\circ$ (touche ${["arccos ou cos⁻¹", "arcsin ou sin⁻¹", "arctan ou tan⁻¹"][i]}).`);
  },
  () => {
    const [e, r, c] = choix([
      ["On connaît deux côtés d'un triangle rectangle et on cherche le troisième.", 0, "Le théorème de Pythagore relie les trois côtés d'un triangle rectangle."],
      ["On connaît les trois côtés d'un triangle et on veut savoir s'il est rectangle.", 0, "On utilise la réciproque ou la contraposée du théorème de Pythagore."],
      ["On connaît un angle aigu et un côté d'un triangle rectangle et on cherche un autre côté.", 2, "On utilise le cosinus, le sinus ou la tangente."],
      ["On a deux droites parallèles coupées par deux droites sécantes et on cherche une longueur.", 1, "C'est la configuration de Thalès."],
      ["On connaît deux côtés d'un triangle rectangle et on cherche un angle aigu.", 2, "On utilise le cosinus, le sinus ou la tangente, puis la touche inverse."],
      ["Deux triangles sont emboîtés et on veut prouver que deux droites sont parallèles.", 1, "On utilise la réciproque du théorème de Thalès."],
    ]);
    return q(`${e} Quel outil utiliser ?`, qcm(["Pythagore", "Thalès", "la trigonométrie"], r), "choisir", c);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Le cosinus d'un angle aigu est toujours compris entre $0$ et $1$.", true, "Le côté adjacent est plus court que l'hypoténuse.", "definition"],
      ["La tangente d'un angle aigu est toujours inférieure à $1$.", false, "Contre-exemple : $\\tan(60^\\circ) \\approx 1{,}73$.", "definition"],
      ["Le côté opposé à l'angle droit s'appelle l'hypoténuse.", true, "C'est aussi le plus long côté.", "pythagore"],
      ["Un triangle inscrit dans un cercle dont un diamètre est un de ses côtés est rectangle.", true, "Ce diamètre est son hypoténuse.", "pythagore"],
      ["Dans un triangle rectangle, $\\sin(30^\\circ) = 0{,}5$ signifie que le côté opposé à cet angle mesure la moitié de l'hypoténuse.", true, "$\\dfrac{\\text{opposé}}{\\text{hypoténuse}} = \\dfrac{1}{2}$.", "definition"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Thalès dans deux triangles emboîtés", () => {
    const c = config(), AC = entier(Math.abs(c.AB - c.BC) + 1, c.AB + c.BC - 1);
    return [`$M$ est sur $[AB]$, $N$ est sur $[AC]$ et $(MN)$ est parallèle à $(BC)$. $AM = ${c.AM}$ cm, $AB = ${c.AB}$ cm, $AC = ${AC}$ cm et $BC = ${c.BC}$ cm.${emboites()}`, [
      q("Écrire le rapport $\\dfrac{AM}{AB}$ sous forme de fraction.", fraction(c.AM, c.AB), "thales", `$\\dfrac{${c.AM}}{${c.AB}}$${texFrac(c.AM, c.AB) === `\\dfrac{${c.AM}}{${c.AB}}` ? "" : ` $= ${texFrac(c.AM, c.AB)}$`}.`),
      q("Calculer $AN$, en cm (valeur exacte).", fraction(c.AM * AC, c.AB), "thales", `$\\dfrac{AN}{${AC}} = \\dfrac{${c.AM}}{${c.AB}}$, donc $AN = \\dfrac{${c.AM} \\times ${AC}}{${c.AB}} = ${texFrac(c.AM * AC, c.AB)}$.`),
      q("Calculer $MN$, en cm (valeur exacte).", fraction(...c.MN), "thales", `$MN = \\dfrac{${c.AM} \\times ${c.BC}}{${c.AB}} = ${texFrac(...c.MN)}$.`),
    ]];
  }),
  exo(1, "Repérer les côtés d'un triangle rectangle", () => {
    const [a, b, c] = choix(TRIPLETS);
    return [`$ABC$ est rectangle en $B$ avec $AB = ${a}$ cm, $BC = ${b}$ cm et $AC = ${c}$ cm.${rectangle()}`, [
      q("Quelle est l'hypoténuse ?", qcm(["$[AB]$", "$[BC]$", "$[AC]$"], 2), "definition", "C'est le côté opposé à l'angle droit."),
      q("$\\cos(\\widehat{ACB}) = \\dots$ (fraction)", fraction(b, c), "definition", `Côté adjacent à $\\widehat{ACB}$ : $BC$. $\\dfrac{BC}{AC} = ${texFrac(b, c)}$.`),
      q("$\\sin(\\widehat{ACB}) = \\dots$ (fraction)", fraction(a, c), "definition", `Côté opposé à $\\widehat{ACB}$ : $AB$. $\\dfrac{AB}{AC} = ${texFrac(a, c)}$.`),
      q("$\\tan(\\widehat{ACB}) = \\dots$ (fraction)", fraction(a, b), "definition", `$\\dfrac{AB}{BC} = ${texFrac(a, b)}$.`),
    ]];
  }),
  exo(2, "La hauteur d'un arbre", () => {
    const b = choix([1, 1.5, 2]), o = choix([1.2, 1.6, 2, 2.5]), k = entier(4, 12), O = Math.round(o * k * 100) / 100, H = b * k;
    return [`Au même moment de la journée, un bâton vertical de $${nb(b)}$ m a une ombre de $${nb(o)}$ m et un arbre a une ombre de $${nb(O)}$ m. Les rayons du soleil sont parallèles.`, [
      q("Quel théorème permet de calculer la hauteur de l'arbre ?", qcmMelange("le théorème de Thalès", "le théorème de Pythagore"), "choisir", "Les rayons parallèles donnent deux triangles aux côtés proportionnels."),
      q("Par combien l'ombre de l'arbre est-elle plus longue que celle du bâton ?", valeur(k), "thales", `$${nb(O)} \\div ${nb(o)} = ${k}$.`),
      q("Quelle est la hauteur de l'arbre, en m ?", valeur(H), "thales", `$${nb(b)} \\times ${k} = ${nb(H)}$ m.`),
    ]];
  }),
  exo(2, "L'échelle contre le mur", () => {
    const L = entier(4, 9), a = entier(65, 75);
    return [`Une échelle de $${L}$ m est posée contre un mur vertical. Elle fait un angle de $${a}^\\circ$ avec le sol horizontal.`, [
      q("Quel rapport permet de calculer la hauteur atteinte sur le mur ?", qcmMelange("le sinus", "le cosinus", "la tangente"), "choisir", "On connaît l'hypoténuse (l'échelle) et on cherche le côté opposé à l'angle."),
      q("Hauteur atteinte, en m, arrondie au centième :", arrondie(L * Math.sin(rad(a)), 2), "longueur", `$${L} \\times \\sin(${a}^\\circ) \\approx ${arrondi(L * Math.sin(rad(a)), 2)}$ m.`),
      q("Distance entre le pied de l'échelle et le mur, en m, arrondie au centième :", arrondie(L * Math.cos(rad(a)), 2), "longueur", `$${L} \\times \\cos(${a}^\\circ) \\approx ${arrondi(L * Math.cos(rad(a)), 2)}$ m.`),
    ]];
  }),
  exo(3, "Parallèles ou pas ?", () => {
    const [p, r] = choix([[2, 5], [3, 5], [3, 4], [2, 3], [4, 7]]), u = entier(2, 4), v = entier(5, 7), ok = choix([true, false]), AM = p * u, AB = r * u, AN = p * v, AC = r * v + (ok ? 0 : choix([-1, 1]));
    return [`$A$, $M$, $B$ sont alignés dans cet ordre, ainsi que $A$, $N$, $C$. $AM = ${AM}$ cm, $AB = ${AB}$ cm, $AN = ${AN}$ cm et $AC = ${AC}$ cm.${emboites()}`, [
      q("Écrire $\\dfrac{AM}{AB}$ sous forme de fraction.", fraction(AM, AB), "parallele", `$\\dfrac{${AM}}{${AB}} = ${texFrac(AM, AB)}$.`),
      q("Écrire $\\dfrac{AN}{AC}$ sous forme de fraction.", fraction(AN, AC), "parallele", `$\\dfrac{${AN}}{${AC}}$${texFrac(AN, AC) === `\\dfrac{${AN}}{${AC}}` ? "" : ` $= ${texFrac(AN, AC)}$`}.`),
      q("Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?", qcm(["Oui", "Non"], ok ? 0 : 1), "parallele", ok ? "Les rapports sont égaux et les points sont alignés dans le même ordre : elles sont parallèles." : "Les rapports sont différents : elles ne sont pas parallèles."),
      q("Quel énoncé a-t-on utilisé ?", qcm(["la réciproque du théorème de Thalès", "la contraposée du théorème de Thalès"], ok ? 0 : 1), "parallele", ok ? "Rapports égaux et même ordre, donc parallèles : c'est la réciproque." : "Rapports différents, donc droites non parallèles : c'est la contraposée."),
    ]];
  }),
  exo(3, "Résoudre un triangle rectangle", () => {
    const a = entier(3, 9), h = entier(a + 2, 15), b2 = h * h - a * a, A = deg(Math.acos(a / h));
    return [`$ABC$ est rectangle en $B$, $AB = ${a}$ cm et $AC = ${h}$ cm.${rectangle()}`, [
      q("Calculer $BC$, en cm, arrondi au dixième.", arrondie(Math.sqrt(b2), 1), "pythagore", `$BC^2 = ${h}^2 - ${a}^2 = ${b2}$, donc $BC \\approx ${arrondi(Math.sqrt(b2), 1)}$ cm.`),
      q("Mesure de $\\widehat{BAC}$, en degrés, arrondie à l'unité :", arrondie(A, 0), "angle", `$\\cos(\\widehat{BAC}) = \\dfrac{${a}}{${h}}$, donc $\\widehat{BAC} \\approx ${Math.round(A)}^\\circ$.`),
      q("Mesure de $\\widehat{ACB}$, en degrés, arrondie à l'unité :", arrondie(90 - A, 0), "angle", `$\\sin(\\widehat{ACB}) = \\dfrac{${a}}{${h}}$, donc $\\widehat{ACB} \\approx ${Math.round(90 - A)}^\\circ$ (les deux angles aigus sont complémentaires).`),
    ]];
  }),
  exo(3, "La configuration papillon", () => {
    const k = choix([2, 3]), AM = entier(3, 6), AN = entier(3, 6), MN = entier(Math.abs(AM - AN) + 1, AM + AN - 1);
    return [`$(MN)$ et $(BC)$ sont parallèles ; $(MB)$ et $(NC)$ se coupent en $A$. $AM = ${AM}$ cm, $AN = ${AN}$ cm, $MN = ${MN}$ cm et $BC = ${MN * k}$ cm.${papillon()}`, [
      q("Écrire $\\dfrac{MN}{BC}$ sous forme de fraction.", fraction(1, k), "thales", `$\\dfrac{${MN}}{${MN * k}} = \\dfrac{1}{${k}}$.`),
      q("Calculer $AB$, en cm.", valeur(AM * k), "thales", `$\\dfrac{AM}{AB} = \\dfrac{1}{${k}}$, donc $AB = ${k} \\times ${AM} = ${AM * k}$ cm.`),
      q("Calculer $NC$, en cm.", valeur(AN * (k + 1)), "thales", `$AC = ${k} \\times ${AN} = ${AN * k}$ cm et $A$ est entre $N$ et $C$ : $NC = ${AN} + ${AN * k} = ${AN * (k + 1)}$ cm.`),
    ]];
  }),
  exo(4, "Hauteur d'une tour", () => {
    const d = entier(20, 60), a = entier(35, 65), e = choix([1.5, 1.6, 1.7]), x = d * Math.tan(rad(a));
    return [`Une personne se place à $${d}$ m d'une tour. Ses yeux sont à $${nb(e)}$ m du sol. Elle voit le sommet de la tour sous un angle de $${a}^\\circ$ par rapport à l'horizontale.`, [
      q("Quel rapport utilise-t-on ?", qcmMelange("la tangente", "le sinus", "le cosinus"), "choisir", "On connaît le côté adjacent et on cherche le côté opposé."),
      q("Hauteur entre le niveau des yeux et le sommet, en m, arrondie au dixième :", arrondie(x, 1), "longueur", `$${d} \\times \\tan(${a}^\\circ) \\approx ${arrondi(x, 1)}$ m.`),
      q("Hauteur de la tour, en m, arrondie au dixième :", arrondie(x + e, 1), "longueur", `On ajoute la hauteur des yeux : environ $${arrondi(x + e, 1)}$ m.`),
      q("À quelle distance du sommet se trouvent ses yeux, en m, arrondie à l'unité ?", arrondie(d / Math.cos(rad(a)), 0), "longueur", `$\\dfrac{${d}}{\\cos(${a}^\\circ)} \\approx ${arrondi(d / Math.cos(rad(a)), 0)}$ m.`),
    ]];
  }),
  exo(4, "Pente d'une route", () => {
    const p = choix([5, 8, 10, 12, 15]), d = choix([200, 400, 500]), A = deg(Math.atan(p / 100)), L = Math.hypot(d, (d * p) / 100);
    return [`Un panneau indique une pente de $${p}\\,\\%$ : la route monte de $${p}$ m quand on avance de $100$ m à l'horizontale.`, [
      q("Tangente de l'angle de la route avec l'horizontale (nombre décimal) :", valeur(p / 100), "definition", `$\\dfrac{${p}}{100} = ${nb(p / 100)}$.`),
      q("Mesure de cet angle, en degrés, arrondie au dixième :", arrondie(A, 1), "angle", `$\\tan(\\alpha) = ${nb(p / 100)}$, donc $\\alpha \\approx ${arrondi(A, 1)}^\\circ$.`),
      q(`De combien de mètres s'élève-t-on si on avance de $${d}$ m à l'horizontale ?`, valeur((d * p) / 100), "thales", `$${d} \\times ${nb(p / 100)} = ${nb((d * p) / 100)}$ m.`),
      q("Quelle longueur de route a-t-on alors parcourue, en m, arrondie au dixième ?", arrondie(L, 1), "pythagore", `$\\sqrt{${d}^2 + ${nb((d * p) / 100)}^2} \\approx ${arrondi(L, 1)}$ m.`),
    ]];
  }),
  exo(5, "Une relation entre sinus et cosinus", () => {
    const [a, b, c] = choix([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [4, 3, 5], [12, 5, 13]]);
    return [`$\\alpha$ est un angle aigu tel que $\\cos(\\alpha) = \\dfrac{${a}}{${c}}$. On rappelle que $\\cos(\\alpha)^2 + \\sin(\\alpha)^2 = 1$.`, [
      q("Calculer $\\sin(\\alpha)^2$ (fraction).", fraction(b * b, c * c), "definition", `$1 - \\dfrac{${a * a}}{${c * c}} = \\dfrac{${b * b}}{${c * c}}$.`),
      q("En déduire $\\sin(\\alpha)$ (fraction).", fraction(b, c), "definition", `Le sinus d'un angle aigu est positif : $\\sin(\\alpha) = \\dfrac{${b}}{${c}}$.`),
      q("Calculer $\\tan(\\alpha) = \\dfrac{\\sin(\\alpha)}{\\cos(\\alpha)}$ (fraction).", fraction(b, a), "definition", `$\\dfrac{${b}}{${c}} \\div \\dfrac{${a}}{${c}} = \\dfrac{${b}}{${a}}$.`),
      q("Mesure de $\\alpha$, en degrés, arrondie à l'unité :", arrondie(deg(Math.atan(b / a)), 0), "angle", `$\\alpha \\approx ${Math.round(deg(Math.atan(b / a)))}^\\circ$.`),
    ]];
  }),
  exo(5, "Mesurer la largeur d'une rivière", () => {
    const AB = choix([20, 25, 30, 40]), BC = choix([10, 15, 20]), k = choix([2, 3, 4]), CD = AB / k;
    return [`Pour mesurer la largeur $AH$ d'une rivière, on place sur la rive des points $H$, $B$, $C$ alignés dans cet ordre, puis $D$ tel que $(AH)$ et $(CD)$ soient perpendiculaires à $(HC)$ et que $A$, $B$, $D$ soient alignés. On mesure $HB = ${BC * k}$ m, $BC = ${BC}$ m et $CD = ${nb(CD)}$ m.`, [
      q("Pourquoi les droites $(AH)$ et $(CD)$ sont-elles parallèles ?", qcmMelange("elles sont perpendiculaires à une même droite", "d'après la réciproque du théorème de Thalès", "d'après le théorème de Pythagore"), "parallele", "Deux droites perpendiculaires à une même troisième sont parallèles."),
      q("Écrire $\\dfrac{BC}{BH}$ sous forme de fraction.", fraction(1, k), "thales", `$\\dfrac{${BC}}{${BC * k}} = \\dfrac{1}{${k}}$.`),
      q("Calculer la largeur $AH$ de la rivière, en m.", valeur(AB), "thales", `$\\dfrac{CD}{AH} = \\dfrac{1}{${k}}$, donc $AH = ${k} \\times ${nb(CD)} = ${AB}$ m.`),
      q("Mesure de l'angle $\\widehat{ABH}$, en degrés, arrondie à l'unité :", arrondie(deg(Math.atan(AB / (BC * k))), 0), "angle", `$\\tan(\\widehat{ABH}) = \\dfrac{AH}{HB} = \\dfrac{${AB}}{${BC * k}}$, donc $\\widehat{ABH} \\approx ${Math.round(deg(Math.atan(AB / (BC * k))))}^\\circ$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
