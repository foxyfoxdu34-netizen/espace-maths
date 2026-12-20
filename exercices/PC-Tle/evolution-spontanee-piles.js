// Banque d'exercices interactifs : physique-chimie Terminale, Sens d'évolution spontanée et piles.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, FARADAY, touchesPhysique } from "../physique.js";

const competences = {
  equilibre: { libelle: "État d'équilibre, taux d'avancement final", partie: "Cours", titre: "1. Transformations non totales et équilibre dynamique" },
  quotient: { libelle: "Quotient de réaction Qr", partie: "Cours", titre: "2. Quotient de réaction et constante d'équilibre" },
  sens: { libelle: "Critère d'évolution spontanée (Qr et K)", partie: "Fiches méthodes", titre: "Prévoir le sens d'évolution spontanée" },
  pile: { libelle: "Fonctionnement d'une pile", partie: "Cours", titre: "4. Les piles" },
  capacite: { libelle: "Capacité électrique d'une pile", partie: "Cours", titre: "5. Capacité électrique d'une pile" },
  redox: { libelle: "Oxydants et réducteurs usuels", partie: "Cours", titre: "6. Oxydants et réducteurs usuels" },
};

const PILES = [
  ["Zn", "Cu", "Zn^{2+}", "Cu^{2+}", 65.4], ["Fe", "Cu", "Fe^{2+}", "Cu^{2+}", 55.8], ["Zn", "Ag", "Zn^{2+}", "Ag^+", 65.4], ["Al", "Cu", "Al^{3+}", "Cu^{2+}", 27.0],
];
const m = (f) => `\\mathrm{${f}}`;

