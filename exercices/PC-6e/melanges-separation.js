// Banque d'exercices interactifs : physique-chimie 6e, Séparer les constituants d'un mélange.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  melange: cours("Qu'est-ce qu'un mélange ?", "1. Qu'est-ce qu'un mélange ?"),
  solides: cours("Séparer des solides", "2. Séparer des solides"),
  liquide: cours("Séparer un solide et un liquide", "3. Séparer un solide et un liquide"),
  dissous: cours("Récupérer un solide dissous", "5. Récupérer un solide dissous"),
  choisir: fiche("Choisir une technique de séparation", "Choisir une technique de séparation"),
  filtrer: fiche("Réussir une filtration", "Réussir une filtration"),
  ampoule: fiche("Utiliser une ampoule à décanter", "Utiliser une ampoule à décanter"),
};
const TECH = { "le tamisage": ["du sable et des graviers", "de la farine et des noisettes"], "la filtration": ["de l'eau et du café moulu", "de l'eau et du sable fin"], "l'ampoule à décanter": ["de l'eau et de l'huile", "de l'eau et du pétrole"], "l'aimant": ["des clous en fer et de la sciure", "de la limaille de fer et du sable"], "l'évaporation": ["le sel dissous et l'eau de mer (pour garder le sel)"] };

const automatismes = [
  tri("choisir", (x) => `Pour séparer ${x}, on utilise :`, TECH),
  tri("melange", (x) => `${x} : ce mélange est`, { homogène: ["L'eau salée", "L'eau sucrée", "Le sirop bien mélangé dans l'eau", "Le vinaigre dans l'eau"], hétérogène: ["L'eau boueuse", "L'huile et l'eau", "Une salade de fruits", "Le sable dans l'eau"] }, (x, c) => (c === "homogène" ? "On ne distingue pas les constituants." : "On distingue au moins deux constituants.")),
  () => { const x = entier(2, 12); return q(`Un litre d'eau de mer contient ${v(35, U.g)} de sel. Quelle masse de sel récupère-t-on en évaporant ${v(x, U.L)} ?`, rep(35 * x, U.g, { rel: 0.01 }), "dissous", R`$${x} \times 35 = ${35 * x}\ \mathrm{g}$.`); },
  () => { const a = entier(4, 12) * 10, b = entier(2, 9) * 10; return q(`On verse ${v(a, U.mL)} d'eau et ${v(b, U.mL)} d'huile dans une ampoule à décanter. Quel volume recueille-t-on en premier par le robinet ?`, rep(a, U.mL), "ampoule", "L'eau est au-dessous : elle coule en premier."); },
  qcms("liquide", [
    ["Le liquide qui a traversé le filtre s'appelle :", "Il est limpide.", "le filtrat", "le tamis", "le résidu"],
    ["On laisse reposer de l'eau boueuse : la boue tombe au fond. C'est :", "On laisse agir le temps.", "une décantation", "une filtration", "une évaporation"],
    ["Une passoire qui retient les pâtes joue le rôle :", "L'eau passe, les solides restent.", "d'un filtre", "d'un aimant", "d'une ampoule à décanter"],
  ]),
  qcms("ampoule", [
    ["Dans une ampoule à décanter, l'huile est :", "Elle est plus légère que l'eau pour un même volume.", "au-dessus de l'eau", "au-dessous de l'eau", "mélangée à l'eau"],
    ["Avant d'ouvrir le robinet de l'ampoule, il faut :", "Les deux couches doivent être nettes.", "laisser reposer", "chauffer", "secouer"],
  ]),
  qcms("filtrer", [
    ["Pour bien filtrer, on verse le mélange :", "Rien ne doit passer à côté du filtre.", "doucement, sans dépasser le haut du filtre", "très vite, jusqu'au bord de l'entonnoir", "à côté du filtre"],
    ["Le filtrat est encore trouble. Le plus probable :", "On recommence avec un filtre neuf.", "le filtre est percé", "l'eau est trop froide", "le bécher est trop grand"],
  ]),
  vfs("dissous", [
    ["Un filtre en papier retient le sel dissous.", false, "le sel dissous traverse le filtre."],
    ["Dans un marais salant, l'eau s'évapore et le sel reste.", true, "le sel ne s'évapore pas."],
  ]),
  vfs("solides", [
    ["Un tamis sépare des solides de tailles différentes.", true, "les petits grains passent, les gros restent."],
    ["Un aimant peut séparer le cuivre du sable.", false, "le cuivre n'est pas attiré par un aimant."],
  ]),
  vfs("liquide", [
    ["Une eau limpide après filtration est forcément potable.", false, "elle peut contenir des microbes ou des matières dissoutes."],
  ]),
];

