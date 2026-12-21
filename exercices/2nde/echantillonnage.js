// Banque d'exercices interactifs : Seconde, Échantillonnage.
import { entier, choix, nb, texFrac, valeur, fraction, expr, arrondie, arrondi, qcm, qcmMelange, vraiFaux } from "../outils.js";

const competences = {
  echantillon: { libelle: "Échantillon, fréquence observée", partie: "Cours", titre: "1. Échantillon d'une expérience à deux issues" },
  fluctuation: { libelle: "Fluctuation d'échantillonnage", partie: "Cours", titre: "2. Fluctuation d'échantillonnage" },
  grandsNombres: { libelle: "Loi des grands nombres", partie: "Cours", titre: "3. Loi des grands nombres" },
  intervalle: { libelle: "Intervalle [p − 1/√n ; p + 1/√n]", partie: "Cours", titre: "4. Ordre de grandeur de la fluctuation" },
  conforme: { libelle: "Juger si un échantillon est conforme à un modèle", partie: "Fiches méthodes", titre: "Juger si un échantillon est conforme à un modèle" },
  estimer: { libelle: "Estimer une proportion inconnue", partie: "Fiches méthodes", titre: "Estimer une proportion inconnue" },
  taille: { libelle: "Choisir la taille d'un échantillon", partie: "Fiches méthodes", titre: "Choisir la taille d'un échantillon" },
  simuler: { libelle: "Simuler un échantillon en Python", partie: "Fiches méthodes", titre: "Simuler un échantillon en Python" },
};

const N = [25, 100, 400, 625, 900, 1600, 2500, 10000];
const code = (l) => "\n\n```python\n" + l.join("\n") + "\n```\n\n";

