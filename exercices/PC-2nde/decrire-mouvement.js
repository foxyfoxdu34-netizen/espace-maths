// Banque d'exercices interactifs : physique-chimie Seconde, Décrire un mouvement.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  referentiel: { libelle: "Système, échelles et référentiel", partie: "Cours", titre: "1. Système, échelles et référentiel" },
  relativite: { libelle: "Relativité du mouvement", partie: "Fiches méthodes", titre: "Composer des vitesses dans deux référentiels en translation" },
  trajectoire: { libelle: "Modèle du point et trajectoire", partie: "Cours", titre: "3. Modèle du point et trajectoire" },
  vitesse: { libelle: "Vitesse moyenne et vecteur vitesse moyenne", partie: "Cours", titre: "4. Vecteur déplacement et vecteur vitesse moyenne" },
  chrono: { libelle: "Vecteur vitesse sur une chronophotographie", partie: "Fiches méthodes", titre: "Construire un vecteur vitesse sur une chronophotographie" },
  nature: { libelle: "Mouvement rectiligne uniforme ou non", partie: "Cours", titre: "6. Mouvement rectiligne uniforme ou non" },
};

const automatismes = [
  () => {
    const d = entier(50, 5000), t = entier(10, 600);
    return { texte: `Un objet parcourt $${d}\\ \\mathrm{m}$ en $${t}\\ \\mathrm{s}$. Vitesse moyenne en $\\mathrm{m\\cdot s^{-1}}$ ?`, reponse: res(d / t, U.ms1), competence: "vitesse", correction: `$v = \\dfrac{d}{\\Delta t} = \\dfrac{${d}}{${t}} = ${sci(d / t, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const v = entier(10, 130);
    return { texte: `Convertir $${v}\\ \\mathrm{km\\cdot h^{-1}}$ en $\\mathrm{m\\cdot s^{-1}}$.`, reponse: res(v / 3.6, U.ms1), competence: "vitesse", correction: `$${v} \\div 3{,}6 = ${sci(v / 3.6, 3)}\\ \\mathrm{m\\cdot s^{-1}}$ (car $1\\ \\mathrm{km\\cdot h^{-1}} = \\dfrac{1\\,000\\ \\mathrm{m}}{3\\,600\\ \\mathrm{s}}$).` };
  },
  () => {
    const v = entier(2, 40);
    return { texte: `Convertir $${v}\\ \\mathrm{m\\cdot s^{-1}}$ en $\\mathrm{km\\cdot h^{-1}}$.`, reponse: res(v * 3.6, U.kmh), competence: "vitesse", correction: `$${v} \\times 3{,}6 = ${sci(v * 3.6, 3)}\\ \\mathrm{km\\cdot h^{-1}}$.` };
  },
  () => {
    const v = entier(30, 130), t = entier(10, 180);
    return { texte: `Distance parcourue en $${t}\\ \\mathrm{min}$ à la vitesse constante de $${v}\\ \\mathrm{km\\cdot h^{-1}}$, en km ?`, reponse: res(v * t / 60, U.km), competence: "vitesse", correction: `$d = v \\Delta t = ${v} \\times \\dfrac{${t}}{60} = ${sci(v * t / 60, 3)}\\ \\mathrm{km}$.` };
  },
  () => {
    const d = entier(10, 60) / 10, dt = choix([0.04, 0.05, 0.1, 0.2, 0.5]);
    return { texte: `Sur une chronophotographie (intervalle $\\Delta t = ${sci(dt, 2)}\\ \\mathrm{s}$), deux positions successives sont séparées de $${sci(d, 2)}\\ \\mathrm{cm}$ en réalité. Vitesse approchée en $\\mathrm{m\\cdot s^{-1}}$ ?`, reponse: res(d / 100 / dt, U.ms1), competence: "chrono", correction: `$v \\approx \\dfrac{M_iM_{i+1}}{\\Delta t} = \\dfrac{${sci(d / 100, 2)}}{${sci(dt, 2)}} = ${sci(d / 100 / dt, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const vt = entier(10, 40), vp = entier(1, 3), sens = choix([1, -1]);
    return { texte: `Un passager marche à $${vp}\\ \\mathrm{m\\cdot s^{-1}}$ dans un train roulant en ligne droite à $${vt}\\ \\mathrm{m\\cdot s^{-1}}$, ${sens > 0 ? "dans le sens de la marche" : "vers l'arrière du train"}. Vitesse du passager par rapport au sol ?`, reponse: res(vt + sens * vp, U.ms1), competence: "relativite", correction: `$v = ${vt} ${sens > 0 ? "+" : "-"} ${vp} = ${vt + sens * vp}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Trajectoire de la valve d'une roue de vélo dans le référentiel du vélo :", ["un cercle", "une droite", "une courbe quelconque"], "trajectoire"],
      ["Un passager assis dans un train en marche est immobile dans le référentiel :", ["du train", "terrestre", "du Soleil"], "referentiel"],
      ["Pour étudier une voiture sur une route, on choisit en général le référentiel :", ["terrestre", "héliocentrique", "géocentrique"], "referentiel"],
      ["Pour étudier le mouvement de la Terre autour du Soleil, on choisit le référentiel :", ["héliocentrique", "terrestre", "géocentrique"], "referentiel"],
      ["Modéliser un système par un point fait perdre l'information sur :", ["sa rotation propre et sa forme", "sa position", "sa vitesse d'ensemble"], "trajectoire"],
      ["Sur une chronophotographie, des points régulièrement espacés et alignés indiquent un mouvement :", ["rectiligne uniforme", "rectiligne accéléré", "circulaire"], "nature"],
      ["Des points alignés de plus en plus espacés indiquent un mouvement :", ["rectiligne accéléré", "rectiligne uniforme", "rectiligne ralenti"], "nature"],
      ["Des points alignés de plus en plus rapprochés indiquent un mouvement :", ["rectiligne ralenti", "rectiligne accéléré", "circulaire uniforme"], "nature"],
      ["Le vecteur vitesse moyenne entre $M$ et $M'$ a la direction et le sens :", ["du vecteur $\\overrightarrow{MM'}$", "opposés à $\\overrightarrow{MM'}$", "perpendiculaires à $\\overrightarrow{MM'}$"], "vitesse"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Le mouvement d'un objet dépend du référentiel choisi.", true, "referentiel", "Vrai : c'est la relativité du mouvement."],
      ["Dans un mouvement circulaire uniforme, le vecteur vitesse est constant.", false, "nature", "Faux : sa valeur est constante mais sa direction change."],
      ["Un mouvement rectiligne uniforme a un vecteur vitesse constant.", true, "nature", "Vrai : même direction, même sens, même valeur."],
      ["Le vecteur vitesse est tangent à la trajectoire.", true, "chrono", "Vrai : on l'approche par $\\dfrac{\\overrightarrow{M_iM_{i+1}}}{\\Delta t}$ avec $\\Delta t$ petit."],
      ["La trajectoire d'un point ne dépend pas du référentiel.", false, "trajectoire", "Faux : la valve d'une roue décrit un cercle pour le cycliste mais une cycloïde pour un piéton."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
  () => {
    const L = entier(20, 80) / 10, e = choix([10, 20, 50, 100]), dt = choix([0.04, 0.1, 0.2]);
    const d = L * e / 100;
    return { texte: `Sur un document à l'échelle 1/${e}, deux positions successives sont séparées de $${sci(L, 2)}\\ \\mathrm{cm}$ ($\\Delta t = ${sci(dt, 2)}\\ \\mathrm{s}$). Vitesse réelle en $\\mathrm{m\\cdot s^{-1}}$ ?`, reponse: res(d / dt, U.ms1), competence: "chrono", correction: `Distance réelle : $${sci(L, 2)} \\times ${e} = ${sci(L * e, 3)}\\ \\mathrm{cm} = ${sci(d, 3)}\\ \\mathrm{m}$, puis $v = \\dfrac{${sci(d, 3)}}{${sci(dt, 2)}} = ${sci(d / dt, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const d = entier(5, 42) * 1000, h = entier(0, 3), mn = entier(10, 59), t = h * 3600 + mn * 60;
    return {
      titre: "Vitesse d'un coureur",
      enonce: `Un coureur parcourt $${d / 1000}\\ \\mathrm{km}$ en $${h ? h + "\\ \\mathrm{h}\\ " : ""}${mn}\\ \\mathrm{min}$.`,
      questions: [
        { texte: "Durée de la course en secondes :", reponse: res(t, U.s), competence: "vitesse", correction: `$${h ? h + " \\times 3\\,600 + " : ""}${mn} \\times 60 = ${t}\\ \\mathrm{s}$.` },
        { texte: "Vitesse moyenne en $\\mathrm{m\\cdot s^{-1}}$ :", reponse: res(d / t, U.ms1), competence: "vitesse", correction: `$v = \\dfrac{${d}}{${t}} = ${sci(d / t, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Vitesse moyenne en $\\mathrm{km\\cdot h^{-1}}$ :", reponse: res(d / t * 3.6, U.kmh), competence: "vitesse", correction: `$${sci(d / t, 3)} \\times 3{,}6 = ${sci(d / t * 3.6, 3)}\\ \\mathrm{km\\cdot h^{-1}}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const vt = entier(15, 35), vp = entier(1, 2), vc = entier(1, 3);
    return {
      titre: "Dans un tapis roulant",
      enonce: `Dans un aéroport, un tapis roulant avance à $${vc}\\ \\mathrm{m\\cdot s^{-1}}$ par rapport au sol. Une voyageuse marche dessus à $${vp}\\ \\mathrm{m\\cdot s^{-1}}$ par rapport au tapis. Le tapis mesure $${vt * 5}\\ \\mathrm{m}$.`,
      questions: [
        { texte: "Vitesse de la voyageuse par rapport au sol si elle marche dans le sens du tapis :", reponse: res(vc + vp, U.ms1), competence: "relativite", correction: `$v = ${vc} + ${vp} = ${vc + vp}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Durée pour parcourir le tapis dans ce cas :", reponse: res(vt * 5 / (vc + vp), U.s), competence: "vitesse", correction: `$\\Delta t = \\dfrac{${vt * 5}}{${vc + vp}} = ${sci(vt * 5 / (vc + vp), 3)}\\ \\mathrm{s}$.` },
        { texte: "Dans le référentiel du tapis, son mouvement est :", reponse: qcmMelange(`rectiligne uniforme à $${vp}\\ \\mathrm{m\\cdot s^{-1}}$`, "immobile", `rectiligne uniforme à $${vc + vp}\\ \\mathrm{m\\cdot s^{-1}}$`), competence: "referentiel", correction: `Par rapport au tapis, elle avance à $${vp}\\ \\mathrm{m\\cdot s^{-1}}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const dt = choix([0.04, 0.05, 0.1]), d1 = entier(10, 30) / 10, a = entier(3, 8) / 10;
    const d = [d1, d1 + a, d1 + 2 * a];
    return {
      titre: "Chronophotographie d'une bille",
      enonce: `Une bille roule en ligne droite. La chronophotographie ($\\Delta t = ${sci(dt, 2)}\\ \\mathrm{s}$) donne des distances successives réelles $M_1M_2 = ${sci(d[0], 2)}\\ \\mathrm{cm}$, $M_2M_3 = ${sci(d[1], 2)}\\ \\mathrm{cm}$, $M_3M_4 = ${sci(d[2], 2)}\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "Vitesse approchée en $M_1$ ($\\mathrm{m\\cdot s^{-1}}$) :", reponse: res(d[0] / 100 / dt, U.ms1), competence: "chrono", correction: `$v_1 \\approx \\dfrac{M_1M_2}{\\Delta t} = \\dfrac{${sci(d[0] / 100, 2)}}{${sci(dt, 2)}} = ${sci(d[0] / 100 / dt, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Vitesse approchée en $M_3$ :", reponse: res(d[2] / 100 / dt, U.ms1), competence: "chrono", correction: `$v_3 \\approx \\dfrac{M_3M_4}{\\Delta t} = ${sci(d[2] / 100 / dt, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Nature du mouvement :", reponse: qcmMelange("rectiligne accéléré", "rectiligne uniforme", "rectiligne ralenti"), competence: "nature", correction: "Trajectoire droite et distances croissantes : rectiligne accéléré." },
      ],
    };
  } },
  { niveau: 4, creer() {
    const v1 = entier(80, 130), v2 = entier(40, 90), d1 = entier(20, 100), d2 = entier(10, 50);
    const t = d1 / v1 + d2 / v2;
    return {
      titre: "Vitesse moyenne d'un trajet en deux parties",
      enonce: `Une voiture parcourt $${d1}\\ \\mathrm{km}$ sur autoroute à $${v1}\\ \\mathrm{km\\cdot h^{-1}}$, puis $${d2}\\ \\mathrm{km}$ sur route à $${v2}\\ \\mathrm{km\\cdot h^{-1}}$.`,
      questions: [
        { texte: "Durée totale en heures :", reponse: res(t, U.h), competence: "vitesse", correction: `$\\dfrac{${d1}}{${v1}} + \\dfrac{${d2}}{${v2}} = ${sci(t, 3)}\\ \\mathrm{h}$.` },
        { texte: "Vitesse moyenne sur le trajet ($\\mathrm{km\\cdot h^{-1}}$) :", reponse: res((d1 + d2) / t, U.kmh), competence: "vitesse", correction: `$v = \\dfrac{${d1 + d2}}{${sci(t, 3)}} = ${sci((d1 + d2) / t, 3)}\\ \\mathrm{km\\cdot h^{-1}}$ (ce n'est pas la moyenne des deux vitesses).` },
        { texte: "Dans le référentiel de la voiture, le conducteur est :", reponse: qcmMelange("immobile", "en mouvement rectiligne", "en mouvement circulaire"), competence: "referentiel", correction: "Il ne bouge pas par rapport à la voiture." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const R = choix([6.4e6, 1.5e11]), T = R > 1e10 ? 365.25 * 24 * 3600 : 24 * 3600;
    const v = 2 * Math.PI * R / T;
    return {
      titre: R > 1e10 ? "La Terre autour du Soleil" : "Un point de l'équateur",
      enonce: R > 1e10 ? "Dans le référentiel héliocentrique, le centre de la Terre décrit un cercle de rayon $1{,}5 \\times 10^{11}\\ \\mathrm{m}$ en $365{,}25$ jours." : "Dans le référentiel géocentrique, un point de l'équateur décrit un cercle de rayon $6{,}4 \\times 10^{6}\\ \\mathrm{m}$ en 24 heures.",
      questions: [
        { texte: "Distance parcourue en un tour :", reponse: res(2 * Math.PI * R, U.m), competence: "trajectoire", correction: `$2\\pi R = ${sci(2 * Math.PI * R, 3)}\\ \\mathrm{m}$.` },
        { texte: "Durée d'un tour en secondes :", reponse: res(T, U.s), competence: "vitesse", correction: `$\\Delta t = ${sci(T, 3)}\\ \\mathrm{s}$.` },
        { texte: "Valeur de la vitesse en $\\mathrm{m\\cdot s^{-1}}$ :", reponse: res(v, U.ms1), competence: "vitesse", correction: `$v = \\dfrac{2\\pi R}{\\Delta t} = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Le vecteur vitesse de ce point :", reponse: qcmMelange("change de direction en permanence", "est constant", "est nul"), competence: "nature", correction: "Mouvement circulaire uniforme : valeur constante, direction variable." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
