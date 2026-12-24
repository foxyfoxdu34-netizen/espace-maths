// Banque d'exercices interactifs : physique-chimie 5e, Séparer les constituants d'un mélange.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, ent, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  choisir: fiche("Choisir une technique de séparation", "Choisir une technique de séparation"),
  decanter: cours("Décanter", "1. Décanter"),
  filtrer: cours("Filtrer", "2. Filtrer"),
  filtration: fiche("Réussir une filtration", "Réussir une filtration"),
  distiller: cours("Évaporer et distiller", "3. Évaporer et distiller"),
  chromato: fiche("Lire un chromatogramme", "Lire un chromatogramme"),
  potable: cours("Rendre une eau potable", "5. Rendre une eau potable"),
};
// [colorant, colorants de base qu'il contient]
const COL = [["vert", ["jaune", "bleu"]], ["orange", ["jaune", "rouge"]], ["violet", ["rouge", "bleu"]], ["marron", ["jaune", "rouge", "bleu"]]];
const BASES = ["jaune", "rouge", "bleu"];

const automatismes = [
  tri("choisir", (x) => `Quelle technique permet de ${x} ?`, { "la filtration": ["retirer le sable d'une eau", "séparer le marc du café"], "l'évaporation": ["récupérer le sel dissous dans l'eau"], "la distillation": ["récupérer l'eau d'une eau salée"], "la chromatographie": ["séparer les colorants d'un feutre"], "l'ampoule à décanter": ["séparer l'huile et l'eau"] }),
  tri("filtrer", (x) => `${x} s'appelle :`, { "le filtrat": ["Le liquide qui a traversé le filtre"], "le résidu": ["Le solide retenu par le filtre"], "le distillat": ["Le liquide recueilli après une distillation"] }),
  () => { const k = entier(2, 20); return q(`Un litre d'eau de mer contient ${v(35, U.g)} de sel. Quelle masse de sel obtient-on en faisant évaporer ${v(k, U.L)} ?`, rep(35 * k, U.g), "distiller", R`$${k} \times 35 = ${35 * k}\ \mathrm{g}$.`); },
  () => { const a = entier(10, 30) * 10, b = entier(3, 9) * 10; return q(`On distille ${v(a, U.mL)} d'eau colorée et on recueille ${v(b, U.mL)} de distillat. Quel volume reste-t-il, environ, dans le ballon ?`, rep(a - b, U.mL), "distiller", R`$${a} - ${b} = ${a - b}\ \mathrm{mL}$.`); },
  () => { const [c, l] = choix(COL); return q(`Sur un chromatogramme, le colorant ${c} donne des taches à la hauteur du ${l.join(", puis du ")}. Combien de colorants contient-il ?`, ent(l.length), "chromato", `Il y a $${l.length}$ taches, donc $${l.length}$ colorants.`); },
  qcms("decanter", [
    ["Décanter un mélange, c'est :", "Les solides les plus lourds tombent au fond.", "le laisser reposer", "le chauffer", "l'agiter"],
    ["Dans une ampoule à décanter remplie d'eau et d'huile, on récupère d'abord :", "L'eau est en dessous, près du robinet.", "l'eau", "l'huile", "les deux à la fois"],
  ]),
  qcms("filtration", [
    ["Pour filtrer correctement, on verse le mélange :", "Le liquide ne doit pas passer à côté du filtre.", "doucement, sans dépasser le bord du filtre", "d'un seul coup", "à côté du filtre"],
    ["Si le filtrat est encore trouble, on peut :", "Un filtre neuf retient les dernières particules.", "filtrer une seconde fois", "le boire", "ajouter du sable"],
  ]),
  qcms("potable", [
    ["Une eau potable est une eau :", "Elle peut contenir des sels minéraux.", "que l'on peut boire sans danger", "toujours pure", "seulement limpide"],
    ["Dans une usine de traitement, le chlore ou l'ozone sert à :", "C'est la désinfection.", "détruire les microbes", "retenir le sable", "colorer l'eau"],
    ["Le dégrillage retient :", "C'est la première étape.", "les gros déchets", "les microbes", "les sels minéraux"],
  ]),
  vfs("filtrer", [
    ["Une filtration sépare le sel dissous de l'eau.", false, "le sel dissous traverse le filtre avec l'eau."],
    ["Le filtrat est un mélange homogène.", true, "les solides non dissous sont restés dans le filtre."],
    ["Une eau filtrée au laboratoire est potable.", false, "elle peut contenir des microbes ou des substances dissoutes."],
  ]),
  vfs("distiller", [
    ["Dans le réfrigérant, la vapeur d'eau se liquéfie.", true, "elle est refroidie par l'eau froide qui circule autour du tube."],
    ["En distillant de l'eau salée, le sel passe dans le distillat.", false, "le sel reste dans le ballon."],
    ["L'évaporation permet de récupérer l'eau.", false, "l'eau part dans l'air ; il faut distiller pour la recueillir."],
  ]),
];

