// Banque d'exercices interactifs : Troisième, Proportionnalité.
import { entier, choix, nb, pgcd, valeur, fraction, texFrac, expr, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, tableau, repere, ouiNon, X } from "../college-maths.js";

const competences = {
  reconnaitre: comp("Reconnaître et utiliser la proportionnalité", "1. Reconnaître et utiliser la proportionnalité"),
  ratio: fiche("Partager selon un ratio", "Partager selon un ratio"),
  evolution: fiche("Appliquer une évolution en pourcentage", "Appliquer une évolution en pourcentage"),
  retrouver: fiche("Retrouver une valeur initiale ou un taux", "Retrouver une valeur initiale ou un taux d'évolution"),
  lineaire: comp("Fonctions linéaires et proportionnalité", "4. Fonctions linéaires et proportionnalité"),
  graphique: comp("Représentation graphique de la proportionnalité", "5. Représentation graphique et théorème de Thalès"),
  echelle: comp("Échelles et grandeurs quotients", "6. Échelles et grandeurs quotients"),
  vitesse: fiche("Convertir une vitesse", "Convertir une vitesse"),
};

const arr = (x, d = 6) => Math.round(x * 10 ** d) / 10 ** d;
const ax = (a) => expr(`(${a})*x`, `${nb(a)}x`, X);
const grand = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, "\\,");

