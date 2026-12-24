// Banque d'exercices interactifs : physique-chimie 4e, Interactions et forces.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  actions: cours("Les actions mécaniques", "1. Les actions mécaniques"),
  contact: cours("Actions de contact et actions à distance", "2. Actions de contact et actions à distance"),
  inventaire: fiche("Faire l'inventaire des actions sur un objet", "Faire l'inventaire des actions sur un objet"),
  interaction: cours("Interaction et diagramme", "3. Interaction et diagramme"),
  force: cours("Modéliser une action par une force", "4. Modéliser une action par une force"),
  fleche: fiche("Représenter une force par une flèche", "Représenter une force par une flèche"),
  equilibre: fiche("Utiliser l'équilibre de deux forces", "Utiliser l'équilibre de deux forces"),
};
const CONTACT = ["Un pied frappe un ballon.", "Le vent pousse une voile.", "Une corde retient un seau.", "Le sol soutient une table.", "L'eau porte un nageur."];
const DISTANCE = ["Un aimant attire un clou sans le toucher.", "La Terre attire une pomme.", "La Terre attire la Lune.", "Une règle frottée attire de petits papiers sans les toucher."];
const SENS = [["vers le haut", "vers le bas", "verticale"], ["vers le bas", "vers le haut", "verticale"], ["vers la droite", "vers la gauche", "horizontale"], ["vers la gauche", "vers la droite", "horizontale"]];

const automatismes = [
  () => { const c = choix([true, false]); return q(`${choix(c ? CONTACT : DISTANCE)} C'est une action :`, qcmMelange(c ? "de contact" : "à distance", c ? "à distance" : "de contact"), "contact", c ? "Les deux objets se touchent." : "L'action s'exerce sans que les objets aient besoin de se toucher."); },
  () => { const e = choix([5, 10, 20, 50, 100]), l = entier(2, 12) / 2; return q(`Échelle : ${v(1, U.cm)} représente ${v(e, U.N)}. Quelle est la longueur de la flèche d'une force de ${v(e * l, U.N)} ?`, rep(l, U.cm), "fleche", R`$\dfrac{${f(e * l)}}{${e}} = ${f(l)}\ \mathrm{cm}$.`); },
  () => { const e = choix([5, 10, 20, 50, 100]), l = entier(2, 12) / 2; return q(`Échelle : ${v(1, U.cm)} représente ${v(e, U.N)}. Une flèche mesure ${v(l, U.cm)}. Quelle est la valeur de la force ?`, rep(e * l, U.N), "fleche", R`$${f(l)} \times ${e} = ${f(e * l)}\ \mathrm{N}$.`); },
  () => { const P = entier(3, 80), o = choix(["Un vase posé sur une étagère", "Un cartable posé sur le sol", "Un lustre suspendu à un câble"]); return q(`${o} est immobile. Son poids est de ${v(P, U.N)}. Quelle est la valeur de l'autre force qui s'exerce sur lui ?`, rep(P, U.N), "equilibre", "L'objet est immobile : les deux forces se compensent, elles ont la même valeur."); },
  () => { const [s, o] = choix(SENS); return q(`Un objet immobile est soumis à deux forces. La première est dirigée ${s}. La seconde est dirigée :`, qcmMelange(o, s), "equilibre", "Deux forces qui se compensent ont des sens opposés."); },
  qcms("force", [
    ["L'unité de force est :", "Du nom du physicien Isaac Newton.", "le newton", "le kilogramme", "le joule"],
    ["La valeur d'une force se mesure avec :", "Il contient un ressort qui s'allonge.", "un dynamomètre", "une balance", "un voltmètre"],
    ["« Vers la gauche » indique :", "La direction serait « horizontale ».", "un sens", "une direction", "une valeur"],
    ["« Horizontale » indique :", "Le sens serait « vers la droite » ou « vers la gauche ».", "une direction", "un sens", "un point d'application"],
    ["Les quatre caractéristiques d'une force sont :", "On les retrouve toutes sur la flèche.", "point d'application, direction, sens, valeur", "masse, direction, sens, valeur", "point d'application, durée, sens, valeur"],
  ]),
  qcms("actions", [
    ["On écrase une canette. L'effet principal est :", "La canette change de forme.", "une déformation", "une mise en mouvement", "un maintien immobile"],
    ["On donne un coup de pied dans un ballon arrêté. L'effet principal est :", "Le ballon part.", "une mise en mouvement", "un maintien immobile", "aucun effet"],
    ["Un crochet tient un cadre au mur. L'effet est :", "Le cadre ne tombe pas.", "un maintien immobile", "une mise en mouvement", "une déformation du mur"],
    ["Un gardien dévie le ballon. L'effet principal est :", "Le ballon change de trajectoire.", "une modification du mouvement", "un maintien immobile", "une mise en mouvement"],
  ]),
  qcms("inventaire", [
    ["Quels objets agissent sur un livre posé sur une table ?", "La table le touche, la Terre l'attire.", "la table et la Terre", "la table seulement", "la Terre seulement"],
    ["Quels objets agissent sur un poisson immobile dans l'eau ?", "L'eau le touche, la Terre l'attire.", "l'eau et la Terre", "l'eau et l'air", "la Terre seulement"],
    ["Quels objets agissent sur une boule suspendue à un fil ? (On néglige l'air.)", "Le fil la touche, la Terre l'attire.", "le fil et la Terre", "le fil et le plafond", "le plafond et la Terre"],
  ]),
  qcms("interaction", [
    ["Dans un diagramme objet-interaction, une action à distance est représentée par :", "Le trait plein est réservé au contact.", "des pointillés", "un trait plein", "un ovale"],
    ["A exerce une action sur B. Alors :", "C'est la notion d'interaction.", "B exerce aussi une action sur A", "B n'agit pas sur A", "A et B se repoussent toujours"],
    ["Une rameuse pousse l'eau vers l'arrière avec ses rames. L'eau :", "C'est ce qui fait avancer le bateau.", "pousse les rames vers l'avant", "pousse les rames vers l'arrière", "n'agit pas sur les rames"],
  ]),
  vfs("equilibre", [
    ["Un objet immobile n'est soumis à aucune force.", false, "les forces existent mais elles se compensent."],
    ["Deux forces qui se compensent ont la même valeur.", true, "elles ont aussi la même direction et des sens opposés."],
    ["Si deux forces opposées n'ont pas la même valeur, un objet arrêté se met en mouvement.", true, "les forces ne se compensent plus."],
  ]),
];

