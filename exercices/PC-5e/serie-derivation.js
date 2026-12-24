// Banque d'exercices interactifs : physique-chimie 5e, Circuits en série et en dérivation.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, ent, cours, fiche, q, exo, qcms, vfs, tri, touchesCollege } from "../college.js";

const competences = {
  serie: cours("Le circuit en série", "1. Le circuit en série"),
  derivation: cours("Le circuit en dérivation", "2. Le circuit en dérivation"),
  reconnaitre: fiche("Reconnaître un circuit en série ou en dérivation", "Reconnaître un circuit en série ou en dérivation"),
  prevoir: fiche("Prévoir quelles lampes brillent", "Prévoir quelles lampes brillent"),
  interrupteur: cours("Où placer l'interrupteur ?", "3. Où placer l'interrupteur ?"),
  court: cours("Le court-circuit", "4. Le court-circuit"),
  securite: cours("La sécurité à la maison", "5. La sécurité à la maison"),
};
const SD = (s) => qcmMelange(s ? "en série" : "en dérivation", s ? "en dérivation" : "en série");

const automatismes = [
  tri("reconnaitre", (x) => `${x} Les lampes sont branchées :`, { "en série": ["Il n'y a qu'une seule boucle.", "Quand une lampe grille, toutes s'éteignent.", "Le circuit n'a aucun nœud."], "en dérivation": ["Le circuit a deux boucles.", "Quand une lampe grille, les autres restent allumées.", "Le circuit a deux nœuds."] }),
  () => { const n = entier(3, 12), s = choix([true, false]); return q(`$${n}$ lampes sont branchées ${s ? "en série" : "en dérivation"} sur une pile. L'une d'elles grille. Combien de lampes restent allumées ?`, ent(s ? 0 : n - 1), "prevoir", s ? "La seule boucle est ouverte : toutes les lampes s'éteignent." : R`Les autres branches fonctionnent encore : $${n} - 1 = ${n - 1}$.`); },
  () => { const n = entier(2, 6), m = entier(2, 6); return q(`Une guirlande a $${n}$ branches en dérivation. Chaque branche contient $${m}$ lampes en série. Une lampe grille. Combien de lampes s'éteignent ?`, ent(m), "prevoir", R`Toute la branche s'éteint : $${m}$ lampes.`); },
  () => { const s = choix([true, false]); return q(`On ajoute une lampe identique ${s ? "en série" : "en dérivation"} avec une première lampe. La première lampe brille :`, qcmMelange(s ? "moins" : "comme avant", s ? "comme avant" : "moins", "plus fort"), s ? "serie" : "derivation", s ? "En série, l'éclat diminue quand on ajoute des lampes." : "En dérivation, chaque lampe fonctionne comme si elle était seule."); },
  qcms("interrupteur", [
    ["Dans un circuit en série, un interrupteur commande :", "Il ouvre la seule boucle.", "tous les dipôles", "seulement le dipôle voisin", "aucun dipôle"],
    ["Pour commander deux lampes séparément, il faut :", "Chaque branche a son interrupteur.", "les brancher en dérivation, avec un interrupteur par branche", "les brancher en série, avec un interrupteur", "utiliser deux piles en série"],
    ["Dans un circuit en dérivation, un interrupteur placé à côté de la pile commande :", "Tout le courant passe par la pile.", "toutes les lampes", "une seule lampe", "aucune lampe"],
  ]),
  qcms("court", [
    ["Une lampe est court-circuitée par un fil. Elle :", "Le courant passe par le fil.", "s'éteint", "brille plus fort", "grille toujours"],
    ["Relier directement les deux bornes d'une pile avec un fil :", "Le fil et la pile chauffent fortement.", "est dangereux", "recharge la pile", "est sans effet"],
    ["Deux lampes sont en série. On court-circuite la première. La seconde :", "Elle est comme seule sur la pile.", "brille plus fort", "s'éteint", "brille moins"],
  ]),
  qcms("securite", [
    ["L'appareil qui coupe le courant en cas de danger est :", "Le fusible joue le même rôle.", "le disjoncteur", "le voltmètre", "la multiprise"],
    ["À la maison, les appareils sont branchés :", "Chacun fonctionne indépendamment des autres.", "en dérivation", "en série"],
    ["Brancher trop d'appareils puissants sur une multiprise :", "Leurs courants s'ajoutent et les fils chauffent.", "peut provoquer un incendie", "économise l'énergie", "est sans danger"],
  ]),
  vfs("serie", [
    ["En série, l'ordre des lampes change leur éclat.", false, "l'ordre des dipôles ne change rien."],
    ["Un circuit en série forme une seule boucle.", true, "c'est sa définition."],
  ]),
  vfs("derivation", [
    ["Un nœud est un point où se rejoignent au moins trois fils.", true, "le courant s'y partage."],
    ["Dans un circuit en dérivation, il n'y a qu'une boucle.", false, "il y en a au moins deux."],
  ]),
];

