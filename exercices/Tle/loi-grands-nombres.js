// Banque d'exercices interactifs : Terminale, Concentration, loi des grands nombres.
import { entier, choix, nb, texFrac, frac, valeur, fraction, qcm, qcmMelange } from "../outils.js";

const competences = {
  ecart: { libelle: "L'écart type comme unité de dispersion", partie: "Cours", titre: "1. L'écart type" },
  bt: { libelle: "Inégalité de Bienaymé-Tchebychev", partie: "Fiches méthodes", titre: "Appliquer l'inégalité" },
  concentration: { libelle: "Inégalité de concentration", partie: "Cours", titre: "3. Inégalité de concentration" },
  lgn: { libelle: "Loi des grands nombres", partie: "Fiches méthodes", titre: "Rédiger avec la loi" },
  taille: { libelle: "Choisir une taille d'échantillon", partie: "Fiches méthodes", titre: "Déterminer une taille" },
};

const automatismes = [
  () => {
    const V = entier(1, 20), d = entier(2, 10);
    return {
      texte: `$V(X) = ${V}$. D'après Bienaymé-Tchebychev, $P(|X - E(X)| \\geq ${d}) \\leq \\dots$`,
      reponse: fraction(V, d * d), competence: "bt",
      correction: `$P(|X - \\mu| \\geq \\delta) \\leq \\dfrac{V(X)}{\\delta^2} = \\dfrac{${V}}{${d * d}}${frac(V, d * d).q !== d * d ? ` = ${texFrac(V, d * d)}` : ""}$.`,
    };
  },
  () => {
    const d = entier(3, 10), V = entier(1, Math.min(20, d * d - 1)), m = entier(-10, 50);
    return {
      texte: `$E(X) = ${m}$ et $V(X) = ${V}$. Minorer $P(${m - d} < X < ${m + d})$ par Bienaymé-Tchebychev.`,
      reponse: fraction(d * d - V, d * d), competence: "bt",
      correction: `$P(|X - ${m}| < ${d}) = 1 - P(|X - ${m}| \\geq ${d}) \\geq 1 - \\dfrac{${V}}{${d * d}} = ${texFrac(d * d - V, d * d)}$.`,
    };
  },
  () => {
    const k = entier(2, 5);
    return {
      texte: `D'après Bienaymé-Tchebychev, $P(|X - \\mu| \\geq ${k}\\sigma) \\leq \\dots$`,
      reponse: fraction(1, k * k), competence: "ecart",
      correction: `Avec $\\delta = ${k}\\sigma$ : $\\dfrac{\\sigma^2}{${k * k}\\sigma^2} = \\dfrac{1}{${k * k}}$.`,
    };
  },
  () => {
    const V = entier(1, 10), n = choix([10, 50, 100, 200, 1000]), d = choix([0.1, 0.5, 1, 0.2]);
    const b = V / (n * d * d);
    if (b >= 1) return automatismes[3]();
    return {
      texte: `$M_n$ est la moyenne d'un échantillon de taille $${n}$ d'une loi de variance $${V}$. D'après l'inégalité de concentration, $P(|M_n - \\mu| \\geq ${nb(d)}) \\leq \\dots$`,
      reponse: valeur(b), competence: "concentration",
      correction: `$\\dfrac{V(X)}{n\\delta^2} = \\dfrac{${V}}{${n} \\times ${nb(d * d)}} = ${nb(b)}$.`,
    };
  },
  () => {
    const V = entier(1, 10), d = choix([0.1, 0.2, 0.5]), a = choix([0.05, 0.1, 0.01]);
    const n = Math.ceil(V / (a * d * d) - 1e-9);
    return {
      texte: `Loi de variance $${V}$. Plus petite taille $n$ d'échantillon garantie par l'inégalité de concentration pour que $P(|M_n - \\mu| \\geq ${nb(d)}) \\leq ${nb(a)}$ ?`,
      reponse: valeur(n), competence: "taille",
      correction: `Il suffit que $\\dfrac{${V}}{n \\times ${nb(d * d)}} \\leq ${nb(a)}$, soit $n \\geq \\dfrac{${V}}{${nb(a)} \\times ${nb(d * d)}} = ${nb(V / (a * d * d))}$. Donc $n = ${n}$.`,
    };
  },
  () => {
    const V = entier(2, 20), n = choix([4, 5, 10, 20, 100]);
    return {
      texte: `$V(X) = ${V}$. Variance de la moyenne $M_n$ d'un échantillon de taille $${n}$ ?`,
      reponse: fraction(V, n), competence: "concentration",
      correction: `$V(M_n) = \\dfrac{V(X)}{n} = ${texFrac(V, n)}$.`,
    };
  },
  () => {
    const [t, bon, c] = choix([
      ["Quand $n$ tend vers $+\\infty$, $P(|M_n - \\mu| \\geq \\delta)$ tend vers $0$ pour tout $\\delta > 0$.", true, "C'est la loi faible des grands nombres."],
      ["Quand $n$ tend vers $+\\infty$, $M_n$ est toujours égal à $\\mu$.", false, "$M_n$ reste aléatoire : c'est seulement la probabilité de s'écarter de $\\mu$ qui tend vers $0$."],
      ["L'inégalité de Bienaymé-Tchebychev donne la valeur exacte de $P(|X - \\mu| \\geq \\delta)$.", false, "Elle donne seulement une majoration, souvent grossière."],
      ["Plus l'échantillon est grand, plus la moyenne $M_n$ est concentrée autour de $\\mu$.", true, "$V(M_n) = \\dfrac{V(X)}{n}$ diminue quand $n$ augmente."],
      ["Pour $\\delta \\leq \\sigma$, l'inégalité de Bienaymé-Tchebychev n'apporte aucune information.", true, "Le majorant $\\dfrac{\\sigma^2}{\\delta^2}$ vaut alors au moins $1$."],
    ]);
    return { texte: `Vrai ou faux ? ${t}`, reponse: qcm(["Vrai", "Faux"], bon ? 0 : 1), competence: "lgn", correction: c };
  },
  () => {
    const n = choix([100, 200, 400, 500]), p = choix([0.1, 0.2, 0.25, 0.5]), d = choix([10, 20, 25]);
    const V = n * p * (1 - p);
    return {
      texte: `$X$ suit $\\mathcal{B}(${n}\\,;${nb(p)})$. Majorer $P(|X - ${nb(n * p)}| \\geq ${d})$ par Bienaymé-Tchebychev.`,
      reponse: valeur(V / (d * d)), competence: "bt",
      correction: `$E(X) = ${nb(n * p)}$ et $V(X) = np(1 - p) = ${nb(V)}$. Majorant : $\\dfrac{${nb(V)}}{${d * d}} = ${nb(V / (d * d))}$.`,
    };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const m = entier(20, 80), V = entier(4, 25), d = entier(6, 12);
    return {
      titre: "Inégalité de Bienaymé-Tchebychev",
      enonce: `Le temps d'attente $X$ (en minutes) a pour espérance $${m}$ et pour variance $${V}$.`,
      questions: [
        { texte: "Écart type de $X$ (valeur exacte) :", reponse: { type: "expr", attendu: `sqrt(${V})`, tex: Number.isInteger(Math.sqrt(V)) ? String(Math.sqrt(V)) : `\\sqrt{${V}}`, lettres: [] }, competence: "ecart", correction: `$\\sigma = \\sqrt{${V}}$.` },
        { texte: `Majorant de $P(|X - ${m}| \\geq ${d})$ :`, reponse: fraction(V, d * d), competence: "bt", correction: `$\\dfrac{${V}}{${d * d}}$.` },
        { texte: `Minorant de $P(${m - d} < X < ${m + d})$ :`, reponse: fraction(d * d - V, d * d), competence: "bt", correction: `$1 - \\dfrac{${V}}{${d * d}} = ${texFrac(d * d - V, d * d)}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const m = entier(2, 10), V = entier(1, 9), n = choix([50, 100, 200, 500]), d = choix([0.5, 1]);
    return {
      titre: "Inégalité de concentration",
      enonce: `On simule $${n}$ fois, de façon indépendante, une variable $X$ d'espérance $${m}$ et de variance $${V}$. $M$ est la moyenne obtenue.`,
      questions: [
        { texte: "$E(M) = \\dots$", reponse: valeur(m), competence: "concentration", correction: `$E(M) = E(X) = ${m}$.` },
        { texte: "$V(M) = \\dots$", reponse: fraction(V, n), competence: "concentration", correction: `$V(M) = \\dfrac{${V}}{${n}}$.` },
        { texte: `Majorant de $P(|M - ${m}| \\geq ${nb(d)})$ :`, reponse: valeur(V / (n * d * d)), competence: "concentration", correction: `$\\dfrac{${V}}{${n} \\times ${nb(d * d)}} = ${nb(V / (n * d * d))}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const p = choix([0.2, 0.3, 0.4, 0.5]), d = choix([0.05, 0.1]), a = choix([0.05, 0.1]);
    const V = p * (1 - p), n = Math.ceil(V / (a * d * d) - 1e-9);
    return {
      titre: "Taille d'échantillon",
      enonce: `Une pièce est défectueuse avec la probabilité $${nb(p)}$. On note $X_i$ la variable qui vaut $1$ si la $i$-ème pièce est défectueuse, $0$ sinon, et $F_n$ la fréquence de pièces défectueuses sur $n$ pièces.`,
      questions: [
        { texte: "$V(X_i) = \\dots$", reponse: valeur(V), competence: "ecart", correction: `Loi de Bernoulli : $p(1 - p) = ${nb(V)}$.` },
        { texte: `Majorant de $P(|F_n - ${nb(p)}| \\geq ${nb(d)})$ en fonction de $n$ :`, reponse: { type: "expr", attendu: `${V}/(n*${d * d})`, tex: `\\dfrac{${nb(V / (d * d))}}{n}`, lettres: ["n"] }, competence: "concentration", correction: `$\\dfrac{${nb(V)}}{n \\times ${nb(d * d)}} = \\dfrac{${nb(V / (d * d))}}{n}$.` },
        { texte: `Plus petit $n$ garanti pour que cette probabilité soit au plus $${nb(a)}$ :`, reponse: valeur(n), competence: "taille", correction: `$\\dfrac{${nb(V / (d * d))}}{n} \\leq ${nb(a)} \\iff n \\geq ${nb(V / (a * d * d))}$, donc $n = ${n}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const n = choix([100, 400, 900]), p = choix([0.2, 0.5]), k = choix([2, 3]);
    const E = n * p, V = n * p * (1 - p), s = Math.sqrt(V);
    return {
      titre: "Intervalle autour de l'espérance",
      enonce: `$X$ suit la loi $\\mathcal{B}(${n}\\,;${nb(p)})$.`,
      questions: [
        { texte: "$E(X) = \\dots$", reponse: valeur(E), competence: "ecart", correction: `$np = ${nb(E)}$.` },
        { texte: "$\\sigma(X) = \\dots$", reponse: valeur(s), competence: "ecart", correction: `$\\sqrt{np(1 - p)} = \\sqrt{${nb(V)}} = ${nb(s)}$.` },
        { texte: `Minorant de $P(|X - ${nb(E)}| < ${k}\\sigma)$ par Bienaymé-Tchebychev :`, reponse: fraction(k * k - 1, k * k), competence: "bt", correction: `$1 - \\dfrac{1}{${k * k}} = ${texFrac(k * k - 1, k * k)}$.` },
        { texte: `Ce minorant correspond à l'intervalle $]${nb(E)} - a\\,;${nb(E)} + a[$ avec $a = \\dots$`, reponse: valeur(k * s), competence: "ecart", correction: `$a = ${k}\\sigma = ${nb(k * s)}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const d = choix([0.05, 0.02, 0.1]), a = choix([0.05, 0.1]);
    const n = Math.ceil(0.25 / (a * d * d) - 1e-9);
    return {
      titre: "Sondage : taille minimale",
      enonce: `On veut estimer la proportion inconnue $p$ d'électeurs d'un candidat par la fréquence $F_n$ observée sur $n$ personnes interrogées au hasard (tirages assimilés à des tirages avec remise).`,
      questions: [
        { texte: "Valeur maximale de $p(1 - p)$ pour $p \\in [0\\,;1]$ :", reponse: fraction(1, 4), competence: "ecart", correction: "La parabole $p \\mapsto p(1 - p)$ atteint son maximum $\\dfrac{1}{4}$ en $p = \\dfrac{1}{2}$." },
        { texte: `On en déduit $P(|F_n - p| \\geq ${nb(d)}) \\leq \\dfrac{c}{n}$ avec $c = \\dots$`, reponse: valeur(0.25 / (d * d)), competence: "concentration", correction: `$\\dfrac{p(1 - p)}{n \\times ${nb(d * d)}} \\leq \\dfrac{0{,}25}{${nb(d * d)}n} = \\dfrac{${nb(0.25 / (d * d))}}{n}$.` },
        { texte: `Nombre minimal de personnes à interroger pour que $P(|F_n - p| \\geq ${nb(d)}) \\leq ${nb(a)}$ (garanti par l'inégalité) :`, reponse: valeur(n), competence: "taille", correction: `$\\dfrac{${nb(0.25 / (d * d))}}{n} \\leq ${nb(a)} \\iff n \\geq ${nb(0.25 / (a * d * d))}$, donc $n = ${n}$.` },
        { texte: "Que dit la loi des grands nombres quand $n$ devient très grand ?", reponse: qcmMelange("$F_n$ est proche de $p$ avec une probabilité proche de $1$", "$F_n$ est exactement égal à $p$", "$F_n$ tend vers $\\dfrac{1}{2}$"), competence: "lgn", correction: "Pour tout $\\delta > 0$, $P(|F_n - p| \\geq \\delta) \\to 0$." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
