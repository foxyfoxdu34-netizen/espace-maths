// Banque d'exercices interactifs : physique-chimie Seconde, Modéliser une action par une force.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, G_GRAV, touchesPhysique } from "../physique.js";

const competences = {
  force: { libelle: "Caractéristiques d'une force", partie: "Fiches méthodes", titre: "Représenter une force" },
  types: { libelle: "Actions à distance et de contact", partie: "Cours", titre: "2. Actions à distance et actions de contact" },
  reciproques: { libelle: "Principe des actions réciproques", partie: "Cours", titre: "3. Principe des actions réciproques" },
  gravitation: { libelle: "Interaction gravitationnelle", partie: "Fiches méthodes", titre: "Calculer une force gravitationnelle ou un poids" },
  poids: { libelle: "Le poids", partie: "Cours", titre: "5. Le poids" },
  support: { libelle: "Action d'un support et d'un fil", partie: "Cours", titre: "6. Action d'un support et d'un fil" },
  bilan: { libelle: "Bilan des forces", partie: "Fiches méthodes", titre: "Faire le bilan des forces sur un système" },
};

const ASTRES = [["la Terre", 9.81], ["la Lune", 1.62], ["Mars", 3.71], ["Jupiter", 24.8]];
const DG = "G = 6{,}67 \\times 10^{-11}\\ \\mathrm{N\\cdot m^2\\cdot kg^{-2}}";
const MT = 5.97e24, RT = 6.37e6, ML = 7.35e22, DTL = 3.84e8, MS = 1.99e30, DTS = 1.50e11;

