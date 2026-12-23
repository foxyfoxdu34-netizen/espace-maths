// Banque d'exercices interactifs : Quatrième, Proportionnalité.
import { entier, choix, nb, pgcd, valeur, fraction, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, tableau } from "../college-maths.js";

const competences = {
  reconnaitre: comp("Reconnaître une situation de proportionnalité", "1. Reconnaître une situation de proportionnalité"),
  quatrieme: fiche("Calculer une quatrième proportionnelle", "Calculer une quatrième proportionnelle"),
  vitesse: fiche("Calculer avec une vitesse", "Calculer avec une vitesse"),
  quotient: comp("Grandeurs quotients", "3. Grandeurs quotients"),
  ratio: fiche("Partager selon un ratio", "Partager selon un ratio"),
  pourcentage: comp("Pourcentages", "5. Pourcentages"),
  multiplicateur: fiche("Appliquer une hausse ou une baisse en pourcentage", "Appliquer une hausse ou une baisse en pourcentage"),
};
const d2 = (x) => Math.round(x * 100) / 100;
const premiers = (a, b) => pgcd(a, b) === 1;

const automatismes = [
  () => {
    const k = entier(2, 9), a = entier(2, 6), b = a + entier(1, 4), c = b + entier(1, 5), ok = choix([true, false]), d = k * c + (ok ? 0 : choix([-1, 1, 2]));
    return q(`Ce tableau est-il un tableau de proportionnalité ?${tableau([a, b, c].map((x) => `$${x}$`), [k * a, k * b, d].map((x) => `$${x}$`))}`, ouiNon(ok), "reconnaitre", `$${k * a} \\div ${a} = ${k}$ et $${k * b} \\div ${b} = ${k}$. On calcule aussi $${d} \\div ${c}$ : ${ok ? `on trouve $${k}$, les quotients sont égaux.` : `ce n'est pas $${k}$, car $${c} \\times ${k} = ${c * k}$.`}`);
  },
  () => {
    let a, b, k; do { a = entier(2, 9); b = entier(2, 12); k = entier(3, 9); } while (a === b);
    return q(`Calculer la quatrième proportionnelle $x$.${tableau([`$${a}$`, `$${b}$`], [`$${a * k}$`, "$x$"])}`, valeur(b * k), "quatrieme", `$x = \\dfrac{${b} \\times ${a * k}}{${a}} = ${b * k}$.`);
  },
  () => {
    const p = choix([1.2, 1.5, 2.4, 2.5, 3.2]), n = choix([2, 4, 5]), m = choix([3, 6, 7, 8]);
    return q(`$${n}$ kg de pommes coûtent $${nb(d2(n * p))}$ €. Combien coûtent $${m}$ kg, en euros ?`, valeur(d2(m * p)), "quatrieme", `$1$ kg coûte $${nb(d2(n * p))} \\div ${n} = ${nb(p)}$ €, donc $${m}$ kg coûtent $${m} \\times ${nb(p)} = ${nb(d2(m * p))}$ €.`);
  },
  () => {
    const v = 10 * entier(4, 13), t = entier(2, 6), g = choix([0, 1, 2]);
    return q([`On parcourt $${v * t}$ km en $${t}$ h. Quelle est la vitesse moyenne, en km/h ?`, `On roule à $${v}$ km/h pendant $${t}$ h. Quelle distance parcourt-on, en km ?`, `Combien d'heures faut-il pour parcourir $${v * t}$ km à $${v}$ km/h ?`][g], valeur([v, v * t, t][g]), "vitesse", [`$${v * t} \\div ${t} = ${v}$ km/h.`, `$${v} \\times ${t} = ${v * t}$ km.`, `$${v * t} \\div ${v} = ${t}$ h.`][g]);
  },
  () => { const [m, h, t] = choix([[15, 0.25, "quart d'heure"], [30, 0.5, "demi-heure"], [45, 0.75, "trois quarts d'heure"], [12, 0.2, "cinquième d'heure"], [6, 0.1, "dixième d'heure"]]); return q(`Convertir $${m}$ min en heure (nombre décimal).`, valeur(h), "vitesse", `$${m} \\div 60 = ${nb(h)}$ h (${t}).`); },
  () => { const v = 5 * entier(1, 8), t = choix([true, false]); return t ? q(`Convertir $${v}$ m/s en km/h.`, valeur(d2(v * 3.6)), "vitesse", `En $1$ h, soit $3\\,600$ s, on parcourt $${v} \\times 3\\,600 = ${v * 3600}$ m, soit $${nb(d2(v * 3.6))}$ km.`) : q(`Convertir $${nb(d2(v * 3.6))}$ km/h en m/s.`, valeur(v), "vitesse", `$${nb(d2(v * 3.6))} \\times 1\\,000 \\div 3\\,600 = ${v}$ m/s.`); },
  () => {
    let a, b; do { a = entier(1, 7); b = entier(2, 7); } while (!premiers(a, b) || a === b);
    const k = entier(3, 12), g = choix([true, false]);
    return q(`On partage $${(a + b) * k}$ € selon le ratio $${a} : ${b}$. Quelle est la ${g ? "première" : "seconde"} part, en euros ?`, valeur((g ? a : b) * k), "ratio", `$${a} + ${b} = ${a + b}$ parts, et $${(a + b) * k} \\div ${a + b} = ${k}$ € par part. $${g ? a : b} \\times ${k} = ${(g ? a : b) * k}$ €.`);
  },
  () => {
    let a, b; do { a = entier(2, 7); b = entier(2, 7); } while (!premiers(a, b));
    const k = entier(3, 9);
    return q(`Deux nombres $x$ et $y$ sont dans le ratio $${a} : ${b}$, et $x = ${a * k}$. Que vaut $y$ ?`, valeur(b * k), "ratio", `$\\dfrac{x}{${a}} = \\dfrac{y}{${b}} = ${k}$, donc $y = ${b} \\times ${k} = ${b * k}$.`);
  },
  () => { const p = choix([5, 10, 15, 20, 25, 30, 40, 75]), N = 20 * entier(2, 20); return q(`Calculer $${p}$ % de $${N}$.`, valeur((p * N) / 100), "pourcentage", `$\\dfrac{${p}}{100} \\times ${N} = ${(p * N) / 100}$.`); },
  () => { const N = choix([20, 25, 40, 50, 80, 200]), e = choix([5, 10, 15, 20, 30, 35, 45, 60]) * N / 100; return q(`Quel pourcentage de $${N}$ représente $${nb(e)}$ ? (Écrire seulement le nombre.)`, valeur((100 * e) / N), "pourcentage", `$\\dfrac{${nb(e)}}{${N}} \\times 100 = ${nb((100 * e) / N)}$, soit $${nb((100 * e) / N)}$ %.`); },
  () => {
    const p = choix([3, 5, 8, 10, 12, 20, 25, 30, 45]), h = choix([true, false]), c = d2(1 + (h ? p : -p) / 100);
    return choix([true, false]) ? q(`Une grandeur ${h ? "augmente" : "diminue"} de $${p}$ %. Par quel nombre est-elle multipliée ?`, valeur(c), "multiplicateur", `$1 ${h ? "+" : "-"} \\dfrac{${p}}{100} = ${nb(c)}$.`)
      : q(`Une grandeur est multipliée par $${nb(c)}$. De quel pourcentage ${h ? "augmente-t-elle" : "diminue-t-elle"} ? (Écrire seulement le nombre.)`, valeur(p), "multiplicateur", `$${nb(c)} = 1 ${h ? "+" : "-"} ${nb(p / 100)}$ : c'est une ${h ? "hausse" : "baisse"} de $${p}$ %.`);
  },
  () => { const P = 10 * entier(2, 15), p = choix([10, 20, 30, 40, 50]), h = choix([true, false]), r = d2(P * (1 + (h ? p : -p) / 100)); return q(`Un article coûte $${P}$ €. Son prix ${h ? "augmente" : "baisse"} de $${p}$ %. Quel est le nouveau prix, en euros ?`, valeur(r), "multiplicateur", `$${P} \\times ${nb(1 + (h ? p : -p) / 100)} = ${nb(r)}$ €.`); },
  () => {
    const [e, v, c, k] = choix([
      ["La taille d'une personne est proportionnelle à son âge.", false, "À $20$ ans, on ne mesure pas le double de sa taille à $10$ ans.", "reconnaitre"],
      ["Le périmètre d'un carré est proportionnel à la longueur de son côté.", true, "On multiplie toujours par $4$.", "reconnaitre"],
      ["L'aire d'un carré est proportionnelle à la longueur de son côté.", false, "Si le côté double, l'aire est multipliée par $4$.", "reconnaitre"],
      ["Une hausse de $10$ % suivie d'une baisse de $10$ % ramène au prix de départ.", false, "$1{,}1 \\times 0{,}9 = 0{,}99$ : le prix a baissé de $1$ %.", "multiplicateur"],
      ["$1$ h $30$ min est égal à $1{,}3$ h.", false, "$30$ min est une demi-heure : $1{,}5$ h.", "vitesse"],
      ["Sur un graphique, une situation de proportionnalité est représentée par des points alignés avec l'origine.", true, "C'est une propriété caractéristique.", "reconnaitre"],
      ["Le ratio $2 : 3$ signifie que la première part représente $\\dfrac{2}{3}$ du total.", false, "Elle représente $\\dfrac{2}{5}$ du total.", "ratio"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Une recette", () => {
    const n = choix([4, 6]), f = n * choix([40, 50, 60]), l = n * choix([50, 75, 100]), m = n + choix([1, 3, 4, 6]);
    return [`Pour $${n}$ personnes, une recette demande $${f}$ g de farine et $${l}$ mL de lait.`, [
      q("Masse de farine pour une personne, en g :", valeur(f / n), "quatrieme", `$${f} \\div ${n} = ${f / n}$ g.`),
      q(`Masse de farine pour $${m}$ personnes, en g :`, valeur((f / n) * m), "quatrieme", `$${m} \\times ${f / n} = ${(f / n) * m}$ g.`),
      q(`Volume de lait pour $${m}$ personnes, en mL :`, valeur((l / n) * m), "quatrieme", `$\\dfrac{${l} \\times ${m}}{${n}} = ${(l / n) * m}$ mL.`),
    ]];
  }),
  exo(1, "Les soldes", () => {
    const P = 10 * entier(3, 12), p = choix([10, 20, 30, 40]), Q = 10 * entier(3, 12), r = choix([15, 25, 35]);
    return ["Un magasin fait des remises.", [
      q(`Un manteau coûte $${P}$ €. Quel est le montant, en euros, d'une remise de $${p}$ % ?`, valeur((P * p) / 100), "pourcentage", `$${P} \\times \\dfrac{${p}}{100} = ${nb((P * p) / 100)}$ €.`),
      q("Quel est le nouveau prix du manteau, en euros ?", valeur(P - (P * p) / 100), "multiplicateur", `$${P} - ${nb((P * p) / 100)} = ${nb(P - (P * p) / 100)}$ €.`),
      q(`Un sac coûte $${Q}$ €. Il est soldé à $-${r}$ %. Nouveau prix, en euros :`, valeur(d2(Q * (1 - r / 100))), "multiplicateur", `$${Q} \\times ${nb(1 - r / 100)} = ${nb(d2(Q * (1 - r / 100)))}$ €.`),
    ]];
  }),
  exo(2, "Un trajet en deux étapes", () => {
    const v = 10 * entier(5, 9), t = entier(1, 2) + 0.5, w = 10 * entier(9, 13), u = entier(1, 2), D = v * t + w * u;
    return [`Une voiture roule $${Math.floor(t)}$ h $30$ min à $${v}$ km/h, puis $${u}$ h à $${w}$ km/h.`, [
      q("Durée de la première étape, en heures (nombre décimal) :", valeur(t), "vitesse", `$30$ min valent $0{,}5$ h : $${nb(t)}$ h.`),
      q("Distance de la première étape, en km :", valeur(v * t), "vitesse", `$${v} \\times ${nb(t)} = ${nb(v * t)}$ km.`),
      q("Distance totale, en km :", valeur(D), "vitesse", `$${nb(v * t)} + ${w * u} = ${nb(D)}$ km.`),
      q("Vitesse moyenne sur tout le trajet, en km/h, arrondie à l'unité :", arrondie(D / (t + u), 0), "vitesse", `$${nb(D)} \\div ${nb(t + u)} \\approx ${arrondi(D / (t + u), 0)}$ km/h.`),
    ]];
  }),
  exo(2, "Béton et ratio", () => {
    const k = entier(4, 15), [a, b, c] = choix([[1, 2, 3], [2, 3, 5], [1, 3, 4], [2, 5, 6]]), N = (a + b + c) * k;
    return [`Un mélange contient du ciment, du sable et du gravier dans le ratio $${a} : ${b} : ${c}$. On en prépare $${N}$ kg.`, [
      q("Masse d'une part, en kg :", valeur(k), "ratio", `$${N} \\div (${a} + ${b} + ${c}) = ${N} \\div ${a + b + c} = ${k}$ kg.`),
      q("Masse de sable, en kg :", valeur(b * k), "ratio", `$${b} \\times ${k} = ${b * k}$ kg.`),
      q("Masse de gravier, en kg :", valeur(c * k), "ratio", `$${c} \\times ${k} = ${c * k}$ kg.`),
      q("Quelle fraction du mélange le ciment représente-t-il ?", fraction(a, a + b + c), "ratio", `$${a}$ part${a > 1 ? "s" : ""} sur $${a + b + c}$.`),
    ]];
  }),
  exo(3, "Débit d'un robinet", () => {
    const d = entier(8, 15), t = entier(12, 25), V = d * t, h = entier(2, 4);
    return [`Un robinet remplit une baignoire de $${V}$ L en $${t}$ min, à débit constant.`, [
      q("Débit, en L/min :", valeur(d), "quotient", `$${V} \\div ${t} = ${d}$ L/min.`),
      q("Débit, en m³/h :", valeur((d * 60) / 1000), "quotient", `En $1$ h : $${d} \\times 60 = ${d * 60}$ L, soit $${nb((d * 60) / 1000)}$ m³.`),
      q(`Volume écoulé en $${h}$ h, en L :`, valeur(d * 60 * h), "quotient", `$${d * 60} \\times ${h} = ${d * 60 * h}$ L.`),
      q(`Durée, en min, pour écouler $${d * 45}$ L :`, valeur(45), "quotient", `$${d * 45} \\div ${d} = 45$ min.`),
    ]];
  }),
  exo(3, "Hausse et baisse successives", () => {
    const P = 100 * entier(1, 6), a = choix([10, 20, 30]), b = choix([10, 20, 25, 30]), Q = (P * (100 + a)) / 100, R = d2((Q * (100 - b)) / 100), c = d2(((100 + a) * (100 - b)) / 100) / 100, m = Math.round((c - 1) * 10000) / 100;
    return [`Un vélo coûte $${P}$ €. Son prix augmente de $${a}$ %, puis baisse de $${b}$ %.`, [
      q("Prix après la hausse, en euros :", valeur(Q), "multiplicateur", `$${P} \\times ${nb(1 + a / 100)} = ${Q}$ €.`),
      q("Prix final, en euros :", valeur(R), "multiplicateur", `$${Q} \\times ${nb(1 - b / 100)} = ${nb(R)}$ €.`),
      q("Par quel nombre le prix de départ a-t-il été multiplié en tout ?", valeur(Math.round(c * 10000) / 10000), "multiplicateur", `$${nb(1 + a / 100)} \\times ${nb(1 - b / 100)} = ${nb(c)}$.`),
      q("Le prix final est :", qcm(["plus petit que le prix de départ", "égal au prix de départ", "plus grand que le prix de départ"], m < 0 ? 0 : m === 0 ? 1 : 2), "multiplicateur", `Le coefficient total $${nb(c)}$ est ${m < 0 ? "inférieur" : m === 0 ? "égal" : "supérieur"} à $1$.`),
    ]];
  }),
  exo(4, "Retrouver le prix de départ", () => {
    const p = choix([10, 20, 25, 40]), P = 20 * entier(2, 12), Q = (P * (100 - p)) / 100, a = choix([5, 10, 20]), N = 100 * entier(2, 9), M = (N * (100 + a)) / 100;
    return ["On connaît la valeur après une évolution.", [
      q(`Après une baisse de $${p}$ %, un article coûte $${nb(Q)}$ €. Par quel nombre son prix a-t-il été multiplié ?`, valeur(1 - p / 100), "multiplicateur", `$1 - \\dfrac{${p}}{100} = ${nb(1 - p / 100)}$.`),
      q("Quel était son prix avant la baisse, en euros ?", valeur(P), "multiplicateur", `$${nb(Q)} \\div ${nb(1 - p / 100)} = ${P}$ €.`),
      q(`Après une hausse de $${a}$ %, un collège compte $${M}$ élèves. Combien en comptait-il avant ?`, valeur(N), "multiplicateur", `$${M} \\div ${nb(1 + a / 100)} = ${N}$ élèves.`),
    ]];
  }),
  exo(4, "Comparer deux offres", () => {
    const a = choix([1.5, 2, 2.5]), pa = choix([2.4, 2.8, 3.2, 3.6]), b = choix([0.5, 0.75, 1]), r = choix([20, 25, 30]), pb = choix([3, 4]), A = d2(a * pa), B = d2(b * pb), prixB = d2(pb * (1 - r / 100));
    return [`Offre A : $${nb(a)}$ kg de riz pour $${nb(A)}$ €. Offre B : $${nb(b)}$ kg de riz pour $${nb(B)}$ €, avec une remise de $${r}$ % en caisse.`, [
      q("Prix au kg de l'offre A, en €/kg :", valeur(pa), "quotient", `$${nb(A)} \\div ${nb(a)} = ${nb(pa)}$ €/kg.`),
      q("Prix au kg de l'offre B **avant** la remise, en €/kg :", valeur(pb), "quotient", `$${nb(B)} \\div ${nb(b)} = ${nb(pb)}$ €/kg.`),
      q("Prix au kg de l'offre B **après** la remise, en €/kg :", valeur(prixB), "multiplicateur", `$${nb(pb)} \\times ${nb(1 - r / 100)} = ${nb(prixB)}$ €/kg.`),
      q("Quelle offre est la moins chère au kg ?", qcm(["l'offre A", "l'offre B", "elles sont au même prix"], pa < prixB ? 0 : pa > prixB ? 1 : 2), "quotient", `On compare $${nb(pa)}$ et $${nb(prixB)}$.`),
    ]];
  }),
  exo(5, "Aller et retour", () => {
    const [v, w, m, D] = choix([[60, 40, 48, 120], [90, 60, 72, 180], [30, 20, 24, 60], [60, 30, 40, 60], [80, 48, 60, 240], [45, 30, 36, 90]]);
    return [`Un trajet de $${D}$ km est effectué à $${v}$ km/h à l'aller et à $${w}$ km/h au retour.`, [
      q("Durée de l'aller, en h :", valeur(D / v), "vitesse", `$${D} \\div ${v} = ${nb(D / v)}$ h.`),
      q("Durée du retour, en h :", valeur(D / w), "vitesse", `$${D} \\div ${w} = ${nb(D / w)}$ h.`),
      q("Vitesse moyenne sur l'aller-retour, en km/h :", valeur(m), "vitesse", `$${2 * D}$ km en $${nb(D / v + D / w)}$ h : $${2 * D} \\div ${nb(D / v + D / w)} = ${m}$ km/h.`),
      q(`Pourquoi n'est-elle pas égale à $${nb((v + w) / 2)}$ km/h ?`, qcmMelange("On roule plus longtemps à la vitesse la plus faible.", "La distance du retour est plus grande.", "On s'est trompé : elle est égale à cette valeur."), "vitesse", "La moyenne des deux vitesses ne tient pas compte des durées différentes."),
    ]];
  }),
];

export default { competences, automatismes, exercices };
