// Banque d'exercices interactifs : physique-chimie 3e, Modéliser une action par une force.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, ent, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  actions: cours("Actions mécaniques", "1. Actions mécaniques"),
  types: cours("Action de contact et action à distance", "2. Action de contact et action à distance"),
  diagramme: fiche("Construire un diagramme objet-interaction", "Construire un diagramme objet-interaction"),
  force: cours("Modéliser une action par une force", "4. Modéliser une action par une force"),
  representer: fiche("Représenter une force par une flèche", "Représenter une force par une flèche"),
  interaction: cours("Interaction entre deux objets", "5. Interaction entre deux objets"),
  equilibre: fiche("Étudier un équilibre", "Étudier un équilibre"),
};
// [situation, type]
const ACTIONS = [["l'action de la Terre sur un parachutiste", 0], ["l'action d'un aimant sur un clou qu'il ne touche pas", 0], ["l'action du Soleil sur la Terre", 0], ["l'action d'un pied sur un ballon", 1], ["l'action d'une table sur un vase posé dessus", 1], ["l'action du vent sur une voile", 1], ["l'action d'un fil sur une lampe suspendue", 1], ["l'action de l'eau sur un nageur", 1]];
const TYPE = ["une action à distance", "une action de contact"];
// [objet étudié, objets en interaction avec lui]
const SCENES = [["un livre posé sur une table", ["la Terre", "la table"]], ["une lampe suspendue à un fil", ["la Terre", "le fil"]], ["une balle en vol (on néglige l'air)", ["la Terre"]], ["une skieuse tirée par une perche de téléski", ["la Terre", "la neige", "la perche"]], ["un cerf-volant retenu par sa ficelle", ["la Terre", "l'air", "la ficelle"]]];

const automatismes = [
  () => { const [s, t] = choix(ACTIONS); return q(`On considère ${s}. C'est :`, qcmMelange(TYPE[t], TYPE[1 - t]), "types", t ? "Les deux objets se touchent : action de contact." : "Il n'y a pas besoin de contact : action à distance."); },
  () => { const e = choix([10, 20, 50, 100]), l = entier(2, 9) / choix([1, 2]); return q(R`Échelle : $1\ \mathrm{cm}$ représente ${v(e, U.N)}. Quelle est la longueur de la flèche qui représente une force de ${v(e * l, U.N)} ?`, rep(l, U.cm), "representer", R`$\dfrac{${f(e * l)}}{${e}} = ${f(l)}\ \mathrm{cm}$.`); },
  () => { const e = choix([5, 10, 20, 50]), l = entier(2, 16) / 2; return q(R`Échelle : $1\ \mathrm{cm}$ représente ${v(e, U.N)}. Une flèche mesure ${v(l, U.cm)}. Quelle est la valeur de la force ?`, rep(e * l, U.N), "representer", R`$${f(l)} \times ${e} = ${f(e * l)}\ \mathrm{N}$.`); },
  () => { const [o, t] = choix(SCENES); return q(`Dans le diagramme objet-interaction, combien d'objets agissent sur ${o} ? (compte la Terre)`, ent(t.length), "diagramme", `Interactions avec : ${t.join(", ")}.`); },
  () => { const F = entier(5, 900); return q(`Un objet immobile est soumis à deux forces seulement. L'une vaut ${v(F, U.N)}. Quelle est la valeur de l'autre ?`, rep(F, U.N), "equilibre", "À l'équilibre sous l'action de deux forces, celles-ci ont la même direction, la même valeur et des sens opposés."); },
  () => { const F = entier(2, 90) * 10; return q(`Un patineur A pousse un patineur B avec une force de ${v(F, U.N)}. Quelle est la valeur de la force exercée par B sur A ?`, rep(F, U.N), "interaction", "Quand A agit sur B, B agit sur A avec une force de même valeur et de sens opposé."); },
  qcms("force", [
    ["L'unité de force est :", "Son symbole est N.", "le newton", "le kilogramme", "le joule"],
    ["Quel instrument mesure une force ?", "Il contient un ressort qui s'allonge plus ou moins.", "un dynamomètre", "une balance de cuisine", "un voltmètre"],
    ["Une force est modélisée par :", "Ce sont ses quatre caractéristiques.", "un point d'application, une direction, un sens et une valeur", "une valeur et une masse", "une vitesse et une durée"],
    ["On tire une luge vers la droite avec une corde horizontale. La direction de la force est :", "La direction est celle de la droite d'action ; « vers la droite » est le sens.", "horizontale", "vers la droite", "verticale"],
  ]),
  qcms("actions", [
    ["Une action mécanique peut :", "Ce sont les effets possibles d'une action mécanique.", "mettre un objet en mouvement, modifier son mouvement ou le déformer", "changer la masse d'un objet", "changer la couleur d'un objet"],
    ["Quand une gardienne arrête un ballon, son action a pour effet de :", "La vitesse du ballon devient nulle.", "modifier le mouvement du ballon", "mettre le ballon en mouvement", "modifier la masse du ballon"],
    ["Quand on appuie sur une éponge, l'effet principal est :", "L'éponge change de forme.", "une déformation", "une mise en mouvement", "aucun effet"],
  ]),
  qcms("representer", [
    ["La flèche qui représente l'action d'une corde sur un chariot part :", "C'est le point d'application de cette force de contact.", "du point d'attache de la corde sur le chariot", "du sol", "de la main qui tient la corde"],
    ["La longueur de la flèche représentant une force dépend :", "Avec une échelle, la longueur est proportionnelle à la valeur.", "de la valeur de la force", "de la masse de la corde", "de la couleur de l'objet"],
  ]),
  vfs("interaction", [
    ["Si la Terre attire une pomme, la pomme attire aussi la Terre.", true, "c'est une interaction : les deux forces ont la même valeur."],
    ["Quand un marteau frappe un clou, seul le clou subit une force.", false, "le clou exerce aussi une force sur le marteau."],
    ["Une fusée avance car les gaz qu'elle éjecte la poussent vers l'avant.", true, "la fusée pousse les gaz vers l'arrière, et les gaz poussent la fusée vers l'avant."],
  ]),
  vfs("equilibre", [
    ["Un livre posé sur une table n'est soumis à aucune force.", false, "il est soumis à son poids et à l'action de la table, qui se compensent."],
    ["Deux forces qui se compensent ont la même valeur.", true, "elles ont aussi la même direction et des sens opposés."],
    ["Si un objet est immobile, les forces qu'il subit se compensent.", true, "leurs effets s'annulent."],
  ]),
];