const exercices = [
  exo(1, () => { const s = choix([true, false]), n = entier(3, 8); return {
    titre: "Une lampe grille",
    enonce: `$${n}$ lampes sont branchées sur une pile. L'une grille et ${s ? "toutes les autres s'éteignent" : "toutes les autres restent allumées"}.`,
    questions: [
      q("Les lampes sont branchées :", SD(s), "reconnaitre", s ? "La seule boucle est coupée." : "Les autres boucles sont encore fermées."),
      q("Le nombre de lampes encore allumées est :", ent(s ? 0 : n - 1), "prevoir", s ? "Toutes sont éteintes." : R`$${n} - 1 = ${n - 1}$.`),
    ] }; }),
  exo(2, () => ({
    titre: "Les phares de la voiture",
    enonce: "Un phare d'une voiture grille, l'autre éclaire encore. Un seul bouton commande les deux phares.",
    questions: [
      q("Les phares sont branchés :", SD(false), "reconnaitre", "L'un fonctionne sans l'autre."),
      q("L'interrupteur est placé :", qcmMelange("du côté de la batterie, avant les deux branches", "dans la branche d'un seul phare"), "interrupteur", "Il commande les deux phares."),
      q("Si les phares étaient en série, avec un phare grillé, la voiture aurait :", qcmMelange("aucun phare allumé", "un phare allumé", "deux phares allumés"), "serie", "La seule boucle serait ouverte."),
    ] })),
  exo(3, () => { const k = choix([true, false]), k1 = choix([true, false]); return {
    titre: "Trois lampes et deux interrupteurs",
    enonce: R`Trois lampes $L_1$, $L_2$ et $L_3$ sont en dérivation sur une pile. L'interrupteur $K$ est à côté de la pile, $K_1$ est dans la branche de $L_1$. $K$ est ${k ? "fermé" : "ouvert"} et $K_1$ est ${k1 ? "fermé" : "ouvert"}.`,
    questions: [
      q("La lampe $L_1$ :", qcmMelange(k && k1 ? "brille" : "est éteinte", k && k1 ? "est éteinte" : "brille"), "prevoir", "Il faut que $K$ et $K_1$ soient fermés."),
      q("La lampe $L_2$ :", qcmMelange(k ? "brille" : "est éteinte", k ? "est éteinte" : "brille"), "prevoir", "Elle dépend seulement de $K$."),
      q("Nombre de lampes allumées :", ent(k ? (k1 ? 3 : 2) : 0), "interrupteur", "$K$ commande tout, $K_1$ commande seulement $L_1$."),
    ] }; }),
  exo(4, () => { const n = entier(3, 6), m = entier(4, 10); return {
    titre: "La guirlande",
    enonce: `Une guirlande contient $${n}$ groupes de lampes en dérivation. Chaque groupe contient $${m}$ lampes en série.`,
    questions: [
      q("Nombre total de lampes :", ent(n * m), "reconnaitre", R`$${n} \times ${m} = ${n * m}$.`),
      q("Une lampe grille. Nombre de lampes encore allumées :", ent((n - 1) * m), "prevoir", R`Un groupe s'éteint : $${n * m} - ${m} = ${(n - 1) * m}$.`),
      q("Une autre lampe grille, dans un autre groupe. Nombre de lampes encore allumées :", ent((n - 2) * m), "prevoir", R`$${(n - 1) * m} - ${m} = ${(n - 2) * m}$.`),
      q("Si toutes les lampes étaient en série, après une seule panne, nombre de lampes allumées :", ent(0), "serie", "Il n'y aurait qu'une boucle."),
    ] }; }),
  exo(5, () => { const et = choix([true, false]); return et ? {
    titre: "La machine à deux boutons",
    enonce: "Une machine dangereuse ne doit démarrer que si l'on appuie sur deux boutons en même temps. Appuyer sur un bouton ferme son interrupteur.",
    questions: [
      q("Les deux interrupteurs doivent être placés :", SD(true), "interrupteur", "La boucle n'est complète que si les deux sont fermés."),
      q("On appuie sur un seul bouton. La machine :", qcmMelange("ne démarre pas", "démarre"), "prevoir", "L'autre interrupteur coupe la boucle."),
      q("L'intérêt de ce montage est :", qcmMelange("de garder les deux mains loin de la machine", "d'user moins vite les boutons", "d'aller plus vite"), "securite", "Les deux mains sont occupées par les boutons."),
      q("Un fil relie par erreur les deux bornes d'un des interrupteurs. La machine démarre avec :", qcmMelange("un seul bouton", "deux boutons", "aucun bouton"), "court", "L'interrupteur court-circuité ne coupe plus la boucle."),
    ] } : {
    titre: "L'alarme du coffre",
    enonce: "Une alarme doit sonner si l'on ouvre la porte ou le tiroir d'un coffre. Chaque ouverture ferme un interrupteur.",
    questions: [
      q("Au repos, les deux interrupteurs sont :", qcmMelange("ouverts", "fermés"), "interrupteur", "La sonnerie ne doit pas fonctionner."),
      q("L'un par rapport à l'autre, les interrupteurs doivent être placés :", SD(false), "interrupteur", "Un seul interrupteur fermé doit suffire."),
      q("Avec ce montage, on ouvre seulement le tiroir. La sonnerie :", qcmMelange("fonctionne", "reste muette"), "prevoir", "Une branche est fermée : la boucle est complète."),
      q("Avec les interrupteurs en série, on ouvre seulement le tiroir. La sonnerie :", qcmMelange("reste muette", "fonctionne"), "serie", "L'autre interrupteur coupe la boucle."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
