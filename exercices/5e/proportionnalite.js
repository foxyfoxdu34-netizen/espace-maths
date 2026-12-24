// Banque d'exercices interactifs : Cinquième, Proportionnalité.
import { entier, choix, nb, valeur, qcm, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, tableau, repere } from "../college-maths.js";

const competences = {
  reconnaitre: fiche("Savoir si un tableau est de proportionnalité", "Savoir si un tableau est de proportionnalité"),
  situation: comp("Reconnaître une situation de proportionnalité", "1. Reconnaître une situation de proportionnalité"),
  calculer: fiche("Calculer une valeur manquante", "Calculer une valeur manquante"),
  pourcentage: fiche("Calculer ou appliquer un pourcentage", "Calculer ou appliquer un pourcentage"),
  echelle: fiche("Utiliser une échelle", "Utiliser une échelle"),
  vitesse: comp("Échelles et vitesse moyenne", "4. Échelles et vitesse moyenne"),
  graphique: fiche("Reconnaître la proportionnalité sur un graphique", "Reconnaître la proportionnalité sur un graphique"),
};
const R = (x) => Math.round(x * 1e6) / 1e6, D = (t) => t.map((x) => (typeof x === "number" ? `$${nb(x)}$` : x));
// Nuage de points : genre 0 = aligné avec l'origine, 1 = aligné sans l'origine, 2 = non aligné
function nuage(genre) {
  const m = choix([1, 1.5, 2]), f = [(x) => m * x, (x) => x + 3, (x) => [0, 1, 4, 5, 9, 10][x]][genre];
  return repere({ x: [0, 6], y: [0, 11], ux: 40, uy: 18, noms: ["x", "y"], points: [1, 2, 3, 4, 5].map((x) => ["", x, f(x)]), alt: "Nuage de points" });
}
const PRODUITS = [["kg de tomates", "tomates"], ["kg de cerises", "cerises"], ["m de tissu", "tissu"], ["L de jus", "jus"]];