const automatismes = [
  () => {
    const m = entier(1, 120), [a, g] = choix(ASTRES);
    return { texte: `Valeur du poids d'un objet de $${m}\\ \\mathrm{kg}$ à la surface de ${a} ($g = ${sci(g, 3)}\\ \\mathrm{N\\cdot kg^{-1}}$) ?`, reponse: res(m * g, U.N), competence: "poids", correction: `$P = mg = ${m} \\times ${sci(g, 3)} = ${sci(m * g, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const P = entier(10, 1200), g = 9.81;
    return { texte: `Un objet a un poids de $${P}\\ \\mathrm{N}$ sur Terre ($g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}$). Sa masse ?`, reponse: res(P / g, U.kg), competence: "poids", correction: `$m = \\dfrac{P}{g} = \\dfrac{${P}}{9{,}81} = ${sci(P / g, 3)}\\ \\mathrm{kg}$.` };
  },
  () => {
    const m1 = entier(1, 100), m2 = entier(1, 100), d = entier(1, 50) / 10;
    const F = G_GRAV * m1 * m2 / d ** 2;
    return { texte: `Force d'interaction gravitationnelle entre deux masses de $${m1}\\ \\mathrm{kg}$ et $${m2}\\ \\mathrm{kg}$ distantes de $${sci(d, 2)}\\ \\mathrm{m}$ ? ($${DG}$)`, reponse: res(F, U.N), competence: "gravitation", correction: `$F = G\\dfrac{m_Am_B}{d^2} = 6{,}67 \\times 10^{-11} \\times \\dfrac{${m1} \\times ${m2}}{${sci(d, 2)}^2} = ${sci(F, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const m = entier(1, 100);
    const F = G_GRAV * MT * m / RT ** 2;
    return { texte: `Force gravitationnelle exercée par la Terre sur un objet de $${m}\\ \\mathrm{kg}$ posé à sa surface ? ($${DG}$, $M_T = 5{,}97 \\times 10^{24}\\ \\mathrm{kg}$, $R_T = 6{,}37 \\times 10^{6}\\ \\mathrm{m}$)`, reponse: res(F, U.N), competence: "gravitation", correction: `$F = G\\dfrac{M_Tm}{R_T^2} = ${sci(F, 3)}\\ \\mathrm{N}$, très proche de $mg = ${sci(m * 9.81, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const k = choix([2, 3, 4, 10]);
    return { texte: `Si la distance entre deux corps est multipliée par $${k}$, la force d'interaction gravitationnelle est divisée par :`, reponse: res(k * k, ""), competence: "gravitation", correction: `$F$ est proportionnelle à $\\dfrac{1}{d^2}$ : divisée par $${k}^2 = ${k * k}$.` };
  },
  () => {
    const F = entier(2, 40) * 10, e = choix([10, 20, 50, 100]);
    return { texte: `Avec une échelle de $1\\ \\mathrm{cm}$ pour $${e}\\ \\mathrm{N}$, longueur du vecteur représentant une force de $${F}\\ \\mathrm{N}$, en cm ?`, reponse: res(F / e, U.cm), competence: "force", correction: `$\\dfrac{${F}}{${e}} = ${sci(F / e, 3)}\\ \\mathrm{cm}$.` };
  },
  () => {
    const [t, b] = choix([
      ["Le poids est une action :", "à distance"], ["L'action d'une table sur un livre est une action :", "de contact"], ["L'attraction d'un aimant sur un trombone est une action :", "à distance"],
      ["L'action d'un fil sur une lampe suspendue est une action :", "de contact"], ["L'action de l'air sur un parachute est une action :", "de contact"], ["L'attraction de la Lune sur les océans est une action :", "à distance"],
    ]);
    return { texte: t, reponse: qcmMelange(b, b === "à distance" ? "de contact" : "à distance"), competence: "types", correction: b === "à distance" ? "Pas besoin de contact : action à distance." : "Les deux objets se touchent : action de contact." };
  },
  () => {
    const [t, b, c] = choix([
      ["Le poids d'un objet est dirigé :", ["verticalement vers le bas", "verticalement vers le haut", "perpendiculairement au sol incliné"], "poids"],
      ["La force exercée par un fil tendu est :", ["dirigée selon le fil, du système vers le point d'attache", "verticale vers le bas", "perpendiculaire au fil"], "support"],
      ["La force exercée par un support horizontal sur un objet posé est :", ["verticale vers le haut", "verticale vers le bas", "horizontale"], "support"],
      ["La Terre attire la Lune. La Lune attire la Terre avec une force :", ["de même valeur et de sens opposé", "plus faible", "nulle"], "reciproques"],
      ["Une force est caractérisée par :", ["une direction, un sens et une valeur", "une valeur seulement", "une masse et une vitesse"], "force"],
      ["L'unité d'une force est :", ["le newton ($\\mathrm{N}$)", "le kilogramme", "le joule"], "force"],
      ["Pour faire le bilan des forces, on commence par :", ["définir le système", "calculer la vitesse", "choisir l'échelle"], "bilan"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["La masse d'un objet est la même sur la Terre et sur la Lune.", true, "poids", "Vrai : seul le poids change (car $g$ change)."],
      ["Le poids s'exprime en kilogrammes.", false, "poids", "Faux : c'est une force, en newtons."],
      ["Quand on pousse un mur, le mur exerce sur nous une force de même valeur.", true, "reciproques", "Vrai : principe des actions réciproques."],
      ["Les deux forces d'actions réciproques s'appliquent sur le même objet.", false, "reciproques", "Faux : chacune s'applique sur un objet différent."],
      ["La force d'interaction gravitationnelle est toujours attractive.", true, "gravitation", "Vrai."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const m = entier(50, 110), [a, g] = choix(ASTRES.slice(1));
    return {
      titre: "Un astronaute en voyage",
      enonce: `Un astronaute équipé a une masse de $${m}\\ \\mathrm{kg}$. $g_{\\text{Terre}} = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}$ ; sur ${a}, $g = ${sci(g, 3)}\\ \\mathrm{N\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Poids sur Terre :", reponse: res(m * 9.81, U.N), competence: "poids", correction: `$P = ${m} \\times 9{,}81 = ${sci(m * 9.81, 3)}\\ \\mathrm{N}$.` },
        { texte: `Poids sur ${a} :`, reponse: res(m * g, U.N), competence: "poids", correction: `$P = ${m} \\times ${sci(g, 3)} = ${sci(m * g, 3)}\\ \\mathrm{N}$.` },
        { texte: `Masse sur ${a} :`, reponse: res(m, U.kg), competence: "poids", correction: `La masse ne change pas : $${m}\\ \\mathrm{kg}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const m = entier(1, 50) / 10, e = choix([5, 10, 20]);
    return {
      titre: "Lampe suspendue",
      enonce: `Une lampe de masse $${sci(m, 2)}\\ \\mathrm{kg}$ est suspendue immobile à un fil vertical ($g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}$). Échelle : $1\\ \\mathrm{cm}$ pour $${e}\\ \\mathrm{N}$.`,
      questions: [
        { texte: "Forces s'exerçant sur la lampe :", reponse: qcmMelange("son poids et la force exercée par le fil", "son poids seulement", "la force du fil seulement"), competence: "bilan", correction: "Action à distance de la Terre (poids) et action de contact du fil." },
        { texte: "Valeur du poids :", reponse: res(m * 9.81, U.N), competence: "poids", correction: `$P = ${sci(m, 2)} \\times 9{,}81 = ${sci(m * 9.81, 3)}\\ \\mathrm{N}$.` },
        { texte: "Valeur de la force exercée par le fil :", reponse: res(m * 9.81, U.N), competence: "support", correction: "La lampe est immobile : les deux forces se compensent, même valeur." },
        { texte: "Longueur de chaque vecteur, en cm :", reponse: res(m * 9.81 / e, U.cm), competence: "force", correction: `$\\dfrac{${sci(m * 9.81, 3)}}{${e}} = ${sci(m * 9.81 / e, 3)}\\ \\mathrm{cm}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const F = G_GRAV * MT * ML / DTL ** 2;
    return {
      titre: "La Terre et la Lune",
      enonce: `$${DG}$ ; $M_T = 5{,}97 \\times 10^{24}\\ \\mathrm{kg}$ ; $M_L = 7{,}35 \\times 10^{22}\\ \\mathrm{kg}$ ; distance Terre-Lune $d = 3{,}84 \\times 10^{8}\\ \\mathrm{m}$.`,
      questions: [
        { texte: "Valeur de la force exercée par la Terre sur la Lune :", reponse: res(F, U.N), competence: "gravitation", correction: `$F = G\\dfrac{M_TM_L}{d^2} = ${sci(F, 3)}\\ \\mathrm{N}$.` },
        { texte: "Valeur de la force exercée par la Lune sur la Terre :", reponse: res(F, U.N), competence: "reciproques", correction: "Principe des actions réciproques : même valeur, sens opposé." },
        { texte: "Rapport des masses $\\dfrac{M_T}{M_L}$ :", reponse: res(MT / ML, ""), competence: "gravitation", correction: `$${sci(MT / ML, 3)}$ : la Terre est beaucoup plus massive, pourtant les deux forces sont égales.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const m = entier(50, 100), h = choix([400e3, 36e6, 2e6]);
    const F0 = G_GRAV * MT * m / RT ** 2, F = G_GRAV * MT * m / (RT + h) ** 2;
    return {
      titre: "Attraction terrestre en altitude",
      enonce: `Un objet de $${m}\\ \\mathrm{kg}$ est placé en orbite à l'altitude $h = ${sci(h, 2, true)}\\ \\mathrm{m}$. $${DG}$ ; $M_T = 5{,}97 \\times 10^{24}\\ \\mathrm{kg}$ ; $R_T = 6{,}37 \\times 10^{6}\\ \\mathrm{m}$.`,
      questions: [
        { texte: "Force exercée par la Terre au sol :", reponse: res(F0, U.N), competence: "gravitation", correction: `$F_0 = G\\dfrac{M_Tm}{R_T^2} = ${sci(F0, 3)}\\ \\mathrm{N}$.` },
        { texte: "Distance entre l'objet et le centre de la Terre en orbite :", reponse: res(RT + h, U.m), competence: "gravitation", correction: `$d = R_T + h = ${sci(RT + h, 3)}\\ \\mathrm{m}$.` },
        { texte: "Force exercée par la Terre en orbite :", reponse: res(F, U.N), competence: "gravitation", correction: `$F = G\\dfrac{M_Tm}{(R_T + h)^2} = ${sci(F, 3)}\\ \\mathrm{N}$.` },
        { texte: "Rapport $\\dfrac{F_0}{F}$ :", reponse: res(F0 / F, ""), competence: "gravitation", correction: `$\\left(\\dfrac{R_T + h}{R_T}\\right)^2 = ${sci(F0 / F, 3)}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const FS = G_GRAV * MS * ML / DTS ** 2, FT = G_GRAV * MT * ML / DTL ** 2;
    return {
      titre: "Qui attire le plus la Lune ?",
      enonce: `$${DG}$ ; $M_S = 1{,}99 \\times 10^{30}\\ \\mathrm{kg}$ ; $M_T = 5{,}97 \\times 10^{24}\\ \\mathrm{kg}$ ; $M_L = 7{,}35 \\times 10^{22}\\ \\mathrm{kg}$ ; distance Soleil-Lune $\\approx 1{,}50 \\times 10^{11}\\ \\mathrm{m}$ ; distance Terre-Lune $3{,}84 \\times 10^{8}\\ \\mathrm{m}$.`,
      questions: [
        { texte: "Force exercée par le Soleil sur la Lune :", reponse: res(FS, U.N), competence: "gravitation", correction: `$F_S = ${sci(FS, 3)}\\ \\mathrm{N}$.` },
        { texte: "Force exercée par la Terre sur la Lune :", reponse: res(FT, U.N), competence: "gravitation", correction: `$F_T = ${sci(FT, 3)}\\ \\mathrm{N}$.` },
        { texte: "Rapport $\\dfrac{F_S}{F_T}$ :", reponse: res(FS / FT, ""), competence: "gravitation", correction: `$${sci(FS / FT, 3)}$ : le Soleil attire plus la Lune que la Terre !` },
        { texte: "Ces forces sont des actions :", reponse: qcmMelange("à distance", "de contact"), competence: "types", correction: "Interaction gravitationnelle : action à distance." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
