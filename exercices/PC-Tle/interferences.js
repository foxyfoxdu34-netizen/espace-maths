// Banque d'exercices interactifs : physique-chimie Terminale, Interférences.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  phenomene: { libelle: "Le phénomène d'interférences, conditions d'observation", partie: "Cours", titre: "1. Le phénomène d'interférences" },
  conditions: { libelle: "Interférences constructives ou destructives", partie: "Cours", titre: "2. Conditions d'interférences pour deux sources en phase" },
  nature: { libelle: "Déterminer la nature des interférences en un point", partie: "Fiches méthodes", titre: "Déterminer la nature des interférences en un point" },
  young: { libelle: "Fentes d'Young, interfrange", partie: "Cours", titre: "3. Interférences lumineuses" },
  figure: { libelle: "Exploiter une figure d'interférences lumineuses", partie: "Fiches méthodes", titre: "Exploiter une figure d'interférences lumineuses" },
  somme: { libelle: "Somme de deux signaux sinusoïdaux", partie: "Cours", titre: "4. Somme de deux signaux sinusoïdaux" },
};

const automatismes = [
  () => {
    const l = entier(2, 10), k = entier(0, 5), dem = Math.random() < 0.5;
    const d = dem ? (k + 0.5) * l : k * l;
    return { texte: `Deux sources en phase émettent une onde de longueur d'onde $${l}\\ \\mathrm{cm}$. En un point, la différence de marche vaut $${sci(d, 3)}\\ \\mathrm{cm}$. Interférences :`, reponse: qcmMelange(dem ? "destructives" : "constructives", dem ? "constructives" : "destructives"), competence: "nature", correction: `$\\delta/\\lambda = ${sci(d / l, 2)}$ : ${dem ? "demi-entier, interférences destructives" : "entier, interférences constructives"}.` };
  },
  () => {
    const l = entier(400, 700), a = entier(1, 5) / 10, D = entier(10, 30) / 10; // nm, mm, m
    return { texte: `Fentes d'Young : $\\lambda = ${l}\\ \\mathrm{nm}$, $b = ${sci(a, 1)}\\ \\mathrm{mm}$ entre les fentes, écran à $D = ${sci(D, 2)}\\ \\mathrm{m}$. Interfrange $i = \\dfrac{\\lambda D}{b}$ (en mm) ?`, reponse: res(((l * 1e-9 * D) / (a * 1e-3)) * 1000, U.mm), competence: "young", correction: `$i = \\dfrac{${l} \\times 10^{-9} \\times ${sci(D, 2)}}{${sci(a, 1)} \\times 10^{-3}} = ${sci(((l * 1e-9 * D) / (a * 1e-3)) * 1000, 3)}\\ \\mathrm{mm}$.` };
  },
  () => {
    const i = entier(5, 30) / 10, n = entier(3, 10);
    return { texte: `On mesure la distance entre $${n + 1}$ franges brillantes consécutives : $${sci(n * i, 3)}\\ \\mathrm{mm}$. Interfrange ?`, reponse: res(i, U.mm), competence: "figure", correction: `$${n + 1}$ franges brillantes délimitent $${n}$ interfranges : $i = ${sci(n * i, 3)}/${n} = ${sci(i, 3)}\\ \\mathrm{mm}$.` };
  },
  () => {
    const i = entier(5, 30) / 10, b = entier(1, 5) / 10, D = entier(10, 30) / 10;
    return { texte: `Interfrange $i = ${sci(i, 2)}\\ \\mathrm{mm}$, $b = ${sci(b, 1)}\\ \\mathrm{mm}$, $D = ${sci(D, 2)}\\ \\mathrm{m}$. Longueur d'onde (en nm) ?`, reponse: res(((i * 1e-3 * b * 1e-3) / D) * 1e9, U.nm), competence: "figure", correction: `$\\lambda = \\dfrac{ib}{D} = ${sci(((i * 1e-3 * b * 1e-3) / D) * 1e9, 3)}\\ \\mathrm{nm}$.` };
  },
  () => {
    const d1 = entier(10, 40), d2 = entier(10, 40), l = choix([2, 4, 5]);
    const dlt = Math.abs(d1 - d2);
    return { texte: `Un point M est à $${d1}\\ \\mathrm{cm}$ de $S_1$ et $${d2}\\ \\mathrm{cm}$ de $S_2$ (sources en phase). Différence de marche $\\delta = |S_2M - S_1M|$ ?`, reponse: res(dlt, U.cm, { abs: 0.01 }), competence: "conditions", correction: `$\\delta = |${d2} - ${d1}| = ${dlt}\\ \\mathrm{cm}$ ; avec $\\lambda = ${l}\\ \\mathrm{cm}$, $\\delta/\\lambda = ${sci(dlt / l, 2)}$.` };
  },
  () => {
    const A = entier(1, 5), ph = choix([[0, "en phase"], [Math.PI, "en opposition de phase"]]);
    return { texte: `Deux signaux sinusoïdaux synchrones de même amplitude $${A}\\ \\mathrm{cm}$ sont ${ph[1]}. Amplitude de leur somme ?`, reponse: res(ph[0] === 0 ? 2 * A : 0, U.cm, { abs: 0.01 }), competence: "somme", correction: ph[0] === 0 ? `En phase : les amplitudes s'ajoutent, $${2 * A}\\ \\mathrm{cm}$.` : "En opposition de phase : la somme est nulle." };
  },
  () => {
    const [t, b, c] = choix([
      ["Pour observer des interférences stables, les deux sources doivent être :", ["synchrones (même fréquence) et cohérentes", "de fréquences différentes", "très éloignées"], "phenomene"],
      ["Si on augmente la distance entre les fentes d'Young, l'interfrange :", ["diminue", "augmente", "ne change pas"], "young"],
      ["Au centre de la figure des fentes d'Young (δ = 0), on observe :", ["une frange brillante", "une frange sombre", "rien"], "conditions"],
      ["Les irisations d'une bulle de savon sont dues :", ["aux interférences", "à la diffraction seule", "à l'absorption"], "phenomene"],
      ["Interférences destructives : la différence de marche vaut :", ["(k + ½)λ", "kλ", "λ/4"], "conditions"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, w] = choix([
      ["Deux lampes différentes peuvent produire des interférences visibles.", false],
      ["L'interfrange est proportionnel à la longueur d'onde.", true],
      ["En un point d'interférences destructives, l'amplitude est minimale.", true],
      ["Les casques à réduction de bruit active utilisent des interférences destructives.", true],
    ]);
    return { texte: t, reponse: vraiFaux(w), competence: /interfrange/.test(t) ? "young" : "phenomene", correction: w ? "Vrai." : "Faux : deux sources indépendantes ne sont pas cohérentes." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const l = choix([1, 2, 4]), k = entier(1, 4);
    const pts = [["M", k * l, "constructives"], ["N", (k + 0.5) * l, "destructives"]];
    return {
      titre: "Interférences à la surface de l'eau",
      enonce: `Deux pointes en phase créent des ondes de longueur d'onde $\\lambda = ${l}\\ \\mathrm{cm}$. Au point M, la différence de marche vaut $${sci(pts[0][1], 2)}\\ \\mathrm{cm}$ ; au point N, $${sci(pts[1][1], 2)}\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "$\\delta_M / \\lambda$ :", reponse: res(k, "", { abs: 0.01 }), competence: "nature", correction: `$${sci(pts[0][1], 2)}/${l} = ${k}$.` },
        { texte: "En M, les interférences sont :", reponse: qcmMelange("constructives", "destructives"), competence: "nature", correction: "Multiple entier de λ : constructives (amplitude maximale)." },
        { texte: "En N, les interférences sont :", reponse: qcmMelange("destructives", "constructives"), competence: "nature", correction: "Multiple demi-entier : destructives (eau quasi immobile)." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const l = choix([532, 633, 650]), b = choix([0.2, 0.3, 0.5]), D = choix([1.5, 2.0, 2.5]);
    const i = ((l * 1e-9 * D) / (b * 1e-3)) * 1000;
    return {
      titre: "Fentes d'Young",
      enonce: `Un laser ($\\lambda = ${l}\\ \\mathrm{nm}$) éclaire deux fentes distantes de $b = ${sci(b, 1)}\\ \\mathrm{mm}$ ; écran à $D = ${sci(D, 2)}\\ \\mathrm{m}$.`,
      questions: [
        { texte: "Interfrange (mm) :", reponse: res(i, U.mm), competence: "young", correction: `$i = \\lambda D / b = ${sci(i, 3)}\\ \\mathrm{mm}$.` },
        { texte: "Distance entre la frange centrale et la 3e frange brillante (mm) :", reponse: res(3 * i, U.mm), competence: "figure", correction: `$3i = ${sci(3 * i, 3)}\\ \\mathrm{mm}$.` },
        { texte: "Si on éloigne l'écran, l'interfrange :", reponse: qcmMelange("augmente", "diminue", "ne change pas"), competence: "young", correction: "$i$ proportionnel à $D$." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const b = choix([0.2, 0.25, 0.4]), D = choix([1.0, 2.0]), n = 10;
    const l = choix([450, 520, 600, 680]), i = (l * 1e-9 * D) / (b * 1e-3);
    return {
      titre: "Mesurer une longueur d'onde",
      enonce: `Avec des fentes d'Young distantes de $${sci(b, 2)}\\ \\mathrm{mm}$ et un écran à $${sci(D, 2)}\\ \\mathrm{m}$, on mesure $${sci(n * i * 1000, 3)}\\ \\mathrm{mm}$ pour 10 interfranges.`,
      questions: [
        { texte: "Interfrange (mm) :", reponse: res(i * 1000, U.mm), competence: "figure", correction: `$i = ${sci(n * i * 1000, 3)}/10 = ${sci(i * 1000, 3)}\\ \\mathrm{mm}$ (mesurer plusieurs interfranges réduit l'incertitude).` },
        { texte: "Longueur d'onde (nm) :", reponse: res(l, U.nm), competence: "figure", correction: `$\\lambda = ib/D = ${sci(l, 3)}\\ \\mathrm{nm}$.` },
        { texte: "Différence de marche au niveau de la 2e frange sombre (en nm) :", reponse: res(1.5 * l, U.nm), competence: "conditions", correction: `Frange sombre n° 2 : $\\delta = (1 + \\frac{1}{2})\\lambda = ${sci(1.5 * l, 3)}\\ \\mathrm{nm}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const f = choix([340, 680, 1000]), v = 340, d = entier(5, 20) / 10;
    const l = v / f, x = Math.round((d / l) * 2) / 2;
    return {
      titre: "Deux haut-parleurs en phase",
      enonce: `Deux haut-parleurs alimentés par le même générateur émettent un son de $${f}\\ \\mathrm{Hz}$ ($v = 340\\ \\mathrm{m\\cdot s^{-1}}$). Un micro est placé de sorte que sa différence de distance aux deux haut-parleurs vaut $${sci(x * l, 3)}\\ \\mathrm{m}$.`,
      questions: [
        { texte: "Longueur d'onde :", reponse: res(l, U.m), competence: "conditions", correction: `$\\lambda = v/f = ${sci(l, 3)}\\ \\mathrm{m}$.` },
        { texte: "$\\delta / \\lambda$ :", reponse: res(x, "", { abs: 0.01 }), competence: "nature", correction: `$${sci(x * l, 3)} / ${sci(l, 3)} = ${sci(x, 2)}$.` },
        { texte: "Le micro capte :", reponse: Number.isInteger(x) ? qcmMelange("un son d'amplitude maximale", "un son très faible") : qcmMelange("un son très faible", "un son d'amplitude maximale"), competence: "nature", correction: Number.isInteger(x) ? "δ multiple entier de λ : interférences constructives." : "δ demi-entier : interférences destructives." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const b = 0.3, D = 2.0, lr = 650, lb = 450;
    const ir = (lr * 1e-9 * D) / (b * 1e-3), ib = (lb * 1e-9 * D) / (b * 1e-3);
    return {
      titre: "Interférences en lumière blanche",
      enonce: "Fentes d'Young ($b = 0{,}30\\ \\mathrm{mm}$, $D = 2{,}0\\ \\mathrm{m}$) éclairées en lumière blanche. On compare le rouge ($650\\ \\mathrm{nm}$) et le bleu ($450\\ \\mathrm{nm}$).",
      questions: [
        { texte: "Interfrange pour le rouge (mm) :", reponse: res(ir * 1000, U.mm), competence: "young", correction: `$i_R = ${sci(ir * 1000, 3)}\\ \\mathrm{mm}$.` },
        { texte: "Interfrange pour le bleu (mm) :", reponse: res(ib * 1000, U.mm), competence: "young", correction: `$i_B = ${sci(ib * 1000, 3)}\\ \\mathrm{mm}$.` },
        { texte: "Au centre de l'écran, la frange est :", reponse: qcmMelange("blanche (toutes les couleurs y sont constructives)", "noire", "rouge"), competence: "conditions", correction: "En $\\delta = 0$, toutes les longueurs d'onde interfèrent constructivement : frange blanche ; les autres franges sont irisées." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
