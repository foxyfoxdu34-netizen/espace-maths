// Banque d'exercices interactifs : physique-chimie 3e, Puissance et énergie électriques.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  puissance: cours("La puissance électrique", "1. La puissance électrique"),
  pui: cours("Puissance, tension et intensité", "2. Puissance, tension et intensité"),
  relation: cours("Énergie, puissance et durée", "3. Énergie, puissance et durée"),
  energie: fiche("Calculer une énergie électrique", "Calculer une énergie électrique"),
  kwh: cours("Le kilowattheure", "4. Le kilowattheure et le coût de l'énergie"),
  cout: fiche("Calculer le coût d'utilisation d'un appareil", "Calculer le coût d'utilisation d'un appareil"),
  multiprise: fiche("Vérifier qu'une multiprise n'est pas en surcharge", "Vérifier qu'une multiprise n'est pas en surcharge"),
};
// [appareil, puissance en W]
const APP = [["un four", 2500], ["une bouilloire", 2000], ["un sèche-cheveux", 1500], ["un aspirateur", 800], ["un téléviseur", 120], ["un ordinateur portable", 60], ["une lampe à DEL", 8], ["un radiateur", 1500], ["une console de jeux", 180]];

const automatismes = [
  () => { const [t, i] = choix([[6, 0.5], [12, 1.5], [12, 4], [9, 0.2], [230, 2], [230, 5], [230, 10], [4.5, 0.4], [5, 2]]); return q(`Un appareil fonctionne sous ${v(t, U.V)} avec un courant de ${v(i, U.A)}. Quelle est sa puissance ?`, rep(t * i, U.W), "pui", R`$P = U \times I = ${f(t)} \times ${f(i)} = ${f(t * i)}\ \mathrm{W}$.`); },
  () => { const [n, p] = choix(APP); return q(`Quelle est l'intensité du courant qui traverse ${n} de puissance ${v(p, U.W)} branché sur le secteur ($230\\ \\mathrm{V}$) ?`, rep(p / 230, U.A), "pui", R`$I = \dfrac{P}{U} = \dfrac{${f(p)}}{230} ${eg(p / 230)}\ \mathrm{A}$.`); },
  () => { const [n, p] = choix(APP), t = p >= 1000 ? choix([1, 2, 3]) : choix([1, 2, 3, 5, 10]); return q(`Quelle énergie, en kWh, consomme ${n} de ${v(p, U.W)} en ${v(t, U.h)} ?`, rep(p * t / 1000, U.kWh), "energie", R`$E = P \times t = ${f(p / 1000)}\ \mathrm{kW} \times ${t}\ \mathrm{h} = ${f(p * t / 1000)}\ \mathrm{kWh}$.`); },
  () => { const [n, p] = choix(APP), t = choix([10, 20, 30, 60, 120]); return q(`Quelle énergie, en joules, consomme ${n} de ${v(p, U.W)} en ${v(t, U.s)} ?`, rep(p * t, U.J), "energie", R`$E = P \times t = ${f(p)} \times ${t} = ${f(p * t)}\ \mathrm{J}$.`); },
  () => { const t = choix([2, 4, 5, 10]), p = choix([60, 100, 150, 500, 1200, 2000]); return q(`Un appareil consomme ${v(p * t, U.Wh)} en ${v(t, U.h)}. Quelle est sa puissance en watts ?`, rep(p, U.W), "relation", R`$P = \dfrac{E}{t} = \dfrac{${f(p * t)}}{${t}} = ${f(p)}\ \mathrm{W}$.`); },
  () => { const e = entier(2, 60) / 2, c = choix([0.2, 0.25]); return q(`Un appareil a consommé ${v(e, U.kWh)}. Le prix du kilowattheure est ${v(c, U.eur)}. Quel est le coût ?`, rep(e * c, U.eur), "cout", R`$${f(e)} \times ${f(c)} = ${f(e * c)}\ \text{€}$.`); },
  () => { const e = entier(1, 9); return q(R`Convertis ${v(e, U.kWh)} en joules. ($1\ \mathrm{kWh} = 3\,600\,000\ \mathrm{J}$)`, rep(e * 3.6e6, U.J), "kwh", R`$${e} \times 3\,600\,000 = ${f(e * 3.6e6)}\ \mathrm{J}$.`); },
  () => { const m = choix([3, 6, 12, 15, 30, 45]), p = choix([1000, 1200, 2000]); return q(`Un appareil de ${v(p, U.W)} fonctionne pendant ${v(m, U.min)}. Quelle énergie consomme-t-il en kWh ?`, rep(p / 1000 * m / 60, U.kWh), "energie", R`$${m}\ \mathrm{min} = ${f(m / 60)}\ \mathrm{h}$, donc $E = ${f(p / 1000)} \times ${f(m / 60)} = ${f(p * m / 60000)}\ \mathrm{kWh}$.`); },
  qcms("puissance", [
    ["L'unité de puissance est :", "Son symbole est W.", "le watt", "le joule", "le volt"],
    ["La puissance nominale d'un appareil est :", "Elle est indiquée sur sa plaque ou son emballage.", "la puissance qu'il reçoit en fonctionnement normal", "l'énergie qu'il consomme en un an", "la tension du secteur"],
    ["Lequel a la plus grande puissance ?", "Les appareils chauffants sont les plus puissants.", "un four électrique", "une lampe à DEL", "un téléphone en charge"],
  ]),
  qcms("relation", [
    ["Quelle relation est correcte ?", R`$E$ en joules si $P$ est en watts et $t$ en secondes.`, R`$E = P \times t$`, R`$E = \dfrac{P}{t}$`, R`$P = E \times t$`],
    ["L'énergie consommée par un appareil dépend :", "C'est leur produit.", "de sa puissance et de sa durée d'utilisation", "de sa puissance seulement", "de sa masse"],
    ["Le kilowattheure est une unité :", "C'est une puissance (kW) multipliée par une durée (h).", "d'énergie", "de puissance", "de durée"],
  ]),
  vfs("multiprise", [
    ["Sur une multiprise, les puissances des appareils branchés s'ajoutent.", true, "la puissance totale ne doit pas dépasser la valeur maximale indiquée."],
    ["Pour savoir si une multiprise est en surcharge, on additionne les tensions.", false, "les appareils sont en dérivation : la tension est la même, on additionne les puissances ou les intensités."],
    ["Une multiprise en surcharge peut s'échauffer et provoquer un incendie.", true, "le courant dans ses fils est trop intense."],
  ]),
  vfs("kwh", [
    ["Le compteur électrique d'une maison mesure une énergie en kWh.", true, "la facture est calculée à partir de cette énergie."],
    ["Un appareil en veille ne consomme rien.", false, "il reçoit une petite puissance en permanence, ce qui finit par compter sur une année."],
    ["Une énergie de $1\\ \\mathrm{kWh}$ est consommée par un appareil de $1\\,000\\ \\mathrm{W}$ fonctionnant pendant une heure.", true, "$1\\ \\mathrm{kW} \\times 1\\ \\mathrm{h} = 1\\ \\mathrm{kWh}$."],
  ]),
];

