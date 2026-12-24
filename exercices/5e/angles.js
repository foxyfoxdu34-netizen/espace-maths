// Banque d'exercices interactifs : Cinquième, Angles.
import { entier, choix, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, deuxDroites, schema, COULEURS } from "../college-maths.js";

const competences = {
  vocabulaire: comp("Vocabulaire des angles", "1. Vocabulaire des angles"),
  paires: comp("Paires d'angles", "2. Paires d'angles"),
  positions: fiche("Reconnaître des angles alternes internes ou correspondants", "Reconnaître des angles alternes internes ou correspondants"),
  calculer: fiche("Calculer un angle avec des droites parallèles", "Calculer un angle avec des droites parallèles"),
  paralleles: fiche("Démontrer que deux droites sont parallèles", "Démontrer que deux droites sont parallèles"),
};
const deg = (x) => `${x}^\\circ`, inclinaison = () => choix([entier(40, 78), entier(102, 140)]);
// Mesure de l'angle du secteur i quand la sécante est inclinée de a degrés et les droites sont parallèles
const mes = (a, i) => (i % 2 ? 180 - a : a);
// Position relative des secteurs p (en E) et r (en F)
const nature = (p, r) => (p === r ? "correspondants" : (p === 2 && r === 0) || (p === 3 && r === 1) ? "alternes internes" : "autre");
const croix = (a, marques) => { const t = (a * Math.PI) / 180, x = 85 * Math.cos(t), y = 85 * Math.sin(t), d = 13 / Math.cos(t / 2); return schema({ points: { A: [15, 90], B: [205, 90], C: [110 + x, 90 - y], D: [110 - x, 90 + y], O: [110, 90] }, segments: ["AB", "CD"], arcs: marques, places: { O: [d * Math.sin(t / 2), d * Math.cos(t / 2)] }, alt: "Deux droites sécantes en O" }); };

