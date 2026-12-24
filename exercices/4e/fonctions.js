// Banque d'exercices interactifs : Quatrième, Fonctions (dépendance entre grandeurs, programmes de calcul, graphiques).
import { entier, entierNonNul, choix, nb, par, valeur, expr, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, tableau, repere, lin, linT, tri, triT, X, COULEURS } from "../college-maths.js";

const competences = {
  dependre: comp("Une grandeur en fonction d'une autre", "1. Une grandeur en fonction d'une autre"),
  programme: fiche("Traduire un programme de calcul", "Traduire un programme de calcul"),
  remonter: fiche("Remonter un programme de calcul", "Remonter un programme de calcul"),
  formule: fiche("Produire une formule", "Produire une formule"),
  tracer: fiche("Tracer un graphique à partir d'une formule", "Tracer un graphique à partir d'une formule"),
  lire: comp("Lire un graphique", "6. Lire un graphique"),
};
const pm = (b) => `${b < 0 ? "-" : "+"} ${Math.abs(b)}`;
const op = (b) => (b < 0 ? `soustraire $${-b}$` : `ajouter $${b}$`);
const L = (a, b) => expr(linT(a, b), lin(a, b), X);
// Ligne brisée passant par les points d'abscisses 0, 1, 2, …
const trace = (v, o) => repere({ x: [0, v.length - 1], y: [0, Math.max(...v) + 1], ux: 46, uy: 26, segments: v.slice(1).map((w, i) => [i, v[i], i + 1, w, COULEURS.bleu]), points: v.map((w, i) => ["", i, w]), ...o });

