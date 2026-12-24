// Banque d'exercices interactifs : physique-chimie 5e, Actions et interactions.
import { choix, melanger, qcmMelange } from "../outils.js";
import { ent, cours, fiche, q, exo, qcms, vfs, tri, touchesCollege } from "../college.js";

const competences = {
  decrire: fiche("Décrire une action", "Décrire une action"),
  effets: cours("Les effets d'une action", "2. Les effets d'une action"),
  contact: cours("Actions de contact et actions à distance", "3. Actions de contact et actions à distance"),
  interaction: cours("L'interaction", "4. L'interaction"),
  diagramme: fiche("Construire un diagramme objet-interactions", "Construire un diagramme objet-interactions"),
  equilibre: fiche("Expliquer un équilibre", "Expliquer un équilibre"),
};
// [phrase, acteur, receveur, contact ?]
const ACTIONS = [["Le marteau frappe le clou.", "le marteau", "le clou", true], ["Le vent pousse la voile.", "le vent", "la voile", true], ["La Terre attire la pomme.", "la Terre", "la pomme", false], ["L'aimant attire la bille de fer posée plus loin.", "l'aimant", "la bille", false], ["Le pied frappe le ballon.", "le pied", "le ballon", true], ["La corde tire la luge.", "la corde", "la luge", true], ["La Terre attire la Lune.", "la Terre", "la Lune", false]];
// [objet étudié, objets en contact]
const OBJETS = [["un livre posé sur une table", ["la table"]], ["un lustre suspendu au plafond par une chaîne", ["la chaîne"]], ["un poisson dans l'eau", ["l'eau"]], ["une luge tirée par une corde sur la neige", ["la corde", "la neige"]], ["un ballon posé au sol et frappé par un pied", ["le sol", "le pied"]], ["un tableau accroché à un clou et appuyé contre un mur", ["le clou", "le mur"]]];
const FAUX = ["la Lune", "le Soleil"];
const genre = (c) => (c ? "de contact" : "à distance");

const automatismes = [
  () => { const [p, a, r, c] = choix(ACTIONS); return q(`${p} Cette action est :`, qcmMelange(genre(c), genre(!c)), "contact", c ? "Les deux objets se touchent." : "Les deux objets n'ont pas besoin de se toucher."); },
  () => { const [p, a, r] = choix(ACTIONS), t = choix([true, false]); return q(`${p} ${t ? "L'acteur" : "Le receveur"} est :`, qcmMelange(t ? a : r, t ? r : a), "decrire", "L'acteur agit, le receveur subit l'action."); },
  tri("effets", (x) => `${x} L'effet principal est :`, { "une déformation": ["On écrase une canette.", "On étire un élastique.", "On presse une éponge."], "une mise en mouvement": ["On lance une balle.", "On pousse un chariot arrêté."], "un arrêt du mouvement": ["Un gardien bloque le ballon.", "Un cycliste freine jusqu'à l'arrêt."], "un maintien en équilibre": ["Un crochet tient un manteau.", "Une étagère porte un vase."] }),
  () => { const [o, l] = choix(OBJETS); return q(`On étudie ${o}. On néglige l'air. Combien d'interactions de contact y a-t-il ?`, ent(l.length), "diagramme", `L'objet touche : ${l.join(" et ")}.`); },
  () => { const [o] = choix(OBJETS); return q(`On étudie ${o}. Quel objet est en interaction à distance avec lui ?`, qcmMelange("la Terre", "aucun", "l'air"), "diagramme", "La Terre attire tous les objets proches de sa surface."); },
  qcms("diagramme", [
    ["Dans un diagramme objet-interactions, une interaction de contact se trace :", "Les pointillés sont réservés aux interactions à distance.", "en trait plein", "en pointillés", "avec un rectangle"],
    ["Dans un diagramme objet-interactions, une interaction à distance se trace :", "Le trait plein est réservé au contact.", "en pointillés", "en trait plein", "avec un rectangle"],
  ]),
  qcms("interaction", [
    ["Un nageur pousse le mur avec ses pieds. Le mur :", "C'est ce qui fait avancer le nageur.", "pousse aussi le nageur", "n'agit pas sur le nageur", "attire le nageur"],
    ["Un aimant attire un clou. Le clou :", "C'est une interaction.", "attire aussi l'aimant", "repousse l'aimant", "n'agit pas sur l'aimant"],
    ["Deux patineurs immobiles se poussent avec les mains. Ils partent :", "Chacun agit sur l'autre.", "dans des sens opposés", "dans le même sens", "nulle part"],
  ]),
  qcms("contact", [
    ["L'attraction de la Terre sur les objets s'appelle :", "Elle s'exerce à distance.", "la pesanteur", "la vitesse", "l'équilibre"],
    ["L'action du vent sur une voile est :", "Elle s'exerce sur toute la surface.", "répartie", "localisée en un point", "à distance"],
    ["L'action d'un doigt sur une touche de piano est :", "Elle s'exerce en un petit endroit.", "localisée", "répartie", "à distance"],
  ]),
  vfs("equilibre", [
    ["Un livre immobile sur une table ne subit aucune action.", false, "la Terre et la table agissent sur lui, mais ces actions se compensent."],
    ["Sur un objet suspendu immobile, les actions du fil et de la Terre se compensent.", true, "le fil le retient vers le haut, la Terre l'attire vers le bas."],
  ]),
  vfs("interaction", [
    ["Quand A agit sur B, B agit aussi sur A.", true, "c'est une interaction."],
    ["Une action à distance n'existe pas dans le vide.", false, "la Terre attire la Lune à travers le vide."],
  ]),
];

