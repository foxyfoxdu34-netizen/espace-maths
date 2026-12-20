// Banque d'exercices interactifs : physique-chimie Première, Mouvement d'un système.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, G_TERRE, touchesPhysique } from "../physique.js";

const competences = {
  vitesse: { libelle: "Vecteur vitesse", partie: "Cours", titre: "1. Position et vitesse" },
  variation: { libelle: "Vecteur variation de vitesse", partie: "Cours", titre: "2. Vecteur variation de vitesse" },
  forces: { libelle: "Lien entre forces et variation de vitesse", partie: "Cours", titre: "3. Relation approchée entre forces et variation de vitesse" },
  masse: { libelle: "Rôle de la masse", partie: "Cours", titre: "4. Rôle de la masse" },
  inertie: { libelle: "Principe d'inertie", partie: "Cours", titre: "3. Relation approchée entre forces et variation de vitesse" },
  chrono: { libelle: "Exploiter une chronophotographie", partie: "Cours", titre: "5. Exploiter une chronophotographie" },
};

const g = G_TERRE;
const DG = "g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}";

const automatismes = [
  () => {
    const d = entier(10, 80) / 10, tau = choix([20, 40, 50, 100]);
    const v = (d * 1e-2) / (tau * 1e-3);
    return { texte: `Sur une chronophotographie (intervalle $\\tau = ${tau}\\ \\mathrm{ms}$), deux positions successives sont distantes de $${sci(d, 2)}\\ \\mathrm{cm}$. Valeur de la vitesse moyenne entre ces positions ?`, reponse: res(v, U.ms1), competence: "chrono", correction: `$v = \\dfrac{d}{\\tau} = \\dfrac{${sci(d * 1e-2, 2)}}{${sci(tau * 1e-3, 2)}} = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const m = entier(5, 20) * 100, v1 = entier(0, 15), v2 = v1 + entier(1, 8), dt = entier(1, 5);
    const F = (m * (v2 - v1)) / dt;
    return { texte: `Une voiture de $${m}\\ \\mathrm{kg}$ en ligne droite passe de $${v1}$ à $${v2}\\ \\mathrm{m\\cdot s^{-1}}$ en $${dt}\\ \\mathrm{s}$. Estimation de la valeur de la somme des forces ?`, reponse: res(F, U.N), competence: "forces", correction: `$\\sum F \\approx m\\dfrac{\\Delta v}{\\Delta t} = ${m} \\times \\dfrac{${v2 - v1}}{${dt}} = ${sci(F, 3)}\\ \\mathrm{N}$.` };
  },
  () => {
    const F = entier(2, 50) * 10, m = entier(2, 80), dt = choix([0.1, 0.2, 0.5, 1]);
    const dv = (F * dt) / m;
    return { texte: `Une force résultante constante de $${F}\\ \\mathrm{N}$ s'exerce sur un système de $${m}\\ \\mathrm{kg}$ pendant $${sci(dt, 1)}\\ \\mathrm{s}$. Valeur de la variation de vitesse ?`, reponse: res(dv, U.ms1), competence: "forces", correction: `$\\Delta v \\approx \\dfrac{\\sum F \\cdot \\Delta t}{m} = \\dfrac{${F} \\times ${sci(dt, 1)}}{${m}} = ${sci(dv, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const dt = choix([0.04, 0.05, 0.1, 0.2, 0.5]), m = entier(1, 50) * 10;
    return { texte: `Une balle de $${m}\\ \\mathrm{g}$ n'est soumise qu'à son poids. Valeur de la variation de sa vitesse pendant $${sci(dt, 1)}\\ \\mathrm{s}$ ? ($${DG}$)`, reponse: res(g * dt, U.ms1), competence: "forces", correction: `$m\\Delta \\vec v = m\\vec g\\,\\Delta t$ donc $\\Delta v = g\\Delta t = 9{,}81 \\times ${sci(dt, 1)} = ${sci(g * dt, 3)}\\ \\mathrm{m\\cdot s^{-1}}$ (indépendant de la masse).` };
  },
  () => {
    const v1 = entier(2, 20), v2 = entier(2, 20);
    const dv = Math.hypot(v1, v2);
    return { texte: `Un vecteur vitesse $\\vec v_1$ horizontal de norme $${v1}\\ \\mathrm{m\\cdot s^{-1}}$ devient $\\vec v_2$ vertical de norme $${v2}\\ \\mathrm{m\\cdot s^{-1}}$. Norme de $\\Delta \\vec v = \\vec v_2 - \\vec v_1$ ?`, reponse: res(dv, U.ms1), competence: "variation", correction: `$\\vec v_1$ et $\\vec v_2$ sont perpendiculaires : $\\Delta v = \\sqrt{${v1}^2 + ${v2}^2} = ${sci(dv, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    let a, b, c, d;
    do { a = entier(-6, 6); b = entier(-6, 6); c = entier(-6, 6); d = entier(-6, 6); } while (a === c && b === d);
    const dv = Math.hypot(c - a, d - b);
    return { texte: `Dans un repère, $\\vec v_1 = (${a}\\,;\\,${b})$ et $\\vec v_2 = (${c}\\,;\\,${d})$ en $\\mathrm{m\\cdot s^{-1}}$. Norme du vecteur variation de vitesse $\\Delta \\vec v = \\vec v_2 - \\vec v_1$ ?`, reponse: res(dv, U.ms1), competence: "variation", correction: `$\\Delta \\vec v = (${c - a}\\,;\\,${d - b})$ donc $\\Delta v = \\sqrt{(${c - a})^2 + (${d - b})^2} = ${sci(dv, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const m = entier(5, 200) * 10;
    return { texte: `Poids d'un objet de $${m}\\ \\mathrm{g}$ ? ($${DG}$)`, reponse: res(m * 1e-3 * g, U.N), competence: "forces", correction: `$P = mg = ${sci(m * 1e-3, 3)} \\times 9{,}81 = ${sci(m * 1e-3 * g, 3)}\\ \\mathrm{N}$ (masse en kg).` };
  },
  () => {
    const m = entier(60, 120), v1 = entier(5, 12), F = entier(5, 20) * 10, dt = choix([0.5, 1]), s = choix([1, -1]);
    const v2 = v1 + (s * F * dt) / m;
    return { texte: `Un cycliste et son vélo ($${m}\\ \\mathrm{kg}$) roulent à $${v1}\\ \\mathrm{m\\cdot s^{-1}}$ en ligne droite. Pendant $${sci(dt, 1)}\\ \\mathrm{s}$, la somme des forces vaut $${F}\\ \\mathrm{N}$, dans le sens ${s > 0 ? "du" : "opposé au"} mouvement. Estimation de la vitesse finale ?`, reponse: res(v2, U.ms1), competence: "forces", correction: `$\\Delta v \\approx \\dfrac{\\sum F\\,\\Delta t}{m} = ${sci((F * dt) / m, 3)}\\ \\mathrm{m\\cdot s^{-1}}$, ${s > 0 ? "gagnés" : "perdus"} : $v \\approx ${sci(v2, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const [cas, b] = choix([
      ["de même sens que le vecteur vitesse", ["la valeur de la vitesse augmente", "la valeur de la vitesse diminue", "la vitesse reste constante"]],
      ["de sens opposé au vecteur vitesse", ["la valeur de la vitesse diminue", "la valeur de la vitesse augmente", "la vitesse reste constante"]],
      ["perpendiculaire au vecteur vitesse", ["la direction de la vitesse change, pas sa valeur (sur une courte durée)", "la valeur de la vitesse augmente", "la valeur de la vitesse diminue"]],
      ["nulle", ["le vecteur vitesse reste constant", "la valeur de la vitesse diminue", "la valeur de la vitesse augmente"]],
    ]);
    return { texte: `La somme des forces appliquées à un système est ${cas}. Alors :`, reponse: qcmMelange(...b), competence: /nulle/.test(cas) ? "inertie" : "forces", correction: `$\\Delta \\vec v$ a la direction et le sens de $\\sum \\vec F$ : ${b[0]}.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Un système modélisé par un point matériel, isolé ou pseudo-isolé, a un mouvement :", ["rectiligne uniforme ou est immobile", "circulaire uniforme", "rectiligne accéléré"], "inertie"],
      ["Le vecteur variation de vitesse $\\Delta \\vec v$ entre deux instants voisins a :", ["la même direction et le même sens que la somme des forces", "toujours la direction du vecteur vitesse", "toujours la direction du poids"], "variation"],
      ["Pour une même somme des forces pendant la même durée, un système deux fois plus massif a une variation de vitesse :", ["deux fois plus petite", "deux fois plus grande", "identique"], "masse"],
      ["Sur une chronophotographie d'un mouvement rectiligne uniforme, les positions successives sont :", ["alignées et régulièrement espacées", "alignées et de plus en plus espacées", "sur un cercle"], "chrono"],
      ["Le vecteur vitesse d'un point est :", ["tangent à la trajectoire, dans le sens du mouvement", "perpendiculaire à la trajectoire", "toujours vertical"], "vitesse"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Si un système est en mouvement, la somme des forces qui s'exercent sur lui est forcément non nulle.", false, "inertie", "Faux : un mouvement rectiligne uniforme correspond à une somme des forces nulle (principe d'inertie)."],
      ["Un objet en mouvement circulaire uniforme a un vecteur vitesse constant.", false, "vitesse", "Faux : sa valeur est constante mais sa direction change, donc $\\Delta \\vec v \\neq \\vec 0$."],
      ["Plus la masse d'un système est grande, plus il est difficile de modifier son mouvement.", true, "masse", "Vrai : $\\Delta \\vec v \\approx \\dfrac{\\sum \\vec F}{m}\\Delta t$ ; la masse traduit l'inertie du système."],
      ["Lors d'une chute libre, $\\Delta \\vec v$ est vertical et dirigé vers le bas.", true, "variation", "Vrai : $\\Delta \\vec v = \\vec g\\,\\Delta t$."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const m = entier(100, 200), v1 = entier(2, 8), v2 = v1 + entier(4, 10), dt = entier(2, 6);
    const F = (m * (v2 - v1)) / dt;
    return {
      titre: "Accélération d'un scooter",
      enonce: `Un scooter et son conducteur ($${m}\\ \\mathrm{kg}$) roulent en ligne droite. Leur vitesse passe de $${v1}$ à $${v2}\\ \\mathrm{m\\cdot s^{-1}}$ en $${dt}\\ \\mathrm{s}$.`,
      questions: [
        { texte: "Valeur de la variation de vitesse :", reponse: res(v2 - v1, U.ms1), competence: "variation", correction: `$\\Delta v = ${v2} - ${v1} = ${v2 - v1}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Estimation de la valeur de la somme des forces :", reponse: res(F, U.N), competence: "forces", correction: `$\\sum F \\approx m\\dfrac{\\Delta v}{\\Delta t} = ${m} \\times \\dfrac{${v2 - v1}}{${dt}} = ${sci(F, 3)}\\ \\mathrm{N}$.` },
        { texte: "La somme des forces est orientée :", reponse: qcmMelange("dans le sens du mouvement", "dans le sens opposé au mouvement", "verticalement"), competence: "forces", correction: "La vitesse augmente : $\\Delta \\vec v$, donc $\\sum \\vec F$, est dans le sens du mouvement." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const F = entier(20, 60), dt = entier(5, 15) / 10, m1 = entier(10, 20), m2 = m1 + entier(20, 50);
    const dv1 = (F * dt) / m1, dv2 = (F * dt) / m2;
    return {
      titre: "Chariot vide, chariot plein",
      enonce: `On pousse un chariot de supermarché avec une force horizontale de $${F}\\ \\mathrm{N}$ pendant $${sci(dt, 2)}\\ \\mathrm{s}$, en partant de l'arrêt. Les frottements sont négligés, poids et réaction du sol se compensent. Le chariot vide a une masse de $${m1}\\ \\mathrm{kg}$, le chariot plein de $${m2}\\ \\mathrm{kg}$.`,
      questions: [
        { texte: "Vitesse atteinte par le chariot vide :", reponse: res(dv1, U.ms1), competence: "forces", correction: `$\\Delta v \\approx \\dfrac{F\\Delta t}{m} = \\dfrac{${F} \\times ${sci(dt, 2)}}{${m1}} = ${sci(dv1, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Vitesse atteinte par le chariot plein :", reponse: res(dv2, U.ms1), competence: "forces", correction: `$\\Delta v \\approx \\dfrac{${F} \\times ${sci(dt, 2)}}{${m2}} = ${sci(dv2, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Rapport des variations de vitesse (vide / plein) :", reponse: res(dv1 / dv2, ""), competence: "masse", correction: `$\\dfrac{\\Delta v_{\\text{vide}}}{\\Delta v_{\\text{plein}}} = \\dfrac{m_{\\text{plein}}}{m_{\\text{vide}}} = ${sci(dv1 / dv2, 3)}$ : plus la masse est grande, plus la variation de vitesse est faible.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const v0 = entier(5, 15), dt = choix([0.05, 0.1, 0.2]), m = entier(4, 6) * 100;
    const dv = g * dt, v = Math.hypot(v0, dv);
    return {
      titre: "Ballon lancé horizontalement",
      enonce: `Un ballon de $${m}\\ \\mathrm{g}$ est lancé horizontalement à $${v0}\\ \\mathrm{m\\cdot s^{-1}}$. On néglige l'action de l'air : il n'est soumis qu'à son poids. On étudie son mouvement pendant $\\Delta t = ${sci(dt, 1)}\\ \\mathrm{s}$ après le lancer. ($${DG}$)`,
      questions: [
        { texte: "Valeur du poids du ballon :", reponse: res(m * 1e-3 * g, U.N), competence: "forces", correction: `$P = mg = ${sci(m * 1e-3, 1)} \\times 9{,}81 = ${sci(m * 1e-3 * g, 3)}\\ \\mathrm{N}$.` },
        { texte: "Valeur de la variation de vitesse $\\Delta v$ pendant $\\Delta t$ :", reponse: res(dv, U.ms1), competence: "forces", correction: `$\\Delta v \\approx \\dfrac{P\\,\\Delta t}{m} = g\\Delta t = ${sci(dv, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Le vecteur $\\Delta \\vec v$ est :", reponse: qcmMelange("vertical, vers le bas", "horizontal, dans le sens du lancer", "vertical, vers le haut"), competence: "variation", correction: "$\\Delta \\vec v$ a la direction et le sens du poids." },
        { texte: "Valeur de la vitesse à la fin de l'intervalle :", reponse: res(v, U.ms1), competence: "variation", correction: `$\\vec v_0$ horizontal et $\\Delta \\vec v$ vertical sont perpendiculaires : $v = \\sqrt{${v0}^2 + ${sci(dv, 3)}^2} = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const tau = choix([0.08, 0.1]), v0 = entier(15, 30) / 10, a = -entier(5, 15) / 10, m = entier(1, 5) * 100;
    const x = [0, 1, 2, 3, 4, 5].map((i) => Math.round((v0 * i * tau + 0.5 * a * (i * tau) ** 2) * 1000) / 10); // cm, au mm
    const v2 = ((x[3] - x[1]) / 100) / (2 * tau), v4 = ((x[5] - x[3]) / 100) / (2 * tau);
    const dv = v4 - v2, F = (m * 1e-3 * Math.abs(dv)) / (2 * tau);
    const pos = x.map((xi, i) => `$x_${i} = ${sci(xi, 3)}$`).slice(1).join(" ; ");
    return {
      titre: "Chronophotographie d'un palet",
      enonce: `Un palet de $${m}\\ \\mathrm{g}$ glisse en ligne droite sur une table. Une chronophotographie (intervalle $\\tau = ${sci(tau * 1000, 2)}\\ \\mathrm{ms}$) donne ses positions successives sur l'axe du mouvement, en cm, à partir de $x_0 = 0$ : ${pos}.`,
      questions: [
        { texte: "Valeur de la vitesse $v_2$ à l'instant de la position 2 ($v_2 \\approx \\dfrac{x_3 - x_1}{2\\tau}$) :", reponse: res(v2, U.ms1), competence: "chrono", correction: `$v_2 = \\dfrac{${sci(x[3], 3)} - ${sci(x[1], 3)}}{2 \\times ${sci(tau, 1)}} \\times 10^{-2} = ${sci(v2, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Valeur de la vitesse $v_4$ :", reponse: res(v4, U.ms1), competence: "chrono", correction: `$v_4 = \\dfrac{x_5 - x_3}{2\\tau} = ${sci(v4, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Estimation de la valeur de la somme des forces entre les positions 2 et 4 :", reponse: res(F, U.N), competence: "forces", correction: `$\\Delta v = v_4 - v_2 = ${sci(dv, 3)}\\ \\mathrm{m\\cdot s^{-1}}$ pendant $\\Delta t = 2\\tau$ : $\\sum F \\approx m\\dfrac{|\\Delta v|}{\\Delta t} = ${sci(F, 3)}\\ \\mathrm{N}$.` },
        { texte: "La somme des forces (frottements) est orientée :", reponse: qcmMelange("dans le sens opposé au mouvement", "dans le sens du mouvement", "verticalement vers le bas"), competence: "chrono", correction: "Le palet ralentit : $\\Delta \\vec v$, donc $\\sum \\vec F$, est opposé au mouvement." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const v = entier(8, 25), dt = entier(3, 10), m = entier(8, 16) * 100;
    const dv = v * Math.SQRT2, F = (m * dv) / dt;
    return {
      titre: "Voiture dans un virage",
      enonce: `Une voiture de $${m}\\ \\mathrm{kg}$ prend un virage à vitesse de valeur constante $${v}\\ \\mathrm{m\\cdot s^{-1}}$. En $${dt}\\ \\mathrm{s}$, la direction de son vecteur vitesse tourne de $90^{\\circ}$ (elle roule d'abord vers l'est, puis vers le nord).`,
      questions: [
        { texte: "Pendant le virage, le vecteur vitesse :", reponse: qcmMelange("change de direction mais pas de valeur", "reste constant", "change de valeur mais pas de direction"), competence: "vitesse", correction: "La valeur reste égale à $" + v + "\\ \\mathrm{m\\cdot s^{-1}}$, la direction change : le vecteur vitesse n'est pas constant." },
        { texte: "Norme du vecteur variation de vitesse $\\Delta \\vec v = \\vec v_{\\text{nord}} - \\vec v_{\\text{est}}$ :", reponse: res(dv, U.ms1), competence: "variation", correction: `Vecteurs perpendiculaires de même norme : $\\Delta v = \\sqrt{${v}^2 + ${v}^2} = ${v}\\sqrt{2} = ${sci(dv, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Direction et sens de $\\Delta \\vec v$ :", reponse: qcmMelange("vers le nord-ouest (vers l'intérieur du virage)", "vers le nord-est", "vers le sud-est (vers l'extérieur du virage)"), competence: "variation", correction: "$\\vec v_{\\text{nord}} - \\vec v_{\\text{est}} = \\vec v_{\\text{nord}} + \\vec v_{\\text{ouest}}$ : direction nord-ouest, vers l'intérieur du virage." },
        { texte: "Estimation de la valeur moyenne de la somme des forces :", reponse: res(F, U.N), competence: "forces", correction: `$\\sum F \\approx m\\dfrac{\\Delta v}{\\Delta t} = ${m} \\times \\dfrac{${sci(dv, 3)}}{${dt}} = ${sci(F, 3)}\\ \\mathrm{N}$ (exercée par la route sur les pneus).` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
