// Banque d'exercices interactifs : physique-chimie 6e, Produits dangereux et sécurité.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, tri, U, touchesCollege } from "../college.js";

const competences = {
  pictogrammes: cours("Reconnaître les pictogrammes", "2. Reconnaître les pictogrammes"),
  risque: cours("Danger et risque", "3. Danger et risque"),
  melanger: cours("Ne jamais mélanger", "4. Ne jamais mélanger"),
  environnement: cours("Protéger l'environnement et réagir", "5. Protéger l'environnement"),
  etiquette: fiche("Lire une étiquette", "Lire une étiquette"),
  proteger: fiche("Se protéger au laboratoire", "Se protéger au laboratoire"),
  accident: fiche("Réagir en cas d'accident", "Réagir en cas d'accident"),
};
// [dessin, danger, conseil]
const PICTOS = [["une flamme", "inflammable", "rester loin des flammes"], ["une tête de mort", "toxique", "ne pas respirer ni avaler le produit"], ["un liquide qui attaque une main et un métal", "corrosif", "porter des gants et des lunettes"], ["un arbre et un poisson morts", "dangereux pour l'environnement", "ne pas verser dans la nature"], ["une bombe qui éclate", "explosif", "éviter les chocs et la chaleur"], ["une flamme au-dessus d'un cercle", "comburant", "le garder loin des matières qui brûlent"], ["une bouteille de gaz", "gaz sous pression", "ne pas chauffer la bouteille"], ["un point d'exclamation", "nocif ou irritant", "éviter le contact avec la peau"]];
// Pour les conseils, les autres réponses viennent d'une famille de dangers différente (feu ou non), pour qu'une seule convienne.
const FEU = ["inflammable", "explosif", "comburant", "gaz sous pression"];
const conseils = (k) => PICTOS.filter((x) => FEU.includes(x[1]) !== FEU.includes(k[1])).slice(0, 3).map((x) => x[2]);
const autres = (k, i) => PICTOS.filter((x) => x !== k).slice(0, 4).map((x) => x[i]).slice(0, 3);

const automatismes = [
  () => { const k = choix(PICTOS); return q(`Un pictogramme montre ${k[0]}. Le produit est :`, qcmMelange(k[1], ...autres(k, 1)), "pictogrammes", `Ce dessin signifie : ${k[1]}.`); },
  () => { const k = choix(PICTOS); return q(`Quel dessin correspond au danger « ${k[1]} » ?`, qcmMelange(k[0], ...autres(k, 0)), "pictogrammes", `Le dessin est ${k[0]}.`); },
  () => { const k = choix(PICTOS); return q(`Quel conseil correspond au danger « ${k[1]} » ?`, qcmMelange(k[2], ...conseils(k)), "etiquette", `Conseil : ${k[2]}.`); },
  tri("risque", (x) => `« ${x} » Cette phrase parle :`, { "d'un danger": ["L'essence est inflammable.", "Ce produit est toxique.", "Le déboucheur est corrosif."], "d'un risque": ["Sans gants, on peut se brûler.", "En fumant près de l'essence, on peut provoquer un incendie.", "Un enfant pourrait avaler ce produit laissé au sol."] }, (x, c) => (c === "d'un danger" ? "C'est une propriété du produit." : "C'est la possibilité d'un accident, qui dépend de ce que l'on fait.")),
  qcms("melanger", [
    ["L'eau de Javel mélangée à un détartrant forme :", "Ce mélange est interdit.", "un gaz toxique, le dichlore", "de l'eau pure", "un meilleur nettoyant"],
    ["Pour nettoyer sans danger, on utilise :", "Des produits mélangés peuvent réagir ensemble.", "un seul produit à la fois", "deux produits mélangés", "tous les produits du placard"],
  ]),
  qcms("accident", [
    ["Un produit corrosif touche la peau. On commence par :", "On prévient aussi un adulte.", "rincer longuement à l'eau", "mettre un pansement", "souffler dessus"],
    ["Quelqu'un a avalé un produit ménager. Il faut :", "On garde l'emballage pour donner le nom du produit.", "appeler le 15 ou le 112", "le faire vomir", "attendre le lendemain"],
    ["Le numéro d'urgence européen est :", "Il fonctionne dans toute l'Union européenne.", R`$112$`, R`$212$`, R`$911$`],
  ]),
  qcms("proteger", [
    ["Au laboratoire, on protège ses yeux avec :", "Une goutte peut blesser gravement l'œil.", "des lunettes", "une écharpe", "la main"],
    ["Avant une expérience, les cheveux longs doivent être :", "Ils pourraient prendre feu ou tremper dans un produit.", "attachés", "mouillés", "détachés"],
  ]),
  vfs("environnement", [
    ["On peut verser un reste de peinture dans l'évier.", false, "on l'apporte à la déchetterie."],
    ["L'huile de vidange doit aller à la déchetterie.", true, "elle pollue l'eau et le sol."],
  ]),
  vfs("melanger", [
    ["On peut garder du déboucheur dans une bouteille de jus de fruits.", false, "quelqu'un pourrait le boire."],
    ["On aère la pièce quand on utilise un produit ménager.", true, "on évite de respirer trop de vapeurs."],
  ]),
  () => { const d = choix([10, 20, 25, 40]), k = entier(2, 6); return q(`L'étiquette conseille ${v(d, U.mL)} de produit pour ${v(5, U.L)} d'eau. Quelle quantité faut-il pour ${v(5 * k, U.L)} d'eau ?`, rep(d * k, U.mL), "etiquette", R`$${k}$ fois plus d'eau : $${k} \times ${d} = ${d * k}\ \mathrm{mL}$.`); },
];

