// Banque d'exercices interactifs : Terminale, Limites des fonctions.
import { entier, entierNonNul, choix, melanger, nb, texFrac, texSomme, expr, valeur, fraction, qcm, qcmMelange, PLUS_INF, MOINS_INF, limite, par } from "../outils.js";

const competences = {
  infini: { libelle: "Limites en l'infini (polynômes, quotients)", partie: "Cours", titre: "1. Limite d'une fonction" },
  reel: { libelle: "Limite en un réel", partie: "Fiches méthodes", titre: "Étudier une limite en un réel" },
  reference: { libelle: "Limites des fonctions de référence", partie: "Cours", titre: "3. Limites des fonctions de référence" },
  operations: { libelle: "Opérations sur les limites", partie: "Cours", titre: "4. Opérations sur les limites" },
  fi: { libelle: "Lever une forme indéterminée", partie: "Fiches méthodes", titre: "Calculer une limite" },
  comparaison: { libelle: "Comparaison et encadrement", partie: "Cours", titre: "5. Limites et comparaison" },
  croissances: { libelle: "Croissances comparées", partie: "Cours", titre: "6. Croissances comparées" },
  asymptote: { libelle: "Limites et asymptotes", partie: "Fiches méthodes", titre: "Faire le lien entre limites et asymptotes" },
};

const texInf = (L) => (L === Infinity ? "+\\infty" : L === -Infinity ? "-\\infty" : nb(L));