const exercices = [
  exo(1, () => ({
    titre: "Une eau boueuse",
    enonce: "On veut rendre limpide une eau qui contient de la terre et des graviers.",
    questions: [
      q("Ce mélange est :", qcmMelange("hétérogène", "homogène"), "choisir", "On distingue la terre et les graviers."),
      q("La première étape, la plus simple, est :", qcmMelange("la décantation", "la distillation", "la chromatographie"), "decanter", "On laisse les solides tomber au fond."),
      q("Pour retenir les fines particules, on réalise ensuite :", qcmMelange("une filtration", "une chromatographie", "une agitation"), "filtrer", "Le filtre retient les solides."),
      q("L'eau obtenue est :", qcmMelange("limpide, mais pas forcément potable", "potable à coup sûr", "un corps pur"), "potable", "Les microbes et les substances dissoutes ne sont pas retenus."),
    ] })),
  exo(2, () => { const [c, l] = choix(COL), absent = BASES.filter((b) => !l.includes(b)); return {
    titre: "Un feutre à analyser",
    enonce: `On compare un feutre ${c} à trois références : jaune, rouge et bleu. Le feutre donne des taches à la hauteur du ${l.join(", puis du ")}.`,
    questions: [
      q("La technique utilisée est :", qcmMelange("la chromatographie", "la filtration", "la distillation"), "choisir", "Elle sépare les colorants."),
      q("Nombre de colorants dans le feutre :", ent(l.length), "chromato", "Une tache pour chaque colorant."),
      q("Le colorant du feutre est :", qcmMelange("un mélange", "un corps pur"), "chromato", "Il donne plusieurs taches."),
      ...(absent.length ? [q("Le colorant de référence absent est :", qcmMelange(`le ${absent[0]}`, ...l.map((x) => `le ${x}`)), "chromato", `Aucune tache n'est à la hauteur du ${absent[0]}.`)] : []),
    ] }; }),
  exo(3, () => { const s = choix([30, 35, 38, 40]), k = entier(3, 9), n = entier(10, 25); return {
    titre: "Le marais salant",
    enonce: `Un litre d'eau d'une mer contient ${v(s, U.g)} de sel. On laisse évaporer ${v(k, U.L)} de cette eau.`,
    questions: [
      q("Masse de sel obtenue :", rep(s * k, U.g), "distiller", R`$${k} \times ${s} = ${s * k}\ \mathrm{g}$.`),
      q(`Volume d'eau de mer nécessaire pour obtenir ${v(s * n, U.g)} de sel :`, rep(n, U.L), "distiller", R`$${f(s * n)} \div ${s} = ${n}\ \mathrm{L}$.`),
      q("Une filtration aurait-elle permis d'obtenir ce sel ?", qcmMelange("non, il est dissous", "oui, il reste dans le filtre"), "filtrer", "Le sel dissous traverse le filtre."),
    ] }; }),
  exo(4, () => { const V = entier(10, 25) * 10, r = entier(2, 5) * 10; return {
    titre: "Distiller une eau colorée",
    enonce: `On distille ${v(V, U.mL)} d'eau contenant un colorant bleu. On arrête quand il reste ${v(r, U.mL)} dans le ballon.`,
    questions: [
      q("Volume de distillat, environ :", rep(V - r, U.mL), "distiller", R`$${V} - ${r} = ${V - r}\ \mathrm{mL}$.`),
      q("Changement d'état dans le ballon :", qcmMelange("vaporisation", "liquéfaction", "fusion"), "distiller", "L'eau liquide devient de la vapeur."),
      q("Changement d'état dans le réfrigérant :", qcmMelange("liquéfaction", "vaporisation", "solidification"), "distiller", "La vapeur redevient liquide."),
      q("Le distillat est :", qcmMelange("incolore", "bleu foncé", "bleu clair"), "distiller", "Le colorant est resté dans le ballon."),
    ] }; }),
  exo(5, () => { const a = entier(5, 20), b = entier(20, 45), c = entier(5, 20); return {
    titre: "Fer, sable et sel",
    enonce: `Un mélange de ${v(a + b + c, U.g)} contient de la limaille de fer, du sable et du sel. On récupère ${v(a, U.g)} de fer et ${v(b, U.g)} de sable sec.`,
    questions: [
      q("Pour retirer le fer, on utilise :", qcmMelange("un aimant", "un filtre", "de l'eau chaude"), "choisir", "L'aimant attire le fer, pas le sable ni le sel."),
      q("On ajoute de l'eau au mélange de sable et de sel. Le solide qui se dissout est :", qcmMelange("le sel", "le sable", "les deux"), "choisir", "Le sable est insoluble."),
      q("Après filtration, le résidu est :", qcmMelange("le sable", "le sel", "l'eau"), "filtrer", "Le filtre retient le solide non dissous."),
      q("Pour récupérer le sel du filtrat, on réalise :", qcmMelange("une évaporation", "une décantation", "une seconde filtration"), "distiller", "L'eau part, le sel reste."),
      q("Masse de sel :", rep(c, U.g), "choisir", R`$${a + b + c} - ${a} - ${b} = ${c}\ \mathrm{g}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