const exercices = [
  exo(1, () => { const t = choix(Object.keys(TECH)), m = choix(TECH[t]), h = choix([["L'eau boueuse", "hétérogène"], ["L'eau sucrée", "homogène"], ["La vinaigrette au repos", "hétérogène"]]); return {
    titre: "Mélange et technique",
    enonce: `On étudie deux mélanges.`,
    questions: [
      q(`${h[0]} est un mélange :`, qcmMelange(h[1], "homogène", "hétérogène"), "melange", h[1] === "homogène" ? "On ne distingue pas les constituants." : "On distingue plusieurs constituants."),
      q(`Pour séparer ${m}, on utilise :`, qcmMelange(t, ...Object.keys(TECH).filter((x) => x !== t).slice(0, 3)), "choisir", `La bonne technique est : ${t}.`),
    ] }; }),
  exo(2, () => { const a = entier(6, 12) * 10, b = entier(2, 5) * 10; return {
    titre: "Eau et huile",
    enonce: `On verse ${v(a, U.mL)} d'eau et ${v(b, U.mL)} d'huile dans une ampoule à décanter, puis on laisse reposer.`,
    questions: [
      q("Volume total :", rep(a + b, U.mL), "ampoule", R`$${a} + ${b} = ${a + b}\ \mathrm{mL}$.`),
      q("Le liquide qui sort en premier est :", qcmMelange("l'eau", "l'huile"), "ampoule", "L'eau forme la couche du dessous."),
      q("Volume restant dans l'ampoule quand toute l'eau est sortie :", rep(b, U.mL), "ampoule", "Il ne reste que l'huile."),
    ] }; }),
  exo(3, () => { const x = entier(4, 10), s = choix([30, 35, 40]), n = entier(3, 8); return {
    titre: "Récolter du sel",
    enonce: `Un litre d'une eau de mer contient ${v(s, U.g)} de sel. On en laisse évaporer ${v(x, U.L)} dans un bac.`,
    questions: [
      q("L'eau de mer claire est un mélange :", qcmMelange("homogène", "hétérogène"), "melange", "On ne voit pas le sel dissous."),
      q("Masse de sel récupérée :", rep(x * s, U.g, { rel: 0.01 }), "dissous", R`$${x} \times ${s} = ${x * s}\ \mathrm{g}$.`),
      q(`Volume d'eau de mer pour obtenir ${v(s * n * 10, U.g)} de sel :`, rep(10 * n, U.L), "dissous", R`$${f(s * n * 10)} \div ${s} = ${10 * n}\ \mathrm{L}$.`),
      q("L'évaporation est plus rapide quand il y a :", qcmMelange("du soleil et du vent", "de la pluie", "du froid"), "dissous", "La chaleur et le vent aident l'eau à s'évaporer."),
    ] }; }),
  exo(4, () => { const a = entier(5, 15), b = entier(20, 40), c = entier(10, 25); return {
    titre: "Trois solides mélangés",
    enonce: `Un mélange contient ${v(a, U.g)} de limaille de fer, ${v(b, U.g)} de sable et du sel. Sa masse totale est ${v(a + b + c, U.g)}.`,
    questions: [
      q("Pour retirer la limaille de fer, on utilise :", qcmMelange("un aimant", "un filtre", "une ampoule à décanter"), "solides", "Le fer est attiré par un aimant."),
      q("Masse de sel dans le mélange :", rep(c, U.g), "solides", R`$${a + b + c} - ${a} - ${b} = ${c}\ \mathrm{g}$.`),
      q("On ajoute de l'eau, on remue et on filtre. Dans le filtre, il reste :", qcmMelange("le sable", "le sel", "le sable et le sel"), "filtrer", "Le sel s'est dissous : il traverse le filtre avec l'eau."),
      q("Pour récupérer enfin le sel, il faut :", qcmMelange("faire évaporer l'eau", "filtrer une deuxième fois", "utiliser l'aimant"), "dissous", "L'eau part, le sel reste."),
    ] }; }),
  exo(5, () => { const p = choix([100, 150, 200, 250]), n = choix([4, 6, 8, 10]); return {
    titre: "De l'eau douce au soleil",
    enonce: `On place de l'eau de mer dans un bol fermé par un film, au soleil. Les gouttes formées sous le film tombent dans un petit verre. Une installation donne ${v(p, U.mL)} d'eau par jour.`,
    questions: [
      q("L'eau de mer chauffée par le soleil :", qcmMelange("s'évapore", "fond", "se solidifie"), "dissous", "L'eau liquide devient de la vapeur."),
      q("Sur le film plus frais, la vapeur :", qcmMelange("redevient liquide", "devient du sel", "disparaît"), "dissous", "C'est une liquéfaction."),
      q("L'eau du petit verre est :", qcmMelange("douce", "salée"), "dissous", "Le sel ne s'évapore pas, il reste dans le bol."),
      q(`Volume obtenu en un jour avec ${n} installations :`, rep(n * p, U.mL), "choisir", R`$${n} \times ${p} = ${f(n * p)}\ \mathrm{mL}$.`),
      q("Ce volume en litres :", rep(n * p / 1000, U.L), "choisir", R`$${f(n * p)} \div 1\,000 = ${f(n * p / 1000)}\ \mathrm{L}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
