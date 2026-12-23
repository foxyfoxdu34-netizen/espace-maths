// Banque d'exercices interactifs : physique-chimie 3e, Constitution de l'atome.
import { entier, choix, qcmMelange } from "../outils.js";
import { R, f, eg, v, rep, ent, cours, fiche, q, exo, qcms, vfs, U, touchesCollege } from "../college.js";

const competences = {
  matiere: cours("L'atome, constituant de la matière", "1. L'atome, constituant de la matière"),
  noyau: cours("Le noyau et les électrons", "2. Le noyau et les électrons"),
  neutre: cours("Neutralité électrique de l'atome", "3. Un atome est électriquement neutre"),
  taille: cours("Taille de l'atome et du noyau", "4. Taille de l'atome et du noyau"),
  masse: cours("Masse de l'atome", "5. La masse de l'atome"),
  composition: fiche("Donner la composition d'un atome", "Donner la composition d'un atome"),
  comparer: fiche("Comparer des longueurs avec les puissances de dix", "Comparer deux longueurs avec les puissances de dix"),
  nombre: fiche("Calculer un nombre d'atomes", "Calculer un nombre d'atomes"),
};

// [atome…, protons, nucléons]
const ATOMES = [["d'hélium", 2, 4], ["de carbone", 6, 12], ["d'azote", 7, 14], ["d'oxygène", 8, 16], ["de sodium", 11, 23], ["de magnésium", 12, 24], ["d'aluminium", 13, 27], ["de chlore", 17, 35], ["de calcium", 20, 40], ["de fer", 26, 56], ["de cuivre", 29, 63], ["d'argent", 47, 107], ["d'or", 79, 197]];
// [objet, masse d'un atome en kg]
const METAUX = [["de fer", 9.3e-26], ["de cuivre", 1.05e-25], ["d'aluminium", 4.5e-26], ["d'or", 3.27e-25], ["d'argent", 1.79e-25]];
const MN = 1.67e-27;