const automatismes = [
  () => { const a = choix([-5, -3, -2, 2, 3, 4, 5]), b = entierNonNul(-9, 9), x = entierNonNul(-6, 6); return q(`Programme : choisir un nombre, multiplier par $${a}$, puis ${op(b)}. Quel résultat obtient-on avec $${x}$ ?`, valeur(a * x + b), "programme", `$${a} \\times ${par(x)} = ${a * x}$, puis $${a * x} ${pm(b)} = ${a * x + b}$.`); },
  () => { const a = choix([-5, -3, -2, 2, 3, 4, 5]), b = entierNonNul(-9, 9); return q(`Programme : choisir un nombre $x$, multiplier par $${a}$, puis ${op(b)}. Écrire le résultat en fonction de $x$.`, L(a, b), "programme", `On obtient $${lin(a, b)}$.`); },
  () => { const a = entier(2, 6), b = entierNonNul(-9, 9); return q(`Programme : choisir un nombre $x$, ${op(b)}, puis multiplier par $${a}$. Écrire le résultat, développé et réduit, en fonction de $x$.`, L(a, a * b), "programme", `$${a}(x ${pm(b)}) = ${lin(a, a * b)}$.`); },
  () => { const a = entier(2, 7), b = entierNonNul(-9, 9), x = entierNonNul(-6, 9); return q(`Programme : choisir un nombre, multiplier par $${a}$, puis ${op(b)}. On obtient $${a * x + b}$. Quel nombre a-t-on choisi ?`, valeur(x), "remonter", `On remonte : $${a * x + b} ${pm(-b)} = ${a * x}$, puis $${a * x} \\div ${a} = ${x}$.`); },
  () => { const a = entier(2, 7), b = entierNonNul(-9, 9), x = entierNonNul(-6, 9); return q(`Programme : choisir un nombre, ${op(b)}, puis multiplier par $${a}$. On obtient $${a * (x + b)}$. Quel nombre a-t-on choisi ?`, valeur(x), "remonter", `On remonte : $${a * (x + b)} \\div ${a} = ${x + b}$, puis $${x + b} ${pm(-b)} = ${x}$.`); },
  () => { const f = entier(3, 15), p = entier(2, 9), n = entier(4, 12), t = choix([true, false]); return t ? q(`Un club demande $${f}$ € d'inscription, puis $${p}$ € par séance. Écrire le prix à payer, en euros, pour $x$ séances.`, L(p, f), "formule", `$${p} \\times x + ${f}$.`) : q(`Un club demande $${f}$ € d'inscription, puis $${p}$ € par séance. Quel est le prix, en euros, pour $${n}$ séances ?`, valeur(p * n + f), "formule", `$${p} \\times ${n} + ${f} = ${p * n + f}$ €.`); },
  () => {
    const [e, t, l] = choix([["l'aire, en cm², d'un carré de côté $x$ cm", "x^2", "x^2"], ["le périmètre, en cm, d'un carré de côté $x$ cm", "4*x", "4x"], ["le périmètre, en cm, d'un rectangle de largeur $x$ cm et de longueur $7$ cm", "2*x+14", "2x + 14"], ["l'aire, en cm², d'un triangle de base $8$ cm et de hauteur $x$ cm", "4*x", "4x"], ["le volume, en cm³, d'un cube d'arête $x$ cm", "x^3", "x^3"], ["le volume, en cm³, d'une pyramide dont la base a une aire de $12$ cm² et dont la hauteur est $x$ cm", "4*x", "4x"]]);
    return q(`Exprimer en fonction de $x$ : ${e}.`, expr(t, l, X), "formule", `On obtient $${l}$.`);
  },
  () => { const a = entier(1, 3), b = entierNonNul(-6, 6), x = choix([-3, -2, -1, 2, 3, 4]); return q(`On calcule $y = ${tri(a, 0, b)}$. Compléter le tableau pour $x = ${x}$.${tableau(["$x$", "$0$", `$${x}$`], ["$y$", `$${b}$`, "?"])}`, valeur(a * x * x + b), "tracer", `$${par(x)}^2 = ${x * x}$, donc $y = ${a === 1 ? "" : `${a} \\times `}${x * x} ${pm(b)} = ${a * x * x + b}$.`); },
  () => { const a = choix([-3, -2, 2, 3, 4]), b = entierNonNul(-6, 6), x = entier(-3, 4), ok = choix([true, false]), y = a * x + b + (ok ? 0 : choix([-2, -1, 1, 2])); return q(`Le point de coordonnées $(${x} \\,;\\, ${y})$ est-il sur le graphique de $y = ${lin(a, b)}$ ?`, ouiNon(ok), "tracer", `Pour $x = ${x}$ : $y = ${a} \\times ${par(x)} ${pm(b)} = ${a * x + b}$.`); },
  () => { const v = [entier(1, 6)]; while (v.length < 6) v.push(choix([1, 2, 3, 4, 5, 6, 7].filter((w) => w !== v[v.length - 1]))); const i = entier(1, 5); return q(`Ce graphique donne la hauteur d'eau dans un bassin, en m, en fonction du temps, en h. Quelle est la hauteur au bout de $${i}$ h, en m ?${trace(v, { noms: ["h", "m"], alt: "Hauteur d'eau en fonction du temps" })}`, valeur(v[i]), "lire", `On part de l'abscisse $${i}$ et on lit l'ordonnée du point : $${v[i]}$ m.`); },
  () => {
    const [e, b, f, c] = choix([
      ["Le prix payé à la pompe dépend du nombre de litres achetés.", "le prix en fonction du nombre de litres", "le nombre de litres en fonction du prix", "C'est le prix qui dépend du nombre de litres."],
      ["L'aire d'un disque dépend de son rayon.", "l'aire en fonction du rayon", "le rayon en fonction de l'aire", "C'est l'aire qui dépend du rayon."],
      ["La distance parcourue à vitesse constante dépend de la durée.", "la distance en fonction de la durée", "la durée en fonction de la distance", "C'est la distance qui dépend de la durée."],
    ]);
    return q(`${e} On exprime donc :`, qcmMelange(b, f), "dependre", c);
  },
  () => {
    const [e, v, c, k] = choix([
      ["Pour remonter un programme de calcul, on effectue les opérations contraires dans l'ordre inverse.", true, "On commence par défaire la dernière opération.", "remonter"],
      ["Multiplier par $3$ puis ajouter $2$ donne le même résultat qu'ajouter $2$ puis multiplier par $3$.", false, "$3x + 2$ et $3(x + 2) = 3x + 6$ sont différents.", "programme"],
      ["Le graphique de $y = x^2$ est une droite.", false, "Les points $(0 \\,;\\, 0)$, $(1 \\,;\\, 1)$ et $(2 \\,;\\, 4)$ ne sont pas alignés.", "tracer"],
      ["Sur le graphique de l'aire en fonction du côté, on place le côté en abscisse.", true, "La grandeur dont dépend l'autre se lit en abscisse.", "dependre"],
      ["Un graphique donne en général des valeurs approchées.", true, "La précision dépend de l'échelle et du tracé.", "lire"],
      ["Le graphique de $y = 2x + 1$ passe par l'origine.", false, "Pour $x = 0$, on trouve $y = 1$.", "tracer"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Un programme de calcul", () => {
    const a = entier(2, 6), b = entierNonNul(-9, 9), x = entier(3, 9), y = -entier(2, 6), z = entier(-5, 9);
    return [`Programme : choisir un nombre, multiplier par $${a}$, puis ${op(b)}.`, [
      q(`Résultat avec $${x}$ :`, valeur(a * x + b), "programme", `$${a} \\times ${x} ${pm(b)} = ${a * x + b}$.`),
      q(`Résultat avec $${y}$ :`, valeur(a * y + b), "programme", `$${a} \\times (${y}) ${pm(b)} = ${a * y + b}$.`),
      q("Résultat avec $x$ :", L(a, b), "programme", `$${lin(a, b)}$.`),
      q(`Quel nombre faut-il choisir pour obtenir $${a * z + b}$ ?`, valeur(z), "remonter", `$${a * z + b} ${pm(-b)} = ${a * z}$, puis $${a * z} \\div ${a} = ${z}$.`),
    ]];
  }),
  exo(1, "La puissance consommée", () => {
    const v = [entier(3, 4), 5, entier(7, 8), 9, entier(6, 7), 4], M = 9;
    return [`Ce graphique donne la puissance électrique utilisée dans une maison, en kW, en fonction du temps, en heures, au cours d'une soirée.${trace(v, { noms: ["h", "kW"], alt: "Puissance en fonction du temps" })}`, [
      q("Quelle est la puissance au bout de $2$ h, en kW ?", valeur(v[2]), "lire", `On lit l'ordonnée $${v[2]}$.`),
      q("Quelle est la puissance la plus élevée, en kW ?", valeur(M), "lire", "C'est l'ordonnée du point le plus haut : $9$."),
      q("Au bout de combien d'heures est-elle atteinte ?", valeur(3), "lire", "Le point le plus haut a pour abscisse $3$."),
    ]];
  }),
  exo(2, "Deux salles de sport", () => {
    const p = entier(3, 5), n = entier(5, 10), q1 = p + entier(2, 4), f = (q1 - p) * n, m = n + entier(1, 5);
    return [`Salle A : $${q1}$ € la séance. Salle B : un abonnement de $${f}$ €, puis $${p}$ € la séance. On note $x$ le nombre de séances.`, [
      q("Prix, en euros, dans la salle A en fonction de $x$ :", L(q1, 0), "formule", `$${q1}x$.`),
      q("Prix, en euros, dans la salle B en fonction de $x$ :", L(p, f), "formule", `$${p}x + ${f}$.`),
      q("Pour combien de séances les deux prix sont-ils égaux ?", valeur(n), "formule", `$${q1}x = ${p}x + ${f}$ donne $${lin(q1 - p, 0)} = ${f}$, donc $x = ${n}$.`),
      q(`Quelle salle est la moins chère pour $${m}$ séances ?`, qcm(["la salle A", "la salle B"], 1), "dependre", `Salle A : $${q1 * m}$ €. Salle B : $${p * m + f}$ €.`),
    ]];
  }),
  exo(2, "Du tableau au graphique", () => {
    const a = choix([-2, 2, 3]), b = entierNonNul(-4, 4), x = [-1, 0, 2], y = x.map((t) => a * t + b);
    return [`On veut tracer le graphique de $y = ${lin(a, b)}$.${tableau(["$x$", ...x.map((t) => `$${t}$`)], ["$y$", "?", "?", "?"])}`, [
      ...x.map((t, i) => q(`Valeur de $y$ pour $x = ${t}$ :`, valeur(y[i]), "tracer", `$${a} \\times ${par(t)} ${pm(b)} = ${y[i]}$.`)),
      q("Quel point est sur le graphique ?", qcmMelange(`$(1 \\,;\\, ${a + b})$`, `$(1 \\,;\\, ${a + b + 1})$`, `$(1 \\,;\\, ${a + b - 2})$`), "tracer", `Pour $x = 1$ : $y = ${a} ${pm(b)} = ${a + b}$.`),
    ]];
  }),
  exo(3, "Une bougie qui brûle", () => {
    const v = choix([1.5, 2, 2.5]), t = 2 * entier(3, 6), H = v * t, k = 2 * entier(1, 2);
    return [`Une bougie de $${H}$ cm diminue de $${nb(v)}$ cm par heure. On note $x$ la durée de combustion, en heures.`, [
      q("Hauteur de la bougie, en cm, en fonction de $x$ :", expr(`${H}-${v}*x`, `${H} - ${nb(v)}x`, X), "formule", `On enlève $${nb(v)}$ cm par heure : $${H} - ${nb(v)}x$.`),
      q(`Hauteur au bout de $${k}$ h, en cm :`, valeur(H - v * k), "formule", `$${H} - ${nb(v)} \\times ${k} = ${nb(H - v * k)}$ cm.`),
      q("Au bout de combien d'heures est-elle entièrement consumée ?", valeur(t), "remonter", `$${H} \\div ${nb(v)} = ${t}$ h.`),
      q("La hauteur est-elle proportionnelle à la durée ?", ouiNon(false), "dependre", `Pour une durée nulle, la hauteur n'est pas nulle : elle vaut $${H}$ cm.`),
    ]];
  }),
  exo(3, "L'aire d'un enclos", () => {
    const d = choix([5, 6, 7, 8]), P = 2 * d, x = entier(1, 2), f = (t) => t * (d - t), m = d / 2;
    return [`Avec $${P}$ m de grillage, on ferme un enclos rectangulaire. On note $x$ sa largeur, en m. Le graphique donne son aire, en m².${repere({ x: [0, d], y: [0, Math.ceil(f(m)) + 1], ux: 44, uy: 16, courbes: [{ f }], noms: ["m", "m²"], alt: "Aire en fonction de la largeur" })}`, [
      q("Longueur de l'enclos, en m, en fonction de $x$ :", expr(`${d}-x`, `${d} - x`, X), "formule", `La largeur et la longueur ont pour somme $${P} \\div 2 = ${d}$ m.`),
      q(`Aire pour $x = ${x}$, en m² :`, valeur(f(x)), "formule", `$${x} \\times ${d - x} = ${f(x)}$ m².`),
      q("Pour quelle largeur, en m, l'aire est-elle la plus grande ?", valeur(m), "lire", `On lit l'abscisse du point le plus haut : $${nb(m)}$. L'enclos est alors carré.`),
      q("Quelle est alors l'aire, en m² ?", valeur(m * m), "formule", `$${nb(m)} \\times ${nb(m)} = ${nb(m * m)}$ m².`),
    ]];
  }),
  exo(4, "Un programme avec un carré", () => {
    const a = entier(1, 5), t = entier(2, 6), s = -entier(1, 4), r = entier(3, 7);
    return [`Programme : choisir un nombre, l'élever au carré, ajouter $${2 * a}$ fois le nombre choisi.`, [
      q(`Résultat avec $${t}$ :`, valeur(t * t + 2 * a * t), "programme", `$${t}^2 + ${2 * a} \\times ${t} = ${t * t + 2 * a * t}$.`),
      q(`Résultat avec $${s}$ :`, valeur(s * s + 2 * a * s), "programme", `$(${s})^2 + ${2 * a} \\times (${s}) = ${s * s} - ${-2 * a * s} = ${s * s + 2 * a * s}$.`),
      q("Résultat en fonction de $x$ :", expr(triT(1, 2 * a, 0), tri(1, 2 * a, 0), X), "programme", `$${tri(1, 2 * a, 0)}$.`),
      q(`Avec quel nombre positif obtient-on $${r * r + 2 * a * r}$ ? On pourra faire des essais.`, valeur(r), "remonter", `$${r}^2 + ${2 * a} \\times ${r} = ${r * r + 2 * a * r}$, et le résultat augmente avec le nombre positif choisi.`),
    ]];
  }),
  exo(4, "Un trajet à vélo", () => {
    const a = entier(3, 5), b = a + entier(2, 4), v = [0, a, a, b, 0];
    return [`Ce graphique donne la distance au domicile d'un cycliste, en km, en fonction du temps. Une unité en abscisse représente $15$ min.${trace(v, { ux: 60, noms: ["× 15 min", "km"], alt: "Distance au domicile en fonction du temps" })}`, [
      q("Pendant combien de minutes s'est-il arrêté ?", valeur(15), "lire", "La distance ne change pas entre les abscisses $1$ et $2$ : $15$ min."),
      q("À quelle distance maximale de chez lui est-il allé, en km ?", valeur(b), "lire", `C'est l'ordonnée la plus grande : $${b}$ km.`),
      q("Vitesse moyenne pendant le premier quart d'heure, en km/h :", valeur(4 * a), "dependre", `$${a}$ km en $15$ min, donc $4 \\times ${a} = ${4 * a}$ km en $1$ h.`),
      q("Quelle distance a-t-il parcourue en tout, en km ?", valeur(2 * b), "lire", `$${b}$ km à l'aller et $${b}$ km au retour.`),
    ]];
  }),
  exo(5, "La boîte sans couvercle", () => {
    const c = choix([12, 18, 24]), x = c / 6, y = choix([1, 3, 5].filter((t) => t !== x && t < c / 2)), f = (t) => t * (c - 2 * t) ** 2;
    return [`Dans un carré de carton de $${c}$ cm de côté, on découpe à chaque coin un carré de côté $x$ cm. On plie pour former une boîte sans couvercle.`, [
      q("Côté du fond de la boîte, en cm, en fonction de $x$ :", expr(`${c}-2*x`, `${c} - 2x`, X), "formule", `On enlève $x$ de chaque côté : $${c} - 2x$.`),
      q(`Volume de la boîte pour $x = ${y}$, en cm³ :`, valeur(f(y)), "formule", `$${c - 2 * y}^2 \\times ${y} = ${f(y)}$ cm³.`),
      q(`Volume de la boîte pour $x = ${x}$, en cm³ :`, valeur(f(x)), "formule", `$${c - 2 * x}^2 \\times ${x} = ${f(x)}$ cm³.`),
      q("À partir de quelle valeur de $x$, en cm, ne peut-on plus former de boîte ?", valeur(c / 2), "dependre", `Le fond a un côté nul quand $2x = ${c}$, soit $x = ${c / 2}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