const automatismes = [
  () => {
    const n = choix([50, 100, 200, 250, 400, 500]), k = entier(Math.round(n * 0.2), Math.round(n * 0.8));
    return { texte: `Sur un échantillon de taille $${n}$, on observe $${k}$ succès. Fréquence observée (en écriture décimale) :`, reponse: valeur(k / n), competence: "echantillon", correction: `$f = \\dfrac{${k}}{${n}} = ${nb(k / n)}$.` };
  },
  () => {
    const n = choix(N);
    return { texte: `Pour un échantillon de taille $n = ${n}$, que vaut $\\dfrac{1}{\\sqrt{n}}$ ?`, reponse: valeur(1 / Math.sqrt(n)), competence: "intervalle", correction: `$\\sqrt{${n}} = ${Math.sqrt(n)}$, donc $\\dfrac{1}{${Math.sqrt(n)}} = ${nb(1 / Math.sqrt(n))}$.` };
  },
  () => {
    const n = choix(N), p = choix([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]), i = entier(0, 1);
    const e = 1 / Math.sqrt(n);
    return { texte: `$p = ${nb(p)}$ et $n = ${n}$. ${i ? "Borne supérieure" : "Borne inférieure"} de l'intervalle $\\left[p - \\dfrac{1}{\\sqrt{n}}\\,;p + \\dfrac{1}{\\sqrt{n}}\\right]$ :`, reponse: valeur(Math.round((p + (i ? e : -e)) * 1e6) / 1e6), competence: "intervalle", correction: `$${nb(p)} ${i ? "+" : "-"} ${nb(e)} = ${nb(Math.round((p + (i ? e : -e)) * 1e6) / 1e6)}$.` };
  },
  () => {
    const e = choix([0.1, 0.05, 0.04, 0.02, 0.01]);
    return { texte: `Quelle taille $n$ d'échantillon donne $\\dfrac{1}{\\sqrt{n}} = ${nb(e)}$ ?`, reponse: valeur(Math.round(1 / (e * e))), competence: "taille", correction: `$\\sqrt{n} = \\dfrac{1}{${nb(e)}} = ${Math.round(1 / e)}$, donc $n = ${Math.round(1 / (e * e))}$.` };
  },
  () => {
    const k = choix([2, 3, 4, 5, 10]);
    return { texte: `Par combien faut-il multiplier la taille d'un échantillon pour diviser l'amplitude $\\dfrac{2}{\\sqrt{n}}$ par $${k}$ ?`, reponse: valeur(k * k), competence: "taille", correction: `$\\dfrac{2}{\\sqrt{${k * k}n}} = \\dfrac{1}{${k}} \\times \\dfrac{2}{\\sqrt{n}}$ : il faut multiplier $n$ par $${k * k}$.` };
  },
  () => {
    const n = choix([100, 400, 2500]), p = choix([0.3, 0.4, 0.5, 0.6]), e = 1 / Math.sqrt(n), dedans = choix([true, false]);
    const f = Math.round((dedans ? p + (choix([-1, 1]) * e) / 2 : p + choix([-1, 1]) * e * 1.6) * 1000) / 1000;
    return { texte: `Modèle : $p = ${nb(p)}$. Sur un échantillon de taille $${n}$, la fréquence observée est $${nb(f)}$. L'échantillon est-il « conforme » au modèle (au sens de l'intervalle $\\left[p \\pm \\dfrac{1}{\\sqrt{n}}\\right]$) ?`, reponse: qcm(["Oui", "Non"], Math.abs(f - p) <= e ? 0 : 1), competence: "conforme", correction: `$\\dfrac{1}{\\sqrt{${n}}} = ${nb(e)}$ : intervalle $[${nb(Math.round((p - e) * 1e4) / 1e4)}\\,;${nb(Math.round((p + e) * 1e4) / 1e4)}]$. $${nb(f)}$ ${Math.abs(f - p) <= e ? "y appartient" : "n'y appartient pas : on peut douter du modèle"}.` };
  },
  () => {
    const [e, v, c, comp] = choix([
      ["Deux échantillons de même taille donnent toujours la même fréquence.", false, "C'est la fluctuation d'échantillonnage : les fréquences varient d'un échantillon à l'autre.", "fluctuation"],
      ["Plus la taille de l'échantillon est grande, plus la fréquence observée a tendance à se rapprocher de la probabilité.", true, "C'est la loi des grands nombres.", "grandsNombres"],
      ["La fluctuation d'échantillonnage diminue quand la taille de l'échantillon augmente.", true, "Son ordre de grandeur est $\\dfrac{1}{\\sqrt{n}}$.", "fluctuation"],
      ["Après 10 « pile » consécutifs, « face » devient plus probable.", false, "Les lancers sont indépendants : la probabilité reste $\\dfrac{1}{2}$.", "grandsNombres"],
      ["Environ $95\\,\\%$ des échantillons de taille $n$ ont une fréquence dans $\\left[p - \\dfrac{1}{\\sqrt{n}}\\,;p + \\dfrac{1}{\\sqrt{n}}\\right]$.", true, "C'est l'ordre de grandeur admis en Seconde (pour $n$ assez grand).", "intervalle"],
    ]);
    return { texte: `Vrai ou faux : ${e}`, reponse: vraiFaux(v), competence: comp, correction: c };
  },
  () => {
    const n = choix([100, 400, 2500]), f = Math.round(entier(25, 75)) / 100, e = 1 / Math.sqrt(n), i = entier(0, 1);
    return { texte: `Sur un échantillon de taille $${n}$, la fréquence observée est $${nb(f)}$. ${i ? "Borne supérieure" : "Borne inférieure"} de la fourchette d'estimation $\\left[f - \\dfrac{1}{\\sqrt{n}}\\,;f + \\dfrac{1}{\\sqrt{n}}\\right]$ :`, reponse: valeur(Math.round((f + (i ? e : -e)) * 1e6) / 1e6), competence: "estimer", correction: `$${nb(f)} ${i ? "+" : "-"} ${nb(e)} = ${nb(Math.round((f + (i ? e : -e)) * 1e6) / 1e6)}$.` };
  },
  () => {
    const s = choix([0.3, 0.5, 0.25, 0.7]);
    return { texte: `Dans le programme ci-dessous, quelle est la probabilité qu'un tour de boucle ajoute $1$ à \`c\` ?${code(["from random import random", "c = 0", "for i in range(100):", `    if random() < ${s}:`, "        c = c + 1"])}`, reponse: valeur(s), competence: "simuler", correction: `\`random()\` renvoie un réel uniforme dans $[0\\,;1[$ : $P(\\text{random()} < ${nb(s)}) = ${nb(s)}$.` };
  },
  () => {
    const n = choix([50, 100, 200, 1000]);
    return { texte: `Le programme suivant simule un échantillon. Quelle est sa taille ?${code(["from random import randint", "s = 0", `for k in range(${n}):`, "    if randint(1, 6) == 6:", "        s = s + 1", `print(s / ${n})`])}`, reponse: valeur(n), competence: "simuler", correction: `La boucle tourne $${n}$ fois : échantillon de taille $${n}$ ; le programme affiche la fréquence de « 6 ».` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const n = choix([100, 400, 2500]), p = choix([0.2, 0.25, 0.4, 0.5]), e = 1 / Math.sqrt(n);
    return {
      titre: "Intervalle de fluctuation",
      enonce: `Une pièce donne « pile » avec la probabilité $p = ${nb(p)}$. On la lance $${n}$ fois.`,
      questions: [
        { texte: "$\\dfrac{1}{\\sqrt{n}} = \\dots$", reponse: valeur(e), competence: "intervalle", correction: `$\\dfrac{1}{${Math.sqrt(n)}} = ${nb(e)}$.` },
        { texte: "Borne inférieure de l'intervalle :", reponse: valeur(Math.round((p - e) * 1e6) / 1e6), competence: "intervalle", correction: `$${nb(p)} - ${nb(e)} = ${nb(Math.round((p - e) * 1e6) / 1e6)}$.` },
        { texte: "Borne supérieure :", reponse: valeur(Math.round((p + e) * 1e6) / 1e6), competence: "intervalle", correction: `$${nb(p)} + ${nb(e)} = ${nb(Math.round((p + e) * 1e6) / 1e6)}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const f = [entier(40, 60), entier(40, 60), entier(40, 60), entier(40, 60), entier(40, 60)];
    return {
      titre: "Fluctuation de plusieurs échantillons",
      enonce: `Cinq élèves lancent chacun $100$ fois une pièce équilibrée et obtiennent respectivement $${f.join("$, $")}$ « pile ».`,
      questions: [
        { texte: "Fréquence de « pile » sur les $500$ lancers réunis :", reponse: valeur(f.reduce((a, b) => a + b, 0) / 500), competence: "grandsNombres", correction: `$\\dfrac{${f.reduce((a, b) => a + b, 0)}}{500} = ${nb(f.reduce((a, b) => a + b, 0) / 500)}$.` },
        { texte: "Écart entre la plus grande et la plus petite fréquence observée :", reponse: valeur((Math.max(...f) - Math.min(...f)) / 100), competence: "fluctuation", correction: `$${nb(Math.max(...f) / 100)} - ${nb(Math.min(...f) / 100)} = ${nb((Math.max(...f) - Math.min(...f)) / 100)}$.` },
        { texte: "Ces différences entre élèves s'expliquent par :", reponse: qcmMelange("la fluctuation d'échantillonnage", "une pièce truquée", "une erreur de calcul"), competence: "fluctuation", correction: "Des échantillons différents donnent des fréquences différentes." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = choix([400, 625, 900]), p = choix([0.5, 0.52, 0.6]), e = 1 / Math.sqrt(n), ok = choix([true, false]);
    const k = Math.round(n * (ok ? p + e / 3 : p + 1.5 * e));
    const f = k / n;
    return {
      titre: "Un échantillon est-il conforme ?",
      enonce: `Selon un fabricant, $${nb(p * 100)}\\,\\%$ de ses ampoules durent plus de 5 ans. Sur un échantillon de $${n}$ ampoules, $${k}$ ont duré plus de 5 ans.`,
      questions: [
        { texte: "Fréquence observée (valeur exacte) :", reponse: fraction(k, n), competence: "echantillon", correction: `$\\dfrac{${k}}{${n}} ${Number.isInteger(f * 1e4) ? `= ${nb(f)}` : `\\approx ${arrondi(f, 4)}`}$.` },
        { texte: "Borne supérieure de l'intervalle $\\left[p - \\dfrac{1}{\\sqrt{n}}\\,;p + \\dfrac{1}{\\sqrt{n}}\\right]$ (au millième) :", reponse: arrondie(p + e, 3), competence: "intervalle", correction: `$${nb(p)} + \\dfrac{1}{${Math.sqrt(n)}} \\approx ${arrondi(p + e, 3)}$.` },
        { texte: "L'échantillon est-il conforme à l'affirmation ?", reponse: qcm(["Oui", "Non"], Math.abs(f - p) <= e ? 0 : 1), competence: "conforme", correction: Math.abs(f - p) <= e ? "La fréquence est dans l'intervalle." : "La fréquence est hors de l'intervalle : l'affirmation est mise en doute (au risque d'environ 5 %)." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = choix([400, 625, 1600]), k = entier(Math.round(n * 0.3), Math.round(n * 0.6)), f = k / n, e = 1 / Math.sqrt(n);
    return {
      titre: "Estimer une proportion",
      enonce: `Dans un sondage auprès de $${n}$ personnes choisies au hasard, $${k}$ déclarent pratiquer un sport.`,
      questions: [
        { texte: "Fréquence observée :", reponse: valeur(f), competence: "echantillon", correction: `$\\dfrac{${k}}{${n}} = ${nb(f)}$.` },
        { texte: "Borne inférieure de la fourchette d'estimation de $p$ :", reponse: valeur(Math.round((f - e) * 1e6) / 1e6), competence: "estimer", correction: `$f - \\dfrac{1}{\\sqrt{n}} = ${nb(f)} - ${nb(e)} = ${nb(Math.round((f - e) * 1e6) / 1e6)}$.` },
        { texte: "Amplitude de la fourchette :", reponse: valeur(2 * e), competence: "estimer", correction: `$\\dfrac{2}{\\sqrt{${n}}} = ${nb(2 * e)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = choix([0.1, 0.05, 0.04, 0.02]);
    return {
      titre: "Taille d'un sondage",
      enonce: `On veut une fourchette d'estimation $\\left[f - \\dfrac{1}{\\sqrt{n}}\\,;f + \\dfrac{1}{\\sqrt{n}}\\right]$ d'amplitude au plus $${nb(a)}$.`,
      questions: [
        { texte: "Valeur maximale de $\\dfrac{1}{\\sqrt{n}}$ :", reponse: valeur(a / 2), competence: "taille", correction: `L'amplitude est $\\dfrac{2}{\\sqrt{n}} \\leqslant ${nb(a)}$.` },
        { texte: "Taille minimale $n$ :", reponse: valeur(Math.round(4 / (a * a))), competence: "taille", correction: `$\\sqrt{n} \\geqslant \\dfrac{2}{${nb(a)}} = ${Math.round(2 / a)}$, donc $n \\geqslant ${Math.round(4 / (a * a))}$.` },
        { texte: "Pour diviser cette amplitude par 2, la taille doit être multipliée par :", reponse: valeur(4), competence: "taille", correction: "$\\sqrt{4n} = 2\\sqrt{n}$." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const s = choix([1, 2, 3, 4, 5]);
    return {
      titre: "Lire une simulation",
      enonce: `On considère le programme :${code(["from random import randint", "def echantillon(n):", "    c = 0", "    for i in range(n):", `        if randint(1, 6) <= ${s}:`, "            c = c + 1", "    return c / n"])}`,
      questions: [
        { texte: "Probabilité qu'un tour de boucle augmente `c` :", reponse: fraction(s, 6), competence: "simuler", correction: `$P(\\text{dé} \\leqslant ${s}) = \\dfrac{${s}}{6}${s % 2 === 0 || s === 3 ? ` = ${texFrac(s, 6)}` : ""}$.` },
        { texte: "La fonction renvoie :", reponse: qcmMelange("une fréquence", "un effectif", "une probabilité exacte"), competence: "simuler", correction: "`c / n` est la fréquence de succès dans l'échantillon." },
        { texte: "Pour `n = 10000`, le résultat sera probablement proche de (au centième) :", reponse: arrondie(s / 6, 2), competence: "grandsNombres", correction: `Loi des grands nombres : proche de $\\dfrac{${s}}{6} \\approx ${arrondi(s / 6, 2)}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const n = choix([100, 400]), N2 = 100, p = 0.5, e = 1 / Math.sqrt(n), dedans = entier(91, 99);
    return {
      titre: "Simuler N échantillons",
      enonce: `On simule $${N2}$ échantillons de taille $${n}$ de lancers d'une pièce équilibrée. $${dedans}$ fréquences tombent dans $[0{,}5 - ${nb(e)}\\,;0{,}5 + ${nb(e)}]$.`,
      questions: [
        { texte: "Proportion d'échantillons dans l'intervalle :", reponse: valeur(dedans / 100), competence: "intervalle", correction: `$\\dfrac{${dedans}}{100} = ${nb(dedans / 100)}$.` },
        { texte: "Ce résultat est-il cohérent avec le « environ 95 % » du cours ?", reponse: qcm(["Oui", "Non"], 0), competence: "fluctuation", correction: "Une proportion entre 91 % et 99 % sur 100 échantillons est tout à fait normale : elle fluctue elle aussi." },
        { texte: `Largeur de l'intervalle pour des échantillons de taille $${4 * n}$ :`, reponse: valeur(1 / Math.sqrt(n)), competence: "taille", correction: `$\\dfrac{2}{\\sqrt{${4 * n}}} = \\dfrac{1}{\\sqrt{${n}}} = ${nb(e)}$ : deux fois plus étroit.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const n = 400, p = choix([0.1, 0.15, 0.2]), k = Math.round(n * (p + choix([0.08, 0.1, 0.12])));
    const f = k / n, e = 1 / Math.sqrt(n);
    return {
      titre: "Un cas suspect",
      enonce: `Dans une région, la proportion de personnes allergiques est $${nb(p)}$. Dans une ville de cette région, sur $${n}$ personnes choisies au hasard, $${k}$ sont allergiques.`,
      questions: [
        { texte: "Fréquence observée :", reponse: valeur(f), competence: "echantillon", correction: `$\\dfrac{${k}}{${n}} = ${nb(f)}$.` },
        { texte: "Borne supérieure de l'intervalle $\\left[p \\pm \\dfrac{1}{\\sqrt{n}}\\right]$ :", reponse: valeur(Math.round((p + e) * 1000) / 1000), competence: "intervalle", correction: `$${nb(p)} + ${nb(e)} = ${nb(Math.round((p + e) * 1000) / 1000)}$.` },
        { texte: "Peut-on penser que cette ville est particulièrement touchée ?", reponse: qcm(["Oui", "Non"], f > p + e ? 0 : 1), competence: "conforme", correction: f > p + e ? "La fréquence dépasse l'intervalle : l'écart est significatif." : "La fréquence reste dans l'intervalle : l'écart peut s'expliquer par la fluctuation." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const f1 = entier(40, 50) / 100, f2 = entier(52, 62) / 100, n = choix([400, 625, 2500]), e = 1 / Math.sqrt(n);
    const chevauche = f1 + e >= f2 - e;
    return {
      titre: "Comparer deux sondages",
      enonce: `Deux sondages de taille $${n}$ donnent pour un candidat les fréquences $${nb(f1)}$ (avant un débat) et $${nb(f2)}$ (après).`,
      questions: [
        { texte: "Borne supérieure de la fourchette du premier sondage :", reponse: valeur(Math.round((f1 + e) * 1e6) / 1e6), competence: "estimer", correction: `$${nb(f1)} + ${nb(e)} = ${nb(Math.round((f1 + e) * 1e6) / 1e6)}$.` },
        { texte: "Borne inférieure de la fourchette du second :", reponse: valeur(Math.round((f2 - e) * 1e6) / 1e6), competence: "estimer", correction: `$${nb(f2)} - ${nb(e)} = ${nb(Math.round((f2 - e) * 1e6) / 1e6)}$.` },
        { texte: "Les deux fourchettes sont-elles disjointes ?", reponse: qcm(["Oui", "Non"], chevauche ? 1 : 0), competence: "estimer", correction: chevauche ? "Elles se chevauchent : on ne peut pas conclure à une évolution réelle." : "Elles sont disjointes : l'évolution est significative." },
        { texte: "Taille minimale pour des fourchettes d'amplitude au plus $0{,}04$ :", reponse: valeur(2500), competence: "taille", correction: "$\\dfrac{2}{\\sqrt{n}} \\leqslant 0{,}04 \\iff \\sqrt{n} \\geqslant 50 \\iff n \\geqslant 2500$." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
