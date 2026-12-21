// Banque d'exercices interactifs : Seconde, Information chiffrée et statistique descriptive.
import { entier, choix, nb, texFrac, valeur, fraction, expr, approx, arrondie, arrondi, qcm, qcmMelange, vraiFaux, par } from "../outils.js";

const competences = {
  proportion: { libelle: "Proportion, proportion de proportion", partie: "Cours", titre: "1. Proportions et pourcentages" },
  pdp: { libelle: "Pourcentage de pourcentage", partie: "Cours", titre: "2. Pourcentage de pourcentage" },
  evolution: { libelle: "Taux d'évolution, coefficient multiplicateur", partie: "Cours", titre: "3. Évolutions : variation absolue, taux, coefficient multiplicateur" },
  successives: { libelle: "Évolutions successives et réciproques", partie: "Cours", titre: "4. Évolutions successives et évolution réciproque" },
  moyenne: { libelle: "Moyenne (pondérée), linéarité", partie: "Cours", titre: "5. Moyenne pondérée et linéarité" },
  mediane: { libelle: "Médiane, quartiles, écart interquartile", partie: "Cours", titre: "6. Médiane, quartiles, écart interquartile" },
  ecartType: { libelle: "Écart type, dispersion", partie: "Cours", titre: "7. Écart type" },
};

const serie = (n = entier(7, 11), a = 2, b = 20) => Array.from({ length: n }, () => entier(a, b));
const tri = (s) => [...s].sort((x, y) => x - y);
const somme = (s) => s.reduce((t, x) => t + x, 0);
const mediane = (s) => { const t = tri(s), n = t.length; return n % 2 ? t[(n - 1) / 2] : (t[n / 2 - 1] + t[n / 2]) / 2; };
const q1 = (s) => tri(s)[Math.ceil(s.length / 4) - 1];
const q3 = (s) => tri(s)[Math.ceil((3 * s.length) / 4) - 1];
const txtS = (s) => s.join(" ; ");
const pc = (t) => nb(t) + "\\,\\%";

