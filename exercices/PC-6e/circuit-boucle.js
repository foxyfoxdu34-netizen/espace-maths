// Banque d'exercices interactifs : physique-chimie 6e, Le circuit électrique à une boucle.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  circuit: cours("Faire un circuit à une boucle", "1. Faire un circuit à une boucle"),
  symboles: cours("Dessiner le schéma d'un circuit", "2. Dessiner le schéma d'un circuit"),
  ordre: cours("Changer l'ordre des composants", "3. Changer l'ordre des composants"),
  capteurs: cours("Convertisseurs et capteurs", "4. Convertisseurs et capteurs"),
  securite: cours("La sécurité électrique", "5. La sécurité électrique"),
  schema: fiche("Dessiner un schéma de circuit", "Dessiner un schéma de circuit"),
  panne: fiche("Chercher une panne", "Chercher une panne"),
};
// [composant, symbole, « de » + composant]
const SYM = [["la lampe", "un cercle avec une croix", "de la lampe"], ["le moteur", "un cercle avec la lettre M", "du moteur"], ["la pile", "un grand trait fin et un petit trait épais", "de la pile"], ["l'interrupteur ouvert", "un trait levé entre deux points", "de l'interrupteur ouvert"]];

const automatismes = [
  tri("circuit", (x) => `${x} : dans un circuit, c'est`, { "un générateur": ["Une pile", "Un élément photovoltaïque au soleil"], "un récepteur": ["Une lampe", "Un moteur", "Une sonnerie"] }, (x, c) => (c === "un générateur" ? "Il fournit l'énergie électrique." : "Il utilise l'énergie électrique.")),
  () => { const k = choix(SYM), s = choix([true, false]); return q(s ? `Quel est le symbole normalisé ${k[2]} ?` : `Dans un schéma, ${k[1]} représente :`, qcmMelange(k[s ? 1 : 0], ...SYM.map((x) => x[s ? 1 : 0])), "symboles", `Le symbole ${k[2]} est ${k[1]}.`); },
  tri("capteurs", (x) => `${x}. Le capteur utilisé réagit :`, { "à la lumière": ["Une lampe de jardin s'allume quand la nuit tombe", "Un volet se ferme quand il fait sombre"], "au mouvement": ["Une lampe s'allume quand quelqu'un passe", "Une porte s'ouvre quand on approche"], "à la température": ["Un ventilateur démarre quand il fait chaud", "Un chauffage s'arrête quand la pièce est assez chaude"] }),
  tri("securite", (x) => `${x} : ce geste est`, { "sans danger": ["Allumer une petite lampe avec une pile de 4,5 V", "Couper le disjoncteur avant de changer une ampoule"], dangereux: ["Utiliser un sèche-cheveux dans le bain", "Enfoncer un objet en métal dans une prise", "Toucher un appareil branché avec les mains mouillées", "Relier directement les deux bornes d'une pile"] }),
  qcms("circuit", [
    ["Un interrupteur ouvert :", "La boucle est coupée.", "empêche le courant de circuler", "laisse circuler le courant", "fournit de l'énergie"],
    ["À l'extérieur de la pile, le courant circule :", "Il va de la borne + à la borne −.", "du + vers le −", "du − vers le +", "dans les deux sens"],
    ["Pour qu'une lampe brille, la boucle doit être :", "Un seul fil débranché suffit à tout arrêter.", "fermée", "ouverte", "très longue"],
  ]),
  qcms("ordre", [
    ["Dans un circuit à une boucle, on échange la lampe et le moteur. Le circuit :", "L'ordre des composants ne change rien.", "fonctionne de la même façon", "ne fonctionne plus", "devient dangereux"],
    ["Dans une boucle, après la lampe, le courant est :", "Le courant ne s'use pas.", "le même qu'avant la lampe", "plus faible qu'avant la lampe", "nul"],
  ]),
  qcms("capteurs", [
    ["On inverse les bornes de la pile. Le moteur :", "Le sens du courant a changé.", "tourne dans l'autre sens", "tourne plus vite", "grille toujours"],
    ["Un moteur convertit l'énergie électrique en énergie :", "Il met un objet en mouvement.", "cinétique", "lumineuse", "chimique"],
  ]),
  qcms("panne", [
    ["Pour trouver une panne, on remplace :", "On sait ainsi lequel était en panne.", "un seul composant à la fois", "tous les composants en même temps", "seulement les fils"],
    ["Une lampe grillée se comporte comme :", "Son filament est coupé.", "un interrupteur ouvert", "un interrupteur fermé", "une pile"],
  ]),
  vfs("ordre", [
    ["Une lampe placée juste après la borne + brille plus fort qu'une lampe identique placée plus loin dans la boucle.", false, "le courant est le même partout dans la boucle."],
    ["L'interrupteur commande la lampe même s'il est placé après elle.", true, "il ouvre ou ferme toute la boucle."],
  ]),
  () => { const n = entier(10, 60), s = choix([20, 30, 60]); return q(`Une lampe à capteur s'allume ${v(s, U.s)} à chaque passage. Combien de secondes est-elle allumée pour ${n} passages séparés ?`, rep(n * s, U.s, { rel: 0.004 }), "capteurs", R`$${n} \times ${s} = ${f(n * s)}\ \mathrm{s}$.`); },
];

