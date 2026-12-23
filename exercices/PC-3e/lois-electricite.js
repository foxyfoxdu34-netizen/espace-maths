// Banque d'exercices interactifs : physique-chimie 3e, Lois de l'électricité.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  montage: fiche("Reconnaître un montage en série ou en dérivation", "Reconnaître un montage en série ou en dérivation"),
  grandeurs: cours("L'intensité et la tension", "2. L'intensité et la tension"),
  intensites: fiche("Appliquer les lois des intensités", "Appliquer les lois des intensités"),
  tensions: fiche("Appliquer les lois des tensions", "Appliquer les lois des tensions"),
  serie: cours("Lois du circuit en série", "3. Lois du circuit en série"),
  derivation: cours("Lois du circuit en dérivation", "4. Lois du circuit en dérivation"),
  securite: cours("Court-circuit et sécurité", "5. Court-circuit et sécurité"),
};

const automatismes = [
  () => { const I = entier(5, 90) / 100; return q(`Deux lampes différentes sont en série avec un générateur. L'intensité dans la première est ${v(I, U.A)}. Quelle est l'intensité dans la seconde ?`, rep(I, U.A), "intensites", "Dans un circuit en série, l'intensité est la même partout."); },
  () => { const a = entier(5, 60) / 100, b = entier(5, 60) / 100; return q(`Deux lampes sont en dérivation. Elles sont traversées par des courants de ${v(a, U.A)} et ${v(b, U.A)}. Quelle est l'intensité fournie par le générateur ?`, rep(a + b, U.A, { abs: 0.002 }), "intensites", R`Loi d'additivité : $I = I_1 + I_2 = ${f(a)} + ${f(b)} = ${f(a + b)}\ \mathrm{A}$.`); },
  () => { const a = entier(5, 40) / 100, b = entier(5, 40) / 100; return q(`Un générateur fournit ${v(a + b, U.A)} à deux lampes en dérivation. La première est traversée par ${v(a, U.A)}. Quelle est l'intensité dans la seconde ?`, rep(b, U.A, { abs: 0.002 }), "intensites", R`$I_2 = I - I_1 = ${f(a + b)} - ${f(a)} = ${f(b)}\ \mathrm{A}$.`); },
  () => { const a = entier(10, 60) / 10, b = entier(10, 60) / 10; return q(`Deux lampes sont en série avec une pile. Les tensions à leurs bornes sont ${v(a, U.V)} et ${v(b, U.V)}. Quelle est la tension aux bornes de la pile ?`, rep(a + b, U.V, { abs: 0.05 }), "tensions", R`Loi d'additivité des tensions : $${f(a)} + ${f(b)} = ${f(a + b)}\ \mathrm{V}$.`); },
  () => { const g = choix([6, 9, 12]), a = entier(10, 45) / 10; return q(`Un générateur de ${v(g, U.V)} alimente en série une lampe et un moteur. La tension aux bornes de la lampe est ${v(a, U.V)}. Quelle est la tension aux bornes du moteur ?`, rep(g - a, U.V, { abs: 0.05 }), "tensions", R`$${g} - ${f(a)} = ${f(g - a)}\ \mathrm{V}$.`); },
  () => { const g = choix([4.5, 6, 9, 12, 230]); return q(`Deux lampes sont branchées en dérivation aux bornes d'un générateur de ${v(g, U.V)}. Quelle est la tension aux bornes de chaque lampe ?`, rep(g, U.V), "tensions", "En dérivation, la tension est la même aux bornes de chaque branche (loi d'unicité)."); },
  () => { const x = entier(2, 95) * 10; return q(`Convertis ${v(x, U.mA)} en ampères.`, rep(x / 1000, U.A), "grandeurs", R`On divise par $1\,000$ : $${f(x / 1000)}\ \mathrm{A}$.`); },
  qcms("grandeurs", [
    ["Quel appareil mesure une intensité ?", "Il se branche en série.", "l'ampèremètre", "le voltmètre", "l'ohmmètre"],
    ["Quel appareil mesure une tension ?", "Il se branche en dérivation.", "le voltmètre", "l'ampèremètre", "le dynamomètre"],
    ["Comment branche-t-on un voltmètre ?", "On le branche aux bornes du dipôle étudié.", "en dérivation", "en série"],
    ["Comment branche-t-on un ampèremètre ?", "Le courant à mesurer doit le traverser.", "en série", "en dérivation"],
    ["L'unité de tension est :", "Du nom d'Alessandro Volta.", "le volt", "l'ampère", "le watt"],
  ]),
  qcms("montage", [
    ["Un circuit qui forme une seule boucle est :", "Les dipôles sont branchés les uns à la suite des autres.", "en série", "en dérivation"],
    ["Dans un circuit, une lampe grillée n'empêche pas l'autre de briller. Les lampes sont :", "Chaque lampe forme sa propre boucle avec le générateur.", "en dérivation", "en série"],
    ["Dans une guirlande, une lampe est dévissée et toutes s'éteignent. Les lampes sont :", "Le circuit est ouvert partout.", "en série", "en dérivation"],
    ["Les prises d'une maison sont branchées :", R`Chaque appareil reçoit $230\ \mathrm{V}$ et fonctionne indépendamment des autres.`, "en dérivation", "en série"],
  ]),
  vfs("serie", [
    ["Dans un circuit en série, l'intensité est plus grande avant la lampe qu'après.", false, "l'intensité est la même en tout point : le courant n'est pas « consommé »."],
    ["Dans un circuit en série, la tension du générateur est la somme des tensions aux bornes des récepteurs.", true, "c'est la loi d'additivité des tensions."],
    ["Dans un circuit en série, l'ordre des dipôles change la valeur de l'intensité.", false, "l'ordre n'a pas d'influence."],
  ]),
  vfs("derivation", [
    ["En dérivation, l'intensité dans la branche principale est la somme des intensités dans les branches dérivées.", true, "c'est la loi d'additivité des intensités."],
    ["En dérivation, les tensions s'ajoutent.", false, "elles sont égales ; ce sont les intensités qui s'ajoutent."],
    ["Quand on ajoute une lampe en dérivation, le générateur fournit un courant plus intense.", true, "l'intensité de la nouvelle branche s'ajoute aux autres."],
  ]),
  qcms("securite", [
    ["Relier directement les deux bornes d'un générateur par un fil provoque :", "L'intensité devient très grande : les fils chauffent, risque d'incendie.", "un court-circuit", "un circuit ouvert", "une économie d'énergie"],
    ["Quel appareil coupe le courant quand l'intensité est trop grande ?", "Il protège l'installation contre les surintensités.", "le disjoncteur ou le fusible", "le voltmètre", "la prise de terre seule"],
    ["Brancher trop d'appareils sur une multiprise est dangereux parce que :", "Les intensités s'ajoutent et les fils s'échauffent.", "l'intensité devient trop grande", "la tension devient trop grande", "la tension devient nulle"],
  ]),
];

const exercices = [
  exo(1, () => { const g = choix([6, 9, 12]), a = entier(20, 40) / 10, I = entier(10, 40) / 100; return {
    titre: "Deux lampes en série",
    enonce: `Un générateur de ${v(g, U.V)} alimente deux lampes $L_1$ et $L_2$ en série. On mesure $U_1 = ${f(a)}\\ \\mathrm{V}$ aux bornes de $L_1$ et une intensité de ${v(I, U.A)} dans $L_1$.`,
    questions: [
      q("Tension aux bornes de $L_2$ :", rep(g - a, U.V), "tensions", R`$U_2 = ${g} - ${f(a)} = ${f(g - a)}\ \mathrm{V}$.`),
      q("Intensité dans $L_2$ :", rep(I, U.A), "intensites", "En série, l'intensité est la même partout."),
      q("On dévisse $L_1$. La lampe $L_2$ :", qcmMelange("s'éteint", "brille plus", "brille autant"), "montage", "Le circuit est ouvert : plus aucun courant ne circule."),
    ] }; }),
  exo(2, () => { const g = choix([6, 12]), a = entier(15, 45) / 100, b = entier(15, 45) / 100; return {
    titre: "Deux lampes en dérivation",
    enonce: `Deux lampes $L_1$ et $L_2$ sont en dérivation aux bornes d'un générateur de ${v(g, U.V)}. Le générateur fournit ${v(a + b, U.A)} et $L_1$ est traversée par ${v(a, U.A)}.`,
    questions: [
      q("Tension aux bornes de $L_1$ :", rep(g, U.V), "tensions", "Loi d'unicité des tensions : même tension que le générateur."),
      q("Intensité dans $L_2$ :", rep(b, U.A), "intensites", R`$I_2 = ${f(a + b)} - ${f(a)} = ${f(b)}\ \mathrm{A}$.`),
      q("On dévisse $L_1$. La lampe $L_2$ :", qcmMelange("continue de briller", "s'éteint"), "montage", "Elle forme encore une boucle fermée avec le générateur."),
      q("Le générateur fournit alors une intensité de :", rep(b, U.A), "derivation", "Il ne reste que la branche de $L_2$."),
    ] }; }),
  exo(3, () => { const i = entier(5, 15) / 100, n = entier(3, 6); return {
    titre: "Une guirlande en dérivation",
    enonce: `Une guirlande comporte $${n}$ lampes identiques branchées en dérivation sous ${v(4.5, U.V)}. Chacune est traversée par ${v(i, U.A)}.`,
    questions: [
      q("Tension aux bornes de chaque lampe :", rep(4.5, U.V), "tensions", "En dérivation, la tension est la même pour toutes."),
      q("Intensité fournie par le générateur :", rep(n * i, U.A), "intensites", R`$${n} \times ${f(i)} = ${f(n * i)}\ \mathrm{A}$.`),
      q("Cette intensité en milliampères :", rep(n * i * 1000, U.mA), "grandeurs", R`$${f(n * i)} \times 1\,000 = ${f(n * i * 1000)}\ \mathrm{mA}$.`),
      q("Pourquoi choisit-on ce montage plutôt qu'en série ?", qcmMelange("si une lampe grille, les autres continuent de briller", "l'intensité totale est plus petite", "la tension totale est plus grande"), "montage", "Les branches sont indépendantes."),
    ] }; }),
  exo(4, () => { const g = choix([9, 12]), a = entier(25, 45) / 10, i1 = entier(10, 30) / 100, i2 = entier(10, 30) / 100; return {
    titre: "Un circuit mixte",
    enonce: `Un générateur de ${v(g, U.V)} alimente un moteur placé dans la branche principale, puis deux lampes $L_1$ et $L_2$ en dérivation entre elles. On mesure : tension du moteur ${v(a, U.V)} ; intensités ${v(i1, U.A)} dans $L_1$ et ${v(i2, U.A)} dans $L_2$.`,
    questions: [
      q("Intensité dans la branche principale :", rep(i1 + i2, U.A), "intensites", R`$${f(i1)} + ${f(i2)} = ${f(i1 + i2)}\ \mathrm{A}$.`),
      q("Intensité dans le moteur :", rep(i1 + i2, U.A), "serie", "Le moteur est dans la branche principale."),
      q("Tension aux bornes de $L_1$ :", rep(g - a, U.V), "tensions", R`La boucle générateur, moteur, $L_1$ est une seule maille : $${g} - ${f(a)} = ${f(g - a)}\ \mathrm{V}$.`),
      q("Tension aux bornes de $L_2$ :", rep(g - a, U.V), "tensions", "$L_1$ et $L_2$ sont en dérivation : même tension."),
    ] }; }),
  exo(5, () => { const A = [["un four", 13], ["une bouilloire", 9], ["un grille-pain", 4], ["un lave-vaisselle", 10]], c = choix([[0, 2], [0, 1], [1, 2], [1, 3], [2, 3]]), [x, y] = c.map((k) => A[k]), s = x[1] + y[1], ok = s <= 16; return {
    titre: "Une prise bien chargée",
    enonce: `Sur une multiprise prévue pour $16\\ \\mathrm{A}$ au maximum, on branche ${x[0]} (${v(x[1], U.A)}) et ${y[0]} (${v(y[1], U.A)}). La tension du secteur est $230\\ \\mathrm{V}$.`,
    questions: [
      q("Les deux appareils sont branchés :", qcmMelange("en dérivation", "en série"), "montage", "Les prises d'une multiprise sont en dérivation."),
      q("Tension aux bornes de chaque appareil :", rep(230, U.V), "tensions", "Loi d'unicité des tensions."),
      q("Intensité totale quand les deux appareils fonctionnent :", rep(s, U.A), "intensites", R`$${x[1]} + ${y[1]} = ${s}\ \mathrm{A}$.`),
      q("Cette utilisation est-elle sans danger ?", qcmMelange(ok ? "oui, on ne dépasse pas 16 A" : "non, on dépasse 16 A", ok ? "non, on dépasse 16 A" : "oui, on ne dépasse pas 16 A"), "securite", ok ? `$${s}\\ \\mathrm{A}$ ne dépasse pas $16\\ \\mathrm{A}$.` : `$${s} > 16$ : la multiprise peut chauffer et prendre feu.`),
      q("Dans une installation, le rôle du disjoncteur est :", qcmMelange("d'ouvrir le circuit si l'intensité est trop grande", "d'augmenter la tension", "de mesurer l'énergie consommée"), "securite", "Il coupe le courant en cas de surintensité ou de court-circuit."),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