const automatismes = [
  () => { const p = entier(2, 9) + choix([0, 0.5]), a = entier(2, 5), b = entier(6, 12), [u] = choix(PRODUITS); return q(`$${a}$ ${u} coûtent $${nb(a * p)}$ €. Combien coûtent $${b}$ ${u}, en euros ?`, valeur(R(b * p)), "calculer", `Retour à l'unité : $${nb(a * p)} \\div ${a} = ${nb(p)}$, puis $${b} \\times ${nb(p)} = ${nb(R(b * p))}$.`); },
  () => { const m = 40 * entier(2, 9), n = choix([2, 6, 8, 12]); return q(`Une recette pour $4$ personnes demande $${m}$ g de farine. Combien en faut-il pour $${n}$ personnes, en grammes ?`, valeur((m / 4) * n), "calculer", { 2: `La moitié : $${m} \\div 2 = ${m / 2}$.`, 6: `$6 = 4 + 2$ : $${m} + ${m / 2} = ${1.5 * m}$.`, 8: `Le double : $2 \\times ${m} = ${2 * m}$.`, 12: `Le triple : $3 \\times ${m} = ${3 * m}$.` }[n]); },
  () => { const t = choix([5, 10, 20, 25, 30, 50, 75]), n = 20 * entier(2, 25); return q(`Calculer $${t}\\,\\%$ de $${n}$.`, valeur((t * n) / 100), "pourcentage", `$${nb(t / 100)} \\times ${n} = ${(t * n) / 100}$.`); },
  () => { const T = choix([10, 20, 25, 40, 50]), e = entier(1, T - 1); return q(`Quel pourcentage représentent $${e}$ élèves sur $${T}$ ?`, valeur(R((100 * e) / T)), "pourcentage", `$${e} \\div ${T} = ${nb(R(e / T))}$, soit $${nb(R((100 * e) / T))}\\,\\%$.`); },
  () => { const p = 10 * entier(2, 15), t = choix([10, 20, 30, 40, 50]), s = choix([true, false]); return q(`Un article à $${p}$ € ${s ? "est soldé à" : "augmente de"} $${s ? "-" : ""}${t}\\,\\%$. Quel est son nouveau prix, en euros ?`, valeur(R(p + ((s ? -1 : 1) * p * t) / 100)), "pourcentage", `${s ? "Réduction" : "Augmentation"} : $${nb(t / 100)} \\times ${p} = ${nb(R((p * t) / 100))}$. Nouveau prix : $${p} ${s ? "-" : "+"} ${nb(R((p * t) / 100))} = ${nb(R(p + ((s ? -1 : 1) * p * t) / 100))}$.`); },
  () => { const E = choix([100, 200, 500, 1000]), d = entier(2, 12); return choix([true, false]) ? q(`Un plan est à l'échelle $1:${E}$. Quelle longueur réelle, en mètres, représentent $${d}$ cm sur le plan ?`, valeur((d * E) / 100), "echelle", `$${d} \\times ${E} = ${d * E}$ cm $= ${(d * E) / 100}$ m.`) : q(`Un plan est à l'échelle $1:${E}$. Quelle longueur, en cm, représente $${(d * E) / 100}$ m sur le plan ?`, valeur(d), "echelle", `$1$ cm représente $${E / 100}$ m : $${(d * E) / 100} \\div ${E / 100} = ${d}$.`); },
  () => { const v = 10 * entier(4, 13), h = choix([2, 3, 0.5, 1.5, 2.5]); return q(`Une voiture roule à la vitesse moyenne de $${v}$ km/h pendant ${{ 2: "$2$ h", 3: "$3$ h", 0.5: "$30$ min", 1.5: "$1$ h $30$ min", 2.5: "$2$ h $30$ min" }[h]}. Quelle distance parcourt-elle, en km ?`, valeur(v * h), "vitesse", `$${v} \\times ${nb(h)} = ${v * h}$.`); },
  () => {
    const c = choix([2, 2.5, 3, 4, 5]), a = [entier(2, 4), entier(5, 7), entier(8, 10)], ok = choix([true, false]), b = a.map((x) => R(x * c)); if (!ok) b[2] = R(b[2] + choix([-1, 1, 2]));
    return q(`Est-ce un tableau de proportionnalité ?${tableau(D(a), D(b))}`, ouiNon(ok), "reconnaitre", ok ? `Tous les quotients sont égaux à $${nb(c)}$.` : `$${nb(b[0])} \\div ${a[0]} = ${nb(c)}$, mais $${a[2]} \\times ${nb(c)} = ${nb(R(a[2] * c))}$, et non $${nb(b[2])}$.`);
  },
  () => { const c = entier(2, 9), a = entier(2, 6), b = entier(7, 12), t = choix([true, false]); return q(`Ce tableau est un tableau de proportionnalité. Quel nombre remplace $x$ ?${tableau(D([a, t ? b : "$x$"]), D([a * c, t ? "$x$" : b * c]))}`, valeur(t ? b * c : b), "calculer", `Le coefficient est $${a * c} \\div ${a} = ${c}$. ${t ? `$${b} \\times ${c} = ${b * c}$` : `$${b * c} \\div ${c} = ${b}$`}.`); },
  () => { const g = choix([0, 0, 1, 2]); return q(`Ce nuage de points représente-t-il une situation de proportionnalité ?${nuage(g)}`, ouiNon(g === 0), "graphique", ["Les points sont alignés avec l'origine.", "Les points sont alignés, mais pas avec l'origine.", "Les points ne sont pas alignés."][g]); },
  () => {
    const [s, v, c] = choix([
      ["Le périmètre d'un carré et la longueur de son côté", true, "On multiplie toujours par $4$."],
      ["L'aire d'un carré et la longueur de son côté", false, "Côté $1$ : aire $1$ ; côté $2$ : aire $4$."],
      ["L'âge d'une personne et sa taille", false, "On ne double pas de taille entre $10$ et $20$ ans."],
      ["Le prix payé et la masse de pommes, à prix fixe au kilogramme", true, "Le coefficient est le prix d'un kilogramme."],
      ["Le prix d'un trajet en taxi avec prise en charge et la distance", false, "Même pour $0$ km, on paie la prise en charge."],
      ["La distance parcourue à vitesse constante et la durée", true, "Le coefficient est la vitesse."],
      ["Le nombre de tours d'une roue de vélo et la distance parcourue", true, "Le coefficient est la longueur d'un tour."],
    ]);
    return q(`Ces grandeurs sont-elles proportionnelles ? ${s}.`, ouiNon(v), "situation", c);
  },
  () => {
    const [e, v, c, k] = choix([
      ["$2{,}5$ h $= 2$ h $50$ min.", false, "$0{,}5$ h est une demi-heure : $2$ h $30$ min.", "vitesse"],
      ["Prendre $25\\,\\%$ d'un nombre, c'est le diviser par $4$.", true, "$\\dfrac{25}{100} = \\dfrac{1}{4}$.", "pourcentage"],
      ["À l'échelle $1:100$, $1$ cm représente $1$ m.", true, "$100$ cm $= 1$ m.", "echelle"],
      ["Baisser de $10\\,\\%$ puis augmenter de $10\\,\\%$ redonne le prix de départ.", false, "$100$ € devient $90$ €, puis $99$ €.", "pourcentage"],
      ["Des points alignés représentent toujours une situation de proportionnalité.", false, "Il faut aussi qu'ils soient alignés avec l'origine.", "graphique"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "La recette", () => {
    const c = 50 * entier(2, 6), o = 2 * entier(1, 4), s = 20 * entier(2, 6);
    return [`Pour $4$ personnes, il faut $${c}$ g de chocolat, $${o}$ œufs et $${s}$ g de sucre.`, [
      q("Chocolat pour $8$ personnes, en grammes :", valeur(2 * c), "calculer", `Le double : $${2 * c}$.`),
      q("Nombre d'œufs pour $6$ personnes :", valeur(1.5 * o), "calculer", `$6 = 4 + 2$ : $${o} + ${o / 2} = ${1.5 * o}$.`),
      q("Sucre pour $10$ personnes, en grammes :", valeur(2.5 * s), "calculer", `Pour $1$ personne : $${s / 4}$ g ; pour $10$ : $${2.5 * s}$ g.`),
    ]];
  }),
  exo(1, "Au marché", () => {
    const p = entier(3, 7) / 2, a = entier(3, 5), b = entier(6, 9);
    return [`$${a}$ kg de pommes coûtent $${nb(a * p)}$ €. Le prix est proportionnel à la masse.`, [
      q("Quel est le prix d'un kilogramme, en euros ?", valeur(p), "calculer", `$${nb(a * p)} \\div ${a} = ${nb(p)}$.`),
      q(`Quel est le prix de $${b}$ kg, en euros ?`, valeur(b * p), "calculer", `$${b} \\times ${nb(p)} = ${nb(b * p)}$.`),
      q(`Quelle masse, en kg, peut-on acheter avec $${nb(10 * p)}$ € ?`, valeur(10), "calculer", `$${nb(10 * p)} \\div ${nb(p)} = 10$.`),
    ]];
  }),
  exo(2, "Analyser un tableau", () => {
    const c = choix([1.5, 2.5, 3, 4]), a = [2, 4, 6, 10], ok = choix([true, false]), b = a.map((x) => x * c); if (!ok) b[3] += choix([-2, 2]);
    return [`On étudie ce tableau.${tableau(D(a), D(b))}`, [
      q("Quotient de la première colonne (deuxième ligne ÷ première ligne) :", valeur(c), "reconnaitre", `$${nb(b[0])} \\div 2 = ${nb(c)}$.`),
      q("Quotient de la dernière colonne :", valeur(b[3] / 10), "reconnaitre", `$${nb(b[3])} \\div 10 = ${nb(b[3] / 10)}$.`),
      q("Est-ce un tableau de proportionnalité ?", ouiNon(ok), "reconnaitre", ok ? `Tous les quotients valent $${nb(c)}$.` : "Un quotient est différent des autres."),
    ]];
  }),
  exo(2, "Les soldes", () => {
    const p = 20 * entier(2, 8), t = choix([15, 20, 25, 30, 40]), r = (p * t) / 100, u = 4 * entier(5, 15);
    return [`Un magasin fait des réductions.`, [
      q(`Un pull à $${p}$ € est soldé à $-${t}\\,\\%$. Quel est le montant de la réduction, en euros ?`, valeur(r), "pourcentage", `$${nb(t / 100)} \\times ${p} = ${nb(r)}$.`),
      q("Quel est son nouveau prix, en euros ?", valeur(p - r), "pourcentage", `$${p} - ${nb(r)} = ${nb(p - r)}$.`),
      q(`Un sac passe de $${u}$ € à $${(3 * u) / 4}$ €. Quel est le pourcentage de réduction ?`, valeur(25), "pourcentage", `La réduction est $${u / 4}$ € : $${u / 4} \\div ${u} = 0{,}25$, soit $25\\,\\%$.`),
    ]];
  }),
  exo(2, "L'élection des délégués", () => {
    const [e, T] = choix([[[6, 12, 3, 3], 24], [[5, 10, 4, 1], 20], [[8, 9, 5, 3], 25], [[14, 4, 10, 12], 40]]), n = ["Alexis", "Chloé", "Salma", "Djibril"], f = e.map((x) => R((100 * x) / T));
    return [`Voici les résultats d'un vote.${tableau(["Élève", ...n], ["Voix", ...D(e)])}`, [
      q("Combien y a-t-il de voix en tout ?", valeur(T), "pourcentage", `$${e.join(" + ")} = ${T}$.`),
      ...[0, 1, 2].map((i) => q(`Pourcentage de voix pour ${n[i]} :`, valeur(f[i]), "pourcentage", `$${e[i]} \\div ${T} = ${nb(R(e[i] / T))}$, soit $${nb(f[i])}\\,\\%$.`)),
    ]];
  }),
  exo(3, "Lire une carte", () => {
    const [E, k] = choix([[25000, 0.25], [50000, 0.5], [100000, 1], [200000, 2]]), a = 2 * entier(2, 8), b = entier(5, 15);
    return [`Une carte est à l'échelle $1:${E}$.`, [
      q("Quelle distance réelle, en km, représente $1$ cm ?", valeur(k), "echelle", `$${E}$ cm $= ${E / 100}$ m $= ${nb(k)}$ km.`),
      q(`Quelle distance réelle, en km, représentent $${a}$ cm ?`, valeur(a * k), "echelle", `$${a} \\times ${nb(k)} = ${nb(a * k)}$.`),
      q(`Deux villages sont distants de $${nb(b * k)}$ km. Quelle est leur distance sur la carte, en cm ?`, valeur(b), "echelle", `$${nb(b * k)} \\div ${nb(k)} = ${b}$.`),
    ]];
  }),
  exo(3, "À vélo", () => {
    const v = 6 * entier(2, 5), h = entier(2, 4);
    return [`Nina roule à la vitesse moyenne de $${v}$ km/h.`, [
      q(`Distance parcourue en $${h}$ h, en km :`, valeur(v * h), "vitesse", `$${v} \\times ${h} = ${v * h}$.`),
      q("Distance parcourue en $20$ min, en km :", valeur(v / 3), "vitesse", `$20$ min est le tiers d'une heure : $${v} \\div 3 = ${v / 3}$.`),
      q(`Durée nécessaire pour parcourir $${v * 1.5}$ km, en minutes :`, valeur(90), "vitesse", `$${v * 1.5} \\div ${v} = 1{,}5$ h, soit $90$ min.`),
    ]];
  }),
  exo(3, "Lire un graphique", () => {
    const d = choix([5, 7.5, 10]), V = choix([10, 12, 20]) * d;
    return [`Ce graphique donne le volume d'eau versé par un robinet selon la durée.${repere({ x: [0, 8], y: [0, 80], ux: 36, uy: 2.6, py: 10, noms: ["durée (min)", "volume (L)"], points: [["A", 2, 2 * d], ["B", 4, 4 * d], ["C", 8, 8 * d]], segments: [[0, 0, 8, 8 * d, "#27489b"]] })}`, [
      q("Est-ce une situation de proportionnalité ?", ouiNon(true), "graphique", "Les points sont alignés avec l'origine."),
      q("Quel volume est versé en $4$ min, en litres ?", valeur(4 * d), "graphique", `On lit l'ordonnée de $B$ : $${nb(4 * d)}$.`),
      q("Quel est le débit du robinet, en litres par minute ?", valeur(d), "calculer", `$${nb(4 * d)} \\div 4 = ${nb(d)}$.`),
      q(`Combien de minutes faut-il pour verser $${V}$ L ?`, valeur(V / d), "calculer", `$${V} \\div ${nb(d)} = ${V / d}$.`),
    ]];
  }),
  exo(4, "Deux formules", () => {
    const b = entier(3, 6), a = b + entier(2, 4), n = entier(4, 9), I = (a - b) * n, m = n + entier(2, 6);
    return [`Dans une salle d'escalade, la formule A coûte $${a}$ € par séance. La formule B coûte $${I}$ € d'inscription, puis $${b}$ € par séance.`, [
      q("Quelle formule correspond à une situation de proportionnalité ?", qcm(["la formule A", "la formule B"], 0), "situation", `On multiplie toujours le nombre de séances par $${a}$.`),
      q(`Prix de $${m}$ séances avec la formule A, en euros :`, valeur(a * m), "calculer", `$${m} \\times ${a} = ${a * m}$.`),
      q(`Prix de $${m}$ séances avec la formule B, en euros :`, valeur(I + b * m), "calculer", `$${I} + ${m} \\times ${b} = ${I + b * m}$.`),
      q("Pour combien de séances paie-t-on le même prix ?", valeur(n), "situation", `À chaque séance, B coûte $${a - b}$ € de moins : $${I} \\div ${a - b} = ${n}$.`),
    ]];
  }),
  exo(4, "Des pourcentages dans un collège", () => {
    const T = 100 * entier(4, 8), g = choix([40, 45, 55, 60]), G = (T * g) / 100, F = T - G, a = choix([10, 20]), b = choix([20, 30].filter((x) => x !== a)), H = R((G * a) / 100 + (F * b) / 100);
    return [`Dans un collège de $${T}$ élèves, $${g}\\,\\%$ sont des garçons. $${a}\\,\\%$ des garçons et $${b}\\,\\%$ des filles font du handball.`, [
      q("Combien y a-t-il de garçons ?", valeur(G), "pourcentage", `$${nb(g / 100)} \\times ${T} = ${G}$.`),
      q("Combien de filles font du handball ?", valeur(R((F * b) / 100)), "pourcentage", `$${T} - ${G} = ${F}$ filles, et $${nb(b / 100)} \\times ${F} = ${nb(R((F * b) / 100))}$.`),
      q("Combien d'élèves font du handball en tout ?", valeur(H), "pourcentage", `$${nb(R((G * a) / 100))} + ${nb(R((F * b) / 100))} = ${nb(H)}$.`),
      q("Quel pourcentage des élèves du collège cela représente-t-il ?", valeur(R((100 * H) / T)), "pourcentage", `$${nb(H)} \\div ${T} = ${nb(R(H / T))}$, soit $${nb(R((100 * H) / T))}\\,\\%$.`),
    ]];
  }),
  exo(5, "Aller et retour", () => {
    const [d, v, w, tm, T, M] = choix([[12, 12, 36, 20, 80, 18], [30, 10, 30, 60, 240, 15], [24, 12, 24, 60, 180, 16], [20, 20, 60, 20, 80, 30], [60, 40, 60, 60, 150, 48]]);
    return [`Un cycliste monte un col de $${d}$ km à la vitesse moyenne de $${v}$ km/h, puis redescend par la même route à $${w}$ km/h.`, [
      q("Durée de la montée, en minutes :", valeur((60 * d) / v), "vitesse", `$${d} \\div ${v} = ${nb(d / v)}$ h, soit $${(60 * d) / v}$ min.`),
      q("Durée de la descente, en minutes :", valeur(tm), "vitesse", `En une heure, on parcourrait $${w}$ km. Il faut $${tm}$ min pour $${d}$ km.`),
      q("Durée totale, en minutes :", valeur(T), "vitesse", `$${(60 * d) / v} + ${tm} = ${T}$.`),
      q("Vitesse moyenne sur l'aller et retour, en km/h :", valeur(M), "vitesse", `$${2 * d}$ km en $${T}$ min : en $60$ min, $${2 * d} \\div ${T} \\times 60 = ${M}$ km. Ce n'est pas la moyenne de $${v}$ et $${w}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
