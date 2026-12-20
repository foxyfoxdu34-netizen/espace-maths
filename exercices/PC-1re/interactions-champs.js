// Banque d'exercices interactifs : physique-chimie Première, Interactions fondamentales et notion de champ.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, G_GRAV, E_CHARGE, touchesPhysique } from "../physique.js";

const competences = {
  coulomb: { libelle: "Interaction électrostatique, loi de Coulomb", partie: "Cours", titre: "1. Interaction électrostatique" },
  gravitation: { libelle: "Loi de la gravitation universelle", partie: "Cours", titre: "2. Interaction gravitationnelle" },
  comparaison: { libelle: "Comparer les deux interactions", partie: "Fiches méthodes", titre: "Calculer et comparer des forces d'interaction" },
  champE: { libelle: "Champ électrostatique", partie: "Cours", titre: "3. Champ électrostatique" },
  champG: { libelle: "Champ de gravitation et champ de pesanteur", partie: "Cours", titre: "4. Champ de gravitation" },
  lignes: { libelle: "Lignes de champ", partie: "Cours", titre: "5. Lignes de champ" },
};

// Constantes locales (valeurs usuelles en Première)
const K = 9.0e9;          // N·m²·C⁻²
const G = G_GRAV;         // 6,67 × 10⁻¹¹ N·m²·kg⁻²
const e = E_CHARGE;       // 1,60 × 10⁻¹⁹ C
const M_T = 5.97e24, R_T = 6.37e6; // kg, m
const M_E = 9.11e-31, M_P = 1.67e-27; // kg
const g0 = (G * M_T) / (R_T * R_T);
const UK = "k = 9{,}0 \\times 10^{9}\\ \\mathrm{N\\cdot m^2\\cdot C^{-2}}";
const UG = "G = 6{,}67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^2\\cdot kg^{-2}}";
const UT = "M_T = 5{,}97 \\times 10^{24}\\ \\mathrm{kg}";
const URT = "R_T = 6\\,370\\ \\mathrm{km}";
const Nkg = "\\mathrm{N\\cdot kg^{-1}}";

