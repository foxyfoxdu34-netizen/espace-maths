// Banque d'exercices interactifs : Sixième, Le repérage dans le temps et les durées.
import { entier, choix, nb, valeur, qcm, qcmMelange, vraiFaux } from "../outils.js";
import { comp, fiche, q, exo, horloge } from "../college-maths.js";

const competences = {
  lire: comp("Lire l'heure", "1. Lire l'heure"),
  unites: comp("Les unités de durée", "2. Les unités de durée"),
  entre: fiche("Calculer la durée entre deux horaires", "Calculer la durée entre deux horaires"),
  calculer: fiche("Additionner ou soustraire des durées", "Additionner ou soustraire des durées"),
  decimal: fiche("Passer d'une écriture décimale à des heures et minutes", "Passer d'une écriture décimale à des heures et minutes"),
  convertir: fiche("Convertir un grand nombre de minutes ou de secondes", "Convertir un grand nombre de minutes ou de secondes"),
};
const R = (x) => Math.round(x * 1e6) / 1e6;
// t en minutes : durée « 2 h 05 min » et horaire « 14 h 05 »
const mn = (m) => (m < 10 ? "0" + m : String(m));
const D = (t) => { const h = Math.floor(t / 60), m = t % 60; return h ? (m ? `$${h}$ h $${mn(m)}$ min` : `$${h}$ h`) : `$${m}$ min`; };
const H = (t) => { t = ((t % 1440) + 1440) % 1440; return `$${Math.floor(t / 60)}$ h${t % 60 ? ` $${mn(t % 60)}$` : ""}`; };
const cinq = (a, b) => 5 * entier(a, b);

