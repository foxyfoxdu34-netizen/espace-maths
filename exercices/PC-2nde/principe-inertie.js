// Banque d'exercices interactifs : physique-chimie Seconde, Principe d'inertie.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, touchesPhysique } from "../physique.js";

const competences = {
  point: { libelle: "Point matériel et bilan des forces", partie: "Cours", titre: "1. Modèle du point matériel et bilan des forces" },
  inertie: { libelle: "Énoncé du principe d'inertie", partie: "Cours", titre: "2. Le principe d'inertie" },
  forces: { libelle: "Déduire les forces du mouvement", partie: "Fiches méthodes", titre: "Déduire les forces du mouvement" },
  mouvement: { libelle: "Prévoir le mouvement à partir des forces", partie: "Fiches méthodes", titre: "Prévoir le mouvement à partir des forces" },
  variation: { libelle: "Variation du vecteur vitesse et somme des forces", partie: "Cours", titre: "4. Contraposée : forces et variation de la vitesse" },
  chute: { libelle: "Chute libre à une dimension", partie: "Cours", titre: "5. La chute libre à une dimension" },
  idees: { libelle: "Idées fausses à éviter", partie: "Cours", titre: "6. Idées fausses à éviter" },
};
const g = 9.81;
const DG = "g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}";

const automatismes = [
  () => {
    const [t, b, c] = choix([
      ["Un système immobile ou en mouvement rectiligne uniforme est soumis à des forces qui :", ["se compensent", "ne se compensent pas", "sont toutes nulles forcément"], "inertie"],
      ["Si les forces qui s'exercent sur un système ne se compensent pas, son vecteur vitesse :", ["varie", "reste constant", "est nul"], "variation"],
      ["Un palet glisse sur une glace parfaitement lisse et horizontale. Son mouvement est :", ["rectiligne uniforme", "ralenti", "accéléré"], "mouvement"],
      ["Un parachutiste descend à vitesse constante en ligne droite. Les forces sur lui :", ["se compensent", "ne se compensent pas", "sont nulles"], "forces"],
      ["Une voiture freine en ligne droite. La somme des forces qui s'exercent sur elle est :", ["non nulle, opposée au mouvement", "nulle", "dans le sens du mouvement"], "variation"],
      ["Un objet en chute libre est soumis :", ["uniquement à son poids", "à son poids et à l'action de l'air", "à aucune force"], "chute"],
      ["Lors d'une chute libre verticale sans vitesse initiale, la vitesse :", ["augmente régulièrement", "reste constante", "diminue"], "chute"],
      ["Un objet lancé verticalement vers le haut (chute libre) : pendant la montée, sa vitesse :", ["diminue", "augmente", "reste constante"], "chute"],
      ["Un satellite en orbite circulaire uniforme est soumis à des forces qui :", ["ne se compensent pas (sa direction change)", "se compensent", "sont nulles"], "variation"],
      ["La variation $\\Delta\\vec{v}$ du vecteur vitesse a même direction et même sens que :", ["la somme des forces", "le poids seul", "le vecteur vitesse"], "variation"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const t = entier(1, 50) / 10;
    return { texte: `Un objet est lâché sans vitesse initiale et chute librement ($${DG}$). Sa vitesse au bout de $${sci(t, 2)}\\ \\mathrm{s}$ ?`, reponse: res(g * t, U.ms1), competence: "chute", correction: `En chute libre, la vitesse augmente de $9{,}81\\ \\mathrm{m\\cdot s^{-1}}$ chaque seconde : $v = gt = ${sci(g * t, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const dt = choix([0.04, 0.05, 0.1, 0.2]);
    return { texte: `En chute libre verticale ($${DG}$), de combien la vitesse augmente-t-elle entre deux images séparées de $${sci(dt, 2)}\\ \\mathrm{s}$ ?`, reponse: res(g * dt, U.ms1), competence: "chute", correction: `$\\Delta v = g\\,\\Delta t = 9{,}81 \\times ${sci(dt, 2)} = ${sci(g * dt, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const v0 = entier(2, 25);
    return { texte: `Une balle est lancée verticalement vers le haut à $${v0}\\ \\mathrm{m\\cdot s^{-1}}$ (chute libre, $${DG}$). Durée de la montée ?`, reponse: res(v0 / g, U.s), competence: "chute", correction: `La vitesse diminue de $9{,}81\\ \\mathrm{m\\cdot s^{-1}}$ par seconde jusqu'à s'annuler : $\\Delta t = \\dfrac{${v0}}{9{,}81} = ${sci(v0 / g, 3)}\\ \\mathrm{s}$.` };
  },
  () => {
    const m = entier(1, 200) / 10;
    return { texte: `Un objet de $${sci(m, 2)}\\ \\mathrm{kg}$ est posé immobile sur une table horizontale ($${DG}$). Valeur de la force exercée par la table ?`, reponse: res(m * g, U.N), competence: "forces", correction: `Immobile : les forces se compensent, donc $R = P = mg = ${sci(m * g, 3)}\\ \\mathrm{N}$, verticale vers le haut.` };
  },
  () => {
    const F = entier(50, 800);
    return { texte: `Une caisse est tirée horizontalement à vitesse constante en ligne droite avec une force de $${F}\\ \\mathrm{N}$. Valeur de la force de frottement du sol ?`, reponse: res(F, U.N), competence: "forces", correction: `Mouvement rectiligne uniforme : les forces se compensent ; horizontalement, $f = F = ${F}\\ \\mathrm{N}$ (sens opposé).` };
  },
  () => {
    const [t, v, c, ex] = choix([
      ["Un objet en mouvement est forcément soumis à une force dans le sens de son mouvement.", false, "idees", "Faux : un mouvement rectiligne uniforme peut exister avec des forces qui se compensent."],
      ["Si aucune force ne s'exerce sur un système, il peut être en mouvement.", true, "inertie", "Vrai : il est alors en mouvement rectiligne uniforme (ou immobile)."],
      ["Un objet lourd tombe plus vite qu'un objet léger en chute libre.", false, "idees", "Faux : en chute libre, tous les objets ont le même mouvement, quelle que soit leur masse."],
      ["Le principe d'inertie s'applique dans le référentiel terrestre pour des mouvements de courte durée.", true, "point", "Vrai : on le considère alors comme galiléen."],
      ["Un système modélisé par un point matériel est caractérisé par sa masse.", true, "point", "Vrai : toute la masse est concentrée au point."],
      ["Une balle lancée vers le haut continue de monter parce qu'une force la pousse vers le haut.", false, "idees", "Faux : seul le poids (vers le bas) s'exerce ; il ralentit la balle."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: ex };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const m = entier(60, 100), v = entier(4, 8);
    return {
      titre: "Le parachutiste",
      enonce: `Un parachutiste équipé, de masse $${m}\\ \\mathrm{kg}$, descend verticalement à la vitesse constante de $${v}\\ \\mathrm{m\\cdot s^{-1}}$ ($${DG}$).`,
      questions: [
        { texte: "Nature du mouvement :", reponse: qcmMelange("rectiligne uniforme", "rectiligne accéléré", "rectiligne ralenti"), competence: "mouvement", correction: "Trajectoire droite, vitesse constante." },
        { texte: "Les forces qui s'exercent sur lui :", reponse: qcmMelange("se compensent", "ne se compensent pas"), competence: "forces", correction: "Principe d'inertie : mouvement rectiligne uniforme, donc forces qui se compensent." },
        { texte: "Valeur de la force exercée par l'air (parachute) :", reponse: res(m * g, U.N), competence: "forces", correction: `Elle compense le poids : $F = mg = ${sci(m * g, 3)}\\ \\mathrm{N}$, vers le haut.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const dt = choix([0.04, 0.05, 0.1]), n = entier(3, 6);
    return {
      titre: "Chronophotographie d'une chute",
      enonce: `On filme une bille lâchée sans vitesse initiale ; elle est en chute libre ($${DG}$). Les images sont prises toutes les $${sci(dt, 2)}\\ \\mathrm{s}$.`,
      questions: [
        { texte: `Vitesse de la bille sur l'image n°${n} (l'image n°0 est prise au lâcher) :`, reponse: res(g * n * dt, U.ms1), competence: "chute", correction: `$t = ${n} \\times ${sci(dt, 2)} = ${sci(n * dt, 2)}\\ \\mathrm{s}$ et $v = gt = ${sci(g * n * dt, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Variation de vitesse entre deux images consécutives :", reponse: res(g * dt, U.ms1), competence: "variation", correction: `$\\Delta v = g\\Delta t = ${sci(g * dt, 3)}\\ \\mathrm{m\\cdot s^{-1}}$, toujours la même.` },
        { texte: "$\\Delta\\vec{v}$ est orienté :", reponse: qcmMelange("verticalement vers le bas, comme le poids", "verticalement vers le haut", "horizontalement"), competence: "variation", correction: "$\\Delta\\vec{v}$ a le sens de la somme des forces, ici le poids." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const v0 = entier(5, 20);
    return {
      titre: "Lancer vertical",
      enonce: `On lance une balle verticalement vers le haut à $${v0}\\ \\mathrm{m\\cdot s^{-1}}$. On néglige l'action de l'air ($${DG}$).`,
      questions: [
        { texte: "Force(s) qui s'exerce(nt) sur la balle pendant la montée :", reponse: qcmMelange("le poids seul", "le poids et une force vers le haut", "aucune force"), competence: "chute", correction: "Une fois lâchée, rien ne pousse la balle vers le haut : seul le poids s'exerce." },
        { texte: "Vitesse après $0{,}50\\ \\mathrm{s}$ :", reponse: res(Math.abs(v0 - g * 0.5), U.ms1), competence: "chute", correction: `$v = ${v0} - 9{,}81 \\times 0{,}50 = ${sci(v0 - g * 0.5, 3)}\\ \\mathrm{m\\cdot s^{-1}}$${v0 - g * 0.5 < 0 ? " : la balle redescend déjà (valeur de la vitesse " + sci(Math.abs(v0 - g * 0.5), 3) + ")" : ""}.` },
        { texte: "Durée de la montée :", reponse: res(v0 / g, U.s), competence: "chute", correction: `$\\Delta t = \\dfrac{${v0}}{9{,}81} = ${sci(v0 / g, 3)}\\ \\mathrm{s}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const m = entier(800, 1500), F = entier(200, 600), cas = choix(["uniforme", "accéléré", "ralenti"]);
    const f = cas === "uniforme" ? F : cas === "accéléré" ? F - entier(50, 150) : F + entier(50, 150);
    return {
      titre: "Voiture sur route horizontale",
      enonce: `Une voiture de $${m}\\ \\mathrm{kg}$ roule en ligne droite sur une route horizontale. La force motrice vaut $${F}\\ \\mathrm{N}$ et les frottements (air + sol) $${f}\\ \\mathrm{N}$ ($${DG}$).`,
      questions: [
        { texte: "Valeur de l'action verticale de la route :", reponse: res(m * g, U.N), competence: "forces", correction: `Verticalement, rien ne change : $R = mg = ${sci(m * g, 3)}\\ \\mathrm{N}$.` },
        { texte: "Valeur de la somme des forces horizontales :", reponse: res(Math.abs(F - f), U.N, { abs: 0.5 }), competence: "variation", correction: `$|${F} - ${f}| = ${Math.abs(F - f)}\\ \\mathrm{N}$.` },
        { texte: "Mouvement de la voiture :", reponse: qcmMelange(...{ uniforme: ["rectiligne uniforme", "accéléré", "ralenti"], accéléré: ["accéléré", "rectiligne uniforme", "ralenti"], ralenti: ["ralenti", "rectiligne uniforme", "accéléré"] }[cas]), competence: "mouvement", correction: cas === "uniforme" ? "Les forces se compensent : vitesse constante." : cas === "accéléré" ? "La somme des forces est dans le sens du mouvement : la vitesse augmente." : "La somme des forces est opposée au mouvement : la vitesse diminue." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const m = entier(2, 20) / 10;
    return {
      titre: "Une bille sur un plan puis dans le vide",
      enonce: `Une bille de $${sci(m, 2)}\\ \\mathrm{kg}$ roule sur une table horizontale sans frottement, puis quitte la table ($${DG}$).`,
      questions: [
        { texte: "Sur la table, valeur de la force exercée par la table :", reponse: res(m * g, U.N), competence: "forces", correction: `Elle compense le poids : $${sci(m * g, 3)}\\ \\mathrm{N}$.` },
        { texte: "Sur la table, le mouvement de la bille est :", reponse: qcmMelange("rectiligne uniforme", "accéléré", "ralenti"), competence: "mouvement", correction: "Forces qui se compensent : mouvement rectiligne uniforme (principe d'inertie)." },
        { texte: "Après avoir quitté la table, la vitesse horizontale :", reponse: qcmMelange("reste constante", "augmente", "diminue"), competence: "variation", correction: "Le poids est vertical : il ne modifie que la composante verticale de la vitesse." },
        { texte: "Valeur de la somme des forces après la table :", reponse: res(m * g, U.N), competence: "chute", correction: `Seul le poids : $${sci(m * g, 3)}\\ \\mathrm{N}$, vers le bas.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