const automatismes = [
  () => { const [m, r] = choix([[() => entier(5, 85), 0], [() => 90, 1], [() => entier(95, 175), 2], [() => 180, 3]]), x = m(); return q(`Un angle de $${deg(x)}$ est un angle :`, qcm(["aigu", "droit", "obtus", "plat"], r), "vocabulaire", "Aigu : moins de $90^\\circ$ ; droit : $90^\\circ$ ; obtus : entre $90^\\circ$ et $180^\\circ$ ; plat : $180^\\circ$."); },
  () => { const x = entier(12, 168); return q(`Deux angles sont supplémentaires et l'un mesure $${deg(x)}$. Combien mesure l'autre, en degrés ?`, valeur(180 - x), "paires", `$180 - ${x} = ${180 - x}$.`); },
  () => { const x = entier(8, 82); return q(`Deux angles sont complémentaires et l'un mesure $${deg(x)}$. Combien mesure l'autre, en degrés ?`, valeur(90 - x), "paires", `$90 - ${x} = ${90 - x}$.`); },
  () => { const x = entier(10, 85), t = choix([true, false]); return t ? q(`La bissectrice d'un angle le partage en deux angles de $${deg(x)}$. Combien mesure l'angle de départ, en degrés ?`, valeur(2 * x), "vocabulaire", `$2 \\times ${x} = ${2 * x}$.`) : q(`Un angle de $${deg(2 * x)}$ est partagé par sa bissectrice. Combien mesure chaque moitié, en degrés ?`, valeur(x), "vocabulaire", `$${2 * x} \\div 2 = ${x}$.`); },
  () => { const a = inclinaison(), o = choix([true, false]); return q(`Combien mesure l'angle marqué $x$, en degrés ?${croix(a, [["B", "O", "C", `${a}°`], o ? ["A", "O", "D", "x"] : ["C", "O", "A", "x"]])}`, valeur(o ? a : 180 - a), "paires", o ? "Deux angles opposés par le sommet ont la même mesure." : `Les deux angles forment un angle plat : $180 - ${a} = ${180 - a}$.`); },
  () => {
    const [p, r] = choix([[2, 0], [3, 1], [0, 0], [1, 1], [2, 2], [3, 3]]), n = nature(p, r);
    return q(`Comment appelle-t-on les deux angles marqués ?${deuxDroites({ angle: inclinaison(), ecart: choix([-7, 7]), marques: [["E" + p, "a"], ["F" + r, "b"]] })}`, qcmMelange(`angles ${n}`, ...["angles alternes internes", "angles correspondants", "angles opposés par le sommet"].filter((x) => x !== "angles " + n)), "positions", n === "correspondants" ? "Ils sont du même côté de la sécante et occupent la même position à chaque intersection." : "Ils sont entre les deux droites et de part et d'autre de la sécante.");
  },
  () => {
    const a = inclinaison(), [p, r] = choix([[2, 0], [3, 1], [0, 0], [1, 1], [2, 2], [3, 3]]), m = mes(a, p);
    return q(`Les droites $(d)$ et $(d')$ sont parallèles. Combien mesure l'angle marqué $x$, en degrés ?${deuxDroites({ angle: a, marques: [["E" + p, `${m}°`], ["F" + r, "x", COULEURS.vert]] })}`, valeur(m), "calculer", `Ces angles sont ${nature(p, r)} et les droites sont parallèles : ils ont la même mesure.`);
  },
  () => {
    const m = entier(30, 150), e = choix([0, 0, 1, -1, 2]), n = choix(["alternes internes", "correspondants"]);
    return q(`Deux droites coupées par une sécante forment deux angles ${n} de $${deg(m)}$ et $${deg(m + e)}$. Ces droites sont-elles parallèles ?`, ouiNon(e === 0), "paralleles", e ? "Les mesures sont différentes : les droites ne sont pas parallèles." : "Les mesures sont égales : les droites sont parallèles.");
  },
  () => { const s = choix(["ABC", "EFG", "MNP", "RST"]); return q(`Quel est le sommet de l'angle $\\widehat{${s}}$ ?`, qcm([...s].map((x) => `$${x}$`), 1), "vocabulaire", "C'est la lettre du milieu."); },
  () => { const n = choix([2, 3, 4, 5, 6, 9, 10]); return q(`On partage un angle plat en $${n}$ angles égaux. Combien mesure chacun, en degrés ?`, valeur(180 / n), "vocabulaire", `$180 \\div ${n} = ${180 / n}$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Deux angles opposés par le sommet ont toujours la même mesure.", true, "Ils complètent le même angle pour former un angle plat.", "paires"],
      ["Deux angles alternes internes ont toujours la même mesure.", false, "Seulement si les deux droites sont parallèles.", "positions"],
      ["Deux angles aigus peuvent être supplémentaires.", false, "Leur somme est inférieure à $180^\\circ$.", "paires"],
      ["Si deux angles correspondants sont égaux, les droites sont parallèles.", true, "C'est la propriété réciproque.", "paralleles"],
      ["Une équerre peut avoir des angles de $30^\\circ$, $60^\\circ$ et $90^\\circ$.", true, "L'autre modèle a des angles de $45^\\circ$, $45^\\circ$ et $90^\\circ$.", "vocabulaire"],
      ["Deux angles adjacents ont toujours la même mesure.", false, "Ils ont seulement le même sommet et un côté commun.", "paires"],
      ["Pour prouver que deux droites sont parallèles, il suffit de regarder le dessin.", false, "Un dessin n'est pas une preuve : il faut une propriété.", "paralleles"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Deux droites sécantes", () => {
    const a = inclinaison();
    return [`Deux droites se coupent en $O$ et $\\widehat{BOC} = ${deg(a)}$.${croix(a, [["B", "O", "C", `${a}°`]])}`, [
      q("Combien mesure $\\widehat{AOD}$, en degrés ?", valeur(a), "paires", "Il est opposé par le sommet à $\\widehat{BOC}$."),
      q("Combien mesure $\\widehat{AOC}$, en degrés ?", valeur(180 - a), "paires", `Angle plat : $180 - ${a} = ${180 - a}$.`),
      q("Combien mesure $\\widehat{BOD}$, en degrés ?", valeur(180 - a), "paires", "Il est opposé par le sommet à $\\widehat{AOC}$."),
    ]];
  }),
  exo(1, "Compléter un angle", () => {
    const x = entier(15, 75), y = entier(95, 165), z = 2 * entier(15, 80);
    return ["Répondre en degrés.", [
      q(`Complémentaire d'un angle de $${deg(x)}$ :`, valeur(90 - x), "paires", `$90 - ${x} = ${90 - x}$.`),
      q(`Supplémentaire d'un angle de $${deg(y)}$ :`, valeur(180 - y), "paires", `$180 - ${y} = ${180 - y}$.`),
      q(`Moitié d'un angle de $${deg(z)}$ partagé par sa bissectrice :`, valeur(z / 2), "vocabulaire", `$${z} \\div 2 = ${z / 2}$.`),
    ]];
  }),
  exo(2, "Reconnaître les positions", () => {
    const o = ["l'angle $4$", "l'angle $5$", "l'angle $6$"];
    return [`Observer les angles numérotés.${deuxDroites({ angle: choix([60, 65, 70]), ecart: choix([-6, 6]), marques: [["E0", "1"], ["E2", "2"], ["E3", "3"], ["F0", "4"], ["F1", "5"], ["F2", "6"]] })}`, [
      q("Quel angle est alterne interne avec l'angle $2$ ?", qcm(o, 0), "positions", "Ils sont entre les droites, de part et d'autre de la sécante."),
      q("Quel angle est alterne interne avec l'angle $3$ ?", qcm(o, 1), "positions", "Ils sont entre les droites, de part et d'autre de la sécante."),
      q("Quel angle est correspondant de l'angle $2$ ?", qcm(o, 2), "positions", "Ils sont tous les deux en bas à gauche de leur intersection."),
      q("Comment s'appellent les angles $1$ et $2$ ?", qcmMelange("opposés par le sommet", "alternes internes", "correspondants"), "paires", "Ils ont le même sommet et leurs côtés sont dans le prolongement l'un de l'autre."),
    ]];
  }),
  exo(2, "Calculer avec des parallèles", () => {
    const a = inclinaison(), p = choix([2, 3]), m = mes(a, p), r = p - 2, s = 1 - r;
    return [`Les droites $(d)$ et $(d')$ sont parallèles.${deuxDroites({ angle: a, marques: [["E" + p, `${m}°`], ["F" + r, "a", COULEURS.vert], ["F" + s, "b", COULEURS.vert], ["F" + p, "c", COULEURS.vert]] })}`, [
      q("Combien mesure l'angle $a$, en degrés ?", valeur(m), "calculer", "Il est alterne interne avec l'angle donné."),
      q("Combien mesure l'angle $b$, en degrés ?", valeur(180 - m), "paires", `$a$ et $b$ forment un angle plat : $180 - ${m} = ${180 - m}$.`),
      q("Combien mesure l'angle $c$, en degrés ?", valeur(m), "calculer", "Il est correspondant de l'angle donné, et opposé par le sommet à $a$."),
    ]];
  }),
  exo(3, "Parallèles ou non ?", () => {
    const a = entier(40, 75), e = choix([0, 0, 1, 2]);
    return [`Une sécante coupe $(d)$ et $(d')$. En bas à gauche de la première intersection, l'angle mesure $${deg(a)}$. En haut à gauche de la seconde, l'angle $b$ mesure $${deg(180 - a - e)}$.${deuxDroites({ angle: a, ecart: -e, marques: [["E2", `${a}°`], ["F1", "b"], ["F0", "c", COULEURS.vert]] })}`, [
      q("Combien mesure l'angle $c$, en degrés ?", valeur(a + e), "paires", `$180 - ${180 - a - e} = ${a + e}$.`),
      q(`L'angle $c$ et l'angle de $${deg(a)}$ sont :`, qcmMelange("alternes internes", "correspondants", "opposés par le sommet"), "positions", "Ils sont entre les droites, de part et d'autre de la sécante."),
      q("Les droites $(d)$ et $(d')$ sont-elles parallèles ?", ouiNon(e === 0), "paralleles", e ? `$${a + e} \\neq ${a}$ : elles ne sont pas parallèles.` : "Les angles alternes internes sont égaux : elles sont parallèles."),
    ]];
  }),
  exo(3, "Dans un parallélogramme", () => {
    const m = entier(95, 140);
    return [`$ABCD$ est un parallélogramme et $\\widehat{ABC} = ${deg(m)}$. On prolonge $[AB]$ au-delà de $B$ jusqu'à un point $E$.${schema({ points: { A: [0, 100], B: [150, 100], C: [195, 0], D: [45, 0], E: [240, 100] }, segments: ["AE", "BC", "CD", "DA"], arcs: [["A", "B", "C", `${m}°`]], alt: "Parallélogramme ABCD et point E sur le prolongement de [AB]" })}`, [
      q("Combien mesure $\\widehat{CBE}$, en degrés ?", valeur(180 - m), "paires", `Angle plat : $180 - ${m} = ${180 - m}$.`),
      q("Les angles $\\widehat{CBE}$ et $\\widehat{BCD}$ sont :", qcmMelange("alternes internes", "correspondants", "adjacents"), "positions", "Les droites $(AB)$ et $(CD)$ sont coupées par la sécante $(BC)$."),
      q("Combien mesure $\\widehat{BCD}$, en degrés ?", valeur(180 - m), "calculer", "$(AB)$ et $(CD)$ sont parallèles : les angles alternes internes sont égaux."),
      q("Combien mesure $\\widehat{BAD}$, en degrés ?", valeur(180 - m), "calculer", "$\\widehat{BAD}$ et $\\widehat{CBE}$ sont correspondants pour les parallèles $(AD)$ et $(BC)$."),
    ]];
  }),
  exo(3, "Angles et équation", () => {
    const k = entier(2, 5), x = entier(12, 30), m = k * x;
    return [`Deux droites parallèles sont coupées par une sécante. Un angle mesure $${k}x$ degrés et son angle correspondant mesure $${deg(m)}$.`, [
      q("Combien vaut $x$ ?", valeur(x), "calculer", `$${k}x = ${m}$, donc $x = ${m} \\div ${k} = ${x}$.`),
      q("Combien mesure l'angle alterne interne ou opposé par le sommet à l'un de ces angles, en degrés ?", valeur(m), "calculer", `Il a aussi pour mesure $${deg(m)}$.`),
      q("Quelle est l'autre mesure d'angle que l'on trouve sur la figure, en degrés ?", valeur(180 - m), "paires", `$180 - ${m} = ${180 - m}$.`),
    ]];
  }),
  exo(4, "Deux bissectrices", () => {
    const a = 2 * entier(15, 70);
    return [`$A$, $O$ et $B$ sont alignés dans cet ordre et $\\widehat{AOC} = ${deg(a)}$. $[OM)$ est la bissectrice de $\\widehat{AOC}$ et $[ON)$ celle de $\\widehat{COB}$.`, [
      q("Combien mesure $\\widehat{COM}$, en degrés ?", valeur(a / 2), "vocabulaire", `$${a} \\div 2 = ${a / 2}$.`),
      q("Combien mesure $\\widehat{COB}$, en degrés ?", valeur(180 - a), "paires", `$180 - ${a} = ${180 - a}$.`),
      q("Combien mesure $\\widehat{MON}$, en degrés ?", valeur(90), "vocabulaire", `$${a / 2} + ${(180 - a) / 2} = 90$.`),
      q("Si l'on change la mesure de $\\widehat{AOC}$, l'angle $\\widehat{MON}$ :", qcmMelange("ne change pas", "augmente aussi", "diminue"), "vocabulaire", "C'est toujours la moitié d'un angle plat."),
    ]];
  }),
  exo(4, "Une ligne brisée entre deux parallèles", () => {
    const a = entier(25, 60), b = entier(25, 60);
    return [`$(AB)$ et $(CD)$ sont parallèles. $M$ est un point situé entre ces droites, avec $\\widehat{BAM} = ${deg(a)}$ et $\\widehat{MCD} = ${deg(b)}$. On trace la demi-droite $[MN)$ parallèle aux deux droites, dirigée vers la gauche.${schema({ points: { A: [150, 0], B: [260, 0], C: [150, 150], D: [260, 150], M: [220, 75], N: [60, 75] }, segments: ["AB", "CD", "AM", "CM", "MN"], arcs: [["B", "A", "M", `${a}°`], ["M", "C", "D", `${b}°`]], alt: "Ligne brisée AMC entre deux droites parallèles" })}`, [
      q("Combien mesure $\\widehat{AMN}$, en degrés ?", valeur(a), "calculer", "$\\widehat{BAM}$ et $\\widehat{AMN}$ sont alternes internes pour les parallèles $(AB)$ et $(MN)$."),
      q("Combien mesure $\\widehat{NMC}$, en degrés ?", valeur(b), "calculer", "$\\widehat{MCD}$ et $\\widehat{NMC}$ sont alternes internes pour les parallèles $(CD)$ et $(MN)$."),
      q("Combien mesure $\\widehat{AMC}$, en degrés ?", valeur(a + b), "calculer", `$${a} + ${b} = ${a + b}$.`),
    ]];
  }),
  exo(5, "Mesurer une planète", () => {
    const n = choix([24, 30, 36, 40, 45, 60]), a = 360 / n, d = 100 * entier(3, 12);
    return [`Sur une planète, deux villes $A$ et $S$ sont distantes de $${d}$ km. Quand l'étoile est à la verticale de $S$, ses rayons font un angle de $${deg(a)}$ avec la verticale de $A$. Les rayons sont parallèles et les verticales se coupent au centre $T$.`, [
      q("Combien mesure l'angle $\\widehat{ATS}$, en degrés ?", valeur(a), "calculer", "Les rayons et la droite $(TS)$ sont parallèles, coupés par $(TA)$ : les angles sont alternes internes (ou correspondants)."),
      q("Combien de fois cet angle est-il contenu dans un tour complet ?", valeur(n), "vocabulaire", `$360 \\div ${a} = ${n}$.`),
      q("Quel est le tour de la planète, en km ?", valeur(n * d), "calculer", `$${n} \\times ${d} = ${n * d}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
