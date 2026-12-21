// Banque d'exercices interactifs : physique-chimie Première, Énergie mécanique.
import { entier, choix, qcmMelange, vraiFaux } from "../outils.js";
import { res, sci, U, G_TERRE, touchesPhysique } from "../physique.js";

const competences = {
  ec: { libelle: "Énergie cinétique", partie: "Cours", titre: "1. Énergie cinétique" },
  travail: { libelle: "Travail d'une force constante", partie: "Cours", titre: "2. Travail d'une force constante" },
  tec: { libelle: "Théorème de l'énergie cinétique", partie: "Cours", titre: "3. Théorème de l'énergie cinétique" },
  epp: { libelle: "Forces conservatives, énergie potentielle de pesanteur", partie: "Cours", titre: "4. Forces conservatives et énergie potentielle" },
  em: { libelle: "Énergie mécanique, conservation", partie: "Cours", titre: "6. Énergie mécanique" },
  frottements: { libelle: "Frottements et non-conservation de l'énergie mécanique", partie: "Fiches méthodes", titre: "Déterminer le travail des forces non conservatives" },
};

const g = G_TERRE;
const rad = (d) => (d * Math.PI) / 180;

const automatismes = [
  () => {
    const m = entier(5, 120), v = entier(2, 30);
    return { texte: `Énergie cinétique d'un objet de $${m}\\ \\mathrm{kg}$ se déplaçant à $${v}\\ \\mathrm{m\\cdot s^{-1}}$ ?`, reponse: res(0.5 * m * v * v, U.J), competence: "ec", correction: `$E_c = \\dfrac{1}{2}mv^2 = \\dfrac{1}{2} \\times ${m} \\times ${v}^2 = ${sci(0.5 * m * v * v, 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const m = entier(1, 50) / 10, Ec = entier(5, 500);
    const v = Math.sqrt((2 * Ec) / m);
    return { texte: `Un objet de $${sci(m, 2)}\\ \\mathrm{kg}$ possède une énergie cinétique de $${Ec}\\ \\mathrm{J}$. Sa vitesse ?`, reponse: res(v, U.ms1), competence: "ec", correction: `$v = \\sqrt{\\dfrac{2E_c}{m}} = \\sqrt{\\dfrac{2 \\times ${Ec}}{${sci(m, 2)}}} = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const F = entier(10, 500), d = entier(2, 50), a = choix([0, 20, 30, 45, 60, 120, 135, 150]);
    const W = F * d * Math.cos(rad(a));
    return { texte: `Une force constante $F = ${F}\\ \\mathrm{N}$ fait un angle de $${a}^{\\circ}$ avec le déplacement $AB = ${d}\\ \\mathrm{m}$. Travail $W_{AB}(\\vec{F})$ ?`, reponse: res(W, U.J), competence: "travail", correction: `$W = F \\cdot AB \\cdot \\cos\\alpha = ${F} \\times ${d} \\times \\cos ${a}^{\\circ} = ${sci(W, 3)}\\ \\mathrm{J}$${W < 0 ? " (travail résistant)" : " (travail moteur)"}.` };
  },
  () => {
    const m = entier(1, 80), zA = entier(5, 40), zB = choix([zA + entier(2, 20), Math.max(0, zA - entier(2, 20))]);
    const W = m * g * (zA - zB);
    return { texte: `Un objet de $${m}\\ \\mathrm{kg}$ passe de l'altitude $z_A = ${zA}\\ \\mathrm{m}$ à $z_B = ${zB}\\ \\mathrm{m}$. Travail du poids ? ($g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}$)`, reponse: res(W, U.J), competence: "travail", correction: `$W_{AB}(\\vec{P}) = mg(z_A - z_B) = ${m} \\times 9{,}81 \\times (${zA} - ${zB}) = ${sci(W, 3)}\\ \\mathrm{J}$${W < 0 ? " (l'objet monte : travail résistant)" : " (l'objet descend : travail moteur)"}.` };
  },
  () => {
    const m = entier(40, 90), z = entier(2, 300);
    return { texte: `Énergie potentielle de pesanteur d'une personne de $${m}\\ \\mathrm{kg}$ à $${z}\\ \\mathrm{m}$ au-dessus du sol (origine au sol, $g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}$) ?`, reponse: res(m * g * z, U.J), competence: "epp", correction: `$E_{pp} = mgz = ${m} \\times 9{,}81 \\times ${z} = ${sci(m * g * z, 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const f = entier(5, 200), d = entier(2, 80);
    return { texte: `Une force de frottement d'intensité constante $f = ${f}\\ \\mathrm{N}$ s'oppose au déplacement rectiligne d'un objet sur $${d}\\ \\mathrm{m}$. Travail de cette force ?`, reponse: res(-f * d, U.J), competence: "frottements", correction: `$\\vec{f}$ est opposée au déplacement ($\\alpha = 180^{\\circ}$) : $W = -f \\cdot AB = -${f} \\times ${d} = ${sci(-f * d, 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const h = entier(2, 50);
    const v = Math.sqrt(2 * g * h);
    return { texte: `Un objet est lâché sans vitesse d'une hauteur $h = ${h}\\ \\mathrm{m}$. Frottements négligés, vitesse en arrivant au sol ?`, reponse: res(v, U.ms1), competence: "em", correction: `Conservation de $E_m$ : $mgh = \\dfrac{1}{2}mv^2$, donc $v = \\sqrt{2gh} = \\sqrt{2 \\times 9{,}81 \\times ${h}} = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` };
  },
  () => {
    const m = entier(8, 20) * 100, v = entier(10, 35), f = entier(4, 10) * 1000;
    const d = (0.5 * m * v * v) / f;
    return { texte: `Une voiture de $${m}\\ \\mathrm{kg}$ roulant à $${v}\\ \\mathrm{m\\cdot s^{-1}}$ freine avec une force constante de $${f}\\ \\mathrm{N}$. Distance de freinage (théorème de l'énergie cinétique) ?`, reponse: res(d, U.m), competence: "tec", correction: `$0 - \\dfrac{1}{2}mv^2 = -f\\,d$ donc $d = \\dfrac{mv^2}{2f} = ${sci(d, 3)}\\ \\mathrm{m}$.` };
  },
  () => {
    const m = entier(1, 10) / 10, v = entier(2, 15), z = entier(1, 20);
    const Em = 0.5 * m * v * v + m * g * z;
    return { texte: `Une balle de $${sci(m, 1)}\\ \\mathrm{kg}$ passe à $${z}\\ \\mathrm{m}$ du sol à $${v}\\ \\mathrm{m\\cdot s^{-1}}$. Énergie mécanique (origine de $E_{pp}$ au sol) ?`, reponse: res(Em, U.J), competence: "em", correction: `$E_m = \\dfrac{1}{2}mv^2 + mgz = ${sci(0.5 * m * v * v, 3)} + ${sci(m * g * z, 3)} = ${sci(Em, 3)}\\ \\mathrm{J}$.` };
  },
  () => {
    const [t, b, c] = choix([
      ["Le travail d'une force perpendiculaire au déplacement est :", ["nul", "maximal", "toujours négatif"], "travail"],
      ["Le travail du poids entre deux points dépend :", ["uniquement de la différence d'altitude", "du chemin suivi", "de la vitesse de l'objet"], "epp"],
      ["La force de frottement est une force :", ["non conservative", "conservative", "qui ne travaille jamais"], "frottements"],
      ["Lors d'une chute libre sans frottement, l'énergie mécanique :", ["se conserve", "augmente", "diminue"], "em"],
      ["En présence de frottements, l'énergie mécanique :", ["diminue", "augmente", "se conserve"], "frottements"],
      ["Si la vitesse d'un objet double, son énergie cinétique est :", ["multipliée par 4", "multipliée par 2", "inchangée"], "ec"],
      ["D'après le théorème de l'énergie cinétique, $\\Delta E_c$ est égale :", ["à la somme des travaux des forces appliquées", "au travail du poids seul", "à la variation d'énergie potentielle"], "tec"],
    ]);
    return { texte: t, reponse: qcmMelange(...b), competence: c, correction: `Réponse : ${b[0]}.` };
  },
  () => {
    const [t, v, c, cor] = choix([
      ["Le poids est une force conservative.", true, "epp", "Vrai : son travail ne dépend pas du chemin suivi."],
      ["Un travail moteur fait diminuer l'énergie cinétique.", false, "tec", "Faux : un travail moteur ($W > 0$) fait augmenter $E_c$."],
      ["Pour un pendule sans frottement, l'énergie cinétique est maximale au point le plus bas.", true, "em", "Vrai : $E_m$ se conserve et $E_{pp}$ y est minimale."],
      ["La variation d'énergie mécanique est égale au travail des forces non conservatives.", true, "frottements", "Vrai : $\\Delta E_m = W(\\vec{F}_{nc})$."],
    ]);
    return { texte: t, reponse: vraiFaux(v), competence: c, correction: cor };
  },
];

const exercices = [
  { niveau: 1, creer() {
    const m = entier(40, 70) / 100, v = entier(5, 20), z = entier(2, 10) / 2;
    const Ec = 0.5 * m * v * v, Ep = m * g * z;
    return {
      titre: "Ballon de basket lancé",
      enonce: `Un ballon de basket de masse $${sci(m, 2)}\\ \\mathrm{kg}$ quitte les mains du joueur à $${sci(z, 2)}\\ \\mathrm{m}$ du sol avec une vitesse de $${v}\\ \\mathrm{m\\cdot s^{-1}}$. On prend l'origine de l'énergie potentielle au sol et $g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Énergie cinétique initiale :", reponse: res(Ec, U.J), competence: "ec", correction: `$E_c = \\dfrac{1}{2}mv^2 = ${sci(Ec, 3)}\\ \\mathrm{J}$.` },
        { texte: "Énergie potentielle de pesanteur initiale :", reponse: res(Ep, U.J), competence: "epp", correction: `$E_{pp} = mgz = ${sci(Ep, 3)}\\ \\mathrm{J}$.` },
        { texte: "Énergie mécanique initiale :", reponse: res(Ec + Ep, U.J), competence: "em", correction: `$E_m = E_c + E_{pp} = ${sci(Ec + Ep, 3)}\\ \\mathrm{J}$.` },
      ],
    };
  } },
  { niveau: 2, creer() {
    const m = entier(50, 90), h = choix([3, 5, 7.5, 10]);
    const Ep = m * g * h, v = Math.sqrt(2 * g * h);
    return {
      titre: "Saut du plongeoir",
      enonce: `Un plongeur de $${m}\\ \\mathrm{kg}$ se laisse tomber sans vitesse initiale d'un plongeoir situé à $${sci(h, 2)}\\ \\mathrm{m}$ au-dessus de l'eau. On néglige les frottements de l'air ; origine de l'énergie potentielle à la surface de l'eau, $g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Énergie mécanique au départ :", reponse: res(Ep, U.J), competence: "em", correction: `$E_m = E_{pp} = mgh = ${sci(Ep, 3)}\\ \\mathrm{J}$ (vitesse nulle).` },
        { texte: "Travail du poids pendant la chute :", reponse: res(Ep, U.J), competence: "travail", correction: `$W(\\vec{P}) = mg(z_A - z_B) = ${sci(Ep, 3)}\\ \\mathrm{J}$ (travail moteur).` },
        { texte: "Vitesse en touchant l'eau :", reponse: res(v, U.ms1), competence: "em", correction: `$E_m$ se conserve : $\\dfrac{1}{2}mv^2 = mgh$, donc $v = \\sqrt{2gh} = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Cette vitesse dépend-elle de la masse du plongeur ?", reponse: qcmMelange("Non", "Oui, elle augmente avec la masse", "Oui, elle diminue avec la masse"), competence: "em", correction: "La masse se simplifie : $v = \\sqrt{2gh}$." },
      ],
    };
  } },
  { niveau: 3, creer() {
    const m = entier(30, 80), L = entier(20, 80), a = choix([10, 15, 20, 25]);
    const Wp = m * g * L * Math.sin(rad(a));
    const f = Math.round((Wp / L) * entier(15, 50) / 100);
    const Wf = -f * L, v = Math.sqrt((2 * (Wp + Wf)) / m);
    return {
      titre: "Descente en luge",
      enonce: `Un enfant et sa luge (masse totale $${m}\\ \\mathrm{kg}$) partent sans vitesse du haut d'une piste rectiligne de longueur $${L}\\ \\mathrm{m}$, inclinée de $${a}^{\\circ}$ sur l'horizontale. La neige exerce une force de frottement d'intensité constante $f = ${f}\\ \\mathrm{N}$. On prend $g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Travail du poids sur la descente :", reponse: res(Wp, U.J), competence: "travail", correction: `Dénivelé $h = L\\sin\\alpha = ${sci(L * Math.sin(rad(a)), 3)}\\ \\mathrm{m}$ et $W(\\vec{P}) = mgh = ${sci(Wp, 3)}\\ \\mathrm{J}$.` },
        { texte: "Travail de la force de frottement :", reponse: res(Wf, U.J), competence: "frottements", correction: `$W(\\vec{f}) = -f L = -${f} \\times ${L} = ${sci(Wf, 3)}\\ \\mathrm{J}$.` },
        { texte: "Travail de la réaction normale de la piste :", reponse: qcmMelange("nul", "positif", "négatif"), competence: "travail", correction: "La réaction normale est perpendiculaire au déplacement : son travail est nul." },
        { texte: "Vitesse en bas de la piste :", reponse: res(v, U.ms1), competence: "tec", correction: `Théorème de l'énergie cinétique : $\\dfrac{1}{2}mv^2 = W(\\vec{P}) + W(\\vec{f}) = ${sci(Wp + Wf, 3)}\\ \\mathrm{J}$, donc $v = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
      ],
    };
  } },
  { niveau: 4, creer() {
    const m = entier(9, 18) * 100, vk = entier(5, 13) * 10, d = entier(25, 90);
    const v = vk / 3.6, Ec = 0.5 * m * v * v, f = Ec / d;
    return {
      titre: "Freinage d'urgence",
      enonce: `Une voiture de $${m}\\ \\mathrm{kg}$ roulant à $${vk}\\ \\mathrm{km\\cdot h^{-1}}$ sur une route horizontale freine et s'arrête sur une distance de $${d}\\ \\mathrm{m}$. On modélise l'action de freinage par une force constante opposée au mouvement.`,
      questions: [
        { texte: "Énergie cinétique avant le freinage (en kJ) :", reponse: res(Ec / 1000, U.kJ), competence: "ec", correction: `$v = ${sci(v, 3)}\\ \\mathrm{m\\cdot s^{-1}}$ et $E_c = \\dfrac{1}{2}mv^2 = ${sci(Ec / 1000, 3)}\\ \\mathrm{kJ}$.` },
        { texte: "Travail de la force de freinage (en kJ) :", reponse: res(-Ec / 1000, U.kJ), competence: "tec", correction: `Route horizontale : seul ce travail est non nul, donc $W = \\Delta E_c = 0 - E_c = ${sci(-Ec / 1000, 3)}\\ \\mathrm{kJ}$.` },
        { texte: "Intensité de la force de freinage (en N) :", reponse: res(f, U.N), competence: "frottements", correction: `$W = -f\\,d \\Rightarrow f = \\dfrac{E_c}{d} = ${sci(f, 3)}\\ \\mathrm{N}$.` },
        { texte: "Si la vitesse initiale double, à force égale, la distance de freinage :", reponse: qcmMelange("est multipliée par 4", "est multipliée par 2", "ne change pas"), competence: "tec", correction: "$d = \\dfrac{mv^2}{2f}$ est proportionnelle à $v^2$." },
      ],
    };
  } },
  { niveau: 5, creer() {
    const m = entier(30, 60) * 10, hA = entier(30, 60), hB = entier(5, 20), vA = entier(1, 5), L = entier(10, 30) * 10;
    const vth = Math.sqrt(vA * vA + 2 * g * (hA - hB)), vB = Number((vth * entier(75, 92) / 100).toPrecision(3));
    const EmA = 0.5 * m * vA * vA + m * g * hA, EmB = 0.5 * m * vB * vB + m * g * hB;
    const W = EmB - EmA;
    return {
      titre: "Wagon de montagnes russes",
      enonce: `Un wagon de $${m}\\ \\mathrm{kg}$ passe au sommet A ($z_A = ${hA}\\ \\mathrm{m}$) à $${vA}\\ \\mathrm{m\\cdot s^{-1}}$, puis au point B ($z_B = ${hB}\\ \\mathrm{m}$) après un parcours de $${L}\\ \\mathrm{m}$ sur les rails. Un capteur mesure en B une vitesse de $${sci(vB, 3)}\\ \\mathrm{m\\cdot s^{-1}}$. Origine de $E_{pp}$ au sol, $g = 9{,}81\\ \\mathrm{N\\cdot kg^{-1}}$.`,
      questions: [
        { texte: "Vitesse attendue en B si les frottements étaient négligeables :", reponse: res(vth, U.ms1), competence: "em", correction: `Conservation de $E_m$ : $v_B = \\sqrt{v_A^2 + 2g(z_A - z_B)} = ${sci(vth, 3)}\\ \\mathrm{m\\cdot s^{-1}}$.` },
        { texte: "Énergie mécanique en A (en kJ) :", reponse: res(EmA / 1000, U.kJ), competence: "em", correction: `$E_{m,A} = \\dfrac{1}{2}mv_A^2 + mgz_A = ${sci(EmA / 1000, 3)}\\ \\mathrm{kJ}$.` },
        { texte: "Travail des forces non conservatives entre A et B (en kJ) :", reponse: res(W / 1000, U.kJ), competence: "frottements", correction: `$E_{m,B} = ${sci(EmB / 1000, 3)}\\ \\mathrm{kJ}$ et $W_{nc} = E_{m,B} - E_{m,A} = ${sci(W / 1000, 3)}\\ \\mathrm{kJ}$.` },
        { texte: "Intensité moyenne de la force de frottement (en N), supposée constante et opposée au mouvement :", reponse: res(-W / L, U.N), competence: "frottements", correction: `$W_{nc} = -f L \\Rightarrow f = \\dfrac{${sci(-W, 3)}}{${L}} = ${sci(-W / L, 3)}\\ \\mathrm{N}$.` },
      ],
    };
  } },
];

export default { competences, automatismes, exercices, touches: touchesPhysique };
