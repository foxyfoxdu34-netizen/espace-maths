// Banque d'exercices interactifs : physique-chimie Terminale, Effet Doppler.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, C_LUMIERE, touchesPhysique } from "../physique.js";

const competences = {
  observations: { libelle: "Décrire et interpréter l'effet Doppler", partie: "Cours", titre: "1. Observations" },
  expression: { libelle: "Établir l'expression du décalage Doppler", partie: "Cours", titre: "2. Établir l'expression du décalage Doppler" },
  exploiter: { libelle: "Exploiter le décalage Doppler (vitesse, fréquence)", partie: "Fiches méthodes", titre: "Exploiter l'expression du décalage Doppler" },
  applications: { libelle: "Applications (radar, échographie, astrophysique)", partie: "Cours", titre: "3. Applications" },
};

const V = 340;
// Émetteur mobile s'approchant d'un observateur fixe : f_R = f_E · v / (v − u) ; s'éloignant : v / (v + u)

const automatismes = [
  () => {
    const f = entier(4, 20) * 100, u = entier(10, 40), app = Math.random() < 0.5;
    const fr = (f * V) / (app ? V - u : V + u);
    return { texte: `Une sirène émet à $${f}\\ \\mathrm{Hz}$ et ${app ? "s'approche" : "s'éloigne"} à $${u}\\ \\mathrm{m\\cdot s^{-1}}$ d'un observateur fixe ($v = 340\\ \\mathrm{m\\cdot s^{-1}}$). Fréquence perçue ? $f_R = f_E\\dfrac{v}{v ${app ? "-" : "+"} u}$`, reponse: res(fr, U.Hz, { rel: 0.003, n: 4 }), competence: "exploiter", correction: `$f_R = ${f} \\times \\dfrac{340}{${app ? V - u : V + u}} = ${sci(fr, 4)}\\ \\mathrm{Hz}$ (${app ? "plus aigu" : "plus grave"}).` };
  },
  () => {
    const f = entier(4, 20) * 100, u = entier(10, 40);
    return { texte: `Émetteur de fréquence $${f}\\ \\mathrm{Hz}$ s'approchant à $${u}\\ \\mathrm{m\\cdot s^{-1}}$ ($v = 340$). Décalage $\\Delta f = f_R - f_E$ ?`, reponse: res((f * V) / (V - u) - f, U.Hz), competence: "exploiter", correction: `$\\Delta f = f_E\\dfrac{u}{v - u} = ${sci((f * V) / (V - u) - f, 3)}\\ \\mathrm{Hz}$.` };
  },
  () => {
    const f = entier(4, 20) * 100, u = entier(10, 40);
    const fr = (f * V) / (V - u);
    return { texte: `Une source émettant à $${f}\\ \\mathrm{Hz}$ s'approche ; on perçoit $${sci(fr, 4)}\\ \\mathrm{Hz}$ ($v = 340\\ \\mathrm{m\\cdot s^{-1}}$). Vitesse de la source ?`, reponse: res(u, U.ms1), competence: "exploiter", correction: `$f_R = f_E\\dfrac{v}{v - u}$ donc $u = v\\left(1 - \\dfrac{f_E}{f_R}\\right) = ${sci(u, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const l0 = choix([486.1, 656.3, 434.0]), z = entier(1, 50) / 1000;
    const dl = l0 * z;
    return { texte: `Dans le spectre d'une galaxie, une raie de l'hydrogène ($\\lambda_0 = ${sci(l0, 4)}\\ \\mathrm{nm}$) est observée à $${sci(l0 + dl, 4)}\\ \\mathrm{nm}$. Vitesse d'éloignement ($v = c\\,\\Delta\\lambda/\\lambda_0$) ?`, reponse: res((C_LUMIERE * dl) / l0, U.ms1, { rel: 0.03 }), competence: "applications", correction: `$v = 3{,}00 \\times 10^8 \\times \\dfrac{${sci(dl, 3)}}{${sci(l0, 4)}} = ${sci((C_LUMIERE * dl) / l0, 3)}\\ \\mathrm{m\\cdot s^{-1}}$ (décalage vers le rouge : elle s'éloigne).` };
  },
  () => {
    const kmh = entier(50, 150), f = 24e9;
    const u = kmh / 3.6, df = (2 * u * f) / C_LUMIERE;
    return { texte: `Un radar ($f = 24\\ \\mathrm{GHz}$) mesure un décalage $\\Delta f = ${sci(df, 3)}\\ \\mathrm{Hz}$ ; pour un radar, $\\Delta f = \\dfrac{2uf}{c}$. Vitesse du véhicule (en km/h) ?`, reponse: res(kmh, U.kmh), competence: "applications", correction: `$u = \\dfrac{c\\,\\Delta f}{2f} = ${sci(u, 3)}\\ \\mathrm{m\\cdot s^{-1}} = ${sci(kmh, 3)}\\ \\mathrm{km\\cdot h^{-1}}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Quand une ambulance s'approche, le son perçu est :", ["plus aigu que le son émis", "plus grave", "identique"], "observations"],
      ["Quand une ambulance s'éloigne, la fréquence perçue :", ["diminue", "augmente", "reste la même"], "observations"],
      ["Le « décalage vers le rouge » des galaxies lointaines indique qu'elles :", ["s'éloignent", "se rapprochent", "sont immobiles"], "applications"],
      ["L'effet Doppler concerne :", ["les ondes sonores et électromagnétiques", "seulement le son", "seulement la lumière"], "observations"],
      ["En échographie Doppler, on mesure :", ["la vitesse du sang", "la masse des organes", "la température"], "applications"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const T = entier(1, 5) / 1000, u = entier(10, 40);
    return { texte: `Un émetteur de période $T = ${sci(T, 1)}\\ \\mathrm{s}$ s'approche à $u = ${u}\\ \\mathrm{m\\cdot s^{-1}}$ ($v = 340$). Pendant une période, de combien se raccourcit la distance entre deux crêtes ($uT$, en m) ?`, reponse: res(u * T, U.m), competence: "expression", correction: `$uT = ${u} \\times ${sci(T, 1)} = ${sci(u * T, 3)}\\ \\mathrm{m}$ ; la longueur d'onde perçue est $\\lambda' = \\lambda - uT$.` };
  },
  () => {
    const [t, w] = choix([
      ["L'effet Doppler modifie la fréquence perçue, pas la fréquence émise.", true],
      ["Si l'émetteur et l'observateur sont immobiles l'un par rapport à l'autre, il n'y a pas d'effet Doppler.", true],
      ["L'effet Doppler ne dépend pas de la vitesse de l'émetteur.", false],
    ]);
    return { texte: t, reponse: vraiFaux(w), competence: "observations", correction: w ? "Vrai." : "Faux : le décalage augmente avec la vitesse relative." };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const f = 440, u = entier(15, 35);
    return {
      titre: "La sirène qui passe",
      enonce: `Une voiture équipée d'un klaxon à $440\\ \\mathrm{Hz}$ roule à $${u}\\ \\mathrm{m\\cdot s^{-1}}$ ; un piéton est immobile ($v = 340\\ \\mathrm{m\\cdot s^{-1}}$).`,
      questions: [
        { texte: "Fréquence perçue quand la voiture s'approche :", reponse: res((f * V) / (V - u), U.Hz, { rel: 0.003, n: 4 }), competence: "exploiter", correction: `$f = 440 \\times \\dfrac{340}{${V - u}} = ${sci((f * V) / (V - u), 4)}\\ \\mathrm{Hz}$.` },
        { texte: "Fréquence perçue quand elle s'éloigne :", reponse: res((f * V) / (V + u), U.Hz, { rel: 0.003, n: 4 }), competence: "exploiter", correction: `$f = 440 \\times \\dfrac{340}{${V + u}} = ${sci((f * V) / (V + u), 4)}\\ \\mathrm{Hz}$.` },
        { texte: "Au passage, le son devient :", reponse: qcmMelange("plus grave", "plus aigu"), competence: "observations", correction: "On passe d'une fréquence plus élevée à une fréquence plus basse." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const f = entier(5, 20) * 100, u = entier(10, 40);
    const l = V / f, lp = (V - u) / f;
    return {
      titre: "Établir le décalage (méthode des crêtes)",
      enonce: `Un émetteur de fréquence $f_E = ${f}\\ \\mathrm{Hz}$ se rapproche d'un observateur fixe à $u = ${u}\\ \\mathrm{m\\cdot s^{-1}}$ ; $v = 340\\ \\mathrm{m\\cdot s^{-1}}$.`,
      questions: [
        { texte: "Longueur d'onde émise $\\lambda = v/f_E$ (m) :", reponse: res(l, U.m), competence: "expression", correction: `$\\lambda = ${sci(l, 3)}\\ \\mathrm{m}$.` },
        { texte: "Longueur d'onde perçue $\\lambda' = \\lambda - uT_E$ (m) :", reponse: res(lp, U.m), competence: "expression", correction: `$\\lambda' = \\dfrac{v - u}{f_E} = ${sci(lp, 3)}\\ \\mathrm{m}$.` },
        { texte: "Fréquence perçue $v/\\lambda'$ :", reponse: res(V / lp, U.Hz, { rel: 0.003, n: 4 }), competence: "expression", correction: `$f_R = \\dfrac{v}{\\lambda'} = ${sci(V / lp, 4)}\\ \\mathrm{Hz}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const f = entier(4, 10) * 100, u = entier(10, 30);
    const f1 = (f * V) / (V - u), f2 = (f * V) / (V + u);
    return {
      titre: "Mesurer la vitesse d'un train",
      enonce: `On enregistre le sifflet d'un train : $${sci(f1, 4)}\\ \\mathrm{Hz}$ à l'approche, $${sci(f2, 4)}\\ \\mathrm{Hz}$ en s'éloignant ($v = 340\\ \\mathrm{m\\cdot s^{-1}}$).`,
      questions: [
        { texte: "Rapport $f_1/f_2 = \\dfrac{v + u}{v - u}$ :", reponse: res(f1 / f2, "", { rel: 0.002, n: 4 }), competence: "exploiter", correction: `$${sci(f1 / f2, 4)}$.` },
        { texte: "Vitesse du train :", reponse: res(u, U.ms1, { rel: 0.03 }), competence: "exploiter", correction: `$u = v\\dfrac{f_1 - f_2}{f_1 + f_2} = ${sci(u, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Fréquence réellement émise :", reponse: res(f, U.Hz, { rel: 0.005 }), competence: "exploiter", correction: `$f_E = f_1\\dfrac{v - u}{v} = ${sci(f, 3)}\\ \\mathrm{Hz}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const f = 5e6, c = 1540, vs = entier(10, 80) / 100;
    const df = (2 * vs * f) / c;
    return {
      titre: "Échographie Doppler",
      enonce: `Une sonde émet des ultrasons à $5{,}0\\ \\mathrm{MHz}$ dans le corps ($v = 1\\,540\\ \\mathrm{m\\cdot s^{-1}}$). Les globules rouges réfléchissent l'onde ; le décalage mesuré vaut $\\Delta f = ${sci(df, 3)}\\ \\mathrm{Hz}$, avec $\\Delta f = \\dfrac{2uf}{v}$.`,
      questions: [
        { texte: "Vitesse du sang :", reponse: res(vs, U.ms1), competence: "applications", correction: `$u = \\dfrac{v\\,\\Delta f}{2f} = ${sci(vs, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Longueur d'onde des ultrasons (en mm) :", reponse: res((c / f) * 1000, U.mm), competence: "expression", correction: `$\\lambda = v/f = ${sci((c / f) * 1000, 3)}\\ \\mathrm{mm}$.` },
        { texte: "Si $\\Delta f > 0$, le sang :", reponse: qcmMelange("se rapproche de la sonde", "s'éloigne de la sonde"), competence: "observations", correction: "Fréquence reçue plus grande : la source (réflecteur) se rapproche." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const l0 = 656.3, v = entier(1, 30) * 1000; // km/s
    const lo = l0 * (1 + (v * 1000) / C_LUMIERE), H0 = 70;
    return {
      titre: "Expansion de l'Univers",
      enonce: `La raie $\\mathrm{H}_\\alpha$ ($\\lambda_0 = 656{,}3\\ \\mathrm{nm}$) d'une galaxie est mesurée à $${sci(lo, 5)}\\ \\mathrm{nm}$. On utilise $v = c\\dfrac{\\Delta\\lambda}{\\lambda_0}$ et la loi de Hubble $v = H_0 d$ avec $H_0 = 70\\ \\mathrm{km\\cdot s^{-1}\\cdot Mpc^{-1}}$.`,
      questions: [
        { texte: "$\\Delta\\lambda$ (nm) :", reponse: res(lo - l0, U.nm, { rel: 0.03 }), competence: "exploiter", correction: `$${sci(lo - l0, 3)}\\ \\mathrm{nm}$ (vers le rouge).` },
        { texte: "Vitesse d'éloignement (km/s) :", reponse: res(v, "\\mathrm{km\\cdot s^{-1}}", { rel: 0.03 }), competence: "applications", correction: `$v = 3{,}00 \\times 10^5 \\times \\dfrac{${sci(lo - l0, 3)}}{656{,}3} = ${sci(v, 3)}\\ \\mathrm{km\\cdot s^{-1}}$.` },
        { texte: "Distance de la galaxie (en Mpc) :", reponse: res(v / H0, "\\mathrm{Mpc}", { rel: 0.03 }), competence: "applications", correction: `$d = v/H_0 = ${sci(v / H0, 3)}\\ \\mathrm{Mpc}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
