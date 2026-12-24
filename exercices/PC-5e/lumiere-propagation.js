// Banque d'exercices interactifs : physique-chimie 5e, Sources et propagation de la lumière.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  sources: fiche("Classer une source de lumière", "Classer une source de lumière"),
  voir: cours("Voir un objet", "2. Voir un objet"),
  visible: fiche("Savoir si un objet est visible", "Savoir si un objet est visible"),
  droite: cours("La lumière va en ligne droite", "3. La lumière va en ligne droite"),
  rayon: fiche("Tracer un rayon lumineux", "Tracer un rayon lumineux"),
  matieres: cours("Transparent, translucide, opaque", "4. Transparent, translucide, opaque"),
  vitesse: cours("La vitesse de la lumière et les dangers", "5. La vitesse de la lumière et les dangers"),
};

const automatismes = [
  tri("sources", (x) => `${x} est :`, { "une source primaire": ["Le Soleil", "Une bougie allumée", "Une étoile", "Un écran de téléphone allumé", "Une luciole qui brille"], "un objet diffusant": ["La Lune", "La planète Mars", "Un livre éclairé", "Un écran de cinéma", "Un gilet jaune"] }, (x, c) => (c === "une source primaire" ? "Cette source produit sa propre lumière." : "Cet objet renvoie la lumière qu'il reçoit.")),
  tri("matieres", (x) => `${x} : cette matière est :`, { transparente: ["Une vitre propre", "L'eau d'un verre"], translucide: ["Le papier calque", "Une vitre dépolie"], opaque: ["Le carton", "Le bois", "L'aluminium"] }),
  () => { const n = entier(2, 9); return q(`La lumière parcourt $300\\,000$ kilomètres chaque seconde. Quelle distance parcourt-elle en ${v(n, U.s)} ?`, rep(300000 * n, U.km), "vitesse", R`$${n} \times 300\,000 = ${f(300000 * n)}\ \mathrm{km}$.`); },
  () => { const n = entier(2, 20); return q(`Combien de temps met la lumière pour parcourir ${v(300000 * n, U.km)} ? (elle parcourt $300\\,000$ kilomètres chaque seconde)`, rep(n, U.s), "vitesse", R`$${f(300000 * n)} \div 300\,000 = ${n}\ \mathrm{s}$.`); },
  qcms("voir", [
    ["On voit un objet si :", "L'œil est un récepteur.", "la lumière qui vient de lui entre dans l'œil", "l'œil envoie de la lumière sur lui", "il est proche"],
    ["Pour lire un livre éclairé par une lampe, la lumière va :", "Le livre est un objet diffusant.", "de la lampe au livre, puis à l'œil", "de l'œil au livre", "de la lampe à l'œil seulement"],
    ["Dans le noir complet, on voit :", "Aucune lumière n'entre dans l'œil.", "rien", "les objets blancs", "les objets brillants"],
  ]),
  qcms("rayon", [
    ["On représente un rayon lumineux par :", "La flèche indique le sens de propagation.", "une droite avec une flèche", "une ligne courbe", "un cercle"],
    ["Un ensemble de rayons lumineux s'appelle :", "Par exemple le faisceau d'une lampe de poche.", "un faisceau", "une ombre", "une source"],
    ["Pour une personne qui regarde un arbre, la flèche du second rayon va :", "La lumière va de l'arbre vers l'œil.", "de l'arbre à l'œil", "de l'œil à l'arbre", "du Soleil à l'œil"],
  ]),
  qcms("visible", [
    ["Un chat est derrière un mur opaque. Il est :", "Le mur arrête la lumière.", "caché", "visible"],
    ["Un poisson est derrière la vitre propre d'un aquarium éclairé. Il est :", "La vitre et l'eau sont transparentes.", "visible", "caché"],
    ["Une balle est posée sur une table dans une pièce totalement noire. Elle est :", "Elle ne reçoit aucune lumière.", "invisible", "visible"],
  ]),
  vfs("droite", [
    ["Dans l'air calme, la lumière se propage en ligne droite.", true, "l'air est transparent et homogène."],
    ["La lumière ne se propage pas dans le vide.", false, "la lumière du Soleil traverse le vide de l'espace."],
    ["On voit toujours le faisceau d'une lampe de côté.", false, "il faut des poussières, de la fumée ou des gouttes d'eau."],
  ]),
  vfs("vitesse", [
    ["On peut regarder le Soleil avec des lunettes de soleil.", false, "elles ne protègent pas assez, la rétine peut être brûlée."],
    ["Un laser dirigé vers les yeux est dangereux.", true, "il peut brûler la rétine."],
  ]),
];