const automatismes = [
  () => { const [n, Z, A] = choix(ATOMES); return q(`Le noyau d'un atome ${n} contient $${Z}$ protons. Combien cet atome possède-t-il d'électrons ?`, ent(Z), "neutre", `Un atome est neutre : il a autant d'électrons que de protons, donc $${Z}$ électrons.`); },
  () => { const [n, Z, A] = choix(ATOMES); return q(`Un atome ${n} possède $${A}$ nucléons, dont $${Z}$ protons. Combien a-t-il de neutrons ?`, ent(A - Z), "composition", `Les nucléons sont les protons et les neutrons : $${A} - ${Z} = ${A - Z}$ neutrons.`); },
  () => { const [n, Z, A] = choix(ATOMES); return q(`Le noyau d'un atome ${n} contient $${Z}$ protons et $${A - Z}$ neutrons. Combien contient-il de nucléons ?`, ent(A), "composition", `Nucléons = protons + neutrons : $${Z} + ${A - Z} = ${A}$.`); },
  () => { const [n, Z] = choix(ATOMES); return q(`Un atome ${n} a $${Z}$ électrons. Combien de charges positives porte son noyau ?`, ent(Z), "neutre", `Les charges se compensent : $${Z}$ charges négatives (électrons) et $${Z}$ charges positives (protons).`); },
  () => { const a = entier(10, 30) / 10, k = choix([1e4, 1e5]); return q(R`Un atome a un diamètre de $${f(a * 1e-10)}\ \mathrm{m}$ et son noyau de $${f(a * 1e-10 / k)}\ \mathrm{m}$. Combien de fois l'atome est-il plus grand que son noyau ?`, rep(k), "comparer", R`On divise la plus grande longueur par la plus petite : $\dfrac{${f(a * 1e-10)}}{${f(a * 1e-10 / k)}} = ${f(k)}$.`); },
  () => { const n = choix([7, 14, 16, 23, 27, 56, 63]); return q(R`Un nucléon a une masse de $1{,}67 \times 10^{-27}\ \mathrm{kg}$. Quelle est environ la masse d'un atome qui a $${n}$ nucléons ?`, rep(n * MN, U.kg), "masse", R`La masse des électrons est négligeable : $m \approx ${n} \times 1{,}67 \times 10^{-27} ${eg(n * MN)}\ \mathrm{kg}$.`); },
  () => { const [n, m] = choix(METAUX), g = entier(1, 50); return q(R`Un objet ${n} pur a une masse de ${v(g, U.g)}. Un atome ${n} a une masse de $${f(m)}\ \mathrm{kg}$. Combien d'atomes contient l'objet ?`, rep(g / 1000 / m), "nombre", R`On convertit : ${v(g, U.g)} $= ${f(g / 1000)}\ \mathrm{kg}$. Puis $N = \dfrac{${f(g / 1000)}}{${f(m)}} ${eg(g / 1000 / m)}$ atomes.`); },
  () => { const e = choix([1, 2, 3, 5]), d = choix([1, 2, 2.5]); return q(R`Combien d'atomes de diamètre $${f(d * 1e-10)}\ \mathrm{m}$ faut-il aligner côte à côte pour obtenir ${v(e, U.mm)} ?`, rep(e * 1e-3 / (d * 1e-10)), "comparer", R`${v(e, U.mm)} $= ${f(e * 1e-3)}\ \mathrm{m}$, donc $\dfrac{${f(e * 1e-3)}}{${f(d * 1e-10)}} ${eg(e * 1e-3 / (d * 1e-10))}$ atomes.`); },
  qcms("noyau", [
    ["Le noyau d'un atome est constitué :", "Le noyau contient les nucléons : protons et neutrons. Les électrons se déplacent autour.", "de protons et de neutrons", "de protons et d'électrons", "d'électrons et de neutrons"],
    ["Quelle particule porte une charge électrique négative ?", "L'électron est négatif, le proton positif, le neutron neutre.", "l'électron", "le proton", "le neutron"],
    ["Quelle particule n'a pas de charge électrique ?", "Le neutron est électriquement neutre, comme son nom l'indique.", "le neutron", "le proton", "l'électron"],
    ["Le mot « nucléon » désigne :", "Les nucléons sont les particules du noyau.", "un proton ou un neutron", "un proton ou un électron", "seulement un neutron"],
    ["La charge électrique du noyau est :", "Le noyau contient des protons (positifs) et des neutrons (neutres).", "positive", "négative", "nulle"],
  ]),
  qcms("taille", [
    ["L'ordre de grandeur du diamètre d'un atome est :", R`Un atome mesure environ $10^{-10}\ \mathrm{m}$, soit un dixième de milliardième de mètre.`, R`$10^{-10}\ \mathrm{m}$`, R`$10^{-15}\ \mathrm{m}$`, R`$10^{-3}\ \mathrm{m}$`],
    ["L'ordre de grandeur du diamètre d'un noyau est :", R`Un noyau mesure environ $10^{-15}\ \mathrm{m}$ : il est environ $100\,000$ fois plus petit que l'atome.`, R`$10^{-15}\ \mathrm{m}$`, R`$10^{-10}\ \mathrm{m}$`, R`$10^{-5}\ \mathrm{m}$`],
    ["Entre le noyau et les électrons d'un atome, il y a :", "L'atome a une structure lacunaire : il est presque entièrement formé de vide.", "du vide", "de l'air", "des neutrons"],
  ]),
  vfs("masse", [
    ["La masse d'un atome est concentrée dans son noyau.", true, "les électrons ont une masse négligeable devant celle des nucléons."],
    ["Un électron a la même masse qu'un proton.", false, "un électron est environ $1\\,800$ fois plus léger qu'un proton."],
    ["Un proton et un neutron ont presque la même masse.", true, "c'est pourquoi on parle de la masse d'un nucléon."],
  ]),
  vfs("matiere", [
    ["Toute la matière qui nous entoure est constituée d'atomes.", true, "les solides, les liquides, les gaz et les êtres vivants sont faits d'atomes."],
    ["On peut voir un atome avec une loupe.", false, "un atome est bien trop petit, il faut des microscopes très particuliers (à effet tunnel par exemple)."],
    ["Tous les atomes sont identiques.", false, "il existe plus de cent sortes d'atomes, qui diffèrent par leur nombre de protons."],
  ]),
];

