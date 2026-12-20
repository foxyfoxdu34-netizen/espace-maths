// Banque d'exercices interactifs : physique-chimie Première, Ondes mécaniques.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  progressive: { libelle: "Onde mécanique progressive", partie: "Cours", titre: "1. Onde mécanique progressive" },
  celerite: { libelle: "Célérité d'une onde et retard", partie: "Cours", titre: "2. Célérité et retard" },
  periodique: { libelle: "Ondes périodiques : période et fréquence", partie: "Cours", titre: "3. Ondes périodiques" },
  lambda: { libelle: "Longueur d'onde et double périodicité", partie: "Cours", titre: "4. Longueur d'onde et double périodicité" },
  localiser: { libelle: "Exploiter un retard pour mesurer une distance", partie: "Fiches méthodes", titre: "Exploiter un retard pour mesurer une distance" },
  representations: { libelle: "Exploiter une représentation spatiale ou temporelle", partie: "Fiches méthodes", titre: "Lire une représentation temporelle ou spatiale" },
};

const V_SON = 340; // m·s⁻¹ dans l'air

const automatismes = [
  () => {
    const d = entier(2, 60) / 10, dt = entier(5, 40) / 10;
    return { texte: `Une perturbation parcourt $${sci(d, 2)}\\ \\mathrm{m}$ le long d'une corde en $${sci(dt, 2)}\\ \\mathrm{s}$. Célérité de l'onde ?`, reponse: res(d / dt, U.ms1), competence: "celerite", correction: `$v = \\dfrac{d}{\\Delta t} = \\dfrac{${sci(d, 2)}}{${sci(dt, 2)}} = ${sci(d / dt, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const [milieu, v] = choix([["l'air", 340], ["l'eau", 1500], ["l'acier", 5900]]), d = entier(5, 200);
    const tau = (d / v) * 1000;
    return { texte: `Retard (en ms) d'un son entre deux points distants de $${d}\\ \\mathrm{m}$ dans ${milieu} ($v = ${v}\\ \\mathrm{m\\cdot s^{-1}}$) ?`, reponse: res(tau, U.ms), competence: "celerite", correction: `$\\tau = \\dfrac{d}{v} = \\dfrac{${d}}{${v}} = ${sci(tau / 1000, 3)}\\ \\mathrm{s} = ${sci(tau, 3)}\\ \\mathrm{ms}$.` };
  },
  () => {
    const T = choix([0.5, 1, 2, 2.5, 4, 5, 8, 10, 20]);
    return { texte: `Une onde périodique a une période $T = ${sci(T, 2)}\\ \\mathrm{ms}$. Sa fréquence ?`, reponse: res(1000 / T, U.Hz), competence: "periodique", correction: `$f = \\dfrac{1}{T} = \\dfrac{1}{${sci(T / 1000, 2)}} = ${sci(1000 / T, 3)}\\ \\mathrm{Hz}$.` };
  },
  () => {
    const f = choix([100, 220, 440, 500, 880, 1000, 2000]), v = V_SON;
    return { texte: `Longueur d'onde d'un son de fréquence $${f}\\ \\mathrm{Hz}$ dans l'air ($v = 340\\ \\mathrm{m\\cdot s^{-1}}$) ?`, reponse: res(v / f, U.m), competence: "lambda", correction: `$\\lambda = vT = \\dfrac{v}{f} = \\dfrac{340}{${f}} = ${sci(v / f, 3)}\\ \\mathrm{m}$.` };
  },
  () => {
    const T = entier(4, 15), v = entier(5, 20);
    return { texte: `La houle a une période de $${T}\\ \\mathrm{s}$ et se propage à $${v}\\ \\mathrm{m\\cdot s^{-1}}$. Longueur d'onde ?`, reponse: res(v * T, U.m), competence: "lambda", correction: `$\\lambda = vT = ${v} \\times ${T} = ${v * T}\\ \\mathrm{m}$.` };
  },
  () => {
    const n = entier(2, 6), lam = entier(5, 40) / 10;
    const D = n * lam;
    return { texte: `Sur une photographie d'une onde à la surface de l'eau, on compte $${n}$ longueurs d'onde sur une distance de $${sci(D, 3)}\\ \\mathrm{cm}$. Longueur d'onde (en cm) ?`, reponse: res(lam, U.cm), competence: "representations", correction: `$\\lambda = \\dfrac{${sci(D, 3)}}{${n}} = ${sci(lam, 3)}\\ \\mathrm{cm}$ (périodicité spatiale).` };
  },
  () => {
    const n = entier(2, 6), T = choix([0.5, 1, 2, 2.5, 4, 5]);
    const D = n * T;
    return { texte: `Sur l'enregistrement temporel d'une onde sonore, $${n}$ périodes occupent $${sci(D, 3)}\\ \\mathrm{ms}$. Fréquence du son ?`, reponse: res(1000 / T, U.Hz), competence: "representations", correction: `$T = \\dfrac{${sci(D, 3)}}{${n}} = ${sci(T, 3)}\\ \\mathrm{ms}$ et $f = \\dfrac{1}{T} = ${sci(1000 / T, 3)}\\ \\mathrm{Hz}$.` };
  },
  () => {
    const dt = entier(10, 150) / 10;
    return { texte: `On entend le tonnerre $${sci(dt, 3)}\\ \\mathrm{s}$ après avoir vu l'éclair. Distance de l'orage (en km) ? ($v_{son} = 340\\ \\mathrm{m\\cdot s^{-1}}$, propagation de la lumière quasi instantanée)`, reponse: res((V_SON * dt) / 1000, U.km), competence: "localiser", correction: `$d = v\\,\\Delta t = 340 \\times ${sci(dt, 3)} = ${sci(V_SON * dt, 3)}\\ \\mathrm{m} = ${sci((V_SON * dt) / 1000, 3)}\\ \\mathrm{km}$.` };
  },
  () => {
    const dt = entier(2, 40) / 10; // ms
    const d = (V_SON * dt * 1e-3) / 2;
    return { texte: `Un télémètre à ultrasons reçoit l'écho $${sci(dt, 2)}\\ \\mathrm{ms}$ après l'émission. Distance de l'obstacle ? ($v = 340\\ \\mathrm{m\\cdot s^{-1}}$)`, reponse: res(d, U.m), competence: "localiser", correction: `Aller-retour : $2d = v\\,\\Delta t$, donc $d = \\dfrac{340 \\times ${sci(dt * 1e-3, 2)}}{2} = ${sci(d, 3)}\\ \\mathrm{m}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Lors de la propagation d'une onde mécanique, il y a transport :", ["d'énergie sans transport de matière", "de matière sans transport d'énergie", "de matière et d'énergie"], "progressive"],
      ["Une onde mécanique ne peut pas se propager :", ["dans le vide", "dans l'eau", "dans un solide"], "progressive"],
      ["La longueur d'onde est :", ["la plus petite distance entre deux points dans le même état vibratoire", "la durée d'une oscillation", "l'amplitude de la perturbation"], "lambda"],
      ["Si la fréquence d'une onde double dans un même milieu, sa longueur d'onde :", ["est divisée par 2", "double", "ne change pas"], "lambda"],
      ["La célérité d'une onde mécanique dépend surtout :", ["du milieu de propagation", "de l'amplitude de la perturbation", "de la durée de la perturbation"], "celerite"],
      ["Une représentation en fonction du temps permet de lire :", ["la période", "la longueur d'onde", "la célérité directement"], "representations"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, cor] = choix([
      ["Le son se propage plus vite dans l'eau que dans l'air.", true, "celerite", "Vrai : environ $1\\,500\\ \\mathrm{m\\cdot s^{-1}}$ contre $340\\ \\mathrm{m\\cdot s^{-1}}$."],
      ["Une onde sinusoïdale possède une double périodicité, temporelle et spatiale.", true, "lambda", "Vrai : période $T$ dans le temps, longueur d'onde $\\lambda$ dans l'espace."],
      ["La longueur d'onde ne dépend que de la source.", false, "lambda", "Faux : $\\lambda = v/f$ dépend de la source ($f$) et du milieu ($v$)."],
      ["Un point M situé à la distance $d$ de la source reproduit le mouvement de la source avec un retard $\\tau = d/v$.", true, "celerite", "Vrai : c'est la définition du retard."],
      ["La fréquence d'une onde change quand elle passe de l'air à l'eau.", false, "periodique", "Faux : la fréquence est imposée par la source ; c'est la longueur d'onde qui change."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: cor };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const lam = entier(30, 120), T = entier(5, 12);
    const v = lam / T;
    return {
      titre: "La houle au large",
      enonce: `Depuis un bateau, on observe que les crêtes de la houle sont séparées de $${lam}\\ \\mathrm{m}$ et qu'une bouée remonte au sommet d'une crête toutes les $${T}\\ \\mathrm{s}$.`,
      questions: [
        { texte: "Longueur d'onde de la houle :", reponse: res(lam, U.m), competence: "lambda", correction: `Distance entre deux crêtes successives : $\\lambda = ${lam}\\ \\mathrm{m}$.` },
        { texte: "Fréquence de la houle :", reponse: res(1 / T, U.Hz), competence: "periodique", correction: `$T = ${T}\\ \\mathrm{s}$ et $f = \\dfrac{1}{T} = ${sci(1 / T, 3)}\\ \\mathrm{Hz}$.` },
        { texte: "Célérité de la houle :", reponse: res(v, U.ms1), competence: "lambda", correction: `$v = \\dfrac{\\lambda}{T} = \\dfrac{${lam}}{${T}} = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "La bouée, au passage de la houle :", reponse: qcmMelange("monte et descend sans avancer globalement", "avance avec les crêtes", "reste parfaitement immobile"), competence: "progressive", correction: "Une onde transporte de l'énergie, pas de matière." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const AB = entier(60, 400) / 100, dt = entier(3, 10) / 10, t1 = entier(2, 6) / 10, v = AB / dt;
    const x1 = Number((v * t1).toFixed(2)), x2 = Number((x1 + AB).toFixed(2)), L = Number((x2 + entier(10, 40) / 10).toFixed(1));
    return {
      titre: "Perturbation le long d'une corde",
      enonce: `On secoue brièvement l'extrémité S d'une longue corde tendue à la date $t = 0$. Le front de la perturbation passe en A ($SA = ${sci(x1, 4)}\\ \\mathrm{m}$) à $t_A = ${sci(t1, 2)}\\ \\mathrm{s}$, puis en B ($SB = ${sci(x2, 4)}\\ \\mathrm{m}$) à $t_B = ${sci(t1 + dt, 2)}\\ \\mathrm{s}$.`,
      questions: [
        { texte: "Célérité de l'onde le long de la corde :", reponse: res(v, U.ms1), competence: "celerite", correction: `$v = \\dfrac{AB}{t_B - t_A} = \\dfrac{${sci(AB, 3)}}{${sci(dt, 2)}} = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Retard du point B par rapport au point A :", reponse: res(dt, U.s), competence: "celerite", correction: `$\\tau = t_B - t_A = ${sci(dt, 2)}\\ \\mathrm{s}$.` },
        { texte: `Date d'arrivée de la perturbation au point C situé à $${sci(L, 3)}\\ \\mathrm{m}$ de S :`, reponse: res(L / v, U.s), competence: "celerite", correction: `$t_C = \\dfrac{SC}{v} = \\dfrac{${sci(L, 3)}}{${sci(v, 3)}} = ${sci(L / v, 3)}\\ \\mathrm{s}$.` },
        { texte: "Les points de la corde se déplacent perpendiculairement à la direction de propagation : l'onde est", reponse: qcmMelange("transversale", "longitudinale", "électromagnétique"), competence: "progressive", correction: "Déplacement perpendiculaire à la propagation : onde transversale." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const f = choix([2, 3, 3.5, 5, 7.5]) * 1e6, v = 1540, dt = entier(15, 120); // µs
    const d = (v * dt * 1e-6) / 2, lam = v / f;
    return {
      titre: "Échographie",
      enonce: `Une sonde d'échographie émet des ultrasons de fréquence $${sci(f / 1e6, 2)}\\ \\mathrm{MHz}$ dans les tissus, où leur célérité vaut $1\\,540\\ \\mathrm{m\\cdot s^{-1}}$. L'écho renvoyé par un organe revient à la sonde $${dt}\\ \\mathrm{\\mu s}$ après l'émission.`,
      questions: [
        { texte: "Période des ultrasons (en µs) :", reponse: res(1e6 / f, "\\mathrm{\\mu s}"), competence: "periodique", correction: `$T = \\dfrac{1}{f} = ${sci(1 / f, 3)}\\ \\mathrm{s} = ${sci(1e6 / f, 3)}\\ \\mathrm{\\mu s}$.` },
        { texte: "Longueur d'onde dans les tissus (en mm) :", reponse: res(lam * 1000, U.mm), competence: "lambda", correction: `$\\lambda = \\dfrac{v}{f} = \\dfrac{1540}{${sci(f, 2)}} = ${sci(lam * 1000, 3)}\\ \\mathrm{mm}$.` },
        { texte: "Profondeur de l'organe (en cm) :", reponse: res(d * 100, U.cm), competence: "localiser", correction: `Aller-retour : $d = \\dfrac{v\\,\\Delta t}{2} = \\dfrac{1540 \\times ${sci(dt * 1e-6, 3)}}{2} = ${sci(d, 3)}\\ \\mathrm{m} = ${sci(d * 100, 3)}\\ \\mathrm{cm}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const f = 40000, vReel = entier(338, 346), k = entier(5, 10);
    const lam = vReel / f, D = Number((k * lam * 100).toFixed(2)); // cm
    const lamMes = D / k / 100, v = lamMes * f;
    return {
      titre: "Mesure de la célérité des ultrasons",
      enonce: `Un émetteur produit des ultrasons sinusoïdaux de fréquence $40{,}0\\ \\mathrm{kHz}$. Deux récepteurs, d'abord côte à côte, donnent des signaux en phase sur l'oscilloscope. On éloigne l'un d'eux : les signaux se retrouvent en phase $${k}$ fois, la dernière fois après un déplacement de $${sci(D, 3)}\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "Période des ultrasons (en µs) :", reponse: res(25, "\\mathrm{\\mu s}"), competence: "periodique", correction: "$T = \\dfrac{1}{f} = \\dfrac{1}{40{,}0 \\times 10^3} = 25{,}0\\ \\mathrm{\\mu s}$." },
        { texte: "Longueur d'onde (en mm) :", reponse: res(lamMes * 1000, U.mm), competence: "representations", correction: `Deux positions successives en phase sont séparées de $\\lambda$ : $\\lambda = \\dfrac{${sci(D, 3)}}{${k}} = ${sci(lamMes * 100, 3)}\\ \\mathrm{cm} = ${sci(lamMes * 1000, 3)}\\ \\mathrm{mm}$.` },
        { texte: "Célérité des ultrasons dans l'air :", reponse: res(v, U.ms1), competence: "lambda", correction: `$v = \\lambda f = ${sci(lamMes, 3)} \\times 40{,}0 \\times 10^3 = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Pourquoi mesurer sur plusieurs longueurs d'onde plutôt qu'une seule ?", reponse: qcmMelange("pour réduire l'incertitude relative sur λ", "pour changer la fréquence", "pour augmenter la célérité"), competence: "representations", correction: "L'erreur de repérage est répartie sur $k$ longueurs d'onde : l'incertitude sur $\\lambda$ est divisée par $k$." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const vP = entier(55, 65) / 10, vS = entier(32, 37) / 10, d = entier(40, 300); // km/s, km
    const tP = d / vP, tS = d / vS, dt = Number((tS - tP).toFixed(1));
    const dCalc = dt / (1 / vS - 1 / vP);
    return {
      titre: "Localiser l'épicentre d'un séisme",
      enonce: `Lors d'un séisme, deux types d'ondes partent en même temps du foyer : les ondes P ($v_P = ${sci(vP, 2)}\\ \\mathrm{km\\cdot s^{-1}}$) et les ondes S ($v_S = ${sci(vS, 2)}\\ \\mathrm{km\\cdot s^{-1}}$). Une station sismique enregistre l'arrivée des ondes S $${sci(dt, 3)}\\ \\mathrm{s}$ après celle des ondes P.`,
      questions: [
        { texte: "Les ondes enregistrées en premier sont :", reponse: qcmMelange("les ondes P", "les ondes S", "les deux en même temps"), competence: "celerite", correction: "$v_P > v_S$ : les ondes P arrivent les premières." },
        { texte: "Distance entre la station et le foyer (en km) :", reponse: res(dCalc, U.km), competence: "localiser", correction: `$\\Delta t = \\dfrac{d}{v_S} - \\dfrac{d}{v_P}$, donc $d = \\dfrac{\\Delta t}{\\frac{1}{v_S} - \\frac{1}{v_P}} = ${sci(dCalc, 3)}\\ \\mathrm{km}$.` },
        { texte: "Durée de propagation des ondes P jusqu'à la station :", reponse: res(dCalc / vP, U.s), competence: "celerite", correction: `$t_P = \\dfrac{d}{v_P} = ${sci(dCalc / vP, 3)}\\ \\mathrm{s}$.` },
        { texte: "Nombre minimal de stations nécessaires pour localiser l'épicentre à la surface :", reponse: qcmMelange("3", "1", "2"), competence: "localiser", correction: "Chaque station donne un cercle de rayon $d$ : il faut l'intersection de 3 cercles." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