const exercices = [
  exo(1, () => { const F = entier(2, 12) * 10, e = choix([10, 20]); return {
    titre: "Tirer une luge",
    enonce: `Un enfant tire une luge vers la droite avec une corde horizontale. La force exercée par la corde a une valeur de ${v(F, U.N)}. Échelle : $1\\ \\mathrm{cm}$ représente ${v(e, U.N)}.`,
    questions: [
      q("L'action de la corde sur la luge est :", qcmMelange("une action de contact", "une action à distance"), "types", "La corde touche la luge."),
      q("Le sens de la force est :", qcmMelange("vers la droite", "horizontal", "vers le haut"), "force", "« Horizontale » est la direction, « vers la droite » est le sens."),
      q("Longueur de la flèche représentant la force :", rep(F / e, U.cm), "representer", R`$\dfrac{${F}}{${e}} = ${f(F / e)}\ \mathrm{cm}$.`),
    ] }; }),
  exo(2, () => { const P = entier(3, 40), e = choix([2, 5, 10]); return {
    titre: "Une boule de Noël suspendue",
    enonce: `Une boule de Noël est immobile, suspendue à un fil vertical. La Terre exerce sur elle une force de ${v(P / 10, U.N)}.`,
    questions: [
      q("Nombre d'objets en interaction avec la boule (on néglige l'air) :", ent(2), "diagramme", "La Terre (à distance) et le fil (contact)."),
      q("Valeur de la force exercée par le fil sur la boule :", rep(P / 10, U.N), "equilibre", "La boule est en équilibre : les deux forces ont la même valeur."),
      q("La force exercée par le fil est dirigée :", qcmMelange("verticalement vers le haut", "verticalement vers le bas", "horizontalement"), "equilibre", "Elle compense l'action de la Terre, dirigée vers le bas."),
      q("L'action de la Terre sur la boule est :", qcmMelange("une action à distance", "une action de contact"), "types", "La boule ne touche pas la Terre."),
    ] }; }),
  exo(3, () => { const k = entier(2, 8) / 10, F = entier(3, 9); return {
    titre: "Étalonner un ressort",
    enonce: `Un ressort s'allonge proportionnellement à la force exercée. Avec une force de ${v(2, U.N)}, il s'allonge de ${v(2 * k * 5, U.cm)}.`,
    questions: [
      q("Allongement pour une force de $1\\ \\mathrm{N}$ :", rep(5 * k, U.cm), "force", R`$\dfrac{${f(10 * k)}}{2} = ${f(5 * k)}\ \mathrm{cm}$.`),
      q(`Allongement pour une force de ${v(F, U.N)} :`, rep(5 * k * F, U.cm), "force", R`$${F} \times ${f(5 * k)} = ${f(5 * k * F)}\ \mathrm{cm}$.`),
      q(`Un objet suspendu immobile allonge le ressort de ${v(5 * k * 4.5, U.cm)}. Valeur de la force exercée par le ressort sur l'objet :`, rep(4.5, U.N), "equilibre", R`$\dfrac{${f(22.5 * k)}}{${f(5 * k)}} = 4{,}5\ \mathrm{N}$.`),
      q("Valeur de la force exercée par l'objet sur le ressort :", rep(4.5, U.N), "interaction", "Interaction : même valeur, sens opposé."),
      q("Cet instrument, une fois gradué en newtons, s'appelle :", qcmMelange("un dynamomètre", "un baromètre", "une balance"), "force", "Le dynamomètre mesure des forces."),
    ] }; }),
  exo(4, () => { const A = entier(20, 60) * 10, d = entier(1, 9) * 10; return {
    titre: "Tir à la corde",
    enonce: `Deux équipes tirent sur une corde horizontale. L'équipe de gauche tire avec une force de ${v(A, U.N)}. Au début, la corde reste immobile. Puis l'équipe de droite augmente sa force de ${v(d, U.N)}.`,
    questions: [
      q("Au début, valeur de la force exercée par l'équipe de droite :", rep(A, U.N), "equilibre", "La corde est immobile : les deux forces se compensent."),
      q("Ces deux forces ont :", qcmMelange("la même direction et des sens opposés", "le même sens", "des directions différentes"), "force", "Toutes les deux sont horizontales, l'une vers la gauche, l'autre vers la droite."),
      q("Valeur de la force de l'équipe de droite à la fin :", rep(A + d, U.N, { rel: 0.005 }), "force", R`$${A} + ${d} = ${A + d}\ \mathrm{N}$.`),
      q("À la fin, la corde :", qcmMelange("se met en mouvement vers la droite", "reste immobile", "se met en mouvement vers la gauche"), "actions", "Les forces ne se compensent plus : la plus grande l'emporte."),
    ] }; }),
  exo(5, () => { const P = entier(50, 90) * 10, e = choix([100, 200]); return {
    titre: "Une grimpeuse au repos",
    enonce: `Une grimpeuse équipée est suspendue, immobile, à sa corde verticale ; elle ne touche pas la paroi. La Terre exerce sur elle une force de ${v(P, U.N)}. Échelle : $1\\ \\mathrm{cm}$ représente ${v(e, U.N)}.`,
    questions: [
      q("Les objets en interaction avec la grimpeuse sont :", qcmMelange("la Terre et la corde", "la Terre, la corde et la paroi", "la corde seulement"), "diagramme", "Elle ne touche pas la paroi : pas d'action de contact avec elle."),
      q("Valeur de la force exercée par la corde :", rep(P, U.N), "equilibre", "Équilibre : même valeur que l'action de la Terre."),
      q("Longueur de chaque flèche :", rep(P / e, U.cm), "representer", R`$\dfrac{${P}}{${e}} = ${f(P / e)}\ \mathrm{cm}$.`),
      q("Valeur de la force exercée par la grimpeuse sur la Terre :", rep(P, U.N), "interaction", "La Terre et la grimpeuse s'attirent avec des forces de même valeur."),
      q("Elle pose ensuite les pieds sur la paroi. Le nombre d'objets en interaction avec elle devient :", ent(3), "diagramme", "La Terre, la corde et la paroi."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