const automatismes = [
  () => {
    const xf = entier(5, 95) / 100 * 2, xm = 2;
    return { texte: `Avancement final $x_f = ${sci(xf, 2)}\\ \\mathrm{mmol}$, avancement maximal $x_{max} = 2{,}0\\ \\mathrm{mmol}$. Taux d'avancement final ?`, reponse: res(xf / xm, ""), competence: "equilibre", correction: `$\\tau = \\dfrac{x_f}{x_{max}} = ${sci(xf / xm, 2)}$ : ${xf < xm ? "transformation non totale" : "transformation totale"}.` };
  },
  () => {
    const a = entier(10, 90) / 1000, b = entier(10, 90) / 1000, c = entier(10, 90) / 1000;
    return { texte: `Pour $\\mathrm{CH_3COOH + NH_3 \\rightleftarrows CH_3COO^- + NH_4^+}$ avec $[\\mathrm{CH_3COOH}] = ${sci(a, 2)}$, $[\\mathrm{NH_3}] = ${sci(b, 2)}$, $[\\mathrm{CH_3COO^-}] = [\\mathrm{NH_4^+}] = ${sci(c, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$, calculer $Q_r$.`, reponse: res((c * c) / (a * b), ""), competence: "quotient", correction: `$Q_r = \\dfrac{[\\mathrm{CH_3COO^-}][\\mathrm{NH_4^+}]}{[\\mathrm{CH_3COOH}][\\mathrm{NH_3}]} = \\dfrac{${sci(c, 2)}^2}{${sci(a, 2)} \\times ${sci(b, 2)}} = ${sci((c * c) / (a * b), 3)}$.` };
  },
  () => {
    const Q = 10 ** (entier(-30, 30) / 10), K = 10 ** (entier(-30, 30) / 10);
    const s = Q < K ? 0 : Q > K ? 1 : 2;
    return { texte: `Un système a $Q_{r,i} = ${sci(Q, 2)}$ et $K = ${sci(K, 2)}$. Sens d'évolution spontanée ?`, reponse: qcmMelange(["sens direct", "sens inverse", "pas d'évolution"][s], ...["sens direct", "sens inverse", "pas d'évolution"].filter((_, i) => i !== s)), competence: "sens", correction: `${s === 0 ? "$Q_{r,i} < K$ : Qr doit augmenter, le système évolue dans le sens direct." : s === 1 ? "$Q_{r,i} > K$ : le système évolue dans le sens inverse." : "$Q_{r,i} = K$ : le système est à l'équilibre."}` };
  },
  () => {
    const c = entier(10, 99) / 1000, s = choix(["Cu^{2+}", "Zn^{2+}"]);
    return { texte: `Pour $\\mathrm{Cu^{2+}(aq) + Zn(s) \\rightleftarrows Cu(s) + Zn^{2+}(aq)}$, avec $[\\mathrm{Cu^{2+}}] = ${s === "Cu^{2+}" ? sci(c, 2) : "0{,}10"}$ et $[\\mathrm{Zn^{2+}}] = ${s === "Zn^{2+}" ? sci(c, 2) : "0{,}10"}\\ \\mathrm{mol\\cdot L^{-1}}$, calculer $Q_r$.`, reponse: res(s === "Zn^{2+}" ? c / 0.1 : 0.1 / c, ""), competence: "quotient", correction: `Les solides n'apparaissent pas : $Q_r = \\dfrac{[\\mathrm{Zn^{2+}}]}{[\\mathrm{Cu^{2+}}]} = ${sci(s === "Zn^{2+}" ? c / 0.1 : 0.1 / c, 3)}$.` };
  },
  () => {
    const I = entier(50, 500), t = entier(1, 20);
    return { texte: `Une pile débite $I = ${I}\\ \\mathrm{mA}$ pendant $${t}\\ \\mathrm{h}$. Charge électrique débitée (en coulombs) ?`, reponse: res(I * 1e-3 * t * 3600, U.Cb), competence: "capacite", correction: `$Q = I\\,\\Delta t = ${sci(I * 1e-3, 3)} \\times ${t * 3600} = ${sci(I * 1e-3 * t * 3600, 3)}\\ \\mathrm{C}$.` };
  },
  () => {
    const Q = entier(100, 900) * 10;
    return { texte: `Une pile a débité $Q = ${sci(Q, 3)}\\ \\mathrm{C}$. Quantité d'électrons échangés ? ($F = 9{,}65 \\times 10^4\\ \\mathrm{C\\cdot mol^{-1}}$)`, reponse: res(Q / FARADAY, U.mol), competence: "capacite", correction: `$n(e^-) = \\dfrac{Q}{F} = ${sci(Q / FARADAY, 3)}\\ \\mathrm{mol}$.` };
  },
  () => {
    const p = choix(PILES);
    return { texte: `Pile $${m(p[0])}/${m(p[2])}$ // $${m(p[3])}/${m(p[1])}$ : le métal $${m(p[0])}$ est oxydé. Quelle électrode est le pôle négatif ?`, reponse: qcmMelange(`l'électrode de ${p[0]}`, `l'électrode de ${p[1]}`, "le pont salin"), competence: "pile", correction: `L'oxydation libère des électrons : l'électrode de ${p[0]} (anode) est le pôle $-$.` };
  },
  () => {
    const [t, b] = choix([
      ["Le pont salin sert à :", ["assurer la neutralité électrique des solutions et fermer le circuit", "apporter des électrons", "séparer les deux métaux", "augmenter la tension"]],
      ["Dans une pile, les électrons circulent :", ["dans le circuit extérieur, du pôle − vers le pôle +", "dans le pont salin", "du pôle + vers le pôle − dans les fils", "dans les solutions"]],
      ["À l'anode se produit :", ["une oxydation", "une réduction", "une réaction acide-base", "un dépôt de métal"]],
      ["Une pile est usée quand :", ["un réactif limitant est épuisé (ou Qr = K)", "le pont salin est rempli", "la tension augmente", "les électrodes sont neuves"]],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: "pile", correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [esp, r] = choix([["l'eau de Javel (ion hypochlorite)", "oxydant"], ["le dioxygène", "oxydant"], ["le dichlore", "oxydant"], ["l'acide ascorbique", "réducteur"], ["le dihydrogène", "réducteur"], ["un métal (zinc, sodium…)", "réducteur"]]);
    return { texte: `${esp[0].toUpperCase() + esp.slice(1)} est un :`, reponse: qcmMelange(r, r === "oxydant" ? "réducteur" : "oxydant"), competence: "redox", correction: `${esp} : ${r} usuel.${r === "réducteur" && /métal/.test(esp) ? " Les métaux (bloc s surtout) cèdent facilement des électrons." : ""}` };
  },
  () => {
    const [t, v] = choix([
      ["À l'équilibre, la réaction directe et la réaction inverse se produisent à la même vitesse.", true],
      ["La constante d'équilibre K dépend de la composition initiale.", false],
      ["À l'équilibre, $Q_{r,eq} = K$.", true],
      ["Dans une transformation non totale, tous les réactifs et produits sont présents dans l'état final.", true],
      ["L'eau solvant apparaît dans l'expression de Qr.", false],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: /Qr|K/.test(t) ? "quotient" : "equilibre", correction: v ? "Vrai." : "Faux : K ne dépend que de la température ; le solvant et les solides n'apparaissent pas dans Qr." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const xm = entier(20, 50) / 10, tau = entier(10, 90) / 100;
    return {
      titre: "Transformation totale ou non ?",
      enonce: `Une transformation a un avancement maximal $x_{max} = ${sci(xm, 2)}\\ \\mathrm{mmol}$. À l'état final, $x_f = ${sci(xm * tau, 3)}\\ \\mathrm{mmol}$.`,
      questions: [
        { texte: "Taux d'avancement final :", reponse: res(tau, ""), competence: "equilibre", correction: `$\\tau = x_f/x_{max} = ${sci(tau, 2)}$.` },
        { texte: "La transformation est :", reponse: qcmMelange("non totale", "totale"), competence: "equilibre", correction: "$\\tau < 1$ : non totale, le système atteint un état d'équilibre." },
        { texte: "Dans l'état final, les réactifs sont :", reponse: qcmMelange("tous présents", "tous consommés", "absents"), competence: "equilibre", correction: "Transformation non totale : tous les réactifs et produits coexistent." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const K = choix([2.5, 4.0, 10, 0.5]), a = entier(1, 9) / 100, c = entier(1, 9) / 100;
    const Q = (c * c) / (a * a);
    return {
      titre: "Prévoir le sens d'évolution",
      enonce: `Réaction $\\mathrm{A(aq) + B(aq) \\rightleftarrows C(aq) + D(aq)}$, $K = ${sci(K, 2)}$. État initial : $[\\mathrm{A}] = [\\mathrm{B}] = ${sci(a, 1)}$, $[\\mathrm{C}] = [\\mathrm{D}] = ${sci(c, 1)}\\ \\mathrm{mol\\cdot L^{-1}}$.`,
      questions: [
        { texte: "$Q_{r,i}$ :", reponse: res(Q, ""), competence: "quotient", correction: `$Q_{r,i} = \\dfrac{${sci(c, 1)}^2}{${sci(a, 1)}^2} = ${sci(Q, 3)}$.` },
        { texte: "Sens d'évolution :", reponse: Q < K ? qcmMelange("sens direct", "sens inverse", "pas d'évolution") : Q > K ? qcmMelange("sens inverse", "sens direct", "pas d'évolution") : qcmMelange("pas d'évolution", "sens direct", "sens inverse"), competence: "sens", correction: Q < K ? "$Q_{r,i} < K$ : sens direct." : Q > K ? "$Q_{r,i} > K$ : sens inverse." : "$Q_{r,i} = K$ : équilibre." },
        { texte: "À l'équilibre, $Q_r$ vaut :", reponse: res(K, ""), competence: "quotient", correction: `$Q_{r,eq} = K = ${sci(K, 2)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const p = choix(PILES);
    return {
      titre: "Schématiser une pile",
      enonce: `On réalise une pile avec une lame de ${p[0]} dans une solution de $${m(p[2])}$ et une lame de ${p[1]} dans une solution de $${m(p[3])}$, reliées par un pont salin. La tension à vide montre que ${p[1]} est le pôle $+$.`,
      questions: [
        { texte: `À l'électrode de ${p[1]} se produit :`, reponse: qcmMelange(`la réduction de $${m(p[3])}$`, `l'oxydation de $${m(p[1])}$`, `l'oxydation de $${m(p[0])}$`), competence: "pile", correction: `Au pôle + (cathode), les électrons arrivent : réduction de $${m(p[3])}$ en ${p[1]}.` },
        { texte: `L'électrode de ${p[0]} :`, reponse: qcmMelange("perd de la masse", "gagne de la masse", "garde la même masse"), competence: "pile", correction: `${p[0]} est oxydé en $${m(p[2])}$ : la lame s'use.` },
        { texte: "Sens des électrons dans le circuit extérieur :", reponse: qcmMelange(`de ${p[0]} vers ${p[1]}`, `de ${p[1]} vers ${p[0]}`), competence: "pile", correction: `Du pôle − (${p[0]}) vers le pôle + (${p[1]}).` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const mZn = entier(10, 60) / 10, V = 0.1, c = choix([0.5, 1.0]), M = 65.4;
    const nZn = mZn / M, nCu = c * V, x = Math.min(nZn, nCu), Q = 2 * x * FARADAY;
    return {
      titre: "Capacité d'une pile Daniell",
      enonce: `Pile Daniell : lame de zinc de masse $${sci(mZn, 2)}\\ \\mathrm{g}$ ($M = 65{,}4\\ \\mathrm{g\\cdot mol^{-1}}$) ; $100\\ \\mathrm{mL}$ de $\\mathrm{Cu^{2+}}$ à $${sci(c, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$. Réaction : $\\mathrm{Zn + Cu^{2+} \\rightarrow Zn^{2+} + Cu}$ (2 électrons échangés). $F = 9{,}65 \\times 10^4\\ \\mathrm{C\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Quantité initiale de zinc :", reponse: res(nZn, U.mol), competence: "capacite", correction: `$n = m/M = ${sci(nZn, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Avancement maximal :", reponse: res(x, U.mol), competence: "capacite", correction: `$n(\\mathrm{Cu^{2+}}) = ${sci(nCu, 2)}\\ \\mathrm{mol}$ ; $x_{max} = ${sci(x, 3)}\\ \\mathrm{mol}$ (${nZn < nCu ? "zinc" : "ions cuivre"} limitant).` },
        { texte: "Capacité de la pile (en C) :", reponse: res(Q, U.Cb), competence: "capacite", correction: `$Q = 2x_{max}F = ${sci(Q, 3)}\\ \\mathrm{C}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const cap = entier(10, 30) * 100, I = entier(50, 300); // mAh, mA
    const Q = cap * 1e-3 * 3600;
    return {
      titre: "Autonomie d'une pile",
      enonce: `Une pile alcaline a une capacité de $${cap}\\ \\mathrm{mA\\cdot h}$. Elle alimente un appareil consommant $I = ${I}\\ \\mathrm{mA}$.`,
      questions: [
        { texte: "Capacité en coulombs :", reponse: res(Q, U.Cb), competence: "capacite", correction: `$${cap} \\times 10^{-3}\\ \\mathrm{A} \\times 3\\,600\\ \\mathrm{s} = ${sci(Q, 3)}\\ \\mathrm{C}$.` },
        { texte: "Durée de fonctionnement (en h) :", reponse: res(cap / I, U.h), competence: "capacite", correction: `$\\Delta t = Q/I = ${cap}/${I} = ${sci(cap / I, 3)}\\ \\mathrm{h}$.` },
        { texte: "Quantité d'électrons échangés :", reponse: res(Q / FARADAY, U.mol), competence: "capacite", correction: `$n = Q/F = ${sci(Q / FARADAY, 3)}\\ \\mathrm{mol}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
