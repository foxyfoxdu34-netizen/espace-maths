// Banque d'exercices interactifs : Troisième, Représentation de l'espace.
import { entier, choix, nb, valeur, expr, fraction, texFrac, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, schema } from "../college-maths.js";

const competences = {
  volumes: fiche("Calculer le volume d'un solide usuel", "Calculer un volume avec la bonne formule"),
  sphere: comp("Sphère, boule, grand cercle", "2. Sphère et boule"),
  boule: comp("Volume d'une boule", "3. Volume d'une boule"),
  section: fiche("Reconnaître la nature d'une section", "Reconnaître la nature d'une section"),
  rayon: fiche("Calculer le rayon d'une section de boule", "Calculer le rayon d'une section de boule"),
  compose: fiche("Volume d'un solide composé", "Calculer le volume d'un solide composé"),
  agrandir: comp("Agrandissement et réduction", "5. Agrandissement et réduction"),
};

const PI = Math.PI;
// Réponse exacte de la forme (p/q)π
const enPi = (p, d = 1) => { const t = texFrac(p, d); return expr(`(${p})/(${d})*pi`, t === "1" ? "\\pi" : `${t}\\pi`); };
const TRI = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15]];
const coupe = (R, d) => schema({ points: { O: [0, 80], H: [0, 0], M: [100, 0] }, segments: ["OH", "HM", "OM"], droits: [["O", "H", "M"]], textes: [[-24, 44, `${d} cm`], [66, 56, `${R} cm`]], alt: "Triangle OHM rectangle en H" });