const exercices = [
  exo(1, () => { const [n, Z, A] = choix(ATOMES); return {
    titre: "Carte d'identité d'un atome",
    enonce: `Le noyau d'un atome ${n} contient $${A}$ nucléons, dont $${Z}$ protons.`,
    questions: [
      q("Nombre de neutrons :", ent(A - Z), "composition", `$${A} - ${Z} = ${A - Z}$.`),
      q("Nombre d'électrons :", ent(Z), "neutre", `L'atome est neutre : autant d'électrons que de protons, soit $${Z}$.`),
      q("Nombre total de particules dans l'atome :", ent(A + Z), "composition", `$${A}$ nucléons et $${Z}$ électrons : $${A + Z}$ particules.`),
      q("La charge électrique totale de l'atome est :", qcmMelange("nulle", "positive", "négative"), "neutre", "Les charges positives et négatives se compensent."),
    ] }; }),
  exo(2, () => { const d = entier(1, 9), k = 1e5; return {
    titre: "Une maquette de l'atome",
    enonce: `On veut fabriquer une maquette d'atome. On représente le noyau par une bille de ${v(d, U.cm)} de diamètre. Un atome est environ $100\\,000$ fois plus grand que son noyau.`,
    questions: [
      q("Diamètre de l'atome sur la maquette, en cm :", rep(d * k, U.cm), "taille", `$${d} \\times 100\\,000 = ${f(d * k)}\\ \\mathrm{cm}$.`),
      q("Convertis ce diamètre en km :", rep(d, U.km), "comparer", `$1\\ \\mathrm{km} = 100\\,000\\ \\mathrm{cm}$, donc le diamètre est de ${v(d, U.km)}.`),
      q("Que montre cette maquette ?", qcmMelange("L'atome est surtout constitué de vide", "Le noyau occupe presque tout l'atome", "Les électrons sont plus gros que le noyau"), "taille", "Le noyau est minuscule par rapport à l'atome : la matière est surtout faite de vide."),
    ] }; }),
  exo(3, () => { const [n, Z, A] = choix(ATOMES.slice(1)); const m = A * MN, me = Z * 9.1e-31; return {
    titre: "Où est la masse de l'atome ?",
    enonce: R`On étudie un atome ${n} : $${Z}$ protons et $${A - Z}$ neutrons. Masse d'un nucléon : $1{,}67 \times 10^{-27}\ \mathrm{kg}$. Masse d'un électron : $9{,}1 \times 10^{-31}\ \mathrm{kg}$.`,
    questions: [
      q("Nombre de nucléons :", ent(A), "composition", `$${Z} + ${A - Z} = ${A}$.`),
      q("Masse du noyau :", rep(m, U.kg), "masse", R`$${A} \times 1{,}67 \times 10^{-27} ${eg(m)}\ \mathrm{kg}$.`),
      q("Masse de l'ensemble des électrons :", rep(me, U.kg), "masse", R`$${Z} \times 9{,}1 \times 10^{-31} ${eg(me)}\ \mathrm{kg}$.`),
      q("Conclusion :", qcmMelange("la masse des électrons est négligeable", "les électrons font la moitié de la masse", "le noyau est plus léger que les électrons"), "masse", `Le noyau est environ $${f(Math.round(m / me / 100) * 100)}$ fois plus lourd que l'ensemble des électrons.`),
    ] }; }),
  exo(4, () => { const [n, m] = choix(METAUX), g = entier(2, 30), N = g / 1000 / m; return {
    titre: "Compter les atomes d'un bijou",
    enonce: R`Un petit objet ${n} pur a une masse de ${v(g, U.g)}. La masse d'un atome ${n} est $${f(m)}\ \mathrm{kg}$. La population mondiale est d'environ $8 \times 10^{9}$ habitants.`,
    questions: [
      q("Masse de l'objet en kg :", rep(g / 1000, U.kg), "nombre", R`$\dfrac{${g}}{1\,000} = ${f(g / 1000)}\ \mathrm{kg}$.`),
      q("Nombre d'atomes dans l'objet :", rep(N), "nombre", R`$N = \dfrac{${f(g / 1000)}}{${f(m)}} ${eg(N)}$.`),
      q("Si on partageait ces atomes entre tous les habitants de la Terre, combien chacun en recevrait-il ?", rep(N / 8e9), "nombre", R`$\dfrac{${f(N)}}{8 \times 10^{9}} ${eg(N / 8e9)}$ : la matière contient un nombre gigantesque d'atomes.`),
    ] }; }),
  exo(5, () => { const ep = choix([0.1, 0.2, 0.5]), d = choix([2.5, 2.6, 2.9]), a = entier(2, 9), N = ep * 1e-6 / (d * 1e-10); return {
    titre: "La feuille d'or",
    enonce: R`Un doreur utilise des feuilles d'or d'épaisseur ${v(ep, "\\mathrm{\\mu m}")} ($1\ \mathrm{\mu m} = 10^{-6}\ \mathrm{m}$). On assimile un atome d'or à une boule de diamètre $${f(d * 1e-10)}\ \mathrm{m}$. Un atome d'or possède $79$ protons et $118$ neutrons.`,
    questions: [
      q("Épaisseur de la feuille, en m :", rep(ep * 1e-6, U.m), "comparer", R`$${f(ep)} \times 10^{-6} = ${f(ep * 1e-6)}\ \mathrm{m}$.`),
      q("Nombre d'atomes empilés dans l'épaisseur de la feuille :", rep(N), "comparer", R`$\dfrac{${f(ep * 1e-6)}}{${f(d * 1e-10)}} ${eg(N)}$ atomes.`),
      q("Nombre d'électrons d'un atome d'or :", ent(79), "neutre", "Autant que de protons : $79$."),
      q(R`Masse d'un atome d'or (nucléon : $1{,}67 \times 10^{-27}\ \mathrm{kg}$) :`, rep(197 * MN, U.kg), "masse", R`$197$ nucléons : $197 \times 1{,}67 \times 10^{-27} ${eg(197 * MN)}\ \mathrm{kg}$.`),
      q(`Nombre d'atomes dans ${v(a, U.g)} d'or :`, rep(a / 1000 / (197 * MN)), "nombre", R`$\dfrac{${f(a / 1000)}}{${f(197 * MN)}} ${eg(a / 1000 / (197 * MN))}$ atomes.`),
    ] }; }),
];

export default { competences, automatismes, exercices, touches: touchesCollege };
