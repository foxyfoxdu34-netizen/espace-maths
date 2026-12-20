// Banque d'exercices interactifs : physique-chimie Première, Description d'un fluide au repos.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, G_TERRE, touchesPhysique } from "../physique.js";

const competences = {
  micro: { libelle: "Lien entre grandeurs macroscopiques et comportement microscopique", partie: "Cours", titre: "1. Échelles de description d'un fluide" },
  rho: { libelle: "Masse volumique", partie: "Cours", titre: "2. Grandeurs de description d'un fluide au repos" },
  pression: { libelle: "Pression et force pressante", partie: "Cours", titre: "3. Forces pressantes" },
  statique: { libelle: "Loi fondamentale de la statique des fluides", partie: "Cours", titre: "4. Loi fondamentale de la statique des fluides" },
  appliquer: { libelle: "Exploiter la loi de la statique des fluides", partie: "Fiches méthodes", titre: "Utiliser la loi fondamentale de la statique des fluides" },
  mariotte: { libelle: "Loi de Mariotte", partie: "Cours", titre: "5. Loi de Mariotte" },
};

const g = G_TERRE;
const P0 = 1.013e5;
const kgm3 = "\\mathrm{kg\\cdot m^{-3}}";
const DG = "g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}";
const DP0 = "P_{\\text{atm}} = 1{,}013 \\times 10^5\\ \\mathrm{Pa}";

