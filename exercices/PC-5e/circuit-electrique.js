// Banque d'exercices interactifs : physique-chimie 5e, Le circuit électrique.
import { entier, choix, qcmMelange } from "../outils.js";
import { ent, cours, fiche, q, exo, qcms, vfs, tri, touchesCollege } from "../college.js";

const competences = {
  dipoles: cours("Le circuit et ses dipôles", "1. Le circuit et ses dipôles"),
  ouvert: cours("Circuit ouvert, circuit fermé", "2. Circuit ouvert, circuit fermé"),
  schema: fiche("Schématiser un circuit simple", "Schématiser un circuit simple"),
  sens: cours("Le sens du courant", "4. Le sens du courant"),
  conducteurs: cours("Conducteurs et isolants", "5. Conducteurs et isolants"),
  tester: fiche("Tester si un matériau est conducteur", "Tester si un matériau est conducteur"),
  panne: fiche("Trouver une panne", "Trouver une panne"),
};
const COND = ["une clé en acier", "un fil de cuivre", "une feuille d'aluminium", "une mine de crayon en graphite", "une pièce de monnaie"];
const ISOL = ["une règle en plastique", "une gomme", "un verre vide", "un bâton de bois sec", "une feuille de papier"];

const automatismes = [
  tri("dipoles", (x) => `${x} est :`, { "un générateur": ["Une pile", "Une batterie", "Un panneau photovoltaïque éclairé"], "un récepteur": ["Une lampe", "Un moteur", "Une DEL"] }, (x, c) => (c === "un générateur" ? "Ce dipôle fournit l'énergie électrique." : "Ce dipôle reçoit l'énergie électrique.")),
  () => { const c = choix([true, false]); return q(`On place ${choix(c ? COND : ISOL)} dans l'ouverture d'un circuit avec une pile et une lampe. La lampe :`, qcmMelange(c ? "brille" : "reste éteinte", c ? "reste éteinte" : "brille"), "tester", c ? "L'objet est conducteur : il ferme le circuit." : "L'objet est isolant : le circuit reste ouvert."); },
  tri("conducteurs", (x) => `${x} est :`, { conducteur: ["Le cuivre", "Le fer", "L'aluminium", "Le graphite"], isolant: ["Le plastique", "Le verre", "Le bois sec", "L'air"] }),
  () => { const n = entier(1, 4), m = entier(1, 2); return q(`Un circuit contient une pile, un interrupteur, $${n}$ ${n > 1 ? "lampes" : "lampe"} et $${m}$ ${m > 1 ? "moteurs" : "moteur"}. Combien y a-t-il de dipôles en tout ?`, ent(n + m + 2), "dipoles", `On compte aussi la pile et l'interrupteur : $2 + ${n} + ${m} = ${n + m + 2}$.`); },
  tri("schema", (x) => `Sur un schéma, quel dipôle est représenté par ${x} ?`, { "une lampe": ["un cercle avec une croix"], "un moteur": ["un cercle avec la lettre M"], "une pile": ["un trait long et fin à côté d'un trait court et épais"], "une résistance": ["un rectangle"] }),
  qcms("ouvert", [
    ["Pour allumer une lampe, l'interrupteur doit être :", "Le courant a besoin d'une boucle complète.", "fermé", "ouvert"],
    ["Quand l'interrupteur est ouvert, le courant :", "La boucle est coupée.", "ne circule pas", "circule plus vite", "change de sens"],
    ["Une lampe est dévissée. Le circuit est :", "La boucle est coupée à cet endroit.", "ouvert", "fermé"],
  ]),
  qcms("sens", [
    ["À l'extérieur de la pile, le courant va :", "C'est le sens choisi par tous les scientifiques.", "de la borne + vers la borne −", "de la borne − vers la borne +", "dans les deux sens"],
    ["On inverse les fils d'une pile qui alimente un moteur. Le moteur :", "Le sens du courant a changé.", "tourne dans l'autre sens", "tourne dans le même sens", "s'arrête pour toujours"],
    ["Le dipôle qui ne laisse passer le courant que dans un sens est :", "Il faut la brancher dans le bon sens.", "la DEL", "la lampe", "le moteur"],
    ["On inverse les fils d'une pile qui alimente une lampe. La lampe :", "Une lampe fonctionne dans les deux sens.", "brille comme avant", "ne brille plus", "grille"],
  ]),
  qcms("panne", [
    ["La pile est bonne et l'interrupteur est fermé, mais la lampe ne brille pas. On teste d'abord :", "On peut la tester seule sur la pile.", "la lampe", "la couleur des fils", "la table"],
    ["Un fil est coupé à l'intérieur de sa gaine. Le circuit est :", "Le courant ne peut plus passer.", "ouvert", "fermé"],
  ]),
  vfs("conducteurs", [
    ["Le corps humain est conducteur.", true, "surtout si la peau est mouillée : c'est dangereux."],
    ["La gaine d'un fil électrique est isolante.", true, "elle est en plastique et nous protège."],
    ["On peut faire des expériences avec les prises de courant.", false, "c'est mortel, on utilise seulement des piles."],
  ]),
];