const automatismes = [
  () => { const h = entier(1, 11), m = cinq(0, 11), s = choix([true, false]), t = choix([true, false]); return q(`Il est ${s ? "l'après-midi ou le soir" : "tôt ou tard dans la matinée"}. ${t ? "Quel est le nombre d'heures (sur 24 heures)" : "Combien de minutes faut-il lire"} ?${horloge(h, m)}`, valeur(t ? h + (s ? 12 : 0) : m), "lire", `L'horloge indique ${H((h + (s ? 12 : 0)) * 60 + m)}.`); },
  () => { const h = entier(1, 11), m = cinq(1, 11), f = (a, b) => `$${a}$ h $${mn(b)}$`; return q(`Quelle heure indique cette horloge ?${horloge(h, m)}`, qcmMelange(f(h, m), f((h % 12) + 1, m), f(m / 5, (h * 5) % 60), f(h, (m + 10) % 60)), "lire", `La petite aiguille est après le $${h}$ et la grande indique $${m}$ minutes.`); },
  () => { const [t, r, c] = choix([["Combien y a-t-il de secondes dans une heure ?", 3600, "$60 \\times 60 = 3\\,600$."], ["Combien y a-t-il d'heures dans une journée ?", 24, "$24$ heures."], ["Combien y a-t-il de jours dans une année bissextile ?", 366, "Un de plus qu'une année ordinaire."], ["Combien y a-t-il de jours dans une année non bissextile ?", 365, "$365$ jours."], ["Combien y a-t-il d'années dans un siècle ?", 100, "$100$ ans."], ["Combien y a-t-il d'années dans un millénaire ?", 1000, "$1\\,000$ ans."], ["Combien y a-t-il de minutes dans trois quarts d'heure ?", 45, "$3 \\times 15 = 45$."], ["Combien y a-t-il de minutes dans un quart d'heure ?", 15, "$60 \\div 4 = 15$."], ["Combien y a-t-il de siècles dans un millénaire ?", 10, "$1\\,000 \\div 100 = 10$."]]); return q(t, valeur(r), "unites", c); },
  () => { const h = entier(1, 4), m = cinq(1, 11); return q(`Convertir ${D(60 * h + m)} en minutes.`, valeur(60 * h + m), "convertir", `$${h} \\times 60 + ${m} = ${60 * h + m}$.`); },
  () => { const h = entier(1, 5), m = entier(1, 59), t = choix([true, false]), T = 60 * h + m, s = choix([["min", "heures", "minutes"], ["s", "minutes", "secondes"]]); return q(`On convertit $${T}$ ${s[0]} en ${s[1]} et ${s[2]}. Quel est le nombre de ${t ? s[1] + " entières" : s[2] + " restantes"} ?`, valeur(t ? h : m), "convertir", `$${T} = 60 \\times ${h} + ${m}$.`); },
  () => { const x = entier(0, 4), d = choix([1, 2, 3, 4, 5, 6, 7, 8, 9, 2.5, 7.5]), t = choix([true, false]) || !x; return x && !t ? q(`Convertir $${nb(x + d / 10)}$ h en minutes.`, valeur(R(60 * x + 6 * d)), "decimal", `$${nb(x + d / 10)} \\times 60 = ${R(60 * x + 6 * d)}$.`) : q(`$${nb(R(x + d / 10))}$ h $= ${x}$ h et combien de minutes ?`, valeur(R(6 * d)), "decimal", `$${nb(d / 10)} \\times 60 = ${R(6 * d)}$.`); },
  () => { const h = entier(1, 5), m = choix([6, 12, 15, 18, 24, 30, 36, 42, 45, 48, 54]); return q(`Écrire ${D(60 * h + m)} en heures, avec un nombre décimal.`, valeur(R(h + m / 60)), "decimal", `$${m} \\div 60 = ${nb(R(m / 60))}$, donc $${nb(R(h + m / 60))}$ h.`); },
  () => { const a = 60 * entier(1, 4) + cinq(5, 11), b = 60 * entier(0, 2) + cinq(7, 11), S = a + b, t = choix([true, false]); return q(`Calculer ${D(a)} $+$ ${D(b)}. ${t ? "Donner le nombre d'heures entières" : "Donner le nombre de minutes qui restent après les heures entières"}.`, valeur(t ? Math.floor(S / 60) : S % 60), "calculer", `Le total est ${D(S)}, car $60$ min $= 1$ h.`); },
  () => { const d = cinq(2, 11), t = choix([60, 120]); return q(`Combien de minutes reste-t-il si l'on enlève $${d}$ min à $${t / 60}$ h ?`, valeur(t - d), "calculer", `$${t} - ${d} = ${t - d}$.`); },
  () => { const a = 60 * entier(7, 17) + cinq(5, 11), d = cinq(5, 18); return q(`Combien de minutes s'écoulent entre ${H(a)} et ${H(a + d)} ?`, valeur(d), "entre", `De ${H(a)} à ${H(60 * Math.ceil(a / 60))} : $${60 * Math.ceil(a / 60) - a}$ min. ${a + d > 60 * Math.ceil(a / 60) ? `Puis $${a + d - 60 * Math.ceil(a / 60)}$ min.` : ""} En tout : $${d}$ min.`); },
  () => { const a = 60 * entier(8, 19) + cinq(4, 11), d = cinq(6, 11), f = a + d; return q(`Une émission commence à ${H(a)} et dure $${d}$ min. À quelle heure se termine-t-elle ?`, qcmMelange(H(f), H(f + 40), H(f - 10), H(f + 5)), "calculer", `${H(a)} plus $${d}$ min : ${H(f)}.`); },
  () => { const a = choix([1900, 2000, 2024, 2025, 2026, 2028, 2030, 2100, 2032]), b = (a % 4 === 0 && a % 100 !== 0) || a % 400 === 0; return q(`L'année $${a}$ est-elle bissextile ?`, qcm(["Oui", "Non"], b ? 0 : 1), "unites", a % 100 === 0 ? `$${a}$ est divisible par $100$ ${b ? "et aussi par $400$" : "mais pas par $400$"}.` : `$${a}$ ${b ? "est" : "n'est pas"} divisible par $4$.`); },
  () => {
    const [e, v, c, k] = choix([
      ["$1{,}5$ h $= 1$ h $50$ min.", false, "$0{,}5$ h, c'est une demi-heure : $1$ h $30$ min.", "decimal"],
      ["$90$ min $= 1$ h $30$ min.", true, "$90 = 60 + 30$.", "convertir"],
      ["$0{,}25$ h, c'est un quart d'heure.", true, "$0{,}25 = \\dfrac{1}{4}$.", "decimal"],
      ["$2$ h $75$ min $= 3$ h $15$ min.", true, "$75$ min $= 1$ h $15$ min.", "calculer"],
      ["Il y a $100$ minutes dans une heure.", false, "Il y en a $60$.", "unites"],
      ["À $15$ h $30$, la petite aiguille est exactement sur le $3$.", false, "Elle est entre le $3$ et le $4$.", "lire"],
    ]);
    return q(`Vrai ou faux : ${e}`, vraiFaux(v), k, c);
  },
];