const exercices = [
  exo(1, () => { const k = choix(PICTOS); return {
    titre: "Lire un pictogramme",
    enonce: `Une étiquette porte un losange à bord rouge avec ${k[0]}.`,
    questions: [
      q("Le produit est :", qcmMelange(k[1], ...autres(k, 1)), "pictogrammes", `Ce dessin signifie : ${k[1]}.`),
      q("Le conseil qui correspond à ce danger :", qcmMelange(k[2], ...conseils(k)), "etiquette", `Conseil : ${k[2]}.`),
    ] }; }),
  exo(2, () => { const [p, d, r] = choix([["un déboucheur", "corrosif", "se brûler la peau"], ["de l'alcool à brûler", "inflammable", "provoquer un incendie"], ["un produit contre les rats", "toxique", "s'empoisonner"]]); return {
    titre: "Un produit à la maison",
    enonce: `On trouve ${p} sous l'évier. L'étiquette indique : « ${d} ».`,
    questions: [
      q("Le mot de l'étiquette indique :", qcmMelange("un danger", "un risque"), "risque", "C'est une propriété du produit."),
      q("Le risque est de :", qcmMelange(r, ...["se brûler la peau", "provoquer un incendie", "s'empoisonner"].filter((x) => x !== r)), "risque", `Un produit ${d} peut provoquer cet accident.`),
      q("Pour réduire le risque avec de jeunes enfants, on range le produit :", qcmMelange("en hauteur, dans un placard fermé", "à côté des aliments", "par terre"), "risque", "Le danger reste, mais le risque diminue."),
    ] }; }),
  exo(3, () => { const o = choix([["une odeur piquante apparaît", "un gaz s'est formé"], ["des bulles apparaissent", "un gaz s'est formé"]]); return {
    titre: "Le mélange interdit",
    enonce: `Une personne verse de l'eau de Javel, puis un détartrant dans le même lavabo : ${o[0]}.`,
    questions: [
      q("Cet indice montre que :", qcmMelange(o[1], "l'eau a gelé", "rien ne se passe"), "melanger", "Une transformation chimique a lieu."),
      q("Le gaz formé est :", qcmMelange("le dichlore", "le dioxygène", "le diazote"), "melanger", "C'est un gaz très toxique."),
      q("La première chose à faire est de :", qcmMelange("sortir et aérer", "sentir de plus près", "ajouter un autre produit"), "accident", "On s'éloigne du danger, puis on prévient les secours si besoin."),
      q("Pour éviter cet accident, il fallait :", qcmMelange("lire l'étiquette", "utiliser de l'eau chaude", "verser plus vite"), "etiquette", "L'étiquette interdit ce mélange."),
    ] }; }),
  exo(4, () => { const [a, b] = choix([["du vinaigre dans un tube", "la blouse et les lunettes"], ["un liquide corrosif dans un bécher", "la blouse, les gants et les lunettes"]]); return {
    titre: "Avant l'expérience",
    enonce: `Au laboratoire, une élève doit verser ${a}.`,
    questions: [
      q("Elle porte :", qcmMelange(b, "une écharpe et des sandales", "rien de particulier"), "proteger", "Il faut protéger ses vêtements, sa peau et ses yeux."),
      q("Pour savoir si le produit est dangereux, elle :", qcmMelange("lit l'étiquette", "le goûte", "le sent de très près"), "etiquette", "On ne goûte jamais un produit."),
      q("Une goutte saute dans son œil malgré tout. Elle :", qcmMelange("rince à l'eau et prévient l'adulte", "se frotte l'œil", "continue l'expérience"), "accident", "On rince longuement, au moins 15 minutes."),
      q("À la fin, elle doit :", qcmMelange("se laver les mains", "garder les flacons ouverts", "tout verser dans l'évier"), "proteger", "On rebouche les flacons et on se lave les mains."),
    ] }; }),
  exo(5, () => { const d = choix([20, 25, 40, 50]), t = d + choix([10, 20, 30]), n = choix([40, 50, 52]); return {
    titre: "La bonne dose",
    enonce: `Une bouteille de ${v(1, U.L)} de produit pour le sol est « dangereuse pour l'environnement ». La dose conseillée est ${v(d, U.mL)} par lavage. Une famille en met ${v(t, U.mL)}.`,
    questions: [
      q("Nombre de lavages possibles avec la bonne dose :", rep(1000 / d), "etiquette", R`$1\,000 \div ${d} = ${1000 / d}$ lavages.`),
      q("Produit versé en trop à chaque lavage :", rep(t - d, U.mL), "etiquette", R`$${t} - ${d} = ${t - d}\ \mathrm{mL}$.`),
      q(`Produit versé en trop en ${n} lavages :`, rep(n * (t - d), U.mL, { rel: 0.01 }), "environnement", R`$${n} \times ${t - d} = ${f(n * (t - d))}\ \mathrm{mL}$.`),
      q("Cette quantité en litres :", rep(n * (t - d) / 1000, U.L, { rel: 0.01 }), "environnement", R`$${f(n * (t - d))} \div 1\,000 = ${f(n * (t - d) / 1000)}\ \mathrm{L}$.`),
      q("Le produit en trop :", qcmMelange("peut polluer les rivières", "nettoie toujours mieux", "disparaît sans effet"), "environnement", "Il part avec les eaux usées."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
