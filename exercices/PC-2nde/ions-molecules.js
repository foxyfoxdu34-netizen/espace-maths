// Banque d'exercices interactifs : physique-chimie Seconde, Ions, molécules et schéma de Lewis.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { resEntier, res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  stabilite: { libelle: "Stabilité des gaz nobles (duet, octet)", partie: "Cours", titre: "1. La stabilité des gaz nobles" },
  ions: { libelle: "Ions monoatomiques", partie: "Fiches méthodes", titre: "Prévoir la formule d'un ion monoatomique" },
  entites: { libelle: "Molécule, atome, anion ou cation", partie: "Cours", titre: "7. Le bon vocabulaire : atome, molécule, ion" },
  neutralite: { libelle: "Électroneutralité des composés ioniques", partie: "Fiches méthodes", titre: "Écrire la formule d'un composé ionique" },
  lewis: { libelle: "Schéma de Lewis d'une molécule", partie: "Fiches méthodes", titre: "Exploiter un schéma de Lewis" },
  liaison: { libelle: "Énergie de liaison", partie: "Cours", titre: "6. Approche de l'énergie de liaison" },
};

// [Z, symbole, nom de l'ion, formule LaTeX, charge]
const IONS = [
  [1, "H", "ion hydrogène", "H^+", 1], [3, "Li", "ion lithium", "Li^+", 1], [11, "Na", "ion sodium", "Na^+", 1], [19, "K", "ion potassium", "K^+", 1],
  [4, "Be", "ion béryllium", "Be^{2+}", 2], [12, "Mg", "ion magnésium", "Mg^{2+}", 2], [20, "Ca", "ion calcium", "Ca^{2+}", 2], [13, "Al", "ion aluminium", "Al^{3+}", 3],
  [9, "F", "ion fluorure", "F^-", -1], [17, "Cl", "ion chlorure", "Cl^-", -1], [8, "O", "ion oxyde", "O^{2-}", -2], [16, "S", "ion sulfure", "S^{2-}", -2],
];
const GAZ_NOBLE = (Z) => (Z <= 3 ? "l'hélium" : Z <= 13 ? "le néon" : "l'argon");
const ch = (q) => (q > 0 ? (q === 1 ? "+" : `${q}+`) : q === -1 ? "-" : `${-q}-`);
const tex = (f) => `$\\mathrm{${f}}$`;

// Molécules : [nom, formule, liants, non liants]
const MOLECULES = [
  ["eau", "H_2O", 2, 2], ["ammoniac", "NH_3", 3, 1], ["méthane", "CH_4", 4, 0], ["dioxyde de carbone", "CO_2", 4, 4],
  ["chlorure d'hydrogène", "HCl", 1, 3], ["dioxygène", "O_2", 2, 4], ["diazote", "N_2", 3, 2], ["dihydrogène", "H_2", 1, 0],
  ["dichlore", "Cl_2", 1, 6], ["méthanol", "CH_4O", 5, 2], ["éthane", "C_2H_6", 7, 0], ["éthène", "C_2H_4", 6, 0],
];
// Atome : [symbole, Z, liaisons, doublets non liants]
const ATOMES = [["H", 1, 1, 0], ["C", 6, 4, 0], ["N", 7, 3, 1], ["O", 8, 2, 2], ["F", 9, 1, 3], ["Cl", 17, 1, 3], ["S", 16, 2, 2], ["P", 15, 3, 1]];

// Composés ioniques : [cation, anion]
const compose = ([, , , fc, qc], [, , , fa, qa]) => {
  const pg = (a, b) => (b ? pg(b, a % b) : a);
  const g = pg(qc, -qa), nc = -qa / g, na = qc / g;
  const base = (f) => f.replace(/\^.*$/, "");
  return { nc, na, formule: `${base(fc)}${nc > 1 ? `_${nc}` : ""}${base(fa)}${na > 1 ? `_${na}` : ""}` };
};