const exercices = [
  exo(1, () => { const p = choix([1150, 1840, 2300]), t = choix([2, 3, 5]); return {
    titre: "Une bouilloire",
    enonce: `Une bouilloire de puissance ${v(p, U.W)} est branchée sur le secteur ($230\\ \\mathrm{V}$). Elle fonctionne pendant ${v(t, U.min)}.`,
    questions: [
      q("Intensité du courant :", rep(p / 230, U.A), "pui", R`$I = \dfrac{${f(p)}}{230} = ${f(p / 230)}\ \mathrm{A}$.`),
      q("Durée de fonctionnement en secondes :", rep(t * 60, U.s), "energie", R`$${t} \times 60 = ${t * 60}\ \mathrm{s}$.`),
      q("Énergie consommée en joules :", rep(p * t * 60, U.J), "energie", R`$E = ${f(p)} \times ${t * 60} = ${f(p * t * 60)}\ \mathrm{J}$.`),
    ] }; }),
  exo(2, () => { const [n, p] = choix([["un téléviseur", 120], ["une console de jeux", 180], ["un ordinateur fixe", 200]]), h = entier(2, 5), c = 0.2, E = p * h * 365 / 1000; return {
    titre: "Le coût d'un appareil sur un an",
    enonce: `À la maison, ${n} de ${v(p, U.W)} fonctionne ${v(h, U.h)} par jour, $365$ jours par an. Le prix du kilowattheure est ${v(c, U.eur)}.`,
    questions: [
      q("Énergie consommée en un jour, en kWh :", rep(p * h / 1000, U.kWh), "energie", R`$${f(p / 1000)} \times ${h} = ${f(p * h / 1000)}\ \mathrm{kWh}$.`),
      q("Énergie consommée en un an, en kWh :", rep(E, U.kWh), "energie", R`$${f(p * h / 1000)} \times 365 = ${f(E)}\ \mathrm{kWh}$.`),
      q("Coût annuel :", rep(E * c, U.eur), "cout", R`$${f(E)} \times ${f(c)} ${eg(E * c, 4)}\ \text{€}$.`),
    ] }; }),
  exo(3, () => { const t = choix([[["un four", 2500], ["un micro-ondes", 1000], ["une bouilloire", 2000]], [["un grille-pain", 900], ["une cafetière", 1000], ["un mixeur", 400]], [["un radiateur", 1500], ["un sèche-cheveux", 1500], ["un fer à lisser", 900]]]), s = t.reduce((a, x) => a + x[1], 0), ok = s <= 3500; return {
    titre: "Une multiprise en surcharge ?",
    enonce: `Sur une multiprise marquée « $3\\,500\\ \\mathrm{W}$ maximum, $230\\ \\mathrm{V}$ », on branche : ${t.map((x) => `${x[0]} (${v(x[1], U.W)})`).join(", ")}.`,
    questions: [
      q("Puissance totale quand tout fonctionne :", rep(s, U.W), "multiprise", R`$${t.map((x) => f(x[1])).join(" + ")} = ${f(s)}\ \mathrm{W}$.`),
      q("La multiprise est-elle en surcharge ?", qcmMelange(ok ? "non" : "oui", ok ? "oui" : "non"), "multiprise", `On compare $${f(s)}\\ \\mathrm{W}$ à $3\\,500\\ \\mathrm{W}$.`),
      q("Intensité totale du courant :", rep(s / 230, U.A), "pui", R`$I = \dfrac{${f(s)}}{230} ${eg(s / 230)}\ \mathrm{A}$.`),
      q("Le danger d'une surcharge est :", qcmMelange("l'échauffement des fils et l'incendie", "la baisse du prix de l'énergie", "l'arrêt du compteur"), "multiprise", "Une intensité trop grande échauffe les fils."),
    ] }; }),
  exo(4, () => { const n = entier(5, 12), a = choix([42, 53]), b = choix([6, 8]), h = 1000, c = 0.2; return {
    titre: "Remplacer ses lampes",
    enonce: `Une famille remplace $${n}$ lampes halogènes de ${v(a, U.W)} par $${n}$ lampes à DEL de ${v(b, U.W)} qui éclairent autant. Chaque lampe fonctionne $1\\,000\\ \\mathrm{h}$ par an. Prix du kilowattheure : ${v(c, U.eur)}. Une lampe à DEL coûte ${v(3, U.eur)}.`,
    questions: [
      q("Énergie consommée en un an par les lampes halogènes, en kWh :", rep(n * a, U.kWh), "energie", R`$${n} \times ${f(a / 1000)}\ \mathrm{kW} \times 1\,000\ \mathrm{h} = ${f(n * a)}\ \mathrm{kWh}$.`),
      q("Énergie consommée en un an par les lampes à DEL, en kWh :", rep(n * b, U.kWh), "energie", R`$${n} \times ${f(b / 1000)} \times 1\,000 = ${f(n * b)}\ \mathrm{kWh}$.`),
      q("Économie réalisée en un an sur la facture :", rep(n * (a - b) * c, U.eur), "cout", R`$(${n * a} - ${n * b}) \times ${f(c)} = ${f(n * (a - b) * c)}\ \text{€}$.`),
      q("Le remplacement est-il rentable dès la première année ?", qcmMelange("oui", "non"), "cout", R`Les lampes coûtent $${n} \times 3 = ${3 * n}\ \text{€}$, moins que l'économie réalisée.`),
    ] }; }),
  exo(5, () => { const cap = choix([40, 50, 60]), p = choix([2.3, 3.7, 7.4]), conso = choix([15, 16, 20]), c = 0.2; const t = cap / p, d = cap / conso * 100; return {
    titre: "Recharger une voiture électrique",
    enonce: `La batterie d'une voiture électrique stocke ${v(cap, U.kWh)}. On la recharge entièrement sur une borne de ${v(p, U.kW)} (tension $230\\ \\mathrm{V}$). La voiture consomme ${v(conso, U.kWh)} pour $100\\ \\mathrm{km}$. Prix du kilowattheure : ${v(c, U.eur)}. On néglige les pertes.`,
    questions: [
      q("Durée de la recharge, en h :", rep(t, U.h), "relation", R`$t = \dfrac{E}{P} = \dfrac{${cap}}{${f(p)}} ${eg(t)}\ \mathrm{h}$.`),
      q("Intensité du courant pendant la recharge :", rep(p * 1000 / 230, U.A), "pui", R`$I = \dfrac{${f(p * 1000)}}{230} ${eg(p * 1000 / 230)}\ \mathrm{A}$.`),
      q("Coût d'une recharge complète :", rep(cap * c, U.eur), "cout", R`$${cap} \times ${f(c)} = ${f(cap * c)}\ \text{€}$.`),
      q("Distance que l'on peut parcourir avec une batterie pleine, en km :", rep(d, U.km), "energie", R`$\dfrac{${cap}}{${conso}} \times 100 ${eg(d)}\ \mathrm{km}$.`),
      q("Coût de l'énergie pour $100\\ \\mathrm{km}$ :", rep(conso * c, U.eur), "cout", R`$${conso} \times ${f(c)} = ${f(conso * c)}\ \text{€}$.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