const exercices = [
  exo(1, () => ({
    titre: "Allumer une lampe",
    enonce: "Un circuit à une boucle contient une pile, un interrupteur et une lampe en bon état.",
    questions: [
      q("Le générateur est :", qcmMelange("la pile", "la lampe", "l'interrupteur"), "dipoles", "La pile fournit l'énergie électrique."),
      q("La lampe brille quand l'interrupteur est :", qcmMelange("fermé", "ouvert"), "ouvert", "La boucle doit être complète."),
      q("On dévisse la lampe. Le courant :", qcmMelange("ne circule plus", "circule encore"), "ouvert", "Le circuit est ouvert."),
    ] })),
  exo(2, () => { const [o, c] = choix([...COND.map((x) => [x, true]), ...ISOL.map((x) => [x, false])]); return {
    titre: "Tester un objet",
    enonce: `On veut savoir si un objet est conducteur. L'objet est ${o}.`,
    questions: [
      q("Le montage contient une pile, des fils et :", qcmMelange("une lampe", "une seconde pile", "un aimant"), "tester", "La lampe indique si le courant passe."),
      q("Quand on place l'objet dans l'ouverture, la lampe :", qcmMelange(c ? "brille" : "reste éteinte", c ? "reste éteinte" : "brille"), "tester", c ? "Le courant traverse l'objet." : "Le courant ne traverse pas l'objet."),
      q("Cet objet est :", qcmMelange(c ? "conducteur" : "isolant", c ? "isolant" : "conducteur"), "conducteurs", c ? "Il laisse passer le courant." : "Il ne laisse pas passer le courant."),
    ] }; }),
  exo(3, () => ({
    titre: "Une DEL et un moteur",
    enonce: "Un circuit à une boucle contient une pile, un moteur et une DEL protégée par une résistance. La DEL brille et le moteur tourne vers la droite.",
    questions: [
      q("On retourne la pile. La DEL :", qcmMelange("s'éteint", "brille plus fort", "brille comme avant"), "sens", "Elle ne laisse passer le courant que dans un sens."),
      q("Le moteur :", qcmMelange("s'arrête", "tourne vers la gauche", "tourne vers la droite"), "sens", "La DEL bloque le courant dans toute la boucle."),
      q("On retourne maintenant aussi la DEL. Le moteur :", qcmMelange("tourne vers la gauche", "tourne vers la droite", "reste arrêté"), "sens", "Le courant passe, mais dans l'autre sens."),
      q("Le nombre de dipôles dans ce circuit est :", ent(4), "dipoles", "La pile, le moteur, la DEL et la résistance."),
    ] })),
  exo(4, () => { const [cause, test, rep1] = choix([["la pile", "On remplace la pile par une neuve : tout fonctionne.", "elle était usée"], ["la lampe", "On remplace la lampe par une neuve : elle brille.", "elle était grillée"], ["un fil", "La pile et la lampe fonctionnent quand on les teste seules. On change un fil : tout fonctionne.", "il était coupé"]]); return {
    titre: "La lampe de poche en panne",
    enonce: `Une lampe de poche ne s'allume plus, même avec l'interrupteur fermé. ${test}`,
    questions: [
      q("L'élément en panne était :", qcmMelange(cause, "la pile", "la lampe", "un fil"), "panne", `C'est ${cause} : ${rep1}.`),
      q("Pendant la panne, le courant dans la lampe était :", qcmMelange("nul ou très faible", "normal", "trop fort"), "ouvert", "La lampe ne brillait pas."),
      q("Une lame en métal rouillée peut aussi causer une panne, car la rouille :", qcmMelange("empêche le contact", "attire le courant", "use la pile"), "conducteurs", "Le circuit est alors ouvert."),
    ] }; }),
  exo(5, () => { const n = entier(4, 9); return {
    titre: "Le jeu de questions électrique",
    enonce: `Un jeu contient $${n}$ questions et $${n}$ réponses. Derrière la planche, une bande relie chaque question à sa bonne réponse. Une lampe s'allume quand on touche, avec deux fils, une question et sa réponse.`,
    questions: [
      q("Les bandes doivent être en :", qcmMelange("aluminium", "plastique", "papier"), "conducteurs", "Elles doivent laisser passer le courant."),
      q("La planche doit être en :", qcmMelange("carton", "cuivre", "acier"), "conducteurs", "Elle doit être isolante."),
      q("Nombre de bandes nécessaires :", ent(n), "schema", "Une bande pour chaque question."),
      q("Avec une mauvaise réponse, le circuit est :", qcmMelange("ouvert", "fermé"), "ouvert", "Aucune bande ne relie les deux clous."),
      q("Deux bandes se touchent. La lampe :", qcmMelange("peut s'allumer pour une mauvaise réponse", "ne s'allume plus jamais", "brille deux fois plus"), "panne", "Le courant passe d'une bande à l'autre."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