const automatismes = [
  () => {
    const i = choix(IONS);
    return { texte: `Charge (en multiple de $e$) de l'ion monoatomique formé par l'atome ${tex(i[1])} ($Z = ${i[0]}$) ?`, reponse: resEntier(i[4]), competence: "ions", correction: `${tex(i[1])} ${i[4] > 0 ? `perd ${i[4]} électron(s)` : `gagne ${-i[4]} électron(s)`} pour acquérir la configuration de ${GAZ_NOBLE(i[0])} : ion ${tex(i[3])}.` };
  },
  () => {
    const i = choix(IONS), autres = IONS.filter((x) => x[1] === i[1] ? false : true);
    return { texte: `Formule de l'${i[2]} :`, reponse: qcmMelange(tex(i[3]), tex(`${i[1]}^{${ch(-i[4])}}`), tex(`${i[1]}^{${ch(i[4] + (i[4] > 0 ? 1 : -1))}}`)), competence: "ions", correction: `L'${i[2]} s'écrit ${tex(i[3])}.` };
  },
  () => {
    const i = choix(IONS);
    return { texte: `Nombre d'électrons de l'ion ${tex(i[3])} ($Z = ${i[0]}$) ?`, reponse: resEntier(i[0] - i[4]), competence: "ions", correction: `$${i[0]} ${i[4] > 0 ? "-" : "+"} ${Math.abs(i[4])} = ${i[0] - i[4]}$ électrons.` };
  },
  () => {
    const [f, t] = choix([["H_2O", "molécule"], ["CO_2", "molécule"], ["Fe", "atome"], ["He", "atome"], ["Na^+", "cation"], ["Cl^-", "anion"], ["Cu^{2+}", "cation"], ["SO_4^{2-}", "anion"], ["NH_4^+", "cation"], ["O_2", "molécule"], ["OH^-", "anion"]]);
    return { texte: `L'entité ${tex(f)} est :`, reponse: qcmMelange(t, ...["molécule", "atome", "cation", "anion"].filter((x) => x !== t)), competence: "entites", correction: `${tex(f)} : ${t}${t === "cation" ? " (charge positive)" : t === "anion" ? " (charge négative)" : ""}.` };
  },
  () => {
    const c = choix(IONS.filter((x) => x[4] > 0 && x[0] > 1)), a = choix(IONS.filter((x) => x[4] < 0));
    const { nc, na, formule } = compose(c, a);
    return { texte: `Formule du composé ionique formé d'ions ${tex(c[3])} et ${tex(a[3])} :`, reponse: qcmMelange(tex(formule), ...[...new Set([`${c[1]}${a[1]}`, `${c[1]}${a[1]}_2`, `${c[1]}_2${a[1]}`, `${c[1]}_2${a[1]}_3`].filter((x) => x !== formule))].slice(0, 2).map(tex)), competence: "neutralite", correction: `Électroneutralité : $${nc} \\times (${c[4] > 0 ? "+" : ""}${c[4]}) + ${na} \\times (${a[4]}) = 0$, d'où ${tex(formule)}.` };
  },
  () => {
    const m = choix(MOLECULES);
    return { texte: `Nombre de doublets liants dans la molécule de ${m[0]} ${tex(m[1])} ?`, reponse: resEntier(m[2]), competence: "lewis", correction: `Chaque H fait 1 liaison, C 4, N 3, O 2, Cl 1 : la molécule ${tex(m[1])} compte $${m[2]}$ doublet(s) liant(s).` };
  },
  () => {
    const m = choix(MOLECULES);
    return { texte: `Nombre de doublets non liants dans la molécule de ${m[0]} ${tex(m[1])} ?`, reponse: resEntier(m[3]), competence: "lewis", correction: `N porte 1 doublet non liant, O 2, Cl 3 ; C et H aucun. Total : $${m[3]}$.` };
  },
  () => {
    const a = choix(ATOMES);
    return { texte: `Nombre de liaisons covalentes formées par l'atome ${tex(a[0])} ($Z = ${a[1]}$) dans une molécule ?`, reponse: resEntier(a[2]), competence: "lewis", correction: a[0] === "H" ? "H a 1 électron de valence : il forme 1 liaison pour obtenir un duet (comme l'hélium)." : `${tex(a[0])} a $${8 - a[2]}$ électrons de valence : il lui en manque $${a[2]}$ pour l'octet, il forme $${a[2]}$ liaison(s) (et garde $${a[3]}$ doublet(s) non liant(s)).` };
  },
  () => {
    const [t, b, c] = choix([
      ["Un atome (Z ≤ 18) qui forme un ion cherche à acquérir :", ["la configuration électronique du gaz noble le plus proche", "un électron de valence", "un noyau plus lourd"], "stabilite"],
      ["Règle de l'octet : un atome tend à avoir sur sa couche externe :", ["8 électrons", "2 électrons", "18 électrons"], "stabilite"],
      ["L'hydrogène tend à acquérir :", ["un duet (2 électrons)", "un octet", "aucun électron"], "stabilite"],
      ["Une liaison covalente est :", ["la mise en commun de deux électrons", "le transfert d'un électron", "l'attraction entre deux ions"], "lewis"],
      ["L'énergie de liaison est l'énergie qu'il faut fournir pour :", ["rompre la liaison", "former la liaison", "ioniser l'atome"], "liaison"],
      ["Plus l'énergie de liaison est grande, plus la liaison est :", ["difficile à rompre", "facile à rompre", "longue"], "liaison"],
      ["Un cation est un ion :", ["chargé positivement (atome qui a perdu des électrons)", "chargé négativement", "neutre"], "entites"],
      ["Un composé ionique solide est :", ["électriquement neutre", "chargé positivement", "chargé négativement"], "neutralite"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["L'ion $\\mathrm{Cl^-}$ a la même configuration électronique que l'argon.", true, "ions", "Vrai : 18 électrons, $1s^2 2s^2 2p^6 3s^2 3p^6$."],
      ["L'ion $\\mathrm{Na^+}$ a gagné un électron.", false, "ions", "Faux : il a perdu un électron (charge $+e$)."],
      ["Les gaz nobles forment facilement des ions.", false, "stabilite", "Faux : leur couche externe est déjà saturée, ils sont très stables."],
      ["Dans le schéma de Lewis de l'eau, l'oxygène porte deux doublets non liants.", true, "lewis", "Vrai : 2 liaisons O–H et 2 doublets non liants."],
      ["La triple liaison du diazote est difficile à rompre.", true, "liaison", "Vrai : son énergie de liaison est très élevée."],
      ["Le chlorure de calcium a pour formule $\\mathrm{CaCl}$.", false, "neutralite", "Faux : $\\mathrm{Ca^{2+}}$ et deux $\\mathrm{Cl^-}$, d'où $\\mathrm{CaCl_2}$."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const i = choix(IONS.filter((x) => x[0] > 2));
    return {
      titre: "Former un ion",
      enonce: `L'atome ${tex(i[1])} a pour numéro atomique $Z = ${i[0]}$.`,
      questions: [
        { texte: "Gaz noble dont il acquiert la configuration :", reponse: qcmMelange(GAZ_NOBLE(i[0]), ...["l'hélium", "le néon", "l'argon"].filter((x) => x !== GAZ_NOBLE(i[0]))), competence: "stabilite", correction: `Le gaz noble le plus proche est ${GAZ_NOBLE(i[0])}.` },
        { texte: `Nombre d'électrons ${i[4] > 0 ? "perdus" : "gagnés"} :`, reponse: resEntier(Math.abs(i[4])), competence: "ions", correction: `${Math.abs(i[4])} électron(s).` },
        { texte: "Formule de l'ion :", reponse: qcmMelange(tex(i[3]), tex(`${i[1]}^{${ch(-i[4])}}`)), competence: "ions", correction: `${tex(i[3])} (${i[2]}).` },
        { texte: "Cet ion est :", reponse: i[4] > 0 ? qcmMelange("un cation", "un anion") : qcmMelange("un anion", "un cation"), competence: "entites", correction: i[4] > 0 ? "Charge positive : cation." : "Charge négative : anion." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const c = choix(IONS.filter((x) => x[4] > 1)), a = choix(IONS.filter((x) => x[4] < 0));
    const { nc, na, formule } = compose(c, a);
    return {
      titre: "Formule d'un composé ionique",
      enonce: `Un solide ionique est formé d'${c[2].replace("ion", "ions")} et d'${a[2].replace("ion", "ions")}.`,
      questions: [
        { texte: `Charge de l'${c[2]} (en $e$) :`, reponse: resEntier(c[4]), competence: "ions", correction: `${tex(c[3])} : $+${c[4]}$.` },
        { texte: `Charge de l'${a[2]} (en $e$) :`, reponse: resEntier(a[4]), competence: "ions", correction: `${tex(a[3])} : $${a[4]}$.` },
        { texte: `Nombre d'anions pour ${nc} cation${nc > 1 ? "s" : ""} :`, reponse: resEntier(na), competence: "neutralite", correction: `$${nc} \\times ${c[4]} = ${na} \\times ${-a[4]}$ : le solide est neutre.` },
        { texte: "Formule du solide :", reponse: qcmMelange(tex(formule), tex(`${c[1]}${a[1]}`), tex(`${c[1]}_{${na + 1}}${a[1]}`)), competence: "neutralite", correction: `${tex(formule)}.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m = choix(MOLECULES.slice(0, 7));
    return {
      titre: "Lire un schéma de Lewis",
      enonce: `On s'intéresse à la molécule de ${m[0]} ${tex(m[1])}.`,
      questions: [
        { texte: "Nombre de doublets liants :", reponse: resEntier(m[2]), competence: "lewis", correction: `$${m[2]}$ doublet(s) liant(s).` },
        { texte: "Nombre de doublets non liants :", reponse: resEntier(m[3]), competence: "lewis", correction: `$${m[3]}$ doublet(s) non liant(s).` },
        { texte: "Nombre total d'électrons de valence mis en jeu :", reponse: resEntier(2 * (m[2] + m[3])), competence: "lewis", correction: `Chaque doublet compte 2 électrons : $2 \\times (${m[2]} + ${m[3]}) = ${2 * (m[2] + m[3])}$.` },
        { texte: "Dans cette molécule, chaque atome (sauf H) est entouré de :", reponse: qcmMelange("4 doublets (octet)", "2 doublets", "3 doublets"), competence: "stabilite", correction: "Règle de l'octet : 4 doublets (liants ou non) ; H n'a qu'un doublet (duet)." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const a = choix(ATOMES.slice(1)), nH = a[2];
    const formule = `${a[0]}H${nH > 1 ? `_${nH}` : ""}`;
    return {
      titre: "Prévoir une molécule",
      enonce: `On veut former une molécule à partir d'un atome ${tex(a[0])} ($Z = ${a[1]}$) et d'atomes d'hydrogène uniquement.`,
      questions: [
        { texte: `Électrons de valence de ${tex(a[0])} :`, reponse: resEntier(8 - a[2]), competence: "lewis", correction: `${a[1] <= 10 ? `$Z - 2 = ${a[1] - 2}$` : `$Z - 10 = ${a[1] - 10}$`} électrons de valence.` },
        { texte: "Nombre de liaisons formées par cet atome :", reponse: resEntier(a[2]), competence: "lewis", correction: `Il lui manque $${a[2]}$ électron(s) pour l'octet : $${a[2]}$ liaison(s).` },
        { texte: "Formule de la molécule :", reponse: qcmMelange(tex(formule), tex(`${a[0]}H_{${nH + 1}}`), tex(`${a[0]}H_{${8 - nH}}`)), competence: "lewis", correction: `${tex(formule)}.` },
        { texte: "Nombre de doublets non liants sur l'atome central :", reponse: resEntier(a[3]), competence: "lewis", correction: `$\\dfrac{${8 - a[2]} - ${a[2]}}{2} = ${a[3]}$ doublet(s) non liant(s).` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const [l, E] = choix([["C–H", 413], ["O–H", 463], ["H–H", 436], ["C–C", 348], ["Cl–Cl", 243]]), n = entier(2, 10);
    const NA = 6.02e23;
    return {
      titre: "Énergie de liaison",
      enonce: `L'énergie de la liaison ${l} vaut $${E}\\ \\mathrm{kJ}$ pour une mole de liaisons, c'est-à-dire pour $6{,}02 \\times 10^{23}$ liaisons.`,
      questions: [
        { texte: `Énergie pour rompre $${n}$ moles de liaisons ${l} :`, reponse: res(n * E, U.kJ), competence: "liaison", correction: `$${n} \\times ${E} = ${n * E}\\ \\mathrm{kJ}$.` },
        { texte: "Énergie pour rompre une seule liaison, en joules :", reponse: res(E * 1000 / NA, U.J), competence: "liaison", correction: `$\\dfrac{${E} \\times 10^3}{6{,}02 \\times 10^{23}} = ${sci(E * 1000 / NA, 3, true)}\\ \\mathrm{J}$.` },
        { texte: "Rompre une liaison :", reponse: qcmMelange("nécessite de l'énergie", "libère de l'énergie", "ne met en jeu aucune énergie"), competence: "liaison", correction: "Il faut fournir l'énergie de liaison pour séparer les deux atomes." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
