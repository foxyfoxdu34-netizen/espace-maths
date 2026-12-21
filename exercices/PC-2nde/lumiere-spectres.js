// Banque d'exercices interactifs : physique-chimie Seconde, Lumière et spectres.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, C_LUMIERE, touchesPhysique } from "../physique.js";

const competences = {
  propagation: { libelle: "Propagation rectiligne de la lumière", partie: "Cours", titre: "1. Propagation rectiligne de la lumière" },
  vitesse: { libelle: "Vitesse de la lumière, durées et distances", partie: "Fiches méthodes", titre: "Calculer une durée ou une distance de propagation de la lumière" },
  longueur: { libelle: "Lumière blanche, colorée, longueur d'onde", partie: "Cours", titre: "3. Lumière blanche, lumière colorée, longueur d'onde" },
  dispersion: { libelle: "Dispersion par un prisme ou un réseau", partie: "Cours", titre: "4. Dispersion de la lumière par un prisme ou un réseau" },
  continu: { libelle: "Spectres continus d'origine thermique", partie: "Cours", titre: "5. Spectres continus d'origine thermique" },
  raies: { libelle: "Spectres de raies, identifier un élément", partie: "Fiches méthodes", titre: "Identifier un élément à partir d'un spectre de raies" },
  etalonner: { libelle: "Étalonner un spectre", partie: "Fiches méthodes", titre: "Étalonner un spectre pour mesurer une longueur d'onde" },
};
const c = C_LUMIERE;
const DC = "c = 3{,}00 \\times 10^{8}\\ \\mathrm{m\\cdot s^{-1}}";
// Raies (nm)
const ELEMENTS = { hydrogène: [434, 486, 656], sodium: [589, 589.6], mercure: [405, 436, 546, 577, 579], hélium: [447, 471, 492, 502, 588, 668], lithium: [460, 610, 671] };
const couleur = (l) => (l < 450 ? "violet" : l < 500 ? "bleu" : l < 570 ? "vert" : l < 590 ? "jaune" : l < 620 ? "orange" : "rouge");