const automatismes = [
  () => {
    const m = entier(50, 500), V = entier(20, 400);
    return { texte: `Un liquide de masse $m = ${m}\\ \\mathrm{g}$ occupe un volume $V = ${V}\\ \\mathrm{mL}$. Masse volumique en $\\mathrm{kg\\cdot m^{-3}}$ ?`, reponse: res((m / V) * 1000, kgm3), competence: "rho", correction: `$\\rho = \\dfrac{m}{V} = \\dfrac{${m}}{${V}} = ${sci(m / V, 3)}\\ \\mathrm{g\\cdot mL^{-1}} = ${sci((m / V) * 1000, 3)}\\ \\mathrm{kg\\cdot m^{-3}}$.` };
  },
  () => {
    const P = entier(980, 1040) * 100, a = entier(20, 150), b = entier(20, 150);
    const S = (a / 100) * (b / 100);
    return { texte: `L'air ($P = ${sci(P, 4)}\\ \\mathrm{Pa}$) presse sur une vitre de $${a}\\ \\mathrm{cm} \\times ${b}\\ \\mathrm{cm}$. Valeur de la force pressante sur une face ?`, reponse: res(P * S, U.N), competence: "pression", correction: `$S = ${sci(a / 100, 3)} \\times ${sci(b / 100, 3)} = ${sci(S, 3)}\\ \\mathrm{m^2}$ et $F = P \\cdot S = ${sci(P * S, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const m = entier(45, 95), S = entier(150, 500);
    const P = (m * g) / (S * 1e-4);
    return { texte: `Une personne de $${m}\\ \\mathrm{kg}$ se tient debout ; ses semelles touchent le sol sur $${S}\\ \\mathrm{cm^2}$ au total. Pression exercée sur le sol ? ($${DG}$)`, reponse: res(P, U.Pa), competence: "pression", correction: `$P = \\dfrac{F}{S} = \\dfrac{mg}{S} = \\dfrac{${sci(m * g, 3)}}{${sci(S * 1e-4, 3)}} = ${sci(P, 3)}\\ \\mathrm{Pa}$ (surface en $\\mathrm{m^2}$).` };
  },
  () => {
    const h = entier(1, 60), [nom, rho] = choix([["l'eau douce", 1000], ["l'eau de mer", 1030]]);
    return { texte: `Différence de pression entre la surface et une profondeur de $${h}\\ \\mathrm{m}$ dans ${nom} ($\\rho = ${sci(rho, 4)}\\ \\mathrm{kg\\cdot m^{-3}}$, $${DG}$) ?`, reponse: res(rho * g * h, U.Pa), competence: "statique", correction: `$P_B - P_A = \\rho g (z_A - z_B) = ${rho} \\times 9{,}81 \\times ${h} = ${sci(rho * g * h, 3)}\\ \\mathrm{Pa}$.` };
  },
  () => {
    const h = entier(2, 40);
    const P = P0 + 1000 * g * h;
    return { texte: `Pression dans un lac à $${h}\\ \\mathrm{m}$ de profondeur ? ($${DP0}$ en surface, $\\rho = 1\\,000\\ \\mathrm{kg\\cdot m^{-3}}$, $${DG}$)`, reponse: res(P, U.Pa), competence: "appliquer", correction: `$P = P_{\\text{atm}} + \\rho g h = 1{,}013 \\times 10^5 + ${sci(1000 * g * h, 3)} = ${sci(P, 3)}\\ \\mathrm{Pa}$.` };
  },
  () => {
    const dP = entier(5, 80) * 1000, [nom, rho] = choix([["eau", 1000], ["huile", 920], ["eau de mer", 1030]]);
    return { texte: `Dans un liquide au repos (${nom}, $\\rho = ${sci(rho, 4)}\\ \\mathrm{kg\\cdot m^{-3}}$), la pression en $B$ dépasse celle en $A$ de $${sci(dP, 2)}\\ \\mathrm{Pa}$. Dénivelé $z_A - z_B$ ? ($${DG}$)`, reponse: res(dP / (rho * g), U.m), competence: "appliquer", correction: `$z_A - z_B = \\dfrac{P_B - P_A}{\\rho g} = \\dfrac{${sci(dP, 2)}}{${rho} \\times 9{,}81} = ${sci(dP / (rho * g), 3)}\\ \\mathrm{m}$.` };
  },
  () => {
    const P1 = entier(10, 30) * 1e4, V1 = entier(20, 100), V2 = entier(10, 120);
    if (V2 === V1) return automatismes[6]();
    return { texte: `À température constante, une quantité fixée de gaz passe de $V_1 = ${V1}\\ \\mathrm{mL}$ sous $P_1 = ${sci(P1, 2)}\\ \\mathrm{Pa}$ à $V_2 = ${V2}\\ \\mathrm{mL}$. Nouvelle pression ?`, reponse: res((P1 * V1) / V2, U.Pa), competence: "mariotte", correction: `Loi de Mariotte : $P_1V_1 = P_2V_2$ donc $P_2 = \\dfrac{P_1V_1}{V_2} = ${sci((P1 * V1) / V2, 3)}\\ \\mathrm{Pa}$.` };
  },
  () => {
    const P1 = entier(950, 1050) * 100, V1 = entier(10, 60), P2 = entier(12, 40) * 1e4;
    return { texte: `Une seringue bouchée contient $${V1}\\ \\mathrm{mL}$ d'air sous $${sci(P1, 4)}\\ \\mathrm{Pa}$. On comprime l'air à température constante jusqu'à $${sci(P2, 2)}\\ \\mathrm{Pa}$. Nouveau volume ?`, reponse: res((P1 * V1) / P2, U.mL), competence: "mariotte", correction: `$V_2 = \\dfrac{P_1V_1}{P_2} = ${sci((P1 * V1) / P2, 3)}\\ \\mathrm{mL}$.` };
  },
  () => {
    const [x, u, f] = choix([[entier(11, 300) / 10, "bar", 1e5], [entier(900, 1050), "hPa", 100]]);
    return { texte: `Convertir $${sci(x, 4)}\\ \\mathrm{${u}}$ en pascals.`, reponse: res(x * f, U.Pa), competence: "pression", correction: `$1\\ \\mathrm{${u}} = ${sci(f, 1, true)}\\ \\mathrm{Pa}$ donc $${sci(x, 4)}\\ \\mathrm{${u}} = ${sci(x * f, 4)}\\ \\mathrm{Pa}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["La pression exercée par un gaz sur une paroi est due :", ["aux chocs des entités du gaz sur la paroi", "au poids du récipient", "à la masse volumique du gaz seule"], "micro"],
      ["La température d'un fluide est liée, à l'échelle microscopique :", ["à l'agitation désordonnée des entités", "au nombre d'entités", "à la taille des entités"], "micro"],
      ["Si l'on diminue le volume d'un gaz à température constante, sa pression augmente car :", ["les chocs des entités sur les parois sont plus fréquents", "les entités grossissent", "les entités deviennent plus lourdes"], "micro"],
      ["La force pressante exercée par un fluide sur une paroi plane est :", ["perpendiculaire à la paroi, dirigée du fluide vers la paroi", "parallèle à la paroi", "dirigée de la paroi vers le fluide"], "pression"],
      ["Dans un liquide au repos, deux points à la même profondeur ont :", ["la même pression", "des pressions qui dépendent de la forme du récipient", "des pressions opposées"], "statique"],
      ["Quand on descend dans un liquide au repos, la pression :", ["augmente", "diminue", "reste constante"], "statique"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["La loi de Mariotte $PV = \\text{constante}$ s'applique à une quantité de gaz fixée, à température constante.", true, "mariotte", "Vrai : ce sont les deux conditions de validité."],
      ["Dans la relation $F = P \\cdot S$, la surface s'exprime en $\\mathrm{cm^2}$.", false, "pression", "Faux : en unités SI, $S$ en $\\mathrm{m^2}$ et $P$ en $\\mathrm{Pa}$ donnent $F$ en $\\mathrm{N}$."],
      ["La loi fondamentale de la statique des fluides s'applique aux liquides incompressibles au repos.", true, "statique", "Vrai : $\\rho$ doit être constante dans le fluide."],
      ["Un liquide est beaucoup plus compressible qu'un gaz.", false, "micro", "Faux : dans un liquide, les entités sont au contact les unes des autres ; un liquide est quasi incompressible."],
      ["La masse volumique de l'eau liquide vaut environ $1\\,000\\ \\mathrm{kg\\cdot m^{-3}}$.", true, "rho", "Vrai : $1\\ \\mathrm{kg\\cdot L^{-1}} = 1\\,000\\ \\mathrm{kg\\cdot m^{-3}}$."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const V = entier(50, 100) * 10, [nom, r0] = choix([["d'huile d'olive", 0.91], ["de lait", 1.03], ["d'éthanol", 0.79], ["de sirop", 1.30]]);
    const m = Math.round(r0 * V), rho = (m / V) * 1000;
    return {
      titre: "Masse volumique d'un liquide",
      enonce: `On verse $${V}\\ \\mathrm{mL}$ ${nom} dans une éprouvette ; la balance indique une masse de liquide de $${m}\\ \\mathrm{g}$.`,
      questions: [
        { texte: "Volume en $\\mathrm{m^3}$ :", reponse: res(V * 1e-6, U.m3), competence: "rho", correction: `$1\\ \\mathrm{mL} = 10^{-6}\\ \\mathrm{m^3}$ : $V = ${sci(V * 1e-6, 2)}\\ \\mathrm{m^3}$.` },
        { texte: "Masse volumique du liquide :", reponse: res(rho, kgm3), competence: "rho", correction: `$\\rho = \\dfrac{m}{V} = \\dfrac{${sci(m * 1e-3, 3)}}{${sci(V * 1e-6, 2)}} = ${sci(rho, 3)}\\ \\mathrm{kg\\cdot m^{-3}}$.` },
        { texte: "Versé dans l'eau ($\\rho = 1\\,000\\ \\mathrm{kg\\cdot m^{-3}}$), ce liquide non miscible se placerait :", reponse: rho < 1000 ? qcmMelange("au-dessus de l'eau", "sous l'eau") : qcmMelange("sous l'eau", "au-dessus de l'eau"), competence: "rho", correction: `Le liquide le moins dense se place au-dessus ; ici $\\rho ${rho < 1000 ? "<" : ">"} 1\\,000\\ \\mathrm{kg\\cdot m^{-3}}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const h = entier(20, 300), D = entier(10, 40), rho = 1030;
    const P = P0 + rho * g * h, S = Math.PI * (D / 200) ** 2;
    return {
      titre: "Hublot d'un sous-marin",
      enonce: `Un sous-marin navigue à $${h}\\ \\mathrm{m}$ de profondeur dans l'eau de mer ($\\rho = 1\\,030\\ \\mathrm{kg\\cdot m^{-3}}$). Un hublot circulaire a un diamètre de $${D}\\ \\mathrm{cm}$. L'air intérieur est à $${DP0}$, comme à la surface. ($${DG}$)`,
      questions: [
        { texte: "Pression de l'eau au niveau du hublot :", reponse: res(P, U.Pa), competence: "appliquer", correction: `$P = P_{\\text{atm}} + \\rho g h = ${sci(P, 3)}\\ \\mathrm{Pa}$.` },
        { texte: "Surface du hublot :", reponse: res(S, "\\mathrm{m^2}"), competence: "pression", correction: `$S = \\pi \\left(\\dfrac{D}{2}\\right)^2 = ${sci(S, 3)}\\ \\mathrm{m^2}$.` },
        { texte: "Force pressante exercée par l'eau sur le hublot :", reponse: res(P * S, U.N), competence: "pression", correction: `$F = P \\cdot S = ${sci(P * S, 3)}\\ \\mathrm{N}$.` },
        { texte: "Force pressante totale sur le hublot (eau moins air intérieur) :", reponse: res((P - P0) * S, U.N), competence: "pression", correction: `$F = (P - P_{\\text{atm}})S = \\rho g h S = ${sci((P - P0) * S, 3)}\\ \\mathrm{N}$, dirigée vers l'intérieur.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const V1 = entier(30, 60), V2 = entier(10, V1 - 10), S = entier(2, 6);
    const P2 = (P0 * V1) / V2, F = (P2 - P0) * S * 1e-4;
    return {
      titre: "Seringue bouchée",
      enonce: `Une seringue bouchée contient $${V1}\\ \\mathrm{mL}$ d'air à la pression atmosphérique $${DP0}$. On enfonce lentement le piston (section $${S}\\ \\mathrm{cm^2}$) jusqu'à un volume de $${V2}\\ \\mathrm{mL}$ ; la température reste constante.`,
      questions: [
        { texte: "Pression de l'air dans la seringue à la fin :", reponse: res(P2, U.Pa), competence: "mariotte", correction: `Loi de Mariotte : $P_2 = \\dfrac{P_1V_1}{V_2} = \\dfrac{1{,}013 \\times 10^5 \\times ${V1}}{${V2}} = ${sci(P2, 3)}\\ \\mathrm{Pa}$.` },
        { texte: "Force pressante exercée par l'air intérieur sur le piston :", reponse: res(P2 * S * 1e-4, U.N), competence: "pression", correction: `$F = P_2 S = ${sci(P2, 3)} \\times ${sci(S * 1e-4, 1)} = ${sci(P2 * S * 1e-4, 3)}\\ \\mathrm{N}$.` },
        { texte: "Force que doit exercer la main pour maintenir le piston (l'air extérieur pousse aussi) :", reponse: res(F, U.N), competence: "pression", correction: `$F_{\\text{main}} = (P_2 - P_{\\text{atm}})S = ${sci(F, 3)}\\ \\mathrm{N}$.` },
        { texte: "À l'échelle microscopique, la pression a augmenté car :", reponse: qcmMelange("les chocs des molécules sur les parois sont plus fréquents", "les molécules s'agitent plus vite", "le nombre de molécules a augmenté"), competence: "micro", correction: "Même nombre de molécules, même agitation (température constante), mais dans un volume plus petit : les chocs sur les parois sont plus fréquents." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const rho = choix([1000, 1030, 1050, 1100, 1200, 1260]), zA = entier(1, 5), zB = zA + entier(3, 15);
    const PA = Math.round((P0 + rho * g * zA) / 10) * 10, PB = Math.round((P0 + rho * g * zB) / 10) * 10;
    const rhoC = (PB - PA) / (g * (zB - zA)), h3 = zB + entier(5, 20), P3 = PB + rhoC * g * (h3 - zB);
    return {
      titre: "Mesure de la masse volumique d'un liquide",
      enonce: `Un capteur de pression plongé dans une grande cuve de liquide au repos indique $P_A = ${sci(PA, 5)}\\ \\mathrm{Pa}$ à $${zA}\\ \\mathrm{m}$ de profondeur et $P_B = ${sci(PB, 5)}\\ \\mathrm{Pa}$ à $${zB}\\ \\mathrm{m}$ de profondeur. ($${DG}$)`,
      questions: [
        { texte: "Différence de pression $P_B - P_A$ :", reponse: res(PB - PA, U.Pa), competence: "statique", correction: `$P_B - P_A = ${sci(PB - PA, 4)}\\ \\mathrm{Pa}$.` },
        { texte: "Masse volumique du liquide :", reponse: res(rhoC, kgm3), competence: "appliquer", correction: `$P_B - P_A = \\rho g (z_A - z_B)$ avec $z_A - z_B = ${zB - zA}\\ \\mathrm{m}$ (axe vertical vers le haut) : $\\rho = \\dfrac{${sci(PB - PA, 4)}}{9{,}81 \\times ${zB - zA}} = ${sci(rhoC, 3)}\\ \\mathrm{kg\\cdot m^{-3}}$.` },
        { texte: `Pression attendue à $${h3}\\ \\mathrm{m}$ de profondeur :`, reponse: res(P3, U.Pa), competence: "appliquer", correction: `$P = P_B + \\rho g \\times ${h3 - zB} = ${sci(P3, 4)}\\ \\mathrm{Pa}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const rhoH0 = entier(800, 950), hh = entier(8, 20);
    const he = Math.round(rhoH0 * hh / 100) / 10; // cm, arrondi au mm
    const rhoH = (1000 * he) / hh, dP = 1000 * g * he / 100;
    return {
      titre: "Tube en U : eau et huile",
      enonce: `Un tube en U contient de l'eau ($\\rho_e = 1\\,000\\ \\mathrm{kg\\cdot m^{-3}}$). On verse de l'huile dans la branche de gauche : à l'équilibre, la colonne d'huile mesure $h_h = ${hh}\\ \\mathrm{cm}$ au-dessus de la surface de séparation huile-eau. Dans la branche de droite, la surface de l'eau est $h_e = ${sci(he, 3)}\\ \\mathrm{cm}$ au-dessus de ce niveau de séparation. Les deux branches sont ouvertes à l'air. ($${DG}$)`,
      questions: [
        { texte: "Dans l'eau, les points situés au niveau de la surface de séparation dans les deux branches ont :", reponse: qcmMelange("la même pression", "des pressions différentes", "une pression nulle"), competence: "statique", correction: "Même liquide (eau) continu, au repos, même altitude : même pression." },
        { texte: "Excès de pression dû à la colonne d'eau ($\\rho_e g h_e$) :", reponse: res(dP, U.Pa), competence: "appliquer", correction: `$\\rho_e g h_e = 1\\,000 \\times 9{,}81 \\times ${sci(he / 100, 3)} = ${sci(dP, 3)}\\ \\mathrm{Pa}$.` },
        { texte: "Masse volumique de l'huile :", reponse: res(rhoH, kgm3), competence: "appliquer", correction: `$P_{\\text{atm}} + \\rho_h g h_h = P_{\\text{atm}} + \\rho_e g h_e$ donc $\\rho_h = \\rho_e\\dfrac{h_e}{h_h} = 1\\,000 \\times \\dfrac{${sci(he, 3)}}{${hh}} = ${sci(rhoH, 3)}\\ \\mathrm{kg\\cdot m^{-3}}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
