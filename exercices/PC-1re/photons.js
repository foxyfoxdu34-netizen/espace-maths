// Banque d'exercices interactifs : physique-chimie Première, Ondes électromagnétiques et photons.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, H_PLANCK, C_LUMIERE, E_CHARGE, touchesPhysique } from "../physique.js";

const competences = {
  domaines: { libelle: "Domaines des ondes électromagnétiques", partie: "Cours", titre: "1. Les ondes électromagnétiques" },
  relation: { libelle: "Relation λ = c/ν", partie: "Fiches méthodes", titre: "Identifier un domaine et convertir" },
  photon: { libelle: "Énergie d'un photon, conversion eV/J", partie: "Cours", titre: "2. Le photon et son énergie" },
  niveaux: { libelle: "Quantification des niveaux d'énergie de l'atome", partie: "Cours", titre: "3. Quantification des niveaux d'énergie" },
  spectres: { libelle: "Émission, absorption et spectres de raies", partie: "Cours", titre: "5. Spectres de raies" },
  diagramme: { libelle: "Exploiter un diagramme de niveaux d'énergie", partie: "Fiches méthodes", titre: "Exploiter un diagramme de niveaux d'énergie" },
};

const h = H_PLANCK, c = C_LUMIERE, e = E_CHARGE;
const DONNEES = "$h = 6{,}63 \\times 10^{-34}\\ \\mathrm{J\\cdot s}$, $c = 3{,}00 \\times 10^{8}\\ \\mathrm{m\\cdot s^{-1}}$, $1\\ \\mathrm{eV} = 1{,}60 \\times 10^{-19}\\ \\mathrm{J}$";

// Domaines (bornes en m) : on tire λ bien à l'intérieur d'un domaine.
const DOMAINES = [
  ["rayons gamma", 1e-13, 5e-12], ["rayons X", 5e-11, 5e-9], ["ultraviolet", 1.5e-8, 3.8e-7], ["visible", 4.2e-7, 7.6e-7],
  ["infrarouge", 1e-6, 5e-4], ["micro-ondes", 2e-3, 0.5], ["ondes radio", 2, 1000],
];
const tireDomaine = () => {
  const [nomD, a, b] = choix(DOMAINES);
  const l = a * (b / a) ** Math.random();
  return { nomD, l: Number(l.toPrecision(2)) };
};
const qcmDomaine = (nomD) => qcmMelange(nomD, ...DOMAINES.map((d) => d[0]).filter((x) => x !== nomD).sort(() => Math.random() - 0.5).slice(0, 3));
const domaineDe = (l) => (l < 1e-11 ? "rayons gamma" : l < 1e-8 ? "rayons X" : l < 4e-7 ? "ultraviolet" : l < 8e-7 ? "visible" : l < 1e-3 ? "infrarouge" : l < 1 ? "micro-ondes" : "ondes radio");

// Niveaux de l'atome d'hydrogène (eV), arrondis comme dans les sujets.
const EH = { 1: -13.6, 2: -3.4, 3: -1.51, 4: -0.85, 5: -0.54, 6: -0.38 };
const virg = (x) => String(x).replace(".", "{,}");
const lambdaNm = (dEeV) => (h * c) / (dEeV * e) * 1e9;