const automatismes = [
  () => {
    const [a, b, c] = [entier(2, 9), entier(2, 9), entier(2, 9)];
    return q(`Volume, en cm³, d'un pavé droit de dimensions $${a}$ cm, $${b}$ cm et $${c}$ cm :`, valeur(a * b * c), "volumes", `$${a} \\times ${b} \\times ${c} = ${a * b * c}$ cm³.`);
  },
  () => {
    const B = 3 * entier(3, 15), h = entier(2, 12);
    return q(`Volume, en cm³, d'une pyramide dont la base a une aire de $${B}$ cm² et la hauteur mesure $${h}$ cm :`, valeur((B * h) / 3), "volumes", `$\\dfrac{1}{3} \\times ${B} \\times ${h} = ${(B * h) / 3}$ cm³.`);
  },
  () => {
    const r = entier(2, 9), h = entier(2, 12);
    return q(`Volume exact, en cm³, d'un cylindre de rayon $${r}$ cm et de hauteur $${h}$ cm (écrire la réponse avec $\\pi$) :`, enPi(r * r * h), "volumes", `$\\pi \\times ${r}^2 \\times ${h} = ${r * r * h}\\pi$ cm³.`);
  },
  () => {
    const r = entier(2, 6), h = 3 * entier(1, 5);
    return q(`Volume exact, en cm³, d'un cône de révolution de rayon $${r}$ cm et de hauteur $${h}$ cm (écrire la réponse avec $\\pi$) :`, enPi((r * r * h) / 3), "volumes", `$\\dfrac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = ${(r * r * h) / 3}\\pi$ cm³.`);
  },
  () => {
    const r = entier(1, 9);
    return q(`Volume exact, en cm³, d'une boule de rayon $${r}$ cm (écrire la réponse avec $\\pi$) :`, enPi(4 * r ** 3, 3), "boule", `$\\dfrac{4}{3} \\times \\pi \\times ${r}^3 = ${texFrac(4 * r ** 3, 3)}\\pi$ cm³.`);
  },
  () => {
    const r = entier(2, 10), d = choix([true, false]), v = (4 / 3) * PI * r ** 3;
    return q(`Volume, arrondi au cm³, d'une boule de ${d ? `diamètre $${2 * r}$` : `rayon $${r}$`} cm :`, arrondie(v, 0), "boule", `${d ? `Le rayon est $${r}$ cm. ` : ""}$\\dfrac{4}{3} \\times \\pi \\times ${r}^3 \\approx ${arrondi(v, 0)}$ cm³.`);
  },
  () => {
    const r = entier(2, 12);
    return q(`Une sphère a pour rayon $${r}$ cm. Quelle est la longueur du diamètre d'un de ses grands cercles, en cm ?`, valeur(2 * r), "sphere", `Un grand cercle a le même centre et le même rayon que la sphère : son diamètre est $2 \\times ${r} = ${2 * r}$ cm.`);
  },
  () => {
    const R = entier(4, 9), d = R + choix([-2, -1, 0, 1, 2]);
    return q(`$O$ est le centre d'une boule de rayon $${R}$ cm et $OM = ${d}$ cm. Le point $M$ est :`, qcm(["à l'intérieur de la sphère", "sur la sphère", "à l'extérieur de la boule"], d < R ? 0 : d === R ? 1 : 2), "sphere", `On compare $OM = ${d}$ au rayon $${R}$.`);
  },
  () => {
    const [s, b, c, f1, f2] = choix([
      ["un pavé droit par un plan parallèle à une face", "un rectangle", "La section est un rectangle de mêmes dimensions que cette face.", "un triangle", "un cercle"],
      ["un cylindre de révolution par un plan parallèle à son axe", "un rectangle", "Un de ses côtés est la hauteur du cylindre.", "un disque", "un triangle"],
      ["un cylindre de révolution par un plan perpendiculaire à son axe", "un disque", "C'est un disque de même rayon que la base.", "un rectangle", "un triangle"],
      ["une boule par un plan qui la traverse", "un disque", "Toute section d'une boule est un disque.", "un rectangle", "une sphère"],
      ["une sphère par un plan qui la traverse", "un cercle", "Toute section d'une sphère (surface creuse) est un cercle.", "un rectangle", "une boule"],
      ["un cube par un plan parallèle à une face", "un carré", "La section est un carré de même côté que le cube.", "un triangle", "un disque"],
    ]);
    return q(`On coupe ${s}. La section est :`, qcmMelange(b, f1, f2), "section", c);
  },
  () => {
    const [d, r, R] = choix(TRI);
    return q(`On coupe une boule de rayon $${R}$ cm par un plan situé à $${d}$ cm de son centre. Quel est le rayon de la section, en cm ?`, valeur(r), "rayon", `Pythagore : $r^2 = ${R}^2 - ${d}^2 = ${r * r}$, donc $r = ${r}$ cm.`);
  },
  () => {
    const k = choix([2, 3, 4, 5, 10]), t = choix([0, 1, 2]);
    return q(`On agrandit un solide : toutes ses longueurs sont multipliées par $${k}$. Par combien ${["ses aires sont-elles multipliées", "son volume est-il multiplié", "ses angles sont-ils multipliés"][t]} ?`, valeur([k * k, k ** 3, 1][t]), "agrandir", ["Les aires sont multipliées par $k^2$ : $" + k + "^2 = " + k * k + "$.", "Les volumes sont multipliés par $k^3$ : $" + k + "^3 = " + k ** 3 + "$.", "Un agrandissement conserve les angles : ils sont multipliés par $1$."][t]);
  },
  () => {
    const v = choix([entier(2, 9), entier(11, 95) / 10]), t = choix([0, 1, 2]);
    return q([`Convertir $${nb(v)}$ L en cm³.`, `Convertir $${nb(v)}$ m³ en L.`, `Convertir $${nb(v * 100)}$ cm³ en L.`][t], valeur([v * 1000, v * 1000, v / 10][t]), "volumes", ["$1$ L $= 1$ dm³ $= 1\\,000$ cm³.", "$1$ m³ $= 1\\,000$ dm³ $= 1\\,000$ L.", "$1\\,000$ cm³ $= 1$ L."][t]);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Une sphère et une boule de même centre et de même rayon désignent le même objet.", false, "La sphère est la surface ; la boule est le solide plein.", "sphere"],
      ["Le volume d'un cône est le tiers du volume du cylindre de même base et de même hauteur.", true, "$\\dfrac{1}{3}\\pi r^2 h$ et $\\pi r^2 h$.", "volumes"],
      ["Si on double le rayon d'une boule, son volume est doublé.", false, "Il est multiplié par $2^3 = 8$.", "agrandir"],
      ["L'équateur est un grand cercle de la Terre (assimilée à une sphère).", true, "Il a pour centre le centre de la Terre.", "sphere"],
      ["Les faces latérales d'une pyramide sont des triangles.", true, "Elles ont toutes le sommet de la pyramide en commun.", "volumes"],
      ["Plus le plan de coupe est loin du centre d'une boule, plus la section est grande.", false, "Le rayon de la section diminue quand la distance au centre augmente.", "rayon"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Le ballon", () => {
    const r = choix([9, 10, 11, 12]), v = (4 / 3) * PI * r ** 3;
    return [`Un ballon est assimilé à une boule de $${2 * r}$ cm de diamètre.`, [
      q("Quel est son rayon, en cm ?", valeur(r), "sphere", `$${2 * r} \\div 2 = ${r}$ cm.`),
      q("Quel est son volume, arrondi au cm³ ?", arrondie(v, 0), "boule", `$\\dfrac{4}{3} \\times \\pi \\times ${r}^3 \\approx ${arrondi(v, 0)}$ cm³.`),
      q("Quel est ce volume en litres, arrondi au dixième ?", arrondie(v / 1000, 1), "volumes", `On divise par $1\\,000$ : environ $${arrondi(v / 1000, 1)}$ L.`),
    ]];
  }),
  exo(1, "Une pyramide à base carrée", () => {
    const c = 3 * entier(2, 6), h = entier(4, 15);
    return [`Une pyramide régulière a pour base un carré de $${c}$ cm de côté. Sa hauteur mesure $${h}$ cm.`, [
      q("Aire de la base, en cm² :", valeur(c * c), "volumes", `$${c} \\times ${c} = ${c * c}$.`),
      q("Volume de la pyramide, en cm³ :", valeur((c * c * h) / 3), "volumes", `$\\dfrac{1}{3} \\times ${c * c} \\times ${h} = ${(c * c * h) / 3}$.`),
      q("Combien de faces a cette pyramide, base comprise ?", valeur(5), "volumes", "Une base carrée et $4$ faces latérales triangulaires."),
    ]];
  }),
  exo(2, "Section d'une boule", () => {
    const [d, r, R] = choix(TRI);
    return [`On coupe une boule de centre $O$ et de rayon $${R}$ cm par un plan. $H$ est le centre de la section, $OH = ${d}$ cm et $M$ est un point du bord de la section.${coupe(R, d)}`, [
      q("Quelle est la nature de la section ?", qcmMelange("un disque", "un rectangle", "un triangle"), "section", "Toute section d'une boule par un plan qui la traverse est un disque."),
      q("Calculer $HM$, en cm.", valeur(r), "rayon", `$OHM$ est rectangle en $H$ : $HM^2 = ${R}^2 - ${d}^2 = ${R * R} - ${d * d} = ${r * r}$, donc $HM = ${r}$ cm.`),
      q("Aire exacte de la section, en cm² (avec $\\pi$) :", enPi(r * r), "rayon", `$\\pi \\times ${r}^2 = ${r * r}\\pi$ cm².`),
    ]];
  }),
  exo(2, "Sections d'un cylindre", () => {
    const r = entier(3, 8), h = entier(9, 20);
    return [`Un cylindre de révolution a pour rayon $${r}$ cm et pour hauteur $${h}$ cm.`, [
      q("On le coupe par un plan perpendiculaire à son axe. Quel est le rayon de la section, en cm ?", valeur(r), "section", "La section est un disque de même rayon que la base."),
      q("On le coupe par un plan qui contient son axe. Quelle est la nature de la section ?", qcmMelange("un rectangle", "un disque", "un triangle"), "section", "Un plan parallèle à l'axe donne un rectangle."),
      q("Quelle est l'aire de cette dernière section, en cm² ?", valeur(2 * r * h), "section", `C'est un rectangle de côtés $${2 * r}$ cm (le diamètre) et $${h}$ cm : $${2 * r * h}$ cm².`),
    ]];
  }),
  exo(3, "Le silo", () => {
    const r = entier(2, 5), h = entier(5, 10), k = 3 * entier(1, 2), a = r * r * h, b = (r * r * k) / 3, v = (a + b) * PI;
    return [`Un silo à grains est formé d'un cylindre de rayon $${r}$ m et de hauteur $${h}$ m, surmonté d'un cône de même rayon et de hauteur $${k}$ m.`, [
      q("Volume exact du cylindre, en m³ (avec $\\pi$) :", enPi(a), "volumes", `$\\pi \\times ${r}^2 \\times ${h} = ${a}\\pi$.`),
      q("Volume exact du cône, en m³ (avec $\\pi$) :", enPi(b), "volumes", `$\\dfrac{1}{3} \\times \\pi \\times ${r}^2 \\times ${k} = ${b === 1 ? "" : b}\\pi$.`),
      q("Volume total du silo, arrondi au m³ :", arrondie(v, 0), "compose", `$${a}\\pi + ${b}\\pi = ${a + b}\\pi \\approx ${arrondi(v, 0)}$ m³.`),
    ]];
  }),
  exo(3, "Cornet de glace", () => {
    const r = choix([3, 6]), h = choix([9, 12, 15]), c = (r * r * h) / 3, d = (2 * r ** 3) / 3;
    return [`Un cornet a la forme d'un cône de rayon $${r}$ cm et de hauteur $${h}$ cm. Il est rempli de glace et surmonté d'une demi-boule de glace de même rayon.`, [
      q("Volume exact de glace dans le cône, en cm³ (avec $\\pi$) :", enPi(c), "volumes", `$\\dfrac{1}{3} \\times \\pi \\times ${r}^2 \\times ${h} = ${c}\\pi$.`),
      q("Volume exact de la demi-boule, en cm³ (avec $\\pi$) :", enPi(d), "boule", `$\\dfrac{1}{2} \\times \\dfrac{4}{3} \\times \\pi \\times ${r}^3 = ${d}\\pi$.`),
      q("Volume total de glace, arrondi au cm³ :", arrondie((c + d) * PI, 0), "compose", `$${c + d}\\pi \\approx ${arrondi((c + d) * PI, 0)}$ cm³.`),
    ]];
  }),
  exo(4, "La pyramide coupée", () => {
    const k = choix([2, 3]), B = 9 * entier(4, 12) * k * k, H = 3 * k * entier(1, 3), V = (B * H) / 3, v = V / k ** 3;
    return [`Une pyramide a une base d'aire $${B}$ cm² et une hauteur de $${H}$ cm. On la coupe par un plan parallèle à la base, à $${H / k}$ cm du sommet. La petite pyramide obtenue est une réduction de la grande.`, [
      q("Volume de la grande pyramide, en cm³ :", valeur(V), "volumes", `$\\dfrac{1}{3} \\times ${B} \\times ${H} = ${V}$.`),
      q("Quel est le rapport de réduction ?", fraction(1, k), "agrandir", `$\\dfrac{${H / k}}{${H}} = \\dfrac{1}{${k}}$.`),
      q("Aire de la section, en cm² :", valeur(B / k ** 2), "agrandir", `Les aires sont multipliées par $\\left(\\dfrac{1}{${k}}\\right)^2$ : $${B} \\div ${k * k} = ${B / k ** 2}$.`),
      q("Volume de la petite pyramide, en cm³ (valeur exacte) :", fraction(V, k ** 3), "agrandir", `Les volumes sont multipliés par $\\left(\\dfrac{1}{${k}}\\right)^3$ : $${V} \\div ${k ** 3} = ${texFrac(V, k ** 3)}$.`),
    ]];
  }),
  exo(4, "Trois balles dans une boîte", () => {
    const r = entier(3, 6), V = 6 * r ** 3, B = 4 * r ** 3;
    return [`Trois balles de rayon $${r}$ cm sont rangées l'une sur l'autre dans une boîte cylindrique qui les contient exactement.`, [
      q("Quelle est la hauteur de la boîte, en cm ?", valeur(6 * r), "compose", `Trois diamètres : $3 \\times ${2 * r} = ${6 * r}$ cm.`),
      q("Volume exact de la boîte, en cm³ (avec $\\pi$) :", enPi(V), "volumes", `$\\pi \\times ${r}^2 \\times ${6 * r} = ${V}\\pi$.`),
      q("Volume exact des trois balles, en cm³ (avec $\\pi$) :", enPi(B), "boule", `$3 \\times \\dfrac{4}{3} \\times \\pi \\times ${r}^3 = ${B}\\pi$.`),
      q("Quelle fraction du volume de la boîte les balles occupent-elles ?", fraction(2, 3), "compose", `$\\dfrac{${B}\\pi}{${V}\\pi} = \\dfrac{2}{3}$, quel que soit le rayon : c'est le résultat d'Archimède.`),
    ]];
  }),
  exo(5, "Retrouver un rayon", () => {
    const r = entier(2, 6), n = choix([8, 27, 64]), c = Math.cbrt(n);
    return [`On fond une bille en métal de rayon $${r * c}$ cm pour fabriquer des billes identiques de rayon $${r}$ cm.`, [
      q("Par combien le rayon a-t-il été divisé ?", valeur(c), "agrandir", `$${r * c} \\div ${r} = ${c}$.`),
      q("Combien de petites billes peut-on fabriquer ?", valeur(n), "agrandir", `Les volumes sont divisés par $${c}^3 = ${n}$.`),
      q(`Une autre boule a pour volume $${texFrac(4 * r ** 3, 3)}\\pi$ cm³. Quel est son rayon, en cm ?`, valeur(r), "boule", `$\\dfrac{4}{3} r^3 = ${texFrac(4 * r ** 3, 3)}$ donne $r^3 = ${r ** 3}$, donc $r = ${r}$.`),
    ]];
  }),
  exo(5, "Un parallèle terrestre", () => {
    const L = choix([30, 45, 49, 60]), r = 6370 * Math.cos((L * PI) / 180), r0 = Math.round(r);
    return [`La Terre est assimilée à une sphère de centre $O$ et de rayon $6\\,370$ km. Un parallèle est la section de la sphère par un plan situé à $${Math.round(6370 * Math.sin((L * PI) / 180))}$ km du centre.`, [
      q("Quelle est la nature d'un parallèle ?", qcmMelange("un cercle", "un disque", "un rectangle"), "section", "La section d'une sphère est un cercle."),
      q("Rayon de ce parallèle, arrondi à la dizaine de km :", { ...valeur(Math.round(r0 / 10) * 10), tol: 6 / r0 }, "rayon", `$\\sqrt{6\\,370^2 - ${Math.round(6370 * Math.sin((L * PI) / 180))}^2} \\approx ${r0}$, soit environ $${Math.round(r0 / 10) * 10}$ km.`),
      q("L'équateur, dont le plan passe par $O$, est :", qcmMelange("un grand cercle", "un cercle de rayon plus petit que celui de la Terre", "une boule"), "sphere", "Son centre est celui de la Terre et son rayon est $6\\,370$ km."),
      q("Longueur de l'équateur, arrondie au km :", arrondie(2 * PI * 6370, 0), "sphere", `$2 \\times \\pi \\times 6\\,370 \\approx ${Math.round(2 * PI * 6370)}$ km.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