const automatismes = [
  () => {
    const p = choix([10, 15, 20, 25, 30, 40, 60, 75]), n = choix([20, 40, 60, 80, 120, 200, 360]);
    return { texte: `Calculer $${p}\\,\\%$ de $${n}$.`, reponse: valeur((p * n) / 100), competence: "proportion", correction: `$\\dfrac{${p}}{100} \\times ${n} = ${nb((p * n) / 100)}$.` };
  },
  () => {
    const n = choix([20, 25, 40, 50, 80, 200]), k = entier(1, n - 1);
    return { texte: `Dans un groupe de $${n}$ personnes, $${k}$ sont gauchers. Proportion de gauchers, en pourcentage :`, reponse: valeur((100 * k) / n), competence: "proportion", correction: `$\\dfrac{${k}}{${n}} = ${nb(k / n)} = ${pc((100 * k) / n)}$.` };
  },
  () => {
    const p1 = choix([20, 40, 50, 60, 80]), p2 = choix([10, 25, 30, 50, 75]);
    return { texte: `$${p1}\\,\\%$ des élèves d'un lycée sont en Seconde et $${p2}\\,\\%$ des élèves de Seconde sont demi-pensionnaires. Pourcentage des élèves du lycée qui sont des Secondes demi-pensionnaires :`, reponse: valeur((p1 * p2) / 100), competence: "pdp", correction: `Proportion de proportion : $${nb(p1 / 100)} \\times ${nb(p2 / 100)} = ${nb((p1 * p2) / 10000)}$, soit $${pc((p1 * p2) / 100)}$.` };
  },
  () => {
    const t = choix([-40, -25, -20, -12, -5, 3, 8, 15, 20, 35, 50, 100]);
    return { texte: `Coefficient multiplicateur associé à une ${t > 0 ? "hausse" : "baisse"} de $${Math.abs(t)}\\,\\%$ :`, reponse: valeur(1 + t / 100), competence: "evolution", correction: `$1 ${t > 0 ? "+" : "-"} ${nb(Math.abs(t) / 100)} = ${nb(1 + t / 100)}$.` };
  },
  () => {
    const v0 = choix([20, 40, 50, 80, 120, 200, 250]), t = choix([-30, -20, -10, 5, 10, 25, 40]);
    const v1 = v0 * (1 + t / 100);
    return { texte: `Une valeur passe de $${v0}$ à $${nb(v1)}$. Taux d'évolution en pourcentage :`, reponse: valeur(t), competence: "evolution", correction: `$\\dfrac{${nb(v1)} - ${v0}}{${v0}} = ${nb(t / 100)}$, soit $${pc(t)}$.` };
  },
  () => {
    const v0 = entier(20, 300), t = choix([-30, -20, -15, -10, 5, 10, 12, 20, 25]);
    return { texte: `Un prix de $${v0}$ € ${t > 0 ? "augmente" : "baisse"} de $${Math.abs(t)}\\,\\%$. Nouveau prix en € :`, reponse: valeur(v0 * (1 + t / 100)), competence: "evolution", correction: `$${v0} \\times ${nb(1 + t / 100)} = ${nb(v0 * (1 + t / 100))}$ €.` };
  },
  () => {
    const t1 = choix([10, 20, 25, 50]), t2 = choix([-10, -20, 10, 20, 30]);
    const c = (1 + t1 / 100) * (1 + t2 / 100);
    return { texte: `Une hausse de $${t1}\\,\\%$ suivie d'une ${t2 > 0 ? "hausse" : "baisse"} de $${Math.abs(t2)}\\,\\%$ équivaut à une évolution globale de (en %) :`, reponse: valeur(Math.round((c - 1) * 10000) / 100), competence: "successives", correction: `$${nb(1 + t1 / 100)} \\times ${nb(1 + t2 / 100)} = ${nb(c)}$ : évolution de $${pc(Math.round((c - 1) * 10000) / 100)}$.` };
  },
  () => {
    const t = choix([25, 100, -20, -50, 60, 150, -60]);
    const r = (1 / (1 + t / 100) - 1) * 100;
    return { texte: `Une valeur ${t > 0 ? "augmente" : "baisse"} de $${Math.abs(t)}\\,\\%$. Quel taux d'évolution (en %) la ramène à sa valeur initiale ?`, reponse: valeur(Math.round(r * 100) / 100), competence: "successives", correction: `Coefficient réciproque : $\\dfrac{1}{${nb(1 + t / 100)}} = ${nb(1 / (1 + t / 100))}$, soit $${pc(Math.round(r * 100) / 100)}$.` };
  },
  () => {
    const s = serie(entier(5, 8));
    return { texte: `Moyenne de la série : $${txtS(s)}$ (valeur exacte).`, reponse: fraction(somme(s), s.length), competence: "moyenne", correction: `$\\dfrac{${somme(s)}}{${s.length}} = ${texFrac(somme(s), s.length)}$.` };
  },
  () => {
    const s = serie(entier(6, 11));
    return { texte: `Médiane de la série : $${txtS(s)}$.`, reponse: valeur(mediane(s)), competence: "mediane", correction: `Série rangée : $${txtS(tri(s))}$ ; ${s.length} valeurs, la médiane est $${nb(mediane(s))}$.` };
  },
  () => {
    const s = serie(entier(8, 12));
    return { texte: `Écart interquartile de la série : $${txtS(s)}$.`, reponse: valeur(q3(s) - q1(s)), competence: "mediane", correction: `Série rangée : $${txtS(tri(s))}$. $Q_1 = ${q1(s)}$ (rang $${Math.ceil(s.length / 4)}$), $Q_3 = ${q3(s)}$ (rang $${Math.ceil((3 * s.length) / 4)}$) : $Q_3 - Q_1 = ${q3(s) - q1(s)}$.` };
  },
  () => {
    const m = entier(8, 14), a = choix([2, 3]), b = entier(-5, 5);
    return { texte: `La moyenne d'une série est $${m}$. On multiplie chaque valeur par $${a}$ puis on ajoute $${b}$. Nouvelle moyenne :`, reponse: valeur(a * m + b), competence: "moyenne", correction: `Linéarité de la moyenne : $${a} \\times ${m} + ${par(b)} = ${a * m + b}$.` };
  },
  () => {
    const s = entier(2, 6), a = choix([2, 3, 5]), b = entier(-5, 5);
    return { texte: `L'écart type d'une série est $${s}$. On multiplie chaque valeur par $${a}$ puis on ajoute $${b}$. Nouvel écart type :`, reponse: valeur(a * s), competence: "ecartType", correction: `Ajouter une constante ne change pas la dispersion ; multiplier par $${a}$ multiplie l'écart type par $${a}$ : $${a * s}$.` };
  },
  () => {
    const v = [entier(8, 12), entier(12, 16), entier(14, 18)], c = [entier(1, 3), entier(1, 3), entier(2, 4)];
    const m = (v[0] * c[0] + v[1] * c[1] + v[2] * c[2]) / (c[0] + c[1] + c[2]);
    return { texte: `Notes : $${v[0]}$ (coef. $${c[0]}$), $${v[1]}$ (coef. $${c[1]}$), $${v[2]}$ (coef. $${c[2]}$). Moyenne (valeur exacte) :`, reponse: fraction(v[0] * c[0] + v[1] * c[1] + v[2] * c[2], c[0] + c[1] + c[2]), competence: "moyenne", correction: `$\\dfrac{${v[0]} \\times ${c[0]} + ${v[1]} \\times ${c[1]} + ${v[2]} \\times ${c[2]}}{${c[0] + c[1] + c[2]}} = ${texFrac(v[0] * c[0] + v[1] * c[1] + v[2] * c[2], c[0] + c[1] + c[2])}$.` };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const s = serie(entier(9, 13), 5, 20);
    return {
      titre: "Indicateurs d'une série",
      enonce: `Notes d'un groupe : $${txtS(s)}$.`,
      questions: [
        { texte: "Étendue :", reponse: valeur(Math.max(...s) - Math.min(...s)), competence: "mediane", correction: `$${Math.max(...s)} - ${Math.min(...s)} = ${Math.max(...s) - Math.min(...s)}$.` },
        { texte: "Moyenne (arrondie au centième) :", reponse: arrondie(somme(s) / s.length, 2), competence: "moyenne", correction: `$\\dfrac{${somme(s)}}{${s.length}} \\approx ${arrondi(somme(s) / s.length, 2)}$.` },
        { texte: "Médiane :", reponse: valeur(mediane(s)), competence: "mediane", correction: `Série rangée : $${txtS(tri(s))}$ ; médiane $${nb(mediane(s))}$.` },
        { texte: "Premier quartile :", reponse: valeur(q1(s)), competence: "mediane", correction: `$\\dfrac{${s.length}}{4} = ${nb(s.length / 4)}$ : rang $${Math.ceil(s.length / 4)}$, $Q_1 = ${q1(s)}$.` },
      ],
    };
  } },
  { niveau: 1, creer() {
    const p = choix([40, 50, 60, 80, 120, 150]), t = choix([10, 15, 20, 25, 30]);
    return {
      titre: "Soldes",
      enonce: `Un article coûte $${p}$ €. Il est soldé à $-${t}\\,\\%$.`,
      questions: [
        { texte: "Montant de la réduction (€) :", reponse: valeur((p * t) / 100), competence: "proportion", correction: `$${p} \\times ${nb(t / 100)} = ${nb((p * t) / 100)}$.` },
        { texte: "Coefficient multiplicateur :", reponse: valeur(1 - t / 100), competence: "evolution", correction: `$1 - ${nb(t / 100)} = ${nb(1 - t / 100)}$.` },
        { texte: "Prix soldé (€) :", reponse: valeur(p * (1 - t / 100)), competence: "evolution", correction: `$${p} \\times ${nb(1 - t / 100)} = ${nb(p * (1 - t / 100))}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const t1 = choix([10, 20, 30, 50]), t2 = choix([10, 20, 30, 50]);
    const c = (1 + t1 / 100) * (1 - t2 / 100);
    return {
      titre: "Hausse puis baisse",
      enonce: `Le prix d'un produit augmente de $${t1}\\,\\%$ puis baisse de $${t2}\\,\\%$.`,
      questions: [
        { texte: "Coefficient multiplicateur global :", reponse: valeur(c), competence: "successives", correction: `$${nb(1 + t1 / 100)} \\times ${nb(1 - t2 / 100)} = ${nb(c)}$.` },
        { texte: "Taux d'évolution global (%) :", reponse: valeur(Math.round((c - 1) * 10000) / 100), competence: "successives", correction: `$${nb(c)} - 1 = ${nb(c - 1)}$, soit $${pc(Math.round((c - 1) * 10000) / 100)}$.` },
        { texte: "Le prix final est-il revenu au prix initial ?", reponse: qcm(["Oui", "Non"], Math.abs(c - 1) < 1e-9 ? 0 : 1), competence: "successives", correction: "Les pourcentages ne s'additionnent pas : on multiplie les coefficients." },
      ],
    };
  } },
  { niveau: 2, creer() {
    const v = [8, 10, 12, 14, 16], n = v.map(() => entier(1, 8));
    const N = somme(n), S = v.reduce((t, x, i) => t + x * n[i], 0);
    const cum = []; n.reduce((t, x, i) => (cum[i] = t + x), 0);
    const rangMed = (N + 1) / 2;
    const med = (r) => v[cum.findIndex((c) => c >= r)];
    const m = N % 2 ? med(rangMed) : (med(N / 2) + med(N / 2 + 1)) / 2;
    return {
      titre: "Série donnée par effectifs",
      enonce: `$\\begin{array}{|c|ccccc|} \\hline \\text{Note} & ${v.join(" & ")} \\\\ \\hline \\text{Effectif} & ${n.join(" & ")} \\\\ \\hline \\end{array}$`,
      questions: [
        { texte: "Effectif total :", reponse: valeur(N), competence: "moyenne", correction: `$${n.join(" + ")} = ${N}$.` },
        { texte: "Moyenne (valeur exacte) :", reponse: fraction(S, N), competence: "moyenne", correction: `$\\dfrac{${v.map((x, i) => `${x} \\times ${n[i]}`).join(" + ")}}{${N}} = ${texFrac(S, N)}$.` },
        { texte: "Médiane :", reponse: valeur(m), competence: "mediane", correction: `Effectifs cumulés : $${cum.join(" ; ")}$. ${N % 2 ? `Rang $${rangMed}$` : `Moyenne des valeurs de rangs $${N / 2}$ et $${N / 2 + 1}$`} : $${nb(m)}$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const v0 = entier(200, 900), t = choix([2, 3, 4, 5]), n = choix([2, 3]);
    const c = (1 + t / 100) ** n;
    return {
      titre: "Évolutions successives identiques",
      enonce: `Une population de $${v0}$ individus augmente de $${t}\\,\\%$ par an pendant $${n}$ ans.`,
      questions: [
        { texte: "Coefficient multiplicateur global (arrondi à $10^{-4}$) :", reponse: arrondie(c, 4), competence: "successives", correction: `$${nb(1 + t / 100)}^{${n}} \\approx ${arrondi(c, 4)}$.` },
        { texte: "Population finale (arrondie à l'unité) :", reponse: arrondie(v0 * c, 0), competence: "evolution", correction: `$${v0} \\times ${nb(1 + t / 100)}^{${n}} \\approx ${arrondi(v0 * c, 0)}$.` },
        { texte: "Taux global en % (arrondi au centième) :", reponse: arrondie((c - 1) * 100, 2), competence: "successives", correction: `$${arrondi(c, 4)} - 1$ : environ $${arrondi((c - 1) * 100, 2)}\\,\\%$, plus que $${n} \\times ${t} = ${n * t}\\,\\%$.` },
      ],
    };
  } },
  { niveau: 3, creer() {
    const pf = choix([40, 45, 52, 55, 60]), pfi = choix([20, 30, 40, 50]), pgi = choix([10, 20, 25, 30]);
    const tot = (pf * pfi + (100 - pf) * pgi) / 100;
    return {
      titre: "Proportions dans une population",
      enonce: `Dans un club, $${pf}\\,\\%$ des membres sont des filles. $${pfi}\\,\\%$ des filles et $${pgi}\\,\\%$ des garçons font de la compétition.`,
      questions: [
        { texte: "Pourcentage des membres qui sont des filles en compétition :", reponse: valeur((pf * pfi) / 100), competence: "pdp", correction: `$${nb(pf / 100)} \\times ${nb(pfi / 100)} = ${nb((pf * pfi) / 10000)}$.` },
        { texte: "Pourcentage des membres qui font de la compétition :", reponse: valeur(tot), competence: "proportion", correction: `$${nb((pf * pfi) / 100)} + ${nb(((100 - pf) * pgi) / 100)} = ${nb(tot)}\\,\\%$.` },
        { texte: "Parmi les compétiteurs, pourcentage de filles (au dixième) :", reponse: arrondie((100 * (pf * pfi)) / 100 / tot, 1), competence: "proportion", correction: `$\\dfrac{${nb((pf * pfi) / 100)}}{${nb(tot)}} \\approx ${arrondi((pf * pfi) / 100 / tot * 100, 1)}\\,\\%$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const m = entier(10, 14), s = entier(2, 4), a = choix([2, 3]), b = entier(1, 5);
    return {
      titre: "Transformer une série",
      enonce: `Une série a pour moyenne $${m}$ et écart type $${s}$. On transforme chaque valeur $x$ en $${a}x + ${b}$.`,
      questions: [
        { texte: "Nouvelle moyenne :", reponse: valeur(a * m + b), competence: "moyenne", correction: `$${a} \\times ${m} + ${b} = ${a * m + b}$.` },
        { texte: "Nouvel écart type :", reponse: valeur(a * s), competence: "ecartType", correction: `$${a} \\times ${s} = ${a * s}$.` },
        { texte: "Nouvelle variance :", reponse: valeur((a * s) ** 2), competence: "ecartType", correction: `$${a * s}^2 = ${(a * s) ** 2}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const x = entier(2, 8), d = entier(1, 4);
    const s = [x - d, x, x + d];
    const sd = Math.sqrt((2 * d * d) / 3);
    return {
      titre: "Calculer un écart type",
      enonce: `Série : $${txtS(s)}$.`,
      questions: [
        { texte: "Moyenne :", reponse: valeur(x), competence: "moyenne", correction: `$\\dfrac{${somme(s)}}{3} = ${x}$.` },
        { texte: "Variance (valeur exacte) :", reponse: fraction(2 * d * d, 3), competence: "ecartType", correction: `$\\dfrac{${d * d} + 0 + ${d * d}}{3} = ${texFrac(2 * d * d, 3)}$.` },
        { texte: "Écart type (arrondi au centième) :", reponse: arrondie(sd, 2), competence: "ecartType", correction: `$\\sqrt{${texFrac(2 * d * d, 3)}} \\approx ${arrondi(sd, 2)}$.` },
      ],
    };
  } },
  { niveau: 5, creer() {
    const n1 = entier(10, 20), m1 = entier(9, 13), n2 = entier(10, 20), m2 = entier(10, 15), cible = entier(12, 14);
    const mg = (n1 * m1 + n2 * m2) / (n1 + n2);
    return {
      titre: "Moyenne de deux groupes",
      enonce: `Le groupe A ($${n1}$ élèves) a une moyenne de $${m1}$, le groupe B ($${n2}$ élèves) une moyenne de $${m2}$.`,
      questions: [
        { texte: "Moyenne de l'ensemble des élèves (valeur exacte) :", reponse: fraction(n1 * m1 + n2 * m2, n1 + n2), competence: "moyenne", correction: `$\\dfrac{${n1} \\times ${m1} + ${n2} \\times ${m2}}{${n1 + n2}} = ${texFrac(n1 * m1 + n2 * m2, n1 + n2)}$.` },
        { texte: "Est-ce la moyenne des deux moyennes ?", reponse: qcm(["Oui", "Non"], n1 === n2 || m1 === m2 ? 0 : 1), competence: "moyenne", correction: n1 === n2 || m1 === m2 ? "Ici oui (même effectif ou mêmes moyennes)." : "Non : il faut pondérer par les effectifs." },
        { texte: `Un nouvel élève rejoint le groupe. Quelle note doit-il avoir pour que la moyenne générale devienne $${cible}$ ?`, reponse: valeur(cible * (n1 + n2 + 1) - (n1 * m1 + n2 * m2)), competence: "moyenne", correction: `Somme visée : $${cible} \\times ${n1 + n2 + 1} = ${cible * (n1 + n2 + 1)}$ ; somme actuelle $${n1 * m1 + n2 * m2}$ : il faut $${cible * (n1 + n2 + 1) - (n1 * m1 + n2 * m2)}$ (pas toujours possible sur 20 !).` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices };
