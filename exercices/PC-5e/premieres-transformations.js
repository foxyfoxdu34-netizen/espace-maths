// Banque d'exercices interactifs : physique-chimie 5e, Premières transformations chimiques.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  decider: fiche("Décider si une transformation est chimique", "Décider si une transformation est chimique"),
  indices: cours("Reconnaître une transformation chimique", "1. Reconnaître une transformation chimique"),
  bilan: fiche("Écrire un bilan avec des mots", "Écrire un bilan avec des mots"),
  reactifs: cours("Réactifs et produits", "3. Réactifs et produits"),
  combustion: cours("Brûler : la combustion", "4. Brûler : la combustion"),
  gaz: fiche("Identifier un gaz", "Identifier un gaz"),
};
const TESTS = [["l'eau de chaux se trouble", "le dioxyde de carbone"], ["une bûchette incandescente se rallume", "le dioxygène"], ["une petite détonation se produit près d'une flamme", "le dihydrogène"]];
const GAZ = TESTS.map((t) => t[1]);
const NATURE = { "une transformation chimique": ["Une allumette qui brûle", "Un clou qui rouille", "Du vinaigre qui mousse sur du calcaire", "Un gâteau qui cuit"], "un changement d'état": ["Un glaçon qui fond", "L'eau qui bout", "La cire qui durcit"], "un mélange": ["Le sel qui se dissout dans l'eau", "Le sirop versé dans l'eau"] };
// [phrase, réactifs, produits]
const BILANS = [["Le charbon (carbone) brûle avec le dioxygène et donne du dioxyde de carbone.", ["le carbone", "le dioxygène"], ["le dioxyde de carbone"]], ["Le fer, le dioxygène et l'eau donnent de la rouille.", ["le fer", "le dioxygène", "l'eau"], ["la rouille"]], ["Le méthane brûle avec le dioxygène et donne du dioxyde de carbone et de l'eau.", ["le méthane", "le dioxygène"], ["le dioxyde de carbone", "l'eau"]], ["Le dihydrogène brûle avec le dioxygène et donne de l'eau.", ["le dihydrogène", "le dioxygène"], ["l'eau"]]];

