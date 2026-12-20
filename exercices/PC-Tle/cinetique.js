// Banque d'exercices interactifs : physique-chimie Terminale, Cinétique chimique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  facteurs: { libelle: "Facteurs cinétiques", partie: "Cours", titre: "2. Facteurs cinétiques et catalyse" },
  catalyse: { libelle: "Catalyse, catalyseur", partie: "Cours", titre: "2. Facteurs cinétiques et catalyse" },
  vitesse: { libelle: "Vitesse volumique d'apparition ou de disparition", partie: "Cours", titre: "3. Vitesses volumiques et temps de demi-réaction" },
  demi: { libelle: "Temps de demi-réaction", partie: "Fiches méthodes", titre: "Déterminer une vitesse volumique ou un temps de demi-réaction" },
  ordre1: { libelle: "Loi de vitesse d'ordre 1", partie: "Cours", titre: "4. Loi de vitesse d'ordre 1" },
  mecanisme: { libelle: "Mécanisme réactionnel, actes élémentaires", partie: "Cours", titre: "5. Mécanisme réactionnel" },
};

const automatismes = [
  () => {
    const c1 = entier(50, 90) / 1000, c2 = c1 - entier(5, 30) / 1000, dt = choix([2, 5, 10]);
    return { texte: `La concentration d'un réactif passe de $${sci(c1, 2)}$ à $${sci(c2, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$ en $${dt}\\ \\mathrm{min}$. Vitesse volumique moyenne de disparition ?`, reponse: res((c1 - c2) / dt, U.molLmin), competence: "vitesse", correction: `$v = -\\dfrac{\\Delta[\\mathrm{R}]}{\\Delta t} = \\dfrac{${sci(c1, 2)} - ${sci(c2, 2)}}{${dt}} = ${sci((c1 - c2) / dt, 3)}\\ \\mathrm{mol\\cdot L^{-1}\\cdot min^{-1}}$.` };
  },
  () => {
    const pente = entier(10, 90) / 10000;
    return { texte: `La tangente à la courbe $[\\mathrm{P}](t)$ à la date $t_1$ a pour coefficient directeur $${sci(pente, 2)}\\ \\mathrm{mol\\cdot L^{-1}\\cdot s^{-1}}$. Vitesse volumique d'apparition de P à $t_1$ ?`, reponse: res(pente, U.molLs), competence: "vitesse", correction: `$v_{app} = \\dfrac{\\mathrm{d}[\\mathrm{P}]}{\\mathrm{d}t}$ = coefficient directeur de la tangente $= ${sci(pente, 2)}\\ \\mathrm{mol\\cdot L^{-1}\\cdot s^{-1}}$.` };
  },
  () => {
    const k = entier(5, 50) / 1000, c = entier(10, 90) / 1000;
    return { texte: `Loi d'ordre 1 : $v = k[\\mathrm{A}]$ avec $k = ${sci(k, 2)}\\ \\mathrm{s^{-1}}$. Vitesse de disparition quand $[\\mathrm{A}] = ${sci(c, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$ ?`, reponse: res(k * c, U.molLs), competence: "ordre1", correction: `$v = ${sci(k, 2)} \\times ${sci(c, 2)} = ${sci(k * c, 3)}\\ \\mathrm{mol\\cdot L^{-1}\\cdot s^{-1}}$.` };
  },
  () => {
    const k = entier(2, 40) / 1000;
    return { texte: `Pour une loi d'ordre 1 de constante $k = ${sci(k, 2)}\\ \\mathrm{s^{-1}}$, calculer $t_{1/2} = \\dfrac{\\ln 2}{k}$.`, reponse: res(Math.LN2 / k, U.s), competence: "ordre1", correction: `$t_{1/2} = \\dfrac{\\ln 2}{${sci(k, 2)}} = ${sci(Math.LN2 / k, 3)}\\ \\mathrm{s}$.` };
  },
  () => {
    const xf = entier(10, 90) / 10;
    return { texte: `L'avancement final d'une réaction est $x_f = ${sci(xf, 2)}\\ \\mathrm{mmol}$. Quelle valeur atteint l'avancement à $t = t_{1/2}$ ?`, reponse: res(xf / 2, U.mmol), competence: "demi", correction: `Par définition, à $t_{1/2}$ : $x = x_f / 2 = ${sci(xf / 2, 2)}\\ \\mathrm{mmol}$.` };
  },
  () => {
    const t = entier(2, 20), n = choix([2, 3]);
    return { texte: `Une réaction d'ordre 1 a un temps de demi-réaction de $${t}\\ \\mathrm{min}$. Au bout de combien de temps reste-t-il $1/${2 ** n}$ du réactif ?`, reponse: res(n * t, U.min), competence: "ordre1", correction: `Pour l'ordre 1, la concentration est divisée par 2 à chaque $t_{1/2}$ : $${n} \\times ${t} = ${n * t}\\ \\mathrm{min}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Quand on augmente la température, la vitesse d'une réaction :", ["augmente", "diminue", "ne change pas"], "facteurs"],
      ["Quand la concentration des réactifs diminue, la vitesse :", ["diminue", "augmente", "ne change pas"], "facteurs"],
      ["Un catalyseur :", ["accélère la réaction sans être consommé", "est un réactif consommé", "modifie l'état final", "ralentit la réaction"], "catalyse"],
      ["Un intermédiaire réactionnel :", ["est formé puis consommé au cours du mécanisme", "apparaît dans l'équation bilan", "est un catalyseur", "est un réactif initial"], "mecanisme"],
      ["Une flèche courbe dans un mécanisme va :", ["d'un site donneur (riche en électrons) vers un site accepteur", "d'un site accepteur vers un site donneur", "d'un atome d'hydrogène vers un ion H⁺", "toujours du produit vers le réactif"], "mecanisme"],
      ["On interprète l'effet de la température par :", ["des chocs plus fréquents et plus efficaces", "des chocs moins nombreux", "une diminution de l'agitation", "une modification de l'équation"], "facteurs"],
      ["Pour suivre une réaction qui forme une espèce colorée, on choisit plutôt :", ["un spectrophotomètre", "un pH-mètre", "un manomètre", "une balance"], "vitesse"],
      ["La trempe d'un prélèvement (eau glacée) sert à :", ["bloquer l'évolution du système", "accélérer la réaction", "catalyser la réaction", "déplacer l'équilibre"], "facteurs"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v] = choix([
      ["Le temps de demi-réaction est la moitié de la durée totale de la réaction.", false],
      ["Pour une loi d'ordre 1, la vitesse de disparition est proportionnelle à la concentration du réactif.", true],
      ["Pour une loi d'ordre 1, $\\ln[\\mathrm{A}]$ est une fonction affine du temps.", true],
      ["Un catalyseur apparaît dans l'équation de la réaction.", false],
      ["Une enzyme est un catalyseur biologique.", true],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: /ordre 1/.test(t) ? "ordre1" : /cataly|enzyme/.test(t) ? "catalyse" : "demi", correction: v ? "Vrai." : "Faux : $t_{1/2}$ est la durée pour que l'avancement atteigne la moitié de sa valeur finale ; un catalyseur n'apparaît pas dans l'équation bilan." };
  },
  () => {
    const c0 = entier(20, 90) / 1000, k = entier(5, 30) / 1000, t = entier(20, 120);
    const c = c0 * Math.exp(-k * t);
    return { texte: `Ordre 1 : $[\\mathrm{A}](t) = [\\mathrm{A}]_0\\,e^{-kt}$ avec $[\\mathrm{A}]_0 = ${sci(c0, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$ et $k = ${sci(k, 2)}\\ \\mathrm{s^{-1}}$. Calculer $[\\mathrm{A}]$ à $t = ${t}\\ \\mathrm{s}$.`, reponse: res(c, U.molL), competence: "ordre1", correction: `$[\\mathrm{A}] = ${sci(c0, 2)}\\,e^{-${sci(k, 2)} \\times ${t}} = ${sci(c, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const xf = entier(20, 80) / 10, t12 = entier(3, 15);
    return {
      titre: "Lire un temps de demi-réaction",
      enonce: `On suit la formation du diiode. L'avancement final vaut $${sci(xf, 2)}\\ \\mathrm{mmol}$ ; la courbe $x(t)$ atteint $${sci(xf / 2, 2)}\\ \\mathrm{mmol}$ à $t = ${t12}\\ \\mathrm{min}$.`,
      questions: [
        { texte: "Temps de demi-réaction :", reponse: res(t12, U.min), competence: "demi", correction: `$x(t_{1/2}) = x_f / 2$ : $t_{1/2} = ${t12}\\ \\mathrm{min}$.` },
        { texte: "Si l'on chauffe le mélange, $t_{1/2}$ :", reponse: qcmMelange("diminue", "augmente", "ne change pas"), competence: "facteurs", correction: "La température est un facteur cinétique : la réaction est plus rapide, $t_{1/2}$ diminue." },
        { texte: "Si l'on ajoute un catalyseur, l'avancement final :", reponse: qcmMelange("ne change pas", "augmente", "diminue"), competence: "catalyse", correction: "Un catalyseur accélère la réaction mais ne modifie pas l'état final." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const V = 0.1, n1 = entier(10, 30) / 10, n2 = n1 + entier(5, 20) / 10, dt = choix([5, 10]); // mmol
    const v = ((n2 - n1) * 1e-3) / V / dt;
    return {
      titre: "Vitesse volumique d'apparition",
      enonce: `Dans $V = 100\\ \\mathrm{mL}$ de solution, la quantité de produit passe de $${sci(n1, 2)}\\ \\mathrm{mmol}$ à $t = 0$ à $${sci(n2, 2)}\\ \\mathrm{mmol}$ à $t = ${dt}\\ \\mathrm{min}$.`,
      questions: [
        { texte: "Variation de concentration du produit :", reponse: res(((n2 - n1) * 1e-3) / V, U.molL), competence: "vitesse", correction: `$\\Delta[\\mathrm{P}] = \\dfrac{${sci((n2 - n1), 2)} \\times 10^{-3}}{0{,}100} = ${sci(((n2 - n1) * 1e-3) / V, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
        { texte: "Vitesse volumique moyenne d'apparition :", reponse: res(v, U.molLmin), competence: "vitesse", correction: `$v = \\dfrac{\\Delta[\\mathrm{P}]}{\\Delta t} = ${sci(v, 3)}\\ \\mathrm{mol\\cdot L^{-1}\\cdot min^{-1}}$.` },
        { texte: "Au cours du temps, cette vitesse en général :", reponse: qcmMelange("diminue", "augmente", "reste constante"), competence: "facteurs", correction: "Les réactifs sont consommés : leur concentration (facteur cinétique) diminue, donc la vitesse diminue." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const c0 = entier(40, 90) / 1000, k = entier(10, 40) / 1000;
    const t12 = Math.LN2 / k;
    return {
      titre: "Décomposition d'ordre 1",
      enonce: `La décomposition de A suit une loi d'ordre 1 : $[\\mathrm{A}](t) = [\\mathrm{A}]_0 e^{-kt}$, $[\\mathrm{A}]_0 = ${sci(c0, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$, $k = ${sci(k, 2)}\\ \\mathrm{min^{-1}}$.`,
      questions: [
        { texte: "Vitesse initiale de disparition :", reponse: res(k * c0, U.molLmin), competence: "ordre1", correction: `$v_0 = k[\\mathrm{A}]_0 = ${sci(k * c0, 3)}\\ \\mathrm{mol\\cdot L^{-1}\\cdot min^{-1}}$.` },
        { texte: "Temps de demi-réaction :", reponse: res(t12, U.min), competence: "demi", correction: `$[\\mathrm{A}] = [\\mathrm{A}]_0/2 \\iff t = \\dfrac{\\ln 2}{k} = ${sci(t12, 3)}\\ \\mathrm{min}$.` },
        { texte: "Concentration au bout de $2t_{1/2}$ :", reponse: res(c0 / 4, U.molL), competence: "ordre1", correction: `Divisée par 4 : $${sci(c0 / 4, 3)}\\ \\mathrm{mol\\cdot L^{-1}}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const c = [0.080, 0.060, 0.045], ratio = c[1] / c[0];
    return {
      titre: "Tester une loi d'ordre 1",
      enonce: "On mesure $[\\mathrm{A}]$ toutes les 10 min : $0{,}080$ ; $0{,}060$ ; $0{,}045\\ \\mathrm{mol\\cdot L^{-1}}$.",
      questions: [
        { texte: "Rapport $[\\mathrm{A}](10)/[\\mathrm{A}](0)$ :", reponse: res(ratio, ""), competence: "ordre1", correction: "$0{,}060/0{,}080 = 0{,}75$ ; de même $0{,}045/0{,}060 = 0{,}75$." },
        { texte: "Un rapport constant sur des durées égales indique :", reponse: qcmMelange("une décroissance exponentielle (ordre 1)", "une décroissance linéaire", "une réaction instantanée"), competence: "ordre1", correction: "Décroissance exponentielle : la loi d'ordre 1 est compatible." },
        { texte: "Valeur de $k$ (en $\\mathrm{min^{-1}}$) : $k = -\\dfrac{\\ln 0{,}75}{10}$", reponse: res(-Math.log(0.75) / 10, "\\mathrm{min^{-1}}"), competence: "ordre1", correction: `$k = ${sci(-Math.log(0.75) / 10, 3)}\\ \\mathrm{min^{-1}}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    return {
      titre: "Mécanisme catalysé",
      enonce: "Mécanisme proposé : (1) $\\mathrm{H_2O_2 + I^- \\rightarrow IO^- + H_2O}$ ; (2) $\\mathrm{H_2O_2 + IO^- \\rightarrow I^- + H_2O + O_2}$.",
      questions: [
        { texte: "Rôle de $\\mathrm{I^-}$ :", reponse: qcmMelange("catalyseur", "intermédiaire réactionnel", "réactif", "produit"), competence: "catalyse", correction: "$\\mathrm{I^-}$ est consommé en (1) puis régénéré en (2) : catalyseur." },
        { texte: "Rôle de $\\mathrm{IO^-}$ :", reponse: qcmMelange("intermédiaire réactionnel", "catalyseur", "réactif", "produit"), competence: "mecanisme", correction: "$\\mathrm{IO^-}$ est formé en (1) puis consommé en (2) : intermédiaire réactionnel." },
        { texte: "Coefficient de $\\mathrm{H_2O_2}$ dans l'équation bilan :", reponse: resEntier(2), competence: "mecanisme", correction: "Somme des deux actes : $\\mathrm{2\\,H_2O_2 \\rightarrow 2\\,H_2O + O_2}$." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