const exercices = [
  exo(1, () => { const [s, , d] = choix(SENS), l = entier(2, 6), e = choix([10, 20, 50]); return {
    titre: "Lire une flèche",
    enonce: `Une force est représentée par une flèche ${d} de ${v(l, U.cm)}, dirigée ${s}. Échelle : ${v(1, U.cm)} représente ${v(e, U.N)}.`,
    questions: [
      q("Direction de la force :", qcmMelange(d, d === "verticale" ? "horizontale" : "verticale", s), "force", `La flèche est ${d}.`),
      q("Sens de la force :", qcmMelange(s, d), "force", "Le sens est donné par la pointe de la flèche."),
      q("Valeur de la force :", rep(l * e, U.N), "fleche", R`$${l} \times ${e} = ${l * e}\ \mathrm{N}$.`),
    ] }; }),
  exo(2, () => { const [o, sup] = choix([["Un pot de fleurs est posé sur un muret", "le muret"], ["Un lustre est suspendu à un câble", "le câble"], ["Un sac est tenu à la main", "la main"]]), P = entier(4, 30); return {
    titre: "Un objet immobile",
    enonce: `${o}. Il ne bouge pas. Son poids est de ${v(P, U.N)}.`,
    questions: [
      q("Les objets qui agissent sur lui sont :", qcmMelange(`${sup} et la Terre`, `${sup} seulement`, "la Terre seulement"), "inventaire", "Une action de contact et une action à distance."),
      q("L'action de la Terre est :", qcmMelange("à distance", "de contact"), "contact", "La pesanteur s'exerce sans contact."),
      q(`Force exercée par ${sup}, valeur :`, rep(P, U.N), "equilibre", "Elle compense le poids."),
      q(`Force exercée par ${sup}, sens :`, qcmMelange("vers le haut", "vers le bas"), "equilibre", "Le poids est dirigé vers le bas, l'autre force est de sens opposé."),
    ] }; }),
  exo(3, () => { const e = choix([10, 20, 50]), l = entier(3, 8), P = e * l; return {
    titre: "Représenter deux forces",
    enonce: `Une valise de poids ${v(P, U.N)} est tenue immobile. On représente les forces avec l'échelle : ${v(1, U.cm)} pour ${v(e, U.N)}.`,
    questions: [
      q("Longueur de la flèche du poids :", rep(l, U.cm), "fleche", R`$\dfrac{${P}}{${e}} = ${l}\ \mathrm{cm}$.`),
      q("Longueur de la flèche de la force exercée par la main :", rep(l, U.cm), "equilibre", "Les deux forces ont la même valeur, donc la même longueur de flèche."),
      q("La direction de ces deux forces est :", qcmMelange("verticale", "horizontale", "oblique"), "force", "Le poids est toujours vertical."),
      q("Le point d'application de la force exercée par la main est :", qcmMelange("la poignée", "le sol", "le centre de la Terre"), "force", "C'est l'endroit où la main touche la valise."),
    ] }; }),
  exo(4, () => { const e = choix([100, 200]), a = entier(3, 6), b = a + entier(1, 3); return {
    titre: "Le tir à la corde",
    enonce: `L'équipe A tire une corde vers la gauche avec une force de ${v(a * e, U.N)}. L'équipe B la tire vers la droite. On ne tient compte que de ces deux forces horizontales.`,
    questions: [
      q("La corde est immobile. Valeur de la force exercée par l'équipe B :", rep(a * e, U.N), "equilibre", "Les deux forces se compensent."),
      q(`L'équipe B tire maintenant avec ${v(b * e, U.N)}. La corde :`, qcmMelange("part vers la droite", "part vers la gauche", "reste immobile"), "equilibre", "La force vers la droite est la plus grande."),
      q(`Échelle : ${v(1, U.cm)} pour ${v(e, U.N)}. Longueur de la nouvelle flèche de l'équipe B :`, rep(b, U.cm), "fleche", R`$\dfrac{${f(b * e)}}{${e}} = ${b}\ \mathrm{cm}$.`),
      q("La corde agit-elle sur l'équipe A ?", qcmMelange("oui, elle la tire vers la droite", "oui, elle la tire vers la gauche", "non"), "interaction", "L'équipe et la corde sont en interaction : les actions sont de sens opposés."),
    ] }; }),
  exo(5, () => { const P = entier(20, 40) / 10, F = entier(4, 15) / 10; return {
    titre: "L'aimant sur la balance",
    enonce: `Un aimant de poids ${v(P, U.N)} est posé sur une balance graduée en newtons. On approche au-dessus de lui un clou en fer, sans le toucher. La balance indique ${v(P - F, U.N)}.`,
    questions: [
      q("L'action du clou sur l'aimant est :", qcmMelange("à distance", "de contact"), "contact", "Ils ne se touchent pas."),
      q("Nombre d'objets qui agissent sur l'aimant (on néglige l'air) :", qcmMelange("3", "2", "1"), "inventaire", "La Terre, le plateau de la balance et le clou."),
      q("Valeur de la force exercée par le clou sur l'aimant :", rep(F, U.N), "equilibre", R`Le plateau et le clou compensent ensemble le poids : $${f(P)} - ${f(P - F)} = ${f(F)}\ \mathrm{N}$.`),
      q("L'aimant exerce-t-il une action sur le clou ?", qcmMelange("oui, vers le bas", "oui, vers le haut", "non"), "interaction", "C'est une interaction : l'aimant attire aussi le clou."),
      q("On éloigne le clou. L'indication de la balance :", qcmMelange("augmente", "diminue", "ne change pas"), "equilibre", "L'attraction du clou devient plus faible."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