const automatismes = [
  tri("decider", (x) => `${x}, c'est :`, NATURE, (x, c) => (c === "une transformation chimique" ? "De nouvelles matières se forment." : c === "un mélange" ? "Les matières de départ sont toujours là." : "La matière reste la même, seul son état change.")),
  () => { const [t, g] = choix(TESTS); return q(`Lors d'un test, ${t}. Le gaz est :`, qcmMelange(g, ...GAZ), "gaz", `Ce test positif caractérise ${g}.`); },
  () => { const [p, r, d] = choix(BILANS), c = choix([true, false]); return q(`${p} Dans cette transformation, ${choix(c ? r : d)} est :`, qcmMelange(c ? "un réactif" : "un produit", c ? "un produit" : "un réactif"), "reactifs", c ? "Cette matière disparaît : c'est un réactif." : "Cette matière se forme : c'est un produit."); },
  () => { const [p, r, d] = choix(BILANS), s = (l) => l.map((x) => x.replace(/^(le |la |l')/, "")).join(" + "); return q(`${p} Le bilan est :`, qcmMelange(`${s(r)} → ${s(d)}`, `${s(d)} → ${s(r)}`, `${s([...r, ...d])} → rien`), "bilan", "Les réactifs sont à gauche de la flèche, les produits à droite."); },
  tri("combustion", (x) => `Dans une combustion, ${x} est :`, { "un combustible": ["le bois", "l'essence", "le gaz de ville", "la cire d'une bougie"], "le comburant": ["le dioxygène de l'air"], "l'énergie d'activation": ["l'étincelle", "la flamme d'une allumette"] }),
  () => { const a = entier(8, 15), k = entier(2, 4); return q(`Sous un bocal d'un litre, une bougie s'éteint au bout de ${v(a, U.s)}. Quelle durée peut-on prévoir sous un bocal de ${v(k, U.L)} ?`, rep(a * k, U.s), "combustion", R`Il y a $${k}$ fois plus de dioxygène : $${k} \times ${a} = ${a * k}\ \mathrm{s}$.`); },
  qcms("combustion", [
    ["Couvrir une flamme avec un couvercle retire :", "L'air ne peut plus arriver.", "le comburant", "le combustible", "l'énergie d'activation"],
    ["Fermer le robinet de gaz retire :", "Il n'y a plus rien à brûler.", "le combustible", "le comburant", "l'énergie d'activation"],
    ["Le gaz mortel formé quand l'air manque est :", "Il est invisible et sans odeur.", "le monoxyde de carbone", "le dioxygène", "la vapeur d'eau"],
    ["De l'huile prend feu dans une poêle. Il faut :", "L'eau projetterait l'huile enflammée.", "couvrir la poêle", "verser de l'eau", "souffler dessus"],
  ]),
  vfs("indices", [
    ["Des bulles prouvent toujours une transformation chimique.", false, "l'eau qui bout fait des bulles, mais c'est un changement d'état."],
    ["Lors d'une transformation chimique, de nouvelles matières apparaissent.", true, "ce sont les produits."],
    ["Un changement de couleur peut indiquer une transformation chimique.", true, "c'est un des indices possibles."],
    ["Couper du papier est une transformation chimique.", false, "c'est toujours du papier."],
  ]),
  vfs("reactifs", [
    ["Les réactifs disparaissent pendant la transformation.", true, "ils sont transformés en produits."],
    ["La transformation continue même quand un réactif est épuisé.", false, "elle s'arrête dès qu'il manque un réactif."],
  ]),
];

const exercices = [
  exo(1, () => { const [p, r, d] = choix(BILANS); return {
    titre: "Réactifs et produits",
    enonce: p,
    questions: [
      q("Un réactif est :", qcmMelange(r[0], ...d), "reactifs", "Un réactif disparaît."),
      q("Un produit est :", qcmMelange(d[0], ...r), "reactifs", "Un produit se forme."),
      q("Cette transformation est :", qcmMelange("chimique", "un changement d'état", "un simple mélange"), "decider", "Une nouvelle matière est apparue."),
    ] }; }),
  exo(2, () => { const [t, g] = choix(TESTS); return {
    titre: "Un gaz inconnu",
    enonce: `On recueille un gaz dans un tube. On le teste : ${t}.`,
    questions: [
      q("Ce gaz est :", qcmMelange(g, ...GAZ), "gaz", `C'est le test de reconnaissance : ${g}.`),
      q("Ce gaz n'était pas présent avant l'expérience. La transformation est :", qcmMelange("chimique", "un changement d'état"), "decider", "Une nouvelle matière s'est formée."),
      q("Pour réaliser ce test, il faut porter :", qcmMelange("des lunettes de protection", "un casque audio", "rien de spécial"), "gaz", "On protège toujours ses yeux."),
    ] }; }),
  exo(3, () => { const a = entier(8, 15), k = entier(2, 4); return {
    titre: "La bougie sous le bocal",
    enonce: `Une bougie allumée est couverte par un bocal de ${v(1, U.L)}. Elle s'éteint au bout de ${v(a, U.s)}.`,
    questions: [
      q("Elle s'éteint car il manque :", qcmMelange("du dioxygène", "du dioxyde de carbone", "de la cire"), "combustion", "Le comburant est épuisé."),
      q(`Durée prévue avec un bocal de ${v(k, U.L)} :`, rep(a * k, U.s), "combustion", R`$${k} \times ${a} = ${a * k}\ \mathrm{s}$.`),
      q("L'eau de chaux versée dans le bocal se trouble. Il s'est formé :", qcmMelange("du dioxyde de carbone", "du dioxygène", "du dihydrogène"), "gaz", "Seul le dioxyde de carbone trouble l'eau de chaux."),
    ] }; }),
  exo(4, () => { const a = entier(4, 9) * 10, b = entier(3, 8), c = entier(30, 60); return {
    titre: "Vinaigre et bicarbonate",
    enonce: `Dans une bouteille fermée par un ballon, on fait réagir ${v(a, U.g)} de vinaigre et ${v(b, U.g)} de bicarbonate de sodium. La bouteille et le ballon vides ont une masse de ${v(c, U.g)}. Le ballon se gonfle.`,
    questions: [
      q("L'indice d'une transformation chimique est :", qcmMelange("un gaz se forme", "le vinaigre coule", "la bouteille est transparente"), "indices", "Le ballon se remplit d'un gaz nouveau."),
      q("Masse totale avant la réaction :", rep(a + b + c, U.g, { rel: 0.005 }), "reactifs", R`$${a} + ${b} + ${c} = ${a + b + c}\ \mathrm{g}$.`),
      q("Masse totale après la réaction, ballon toujours en place :", rep(a + b + c, U.g, { rel: 0.005 }), "reactifs", "Rien n'est sorti : la masse ne change pas."),
      q("On retire le ballon plein de gaz. La masse de la bouteille :", qcmMelange("est plus petite", "est plus grande", "est la même qu'avec le ballon"), "reactifs", "Le ballon et le gaz ne sont plus pesés."),
    ] }; }),
  exo(5, () => ({
    titre: "Un chauffage dangereux",
    enonce: "Dans une cabane aux fenêtres fermées, un poêle à bois fonctionne mal. Les aérations sont bouchées par la neige.",
    questions: [
      q("Le combustible est :", qcmMelange("le bois", "l'air", "la neige"), "combustion", "C'est la matière qui brûle."),
      q("Le comburant est :", qcmMelange("le dioxygène de l'air", "le diazote de l'air", "le bois"), "combustion", "Il est nécessaire à la combustion."),
      q("La combustion est mauvaise car il manque :", qcmMelange("du dioxygène", "du bois", "de l'eau"), "combustion", "L'air ne se renouvelle pas."),
      q("Le gaz dangereux qui peut se former est :", qcmMelange("le monoxyde de carbone", "le dioxygène", "l'hélium"), "combustion", "Il est mortel, invisible et sans odeur."),
      q("Le premier geste est :", qcmMelange("aérer et sortir", "ajouter du bois", "se coucher"), "combustion", "Il faut ensuite appeler les secours, au 18 ou au 112."),
    ] })),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
