// Banque d'exercices interactifs : Sixième, La proportionnalité.
import { entier, choix, nb, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, tableau } from "../college-maths.js";

const competences = {
  definition: comp("Grandeurs proportionnelles", "1. Grandeurs proportionnelles"),
  reconnaitre: fiche("Reconnaître une situation de proportionnalité", "Reconnaître une situation de proportionnalité"),
  lineaire: comp("Utiliser la linéarité", "3. Utiliser la linéarité"),
  unite: comp("Revenir à l'unité", "4. Revenir à l'unité"),
  probleme: fiche("Résoudre un problème de proportionnalité", "Résoudre un problème de proportionnalité"),
  echelle: fiche("Utiliser une échelle", "Utiliser une échelle"),
};
const R = (x) => Math.round(x * 1e6) / 1e6;
const D = (t) => t.map((x) => (typeof x === "number" ? `$${nb(x)}$` : x));
const PROD = [["kg de pommes", "Masse (kg)"], ["m de ruban", "Longueur (m)"], ["L de peinture", "Volume (L)"], ["cahiers", "Nombre de cahiers"]];
const prix = () => entier(2, 9) + choix([0, 0.5]);

const automatismes = [
  () => { const n = 12 * entier(1, 9), [t, v, c] = choix([["Le double", 2 * n, `2 \\times ${n}`], ["La moitié", n / 2, `${n} \\div 2`], ["Le tiers", n / 3, `${n} \\div 3`], ["Le quart", n / 4, `${n} \\div 4`], ["Le triple", 3 * n, `3 \\times ${n}`], ["Le quadruple", 4 * n, `4 \\times ${n}`]]); return q(`${t} de $${n}$ :`, valeur(v), "definition", `$${c} = ${v}$.`); },
  () => { const k = entier(3, 9), n = entier(3, 12), t = choix([true, false]); return t ? q(`$${k}$ fois plus que $${n}$ :`, valeur(k * n), "definition", `On multiplie : $${k} \\times ${n} = ${k * n}$.`) : q(`$${k}$ fois moins que $${k * n}$ :`, valeur(n), "definition", `On divise : $${k * n} \\div ${k} = ${n}$.`); },
  () => { const [u] = choix(PROD), a = entier(2, 5), k = entier(2, 5), p = a * prix(); return q(`$${a}$ ${u} coûtent $${nb(p)}$ €. Combien coûtent $${a * k}$ ${u}, en euros ?`, valeur(p * k), "lineaire", `C'est $${k}$ fois plus : $${k} \\times ${nb(p)} = ${nb(p * k)}$.`); },
  () => { const [u] = choix(PROD), a = entier(2, 5), b = a + entier(1, 4), p = prix(); return q(`$${a}$ ${u} coûtent $${nb(a * p)}$ € et $${b}$ ${u} coûtent $${nb(b * p)}$ €. Combien coûtent $${a + b}$ ${u}, en euros ?`, valeur((a + b) * p), "lineaire", `On additionne : $${nb(a * p)} + ${nb(b * p)} = ${nb((a + b) * p)}$.`); },
  () => { const [u] = choix(PROD), a = entier(3, 8), p = prix(); return q(`$${a}$ ${u} coûtent $${nb(a * p)}$ €. Quel est le prix d'une seule unité, en euros ?`, valeur(p), "unite", `$${nb(a * p)} \\div ${a} = ${nb(p)}$.`); },
  () => { const [u] = choix(PROD), a = choix([3, 5]), b = choix([4, 7, 8, 11]), p = prix(); return q(`$${a}$ ${u} coûtent $${nb(a * p)}$ €. Combien coûtent $${b}$ ${u}, en euros ?`, valeur(b * p), "unite", `Une unité coûte $${nb(p)}$ €, donc $${b} \\times ${nb(p)} = ${nb(b * p)}$.`); },
  () => { const f = 20 * entier(3, 15), n = choix([2, 6, 8, 12]); return q(`Une recette pour $4$ personnes demande $${f}$ g de farine. Combien faut-il de farine pour $${n}$ personnes, en grammes ?`, valeur((f * n) / 4), "lineaire", { 2: `La moitié : $${f} \\div 2 = ${f / 2}$.`, 6: `La recette et la moitié : $${f} + ${f / 2} = ${1.5 * f}$.`, 8: `Le double : $2 \\times ${f} = ${2 * f}$.`, 12: `Le triple : $3 \\times ${f} = ${3 * f}$.` }[n]); },
  () => { const [s, o, c] = choix([["l'âge d'une personne et sa taille", false, "On ne double pas de taille quand l'âge double."], ["le nombre de timbres identiques et leur prix", true, "On multiplie par le prix d'un timbre."], ["le côté d'un carré et son périmètre", true, "On multiplie par $4$."], ["le côté d'un carré et son aire", false, "Si le côté double, l'aire est multipliée par $4$."], ["la masse d'oranges achetées et le prix, à $3$ € le kilogramme", true, "On multiplie par $3$."], ["la durée d'un trajet en taxi et le prix, avec $4$ € à payer au départ", false, "Les $4$ € du départ ne sont payés qu'une fois."], ["le diamètre d'un cercle et sa longueur", true, "On multiplie par $\\pi$."], ["la pointure et l'âge d'un adulte", false, "La pointure d'un adulte ne change presque plus."]]); return q(`Ces grandeurs sont-elles proportionnelles : ${s} ?`, ouiNon(o), "reconnaitre", c); },
  () => { const k = entier(2, 6), a = entier(1, 3), b = a + entier(1, 3), c = b + entier(1, 4), ok = choix([true, false]), [, g] = choix(PROD); return q(`Ce tableau représente-t-il une situation de proportionnalité ?${tableau(D([g, a, b, c]), D(["Prix (€)", a * k, b * k, c * k - (ok ? 0 : choix([1, 2]))]))}`, ouiNon(ok), "reconnaitre", ok ? `On multiplie toujours par $${k}$.` : `$${a} \\times ${k} = ${a * k}$ et $${b} \\times ${k} = ${b * k}$, mais $${c} \\times ${k} = ${c * k}$.`); },
  () => { const k = choix([2, 5, 10, 20, 25, 50]), n = entier(2, 12), t = choix([true, false]); return t ? q(`Sur une carte, $1$ cm représente $${k}$ km. Quelle distance réelle correspond à $${n}$ cm, en km ?`, valeur(n * k), "echelle", `$${n} \\times ${k} = ${n * k}$.`) : q(`Sur une carte, $1$ cm représente $${k}$ km. Quelle longueur représente $${n * k}$ km sur la carte, en cm ?`, valeur(n), "echelle", `$${n * k} \\div ${k} = ${n}$.`); },
  () => { const e = choix([100, 200, 500, 1000]), n = entier(2, 9); return q(`Un plan est à l'échelle $1/${String(e).replace("1000", "1\\,000")}$. Une longueur de $${n}$ cm sur le plan représente combien de mètres dans la réalité ?`, valeur((n * e) / 100), "echelle", `$${n} \\times ${e} = ${n * e}$ cm, soit $${(n * e) / 100}$ m.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Si $3$ stylos coûtent $6$ €, alors $5$ stylos coûtent $8$ €.", false, "Un stylo coûte $2$ €, donc $5$ stylos coûtent $10$ €.", "unite"],
      ["Si une grandeur double, une grandeur proportionnelle double aussi.", true, "C'est la linéarité.", "lineaire"],
      ["« $5$ € le kilogramme » annonce une situation de proportionnalité.", true, "Le prix est égal à $5$ fois la masse.", "definition"],
      ["À $20$ ans, on mesure deux fois plus qu'à $10$ ans.", false, "La taille n'est pas proportionnelle à l'âge.", "reconnaitre"],
      ["À l'échelle $1/100$, $1$ cm représente $1$ m.", true, "$100$ cm $= 1$ m.", "echelle"],
      ["Une place coûte $8$ € et le carnet de $10$ places $65$ € : le prix est proportionnel au nombre de places.", false, "$10 \\times 8 = 80$.", "reconnaitre"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Au même prix", () => {
    const a = entier(3, 5), p = prix(), P = a * p;
    return [`$${a}$ kg de fruits coûtent $${nb(P)}$ €. Le prix est proportionnel à la masse.`, [
      q(`Combien coûtent $${2 * a}$ kg, en euros ?`, valeur(2 * P), "lineaire", `Le double : $2 \\times ${nb(P)} = ${nb(2 * P)}$.`),
      q("Combien coûte $1$ kg, en euros ?", valeur(p), "unite", `$${nb(P)} \\div ${a} = ${nb(p)}$.`),
      q(`Combien coûtent $${2 * a + 1}$ kg, en euros ?`, valeur(2 * P + p), "lineaire", `$${nb(2 * P)} + ${nb(p)} = ${nb(2 * P + p)}$.`),
    ]];
  }),
  exo(2, "Compléter un tableau", () => {
    const k = entier(3, 9), a = 2, b = choix([3, 5]), c = choix([10, 20]), d = entier(11, 16);
    return [`Le prix est proportionnel à la longueur de tissu.${tableau(D(["Longueur (m)", a, b, c, "?"]), D(["Prix (€)", a * k, "?", "?", d * k]))}`, [
      q("Quel est le prix d'un mètre, en euros ?", valeur(k), "unite", `$${a * k} \\div 2 = ${k}$.`),
      q(`Quel est le prix de $${b}$ m, en euros ?`, valeur(b * k), "unite", `$${b} \\times ${k} = ${b * k}$.`),
      q(`Quel est le prix de $${c}$ m, en euros ?`, valeur(c * k), "lineaire", `$${c / 2}$ fois plus que pour $2$ m : $${c / 2} \\times ${a * k} = ${c * k}$.`),
      q(`Quelle longueur peut-on acheter avec $${d * k}$ €, en mètres ?`, valeur(d), "probleme", `$${d * k} \\div ${k} = ${d}$.`),
    ]];
  }),
  exo(2, "Une recette", () => {
    const f = 40 * entier(4, 9), o = 2 * entier(1, 3), l = 100 * entier(2, 6);
    return [`Pour $4$ personnes, une recette demande $${f}$ g de farine, $${o}$ œufs et $${l}$ mL de lait. On cuisine pour $6$ personnes.`, [
      q("Quelle masse de farine faut-il, en grammes ?", valeur(1.5 * f), "lineaire", `$6 = 4 + 2$ : $${f} + ${f / 2} = ${1.5 * f}$.`),
      q("Combien d'œufs faut-il ?", valeur(1.5 * o), "lineaire", `$${o} + ${o / 2} = ${1.5 * o}$.`),
      q("Quel volume de lait faut-il, en mL ?", valeur(1.5 * l), "lineaire", `$${l} + ${l / 2} = ${1.5 * l}$.`),
      q("Et pour $10$ personnes, combien de grammes de farine ?", valeur(2.5 * f), "lineaire", `$10 = 6 + 4$ : $${1.5 * f} + ${f} = ${2.5 * f}$.`),
    ]];
  }),
  exo(2, "Le plan de la maison", () => {
    const k = choix([50, 100, 200]), a = 2 * entier(3, 8), r = 2 * entier(1, 3);
    return [`Sur le plan d'une maison, $1$ cm représente $${k}$ cm.`, [
      q(`Une pièce mesure $${a}$ cm sur le plan. Combien mesure-t-elle en réalité, en mètres ?`, valeur((a * k) / 100), "echelle", `$${a} \\times ${k} = ${a * k}$ cm, soit $${(a * k) / 100}$ m.`),
      q(`Un mur mesure $${r}$ m en réalité. Combien mesure-t-il sur le plan, en cm ?`, valeur((r * 100) / k), "echelle", `$${r}$ m $= ${r * 100}$ cm et $${r * 100} \\div ${k} = ${(r * 100) / k}$.`),
      q("Quelle est l'échelle de ce plan ?", qcmMelange(`$1/${k}$`, `$${k}/1$`, `$1/${k * 100}$`), "echelle", `$1$ cm représente $${k}$ cm.`),
    ]];
  }),
  exo(3, "Comparer deux offres", () => {
    const m = choix([250, 500]), n = 2000 / m, p = entier(8, 15) / 10, K = R(p * n), G = R(K - entier(3, 9) / 10);
    return [`Un magasin vend le même riz en deux paquets : $${m}$ g à $${nb(p)}$ € et $2$ kg à $${nb(G)}$ €.`, [
      q("Combien de petits paquets faut-il pour obtenir $2$ kg ?", valeur(n), "lineaire", `$2\\,000 \\div ${m} = ${n}$.`),
      q("Combien coûtent $2$ kg de riz en petits paquets, en euros ?", valeur(K), "lineaire", `$${n} \\times ${nb(p)} = ${nb(K)}$.`),
      q("Le prix est-il proportionnel à la masse ?", ouiNon(false), "reconnaitre", `Le grand paquet coûte $${nb(G)}$ € et non $${nb(K)}$ €.`),
      q("Quel paquet est le plus avantageux ?", qcm(["le petit", "le grand"], 1), "probleme", `On économise $${nb(R(K - G))}$ € pour $2$ kg.`),
    ]];
  }),
  exo(3, "Les battements du cœur", () => {
    const [s, k] = choix([[15, 4], [20, 3], [30, 2]]), b = entier(Math.ceil(63 / k), Math.floor(93 / k)), t = entier(3, 9);
    return [`Au repos, le cœur de Jade bat $${b}$ fois en $${s}$ secondes, à un rythme régulier.`, [
      q("Combien de fois bat-il en une minute ?", valeur(k * b), "lineaire", `Une minute, c'est $${k}$ fois $${s}$ s : $${k} \\times ${b} = ${k * b}$.`),
      q(`Combien de fois bat-il en $${t}$ minutes ?`, valeur(t * k * b), "unite", `$${t} \\times ${k * b} = ${t * k * b}$.`),
      q("Combien de fois bat-il en une heure ?", valeur(60 * k * b), "lineaire", `$60 \\times ${k * b} = ${60 * k * b}$.`),
    ]];
  }),
  exo(3, "Trouver l'erreur", () => {
    const p = choix([1.5, 2.5, 3, 4]), a = choix([4, 6, 8]), d = 2;
    return [`$${a}$ stylos coûtent $${nb(a * p)}$ €. Noé affirme : « $${a + d}$ stylos, c'est $${d}$ de plus, donc ils coûtent $${nb(a * p + d)}$ €. »`, [
      q("Quelle est son erreur ?", qcmMelange("Il a ajouté le même nombre aux deux grandeurs.", "Il a multiplié au lieu de diviser.", "Il s'est trompé d'unité."), "reconnaitre", "Ajouter $2$ stylos n'ajoute pas $2$ €."),
      q("Quel est le prix d'un stylo, en euros ?", valeur(p), "unite", `$${nb(a * p)} \\div ${a} = ${nb(p)}$.`),
      q(`Quel est le bon prix de $${a + d}$ stylos, en euros ?`, valeur((a + d) * p), "lineaire", `$${nb(a * p)} + ${nb(d * p)} = ${nb((a + d) * p)}$.`),
    ]];
  }),
  exo(4, "Deux imprimantes", () => {
    const u = entier(12, 20), a = entier(3, 5), t = entier(6, 9), n = entier(12, 25), w = u + choix([-2, -1, 1, 2]), b = entier(4, 6);
    return [`L'imprimante A imprime $${u * a}$ pages en $${a}$ minutes, à vitesse constante.`, [
      q(`Combien de pages imprime-t-elle en $${t}$ minutes ?`, valeur(u * t), "unite", `$${u * a} \\div ${a} = ${u}$ pages par minute, puis $${t} \\times ${u} = ${u * t}$.`),
      q(`Combien de minutes lui faut-il pour imprimer $${u * n}$ pages ?`, valeur(n), "probleme", `$${u * n} \\div ${u} = ${n}$.`),
      q(`L'imprimante B imprime $${w * b}$ pages en $${b}$ minutes. Laquelle est la plus rapide ?`, qcm(["A", "B"], u > w ? 0 : 1), "probleme", `B imprime $${w * b} \\div ${b} = ${w}$ pages par minute.`),
    ]];
  }),
  exo(5, "La maquette", () => {
    const e = choix([50, 40, 80]), m = 4 * entier(3, 8), r = entier(6, 15), f = e / 2;
    return [`Une maquette d'avion est à l'échelle $1/${e}$ : $1$ cm sur la maquette représente $${e}$ cm dans la réalité.`, [
      q(`La maquette mesure $${m}$ cm de long. Quelle est la longueur réelle de l'avion, en mètres ?`, valeur((m * e) / 100), "echelle", `$${m} \\times ${e} = ${m * e}$ cm, soit $${nb((m * e) / 100)}$ m.`),
      q(`L'envergure réelle est $${nb((r * e) / 100)}$ m. Combien mesure-t-elle sur la maquette, en cm ?`, valeur(r), "echelle", `$${r * e} \\div ${e} = ${r}$.`),
      q(`À l'échelle $1/${f}$, la maquette du même avion serait :`, qcmMelange("plus grande", "plus petite", "de la même taille"), "echelle", `$1$ cm représente seulement $${f}$ cm : il faut plus de centimètres.`),
      q(`Quelle serait la longueur de cette nouvelle maquette, en cm ?`, valeur(2 * m), "echelle", `$${m * e} \\div ${f} = ${2 * m}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