const automatismes = [
  () => {
    const q1 = entier(1, 9), q2 = entier(1, 9) * choix([1, -1]), d = entier(2, 20);
    const F = (K * Math.abs(q1 * q2) * 1e-18) / (d / 100) ** 2;
    return { texte: `Deux charges ponctuelles $q_1 = ${q1}\\ \\mathrm{nC}$ et $q_2 = ${q2}\\ \\mathrm{nC}$ sont distantes de $${d}\\ \\mathrm{cm}$. Valeur de la force électrostatique ? ($${UK}$)`, reponse: res(F, U.N), competence: "coulomb", correction: `$F = k\\dfrac{|q_1 q_2|}{d^2} = 9{,}0 \\times 10^{9} \\times \\dfrac{${q1} \\times 10^{-9} \\times ${Math.abs(q2)} \\times 10^{-9}}{${sci(d / 100, 2)}^2} = ${sci(F, 3)}\\ \\mathrm{N}$ (${q2 > 0 ? "répulsive" : "attractive"}).` };
  },
  () => {
    const m = entier(5, 50) * 100, h = choix([400, 700, 800, 1300, 20200, 35800]);
    const d = R_T + h * 1e3, F = (G * M_T * m) / (d * d);
    return { texte: `Un satellite de $${m}\\ \\mathrm{kg}$ est à l'altitude $h = ${h}\\ \\mathrm{km}$. Valeur de la force de gravitation exercée par la Terre ? ($${UG}$, $${UT}$, $${URT}$)`, reponse: res(F, U.N), competence: "gravitation", correction: `$F = G\\dfrac{M_T m}{(R_T + h)^2}$ avec $R_T + h = ${sci(d, 3)}\\ \\mathrm{m}$ : $F = ${sci(F, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const h = entier(2, 60) * 500, d = R_T + h * 1e3, g = (G * M_T) / (d * d);
    return { texte: `Valeur du champ de gravitation terrestre à l'altitude $${h}\\ \\mathrm{km}$ ? ($${UG}$, $${UT}$, $${URT}$)`, reponse: res(g, Nkg), competence: "champG", correction: `$g = \\dfrac{GM_T}{(R_T + h)^2} = \\dfrac{6{,}67 \\times 10^{-11} \\times 5{,}97 \\times 10^{24}}{(${sci(d, 3)})^2} = ${sci(g, 3)}\\ \\mathrm{N\\cdot kg^{-1}}$.` };
  },
  () => {
    const [nom, M, R] = choix([["Mars", 6.42e23, 3.39e6], ["la Lune", 7.35e22, 1.74e6], ["Jupiter", 1.90e27, 6.99e7], ["Vénus", 4.87e24, 6.05e6]]);
    const g = (G * M) / (R * R);
    return { texte: `Champ de pesanteur à la surface de ${nom} ($M = ${sci(M, 3)}\\ \\mathrm{kg}$, $R = ${sci(R, 3)}\\ \\mathrm{m}$) ? ($${UG}$)`, reponse: res(g, Nkg), competence: "champG", correction: `$g = \\dfrac{GM}{R^2} = ${sci(g, 3)}\\ \\mathrm{N\\cdot kg^{-1}}$.` };
  },
  () => {
    const Uv = entier(2, 50) * 10, d = entier(2, 20);
    const E = Uv / (d * 1e-3);
    return { texte: `Un condensateur plan a ses armatures distantes de $${d}\\ \\mathrm{mm}$ et soumises à une tension $U = ${Uv}\\ \\mathrm{V}$. Valeur du champ électrostatique entre les armatures ?`, reponse: res(E, U.Vm), competence: "champE", correction: `$E = \\dfrac{U}{d} = \\dfrac{${Uv}}{${sci(d * 1e-3, 2)}} = ${sci(E, 3)}\\ \\mathrm{V\\cdot m^{-1}}$.` };
  },
  () => {
    const q = entier(1, 50), E = entier(1, 50) * 1000;
    const F = q * 1e-9 * E;
    return { texte: `Une charge $q = ${q}\\ \\mathrm{nC}$ est placée dans un champ électrostatique de valeur $E = ${sci(E, 2)}\\ \\mathrm{V\\cdot m^{-1}}$. Valeur de la force subie ?`, reponse: res(F, U.N), competence: "champE", correction: `$F = |q|E = ${q} \\times 10^{-9} \\times ${sci(E, 2)} = ${sci(F, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const F = entier(1, 99), q = entier(1, 20);
    const E = (F * 1e-6) / (q * 1e-9);
    return { texte: `Une charge $q = ${q}\\ \\mathrm{nC}$ subit une force électrostatique de $${F}\\ \\mathrm{\\mu N}$. Valeur du champ électrostatique en ce point ?`, reponse: res(E, U.Vm), competence: "champE", correction: `$E = \\dfrac{F}{|q|} = \\dfrac{${F} \\times 10^{-6}}{${q} \\times 10^{-9}} = ${sci(E, 3)}\\ \\mathrm{V\\cdot m^{-1}}$ (ou $\\mathrm{N\\cdot C^{-1}}$).` };
  },
  () => {
    const Q = entier(1, 9), d = entier(5, 50);
    const E = (K * Q * 1e-9) / (d / 100) ** 2;
    return { texte: `Valeur du champ électrostatique créé par une charge ponctuelle $Q = ${Q}\\ \\mathrm{nC}$ à $${d}\\ \\mathrm{cm}$ de celle-ci ? ($${UK}$)`, reponse: res(E, U.Vm), competence: "champE", correction: `$E = k\\dfrac{|Q|}{d^2} = \\dfrac{9{,}0 \\times 10^{9} \\times ${Q} \\times 10^{-9}}{${sci(d / 100, 2)}^2} = ${sci(E, 3)}\\ \\mathrm{V\\cdot m^{-1}}$.` };
  },
  () => {
    const n = entier(2, 6), type = choix(["électrostatique", "gravitationnelle"]);
    return { texte: `On multiplie par $${n}$ la distance entre deux corps. Par combien est divisée la force d'interaction ${type} ?`, reponse: res(n * n, ""), competence: type === "électrostatique" ? "coulomb" : "gravitation", correction: `La force est proportionnelle à $\\dfrac{1}{d^2}$ : elle est divisée par $${n}^2 = ${n * n}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Deux charges électriques de même signe :", ["se repoussent", "s'attirent", "n'interagissent pas"], "coulomb"],
      ["L'interaction gravitationnelle entre deux corps est :", ["toujours attractive", "toujours répulsive", "attractive ou répulsive selon les masses"], "gravitation"],
      ["À l'échelle de l'atome, l'interaction prépondérante entre l'électron et le noyau est :", ["l'interaction électrostatique", "l'interaction gravitationnelle", "aucune des deux"], "comparaison"],
      ["À l'échelle astronomique, l'interaction gravitationnelle l'emporte car :", ["les astres sont globalement neutres électriquement", "la constante $G$ est très grande", "les charges s'annulent à grande distance seulement pour les électrons"], "comparaison"],
      ["Entre les armatures d'un condensateur plan, le champ électrostatique est :", ["uniforme, orienté de l'armature positive vers l'armature négative", "uniforme, orienté de l'armature négative vers l'armature positive", "nul"], "champE"],
      ["Une ligne de champ est une courbe :", ["tangente en chaque point au vecteur champ", "perpendiculaire en chaque point au vecteur champ", "fermée autour de chaque charge"], "lignes"],
      ["La force électrostatique subie par un électron placé dans un champ $\\vec E$ est :", ["de sens opposé à $\\vec E$", "de même sens que $\\vec E$", "perpendiculaire à $\\vec E$"], "champE"],
      ["Les lignes du champ de gravitation créé par la Terre sont :", ["des droites dirigées vers le centre de la Terre", "des droites dirigées vers l'extérieur de la Terre", "des cercles centrés sur la Terre"], "lignes"],
      ["Le champ électrostatique créé par une charge ponctuelle positive est :", ["radial et dirigé vers l'extérieur (centrifuge)", "radial et dirigé vers la charge (centripète)", "uniforme dans tout l'espace"], "lignes"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["La loi de Coulomb et la loi de la gravitation universelle font toutes deux intervenir l'inverse du carré de la distance.", true, "comparaison", "Vrai : $F = k\\dfrac{|q_1q_2|}{d^2}$ et $F = G\\dfrac{m_1m_2}{d^2}$."],
      ["Le champ de gravitation créé par la Terre en un point dépend de la masse de l'objet placé en ce point.", false, "champG", "Faux : $g = \\dfrac{GM_T}{d^2}$ ne dépend que de la Terre et de la distance $d$."],
      ["Une charge négative placée dans un champ électrostatique subit une force de même sens que le champ.", false, "champE", "Faux : $\\vec F = q\\vec E$ avec $q < 0$, la force est de sens opposé au champ."],
      ["Le champ électrostatique peut s'exprimer en $\\mathrm{V\\cdot m^{-1}}$ ou en $\\mathrm{N\\cdot C^{-1}}$.", true, "champE", "Vrai : $E = F/q$ ($\\mathrm{N\\cdot C^{-1}}$) et $E = U/d$ ($\\mathrm{V\\cdot m^{-1}}$)."],
      ["Au voisinage de la surface terrestre, le champ de pesanteur peut être considéré comme uniforme.", true, "champG", "Vrai : sur quelques kilomètres, sa direction et sa valeur varient très peu."],
      ["Deux lignes de champ électrostatique peuvent se croiser.", false, "lignes", "Faux : en chaque point le champ a une seule direction, donc une seule ligne passe par ce point."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const Uv = entier(10, 50) * 10, d = entier(2, 10);
    const E = Uv / (d * 1e-3), F = e * E;
    return {
      titre: "Électron dans un condensateur plan",
      enonce: `Les armatures d'un condensateur plan, distantes de $${d}\\ \\mathrm{mm}$, sont soumises à la tension $U = ${Uv}\\ \\mathrm{V}$. Un électron (charge $-e$, $e = 1{,}60 \\times 10^{-19}\\ \\mathrm{C}$) se trouve entre les armatures.`,
      questions: [
        { texte: "Valeur du champ électrostatique :", reponse: res(E, U.Vm), competence: "champE", correction: `$E = \\dfrac{U}{d} = ${sci(E, 3)}\\ \\mathrm{V\\cdot m^{-1}}$.` },
        { texte: "Valeur de la force électrostatique subie par l'électron :", reponse: res(F, U.N), competence: "champE", correction: `$F = eE = 1{,}60 \\times 10^{-19} \\times ${sci(E, 3)} = ${sci(F, 3)}\\ \\mathrm{N}$.` },
        { texte: "Cette force est dirigée :", reponse: qcmMelange("vers l'armature positive", "vers l'armature négative", "parallèlement aux armatures"), competence: "champE", correction: "$\\vec F = -e\\vec E$ : sens opposé au champ, qui va de l'armature $+$ vers l'armature $-$. L'électron est attiré par l'armature positive." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const d = entier(50, 56) * 1e-12;
    const Fe = (K * e * e) / (d * d), Fg = (G * M_E * M_P) / (d * d);
    return {
      titre: "L'atome d'hydrogène",
      enonce: `Dans un atome d'hydrogène, l'électron ($m_e = 9{,}11 \\times 10^{-31}\\ \\mathrm{kg}$, charge $-e$) et le proton ($m_p = 1{,}67 \\times 10^{-27}\\ \\mathrm{kg}$, charge $+e$) sont distants de $d = ${sci(d, 2)}\\ \\mathrm{m}$. Données : $${UK}$, $${UG}$, $e = 1{,}60 \\times 10^{-19}\\ \\mathrm{C}$.`,
      questions: [
        { texte: "Valeur de la force électrostatique entre l'électron et le proton :", reponse: res(Fe, U.N), competence: "coulomb", correction: `$F_e = k\\dfrac{e^2}{d^2} = ${sci(Fe, 3)}\\ \\mathrm{N}$.` },
        { texte: "Valeur de la force de gravitation entre eux :", reponse: res(Fg, U.N), competence: "gravitation", correction: `$F_g = G\\dfrac{m_e m_p}{d^2} = ${sci(Fg, 3)}\\ \\mathrm{N}$.` },
        { texte: "Rapport $F_e / F_g$ :", reponse: res(Fe / Fg, ""), competence: "comparaison", correction: `$\\dfrac{F_e}{F_g} = ${sci(Fe / Fg, 3)}$ : la gravitation est totalement négligeable à l'échelle atomique.` },
        { texte: "La force électrostatique entre l'électron et le proton est :", reponse: qcmMelange("attractive", "répulsive", "nulle"), competence: "coulomb", correction: "Charges de signes opposés : la force est attractive." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m = entier(5, 30) * 100, h = entier(3, 20) * 100;
    const d = R_T + h * 1e3, F = (G * M_T * m) / (d * d), g = (G * M_T) / (d * d);
    return {
      titre: "Satellite en orbite basse",
      enonce: `Un satellite de $${m}\\ \\mathrm{kg}$ est en orbite à l'altitude $h = ${h}\\ \\mathrm{km}$. Données : $${UG}$, $${UT}$, $${URT}$.`,
      questions: [
        { texte: "Distance entre le satellite et le centre de la Terre (en km) :", reponse: res(d / 1e3, U.km), competence: "gravitation", correction: `$d = R_T + h = 6\\,370 + ${h} = ${d / 1e3}\\ \\mathrm{km}$.` },
        { texte: "Valeur de la force de gravitation exercée par la Terre sur le satellite :", reponse: res(F, U.N), competence: "gravitation", correction: `$F = G\\dfrac{M_T m}{d^2} = ${sci(F, 3)}\\ \\mathrm{N}$ ($d$ en mètres).` },
        { texte: "Valeur du champ de gravitation terrestre à cette altitude :", reponse: res(g, Nkg), competence: "champG", correction: `$g = \\dfrac{F}{m} = \\dfrac{GM_T}{d^2} = ${sci(g, 3)}\\ \\mathrm{N\\cdot kg^{-1}}$.` },
        { texte: "Rapport entre ce champ et le champ à la surface de la Terre :", reponse: res(g / g0, ""), competence: "champG", correction: `$\\dfrac{g}{g_0} = \\left(\\dfrac{R_T}{R_T + h}\\right)^2 = ${sci(g / g0, 3)}$ : le champ diminue avec l'altitude.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const d = entier(3, 10), F = entier(2, 30), m = entier(1, 5);
    const q = (d / 100) * Math.sqrt((F * 1e-3) / K), N = q / e, P = m * 1e-3 * 9.81;
    return {
      titre: "Deux boules électrisées",
      enonce: `Deux petites boules portant la même charge $q$ se repoussent avec une force de $${F}\\ \\mathrm{mN}$ lorsque leurs centres sont distants de $${d}\\ \\mathrm{cm}$. Chaque boule a une masse de $${m}\\ \\mathrm{g}$. Données : $${UK}$, $e = 1{,}60 \\times 10^{-19}\\ \\mathrm{C}$, $g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Valeur absolue de la charge $q$ de chaque boule :", reponse: res(q, U.Cb), competence: "coulomb", correction: `$F = k\\dfrac{q^2}{d^2}$ donc $|q| = d\\sqrt{\\dfrac{F}{k}} = ${sci(d / 100, 2)} \\times \\sqrt{\\dfrac{${sci(F * 1e-3, 2)}}{9{,}0 \\times 10^{9}}} = ${sci(q, 3)}\\ \\mathrm{C}$.` },
        { texte: "Nombre de charges élémentaires correspondant :", reponse: res(N, ""), competence: "coulomb", correction: `$N = \\dfrac{|q|}{e} = ${sci(N, 3)}$.` },
        { texte: "Poids d'une boule :", reponse: res(P, U.N), competence: "champG", correction: `$P = mg = ${sci(m * 1e-3, 1)} \\times 9{,}81 = ${sci(P, 3)}\\ \\mathrm{N}$.` },
        { texte: "Rapport entre la force électrostatique et le poids :", reponse: res((F * 1e-3) / P, ""), competence: "comparaison", correction: `$\\dfrac{F}{P} = ${sci((F * 1e-3) / P, 3)}$, sans dimension : à cette échelle, la force électrostatique n'est pas négligeable devant le poids.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const a = entier(1, 9), b = entier(1, 9), d = entier(4, 20);
    const r = d / 200, EA = (K * a * 1e-9) / (r * r), EB = (K * b * 1e-9) / (r * r), E = EA + EB, F = e * E;
    return {
      titre: "Champ créé par deux charges",
      enonce: `Une charge $q_A = +${a}\\ \\mathrm{nC}$ est placée en $A$ et une charge $q_B = -${b}\\ \\mathrm{nC}$ en $B$, avec $AB = ${d}\\ \\mathrm{cm}$. On étudie le champ électrostatique au milieu $M$ de $[AB]$. Données : $${UK}$, $e = 1{,}60 \\times 10^{-19}\\ \\mathrm{C}$.`,
      questions: [
        { texte: "Valeur du champ $E_A$ créé en $M$ par la charge $q_A$ :", reponse: res(EA, U.Vm), competence: "champE", correction: `$E_A = k\\dfrac{|q_A|}{AM^2}$ avec $AM = ${sci(r, 2)}\\ \\mathrm{m}$ : $E_A = ${sci(EA, 3)}\\ \\mathrm{V\\cdot m^{-1}}$.` },
        { texte: "Le champ total $\\vec E = \\vec E_A + \\vec E_B$ en $M$ est orienté :", reponse: qcmMelange("de $A$ vers $B$", "de $B$ vers $A$", "perpendiculairement à $(AB)$"), competence: "lignes", correction: "$\\vec E_A$ s'éloigne de la charge positive (vers $B$) et $\\vec E_B$ pointe vers la charge négative (vers $B$) : les deux champs sont dans le même sens, de $A$ vers $B$." },
        { texte: "Valeur du champ total en $M$ :", reponse: res(E, U.Vm), competence: "champE", correction: `Champs de même sens : $E = E_A + E_B = ${sci(EA, 3)} + ${sci(EB, 3)} = ${sci(E, 3)}\\ \\mathrm{V\\cdot m^{-1}}$.` },
        { texte: "Valeur de la force subie par un électron placé en $M$ :", reponse: res(F, U.N), competence: "champE", correction: `$F = eE = ${sci(F, 3)}\\ \\mathrm{N}$, dirigée de $B$ vers $A$ (sens opposé à $\\vec E$).` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