const automatismes = [
  () => {
    const [nom, d] = choix([["la Lune", 3.84e8], ["le Soleil", 1.50e11], ["Mars (au plus près)", 5.6e10], ["l'orbite géostationnaire", 3.6e7]]);
    return { texte: `Durée mise par la lumière pour venir ${nom.startsWith("le ") ? "du " + nom.slice(3) : "de " + nom} jusqu'à la Terre ($d = ${sci(d, 3, true)}\\ \\mathrm{m}$, $${DC}$) ?`, reponse: res(d / c, U.s), competence: "vitesse", correction: `$\\Delta t = \\dfrac{d}{c} = \\dfrac{${sci(d, 3, true)}}{3{,}00 \\times 10^8} = ${sci(d / c, 3)}\\ \\mathrm{s}$.` };
  },
  () => {
    const t = entier(1, 60) / 10 * 10 ** entier(-6, -3);
    return { texte: `Distance parcourue par la lumière dans le vide en $${sci(t, 2, true)}\\ \\mathrm{s}$ ? ($${DC}$)`, reponse: res(c * t, U.m), competence: "vitesse", correction: `$d = c\\,\\Delta t = 3{,}00 \\times 10^8 \\times ${sci(t, 2, true)} = ${sci(c * t, 3)}\\ \\mathrm{m}$.` };
  },
  () => {
    const n = choix([1, 4.2, 8.6, 25, 100, 2.5e6]);
    return { texte: `Une année-lumière vaut $9{,}47 \\times 10^{15}\\ \\mathrm{m}$. Distance en mètres d'un astre situé à $${sci(n, 2)}$ année(s)-lumière ?`, reponse: res(n * 9.47e15, U.m), competence: "vitesse", correction: `$d = ${sci(n, 2)} \\times 9{,}47 \\times 10^{15} = ${sci(n * 9.47e15, 3, true)}\\ \\mathrm{m}$.` };
  },
  () => {
    const l = entier(40, 75) * 10;
    const co = couleur(l);
    return { texte: `Une radiation monochromatique a une longueur d'onde $\\lambda = ${l}\\ \\mathrm{nm}$ dans le vide. Sa couleur ?`, reponse: qcmMelange(co, ...["violet", "bleu", "vert", "jaune", "orange", "rouge"].filter((x) => x !== co).sort(() => Math.random() - 0.5).slice(0, 2)), competence: "longueur", correction: "Domaine visible : du violet ($400\\ \\mathrm{nm}$) au rouge ($800\\ \\mathrm{nm}$) en passant par bleu, vert, jaune, orange." };
  },
  () => {
    const l = choix([150, 250, 350, 500, 650, 900, 1500, 10000]);
    const d = l < 400 ? "ultraviolet" : l > 800 ? "infrarouge" : "visible";
    return { texte: `Une radiation de longueur d'onde $${sci(l, 3)}\\ \\mathrm{nm}$ appartient au domaine :`, reponse: qcmMelange(d, ...["ultraviolet", "visible", "infrarouge"].filter((x) => x !== d)), competence: "longueur", correction: "Visible : de $400$ à $800\\ \\mathrm{nm}$ ; en dessous, UV ; au-dessus, IR." };
  },
  () => {
    const l = entier(400, 750);
    return { texte: `Convertir $\\lambda = ${l}\\ \\mathrm{nm}$ en mètres.`, reponse: res(l * 1e-9, U.m), competence: "longueur", correction: `$1\\ \\mathrm{nm} = 10^{-9}\\ \\mathrm{m}$ : $\\lambda = ${sci(l * 1e-9, 3, true)}\\ \\mathrm{m}$.` };
  },
  () => {
    const [el, raies] = choix(Object.entries(ELEMENTS));
    const l = choix(raies);
    return { texte: `Un spectre présente une raie à $${sci(l, 4)}\\ \\mathrm{nm}$. Raies connues (nm) : ${Object.entries(ELEMENTS).filter(([e]) => e !== el).slice(0, 3).map(([e, r]) => `${e} : ${r.map((x) => sci(x, 4).replace("{,}", ",")).join(" ; ")}`).join(" · ")} · ${el} : ${raies.map((x) => sci(x, 4).replace("{,}", ",")).join(" ; ")}. Élément probable :`, reponse: qcmMelange(el, ...Object.keys(ELEMENTS).filter((e) => e !== el && !ELEMENTS[e].includes(l)).slice(0, 3)), competence: "raies", correction: `La raie à $${sci(l, 4)}\\ \\mathrm{nm}$ appartient au spectre ${el === "hydrogène" || el === "hélium" ? "de l'" : "du "}${el}.` };
  },
  () => {
    const [t, b, k] = choix([
      ["Le spectre de la lumière émise par un corps chaud est :", ["continu", "de raies", "vide"], "continu"],
      ["Quand la température d'un corps chaud augmente, son spectre s'enrichit en radiations :", ["bleues et violettes", "rouges uniquement", "infrarouges uniquement"], "continu"],
      ["Un gaz sous faible pression excité par une décharge électrique émet un spectre :", ["de raies", "continu", "blanc"], "raies"],
      ["Le spectre de raies d'un élément :", ["lui est caractéristique", "est le même pour tous les éléments", "dépend de la lampe utilisée"], "raies"],
      ["Un prisme dévie le plus :", ["le violet", "le rouge", "le vert"], "dispersion"],
      ["La lumière blanche est :", ["polychromatique", "monochromatique", "invisible"], "longueur"],
      ["La lumière d'un laser est :", ["monochromatique", "polychromatique", "blanche"], "longueur"],
      ["La lumière se propage en ligne droite :", ["dans un milieu transparent et homogène", "dans tous les milieux", "uniquement dans le vide"], "propagation"],
      ["Comparée à la vitesse du son dans l'air, la vitesse de la lumière est environ :", ["un million de fois plus grande", "dix fois plus grande", "identique"], "vitesse"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: k, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, k, ex] = choix([
      ["Un spectre continu d'origine thermique dépend de la température du corps.", true, "continu", "Vrai : plus il est chaud, plus il s'étend vers le violet."],
      ["Le spectre d'une lampe à vapeur de sodium est continu.", false, "raies", "Faux : c'est un spectre de raies (doublet jaune vers $589\\ \\mathrm{nm}$)."],
      ["La dispersion de la lumière blanche par un prisme montre qu'elle contient plusieurs radiations.", true, "dispersion", "Vrai : chaque radiation est déviée différemment."],
      ["La vitesse de la lumière dans l'air est quasiment la même que dans le vide.", true, "vitesse", "Vrai : environ $3{,}00 \\times 10^8\\ \\mathrm{m\\cdot s^{-1}}$."],
      ["Une étoile rouge est plus chaude qu'une étoile bleue.", false, "continu", "Faux : une étoile bleue est plus chaude."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: k, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const d = 1.50e11;
    return {
      titre: "La lumière du Soleil",
      enonce: `La distance Terre-Soleil vaut $1{,}50 \\times 10^{11}\\ \\mathrm{m}$ ; $${DC}$.`,
      questions: [
        { texte: "Durée du trajet de la lumière, en secondes :", reponse: res(d / c, U.s), competence: "vitesse", correction: `$\\Delta t = \\dfrac{1{,}50 \\times 10^{11}}{3{,}00 \\times 10^8} = ${sci(d / c, 3)}\\ \\mathrm{s}$.` },
        { texte: "Cette durée en minutes :", reponse: res(d / c / 60, U.min), competence: "vitesse", correction: `$\\dfrac{${sci(d / c, 3)}}{60} = ${sci(d / c / 60, 3)}\\ \\mathrm{min}$ : on voit le Soleil tel qu'il était il y a environ 8 minutes.` },
        { texte: "Le spectre de la lumière solaire est :", reponse: qcmMelange("continu, d'origine thermique (avec des raies sombres)", "un spectre de raies d'émission", "monochromatique"), competence: "continu", correction: "La surface chaude du Soleil émet un spectre continu." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const n = choix([4.24, 8.6, 25, 640]), nom = { 4.24: "Proxima du Centaure", 8.6: "Sirius", 25: "Véga", 640: "Bételgeuse" }[n];
    return {
      titre: "L'année-lumière",
      enonce: `Une année-lumière (a.l.) est la distance parcourue par la lumière dans le vide en une année ($3{,}16 \\times 10^7\\ \\mathrm{s}$). $${DC}$. L'étoile ${nom} est à $${sci(n, 3)}\\ \\text{a.l.}$`,
      questions: [
        { texte: "Valeur d'une année-lumière en mètres :", reponse: res(c * 3.16e7, U.m), competence: "vitesse", correction: `$1\\ \\text{a.l.} = 3{,}00 \\times 10^8 \\times 3{,}16 \\times 10^7 = ${sci(c * 3.16e7, 3, true)}\\ \\mathrm{m}$.` },
        { texte: `Distance de ${nom} en mètres :`, reponse: res(n * c * 3.16e7, U.m), competence: "vitesse", correction: `$${sci(n, 3)} \\times ${sci(c * 3.16e7, 3, true)} = ${sci(n * c * 3.16e7, 3, true)}\\ \\mathrm{m}$.` },
        { texte: "La lumière que l'on reçoit aujourd'hui a été émise il y a :", reponse: qcmMelange(`${String(n).replace(".", ",")} ans`, `${String(n).replace(".", ",")} jours`, "quelques secondes"), competence: "vitesse", correction: `Distance de ${String(n).replace(".", ",")} a.l. : la lumière a voyagé ${String(n).replace(".", ",")} ans. On voit l'étoile dans le passé.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const [el, raies] = choix(Object.entries(ELEMENTS).filter(([, r]) => r.length >= 3));
    return {
      titre: "Identifier un gaz",
      enonce: `Une lampe contenant un gaz inconnu donne un spectre de raies : ${raies.map((x) => `$${sci(x, 3)}\\ \\mathrm{nm}$`).join(", ")}. Références (nm) : hydrogène 434, 486, 656 ; mercure 405, 436, 546, 577, 579 ; hélium 447, 471, 492, 502, 588, 668 ; lithium 460, 610, 671.`,
      questions: [
        { texte: "Type de spectre :", reponse: qcmMelange("spectre de raies d'émission", "spectre continu", "spectre d'absorption"), competence: "raies", correction: "Raies colorées isolées sur fond noir : spectre de raies d'émission." },
        { texte: "Le gaz est :", reponse: qcmMelange(el, ...["hydrogène", "mercure", "hélium", "lithium"].filter((x) => x !== el)), competence: "raies", correction: `Toutes les raies coïncident avec celles ${el === "hydrogène" || el === "hélium" ? "de l'" : "du "}${el}.` },
        { texte: `Couleur de la raie à $${sci(raies[raies.length - 1], 3)}\\ \\mathrm{nm}$ :`, reponse: qcmMelange(couleur(raies[raies.length - 1]), ...["violet", "bleu", "vert", "rouge"].filter((x) => x !== couleur(raies[raies.length - 1])).slice(0, 2)), competence: "longueur", correction: `$${sci(raies[raies.length - 1], 3)}\\ \\mathrm{nm}$ : ${couleur(raies[raies.length - 1])}.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const x1 = entier(10, 20) / 10, x2 = x1 + entier(50, 80) / 10, l1 = 436, l2 = 577;
    const a = (l2 - l1) / (x2 - x1), xm = x1 + entier(5, Math.round((x2 - x1) * 10) - 5) / 10, lm = l1 + a * (xm - x1);
    return {
      titre: "Étalonner un spectre",
      enonce: `Sur la photo d'un spectre, deux raies connues du mercure ($436\\ \\mathrm{nm}$ et $577\\ \\mathrm{nm}$) sont à $${sci(x1, 2)}\\ \\mathrm{cm}$ et $${sci(x2, 3)}\\ \\mathrm{cm}$ du bord gauche. On suppose que la longueur d'onde varie proportionnellement à la position. Une raie inconnue se trouve à $${sci(xm, 3)}\\ \\mathrm{cm}$.`,
      questions: [
        { texte: "Écart de longueur d'onde par centimètre ($\\mathrm{nm\\cdot cm^{-1}}$) :", reponse: res(a, "\\mathrm{nm\\cdot cm^{-1}}"), competence: "etalonner", correction: `$\\dfrac{577 - 436}{${sci(x2, 3)} - ${sci(x1, 2)}} = ${sci(a, 3)}\\ \\mathrm{nm\\cdot cm^{-1}}$.` },
        { texte: "Longueur d'onde de la raie inconnue (nm) :", reponse: res(lm, U.nm), competence: "etalonner", correction: `$\\lambda = 436 + ${sci(a, 3)} \\times (${sci(xm, 3)} - ${sci(x1, 2)}) = ${sci(lm, 3)}\\ \\mathrm{nm}$.` },
        { texte: "Couleur de cette raie :", reponse: qcmMelange(couleur(lm), ...["violet", "bleu", "vert", "jaune"].filter((x) => x !== couleur(lm)).slice(0, 2)), competence: "longueur", correction: `$${sci(lm, 3)}\\ \\mathrm{nm}$ : ${couleur(lm)}.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const d = entier(10, 50) / 10 * 1e3, t = 2 * d / c;
    return {
      titre: "Télémètre laser",
      enonce: `Un télémètre envoie une impulsion laser ($\\lambda = 650\\ \\mathrm{nm}$) sur une cible ; la lumière réfléchie revient au bout de $${sci(t, 3, true)}\\ \\mathrm{s}$. $${DC}$.`,
      questions: [
        { texte: "Distance parcourue par la lumière (aller-retour) :", reponse: res(c * t, U.m), competence: "vitesse", correction: `$c\\Delta t = ${sci(c * t, 3)}\\ \\mathrm{m}$.` },
        { texte: "Distance de la cible :", reponse: res(d, U.m), competence: "vitesse", correction: `La moitié : $${sci(d, 3)}\\ \\mathrm{m}$.` },
        { texte: "La lumière du laser est :", reponse: qcmMelange("monochromatique rouge", "polychromatique", "monochromatique verte"), competence: "longueur", correction: "Une seule radiation, à $650\\ \\mathrm{nm}$ : rouge." },
        { texte: "Pourquoi n'utilise-t-on pas le son pour une cible à plusieurs kilomètres ?", reponse: qcmMelange("le son s'atténue et s'étale beaucoup plus que le faisceau laser", "le son ne se propage pas dans l'air", "le son est plus rapide"), competence: "propagation", correction: "Le faisceau laser reste étroit et se propage en ligne droite ; le son se disperse dans toutes les directions." },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