const exercices = [
  exo(1, () => { const [s, o] = choix([["une lampe de bureau", "un cahier"], ["le Soleil", "un arbre"], ["une bougie", "un tableau"]]); return {
    titre: "Source et objet",
    enonce: `Une personne regarde ${o}. La lumière vient de la source suivante : ${s}.`,
    questions: [
      q("La source primaire est :", qcmMelange(s, o, "l'œil"), "sources", "Elle produit sa propre lumière."),
      q("L'objet diffusant est :", qcmMelange(o, s), "sources", "Il renvoie la lumière qu'il reçoit."),
      q("Le premier rayon va :", qcmMelange("de la source à l'objet", "de l'œil à l'objet", "de l'objet à la source"), "rayon", "La lumière part de la source."),
      q("Le second rayon va :", qcmMelange("de l'objet à l'œil", "de l'œil à l'objet"), "rayon", "La lumière diffusée entre dans l'œil."),
    ] }; }),
  exo(2, () => ({
    titre: "Les cartons percés",
    enonce: "Une bougie, trois cartons percés d'un petit trou et un œil sont alignés. On voit la flamme.",
    questions: [
      q("Cette expérience montre que la lumière se propage :", qcmMelange("en ligne droite", "en zigzag", "en cercle"), "droite", "Les trois trous sont alignés."),
      q("On décale le carton du milieu. La flamme est :", qcmMelange("cachée", "encore visible"), "visible", "Le carton arrête la lumière."),
      q("Le carton est une matière :", qcmMelange("opaque", "translucide", "transparente"), "matieres", "Il ne laisse pas passer la lumière."),
      q("On remplace ce carton par une vitre propre. La flamme est :", qcmMelange("visible", "cachée"), "matieres", "La vitre est transparente."),
    ] })),
  exo(3, () => { const [n, d] = choix([["une sonde", 900000], ["une sonde", 1500000], ["un satellite lointain", 600000], ["un astéroïde", 2400000]]), t = d / 300000; return {
    titre: "Un signal dans l'espace",
    enonce: `On envoie un éclair de laser vers ${n}, à ${v(d, U.km)} de la Terre. La lumière parcourt $300\\,000$ kilomètres chaque seconde.`,
    questions: [
      q("Durée du trajet aller :", rep(t, U.s), "vitesse", R`$${f(d)} \div 300\,000 = ${t}\ \mathrm{s}$.`),
      q("Durée pour l'aller et le retour :", rep(2 * t, U.s), "vitesse", R`$2 \times ${t} = ${2 * t}\ \mathrm{s}$.`),
      q("Entre la Terre et cet objet, il y a surtout :", qcmMelange("du vide", "de l'air", "de l'eau"), "droite", "La lumière se propage dans le vide."),
    ] }; }),
  exo(4, () => ({
    titre: "Le phare dans la brume",
    enonce: "La nuit, par temps clair, on distingue à peine le faisceau d'un phare. Par temps de brume, on le voit nettement.",
    questions: [
      q("La brume est formée :", qcmMelange("de fines gouttes d'eau", "de vapeur d'eau invisible", "de fumée"), "droite", "Ce sont des gouttes en suspension dans l'air."),
      q("Le rôle de ces gouttes est de :", qcmMelange("diffuser la lumière vers nos yeux", "produire de la lumière", "accélérer la lumière"), "voir", "Elles se comportent comme de petits objets diffusants."),
      q("Par temps clair, on ne voit pas le faisceau, car la lumière :", qcmMelange("n'entre pas dans nos yeux", "s'arrête en route", "est trop lente"), "voir", "Elle passe à côté de nous."),
      q("Au théâtre, pour rendre les faisceaux visibles, on utilise :", qcmMelange("de la fumée", "du vide", "des vitres"), "droite", "Les particules de fumée diffusent la lumière."),
    ] })),
  exo(5, () => { const h = entier(2, 6), k = choix([2, 3, 4, 5]), b = choix([5, 10, 15, 20]); return {
    titre: "La chambre noire",
    enonce: R`Une boîte est percée d'un petit trou. En face du trou, un papier calque sert d'écran. Une flamme de ${v(h * k, U.cm)} est placée à ${v(b * k, U.cm)} du trou, et l'écran à ${v(b, U.cm)} du trou. La taille de l'image est proportionnelle à la distance entre le trou et l'écran.`,
    questions: [
      q("Le papier calque est :", qcmMelange("translucide", "opaque", "transparent"), "matieres", "Il laisse passer une partie de la lumière."),
      q("Un rayon parti du haut de la flamme arrive :", qcmMelange("en bas de l'écran", "en haut de l'écran", "au milieu de l'écran"), "droite", "Il traverse le trou en ligne droite."),
      q("L'image de la flamme est donc :", qcmMelange("renversée", "à l'endroit"), "droite", "Tous les rayons se croisent dans le trou."),
      q("Combien de fois l'écran est-il plus près du trou que la flamme ?", rep(k), "rayon", R`$${b * k} \div ${b} = ${k}$.`),
      q("Taille de l'image :", rep(h, U.cm), "rayon", R`L'image est $${k}$ fois plus petite que la flamme : $${h * k} \div ${k} = ${h}\ \mathrm{cm}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