const automatismes = [
  // Polynôme en l'infini : terme de plus haut degré
  () => {
    const a = entierNonNul(-5, 5), d = choix([2, 3, 4]), b = entier(-9, 9), c = entier(-9, 9), en = choix([1, -1]);
    const L = a * (en === -1 && d % 2 ? -1 : 1) > 0 ? Infinity : -Infinity;
    return {
      texte: `Déterminer la limite de $f(x) = ${texSomme([[a, `x^${d}`], [b, "x"], [c, ""]])}$ en $${en > 0 ? "+" : "-"}\\infty$.`,
      reponse: limite(L), competence: "infini",
      correction: `En l'infini, un polynôme a la même limite que son terme de plus haut degré : $${a}x^${d}$, qui tend vers $${texInf(L)}$.`,
    };
  },
  // Quotient de même degré
  () => {
    const a = entierNonNul(-6, 6), b = entier(-9, 9), c = entier(1, 6), d = entier(-9, 9), en = choix(["+", "-"]);
    return {
      texte: `Déterminer la limite en $${en}\\infty$ de $f(x) = \\dfrac{${texSomme([[a, "x"], [b, ""]])}}{${texSomme([[c, "x"], [d, ""]])}}$.`,
      reponse: fraction(a, c), competence: "fi",
      correction: `On factorise par $x$ en haut et en bas : $f(x) = \\dfrac{${a} + \\frac{${b}}{x}}{${c} + \\frac{${d}}{x}}$, qui tend vers $${texFrac(a, c)}$.`,
    };
  },
  // Quotient : degré du numérateur < degré du dénominateur
  () => {
    const a = entierNonNul(-6, 6), b = entier(-9, 9), c = entier(1, 5), e = entier(1, 9);
    return {
      texte: `Déterminer la limite en $+\\infty$ de $f(x) = \\dfrac{${texSomme([[a, "x"], [b, ""]])}}{${texSomme([[c, "x^2"], [e, ""]])}}$.`,
      reponse: valeur(0), competence: "fi",
      correction: `On factorise par $x^2$ : $f(x) = \\dfrac{\\frac{${a}}{x} + \\frac{${b}}{x^2}}{${c} + \\frac{${e}}{x^2}}$, qui tend vers $0$.`,
    };
  },
  // Quotient : degré du numérateur > degré du dénominateur
  () => {
    const a = entierNonNul(-5, 5), c = entierNonNul(-4, 4), b = entier(-9, 9), d = entier(-9, 9);
    const L = a / c > 0 ? Infinity : -Infinity;
    return {
      texte: `Déterminer la limite en $+\\infty$ de $f(x) = \\dfrac{${texSomme([[a, "x^2"], [b, ""]])}}{${texSomme([[c, "x"], [d, ""]])}}$.`,
      reponse: limite(L), competence: "fi",
      correction: `On factorise : $f(x) = \\dfrac{x^2\\left(${a} + \\frac{${b}}{x^2}\\right)}{x\\left(${c} + \\frac{${d}}{x}\\right)} = x \\times \\dfrac{${a} + \\frac{${b}}{x^2}}{${c} + \\frac{${d}}{x}}$. Le quotient tend vers $${texFrac(a, c)}$ et $x \\to +\\infty$, donc $f(x) \\to ${texInf(L)}$.`,
    };
  },
  // Fonctions de référence
  () => {
    const [t, L, c] = choix([
      ["\\lim\\limits_{x \\to -\\infty} e^x", 0, "La courbe de l'exponentielle a pour asymptote l'axe des abscisses en $-\\infty$."],
      ["\\lim\\limits_{x \\to +\\infty} e^x", Infinity, "L'exponentielle tend vers $+\\infty$ en $+\\infty$."],
      ["\\lim\\limits_{x \\to 0^+} \\ln x", -Infinity, "$\\ln x \\to -\\infty$ quand $x \\to 0^+$."],
      ["\\lim\\limits_{x \\to 0^+} \\dfrac{1}{x}", Infinity, "$x$ positif et proche de $0$ : $\\dfrac{1}{x}$ devient très grand."],
      ["\\lim\\limits_{x \\to 0^-} \\dfrac{1}{x}", -Infinity, "$x$ négatif et proche de $0$ : $\\dfrac{1}{x}$ est négatif et très grand en valeur absolue."],
      ["\\lim\\limits_{x \\to +\\infty} \\sqrt{x}", Infinity, "$\\sqrt{x} \\to +\\infty$ en $+\\infty$."],
      ["\\lim\\limits_{x \\to -\\infty} \\dfrac{1}{x^2}", 0, "$x^2 \\to +\\infty$, donc $\\dfrac{1}{x^2} \\to 0$."],
      ["\\lim\\limits_{x \\to 0} \\dfrac{1}{x^2}", Infinity, "$x^2 \\to 0^+$, donc $\\dfrac{1}{x^2} \\to +\\infty$."],
      ["\\lim\\limits_{x \\to -\\infty} x^3", -Infinity, "Un cube de nombre très négatif est très négatif."],
    ]);
    return { texte: `Donner $${t}$.`, reponse: limite(L), competence: "reference", correction: c };
  },
  // Somme avec exponentielle
  () => {
    const k = entier(-9, 9), a = entierNonNul(-3, 3);
    return {
      texte: `Déterminer la limite en $-\\infty$ de $f(x) = ${a === 1 ? "" : a === -1 ? "-" : a}e^x ${k < 0 ? "-" : "+"} ${Math.abs(k)}$.`,
      reponse: valeur(k), competence: "operations",
      correction: `$e^x \\to 0$ en $-\\infty$, donc $f(x) \\to ${k}$.`,
    };
  },
  // Règles d'opérations
  () => {
    const [op, f, g, L, c] = choix([
      ["f + g", 3, -Infinity, -Infinity, "$L + (-\\infty) = -\\infty$."],
      ["f \\times g", -2, Infinity, -Infinity, "Un réel négatif fois $+\\infty$ donne $-\\infty$."],
      ["f \\times g", 4, -Infinity, -Infinity, "Un réel positif fois $-\\infty$ donne $-\\infty$."],
      ["\\dfrac{f}{g}", 5, Infinity, 0, "Un réel divisé par un infini tend vers $0$."],
      ["f - g", 1, -Infinity, Infinity, "$1 - (-\\infty) = +\\infty$."],
      ["f \\times g", Infinity, -Infinity, -Infinity, "$(+\\infty) \\times (-\\infty) = -\\infty$."],
      ["f + g", Infinity, Infinity, Infinity, "$(+\\infty) + (+\\infty) = +\\infty$."],
      ["\\dfrac{f}{g}", -3, -Infinity, 0, "Un réel divisé par un infini tend vers $0$."],
    ]);
    return {
      texte: `On sait que $\\lim\\limits_{x \\to +\\infty} f(x) = ${texInf(f)}$ et $\\lim\\limits_{x \\to +\\infty} g(x) = ${texInf(g)}$. Déterminer la limite de $${op}$ en $+\\infty$.`,
      reponse: limite(L), competence: "operations", correction: c,
    };
  },
  // Croissances comparées
  () => {
    const n = entier(1, 4);
    const [t, L, c] = choix([
      [`\\lim\\limits_{x \\to +\\infty} \\dfrac{e^x}{x^${n}}`, Infinity, `Par croissances comparées, $\\dfrac{e^x}{x^n} \\to +\\infty$ en $+\\infty$.`],
      [`\\lim\\limits_{x \\to -\\infty} x^${n}e^x`, 0, `Par croissances comparées, $x^n e^x \\to 0$ en $-\\infty$.`],
      [`\\lim\\limits_{x \\to +\\infty} \\dfrac{\\ln x}{x}`, 0, `Par croissances comparées, $\\dfrac{\\ln x}{x} \\to 0$ en $+\\infty$.`],
      [`\\lim\\limits_{x \\to 0^+} x\\ln x`, 0, `Par croissances comparées, $x \\ln x \\to 0$ en $0^+$.`],
      [`\\lim\\limits_{x \\to +\\infty} x^${n}e^{-x}`, 0, `$x^n e^{-x} = \\dfrac{x^n}{e^x} \\to 0$ par croissances comparées.`],
      [`\\lim\\limits_{x \\to +\\infty} \\dfrac{x^${n}}{\\ln x}`, Infinity, `Par croissances comparées, $\\dfrac{\\ln x}{x^n} \\to 0^+$, donc son inverse tend vers $+\\infty$.`],
    ]);
    return { texte: `Donner $${t}$.`, reponse: limite(L), competence: "croissances", correction: c };
  },
  // Limite en un réel : k / (x - a)
  () => {
    const a = entier(-5, 5), k = entierNonNul(-6, 6), cote = choix(["+", "-"]);
    const pos = (k > 0) === (cote === "+");
    return {
      texte: `Déterminer $\\lim\\limits_{x \\to ${a}^${cote}} \\dfrac{${k}}{${texSomme([[1, "x"], [-a, ""]])}}$.`,
      reponse: limite(pos ? Infinity : -Infinity), competence: "reel",
      correction: `Quand $x \\to ${a}^${cote}$, le dénominateur tend vers $0$ en étant ${cote === "+" ? "positif" : "négatif"} ; le numérateur vaut $${k}$, donc le quotient tend vers $${pos ? "+" : "-"}\\infty$.`,
    };
  },
  // Asymptote horizontale
  () => {
    const a = entierNonNul(-6, 6), b = entier(-9, 9), c = entierNonNul(-5, 5);
    return {
      texte: `$f(x) = \\dfrac{${texSomme([[a, "x"], [b, ""]])}}{x ${c < 0 ? "+" : "-"} ${Math.abs(c)}}$. La courbe de $f$ admet en $+\\infty$ une asymptote horizontale d'équation $y = \\dots$ ?`,
      reponse: valeur(a), competence: "asymptote",
      correction: `$\\lim\\limits_{x \\to +\\infty} f(x) = ${a}$ (on factorise par $x$), donc la droite $y = ${a}$ est asymptote horizontale.`,
    };
  },
  // Asymptote verticale
  () => {
    const c = entierNonNul(-6, 6), a = entierNonNul(-4, 4), b = entier(-9, 9);
    if (a * c + b === 0) return automatismes[10]();
    return {
      texte: `$f(x) = \\dfrac{${texSomme([[a, "x"], [b, ""]])}}{${texSomme([[1, "x"], [-c, ""]])}}$. La courbe de $f$ admet une asymptote verticale d'équation $x = \\dots$ ?`,
      reponse: valeur(c), competence: "asymptote",
      correction: `En $${c}$, le dénominateur s'annule et le numérateur vaut $${a * c + b} \\neq 0$ : $f(x)$ tend vers l'infini, la droite $x = ${c}$ est asymptote verticale.`,
    };
  },
  // Comparaison / gendarmes
  () => {
    const L = entier(-5, 5), k = entier(1, 5);
    const [t, R, c] = choix([
      [`Pour tout $x > 0$, $f(x) \\geq x^2 - ${k}$. Que vaut $\\lim\\limits_{x \\to +\\infty} f(x)$ ?`, Infinity, `$x^2 - ${k} \\to +\\infty$ et $f(x)$ est plus grand : par comparaison, $f(x) \\to +\\infty$.`],
      [`Pour tout $x > 0$, $|f(x) - ${par(L)}| \\leq \\dfrac{${k}}{x}$. Que vaut $\\lim\\limits_{x \\to +\\infty} f(x)$ ?`, L, `$${L} - \\dfrac{${k}}{x} \\leq f(x) \\leq ${L} + \\dfrac{${k}}{x}$ et les deux bornes tendent vers $${L}$ : par les gendarmes, $f(x) \\to ${L}$.`],
      [`Que vaut $\\lim\\limits_{x \\to +\\infty} \\dfrac{\\sin x}{x}$ ?`, 0, `$-\\dfrac{1}{x} \\leq \\dfrac{\\sin x}{x} \\leq \\dfrac{1}{x}$ pour $x > 0$ : par les gendarmes, la limite est $0$.`],
      [`Pour tout $x$, $f(x) \\leq ${k} - x$. Que vaut $\\lim\\limits_{x \\to +\\infty} f(x)$ ?`, -Infinity, `$${k} - x \\to -\\infty$ et $f(x)$ est plus petit : par comparaison, $f(x) \\to -\\infty$.`],
    ]);
    return { texte: t, reponse: limite(R), competence: "comparaison", correction: c };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const a = entierNonNul(-5, 5), c = entierNonNul(-5, 5);
    let b = entier(-9, 9); if (a * c + b === 0) b += 1;
    const num = texSomme([[a, "x"], [b, ""]]), den = texSomme([[1, "x"], [-c, ""]]);
    const v = a * c + b;
    const Ld = v > 0 ? Infinity : -Infinity;
    return {
      titre: "Fonction homographique",
      enonce: `Soit $f(x) = \\dfrac{${num}}{${den}}$ définie sur $\\mathbb{R} \\setminus \\{${c}\\}$.`,
      questions: [
        { texte: "Limite de $f$ en $+\\infty$ :", reponse: valeur(a), competence: "fi", correction: `On factorise par $x$ : $f(x) = \\dfrac{${a} + \\frac{${b}}{x}}{1 - \\frac{${c}}{x}} \\to ${a}$.` },
        { texte: "Limite de $f$ en $-\\infty$ :", reponse: valeur(a), competence: "fi", correction: `Même calcul : $f(x) \\to ${a}$.` },
        { texte: `Limite de $f$ quand $x \\to ${c}^+$ :`, reponse: limite(Ld), competence: "reel", correction: `Le numérateur tend vers $${v}$, le dénominateur vers $0^+$ : $f(x) \\to ${texInf(Ld)}$.` },
        { texte: "Équation de l'asymptote horizontale : $y = \\dots$", reponse: valeur(a), competence: "asymptote", correction: `$\\lim\\limits_{x \\to \\pm\\infty} f(x) = ${a}$ : asymptote $y = ${a}$.` },
        { texte: "Équation de l'asymptote verticale : $x = \\dots$", reponse: valeur(c), competence: "asymptote", correction: `$f(x)$ tend vers l'infini quand $x \\to ${c}$ : asymptote $x = ${c}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const a = entier(1, 5), b = entier(1, 9), c = entier(1, 5), d = entier(1, 9), e = entier(2, 6);
    const items = melanger([
      { t: `${texSomme([[-a, "x^3"], [b, "x^2"], [1, ""]])}`, en: "+", r: MOINS_INF, c: `Même limite que $-${a}x^3$ : $-\\infty$.` },
      { t: `${texSomme([[a, "x^2"], [-b, "x"]])}`, en: "-", r: PLUS_INF, c: `Même limite que $${a}x^2$ en $-\\infty$ : $+\\infty$.` },
      { t: `\\dfrac{${texSomme([[c, "x^2"], [-d, ""]])}}{${texSomme([[e, "x^2"], [1, "x"]])}}`, en: "+", r: fraction(c, e), c: `On factorise par $x^2$ : la limite est $${texFrac(c, e)}$.` },
      { t: `\\dfrac{${texSomme([[c, "x"], [d, ""]])}}{${texSomme([[1, "x^3"], [e, ""]])}}`, en: "-", r: valeur(0), c: `On factorise par $x^3$ au dénominateur : le quotient se comporte comme $\\dfrac{${c}}{x^2}$, qui tend vers $0$.` },
      { t: `\\dfrac{${texSomme([[-c, "x^3"], [d, ""]])}}{${texSomme([[1, "x"], [e, ""]])}}`, en: "+", r: MOINS_INF, c: `Le quotient se comporte comme $-${c}x^2$ : la limite est $-\\infty$.` },
    ]).slice(0, 4);
    return {
      titre: "Polynômes et fonctions rationnelles",
      enonce: "Déterminer les limites suivantes.",
      questions: items.map((x) => ({ texte: `Limite en $${x.en}\\infty$ de $${x.t}$`, reponse: x.r, competence: x.t.startsWith("\\dfrac") ? "fi" : "infini", correction: x.c })),
    };
  } },
  { niveau: 2, creer() {
    const k = entier(1, 9), a = entier(2, 5), m = entier(1, 6);
    return {
      titre: "Opérations sur les limites",
      enonce: `Soit $f(x) = ${k} - \\dfrac{${a}}{x} + e^{-x}$ et $g(x) = (x^2 + ${m})(${k} + e^{-x})$.`,
      questions: [
        { texte: "Limite de $\\dfrac{" + a + "}{x}$ en $+\\infty$ :", reponse: valeur(0), competence: "reference", correction: `Un réel divisé par $x \\to +\\infty$ tend vers $0$.` },
        { texte: "Limite de $e^{-x}$ en $+\\infty$ :", reponse: valeur(0), competence: "reference", correction: `$-x \\to -\\infty$ et $e^X \\to 0$ quand $X \\to -\\infty$.` },
        { texte: "Limite de $f$ en $+\\infty$ :", reponse: valeur(k), competence: "operations", correction: `Par somme : $${k} - 0 + 0 = ${k}$.` },
        { texte: "Limite de $g$ en $+\\infty$ :", reponse: PLUS_INF, competence: "operations", correction: `$x^2 + ${m} \\to +\\infty$ et $${k} + e^{-x} \\to ${k} > 0$ : par produit, $g(x) \\to +\\infty$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const a = entierNonNul(-6, 6), n = entier(2, 3), k = entier(1, 5);
    const qs = melanger([
      { texte: `Limite en $+\\infty$ de $x^${n}e^{-x}$`, reponse: valeur(0), competence: "croissances", correction: `$x^${n}e^{-x} = \\dfrac{x^${n}}{e^x} \\to 0$ par croissances comparées.` },
      { texte: `Limite en $+\\infty$ de $e^x - ${k}x$`, reponse: PLUS_INF, competence: "croissances", correction: `Forme $\\infty - \\infty$ : $e^x - ${k}x = x\\left(\\dfrac{e^x}{x} - ${k}\\right)$, or $\\dfrac{e^x}{x} \\to +\\infty$, donc la limite est $+\\infty$.` },
      { texte: `Limite en $+\\infty$ de $x - ${k}\\ln x$`, reponse: PLUS_INF, competence: "croissances", correction: `$x - ${k}\\ln x = x\\left(1 - ${k}\\dfrac{\\ln x}{x}\\right)$ et $\\dfrac{\\ln x}{x} \\to 0$ : la limite est $+\\infty$.` },
      { texte: `Limite en $-\\infty$ de $(${texSomme([[1, "x"], [a, ""]])})e^x$`, reponse: valeur(0), competence: "croissances", correction: `$(x ${a < 0 ? "-" : "+"} ${Math.abs(a)})e^x = xe^x ${a < 0 ? "-" : "+"} ${Math.abs(a)}e^x$ ; $xe^x \\to 0$ (croissances comparées) et $e^x \\to 0$, donc la limite est $0$.` },
      { texte: `Limite en $+\\infty$ de $\\dfrac{e^x + ${k}}{x}$`, reponse: PLUS_INF, competence: "croissances", correction: `$\\dfrac{e^x}{x} \\to +\\infty$ et $\\dfrac{${k}}{x} \\to 0$ : la limite est $+\\infty$.` },
    ]).slice(0, 4);
    return { titre: "Croissances comparées", enonce: "Déterminer les limites suivantes.", questions: qs };
  } },
  { niveau: 3, creer() {
    const a = entierNonNul(-5, 5), b = entierNonNul(-5, 5);
    if (a === b) return this.creer();
    return {
      titre: "Limite en un réel",
      enonce: `Soit $f(x) = \\dfrac{x^2 - ${a * a}}{${texSomme([[1, "x"], [-a, ""]])}}$ pour $x \\neq ${a}$, et $g(x) = \\dfrac{1}{(${texSomme([[1, "x"], [-b, ""]])})^2}$ pour $x \\neq ${b}$.`,
      questions: [
        { texte: `Simplifier $f(x)$ pour $x \\neq ${a}$.`, reponse: expr(`x+(${a})`, texSomme([[1, "x"], [a, ""]]), ["x"]), competence: "fi", correction: `$x^2 - ${a * a} = (x - ${par(a)})(x + ${par(a)})$, donc $f(x) = ${texSomme([[1, "x"], [a, ""]])}$.` },
        { texte: `Limite de $f$ en $${a}$ :`, reponse: valeur(2 * a), competence: "reel", correction: `$f(x) = x ${a < 0 ? "-" : "+"} ${Math.abs(a)} \\to ${a} ${a < 0 ? "-" : "+"} ${Math.abs(a)} = ${2 * a}$ : il n'y a pas d'asymptote verticale.` },
        { texte: `Limite de $g$ en $${b}$ :`, reponse: PLUS_INF, competence: "reel", correction: `Le dénominateur tend vers $0$ en restant positif (c'est un carré) : $g(x) \\to +\\infty$.` },
        { texte: `La droite d'équation $x = ${b}$ est-elle asymptote à la courbe de $g$ ?`, reponse: qcm(["oui", "non"], 0), competence: "asymptote", correction: `$g$ tend vers l'infini en $${b}$ : c'est une asymptote verticale.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const k = entier(1, 5), m = entier(2, 6);
    return {
      titre: "Théorèmes de comparaison",
      enonce: `Soit $f(x) = \\dfrac{${k} + \\sin x}{x}$, $g(x) = ${m}x + \\cos x$ et $h(x) = \\dfrac{${m}x + \\sin x}{x}$, pour $x > 0$.`,
      questions: [
        { texte: "Limite de $f$ en $+\\infty$ :", reponse: valeur(0), competence: "comparaison", correction: `$${k - 1} \\leq ${k} + \\sin x \\leq ${k + 1}$, donc $\\dfrac{${k - 1}}{x} \\leq f(x) \\leq \\dfrac{${k + 1}}{x}$ : par les gendarmes, $f(x) \\to 0$.` },
        { texte: "Limite de $g$ en $+\\infty$ :", reponse: PLUS_INF, competence: "comparaison", correction: `$\\cos x \\geq -1$ donc $g(x) \\geq ${m}x - 1$, qui tend vers $+\\infty$ : par comparaison, $g(x) \\to +\\infty$.` },
        { texte: "Limite de $h$ en $+\\infty$ :", reponse: valeur(m), competence: "comparaison", correction: `$h(x) = ${m} + \\dfrac{\\sin x}{x}$ et $\\dfrac{\\sin x}{x} \\to 0$ (gendarmes) : $h(x) \\to ${m}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = choix([2, 4, 6, 8, -2, -4]), b = entier(1, 9);
    return {
      titre: "Quantité conjuguée",
      enonce: `Soit $f(x) = \\sqrt{x^2 ${a < 0 ? "-" : "+"} ${Math.abs(a)}x} - x$ et $g(x) = \\sqrt{x + ${b}} - \\sqrt{x}$, pour $x$ assez grand.`,
      questions: [
        { texte: "Quelle forme obtient-on en appliquant directement les opérations à $f$ en $+\\infty$ ?", reponse: qcmMelange("$\\infty - \\infty$", "$0 \\times \\infty$", "$\\dfrac{\\infty}{\\infty}$"), competence: "fi", correction: "$\\sqrt{x^2 + \\dots} \\to +\\infty$ et $x \\to +\\infty$ : forme indéterminée $\\infty - \\infty$." },
        { texte: "Limite de $f$ en $+\\infty$ :", reponse: valeur(a / 2), competence: "fi", correction: `On multiplie par la quantité conjuguée : $f(x) = \\dfrac{${a}x}{\\sqrt{x^2 ${a < 0 ? "-" : "+"} ${Math.abs(a)}x} + x} = \\dfrac{${a}}{\\sqrt{1 ${a < 0 ? "-" : "+"} \\frac{${Math.abs(a)}}{x}} + 1} \\to \\dfrac{${a}}{2} = ${a / 2}$.` },
        { texte: "Limite de $g$ en $+\\infty$ :", reponse: valeur(0), competence: "fi", correction: `$g(x) = \\dfrac{${b}}{\\sqrt{x + ${b}} + \\sqrt{x}}$ : le dénominateur tend vers $+\\infty$, donc $g(x) \\to 0$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = entier(-4, 4);
    return {
      titre: "Étude des limites d'une fonction avec logarithme",
      enonce: `Soit $f(x) = \\dfrac{\\ln x}{x} ${a < 0 ? "-" : "+"} ${Math.abs(a)}$ définie sur $]0\\,;+\\infty[$.`.replace(" + 0$", "$").replace(" - 0$", "$"),
      questions: [
        { texte: "Limite de $f$ en $0^+$ :", reponse: MOINS_INF, competence: "operations", correction: `$\\ln x \\to -\\infty$ et $\\dfrac{1}{x} \\to +\\infty$ : le produit $\\ln x \\times \\dfrac{1}{x}$ tend vers $-\\infty$ (ce n'est pas une forme indéterminée).` },
        { texte: "Limite de $f$ en $+\\infty$ :", reponse: valeur(a), competence: "croissances", correction: `Par croissances comparées, $\\dfrac{\\ln x}{x} \\to 0$, donc $f(x) \\to ${a}$.` },
        { texte: "Asymptote verticale : $x = \\dots$", reponse: valeur(0), competence: "asymptote", correction: "$f(x) \\to -\\infty$ quand $x \\to 0^+$ : l'axe des ordonnées $x = 0$ est asymptote verticale." },
        { texte: "Asymptote horizontale en $+\\infty$ : $y = \\dots$", reponse: valeur(a), competence: "asymptote", correction: `$f(x) \\to ${a}$ en $+\\infty$ : la droite $y = ${a}$ est asymptote horizontale.` },
        { texte: `La courbe de $f$ est-elle au-dessus ou en dessous de cette asymptote pour $x > 1$ ?`, reponse: qcm(["au-dessus", "en dessous"], 0), competence: "asymptote", correction: `$f(x) - (${a}) = \\dfrac{\\ln x}{x} > 0$ pour $x > 1$ : la courbe est au-dessus.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = entierNonNul(-4, 4), b = entier(1, 5);
    return {
      titre: "Asymptote oblique",
      enonce: `Soit $f(x) = ${texSomme([[1, "x"], [a, ""]])} + \\dfrac{${b}}{x^2 + 1}$, définie sur $\\mathbb{R}$, et $D$ la droite d'équation $y = ${texSomme([[1, "x"], [a, ""]])}$.`,
      questions: [
        { texte: "Limite de $f$ en $+\\infty$ :", reponse: PLUS_INF, competence: "operations", correction: `$x ${a < 0 ? "-" : "+"} ${Math.abs(a)} \\to +\\infty$ et $\\dfrac{${b}}{x^2 + 1} \\to 0$ : $f(x) \\to +\\infty$.` },
        { texte: "Limite de $f(x) - \\left(" + texSomme([[1, "x"], [a, ""]]) + "\\right)$ en $+\\infty$ :", reponse: valeur(0), competence: "asymptote", correction: `$f(x) - (x ${a < 0 ? "-" : "+"} ${Math.abs(a)}) = \\dfrac{${b}}{x^2 + 1} \\to 0$ : $D$ est asymptote (oblique) à la courbe en $+\\infty$.` },
        { texte: "Position de la courbe par rapport à $D$ :", reponse: qcmMelange("toujours au-dessus", "toujours en dessous", "elle la traverse"), competence: "asymptote", correction: `$\\dfrac{${b}}{x^2 + 1} > 0$ pour tout réel $x$ : la courbe est toujours au-dessus de $D$.` },
        { texte: "Limite de $f$ en $-\\infty$ :", reponse: MOINS_INF, competence: "operations", correction: "$x \\to -\\infty$ et le quotient tend vers $0$ : $f(x) \\to -\\infty$." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
