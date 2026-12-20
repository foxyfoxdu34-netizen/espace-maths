// Banque d'exercices interactifs : physique-chimie Première, Oxydo-réduction.
import { entier, choix, qcmMelange, vraiFaux, pgcd } from "../outils.js";
import { res, resEntier, sci, U, touchesPhysique } from "../physique.js";
const de = (x) => (/^le /.test(x) ? x.replace(/^le /, "du ") : /^les /.test(x) ? x.replace(/^les /, "des ") : /^(la |l')/.test(x) ? "de " + x : /^[aeiouyéèêh]/i.test(x) ? "d'" + x : "de " + x);
const du = (x) => (/^(le |la |les |l')/.test(x) ? de(x) : /^[aeiouyéèêh]/i.test(x) ? "de l'" + x : "du " + x);

const competences = {
  definitions: { libelle: "Oxydant, réducteur, oxydation, réduction", partie: "Cours", titre: "1. Oxydant, réducteur et couple" },
  couples: { libelle: "Couples oxydant/réducteur et demi-équations électroniques", partie: "Cours", titre: "2. Demi-équation électronique" },
  equation: { libelle: "Équation d'une réaction d'oxydo-réduction", partie: "Cours", titre: "4. Équation d'une réaction d'oxydo-réduction" },
  usuels: { libelle: "Oxydants et réducteurs usuels", partie: "Cours", titre: "5. Mettre en évidence un transfert d'électrons" },
  ajuster: { libelle: "Écrire une demi-équation électronique", partie: "Fiches méthodes", titre: "Ajuster une demi-équation électronique" },
  combiner: { libelle: "Établir l'équation d'une réaction d'oxydo-réduction", partie: "Fiches méthodes", titre: "Établir l'équation d'une réaction d'oxydo-réduction" },
};

// Demi-équation : a Ox + h H+ + n e- = b Red + w H2O
const C = {
  Cu: { ox: "Cu^{2+}", red: "Cu", a: 1, b: 1, h: 0, w: 0, n: 2 },
  Zn: { ox: "Zn^{2+}", red: "Zn", a: 1, b: 1, h: 0, w: 0, n: 2 },
  Fe: { ox: "Fe^{2+}", red: "Fe", a: 1, b: 1, h: 0, w: 0, n: 2 },
  Ag: { ox: "Ag^+", red: "Ag", a: 1, b: 1, h: 0, w: 0, n: 1 },
  Al: { ox: "Al^{3+}", red: "Al", a: 1, b: 1, h: 0, w: 0, n: 3 },
  Fe3: { ox: "Fe^{3+}", red: "Fe^{2+}", a: 1, b: 1, h: 0, w: 0, n: 1 },
  H: { ox: "H^+", red: "H_2", a: 2, b: 1, h: 0, w: 0, n: 2 },
  I2: { ox: "I_2", red: "I^-", a: 1, b: 2, h: 0, w: 0, n: 2 },
  S4O6: { ox: "S_4O_6^{2-}", red: "S_2O_3^{2-}", a: 1, b: 2, h: 0, w: 0, n: 2 },
  Cl2: { ox: "Cl_2", red: "Cl^-", a: 1, b: 2, h: 0, w: 0, n: 2 },
  MnO4: { ox: "MnO_4^-", red: "Mn^{2+}", a: 1, b: 1, h: 8, w: 4, n: 5 },
  Cr2O7: { ox: "Cr_2O_7^{2-}", red: "Cr^{3+}", a: 1, b: 2, h: 14, w: 7, n: 6 },
  H2O2: { ox: "H_2O_2", red: "H_2O", a: 1, b: 2, h: 2, w: 0, n: 2 },
  O2: { ox: "O_2", red: "H_2O_2", a: 1, b: 1, h: 2, w: 0, n: 2 },
  ClO: { ox: "ClO^-", red: "Cl^-", a: 1, b: 1, h: 2, w: 1, n: 2 },
};
const AVEC_H = ["MnO4", "Cr2O7", "H2O2", "O2", "ClO"];
const AVEC_EAU = ["MnO4", "Cr2O7", "ClO"];

const terme = (k, sp) => (k === 1 ? sp : `${k}\\,${sp}`);
const somme = (t) => t.filter(([k]) => k > 0).map(([k, sp]) => terme(k, sp)).join(" + ");
const couple = (c) => `$\\mathrm{${c.ox}/${c.red}}$`;
const demi = (c) => `$\\mathrm{${somme([[c.a, c.ox], [c.h, "H^+"], [c.n, "e^-"]])} = ${somme([[c.b, c.red], [c.w, "H_2O"]])}}$`;
const ppcm = (x, y) => (x * y) / pgcd(x, y);

// Réaction entre l'oxydant de c1 et le réducteur de c2.
function reaction(k1, k2) {
  const c1 = C[k1], c2 = C[k2], L = ppcm(c1.n, c2.n), f1 = L / c1.n, f2 = L / c2.n;
  const H = f1 * c1.h - f2 * c2.h, W = f1 * c1.w - f2 * c2.w;
  let co = { ox1: f1 * c1.a, red2: f2 * c2.b, red1: f1 * c1.b, ox2: f2 * c2.a };
  const g = [co.ox1, co.red2, co.red1, co.ox2, Math.abs(H), Math.abs(W)].filter((x) => x > 0).reduce(pgcd);
  for (const k in co) co[k] /= g;
  const h = H / g, w = W / g;
  const gauche = somme([[co.ox1, c1.ox], [co.red2, c2.red], [Math.max(h, 0), "H^+"], [Math.max(-w, 0), "H_2O"]]);
  const droite = somme([[co.red1, c1.red], [co.ox2, c2.ox], [Math.max(-h, 0), "H^+"], [Math.max(w, 0), "H_2O"]]);
  return { c1, c2, co, e: L / g, h, w, tex: `$\\mathrm{${gauche} \\rightarrow ${droite}}$` };
}
const REACTIONS = [
  ["Cu", "Zn", "une lame de zinc plongée dans une solution de sulfate de cuivre"],
  ["Ag", "Cu", "un fil de cuivre plongé dans une solution de nitrate d'argent"],
  ["Cu", "Fe", "un clou en fer plongé dans une solution de sulfate de cuivre"],
  ["H", "Zn", "l'attaque du zinc par l'acide chlorhydrique"],
  ["H", "Al", "l'attaque de l'aluminium par l'acide chlorhydrique"],
  ["MnO4", "Fe3", "l'oxydation des ions fer(II) par les ions permanganate"],
  ["MnO4", "O2", "l'oxydation de l'eau oxygénée par les ions permanganate"],
  ["Cr2O7", "Fe3", "l'oxydation des ions fer(II) par les ions dichromate"],
  ["I2", "S4O6", "la décoloration du diiode par les ions thiosulfate"],
  ["H2O2", "I2", "l'oxydation des ions iodure par l'eau oxygénée"],
  ["Fe3", "I2", "l'oxydation des ions iodure par les ions fer(III)"],
  ["ClO", "I2", "l'oxydation des ions iodure par l'eau de Javel"],
];
const espece = { ox1: (r) => r.c1.ox, red2: (r) => r.c2.red, red1: (r) => r.c1.red, ox2: (r) => r.c2.ox };
const donnees = (r) => `Couples : ${couple(r.c1)} et ${couple(r.c2)}.`;

const automatismes = [
  () => {
    const c = C[choix(Object.keys(C))];
    return { texte: `Combien d'électrons figurent dans la demi-équation électronique du couple ${couple(c)} ?`, reponse: resEntier(c.n), competence: "couples", correction: `${demi(c)} : $${c.n}$ électron${c.n > 1 ? "s" : ""}.` };
  },
  () => {
    const c = C[choix(AVEC_H)];
    return { texte: `En milieu acide, quel est le coefficient de $\\mathrm{H^+}$ dans la demi-équation du couple ${couple(c)} (écrite avec les plus petits coefficients entiers) ?`, reponse: resEntier(c.h), competence: "ajuster", correction: `On équilibre O avec $\\mathrm{H_2O}$, H avec $\\mathrm{H^+}$, les charges avec $\\mathrm{e^-}$ : ${demi(c)}.` };
  },
  () => {
    const c = C[choix(AVEC_EAU)];
    return { texte: `En milieu acide, quel est le coefficient de $\\mathrm{H_2O}$ dans la demi-équation du couple ${couple(c)} ?`, reponse: resEntier(c.w), competence: "ajuster", correction: `Les atomes O de l'oxydant se retrouvent dans $\\mathrm{H_2O}$ : ${demi(c)}.` };
  },
  () => {
    const c = C[choix(Object.keys(C).filter((k) => k !== "O2" && k !== "H2O2"))];
    const [x, y] = Math.random() < 0.5 ? [c.ox, c.red] : [c.red, c.ox];
    return { texte: `Les espèces $\\mathrm{${x}}$ et $\\mathrm{${y}}$ forment un couple oxydant/réducteur. Quel est l'oxydant ?`, reponse: qcmMelange(`$\\mathrm{${c.ox}}$`, `$\\mathrm{${c.red}}$`), competence: "couples", correction: `L'oxydant est l'espèce qui capte des électrons : ${demi(c)}. Couple ${couple(c)}.` };
  },
  () => {
    const [t, b] = choix([
      ["Un oxydant est une espèce capable :", ["de capter un ou plusieurs électrons", "de céder un ou plusieurs électrons", "de capter un ion $\\mathrm{H^+}$", "de céder un ion $\\mathrm{H^+}$"]],
      ["Un réducteur est une espèce capable :", ["de céder un ou plusieurs électrons", "de capter un ou plusieurs électrons", "de capter un ion $\\mathrm{H^+}$", "de céder un ion $\\mathrm{H^+}$"]],
      ["Une oxydation est :", ["une perte d'électrons", "un gain d'électrons", "une réaction avec le dioxygène uniquement", "un gain d'ions $\\mathrm{H^+}$"]],
      ["Une réduction est :", ["un gain d'électrons", "une perte d'électrons", "une perte de masse", "une perte d'ions $\\mathrm{H^+}$"]],
      ["Lors d'une réaction d'oxydo-réduction, le réducteur :", ["est oxydé", "est réduit", "capte des électrons", "n'est pas modifié"]],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: "definitions", correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [sp, role, nom] = choix([
      ["MnO_4^-", "un oxydant", "l'ion permanganate"], ["Cr_2O_7^{2-}", "un oxydant", "l'ion dichromate"], ["ClO^-", "un oxydant", "l'ion hypochlorite (eau de Javel)"],
      ["O_2", "un oxydant", "le dioxygène"], ["I_2", "un oxydant", "le diiode"], ["Zn", "un réducteur", "le zinc"], ["Al", "un réducteur", "l'aluminium"],
      ["Fe", "un réducteur", "le fer"], ["S_2O_3^{2-}", "un réducteur", "l'ion thiosulfate"], ["I^-", "un réducteur", "l'ion iodure"],
    ]);
    return { texte: `Dans les réactions usuelles, ${nom} $\\mathrm{${sp}}$ joue le rôle :`, reponse: qcmMelange(role === "un oxydant" ? "d'oxydant" : "de réducteur", role === "un oxydant" ? "de réducteur" : "d'oxydant", "d'acide"), competence: "usuels", correction: `${nom[0].toUpperCase() + nom.slice(1)} est ${role}${role === "un réducteur" ? " : il cède des électrons" : " : il capte des électrons"}.` };
  },
  () => {
    const [k1, k2] = choix(REACTIONS), r = reaction(k1, k2), q = choix(["ox1", "red2", "red1", "ox2"]);
    return { texte: `${donnees(r)} On fait réagir $\\mathrm{${r.c1.ox}}$ avec $\\mathrm{${r.c2.red}}$. Coefficient de $\\mathrm{${espece[q](r)}}$ dans l'équation (plus petits entiers) ?`, reponse: resEntier(r.co[q]), competence: "combiner", correction: `On combine les demi-équations pour que les électrons s'éliminent : ${r.tex}.` };
  },
  () => {
    const [k1, k2] = choix(REACTIONS), r = reaction(k1, k2);
    return { texte: `${donnees(r)} Combien d'électrons sont échangés dans l'équation de la réaction entre $\\mathrm{${r.c1.ox}}$ et $\\mathrm{${r.c2.red}}$ (écrite avec les plus petits entiers) ?`, reponse: resEntier(r.e), competence: "equation", correction: `${demi(r.c1)} et ${demi(r.c2)} : on multiplie pour avoir $${r.e}$ électrons de chaque côté, d'où ${r.tex}.` };
  },
  () => {
    const [k1, k2] = choix(REACTIONS), r = reaction(k1, k2), n = entier(5, 60) / 10;
    const n2 = (n * r.co.red2) / r.co.ox1;
    return { texte: `Équation : ${r.tex}. Quelle quantité de $\\mathrm{${r.c2.red}}$ réagit avec $${sci(n, 2)}\\ \\mathrm{mmol}$ de $\\mathrm{${r.c1.ox}}$ ?`, reponse: res(n2, U.mmol), competence: "equation", correction: `D'après les coefficients : $n = ${sci(n, 2)} \\times \\dfrac{${r.co.red2}}{${r.co.ox1}} = ${sci(n2, 3)}\\ \\mathrm{mmol}$.` };
  },
  () => {
    const [t, v, c, comp] = choix([
      ["Dans l'équation d'une réaction d'oxydo-réduction, les électrons n'apparaissent pas.", true, "Vrai : les électrons cédés par le réducteur sont tous captés par l'oxydant.", "equation"],
      ["Dans un couple oxydant/réducteur, l'oxydant subit une réduction.", true, "Vrai : il gagne des électrons, il est réduit.", "definitions"],
      ["Une réaction d'oxydo-réduction met en jeu deux couples oxydant/réducteur.", true, "Vrai : l'oxydant d'un couple réagit avec le réducteur d'un autre couple.", "equation"],
      ["Les métaux sont en général des oxydants.", false, "Faux : les métaux cèdent facilement des électrons, ce sont des réducteurs.", "usuels"],
      ["Une demi-équation électronique doit être équilibrée en éléments mais pas en charges.", false, "Faux : elle doit conserver les éléments et les charges, grâce aux électrons.", "ajuster"],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: comp, correction: c };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const c = choix([0.10, 0.20, 0.50]);
    return {
      titre: "Lame de zinc dans le sulfate de cuivre",
      enonce: `On plonge une lame de zinc dans une solution bleue de sulfate de cuivre à $${sci(c, 2)}\\ \\mathrm{mol\\cdot L^{-1}}$. Après quelques minutes, un dépôt rouge de cuivre apparaît sur la lame et la solution se décolore. Couples : $\\mathrm{Cu^{2+}/Cu}$ et $\\mathrm{Zn^{2+}/Zn}$.`,
      questions: [
        { texte: "Quelle espèce joue le rôle d'oxydant ?", reponse: qcmMelange("$\\mathrm{Cu^{2+}}$", "$\\mathrm{Zn}$", "$\\mathrm{Cu}$", "$\\mathrm{Zn^{2+}}$"), competence: "definitions", correction: "$\\mathrm{Cu^{2+}}$ capte des électrons pour donner le dépôt de cuivre : c'est l'oxydant." },
        { texte: "Nombre d'électrons cédés par un atome de zinc :", reponse: resEntier(2), competence: "couples", correction: "$\\mathrm{Zn = Zn^{2+} + 2\\,e^-}$ : 2 électrons." },
        { texte: "La solution se décolore car :", reponse: qcmMelange("les ions $\\mathrm{Cu^{2+}}$, bleus, sont consommés", "les ions $\\mathrm{Zn^{2+}}$ sont bleus", "le zinc absorbe la couleur", "l'eau s'évapore"), competence: "equation", correction: "Équation $\\mathrm{Cu^{2+} + Zn \\rightarrow Cu + Zn^{2+}}$ : les ions cuivre(II), responsables de la couleur bleue, disparaissent ; les ions $\\mathrm{Zn^{2+}}$ sont incolores." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const m = entier(10, 60) / 100, nCu = m / 63.5, mAg = 2 * nCu * 107.9;
    return {
      titre: "Arbre de Diane",
      enonce: `On plonge un fil de cuivre dans une solution incolore de nitrate d'argent. Des cristaux d'argent se forment sur le fil et la solution bleuit. Couples : $\\mathrm{Ag^+/Ag}$ et $\\mathrm{Cu^{2+}/Cu}$. $M(\\mathrm{Cu}) = 63{,}5$ ; $M(\\mathrm{Ag}) = 107{,}9\\ \\mathrm{g\\cdot mol^{-1}}$.`,
      questions: [
        { texte: "Coefficient de $\\mathrm{Ag^+}$ dans l'équation de la réaction (plus petits entiers) :", reponse: resEntier(2), competence: "combiner", correction: "$\\mathrm{Ag^+ + e^- = Ag}$ (×2) et $\\mathrm{Cu = Cu^{2+} + 2\\,e^-}$ : $\\mathrm{2\\,Ag^+ + Cu \\rightarrow 2\\,Ag + Cu^{2+}}$." },
        { texte: "La solution bleuit car il se forme :", reponse: qcmMelange("des ions $\\mathrm{Cu^{2+}}$", "des ions $\\mathrm{Ag^+}$", "de l'argent métallique", "des ions nitrate"), competence: "equation", correction: "Le cuivre est oxydé en ions $\\mathrm{Cu^{2+}}$, bleus en solution." },
        { texte: `Quantité de cuivre consommée si le fil perd $${sci(m, 2)}\\ \\mathrm{g}$ :`, reponse: res(nCu, U.mol), competence: "equation", correction: `$n = \\dfrac{${sci(m, 2)}}{63{,}5} = ${sci(nCu, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Masse d'argent déposée :", reponse: res(mAg, U.g), competence: "equation", correction: `$n(\\mathrm{Ag}) = 2\\,n(\\mathrm{Cu}) = ${sci(2 * nCu, 3)}\\ \\mathrm{mol}$, $m = n M = ${sci(mAg, 3)}\\ \\mathrm{g}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [k, nom, M] = choix([["Zn", "zinc", 65.4], ["Fe", "fer", 55.8], ["Al", "aluminium", 27.0]]);
    const r = reaction("H", k), m = entier(20, 100) / 100, nM = m / M, nH2 = (nM * r.co.red1) / r.co.red2;
    return {
      titre: "Attaque d'un métal par un acide",
      enonce: `On verse de l'acide chlorhydrique en excès sur $${sci(m, 2)}\\ \\mathrm{g}$ ${de(nom)} ($M = ${sci(M, 3)}\\ \\mathrm{g\\cdot mol^{-1}}$). Un dégagement de dihydrogène est observé. Couples : $\\mathrm{H^+/H_2}$ et ${couple(C[k])}. $V_m = 24{,}0\\ \\mathrm{L\\cdot mol^{-1}}$.`,
      questions: [
        { texte: `Coefficient de $\\mathrm{H^+}$ dans l'équation (plus petits entiers) :`, reponse: resEntier(r.co.ox1), competence: "combiner", correction: `${demi(C.H)} et ${demi(C[k])} : ${r.tex}.` },
        { texte: `Quantité ${de(nom)} consommée :`, reponse: res(nM, U.mol), competence: "equation", correction: `$n = \\dfrac{m}{M} = ${sci(nM, 3)}\\ \\mathrm{mol}$.` },
        { texte: "Volume de dihydrogène dégagé (en L) :", reponse: res(nH2 * 24.0, U.L), competence: "equation", correction: `$n(\\mathrm{H_2}) = n_{\\text{métal}} \\times \\dfrac{${r.co.red1}}{${r.co.red2}} = ${sci(nH2, 3)}\\ \\mathrm{mol}$, $V = n V_m = ${sci(nH2 * 24.0, 3)}\\ \\mathrm{L}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const c = 0.0200, V = entier(80, 180) / 10, n = c * V; // mmol
    return {
      titre: "Ions permanganate et ions fer(II)",
      enonce: `On ajoute $V = ${sci(V, 3)}\\ \\mathrm{mL}$ d'une solution violette de permanganate de potassium à $0{,}0200\\ \\mathrm{mol\\cdot L^{-1}}$ à une solution acidifiée contenant des ions fer(II) en excès : la teinte violette disparaît immédiatement. Couples : $\\mathrm{MnO_4^-/Mn^{2+}}$ et $\\mathrm{Fe^{3+}/Fe^{2+}}$.`,
      questions: [
        { texte: "Coefficient de $\\mathrm{H^+}$ dans la demi-équation du couple $\\mathrm{MnO_4^-/Mn^{2+}}$ :", reponse: resEntier(8), competence: "ajuster", correction: `${demi(C.MnO4)} : 4 O donnent $4\\,\\mathrm{H_2O}$, donc $8\\,\\mathrm{H^+}$, puis $5\\,\\mathrm{e^-}$ pour les charges.` },
        { texte: "Coefficient de $\\mathrm{Fe^{2+}}$ dans l'équation de la réaction :", reponse: resEntier(5), competence: "combiner", correction: `Il faut 5 électrons : ${reaction("MnO4", "Fe3").tex}.` },
        { texte: "Quantité d'ions permanganate versés (mmol) :", reponse: res(n, U.mmol), competence: "equation", correction: `$n = cV = 0{,}0200 \\times ${sci(V, 3)} = ${sci(n, 3)}\\ \\mathrm{mmol}$.` },
        { texte: "Quantité d'ions fer(II) oxydés (mmol) :", reponse: res(5 * n, U.mmol), competence: "equation", correction: `$n(\\mathrm{Fe^{2+}}) = 5\\,n(\\mathrm{MnO_4^-}) = ${sci(5 * n, 3)}\\ \\mathrm{mmol}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const [k1, k2, ctx] = choix(REACTIONS.slice(5)), r = reaction(k1, k2), n = entier(10, 50) / 10;
    const n2 = (n * r.co.red2) / r.co.ox1;
    return {
      titre: "Établir une équation d'oxydo-réduction",
      enonce: `On étudie ${ctx}, en milieu acide. ${donnees(r)}`,
      questions: [
        { texte: `Nombre d'électrons dans la demi-équation du couple ${couple(r.c1)} :`, reponse: resEntier(r.c1.n), competence: "ajuster", correction: `${demi(r.c1)}.` },
        { texte: `Coefficient de $\\mathrm{${r.c2.red}}$ dans l'équation (plus petits entiers) :`, reponse: resEntier(r.co.red2), competence: "combiner", correction: `${demi(r.c2)} ; en combinant pour éliminer les électrons : ${r.tex}.` },
        { texte: `Coefficient de $\\mathrm{${r.c2.ox}}$ dans l'équation :`, reponse: resEntier(r.co.ox2), competence: "combiner", correction: `${r.tex}.` },
        { texte: `Quantité de $\\mathrm{${r.c2.red}}$ consommée par $${sci(n, 2)}\\ \\mathrm{mmol}$ de $\\mathrm{${r.c1.ox}}$ :`, reponse: res(n2, U.mmol), competence: "equation", correction: `$n = ${sci(n, 2)} \\times \\dfrac{${r.co.red2}}{${r.co.ox1}} = ${sci(n2, 3)}\\ \\mathrm{mmol}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
