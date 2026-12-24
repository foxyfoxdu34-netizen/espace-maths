// Banque d'exercices interactifs : Sixième, La vision dans l'espace (solides, assemblages de cubes, vues, patrons).
import { entier, choix, melanger, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, ouiNon, tableau, solide, empilement, carreaux } from "../college-maths.js";

const competences = {
  solides: fiche("Reconnaître un solide", "Reconnaître un solide"),
  vocabulaire: comp("Faces, arêtes et sommets", "1. Les solides à reconnaître"),
  perspective: comp("Lire un dessin en perspective", "2. Lire un dessin en perspective"),
  vues: fiche("Dessiner la vue de face et la vue de dessus", "Dessiner la vue de face et la vue de dessus"),
  coder: comp("Coder un assemblage", "4. Coder un assemblage"),
  patron: fiche("Vérifier un patron de cube", "Vérifier un patron de cube"),
};
const som = (t) => t.reduce((a, b) => a + b, 0), total = (h) => som(h.flat());
// Hauteurs [fond, devant] ; la rangée de devant n'est jamais plus haute que le fond : tout se voit
function tas(vide = false) { const f = [entier(1, 4), entier(1, 4), entier(1, 4)], d = f.map((x) => entier(vide ? 0 : 1, Math.max(1, x - 1))); return [f, d]; }
const face = (h) => h[0].map((x, i) => Math.max(x, h[1][i]));
// Carreaux d'une vue de face à partir des hauteurs des colonnes
const vue = (t) => { const M = Math.max(...t); return t.flatMap((h, x) => Array.from({ length: h }, (_, i) => [x, M - 1 - i])); };
const code = (h) => tableau(["", "colonne 1", "colonne 2", "colonne 3"], ["**fond**", ...h[0].map((x) => `$${x}$`)], ["**devant**", ...h[1].map((x) => `$${x}$`)]);
const PATRONS = [[[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]];
const FAUX = [[[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], "Il y a un bloc de $4$ carrés."], [[[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], "Il y a $5$ carrés alignés : deux faces se superposent."], [[[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 0]], "Les deux carrés du haut se superposent au pliage."], [[[0, 0], [1, 0], [2, 0], [3, 0], [1, 1]], "Il n'y a que $5$ carrés."], [[[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]], "Il y a un bloc de $4$ carrés."]];
const NOMS = { pave: "un pavé droit", prisme: "un prisme droit", pyramide: "une pyramide", cylindre: "un cylindre", cone: "un cône" };

const automatismes = [
  () => { const g = choix(Object.keys(NOMS)), a = melanger(Object.values(NOMS).filter((x) => x !== NOMS[g])).slice(0, 3); return q(`Quel est ce solide ?${solide(g)}`, qcmMelange(NOMS[g], ...a), "solides", { pave: "Ses six faces sont des rectangles.", prisme: "Il a deux bases triangulaires superposables et des faces latérales rectangulaires.", pyramide: "Ses faces latérales sont des triangles qui se rejoignent au sommet.", cylindre: "Ses deux bases sont des disques.", cone: "Il a une base en forme de disque et un sommet." }[g]); },
  () => { const [n, f, a, s] = choix([["un cube", 6, 12, 8], ["un pavé droit", 6, 12, 8], ["un prisme droit à base triangulaire", 5, 9, 6], ["une pyramide à base carrée", 5, 8, 5], ["une pyramide à base triangulaire", 4, 6, 4]]), t = choix([0, 1, 2]); return q(`Combien ${n} a-t-${n.startsWith("une") ? "elle" : "il"} ${["de faces", "d'arêtes", "de sommets"][t]} ?`, valeur([f, a, s][t]), "vocabulaire", `$${f}$ faces, $${a}$ arêtes et $${s}$ sommets.`); },
  () => { const [o, b, f, g] = choix([["une boîte de conserve", "un cylindre", "un cône", "un prisme droit"], ["une balle de ping-pong", "une boule", "un cylindre", "un cône"], ["une brique", "un pavé droit", "une pyramide", "un cylindre"], ["un cornet de glace", "un cône", "un cylindre", "une pyramide"], ["un dé à jouer", "un cube", "une boule", "une pyramide"], ["un rouleau de papier plein", "un cylindre", "une boule", "un pavé droit"]]); return q(`À quel solide ressemble ${o} ?`, qcmMelange(b, f, g), "solides", `C'est ${b}.`); },
  () => { const h = tas(); return q(`Chaque colonne repose sur le sol. Combien de cubes contient cet assemblage ?${empilement(h)}`, valeur(total(h)), "coder", `Fond : $${h[0].join(" + ")}$. Devant : $${h[1].join(" + ")}$. En tout : $${total(h)}$.`); },
  () => { const h = tas(), v = face(h); let a, b; const p = () => v.map((x) => Math.max(1, x + choix([-1, 0, 1]))); do { a = choix([melanger(v), p()]); b = p(); } while (new Set([v, a, b].map(String)).size < 3); const n = melanger([v, a, b]), L = ["A", "B", "C"]; return q(`Quelle est la vue de face de cet assemblage ?${empilement(h)}${carreaux(n.map(vue), L, { alt: "Trois vues de face possibles" })}`, qcm(L, n.indexOf(v)), "vues", `Les colonnes ont pour hauteurs $${v[0]}$, $${v[1]}$ et $${v[2]}$.`); },
  () => { const h = tas(true), n = h.flat().filter((x) => x > 0).length; return q(`Combien de carrés compte la vue de dessus de cet assemblage ?${empilement(h)}`, valeur(n), "vues", `Il y a $${n}$ emplacements occupés au sol.`); },
  () => { const h = tas(true); return q(`Voici le nombre de cubes de chaque colonne d'un assemblage. Combien de cubes contient-il ?${code(h)}`, valeur(total(h)), "coder", `$${h.flat().join(" + ")} = ${total(h)}$.`); },
  () => { const f = [entier(1, 4), entier(1, 4), entier(1, 4)], d = [entier(1, 4), entier(1, 4), entier(1, 4)], i = entier(0, 2), h = [f, d]; return q(`Voici le codage d'un assemblage. Sur la vue de face, quelle est la hauteur de la colonne $${i + 1}$ ?${code(h)}`, valeur(face(h)[i]), "vues", `On prend la plus grande des hauteurs $${f[i]}$ et $${d[i]}$.`); },
  () => { const ok = choix([true, false]), [f, c] = ok ? [choix(PATRONS), "Chaque face du cube apparaît une seule fois au pliage."] : choix(FAUX); return q(`Cette figure est-elle un patron de cube ?${carreaux([f], [], { alt: "Figure formée de carrés" })}`, ouiNon(ok), "patron", c); },
  () => { const x = entier(1, 6); return q(`Sur un dé, la somme des points de deux faces opposées est $7$. Quelle face est opposée au $${x}$ ?`, valeur(7 - x), "patron", `$7 - ${x} = ${7 - x}$.`); },
  () => { const [s, b, f, g] = choix([["latérales d'une pyramide", "des triangles", "des rectangles", "des disques"], ["latérales d'un prisme droit", "des rectangles", "des triangles", "des disques"], ["d'un cube", "des carrés", "des triangles", "des disques"], ["d'un pavé droit", "des rectangles", "des triangles", "des hexagones"]]); return q(`Quelle est la forme des faces ${s} ?`, qcmMelange(b, f, g), "vocabulaire", `Ce sont ${b}.`); },
  () => {
    const [e, v, c, k] = choix([
      ["Un cylindre est un polyèdre.", false, "Sa surface latérale est courbe et ses bases sont des disques.", "vocabulaire"],
      ["Un cube est un pavé droit particulier.", true, "Ses faces sont des carrés, donc des rectangles.", "solides"],
      ["Sur un dessin en perspective, les arêtes cachées sont en pointillés.", true, "C'est une convention.", "perspective"],
      ["Sur un dessin en perspective, toutes les faces d'un cube sont dessinées comme des carrés.", false, "Certaines faces sont déformées.", "perspective"],
      ["Deux assemblages différents peuvent avoir la même vue de face.", true, "La vue de face ne montre pas ce qui est caché derrière.", "vues"],
      ["Toute figure formée de $6$ carrés est un patron de cube.", false, "Par exemple, $6$ carrés alignés ne conviennent pas.", "patron"],
      ["Une boule n'a ni arête ni sommet.", true, "Elle est ronde dans toutes les directions.", "vocabulaire"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Reconnaître et décrire", () => {
    const [g, n, f, a, s] = choix([["pave", "un pavé droit", 6, 12, 8], ["prisme", "un prisme droit", 5, 9, 6], ["pyramide", "une pyramide", 5, 8, 5]]);
    return [`Observer ce solide.${solide(g)}`, [
      q("Quel est son nom ?", qcmMelange(n, ...["un pavé droit", "un prisme droit", "une pyramide", "un cylindre"].filter((x) => x !== n)), "solides", `C'est ${n}.`),
      q("Combien a-t-il de faces ?", valeur(f), "vocabulaire", `$${f}$ faces, en comptant celles qui sont cachées.`),
      q("Combien a-t-il d'arêtes ?", valeur(a), "vocabulaire", `$${a}$ arêtes, dont certaines sont en pointillés.`),
      q("Combien a-t-il de sommets ?", valeur(s), "vocabulaire", `$${s}$ sommets.`),
    ]];
  }),
  exo(2, "Compter les cubes d'un assemblage", () => {
    const h = tas(), M = Math.max(...h[0]);
    return [`Chaque colonne repose sur le sol.${empilement(h)}`, [
      q("Combien de cubes y a-t-il dans la rangée du fond ?", valeur(som(h[0])), "coder", `$${h[0].join(" + ")} = ${som(h[0])}$.`),
      q("Combien de cubes y a-t-il en tout ?", valeur(total(h)), "coder", `Avec la rangée de devant ($${h[1].join(" + ")}$) : $${total(h)}$.`),
      q("Combien de cubes y a-t-il dans la couche du bas ?", valeur(6), "coder", "Les $6$ emplacements du sol sont occupés."),
      q("Combien de couches l'assemblage compte-t-il, au plus haut ?", valeur(M), "vues", `La plus haute colonne compte $${M}$ cube${M > 1 ? "s" : ""}.`),
    ]];
  }),
  exo(2, "Patron ou pas ?", () => {
    const p = choix(PATRONS), [f, c] = choix(FAUX), b = choix([true, false]), t = b ? [p, f] : [f, p];
    return [`Une seule de ces deux figures est un patron de cube.${carreaux(t, ["Figure A", "Figure B"], { alt: "Deux figures formées de carrés" })}`, [
      q("Laquelle ?", qcm(["Figure A", "Figure B"], b ? 0 : 1), "patron", `L'autre figure ne convient pas. ${c}`),
      q("Combien de carrés faut-il pour un patron de cube ?", valeur(6), "patron", "Un carré par face."),
      q("Combien d'arêtes du cube sont formées par un pli, dans un patron en un seul morceau ?", valeur(5), "patron", "Les $6$ carrés sont reliés entre eux par $5$ côtés communs."),
    ]];
  }),
  exo(3, "Du codage aux vues", () => {
    const h = [[entier(1, 4), entier(1, 4), entier(1, 4)], [entier(0, 4), entier(1, 4), entier(0, 4)]], v = face(h), g = h.map((r) => Math.max(...r));
    return [`Voici le nombre de cubes de chaque colonne d'un assemblage, vu de dessus.${code(h)}`, [
      q("Combien de cubes contient l'assemblage ?", valeur(total(h)), "coder", `$${h.flat().join(" + ")} = ${total(h)}$.`),
      q("Combien de carrés compte la vue de face ?", valeur(som(v)), "vues", `On garde la plus grande hauteur de chaque colonne : $${v.join(" + ")} = ${som(v)}$.`),
      q("Combien de carrés compte la vue de gauche ?", valeur(som(g)), "vues", `On garde la plus grande hauteur de chaque rangée : $${g.join(" + ")} = ${som(g)}$.`),
      q("Combien de carrés compte la vue de dessus ?", valeur(h.flat().filter((x) => x).length), "vues", "On compte les emplacements qui contiennent au moins un cube."),
    ]];
  }),
  exo(3, "Autour d'un dé", () => {
    const a = entier(1, 6), b = choix([1, 2, 3, 4, 5, 6].filter((x) => x !== a && x !== 7 - a));
    return [`Sur un dé, la somme des points de deux faces opposées est $7$. Un dé posé sur la table montre $${a}$ sur le dessus et $${b}$ devant.`, [
      q("Quel nombre est écrit sur la face posée sur la table ?", valeur(7 - a), "patron", `$7 - ${a} = ${7 - a}$.`),
      q("Quel nombre est écrit derrière ?", valeur(7 - b), "patron", `$7 - ${b} = ${7 - b}$.`),
      q("Quelle est la somme des points de toutes les faces visibles en tournant autour du dé, sans le soulever ?", valeur(21 - (7 - a)), "patron", `Toutes les faces : $3 \\times 7 = 21$. On enlève la face du dessous : $21 - ${7 - a} = ${14 + a}$.`),
    ]];
  }),
  exo(4, "Le moins et le plus de cubes", () => {
    const v = [entier(1, 4), entier(1, 4), entier(2, 4)];
    return [`La vue de face d'un assemblage montre trois colonnes. L'assemblage a deux rangées (fond et devant) et chaque emplacement contient au moins un cube.${carreaux([vue(v)], ["Vue de face"], { alt: "Vue de face" })}`, [
      q("Combien de carrés compte la vue de face ?", valeur(som(v)), "vues", `$${v.join(" + ")} = ${som(v)}$.`),
      q("Quel est le plus petit nombre de cubes possible ?", valeur(som(v) + 3), "coder", `Dans chaque colonne, un emplacement a la hauteur voulue et l'autre un seul cube : $${som(v)} + 3 = ${som(v) + 3}$.`),
      q("Quel est le plus grand nombre de cubes possible ?", valeur(2 * som(v)), "coder", `Les deux rangées sont identiques : $2 \\times ${som(v)} = ${2 * som(v)}$.`),
    ]];
  }),
  exo(5, "Les faces visibles d'une barre", () => {
    const n = entier(3, 6), m = 10 * entier(1, 5), t = entier(12, 40);
    return [`On colle $${n}$ cubes en ligne et on pose la barre sur une table.${empilement([Array(n).fill(1)])}`, [
      q("Combien de faces de cubes peut-on voir en tournant autour, sans soulever la barre ?", valeur(3 * n + 2), "perspective", `Dessus, devant et derrière : $3 \\times ${n}$. Avec les deux bouts : $${3 * n} + 2 = ${3 * n + 2}$.`),
      q(`Même question avec $${m}$ cubes en ligne.`, valeur(3 * m + 2), "perspective", `$3 \\times ${m} + 2 = ${3 * m + 2}$.`),
      q(`On voit $${3 * t + 2}$ faces. Combien y a-t-il de cubes ?`, valeur(t), "perspective", `$${3 * t + 2} - 2 = ${3 * t}$, puis $${3 * t} \\div 3 = ${t}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