const exercices = [
  exo(1, () => { const [x, b, c] = choix([["l'interrupteur est fermé", true, "La boucle est fermée : le courant circule."], ["l'interrupteur est ouvert", false, "La boucle est ouverte."], ["un fil est débranché", false, "La boucle est coupée."], ["la lampe et l'interrupteur sont échangés de place, interrupteur fermé", true, "L'ordre ne change rien."]]); return {
    titre: "La lampe brille-t-elle ?",
    enonce: `Une pile neuve, une lampe et un interrupteur forment une boucle : ${x}.`,
    questions: [
      q("La lampe :", qcmMelange(b ? "brille" : "ne brille pas", b ? "ne brille pas" : "brille"), "circuit", c),
      q("Le générateur de ce circuit est :", qcmMelange("la pile", "la lampe", "l'interrupteur"), "circuit", "La pile fournit l'énergie électrique."),
    ] }; }),
  exo(2, () => { const [o, r, e, h] = choix([["un ventilateur de poche", "un moteur", "cinétique", "tourne dans l'autre sens"], ["une petite voiture", "un moteur", "cinétique", "recule"]]); return {
    titre: "Un objet avec un moteur",
    enonce: `Le circuit d'${o} contient une pile, un interrupteur et ${r}.`,
    questions: [
      q("Le moteur convertit l'énergie électrique en énergie :", qcmMelange(e, "lumineuse", "chimique"), "capteurs", "Il met l'objet en mouvement."),
      q("On retourne la pile. L'objet :", qcmMelange(h, "ne change pas", "éclaire"), "capteurs", "Le moteur tourne dans l'autre sens."),
      q("Sur le schéma, le moteur est représenté par :", qcmMelange("un cercle avec la lettre M", "un cercle avec une croix", "un rectangle vide"), "symboles", "C'est le symbole normalisé du moteur."),
    ] }; }),
  exo(3, () => { const C = ["la pile", "l'interrupteur", "la lampe"], i = entier(1, 2); return {
    titre: "La panne",
    enonce: `Une lampe ne brille pas. On remplace un composant à la fois par un neuf, en laissant les neufs en place. ${[...Array(i + 1)].map((_, k) => `Essai ${k + 1}, on change ${C[k]} : la lampe ${k === i ? "brille" : "ne brille pas"}.`).join(" ")}`,
    questions: [
      q("Le composant en panne était :", qcmMelange(C[i], ...C), "panne", "La lampe brille dès qu'on le remplace."),
      q("Pourquoi changer un seul composant à la fois ?", qcmMelange("pour savoir lequel est en panne", "pour aller plus vite", "pour user la pile"), "panne", "Sinon, on ne saurait pas lequel était en cause."),
      q("Avant tout, il faut vérifier que :", qcmMelange("les fils sont bien branchés", "la lampe est lourde", "la table est en bois"), "panne", "Un fil débranché coupe la boucle."),
      q("Le nombre de boucles de ce circuit est :", rep(1, "", { abs: 0.1 }), "circuit", "Tous les composants sont à la suite, dans une seule boucle."),
    ] }; }),
  exo(4, () => { const n = entier(2, 6) * 10, s = choix([30, 60]), h = choix([5, 8, 10]); const m = n * s / 60; return {
    titre: "La lampe du couloir",
    enonce: `Un capteur de mouvement allume une lampe pendant ${v(s, U.s)} à chaque passage. On compte ${n} passages séparés par jour. Avant, la lampe restait allumée ${v(h, U.h)} par jour.`,
    questions: [
      q("Le capteur remplace :", qcmMelange("l'interrupteur", "la pile", "la lampe"), "capteurs", "Il ouvre ou ferme le circuit."),
      q("Durée d'éclairage par jour avec le capteur, en minutes :", rep(m, U.min), "capteurs", R`$${n} \times ${s} = ${f(n * s)}\ \mathrm{s}$, soit $${f(n * s)} \div 60 = ${f(m)}\ \mathrm{min}$.`),
      q("Durée d'éclairage par jour avant, en minutes :", rep(60 * h, U.min), "capteurs", R`$${h} \times 60 = ${60 * h}\ \mathrm{min}$.`),
      q("Minutes d'éclairage évitées par jour :", rep(60 * h - m, U.min, { rel: 0.005 }), "capteurs", R`$${60 * h} - ${f(m)} = ${f(60 * h - m)}\ \mathrm{min}$.`),
    ] }; }),
  exo(5, () => { const d = choix([true, false]); return {
    titre: "L'alarme du coffre",
    enonce: `Une boucle contient une pile, une sonnerie, un interrupteur fermé et un capteur de lumière placé dans un coffre. Le capteur laisse passer le courant quand il est éclairé. ${d ? "On ouvre le coffre en plein jour." : "Le coffre est fermé."}`,
    questions: [
      q("Le capteur est :", qcmMelange(d ? "éclairé" : "dans le noir", d ? "dans le noir" : "éclairé"), "capteurs", d ? "La lumière entre dans le coffre." : "Le coffre fermé est opaque."),
      q("La sonnerie :", qcmMelange(d ? "retentit" : "ne sonne pas", d ? "ne sonne pas" : "retentit"), "capteurs", d ? "Le courant circule dans la boucle." : "Le capteur ne laisse pas passer le courant."),
      q("On ouvre l'interrupteur. La sonnerie :", qcmMelange("ne peut plus sonner", "sonne plus fort"), "circuit", "La boucle est coupée."),
      q("On échange la place du capteur et de l'interrupteur dans la boucle. L'alarme :", qcmMelange("fonctionne de la même façon", "ne fonctionne plus"), "ordre", "L'ordre des composants ne change rien."),
      q("Un fil relie par erreur les deux bornes de la pile. C'est :", qcmMelange("un court-circuit", "un circuit ouvert", "un capteur"), "securite", "Le fil et la pile chauffent : il faut débrancher aussitôt."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