const automatismes = [
  () => {
    const l = entier(400, 750);
    return { texte: `Fréquence d'une radiation de longueur d'onde $\\lambda = ${l}\\ \\mathrm{nm}$ dans le vide ? ($c = 3{,}00 \\times 10^8\\ \\mathrm{m\\cdot s^{-1}}$)`, reponse: res(c / (l * 1e-9), U.Hz), competence: "relation", correction: `$\\nu = \\dfrac{c}{\\lambda} = \\dfrac{3{,}00 \\times 10^8}{${l} \\times 10^{-9}} = ${sci(c / (l * 1e-9), 3, true)}\\ \\mathrm{Hz}$.` };
  },
  () => {
    const [nomS, nu] = choix([["un routeur wifi", entier(24, 58) / 10 * 1e9], ["un four à micro-ondes", 2.45e9], ["une radio FM", entier(880, 1080) / 10 * 1e6], ["un téléphone (4G)", entier(8, 26) / 10 * 1e9]]);
    return { texte: `Longueur d'onde dans le vide de l'onde émise par ${nomS}, de fréquence $\\nu = ${sci(nu, 3, true)}\\ \\mathrm{Hz}$ ?`, reponse: res(c / nu, U.m), competence: "relation", correction: `$\\lambda = \\dfrac{c}{\\nu} = ${sci(c / nu, 3)}\\ \\mathrm{m}$.` };
  },
  () => {
    const l = entier(380, 780);
    return { texte: `Énergie (en J) d'un photon de longueur d'onde $${l}\\ \\mathrm{nm}$ ? (${DONNEES})`, reponse: res((h * c) / (l * 1e-9), U.J), competence: "photon", correction: `$E = \\dfrac{hc}{\\lambda} = \\dfrac{6{,}63 \\times 10^{-34} \\times 3{,}00 \\times 10^8}{${l} \\times 10^{-9}} = ${sci((h * c) / (l * 1e-9), 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const l = entier(100, 1500);
    return { texte: `Énergie (en eV) d'un photon de longueur d'onde $${l}\\ \\mathrm{nm}$ ? (${DONNEES})`, reponse: res((h * c) / (l * 1e-9) / e, U.eV), competence: "photon", correction: `$E = \\dfrac{hc}{\\lambda} = ${sci((h * c) / (l * 1e-9), 3)}\\ \\mathrm{J}$, soit $\\dfrac{${sci((h * c) / (l * 1e-9), 3)}}{1{,}60 \\times 10^{-19}} = ${sci((h * c) / (l * 1e-9) / e, 3)}\\ \\mathrm{eV}$.` };
  },
  () => {
    const E = entier(5, 150) / 10;
    return { texte: `Convertir $${sci(E, 3)}\\ \\mathrm{eV}$ en joules ($1\\ \\mathrm{eV} = 1{,}60 \\times 10^{-19}\\ \\mathrm{J}$).`, reponse: res(E * e, U.J), competence: "photon", correction: `$E = ${sci(E, 3)} \\times 1{,}60 \\times 10^{-19} = ${sci(E * e, 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const E = entier(15, 35) / 10;
    return { texte: `Longueur d'onde (en nm) d'un photon d'énergie $${sci(E, 2)}\\ \\mathrm{eV}$ ? (${DONNEES})`, reponse: res(lambdaNm(E), U.nm), competence: "photon", correction: `$\\lambda = \\dfrac{hc}{E} = \\dfrac{6{,}63 \\times 10^{-34} \\times 3{,}00 \\times 10^8}{${sci(E, 2)} \\times 1{,}60 \\times 10^{-19}} = ${sci(lambdaNm(E), 3)}\\ \\mathrm{nm}$.` };
  },
  () => {
    const { nomD, l } = tireDomaine();
    return { texte: `À quel domaine appartient une onde électromagnétique de longueur d'onde $\\lambda = ${sci(l, 2, true)}\\ \\mathrm{m}$ dans le vide ?`, reponse: qcmDomaine(nomD), competence: "domaines", correction: `Visible : $400$ à $800\\ \\mathrm{nm}$ ; UV en dessous, puis X et gamma ; IR au-dessus, puis micro-ondes (mm à m) et radio. Ici : ${nomD}.` };
  },
  () => {
    const nf = entier(1, 3), ni = entier(nf + 1, 6), dE = EH[ni] - EH[nf];
    return { texte: `Niveaux de l'hydrogène : $E_{${ni}} = ${virg(EH[ni])}\\ \\mathrm{eV}$ et $E_{${nf}} = ${virg(EH[nf])}\\ \\mathrm{eV}$ (niveaux $n = ${ni}$ et $n = ${nf}$). Énergie (en eV) du photon émis lors de la transition $n = ${ni} \\to n = ${nf}$ ?`, reponse: res(dE, U.eV), competence: "diagramme", correction: `$E = E_{${ni}} - E_{${nf}} = ${sci(EH[ni], 3)} - (${sci(EH[nf], 3)}) = ${sci(dE, 3)}\\ \\mathrm{eV}$.` };
  },
  () => {
    const [nomA, E1, E2] = choix([["sodium", -3.03, -5.14], ["mercure", -5.52, -10.44], ["mercure", -4.95, -10.44], ["lithium", -3.54, -5.39], ["hydrogène", -1.51, -3.40]]);
    const dE = E1 - E2;
    return { texte: `Un atome de ${nomA} passe du niveau $E_p = ${sci(E1, 3)}\\ \\mathrm{eV}$ au niveau $E_n = ${sci(E2, 3)}\\ \\mathrm{eV}$. Longueur d'onde (nm) du photon émis ? (${DONNEES})`, reponse: res(lambdaNm(dE), U.nm), competence: "diagramme", correction: `$\\Delta E = ${sci(dE, 3)}\\ \\mathrm{eV} = ${sci(dE * e, 3)}\\ \\mathrm{J}$ ; $\\lambda = \\dfrac{hc}{\\Delta E} = ${sci(lambdaNm(dE), 3)}\\ \\mathrm{nm}$.` };
  },
  () => {
    const [t, b, cmp] = choix([
      ["Lorsqu'un atome passe d'un niveau d'énergie supérieur à un niveau inférieur, il :", ["émet un photon", "absorbe un photon", "ne change pas d'énergie"], "spectres"],
      ["Un atome ne peut absorber un photon que si son énergie :", ["est égale à la différence entre deux niveaux", "est supérieure à 13,6 eV", "est quelconque"], "niveaux"],
      ["Le spectre d'émission d'une lampe à vapeur atomique est :", ["un spectre de raies", "un spectre continu", "toujours blanc"], "spectres"],
      ["On dit que l'énergie d'un atome est quantifiée car :", ["elle ne peut prendre que certaines valeurs", "elle est toujours nulle", "elle augmente sans limite"], "niveaux"],
      ["L'état de plus basse énergie d'un atome est appelé :", ["l'état fondamental", "l'état excité", "l'état ionisé"], "niveaux"],
      ["Plus la longueur d'onde d'un photon est grande, plus son énergie est :", ["petite", "grande", "indépendante de λ"], "photon"],
      ["Les radiographies médicales utilisent :", ["les rayons X", "les ondes radio", "l'infrarouge"], "domaines"],
      ["L'ordre de grandeur de la longueur d'onde du wifi est :", ["10 cm", "500 nm", "1 km", "1 pm"], "domaines"],
      ["Les raies d'absorption d'un gaz sont aux mêmes longueurs d'onde que :", ["ses raies d'émission", "les raies du soleil", "les radiations infrarouges"], "spectres"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: cmp, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, cmp, ex] = choix([
      ["Un photon UV transporte plus d'énergie qu'un photon infrarouge.", true, "photon", "$E = hc/\\lambda$ et $\\lambda_{UV} < \\lambda_{IR}$."],
      ["Toutes les ondes électromagnétiques se propagent dans le vide à la même vitesse.", true, "relation", "$c = 3{,}00 \\times 10^8\\ \\mathrm{m\\cdot s^{-1}}$."],
      ["La fréquence d'une onde électromagnétique augmente avec sa longueur d'onde.", false, "relation", "$\\nu = c/\\lambda$ : elle diminue."],
      ["Un photon a une masse non nulle.", false, "photon", "le photon est une particule de masse nulle."],
      ["Les énergies des niveaux d'un atome sont négatives (référence : atome ionisé).", true, "niveaux", "l'énergie est nulle pour l'atome ionisé."],
      ["Chaque élément chimique possède son propre spectre de raies.", true, "spectres", "c'est sa « signature », utilisée en astrophysique."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: cmp, correction: `${v ? "Vrai" : "Faux"} : ${ex}` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const [nomL, l] = choix([["rouge", 650], ["rouge", 633], ["vert", 532], ["violet", 405], ["bleu", 450]]);
    const nu = c / (l * 1e-9), E = (h * c) / (l * 1e-9);
    return {
      titre: "Pointeur laser",
      enonce: `Un pointeur laser ${nomL} émet une radiation de longueur d'onde $\\lambda = ${l}\\ \\mathrm{nm}$. Données : ${DONNEES}.`,
      questions: [
        { texte: "Fréquence de la radiation :", reponse: res(nu, U.Hz), competence: "relation", correction: `$\\nu = c/\\lambda = ${sci(nu, 3, true)}\\ \\mathrm{Hz}$.` },
        { texte: "Énergie d'un photon (en J) :", reponse: res(E, U.J), competence: "photon", correction: `$E = h\\nu = ${sci(E, 3)}\\ \\mathrm{J}$.` },
        { texte: "Énergie d'un photon (en eV) :", reponse: res(E / e, U.eV), competence: "photon", correction: `$E = \\dfrac{${sci(E, 3)}}{1{,}60 \\times 10^{-19}} = ${sci(E / e, 3)}\\ \\mathrm{eV}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const nu1 = choix([2.4e9, 5.0e9]), l2 = entier(2, 9) * 1e-11; // wifi, rayons X
    const nom2 = domaineDe(l2);
    const E1 = h * nu1, E2 = (h * c) / l2;
    return {
      titre: "Wifi et radiographie",
      enonce: `Un routeur wifi émet à $\\nu_1 = ${sci(nu1, 2, true)}\\ \\mathrm{Hz}$. Un appareil de radiographie émet un rayonnement de longueur d'onde $\\lambda_2 = ${sci(l2, 1, true)}\\ \\mathrm{m}$. Données : ${DONNEES}.`,
      questions: [
        { texte: "Longueur d'onde du wifi (en cm) :", reponse: res((c / nu1) * 100, U.cm), competence: "relation", correction: `$\\lambda_1 = c/\\nu_1 = ${sci(c / nu1, 3)}\\ \\mathrm{m} = ${sci((c / nu1) * 100, 3)}\\ \\mathrm{cm}$.` },
        { texte: "Domaine du rayonnement de l'appareil :", reponse: qcmDomaine(nom2), competence: "domaines", correction: `$10\\ \\mathrm{pm} < \\lambda_2 < 10\\ \\mathrm{nm}$ : ${nom2}.` },
        { texte: "Énergie d'un photon wifi (en eV) :", reponse: res(E1 / e, U.eV), competence: "photon", correction: `$E_1 = h\\nu_1 = ${sci(E1, 3)}\\ \\mathrm{J} = ${sci(E1 / e, 3)}\\ \\mathrm{eV}$.` },
        { texte: "Rapport $E_2/E_1$ des énergies des photons :", reponse: res(E2 / E1, ""), competence: "photon", correction: `$E_2 = hc/\\lambda_2 = ${sci(E2, 3)}\\ \\mathrm{J}$ ; $E_2/E_1 = ${sci(E2 / E1, 3)}$ : le photon X est bien plus énergétique.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const N = [-5.14, -3.03, -1.94, -1.52];
    const [hautI, basI] = choix([[1, 0], [2, 1], [3, 1], [2, 0]]);
    const dE = N[hautI] - N[basI], l = lambdaNm(dE);
    const dom = domaineDe(l * 1e-9);
    return {
      titre: "Lampe à vapeur de sodium",
      enonce: `Les premiers niveaux d'énergie de l'atome de sodium sont $E_0 = -5{,}14\\ \\mathrm{eV}$, $E_1 = -3{,}03\\ \\mathrm{eV}$, $E_2 = -1{,}94\\ \\mathrm{eV}$, $E_3 = -1{,}52\\ \\mathrm{eV}$. On étudie la transition de $E_${hautI}$ vers $E_${basI}$. Données : ${DONNEES}.`,
      questions: [
        { texte: "Lors de cette transition, l'atome :", reponse: qcmMelange("émet un photon", "absorbe un photon"), competence: "spectres", correction: "Il passe à un niveau inférieur : il perd de l'énergie en émettant un photon." },
        { texte: "Énergie du photon (en eV) :", reponse: res(dE, U.eV), competence: "diagramme", correction: `$\\Delta E = E_${hautI} - E_${basI} = ${sci(dE, 3)}\\ \\mathrm{eV}$.` },
        { texte: "Longueur d'onde de la radiation (en nm) :", reponse: res(l, U.nm), competence: "diagramme", correction: `$\\lambda = \\dfrac{hc}{\\Delta E} = \\dfrac{6{,}63 \\times 10^{-34} \\times 3{,}00 \\times 10^8}{${sci(dE * e, 3)}} = ${sci(l, 3)}\\ \\mathrm{nm}$.` },
        { texte: "Domaine de cette radiation :", reponse: qcmMelange(dom, ...["visible", "infrarouge", "ultraviolet", "micro-ondes"].filter((x) => x !== dom).slice(0, 2)), competence: "domaines", correction: `$${sci(l, 3)}\\ \\mathrm{nm}$ : ${dom}.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const n = entier(3, 6), dE = EH[n] - EH[2], l = lambdaNm(dE);
    const fr = (x) => sci(x, 3);
    return {
      titre: "Raies de l'hydrogène (série de Balmer)",
      enonce: `Niveaux d'énergie de l'atome d'hydrogène : $E_1 = -13{,}6$, $E_2 = -3{,}40$, $E_3 = -1{,}51$, $E_4 = -0{,}85$, $E_5 = -0{,}54$, $E_6 = -0{,}38$ (en eV). Une raie du spectre d'une lampe à hydrogène correspond à la transition $n = ${n} \\to n = 2$. Données : ${DONNEES}.`,
      questions: [
        { texte: "Énergie du photon émis (en eV) :", reponse: res(dE, U.eV), competence: "diagramme", correction: `$E_${n} - E_2 = ${fr(EH[n])} - (-3{,}40) = ${fr(dE)}\\ \\mathrm{eV}$.` },
        { texte: "Longueur d'onde de la raie (en nm) :", reponse: res(l, U.nm), competence: "diagramme", correction: `$\\lambda = \\dfrac{hc}{\\Delta E} = ${fr(l)}\\ \\mathrm{nm}$ (domaine visible).` },
        { texte: "Énergie minimale (en eV) pour ioniser un atome d'hydrogène pris dans l'état fondamental :", reponse: res(13.6, U.eV), competence: "niveaux", correction: "Il faut l'amener de $E_1 = -13{,}6\\ \\mathrm{eV}$ à $E_\\infty = 0$ : $13{,}6\\ \\mathrm{eV}$." },
        { texte: "Le spectre de cette lampe est :", reponse: qcmMelange("un spectre de raies d'émission", "un spectre continu", "un spectre de raies d'absorption"), competence: "spectres", correction: "Gaz excité : quelques raies colorées sur fond noir." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const n = entier(2, 4), absorbe = Math.random() < 0.5;
    const dE = EH[n] - EH[1], Ephot = absorbe ? dE : choix([9.5, 10.8, 11.5, 12.4]);
    const lAbs = lambdaNm(dE);
    return {
      titre: "Absorption par l'hydrogène",
      enonce: `Un photon d'énergie $${sci(Ephot, 3)}\\ \\mathrm{eV}$ arrive sur un atome d'hydrogène dans l'état fondamental. Niveaux : $E_1 = -13{,}6$, $E_2 = -3{,}40$, $E_3 = -1{,}51$, $E_4 = -0{,}85\\ \\mathrm{eV}$. Données : ${DONNEES}.`,
      questions: [
        { texte: `Énergie nécessaire (en eV) pour faire passer l'atome de $E_1$ à $E_${n}$ :`, reponse: res(dE, U.eV), competence: "diagramme", correction: `$E_${n} - E_1 = ${sci(EH[n], 3)} + 13{,}6 = ${sci(dE, 3)}\\ \\mathrm{eV}$.` },
        { texte: "Affirmation : ce photon peut être absorbé par l'atome.", reponse: vraiFaux(absorbe), competence: "niveaux", correction: absorbe ? `Vrai : son énergie correspond exactement à la transition $E_1 \\to E_${n}$.` : `Faux : $${sci(Ephot, 3)}\\ \\mathrm{eV}$ ne correspond à aucun écart entre $E_1$ et un autre niveau (10,2 ; 12,1 ; 12,8 eV…) et reste inférieure à 13,6 eV (pas d'ionisation).` },
        { texte: `Longueur d'onde (en nm) d'un photon provoquant la transition $E_1 \\to E_${n}$ :`, reponse: res(lAbs, U.nm), competence: "photon", correction: `$\\lambda = \\dfrac{hc}{\\Delta E} = ${sci(lAbs, 3)}\\ \\mathrm{nm}$.` },
        { texte: "Domaine de cette radiation :", reponse: qcmMelange("ultraviolet", "visible", "infrarouge", "rayons X"), competence: "domaines", correction: `$${sci(lAbs, 3)}\\ \\mathrm{nm} < 400\\ \\mathrm{nm}$ : ultraviolet.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