const exercices = [
  exo(1, () => { const [p, a, r, c] = choix(ACTIONS); return {
    titre: "Décrire une action",
    enonce: p,
    questions: [
      q("L'acteur est :", qcmMelange(a, r), "decrire", "C'est l'objet qui agit."),
      q("Le receveur est :", qcmMelange(r, a), "decrire", "C'est l'objet qui subit l'action."),
      q("Cette action est :", qcmMelange(genre(c), genre(!c)), "contact", c ? "Les objets se touchent." : "Les objets n'ont pas besoin de se toucher."),
    ] }; }),
  exo(2, () => { const [o, l] = choix(OBJETS); return {
    titre: "Compléter un diagramme",
    enonce: `On construit le diagramme objet-interactions de l'objet suivant : ${o}. On néglige l'air.`,
    questions: [
      q("Un objet en contact avec lui est :", qcmMelange(l[0], ...melanger(FAUX)), "diagramme", `Il touche : ${l.join(" et ")}.`),
      q("L'objet en interaction à distance avec lui est :", qcmMelange("la Terre", l[0]), "diagramme", "La Terre l'attire à distance."),
      q("Nombre total d'interactions dans le diagramme :", ent(l.length + 1), "diagramme", `Contact : ${l.join(" et ")}. À distance : la Terre.`),
    ] }; }),
  exo(3, () => { const [qui, quoi] = choix([["Zoé, sur une planche à roulettes,", "un mur"], ["Un patineur, sur la glace,", "la barrière"], ["Un nageur, dans l'eau,", "le bord du bassin"]]); return {
    titre: "Pousser pour partir",
    enonce: `${qui} pousse ${quoi} avec ses mains et part dans l'autre sens.`,
    questions: [
      q("L'action qui crée ce mouvement est exercée par :", qcmMelange(quoi, "la Terre", "l'air"), "interaction", "Cet objet pousse en retour."),
      q("Cette action est :", qcmMelange("de contact", "à distance"), "contact", "Les mains touchent l'obstacle."),
      q("Cette situation où chacun agit sur l'autre est :", qcmMelange("une interaction", "un équilibre", "une déformation"), "interaction", "Si A agit sur B, alors B agit sur A."),
    ] }; }),
  exo(4, () => ({
    titre: "L'aimant qui flotte",
    enonce: "Deux aimants en anneau sont enfilés sur une tige verticale. L'aimant du haut reste immobile, sans toucher celui du bas.",
    questions: [
      q("La Terre attire l'aimant du haut :", qcmMelange("vers le bas", "vers le haut"), "contact", "La pesanteur agit vers le bas."),
      q("L'aimant du bas agit sur celui du haut :", qcmMelange("vers le haut, à distance", "vers le bas, à distance", "vers le haut, par contact"), "contact", "Les aimants se repoussent sans se toucher."),
      q("L'aimant du haut est immobile car :", qcmMelange("les deux actions se compensent", "aucune action ne s'exerce", "la Terre ne l'attire plus"), "equilibre", "Une action vers le bas et une action vers le haut se compensent."),
      q("On retourne l'aimant du haut. Les deux aimants :", qcmMelange("s'attirent et se collent", "se repoussent encore", "n'agissent plus"), "interaction", "En retournant l'un d'eux, la répulsion devient une attraction."),
    ] })),
  exo(5, () => { const lune = choix([true, false]); return {
    titre: "Le saut en parachute",
    enonce: "Une parachutiste descend, parachute ouvert, puis se pose. On étudie l'ensemble formé par la parachutiste et son parachute.",
    questions: [
      q("L'action qui la fait descendre est celle de :", qcmMelange("la Terre", "l'air", "l'avion"), "decrire", "C'est la pesanteur, une action à distance."),
      q("L'action de l'air sur la toile est :", qcmMelange("de contact et répartie", "de contact et localisée", "à distance"), "contact", "L'air touche toute la surface de la toile."),
      q("Nombre d'interactions pendant la descente :", ent(2), "diagramme", "La Terre (à distance) et l'air (contact)."),
      q("Une fois posée, nombre d'interactions en comptant l'air :", ent(3), "diagramme", "La Terre, l'air et le sol."),
      lune
        ? q("Sur la Lune, un parachute serait :", qcmMelange("inutile, car il n'y a pas d'air", "plus efficace", "aussi efficace"), "effets", "Sans air, rien ne freine la chute.")
        : q("À l'ouverture du parachute, l'effet de l'air est :", qcmMelange("une diminution de la vitesse", "une augmentation de la vitesse", "aucun effet"), "effets", "L'air freine la toile."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