const exercices = [
  exo(1, "Lire une horloge", () => {
    const h = entier(1, 10), m = cinq(1, 11), d = 5 * entier(2, 6), f = 60 * h + m + d;
    return [`On regarde cette horloge le matin.${horloge(h, m)}`, [
      q("Quel est le nombre d'heures ?", valeur(h), "lire", `La petite aiguille est entre le $${h}$ et le $${h + 1}$ : $${h}$ heures.`),
      q("Quel est le nombre de minutes ?", valeur(m), "lire", `La grande aiguille est sur le $${m / 5}$ : $${m / 5} \\times 5 = ${m}$.`),
      q("Le soir, quel nombre d'heures lit-on sur une montre qui affiche $24$ heures, au même endroit du cadran ?", valeur(h + 12), "lire", `$${h} + 12 = ${h + 12}$.`),
      q(`Quel est le nombre de minutes affiché $${d}$ minutes plus tard ?`, valeur(f % 60), "calculer", `Il sera ${H(f)}.`),
    ]];
  }),
  exo(1, "Convertir des durées", () => {
    const h = entier(2, 5), a = entier(1, 3), b = cinq(2, 11), c = entier(2, 9), d = entier(2, 5);
    return ["Effectuer les conversions.", [
      q(`$${h}$ h en minutes`, valeur(60 * h), "convertir", `$${h} \\times 60 = ${60 * h}$.`),
      q(`${D(60 * a + b)} en minutes`, valeur(60 * a + b), "convertir", `$${60 * a} + ${b} = ${60 * a + b}$.`),
      q(`$${c}$ min en secondes`, valeur(60 * c), "convertir", `$${c} \\times 60 = ${60 * c}$.`),
      q(`$${d}$ jours en heures`, valeur(24 * d), "unites", `$${d} \\times 24 = ${24 * d}$.`),
    ]];
  }),
  exo(2, "La séance de cinéma", () => {
    const a = 60 * entier(14, 20) + cinq(1, 11), d = 60 + cinq(5, 11), p = cinq(2, 4), f = a + p + d;
    return [`Une séance commence à ${H(a)} par $${p}$ minutes de publicité. Le film dure ensuite ${D(d)}.`, [
      q("Combien de minutes dure la séance en tout ?", valeur(p + d), "calculer", `$${p} + ${d} = ${p + d}$ min.`),
      q("À quelle heure se termine-t-elle ? Donner le nombre d'heures.", valeur(Math.floor(f / 60)), "calculer", `${H(a)} plus ${D(p + d)} : ${H(f)}.`),
      q("Donner le nombre de minutes de cet horaire.", valeur(f % 60), "calculer", `La séance se termine à ${H(f)}.`),
    ]];
  }),
  exo(2, "Nombres décimaux et minutes", () => {
    const a = entier(1, 4), b = choix([2.5, 5, 7.5]), c = entier(1, 3), d = choix([1, 2, 3, 4, 6, 7, 8, 9]), e = entier(1, 4), m = choix([6, 12, 15, 24, 45, 48]);
    return ["Passer d'une écriture à l'autre.", [
      q(`$${nb(R(a + b / 10))}$ h $= ${a}$ h et combien de minutes ?`, valeur(6 * b), "decimal", `$${nb(b / 10)} \\times 60 = ${6 * b}$.`),
      q(`$${nb(R(c + d / 10))}$ h, en minutes :`, valeur(R(60 * c + 6 * d)), "decimal", `$${nb(R(c + d / 10))} \\times 60 = ${60 * c + 6 * d}$.`),
      q(`${D(60 * e + m)}, en heures (nombre décimal) :`, valeur(R(e + m / 60)), "decimal", `$${m} \\div 60 = ${nb(R(m / 60))}$, donc $${nb(R(e + m / 60))}$ h.`),
    ]];
  }),
  exo(3, "Le train de nuit", () => {
    const a = 60 * entier(20, 22) + entier(31, 55), b = 60 * entier(5, 8) + entier(5, 28), av = 1440 - a, T = av + b, r = 5 * entier(3, 6);
    return [`Un train part à ${H(a)} et arrive le lendemain à ${H(b)}.`, [
      q("Combien de minutes s'écoulent entre le départ et minuit ?", valeur(av), "entre", `De ${H(a)} à $24$ h : ${D(av)}, soit $${av}$ min.`),
      q("Combien d'heures entières dure le trajet ?", valeur(Math.floor(T / 60)), "entre", `${D(av)} $+$ ${D(b)} $=$ ${D(T)}.`),
      q("Combien de minutes faut-il ajouter à ces heures entières ?", valeur(T % 60), "entre", `Le trajet dure ${D(T)}.`),
      q(`Le train a $${r}$ min de retard. Combien de minutes l'horaire d'arrivée affiche-t-il après les heures ?`, valeur((b + r) % 60), "calculer", `Il arrive à ${H(b + r)}.`),
    ]];
  }),
  exo(3, "La matinée au collège", () => {
    const n = choix([3, 4]), p = choix([50, 55]), r = choix([15, 20]), i = choix([5, 10]), a = 60 * 8 + cinq(0, 3), k = n - 2, T = n * p + r + k * i;
    return [`Sami commence les cours à ${H(a)}. Il a $${n}$ cours de $${p}$ min, une récréation de $${r}$ min et $${k}$ intercours de $${i}$ min.`, [
      q("Combien de minutes durent les cours en tout ?", valeur(n * p), "calculer", `$${n} \\times ${p} = ${n * p}$.`),
      q("Combien de minutes dure toute la matinée ?", valeur(T), "calculer", `$${n * p} + ${r} + ${k * i} = ${T}$.`),
      q("À quelle heure termine-t-il ?", qcmMelange(H(a + T), H(a + T + 10), H(a + T - 15), H(a + T + 40)), "convertir", `$${T}$ min $=$ ${D(T)}. Il termine à ${H(a + T)}.`),
    ]];
  }),
  exo(3, "Les temps de course", () => {
    const m = entier(11, 15), x = entier(41, 49), y = entier(52, 58), z = entier(3, 15), f = (a, b) => `$${a}$ min $${mn(b)}$ s`;
    return [`Trois coureuses ont mis : Ana ${f(m, y)}, Bea ${f(m + 1, z)}, Chloé ${f(m, x)}.`, [
      q("Qui a gagné ?", qcm(["Ana", "Bea", "Chloé"], 2), "calculer", `Le temps le plus court est ${f(m, x)}.`),
      q("Quel est l'écart entre la première et la deuxième, en secondes ?", valeur(y - x), "calculer", `$${y} - ${x} = ${y - x}$.`),
      q("Quel est l'écart entre la première et la dernière, en secondes ?", valeur(60 - x + z), "entre", `$${60 - x}$ s jusqu'à $${m + 1}$ min, puis $${z}$ s : $${60 - x + z}$ s.`),
    ]];
  }),
  exo(4, "Commencer à temps", () => {
    const p = cinq(3, 7), c = 60 + cinq(1, 6), r = cinq(4, 9), T = p + c + r, f = 60 * entier(19, 20) + cinq(0, 9), a = f - T;
    return [`Un gâteau demande $${p}$ min de préparation, ${D(c)} de cuisson et $${r}$ min de repos. Il doit être prêt à ${H(f)}.`, [
      q("Quelle est la durée totale, en minutes ?", valeur(T), "calculer", `$${p} + ${c} + ${r} = ${T}$.`),
      q("À quelle heure faut-il commencer, au plus tard ? Donner le nombre d'heures.", valeur(Math.floor(a / 60)), "calculer", `${H(f)} moins ${D(T)} : ${H(a)}.`),
      q("Donner le nombre de minutes de cet horaire.", valeur(a % 60), "calculer", `Il faut commencer à ${H(a)}.`),
    ]];
  }),
  exo(4, "La montre qui avance", () => {
    const s = choix([2, 3, 4, 5]), j = entier(3, 6), T = 24 * s * j;
    return [`Une montre avance de $${s}$ secondes par heure. On la règle à l'heure exacte un lundi à midi.`, [
      q("De combien de secondes avance-t-elle au bout d'un jour ?", valeur(24 * s), "unites", `$24 \\times ${s} = ${24 * s}$.`),
      q(`Au bout de $${j}$ jours, de combien de minutes entières avance-t-elle ?`, valeur(Math.floor(T / 60)), "convertir", `$${j} \\times ${24 * s} = ${T}$ s et $${T} = 60 \\times ${Math.floor(T / 60)} + ${T % 60}$.`),
      q("Combien de secondes faut-il ajouter à ces minutes ?", valeur(T % 60), "convertir", `Il reste $${T % 60}$ s.`),
    ]];
  }),
  exo(5, "Un grand nombre de secondes", () => {
    const j = entier(1, 4), h = entier(2, 22), m = entier(3, 57), T = 86400 * j + 3600 * h + 60 * m, g = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, "\\,");
    return [`On veut convertir $${g(T)}$ secondes en jours, heures et minutes.`, [
      q("Combien y a-t-il de secondes dans une journée ?", valeur(86400, g(86400)), "unites", "$24 \\times 3\\,600 = 86\\,400$."),
      q("Combien y a-t-il de jours entiers ?", valeur(j), "convertir", `$${g(T)} = 86\\,400 \\times ${j} + ${g(T - 86400 * j)}$.`),
      q("Combien d'heures entières y a-t-il dans le reste ?", valeur(h), "convertir", `$${g(T - 86400 * j)} = 3\\,600 \\times ${h} + ${g(60 * m)}$.`),
      q("Combien de minutes reste-t-il ensuite ?", valeur(m), "convertir", `$${g(60 * m)} \\div 60 = ${m}$.`),
    ]];
  }),
];

export default { competences, automatismes, exercices };
