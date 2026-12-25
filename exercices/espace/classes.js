// Outils et symboles proposés dans chaque classe : première classe où chacun apparaît, d'après les programmes.
// Le choix dépend de la classe seulement, jamais de l'exercice : il ne doit donner aucun indice.
// Un outil retiré d'une classe reste affiché dans les réponses déjà écrites (espace.js garde tous les outils pour relire).
const CLASSES = ["Primaire", "6e", "5e", "4e", "3e", "2nde", "1re", "Tle"];

// Outils : { id : [de, à] } ; sans « à », jusqu'en Terminale ; absent de la liste : toutes les classes.
// Au primaire, la barre montre directement les outils, sans menu.
const OUTILS = {
  "op-addition": ["Primaire", "6e"], "op-soustraction": ["Primaire", "6e"], "op-multiplication": ["Primaire", "6e"], "op-division": ["Primaire", "6e"], "s-primaire": ["Primaire", "Primaire"],
  ecriture: ["6e"], titre: ["6e"], calcul: ["6e"], "s-base": ["6e"],
  programme: ["5e"], systeme: ["3e"], variations: ["2nde"], arbre: ["4e"],
  "m-deduction": ["5e"], "m-contre-exemple": ["5e"], "m-absurde": ["3e"], "m-cas": ["3e"], "m-equivalence": ["2nde"], "m-contraposee": ["1re"], "m-recurrence": ["Tle"],
  "s-geo3": ["6e", "3e"], "s-fct3": ["5e", "3e"], "s-analyse": ["2nde"], "s-ensembles": ["2nde"], "s-geo": ["2nde"], "s-proba": ["2nde"], "s-grec": ["2nde"], "s-expertes": ["Tle"],
  "pc-molecule": ["2nde"], "pc-equation": ["4e"], "pc-avancement": ["1re"], "pc-axe": ["3e"], "pc-schema": ["6e"],
  "pc-m-calcul": ["4e"], "pc-m-protocole": ["6e"], "pc-m-graphique": ["5e"], "pc-m-mecanique": ["2nde"], "pc-m-vecteurs": ["1re"], "pc-m-equadiff": ["Tle"],
  "pc-s-unites3": ["6e", "3e"], "pc-s-unites": ["2nde"], "pc-s-physique": ["2nde"], "pc-s-chimie3": ["4e", "3e"], "pc-s-chimie": ["2nde"],
};

// Symboles, désignés par leur palette et leur description.
const SYMBOLES = {
  "s-base": { "5e": ["puissance"], "4e": ["racine carrée", "fois 10 puissance"], "3e": ["indice", "valeur absolue ou distance", "plus ou moins"] },
  "s-geo3": { "4e": ["cosinus"], "3e": ["vecteur", "sinus", "tangente"] },
  "s-fct3": { "4e": ["image", "associe", "événement contraire"] },
  "s-analyse": {
    "1re": ["exponentielle", "dérivée", "somme"],
    Tle: ["logarithme népérien", "logarithme décimal", "dérivée seconde", "dérivée, notation différentielle", "composée", "limite", "tend vers", "par valeurs supérieures", "par valeurs inférieures", "intégrale", "crochet", "produit", "factorielle"],
  },
  "s-ensembles": { "1re": ["pour tout", "il existe"] },
  "s-geo": { "1re": ["produit scalaire"], Tle: ["coordonnées dans l'espace", "accolade à trois lignes"] },
  "s-proba": { "1re": ["probabilité conditionnelle", "espérance", "variance", "écart type"], Tle: ["coefficient binomial", "loi binomiale"] },
  "pc-s-unites3": {
    "5e": ["volt", "ampère", "hertz", "mètre par seconde", "gramme par litre"], "4e": ["newton", "ohm", "gramme par centimètre cube"], "3e": ["newton par kilogramme"],
  },
  "pc-s-unites": {
    "1re": ["mètre par seconde carrée", "pascal", "coulomb", "électronvolt", "gramme par mole", "mole par litre"],
    Tle: ["radian", "farad", "watt par mètre carré", "siemens par mètre", "mole par litre et par seconde", "joule par kelvin", "kelvin par watt", "becquerel", "par seconde"],
  },
  "pc-s-physique": {
    "1re": ["coordonnées", "produit scalaire", "indice c", "indice pp", "indice m", "indice f", "indice max"],
    Tle: ["vecteur unitaire tangent", "vecteur unitaire normal", "dérivée par rapport au temps", "dérivée seconde", "exponentielle", "indice un demi", "f prime 1", "tau"],
  },
  "pc-s-chimie3": { "3e": ["symbole avec charge", "pH"] },
  "pc-s-chimie": {
    "1re": ["concentration d'une espèce", "concentration finale", "V E", "x final", "x max", "double flèche"],
    Tle: ["rapport à la concentration standard", "concentration standard", "pH", "p K A", "K A", "K", "Q r", "tau", "logarithme décimal"],
  },
};
const NOMS = { "pc-equation": { libelle: "Équation chimique", jusque: "4e" } }; // le nucléaire n'est pas encore vu

export function outilsDe(outils, cle) {
  const matiere = cle.startsWith("PC-") ? "pc" : "maths", rang = CLASSES.indexOf(cle.replace("PC-", ""));
  const des = (c) => rang >= CLASSES.indexOf(c);
  return outils.flatMap((o) => {
    if (!OUTILS[o.id] && o.cles) return o.cles.includes(cle) ? [o] : [];
    if (matiere === "pc" ? o.id === "s-expertes" : o.id.startsWith("pc-")) return [];
    const [de, a = "Tle"] = OUTILS[o.id] ?? ["Primaire"];
    if (!des(de) || rang > CLASSES.indexOf(a)) return [];
    const nom = NOMS[o.id];
    if (nom && rang <= CLASSES.indexOf(nom.jusque)) o = { ...o, libelle: nom.libelle };
    if (cle === "Primaire" && o.type !== "palette" && o.menu) return [{ ...o, menu: null, barre: true }];
    if (o.type !== "palette" || !SYMBOLES[o.id]) return [o];
    const absents = new Set(Object.entries(SYMBOLES[o.id]).filter(([c]) => !des(c)).flatMap(([, l]) => l));
    const groupes = o.groupes.map((g) => ({ ...g, touches: g.touches.filter((t) => !absents.has(t.aide)) })).filter((g) => g.touches.length);
    return groupes.length ? [{ ...o, groupes }] : [];
  });
}
export { OUTILS, SYMBOLES }; // pour les contrôles