const automatismes = [
  () => {
    const a = entier(2, 9), b = entier(3, 12), p = entier(2, 9) * choix([1, 0.5]);
    return q(`$${a}$ kg de fruits coûtent $${nb(a * p)}$ €. Combien coûtent $${b}$ kg de ces fruits, en euros ?`, valeur(b * p), "reconnaitre", `Un kilogramme coûte $${nb(a * p)} \\div ${a} = ${nb(p)}$ €, donc $${b}$ kg coûtent $${b} \\times ${nb(p)} = ${nb(b * p)}$ €.`);
  },
  () => {
    const k = choix([2, 3, 4, 1.5, 2.5]), v = [2, 4, 7, 10], ok = choix([true, false]), w = v.map((x) => x * k); if (!ok) w[entier(1, 3)] += 1;
    return q(`Ce tableau est-il un tableau de proportionnalité ?${tableau(["$x$", ...v.map((x) => `$${x}$`)], ["$y$", ...w.map((x) => `$${nb(x)}$`)])}`, ouiNon(ok), "reconnaitre", ok ? `Tous les quotients $\\dfrac{y}{x}$ sont égaux à $${nb(k)}$.` : "Les quotients $\\dfrac{y}{x}$ ne sont pas tous égaux.");
  },
  () => {
    const [a, b] = choix([[2, 3], [3, 4], [1, 4], [3, 5], [2, 5], [5, 7]]), k = entier(3, 15), g = choix([true, false]);
    return q(`On partage $${(a + b) * k}$ € entre Léa et Tom dans le ratio $${a}:${b}$. Combien reçoit ${g ? "Léa" : "Tom"}, en euros ?`, valeur((g ? a : b) * k), "ratio", `Il y a $${a} + ${b} = ${a + b}$ parts, chacune de $${(a + b) * k} \\div ${a + b} = ${k}$ € : $${g ? a : b} \\times ${k} = ${(g ? a : b) * k}$ €.`);
  },
  () => {
    const [a, b, c] = choix([[1, 2, 3], [2, 3, 5], [1, 3, 4], [2, 3, 4], [3, 2, 1]]), k = choix([50, 100, 20, 25]), S = (a + b + c) * k;
    return q(`On prépare $${S}$ g d'un mélange de farine, de sucre et de beurre dans le ratio $${a}:${b}:${c}$. Quelle est la masse de sucre, en g ?`, valeur(b * k), "ratio", `$${a} + ${b} + ${c} = ${a + b + c}$ parts de $${k}$ g ; le sucre représente $${b}$ parts, soit $${b * k}$ g.`);
  },
  () => {
    const p = choix([5, 10, 15, 20, 25, 30, 40, 60, 75]), n = 20 * entier(2, 15);
    return q(`Calculer $${p}\\,\\%$ de $${n}$.`, valeur(arr((n * p) / 100)), "evolution", `$\\dfrac{${p}}{100} \\times ${n} = ${nb((n * p) / 100)}$.`);
  },
  () => {
    const p = choix([2, 5, 8, 10, 12, 15, 20, 25, 30, 40]), s = choix([1, -1]), c = arr(1 + (s * p) / 100);
    return q(`${s > 0 ? "Augmenter" : "Diminuer"} une quantité de $${p}\\,\\%$ revient à la multiplier par :`, valeur(c), "evolution", `$1 ${s > 0 ? "+" : "-"} \\dfrac{${p}}{100} = ${nb(c)}$.`);
  },
  () => {
    const c = choix([1.03, 1.1, 1.25, 1.4, 0.97, 0.9, 0.75, 0.6, 0.82]), t = arr((c - 1) * 100);
    const dit = (x) => `${x > 0 ? "l'augmenter" : "le diminuer"} de $${nb(Math.abs(x))}\\,\\%$`;
    return q(`Multiplier un prix par $${nb(c)}$ revient à :`, qcmMelange(dit(t), dit(-t), dit((t > 0 ? 1 : -1) * arr(c * 100))), "evolution", `$${nb(c)} = 1 ${t > 0 ? "+" : "-"} \\dfrac{${Math.abs(t)}}{100}$.`);
  },
  () => {
    const p = choix([10, 20, 25, 50]), s = choix([1, -1]), i = choix([40, 60, 80, 100, 120, 200]), f = arr(i * (1 + (s * p) / 100));
    return q(`Après une ${s > 0 ? "hausse" : "baisse"} de $${p}\\,\\%$, un article coûte $${nb(f)}$ €. Quel était son prix avant, en euros ?`, valeur(i), "retrouver", `On divise par le coefficient multiplicateur : $${nb(f)} \\div ${nb(arr(1 + (s * p) / 100))} = ${i}$ €.`);
  },
  () => {
    const a = choix([2, 3, 4, 5, 1.5, 2.5]), x = entier(2, 9), t = choix([true, false]);
    return t
      ? q(`$f$ est la fonction linéaire de coefficient $${nb(a)}$. Quelle est l'image de $${x}$ par $f$ ?`, valeur(a * x), "lineaire", `$f(${x}) = ${nb(a)} \\times ${x} = ${nb(a * x)}$.`)
      : q(`$f$ est une fonction linéaire et $f(${x}) = ${nb(a * x)}$. Quel est son coefficient ?`, valeur(a), "lineaire", `$${nb(a * x)} \\div ${x} = ${nb(a)}$.`);
  },
  () => {
    const e = choix([100000, 200000, 250000, 1000000]), d = entier(2, 15), km = (d * e) / 100000;
    return q(`Sur une carte à l'échelle $\\dfrac{1}{${grand(e)}}$, deux villes sont à $${d}$ cm l'une de l'autre. Quelle est la distance réelle, en km ?`, valeur(km), "echelle", `$${d} \\times ${grand(e)} = ${grand(d * e)}$ cm $= ${nb(km)}$ km.`);
  },
  () => {
    const v = choix([5, 10, 15, 20, 25, 30, 35, 50]), s = choix([true, false]);
    return s
      ? q(`Convertir $${v}$ m/s en km/h.`, valeur(v * 3.6), "vitesse", `En une heure ($3\\,600$ s), on parcourt $${v} \\times 3\\,600 = ${grand(v * 3600)}$ m, soit $${nb(v * 3.6)}$ km : $${nb(v * 3.6)}$ km/h.`)
      : q(`Convertir $${nb(v * 3.6)}$ km/h en m/s.`, valeur(v), "vitesse", `$${nb(v * 3.6)}$ km $= ${grand(v * 3600)}$ m en $3\\,600$ s : $${v}$ m/s.`);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Une hausse de $10\\,\\%$ suivie d'une baisse de $10\\,\\%$ ramène au prix de départ.", false, "$1{,}1 \\times 0{,}9 = 0{,}99$ : le prix a baissé de $1\\,\\%$.", "evolution"],
      ["Une situation de proportionnalité est représentée par des points alignés avec l'origine du repère.", true, "C'est la propriété graphique de la proportionnalité.", "graphique"],
      ["La taille d'une personne est proportionnelle à son âge.", false, "On ne double pas de taille entre $20$ et $40$ ans.", "reconnaitre"],
      ["Le périmètre d'un carré est proportionnel à son côté.", true, "Périmètre $= 4 \\times$ côté.", "reconnaitre"],
      ["L'aire d'un carré est proportionnelle à son côté.", false, "Si on double le côté, l'aire est multipliée par $4$.", "reconnaitre"],
      ["La représentation graphique d'une fonction linéaire passe par l'origine du repère.", true, "L'image de $0$ est $0$.", "lineaire"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Les soldes", () => {
    const P = 10 * entier(3, 15), p = choix([10, 20, 30, 40, 50]), c = arr(1 - p / 100);
    return [`Un manteau coûte $${P}$ €. Pendant les soldes, son prix baisse de $${p}\\,\\%$.`, [
      q("Quel est le montant de la réduction, en euros ?", valeur((P * p) / 100), "evolution", `$\\dfrac{${p}}{100} \\times ${P} = ${nb((P * p) / 100)}$ €.`),
      q("Par quel nombre le prix est-il multiplié ?", valeur(c), "evolution", `$1 - \\dfrac{${p}}{100} = ${nb(c)}$.`),
      q("Quel est le prix soldé, en euros ?", valeur(arr(P * c)), "evolution", `$${P} \\times ${nb(c)} = ${nb(arr(P * c))}$ €.`),
    ]];
  }),
  exo(1, "Une recette", () => {
    const n = choix([4, 6]), m = choix([2, 8, 10, 12]), f = n * choix([30, 40, 50]), o = n / 2;
    return [`Pour $${n}$ personnes, une recette demande $${f}$ g de farine et $${o}$ œufs.`, [
      q("Quelle masse de farine faut-il pour une personne, en g ?", valeur(f / n), "reconnaitre", `$${f} \\div ${n} = ${f / n}$ g.`),
      q(`Quelle masse de farine faut-il pour $${m}$ personnes, en g ?`, valeur((f / n) * m), "reconnaitre", `$${m} \\times ${f / n} = ${(f / n) * m}$ g.`),
      q(`Combien d'œufs faut-il pour $${m}$ personnes ?`, valeur(m / 2), "reconnaitre", `Il faut un œuf pour $2$ personnes : $${m / 2}$.`),
    ]];
  }),
  exo(2, "Partage selon les âges", () => {
    const [a, b] = choix([[20, 30], [12, 18], [10, 15], [14, 21], [15, 25], [16, 24]]), g = pgcd(a, b), u = a / g, v = b / g, S = (u + v) * choix([20, 30, 50, 60]);
    return [`Deux cousins de $${a}$ et $${b}$ ans se partagent $${S}$ € proportionnellement à leur âge.`, [
      q(`Le ratio $${a}:${b}$ est égal au ratio $${u}:n$. Que vaut $n$ ?`, valeur(v), "ratio", `On divise les deux nombres par $${g}$ : $${u}:${v}$.`),
      q("Combien reçoit le plus jeune, en euros ?", valeur((S * u) / (u + v)), "ratio", `$${u}$ parts sur $${u + v}$ : $${S} \\div ${u + v} \\times ${u} = ${(S * u) / (u + v)}$ €.`),
      q("Combien reçoit le plus âgé, en euros ?", valeur((S * v) / (u + v)), "ratio", `$${S} - ${(S * u) / (u + v)} = ${(S * v) / (u + v)}$ €.`),
    ]];
  }),
  exo(2, "Fonction linéaire et prix", () => {
    const p = choix([1.5, 2, 2.5, 3, 4]), x = entier(3, 9), y = entier(5, 12);
    return [`Le prix d'un jus de fruits vendu au litre est proportionnel au volume : $${x}$ L coûtent $${nb(p * x)}$ €. On note $f(x)$ le prix, en euros, de $x$ litres.`, [
      q("Quel est le prix d'un litre, en euros ?", valeur(p), "reconnaitre", `$${nb(p * x)} \\div ${x} = ${nb(p)}$ €.`),
      q("Exprimer $f(x)$ en fonction de $x$.", ax(p), "lineaire", `$f(x) = ${nb(p)}x$ : c'est une fonction linéaire de coefficient $${nb(p)}$.`),
      q(`Quel volume, en litres, peut-on acheter avec $${nb(p * y)}$ € ?`, valeur(y), "lineaire", `On cherche l'antécédent de $${nb(p * y)}$ : $${nb(p * y)} \\div ${nb(p)} = ${y}$ L.`),
    ]];
  }),
  exo(3, "Lire une situation de proportionnalité", () => {
    const [a, x0, y0] = choix([[1.5, 2, 3], [0.5, 4, 2], [2, 1, 2], [2.5, 2, 5], [0.75, 4, 3], [1, 3, 3]]);
    const yM = Math.min(12, Math.ceil(a * 8));
    return [`La droite représente une fonction linéaire $f$.${repere({ x: [0, 8], y: [0, yM], ux: 42, uy: yM > 8 ? 26 : 36, courbes: [{ f: (x) => a * x }], points: [["A", x0, y0]] })}`, [
      q("Ordonnée du point $A$ :", valeur(y0), "graphique", `$A(${x0}\\,;${y0})$.`),
      q("Quel est le coefficient de $f$ ?", valeur(a), "graphique", `$\\dfrac{${y0}}{${x0}} = ${nb(a)}$.`),
      q("Quelle est l'image de $20$ par $f$ ?", valeur(20 * a), "lineaire", `$${nb(a)} \\times 20 = ${nb(20 * a)}$.`),
      q("Quel théorème explique que des points alignés avec l'origine donnent des quotients $\\dfrac{y}{x}$ égaux ?", qcmMelange("le théorème de Thalès", "le théorème de Pythagore", "la relation de Chasles"), "graphique", "Les verticales sont parallèles : on a une configuration de Thalès de sommet $O$."),
    ]];
  }),
  exo(3, "Trouver un taux d'évolution", () => {
    const i = choix([40, 50, 80, 120, 160, 200, 250]), t = choix([-30, -25, -20, -15, -10, 10, 15, 20, 25, 30, 40]), f = arr(i * (1 + t / 100));
    return [`Le prix d'un abonnement passe de $${i}$ € à $${nb(f)}$ €.`, [
      q("Par quel nombre a-t-il été multiplié ?", valeur(arr(f / i)), "retrouver", `$${nb(f)} \\div ${i} = ${nb(arr(f / i))}$.`),
      q("Il s'agit d'une :", qcm(["augmentation", "diminution"], t > 0 ? 0 : 1), "retrouver", `Le coefficient est ${t > 0 ? "supérieur" : "inférieur"} à $1$.`),
      q("De quel pourcentage ? (nombre positif, sans le signe %)", valeur(Math.abs(t)), "retrouver", `$${nb(arr(f / i))} = 1 ${t > 0 ? "+" : "-"} ${nb(Math.abs(t) / 100)}$ : ${t > 0 ? "hausse" : "baisse"} de $${Math.abs(t)}\\,\\%$.`),
    ]];
  }),
  exo(3, "Vitesse moyenne", () => {
    const v = choix([60, 72, 80, 90, 108]), h = choix([[1, 30, 1.5], [2, 15, 2.25], [0, 45, 0.75], [2, 30, 2.5], [1, 15, 1.25]]), d = v * h[2];
    return [`Une voiture parcourt $${nb(d)}$ km en ${h[0] ? `$${h[0]}$ h ` : ""}$${h[1]}$ min.`, [
      q("Convertir cette durée en heures (nombre décimal).", valeur(h[2]), "echelle", `$${h[1]}$ min $= \\dfrac{${h[1]}}{60}$ h $= ${nb(h[1] / 60)}$ h. La durée est $${nb(h[2])}$ h.`),
      q("Calculer la vitesse moyenne, en km/h.", valeur(v), "echelle", `$${nb(d)} \\div ${nb(h[2])} = ${v}$ km/h.`),
      q("Convertir cette vitesse en m/s, arrondie au dixième si besoin.", arrondie(v / 3.6, 1), "vitesse", `$${v} \\div 3{,}6 \\approx ${arrondi(v / 3.6, 1)}$ m/s.`),
    ]];
  }),
  exo(4, "Évolutions successives", () => {
    const [a, b] = choix([[20, -20], [10, -20], [-10, 20], [25, -20], [50, -30], [-30, 10], [10, 10], [-20, -50]]), P = choix([100, 200, 400]), c1 = arr(1 + a / 100), c2 = arr(1 + b / 100), c = arr(c1 * c2), t = arr((c - 1) * 100), dire = (x) => `${x > 0 ? "augmente" : "diminue"} de $${Math.abs(x)}\\,\\%$`;
    return [`Un prix de $${P}$ € ${dire(a)}, puis ${dire(b)}.`, [
      q("Quel est le prix après la première évolution, en euros ?", valeur(arr(P * c1)), "evolution", `$${P} \\times ${nb(c1)} = ${nb(arr(P * c1))}$ €.`),
      q("Quel est le prix final, en euros ?", valeur(arr(P * c)), "evolution", `$${nb(arr(P * c1))} \\times ${nb(c2)} = ${nb(arr(P * c))}$ €.`),
      q("Quel est le coefficient multiplicateur global ?", valeur(c), "evolution", `$${nb(c1)} \\times ${nb(c2)} = ${nb(c)}$.`),
      q("Quel est le taux d'évolution global, en pourcentage ? (nombre négatif si c'est une baisse, $0$ si le prix n'a pas changé)", valeur(t), "retrouver", `$${nb(c)} - 1 = ${nb(arr(c - 1))}$, soit $${nb(t)}\\,\\%$.`),
    ]];
  }),
  exo(4, "Maquette", () => {
    const e = choix([20, 25, 50]), L = e * entier(4, 9), v = entier(2, 9);
    return [`Une maquette de bateau est à l'échelle $\\dfrac{1}{${e}}$. Le vrai bateau mesure $${nb(L / 10)}$ m de long.`, [
      q("Quelle est la longueur de la maquette, en cm ?", valeur((L * 10) / e), "echelle", `$${nb(L / 10)}$ m $= ${L * 10}$ cm et $${L * 10} \\div ${e} = ${(L * 10) / e}$ cm.`),
      q(`Une voile de la maquette a une aire de $${v}$ dm². Par quel nombre faut-il multiplier cette aire pour obtenir l'aire réelle ?`, valeur(e * e), "echelle", `Les longueurs sont multipliées par $${e}$, donc les aires par $${e}^2 = ${e * e}$.`),
      q("Quelle est l'aire de la vraie voile, en m² ?", valeur((v * e * e) / 100), "echelle", `$${v} \\times ${e * e} = ${v * e * e}$ dm² $= ${nb((v * e * e) / 100)}$ m².`),
    ]];
  }),
  exo(5, "Aller et retour", () => {
    const [v1, v2, d] = choix([[60, 40, 120], [30, 20, 60], [90, 60, 180], [60, 30, 60], [80, 48, 240]]), t1 = d / v1, t2 = d / v2, m = (2 * d) / (t1 + t2);
    return [`Une conductrice fait un trajet de $${d}$ km à $${v1}$ km/h, puis le retour par la même route à $${v2}$ km/h.`, [
      q("Durée de l'aller, en heures :", valeur(t1), "echelle", `$${d} \\div ${v1} = ${nb(t1)}$ h.`),
      q("Durée du retour, en heures :", valeur(t2), "echelle", `$${d} \\div ${v2} = ${nb(t2)}$ h.`),
      q("Vitesse moyenne sur l'ensemble du trajet, en km/h :", valeur(arr(m)), "echelle", `$\\dfrac{${2 * d}}{${nb(t1 + t2)}} = ${nb(arr(m))}$ km/h.`),
      q(`Cette vitesse moyenne est-elle égale à la moyenne de $${v1}$ et $${v2}$ ?`, qcm(["Oui", "Non"], 1), "echelle", `La moyenne des deux nombres est $${(v1 + v2) / 2}$ : on roule plus longtemps à la vitesse la plus faible.`),
    ]];
  }),
  exo(5, "Compenser une baisse", () => {
    const [p, r] = choix([[20, 25], [50, 100], [60, 150], [75, 300]]), P = choix([100, 200, 400]), c = arr(1 - p / 100);
    return [`Un prix de $${P}$ € baisse de $${p}\\,\\%$. On cherche la hausse qui permet de revenir au prix de départ.`, [
      q("Quel est le prix après la baisse, en euros ?", valeur(arr(P * c)), "evolution", `$${P} \\times ${nb(c)} = ${nb(arr(P * c))}$ €.`),
      q("Par quel nombre faut-il multiplier ce nouveau prix pour retrouver le prix de départ ?", valeur(arr(1 / c)), "retrouver", `$${P} \\div ${nb(arr(P * c))} = ${nb(arr(1 / c))}$.`),
      q("À quelle hausse, en pourcentage (sans le signe %), cela correspond-il ?", valeur(r), "retrouver", `$${nb(arr(1 / c))} = 1 + \\dfrac{${r}}{100}$ : une hausse de $${r}\\,\\%$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
